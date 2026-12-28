# Change Log



















# 3.0.11 (2026-12-28)
### Chores
* **codegen:** sync for paginator items, endpoint and schema performance, and date parsing fixes ([#8517](https://github.com/aws/aws-sdk-js-v3/issues/8517)) ([8d115d0](https://github.com/aws/aws-sdk-js-v3/commit/8d115d00e335f61c71d06e2a2ff57baf534489dd))



# 3.0.10 (2026-10-29)
### Chores
* **codegen:** sync to new smithy handler changes ([#8390](https://github.com/aws/aws-sdk-js-v3/issues/8390)) ([f393101](https://github.com/aws/aws-sdk-js-v3/commit/f393101c0e651bd0c9fda6ff24b7ede3b5e96869))



# 3.0.9 (2026-09-29)
### Tests
* **undici-http-handler:** temporarily skip e2e test ([#8320](https://github.com/aws/aws-sdk-js-v3/issues/8320)) ([2c59e39](https://github.com/aws/aws-sdk-js-v3/commit/2c59e39469a7c32c1aca8b82d908b8abc7a7a7e4))



# 3.0.8 (2026-09-24)
### Tests
* **undici-http-handler:** update bidi stream e2e test to nova-2-sonic model ([#8313](https://github.com/aws/aws-sdk-js-v3/issues/8313)) ([d9a37d9](https://github.com/aws/aws-sdk-js-v3/commit/d9a37d9d318f2ef7f5bcf6286bf3c7b475e4175b))



# 3.0.7 (2026-09-22)
### Chores
* **codegen:** sync for MetricsRecorder support and core error/retry fixes ([#8312](https://github.com/aws/aws-sdk-js-v3/issues/8312)) ([9a10476](https://github.com/aws/aws-sdk-js-v3/commit/9a104768684e8f22d4373fcc5d910711e62676d6))



# 3.0.6 (2026-09-18)
### Tests
* **undici-http-handler:** skip invokeModelWithBidirectionalStream test ([#8309](https://github.com/aws/aws-sdk-js-v3/issues/8309)) ([82637a1](https://github.com/aws/aws-sdk-js-v3/commit/82637a1c3d40b22a439f77fff3f16d0aa128a386))



# 3.0.5 (2026-08-14)
### Chores
* upgrade to typescript 7 ([#8264](https://github.com/aws/aws-sdk-js-v3/issues/8264)) ([ca81fbb](https://github.com/aws/aws-sdk-js-v3/commit/ca81fbb7398345aa31482dd7aa1971bccf278989))



# 3.0.4 (2026-08-11)
### Chores
* upgrade to typescript 6 ([#8257](https://github.com/aws/aws-sdk-js-v3/issues/8257)) ([edabd4a](https://github.com/aws/aws-sdk-js-v3/commit/edabd4a5228e259e9f3352cd47414069db755188))



# 3.0.3 (2026-07-29)
### Chores
* **codegen:** sync for CBOR v2 codec ([#8233](https://github.com/aws/aws-sdk-js-v3/issues/8233)) ([e40ebac](https://github.com/aws/aws-sdk-js-v3/commit/e40ebac154aa3b00115df867d7b59f0841ffc24f))



# 3.0.2 (2026-07-23)
### Chores
* **codegen:** sync for CBOR large map deser, event-streams exceptions, endpoints features, ChecksumStream fix ([#8218](https://github.com/aws/aws-sdk-js-v3/issues/8218)) ([bb564e5](https://github.com/aws/aws-sdk-js-v3/commit/bb564e5734205dc1ba99d5c33ce49918a538cb23))



# 3.0.1 (2026-07-15)
### Chores
* **codegen:** sync to use typesVersions entries for submodules ([#8195](https://github.com/aws/aws-sdk-js-v3/issues/8195)) ([d43e5bf](https://github.com/aws/aws-sdk-js-v3/commit/d43e5bfc231fee6cbcf6024b6ed6b69e3864068c))



# 3.0.0 (2026-07-08)
### Features
* **undici-http-handler:** bump version to 3.0.0 ([#8168](https://github.com/aws/aws-sdk-js-v3/issues/8168)) ([6c243a1](https://github.com/aws/aws-sdk-js-v3/commit/6c243a15d8e0b059098d547a7b48311d9e43e352))
### Chores
* **codegen:** sync for isolatedModules tsconfig and server metrics recorder ([#8174](https://github.com/aws/aws-sdk-js-v3/issues/8174)) ([f8b4987](https://github.com/aws/aws-sdk-js-v3/commit/f8b4987c1d5b52966d536b36200496ea490327b1))
* use isolatedModules for types ([#8164](https://github.com/aws/aws-sdk-js-v3/issues/8164)) ([f274899](https://github.com/aws/aws-sdk-js-v3/commit/f274899d4ecfef189ed7f9b4d5d02c450e11d84d))
* **deps:** bump versions which are not code generated ([#8171](https://github.com/aws/aws-sdk-js-v3/issues/8171)) ([7279203](https://github.com/aws/aws-sdk-js-v3/commit/7279203b7999a06408044f7c06021d6355b28ca9))



# 2.1.4 (2026-07-01)
### Chores
* **codegen:** sync for thinner command classes, endpoint parameter type fix ([#8136](https://github.com/aws/aws-sdk-js-v3/issues/8136)) ([c39b676](https://github.com/aws/aws-sdk-js-v3/commit/c39b6765a3b49a48a9e2f4000cc6e97e82f4ae2e))



# 2.1.3 (2026-06-30)
### Chores
* **codegen:** sync for internal checksum impls and IMDSv2 region fallback ([#8134](https://github.com/aws/aws-sdk-js-v3/issues/8134)) ([c4b42a4](https://github.com/aws/aws-sdk-js-v3/commit/c4b42a44f7f9b7eaa329fcd2c4961bec6334f111))



# 2.1.2 (2026-06-29)
### Chores
* **codegen:** sync for checksum impls, hostLabel validation ([#8127](https://github.com/aws/aws-sdk-js-v3/issues/8127)) ([aa94fa0](https://github.com/aws/aws-sdk-js-v3/commit/aa94fa0469fa7e0933a4b36b4e6329fa88ee33ab))
* **codegen:** sync for CBOR serde performance and retry fixes ([#8125](https://github.com/aws/aws-sdk-js-v3/issues/8125)) ([b6d6a75](https://github.com/aws/aws-sdk-js-v3/commit/b6d6a759f15f2c36745fb85905a90533998cae0e))



# 2.1.1 (2026-06-13)
### Chores
* **scripts:** tuning the build graph ([#8095](https://github.com/aws/aws-sdk-js-v3/issues/8095)) ([67981c5](https://github.com/aws/aws-sdk-js-v3/commit/67981c5a65d6dd797a065df034a8d0fcdaa9b7bd))



# 2.1.0 (2026-06-10)
### Features
* **undici-http-handler:** re-export '@smithy/undici-http-handler' ([#8093](https://github.com/aws/aws-sdk-js-v3/issues/8093)) ([7a1992b](https://github.com/aws/aws-sdk-js-v3/commit/7a1992b089765dbe035fbcd15822af7f6a898523))


