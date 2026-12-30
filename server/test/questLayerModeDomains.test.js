const assert = require('node:assert/strict')
const { mock, test } = require('node:test')

const domains = ['without_ar', 'with_ar', 'dual', undefined]

// Read once, when the config package is first loaded. These two are set through
// their own variables because those take precedence over NODE_CONFIG.
process.env.MAP_MISC_QUEST_LAYER_MODE = 'with_ar'
process.env.DEV_OPTIONS_LOG_LEVEL = 'warn'
process.env.NODE_CONFIG = JSON.stringify({
  multiDomains: domains.map((questLayerMode, i) => ({
    domain: `map${i}.example.com`,
    general: { title: `Map ${i}` },
    misc: { questLayerMode },
  })),
})

// The logger binds to the console while the config package sets its level
const consoleWarn = mock.method(console, 'warn', () => {})
const config = require('@rm/config')

const warnings = consoleWarn.mock.calls.map((call) => call.arguments.join(' '))
consoleWarn.mock.restore()

test('questLayerMode is global while other domain overrides still apply', () => {
  domains.forEach((_, i) => {
    const map = config.getMapConfig({
      headers: { host: `map${i}.example.com` },
    })
    assert.equal(map.general.title, `Map ${i}`)
    assert.equal(map.misc.questLayerMode, 'with_ar')
  })
})

test('only domains that set a different questLayerMode are warned about', () => {
  const ignored = warnings.filter((w) => w.includes('Ignoring questLayerMode'))
  assert.equal(ignored.length, 2)
  assert.match(ignored[0], /without_ar for map0\.example\.com/)
  assert.match(ignored[1], /dual for map2\.example\.com/)
})
