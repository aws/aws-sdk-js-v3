# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.


































































































# 3.982.5 (2026-12-30)
### Bug Fixes
* **clients:** fix interaction between authSchemePreference config, sigv4a, and signingRegionSet config ([#8526](https://github.com/aws/aws-sdk-js-v3/issues/8526)) ([384b611](https://github.com/aws/aws-sdk-js-v3/commit/384b6117f2b034e11676b7a2952da8960afa1c30))



# 3.982.4 (2026-12-29)
### Chores
* **core/protocols:** sigv4 and xml codec performance improvements ([#8511](https://github.com/aws/aws-sdk-js-v3/issues/8511)) ([68f7e2e](https://github.com/aws/aws-sdk-js-v3/commit/68f7e2e5f707deb5567f48d0139735beba0cd491))
* **core:** raise bowser minimum to 2.15.0 ([#8518](https://github.com/aws/aws-sdk-js-v3/issues/8518)) ([92228a0](https://github.com/aws/aws-sdk-js-v3/commit/92228a0fa7cc7fe181aa49fced4238b0a230a8d5))



# 3.982.3 (2026-12-28)
### Bug Fixes
* **core/protocols:** improve error handling in query serializer ([#8516](https://github.com/aws/aws-sdk-js-v3/issues/8516)) ([3f67069](https://github.com/aws/aws-sdk-js-v3/commit/3f670697f99eca3cf2760ef6a872b013f48b153b))
### Chores
* **codegen:** sync for paginator items, endpoint and schema performance, and date parsing fixes ([#8517](https://github.com/aws/aws-sdk-js-v3/issues/8517)) ([8d115d0](https://github.com/aws/aws-sdk-js-v3/commit/8d115d00e335f61c71d06e2a2ff57baf534489dd))



# 3.982.2 (2026-12-17)
### Chores
* **codegen:** sync for event stream header bounds checks ([#8487](https://github.com/aws/aws-sdk-js-v3/issues/8487)) ([84ae176](https://github.com/aws/aws-sdk-js-v3/commit/84ae17607fe678d5bae88f666060a80280925e21))



# 3.982.1 (2026-12-15)
### Bug Fixes
* **core:** lazily evaluate sensitive log filters ([#8392](https://github.com/aws/aws-sdk-js-v3/issues/8392)) ([770956e](https://github.com/aws/aws-sdk-js-v3/commit/770956eba18c0d36d7c258b91c9b3acd9c63fdbf))
### Chores
* **codegen:** sync for doc markdown conversion and protocol test fixes ([#8483](https://github.com/aws/aws-sdk-js-v3/issues/8483)) ([f461c4e](https://github.com/aws/aws-sdk-js-v3/commit/f461c4ef922e4a975a1c874aa22fa33f0018b1eb))



# 3.982.0 (2026-12-14)
### Features
* **core:** add resilient credential refresh behavior  ([#8417](https://github.com/aws/aws-sdk-js-v3/issues/8417)) ([3802931](https://github.com/aws/aws-sdk-js-v3/commit/380293151478328654744b72e8441ff592645848))
### Bug Fixes
* **packages-internal:** add credential source timeouts ([#8469](https://github.com/aws/aws-sdk-js-v3/issues/8469)) ([cbda22c](https://github.com/aws/aws-sdk-js-v3/commit/cbda22ca51608d5e9f8d0e53691edbd167605551))



# 3.981.4 (2026-12-09)
### Chores
* **core:** update dependencies.



# 3.981.3 (2026-12-04)
### Chores
* **codegen:** sync for credential invalidation retry and imds ([#8459](https://github.com/aws/aws-sdk-js-v3/issues/8459)) ([4230a51](https://github.com/aws/aws-sdk-js-v3/commit/4230a51b8e438c0d04fae83a17853311031d2843))



# 3.981.2 (2026-11-23)
### Chores
* **codegen:** smithy-aws-typescript-codegen 0.56.0 ([#8437](https://github.com/aws/aws-sdk-js-v3/issues/8437)) ([31e0007](https://github.com/aws/aws-sdk-js-v3/commit/31e0007f8f2ab1d64ee41229a383f6916a02b6b2))



# 3.981.1 (2026-11-20)
### Bug Fixes
* **core/client:** skip object traversal when NoOpLogger is present ([#8433](https://github.com/aws/aws-sdk-js-v3/issues/8433)) ([6588aa0](https://github.com/aws/aws-sdk-js-v3/commit/6588aa0b025ad04c83de984799271a25d34c438e))



# 3.981.0 (2026-11-10)
### Features
* **clients:** enable 2026 new retry behavior by default ([#8413](https://github.com/aws/aws-sdk-js-v3/issues/8413)) ([4123c92](https://github.com/aws/aws-sdk-js-v3/commit/4123c92b58b4f92bda6075e762fd12260289b8be))
### Chores
* **codegen:** sync for 2026 retry defaults ([#8415](https://github.com/aws/aws-sdk-js-v3/issues/8415)) ([4fd26c2](https://github.com/aws/aws-sdk-js-v3/commit/4fd26c205f8b01b7755b426c7149e4038690563f))



# 3.980.2 (2026-11-09)
### Bug Fixes
* **core/httpAuthSchemes:** ignore invalid date when calculating offset ([#8409](https://github.com/aws/aws-sdk-js-v3/issues/8409)) ([2b73e89](https://github.com/aws/aws-sdk-js-v3/commit/2b73e8984461d3f59a89a68058e50d1f201eb8e0))
### Chores
* **codegen:** Upgrade to Smithy 1.74.1 ([#8407](https://github.com/aws/aws-sdk-js-v3/issues/8407)) ([bb818ca](https://github.com/aws/aws-sdk-js-v3/commit/bb818ca944e735d449b6f061141b91d92290f161))



# 3.980.1 (2026-11-06)
### Chores
* **util-endpoints:** update aws partitions.json ([616248b](https://github.com/aws/aws-sdk-js-v3/commit/616248b7da687d9f8c0bebba75c9d4f64883bb5b))



# 3.980.0 (2026-11-04)
### Features
* **codegen:** add a default socket timeout per service ([#8396](https://github.com/aws/aws-sdk-js-v3/issues/8396)) ([8f62478](https://github.com/aws/aws-sdk-js-v3/commit/8f62478cf179dc3e0807dae1721a669e08d98074))



# 3.979.1 (2026-10-30)
### Bug Fixes
* **clock-skew:** exclude server processing time from skew correction ([#8391](https://github.com/aws/aws-sdk-js-v3/issues/8391)) ([2dd7086](https://github.com/aws/aws-sdk-js-v3/commit/2dd708685af5c3b3dde3695062758b72b762a392))
### Chores
* **codegen:** sync to new smithy handler changes ([#8390](https://github.com/aws/aws-sdk-js-v3/issues/8390)) ([f393101](https://github.com/aws/aws-sdk-js-v3/commit/f393101c0e651bd0c9fda6ff24b7ede3b5e96869))



# 3.979.0 (2026-10-29)
### Features
* **codegen:** add Smithy RPCv2 JSON protocol ([#8386](https://github.com/aws/aws-sdk-js-v3/issues/8386)) ([ee519d0](https://github.com/aws/aws-sdk-js-v3/commit/ee519d0224f58085db4fe4b0c5458fd6ee514525))



# 3.978.7 (2026-10-28)
### Chores
* readability, require braces for control flow ([#8389](https://github.com/aws/aws-sdk-js-v3/issues/8389)) ([2a16014](https://github.com/aws/aws-sdk-js-v3/commit/2a160140cbf5822f1a33bf93145d288ecf734597))



# 3.978.6 (2026-10-26)
### Chores
* **codegen:** sync for service default socket timeout and RPC v2 JSON ([#8378](https://github.com/aws/aws-sdk-js-v3/issues/8378)) ([f9d9119](https://github.com/aws/aws-sdk-js-v3/commit/f9d9119f02ea9ed0e0c2ab486b308cac15139651))



# 3.978.5 (2026-10-21)
### Chores
* **codegen:** sync for JSON string serializer buffer fix and retryMode docs link ([#8373](https://github.com/aws/aws-sdk-js-v3/issues/8373)) ([5f53137](https://github.com/aws/aws-sdk-js-v3/commit/5f53137d303161693250579a6a6dd3c501655276))



# 3.978.4 (2026-10-16)
### Chores
* **core:** consume JSON codec from @smithy/core ([#8335](https://github.com/aws/aws-sdk-js-v3/issues/8335)) ([412d136](https://github.com/aws/aws-sdk-js-v3/commit/412d1362e9d60979d3e11e7396e2598872b55773))
* **codegen:** sync for JSON codec and schema server plugin ([#8353](https://github.com/aws/aws-sdk-js-v3/issues/8353)) ([3e350b5](https://github.com/aws/aws-sdk-js-v3/commit/3e350b59848e2bffcfe4d34a628e7adc136a6a55))



# 3.978.3 (2026-10-12)
### Bug Fixes
* **core/httpAuthSchemes:** skip clock-skew sampling for event-stream outputs ([#8346](https://github.com/aws/aws-sdk-js-v3/issues/8346)) ([345466f](https://github.com/aws/aws-sdk-js-v3/commit/345466f4d6c0c2ab2610b6badae7d9da0d15064e))



# 3.978.2 (2026-10-08)
### Chores
* **codegen:** sync for endpoint cache fix and pre-schema error fallback ([#8341](https://github.com/aws/aws-sdk-js-v3/issues/8341)) ([5773a75](https://github.com/aws/aws-sdk-js-v3/commit/5773a7515472dbdf2760c61e4a462b71800c50e7))



# 3.978.1 (2026-09-22)
### Chores
* **codegen:** sync for MetricsRecorder support and core error/retry fixes ([#8312](https://github.com/aws/aws-sdk-js-v3/issues/8312)) ([9a10476](https://github.com/aws/aws-sdk-js-v3/commit/9a104768684e8f22d4373fcc5d910711e62676d6))



# 3.978.0 (2026-09-09)
### Features
* **dynamic-client:** create untyped clients from Smithy JSON AST ([#8270](https://github.com/aws/aws-sdk-js-v3/issues/8270)) ([4334050](https://github.com/aws/aws-sdk-js-v3/commit/4334050c57723aac9e54611e1778f25454688e15))



# 3.977.9 (2026-08-20)
### Chores
* **codegen:** update to sync with the latest smithy-ts ([#8272](https://github.com/aws/aws-sdk-js-v3/issues/8272)) ([8369ada](https://github.com/aws/aws-sdk-js-v3/commit/8369ada75d60056e24e1ee8bca20f16ce2faea93))



# 3.977.8 (2026-08-14)
### Chores
* upgrade to typescript 7 ([#8264](https://github.com/aws/aws-sdk-js-v3/issues/8264)) ([ca81fbb](https://github.com/aws/aws-sdk-js-v3/commit/ca81fbb7398345aa31482dd7aa1971bccf278989))



# 3.977.7 (2026-08-11)
### Chores
* upgrade to typescript 6 ([#8257](https://github.com/aws/aws-sdk-js-v3/issues/8257)) ([edabd4a](https://github.com/aws/aws-sdk-js-v3/commit/edabd4a5228e259e9f3352cd47414069db755188))



# 3.977.6 (2026-08-04)
### Bug Fixes
* **core/protocols:** fix number precision check ([#8252](https://github.com/aws/aws-sdk-js-v3/issues/8252)) ([3ab3c0e](https://github.com/aws/aws-sdk-js-v3/commit/3ab3c0e2eab6fd19ab26d011061095d2a090040f))



# 3.977.5 (2026-08-03)
### Bug Fixes
* **core/protocols:** document and number serialization fixes ([#8245](https://github.com/aws/aws-sdk-js-v3/issues/8245)) ([71d4384](https://github.com/aws/aws-sdk-js-v3/commit/71d4384273083464c78fa30c2f88a21f1d6e147b))
### Chores
* **core/protocols:** switch to v2 JSON codecs ([#8234](https://github.com/aws/aws-sdk-js-v3/issues/8234)) ([54c1c23](https://github.com/aws/aws-sdk-js-v3/commit/54c1c236f6a9e7914c061cac0d6af7bf4a607d1e))



# 3.977.4 (2026-07-30)
### Bug Fixes
* **core/protocols:** v2 JSON codec updates and JsonBytesStringAdapter ([#8238](https://github.com/aws/aws-sdk-js-v3/issues/8238)) ([a1001f4](https://github.com/aws/aws-sdk-js-v3/commit/a1001f4b580d631ee5307774f564ad6bff6ef486))



# 3.977.3 (2026-07-29)
### Chores
* **codegen:** sync for CBOR v2 codec ([#8233](https://github.com/aws/aws-sdk-js-v3/issues/8233)) ([e40ebac](https://github.com/aws/aws-sdk-js-v3/commit/e40ebac154aa3b00115df867d7b59f0841ffc24f))
* **core/protocols:** expose v2 JSON codecs ([#8232](https://github.com/aws/aws-sdk-js-v3/issues/8232)) ([e6fa556](https://github.com/aws/aws-sdk-js-v3/commit/e6fa5566d9d805c0328ddc4d6c6da4295ec2a7fd))



# 3.977.2 (2026-07-27)
### Chores
* **core/protocols:** organize json codec folders ([#8230](https://github.com/aws/aws-sdk-js-v3/issues/8230)) ([8c117e3](https://github.com/aws/aws-sdk-js-v3/commit/8c117e3b6a794c528be6cf7f2474fe959e6f2659))



# 3.977.1 (2026-07-24)
### Bug Fixes
* **core/protocols:** handle JSON exponent notation in jsonReviver ([#8226](https://github.com/aws/aws-sdk-js-v3/issues/8226)) ([c3b27fd](https://github.com/aws/aws-sdk-js-v3/commit/c3b27fd34b72822c9b0a05f0ded228e4247206ce))



# 3.977.0 (2026-07-24)
### Features
* **core:** update clock skew detection threshold and configs ([#8189](https://github.com/aws/aws-sdk-js-v3/issues/8189)) ([a2773d5](https://github.com/aws/aws-sdk-js-v3/commit/a2773d5663965069fbe650815d2a45f1f95a645e))
### Bug Fixes
* **core/protocols:** avoid Buffer.slice in return ByteJsonShapeSerializer.flush ([#8222](https://github.com/aws/aws-sdk-js-v3/issues/8222)) ([d4f2aeb](https://github.com/aws/aws-sdk-js-v3/commit/d4f2aeb5fa98a6596baef04779a365498f327755))
### Chores
* **codegen:** sync for CBOR large map deser, event-streams exceptions, endpoints features, ChecksumStream fix ([#8218](https://github.com/aws/aws-sdk-js-v3/issues/8218)) ([bb564e5](https://github.com/aws/aws-sdk-js-v3/commit/bb564e5734205dc1ba99d5c33ce49918a538cb23))
* **core/protocols:** JSON serde consistency testing and perf tuning ([#8214](https://github.com/aws/aws-sdk-js-v3/issues/8214)) ([8dac251](https://github.com/aws/aws-sdk-js-v3/commit/8dac2514c811d8b903ae905f72efa5d6abb73029))
### Tests
* **core/httpAuthSchemes:** fix test race condition ([#8223](https://github.com/aws/aws-sdk-js-v3/issues/8223)) ([a4dd3de](https://github.com/aws/aws-sdk-js-v3/commit/a4dd3ded1a9ca165d60b93d5061813c27b85e0f7))



# 3.976.0 (2026-07-20)
### Features
* **core/protocols:** bytebuffer serializer and buffer deserializer for JSON ([#8202](https://github.com/aws/aws-sdk-js-v3/issues/8202)) ([f39955a](https://github.com/aws/aws-sdk-js-v3/commit/f39955afbdfdcf665a5cf43cab8a057c56744dc4))



# 3.975.3 (2026-07-15)
### Chores
* **codegen:** sync to use typesVersions entries for submodules ([#8195](https://github.com/aws/aws-sdk-js-v3/issues/8195)) ([d43e5bf](https://github.com/aws/aws-sdk-js-v3/commit/d43e5bfc231fee6cbcf6024b6ed6b69e3864068c))
* migrate eslint/prettier to oxlint/oxfmt ([#8192](https://github.com/aws/aws-sdk-js-v3/issues/8192)) ([7d14409](https://github.com/aws/aws-sdk-js-v3/commit/7d144094844d078a2ec15c6ecbd054f9e127fa11))



# 3.975.2 (2026-07-14)
### Bug Fixes
* **scripts:** add typesVersions entries for submodules ([#8186](https://github.com/aws/aws-sdk-js-v3/issues/8186)) ([9eade26](https://github.com/aws/aws-sdk-js-v3/commit/9eade2692bd0f4486bc03c606a6963bc96706fd1))
### Chores
* **codegen:** sync for codegen and include OAuthIAM operation for signin list ([#8190](https://github.com/aws/aws-sdk-js-v3/issues/8190)) ([a20c28d](https://github.com/aws/aws-sdk-js-v3/commit/a20c28def4c915546f0579dbfa50a736bd9fae57))



# 3.975.1 (2026-07-08)
### Chores
* **core/client:** remove TypeScript version user-agent metric ([#8177](https://github.com/aws/aws-sdk-js-v3/issues/8177)) ([9d72bc2](https://github.com/aws/aws-sdk-js-v3/commit/9d72bc2930426ebee73da6a72df0f495be4e7db9))



# 3.975.0 (2026-07-08)
### Features
* **core/client:** propagate w3c trace headers ([#8156](https://github.com/aws/aws-sdk-js-v3/issues/8156)) ([e5f383c](https://github.com/aws/aws-sdk-js-v3/commit/e5f383c77b935532ab183a43b139faf1d889a0fc))
### Chores
* **codegen:** sync for isolatedModules tsconfig and server metrics recorder ([#8174](https://github.com/aws/aws-sdk-js-v3/issues/8174)) ([f8b4987](https://github.com/aws/aws-sdk-js-v3/commit/f8b4987c1d5b52966d536b36200496ea490327b1))
* use isolatedModules for types ([#8164](https://github.com/aws/aws-sdk-js-v3/issues/8164)) ([f274899](https://github.com/aws/aws-sdk-js-v3/commit/f274899d4ecfef189ed7f9b4d5d02c450e11d84d))
* **deps:** bump versions which are not code generated ([#8171](https://github.com/aws/aws-sdk-js-v3/issues/8171)) ([7279203](https://github.com/aws/aws-sdk-js-v3/commit/7279203b7999a06408044f7c06021d6355b28ca9))
* **deps:** bump '@smithy/core' to ^3.29.1 ([#8167](https://github.com/aws/aws-sdk-js-v3/issues/8167)) ([8f43c79](https://github.com/aws/aws-sdk-js-v3/commit/8f43c790d2d05f793e719773f74ee10e0f49f00d))



# 3.974.29 (2026-07-06)
### Tests
* **core/client:** delete partitions test ([#8158](https://github.com/aws/aws-sdk-js-v3/issues/8158)) ([6e80e26](https://github.com/aws/aws-sdk-js-v3/commit/6e80e26e0c7ce8038e14ccebae26d61df7262052))



# 3.974.28 (2026-07-06)
### Chores
* **core/client:** version partitions.ts file ([#8155](https://github.com/aws/aws-sdk-js-v3/issues/8155)) ([7aa3c7a](https://github.com/aws/aws-sdk-js-v3/commit/7aa3c7a13f724018dc0417c4ba30fa63af4c879a))



# 3.974.27 (2026-07-02)
### Bug Fixes
* **core:** remove turbo.json ([#8141](https://github.com/aws/aws-sdk-js-v3/issues/8141)) ([91d738d](https://github.com/aws/aws-sdk-js-v3/commit/91d738d3ab851a8809f816584aaf4169fb23638e))
### Chores
* **deps:** bump @aws/lambda-invoke-store to ^0.3.0 ([#8140](https://github.com/aws/aws-sdk-js-v3/issues/8140)) ([aeb7e07](https://github.com/aws/aws-sdk-js-v3/commit/aeb7e0714a1ba7e77996d0e6f5d7ac372f20728c))



# 3.974.26 (2026-07-01)
### Chores
* **codegen:** sync for thinner command classes, endpoint parameter type fix ([#8136](https://github.com/aws/aws-sdk-js-v3/issues/8136)) ([c39b676](https://github.com/aws/aws-sdk-js-v3/commit/c39b6765a3b49a48a9e2f4000cc6e97e82f4ae2e))



# 3.974.25 (2026-06-30)
### Chores
* **codegen:** sync for internal checksum impls and IMDSv2 region fallback ([#8134](https://github.com/aws/aws-sdk-js-v3/issues/8134)) ([c4b42a4](https://github.com/aws/aws-sdk-js-v3/commit/c4b42a44f7f9b7eaa329fcd2c4961bec6334f111))
* **packages:** clean up remaining react-native dist-cjs instructions ([#8128](https://github.com/aws/aws-sdk-js-v3/issues/8128)) ([00460bb](https://github.com/aws/aws-sdk-js-v3/commit/00460bb43e4ff156712e286460fa54d80a0ac887))



# 3.974.24 (2026-06-29)
### Chores
* **codegen:** sync for checksum impls, hostLabel validation ([#8127](https://github.com/aws/aws-sdk-js-v3/issues/8127)) ([aa94fa0](https://github.com/aws/aws-sdk-js-v3/commit/aa94fa0469fa7e0933a4b36b4e6329fa88ee33ab))
* **scripts:** drop bundler support in dist-cjs (use dist-es instead) ([#8124](https://github.com/aws/aws-sdk-js-v3/issues/8124)) ([775bc03](https://github.com/aws/aws-sdk-js-v3/commit/775bc034fad8cb5587434718133ce592da4e1b3e))
* **codegen:** sync for CBOR serde performance and retry fixes ([#8125](https://github.com/aws/aws-sdk-js-v3/issues/8125)) ([b6d6a75](https://github.com/aws/aws-sdk-js-v3/commit/b6d6a759f15f2c36745fb85905a90533998cae0e))
### Tests
* add tsup/dts and metro bundler compatibility tests ([#8122](https://github.com/aws/aws-sdk-js-v3/issues/8122)) ([88ae83f](https://github.com/aws/aws-sdk-js-v3/commit/88ae83fcff33d1554e5393d5ed4320f59896bb68))



# 3.974.23 (2026-06-22)
### Chores
* **core:** update dependencies.



# 3.974.22 (2026-06-17)
### Tests
* **core:** prebuild before integration and e2e ([#8111](https://github.com/aws/aws-sdk-js-v3/issues/8111)) ([363f3fb](https://github.com/aws/aws-sdk-js-v3/commit/363f3fb7165d327e3ca24b3d7beffb19cc528c31))



# 3.974.21 (2026-06-13)
### Chores
* **scripts:** tuning the build graph ([#8095](https://github.com/aws/aws-sdk-js-v3/issues/8095)) ([67981c5](https://github.com/aws/aws-sdk-js-v3/commit/67981c5a65d6dd797a065df034a8d0fcdaa9b7bd))



# 3.974.20 (2026-06-09)
### Bug Fixes
* **core:** export legacy root symbols from submodules instead of relative paths ([#8086](https://github.com/aws/aws-sdk-js-v3/issues/8086)) ([abea090](https://github.com/aws/aws-sdk-js-v3/commit/abea090cb45feecf626d4abeffde999b774350a2))



# 3.974.19 (2026-06-08)
### Chores
* **scripts:** update pkg json linting ([#8082](https://github.com/aws/aws-sdk-js-v3/issues/8082)) ([86792c5](https://github.com/aws/aws-sdk-js-v3/commit/86792c5e3b9c0b697161a5a14ef119153d1c17f5))



# 3.974.18 (2026-06-05)
### Bug Fixes
* **core/httpAuthSchemes:** fix concurrent skew correction ([#8078](https://github.com/aws/aws-sdk-js-v3/issues/8078)) ([83e4892](https://github.com/aws/aws-sdk-js-v3/commit/83e48928b9f31c78c6c10adc2127d663837ddd2a))
### Chores
* update author URL in package.json ([#8080](https://github.com/aws/aws-sdk-js-v3/issues/8080)) ([9bd1a86](https://github.com/aws/aws-sdk-js-v3/commit/9bd1a86b9bec0f69c58dcfdda481c9e1797dd73f))



# 3.974.17 (2026-06-02)
### Bug Fixes
* **client-dynamodb:** dynamodb special retry config fixed to be merge-compatible with user-supplied retry config ([#8068](https://github.com/aws/aws-sdk-js-v3/issues/8068)) ([a569d9c](https://github.com/aws/aws-sdk-js-v3/commit/a569d9c425edae68ceb45331fffdff18f8710628))



# 3.974.16 (2026-06-01)
### Chores
* **codegen:** sync for adaptive retry fix, EAI_AGAIN transient error ([#8067](https://github.com/aws/aws-sdk-js-v3/issues/8067)) ([6b082a6](https://github.com/aws/aws-sdk-js-v3/commit/6b082a6526a0bb0ba213bb16b4c97a0b1134bc45))



# 3.974.15 (2026-05-27)
### Chores
* **codegen:** sync for cyclic file dependency fixes ([#8051](https://github.com/aws/aws-sdk-js-v3/issues/8051)) ([7ae617c](https://github.com/aws/aws-sdk-js-v3/commit/7ae617c43c11caf24ee171cb5f6eede64d5eeba7))



# 3.974.14 (2026-05-26)
### Chores
* **core:** update dependencies.



# 3.974.13 (2026-05-20)
### Chores
* **codegen:** update @smithy dependencies ([#8038](https://github.com/aws/aws-sdk-js-v3/issues/8038)) ([0d6242d](https://github.com/aws/aws-sdk-js-v3/commit/0d6242dc938f36ac77e337d39f577e8727f87926))



# 3.974.12 (2026-05-18)
### Bug Fixes
* **core/protocols:** make error namespace removal unconditional in JSON RPC ([#8031](https://github.com/aws/aws-sdk-js-v3/issues/8031)) ([7cee4f2](https://github.com/aws/aws-sdk-js-v3/commit/7cee4f2752226e76902ab933477122782472469c))



# 3.974.11 (2026-05-15)
### Chores
* **core/client:** consolidate packages into core/client ([#8010](https://github.com/aws/aws-sdk-js-v3/issues/8010)) ([832d9e7](https://github.com/aws/aws-sdk-js-v3/commit/832d9e769f5f564003189f0ae301f7717e7f6c07))
* **codegen:** sync for browser bundle fixes ([#8022](https://github.com/aws/aws-sdk-js-v3/issues/8022)) ([eabae7d](https://github.com/aws/aws-sdk-js-v3/commit/eabae7d848238fedb6336c2f2d13b81c6cd9d146))



# 3.974.10 (2026-05-14)
### Chores
* **core:** update dependencies.



# 3.974.9 (2026-05-13)
### Bug Fixes
* **core/protocols:** corrections for absolute and relative shape id lookup for errors ([#8001](https://github.com/aws/aws-sdk-js-v3/issues/8001)) ([c9921dc](https://github.com/aws/aws-sdk-js-v3/commit/c9921dcb70445adc22ecafad4164a4c83fc20dfd))
### Docs
* **core:** package consolidation plan ([#8002](https://github.com/aws/aws-sdk-js-v3/issues/8002)) ([51d1f8c](https://github.com/aws/aws-sdk-js-v3/commit/51d1f8cb1e9b98af735318954821396a23dfb339))
### Chores
* **build:** set compilation config module type to nodenext ([#8018](https://github.com/aws/aws-sdk-js-v3/issues/8018)) ([893d9e6](https://github.com/aws/aws-sdk-js-v3/commit/893d9e61bd48172967d814aea5522cabac103713))
* **core/util:** migrate minor utility functions to core ([#8007](https://github.com/aws/aws-sdk-js-v3/issues/8007)) ([6a0f061](https://github.com/aws/aws-sdk-js-v3/commit/6a0f061a158c5648fad5d7f12d7ccc0b59d21165))
* **codegen:** dependency version bump ([#8008](https://github.com/aws/aws-sdk-js-v3/issues/8008)) ([9ce20f6](https://github.com/aws/aws-sdk-js-v3/commit/9ce20f6d16352cd5747d9555e2b75e9462ea8ae9))
* **scripts:** add submodule variant api surface parity linting ([#8006](https://github.com/aws/aws-sdk-js-v3/issues/8006)) ([3361fb2](https://github.com/aws/aws-sdk-js-v3/commit/3361fb26a1fbe97fcad0e8be0c272ccf24470a64))
* update smithy/core imports ([#7979](https://github.com/aws/aws-sdk-js-v3/issues/7979)) ([acffbf9](https://github.com/aws/aws-sdk-js-v3/commit/acffbf906165501879a9e57b4f1b63deecbe63ea))



# 3.974.8 (2026-05-01)
### Chores
* **core/client:** emit warning for Node.js 20.x end-of-support ([#7973](https://github.com/aws/aws-sdk-js-v3/issues/7973)) ([0038376](https://github.com/aws/aws-sdk-js-v3/commit/0038376702ea628e56dfd4da0887271355c28661))



# 3.974.7 (2026-04-28)
### Chores
* **codegen:** sync for adaptive retry fixes ([#7970](https://github.com/aws/aws-sdk-js-v3/issues/7970)) ([3dfb72b](https://github.com/aws/aws-sdk-js-v3/commit/3dfb72b7359b53da18c209e9211b38a1229357ac))
* **xml-builder:** manual version bump for 3.972.21 release ([#7969](https://github.com/aws/aws-sdk-js-v3/issues/7969)) ([99bfb4b](https://github.com/aws/aws-sdk-js-v3/commit/99bfb4b8283bc45e803aee9a825115faaaf22fa5))



# 3.974.6 (2026-04-27)
### Chores
* **codegen:** sync for typed waiter-result values ([#7965](https://github.com/aws/aws-sdk-js-v3/issues/7965)) ([e9f8d8a](https://github.com/aws/aws-sdk-js-v3/commit/e9f8d8a9a00832fdcf2e7313a1994875f282147b))



# 3.974.5 (2026-04-23)
### Chores
* **codegen:** sync for http2 session closure, retry longpoll backoff, and fast-xml-parser version bump ([#7958](https://github.com/aws/aws-sdk-js-v3/issues/7958)) ([107aefc](https://github.com/aws/aws-sdk-js-v3/commit/107aefc4d41379a56836ade376f27eef23db8d43))



# 3.974.4 (2026-04-22)
### Bug Fixes
* **client-s3:** retry errors with 200 status code ([#7945](https://github.com/aws/aws-sdk-js-v3/issues/7945)) ([7d9d8d1](https://github.com/aws/aws-sdk-js-v3/commit/7d9d8d17c5d743f0c4ccf4bbe6f0c1d5b2264667))
* **client-sts:** override IDPCommunicationError to be retryable ([#7946](https://github.com/aws/aws-sdk-js-v3/issues/7946)) ([d75e129](https://github.com/aws/aws-sdk-js-v3/commit/d75e129a8c188d793e079d316815c2aa29902425))



# 3.974.3 (2026-04-20)
### Bug Fixes
* **lockfile:** update yarn.lock for util-retry resolution version ([#7944](https://github.com/aws/aws-sdk-js-v3/issues/7944)) ([f83dd48](https://github.com/aws/aws-sdk-js-v3/commit/f83dd4822559eca40d1fcd13bf330259c588bc28))
### Chores
* **core/client:** retry behavior control flag ([#7943](https://github.com/aws/aws-sdk-js-v3/issues/7943)) ([f8a0e2e](https://github.com/aws/aws-sdk-js-v3/commit/f8a0e2ebdeae1aeeb4bd9127fb0527c73b2176fa))
* **codegen:** sync for http2 session concurrency fixes ([#7942](https://github.com/aws/aws-sdk-js-v3/issues/7942)) ([273ad5b](https://github.com/aws/aws-sdk-js-v3/commit/273ad5be3adc5288e480655de1c5887a38540fe4))



# 3.974.2 (2026-04-19)
### Bug Fixes
* **core:** replace Object.entries with for-in loops in shape serde ([#7940](https://github.com/aws/aws-sdk-js-v3/issues/7940)) ([785e3b2](https://github.com/aws/aws-sdk-js-v3/commit/785e3b286aedcce993f889d20d8962e9f1b6189b))



# 3.974.1 (2026-04-17)
### Bug Fixes
* **core:** reduce object allocations in protocol serde ([#7939](https://github.com/aws/aws-sdk-js-v3/issues/7939)) ([d0c9af0](https://github.com/aws/aws-sdk-js-v3/commit/d0c9af067e32d5e745bf08be5d932ba5e07ba3f2))



# 3.974.0 (2026-04-16)
### Features
* **client-dynamodb:** performance improvements in JSON serialization ([#7933](https://github.com/aws/aws-sdk-js-v3/issues/7933)) ([c647598](https://github.com/aws/aws-sdk-js-v3/commit/c647598de8e496634a193ad26467808341d320e0))
### Chores
* upgrade smithy to 1.69.0 ([#7932](https://github.com/aws/aws-sdk-js-v3/issues/7932)) ([560d987](https://github.com/aws/aws-sdk-js-v3/commit/560d9878471409e943a80ac2979e7fc8c2fff834))



# 3.973.27 (2026-04-07)
### Chores
* **clients:** add AWS retry customizations for DynamoDB, SQS, SFN, SWF ([#7922](https://github.com/aws/aws-sdk-js-v3/issues/7922)) ([4d9c592](https://github.com/aws/aws-sdk-js-v3/commit/4d9c592830725c8dbbfa84299345d70fdc82a574))
* **codegen:** update for sparse types and retry 2.1 updates ([#7916](https://github.com/aws/aws-sdk-js-v3/issues/7916)) ([b19357a](https://github.com/aws/aws-sdk-js-v3/commit/b19357a7a6cac4cbe040a6ac429102cfbc378b1e))



# 3.973.26 (2026-03-30)
### Chores
* **codegen:** update smithy package versions ([#7903](https://github.com/aws/aws-sdk-js-v3/issues/7903)) ([c702a75](https://github.com/aws/aws-sdk-js-v3/commit/c702a7595037829166db776cffdfea785588d78a))



# 3.973.25 (2026-03-25)
### Docs
* **packages-internal:** readme updates for internal packages ([#7885](https://github.com/aws/aws-sdk-js-v3/issues/7885)) ([2da8b4c](https://github.com/aws/aws-sdk-js-v3/commit/2da8b4cd3ee660dcb14ca79d77cf942bd3405349))



# 3.973.24 (2026-03-23)
### Bug Fixes
* **core/protocols:** use composite error registry for error handling, revert default error message to "UnknownError" ([#7877](https://github.com/aws/aws-sdk-js-v3/issues/7877)) ([55f7726](https://github.com/aws/aws-sdk-js-v3/commit/55f7726977a2c87d58e7591ba22f6e77b1c55617))



# 3.973.23 (2026-03-20)
### Chores
* bump smithy versions ([414aa0d](https://github.com/aws/aws-sdk-js-v3/commit/414aa0d1c8ded23c68c6652e494078eae6a3a1d9))



# 3.973.22 (2026-03-18)
### Bug Fixes
* **xml-builder:** configure maxTotalExpansions on fast-xml-parser ([#7868](https://github.com/aws/aws-sdk-js-v3/issues/7868)) ([2ad1477](https://github.com/aws/aws-sdk-js-v3/commit/2ad14770e35ed1eed1918657ae7670dffcf980a0))



# 3.973.21 (2026-03-18)
### Chores
* **codegen:** smithy-aws-typescript-codegen 0.47.0 ([#7854](https://github.com/aws/aws-sdk-js-v3/issues/7854)) ([950b0c2](https://github.com/aws/aws-sdk-js-v3/commit/950b0c289001862971810817e57c2adab6313140))



# 3.973.20 (2026-03-13)
### Chores
* **codegen:** sync for retry strategy lifecycle fix ([#7842](https://github.com/aws/aws-sdk-js-v3/issues/7842)) ([7bf8888](https://github.com/aws/aws-sdk-js-v3/commit/7bf8888b2423d2342ea2b689532e526715ec1d50))



# 3.973.19 (2026-03-09)
### Tests
* **snapshot-testing:** implement response snapshots ([#7803](https://github.com/aws/aws-sdk-js-v3/issues/7803)) ([2b96330](https://github.com/aws/aws-sdk-js-v3/commit/2b96330d9048ca3df807a4775da859f76d041554))



# 3.973.18 (2026-03-05)
### Chores
* bump '@smithy/*' dependencies ([#7822](https://github.com/aws/aws-sdk-js-v3/issues/7822)) ([8ddd544](https://github.com/aws/aws-sdk-js-v3/commit/8ddd54420b62212cf3d797050e924efba1fada28))
* set downlevel types to be used in typescript@'<4.5' ([#7817](https://github.com/aws/aws-sdk-js-v3/issues/7817)) ([03dad66](https://github.com/aws/aws-sdk-js-v3/commit/03dad66b98363f09d1f0984b670be110caea8f62))
### Tests
* **clients:** run client feature tests in browser mode too ([#7808](https://github.com/aws/aws-sdk-js-v3/issues/7808)) ([37f1adc](https://github.com/aws/aws-sdk-js-v3/commit/37f1adc72295176f8d844f5eaa13b427e27b28d6))



# 3.973.17 (2026-03-03)



# 3.973.16 (2026-03-03)
### Chores
* **codegen:** upgrade smithy 1.68.0 ([#7806](https://github.com/aws/aws-sdk-js-v3/issues/7806)) ([ab9e775](https://github.com/aws/aws-sdk-js-v3/commit/ab9e775920c7900a2759c22385091aa88eb6ee15))



# 3.973.15 (2026-02-25)
### Chores
* **packages:** reapply eslint rules ([#7789](https://github.com/aws/aws-sdk-js-v3/issues/7789)) ([ab81c73](https://github.com/aws/aws-sdk-js-v3/commit/ab81c738436db219e5163ccaab953805776b33d6))



# 3.973.14 (2026-02-24)
### Chores
* **codegen:** sync for checksum algorithm extensions ([#7781](https://github.com/aws/aws-sdk-js-v3/issues/7781)) ([ae4f994](https://github.com/aws/aws-sdk-js-v3/commit/ae4f994f679b8814d2ce6ba121fd1ffa38df9a99))



# 3.973.13 (2026-02-23)
### Chores
* **codegen:** sync for checksum stream backpressure ([#7776](https://github.com/aws/aws-sdk-js-v3/issues/7776)) ([14fc571](https://github.com/aws/aws-sdk-js-v3/commit/14fc57173714be0bca229b541db383219620afd8))



# 3.973.12 (2026-02-22)
### Bug Fixes
* **core:** handle empty error response body in AwsQuery protocol deserialization ([#7766](https://github.com/aws/aws-sdk-js-v3/issues/7766)) ([7d97314](https://github.com/aws/aws-sdk-js-v3/commit/7d973147197feb4321014df284a184d5d5667222))
* **protocols:** handle missing error.Error in queryCompat mode  ([#7758](https://github.com/aws/aws-sdk-js-v3/issues/7758)) ([15a27f9](https://github.com/aws/aws-sdk-js-v3/commit/15a27f99b8dadd6de7694cb82222403ac573856a))



# 3.973.11 (2026-02-17)
### Chores
* **codegen:** fix undefined http binding top level members ([#7741](https://github.com/aws/aws-sdk-js-v3/issues/7741)) ([4b02642](https://github.com/aws/aws-sdk-js-v3/commit/4b0264205571fb92738e0304838377aa8d98394c))



# 3.973.10 (2026-02-12)
### Tests
* **client-ec2:** additional integ tests for ec2 ([#7736](https://github.com/aws/aws-sdk-js-v3/issues/7736)) ([fcd1430](https://github.com/aws/aws-sdk-js-v3/commit/fcd1430a1a6de0c4f2e32366f4fa2746ba856c55))



# 3.973.9 (2026-02-11)
### Bug Fixes
* **client-ec2:** fix ec2QueryName serialization ([#7734](https://github.com/aws/aws-sdk-js-v3/issues/7734)) ([05e3a62](https://github.com/aws/aws-sdk-js-v3/commit/05e3a621a6d8d49a4d027638987326d9c850dbf3))



# 3.973.8 (2026-02-10)
### Chores
* **codegen:** update for compositeErrorRegistries ([#7728](https://github.com/aws/aws-sdk-js-v3/issues/7728)) ([d20ea16](https://github.com/aws/aws-sdk-js-v3/commit/d20ea16f8069517b7dc02c62f39afea11423f061))



# 3.973.7 (2026-02-06)
### Chores
* **codegen:** generate caret versions for aws-sdk dependencies ([#7714](https://github.com/aws/aws-sdk-js-v3/issues/7714)) ([5682d09](https://github.com/aws/aws-sdk-js-v3/commit/5682d095dd5d38f16b40296da0497a93f1ffbec3))



# 3.973.6 (2026-02-03)
### Chores
* **core:** update dependencies.



# 3.973.5 (2026-01-30)
### Chores
* use yarn workspace versioning for monorepo packages ([#7693](https://github.com/aws/aws-sdk-js-v3/issues/7693)) ([b951130](https://github.com/aws/aws-sdk-js-v3/commit/b951130e92a694d06656632ec6ccc940cbd8fb3f))



# 3.973.4 (2026-01-27)
### Chores
* **codegen:** update for aggregated paginators and waiters ([#7685](https://github.com/aws/aws-sdk-js-v3/issues/7685)) ([024c073](https://github.com/aws/aws-sdk-js-v3/commit/024c073179273a46703ed5bf371006fc48e6ebee))



# 3.973.3 (2026-01-27)



# 3.973.2 (2026-01-25)
### Chores
* **packages-internal:** update metadata url paths ([#7679](https://github.com/aws/aws-sdk-js-v3/issues/7679)) ([c3a351c](https://github.com/aws/aws-sdk-js-v3/commit/c3a351c1fdbb8e8124ddadfd07a2d29f88ec47f1))



# 3.973.1 (2026-01-23)
### Chores
* **codegen:** upgrade smithy to 1.66.0 ([#7678](https://github.com/aws/aws-sdk-js-v3/issues/7678)) ([784b9f3](https://github.com/aws/aws-sdk-js-v3/commit/784b9f3d2907de5396cd42621028ef9c7f37402d))



# 3.973.0 (2026-01-21)
### Features
* **packages:** support open version ranges for internal packages - move core & types ([#7674](https://github.com/aws/aws-sdk-js-v3/issues/7674)) ([a3cdc64](https://github.com/aws/aws-sdk-js-v3/commit/a3cdc641fc5aeaf50e5689f64109d4187cc0ad63))



# [3.972.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.971.0...v3.972.0) (2026-01-20)

**Note:** Version bump only for package @aws-sdk/core





# [3.970.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.969.0...v3.970.0) (2026-01-15)


### Bug Fixes

* **core/protocols:** custom behavior for __type in structure ([#7661](https://github.com/aws/aws-sdk-js-v3/issues/7661)) ([22c3a67](https://github.com/aws/aws-sdk-js-v3/commit/22c3a671c5ee2fcbbe209469aeeb7bf5d343b573))





# [3.969.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.968.0...v3.969.0) (2026-01-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.968.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.967.0...v3.968.0) (2026-01-13)

**Note:** Version bump only for package @aws-sdk/core





# [3.967.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.966.0...v3.967.0) (2026-01-12)

**Note:** Version bump only for package @aws-sdk/core





# [3.966.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.965.0...v3.966.0) (2026-01-09)

**Note:** Version bump only for package @aws-sdk/core





# [3.965.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.964.0...v3.965.0) (2026-01-07)

**Note:** Version bump only for package @aws-sdk/core





# [3.964.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.963.0...v3.964.0) (2026-01-06)


### Bug Fixes

* **core:** make CREDENTIALS_CODE mutually exclusive with other credential sources ([#7615](https://github.com/aws/aws-sdk-js-v3/issues/7615)) ([05e017e](https://github.com/aws/aws-sdk-js-v3/commit/05e017ef8879b33a3fbe8a27df7a5b662831178d))





# [3.957.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.956.0...v3.957.0) (2025-12-22)

**Note:** Version bump only for package @aws-sdk/core





# [3.956.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.955.0...v3.956.0) (2025-12-19)


### Bug Fixes

* **core/protocols:** $unknown union member support ([#7593](https://github.com/aws/aws-sdk-js-v3/issues/7593)) ([596fc40](https://github.com/aws/aws-sdk-js-v3/commit/596fc405be9f9d1748fea3ded85f9d203003666f))





# [3.954.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.953.0...v3.954.0) (2025-12-17)

**Note:** Version bump only for package @aws-sdk/core





# [3.953.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.952.0...v3.953.0) (2025-12-16)


### Features

* **clients:** allow protocol selection by class constructor ([#7568](https://github.com/aws/aws-sdk-js-v3/issues/7568)) ([5c5fd2e](https://github.com/aws/aws-sdk-js-v3/commit/5c5fd2e627109cbcdb40ecf0947a5b638d517101))





# [3.947.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.946.0...v3.947.0) (2025-12-08)

**Note:** Version bump only for package @aws-sdk/core





# [3.946.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.945.0...v3.946.0) (2025-12-05)


### Bug Fixes

* **core/protocols:** awsQueryCompatibility error structuring ([#7541](https://github.com/aws/aws-sdk-js-v3/issues/7541)) ([ab68395](https://github.com/aws/aws-sdk-js-v3/commit/ab6839561b259612ec9524938277804f59d3048f))
* **core/protocols:** conditionally append xml declaration ([#7551](https://github.com/aws/aws-sdk-js-v3/issues/7551)) ([f9245de](https://github.com/aws/aws-sdk-js-v3/commit/f9245def44697ffb3b64d55c6e1e58ef9edd7ef4))





# [3.943.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.942.0...v3.943.0) (2025-12-02)

**Note:** Version bump only for package @aws-sdk/core





# [3.940.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.939.0...v3.940.0) (2025-11-25)


### Bug Fixes

* **core/protocols:** performance improvements for shape serde traversal ([#7523](https://github.com/aws/aws-sdk-js-v3/issues/7523)) ([b20a25e](https://github.com/aws/aws-sdk-js-v3/commit/b20a25eab019b6795afc2db74f87be12e1c22bf9))





# [3.936.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.935.0...v3.936.0) (2025-11-19)

**Note:** Version bump only for package @aws-sdk/core





# [3.935.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.934.0...v3.935.0) (2025-11-19)

**Note:** Version bump only for package @aws-sdk/core





# [3.934.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.933.0...v3.934.0) (2025-11-18)

**Note:** Version bump only for package @aws-sdk/core





# [3.932.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.931.0...v3.932.0) (2025-11-14)


### Bug Fixes

* **core/protocols:** decorate service exceptions with unmodeled fields ([#7504](https://github.com/aws/aws-sdk-js-v3/issues/7504)) ([6de803d](https://github.com/aws/aws-sdk-js-v3/commit/6de803d7a3ed4832b557d334b7eadedd7ca651fa))





# [3.931.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.930.0...v3.931.0) (2025-11-13)


### Bug Fixes

* **core/protocols:** rest-json default request body conditions ([#7501](https://github.com/aws/aws-sdk-js-v3/issues/7501)) ([37e8b0d](https://github.com/aws/aws-sdk-js-v3/commit/37e8b0dd2147d5579e4dc5e5a47ea03f70bd16bf))





# [3.930.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.929.0...v3.930.0) (2025-11-12)

**Note:** Version bump only for package @aws-sdk/core





# [3.928.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.927.0...v3.928.0) (2025-11-10)

**Note:** Version bump only for package @aws-sdk/core





# [3.927.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.926.0...v3.927.0) (2025-11-07)

**Note:** Version bump only for package @aws-sdk/core





# [3.926.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.925.0...v3.926.0) (2025-11-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.922.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.921.0...v3.922.0) (2025-10-31)

**Note:** Version bump only for package @aws-sdk/core





# [3.921.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.920.0...v3.921.0) (2025-10-30)

**Note:** Version bump only for package @aws-sdk/core





# [3.920.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.919.0...v3.920.0) (2025-10-29)

**Note:** Version bump only for package @aws-sdk/core





# [3.916.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.915.0...v3.916.0) (2025-10-23)

**Note:** Version bump only for package @aws-sdk/core





# [3.914.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.913.0...v3.914.0) (2025-10-21)

**Note:** Version bump only for package @aws-sdk/core





# [3.911.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.910.0...v3.911.0) (2025-10-15)

**Note:** Version bump only for package @aws-sdk/core





# [3.910.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.909.0...v3.910.0) (2025-10-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.908.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.907.0...v3.908.0) (2025-10-10)

**Note:** Version bump only for package @aws-sdk/core





# [3.907.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.906.0...v3.907.0) (2025-10-09)

**Note:** Version bump only for package @aws-sdk/core





# [3.906.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.905.0...v3.906.0) (2025-10-08)

**Note:** Version bump only for package @aws-sdk/core





# [3.901.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.900.0...v3.901.0) (2025-10-01)

**Note:** Version bump only for package @aws-sdk/core





# [3.899.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.898.0...v3.899.0) (2025-09-29)

**Note:** Version bump only for package @aws-sdk/core





# [3.896.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.895.0...v3.896.0) (2025-09-24)

**Note:** Version bump only for package @aws-sdk/core





# [3.894.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.893.0...v3.894.0) (2025-09-22)


### Features

* **xml-builder:** use DOMParser for browser XML parsing ([#7347](https://github.com/aws/aws-sdk-js-v3/issues/7347)) ([af40250](https://github.com/aws/aws-sdk-js-v3/commit/af4025005e5c251d64b5cf3840d24e48d7ae1d91))





# [3.893.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.892.0...v3.893.0) (2025-09-19)

**Note:** Version bump only for package @aws-sdk/core





# [3.890.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.889.0...v3.890.0) (2025-09-16)

**Note:** Version bump only for package @aws-sdk/core





# [3.888.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.887.0...v3.888.0) (2025-09-12)

**Note:** Version bump only for package @aws-sdk/core





# [3.887.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.886.0...v3.887.0) (2025-09-11)

**Note:** Version bump only for package @aws-sdk/core





# [3.883.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.882.0...v3.883.0) (2025-09-05)

**Note:** Version bump only for package @aws-sdk/core





# [3.882.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.881.0...v3.882.0) (2025-09-04)

**Note:** Version bump only for package @aws-sdk/core





# [3.879.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.878.0...v3.879.0) (2025-08-29)

**Note:** Version bump only for package @aws-sdk/core





# [3.876.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.875.0...v3.876.0) (2025-08-26)

**Note:** Version bump only for package @aws-sdk/core





# [3.873.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.872.0...v3.873.0) (2025-08-21)

**Note:** Version bump only for package @aws-sdk/core





# [3.864.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.863.0...v3.864.0) (2025-08-08)

**Note:** Version bump only for package @aws-sdk/core





# [3.863.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.862.0...v3.863.0) (2025-08-07)

**Note:** Version bump only for package @aws-sdk/core





# [3.862.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.861.0...v3.862.0) (2025-08-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.858.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.857.0...v3.858.0) (2025-07-31)

**Note:** Version bump only for package @aws-sdk/core





# [3.857.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.856.0...v3.857.0) (2025-07-30)

**Note:** Version bump only for package @aws-sdk/core





# [3.856.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.855.0...v3.856.0) (2025-07-29)

**Note:** Version bump only for package @aws-sdk/core





# [3.855.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.854.0...v3.855.0) (2025-07-28)

**Note:** Version bump only for package @aws-sdk/core





# [3.846.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.845.0...v3.846.0) (2025-07-16)

**Note:** Version bump only for package @aws-sdk/core





# [3.845.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.844.0...v3.845.0) (2025-07-15)


### Bug Fixes

* **clients:** upgrade @smithy/middleware-endpoint to fix file/env endpoint resolution ([#7206](https://github.com/aws/aws-sdk-js-v3/issues/7206)) ([37a6275](https://github.com/aws/aws-sdk-js-v3/commit/37a627510bc53ad0ce8d3ef10a2a5ec8ad195ee2))





# [3.844.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.843.0...v3.844.0) (2025-07-09)

**Note:** Version bump only for package @aws-sdk/core





# [3.840.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.839.0...v3.840.0) (2025-06-30)

**Note:** Version bump only for package @aws-sdk/core





# [3.839.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.838.0...v3.839.0) (2025-06-27)

**Note:** Version bump only for package @aws-sdk/core





# [3.835.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.834.0...v3.835.0) (2025-06-23)

**Note:** Version bump only for package @aws-sdk/core





# [3.826.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.825.0...v3.826.0) (2025-06-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.825.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.824.0...v3.825.0) (2025-06-05)

**Note:** Version bump only for package @aws-sdk/core





# [3.823.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.822.0...v3.823.0) (2025-06-03)


### Features

* **core/protocols:** runtime protocol classes ([#7110](https://github.com/aws/aws-sdk-js-v3/issues/7110)) ([9babfac](https://github.com/aws/aws-sdk-js-v3/commit/9babfac3ba220afd210dbf57775e268ce5ade3a7))





# [3.821.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.820.0...v3.821.0) (2025-05-30)

**Note:** Version bump only for package @aws-sdk/core





# [3.816.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.815.0...v3.816.0) (2025-05-22)

**Note:** Version bump only for package @aws-sdk/core





# [3.812.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.811.0...v3.812.0) (2025-05-16)


### Bug Fixes

* **core/protocols:** read error code case-insensitively ([#7085](https://github.com/aws/aws-sdk-js-v3/issues/7085)) ([c13a2a0](https://github.com/aws/aws-sdk-js-v3/commit/c13a2a07660ea42eb31374100042e64688005146))





# [3.810.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.809.0...v3.810.0) (2025-05-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.808.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.807.0...v3.808.0) (2025-05-12)

**Note:** Version bump only for package @aws-sdk/core





# [3.806.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.805.0...v3.806.0) (2025-05-08)

**Note:** Version bump only for package @aws-sdk/core





# [3.804.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.803.0...v3.804.0) (2025-05-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.799.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.798.0...v3.799.0) (2025-04-29)

**Note:** Version bump only for package @aws-sdk/core





# [3.798.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.797.0...v3.798.0) (2025-04-28)

**Note:** Version bump only for package @aws-sdk/core





# [3.796.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.795.0...v3.796.0) (2025-04-24)

**Note:** Version bump only for package @aws-sdk/core





# [3.775.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.774.0...v3.775.0) (2025-03-25)


### Bug Fixes

* **core/httpAuthSchemes:** allow extensions to set signer credentials ([#6971](https://github.com/aws/aws-sdk-js-v3/issues/6971)) ([8b6fe4c](https://github.com/aws/aws-sdk-js-v3/commit/8b6fe4c36a144cf7304f11d173aa062d81b6a10b))
* **packages:** maintain singleton config object ([#6959](https://github.com/aws/aws-sdk-js-v3/issues/6959)) ([6034850](https://github.com/aws/aws-sdk-js-v3/commit/6034850a01036d4c4190c92d714aac6a0cbcf917))





# [3.774.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.773.0...v3.774.0) (2025-03-24)


### Bug Fixes

* pass through credentials parameters when wrapping the provider ([#6961](https://github.com/aws/aws-sdk-js-v3/issues/6961)) ([3f9fdc0](https://github.com/aws/aws-sdk-js-v3/commit/3f9fdc07a6201b8d2e3e3dff4415981e5417d7be))





# [3.758.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.757.0...v3.758.0) (2025-02-27)

**Note:** Version bump only for package @aws-sdk/core





# [3.750.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.749.0...v3.750.0) (2025-02-17)

**Note:** Version bump only for package @aws-sdk/core





# [3.749.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.748.0...v3.749.0) (2025-02-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.744.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.743.0...v3.744.0) (2025-02-07)

**Note:** Version bump only for package @aws-sdk/core





# [3.734.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.733.0...v3.734.0) (2025-01-23)

**Note:** Version bump only for package @aws-sdk/core





# [3.731.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.730.0...v3.731.0) (2025-01-17)

**Note:** Version bump only for package @aws-sdk/core





# [3.730.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.729.0...v3.730.0) (2025-01-16)


### Bug Fixes

* **nested-clients:** create nested clients for internal use ([#6791](https://github.com/aws/aws-sdk-js-v3/issues/6791)) ([5c53685](https://github.com/aws/aws-sdk-js-v3/commit/5c5368554d13a3b798a72c53e30cd3d897621135))





# [3.723.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.722.0...v3.723.0) (2025-01-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.716.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.715.0...v3.716.0) (2024-12-19)

**Note:** Version bump only for package @aws-sdk/core





# [3.714.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.713.0...v3.714.0) (2024-12-17)

**Note:** Version bump only for package @aws-sdk/core





# [3.713.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.712.0...v3.713.0) (2024-12-16)


### Features

* **credential-providers:** make credential providers aware of caller client region ([#6726](https://github.com/aws/aws-sdk-js-v3/issues/6726)) ([a65995f](https://github.com/aws/aws-sdk-js-v3/commit/a65995fd23de4a96b737b10398f9855795283a89))





# [3.709.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.708.0...v3.709.0) (2024-12-10)

**Note:** Version bump only for package @aws-sdk/core





# [3.696.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.695.0...v3.696.0) (2024-11-19)

**Note:** Version bump only for package @aws-sdk/core





# [3.693.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.692.0...v3.693.0) (2024-11-15)

**Note:** Version bump only for package @aws-sdk/core





# [3.692.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.691.0...v3.692.0) (2024-11-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.691.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.690.0...v3.691.0) (2024-11-13)

**Note:** Version bump only for package @aws-sdk/core





# [3.686.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.685.0...v3.686.0) (2024-11-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.679.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.678.0...v3.679.0) (2024-10-24)

**Note:** Version bump only for package @aws-sdk/core





# [3.678.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.677.0...v3.678.0) (2024-10-23)

**Note:** Version bump only for package @aws-sdk/core





# [3.677.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.676.0...v3.677.0) (2024-10-22)

**Note:** Version bump only for package @aws-sdk/core





# [3.667.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.666.0...v3.667.0) (2024-10-08)

**Note:** Version bump only for package @aws-sdk/core





# [3.666.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.665.0...v3.666.0) (2024-10-07)

**Note:** Version bump only for package @aws-sdk/core





# [3.665.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.664.0...v3.665.0) (2024-10-04)


### Bug Fixes

* **codegen:** accIdEpMode config resolver generation plugin ([#6544](https://github.com/aws/aws-sdk-js-v3/issues/6544)) ([fc14586](https://github.com/aws/aws-sdk-js-v3/commit/fc14586ff129a8f3808111a2af1e17deafbb8d60))





# [3.664.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.663.0...v3.664.0) (2024-10-03)

**Note:** Version bump only for package @aws-sdk/core





# [3.662.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.661.0...v3.662.0) (2024-10-01)


### Bug Fixes

* **s3-request-presigner:** enable overriding hoistable headers ([#6535](https://github.com/aws/aws-sdk-js-v3/issues/6535)) ([3c2e59c](https://github.com/aws/aws-sdk-js-v3/commit/3c2e59cfddd753d1c9739332b9195ae5eadde4df))





## [3.658.1](https://github.com/aws/aws-sdk-js-v3/compare/v3.658.0...v3.658.1) (2024-09-25)


### Bug Fixes

* **clients:** allow empty string field values for headers ([#6511](https://github.com/aws/aws-sdk-js-v3/issues/6511)) ([1273ff3](https://github.com/aws/aws-sdk-js-v3/commit/1273ff317071749cfeb88caad9df7492256c03e2))





# [3.658.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.657.0...v3.658.0) (2024-09-24)


### Bug Fixes

* **core:** add compatibility types for submodules ([#6509](https://github.com/aws/aws-sdk-js-v3/issues/6509)) ([3a5d854](https://github.com/aws/aws-sdk-js-v3/commit/3a5d854a2069ef79900234fde1a1ecf246029c4b))





# [3.654.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.653.0...v3.654.0) (2024-09-18)

**Note:** Version bump only for package @aws-sdk/core





## [3.651.1](https://github.com/aws/aws-sdk-js-v3/compare/v3.651.0...v3.651.1) (2024-09-13)

**Note:** Version bump only for package @aws-sdk/core





# [3.649.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.648.0...v3.649.0) (2024-09-10)


### Features

* **endpoints:** codegen sync for request creation performance improvements ([#6449](https://github.com/aws/aws-sdk-js-v3/issues/6449)) ([c8e8f28](https://github.com/aws/aws-sdk-js-v3/commit/c8e8f28d0714c8165162e1411b5f740ba729a93a))





# [3.635.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.634.0...v3.635.0) (2024-08-20)


### Features

* **codegen:** add Smithy RPCv2 CBOR to list of protocols ([#6096](https://github.com/aws/aws-sdk-js-v3/issues/6096)) ([5154d4f](https://github.com/aws/aws-sdk-js-v3/commit/5154d4f19bc77a7bad075b35ce135d3b5f60ad1d))





# [3.629.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.628.0...v3.629.0) (2024-08-12)


### Bug Fixes

* **core/httpAuthSchemes:** default sigv4aSigningRegionSet to undefined ([#6375](https://github.com/aws/aws-sdk-js-v3/issues/6375)) ([8cccf59](https://github.com/aws/aws-sdk-js-v3/commit/8cccf59cdb2b033b76e9903c6d50d8d274f278d1))


### Features

* **core/httpAuthSchemes:** set configuration sources for sigv4a signingRegionSet ([#6368](https://github.com/aws/aws-sdk-js-v3/issues/6368)) ([03bb39f](https://github.com/aws/aws-sdk-js-v3/commit/03bb39fe253caad974494828ffeefddc9ffded78))





# [3.624.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.623.0...v3.624.0) (2024-08-05)

**Note:** Version bump only for package @aws-sdk/core





# [3.623.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.622.0...v3.623.0) (2024-08-02)

**Note:** Version bump only for package @aws-sdk/core





# [3.622.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.621.0...v3.622.0) (2024-08-01)

**Note:** Version bump only for package @aws-sdk/core





# [3.621.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.620.1...v3.621.0) (2024-07-30)


### Bug Fixes

* package.json `homepage` links to use the `main` branch ([#6336](https://github.com/aws/aws-sdk-js-v3/issues/6336)) ([e332230](https://github.com/aws/aws-sdk-js-v3/commit/e33223023c48451533cc0bd8dbe3dd2c62e12317))





## [3.620.1](https://github.com/aws/aws-sdk-js-v3/compare/v3.620.0...v3.620.1) (2024-07-29)

**Note:** Version bump only for package @aws-sdk/core





# [3.620.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.619.0...v3.620.0) (2024-07-25)

**Note:** Version bump only for package @aws-sdk/core





# [3.616.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.615.0...v3.616.0) (2024-07-18)

**Note:** Version bump only for package @aws-sdk/core





# [3.614.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.613.0...v3.614.0) (2024-07-10)

**Note:** Version bump only for package @aws-sdk/core





# [3.609.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.608.0...v3.609.0) (2024-07-02)

**Note:** Version bump only for package @aws-sdk/core





# [3.598.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.597.0...v3.598.0) (2024-06-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.592.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.591.0...v3.592.0) (2024-06-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.588.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.587.0...v3.588.0) (2024-05-31)


### Bug Fixes

* **core:** set module exports field for bundlers ([#6149](https://github.com/aws/aws-sdk-js-v3/issues/6149)) ([da60fe0](https://github.com/aws/aws-sdk-js-v3/commit/da60fe0b96b13b8af9eb906655eac656f81af183))





# [3.587.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.586.0...v3.587.0) (2024-05-30)

**Note:** Version bump only for package @aws-sdk/core





# [3.582.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.581.0...v3.582.0) (2024-05-22)

**Note:** Version bump only for package @aws-sdk/core





# [3.576.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.575.0...v3.576.0) (2024-05-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.575.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.574.0...v3.575.0) (2024-05-13)

**Note:** Version bump only for package @aws-sdk/core





# [3.572.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.571.0...v3.572.0) (2024-05-08)

**Note:** Version bump only for package @aws-sdk/core





# [3.567.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.566.0...v3.567.0) (2024-05-01)


### Features

* end support for Node.js 14.x ([#6034](https://github.com/aws/aws-sdk-js-v3/issues/6034)) ([d196411](https://github.com/aws/aws-sdk-js-v3/commit/d19641119f07d62c29f12348f448cd834d841533))





# [3.556.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.555.0...v3.556.0) (2024-04-16)

**Note:** Version bump only for package @aws-sdk/core





# [3.554.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.553.0...v3.554.0) (2024-04-11)


### Features

* **core:** validate XML during deserialization ([#5991](https://github.com/aws/aws-sdk-js-v3/issues/5991)) ([50002cf](https://github.com/aws/aws-sdk-js-v3/commit/50002cf02856165ebadecd0ebd975ac7358ec331))





# [3.552.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.551.0...v3.552.0) (2024-04-09)

**Note:** Version bump only for package @aws-sdk/core





# [3.549.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.548.0...v3.549.0) (2024-04-04)

**Note:** Version bump only for package @aws-sdk/core





# [3.535.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.534.0...v3.535.0) (2024-03-15)

**Note:** Version bump only for package @aws-sdk/core





# [3.533.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.532.0...v3.533.0) (2024-03-13)

**Note:** Version bump only for package @aws-sdk/core





## [3.529.1](https://github.com/aws/aws-sdk-js-v3/compare/v3.529.0...v3.529.1) (2024-03-08)


### Bug Fixes

* **core:** add missing fast-xml-parser dependency ([#5869](https://github.com/aws/aws-sdk-js-v3/issues/5869)) ([96c375c](https://github.com/aws/aws-sdk-js-v3/commit/96c375cb36c838c76b5384f96d79ad47d9091ee7))





# [3.529.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.528.0...v3.529.0) (2024-03-07)

**Note:** Version bump only for package @aws-sdk/core





# [3.525.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.524.0...v3.525.0) (2024-02-29)

**Note:** Version bump only for package @aws-sdk/core





# [3.523.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.522.0...v3.523.0) (2024-02-27)


### Bug Fixes

* **core:** add error metadata indicating clock skew correction ([#5830](https://github.com/aws/aws-sdk-js-v3/issues/5830)) ([46e5e8d](https://github.com/aws/aws-sdk-js-v3/commit/46e5e8daa0b13208f149bbd0b54857498558e152))





# [3.521.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.520.0...v3.521.0) (2024-02-23)


### Features

* requestHandler ctor param pass-through ([#5820](https://github.com/aws/aws-sdk-js-v3/issues/5820)) ([9fec71d](https://github.com/aws/aws-sdk-js-v3/commit/9fec71d1933cd8e3db118c164bca16edc2305532))





# [3.513.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.512.0...v3.513.0) (2024-02-13)


### Features

* **experimentalIdentityAndAuth:** release phase for services without customizations ([#5787](https://github.com/aws/aws-sdk-js-v3/issues/5787)) ([4004ff6](https://github.com/aws/aws-sdk-js-v3/commit/4004ff68a8ad20f6e60e8fab1f8952928f92f4b7))





# [3.511.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.510.0...v3.511.0) (2024-02-09)


### Bug Fixes

* **credential-provider-node:** pass client region to inner credential client region ([#5758](https://github.com/aws/aws-sdk-js-v3/issues/5758)) ([8c0b29e](https://github.com/aws/aws-sdk-js-v3/commit/8c0b29eabfe0ce8dbd2cbdcfb8b0a31b003bc3f2))





# [3.496.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.495.0...v3.496.0) (2024-01-19)


### Bug Fixes

* get full list of exports for esm compat in dist-cjs ([#5694](https://github.com/aws/aws-sdk-js-v3/issues/5694)) ([5d26da6](https://github.com/aws/aws-sdk-js-v3/commit/5d26da6d07b593ae286ca674fb3cbff7c833cbb0))





# [3.495.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.494.0...v3.495.0) (2024-01-18)


### Features

* use bundled dist-cjs build ([#5687](https://github.com/aws/aws-sdk-js-v3/issues/5687)) ([5f79e22](https://github.com/aws/aws-sdk-js-v3/commit/5f79e225e32f0b2ed5b432ae4e4108663eb0acfb))





# [3.490.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.489.0...v3.490.0) (2024-01-11)


### Bug Fixes

* **experimentalIdentityAndAuth:** rename `AWSSDKSigV4` to `AwsSdkSigV4` ([#5667](https://github.com/aws/aws-sdk-js-v3/issues/5667)) ([9c3e91a](https://github.com/aws/aws-sdk-js-v3/commit/9c3e91aeb155cad42ce56cc116aa71bc8f2457c9))





# [3.485.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.484.0...v3.485.0) (2024-01-03)


### Features

* **credential-providers:** add credentialScope field ([#5606](https://github.com/aws/aws-sdk-js-v3/issues/5606)) ([04c1459](https://github.com/aws/aws-sdk-js-v3/commit/04c14592898ac63ed87d47f2a53320ccaa991083))





# [3.481.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.480.0...v3.481.0) (2023-12-26)


### Features

* codegen for command class builder ([#5604](https://github.com/aws/aws-sdk-js-v3/issues/5604)) ([4835de4](https://github.com/aws/aws-sdk-js-v3/commit/4835de4ebb8f302ae1e838ac1efaf5f12384910d))





# [3.477.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.476.0...v3.477.0) (2023-12-19)


### Features

* xml codegen reduction ([#5566](https://github.com/aws/aws-sdk-js-v3/issues/5566)) ([3ed7c81](https://github.com/aws/aws-sdk-js-v3/commit/3ed7c81f9191182826de7645078cc6ed1d2ee959))





# [3.476.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.475.0...v3.476.0) (2023-12-18)


### Bug Fixes

* **core:** wrap `credentialDefaultProvider` with `normalizeProvider` ([#5592](https://github.com/aws/aws-sdk-js-v3/issues/5592)) ([9faa8ad](https://github.com/aws/aws-sdk-js-v3/commit/9faa8ad8dfd3eeb642c7a237a72c8be745ab5ba4))





# [3.474.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.473.0...v3.474.0) (2023-12-14)


### Features

* **core:** add `experimentalIdentityAndAuth` AWS SDK SigV4 support ([#5586](https://github.com/aws/aws-sdk-js-v3/issues/5586)) ([9a97df5](https://github.com/aws/aws-sdk-js-v3/commit/9a97df5953e722ed4887bcb65a41c019f08a5cbb))





# [3.468.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.467.0...v3.468.0) (2023-12-06)

**Note:** Version bump only for package @aws-sdk/core





# [3.465.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.464.0...v3.465.0) (2023-12-01)

**Note:** Version bump only for package @aws-sdk/core





# [3.451.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.450.0...v3.451.0) (2023-11-14)

**Note:** Version bump only for package @aws-sdk/core





# [3.445.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.444.0...v3.445.0) (2023-11-07)


### Bug Fixes

* **core:** add tslib ([#5459](https://github.com/aws/aws-sdk-js-v3/issues/5459)) ([35a1aed](https://github.com/aws/aws-sdk-js-v3/commit/35a1aed1f0d2d6fb33c24232cb24268a1f8c1b05))





# [3.441.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.440.0...v3.441.0) (2023-11-01)

**Note:** Version bump only for package @aws-sdk/core





# [3.436.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.435.0...v3.436.0) (2023-10-25)

**Note:** Version bump only for package @aws-sdk/core





# [3.433.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.432.0...v3.433.0) (2023-10-20)


### Bug Fixes

* **codegen:** use partial record for enum keyed types ([#5391](https://github.com/aws/aws-sdk-js-v3/issues/5391)) ([70c2107](https://github.com/aws/aws-sdk-js-v3/commit/70c2107b970d035bfedb211278c88fdbfc2e5334))





# [3.431.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.430.0...v3.431.0) (2023-10-18)

**Note:** Version bump only for package @aws-sdk/core





# [3.430.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.429.0...v3.430.0) (2023-10-17)

**Note:** Version bump only for package @aws-sdk/core





# [3.429.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.428.0...v3.429.0) (2023-10-16)

**Note:** Version bump only for package @aws-sdk/core
