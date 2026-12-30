// @ts-check
const config = require('@rm/config')

const QUEST_LAYER_MODE_DUAL = 'dual'
const QUEST_LAYER_MODE_WITH_AR = 'with_ar'
const QUEST_LAYER_MODE_WITHOUT_AR = 'without_ar'

const QUEST_LAYER_MODES = new Set([
  QUEST_LAYER_MODE_DUAL,
  QUEST_LAYER_MODE_WITH_AR,
  QUEST_LAYER_MODE_WITHOUT_AR,
])

/** Fort columns that only matter while AR scanning is enabled. */
const AR_SCAN_FIELDS = /** @type {const} */ ([
  'ar_scan_eligible',
  'power_up_points',
  'power_up_level',
  'power_up_end_timestamp',
])

/**
 * @param {unknown} mode
 * @returns {'dual' | 'with_ar' | 'without_ar'}
 */
function normalizeQuestLayerMode(mode) {
  return QUEST_LAYER_MODES.has(/** @type {string} */ (mode))
    ? /** @type {'dual' | 'with_ar' | 'without_ar'} */ (mode)
    : QUEST_LAYER_MODE_WITHOUT_AR
}

/**
 * @param {import('@rm/types').Config['map']} [mapConfig]
 * @returns {'dual' | 'with_ar' | 'without_ar'}
 */
function getQuestLayerMode(mapConfig = config.getSafe('map')) {
  return normalizeQuestLayerMode(mapConfig?.misc?.questLayerMode)
}

/**
 * @param {'dual' | 'with_ar' | 'without_ar'} [mode]
 * @returns {boolean}
 */
function isDualQuestLayerMode(mode = getQuestLayerMode()) {
  return mode === QUEST_LAYER_MODE_DUAL
}

/**
 * Forts are powered up by AR scans, so `without_ar` turns off power-ups too.
 *
 * @param {'dual' | 'with_ar' | 'without_ar'} [mode]
 * @returns {boolean}
 */
function isArScanningEnabled(mode = getQuestLayerMode()) {
  return mode !== QUEST_LAYER_MODE_WITHOUT_AR
}

/**
 * @param {{ hasAltQuests?: boolean }} source
 * @returns {boolean}
 */
function hasDualQuestLayer(source) {
  return !!source.hasAltQuests
}

/**
 * @param {unknown} requestedLayer
 * @param {{ hasAltQuests?: boolean }} source
 * @param {'dual' | 'with_ar' | 'without_ar'} [mode]
 * @returns {'both' | 'with_ar' | 'without_ar'}
 */
function resolveQuestLayerSelection(
  requestedLayer,
  source,
  mode = getQuestLayerMode(),
) {
  if (!isDualQuestLayerMode(mode)) {
    return hasDualQuestLayer(source) ? mode : 'both'
  }
  return requestedLayer === QUEST_LAYER_MODE_WITH_AR ||
    requestedLayer === QUEST_LAYER_MODE_WITHOUT_AR
    ? requestedLayer
    : 'both'
}

module.exports = {
  AR_SCAN_FIELDS,
  QUEST_LAYER_MODE_DUAL,
  QUEST_LAYER_MODE_WITH_AR,
  QUEST_LAYER_MODE_WITHOUT_AR,
  getQuestLayerMode,
  isArScanningEnabled,
  isDualQuestLayerMode,
  normalizeQuestLayerMode,
  resolveQuestLayerSelection,
}
