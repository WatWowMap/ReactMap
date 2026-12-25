// @ts-check
import * as React from 'react'
import { useQuery } from '@apollo/client'
import { useMap } from 'react-leaflet'

import { useMemory } from '@store/useMemory'
import { useStorage } from '@store/useStorage'
import { Query } from '@services/queries'
import { getQueryArgs } from '@utils/getQueryArgs'
import { RobustTimeout } from '@services/apollo/RobustTimeout'
import { FILTER_SKIP_LIST } from '@assets/constants'
import { Notification } from '@components/Notification'
import { GenerateCells } from '@features/s2cell'
import { RouteLayer } from '@features/route'
import { ActiveWeather } from '@features/weather'
import { useAnalytics } from '@hooks/useAnalytics'
import { useProcessError } from '@hooks/useProcessError'
import { normalizeCategory } from '@utils/normalizeCategory'

import { Clustering } from './Clustering'
import { TILES } from '../tileObject'
import { usePermCheck } from '../hooks/usePermCheck'

/** @param {string} category */
const userSettingsCategory = (category) => {
  switch (category) {
    case 'devices':
    case 'spawnpoints':
    case 'scanCells':
      return 'admin'
    case 'submissionCells':
    case 'portals':
      return 'wayfarer'
    default:
      return category
  }
}

/** Stable empty results, so a memo keyed on them doesn't change every render */
const NO_RESULTS = []

const MANUAL_ID_CATEGORIES = new Set([
  'gyms',
  'pokestops',
  'pokemon',
  'nests',
  'portals',
  'stations',
  'routes',
  'tappables',
])

/**
 * @template {keyof import('@rm/types').AllFilters} T
 * @param {import('@rm/types').AllFilters[T]} requestedFilters
 * @param {Record<string, any>} userSettings
 * @param {T} category
 * @param {string[]} [onlyAreas]
 * @returns
 */
const trimFilters = (requestedFilters, userSettings, category, onlyAreas) => {
  const { filters: staticFilters } = useMemory.getState()
  const easyMode = !!requestedFilters?.easyMode
  const trimmed = {
    onlyLegacy: userSettings?.legacyFilter,
    onlyLinkGlobal: userSettings?.linkGlobalAndAdvanced || easyMode,
    onlyAllPvp: userSettings?.showAllPvpRanks,
    onlyAreas: onlyAreas || [],
  }
  Object.entries(requestedFilters || {}).forEach((topLevelFilter) => {
    const [id, specifics] = topLevelFilter

    if (!FILTER_SKIP_LIST.includes(id)) {
      trimmed[`only${id.charAt(0).toUpperCase()}${id.slice(1)}`] = specifics
    }
  })
  Object.entries(userSettings || {}).forEach(([entryK, entryV]) => {
    if (entryK.startsWith('pvp')) {
      trimmed[`only${entryK.charAt(0).toUpperCase()}${entryK.slice(1)}`] =
        entryV
    }
  })
  Object.entries(requestedFilters?.filter || {}).forEach(([id, specifics]) => {
    // eslint-disable-next-line no-unused-vars
    const { enabled, size, ...rest } = (easyMode
      ? requestedFilters.ivOr
      : specifics) || { all: false, adv: '' }

    if (specifics && specifics.enabled && staticFilters[category]?.filter[id]) {
      trimmed[id] = rest
    }
  })
  return trimmed
}

export function FilterPermCheck({ category }) {
  const valid = usePermCheck(category)
  const error = useMemory((s) => s.clientError)

  if (!valid || error) {
    return null
  }
  return category === 's2cells' ? (
    <GenerateCells />
  ) : (
    <QueryWrapper category={category} />
  )
}

function QueryWrapper({ category }) {
  const timeout = React.useRef(new RobustTimeout(category))
  useAnalytics('Data', `${category} being fetched`, category, true)

  return <QueryData category={category} timeout={timeout} />
}

function QueryData({ category, timeout }) {
  const Component = React.useMemo(() => TILES[category], [])

  const map = useMap()

  const hideList = useMemory((s) => s.hideList)
  const active = useMemory((s) => s.active)

  const userSettings = useStorage(
    (s) => s.userSettings[userSettingsCategory(category)],
  )
  const filters = useStorage((s) => s.filters?.[category])
  const onlyAreas = useStorage(
    (s) =>
      s.filters?.scanAreas?.filterByAreas &&
      s.filters?.scanAreas?.filter?.areas,
  )

  const normalizedCategory = React.useMemo(
    () => normalizeCategory(category),
    [category],
  )
  // only this category's id, so opening a popup elsewhere doesn't re-render
  // every layer
  const manualId = useMemory((s) => {
    const { manualParams } = s
    if (
      manualParams?.id === undefined ||
      manualParams.id === '' ||
      manualParams.id === null
    ) {
      return undefined
    }
    const manualCategory = normalizeCategory(manualParams.category)
    return manualCategory === normalizedCategory ? manualParams.id : undefined
  })

  const buildVariables = React.useCallback(() => {
    const args = getQueryArgs()
    const trimmedFilters = trimFilters(
      filters,
      userSettings,
      category,
      onlyAreas,
    )
    if (manualId && MANUAL_ID_CATEGORIES.has(normalizedCategory)) {
      trimmedFilters.onlyManualId = manualId
    }
    return {
      ...args,
      filters: trimmedFilters,
    }
  }, [filters, userSettings, category, onlyAreas, manualId, normalizedCategory])

  const initial = React.useMemo(
    () => (active ? buildVariables() : undefined),
    [active, buildVariables],
  )
  const { data, previousData, error, refetch } = useQuery(
    Query[category](filters),
    {
      context: {
        abortableContext: timeout.current,
      },
      variables: initial,
      fetchPolicy: active
        ? category === 'weather'
          ? 'cache-and-network'
          : 'no-cache'
        : 'cache-only',
      skip: !active,
    },
  )

  React.useEffect(() => {
    if (active) {
      timeout.current.setupTimeout(refetch)
      return () => {
        timeout.current.off()
      }
    }
  }, [active, refetch, timeout.current])

  React.useEffect(() => {
    const refetchData = () => {
      if (!useMemory.getState().active) return
      if (category !== 'scanAreas') {
        timeout.current.doRefetch(buildVariables())
      }
    }
    map.on('fetchdata', refetchData)
    refetchData()
    return () => {
      map.off('fetchdata', refetchData)
    }
  }, [category, map, buildVariables, timeout])

  const errorState = useProcessError(error)

  const result = data || previousData
  const returnData = errorState || !result ? NO_RESULTS : result[category]

  // Clustering reloads Supercluster whenever its children change, and the
  // children are every marker, so they're only rebuilt when the data or the
  // hide list changes, not on every filter or setting write
  const filteredData = React.useMemo(
    () => returnData?.filter((each) => !hideList.has(each.id)) ?? null,
    [returnData, hideList],
  )
  const markers = React.useMemo(
    () =>
      filteredData?.map((each) => (
        <Component key={each.id || category} {...each} />
      )) ?? null,
    [filteredData, Component, category],
  )

  if (!returnData) {
    return error && process.env.NODE_ENV === 'development' ? (
      <Notification
        open
        severity="error"
        i18nKey="server_dev_error_0"
        messages={[
          {
            key: 'error',
            variables: [error?.message],
          },
        ]}
      />
    ) : null
  }

  if (category === 'routes') {
    return <RouteLayer routes={filteredData} />
  }

  return (
    <>
      <Clustering category={category}>{markers}</Clustering>
      {category === 'weather' && <ActiveWeather weatherData={filteredData} />}
    </>
  )
}
