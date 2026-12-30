const assert = require('node:assert/strict')
const { test } = require('node:test')
const knexFactory = require('knex')

const { state } = require('./stateMock')

const scannerQuery = require('../src/utils/evalScannerQuery')
const areaSql = require('../src/utils/getAreaSql')
const questLayerMode = require('../src/utils/questLayerMode')

const { AR_SCAN_FIELDS, isArScanningEnabled } = questLayerMode

const now = Math.floor(Date.now() / 1000)

const bounds = { minLat: 0, maxLat: 1, minLon: 0, maxLon: 1 }

const poweredUpFort = {
  lat: 0.5,
  lon: 0.5,
  enabled: true,
  deleted: false,
  updated: now,
  ar_scan_eligible: 1,
  power_up_level: 2,
  power_up_points: 100,
  power_up_end_timestamp: now + 3600,
}

const forts = {
  Gym: {
    row: { ...poweredUpFort, id: 'gym', team_id: 1, available_slots: 0 },
    envelope: 'gyms',
    perms: { gyms: true, raids: false, areaRestrictions: [] },
    filters: {
      onlyAllGyms: true,
      onlyAreas: [],
      t1: {},
      't1-0': { all: true },
    },
    context: { availableSlotsCol: 'available_slots' },
  },
  Pokestop: {
    row: { ...poweredUpFort, id: 'stop' },
    envelope: 'pokestops',
    perms: { pokestops: true, areaRestrictions: [] },
    filters: { onlyAllPokestops: true, onlyAreas: [] },
    context: {
      hasAltQuests: true,
      hasMultiInvasions: true,
      multiInvasionMs: false,
      hasRewardAmount: true,
      hasPowerUp: true,
      hasConfirmed: true,
    },
  },
}

test('only without_ar turns AR scanning off', () => {
  assert.equal(isArScanningEnabled('without_ar'), false)
  assert.equal(isArScanningEnabled('with_ar'), true)
  assert.equal(isArScanningEnabled('dual'), true)
})

Object.entries(forts).forEach(([name, fort]) => {
  ;['endpoint', 'sql'].forEach((source) => {
    ;[true, false].forEach((enabled) => {
      test(`${name} ${source} ${enabled ? 'keeps' : 'drops'} AR and power-up data with AR scanning ${enabled ? 'on' : 'off'}`, async (t) => {
        t.mock.method(scannerQuery, 'evalScannerQuery', async () => ({
          [fort.envelope]: [{ ...fort.row }],
        }))
        t.mock.method(areaSql, 'getAreaSql', () => true)
        t.mock.method(areaSql, 'areaRestrictionsDenyAll', () => false)
        const mode = t.mock.method(
          questLayerMode,
          'isArScanningEnabled',
          () => enabled,
        )

        const previousMasterfile = state.event.masterfile
        state.event.masterfile = { teams: { 0: 'Neutral', 1: 'Mystic' } }
        const modulePath = require.resolve(`../src/models/${name}`)
        delete require.cache[modulePath]
        const Model = require(modulePath)[name]
        const knex = knexFactory({ client: 'mysql2' })
        t.after(async () => {
          state.event.masterfile = previousMasterfile
          delete require.cache[modulePath]
          await knex.destroy()
        })

        let sql = ''
        Model.query = () => {
          const query = knex(name.toLowerCase())
          query.then = (resolve, reject) => {
            sql = query.toString()
            return Promise.resolve([{ ...fort.row }]).then(resolve, reject)
          }
          return query
        }

        const getAll = (onlyLevels) =>
          Model.getAll(
            fort.perms,
            { ...bounds, filters: { ...fort.filters, onlyLevels } },
            {
              ...fort.context,
              mem: source === 'endpoint' ? 'http://unused-golbat' : '',
              secret: '',
              httpAuth: null,
            },
          )

        const [result] = await getAll('all')
        assert.equal(result.id, fort.row.id)
        // Read once, so a config reload cannot change it midway
        assert.equal(mode.mock.callCount(), 1)
        AR_SCAN_FIELDS.forEach((field) =>
          assert.equal(result[field], enabled ? fort.row[field] : undefined),
        )

        // A level that does not match the fort only counts while it can be set
        const mismatched = await getAll('3')
        if (source === 'endpoint') {
          assert.equal(mismatched.length, enabled ? 0 : 1)
        } else {
          assert.equal(sql.includes('`power_up_level` = '), enabled)
        }
      })
    })
  })
})
