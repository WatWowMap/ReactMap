const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { resolve } = require('node:path')
const { test } = require('node:test')

require('./stateMock')

const { locales, readAndParseJson } = require('@rm/locales')
const { resolvers } = require('../src/graphql/resolvers')

const query = (locale) => resolvers.Query.locales(null, { locale })

test('every known locale is served', async () => {
  assert.ok(locales.includes('en'))
  await Promise.all(
    locales.map(async (locale) => {
      const result = await query(locale)
      const fileName = `${locale}.json`
      assert.deepEqual(result.human, await readAndParseJson(fileName, true))
      assert.deepEqual(result.ai, await readAndParseJson(fileName, false))
      assert.ok(Array.isArray(result.missing), locale)
    }),
  )
})

test('a locale cannot point at a file outside the locale directories', async () => {
  const absolute = resolve(__dirname, '../../config/default')
  assert.ok(existsSync(`${absolute}.json`))

  assert.equal(await query(absolute), null)
  assert.equal(await query('../../../../config/default'), null)
  assert.equal(await query('../human/en'), null)
})

test('an unknown or absent locale resolves to null', async () => {
  assert.equal(await query('xx'), null)
  assert.equal(await query(''), null)
  assert.equal(await query(null), null)
  assert.equal(await query(undefined), null)
})
