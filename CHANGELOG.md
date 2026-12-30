# [1.60.0](https://github.com/WatWowMap/ReactMap/compare/v1.59.2...v1.60.0) (2026-12-30)


### Features

* **config:** turn off power-ups with without_ar ([8822a2c](https://github.com/WatWowMap/ReactMap/commit/8822a2c4fddf0a34d22be626c61a1607a192a503))

## [1.59.2](https://github.com/WatWowMap/ReactMap/compare/v1.59.1...v1.59.2) (2026-12-25)


### Bug Fixes

* **map:** prevent inactive layers from restarting polling ([#1280](https://github.com/WatWowMap/ReactMap/issues/1280)) ([a5ee7de](https://github.com/WatWowMap/ReactMap/commit/a5ee7de6b551d18a8a3f429ae1c5732ec7ece7e5))

## [1.59.1](https://github.com/WatWowMap/ReactMap/compare/v1.59.0...v1.59.1) (2026-12-24)


### Bug Fixes

* **locales:** only serve known locales ([8d86be2](https://github.com/WatWowMap/ReactMap/commit/8d86be243a685a74fee883549966f1114b91e3d8))

# [1.59.0](https://github.com/WatWowMap/ReactMap/compare/v1.58.2...v1.59.0) (2026-11-19)


### Features

* **pokemon:** show what the game shows in the popup icon ([cc62811](https://github.com/WatWowMap/ReactMap/commit/cc628117168fc5585bbb2a023b3218d75a709aa1)), closes [#442](https://github.com/WatWowMap/ReactMap/issues/442)

## [1.58.2](https://github.com/WatWowMap/ReactMap/compare/v1.58.1...v1.58.2) (2026-11-16)


### Bug Fixes

* **pokestop:** let the Decoy filter match unconfirmed Giovanni ([0638ea2](https://github.com/WatWowMap/ReactMap/commit/0638ea28e1bb1b89d69e550cdbb237accfa4d0be))

## [1.58.1](https://github.com/WatWowMap/ReactMap/compare/v1.58.0...v1.58.1) (2026-11-11)


### Bug Fixes

* **station:** keep every placed pokemon across multiple sources ([8142b3d](https://github.com/WatWowMap/ReactMap/commit/8142b3d27e9ee1e60f2e8e30548e7276e7f9db34))

# [1.58.0](https://github.com/WatWowMap/ReactMap/compare/v1.57.1...v1.58.0) (2026-11-10)


### Features

* **webhooks:** native PoracleNG v2 tracking rules, v1 via adapter ([#1273](https://github.com/WatWowMap/ReactMap/issues/1273)) ([d685632](https://github.com/WatWowMap/ReactMap/commit/d6856326ae1127b45dedcfb8121a533a9c3e0bda))

## [1.57.1](https://github.com/WatWowMap/ReactMap/compare/v1.57.0...v1.57.1) (2026-11-02)


### Bug Fixes

* **profile:** only offer account linking to local sign-ins ([#1261](https://github.com/WatWowMap/ReactMap/issues/1261)) ([f01a1a2](https://github.com/WatWowMap/ReactMap/commit/f01a1a22fda0f4e6886e98785bca8221173d1a4b))

# [1.57.0](https://github.com/WatWowMap/ReactMap/compare/v1.56.3...v1.57.0) (2026-11-01)


### Bug Fixes

* **geocoder:** answer empty when a reverse lookup finds no address ([677ac81](https://github.com/WatWowMap/ReactMap/commit/677ac8173d5db31827adca9e96b624d23709b31c))
* **search:** skip sources a fort search cannot query ([f56b021](https://github.com/WatWowMap/ReactMap/commit/f56b0216973f9435f659e82256bb76b4d5a22aeb))


### Features

* **discord:** accept user ids in roles lists ([b2fa07f](https://github.com/WatWowMap/ReactMap/commit/b2fa07ff2ff9107bea42fe5a691d95b2e8cb4bef))


### Performance Improvements

* **map:** make a pan cheap for every marker on the map ([5a9536f](https://github.com/WatWowMap/ReactMap/commit/5a9536fc5402ac9fe1b25028e1ff8a70c737ccee))
* **map:** rebuild a layer's markers only when its data changes ([4e9c564](https://github.com/WatWowMap/ReactMap/commit/4e9c564617d78a673746028f6fdea396d7a9ce2c))
* **map:** stop re-rendering every marker when a popup opens ([d4fc29e](https://github.com/WatWowMap/ReactMap/commit/d4fc29eb201f16e85acc119bf4a1426e6b422416))
* **pokemon:** build a marker's icon only when what it draws changes ([5dac9d3](https://github.com/WatWowMap/ReactMap/commit/5dac9d3075524fe363bd0dca8d7e3cca1409aa64))

## [1.56.3](https://github.com/WatWowMap/ReactMap/compare/v1.56.2...v1.56.3) (2026-11-01)


### Bug Fixes

* **holiday:** use standard Wikimedia thumbnail size and load images once ([#1278](https://github.com/WatWowMap/ReactMap/issues/1278)) ([5202ee2](https://github.com/WatWowMap/ReactMap/commit/5202ee2103953e1999b7dbdd90270685a591fcaa))

## [1.56.2](https://github.com/WatWowMap/ReactMap/compare/v1.56.1...v1.56.2) (2026-10-31)


### Bug Fixes

* **map:** cancel stale idle timer on repeated blur ([959d74b](https://github.com/WatWowMap/ReactMap/commit/959d74bd43804d947a6777bf4cbe8790c6e045b0)), closes [#1270](https://github.com/WatWowMap/ReactMap/issues/1270)

## [1.56.1](https://github.com/WatWowMap/ReactMap/compare/v1.56.0...v1.56.1) (2026-10-31)


### Bug Fixes

* **drawer:** stop scrolled selector grids from reopening blank ([3c493b6](https://github.com/WatWowMap/ReactMap/commit/3c493b6ff4e38a8e0a9b1b3c4885d164de86dc0f)), closes [#1275](https://github.com/WatWowMap/ReactMap/issues/1275)

# [1.56.0](https://github.com/WatWowMap/ReactMap/compare/v1.55.2...v1.56.0) (2026-10-31)


### Bug Fixes

* **pokestop:** key mega energy by temp evolution ([6827243](https://github.com/WatWowMap/ReactMap/commit/682724386b1c7ac82952e9e8222568a926f6881f)), closes [UnownHash/Golbat#432](https://github.com/UnownHash/Golbat/issues/432)
* **pokestop:** read Golbat quest temp evolution id ([8dfbcf6](https://github.com/WatWowMap/ReactMap/commit/8dfbcf663c3a0b45ea10977f08fbe2402af6e9cd)), closes [UnownHash/Golbat#432](https://github.com/UnownHash/Golbat/issues/432)


### Features

* **tappable:** support candy rewards ([9b78da7](https://github.com/WatWowMap/ReactMap/commit/9b78da74f0d4fc8298466effaef04a387a2afcdc)), closes [UnownHash/Golbat#428](https://github.com/UnownHash/Golbat/issues/428) [#1272](https://github.com/WatWowMap/ReactMap/issues/1272)

## [1.55.2](https://github.com/WatWowMap/ReactMap/compare/v1.55.1...v1.55.2) (2026-10-24)


### Bug Fixes

* **security:** bump body-parser to 2.4.0 ([d826f72](https://github.com/WatWowMap/ReactMap/commit/d826f72bf6161b1c2905074e4c0df89df97bc63a))

## [1.55.1](https://github.com/WatWowMap/ReactMap/compare/v1.55.0...v1.55.1) (2026-10-24)


### Bug Fixes

* **server:** restore request body inflation ([410570c](https://github.com/WatWowMap/ReactMap/commit/410570c06f831392c6d029419f40480ebf73b6c0))

# [1.55.0](https://github.com/WatWowMap/ReactMap/compare/v1.54.0...v1.55.0) (2026-10-24)


### Bug Fixes

* **security:** patch node2shell (CVE-2026-111497) ([e259ee4](https://github.com/WatWowMap/ReactMap/commit/e259ee4cbf799cd3028d54608ae202d41dca0536))


### Features

* **pokemon:** replace encounter ids with encrypted tokens ([19ba69e](https://github.com/WatWowMap/ReactMap/commit/19ba69ef5933aa8a52af22732d3e9fd1e751ab89))

# [1.54.0](https://github.com/WatWowMap/ReactMap/compare/v1.53.2...v1.54.0) (2026-10-20)


### Features

* **golbat:** discover instance capabilities from /api/status ([#1258](https://github.com/WatWowMap/ReactMap/issues/1258)) ([c83f93f](https://github.com/WatWowMap/ReactMap/commit/c83f93f6e61eeb8f403bf44d160510f1073807d3))

## [1.53.2](https://github.com/WatWowMap/ReactMap/compare/v1.53.1...v1.53.2) (2026-10-10)


### Bug Fixes

* **pokemon:** apply glow to background box instead of sprite ([70cfd77](https://github.com/WatWowMap/ReactMap/commit/70cfd77f44054ad3df4ab18720fa880934e9ee63))

## [1.53.1](https://github.com/WatWowMap/ReactMap/compare/v1.53.0...v1.53.1) (2026-10-04)


### Bug Fixes

* unknown station boss leaking all raid eggs ([5c7f260](https://github.com/WatWowMap/ReactMap/commit/5c7f260c6309e64714411791e03be9de96f483f4))

# [1.53.0](https://github.com/WatWowMap/ReactMap/compare/v1.52.0...v1.53.0) (2026-10-02)


### Bug Fixes

* apply to all applies to future ([77e7d09](https://github.com/WatWowMap/ReactMap/commit/77e7d0913bfabfd3a836cebfd3c1dd05b5fb9456))


### Features

* allow exclude upcoming for all stations ([1fc870d](https://github.com/WatWowMap/ReactMap/commit/1fc870d94bc0e3a53010367e213e18af399c3b27))

# [1.52.0](https://github.com/WatWowMap/ReactMap/compare/v1.51.4...v1.52.0) (2026-09-30)


### Features

* **auth:** support Telegram OAuth (OpenID Connect) ([25938dd](https://github.com/WatWowMap/ReactMap/commit/25938dd6de4a7f1be85984c5a3a676c69fed8145))

## [1.51.4](https://github.com/WatWowMap/ReactMap/compare/v1.51.3...v1.51.4) (2026-09-30)


### Bug Fixes

* **api:** enforce server-side perms on single-entity queries ([9922240](https://github.com/WatWowMap/ReactMap/commit/99222407839e6ec2d626bd3f0f61a05edf6204ac))

## [1.51.3](https://github.com/WatWowMap/ReactMap/compare/v1.51.2...v1.51.3) (2026-09-29)


### Bug Fixes

* missing lure tappable offset ([b752389](https://github.com/WatWowMap/ReactMap/commit/b752389c985b7b33d580d6366ad7f2036d535cf1))

## [1.51.2](https://github.com/WatWowMap/ReactMap/compare/v1.51.1...v1.51.2) (2026-09-24)


### Bug Fixes

* form collapsing for grunt reward ([79e7839](https://github.com/WatWowMap/ReactMap/commit/79e783979b92c956120a15bff248e6b13ab25b63))
* fort timestamp layout ([a408745](https://github.com/WatWowMap/ReactMap/commit/a408745739c5bf43d6277acdc35b51785430cd55))
* revoke access ([63c98ba](https://github.com/WatWowMap/ReactMap/commit/63c98baa13c943b2c9584e4399e8db82f5aab888)), closes [#1254](https://github.com/WatWowMap/ReactMap/issues/1254)

## [1.51.1](https://github.com/WatWowMap/ReactMap/compare/v1.51.0...v1.51.1) (2026-08-27)


### Bug Fixes

* **map:** remove legacy Carto tile fallback ([e7d6a87](https://github.com/WatWowMap/ReactMap/commit/e7d6a871313ac8cbb33f9c5949d4bc513637ec8a))
* remove carto tiles from default.json ([9891234](https://github.com/WatWowMap/ReactMap/commit/9891234b072b0f0fb30f8dbbd094cdbf9d5db87f))

# [1.51.0](https://github.com/WatWowMap/ReactMap/compare/v1.50.2...v1.51.0) (2026-08-25)


### Bug Fixes

* **geocoder:** correct the Photon mapping against a live index ([d3d9347](https://github.com/WatWowMap/ReactMap/commit/d3d9347356afb7d88ebbb1c76464d10315776707))
* **geocoder:** detect Nominatim's reverse shape on the Photon path ([73d14bd](https://github.com/WatWowMap/ReactMap/commit/73d14bd7ec0636ce5971146e2dc1ce62c9297a06))
* **geocoder:** do not query the upstream for an empty search ([02de8dc](https://github.com/WatWowMap/ReactMap/commit/02de8dc2586a67425681791bcef48cb8c4a7d175))
* **geocoder:** keep the caller's shape on failure and resolve district results ([0e168b6](https://github.com/WatWowMap/ReactMap/commit/0e168b6f1118feb7bc6df6d58bf18642606fe9f4))
* **geocoder:** make the provider mismatch observable against a real Nominatim host ([170258c](https://github.com/WatWowMap/ReactMap/commit/170258ce9e2d1e1089b08f282f4911bb42bea6ed))
* **geocoder:** narrow the Photon signature and carry neighborhood end to end ([70eedcd](https://github.com/WatWowMap/ReactMap/commit/70eedcd2c506748d9e04c2b3b1015b8bc37280af))
* **geocoder:** only inherit Poracle's provider alongside its URL ([b647126](https://github.com/WatWowMap/ReactMap/commit/b6471267dd66b2852abe3d68eb9d7c94d98a8458))
* **geocoder:** reject non-Nominatim problem bodies instead of passing a blank result ([6b37fd3](https://github.com/WatWowMap/ReactMap/commit/6b37fd3230d7828d673ca51732fa8d28b4510872))
* **geocoder:** report a Photon URL left on the Nominatim provider ([c1e868e](https://github.com/WatWowMap/ReactMap/commit/c1e868e518dfda4c3ad25f59d53c5cb51c47e75f))
* **geocoder:** stop a provider mismatch from crashing the server ([ddf394d](https://github.com/WatWowMap/ReactMap/commit/ddf394dfd11bd2134043ba96b7045734139cff93))
* **geocoder:** validate coordinates and keep transient failures out of provider advice ([fb398d7](https://github.com/WatWowMap/ReactMap/commit/fb398d783e06c3e80418d5610c55ed06e15c5a8b))


### Features

* **geocoder:** derive geocoderProvider from Poracle's remote config ([bbd43da](https://github.com/WatWowMap/ReactMap/commit/bbd43dae161869a566dcf4d3da76d6ccdbaaf14a))

## [1.50.2](https://github.com/WatWowMap/ReactMap/compare/v1.50.1...v1.50.2) (2026-08-23)


### Bug Fixes

* disable legacy pvp calc ([1ccb391](https://github.com/WatWowMap/ReactMap/commit/1ccb3914e4f5bb3840b0a52a880f3a338d412562))


### Reverts

* Revert "Update FUNDING.yml" ([4081a70](https://github.com/WatWowMap/ReactMap/commit/4081a70d1e65f9ad7c436184096834d4cec5d832))

## [1.50.1](https://github.com/WatWowMap/ReactMap/compare/v1.50.0...v1.50.1) (2026-08-20)


### Bug Fixes

* distinguish normal/unset form when they both spawn ([a32b97d](https://github.com/WatWowMap/ReactMap/commit/a32b97d0595a47bc2f5dca6e282a1899e4ebaa5e))

# [1.50.0](https://github.com/WatWowMap/ReactMap/compare/v1.49.2...v1.50.0) (2026-08-19)


### Features

* **geocoder:** add native Photon provider ([#1242](https://github.com/WatWowMap/ReactMap/issues/1242)) ([b3b9e81](https://github.com/WatWowMap/ReactMap/commit/b3b9e81762a5893a6e5966671767b679855fac61))
* showcase focus buddy support ([16bd28f](https://github.com/WatWowMap/ReactMap/commit/16bd28fe1db5a966012bd8205d2b1f373153666f)), closes [#1090](https://github.com/WatWowMap/ReactMap/issues/1090)

## [1.49.2](https://github.com/WatWowMap/ReactMap/compare/v1.49.1...v1.49.2) (2026-08-11)


### Bug Fixes

* exclude leaders+giovanni+decoy from rocket pokemon filtering ([7a4179e](https://github.com/WatWowMap/ReactMap/commit/7a4179e26a18c4cac9cfb1ba71769177ad1f25f6))
* rocket unknown form handling ([5ff1a48](https://github.com/WatWowMap/ReactMap/commit/5ff1a483227d658f4f829a7ffe7bba3e9caac370))

## [1.49.1](https://github.com/WatWowMap/ReactMap/compare/v1.49.0...v1.49.1) (2026-07-29)


### Bug Fixes

* move notifs to effects ([7746864](https://github.com/WatWowMap/ReactMap/commit/77468648b760f4213713e28821b3cdacf0bff2a8))

# [1.49.0](https://github.com/WatWowMap/ReactMap/compare/v1.48.4...v1.49.0) (2026-07-29)


### Bug Fixes

* in mem golbat pokemon search ([8816432](https://github.com/WatWowMap/ReactMap/commit/8816432149869e9e71b78ce8467aa977bb7f7140))
* randomize lure encounters ([3c4db92](https://github.com/WatWowMap/ReactMap/commit/3c4db92dbd0cf059a8cc2a5cb3d7b7317fd7f185))


### Features

* fort map-data consumer — gyms, stations & pokestops - with DNF filtering ([#1228](https://github.com/WatWowMap/ReactMap/issues/1228)) ([a9daf36](https://github.com/WatWowMap/ReactMap/commit/a9daf36081ac0262ee3f00dd40372299c84375fb)), closes [#1225](https://github.com/WatWowMap/ReactMap/issues/1225)

## [1.48.4](https://github.com/WatWowMap/ReactMap/compare/v1.48.3...v1.48.4) (2026-07-25)


### Bug Fixes

* more robust masterfile ([e68a4f9](https://github.com/WatWowMap/ReactMap/commit/e68a4f997a6f210a6645f8e1e18df19292186733))

## [1.48.3](https://github.com/WatWowMap/ReactMap/compare/v1.48.2...v1.48.3) (2026-07-24)


### Bug Fixes

* escape username ([f817d75](https://github.com/WatWowMap/ReactMap/commit/f817d758e2013e5ef6d87ecf173fb9d8b2900925))

## [1.48.2](https://github.com/WatWowMap/ReactMap/compare/v1.48.1...v1.48.2) (2026-07-24)


### Bug Fixes

* **webhooks:** stop GPS ticks overwriting the saved Poracle location ([#1231](https://github.com/WatWowMap/ReactMap/issues/1231)) ([0f27862](https://github.com/WatWowMap/ReactMap/commit/0f278626684fc193d0b72d2be6c40a1f77353e27))

## [1.48.1](https://github.com/WatWowMap/ReactMap/compare/v1.48.0...v1.48.1) (2026-07-22)


### Bug Fixes

* availability bootstrap ([520c1f1](https://github.com/WatWowMap/ReactMap/commit/520c1f157883252b558b57ff7afbff4438f6b1af))
* no more reward types ffs ([b4e2f71](https://github.com/WatWowMap/ReactMap/commit/b4e2f71c8cafe08f0505fc88938c2ff4577dee95))

# [1.48.0](https://github.com/WatWowMap/ReactMap/compare/v1.47.2...v1.48.0) (2026-07-21)


### Features

* mega branch resource icon support ([b35507f](https://github.com/WatWowMap/ReactMap/commit/b35507f086c9b6cf2ce11bc1946c74fc1feb1420))

## [1.47.2](https://github.com/WatWowMap/ReactMap/compare/v1.47.1...v1.47.2) (2026-07-21)


### Bug Fixes

* pokecoin amount methinks ([9f41f72](https://github.com/WatWowMap/ReactMap/commit/9f41f72bb39e4c7b033fd08544975661f9f63bcf))

## [1.47.1](https://github.com/WatWowMap/ReactMap/compare/v1.47.0...v1.47.1) (2026-07-21)


### Bug Fixes

* bounded early-exit ([b382a2c](https://github.com/WatWowMap/ReactMap/commit/b382a2c02cf2a6c42fd0b6663e203177a4af6d34))
* quest target filtering logic ([96e59d6](https://github.com/WatWowMap/ReactMap/commit/96e59d6fab18bc5b7474f8c592eb9dd16485eacc))

# [1.47.0](https://github.com/WatWowMap/ReactMap/compare/v1.46.0...v1.47.0) (2026-07-21)


### Features

* support PokéCoin quest filtering ([1d5d142](https://github.com/WatWowMap/ReactMap/commit/1d5d14266032c947a03224ef3f23b7cce0c89a51))

# [1.46.0](https://github.com/WatWowMap/ReactMap/compare/v1.45.1...v1.46.0) (2026-07-11)


### Features

* mega branch resource with fallback ([8756f38](https://github.com/WatWowMap/ReactMap/commit/8756f38f964c7a330e16fb57888795e5bbd5da16))

## [1.45.1](https://github.com/WatWowMap/ReactMap/compare/v1.45.0...v1.45.1) (2026-07-05)


### Bug Fixes

* **scanArea:** prevent crash when area feature has no name/key ([#1225](https://github.com/WatWowMap/ReactMap/issues/1225)) ([#1226](https://github.com/WatWowMap/ReactMap/issues/1226)) ([2df8c9e](https://github.com/WatWowMap/ReactMap/commit/2df8c9e7de2fc7e21ae9cc92e8fd0cadbfb038d6))

# [1.45.0](https://github.com/WatWowMap/ReactMap/compare/v1.44.3...v1.45.0) (2026-07-05)


### Bug Fixes

* invasion reward icon size logic ([4806148](https://github.com/WatWowMap/ReactMap/commit/48061482ba81921e469f44e670acf74c0bea3405))


### Features

* client option to use invasion rewards as marker ([7b24b32](https://github.com/WatWowMap/ReactMap/commit/7b24b3208f867388dfe3b3289e62af4fdb06209f))
* questLayerMode defaulting to non_ar ([925c8ed](https://github.com/WatWowMap/ReactMap/commit/925c8ed32dd26f1ac2ed75c257ff50bce7e6a78a))

## [1.44.3](https://github.com/WatWowMap/ReactMap/compare/v1.44.2...v1.44.3) (2026-06-18)


### Bug Fixes

* setLongTimeout ([4763f4b](https://github.com/WatWowMap/ReactMap/commit/4763f4bc6a47fd7278cbe89aa1d9abbe0edf600d))

## [1.44.2](https://github.com/WatWowMap/ReactMap/compare/v1.44.1...v1.44.2) (2026-06-16)


### Bug Fixes

* recovering locate control ([2a4f8ea](https://github.com/WatWowMap/ReactMap/commit/2a4f8ea4d2a0fc0473a11cbad865f17887e06fdf))

## [1.44.1](https://github.com/WatWowMap/ReactMap/compare/v1.44.0...v1.44.1) (2026-06-05)


### Bug Fixes

* expand/collapse disabled not follow blocked ([654a06f](https://github.com/WatWowMap/ReactMap/commit/654a06f525ea6806859397ffd76f7a47827286c2))

# [1.44.0](https://github.com/WatWowMap/ReactMap/compare/v1.43.2...v1.44.0) (2026-06-05)


### Features

* multi-battle for stations ([#1205](https://github.com/WatWowMap/ReactMap/issues/1205)) ([e9920fc](https://github.com/WatWowMap/ReactMap/commit/e9920fc37f90cfd166658eb557d15658f0ec722a))

## [1.43.2](https://github.com/WatWowMap/ReactMap/compare/v1.43.1...v1.43.2) (2026-05-29)


### Bug Fixes

* advanced control disabled state ([52e2c1a](https://github.com/WatWowMap/ReactMap/commit/52e2c1aaac090eb1209724501a7a5522c7352730))

## [1.43.1](https://github.com/WatWowMap/ReactMap/compare/v1.43.0...v1.43.1) (2026-05-11)


### Bug Fixes

* invasion filtering ([94510ee](https://github.com/WatWowMap/ReactMap/commit/94510eeaad324c9de6d356d00dffc5dee021cfe0))

# [1.43.0](https://github.com/WatWowMap/ReactMap/compare/v1.42.0...v1.43.0) (2026-05-10)


### Bug Fixes

* **server:** tolerate scanner source failures ([eacf29e](https://github.com/WatWowMap/ReactMap/commit/eacf29e2628e322080bb11fd60dc29668a1b1ec8))


### Features

* enhanced graphics gates pulsing locating dot ([5b4802d](https://github.com/WatWowMap/ReactMap/commit/5b4802ddfab1d29ecbd1e35725d71b682024457a))
* **settings:** add enhanced graphics toggle ([0cb07ad](https://github.com/WatWowMap/ReactMap/commit/0cb07add3e3ce25e064215634044220f5fe96b2e))

# [1.42.0](https://github.com/WatWowMap/ReactMap/compare/v1.41.2...v1.42.0) (2026-04-21)


### Features

* raid/max battle gender filtering ([059427a](https://github.com/WatWowMap/ReactMap/commit/059427a6b64f4f18e3f27c2f4795984fe6828535))

## [1.41.2](https://github.com/WatWowMap/ReactMap/compare/v1.41.1...v1.41.2) (2026-04-19)


### Bug Fixes

* change scan-on-demand dialog to notification ([b77145d](https://github.com/WatWowMap/ReactMap/commit/b77145dd8e037f0916d72c6a84e76fbb9584bde8))
* keep drawer scroll position ([a242e84](https://github.com/WatWowMap/ReactMap/commit/a242e842acaf9f5526491c7a294b8a677979b48f))
* perms cleanup ([c513936](https://github.com/WatWowMap/ReactMap/commit/c513936fe84f5c863644fe90555de73c723d7a44))
* **pokestops:** align incident blocker visibility across markers and popups ([8acf245](https://github.com/WatWowMap/ReactMap/commit/8acf245983402e9e14ef78f628fae217c1e23000))
* properly set default discord auth as none ([3670810](https://github.com/WatWowMap/ReactMap/commit/3670810193e1c74bcd8352825083c069b33b1bff))
* restore drawer sublist scroll positions ([8950dd5](https://github.com/WatWowMap/ReactMap/commit/8950dd56745be7ee591ccfffe6e97b6cfafb34fc))
* weather icon uses wrong time of day for wild ([5944452](https://github.com/WatWowMap/ReactMap/commit/594445268ca027b8f2b1d9c8edce70208b23c49d))
* weather update consistency ([184ac2f](https://github.com/WatWowMap/ReactMap/commit/184ac2fa3fbc372d896f70bf36277fa1dd2e6a22))

## [1.41.2-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.41.2-develop.4...v1.41.2-develop.5) (2026-04-19)


### Bug Fixes

* perms cleanup ([c513936](https://github.com/WatWowMap/ReactMap/commit/c513936fe84f5c863644fe90555de73c723d7a44))

## [1.41.2-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.41.2-develop.3...v1.41.2-develop.4) (2026-04-04)


### Bug Fixes

* restore drawer sublist scroll positions ([8950dd5](https://github.com/WatWowMap/ReactMap/commit/8950dd56745be7ee591ccfffe6e97b6cfafb34fc))

## [1.41.2-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.41.2-develop.2...v1.41.2-develop.3) (2026-04-03)


### Bug Fixes

* weather update consistency ([184ac2f](https://github.com/WatWowMap/ReactMap/commit/184ac2fa3fbc372d896f70bf36277fa1dd2e6a22))

## [1.41.2-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.41.2-develop.1...v1.41.2-develop.2) (2026-04-03)


### Bug Fixes

* keep drawer scroll position ([a242e84](https://github.com/WatWowMap/ReactMap/commit/a242e842acaf9f5526491c7a294b8a677979b48f))
* properly set default discord auth as none ([3670810](https://github.com/WatWowMap/ReactMap/commit/3670810193e1c74bcd8352825083c069b33b1bff))

## [1.41.2-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.41.1...v1.41.2-develop.1) (2026-03-26)


### Bug Fixes

* change scan-on-demand dialog to notification ([b77145d](https://github.com/WatWowMap/ReactMap/commit/b77145dd8e037f0916d72c6a84e76fbb9584bde8))
* **pokestops:** align incident blocker visibility across markers and popups ([8acf245](https://github.com/WatWowMap/ReactMap/commit/8acf245983402e9e14ef78f628fae217c1e23000))
* weather icon uses wrong time of day for wild ([5944452](https://github.com/WatWowMap/ReactMap/commit/594445268ca027b8f2b1d9c8edce70208b23c49d))

## [1.41.1](https://github.com/WatWowMap/ReactMap/compare/v1.41.0...v1.41.1) (2026-03-15)


### Bug Fixes

* workflow git creds ([e5dc6f9](https://github.com/WatWowMap/ReactMap/commit/e5dc6f90d14fa1afb8a75bb9bdb2246213ff1c88))

# [1.41.0-develop.12](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.11...v1.41.0-develop.12) (2026-03-15)


### Bug Fixes

* weather icon uses wrong time of day for wild ([5944452](https://github.com/WatWowMap/ReactMap/commit/594445268ca027b8f2b1d9c8edce70208b23c49d))

# [1.41.0](https://github.com/WatWowMap/ReactMap/compare/v1.40.1...v1.41.0) (2026-03-15)


### Bug Fixes

* area reload ([cea3141](https://github.com/WatWowMap/ReactMap/commit/cea3141386d804f502e83e89b9bf92da93102a5d))
* battle/raid filtering race condition ([2a9cbbf](https://github.com/WatWowMap/ReactMap/commit/2a9cbbf180313064830a524f86eae62f41b6b87b))
* battle/raid icon max height ([497f350](https://github.com/WatWowMap/ReactMap/commit/497f3504a4ea6000184c9df30c5a3c3e76d65d80))
* ditto shenanigans ([#1193](https://github.com/WatWowMap/ReactMap/issues/1193)) ([647a175](https://github.com/WatWowMap/ReactMap/commit/647a1758e6c3ab0dc4340c7a4b6fe8cc88e00084))
* escape gpx xml ([#1186](https://github.com/WatWowMap/ReactMap/issues/1186)) ([7bd5ce1](https://github.com/WatWowMap/ReactMap/commit/7bd5ce10d3e8aa6f64faac8d3d9773c589d6a28e))
* ground raid/battle icons ([cd01a92](https://github.com/WatWowMap/ReactMap/commit/cd01a92bda81f786ca2c14f10df8cc4489163fd6))
* hidden power in raids are fighting type ([018ba93](https://github.com/WatWowMap/ReactMap/commit/018ba93642eee0a08d2a864c1a04998ff63503a9))
* im dumdum ([ce37e2a](https://github.com/WatWowMap/ReactMap/commit/ce37e2a9123ea2808cde3f3f130361055141ae63))
* logic bug in loading non-clustered elements ([#1161](https://github.com/WatWowMap/ReactMap/issues/1161)) ([a2c7f17](https://github.com/WatWowMap/ReactMap/commit/a2c7f17e02ff7cd5467d4bf5ccd8b13a444ba725))
* more robust discord handling ([#1181](https://github.com/WatWowMap/ReactMap/issues/1181)) ([b579ded](https://github.com/WatWowMap/ReactMap/commit/b579dedeb196fb4d8b1da025e325049bfd7833e8))
* no scrollbars plz ([907ca33](https://github.com/WatWowMap/ReactMap/commit/907ca331beb1fe81dd671732d5ebe1980d8d6faa))
* pokemon onlyManualId filter in expert sql mode ([ee176da](https://github.com/WatWowMap/ReactMap/commit/ee176da3749c27b33aa659ba432706ad5c19951b))
* properly migrate to express 5 ([3907656](https://github.com/WatWowMap/ReactMap/commit/390765696dbdcd89ed2fd57b16d41ecc2725a1b9))
* remove extra Forms ([0f157ed](https://github.com/WatWowMap/ReactMap/commit/0f157edba37eb727fdb9f4a5b96bdf417298cdfc))
* sentry node version ([8640ee0](https://github.com/WatWowMap/ReactMap/commit/8640ee0da68cc2a23e4d12e472b109a6628507c6))
* showcase icons display ([b626d3d](https://github.com/WatWowMap/ReactMap/commit/b626d3d37c18b5ef6261f02b105796fdb8ce011f))
* weather icon in pokemon background popup ([21b50f5](https://github.com/WatWowMap/ReactMap/commit/21b50f51b81bf6f7723753a4f77289ead99c51e7))


### Features

* ar/no-ar quest dot badge ([8adba28](https://github.com/WatWowMap/ReactMap/commit/8adba286fea81d194e0dd4b7da5c680f6499b697))
* default clientPrompt to none to skip permission reapproval ([d3ea283](https://github.com/WatWowMap/ReactMap/commit/d3ea283b5eacda18b9f4725e50e5353a955a363d))
* dynamic placed Pokemon dropdown height ([8a0447c](https://github.com/WatWowMap/ReactMap/commit/8a0447c3e9d7df9c4aa9add657a234a1bc59b412))
* support stationed pokemon extras ([4f5aace](https://github.com/WatWowMap/ReactMap/commit/4f5aace285285d55e3a946fb2f465b7609a9caea))

# [1.41.0-develop.11](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.10...v1.41.0-develop.11) (2026-03-15)


### Bug Fixes

* sentry node version ([8640ee0](https://github.com/WatWowMap/ReactMap/commit/8640ee0da68cc2a23e4d12e472b109a6628507c6))

# [1.41.0-develop.10](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.9...v1.41.0-develop.10) (2026-03-10)


### Bug Fixes

* ditto shenanigans ([#1193](https://github.com/WatWowMap/ReactMap/issues/1193)) ([647a175](https://github.com/WatWowMap/ReactMap/commit/647a1758e6c3ab0dc4340c7a4b6fe8cc88e00084))

# [1.41.0-develop.9](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.8...v1.41.0-develop.9) (2026-02-19)


### Bug Fixes

* pokemon onlyManualId filter in expert sql mode ([ee176da](https://github.com/WatWowMap/ReactMap/commit/ee176da3749c27b33aa659ba432706ad5c19951b))

# [1.41.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.7...v1.41.0-develop.8) (2026-02-18)


### Bug Fixes

* hidden power in raids are fighting type ([018ba93](https://github.com/WatWowMap/ReactMap/commit/018ba93642eee0a08d2a864c1a04998ff63503a9))

# [1.41.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.6...v1.41.0-develop.7) (2026-02-17)


### Bug Fixes

* properly migrate to express 5 ([3907656](https://github.com/WatWowMap/ReactMap/commit/390765696dbdcd89ed2fd57b16d41ecc2725a1b9))

# [1.41.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.5...v1.41.0-develop.6) (2026-02-16)


### Bug Fixes

* im dumdum ([ce37e2a](https://github.com/WatWowMap/ReactMap/commit/ce37e2a9123ea2808cde3f3f130361055141ae63))
* showcase icons display ([b626d3d](https://github.com/WatWowMap/ReactMap/commit/b626d3d37c18b5ef6261f02b105796fdb8ce011f))


### Features

* ar/no-ar quest dot badge ([8adba28](https://github.com/WatWowMap/ReactMap/commit/8adba286fea81d194e0dd4b7da5c680f6499b697))

# [1.41.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.4...v1.41.0-develop.5) (2026-01-08)


### Bug Fixes

* escape gpx xml ([#1186](https://github.com/WatWowMap/ReactMap/issues/1186)) ([7bd5ce1](https://github.com/WatWowMap/ReactMap/commit/7bd5ce10d3e8aa6f64faac8d3d9773c589d6a28e))

# [1.41.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.3...v1.41.0-develop.4) (2025-12-31)


### Bug Fixes

* area reload ([cea3141](https://github.com/WatWowMap/ReactMap/commit/cea3141386d804f502e83e89b9bf92da93102a5d))

# [1.41.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.2...v1.41.0-develop.3) (2025-12-16)


### Bug Fixes

* logic bug in loading non-clustered elements ([#1161](https://github.com/WatWowMap/ReactMap/issues/1161)) ([a2c7f17](https://github.com/WatWowMap/ReactMap/commit/a2c7f17e02ff7cd5467d4bf5ccd8b13a444ba725))
* more robust discord handling ([#1181](https://github.com/WatWowMap/ReactMap/issues/1181)) ([b579ded](https://github.com/WatWowMap/ReactMap/commit/b579dedeb196fb4d8b1da025e325049bfd7833e8))


### Features

* default clientPrompt to none to skip permission reapproval ([d3ea283](https://github.com/WatWowMap/ReactMap/commit/d3ea283b5eacda18b9f4725e50e5353a955a363d))

# [1.41.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.41.0-develop.1...v1.41.0-develop.2) (2025-12-15)


### Bug Fixes

* remove extra Forms ([0f157ed](https://github.com/WatWowMap/ReactMap/commit/0f157edba37eb727fdb9f4a5b96bdf417298cdfc))

# [1.41.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.40.2-develop.1...v1.41.0-develop.1) (2025-12-11)


### Bug Fixes

* battle/raid icon max height ([497f350](https://github.com/WatWowMap/ReactMap/commit/497f3504a4ea6000184c9df30c5a3c3e76d65d80))
* no scrollbars plz ([907ca33](https://github.com/WatWowMap/ReactMap/commit/907ca331beb1fe81dd671732d5ebe1980d8d6faa))


### Features

* dynamic placed Pokemon dropdown height ([8a0447c](https://github.com/WatWowMap/ReactMap/commit/8a0447c3e9d7df9c4aa9add657a234a1bc59b412))
* support stationed pokemon extras ([4f5aace](https://github.com/WatWowMap/ReactMap/commit/4f5aace285285d55e3a946fb2f465b7609a9caea))

## [1.40.2-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.40.1...v1.40.2-develop.1) (2025-12-10)


### Bug Fixes

* battle/raid filtering race condition ([2a9cbbf](https://github.com/WatWowMap/ReactMap/commit/2a9cbbf180313064830a524f86eae62f41b6b87b))
* ground raid/battle icons ([cd01a92](https://github.com/WatWowMap/ReactMap/commit/cd01a92bda81f786ca2c14f10df8cc4489163fd6))
* weather icon in pokemon background popup ([21b50f5](https://github.com/WatWowMap/ReactMap/commit/21b50f51b81bf6f7723753a4f77289ead99c51e7))

## [1.40.1](https://github.com/WatWowMap/ReactMap/compare/v1.40.0...v1.40.1) (2025-12-09)


### Bug Fixes

* flyTo stops location following ([08e4eac](https://github.com/WatWowMap/ReactMap/commit/08e4eac27a2d6e1e804339ac3c887f5051e248e0))
* incorrect escape shiny rate tooltip ([ebf31da](https://github.com/WatWowMap/ReactMap/commit/ebf31da2af9528e686130da6aa8e7f52f77e0d18)), closes [#1160](https://github.com/WatWowMap/ReactMap/issues/1160)
* locatecontrol ([754e544](https://github.com/WatWowMap/ReactMap/commit/754e54446059c0a4f0c5200b193b3a73972b43a4))
* missing translations ([238f602](https://github.com/WatWowMap/ReactMap/commit/238f6021eec53b12ec4a1ad1a1080d0718293b02))
* stationed pokemon not updating in popup ([cb3ff09](https://github.com/WatWowMap/ReactMap/commit/cb3ff095fb312133579a87884d391d2a4ee0afe7))

## [1.40.1-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.40.1-develop.4...v1.40.1-develop.5) (2025-12-09)


### Bug Fixes

* flyTo stops location following ([08e4eac](https://github.com/WatWowMap/ReactMap/commit/08e4eac27a2d6e1e804339ac3c887f5051e248e0))

## [1.40.1-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.40.1-develop.3...v1.40.1-develop.4) (2025-12-04)


### Bug Fixes

* locatecontrol ([754e544](https://github.com/WatWowMap/ReactMap/commit/754e54446059c0a4f0c5200b193b3a73972b43a4))

## [1.40.1-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.40.1-develop.2...v1.40.1-develop.3) (2025-11-25)


### Bug Fixes

* missing translations ([238f602](https://github.com/WatWowMap/ReactMap/commit/238f6021eec53b12ec4a1ad1a1080d0718293b02))

## [1.40.1-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.40.1-develop.1...v1.40.1-develop.2) (2025-11-25)


### Bug Fixes

* incorrect escape shiny rate tooltip ([ebf31da](https://github.com/WatWowMap/ReactMap/commit/ebf31da2af9528e686130da6aa8e7f52f77e0d18)), closes [#1160](https://github.com/WatWowMap/ReactMap/issues/1160)

## [1.40.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.40.0...v1.40.1-develop.1) (2025-11-24)


### Bug Fixes

* stationed pokemon not updating in popup ([cb3ff09](https://github.com/WatWowMap/ReactMap/commit/cb3ff095fb312133579a87884d391d2a4ee0afe7))

# [1.40.0](https://github.com/WatWowMap/ReactMap/compare/v1.39.0...v1.40.0) (2025-11-24)


### Bug Fixes

* alias support for cooldown ([73e8157](https://github.com/WatWowMap/ReactMap/commit/73e815794f630c5b9297bf0833b95b6c7ac12f59))
* always show end route count ([5226575](https://github.com/WatWowMap/ReactMap/commit/5226575ba463923ab32a3c74345f0585dda10072))
* apply to all should flip global ([5c23140](https://github.com/WatWowMap/ReactMap/commit/5c23140b0809221b86854cab76c1ae529c7d6a98))
* backup error handling ([c6585e6](https://github.com/WatWowMap/ReactMap/commit/c6585e64ee9bdbb7b0317ed60937651e1ca5f0f9))
* battle popup caching issue ([8cac1ce](https://github.com/WatWowMap/ReactMap/commit/8cac1ce4914911680f1d03dbfb9a0bc663657166))
* better hoverability on shiny rate ([e29a68b](https://github.com/WatWowMap/ReactMap/commit/e29a68b70c5ad1b724ca36a6ab2322006b8ba0a6))
* default icon/audio selection ([248edda](https://github.com/WatWowMap/ReactMap/commit/248eddaf8049f3df22960630b455cbc9df43cc98))
* dup gym pokemon ([d099945](https://github.com/WatWowMap/ReactMap/commit/d099945d55c55a3e5c51a8f507507fc6ba6f273b))
* dup keys ([91f1f58](https://github.com/WatWowMap/ReactMap/commit/91f1f58dfd3e40ee4689fe49724db6b43f6a6c30))
* eggs available ([48580d1](https://github.com/WatWowMap/ReactMap/commit/48580d1ab9e6dfe1233974d25542e810703dc115))
* expert filter per-Pokemon ([f06fae8](https://github.com/WatWowMap/ReactMap/commit/f06fae8155fb3b1c2d2f4bc745bb57d0811f4822))
* extra space around placed pokemon ([898e1e2](https://github.com/WatWowMap/ReactMap/commit/898e1e2b936d02787f1fa2260780b28dd6cd31d3))
* fix AdvAccordion backgroundColor ([4061ee2](https://github.com/WatWowMap/ReactMap/commit/4061ee23c4376098ebc1c5e3efaea1a97e1d50a3))
* gym range color should dynamically update ([7f9f95b](https://github.com/WatWowMap/ReactMap/commit/7f9f95b6df1bddd8fe21ed49a61969bf404e82e4))
* improve touch tooltip experience ([945c24a](https://github.com/WatWowMap/ReactMap/commit/945c24af97d772a93ac7a7a603a67559f30e7b57))
* isolate pokemon popup open state ([dc5fdc0](https://github.com/WatWowMap/ReactMap/commit/dc5fdc0d0c71a53e6862865d6d84ffbcee9730db))
* more robust translation fetching ([eaa2acf](https://github.com/WatWowMap/ReactMap/commit/eaa2acf712a5ec8dfad224aadcb18002a520e79c))
* pvp50 enabled by default ([ad2df83](https://github.com/WatWowMap/ReactMap/commit/ad2df839bbce9ba8f269cf0f92408eeb28726201))
* refine gym defender time ([30106c2](https://github.com/WatWowMap/ReactMap/commit/30106c28290c0b9048b089752fab437f593ee6f2))
* refine station timer ([1353beb](https://github.com/WatWowMap/ReactMap/commit/1353beb65254b5f44a8c659803fe8d778fb8d788))
* resetState respects server default ([e85f1e4](https://github.com/WatWowMap/ReactMap/commit/e85f1e413d93b91c3bbf009026c7c2e67bd3a4b7))
* route badge color should be consistent with their roles ([0c32962](https://github.com/WatWowMap/ReactMap/commit/0c32962e75d252d0f83493fb4ae345fad991c647))
* route crash ([206f558](https://github.com/WatWowMap/ReactMap/commit/206f5581f39ecb86b05486ca3fe051036fbcfe76))
* seen raid level ([6c543c3](https://github.com/WatWowMap/ReactMap/commit/6c543c3cbf20b9ac58c431de81848c644f774209))
* self loop route counting ([e415caa](https://github.com/WatWowMap/ReactMap/commit/e415caae0aaa615ffab8fb0274894caf0d2764d7))
* separate station/battle opacity ([ccdbcec](https://github.com/WatWowMap/ReactMap/commit/ccdbcec52f1b25410dcc3dc31ea56719fde734dd))
* showcase icon missing when invasion blocked ([12e6512](https://github.com/WatWowMap/ReactMap/commit/12e6512c9e9204524ecc98719e3bcea170de393c))
* station display ([3d72e14](https://github.com/WatWowMap/ReactMap/commit/3d72e144835bae9659f842fbe5b0604bfd4e3256))
* stationed pokemon maxHeight ([5c46dbd](https://github.com/WatWowMap/ReactMap/commit/5c46dbde0f5cbda6bab6a33616676f38aea54c6a)), closes [#1078](https://github.com/WatWowMap/ReactMap/issues/1078)
* unknown_costume translatable ([3f4bb57](https://github.com/WatWowMap/ReactMap/commit/3f4bb5794d19755ac3f94e9d4dc0c4471cfbca57))
* update for Golbat [#312](https://github.com/WatWowMap/ReactMap/issues/312) ([#1151](https://github.com/WatWowMap/ReactMap/issues/1151)) ([3bd05d4](https://github.com/WatWowMap/ReactMap/commit/3bd05d42fd629b6f4819011d02b2f8056b6c290d))


### Features

* (quest) pokemon background on map ([0676dd4](https://github.com/WatWowMap/ReactMap/commit/0676dd48270e3d50fd6be89e417a2479f7993ba4))
* background support in popups ([#1152](https://github.com/WatWowMap/ReactMap/issues/1152)) ([3354ef7](https://github.com/WatWowMap/ReactMap/commit/3354ef798e7aef95d0fc8feb5e077e5d9ebf7cf1))
* better nearby pokemon display and randomization ([425f840](https://github.com/WatWowMap/ReactMap/commit/425f8401c3f49000169d68ad20860bd2db1f8d7b))
* configurable inactive station limit ([f8efbcd](https://github.com/WatWowMap/ReactMap/commit/f8efbcdb6849e067d967b0e1ed75110c84f6dc93))
* cooldown bypass ([#1137](https://github.com/WatWowMap/ReactMap/issues/1137)) ([9ceefef](https://github.com/WatWowMap/ReactMap/commit/9ceefef1b1a64eb49b40b179f3450e1e5b2c1ff0))
* display amount in quest tooltip ([5e57d50](https://github.com/WatWowMap/ReactMap/commit/5e57d502f85dfc43370aa4e2f6262fad3ee0c5af))
* estimated max battle cp ([275f6f4](https://github.com/WatWowMap/ReactMap/commit/275f6f4e2ff44de57de0c49fa1f18fc7da96a70b))
* expired stations ([0521045](https://github.com/WatWowMap/ReactMap/commit/0521045f597aa755b3ec8b37b19022f9c280d765))
* faster extraUserFields ([#1144](https://github.com/WatWowMap/ReactMap/issues/1144)) ([2216787](https://github.com/WatWowMap/ReactMap/commit/2216787b14a09e1297835bfa47c8ab746b89925e))
* gym defender updates every second ([e99d020](https://github.com/WatWowMap/ReactMap/commit/e99d02090dcbe1dad3cab3fd066f4231bc35603a))
* jump to area ([#1149](https://github.com/WatWowMap/ReactMap/issues/1149)) ([179ca24](https://github.com/WatWowMap/ReactMap/commit/179ca24e7230944b823041a71384143875e7d559))
* max battle stats display ([211e0ea](https://github.com/WatWowMap/ReactMap/commit/211e0ea35897e0ecf793c8d2bc4e2ba535505cb8))
* mega energy marker can be taller ([5dad220](https://github.com/WatWowMap/ReactMap/commit/5dad22056d171ee108b8e819ca6c193f01f1eb67))
* more compact pokestop marker ([622ae3d](https://github.com/WatWowMap/ReactMap/commit/622ae3d184c6fffe0d3288f2fb07a52d3313c8b8))
* persistent popups ([5cd5be0](https://github.com/WatWowMap/ReactMap/commit/5cd5be0371842e67473e3c7764ab8a7e0b92e153)), closes [#1135](https://github.com/WatWowMap/ReactMap/issues/1135)
* quest bread mode ([b0fcf4f](https://github.com/WatWowMap/ReactMap/commit/b0fcf4fd2ea132a18058b1a3f40db07f31ade2b0))
* reworked placed pokemon in station popup ([252f327](https://github.com/WatWowMap/ReactMap/commit/252f32700a080f1ebe59fb916d044f74fdc8a9f4))
* search auto focus ([29f1cef](https://github.com/WatWowMap/ReactMap/commit/29f1cefd59203a197b719a5b61f12ae99f0e8099))
* show caught Pokemon in raid popup ([95eda89](https://github.com/WatWowMap/ReactMap/commit/95eda897e98fd77b67d1db204cf8c4f303a10564))
* support tappable seen_type ([c74c607](https://github.com/WatWowMap/ReactMap/commit/c74c607e8a3aa1fc80f867a3b5a21a4f0c63e9aa))
* tappable from lure in popup ([69ce017](https://github.com/WatWowMap/ReactMap/commit/69ce0171f417ef4939eb4ca5539be4e40bd5bfa3))
* tappables ([#1143](https://github.com/WatWowMap/ReactMap/issues/1143)) ([943019f](https://github.com/WatWowMap/ReactMap/commit/943019f2f36c659b174cde327e1acbcfc1ad95d2))

# [1.40.0-develop.34](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.33...v1.40.0-develop.34) (2025-11-23)


### Bug Fixes

* refine gym defender time ([30106c2](https://github.com/WatWowMap/ReactMap/commit/30106c28290c0b9048b089752fab437f593ee6f2))

# [1.40.0-develop.33](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.32...v1.40.0-develop.33) (2025-11-23)


### Features

* show caught Pokemon in raid popup ([95eda89](https://github.com/WatWowMap/ReactMap/commit/95eda897e98fd77b67d1db204cf8c4f303a10564))

# [1.40.0-develop.32](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.31...v1.40.0-develop.32) (2025-11-23)


### Features

* gym defender updates every second ([e99d020](https://github.com/WatWowMap/ReactMap/commit/e99d02090dcbe1dad3cab3fd066f4231bc35603a))

# [1.40.0-develop.31](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.30...v1.40.0-develop.31) (2025-11-23)


### Bug Fixes

* fix AdvAccordion backgroundColor ([4061ee2](https://github.com/WatWowMap/ReactMap/commit/4061ee23c4376098ebc1c5e3efaea1a97e1d50a3))

# [1.40.0-develop.30](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.29...v1.40.0-develop.30) (2025-11-23)


### Features

* (quest) pokemon background on map ([0676dd4](https://github.com/WatWowMap/ReactMap/commit/0676dd48270e3d50fd6be89e417a2479f7993ba4))

# [1.40.0-develop.29](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.28...v1.40.0-develop.29) (2025-11-20)


### Bug Fixes

* resetState respects server default ([e85f1e4](https://github.com/WatWowMap/ReactMap/commit/e85f1e413d93b91c3bbf009026c7c2e67bd3a4b7))

# [1.40.0-develop.28](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.27...v1.40.0-develop.28) (2025-11-20)


### Bug Fixes

* alias support for cooldown ([73e8157](https://github.com/WatWowMap/ReactMap/commit/73e815794f630c5b9297bf0833b95b6c7ac12f59))


### Features

* cooldown bypass ([#1137](https://github.com/WatWowMap/ReactMap/issues/1137)) ([9ceefef](https://github.com/WatWowMap/ReactMap/commit/9ceefef1b1a64eb49b40b179f3450e1e5b2c1ff0))

# [1.40.0-develop.27](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.26...v1.40.0-develop.27) (2025-11-20)


### Bug Fixes

* more robust translation fetching ([eaa2acf](https://github.com/WatWowMap/ReactMap/commit/eaa2acf712a5ec8dfad224aadcb18002a520e79c))

# [1.40.0-develop.26](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.25...v1.40.0-develop.26) (2025-11-20)


### Bug Fixes

* extra space around placed pokemon ([898e1e2](https://github.com/WatWowMap/ReactMap/commit/898e1e2b936d02787f1fa2260780b28dd6cd31d3))


### Features

* reworked placed pokemon in station popup ([252f327](https://github.com/WatWowMap/ReactMap/commit/252f32700a080f1ebe59fb916d044f74fdc8a9f4))

# [1.40.0-develop.25](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.24...v1.40.0-develop.25) (2025-11-20)


### Bug Fixes

* default icon/audio selection ([248edda](https://github.com/WatWowMap/ReactMap/commit/248eddaf8049f3df22960630b455cbc9df43cc98))
* improve touch tooltip experience ([945c24a](https://github.com/WatWowMap/ReactMap/commit/945c24af97d772a93ac7a7a603a67559f30e7b57))

# [1.40.0-develop.24](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.23...v1.40.0-develop.24) (2025-11-13)


### Bug Fixes

* seen raid level ([6c543c3](https://github.com/WatWowMap/ReactMap/commit/6c543c3cbf20b9ac58c431de81848c644f774209))
* unknown_costume translatable ([3f4bb57](https://github.com/WatWowMap/ReactMap/commit/3f4bb5794d19755ac3f94e9d4dc0c4471cfbca57))

# [1.40.0-develop.23](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.22...v1.40.0-develop.23) (2025-11-07)


### Features

* better nearby pokemon display and randomization ([425f840](https://github.com/WatWowMap/ReactMap/commit/425f8401c3f49000169d68ad20860bd2db1f8d7b))

# [1.40.0-develop.22](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.21...v1.40.0-develop.22) (2025-11-02)


### Bug Fixes

* eggs available ([48580d1](https://github.com/WatWowMap/ReactMap/commit/48580d1ab9e6dfe1233974d25542e810703dc115))

# [1.40.0-develop.21](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.20...v1.40.0-develop.21) (2025-10-30)


### Bug Fixes

* dup gym pokemon ([d099945](https://github.com/WatWowMap/ReactMap/commit/d099945d55c55a3e5c51a8f507507fc6ba6f273b))
* expert filter per-Pokemon ([f06fae8](https://github.com/WatWowMap/ReactMap/commit/f06fae8155fb3b1c2d2f4bc745bb57d0811f4822))
* isolate pokemon popup open state ([dc5fdc0](https://github.com/WatWowMap/ReactMap/commit/dc5fdc0d0c71a53e6862865d6d84ffbcee9730db))

# [1.40.0-develop.20](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.19...v1.40.0-develop.20) (2025-10-30)


### Features

* background support in popups ([#1152](https://github.com/WatWowMap/ReactMap/issues/1152)) ([3354ef7](https://github.com/WatWowMap/ReactMap/commit/3354ef798e7aef95d0fc8feb5e077e5d9ebf7cf1))

# [1.40.0-develop.19](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.18...v1.40.0-develop.19) (2025-10-26)


### Features

* search auto focus ([29f1cef](https://github.com/WatWowMap/ReactMap/commit/29f1cefd59203a197b719a5b61f12ae99f0e8099))

# [1.40.0-develop.18](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.17...v1.40.0-develop.18) (2025-10-25)


### Bug Fixes

* apply to all should flip global ([5c23140](https://github.com/WatWowMap/ReactMap/commit/5c23140b0809221b86854cab76c1ae529c7d6a98))
* backup error handling ([c6585e6](https://github.com/WatWowMap/ReactMap/commit/c6585e64ee9bdbb7b0317ed60937651e1ca5f0f9))
* dup keys ([91f1f58](https://github.com/WatWowMap/ReactMap/commit/91f1f58dfd3e40ee4689fe49724db6b43f6a6c30))

# [1.40.0-develop.17](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.16...v1.40.0-develop.17) (2025-10-17)


### Features

* jump to area ([#1149](https://github.com/WatWowMap/ReactMap/issues/1149)) ([179ca24](https://github.com/WatWowMap/ReactMap/commit/179ca24e7230944b823041a71384143875e7d559))

# [1.40.0-develop.16](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.15...v1.40.0-develop.16) (2025-10-17)


### Bug Fixes

* update for Golbat [#312](https://github.com/WatWowMap/ReactMap/issues/312) ([#1151](https://github.com/WatWowMap/ReactMap/issues/1151)) ([3bd05d4](https://github.com/WatWowMap/ReactMap/commit/3bd05d42fd629b6f4819011d02b2f8056b6c290d))

# [1.40.0-develop.15](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.14...v1.40.0-develop.15) (2025-10-16)


### Bug Fixes

* showcase icon missing when invasion blocked ([12e6512](https://github.com/WatWowMap/ReactMap/commit/12e6512c9e9204524ecc98719e3bcea170de393c))

# [1.40.0-develop.14](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.13...v1.40.0-develop.14) (2025-10-16)


### Features

* mega energy marker can be taller ([5dad220](https://github.com/WatWowMap/ReactMap/commit/5dad22056d171ee108b8e819ca6c193f01f1eb67))
* more compact pokestop marker ([622ae3d](https://github.com/WatWowMap/ReactMap/commit/622ae3d184c6fffe0d3288f2fb07a52d3313c8b8))
* support tappable seen_type ([c74c607](https://github.com/WatWowMap/ReactMap/commit/c74c607e8a3aa1fc80f867a3b5a21a4f0c63e9aa))
* tappable from lure in popup ([69ce017](https://github.com/WatWowMap/ReactMap/commit/69ce0171f417ef4939eb4ca5539be4e40bd5bfa3))

# [1.40.0-develop.13](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.12...v1.40.0-develop.13) (2025-10-15)


### Features

* display amount in quest tooltip ([5e57d50](https://github.com/WatWowMap/ReactMap/commit/5e57d502f85dfc43370aa4e2f6262fad3ee0c5af))
* tappables ([#1143](https://github.com/WatWowMap/ReactMap/issues/1143)) ([943019f](https://github.com/WatWowMap/ReactMap/commit/943019f2f36c659b174cde327e1acbcfc1ad95d2))

# [1.40.0-develop.12](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.11...v1.40.0-develop.12) (2025-10-05)


### Bug Fixes

* pvp50 enabled by default ([ad2df83](https://github.com/WatWowMap/ReactMap/commit/ad2df839bbce9ba8f269cf0f92408eeb28726201))
* station display ([3d72e14](https://github.com/WatWowMap/ReactMap/commit/3d72e144835bae9659f842fbe5b0604bfd4e3256))

# [1.40.0-develop.11](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.10...v1.40.0-develop.11) (2025-10-05)


### Bug Fixes

* refine station timer ([1353beb](https://github.com/WatWowMap/ReactMap/commit/1353beb65254b5f44a8c659803fe8d778fb8d788))
* separate station/battle opacity ([ccdbcec](https://github.com/WatWowMap/ReactMap/commit/ccdbcec52f1b25410dcc3dc31ea56719fde734dd))

# [1.40.0-develop.10](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.9...v1.40.0-develop.10) (2025-10-04)


### Bug Fixes

* route crash ([206f558](https://github.com/WatWowMap/ReactMap/commit/206f5581f39ecb86b05486ca3fe051036fbcfe76))


### Features

* estimated max battle cp ([275f6f4](https://github.com/WatWowMap/ReactMap/commit/275f6f4e2ff44de57de0c49fa1f18fc7da96a70b))

# [1.40.0-develop.9](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.8...v1.40.0-develop.9) (2025-10-03)


### Features

* max battle stats display ([211e0ea](https://github.com/WatWowMap/ReactMap/commit/211e0ea35897e0ecf793c8d2bc4e2ba535505cb8))
* quest bread mode ([b0fcf4f](https://github.com/WatWowMap/ReactMap/commit/b0fcf4fd2ea132a18058b1a3f40db07f31ade2b0))

# [1.40.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.7...v1.40.0-develop.8) (2025-10-02)


### Bug Fixes

* gym range color should dynamically update ([7f9f95b](https://github.com/WatWowMap/ReactMap/commit/7f9f95b6df1bddd8fe21ed49a61969bf404e82e4))

# [1.40.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.6...v1.40.0-develop.7) (2025-10-02)


### Bug Fixes

* battle popup caching issue ([8cac1ce](https://github.com/WatWowMap/ReactMap/commit/8cac1ce4914911680f1d03dbfb9a0bc663657166))

# [1.40.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.5...v1.40.0-develop.6) (2025-10-01)


### Features

* faster extraUserFields ([#1144](https://github.com/WatWowMap/ReactMap/issues/1144)) ([2216787](https://github.com/WatWowMap/ReactMap/commit/2216787b14a09e1297835bfa47c8ab746b89925e))

# [1.40.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.4...v1.40.0-develop.5) (2025-10-01)


### Bug Fixes

* always show end route count ([5226575](https://github.com/WatWowMap/ReactMap/commit/5226575ba463923ab32a3c74345f0585dda10072))
* route badge color should be consistent with their roles ([0c32962](https://github.com/WatWowMap/ReactMap/commit/0c32962e75d252d0f83493fb4ae345fad991c647))
* self loop route counting ([e415caa](https://github.com/WatWowMap/ReactMap/commit/e415caae0aaa615ffab8fb0274894caf0d2764d7))


### Features

* configurable inactive station limit ([f8efbcd](https://github.com/WatWowMap/ReactMap/commit/f8efbcdb6849e067d967b0e1ed75110c84f6dc93))

# [1.40.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.3...v1.40.0-develop.4) (2025-09-29)


### Features

* expired stations ([0521045](https://github.com/WatWowMap/ReactMap/commit/0521045f597aa755b3ec8b37b19022f9c280d765))

# [1.40.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.2...v1.40.0-develop.3) (2025-09-26)


### Bug Fixes

* better hoverability on shiny rate ([e29a68b](https://github.com/WatWowMap/ReactMap/commit/e29a68b70c5ad1b724ca36a6ab2322006b8ba0a6))

# [1.40.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.40.0-develop.1...v1.40.0-develop.2) (2025-09-25)


### Bug Fixes

* stationed pokemon maxHeight ([5c46dbd](https://github.com/WatWowMap/ReactMap/commit/5c46dbde0f5cbda6bab6a33616676f38aea54c6a)), closes [#1078](https://github.com/WatWowMap/ReactMap/issues/1078)

# [1.40.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.39.0...v1.40.0-develop.1) (2025-09-25)


### Features

* persistent popups ([5cd5be0](https://github.com/WatWowMap/ReactMap/commit/5cd5be0371842e67473e3c7764ab8a7e0b92e153)), closes [#1135](https://github.com/WatWowMap/ReactMap/issues/1135)

# [1.39.0](https://github.com/WatWowMap/ReactMap/compare/v1.38.0...v1.39.0) (2025-09-24)


### Bug Fixes

* ditto filtering ([2fe3af3](https://github.com/WatWowMap/ReactMap/commit/2fe3af358bd848810e8d63b3b7e442f70ad78da7))
* localization ([f02e8cd](https://github.com/WatWowMap/ReactMap/commit/f02e8cd927d76c9191e7fe6ea909f6eec9a4a729))
* refinements to interaction between gyms/stops and routes ([8c0ba37](https://github.com/WatWowMap/ReactMap/commit/8c0ba372db29e53f2b74215494a8b170feab192a))
* relative timer not updating ([72b0a8c](https://github.com/WatWowMap/ReactMap/commit/72b0a8cfb3fab2ce897b02e8517bb9c324d0cc80))
* skip updated filtering if shortcode is present ([b0cfe13](https://github.com/WatWowMap/ReactMap/commit/b0cfe13876b9d81e70ce44c997f4accb48943609))
* translation ([5a02a6b](https://github.com/WatWowMap/ReactMap/commit/5a02a6b81ca3c559dd2fea41a0b4c5a382560ed1))


### Features

* Compact Route View ([#1131](https://github.com/WatWowMap/ReactMap/issues/1131)) ([795976e](https://github.com/WatWowMap/ReactMap/commit/795976e2ea9f68ba54ad5495bbf81af2716b4920))
* display actual battle bonus via stationed pokemon ([ba51f47](https://github.com/WatWowMap/ReactMap/commit/ba51f47d6c90dc659427148d4cc025ed6bc89950))
* estimated shiny probability for pokemon ([#1133](https://github.com/WatWowMap/ReactMap/issues/1133)) ([d44a3df](https://github.com/WatWowMap/ReactMap/commit/d44a3df6834e3752a129a2fa5706526076cd9144))
* route share code ([4ac76d0](https://github.com/WatWowMap/ReactMap/commit/4ac76d00d53eb06966a94a525541302340b638de))

# [1.39.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.39.0-develop.7...v1.39.0-develop.8) (2025-09-24)


### Bug Fixes

* ditto filtering ([2fe3af3](https://github.com/WatWowMap/ReactMap/commit/2fe3af358bd848810e8d63b3b7e442f70ad78da7))

# [1.39.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.39.0-develop.6...v1.39.0-develop.7) (2025-09-24)


### Features

* estimated shiny probability for pokemon ([#1133](https://github.com/WatWowMap/ReactMap/issues/1133)) ([d44a3df](https://github.com/WatWowMap/ReactMap/commit/d44a3df6834e3752a129a2fa5706526076cd9144))

# [1.39.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.39.0-develop.5...v1.39.0-develop.6) (2025-09-23)


### Bug Fixes

* translation ([5a02a6b](https://github.com/WatWowMap/ReactMap/commit/5a02a6b81ca3c559dd2fea41a0b4c5a382560ed1))

# [1.39.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.39.0-develop.4...v1.39.0-develop.5) (2025-09-23)


### Bug Fixes

* localization ([f02e8cd](https://github.com/WatWowMap/ReactMap/commit/f02e8cd927d76c9191e7fe6ea909f6eec9a4a729))
* refinements to interaction between gyms/stops and routes ([8c0ba37](https://github.com/WatWowMap/ReactMap/commit/8c0ba372db29e53f2b74215494a8b170feab192a))

# [1.39.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.39.0-develop.3...v1.39.0-develop.4) (2025-09-23)


### Features

* Compact Route View ([#1131](https://github.com/WatWowMap/ReactMap/issues/1131)) ([795976e](https://github.com/WatWowMap/ReactMap/commit/795976e2ea9f68ba54ad5495bbf81af2716b4920))

# [1.39.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.39.0-develop.2...v1.39.0-develop.3) (2025-09-22)


### Features

* display actual battle bonus via stationed pokemon ([ba51f47](https://github.com/WatWowMap/ReactMap/commit/ba51f47d6c90dc659427148d4cc025ed6bc89950))

# [1.39.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.39.0-develop.1...v1.39.0-develop.2) (2025-09-16)


### Bug Fixes

* skip updated filtering if shortcode is present ([b0cfe13](https://github.com/WatWowMap/ReactMap/commit/b0cfe13876b9d81e70ce44c997f4accb48943609))

# [1.39.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.38.1-develop.1...v1.39.0-develop.1) (2025-09-16)


### Features

* route share code ([4ac76d0](https://github.com/WatWowMap/ReactMap/commit/4ac76d00d53eb06966a94a525541302340b638de))

## [1.38.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.38.0...v1.38.1-develop.1) (2025-09-15)


### Bug Fixes

* relative timer not updating ([72b0a8c](https://github.com/WatWowMap/ReactMap/commit/72b0a8cfb3fab2ce897b02e8517bb9c324d0cc80))

# [1.38.0](https://github.com/WatWowMap/ReactMap/compare/v1.37.0...v1.38.0) (2025-09-10)


### Bug Fixes

* audit ([66b07e9](https://github.com/WatWowMap/ReactMap/commit/66b07e93e35373c46b6f4deae01e0583bfb3d697))
* disable routes by default ([7e8ed3b](https://github.com/WatWowMap/ReactMap/commit/7e8ed3bc6f726fc75e7cadf5bca60ab7ad211e3f))
* discord clientReady event ([330df39](https://github.com/WatWowMap/ReactMap/commit/330df3924f67640e48f5b54e6e799aee237c3489))
* exclude leaders and Giovanni from confirmed available rocket Pokemon ([85e6408](https://github.com/WatWowMap/ReactMap/commit/85e6408578923bb9f35ec6c08cd9fd195f7b9059))
* invasion size by rocket Pokemon when confirmed lineups ([f1a9cba](https://github.com/WatWowMap/ReactMap/commit/f1a9cbacea0d830b478ef740bfb9bbbe893eb047))
* remove 300m range ([e6e1651](https://github.com/WatWowMap/ReactMap/commit/e6e1651e98283b5eadce343f8789a29313273d10)), closes [#526](https://github.com/WatWowMap/ReactMap/issues/526)
* remove invasion and kecleon icons if showcase overrides ([5cf6123](https://github.com/WatWowMap/ReactMap/commit/5cf6123f05e2265e21701e883b26cbf3cf996b36))
* secondaryFilter should also exclude leaders and Giovanni pokemon ([08696af](https://github.com/WatWowMap/ReactMap/commit/08696af1feeff9553ef1dfbe5b8596e05be0cdcd))
* showcase range is 500m ([9da523b](https://github.com/WatWowMap/ReactMap/commit/9da523b14ba8a86f1d802769dbb605eecfc04636))
* typo ([56a2272](https://github.com/WatWowMap/ReactMap/commit/56a227210481e3548989174b1db3bf40717c2d70))


### Features

* better location error UI ([2ce02e9](https://github.com/WatWowMap/ReactMap/commit/2ce02e9d275ebe7ccb2fcdc275e1f41511576402))
* fallback gym defender info using old columns in db ([d794ea0](https://github.com/WatWowMap/ReactMap/commit/d794ea0ffdb1322fbfca93684480b9b12f05cdb8))
* showcase ranges for remote joining ([5d2b792](https://github.com/WatWowMap/ReactMap/commit/5d2b792aa758efbb373be9b580cf8c20f9258a4a))

# [1.38.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.38.0-develop.5...v1.38.0-develop.6) (2025-09-10)


### Bug Fixes

* audit ([66b07e9](https://github.com/WatWowMap/ReactMap/commit/66b07e93e35373c46b6f4deae01e0583bfb3d697))

# [1.38.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.38.0-develop.4...v1.38.0-develop.5) (2025-09-08)


### Bug Fixes

* remove invasion and kecleon icons if showcase overrides ([5cf6123](https://github.com/WatWowMap/ReactMap/commit/5cf6123f05e2265e21701e883b26cbf3cf996b36))

# [1.38.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.38.0-develop.3...v1.38.0-develop.4) (2025-08-30)


### Bug Fixes

* disable routes by default ([7e8ed3b](https://github.com/WatWowMap/ReactMap/commit/7e8ed3bc6f726fc75e7cadf5bca60ab7ad211e3f))
* showcase range is 500m ([9da523b](https://github.com/WatWowMap/ReactMap/commit/9da523b14ba8a86f1d802769dbb605eecfc04636))

# [1.38.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.38.0-develop.2...v1.38.0-develop.3) (2025-08-27)


### Bug Fixes

* discord clientReady event ([330df39](https://github.com/WatWowMap/ReactMap/commit/330df3924f67640e48f5b54e6e799aee237c3489))

# [1.38.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.38.0-develop.1...v1.38.0-develop.2) (2025-08-27)


### Features

* fallback gym defender info using old columns in db ([d794ea0](https://github.com/WatWowMap/ReactMap/commit/d794ea0ffdb1322fbfca93684480b9b12f05cdb8))

# [1.38.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.37.1-develop.3...v1.38.0-develop.1) (2025-08-27)


### Bug Fixes

* remove 300m range ([e6e1651](https://github.com/WatWowMap/ReactMap/commit/e6e1651e98283b5eadce343f8789a29313273d10)), closes [#526](https://github.com/WatWowMap/ReactMap/issues/526)


### Features

* better location error UI ([2ce02e9](https://github.com/WatWowMap/ReactMap/commit/2ce02e9d275ebe7ccb2fcdc275e1f41511576402))
* showcase ranges for remote joining ([5d2b792](https://github.com/WatWowMap/ReactMap/commit/5d2b792aa758efbb373be9b580cf8c20f9258a4a))

## [1.37.1-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.37.1-develop.2...v1.37.1-develop.3) (2025-08-16)


### Bug Fixes

* typo ([56a2272](https://github.com/WatWowMap/ReactMap/commit/56a227210481e3548989174b1db3bf40717c2d70))

## [1.37.1-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.37.1-develop.1...v1.37.1-develop.2) (2025-08-11)


### Bug Fixes

* invasion size by rocket Pokemon when confirmed lineups ([f1a9cba](https://github.com/WatWowMap/ReactMap/commit/f1a9cbacea0d830b478ef740bfb9bbbe893eb047))

## [1.37.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.37.0...v1.37.1-develop.1) (2025-08-11)


### Bug Fixes

* exclude leaders and Giovanni from confirmed available rocket Pokemon ([85e6408](https://github.com/WatWowMap/ReactMap/commit/85e6408578923bb9f35ec6c08cd9fd195f7b9059))
* secondaryFilter should also exclude leaders and Giovanni pokemon ([08696af](https://github.com/WatWowMap/ReactMap/commit/08696af1feeff9553ef1dfbe5b8596e05be0cdcd))

# [1.37.0](https://github.com/WatWowMap/ReactMap/compare/v1.36.0...v1.37.0) (2025-08-11)


### Bug Fixes

* add exclude rocket Pokemon on unconfirmed menu ([18582f1](https://github.com/WatWowMap/ReactMap/commit/18582f10028956f151f02362c535247ab95a0603))
* exclude team leaders and Giovanni from rocket Pokemon filtering ([b6fcba6](https://github.com/WatWowMap/ReactMap/commit/b6fcba611718a9e34af9129152681cb5b80cfa69))
* properly check hasConfirmed ([47db2f1](https://github.com/WatWowMap/ReactMap/commit/47db2f1d7ccfe327de80e32763c5b6f0a730e763))
* rocket Pokemon sizes now affect invasion icon sizes ([c13c2db](https://github.com/WatWowMap/ReactMap/commit/c13c2db37c1e3ec48e97596ba9ea1787607ea171))
* unsupport MAD more ([1b214ba](https://github.com/WatWowMap/ReactMap/commit/1b214ba44bd6341be5cf0d13e65b6eca5d4dae9c))


### Features

* custom ranges for power spots ([20761db](https://github.com/WatWowMap/ReactMap/commit/20761dbc608cc33321c35c6817e033fd22afb3bf)), closes [#1121](https://github.com/WatWowMap/ReactMap/issues/1121)
* fully deprecate basic/intermediate mode and add expert mode docs ([55f9cfb](https://github.com/WatWowMap/ReactMap/commit/55f9cfb50539f1ee2392c44b41bdbe31cce528d0))

# [1.37.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.37.0-develop.1...v1.37.0-develop.2) (2025-08-05)


### Bug Fixes

* rocket Pokemon sizes now affect invasion icon sizes ([c13c2db](https://github.com/WatWowMap/ReactMap/commit/c13c2db37c1e3ec48e97596ba9ea1787607ea171))


### Features

* fully deprecate basic/intermediate mode and add expert mode docs ([55f9cfb](https://github.com/WatWowMap/ReactMap/commit/55f9cfb50539f1ee2392c44b41bdbe31cce528d0))

# [1.37.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.36.1-develop.1...v1.37.0-develop.1) (2025-08-02)


### Bug Fixes

* add exclude rocket Pokemon on unconfirmed menu ([18582f1](https://github.com/WatWowMap/ReactMap/commit/18582f10028956f151f02362c535247ab95a0603))
* properly check hasConfirmed ([47db2f1](https://github.com/WatWowMap/ReactMap/commit/47db2f1d7ccfe327de80e32763c5b6f0a730e763))


### Features

* custom ranges for power spots ([20761db](https://github.com/WatWowMap/ReactMap/commit/20761dbc608cc33321c35c6817e033fd22afb3bf)), closes [#1121](https://github.com/WatWowMap/ReactMap/issues/1121)

## [1.36.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.36.0...v1.36.1-develop.1) (2025-07-30)


### Bug Fixes

* exclude team leaders and Giovanni from rocket Pokemon filtering ([b6fcba6](https://github.com/WatWowMap/ReactMap/commit/b6fcba611718a9e34af9129152681cb5b80cfa69))

# [1.36.0](https://github.com/WatWowMap/ReactMap/compare/v1.35.0...v1.36.0) (2025-07-23)


### Bug Fixes

* add en translation ([437f6b7](https://github.com/WatWowMap/ReactMap/commit/437f6b78daf848f9a0adc96b61577d428dab0b1e))
* add expire to raid battle and pokemon search ([bd37100](https://github.com/WatWowMap/ReactMap/commit/bd371001d10b1f525f22722201404d7ec2fd129f))
* add station to excluded list ([8801d28](https://github.com/WatWowMap/ReactMap/commit/8801d28be85cc343844726eaef3cf355858f1f86))
* always add 0 form ([31900e2](https://github.com/WatWowMap/ReactMap/commit/31900e21796dbe8b9063a51c05c7d772678a86f5))
* always distinguish Dugtrio normal form ([91f105a](https://github.com/WatWowMap/ReactMap/commit/91f105ae011dc00187392de6bb6d2e6881308692))
* Apple map links ([18ac93c](https://github.com/WatWowMap/ReactMap/commit/18ac93cd5dee6982bf97095714c0d1e307ba8fec))
* audit deps ([12366fc](https://github.com/WatWowMap/ReactMap/commit/12366fcf972f738f0d7b44e25e66a26c76167e04))
* audit deps ([3ed1ff2](https://github.com/WatWowMap/ReactMap/commit/3ed1ff234eacbcadbc9e08aa08160ca6ee3b34db))
* available max pokemon battles ([f1a296c](https://github.com/WatWowMap/ReactMap/commit/f1a296c6eb3d24126baec745d216c3ff5fde7a72))
* best buddy ribbon in gym defender display ([0d332be](https://github.com/WatWowMap/ReactMap/commit/0d332be6911a14ce4356797a625f9ef096c069ee))
* bump uicons 2.0.3 ([978f0c2](https://github.com/WatWowMap/ReactMap/commit/978f0c223db89c5231e3db91944f8be5f4043f2e))
* correctly handle ditto forms ([1944f0c](https://github.com/WatWowMap/ReactMap/commit/1944f0ca0ed9dd82b6fde86d14ecbacbb33ad2b4))
* defender info updated time ([04706ab](https://github.com/WatWowMap/ReactMap/commit/04706abcb57ccafa2595bd9f3d56f6a1293cd36c))
* deps ([e4ee8cb](https://github.com/WatWowMap/ReactMap/commit/e4ee8cb6cab4ff67cfb3bc6211f0e39018753aa7))
* do not set unset form on quest pokemon without display ([7356529](https://github.com/WatWowMap/ReactMap/commit/73565292b8fb520a4d46ae558fa4f0e9dbf09832))
* eslint ([f929364](https://github.com/WatWowMap/ReactMap/commit/f92936447f38f691beb2c0e0b9cd0a214eced56e))
* filtering stations without gmax column ([f5ea5fb](https://github.com/WatWowMap/ReactMap/commit/f5ea5fb020c2068a20c76a6fe2a9b0d89a485bc3))
* fix the formula oops ([0de9804](https://github.com/WatWowMap/ReactMap/commit/0de98046516fc84a747687e19579a04b923b6834))
* form can be unset for quests ([b83c493](https://github.com/WatWowMap/ReactMap/commit/b83c493bfdd182503501207a97f76a64911dd0a3))
* further increase level cap to 55 ([9e3e0be](https://github.com/WatWowMap/ReactMap/commit/9e3e0be4f9831d94fff98c88529d3c90d9eaa249))
* increase wild level to 50 ([38be442](https://github.com/WatWowMap/ReactMap/commit/38be442bced7c9b1f510ce45509279915b9acdac))
* no more hard limits for pois ([b2efc1e](https://github.com/WatWowMap/ReactMap/commit/b2efc1e98f3f2593e2b900e9dae1e25a19aef25f)), closes [#956](https://github.com/WatWowMap/ReactMap/issues/956)
* no pokemon icon marker if it is not available ([be85da2](https://github.com/WatWowMap/ReactMap/commit/be85da22ad64d06c7fd02e1384b4b0478a8925ec))
* nullability ([0c2b06e](https://github.com/WatWowMap/ReactMap/commit/0c2b06e79f4e53950b6b5f6739fc3df982c0209c))
* only display probability if available ([15b9c15](https://github.com/WatWowMap/ReactMap/commit/15b9c15c2c5409b4ad8c321f200ade41c1e85504))
* proper display of shiny probability ([1f92f4a](https://github.com/WatWowMap/ReactMap/commit/1f92f4accba0219d899d9eebf42e2b38dd103d29))
* properly unsupport MAD ([b9d5b88](https://github.com/WatWowMap/ReactMap/commit/b9d5b887bb18691ebcd3b9d8820f784b5a36555d))
* quest pokemon filtering in advanced menu ([35d34e3](https://github.com/WatWowMap/ReactMap/commit/35d34e3bc259acce0615294dec0dce37d80da2b0)), closes [#1082](https://github.com/WatWowMap/ReactMap/issues/1082)
* raid timer in search ([23275f6](https://github.com/WatWowMap/ReactMap/commit/23275f6276cb014eab1858d693c9792731f64e3b))
* search raid before hatching ([060d4ac](https://github.com/WatWowMap/ReactMap/commit/060d4ac2e3a66bf63a433f32c851248ce3d98334))
* search while not logged in ([9ddffcd](https://github.com/WatWowMap/ReactMap/commit/9ddffcde053059912c7ac6fa5752a1a554f3e7d6))
* server filters might not be sent ([8a4db0f](https://github.com/WatWowMap/ReactMap/commit/8a4db0f71236f17fbd0509722fd474ff9f649365)), closes [#1083](https://github.com/WatWowMap/ReactMap/issues/1083)
* show active battle pokemon during inactive hours ([dcb00ab](https://github.com/WatWowMap/ReactMap/commit/dcb00ab4d3addc2b0beb83858c12b858189c15f0))
* show battle bonus when inactive ([38b563a](https://github.com/WatWowMap/ReactMap/commit/38b563a973d3a4a5b78991bbfa98f23ecf3804de))
* showcase etc ([2b85cde](https://github.com/WatWowMap/ReactMap/commit/2b85cde7947e8bb645ccddac700fe59bba046364))
* showcase new fields not passed to client ([518fd5a](https://github.com/WatWowMap/ReactMap/commit/518fd5ab617e3c58ce3cc6fda432a2646c9fbb0c))
* skip generating unlikely quest rewards ([9c82b90](https://github.com/WatWowMap/ReactMap/commit/9c82b909eaeb25abdbe2078cf80b1d184efac373))
* support light mode for motivation display ([cf9e412](https://github.com/WatWowMap/ReactMap/commit/cf9e4129daa8de175e7321fcdf41dca23c96de36))
* undo unnecessary changes ([11531c7](https://github.com/WatWowMap/ReactMap/commit/11531c7ae4d823048045af7299752336351793ae))
* update en translation ([df052b6](https://github.com/WatWowMap/ReactMap/commit/df052b6068882a561d653fd5c573baa601857d45))


### Features

* add role array support ([67a71fb](https://github.com/WatWowMap/ReactMap/commit/67a71fb7d85c147f45c2942d98dc920c7e162137))
* allow enable/disable all Pokemon by user choice ([9fb95f1](https://github.com/WatWowMap/ReactMap/commit/9fb95f1cb34ebc3563ee6562bce28c2e33ff182c))
* **client:** better footer on gym popup ([fd0ee09](https://github.com/WatWowMap/ReactMap/commit/fd0ee09687baf1bd9eb6c3e7a44202db090f0136))
* **client:** better spacing on gym popup ([b187b46](https://github.com/WatWowMap/ReactMap/commit/b187b46eb26331414e803ee2c7eaff53f5927d36))
* **client:** conditional gym defender heart lines & translate CP ([39726eb](https://github.com/WatWowMap/ReactMap/commit/39726eb5a634797c34924dba31f05544d806fd40))
* **client:** drop defenders from extra info, fix defenders hearth calculation ([6604029](https://github.com/WatWowMap/ReactMap/commit/6604029d6058b48d0b951b3d55f4ca9749cccc95))
* **client:** fixes on gym defenders popup ([14f8f97](https://github.com/WatWowMap/ReactMap/commit/14f8f97701a37eeb657e965bd90b18b12425def9))
* **client:** make deffenders popup more compact ([5e3aa75](https://github.com/WatWowMap/ReactMap/commit/5e3aa754feea7ecda76228cb194ad3e85a822ff9))
* **client:** restore comments on defenders code ([7f24004](https://github.com/WatWowMap/ReactMap/commit/7f240042fd3190099bbfce6284a4e92ec7ee757b))
* display MOAR info ([791140b](https://github.com/WatWowMap/ReactMap/commit/791140b5af6fed72899f6327710a0ce0d67fc24d))
* filter by Gigantamax Stationed ([122f7ad](https://github.com/WatWowMap/ReactMap/commit/122f7ad333f24320116409e1a4c4e01b6fb479aa))
* filter rocket Pokemon for unconfirmed grunts ([ffd4af5](https://github.com/WatWowMap/ReactMap/commit/ffd4af58121eeeef97f4da4fa9b6afb4291c9e76))
* front-end display gym defenders ([f3c9511](https://github.com/WatWowMap/ReactMap/commit/f3c9511aac1b6c5d7bc7a2851248d4ec56cd2868))
* httpAuth for Golbat endpoint ([7be2aea](https://github.com/WatWowMap/ReactMap/commit/7be2aea295d37d75a41d149c9dac8ba6c020b1ef))
* initial support for total_stationed_gmax ([f4f5c33](https://github.com/WatWowMap/ReactMap/commit/f4f5c331e41a609a71d35541b00d338d2bc154eb))
* predict motivation now ([644c01e](https://github.com/WatWowMap/ReactMap/commit/644c01ecb2e24bae89791a69cd7d756d920e50a8))
* prepare gym defenders backend ([ca7f7c7](https://github.com/WatWowMap/ReactMap/commit/ca7f7c7b64df61262fa0445bfb4dc744d5aecb9a))
* quest_shiny_probability ([a5487da](https://github.com/WatWowMap/ReactMap/commit/a5487dad229c9edd7a2c23a863c9bc4c4b0d18e1))
* station interactionRanges ([35bea36](https://github.com/WatWowMap/ReactMap/commit/35bea3648a4c01180b9cc5f21791c5570e05893c)), closes [#1086](https://github.com/WatWowMap/ReactMap/issues/1086)
* support db without gmax count ([5a7a72a](https://github.com/WatWowMap/ReactMap/commit/5a7a72aef1012b5504766a322f2046710482b296))

# [1.36.0-develop.21](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.20...v1.36.0-develop.21) (2025-07-23)


### Bug Fixes

* best buddy ribbon in gym defender display ([0d332be](https://github.com/WatWowMap/ReactMap/commit/0d332be6911a14ce4356797a625f9ef096c069ee))
* proper display of shiny probability ([1f92f4a](https://github.com/WatWowMap/ReactMap/commit/1f92f4accba0219d899d9eebf42e2b38dd103d29))

# [1.36.0-develop.20](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.19...v1.36.0-develop.20) (2025-07-17)


### Bug Fixes

* quest pokemon filtering in advanced menu ([35d34e3](https://github.com/WatWowMap/ReactMap/commit/35d34e3bc259acce0615294dec0dce37d80da2b0)), closes [#1082](https://github.com/WatWowMap/ReactMap/issues/1082)


### Features

* filter rocket Pokemon for unconfirmed grunts ([ffd4af5](https://github.com/WatWowMap/ReactMap/commit/ffd4af58121eeeef97f4da4fa9b6afb4291c9e76))
* httpAuth for Golbat endpoint ([7be2aea](https://github.com/WatWowMap/ReactMap/commit/7be2aea295d37d75a41d149c9dac8ba6c020b1ef))

# [1.36.0-develop.19](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.18...v1.36.0-develop.19) (2025-07-07)


### Bug Fixes

* defender info updated time ([04706ab](https://github.com/WatWowMap/ReactMap/commit/04706abcb57ccafa2595bd9f3d56f6a1293cd36c))
* fix the formula oops ([0de9804](https://github.com/WatWowMap/ReactMap/commit/0de98046516fc84a747687e19579a04b923b6834))
* support light mode for motivation display ([cf9e412](https://github.com/WatWowMap/ReactMap/commit/cf9e4129daa8de175e7321fcdf41dca23c96de36))


### Features

* **client:** better footer on gym popup ([fd0ee09](https://github.com/WatWowMap/ReactMap/commit/fd0ee09687baf1bd9eb6c3e7a44202db090f0136))
* **client:** better spacing on gym popup ([b187b46](https://github.com/WatWowMap/ReactMap/commit/b187b46eb26331414e803ee2c7eaff53f5927d36))
* **client:** conditional gym defender heart lines & translate CP ([39726eb](https://github.com/WatWowMap/ReactMap/commit/39726eb5a634797c34924dba31f05544d806fd40))
* **client:** drop defenders from extra info, fix defenders hearth calculation ([6604029](https://github.com/WatWowMap/ReactMap/commit/6604029d6058b48d0b951b3d55f4ca9749cccc95))
* **client:** fixes on gym defenders popup ([14f8f97](https://github.com/WatWowMap/ReactMap/commit/14f8f97701a37eeb657e965bd90b18b12425def9))
* **client:** make deffenders popup more compact ([5e3aa75](https://github.com/WatWowMap/ReactMap/commit/5e3aa754feea7ecda76228cb194ad3e85a822ff9))
* **client:** restore comments on defenders code ([7f24004](https://github.com/WatWowMap/ReactMap/commit/7f240042fd3190099bbfce6284a4e92ec7ee757b))
* display MOAR info ([791140b](https://github.com/WatWowMap/ReactMap/commit/791140b5af6fed72899f6327710a0ce0d67fc24d))
* front-end display gym defenders ([f3c9511](https://github.com/WatWowMap/ReactMap/commit/f3c9511aac1b6c5d7bc7a2851248d4ec56cd2868))
* predict motivation now ([644c01e](https://github.com/WatWowMap/ReactMap/commit/644c01ecb2e24bae89791a69cd7d756d920e50a8))
* prepare gym defenders backend ([ca7f7c7](https://github.com/WatWowMap/ReactMap/commit/ca7f7c7b64df61262fa0445bfb4dc744d5aecb9a))


### Reverts

* Revert "chore: drop MAD support" ([4216560](https://github.com/WatWowMap/ReactMap/commit/4216560d16282d819b502200b8f00c6ee0a729a3))
* Revert "fix: search" ([877c7eb](https://github.com/WatWowMap/ReactMap/commit/877c7eb4a8acb5d847431f87f86f9e8808fa14ab))

# [1.36.0-develop.18](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.17...v1.36.0-develop.18) (2025-07-07)


### Bug Fixes

* raid timer in search ([23275f6](https://github.com/WatWowMap/ReactMap/commit/23275f6276cb014eab1858d693c9792731f64e3b))

# [1.36.0-develop.17](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.16...v1.36.0-develop.17) (2025-07-07)


### Bug Fixes

* search ([26eaaab](https://github.com/WatWowMap/ReactMap/commit/26eaaabdb08fb0a93bc5ba73118678425a63f11b))

# [1.36.0-develop.16](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.15...v1.36.0-develop.16) (2025-04-11)


### Bug Fixes

* Apple map links ([18ac93c](https://github.com/WatWowMap/ReactMap/commit/18ac93cd5dee6982bf97095714c0d1e307ba8fec))
* audit deps ([12366fc](https://github.com/WatWowMap/ReactMap/commit/12366fcf972f738f0d7b44e25e66a26c76167e04))
* deps ([e4ee8cb](https://github.com/WatWowMap/ReactMap/commit/e4ee8cb6cab4ff67cfb3bc6211f0e39018753aa7))

# [1.36.0-develop.15](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.14...v1.36.0-develop.15) (2025-03-23)


### Features

* add role array support ([67a71fb](https://github.com/WatWowMap/ReactMap/commit/67a71fb7d85c147f45c2942d98dc920c7e162137))

# [1.36.0-develop.14](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.13...v1.36.0-develop.14) (2025-03-14)


### Bug Fixes

* update en translation ([df052b6](https://github.com/WatWowMap/ReactMap/commit/df052b6068882a561d653fd5c573baa601857d45))

# [1.36.0-develop.13](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.12...v1.36.0-develop.13) (2025-03-13)


### Bug Fixes

* nullability ([0c2b06e](https://github.com/WatWowMap/ReactMap/commit/0c2b06e79f4e53950b6b5f6739fc3df982c0209c))
* only display probability if available ([15b9c15](https://github.com/WatWowMap/ReactMap/commit/15b9c15c2c5409b4ad8c321f200ade41c1e85504))


### Features

* quest_shiny_probability ([a5487da](https://github.com/WatWowMap/ReactMap/commit/a5487dad229c9edd7a2c23a863c9bc4c4b0d18e1))

# [1.36.0-develop.12](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.11...v1.36.0-develop.12) (2025-02-13)


### Features

* station interactionRanges ([35bea36](https://github.com/WatWowMap/ReactMap/commit/35bea3648a4c01180b9cc5f21791c5570e05893c)), closes [#1086](https://github.com/WatWowMap/ReactMap/issues/1086)

# [1.36.0-develop.11](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.10...v1.36.0-develop.11) (2025-02-12)


### Bug Fixes

* bump uicons 2.0.3 ([978f0c2](https://github.com/WatWowMap/ReactMap/commit/978f0c223db89c5231e3db91944f8be5f4043f2e))

# [1.36.0-develop.10](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.9...v1.36.0-develop.10) (2024-12-27)


### Bug Fixes

* server filters might not be sent ([8a4db0f](https://github.com/WatWowMap/ReactMap/commit/8a4db0f71236f17fbd0509722fd474ff9f649365)), closes [#1083](https://github.com/WatWowMap/ReactMap/issues/1083)

# [1.36.0-develop.9](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.8...v1.36.0-develop.9) (2024-12-26)


### Bug Fixes

* audit deps ([3ed1ff2](https://github.com/WatWowMap/ReactMap/commit/3ed1ff234eacbcadbc9e08aa08160ca6ee3b34db))

# [1.36.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.7...v1.36.0-develop.8) (2024-12-22)


### Bug Fixes

* always add 0 form ([31900e2](https://github.com/WatWowMap/ReactMap/commit/31900e21796dbe8b9063a51c05c7d772678a86f5))
* form can be unset for quests ([b83c493](https://github.com/WatWowMap/ReactMap/commit/b83c493bfdd182503501207a97f76a64911dd0a3))

# [1.36.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.6...v1.36.0-develop.7) (2024-12-20)


### Bug Fixes

* skip generating unlikely quest rewards ([9c82b90](https://github.com/WatWowMap/ReactMap/commit/9c82b909eaeb25abdbe2078cf80b1d184efac373))


### Features

* allow enable/disable all Pokemon by user choice ([9fb95f1](https://github.com/WatWowMap/ReactMap/commit/9fb95f1cb34ebc3563ee6562bce28c2e33ff182c))

# [1.36.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.5...v1.36.0-develop.6) (2024-12-15)


### Bug Fixes

* add expire to raid battle and pokemon search ([bd37100](https://github.com/WatWowMap/ReactMap/commit/bd371001d10b1f525f22722201404d7ec2fd129f))

# [1.36.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.4...v1.36.0-develop.5) (2024-12-11)


### Bug Fixes

* correctly handle ditto forms ([1944f0c](https://github.com/WatWowMap/ReactMap/commit/1944f0ca0ed9dd82b6fde86d14ecbacbb33ad2b4))

# [1.36.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.3...v1.36.0-develop.4) (2024-12-10)


### Bug Fixes

* search raid before hatching ([060d4ac](https://github.com/WatWowMap/ReactMap/commit/060d4ac2e3a66bf63a433f32c851248ce3d98334))

# [1.36.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.2...v1.36.0-develop.3) (2024-12-02)


### Bug Fixes

* allow serving dotfiles ([781e8da](https://github.com/WatWowMap/ReactMap/commit/781e8daadc1402f8544bc8f5b64af9a3a31bf2a4))

# [1.36.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.36.0-develop.1...v1.36.0-develop.2) (2024-11-21)


### Bug Fixes

* further increase level cap to 55 ([9e3e0be](https://github.com/WatWowMap/ReactMap/commit/9e3e0be4f9831d94fff98c88529d3c90d9eaa249))
* increase wild level to 50 ([38be442](https://github.com/WatWowMap/ReactMap/commit/38be442bced7c9b1f510ce45509279915b9acdac))

# [1.36.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.35.1-develop.6...v1.36.0-develop.1) (2024-11-20)


### Bug Fixes

* add en translation ([437f6b7](https://github.com/WatWowMap/ReactMap/commit/437f6b78daf848f9a0adc96b61577d428dab0b1e))
* filtering stations without gmax column ([f5ea5fb](https://github.com/WatWowMap/ReactMap/commit/f5ea5fb020c2068a20c76a6fe2a9b0d89a485bc3))
* no pokemon icon marker if it is not available ([be85da2](https://github.com/WatWowMap/ReactMap/commit/be85da22ad64d06c7fd02e1384b4b0478a8925ec))
* show active battle pokemon during inactive hours ([dcb00ab](https://github.com/WatWowMap/ReactMap/commit/dcb00ab4d3addc2b0beb83858c12b858189c15f0))
* show battle bonus when inactive ([38b563a](https://github.com/WatWowMap/ReactMap/commit/38b563a973d3a4a5b78991bbfa98f23ecf3804de))


### Features

* filter by Gigantamax Stationed ([122f7ad](https://github.com/WatWowMap/ReactMap/commit/122f7ad333f24320116409e1a4c4e01b6fb479aa))
* initial support for total_stationed_gmax ([f4f5c33](https://github.com/WatWowMap/ReactMap/commit/f4f5c331e41a609a71d35541b00d338d2bc154eb))
* support db without gmax count ([5a7a72a](https://github.com/WatWowMap/ReactMap/commit/5a7a72aef1012b5504766a322f2046710482b296))

## [1.35.1-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.35.1-develop.5...v1.35.1-develop.6) (2024-11-19)


### Bug Fixes

* always distinguish Dugtrio normal form ([91f105a](https://github.com/WatWowMap/ReactMap/commit/91f105ae011dc00187392de6bb6d2e6881308692))

## [1.35.1-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.35.1-develop.4...v1.35.1-develop.5) (2024-11-18)


### Bug Fixes

* eslint ([f929364](https://github.com/WatWowMap/ReactMap/commit/f92936447f38f691beb2c0e0b9cd0a214eced56e))
* showcase etc ([2b85cde](https://github.com/WatWowMap/ReactMap/commit/2b85cde7947e8bb645ccddac700fe59bba046364))

## [1.35.1-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.35.1-develop.3...v1.35.1-develop.4) (2024-11-18)


### Bug Fixes

* undo unnecessary changes ([11531c7](https://github.com/WatWowMap/ReactMap/commit/11531c7ae4d823048045af7299752336351793ae))

## [1.35.1-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.35.1-develop.2...v1.35.1-develop.3) (2024-11-16)


### Bug Fixes

* add station to excluded list ([8801d28](https://github.com/WatWowMap/ReactMap/commit/8801d28be85cc343844726eaef3cf355858f1f86))
* do not set unset form on quest pokemon without display ([7356529](https://github.com/WatWowMap/ReactMap/commit/73565292b8fb520a4d46ae558fa4f0e9dbf09832))
* no more hard limits for pois ([b2efc1e](https://github.com/WatWowMap/ReactMap/commit/b2efc1e98f3f2593e2b900e9dae1e25a19aef25f)), closes [#956](https://github.com/WatWowMap/ReactMap/issues/956)
* search while not logged in ([9ddffcd](https://github.com/WatWowMap/ReactMap/commit/9ddffcde053059912c7ac6fa5752a1a554f3e7d6))

## [1.35.1-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.35.1-develop.1...v1.35.1-develop.2) (2024-11-13)


### Bug Fixes

* available max pokemon battles ([f1a296c](https://github.com/WatWowMap/ReactMap/commit/f1a296c6eb3d24126baec745d216c3ff5fde7a72))

## [1.35.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.35.0...v1.35.1-develop.1) (2024-11-06)


### Bug Fixes

* showcase new fields not passed to client ([518fd5a](https://github.com/WatWowMap/ReactMap/commit/518fd5ab617e3c58ce3cc6fda432a2646c9fbb0c))

# [1.35.0](https://github.com/WatWowMap/ReactMap/compare/v1.34.0...v1.35.0) (2024-09-24)


### Bug Fixes

* `battleOpacity` => `stationsOpacity` ([f720aa3](https://github.com/WatWowMap/ReactMap/commit/f720aa3ed58b4c97277486dd78861d3917148bf4))
* a slightly better temporary image hack ([29b9eb6](https://github.com/WatWowMap/ReactMap/commit/29b9eb670dcd7f83b18ac998d4def81d042b2104))
* a slightly better temporary image hack ([fd2e7c4](https://github.com/WatWowMap/ReactMap/commit/fd2e7c4f18925f7982915f26619b39fde7ebf415))
* add `stations` to read me ([edd0589](https://github.com/WatWowMap/ReactMap/commit/edd0589ee96ab1a73f82ebfb41a56994e249d3ed))
* add missing copy coords menu item ([32b22ff](https://github.com/WatWowMap/ReactMap/commit/32b22ff23a3f1bd4699afa2659351b6fbc43b9d7))
* add types & onClose callback to `CopyCoords` ([7eaf43d](https://github.com/WatWowMap/ReactMap/commit/7eaf43d036520a8a202be7fc9312ee688f81a5de))
* backup if a user has an invalid nav option ([744ca90](https://github.com/WatWowMap/ReactMap/commit/744ca90a86dcd89d679c8e605f0b1061e8d611cb))
* encode title in apollo client ([5b7b58f](https://github.com/WatWowMap/ReactMap/commit/5b7b58f7a07d0eebc436fa7535359cd031208fdf))
* forgot to rename from `battleTimers` => `stationTimers` ([cd32477](https://github.com/WatWowMap/ReactMap/commit/cd32477cfe82e681029497f3f5e70a72c2eb8567))
* jsdoc types ([4316fff](https://github.com/WatWowMap/ReactMap/commit/4316fff7b13f98390d4d4be6f98002a4d84f9957))
* just a lot of things :dango: ([421b06e](https://github.com/WatWowMap/ReactMap/commit/421b06e90fa1704c37fafc51389c3983f1194088))
* just a lot of things :dango: ([7879a7f](https://github.com/WatWowMap/ReactMap/commit/7879a7f01975325192ea0a173ea255f6a9e7ee15))
* local.example.json additions ([89706eb](https://github.com/WatWowMap/ReactMap/commit/89706ebaeca95dc887b6adc5623a60e6f61b6c0a))
* local.example.json additions ([a200e50](https://github.com/WatWowMap/ReactMap/commit/a200e50243432953d8a1240e7e4709d3b4ea524e))
* memo comparison ([dd66d03](https://github.com/WatWowMap/ReactMap/commit/dd66d039cf91af9034b90a3915b197863befea17))
* missing > ([0352204](https://github.com/WatWowMap/ReactMap/commit/0352204608526d99759b3f9c01fca1fe73bc6864))
* missing translation ([d676875](https://github.com/WatWowMap/ReactMap/commit/d676875cb26c2b017220922cc144ee93f567c898))
* missing translations ([abb047a](https://github.com/WatWowMap/ReactMap/commit/abb047a64303deca2231972d033f6d26025a5e3f))
* more consistent `is_battle_available` usage ([0a565ed](https://github.com/WatWowMap/ReactMap/commit/0a565ed265db65bf0a5668bc47e0103165792796))
* optimize dynamax code ([a1cfb57](https://github.com/WatWowMap/ReactMap/commit/a1cfb570f2022eb6d3195e5a59949e90e673b5fd))
* order of items for the `scanAreas` section of the drawer ([6be6b3b](https://github.com/WatWowMap/ReactMap/commit/6be6b3b339daf01d7c953053755ffdd65f246123))
* properly support gym defender temp evolutions ([4595820](https://github.com/WatWowMap/ReactMap/commit/45958204c9de795d12cb0a0e241982edcd1f5973))
* remove log ([6e35170](https://github.com/WatWowMap/ReactMap/commit/6e3517006f3cf7459681a8774dd6b3ceefff6a6d))
* revert url fallback in navigation ([eddf8bd](https://github.com/WatWowMap/ReactMap/commit/eddf8bd478d47221eb85ae2b50b7a8e709dbe6b7))
* select query ([cac8eab](https://github.com/WatWowMap/ReactMap/commit/cac8eab24fcce4830bc97cca89e9d2153b2f4f7e))
* select query ([4dd8b2c](https://github.com/WatWowMap/ReactMap/commit/4dd8b2c7988c50185d9fd216f25d8973795fd185))
* set proper type for compat golbat ([0d5b5f7](https://github.com/WatWowMap/ReactMap/commit/0d5b5f79128887fca18e3032773504784e5365d0))
* some client side perm stuff ([73fd35a](https://github.com/WatWowMap/ReactMap/commit/73fd35abaac4f16a0a4b905396bc2de91060dd1a))
* some type imports ([19ae836](https://github.com/WatWowMap/ReactMap/commit/19ae8361256165021a46c91836a4411b6b483773))
* station and dynamax perms on profile page ([dcd994a](https://github.com/WatWowMap/ReactMap/commit/dcd994a7ecc39aef6509cd811efb4143f0db562e))
* station clustering in config ([d87dd0e](https://github.com/WatWowMap/ReactMap/commit/d87dd0e647b4b977bd3d8092807660232ea0c038))
* station clustering in config ([7037c46](https://github.com/WatWowMap/ReactMap/commit/7037c469ac15cfbcf60a2ef6f0b4d888110fecff))
* the travesty that was the nest popup ([d19fc74](https://github.com/WatWowMap/ReactMap/commit/d19fc74edbd4f83f736273f38e2da08bb3739dec))
* uicons 1.4.1 ([a1776f1](https://github.com/WatWowMap/ReactMap/commit/a1776f16e3a51b6be38047a5432e0a791e65b887))
* uicons.js 2.0.2 ([1153035](https://github.com/WatWowMap/ReactMap/commit/1153035919ba0eec3a47035dc9b7153ab6d1b7a0))
* undefined/null issue in marker ([48ee917](https://github.com/WatWowMap/ReactMap/commit/48ee917a1e2c8e8f0ec6f1b6b537935a8c41383c))
* undefined/null issue in marker ([9f7532f](https://github.com/WatWowMap/ReactMap/commit/9f7532f6330762b260c3ba9e473153b6ece3469a))
* various type adjustments ([ab51750](https://github.com/WatWowMap/ReactMap/commit/ab51750d93411cf959af8a3b556c81f4da50f91d))


### Features

* bread mode uicons support ([4c5dfcc](https://github.com/WatWowMap/ReactMap/commit/4c5dfcc311b90f31faf4ca80f4a98a498e79748b))
* categories in options menus ([3bffd7e](https://github.com/WatWowMap/ReactMap/commit/3bffd7e455cd43c46809aed16dde7ba1a89bd94c))
* german translations for dynamax ([a1f527a](https://github.com/WatWowMap/ReactMap/commit/a1f527ac46ffbbb6239018f5faf3cce5929f2a51))
* station override dropdown ([5ba34c9](https://github.com/WatWowMap/ReactMap/commit/5ba34c9d373bbb233fc657aabfcdd72f46b931e3))
* station searching ([fbf3b6d](https://github.com/WatWowMap/ReactMap/commit/fbf3b6d078a559cc09532f28955a8f106a49a44c))
* station searching ([7bd4c50](https://github.com/WatWowMap/ReactMap/commit/7bd4c50e2b592e59d6b2b40925e2942e7292392b))
* station timers + bread mon moves ([70316d6](https://github.com/WatWowMap/ReactMap/commit/70316d6f86b1ac287103daf61e3ba89e30255a3a))
* stationed pokemon ([553ab86](https://github.com/WatWowMap/ReactMap/commit/553ab864785ab3bab67f03ac4f463a50a645e2a1))
* stations ([6e61dca](https://github.com/WatWowMap/ReactMap/commit/6e61dca891c7dd4fb5e120119159d66ba608e6d5))
* stations ([f6a479b](https://github.com/WatWowMap/ReactMap/commit/f6a479b4ae02088461cea7570fc48e18a6423d7b))
* support pokemon display in showcases ([d39ebab](https://github.com/WatWowMap/ReactMap/commit/d39ebab569d8d3cba7ceadf95d7b2179f0663673))

# [1.35.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.35.0-develop.2...v1.35.0-develop.3) (2024-09-23)


### Bug Fixes

* uicons.js 2.0.2 ([1153035](https://github.com/WatWowMap/ReactMap/commit/1153035919ba0eec3a47035dc9b7153ab6d1b7a0))

# [1.35.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.35.0-develop.1...v1.35.0-develop.2) (2024-09-23)


### Bug Fixes

* `battleOpacity` => `stationsOpacity` ([f720aa3](https://github.com/WatWowMap/ReactMap/commit/f720aa3ed58b4c97277486dd78861d3917148bf4))
* a slightly better temporary image hack ([29b9eb6](https://github.com/WatWowMap/ReactMap/commit/29b9eb670dcd7f83b18ac998d4def81d042b2104))
* a slightly better temporary image hack ([fd2e7c4](https://github.com/WatWowMap/ReactMap/commit/fd2e7c4f18925f7982915f26619b39fde7ebf415))
* add missing copy coords menu item ([32b22ff](https://github.com/WatWowMap/ReactMap/commit/32b22ff23a3f1bd4699afa2659351b6fbc43b9d7))
* add types & onClose callback to `CopyCoords` ([7eaf43d](https://github.com/WatWowMap/ReactMap/commit/7eaf43d036520a8a202be7fc9312ee688f81a5de))
* encode title in apollo client ([5b7b58f](https://github.com/WatWowMap/ReactMap/commit/5b7b58f7a07d0eebc436fa7535359cd031208fdf))
* forgot to rename from `battleTimers` => `stationTimers` ([cd32477](https://github.com/WatWowMap/ReactMap/commit/cd32477cfe82e681029497f3f5e70a72c2eb8567))
* just a lot of things :dango: ([421b06e](https://github.com/WatWowMap/ReactMap/commit/421b06e90fa1704c37fafc51389c3983f1194088))
* just a lot of things :dango: ([7879a7f](https://github.com/WatWowMap/ReactMap/commit/7879a7f01975325192ea0a173ea255f6a9e7ee15))
* local.example.json additions ([89706eb](https://github.com/WatWowMap/ReactMap/commit/89706ebaeca95dc887b6adc5623a60e6f61b6c0a))
* local.example.json additions ([a200e50](https://github.com/WatWowMap/ReactMap/commit/a200e50243432953d8a1240e7e4709d3b4ea524e))
* memo comparison ([dd66d03](https://github.com/WatWowMap/ReactMap/commit/dd66d039cf91af9034b90a3915b197863befea17))
* missing > ([0352204](https://github.com/WatWowMap/ReactMap/commit/0352204608526d99759b3f9c01fca1fe73bc6864))
* missing translation ([d676875](https://github.com/WatWowMap/ReactMap/commit/d676875cb26c2b017220922cc144ee93f567c898))
* missing translations ([abb047a](https://github.com/WatWowMap/ReactMap/commit/abb047a64303deca2231972d033f6d26025a5e3f))
* more consistent `is_battle_available` usage ([0a565ed](https://github.com/WatWowMap/ReactMap/commit/0a565ed265db65bf0a5668bc47e0103165792796))
* optimize dynamax code ([a1cfb57](https://github.com/WatWowMap/ReactMap/commit/a1cfb570f2022eb6d3195e5a59949e90e673b5fd))
* remove log ([6e35170](https://github.com/WatWowMap/ReactMap/commit/6e3517006f3cf7459681a8774dd6b3ceefff6a6d))
* select query ([cac8eab](https://github.com/WatWowMap/ReactMap/commit/cac8eab24fcce4830bc97cca89e9d2153b2f4f7e))
* select query ([4dd8b2c](https://github.com/WatWowMap/ReactMap/commit/4dd8b2c7988c50185d9fd216f25d8973795fd185))
* some client side perm stuff ([73fd35a](https://github.com/WatWowMap/ReactMap/commit/73fd35abaac4f16a0a4b905396bc2de91060dd1a))
* some type imports ([19ae836](https://github.com/WatWowMap/ReactMap/commit/19ae8361256165021a46c91836a4411b6b483773))
* station and dynamax perms on profile page ([dcd994a](https://github.com/WatWowMap/ReactMap/commit/dcd994a7ecc39aef6509cd811efb4143f0db562e))
* station clustering in config ([d87dd0e](https://github.com/WatWowMap/ReactMap/commit/d87dd0e647b4b977bd3d8092807660232ea0c038))
* station clustering in config ([7037c46](https://github.com/WatWowMap/ReactMap/commit/7037c469ac15cfbcf60a2ef6f0b4d888110fecff))
* uicons 1.4.1 ([a1776f1](https://github.com/WatWowMap/ReactMap/commit/a1776f16e3a51b6be38047a5432e0a791e65b887))
* undefined/null issue in marker ([48ee917](https://github.com/WatWowMap/ReactMap/commit/48ee917a1e2c8e8f0ec6f1b6b537935a8c41383c))
* undefined/null issue in marker ([9f7532f](https://github.com/WatWowMap/ReactMap/commit/9f7532f6330762b260c3ba9e473153b6ece3469a))


### Features

* bread mode uicons support ([4c5dfcc](https://github.com/WatWowMap/ReactMap/commit/4c5dfcc311b90f31faf4ca80f4a98a498e79748b))
* categories in options menus ([3bffd7e](https://github.com/WatWowMap/ReactMap/commit/3bffd7e455cd43c46809aed16dde7ba1a89bd94c))
* german translations for dynamax ([a1f527a](https://github.com/WatWowMap/ReactMap/commit/a1f527ac46ffbbb6239018f5faf3cce5929f2a51))
* station override dropdown ([5ba34c9](https://github.com/WatWowMap/ReactMap/commit/5ba34c9d373bbb233fc657aabfcdd72f46b931e3))
* station searching ([fbf3b6d](https://github.com/WatWowMap/ReactMap/commit/fbf3b6d078a559cc09532f28955a8f106a49a44c))
* station searching ([7bd4c50](https://github.com/WatWowMap/ReactMap/commit/7bd4c50e2b592e59d6b2b40925e2942e7292392b))
* station timers + bread mon moves ([70316d6](https://github.com/WatWowMap/ReactMap/commit/70316d6f86b1ac287103daf61e3ba89e30255a3a))
* stationed pokemon ([553ab86](https://github.com/WatWowMap/ReactMap/commit/553ab864785ab3bab67f03ac4f463a50a645e2a1))
* stations ([6e61dca](https://github.com/WatWowMap/ReactMap/commit/6e61dca891c7dd4fb5e120119159d66ba608e6d5))
* stations ([f6a479b](https://github.com/WatWowMap/ReactMap/commit/f6a479b4ae02088461cea7570fc48e18a6423d7b))

# [1.35.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.34.1-develop.5...v1.35.0-develop.1) (2024-09-23)


### Bug Fixes

* jsdoc types ([4316fff](https://github.com/WatWowMap/ReactMap/commit/4316fff7b13f98390d4d4be6f98002a4d84f9957))


### Features

* support pokemon display in showcases ([d39ebab](https://github.com/WatWowMap/ReactMap/commit/d39ebab569d8d3cba7ceadf95d7b2179f0663673))

## [1.34.1-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.34.1-develop.4...v1.34.1-develop.5) (2024-09-04)


### Bug Fixes

* properly support gym defender temp evolutions ([4595820](https://github.com/WatWowMap/ReactMap/commit/45958204c9de795d12cb0a0e241982edcd1f5973))
* set proper type for compat golbat ([0d5b5f7](https://github.com/WatWowMap/ReactMap/commit/0d5b5f79128887fca18e3032773504784e5365d0))

## [1.34.1-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.34.1-develop.3...v1.34.1-develop.4) (2024-08-30)


### Bug Fixes

* revert url fallback in navigation ([eddf8bd](https://github.com/WatWowMap/ReactMap/commit/eddf8bd478d47221eb85ae2b50b7a8e709dbe6b7))

## [1.34.1-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.34.1-develop.2...v1.34.1-develop.3) (2024-08-29)


### Bug Fixes

* backup if a user has an invalid nav option ([744ca90](https://github.com/WatWowMap/ReactMap/commit/744ca90a86dcd89d679c8e605f0b1061e8d611cb))
* the travesty that was the nest popup ([d19fc74](https://github.com/WatWowMap/ReactMap/commit/d19fc74edbd4f83f736273f38e2da08bb3739dec))

## [1.34.1-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.34.1-develop.1...v1.34.1-develop.2) (2024-08-29)


### Bug Fixes

* order of items for the `scanAreas` section of the drawer ([6be6b3b](https://github.com/WatWowMap/ReactMap/commit/6be6b3b339daf01d7c953053755ffdd65f246123))

## [1.34.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.34.0...v1.34.1-develop.1) (2024-08-29)


### Bug Fixes

* various type adjustments ([ab51750](https://github.com/WatWowMap/ReactMap/commit/ab51750d93411cf959af8a3b556c81f4da50f91d))

# [1.34.0](https://github.com/WatWowMap/ReactMap/compare/v1.33.1...v1.34.0) (2024-08-23)


### Bug Fixes

* `GET /api/v1/trial/status/:strategy` endpoint ([78862b6](https://github.com/WatWowMap/ReactMap/commit/78862b60237c103de91bdeca6f04d93c9566bc86))


### Features

* more nest viewing options ([959116d](https://github.com/WatWowMap/ReactMap/commit/959116db9caffd7ffa0236237397b18d36a36559))

# [1.34.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.33.1...v1.34.0-develop.1) (2024-08-20)


### Bug Fixes

* `GET /api/v1/trial/status/:strategy` endpoint ([78862b6](https://github.com/WatWowMap/ReactMap/commit/78862b60237c103de91bdeca6f04d93c9566bc86))


### Features

* more nest viewing options ([959116d](https://github.com/WatWowMap/ReactMap/commit/959116db9caffd7ffa0236237397b18d36a36559))

## [1.33.1](https://github.com/WatWowMap/ReactMap/compare/v1.33.0...v1.33.1) (2024-08-17)


### Bug Fixes

* latest version of node for docker ([c7540c1](https://github.com/WatWowMap/ReactMap/commit/c7540c1fa08d7fad1c96b63a6f4a153afa334e37))
* latest version of node for docker ([fb988ca](https://github.com/WatWowMap/ReactMap/commit/fb988ca3555721552bc72617d01f3c208abb7286))
* trial fallbacks for local strategies ([55bc28c](https://github.com/WatWowMap/ReactMap/commit/55bc28c38379922291e96cd8f93d2e28db288473))
* trial fallbacks for local strategies ([0744d1c](https://github.com/WatWowMap/ReactMap/commit/0744d1cd9344c483ab5f553d0d5479f0d39410c3))

## [1.33.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.33.0...v1.33.1-develop.1) (2024-08-17)


### Bug Fixes

* latest version of node for docker ([c7540c1](https://github.com/WatWowMap/ReactMap/commit/c7540c1fa08d7fad1c96b63a6f4a153afa334e37))
* latest version of node for docker ([fb988ca](https://github.com/WatWowMap/ReactMap/commit/fb988ca3555721552bc72617d01f3c208abb7286))
* trial fallbacks for local strategies ([55bc28c](https://github.com/WatWowMap/ReactMap/commit/55bc28c38379922291e96cd8f93d2e28db288473))
* trial fallbacks for local strategies ([0744d1c](https://github.com/WatWowMap/ReactMap/commit/0744d1cd9344c483ab5f553d0d5479f0d39410c3))

# [1.33.0-develop.20](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.19...v1.33.0-develop.20) (2024-08-17)

### Bug Fixes

* trial fallbacks for local strategies ([0744d1c](https://github.com/WatWowMap/ReactMap/commit/0744d1cd9344c483ab5f553d0d5479f0d39410c3))

# [1.33.0-develop.19](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.18...v1.33.0-develop.19) (2024-08-15)

### Bug Fixes

* docker hot reload ([2c6ba77](https://github.com/WatWowMap/ReactMap/commit/2c6ba772285dae11f64cf8d3abea18790672ec16))
* latest version of node for docker ([fb988ca](https://github.com/WatWowMap/ReactMap/commit/fb988ca3555721552bc72617d01f3c208abb7286))

# [1.33.0-develop.18](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.17...v1.33.0-develop.18) (2024-08-13)

### Bug Fixes

* trial fallbacks for local strategies ([0744d1c](https://github.com/WatWowMap/ReactMap/commit/0744d1cd9344c483ab5f553d0d5479f0d39410c3))

# [1.33.0-develop.19](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.18...v1.33.0-develop.19) (2024-08-15)

# [1.33.0](https://github.com/WatWowMap/ReactMap/compare/v1.32.0...v1.33.0) (2024-08-15)

### Bug Fixes

* add &nbsp; ([0cd5f0f](https://github.com/WatWowMap/ReactMap/commit/0cd5f0f3fc77464b6a175e277ef5fe6341c72b42))
* add `start` & `end` tags ([303e28c](https://github.com/WatWowMap/ReactMap/commit/303e28c24062baa5dcf2972759e68352de1af4bd))
* add JSON.parse as requested ([cadf5e9](https://github.com/WatWowMap/ReactMap/commit/cadf5e98accef4bc5ba3cd7dea65fefbbd8872ec))
* add list of non-hot-reloadable config values ([803aa9a](https://github.com/WatWowMap/ReactMap/commit/803aa9a7ed66c8e895146ad62dbe9ee386c749f1))
* add temp_evo to display as well ([02ce747](https://github.com/WatWowMap/ReactMap/commit/02ce747811a4c8ac3d505403e95ee475da1e234d))
* add type to gpd object ([0501b8d](https://github.com/WatWowMap/ReactMap/commit/0501b8d8c531a46cc794760291b8a81f9240eea4))
* added migration for gym badges, fixed gold badge count not appearing on profile ([e9f9474](https://github.com/WatWowMap/ReactMap/commit/e9f947436d62e68b46ade0948441d2507dbf01d5))
* assign to the correct object ([fffb64f](https://github.com/WatWowMap/ReactMap/commit/fffb64f164cc7ae13e8a70ea5ab7673e4f89e30b))
* avail quest filters ([fb4498e](https://github.com/WatWowMap/ReactMap/commit/fb4498e94f25f670cbac5e16f1878bac2985cf51))
* check for user ([3ed7991](https://github.com/WatWowMap/ReactMap/commit/3ed79913320dc58891adc685071ba39e0db60f38))
* ci ([6b4fa8a](https://github.com/WatWowMap/ReactMap/commit/6b4fa8a5316454d2da32c1999271835f83822a99))
* clear users who received access via trial if trial is over and process was restarted ([13f49b2](https://github.com/WatWowMap/ReactMap/commit/13f49b2a07eac6b1bc8bf2b00d2d38d78e27b7cc))
* client stuff ([cb2145b](https://github.com/WatWowMap/ReactMap/commit/cb2145ba364b08297380d862684bfa1dd28d4506))
* **config:** Add missing environment variable for devOptions.skipUpdateCheck parameter ([14eca4c](https://github.com/WatWowMap/ReactMap/commit/14eca4cc3a1e7cbd6193b80dd06f21413fa008ee))
* date generation ([783e22c](https://github.com/WatWowMap/ReactMap/commit/783e22c3bcb17bc40c928c92da76e3cd77157586))
* docker hot reload ([2c6ba77](https://github.com/WatWowMap/ReactMap/commit/2c6ba772285dae11f64cf8d3abea18790672ec16))
* fix nullability as requested ([9e6692a](https://github.com/WatWowMap/ReactMap/commit/9e6692af8f75d145fe776154460652ea481d642d))
* fixed new badge type in profile, refactored ternary in a positive way ([8bd1f90](https://github.com/WatWowMap/ReactMap/commit/8bd1f905347933e68dd00d8708067cb7ea29dfe8))
* gym badge counts ([67f3b0d](https://github.com/WatWowMap/ReactMap/commit/67f3b0de9837924b0e6e37645a199f2b0b54e795))
* helmet middleware opt in ([a82238a](https://github.com/WatWowMap/ReactMap/commit/a82238a793e9559320e5add6f9c90aadcd533e87))
* hot reload manual areas ([abcf36b](https://github.com/WatWowMap/ReactMap/commit/abcf36b1586b1a3425a10b9e1e044a56bbeccedf))
* hot reloading auth strategies ([c1cad7a](https://github.com/WatWowMap/ReactMap/commit/c1cad7a8dd6b048e93c37ab9fe84b2ea649b0823))
* lint ([adbaec6](https://github.com/WatWowMap/ReactMap/commit/adbaec677a48be2e89efec09d9c75ff6b9a0453f))
* lint ([081c153](https://github.com/WatWowMap/ReactMap/commit/081c15360a4c0d84e2d66d751bdae7d47d7e3040))
* log next start time ([09caed9](https://github.com/WatWowMap/ReactMap/commit/09caed95a3b4ad08961f0e49dcaf40002f59673b))
* middleware order ([309ea1b](https://github.com/WatWowMap/ReactMap/commit/309ea1b27f5945e95fb997fb63653a95c9a5a81c))
* missing multi domain file reload ([7593754](https://github.com/WatWowMap/ReactMap/commit/7593754384c74b3edb645c36c9075f03235744b5))
* more config typings ([fa18399](https://github.com/WatWowMap/ReactMap/commit/fa1839963b7117080b4c8a7de26c3075c03126a9))
* more consistent timing intervals ([6e67fab](https://github.com/WatWowMap/ReactMap/commit/6e67fab92fcad93aa3cdc6331dc56f331f6e2013))
* more interval logic ([570eba2](https://github.com/WatWowMap/ReactMap/commit/570eba2f1e573a9810e0348f0a76434a01252088))
* move loading locales script to external script file ([4960a9f](https://github.com/WatWowMap/ReactMap/commit/4960a9fb723afa65c384435c6d2ab3d50829d55a))
* new variable just4u ([6fdc152](https://github.com/WatWowMap/ReactMap/commit/6fdc15267734fd247d98ebde4a38b4bac902e99d))
* no more react components ([1469280](https://github.com/WatWowMap/ReactMap/commit/1469280d98c2c530ec008b9555e02cd891ba7228))
* oauth telegram /w helmet ([d892000](https://github.com/WatWowMap/ReactMap/commit/d892000f8adaf1b5e70b21d22258e1239b1f485c))
* only reload the services that need to be reloaded ([3782faf](https://github.com/WatWowMap/ReactMap/commit/3782faf2ef54bb6620d8cd13b8397faa557cecef))
* order of declarations for req.logout ([3869ab2](https://github.com/WatWowMap/ReactMap/commit/3869ab207d71967372573004db8ad0e3efb67cbd))
* order of middleware ([430cd19](https://github.com/WatWowMap/ReactMap/commit/430cd1938b65502f6b8eaf5e16d8bb11b22d9ea0))
* playground editor w/ helmet ([33fa336](https://github.com/WatWowMap/ReactMap/commit/33fa3368904cca6ff345303e29bd8a582b8cff54))
* pokemon filtering gender/size ([06dc373](https://github.com/WatWowMap/ReactMap/commit/06dc373fc250e5265140d08ac91ff246c044c91f))
* possible fix edgecase scenario for missing `selectedWebhook` ([5f8d1c9](https://github.com/WatWowMap/ReactMap/commit/5f8d1c9a2ade62959894f1dda6d71e8d659aeefa))
* prevent users from loading too many s2 cells ([8f8a03d](https://github.com/WatWowMap/ReactMap/commit/8f8a03dfbdcdad5d79e9c9c4e6e199bafdf64429))
* pvp filter in when `all` is set ([2acf75f](https://github.com/WatWowMap/ReactMap/commit/2acf75fb107f2b06f31a9e195b1d3ae158c8368a))
* quest conditions with similar quest titles ([af0efbe](https://github.com/WatWowMap/ReactMap/commit/af0efbebe90d0ab50fe269769a3401e0916be4d9))
* remove extra setNextDate ([067f639](https://github.com/WatWowMap/ReactMap/commit/067f639ef6add2a73146c4565b4561eee9a0f075))
* setting res headers ([fb63ddc](https://github.com/WatWowMap/ReactMap/commit/fb63ddc47760d4ac03cc93e70ff0c7be5f282e16))
* start future start date if start is before present time at startup ([46c005c](https://github.com/WatWowMap/ReactMap/commit/46c005c7f07e28ed92a9272af24fd2280c956a62))
* telegram frame source /w helmet ([26c12de](https://github.com/WatWowMap/ReactMap/commit/26c12de6d9cdfcd4db68c1c0804fd32e90477f24))
* telegram login w/ helmet ([7c0e925](https://github.com/WatWowMap/ReactMap/commit/7c0e925b309c87068f4a6a07944b4af686f7bbd0))
* text split ([2ca3ae8](https://github.com/WatWowMap/ReactMap/commit/2ca3ae89d8490f573cbc36b567145910bbdc7e40))
* tg logging ([49aa473](https://github.com/WatWowMap/ReactMap/commit/49aa473887f610c953882a22711956622120a9cd))
* trial not resuming after process restart ([0829926](https://github.com/WatWowMap/ReactMap/commit/08299264cfc562ed38d7b272d7fed9d66427addc))
* tyie ([0634d89](https://github.com/WatWowMap/ReactMap/commit/0634d8959a3543933a3f31e0817589c53e68272a))
* types ([4f28f49](https://github.com/WatWowMap/ReactMap/commit/4f28f49ea7e73dbb3700b1294460fd81e9635d07))
* update middleware deps ([eb30cbf](https://github.com/WatWowMap/ReactMap/commit/eb30cbfa2831e46049e42c68f6eb84cd7cb417af))
* update uicons lib ([8c82e8d](https://github.com/WatWowMap/ReactMap/commit/8c82e8dfe93f3341fdf76a8b925dda02e3519a1f))
* updating translations based on feedback from Fabio1988 and lenisko ([7d9ec75](https://github.com/WatWowMap/ReactMap/commit/7d9ec75886b0fa0365b37d86c4377011ec39cd6c))
* use number instead ([38c3542](https://github.com/WatWowMap/ReactMap/commit/38c3542e4faff6507b3273cb68dee59e4fac064a))

### Features

* add `helmet` middleware ([109c214](https://github.com/WatWowMap/ReactMap/commit/109c21487a46d995423d5b1e6909e1ae7ac48eb8))
* add `reloadConfigOnSave` as config value ([270b36f](https://github.com/WatWowMap/ReactMap/commit/270b36f7a2b474c3d2cd6567bc0d33ff5778896c))
* add support for guarding_pokemon_display ([0579fc4](https://github.com/WatWowMap/ReactMap/commit/0579fc451f48795aa41f7253cb17592aa669ed31))
* added "basic" level gym badge ([4c4d3a4](https://github.com/WatWowMap/ReactMap/commit/4c4d3a4ee131a65c5c55f1c42f3972245de54f0f))
* backend data limits ([82d1494](https://github.com/WatWowMap/ReactMap/commit/82d1494920cd2057fe5088668717b05d5189f406))
* hot reloadable config ([8cc56b6](https://github.com/WatWowMap/ReactMap/commit/8cc56b694e543c055b994ef85673b3f63b6e6b1c))
* send message to auth clients ([61ac3f5](https://github.com/WatWowMap/ReactMap/commit/61ac3f5c1a3e6b7ddb2636827c758bb07291ead3))
* support displaying best buddy badge in gym defenders ([5f53b8f](https://github.com/WatWowMap/ReactMap/commit/5f53b8f512539a971a9ffbe1c3561e40a901b660))
* trial apis ([79943ce](https://github.com/WatWowMap/ReactMap/commit/79943ce018fc8d1ca700816f027066c3a50dac8d))
* trial apis & interval support ([118aec2](https://github.com/WatWowMap/ReactMap/commit/118aec2a635998d7bc316efb011b0a0a01f08ae4))
* docker hot reload ([2c6ba77](https://github.com/WatWowMap/ReactMap/commit/2c6ba772285dae11f64cf8d3abea18790672ec16))
* latest version of node for docker ([fb988ca](https://github.com/WatWowMap/ReactMap/commit/fb988ca3555721552bc72617d01f3c208abb7286))

# [1.33.0-develop.18](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.17...v1.33.0-develop.18) (2024-08-13)

### Bug Fixes

* check for user ([3ed7991](https://github.com/WatWowMap/ReactMap/commit/3ed79913320dc58891adc685071ba39e0db60f38))

# [1.33.0-develop.17](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.16...v1.33.0-develop.17) (2024-08-13)

### Bug Fixes

* add `start` & `end` tags ([303e28c](https://github.com/WatWowMap/ReactMap/commit/303e28c24062baa5dcf2972759e68352de1af4bd))
* clear users who received access via trial if trial is over and process was restarted ([13f49b2](https://github.com/WatWowMap/ReactMap/commit/13f49b2a07eac6b1bc8bf2b00d2d38d78e27b7cc))
* date generation ([783e22c](https://github.com/WatWowMap/ReactMap/commit/783e22c3bcb17bc40c928c92da76e3cd77157586))
* helmet middleware opt in ([a82238a](https://github.com/WatWowMap/ReactMap/commit/a82238a793e9559320e5add6f9c90aadcd533e87))
* hot reload manual areas ([abcf36b](https://github.com/WatWowMap/ReactMap/commit/abcf36b1586b1a3425a10b9e1e044a56bbeccedf))
* log next start time ([09caed9](https://github.com/WatWowMap/ReactMap/commit/09caed95a3b4ad08961f0e49dcaf40002f59673b))
* more consistent timing intervals ([6e67fab](https://github.com/WatWowMap/ReactMap/commit/6e67fab92fcad93aa3cdc6331dc56f331f6e2013))
* more interval logic ([570eba2](https://github.com/WatWowMap/ReactMap/commit/570eba2f1e573a9810e0348f0a76434a01252088))
* remove extra setNextDate ([067f639](https://github.com/WatWowMap/ReactMap/commit/067f639ef6add2a73146c4565b4561eee9a0f075))
* start future start date if start is before present time at startup ([46c005c](https://github.com/WatWowMap/ReactMap/commit/46c005c7f07e28ed92a9272af24fd2280c956a62))
* tg logging ([49aa473](https://github.com/WatWowMap/ReactMap/commit/49aa473887f610c953882a22711956622120a9cd))
* trial not resuming after process restart ([0829926](https://github.com/WatWowMap/ReactMap/commit/08299264cfc562ed38d7b272d7fed9d66427addc))

### Features

* trial apis ([79943ce](https://github.com/WatWowMap/ReactMap/commit/79943ce018fc8d1ca700816f027066c3a50dac8d))
* trial apis & interval support ([118aec2](https://github.com/WatWowMap/ReactMap/commit/118aec2a635998d7bc316efb011b0a0a01f08ae4))

# [1.33.0-develop.16](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.15...v1.33.0-develop.16) (2024-08-10)

### Bug Fixes

* lint ([adbaec6](https://github.com/WatWowMap/ReactMap/commit/adbaec677a48be2e89efec09d9c75ff6b9a0453f))
* lint ([081c153](https://github.com/WatWowMap/ReactMap/commit/081c15360a4c0d84e2d66d751bdae7d47d7e3040))
* oauth telegram /w helmet ([d892000](https://github.com/WatWowMap/ReactMap/commit/d892000f8adaf1b5e70b21d22258e1239b1f485c))
* telegram frame source /w helmet ([26c12de](https://github.com/WatWowMap/ReactMap/commit/26c12de6d9cdfcd4db68c1c0804fd32e90477f24))
* telegram login w/ helmet ([7c0e925](https://github.com/WatWowMap/ReactMap/commit/7c0e925b309c87068f4a6a07944b4af686f7bbd0))

# [1.33.0-develop.15](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.14...v1.33.0-develop.15) (2024-08-09)

### Bug Fixes

* playground editor w/ helmet ([33fa336](https://github.com/WatWowMap/ReactMap/commit/33fa3368904cca6ff345303e29bd8a582b8cff54))

# [1.33.0-develop.14](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.13...v1.33.0-develop.14) (2024-08-09)

### Bug Fixes

* move loading locales script to external script file ([4960a9f](https://github.com/WatWowMap/ReactMap/commit/4960a9fb723afa65c384435c6d2ab3d50829d55a))

# [1.33.0-develop.13](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.12...v1.33.0-develop.13) (2024-08-04)

### Bug Fixes

* update middleware deps ([eb30cbf](https://github.com/WatWowMap/ReactMap/commit/eb30cbfa2831e46049e42c68f6eb84cd7cb417af))

# [1.33.0-develop.12](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.11...v1.33.0-develop.12) (2024-08-04)

### Bug Fixes

* setting res headers ([fb63ddc](https://github.com/WatWowMap/ReactMap/commit/fb63ddc47760d4ac03cc93e70ff0c7be5f282e16))

# [1.33.0-develop.11](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.10...v1.33.0-develop.11) (2024-08-04)

### Bug Fixes

* add list of non-hot-reloadable config values ([803aa9a](https://github.com/WatWowMap/ReactMap/commit/803aa9a7ed66c8e895146ad62dbe9ee386c749f1))
* client stuff ([cb2145b](https://github.com/WatWowMap/ReactMap/commit/cb2145ba364b08297380d862684bfa1dd28d4506))
* hot reloading auth strategies ([c1cad7a](https://github.com/WatWowMap/ReactMap/commit/c1cad7a8dd6b048e93c37ab9fe84b2ea649b0823))
* middleware order ([309ea1b](https://github.com/WatWowMap/ReactMap/commit/309ea1b27f5945e95fb997fb63653a95c9a5a81c))
* missing multi domain file reload ([7593754](https://github.com/WatWowMap/ReactMap/commit/7593754384c74b3edb645c36c9075f03235744b5))
* more config typings ([fa18399](https://github.com/WatWowMap/ReactMap/commit/fa1839963b7117080b4c8a7de26c3075c03126a9))
* only reload the services that need to be reloaded ([3782faf](https://github.com/WatWowMap/ReactMap/commit/3782faf2ef54bb6620d8cd13b8397faa557cecef))
* order of declarations for req.logout ([3869ab2](https://github.com/WatWowMap/ReactMap/commit/3869ab207d71967372573004db8ad0e3efb67cbd))
* order of middleware ([430cd19](https://github.com/WatWowMap/ReactMap/commit/430cd1938b65502f6b8eaf5e16d8bb11b22d9ea0))
* pokemon filtering gender/size ([06dc373](https://github.com/WatWowMap/ReactMap/commit/06dc373fc250e5265140d08ac91ff246c044c91f))
* text split ([2ca3ae8](https://github.com/WatWowMap/ReactMap/commit/2ca3ae89d8490f573cbc36b567145910bbdc7e40))
* types ([4f28f49](https://github.com/WatWowMap/ReactMap/commit/4f28f49ea7e73dbb3700b1294460fd81e9635d07))

### Features

* add `helmet` middleware ([109c214](https://github.com/WatWowMap/ReactMap/commit/109c21487a46d995423d5b1e6909e1ae7ac48eb8))
* add `reloadConfigOnSave` as config value ([270b36f](https://github.com/WatWowMap/ReactMap/commit/270b36f7a2b474c3d2cd6567bc0d33ff5778896c))
* backend data limits ([82d1494](https://github.com/WatWowMap/ReactMap/commit/82d1494920cd2057fe5088668717b05d5189f406))
* hot reloadable config ([8cc56b6](https://github.com/WatWowMap/ReactMap/commit/8cc56b694e543c055b994ef85673b3f63b6e6b1c))
* send message to auth clients ([61ac3f5](https://github.com/WatWowMap/ReactMap/commit/61ac3f5c1a3e6b7ddb2636827c758bb07291ead3))

# [1.33.0-develop.10](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.9...v1.33.0-develop.10) (2024-07-21)

### Bug Fixes

* quest conditions with similar quest titles ([af0efbe](https://github.com/WatWowMap/ReactMap/commit/af0efbebe90d0ab50fe269769a3401e0916be4d9))

# [1.33.0-develop.9](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.8...v1.33.0-develop.9) (2024-07-20)

### Bug Fixes

* **config:** Add missing environment variable for devOptions.skipUpdateCheck parameter ([14eca4c](https://github.com/WatWowMap/ReactMap/commit/14eca4cc3a1e7cbd6193b80dd06f21413fa008ee))
* prevent users from loading too many s2 cells ([8f8a03d](https://github.com/WatWowMap/ReactMap/commit/8f8a03dfbdcdad5d79e9c9c4e6e199bafdf64429))

# [1.33.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.7...v1.33.0-develop.8) (2024-06-19)

### Bug Fixes

* avail quest filters ([fb4498e](https://github.com/WatWowMap/ReactMap/commit/fb4498e94f25f670cbac5e16f1878bac2985cf51))

# [1.33.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.6...v1.33.0-develop.7) (2024-05-11)

### Bug Fixes

* update uicons lib ([8c82e8d](https://github.com/WatWowMap/ReactMap/commit/8c82e8dfe93f3341fdf76a8b925dda02e3519a1f))

# [1.33.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.5...v1.33.0-develop.6) (2024-05-11)

### Bug Fixes

* add &nbsp; ([0cd5f0f](https://github.com/WatWowMap/ReactMap/commit/0cd5f0f3fc77464b6a175e277ef5fe6341c72b42))
* add type to gpd object ([0501b8d](https://github.com/WatWowMap/ReactMap/commit/0501b8d8c531a46cc794760291b8a81f9240eea4))
* no more react components ([1469280](https://github.com/WatWowMap/ReactMap/commit/1469280d98c2c530ec008b9555e02cd891ba7228))
* use number instead ([38c3542](https://github.com/WatWowMap/ReactMap/commit/38c3542e4faff6507b3273cb68dee59e4fac064a))

### Features

* support displaying best buddy badge in gym defenders ([5f53b8f](https://github.com/WatWowMap/ReactMap/commit/5f53b8f512539a971a9ffbe1c3561e40a901b660))

# [1.33.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.4...v1.33.0-develop.5) (2024-05-11)

### Bug Fixes

* possible fix edgecase scenario for missing `selectedWebhook` ([5f8d1c9](https://github.com/WatWowMap/ReactMap/commit/5f8d1c9a2ade62959894f1dda6d71e8d659aeefa))

# [1.33.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.3...v1.33.0-develop.4) (2024-05-09)

### Bug Fixes

* add JSON.parse as requested ([cadf5e9](https://github.com/WatWowMap/ReactMap/commit/cadf5e98accef4bc5ba3cd7dea65fefbbd8872ec))
* add temp_evo to display as well ([02ce747](https://github.com/WatWowMap/ReactMap/commit/02ce747811a4c8ac3d505403e95ee475da1e234d))
* assign to the correct object ([fffb64f](https://github.com/WatWowMap/ReactMap/commit/fffb64f164cc7ae13e8a70ea5ab7673e4f89e30b))
* fix nullability as requested ([9e6692a](https://github.com/WatWowMap/ReactMap/commit/9e6692af8f75d145fe776154460652ea481d642d))
* new variable just4u ([6fdc152](https://github.com/WatWowMap/ReactMap/commit/6fdc15267734fd247d98ebde4a38b4bac902e99d))
* tyie ([0634d89](https://github.com/WatWowMap/ReactMap/commit/0634d8959a3543933a3f31e0817589c53e68272a))

### Features

* add support for guarding_pokemon_display ([0579fc4](https://github.com/WatWowMap/ReactMap/commit/0579fc451f48795aa41f7253cb17592aa669ed31))

# [1.33.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.2...v1.33.0-develop.3) (2024-04-27)

### Bug Fixes

* pvp filter in when `all` is set ([2acf75f](https://github.com/WatWowMap/ReactMap/commit/2acf75fb107f2b06f31a9e195b1d3ae158c8368a))

# [1.33.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.33.0-develop.1...v1.33.0-develop.2) (2024-04-23)

### Bug Fixes

* gym badge counts ([67f3b0d](https://github.com/WatWowMap/ReactMap/commit/67f3b0de9837924b0e6e37645a199f2b0b54e795))

# [1.33.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.32.1-develop.1...v1.33.0-develop.1) (2024-04-21)

### Bug Fixes

* added migration for gym badges, fixed gold badge count not appearing on profile ([e9f9474](https://github.com/WatWowMap/ReactMap/commit/e9f947436d62e68b46ade0948441d2507dbf01d5))
* fixed new badge type in profile, refactored ternary in a positive way ([8bd1f90](https://github.com/WatWowMap/ReactMap/commit/8bd1f905347933e68dd00d8708067cb7ea29dfe8))
* updating translations based on feedback from Fabio1988 and lenisko ([7d9ec75](https://github.com/WatWowMap/ReactMap/commit/7d9ec75886b0fa0365b37d86c4377011ec39cd6c))

### Features

* added "basic" level gym badge ([4c4d3a4](https://github.com/WatWowMap/ReactMap/commit/4c4d3a4ee131a65c5c55f1c42f3972245de54f0f))

## [1.32.1-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.32.0...v1.32.1-develop.1) (2024-04-12)

### Bug Fixes

* ci ([6b4fa8a](https://github.com/WatWowMap/ReactMap/commit/6b4fa8a5316454d2da32c1999271835f83822a99))

# [1.32.0](https://github.com/WatWowMap/ReactMap/compare/v1.31.0...v1.32.0) (2024-04-12)

### Bug Fixes

* hopefully final fix for leaflet.locatecontrol ([e08e3f2](https://github.com/WatWowMap/ReactMap/commit/e08e3f2cd3c6f219d8b2d6c4c448f6a86f333a1e))
* **lint:** prettier lint ([5f87694](https://github.com/WatWowMap/ReactMap/commit/5f8769481d723d2a7e6040b63c08ba8c96ce99cb))
* locate translations / unit of measurement ([704423b](https://github.com/WatWowMap/ReactMap/commit/704423b46cff627d902c2d2b905497f9bc941469))
* react leaflet locate control fixes ([d01beb0](https://github.com/WatWowMap/ReactMap/commit/d01beb0ab4c1e096fb613f398bc7766970b88258))
* remove useeffect dep ([00d9bfc](https://github.com/WatWowMap/ReactMap/commit/00d9bfc6d662b5bdb825c4af9954ee79ddb19ce6))
* semi fix for the leaflet.locatecontrol issue ([4cb5882](https://github.com/WatWowMap/ReactMap/commit/4cb5882a79bfd7e55a79848d03f5d3a6ef6a55c4))
* tutorial crash issue ([4fcc100](https://github.com/WatWowMap/ReactMap/commit/4fcc100cb6532aa55536bb41b87c60efd8fa8f46))
* unnecessary call ([3c983d3](https://github.com/WatWowMap/ReactMap/commit/3c983d370e292e6cfd3b7b79f7acdeb76a39a4ed))

### Features

* add icon overrides in config for troubleshooting/trolling ([d34b69a](https://github.com/WatWowMap/ReactMap/commit/d34b69a444aae78cc7c8818a5c0a6ad3254a90af))

# [1.31.0](https://github.com/WatWowMap/ReactMap/compare/v1.30.0...v1.31.0) (2024-03-17)

### Bug Fixes

* actions ([079de55](https://github.com/WatWowMap/ReactMap/commit/079de5592667c92edd2d1e518e49ad7054eabe81))
* add log to indicate config env var ([ba25048](https://github.com/WatWowMap/ReactMap/commit/ba2504890e755aa5a805710be6602e16ec17a051))
* add new dist folders to lint ignores ([9a870cd](https://github.com/WatWowMap/ReactMap/commit/9a870cd0a8f2ec9669163488cab0d2f77aa163e9))
* ai generated locales ([2d0e7fb](https://github.com/WatWowMap/ReactMap/commit/2d0e7fb2ab9b33b020a016ce9654338975c18dd7))
* alert state ([a39154d](https://github.com/WatWowMap/ReactMap/commit/a39154d5014d66a5c1a91e6e36e888e5e0c8440c))
* area selected translation ([bbe49e1](https://github.com/WatWowMap/ReactMap/commit/bbe49e1dc45b93ba52d96c7cf8f70a1b088a27c1))
* asset options ([e56b0dd](https://github.com/WatWowMap/ReactMap/commit/e56b0dd81e06af23226db73f86481c41cd804bf7))
* asset updating ([a8f1e9c](https://github.com/WatWowMap/ReactMap/commit/a8f1e9c1ca0ea9df7da4e12a0c48e080a97556c4))
* better selector tiles for colorblind users ([0256b5b](https://github.com/WatWowMap/ReactMap/commit/0256b5b9b0db60ef9ab1b9e1b922db2030f2575d))
* check for multidomains in areas ([e5b8a9c](https://github.com/WatWowMap/ReactMap/commit/e5b8a9ccaf2bf00af5784107768dffc68fa2673e))
* check for networkError null ([e8bcb79](https://github.com/WatWowMap/ReactMap/commit/e8bcb797ac4122ed281981d3aee97009dbcfd5b2))
* ci ([c657ddd](https://github.com/WatWowMap/ReactMap/commit/c657ddd83079286c42f24e0a2f5e0847e7e822bd))
* clipped classname ([2563fb7](https://github.com/WatWowMap/ReactMap/commit/2563fb70e5ef6500e5929325279ad390138f33c0))
* couple of queries ([460f66e](https://github.com/WatWowMap/ReactMap/commit/460f66e0cc6c76d854bf47bce948d91be841b960))
* css className that got clipped ([1abe5e3](https://github.com/WatWowMap/ReactMap/commit/1abe5e3cce0b111a4a616e530e2ed768f0efb656))
* custom favicons for each domain ([f470f53](https://github.com/WatWowMap/ReactMap/commit/f470f53fe3995e72391012a54c02ff5661660f5c))
* fallback obj ([b6470f4](https://github.com/WatWowMap/ReactMap/commit/b6470f43ca5118c11951fec24e7dc735aca4c463))
* favicon instructions ([1851505](https://github.com/WatWowMap/ReactMap/commit/185150552e47980f91a5a257906ccb9b478a4dce))
* feedback from naji ([72344a0](https://github.com/WatWowMap/ReactMap/commit/72344a024fff3387fc22c5de9b2780d8264afd93))
* file caching for multi ([2acf34a](https://github.com/WatWowMap/ReactMap/commit/2acf34a2f014d8b362184554061b709c2bf6abba))
* local assets ([615c3b8](https://github.com/WatWowMap/ReactMap/commit/615c3b81244925c1860ea7c48b00f8ee38c697d1))
* logging uncaughtException error ([6848cdc](https://github.com/WatWowMap/ReactMap/commit/6848cdce4d858b2a0e39b33e7998751416c8c3d0))
* maybe fix missing ci secret ([15058dc](https://github.com/WatWowMap/ReactMap/commit/15058dc77045fd1db99b543f2c42da724ff54aa7))
* misc icons ([f4423a9](https://github.com/WatWowMap/ReactMap/commit/f4423a9e05f47bf1f59baf0d0d6f753f787ba2b4))
* mobile friendly :| ([b259e42](https://github.com/WatWowMap/ReactMap/commit/b259e4274cab22bfee450ef950b3c54616dca1e7))
* no floats ([b8f645e](https://github.com/WatWowMap/ReactMap/commit/b8f645e8847f301be60ebffcc235f047669b48ed))
* pass ref props for tooltip ([9d55d4c](https://github.com/WatWowMap/ReactMap/commit/9d55d4c445c106626149319df1db8dd3017e99b6))
* reading other config files ([ef30f33](https://github.com/WatWowMap/ReactMap/commit/ef30f33c18146b2f14584e3639162cce16cc78a0))
* remove log ([86c5854](https://github.com/WatWowMap/ReactMap/commit/86c585472061d9a27d380a335787165c7580f3ea))
* rounding & icon for missing ai ([4ed05ff](https://github.com/WatWowMap/ReactMap/commit/4ed05ff5d53435880d7388eaa11faac69a0ab77f))
* scan areas ([8dbc1f3](https://github.com/WatWowMap/ReactMap/commit/8dbc1f374bfae204db79d30b9f8989aa86e15d9c))
* scan cells ([b6b45ca](https://github.com/WatWowMap/ReactMap/commit/b6b45ca1057ebaad06ef794d20fdc486a4ceda0f))
* server side routes ([77eafa9](https://github.com/WatWowMap/ReactMap/commit/77eafa91c492e6a25ce63918ad46226899b96d6c))
* simplify ([b48bcb3](https://github.com/WatWowMap/ReactMap/commit/b48bcb31d329b8027fdbfef397fb89ef56c34a5a))
* some clipped imports ([ed65bc0](https://github.com/WatWowMap/ReactMap/commit/ed65bc059e63c93afa31cf4d84edc9782230c4d8))
* some incorrect feature imports ([a36ea7c](https://github.com/WatWowMap/ReactMap/commit/a36ea7ccb79684738d43ab7995cb171c03726d18))
* still define obj though ([e98bb92](https://github.com/WatWowMap/ReactMap/commit/e98bb9280e1f9be998aa59d8003c6949a9bee408))
* swapped ivOr stores ([98fe335](https://github.com/WatWowMap/ReactMap/commit/98fe3358815b7316ccdd98343390217886b7dd26))
* throw error at a different point ([825b2d9](https://github.com/WatWowMap/ReactMap/commit/825b2d90494fa354366fdcb8a2b5f683a1d7f4bb))
* throw error if missing openai key ([de939e2](https://github.com/WatWowMap/ReactMap/commit/de939e2de5e910ea51fad425ce336c9e2ec926f6))
* types ([4b78846](https://github.com/WatWowMap/ReactMap/commit/4b78846a7b8636031e015902007f9e5f2212821b))
* user options state ([1e23a55](https://github.com/WatWowMap/ReactMap/commit/1e23a5571c7ef945f7204092628591541ae835f9))
* webhook gym searching ([dc8ff8b](https://github.com/WatWowMap/ReactMap/commit/dc8ff8bc489bfd55fbd207d71c381ce01a25eb05))

### Features

* locales editing page ([bfbd15a](https://github.com/WatWowMap/ReactMap/commit/bfbd15a55605505da7753a664f8257b243f28d18))
* lots of docs & examples ([1a33c5e](https://github.com/WatWowMap/ReactMap/commit/1a33c5ece9605e4a9c6fc0a10ae0fc2e554962f7))
* new approach to multi domain ([aa5602b](https://github.com/WatWowMap/ReactMap/commit/aa5602b36bd78f88c75e9f2b0f367ff8da4b997d))

# [1.31.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.31.0-develop.6...v1.31.0-develop.7) (2024-03-17)

### Bug Fixes

* better selector tiles for colorblind users ([0256b5b](https://github.com/WatWowMap/ReactMap/commit/0256b5b9b0db60ef9ab1b9e1b922db2030f2575d))

# [1.31.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.31.0-develop.5...v1.31.0-develop.6) (2024-03-16)

### Bug Fixes

* mobile friendly :| ([b259e42](https://github.com/WatWowMap/ReactMap/commit/b259e4274cab22bfee450ef950b3c54616dca1e7))
* no floats ([b8f645e](https://github.com/WatWowMap/ReactMap/commit/b8f645e8847f301be60ebffcc235f047669b48ed))
* rounding & icon for missing ai ([4ed05ff](https://github.com/WatWowMap/ReactMap/commit/4ed05ff5d53435880d7388eaa11faac69a0ab77f))
* server side routes ([77eafa9](https://github.com/WatWowMap/ReactMap/commit/77eafa91c492e6a25ce63918ad46226899b96d6c))

### Features

* locales editing page ([bfbd15a](https://github.com/WatWowMap/ReactMap/commit/bfbd15a55605505da7753a664f8257b243f28d18))

# [1.31.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.31.0-develop.4...v1.31.0-develop.5) (2024-03-16)

### Bug Fixes

* local assets ([615c3b8](https://github.com/WatWowMap/ReactMap/commit/615c3b81244925c1860ea7c48b00f8ee38c697d1))
* pass ref props for tooltip ([9d55d4c](https://github.com/WatWowMap/ReactMap/commit/9d55d4c445c106626149319df1db8dd3017e99b6))

# [1.31.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.31.0-develop.3...v1.31.0-develop.4) (2024-03-16)

### Bug Fixes

* ai generated locales ([2d0e7fb](https://github.com/WatWowMap/ReactMap/commit/2d0e7fb2ab9b33b020a016ce9654338975c18dd7))

# [1.31.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.31.0-develop.2...v1.31.0-develop.3) (2024-03-16)

### Bug Fixes

* clipped classname ([2563fb7](https://github.com/WatWowMap/ReactMap/commit/2563fb70e5ef6500e5929325279ad390138f33c0))

# [1.31.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.31.0-develop.1...v1.31.0-develop.2) (2024-03-14)

### Bug Fixes

* maybe fix missing ci secret ([15058dc](https://github.com/WatWowMap/ReactMap/commit/15058dc77045fd1db99b543f2c42da724ff54aa7))

# [1.31.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.30.0...v1.31.0-develop.1) (2024-03-14)

### Bug Fixes

* add log to indicate config env var ([ba25048](https://github.com/WatWowMap/ReactMap/commit/ba2504890e755aa5a805710be6602e16ec17a051))
* add new dist folders to lint ignores ([9a870cd](https://github.com/WatWowMap/ReactMap/commit/9a870cd0a8f2ec9669163488cab0d2f77aa163e9))
* alert state ([a39154d](https://github.com/WatWowMap/ReactMap/commit/a39154d5014d66a5c1a91e6e36e888e5e0c8440c))
* area selected translation ([bbe49e1](https://github.com/WatWowMap/ReactMap/commit/bbe49e1dc45b93ba52d96c7cf8f70a1b088a27c1))
* asset options ([e56b0dd](https://github.com/WatWowMap/ReactMap/commit/e56b0dd81e06af23226db73f86481c41cd804bf7))
* asset updating ([a8f1e9c](https://github.com/WatWowMap/ReactMap/commit/a8f1e9c1ca0ea9df7da4e12a0c48e080a97556c4))
* check for multidomains in areas ([e5b8a9c](https://github.com/WatWowMap/ReactMap/commit/e5b8a9ccaf2bf00af5784107768dffc68fa2673e))
* check for networkError null ([e8bcb79](https://github.com/WatWowMap/ReactMap/commit/e8bcb797ac4122ed281981d3aee97009dbcfd5b2))
* couple of queries ([460f66e](https://github.com/WatWowMap/ReactMap/commit/460f66e0cc6c76d854bf47bce948d91be841b960))
* css className that got clipped ([1abe5e3](https://github.com/WatWowMap/ReactMap/commit/1abe5e3cce0b111a4a616e530e2ed768f0efb656))
* custom favicons for each domain ([f470f53](https://github.com/WatWowMap/ReactMap/commit/f470f53fe3995e72391012a54c02ff5661660f5c))
* fallback obj ([b6470f4](https://github.com/WatWowMap/ReactMap/commit/b6470f43ca5118c11951fec24e7dc735aca4c463))
* favicon instructions ([1851505](https://github.com/WatWowMap/ReactMap/commit/185150552e47980f91a5a257906ccb9b478a4dce))
* feedback from naji ([72344a0](https://github.com/WatWowMap/ReactMap/commit/72344a024fff3387fc22c5de9b2780d8264afd93))
* file caching for multi ([2acf34a](https://github.com/WatWowMap/ReactMap/commit/2acf34a2f014d8b362184554061b709c2bf6abba))
* logging uncaughtException error ([6848cdc](https://github.com/WatWowMap/ReactMap/commit/6848cdce4d858b2a0e39b33e7998751416c8c3d0))
* misc icons ([f4423a9](https://github.com/WatWowMap/ReactMap/commit/f4423a9e05f47bf1f59baf0d0d6f753f787ba2b4))
* reading other config files ([ef30f33](https://github.com/WatWowMap/ReactMap/commit/ef30f33c18146b2f14584e3639162cce16cc78a0))
* remove log ([86c5854](https://github.com/WatWowMap/ReactMap/commit/86c585472061d9a27d380a335787165c7580f3ea))
* scan areas ([8dbc1f3](https://github.com/WatWowMap/ReactMap/commit/8dbc1f374bfae204db79d30b9f8989aa86e15d9c))
* scan cells ([b6b45ca](https://github.com/WatWowMap/ReactMap/commit/b6b45ca1057ebaad06ef794d20fdc486a4ceda0f))
* simplify ([b48bcb3](https://github.com/WatWowMap/ReactMap/commit/b48bcb31d329b8027fdbfef397fb89ef56c34a5a))
* some clipped imports ([ed65bc0](https://github.com/WatWowMap/ReactMap/commit/ed65bc059e63c93afa31cf4d84edc9782230c4d8))
* some incorrect feature imports ([a36ea7c](https://github.com/WatWowMap/ReactMap/commit/a36ea7ccb79684738d43ab7995cb171c03726d18))
* still define obj though ([e98bb92](https://github.com/WatWowMap/ReactMap/commit/e98bb9280e1f9be998aa59d8003c6949a9bee408))
* swapped ivOr stores ([98fe335](https://github.com/WatWowMap/ReactMap/commit/98fe3358815b7316ccdd98343390217886b7dd26))
* throw error at a different point ([825b2d9](https://github.com/WatWowMap/ReactMap/commit/825b2d90494fa354366fdcb8a2b5f683a1d7f4bb))
* throw error if missing openai key ([de939e2](https://github.com/WatWowMap/ReactMap/commit/de939e2de5e910ea51fad425ce336c9e2ec926f6))
* types ([4b78846](https://github.com/WatWowMap/ReactMap/commit/4b78846a7b8636031e015902007f9e5f2212821b))
* user options state ([1e23a55](https://github.com/WatWowMap/ReactMap/commit/1e23a5571c7ef945f7204092628591541ae835f9))
* webhook gym searching ([dc8ff8b](https://github.com/WatWowMap/ReactMap/commit/dc8ff8bc489bfd55fbd207d71c381ce01a25eb05))

### Features

* lots of docs & examples ([1a33c5e](https://github.com/WatWowMap/ReactMap/commit/1a33c5ece9605e4a9c6fc0a10ae0fc2e554962f7))
* new approach to multi domain ([aa5602b](https://github.com/WatWowMap/ReactMap/commit/aa5602b36bd78f88c75e9f2b0f367ff8da4b997d))

# [1.30.0-develop.28](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.27...v1.30.0-develop.28) (2024-03-14)

### Bug Fixes

* scan cells ([b6b45ca](https://github.com/WatWowMap/ReactMap/commit/b6b45ca1057ebaad06ef794d20fdc486a4ceda0f))

# [1.30.0-develop.27](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.26...v1.30.0-develop.27) (2024-03-14)

### Bug Fixes

* misc icons ([f4423a9](https://github.com/WatWowMap/ReactMap/commit/f4423a9e05f47bf1f59baf0d0d6f753f787ba2b4))

# [1.30.0-develop.26](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.25...v1.30.0-develop.26) (2024-03-13)

### Bug Fixes

* remove log ([86c5854](https://github.com/WatWowMap/ReactMap/commit/86c585472061d9a27d380a335787165c7580f3ea))

# [1.30.0-develop.25](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.24...v1.30.0-develop.25) (2024-03-10)

### Bug Fixes

* check for networkError null ([e8bcb79](https://github.com/WatWowMap/ReactMap/commit/e8bcb797ac4122ed281981d3aee97009dbcfd5b2))

# [1.30.0-develop.24](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.23...v1.30.0-develop.24) (2024-03-10)

### Bug Fixes

* css className that got clipped ([1abe5e3](https://github.com/WatWowMap/ReactMap/commit/1abe5e3cce0b111a4a616e530e2ed768f0efb656))

# [1.30.0-develop.23](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.22...v1.30.0-develop.23) (2024-03-09)

### Bug Fixes

* webhook gym searching ([dc8ff8b](https://github.com/WatWowMap/ReactMap/commit/dc8ff8bc489bfd55fbd207d71c381ce01a25eb05))

# [1.30.0-develop.22](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.21...v1.30.0-develop.22) (2024-03-08)

### Bug Fixes

* logging uncaughtException error ([6848cdc](https://github.com/WatWowMap/ReactMap/commit/6848cdce4d858b2a0e39b33e7998751416c8c3d0))

# [1.30.0-develop.21](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.20...v1.30.0-develop.21) (2024-03-08)

### Bug Fixes

* throw error at a different point ([825b2d9](https://github.com/WatWowMap/ReactMap/commit/825b2d90494fa354366fdcb8a2b5f683a1d7f4bb))
* throw error if missing openai key ([de939e2](https://github.com/WatWowMap/ReactMap/commit/de939e2de5e910ea51fad425ce336c9e2ec926f6))

# [1.30.0-develop.20](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.19...v1.30.0-develop.20) (2024-03-08)

### Bug Fixes

* add log to indicate config env var ([ba25048](https://github.com/WatWowMap/ReactMap/commit/ba2504890e755aa5a805710be6602e16ec17a051))
* add new dist folders to lint ignores ([9a870cd](https://github.com/WatWowMap/ReactMap/commit/9a870cd0a8f2ec9669163488cab0d2f77aa163e9))
* check for multidomains in areas ([e5b8a9c](https://github.com/WatWowMap/ReactMap/commit/e5b8a9ccaf2bf00af5784107768dffc68fa2673e))
* custom favicons for each domain ([f470f53](https://github.com/WatWowMap/ReactMap/commit/f470f53fe3995e72391012a54c02ff5661660f5c))
* favicon instructions ([1851505](https://github.com/WatWowMap/ReactMap/commit/185150552e47980f91a5a257906ccb9b478a4dce))
* file caching for multi ([2acf34a](https://github.com/WatWowMap/ReactMap/commit/2acf34a2f014d8b362184554061b709c2bf6abba))
* reading other config files ([ef30f33](https://github.com/WatWowMap/ReactMap/commit/ef30f33c18146b2f14584e3639162cce16cc78a0))
* simplify ([b48bcb3](https://github.com/WatWowMap/ReactMap/commit/b48bcb31d329b8027fdbfef397fb89ef56c34a5a))
* still define obj though ([e98bb92](https://github.com/WatWowMap/ReactMap/commit/e98bb9280e1f9be998aa59d8003c6949a9bee408))

### Features

* lots of docs & examples ([1a33c5e](https://github.com/WatWowMap/ReactMap/commit/1a33c5ece9605e4a9c6fc0a10ae0fc2e554962f7))
* new approach to multi domain ([aa5602b](https://github.com/WatWowMap/ReactMap/commit/aa5602b36bd78f88c75e9f2b0f367ff8da4b997d))

# [1.30.0-develop.19](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.18...v1.30.0-develop.19) (2024-03-08)

### Bug Fixes

* fallback obj ([b6470f4](https://github.com/WatWowMap/ReactMap/commit/b6470f43ca5118c11951fec24e7dc735aca4c463))

# [1.30.0-develop.18](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.17...v1.30.0-develop.18) (2024-03-08)

### Bug Fixes

* alert state ([a39154d](https://github.com/WatWowMap/ReactMap/commit/a39154d5014d66a5c1a91e6e36e888e5e0c8440c))
* area selected translation ([bbe49e1](https://github.com/WatWowMap/ReactMap/commit/bbe49e1dc45b93ba52d96c7cf8f70a1b088a27c1))
* asset options ([e56b0dd](https://github.com/WatWowMap/ReactMap/commit/e56b0dd81e06af23226db73f86481c41cd804bf7))
* asset updating ([a8f1e9c](https://github.com/WatWowMap/ReactMap/commit/a8f1e9c1ca0ea9df7da4e12a0c48e080a97556c4))
* couple of queries ([460f66e](https://github.com/WatWowMap/ReactMap/commit/460f66e0cc6c76d854bf47bce948d91be841b960))
* feedback from naji ([72344a0](https://github.com/WatWowMap/ReactMap/commit/72344a024fff3387fc22c5de9b2780d8264afd93))
* scan areas ([8dbc1f3](https://github.com/WatWowMap/ReactMap/commit/8dbc1f374bfae204db79d30b9f8989aa86e15d9c))
* some clipped imports ([ed65bc0](https://github.com/WatWowMap/ReactMap/commit/ed65bc059e63c93afa31cf4d84edc9782230c4d8))
* some incorrect feature imports ([a36ea7c](https://github.com/WatWowMap/ReactMap/commit/a36ea7ccb79684738d43ab7995cb171c03726d18))
* swapped ivOr stores ([98fe335](https://github.com/WatWowMap/ReactMap/commit/98fe3358815b7316ccdd98343390217886b7dd26))
* types ([4b78846](https://github.com/WatWowMap/ReactMap/commit/4b78846a7b8636031e015902007f9e5f2212821b))
* user options state ([1e23a55](https://github.com/WatWowMap/ReactMap/commit/1e23a5571c7ef945f7204092628591541ae835f9))

# [1.30.0-develop.17](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.16...v1.30.0-develop.17) (2024-03-05)

### Bug Fixes

* attempt to keep available/masterfile more in sync ([1961af3](https://github.com/WatWowMap/ReactMap/commit/1961af3e3f1953c19f330bec3d191a3b6ef5dca3))

# [1.30.0-develop.16](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.15...v1.30.0-develop.16) (2024-03-04)

### Bug Fixes

* 0iv/100iv overrides in a specific scenario ([aebebf1](https://github.com/WatWowMap/ReactMap/commit/aebebf10f86a0562fd4eb098fbe0cf364453dc4b))

# [1.30.0-develop.15](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.14...v1.30.0-develop.15) (2024-03-02)

### Bug Fixes

* oops, swap ternary ([bdcfaf4](https://github.com/WatWowMap/ReactMap/commit/bdcfaf4d92fc64d1776e6f87e11713736621874d))

# [1.30.0-develop.14](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.13...v1.30.0-develop.14) (2024-03-02)

### Bug Fixes

* adjust wayfarer line weights ([e6c0696](https://github.com/WatWowMap/ReactMap/commit/e6c0696159c1feceda41aea12b9e16b2a5cd7838))

### Features

* spacial rend range ([374c5eb](https://github.com/WatWowMap/ReactMap/commit/374c5eb09986307fb5e2e59930e18a066b22df47))

# [1.30.0-develop.13](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.12...v1.30.0-develop.13) (2024-03-01)

### Bug Fixes

* add missing `key` prop & simplify ([05be65c](https://github.com/WatWowMap/ReactMap/commit/05be65c93537c061c91db870f9f39a59da2684d1))

# [1.30.0-develop.12](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.11...v1.30.0-develop.12) (2024-02-29)

### Bug Fixes

* improved jsdocs for search method ([5dcf288](https://github.com/WatWowMap/ReactMap/commit/5dcf28810be5ad1063abee7ae234993a3c42be57))

# [1.30.0-develop.11](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.10...v1.30.0-develop.11) (2024-02-27)

### Bug Fixes

* various text fixes ([6eb9c6a](https://github.com/WatWowMap/ReactMap/commit/6eb9c6aed1d0ba557220799560ec498fc6f7e6dc)), closes [#967](https://github.com/WatWowMap/ReactMap/issues/967)

# [1.30.0-develop.10](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.9...v1.30.0-develop.10) (2024-02-27)

### Bug Fixes

* pokemon ui inconsistency ([0cb334c](https://github.com/WatWowMap/ReactMap/commit/0cb334c44748dbbe2a591cc5b61c466b7487f3bf))

# [1.30.0-develop.9](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.8...v1.30.0-develop.9) (2024-02-27)

### Bug Fixes

* various small things ([ada7947](https://github.com/WatWowMap/ReactMap/commit/ada7947313300864da5a524c0233bb8c31d5c1bc))

# [1.30.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.7...v1.30.0-develop.8) (2024-02-27)

### Bug Fixes

* 0s in gym popup ([2d9bdc1](https://github.com/WatWowMap/ReactMap/commit/2d9bdc1665715d7d3dfa6bd3b6f05b9471b12abe))
* map dependency checks ([85c992d](https://github.com/WatWowMap/ReactMap/commit/85c992dc499f0c25dff2ba00ec75e4bb20911bab))

# [1.30.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.6...v1.30.0-develop.7) (2024-02-27)

### Bug Fixes

* importing ([89b7fce](https://github.com/WatWowMap/ReactMap/commit/89b7fcebca0a58959ecc29418db4a75390072ffd))
* less strict searching for `'` ([ca08a69](https://github.com/WatWowMap/ReactMap/commit/ca08a690fca54f90132b4688b5700532958b60f5))
* Merge pull request [#963](https://github.com/WatWowMap/ReactMap/issues/963) from ReuschelCGN/translation ([cbc0160](https://github.com/WatWowMap/ReactMap/commit/cbc0160f6820a68fed04c9b7b57a287cfaf66f58))
* safe 0 fallback ([45795a8](https://github.com/WatWowMap/ReactMap/commit/45795a80d114f7b638ff6a7a0d0438811dd86511))

### Features

* data management page ([561c031](https://github.com/WatWowMap/ReactMap/commit/561c031e0f290d7c63e17b6a645e8b145cf2e4d1))

# [1.30.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.5...v1.30.0-develop.6) (2024-02-23)

### Bug Fixes

* refine ci ([515de64](https://github.com/WatWowMap/ReactMap/commit/515de64e6a7275b6b7afbdb287e18be15f373e4d))

# [1.30.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.4...v1.30.0-develop.5) (2024-02-23)

### Features

* pkmn filter diagram ([a40b201](https://github.com/WatWowMap/ReactMap/commit/a40b20123a78f3d565a47ed9266c16da3b979bdb))

# [1.30.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.3...v1.30.0-develop.4) (2024-02-21)

### Bug Fixes

* try/catch on expert filter just in case ([4e430e6](https://github.com/WatWowMap/ReactMap/commit/4e430e6e1e1729ef56095b7a414f9521c6d27d75))

# [1.30.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.2...v1.30.0-develop.3) (2024-02-21)

### Bug Fixes

* normal form check ([47e358b](https://github.com/WatWowMap/ReactMap/commit/47e358b5cc01d75eb49cfa3b4654adf09b23af28))

# [1.30.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.30.0-develop.1...v1.30.0-develop.2) (2024-02-21)

### Bug Fixes

* early version check ([c9d1295](https://github.com/WatWowMap/ReactMap/commit/c9d129597d00fbcc19b4f164f4ea1ca468f09fed))

# [1.30.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.29.7-develop.5...v1.30.0-develop.1) (2024-02-21)

### Features

* update polish locales ([#959](https://github.com/WatWowMap/ReactMap/issues/959)) ([d28dc0a](https://github.com/WatWowMap/ReactMap/commit/d28dc0af8445002f0f9b52e87f6eb08966182d24))

## [1.29.7-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.29.7-develop.4...v1.29.7-develop.5) (2024-02-12)

### Bug Fixes

* more consistent gender filtering ([a3b24cb](https://github.com/WatWowMap/ReactMap/commit/a3b24cb6d4625c23d8d341c4b7cad62846b184c3))

## [1.29.7-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.29.7-develop.3...v1.29.7-develop.4) (2024-02-12)

### Bug Fixes

* respect quest layer when searching ([4b0e0cc](https://github.com/WatWowMap/ReactMap/commit/4b0e0cc273b0e3c4988d4d3f0ded13053e3c75b6)), closes [#950](https://github.com/WatWowMap/ReactMap/issues/950)

## [1.29.7-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.29.7-develop.2...v1.29.7-develop.3) (2024-02-12)

### Bug Fixes

* `onlyShowAvailable` for nests selector ([068dac2](https://github.com/WatWowMap/ReactMap/commit/068dac25f7ffbb0594619202b85fa64801c835c8))
* nest name memoization ([ec56d7d](https://github.com/WatWowMap/ReactMap/commit/ec56d7d79e0a5d53599307e2e3768b8dddce7852))

## [1.29.7-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.29.7-develop.1...v1.29.7-develop.2) (2024-02-10)

### Bug Fixes

* **nest:** make it compatible with previous tools ([9d97481](https://github.com/WatWowMap/ReactMap/commit/9d97481039356de2c1e6165abbb207a7d7af6cce))
* **nest:** query only active nests ([ebb5295](https://github.com/WatWowMap/ReactMap/commit/ebb529578207e1d6a11f40a99e942030ec95c3e0))

## [1.29.7-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.29.6...v1.29.7-develop.1) (2024-02-08)

### Bug Fixes

* cache most things at process exit instead ([56eb47e](https://github.com/WatWowMap/ReactMap/commit/56eb47eca6e05f78e4b0b518b6d7fb6a5c901bc2))
* config getters ([494639a](https://github.com/WatWowMap/ReactMap/commit/494639a28289fac90e0898cf2d443ba7a2c5c41d))
* dont log golbat 404 pokemon id errors ([7292d13](https://github.com/WatWowMap/ReactMap/commit/7292d13f9b7460a7b40d1b3bcb45c751d183b953))
* express session augmentation ([35533e9](https://github.com/WatWowMap/ReactMap/commit/35533e9b86518d496e71ff6a3fb93f54ad51864c))
* favicon error catching for dummies ([b6c0fae](https://github.com/WatWowMap/ReactMap/commit/b6c0fae43ef8e4312bc61c265c8c16cd4a0c1ee5))
* more client ts checks ([5028cb2](https://github.com/WatWowMap/ReactMap/commit/5028cb2221ac44e65620927bd69a10f4958f6d9c))

## [1.29.6](https://github.com/WatWowMap/ReactMap/compare/v1.29.5...v1.29.6) (2024-02-06)

### Bug Fixes

* run even when prev is skipped ([78c1404](https://github.com/WatWowMap/ReactMap/commit/78c14040007a33180f5fddf270aa155136ba87c2))

## [1.29.5](https://github.com/WatWowMap/ReactMap/compare/v1.29.4...v1.29.5) (2024-02-06)

### Bug Fixes

* needs both ([e4b7cec](https://github.com/WatWowMap/ReactMap/commit/e4b7cec18ce2b41b04c5813b7a8ece23a3bf5510))

## [1.29.4](https://github.com/WatWowMap/ReactMap/compare/v1.29.3...v1.29.4) (2024-02-06)

### Bug Fixes

* needs & attempt to not run double ([abcaaab](https://github.com/WatWowMap/ReactMap/commit/abcaaab5d65d68b98570727f21879e31f81f622e))

## [1.29.3](https://github.com/WatWowMap/ReactMap/compare/v1.29.2...v1.29.3) (2024-02-06)

### Bug Fixes

* test ([cb71760](https://github.com/WatWowMap/ReactMap/commit/cb71760dfb149e82837f2d9cecda742099495750))

## [1.29.2-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.29.1...v1.29.2-develop.1) (2024-02-06)

## [1.29.2](https://github.com/WatWowMap/ReactMap/compare/v1.29.1...v1.29.2) (2024-02-06)

### Bug Fixes

* simply ci ([ff0f718](https://github.com/WatWowMap/ReactMap/commit/ff0f718bf8d018226b72d0d324fe3916a6d5628b))

## [1.29.1](https://github.com/WatWowMap/ReactMap/compare/v1.29.0...v1.29.1) (2024-02-05)

### Bug Fixes

* ci stuff ([7525855](https://github.com/WatWowMap/ReactMap/commit/752585576ceb066ae86bef271931551447513d77))

# [1.29.0](https://github.com/WatWowMap/ReactMap/compare/v1.28.0...v1.29.0) (2024-02-05)

### Bug Fixes

* `this.refetch` check ([e57f1b0](https://github.com/WatWowMap/ReactMap/commit/e57f1b0235401a3dd90725003fb94b11c33869d3))
* active weather ([6541aa8](https://github.com/WatWowMap/ReactMap/commit/6541aa852a6747912994f733fbe613d355c0b2ab))
* add search log tag ([fbb781a](https://github.com/WatWowMap/ReactMap/commit/fbb781add772d3d91acc039d82264523d8e55f21))
* add time log ([3acfef4](https://github.com/WatWowMap/ReactMap/commit/3acfef4bf14ddcaec7163dde943abdcf239f7371))
* adjust expert description ([d6f04e0](https://github.com/WatWowMap/ReactMap/commit/d6f04e06918342f4820c6f44d7b9cc6a5ec9595c))
* admin items ([7e6a62e](https://github.com/WatWowMap/ReactMap/commit/7e6a62e678a384359374efcc751158b99d8485eb))
* adv filter options on mobile ([93234c3](https://github.com/WatWowMap/ReactMap/commit/93234c37193f612d856153e5d8ab9f2348b84b82))
* alignment uicons by id ([b17753f](https://github.com/WatWowMap/ReactMap/commit/b17753f8ac8ffaddbbf4fdb9ab9041dfd6159002))
* also show types in quick select ([c3f35dc](https://github.com/WatWowMap/ReactMap/commit/c3f35dc2aa9e21d9bb8b228ed36c07afd90700c9))
* always save new masterfile ([2f80d2c](https://github.com/WatWowMap/ReactMap/commit/2f80d2cff04df027d6bbef065c4a1bcc79ce2c35))
* apply to all btns ([19997aa](https://github.com/WatWowMap/ReactMap/commit/19997aae6031b2f4b4b1bf528f24147a08eab137))
* available for other permissions ([425ab3a](https://github.com/WatWowMap/ReactMap/commit/425ab3a8f614fe46e28c333f422f2f1bc17efb7a))
* better regex for mapping minified errors ([cd0c28b](https://github.com/WatWowMap/ReactMap/commit/cd0c28b63d809d7c4acb08c58588c6449543c982))
* better slide/input behaviors ([98686b8](https://github.com/WatWowMap/ReactMap/commit/98686b8645d20115953904f270c6f741aa390f54))
* bunch of poracle webhook stuff ([fa4e628](https://github.com/WatWowMap/ReactMap/commit/fa4e628beb142e5dd8153abde054d4217126697c))
* caching ([bb74b24](https://github.com/WatWowMap/ReactMap/commit/bb74b2409db441031884d1959e6a1030b592c316))
* ci commit messages ([ca42361](https://github.com/WatWowMap/ReactMap/commit/ca42361aa56b6e5438134656eb475a2a089dc1db))
* circular ref ([0a212dd](https://github.com/WatWowMap/ReactMap/commit/0a212dd093e11bc9c0def5d5296bd9608511e715))
* cleanup from slot selection changes ([57ae335](https://github.com/WatWowMap/ReactMap/commit/57ae33519f0e692e3f1c48bcc527d7496b1efdad))
* cleanups ([52690be](https://github.com/WatWowMap/ReactMap/commit/52690be10a3accae108c02803c51b14cee2b0111))
* cleanups ([9ac88ca](https://github.com/WatWowMap/ReactMap/commit/9ac88ca6c18019eae2f7d0f5869ddacfab2719fd))
* compare array sizes before updating ([b088b7b](https://github.com/WatWowMap/ReactMap/commit/b088b7b2d2af2aaccbcd9b9808772b0b2e6eb312))
* couple of fixes ([ac2a1c5](https://github.com/WatWowMap/ReactMap/commit/ac2a1c536f9d473c0ba27e96246b1a66a9b8fb74))
* disable prop for multiselector ([1cf4955](https://github.com/WatWowMap/ReactMap/commit/1cf4955c843253e9429155a3ba3a785808f40160))
* disable prop for size & gender ([33c6df7](https://github.com/WatWowMap/ReactMap/commit/33c6df7204ea8bd7655fec70640ebe423d84c579))
* disable sandbox ([fe93cfc](https://github.com/WatWowMap/ReactMap/commit/fe93cfc6166808f8616528cf18fe65d1a4dc16e2))
* ditto filtering ([2f6ddaa](https://github.com/WatWowMap/ReactMap/commit/2f6ddaab3e1c1fe973446a7a326e1911998d884a))
* don't always have to hit the limit ([39ac769](https://github.com/WatWowMap/ReactMap/commit/39ac7690806dbedf5424515870beda64c0cb229a))
* dont show showcase mon if null ([e49b885](https://github.com/WatWowMap/ReactMap/commit/e49b885e277a6c6ffbab513c35f16cdfa9fe4c47))
* dyslexia? ([3c25864](https://github.com/WatWowMap/ReactMap/commit/3c25864b85f4ec712fc08caad50369d1b62c661c))
* enabled/all/disabled logic ([fc6c8ac](https://github.com/WatWowMap/ReactMap/commit/fc6c8ac7e82015d5f3d018814439fb0b1cd6f8d0))
* entering 0 on sliders ([0cb103c](https://github.com/WatWowMap/ReactMap/commit/0cb103cd297dd3e3b3baba362c60961bdacbf598))
* export settings ([315508d](https://github.com/WatWowMap/ReactMap/commit/315508d841d2289c5096581c8d5afe0582516ff2))
* ez mode checks ([e2bb1f0](https://github.com/WatWowMap/ReactMap/commit/e2bb1f0d118ce3751cd5209be74f98ea920e9800))
* ez mode filter behavior ([0b0dd7d](https://github.com/WatWowMap/ReactMap/commit/0b0dd7dee74e1d1602514ec673c48ca646ec408d))
* fallback state ([5ea5d15](https://github.com/WatWowMap/ReactMap/commit/5ea5d15659d21a77f49496a3aea70d3d0ec29a3d))
* favicon in dev ([353a7aa](https://github.com/WatWowMap/ReactMap/commit/353a7aa5e21c01d2ae5a4a59e3a1f7f8afb490ba))
* fetch available in menus too ([55d2fc8](https://github.com/WatWowMap/ReactMap/commit/55d2fc8bdbb64d8977049b3e3d26c0028ff83394))
* filtering edge cases ([a1b1580](https://github.com/WatWowMap/ReactMap/commit/a1b15806af30314dd90712f10180508ab75f7ebd))
* force ci? ([5026661](https://github.com/WatWowMap/ReactMap/commit/5026661dd5546ab1125482372e490d9bb570ccea))
* forgot my own type i18n keys ([d74f239](https://github.com/WatWowMap/ReactMap/commit/d74f2398fd099817ad12a624fd53a737eb7bd45d))
* fr showcase translation ([c0f74fb](https://github.com/WatWowMap/ReactMap/commit/c0f74fbd003230fe3da162e9520b93e24657a42c))
* further dnf refinements ([da08236](https://github.com/WatWowMap/ReactMap/commit/da08236f869be56e1a21f4b8a108f78be1cfa834))
* global 0/100 iv toggles ([272d80d](https://github.com/WatWowMap/ReactMap/commit/272d80df4c07d858cfb29b3ceef5ad6472c12216))
* gql types ([e1e499a](https://github.com/WatWowMap/ReactMap/commit/e1e499a52239d091e52f779e5149d8808d395be6))
* gym badge fixes ([1cadea0](https://github.com/WatWowMap/ReactMap/commit/1cadea0e4c4bfa3894ffd2629ef09c7ba2e2ed79))
* gym badge menu from popup ([8cea2fb](https://github.com/WatWowMap/ReactMap/commit/8cea2fb47d786f1a74dcb03087f13cacb0645dfa))
* gym badge page styling ([7016369](https://github.com/WatWowMap/ReactMap/commit/7016369f146f2aae52e72cc79db5725c43101c4c))
* hide all logic in adv menu for some items ([0561829](https://github.com/WatWowMap/ReactMap/commit/05618292589dc60118eaa9f2f3cf90234722c475))
* hmm ([58d1ece](https://github.com/WatWowMap/ReactMap/commit/58d1ece97ddf4098b1217e2101d2b4b7dbb93237))
* id when searching ([1802ca6](https://github.com/WatWowMap/ReactMap/commit/1802ca6cac9215581a6097bb1cfa9ea6bfc3cdf8))
* invasion quick selector ([ad4471a](https://github.com/WatWowMap/ReactMap/commit/ad4471a67ccb88020757c899fcf8ab5e266b9ffc))
* issue in webhook adv menu ([190289a](https://github.com/WatWowMap/ReactMap/commit/190289a109184ad2c5678f2951986d6b525c8254)), closes [#926](https://github.com/WatWowMap/ReactMap/issues/926)
* lift version of ci ([4fd4bb6](https://github.com/WatWowMap/ReactMap/commit/4fd4bb6e8e3388bd1370375ea3a357feb1cfa0e3))
* locale dest ([8dd94c9](https://github.com/WatWowMap/ReactMap/commit/8dd94c90b112194c37403b9823171890c4d8580f))
* make `allForms` false by default for usability ([cff0e23](https://github.com/WatWowMap/ReactMap/commit/cff0e234a1d9a4069da8a4cd12b5f8a0d3f9c6a0))
* make showcase icons smaller by default ([b0c587a](https://github.com/WatWowMap/ReactMap/commit/b0c587aecd8126c1644a01c0fc459bc17dca0af2))
* make the selector more generic friendly for other categories ([6259bc2](https://github.com/WatWowMap/ReactMap/commit/6259bc2101029c367300ebe98df082ad7c15a124))
* mega energy icons by id ([ced7d7c](https://github.com/WatWowMap/ReactMap/commit/ced7d7c51401c96e2264e7028f83abe59f2c7fd7))
* missing label on search ([36f2bd8](https://github.com/WatWowMap/ReactMap/commit/36f2bd8662a12a5c4260e4d144e897acf86571b8))
* missing translations ([4d6d5ec](https://github.com/WatWowMap/ReactMap/commit/4d6d5eccf28f35794e7d660d0dd25f9475cb36e0))
* more filter tweaks ([a4c4eee](https://github.com/WatWowMap/ReactMap/commit/a4c4eee7cba6dee004af0ab31ccba84a52273d17))
* more limit adjustments ([6e6bbff](https://github.com/WatWowMap/ReactMap/commit/6e6bbffc162df7bbc54c9c98b546bfe3698d25a0))
* more pokemon search refinements ([8fa91e1](https://github.com/WatWowMap/ReactMap/commit/8fa91e1691b8c52f83e7a9ce39aaafab5a5822a8))
* only show catchable shadow pokes ([fd519de](https://github.com/WatWowMap/ReactMap/commit/fd519de58b1cb3ad5f436387851bd3dbea5d7981))
* only show edit adv for all for pokemon ([622f179](https://github.com/WatWowMap/ReactMap/commit/622f17933dfed9a9b78647a4fcc7c4df3b105fdd))
* opening adv mode from drawer ([5c2f080](https://github.com/WatWowMap/ReactMap/commit/5c2f080dda691b3f80572ad21e2757117e9c3855))
* pokemon zoom ([9bbc70d](https://github.com/WatWowMap/ReactMap/commit/9bbc70d54bd21763b00e4cd396ab6669a592a198))
* pokestop marker adjustments ([c81340c](https://github.com/WatWowMap/ReactMap/commit/c81340c4c1aab378af9e04dfae23677c4b3a1bd0))
* poracle manager with new state fixes ([f4564ef](https://github.com/WatWowMap/ReactMap/commit/f4564efe7ca578599756ddead77b957ad28e085f))
* poracle saving/closing ([6251b5c](https://github.com/WatWowMap/ReactMap/commit/6251b5c77a9285bb9944d1a8adfd7c32881a2361))
* possible fix for leaflet location issue ([4aefb90](https://github.com/WatWowMap/ReactMap/commit/4aefb90d85db6a1e873355e032c03281b7b13b56))
* prop cleanups ([8b7d25d](https://github.com/WatWowMap/ReactMap/commit/8b7d25d0f8a862ec50d1a91675fa67c5a7f7364a))
* pvp mons with no iv perm ([fce7eb9](https://github.com/WatWowMap/ReactMap/commit/fce7eb91e6cb1ed6ee387807b27de8584dafbb14))
* quest conditions ([92af316](https://github.com/WatWowMap/ReactMap/commit/92af31602e6cf79ba345734a25f4ba098d2f53ef))
* refine dnf filter generation ([875b961](https://github.com/WatWowMap/ReactMap/commit/875b961dd9bc4cb17ab297f8e2da517e21f04baa))
* release workflows ([6e8fa3c](https://github.com/WatWowMap/ReactMap/commit/6e8fa3cafe146dc6de085d3eea83c9257626fe51))
* remove `clear` icon for now ([58aed37](https://github.com/WatWowMap/ReactMap/commit/58aed3764b8c01df9f12dff680be8ec6a72380f2))
* remove `excludeList` - no longer needed ([bc3adba](https://github.com/WatWowMap/ReactMap/commit/bc3adbafd16fd01000cbd2a6779244a2725615e2))
* remove blue from types ([33ffc13](https://github.com/WatWowMap/ReactMap/commit/33ffc13bc5e4c366f74ccc1d3c1de05ea5e12e2f))
* remove log ([e572b3b](https://github.com/WatWowMap/ReactMap/commit/e572b3b6f405d87cfd553797f8b081cbd6812b2d))
* remove old eslint heading ([768affc](https://github.com/WatWowMap/ReactMap/commit/768affc24ac06edaffdd109ce39042dfc46a732e))
* remove showcase on kecleon ([c42c9f4](https://github.com/WatWowMap/ReactMap/commit/c42c9f486ac1cab75cc34e93805fed746aa22f47))
* remove unnecessary r filters from quick select ([f0a3b28](https://github.com/WatWowMap/ReactMap/commit/f0a3b2853bbe5970cd84917fece6980f2828022a))
* remove unused ([a0d1e6c](https://github.com/WatWowMap/ReactMap/commit/a0d1e6c18f2533ac2220618ef6dce31f57949c9a))
* revert ([54d97fe](https://github.com/WatWowMap/ReactMap/commit/54d97fe28b801db7027870cf99dd2cf7b76f9b8b))
* revert updating leaflet locate control ([97d9e07](https://github.com/WatWowMap/ReactMap/commit/97d9e076330135f521371b002b23f19f8e941904))
* rework ci/cd ([c6c7ed4](https://github.com/WatWowMap/ReactMap/commit/c6c7ed42c64dab39725f37cb00d00162c7252a54))
* s2 cells ([2048b73](https://github.com/WatWowMap/ReactMap/commit/2048b73961f740e13affe66bc5291dedde6cf8f8))
* saving and closing webhooks while editing ([ce9eb43](https://github.com/WatWowMap/ReactMap/commit/ce9eb438e0d755076e799211d9d3c57b4c2ee175))
* search case sensitive in adv menu ([be5846d](https://github.com/WatWowMap/ReactMap/commit/be5846d087ecec3af3e44c61297e1b2cab5a3179))
* search fields ([581949c](https://github.com/WatWowMap/ReactMap/commit/581949c686a47abd9c8f50c78e027ab80bc354f7))
* search translations in webhook tracked ([5ef29ee](https://github.com/WatWowMap/ReactMap/commit/5ef29ee53855fc0065b465dc53915ea21efb91ab))
* search value clear ([05ae312](https://github.com/WatWowMap/ReactMap/commit/05ae312c9db7cf2c642940c2c5cc48adb2a9e039))
* search/setting filtered behavior ([a30c286](https://github.com/WatWowMap/ReactMap/commit/a30c2869a5642cc4061970e4ef6b1fcbb1bc9fff))
* searchable ([8f11741](https://github.com/WatWowMap/ReactMap/commit/8f117412c5f4e9ef5588332472d21d6f20169e76))
* seeing if this helps ([044cd70](https://github.com/WatWowMap/ReactMap/commit/044cd70b822031d355266530c4bbe2daa66ebb73))
* show confirm switch if enabled ([2e03c50](https://github.com/WatWowMap/ReactMap/commit/2e03c500f3e6428d925dad301221c734f397171c))
* showcase filtering ([8c9d08a](https://github.com/WatWowMap/ReactMap/commit/8c9d08a561d39e0891fc02a1d7e3d8c20e420fd0))
* showing feedback ([50b06c3](https://github.com/WatWowMap/ReactMap/commit/50b06c3553d69539bab59e7a5c7e449984151dbe))
* skip `h` filters on backend ([2020c40](https://github.com/WatWowMap/ReactMap/commit/2020c40e3f30196ca5effb9fb78d4115e3ccdd7b))
* slider states when disabled ([4d88c1a](https://github.com/WatWowMap/ReactMap/commit/4d88c1a04ca9b3babbb88093327df3cc8ad4a9be))
* slight optimization for query requests ([706581b](https://github.com/WatWowMap/ReactMap/commit/706581b28a29c2a09982051c53f29c862c045252))
* slightly more aggressive additions when there's 0 ([d062e52](https://github.com/WatWowMap/ReactMap/commit/d062e5219830039e1ae381e879c890293dd67f3f))
* some pokestop filtering ([ef6be7f](https://github.com/WatWowMap/ReactMap/commit/ef6be7f96422b136e846c3a9d53cd30e573b0c6f))
* some state bugs ([2daf109](https://github.com/WatWowMap/ReactMap/commit/2daf1091019e8c0f757df4b466c7db099ed1fc98))
* standard filter backup ([5a0cdf5](https://github.com/WatWowMap/ReactMap/commit/5a0cdf5150e9e168898f1da6536d613f45d38350))
* state bug & consolidate translations ([d6e6a79](https://github.com/WatWowMap/ReactMap/commit/d6e6a79cc5472f773fd632a2b0fec47d4a7bd337))
* state filter stuff ([70c958e](https://github.com/WatWowMap/ReactMap/commit/70c958ec97b8e8875c4850720775fd164e2614e6))
* stop crashing leaflet when map crashes ([45349be](https://github.com/WatWowMap/ReactMap/commit/45349be24075723909ee59dcfb64e14e83674a70))
* string fallback ([11ce4ca](https://github.com/WatWowMap/ReactMap/commit/11ce4ca61094ebcb24a7457c97c79349c72513b6))
* submission cell menu items ([01c6350](https://github.com/WatWowMap/ReactMap/commit/01c6350a2fffc1b810d8d5d949d7906844cf3b5c))
* support for `all` in pokestop model ([cb57574](https://github.com/WatWowMap/ReactMap/commit/cb57574ad8502175ee7b18fd159eb3ce765c5833))
* title check ([7f10790](https://github.com/WatWowMap/ReactMap/commit/7f10790ed15868677bc4ea1cc99a00a5fb34c9c2))
* top level state changes ([f401bbe](https://github.com/WatWowMap/ReactMap/commit/f401bbe457ecfbb07b42554528c42fad55bd7d75))
* tut welcome page ([3c9e40c](https://github.com/WatWowMap/ReactMap/commit/3c9e40c7300d06420a83fb0e7292c14c79e050b0))
* types ([360f87c](https://github.com/WatWowMap/ReactMap/commit/360f87c8c03077ef6da583dc36ddb98600ad04ee))
* uid for editing ([818a958](https://github.com/WatWowMap/ReactMap/commit/818a9584e4c385ec841d97beff7dee37369d40c8))
* unknown shocases ([99cf89b](https://github.com/WatWowMap/ReactMap/commit/99cf89b911dbd7032e08f9f2bc524151ec110d7c)), closes [#941](https://github.com/WatWowMap/ReactMap/issues/941)
* unmount scanAreas section ([49ec133](https://github.com/WatWowMap/ReactMap/commit/49ec1334f217c49532cd85cb4bce5d496fd5dec7))
* updating robust timeout refetch fn ([ff84870](https://github.com/WatWowMap/ReactMap/commit/ff84870c994136a15da7af2fe31bf947eb830e63))
* user fields ([15ad84d](https://github.com/WatWowMap/ReactMap/commit/15ad84df882d363a55ccd50fec17ee4372bdb837))
* username fallback ([05261c1](https://github.com/WatWowMap/ReactMap/commit/05261c108236225d7e3b01d609cfbef02e769ed3))
* various webhook things ([a4b7db5](https://github.com/WatWowMap/ReactMap/commit/a4b7db515e991e0af3be8d5d42de4b4ce9cfbed4))
* vite config for `yarn start` ([1b1ea4a](https://github.com/WatWowMap/ReactMap/commit/1b1ea4a874d1828c8f672275f85ab26accae38b6))
* vite prod build ([ed93946](https://github.com/WatWowMap/ReactMap/commit/ed93946c653e391210ae6a34f3b968437e249fef))
* xxs/xxl names ([d6a8906](https://github.com/WatWowMap/ReactMap/commit/d6a890621a84242264ae35b79e204c5fc9e2bc96))

### Features

* add searching ([356c01b](https://github.com/WatWowMap/ReactMap/commit/356c01bb4d0754548e4dbb54dfdb9eaef6833a67))
* cache all remote data for quicker startup ([befbc13](https://github.com/WatWowMap/ReactMap/commit/befbc13994a93c407dd4632c035758bcd0e5a64d))
* dev settings in sidebar ([6a2651f](https://github.com/WatWowMap/ReactMap/commit/6a2651fcc8ef36066efcda1b5e9be72993c212da))
* gym quick selector ([93c8fab](https://github.com/WatWowMap/ReactMap/commit/93c8fab22f7b6554ba6e03cc9e1c3411c70877a5))
* invasion searching ([63549eb](https://github.com/WatWowMap/ReactMap/commit/63549eb284c72ac71e4201dff4efd84b3614e6f7))
* invasions quick select ([c638225](https://github.com/WatWowMap/ReactMap/commit/c63822561add83b6067cad620d654ba615871a30))
* literal easy mode ([5298676](https://github.com/WatWowMap/ReactMap/commit/52986760bc537ced305b8d43dca91c124da21076))
* lure quick selector ([98ee717](https://github.com/WatWowMap/ReactMap/commit/98ee7178129c594f335aaa143bc3b5ca4d8be63a))
* Merge pull request [#942](https://github.com/WatWowMap/ReactMap/issues/942) from kamieniarz/patch-1 ([cc54b12](https://github.com/WatWowMap/ReactMap/commit/cc54b122a87d963c6cf1c42b9c0e4afc98cc6a40))
* nest quick select menu ([37761d7](https://github.com/WatWowMap/ReactMap/commit/37761d7b46e803b1d33f81319108a6dec785f91e))
* pokemon filter mode selector ([be846fc](https://github.com/WatWowMap/ReactMap/commit/be846fcbf9203fa5ae53557fa67f093eeba13f9e))
* quest quick select menu ([02d8d65](https://github.com/WatWowMap/ReactMap/commit/02d8d65719576ce3992019fa0751e4dd56813a3b))
* quick select pkmn filters ([ee1010b](https://github.com/WatWowMap/ReactMap/commit/ee1010bde398e3fc8d8c7a7d6983d6484fda7221))
* raids quick select menu ([dc3e10a](https://github.com/WatWowMap/ReactMap/commit/dc3e10a07fd4da042d434dc9a915dd77583d2629))
* respect global if no pkmn are active in basic mode ([c96c99f](https://github.com/WatWowMap/ReactMap/commit/c96c99fd85e7d426b41675e9494d5e4850594109))
* rework how often available is updated ([ed35dcd](https://github.com/WatWowMap/ReactMap/commit/ed35dcdf325becfdf408b70dfc968137c82ada36))
* show event stop markers if no quests/invasions ([32df5e9](https://github.com/WatWowMap/ReactMap/commit/32df5e9bcfc5180a6afa4b5a14b6b69d7a1237b6))
* showcase quick select ([1ae5fab](https://github.com/WatWowMap/ReactMap/commit/1ae5fab836d1bf7f70495541088a7685cdb9b859))
* showcase type id support ([45e5b1b](https://github.com/WatWowMap/ReactMap/commit/45e5b1baa73780b94bbc95e386fca924c44b989d))
* tooltip ([a3777dd](https://github.com/WatWowMap/ReactMap/commit/a3777dd04bd371c7464525113a5ebf64e619c7d6))
* useTranslateById AIO hook for ez key translations ([20dd65d](https://github.com/WatWowMap/ReactMap/commit/20dd65d67c51d3310ffac462184d0ac59fb5095d))

### Performance Improvements

* improve pokestop querying perf by 10x ([f696b67](https://github.com/WatWowMap/ReactMap/commit/f696b6722436bd3145b59766f3f81a08dd6151e7))

# [1.29.0-develop.20](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.19...v1.29.0-develop.20) (2024-02-05)

### Bug Fixes

* fallback state ([5ea5d15](https://github.com/WatWowMap/ReactMap/commit/5ea5d15659d21a77f49496a3aea70d3d0ec29a3d))
* show confirm switch if enabled ([2e03c50](https://github.com/WatWowMap/ReactMap/commit/2e03c500f3e6428d925dad301221c734f397171c))

# [1.29.0-develop.19](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.18...v1.29.0-develop.19) (2024-01-30)

### Features

* Merge pull request [#942](https://github.com/WatWowMap/ReactMap/issues/942) from kamieniarz/patch-1 ([cc54b12](https://github.com/WatWowMap/ReactMap/commit/cc54b122a87d963c6cf1c42b9c0e4afc98cc6a40))

# [1.29.0-develop.18](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.17...v1.29.0-develop.18) (2024-01-29)

### Bug Fixes

* stop crashing leaflet when map crashes ([45349be](https://github.com/WatWowMap/ReactMap/commit/45349be24075723909ee59dcfb64e14e83674a70))
* uid for editing ([818a958](https://github.com/WatWowMap/ReactMap/commit/818a9584e4c385ec841d97beff7dee37369d40c8))
* unknown shocases ([99cf89b](https://github.com/WatWowMap/ReactMap/commit/99cf89b911dbd7032e08f9f2bc524151ec110d7c)), closes [#941](https://github.com/WatWowMap/ReactMap/issues/941)

# [1.29.0-develop.17](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.16...v1.29.0-develop.17) (2024-01-28)

### Bug Fixes

* bunch of poracle webhook stuff ([fa4e628](https://github.com/WatWowMap/ReactMap/commit/fa4e628beb142e5dd8153abde054d4217126697c))
* circular ref ([0a212dd](https://github.com/WatWowMap/ReactMap/commit/0a212dd093e11bc9c0def5d5296bd9608511e715))
* disable sandbox ([fe93cfc](https://github.com/WatWowMap/ReactMap/commit/fe93cfc6166808f8616528cf18fe65d1a4dc16e2))
* fetch available in menus too ([55d2fc8](https://github.com/WatWowMap/ReactMap/commit/55d2fc8bdbb64d8977049b3e3d26c0028ff83394))
* force ci? ([5026661](https://github.com/WatWowMap/ReactMap/commit/5026661dd5546ab1125482372e490d9bb570ccea))
* poracle saving/closing ([6251b5c](https://github.com/WatWowMap/ReactMap/commit/6251b5c77a9285bb9944d1a8adfd7c32881a2361))
* quest conditions ([92af316](https://github.com/WatWowMap/ReactMap/commit/92af31602e6cf79ba345734a25f4ba098d2f53ef))
* revert updating leaflet locate control ([97d9e07](https://github.com/WatWowMap/ReactMap/commit/97d9e076330135f521371b002b23f19f8e941904))
* saving and closing webhooks while editing ([ce9eb43](https://github.com/WatWowMap/ReactMap/commit/ce9eb438e0d755076e799211d9d3c57b4c2ee175))
* showcase filtering ([8c9d08a](https://github.com/WatWowMap/ReactMap/commit/8c9d08a561d39e0891fc02a1d7e3d8c20e420fd0))
* username fallback ([05261c1](https://github.com/WatWowMap/ReactMap/commit/05261c108236225d7e3b01d609cfbef02e769ed3))

# [1.29.0-develop.16](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.15...v1.29.0-develop.16) (2024-01-25)

### Bug Fixes

* always save new masterfile ([2f80d2c](https://github.com/WatWowMap/ReactMap/commit/2f80d2cff04df027d6bbef065c4a1bcc79ce2c35))

# [1.29.0-develop.15](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.14...v1.29.0-develop.15) (2024-01-25)

### Bug Fixes

* types ([360f87c](https://github.com/WatWowMap/ReactMap/commit/360f87c8c03077ef6da583dc36ddb98600ad04ee))

### Features

* cache all remote data for quicker startup ([befbc13](https://github.com/WatWowMap/ReactMap/commit/befbc13994a93c407dd4632c035758bcd0e5a64d))

# [1.29.0-develop.14](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.13...v1.29.0-develop.14) (2024-01-25)

### Bug Fixes

* vite config for `yarn start` ([1b1ea4a](https://github.com/WatWowMap/ReactMap/commit/1b1ea4a874d1828c8f672275f85ab26accae38b6))

# [1.29.0-develop.13](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.12...v1.29.0-develop.13) (2024-01-24)

### Bug Fixes

* favicon in dev ([353a7aa](https://github.com/WatWowMap/ReactMap/commit/353a7aa5e21c01d2ae5a4a59e3a1f7f8afb490ba))
* locale dest ([8dd94c9](https://github.com/WatWowMap/ReactMap/commit/8dd94c90b112194c37403b9823171890c4d8580f))

# [1.29.0-develop.12](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.11...v1.29.0-develop.12) (2024-01-24)

### Bug Fixes

* add search log tag ([fbb781a](https://github.com/WatWowMap/ReactMap/commit/fbb781add772d3d91acc039d82264523d8e55f21))
* add time log ([3acfef4](https://github.com/WatWowMap/ReactMap/commit/3acfef4bf14ddcaec7163dde943abdcf239f7371))
* caching ([bb74b24](https://github.com/WatWowMap/ReactMap/commit/bb74b2409db441031884d1959e6a1030b592c316))
* compare array sizes before updating ([b088b7b](https://github.com/WatWowMap/ReactMap/commit/b088b7b2d2af2aaccbcd9b9808772b0b2e6eb312))
* don't always have to hit the limit ([39ac769](https://github.com/WatWowMap/ReactMap/commit/39ac7690806dbedf5424515870beda64c0cb229a))
* more limit adjustments ([6e6bbff](https://github.com/WatWowMap/ReactMap/commit/6e6bbffc162df7bbc54c9c98b546bfe3698d25a0))
* more pokemon search refinements ([8fa91e1](https://github.com/WatWowMap/ReactMap/commit/8fa91e1691b8c52f83e7a9ce39aaafab5a5822a8))
* remove unused ([a0d1e6c](https://github.com/WatWowMap/ReactMap/commit/a0d1e6c18f2533ac2220618ef6dce31f57949c9a))
* searchable ([8f11741](https://github.com/WatWowMap/ReactMap/commit/8f117412c5f4e9ef5588332472d21d6f20169e76))
* showing feedback ([50b06c3](https://github.com/WatWowMap/ReactMap/commit/50b06c3553d69539bab59e7a5c7e449984151dbe))
* slightly more aggressive additions when there's 0 ([d062e52](https://github.com/WatWowMap/ReactMap/commit/d062e5219830039e1ae381e879c890293dd67f3f))

### Features

* invasion searching ([63549eb](https://github.com/WatWowMap/ReactMap/commit/63549eb284c72ac71e4201dff4efd84b3614e6f7))

# [1.29.0-develop.11](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.10...v1.29.0-develop.11) (2024-01-19)

### Bug Fixes

* issue in webhook adv menu ([190289a](https://github.com/WatWowMap/ReactMap/commit/190289a109184ad2c5678f2951986d6b525c8254)), closes [#926](https://github.com/WatWowMap/ReactMap/issues/926)

# [1.29.0-develop.10](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.9...v1.29.0-develop.10) (2024-01-18)

### Bug Fixes

* remove `excludeList` - no longer needed ([bc3adba](https://github.com/WatWowMap/ReactMap/commit/bc3adbafd16fd01000cbd2a6779244a2725615e2))

# [1.29.0-develop.9](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.8...v1.29.0-develop.9) (2024-01-17)

### Bug Fixes

* gym badge fixes ([1cadea0](https://github.com/WatWowMap/ReactMap/commit/1cadea0e4c4bfa3894ffd2629ef09c7ba2e2ed79))

# [1.29.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.7...v1.29.0-develop.8) (2024-01-17)

### Bug Fixes

* mega energy icons by id ([ced7d7c](https://github.com/WatWowMap/ReactMap/commit/ced7d7c51401c96e2264e7028f83abe59f2c7fd7))

# [1.29.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.6...v1.29.0-develop.7) (2024-01-17)

### Performance Improvements

* improve pokestop querying perf by 10x ([f696b67](https://github.com/WatWowMap/ReactMap/commit/f696b6722436bd3145b59766f3f81a08dd6151e7))

# [1.29.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.5...v1.29.0-develop.6) (2024-01-17)

### Bug Fixes

* remove old eslint heading ([768affc](https://github.com/WatWowMap/ReactMap/commit/768affc24ac06edaffdd109ce39042dfc46a732e))

### Features

* rework how often available is updated ([ed35dcd](https://github.com/WatWowMap/ReactMap/commit/ed35dcdf325becfdf408b70dfc968137c82ada36))

# [1.29.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.4...v1.29.0-develop.5) (2024-01-16)

### Bug Fixes

* apply to all btns ([19997aa](https://github.com/WatWowMap/ReactMap/commit/19997aae6031b2f4b4b1bf528f24147a08eab137))
* fr showcase translation ([c0f74fb](https://github.com/WatWowMap/ReactMap/commit/c0f74fbd003230fe3da162e9520b93e24657a42c))
* gym badge page styling ([7016369](https://github.com/WatWowMap/ReactMap/commit/7016369f146f2aae52e72cc79db5725c43101c4c))

# [1.29.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.3...v1.29.0-develop.4) (2024-01-16)

### Bug Fixes

* export settings ([315508d](https://github.com/WatWowMap/ReactMap/commit/315508d841d2289c5096581c8d5afe0582516ff2))
* remove log ([e572b3b](https://github.com/WatWowMap/ReactMap/commit/e572b3b6f405d87cfd553797f8b081cbd6812b2d))

# [1.29.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.2...v1.29.0-develop.3) (2024-01-15)

### Bug Fixes

* also show types in quick select ([c3f35dc](https://github.com/WatWowMap/ReactMap/commit/c3f35dc2aa9e21d9bb8b228ed36c07afd90700c9))
* dyslexia? ([3c25864](https://github.com/WatWowMap/ReactMap/commit/3c25864b85f4ec712fc08caad50369d1b62c661c))
* entering 0 on sliders ([0cb103c](https://github.com/WatWowMap/ReactMap/commit/0cb103cd297dd3e3b3baba362c60961bdacbf598))
* forgot my own type i18n keys ([d74f239](https://github.com/WatWowMap/ReactMap/commit/d74f2398fd099817ad12a624fd53a737eb7bd45d))
* gql types ([e1e499a](https://github.com/WatWowMap/ReactMap/commit/e1e499a52239d091e52f779e5149d8808d395be6))
* id when searching ([1802ca6](https://github.com/WatWowMap/ReactMap/commit/1802ca6cac9215581a6097bb1cfa9ea6bfc3cdf8))
* make showcase icons smaller by default ([b0c587a](https://github.com/WatWowMap/ReactMap/commit/b0c587aecd8126c1644a01c0fc459bc17dca0af2))
* pokestop marker adjustments ([c81340c](https://github.com/WatWowMap/ReactMap/commit/c81340c4c1aab378af9e04dfae23677c4b3a1bd0))
* remove `clear` icon for now ([58aed37](https://github.com/WatWowMap/ReactMap/commit/58aed3764b8c01df9f12dff680be8ec6a72380f2))
* remove blue from types ([33ffc13](https://github.com/WatWowMap/ReactMap/commit/33ffc13bc5e4c366f74ccc1d3c1de05ea5e12e2f))
* skip `h` filters on backend ([2020c40](https://github.com/WatWowMap/ReactMap/commit/2020c40e3f30196ca5effb9fb78d4115e3ccdd7b))
* various webhook things ([a4b7db5](https://github.com/WatWowMap/ReactMap/commit/a4b7db515e991e0af3be8d5d42de4b4ce9cfbed4))

### Features

* showcase type id support ([45e5b1b](https://github.com/WatWowMap/ReactMap/commit/45e5b1baa73780b94bbc95e386fca924c44b989d))

# [1.29.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.29.0-develop.1...v1.29.0-develop.2) (2024-01-13)

### Bug Fixes

* title check ([7f10790](https://github.com/WatWowMap/ReactMap/commit/7f10790ed15868677bc4ea1cc99a00a5fb34c9c2))

# [1.29.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.28.0...v1.29.0-develop.1) (2024-01-13)

### Bug Fixes

* `this.refetch` check ([e57f1b0](https://github.com/WatWowMap/ReactMap/commit/e57f1b0235401a3dd90725003fb94b11c33869d3))
* active weather ([6541aa8](https://github.com/WatWowMap/ReactMap/commit/6541aa852a6747912994f733fbe613d355c0b2ab))
* adjust expert description ([d6f04e0](https://github.com/WatWowMap/ReactMap/commit/d6f04e06918342f4820c6f44d7b9cc6a5ec9595c))
* admin items ([7e6a62e](https://github.com/WatWowMap/ReactMap/commit/7e6a62e678a384359374efcc751158b99d8485eb))
* adv filter options on mobile ([93234c3](https://github.com/WatWowMap/ReactMap/commit/93234c37193f612d856153e5d8ab9f2348b84b82))
* alignment uicons by id ([b17753f](https://github.com/WatWowMap/ReactMap/commit/b17753f8ac8ffaddbbf4fdb9ab9041dfd6159002))
* available for other permissions ([425ab3a](https://github.com/WatWowMap/ReactMap/commit/425ab3a8f614fe46e28c333f422f2f1bc17efb7a))
* better regex for mapping minified errors ([cd0c28b](https://github.com/WatWowMap/ReactMap/commit/cd0c28b63d809d7c4acb08c58588c6449543c982))
* better slide/input behaviors ([98686b8](https://github.com/WatWowMap/ReactMap/commit/98686b8645d20115953904f270c6f741aa390f54))
* ci commit messages ([ca42361](https://github.com/WatWowMap/ReactMap/commit/ca42361aa56b6e5438134656eb475a2a089dc1db))
* cleanup from slot selection changes ([57ae335](https://github.com/WatWowMap/ReactMap/commit/57ae33519f0e692e3f1c48bcc527d7496b1efdad))
* cleanups ([52690be](https://github.com/WatWowMap/ReactMap/commit/52690be10a3accae108c02803c51b14cee2b0111))
* cleanups ([9ac88ca](https://github.com/WatWowMap/ReactMap/commit/9ac88ca6c18019eae2f7d0f5869ddacfab2719fd))
* couple of fixes ([ac2a1c5](https://github.com/WatWowMap/ReactMap/commit/ac2a1c536f9d473c0ba27e96246b1a66a9b8fb74))
* disable prop for multiselector ([1cf4955](https://github.com/WatWowMap/ReactMap/commit/1cf4955c843253e9429155a3ba3a785808f40160))
* disable prop for size & gender ([33c6df7](https://github.com/WatWowMap/ReactMap/commit/33c6df7204ea8bd7655fec70640ebe423d84c579))
* ditto filtering ([2f6ddaa](https://github.com/WatWowMap/ReactMap/commit/2f6ddaab3e1c1fe973446a7a326e1911998d884a))
* dont show showcase mon if null ([e49b885](https://github.com/WatWowMap/ReactMap/commit/e49b885e277a6c6ffbab513c35f16cdfa9fe4c47))
* enabled/all/disabled logic ([fc6c8ac](https://github.com/WatWowMap/ReactMap/commit/fc6c8ac7e82015d5f3d018814439fb0b1cd6f8d0))
* ez mode checks ([e2bb1f0](https://github.com/WatWowMap/ReactMap/commit/e2bb1f0d118ce3751cd5209be74f98ea920e9800))
* ez mode filter behavior ([0b0dd7d](https://github.com/WatWowMap/ReactMap/commit/0b0dd7dee74e1d1602514ec673c48ca646ec408d))
* filtering edge cases ([a1b1580](https://github.com/WatWowMap/ReactMap/commit/a1b15806af30314dd90712f10180508ab75f7ebd))
* further dnf refinements ([da08236](https://github.com/WatWowMap/ReactMap/commit/da08236f869be56e1a21f4b8a108f78be1cfa834))
* global 0/100 iv toggles ([272d80d](https://github.com/WatWowMap/ReactMap/commit/272d80df4c07d858cfb29b3ceef5ad6472c12216))
* gym badge menu from popup ([8cea2fb](https://github.com/WatWowMap/ReactMap/commit/8cea2fb47d786f1a74dcb03087f13cacb0645dfa))
* hide all logic in adv menu for some items ([0561829](https://github.com/WatWowMap/ReactMap/commit/05618292589dc60118eaa9f2f3cf90234722c475))
* hmm ([58d1ece](https://github.com/WatWowMap/ReactMap/commit/58d1ece97ddf4098b1217e2101d2b4b7dbb93237))
* invasion quick selector ([ad4471a](https://github.com/WatWowMap/ReactMap/commit/ad4471a67ccb88020757c899fcf8ab5e266b9ffc))
* make `allForms` false by default for usability ([cff0e23](https://github.com/WatWowMap/ReactMap/commit/cff0e234a1d9a4069da8a4cd12b5f8a0d3f9c6a0))
* make the selector more generic friendly for other categories ([6259bc2](https://github.com/WatWowMap/ReactMap/commit/6259bc2101029c367300ebe98df082ad7c15a124))
* missing label on search ([36f2bd8](https://github.com/WatWowMap/ReactMap/commit/36f2bd8662a12a5c4260e4d144e897acf86571b8))
* missing translations ([4d6d5ec](https://github.com/WatWowMap/ReactMap/commit/4d6d5eccf28f35794e7d660d0dd25f9475cb36e0))
* more filter tweaks ([a4c4eee](https://github.com/WatWowMap/ReactMap/commit/a4c4eee7cba6dee004af0ab31ccba84a52273d17))
* only show catchable shadow pokes ([fd519de](https://github.com/WatWowMap/ReactMap/commit/fd519de58b1cb3ad5f436387851bd3dbea5d7981))
* only show edit adv for all for pokemon ([622f179](https://github.com/WatWowMap/ReactMap/commit/622f17933dfed9a9b78647a4fcc7c4df3b105fdd))
* opening adv mode from drawer ([5c2f080](https://github.com/WatWowMap/ReactMap/commit/5c2f080dda691b3f80572ad21e2757117e9c3855))
* pokemon zoom ([9bbc70d](https://github.com/WatWowMap/ReactMap/commit/9bbc70d54bd21763b00e4cd396ab6669a592a198))
* poracle manager with new state fixes ([f4564ef](https://github.com/WatWowMap/ReactMap/commit/f4564efe7ca578599756ddead77b957ad28e085f))
* possible fix for leaflet location issue ([4aefb90](https://github.com/WatWowMap/ReactMap/commit/4aefb90d85db6a1e873355e032c03281b7b13b56))
* prop cleanups ([8b7d25d](https://github.com/WatWowMap/ReactMap/commit/8b7d25d0f8a862ec50d1a91675fa67c5a7f7364a))
* pvp mons with no iv perm ([fce7eb9](https://github.com/WatWowMap/ReactMap/commit/fce7eb91e6cb1ed6ee387807b27de8584dafbb14))
* refine dnf filter generation ([875b961](https://github.com/WatWowMap/ReactMap/commit/875b961dd9bc4cb17ab297f8e2da517e21f04baa))
* remove showcase on kecleon ([c42c9f4](https://github.com/WatWowMap/ReactMap/commit/c42c9f486ac1cab75cc34e93805fed746aa22f47))
* remove unnecessary r filters from quick select ([f0a3b28](https://github.com/WatWowMap/ReactMap/commit/f0a3b2853bbe5970cd84917fece6980f2828022a))
* s2 cells ([2048b73](https://github.com/WatWowMap/ReactMap/commit/2048b73961f740e13affe66bc5291dedde6cf8f8))
* search case sensitive in adv menu ([be5846d](https://github.com/WatWowMap/ReactMap/commit/be5846d087ecec3af3e44c61297e1b2cab5a3179))
* search fields ([581949c](https://github.com/WatWowMap/ReactMap/commit/581949c686a47abd9c8f50c78e027ab80bc354f7))
* search translations in webhook tracked ([5ef29ee](https://github.com/WatWowMap/ReactMap/commit/5ef29ee53855fc0065b465dc53915ea21efb91ab))
* search value clear ([05ae312](https://github.com/WatWowMap/ReactMap/commit/05ae312c9db7cf2c642940c2c5cc48adb2a9e039))
* search/setting filtered behavior ([a30c286](https://github.com/WatWowMap/ReactMap/commit/a30c2869a5642cc4061970e4ef6b1fcbb1bc9fff))
* slider states when disabled ([4d88c1a](https://github.com/WatWowMap/ReactMap/commit/4d88c1a04ca9b3babbb88093327df3cc8ad4a9be))
* slight optimization for query requests ([706581b](https://github.com/WatWowMap/ReactMap/commit/706581b28a29c2a09982051c53f29c862c045252))
* some pokestop filtering ([ef6be7f](https://github.com/WatWowMap/ReactMap/commit/ef6be7f96422b136e846c3a9d53cd30e573b0c6f))
* some state bugs ([2daf109](https://github.com/WatWowMap/ReactMap/commit/2daf1091019e8c0f757df4b466c7db099ed1fc98))
* standard filter backup ([5a0cdf5](https://github.com/WatWowMap/ReactMap/commit/5a0cdf5150e9e168898f1da6536d613f45d38350))
* state bug & consolidate translations ([d6e6a79](https://github.com/WatWowMap/ReactMap/commit/d6e6a79cc5472f773fd632a2b0fec47d4a7bd337))
* state filter stuff ([70c958e](https://github.com/WatWowMap/ReactMap/commit/70c958ec97b8e8875c4850720775fd164e2614e6))
* string fallback ([11ce4ca](https://github.com/WatWowMap/ReactMap/commit/11ce4ca61094ebcb24a7457c97c79349c72513b6))
* submission cell menu items ([01c6350](https://github.com/WatWowMap/ReactMap/commit/01c6350a2fffc1b810d8d5d949d7906844cf3b5c))
* support for `all` in pokestop model ([cb57574](https://github.com/WatWowMap/ReactMap/commit/cb57574ad8502175ee7b18fd159eb3ce765c5833))
* top level state changes ([f401bbe](https://github.com/WatWowMap/ReactMap/commit/f401bbe457ecfbb07b42554528c42fad55bd7d75))
* tut welcome page ([3c9e40c](https://github.com/WatWowMap/ReactMap/commit/3c9e40c7300d06420a83fb0e7292c14c79e050b0))
* unmount scanAreas section ([49ec133](https://github.com/WatWowMap/ReactMap/commit/49ec1334f217c49532cd85cb4bce5d496fd5dec7))
* updating robust timeout refetch fn ([ff84870](https://github.com/WatWowMap/ReactMap/commit/ff84870c994136a15da7af2fe31bf947eb830e63))
* user fields ([15ad84d](https://github.com/WatWowMap/ReactMap/commit/15ad84df882d363a55ccd50fec17ee4372bdb837))
* vite prod build ([ed93946](https://github.com/WatWowMap/ReactMap/commit/ed93946c653e391210ae6a34f3b968437e249fef))
* xxs/xxl names ([d6a8906](https://github.com/WatWowMap/ReactMap/commit/d6a890621a84242264ae35b79e204c5fc9e2bc96))

### Features

* add searching ([356c01b](https://github.com/WatWowMap/ReactMap/commit/356c01bb4d0754548e4dbb54dfdb9eaef6833a67))
* dev settings in sidebar ([6a2651f](https://github.com/WatWowMap/ReactMap/commit/6a2651fcc8ef36066efcda1b5e9be72993c212da))
* gym quick selector ([93c8fab](https://github.com/WatWowMap/ReactMap/commit/93c8fab22f7b6554ba6e03cc9e1c3411c70877a5))
* invasions quick select ([c638225](https://github.com/WatWowMap/ReactMap/commit/c63822561add83b6067cad620d654ba615871a30))
* literal easy mode ([5298676](https://github.com/WatWowMap/ReactMap/commit/52986760bc537ced305b8d43dca91c124da21076))
* lure quick selector ([98ee717](https://github.com/WatWowMap/ReactMap/commit/98ee7178129c594f335aaa143bc3b5ca4d8be63a))
* nest quick select menu ([37761d7](https://github.com/WatWowMap/ReactMap/commit/37761d7b46e803b1d33f81319108a6dec785f91e))
* pokemon filter mode selector ([be846fc](https://github.com/WatWowMap/ReactMap/commit/be846fcbf9203fa5ae53557fa67f093eeba13f9e))
* quest quick select menu ([02d8d65](https://github.com/WatWowMap/ReactMap/commit/02d8d65719576ce3992019fa0751e4dd56813a3b))
* quick select pkmn filters ([ee1010b](https://github.com/WatWowMap/ReactMap/commit/ee1010bde398e3fc8d8c7a7d6983d6484fda7221))
* raids quick select menu ([dc3e10a](https://github.com/WatWowMap/ReactMap/commit/dc3e10a07fd4da042d434dc9a915dd77583d2629))
* respect global if no pkmn are active in basic mode ([c96c99f](https://github.com/WatWowMap/ReactMap/commit/c96c99fd85e7d426b41675e9494d5e4850594109))
* show event stop markers if no quests/invasions ([32df5e9](https://github.com/WatWowMap/ReactMap/commit/32df5e9bcfc5180a6afa4b5a14b6b69d7a1237b6))
* showcase quick select ([1ae5fab](https://github.com/WatWowMap/ReactMap/commit/1ae5fab836d1bf7f70495541088a7685cdb9b859))
* tooltip ([a3777dd](https://github.com/WatWowMap/ReactMap/commit/a3777dd04bd371c7464525113a5ebf64e619c7d6))
* useTranslateById AIO hook for ez key translations ([20dd65d](https://github.com/WatWowMap/ReactMap/commit/20dd65d67c51d3310ffac462184d0ac59fb5095d))

# [1.28.0-develop.10](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.9...v1.28.0-develop.10) (2024-01-12)

### Bug Fixes

* better regex for mapping minified errors ([cd0c28b](https://github.com/WatWowMap/ReactMap/commit/cd0c28b63d809d7c4acb08c58588c6449543c982))
* search translations in webhook tracked ([5ef29ee](https://github.com/WatWowMap/ReactMap/commit/5ef29ee53855fc0065b465dc53915ea21efb91ab))

# [1.28.0-develop.9](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.8...v1.28.0-develop.9) (2024-01-12)

### Bug Fixes

* `this.refetch` check ([e57f1b0](https://github.com/WatWowMap/ReactMap/commit/e57f1b0235401a3dd90725003fb94b11c33869d3))

# [1.28.0-develop.8](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.7...v1.28.0-develop.8) (2024-01-12)

### Bug Fixes

* xxs/xxl names ([d6a8906](https://github.com/WatWowMap/ReactMap/commit/d6a890621a84242264ae35b79e204c5fc9e2bc96))

# [1.28.0-develop.7](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.6...v1.28.0-develop.7) (2024-01-12)

### Bug Fixes

* updating robust timeout refetch fn ([ff84870](https://github.com/WatWowMap/ReactMap/commit/ff84870c994136a15da7af2fe31bf947eb830e63))

# [1.28.0-develop.6](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.5...v1.28.0-develop.6) (2024-01-11)

### Bug Fixes

* active weather ([6541aa8](https://github.com/WatWowMap/ReactMap/commit/6541aa852a6747912994f733fbe613d355c0b2ab))
* adjust expert description ([d6f04e0](https://github.com/WatWowMap/ReactMap/commit/d6f04e06918342f4820c6f44d7b9cc6a5ec9595c))
* admin items ([7e6a62e](https://github.com/WatWowMap/ReactMap/commit/7e6a62e678a384359374efcc751158b99d8485eb))
* adv filter options on mobile ([93234c3](https://github.com/WatWowMap/ReactMap/commit/93234c37193f612d856153e5d8ab9f2348b84b82))
* alignment uicons by id ([b17753f](https://github.com/WatWowMap/ReactMap/commit/b17753f8ac8ffaddbbf4fdb9ab9041dfd6159002))
* available for other permissions ([425ab3a](https://github.com/WatWowMap/ReactMap/commit/425ab3a8f614fe46e28c333f422f2f1bc17efb7a))
* better slide/input behaviors ([98686b8](https://github.com/WatWowMap/ReactMap/commit/98686b8645d20115953904f270c6f741aa390f54))
* cleanup from slot selection changes ([57ae335](https://github.com/WatWowMap/ReactMap/commit/57ae33519f0e692e3f1c48bcc527d7496b1efdad))
* cleanups ([52690be](https://github.com/WatWowMap/ReactMap/commit/52690be10a3accae108c02803c51b14cee2b0111))
* cleanups ([9ac88ca](https://github.com/WatWowMap/ReactMap/commit/9ac88ca6c18019eae2f7d0f5869ddacfab2719fd))
* couple of fixes ([ac2a1c5](https://github.com/WatWowMap/ReactMap/commit/ac2a1c536f9d473c0ba27e96246b1a66a9b8fb74))
* disable prop for multiselector ([1cf4955](https://github.com/WatWowMap/ReactMap/commit/1cf4955c843253e9429155a3ba3a785808f40160))
* disable prop for size & gender ([33c6df7](https://github.com/WatWowMap/ReactMap/commit/33c6df7204ea8bd7655fec70640ebe423d84c579))
* ditto filtering ([2f6ddaa](https://github.com/WatWowMap/ReactMap/commit/2f6ddaab3e1c1fe973446a7a326e1911998d884a))
* dont show showcase mon if null ([e49b885](https://github.com/WatWowMap/ReactMap/commit/e49b885e277a6c6ffbab513c35f16cdfa9fe4c47))
* enabled/all/disabled logic ([fc6c8ac](https://github.com/WatWowMap/ReactMap/commit/fc6c8ac7e82015d5f3d018814439fb0b1cd6f8d0))
* ez mode checks ([e2bb1f0](https://github.com/WatWowMap/ReactMap/commit/e2bb1f0d118ce3751cd5209be74f98ea920e9800))
* ez mode filter behavior ([0b0dd7d](https://github.com/WatWowMap/ReactMap/commit/0b0dd7dee74e1d1602514ec673c48ca646ec408d))
* filtering edge cases ([a1b1580](https://github.com/WatWowMap/ReactMap/commit/a1b15806af30314dd90712f10180508ab75f7ebd))
* further dnf refinements ([da08236](https://github.com/WatWowMap/ReactMap/commit/da08236f869be56e1a21f4b8a108f78be1cfa834))
* global 0/100 iv toggles ([272d80d](https://github.com/WatWowMap/ReactMap/commit/272d80df4c07d858cfb29b3ceef5ad6472c12216))
* gym badge menu from popup ([8cea2fb](https://github.com/WatWowMap/ReactMap/commit/8cea2fb47d786f1a74dcb03087f13cacb0645dfa))
* hide all logic in adv menu for some items ([0561829](https://github.com/WatWowMap/ReactMap/commit/05618292589dc60118eaa9f2f3cf90234722c475))
* hmm ([58d1ece](https://github.com/WatWowMap/ReactMap/commit/58d1ece97ddf4098b1217e2101d2b4b7dbb93237))
* invasion quick selector ([ad4471a](https://github.com/WatWowMap/ReactMap/commit/ad4471a67ccb88020757c899fcf8ab5e266b9ffc))
* make the selector more generic friendly for other categories ([6259bc2](https://github.com/WatWowMap/ReactMap/commit/6259bc2101029c367300ebe98df082ad7c15a124))
* missing label on search ([36f2bd8](https://github.com/WatWowMap/ReactMap/commit/36f2bd8662a12a5c4260e4d144e897acf86571b8))
* missing translations ([4d6d5ec](https://github.com/WatWowMap/ReactMap/commit/4d6d5eccf28f35794e7d660d0dd25f9475cb36e0))
* more filter tweaks ([a4c4eee](https://github.com/WatWowMap/ReactMap/commit/a4c4eee7cba6dee004af0ab31ccba84a52273d17))
* only show catchable shadow pokes ([fd519de](https://github.com/WatWowMap/ReactMap/commit/fd519de58b1cb3ad5f436387851bd3dbea5d7981))
* only show edit adv for all for pokemon ([622f179](https://github.com/WatWowMap/ReactMap/commit/622f17933dfed9a9b78647a4fcc7c4df3b105fdd))
* opening adv mode from drawer ([5c2f080](https://github.com/WatWowMap/ReactMap/commit/5c2f080dda691b3f80572ad21e2757117e9c3855))
* pokemon zoom ([9bbc70d](https://github.com/WatWowMap/ReactMap/commit/9bbc70d54bd21763b00e4cd396ab6669a592a198))
* poracle manager with new state fixes ([f4564ef](https://github.com/WatWowMap/ReactMap/commit/f4564efe7ca578599756ddead77b957ad28e085f))
* possible fix for leaflet location issue ([4aefb90](https://github.com/WatWowMap/ReactMap/commit/4aefb90d85db6a1e873355e032c03281b7b13b56))
* prop cleanups ([8b7d25d](https://github.com/WatWowMap/ReactMap/commit/8b7d25d0f8a862ec50d1a91675fa67c5a7f7364a))
* pvp mons with no iv perm ([fce7eb9](https://github.com/WatWowMap/ReactMap/commit/fce7eb91e6cb1ed6ee387807b27de8584dafbb14))
* refine dnf filter generation ([875b961](https://github.com/WatWowMap/ReactMap/commit/875b961dd9bc4cb17ab297f8e2da517e21f04baa))
* remove showcase on kecleon ([c42c9f4](https://github.com/WatWowMap/ReactMap/commit/c42c9f486ac1cab75cc34e93805fed746aa22f47))
* remove unnecessary r filters from quick select ([f0a3b28](https://github.com/WatWowMap/ReactMap/commit/f0a3b2853bbe5970cd84917fece6980f2828022a))
* s2 cells ([2048b73](https://github.com/WatWowMap/ReactMap/commit/2048b73961f740e13affe66bc5291dedde6cf8f8))
* search case sensitive in adv menu ([be5846d](https://github.com/WatWowMap/ReactMap/commit/be5846d087ecec3af3e44c61297e1b2cab5a3179))
* search fields ([581949c](https://github.com/WatWowMap/ReactMap/commit/581949c686a47abd9c8f50c78e027ab80bc354f7))
* search value clear ([05ae312](https://github.com/WatWowMap/ReactMap/commit/05ae312c9db7cf2c642940c2c5cc48adb2a9e039))
* search/setting filtered behavior ([a30c286](https://github.com/WatWowMap/ReactMap/commit/a30c2869a5642cc4061970e4ef6b1fcbb1bc9fff))
* slider states when disabled ([4d88c1a](https://github.com/WatWowMap/ReactMap/commit/4d88c1a04ca9b3babbb88093327df3cc8ad4a9be))
* slight optimization for query requests ([706581b](https://github.com/WatWowMap/ReactMap/commit/706581b28a29c2a09982051c53f29c862c045252))
* some pokestop filtering ([ef6be7f](https://github.com/WatWowMap/ReactMap/commit/ef6be7f96422b136e846c3a9d53cd30e573b0c6f))
* some state bugs ([2daf109](https://github.com/WatWowMap/ReactMap/commit/2daf1091019e8c0f757df4b466c7db099ed1fc98))
* standard filter backup ([5a0cdf5](https://github.com/WatWowMap/ReactMap/commit/5a0cdf5150e9e168898f1da6536d613f45d38350))
* state bug & consolidate translations ([d6e6a79](https://github.com/WatWowMap/ReactMap/commit/d6e6a79cc5472f773fd632a2b0fec47d4a7bd337))
* state filter stuff ([70c958e](https://github.com/WatWowMap/ReactMap/commit/70c958ec97b8e8875c4850720775fd164e2614e6))
* string fallback ([11ce4ca](https://github.com/WatWowMap/ReactMap/commit/11ce4ca61094ebcb24a7457c97c79349c72513b6))
* submission cell menu items ([01c6350](https://github.com/WatWowMap/ReactMap/commit/01c6350a2fffc1b810d8d5d949d7906844cf3b5c))
* support for `all` in pokestop model ([cb57574](https://github.com/WatWowMap/ReactMap/commit/cb57574ad8502175ee7b18fd159eb3ce765c5833))
* top level state changes ([f401bbe](https://github.com/WatWowMap/ReactMap/commit/f401bbe457ecfbb07b42554528c42fad55bd7d75))
* tut welcome page ([3c9e40c](https://github.com/WatWowMap/ReactMap/commit/3c9e40c7300d06420a83fb0e7292c14c79e050b0))
* unmount scanAreas section ([49ec133](https://github.com/WatWowMap/ReactMap/commit/49ec1334f217c49532cd85cb4bce5d496fd5dec7))
* user fields ([15ad84d](https://github.com/WatWowMap/ReactMap/commit/15ad84df882d363a55ccd50fec17ee4372bdb837))
* vite prod build ([ed93946](https://github.com/WatWowMap/ReactMap/commit/ed93946c653e391210ae6a34f3b968437e249fef))

### Features

* add searching ([356c01b](https://github.com/WatWowMap/ReactMap/commit/356c01bb4d0754548e4dbb54dfdb9eaef6833a67))
* dev settings in sidebar ([6a2651f](https://github.com/WatWowMap/ReactMap/commit/6a2651fcc8ef36066efcda1b5e9be72993c212da))
* gym quick selector ([93c8fab](https://github.com/WatWowMap/ReactMap/commit/93c8fab22f7b6554ba6e03cc9e1c3411c70877a5))
* invasions quick select ([c638225](https://github.com/WatWowMap/ReactMap/commit/c63822561add83b6067cad620d654ba615871a30))
* literal easy mode ([5298676](https://github.com/WatWowMap/ReactMap/commit/52986760bc537ced305b8d43dca91c124da21076))
* lure quick selector ([98ee717](https://github.com/WatWowMap/ReactMap/commit/98ee7178129c594f335aaa143bc3b5ca4d8be63a))
* nest quick select menu ([37761d7](https://github.com/WatWowMap/ReactMap/commit/37761d7b46e803b1d33f81319108a6dec785f91e))
* pokemon filter mode selector ([be846fc](https://github.com/WatWowMap/ReactMap/commit/be846fcbf9203fa5ae53557fa67f093eeba13f9e))
* quest quick select menu ([02d8d65](https://github.com/WatWowMap/ReactMap/commit/02d8d65719576ce3992019fa0751e4dd56813a3b))
* quick select pkmn filters ([ee1010b](https://github.com/WatWowMap/ReactMap/commit/ee1010bde398e3fc8d8c7a7d6983d6484fda7221))
* raids quick select menu ([dc3e10a](https://github.com/WatWowMap/ReactMap/commit/dc3e10a07fd4da042d434dc9a915dd77583d2629))
* respect global if no pkmn are active in basic mode ([c96c99f](https://github.com/WatWowMap/ReactMap/commit/c96c99fd85e7d426b41675e9494d5e4850594109))
* show event stop markers if no quests/invasions ([32df5e9](https://github.com/WatWowMap/ReactMap/commit/32df5e9bcfc5180a6afa4b5a14b6b69d7a1237b6))
* showcase quick select ([1ae5fab](https://github.com/WatWowMap/ReactMap/commit/1ae5fab836d1bf7f70495541088a7685cdb9b859))
* tooltip ([a3777dd](https://github.com/WatWowMap/ReactMap/commit/a3777dd04bd371c7464525113a5ebf64e619c7d6))
* useTranslateById AIO hook for ez key translations ([20dd65d](https://github.com/WatWowMap/ReactMap/commit/20dd65d67c51d3310ffac462184d0ac59fb5095d))

# [1.28.0-develop.5](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.4...v1.28.0-develop.5) (2024-01-07)

### Bug Fixes

* make `allForms` false by default for usability ([cff0e23](https://github.com/WatWowMap/ReactMap/commit/cff0e234a1d9a4069da8a4cd12b5f8a0d3f9c6a0))

# [1.28.0-develop.4](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.3...v1.28.0-develop.4) (2024-01-07)

### Bug Fixes

* subcategory viewing ([3ed2e8f](https://github.com/WatWowMap/ReactMap/commit/3ed2e8f53d59913138d23eb117a5340316866df1))

# [1.28.0-develop.3](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.2...v1.28.0-develop.3) (2024-01-06)

### Bug Fixes

* rockruff form name issues ([188c63a](https://github.com/WatWowMap/ReactMap/commit/188c63a7e61e96f807458981e822f646c1c037d8))

# [1.28.0-develop.2](https://github.com/WatWowMap/ReactMap/compare/v1.28.0-develop.1...v1.28.0-develop.2) (2024-01-03)

### Bug Fixes

* motd index setter ([f68153a](https://github.com/WatWowMap/ReactMap/commit/f68153a141ec038d48e37945772bb8da85f26a28))
* motd types ([c4ad276](https://github.com/WatWowMap/ReactMap/commit/c4ad276f303357ac2c9b3698b7c6a07314d339c1))

# [1.28.0-develop.1](https://github.com/WatWowMap/ReactMap/compare/v1.27.2...v1.28.0-develop.1) (2024-01-02)

### Bug Fixes

* `Notification` API checks ([22bb9ea](https://github.com/WatWowMap/ReactMap/commit/22bb9eab2e5da0ec0780206fd059d1cfe8f5c666))
* active scanNext/scanZone btns ([5d5f8bb](https://github.com/WatWowMap/ReactMap/commit/5d5f8bbc9f1f419a75b32dcf6bf654da9836c13c))
* add permission status to notif options menu ([c44a75c](https://github.com/WatWowMap/ReactMap/commit/c44a75c7aa5cfff504782aabe1bc102a5a6bdfa3))
* also if map perm is missing ([6abc14e](https://github.com/WatWowMap/ReactMap/commit/6abc14e95ba80f09a26873231c4e79d2ea13782b))
* catch bad play attempts ([5c68483](https://github.com/WatWowMap/ReactMap/commit/5c6848383111b06a7d188dacec5786112c795f84))
* category toggles ([151ce50](https://github.com/WatWowMap/ReactMap/commit/151ce50f212479fa1569f5586a7faac34d7e652f))
* ci stuff ([f960d91](https://github.com/WatWowMap/ReactMap/commit/f960d91c13a0863f6bcee5c2d9400e478473593a))
* code organization ([7ced12e](https://github.com/WatWowMap/ReactMap/commit/7ced12e3d9c8762ceb410f0e6f01be8ec60939a6))
* force popup open on click ([7c9f045](https://github.com/WatWowMap/ReactMap/commit/7c9f0454dbdeb9c62f44cc0861571e43127cb9ad))
* generalize fallback ext ([8979d92](https://github.com/WatWowMap/ReactMap/commit/8979d92133a42145bb4fdb60f009a95fa3768811))
* icon user settings ([4381817](https://github.com/WatWowMap/ReactMap/commit/43818171a385e6882f68f6c62365e124a6df793e))
* let it be configurable too ([268f7d8](https://github.com/WatWowMap/ReactMap/commit/268f7d811fbb3e5b1ca0c5baa18b14db5bf096aa))
* locales ([6a4ba6b](https://github.com/WatWowMap/ReactMap/commit/6a4ba6bb04fe07cc716f0d4aa4325f8c0e449390))
* make sure window is focused on click ([c18f746](https://github.com/WatWowMap/ReactMap/commit/c18f746e93190ae12d56aea8b0ff5032059938e3))
* missing join translation ([e532995](https://github.com/WatWowMap/ReactMap/commit/e532995285012313c42adab7904037dc84a3161e))
* only show if customizable length > 0 ([0b6c89c](https://github.com/WatWowMap/ReactMap/commit/0b6c89cae2d926652e80db28d51c0666c1949202))
* prompt user on options open ([f2c40fd](https://github.com/WatWowMap/ReactMap/commit/f2c40fdb89f17955150061e2093630bf85dd7e0a))
* return early if in cache ([238edbd](https://github.com/WatWowMap/ReactMap/commit/238edbdc8231856d78dec503d0f6c366fd67ede1))
* tilelayer background ([4ad64ca](https://github.com/WatWowMap/ReactMap/commit/4ad64cad5a571c27edcd1c687783fdd7560ac7e6))
* volta versions ([ba829db](https://github.com/WatWowMap/ReactMap/commit/ba829dbd2726db5ebdf115cacdcb33b0a6a22fa9))

### Features

* base notification implementation ([42de1e9](https://github.com/WatWowMap/ReactMap/commit/42de1e927f71757ea8a242185d8c1edc6cbb02bb))
* ci for github releases ([4015be6](https://github.com/WatWowMap/ReactMap/commit/4015be68dcc6be7c248e1e93ccb3973e433b7ae9))
* commit hooks ([945c572](https://github.com/WatWowMap/ReactMap/commit/945c572bee182c9c3ea7352d5320c22e9bcc06e5))
* pokemon notifs ([adf7429](https://github.com/WatWowMap/ReactMap/commit/adf74293d3fcefed63e851a75a95e04151f8ec32))
* raids ([9fc1b04](https://github.com/WatWowMap/ReactMap/commit/9fc1b0487aff1d7a6eea66e22eb8fa043df374d0))
* show signed in info when blocked ([59b20cb](https://github.com/WatWowMap/ReactMap/commit/59b20cbcc7ef4254b803f66bb36a9fbe988c92ad))
* support for uaudio ([1f30c7c](https://github.com/WatWowMap/ReactMap/commit/1f30c7c0aa4acf061849ec059d1b1db1ad9b302a))
