# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

























































# 3.996.56 (2026-12-30)
### Bug Fixes
* **clients:** fix interaction between authSchemePreference config, sigv4a, and signingRegionSet config ([#8526](https://github.com/aws/aws-sdk-js-v3/issues/8526)) ([384b611](https://github.com/aws/aws-sdk-js-v3/commit/384b6117f2b034e11676b7a2952da8960afa1c30))



# 3.996.55 (2026-12-29)
### Chores
* **core/protocols:** sigv4 and xml codec performance improvements ([#8511](https://github.com/aws/aws-sdk-js-v3/issues/8511)) ([68f7e2e](https://github.com/aws/aws-sdk-js-v3/commit/68f7e2e5f707deb5567f48d0139735beba0cd491))



# 3.996.54 (2026-12-28)
### Chores
* **codegen:** sync for paginator items, endpoint and schema performance, and date parsing fixes ([#8517](https://github.com/aws/aws-sdk-js-v3/issues/8517)) ([8d115d0](https://github.com/aws/aws-sdk-js-v3/commit/8d115d00e335f61c71d06e2a2ff57baf534489dd))



# 3.996.53 (2026-12-04)
### Chores
* **codegen:** sync for credential invalidation retry and imds ([#8459](https://github.com/aws/aws-sdk-js-v3/issues/8459)) ([4230a51](https://github.com/aws/aws-sdk-js-v3/commit/4230a51b8e438c0d04fae83a17853311031d2843))



# 3.996.52 (2026-11-08)
### Chores
* **codegen:** Upgrade to Smithy 1.74.1 ([#8407](https://github.com/aws/aws-sdk-js-v3/issues/8407)) ([bb818ca](https://github.com/aws/aws-sdk-js-v3/commit/bb818ca944e735d449b6f061141b91d92290f161))



# 3.996.51 (2026-10-29)
### Chores
* **codegen:** sync to new smithy handler changes ([#8390](https://github.com/aws/aws-sdk-js-v3/issues/8390)) ([f393101](https://github.com/aws/aws-sdk-js-v3/commit/f393101c0e651bd0c9fda6ff24b7ede3b5e96869))



# 3.996.50 (2026-10-28)
### Chores
* readability, require braces for control flow ([#8389](https://github.com/aws/aws-sdk-js-v3/issues/8389)) ([2a16014](https://github.com/aws/aws-sdk-js-v3/commit/2a160140cbf5822f1a33bf93145d288ecf734597))



# 3.996.49 (2026-10-21)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.48 (2026-10-08)
### Chores
* **codegen:** sync for endpoint cache fix and pre-schema error fallback ([#8341](https://github.com/aws/aws-sdk-js-v3/issues/8341)) ([5773a75](https://github.com/aws/aws-sdk-js-v3/commit/5773a7515472dbdf2760c61e4a462b71800c50e7))



# 3.996.47 (2026-09-22)
### Chores
* **codegen:** sync for MetricsRecorder support and core error/retry fixes ([#8312](https://github.com/aws/aws-sdk-js-v3/issues/8312)) ([9a10476](https://github.com/aws/aws-sdk-js-v3/commit/9a104768684e8f22d4373fcc5d910711e62676d6))



# 3.996.46 (2026-08-20)
### Chores
* **codegen:** update to sync with the latest smithy-ts ([#8272](https://github.com/aws/aws-sdk-js-v3/issues/8272)) ([8369ada](https://github.com/aws/aws-sdk-js-v3/commit/8369ada75d60056e24e1ee8bca20f16ce2faea93))



# 3.996.45 (2026-08-14)
### Chores
* upgrade to typescript 7 ([#8264](https://github.com/aws/aws-sdk-js-v3/issues/8264)) ([ca81fbb](https://github.com/aws/aws-sdk-js-v3/commit/ca81fbb7398345aa31482dd7aa1971bccf278989))



# 3.996.44 (2026-08-11)
### Chores
* upgrade to typescript 6 ([#8257](https://github.com/aws/aws-sdk-js-v3/issues/8257)) ([edabd4a](https://github.com/aws/aws-sdk-js-v3/commit/edabd4a5228e259e9f3352cd47414069db755188))



# 3.996.43 (2026-07-29)
### Chores
* **codegen:** sync for CBOR v2 codec ([#8233](https://github.com/aws/aws-sdk-js-v3/issues/8233)) ([e40ebac](https://github.com/aws/aws-sdk-js-v3/commit/e40ebac154aa3b00115df867d7b59f0841ffc24f))



# 3.996.42 (2026-07-23)
### Chores
* **codegen:** sync for CBOR large map deser, event-streams exceptions, endpoints features, ChecksumStream fix ([#8218](https://github.com/aws/aws-sdk-js-v3/issues/8218)) ([bb564e5](https://github.com/aws/aws-sdk-js-v3/commit/bb564e5734205dc1ba99d5c33ce49918a538cb23))



# 3.996.41 (2026-07-15)
### Chores
* **codegen:** sync to use typesVersions entries for submodules ([#8195](https://github.com/aws/aws-sdk-js-v3/issues/8195)) ([d43e5bf](https://github.com/aws/aws-sdk-js-v3/commit/d43e5bfc231fee6cbcf6024b6ed6b69e3864068c))
* migrate eslint/prettier to oxlint/oxfmt ([#8192](https://github.com/aws/aws-sdk-js-v3/issues/8192)) ([7d14409](https://github.com/aws/aws-sdk-js-v3/commit/7d144094844d078a2ec15c6ecbd054f9e127fa11))



# 3.996.40 (2026-07-14)
### Chores
* **codegen:** sync for codegen and include OAuthIAM operation for signin list ([#8190](https://github.com/aws/aws-sdk-js-v3/issues/8190)) ([a20c28d](https://github.com/aws/aws-sdk-js-v3/commit/a20c28def4c915546f0579dbfa50a736bd9fae57))



# 3.996.39 (2026-07-08)
### Chores
* **codegen:** sync for isolatedModules tsconfig and server metrics recorder ([#8174](https://github.com/aws/aws-sdk-js-v3/issues/8174)) ([f8b4987](https://github.com/aws/aws-sdk-js-v3/commit/f8b4987c1d5b52966d536b36200496ea490327b1))
* **deps:** bump versions which are not code generated ([#8171](https://github.com/aws/aws-sdk-js-v3/issues/8171)) ([7279203](https://github.com/aws/aws-sdk-js-v3/commit/7279203b7999a06408044f7c06021d6355b28ca9))



# 3.996.38 (2026-07-01)
### Chores
* **codegen:** sync for thinner command classes, endpoint parameter type fix ([#8136](https://github.com/aws/aws-sdk-js-v3/issues/8136)) ([c39b676](https://github.com/aws/aws-sdk-js-v3/commit/c39b6765a3b49a48a9e2f4000cc6e97e82f4ae2e))



# 3.996.37 (2026-06-30)
### Chores
* **codegen:** sync for internal checksum impls and IMDSv2 region fallback ([#8134](https://github.com/aws/aws-sdk-js-v3/issues/8134)) ([c4b42a4](https://github.com/aws/aws-sdk-js-v3/commit/c4b42a44f7f9b7eaa329fcd2c4961bec6334f111))



# 3.996.36 (2026-06-29)
### Chores
* **codegen:** sync for checksum impls, hostLabel validation ([#8127](https://github.com/aws/aws-sdk-js-v3/issues/8127)) ([aa94fa0](https://github.com/aws/aws-sdk-js-v3/commit/aa94fa0469fa7e0933a4b36b4e6329fa88ee33ab))
* **codegen:** sync for CBOR serde performance and retry fixes ([#8125](https://github.com/aws/aws-sdk-js-v3/issues/8125)) ([b6d6a75](https://github.com/aws/aws-sdk-js-v3/commit/b6d6a759f15f2c36745fb85905a90533998cae0e))



# 3.996.35 (2026-06-13)
### Chores
* **scripts:** tuning the build graph ([#8095](https://github.com/aws/aws-sdk-js-v3/issues/8095)) ([67981c5](https://github.com/aws/aws-sdk-js-v3/commit/67981c5a65d6dd797a065df034a8d0fcdaa9b7bd))



# 3.996.34 (2026-06-09)
### Tests
* use crypto.randomUUID for resource names in e2e tests ([#8091](https://github.com/aws/aws-sdk-js-v3/issues/8091)) ([e4ef6c5](https://github.com/aws/aws-sdk-js-v3/commit/e4ef6c57d8fd97d15e0a7a27a24396990d704307))



# 3.996.33 (2026-06-08)
### Chores
* **scripts:** update pkg json linting ([#8082](https://github.com/aws/aws-sdk-js-v3/issues/8082)) ([86792c5](https://github.com/aws/aws-sdk-js-v3/commit/86792c5e3b9c0b697161a5a14ef119153d1c17f5))



# 3.996.32 (2026-06-05)
### Chores
* update author URL in package.json ([#8080](https://github.com/aws/aws-sdk-js-v3/issues/8080)) ([9bd1a86](https://github.com/aws/aws-sdk-js-v3/commit/9bd1a86b9bec0f69c58dcfdda481c9e1797dd73f))



# 3.996.31 (2026-06-01)
### Chores
* **codegen:** sync for adaptive retry fix, EAI_AGAIN transient error ([#8067](https://github.com/aws/aws-sdk-js-v3/issues/8067)) ([6b082a6](https://github.com/aws/aws-sdk-js-v3/commit/6b082a6526a0bb0ba213bb16b4c97a0b1134bc45))



# 3.996.30 (2026-05-27)
### Chores
* **codegen:** sync for cyclic file dependency fixes ([#8051](https://github.com/aws/aws-sdk-js-v3/issues/8051)) ([7ae617c](https://github.com/aws/aws-sdk-js-v3/commit/7ae617c43c11caf24ee171cb5f6eede64d5eeba7))



# 3.996.29 (2026-05-26)
### Tests
* **scripts:** static analysis validations ([#8041](https://github.com/aws/aws-sdk-js-v3/issues/8041)) ([64fd9d2](https://github.com/aws/aws-sdk-js-v3/commit/64fd9d2ee6b373faf44c997e48eddef2827bd9a2))



# 3.996.28 (2026-05-20)
### Chores
* **codegen:** update @smithy dependencies ([#8038](https://github.com/aws/aws-sdk-js-v3/issues/8038)) ([0d6242d](https://github.com/aws/aws-sdk-js-v3/commit/0d6242dc938f36ac77e337d39f577e8727f87926))



# 3.996.27 (2026-05-14)
### Chores
* **codegen:** sync for browser bundle fixes ([#8022](https://github.com/aws/aws-sdk-js-v3/issues/8022)) ([eabae7d](https://github.com/aws/aws-sdk-js-v3/commit/eabae7d848238fedb6336c2f2d13b81c6cd9d146))



# 3.996.26 (2026-05-12)
### Chores
* **codegen:** dependency version bump ([#8008](https://github.com/aws/aws-sdk-js-v3/issues/8008)) ([9ce20f6](https://github.com/aws/aws-sdk-js-v3/commit/9ce20f6d16352cd5747d9555e2b75e9462ea8ae9))
* **signature-v4-multi-region:** invert dependency on middleware-sdk-s3 ([#8003](https://github.com/aws/aws-sdk-js-v3/issues/8003)) ([b41bc62](https://github.com/aws/aws-sdk-js-v3/commit/b41bc62fe4a795ce1e31626092f30f89e9a4b672))
* update smithy/core imports ([#7979](https://github.com/aws/aws-sdk-js-v3/issues/7979)) ([acffbf9](https://github.com/aws/aws-sdk-js-v3/commit/acffbf906165501879a9e57b4f1b63deecbe63ea))



# 3.996.25 (2026-05-01)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.24 (2026-04-29)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.23 (2026-04-27)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.22 (2026-04-23)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.21 (2026-04-22)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.20 (2026-04-21)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.19 (2026-04-20)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.18 (2026-04-17)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.17 (2026-04-16)
### Chores
* upgrade smithy to 1.69.0 ([#7932](https://github.com/aws/aws-sdk-js-v3/issues/7932)) ([560d987](https://github.com/aws/aws-sdk-js-v3/commit/560d9878471409e943a80ac2979e7fc8c2fff834))



# 3.996.16 (2026-04-07)
### Chores
* **codegen:** update for sparse types and retry 2.1 updates ([#7916](https://github.com/aws/aws-sdk-js-v3/issues/7916)) ([b19357a](https://github.com/aws/aws-sdk-js-v3/commit/b19357a7a6cac4cbe040a6ac429102cfbc378b1e))



# 3.996.15 (2026-03-30)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.14 (2026-03-26)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.13 (2026-03-25)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.12 (2026-03-23)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.11 (2026-03-20)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.10 (2026-03-19)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.9 (2026-03-18)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.8 (2026-03-13)
### Chores
* **codegen:** sync for retry strategy lifecycle fix ([#7842](https://github.com/aws/aws-sdk-js-v3/issues/7842)) ([7bf8888](https://github.com/aws/aws-sdk-js-v3/commit/7bf8888b2423d2342ea2b689532e526715ec1d50))



# 3.996.7 (2026-03-09)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.6 (2026-03-05)
### Chores
* bump '@smithy/*' dependencies ([#7822](https://github.com/aws/aws-sdk-js-v3/issues/7822)) ([8ddd544](https://github.com/aws/aws-sdk-js-v3/commit/8ddd54420b62212cf3d797050e924efba1fada28))
* set downlevel types to be used in typescript@'<4.5' ([#7817](https://github.com/aws/aws-sdk-js-v3/issues/7817)) ([03dad66](https://github.com/aws/aws-sdk-js-v3/commit/03dad66b98363f09d1f0984b670be110caea8f62))



# 3.996.5 (2026-03-04)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.4 (2026-03-03)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.3 (2026-02-26)
### Chores
* **signature-v4-multi-region:** update dependencies.



# 3.996.2 (2026-02-24)
### Chores
* **codegen:** sync for checksum algorithm extensions ([#7781](https://github.com/aws/aws-sdk-js-v3/issues/7781)) ([ae4f994](https://github.com/aws/aws-sdk-js-v3/commit/ae4f994f679b8814d2ce6ba121fd1ffa38df9a99))



# 3.996.1 (2026-02-23)
### Chores
* **packages:** use open version range for additional packages ([#7774](https://github.com/aws/aws-sdk-js-v3/issues/7774)) ([3f776c3](https://github.com/aws/aws-sdk-js-v3/commit/3f776c331961a98d88a8f6c3c4f4b51e18c1373c))



# [3.996.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.995.0...v3.996.0) (2026-02-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.995.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.994.0...v3.995.0) (2026-02-20)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.994.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.993.0...v3.994.0) (2026-02-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.993.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.992.0...v3.993.0) (2026-02-18)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.992.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.991.0...v3.992.0) (2026-02-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.991.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.990.0...v3.991.0) (2026-02-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.990.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.989.0...v3.990.0) (2026-02-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.989.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.988.0...v3.989.0) (2026-02-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.988.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.987.0...v3.988.0) (2026-02-11)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.987.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.986.0...v3.987.0) (2026-02-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.986.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.985.0...v3.986.0) (2026-02-09)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.985.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.984.0...v3.985.0) (2026-02-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.984.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.983.0...v3.984.0) (2026-02-05)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.983.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.982.0...v3.983.0) (2026-02-04)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.982.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.981.0...v3.982.0) (2026-02-03)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.981.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.980.0...v3.981.0) (2026-02-02)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.980.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.979.0...v3.980.0) (2026-01-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.972.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.971.0...v3.972.0) (2026-01-20)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.970.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.969.0...v3.970.0) (2026-01-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.969.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.968.0...v3.969.0) (2026-01-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.968.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.967.0...v3.968.0) (2026-01-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.967.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.966.0...v3.967.0) (2026-01-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.966.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.965.0...v3.966.0) (2026-01-09)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.965.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.964.0...v3.965.0) (2026-01-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.964.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.963.0...v3.964.0) (2026-01-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.957.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.956.0...v3.957.0) (2025-12-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.956.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.955.0...v3.956.0) (2025-12-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.954.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.953.0...v3.954.0) (2025-12-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.953.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.952.0...v3.953.0) (2025-12-16)


### Features

* **clients:** allow protocol selection by class constructor ([#7568](https://github.com/aws/aws-sdk-js-v3/issues/7568)) ([5c5fd2e](https://github.com/aws/aws-sdk-js-v3/commit/5c5fd2e627109cbcdb40ecf0947a5b638d517101))





# [3.947.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.946.0...v3.947.0) (2025-12-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.946.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.945.0...v3.946.0) (2025-12-05)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.943.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.942.0...v3.943.0) (2025-12-02)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.940.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.939.0...v3.940.0) (2025-11-25)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.939.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.938.0...v3.939.0) (2025-11-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.936.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.935.0...v3.936.0) (2025-11-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.935.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.934.0...v3.935.0) (2025-11-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.934.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.933.0...v3.934.0) (2025-11-18)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.932.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.931.0...v3.932.0) (2025-11-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.931.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.930.0...v3.931.0) (2025-11-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.930.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.929.0...v3.930.0) (2025-11-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.928.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.927.0...v3.928.0) (2025-11-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.927.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.926.0...v3.927.0) (2025-11-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.926.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.925.0...v3.926.0) (2025-11-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.922.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.921.0...v3.922.0) (2025-10-31)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.921.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.920.0...v3.921.0) (2025-10-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.920.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.919.0...v3.920.0) (2025-10-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.916.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.915.0...v3.916.0) (2025-10-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.914.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.913.0...v3.914.0) (2025-10-21)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.911.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.910.0...v3.911.0) (2025-10-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.910.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.909.0...v3.910.0) (2025-10-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.908.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.907.0...v3.908.0) (2025-10-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.907.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.906.0...v3.907.0) (2025-10-09)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.906.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.905.0...v3.906.0) (2025-10-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.901.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.900.0...v3.901.0) (2025-10-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.899.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.898.0...v3.899.0) (2025-09-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.896.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.895.0...v3.896.0) (2025-09-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.894.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.893.0...v3.894.0) (2025-09-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.893.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.892.0...v3.893.0) (2025-09-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.891.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.890.0...v3.891.0) (2025-09-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.890.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.889.0...v3.890.0) (2025-09-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.888.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.887.0...v3.888.0) (2025-09-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.887.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.886.0...v3.887.0) (2025-09-11)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.883.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.882.0...v3.883.0) (2025-09-05)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.882.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.881.0...v3.882.0) (2025-09-04)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.879.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.878.0...v3.879.0) (2025-08-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.876.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.875.0...v3.876.0) (2025-08-26)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.873.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.872.0...v3.873.0) (2025-08-21)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.864.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.863.0...v3.864.0) (2025-08-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.863.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.862.0...v3.863.0) (2025-08-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.862.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.861.0...v3.862.0) (2025-08-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.858.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.857.0...v3.858.0) (2025-07-31)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.857.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.856.0...v3.857.0) (2025-07-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.856.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.855.0...v3.856.0) (2025-07-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.855.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.854.0...v3.855.0) (2025-07-28)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.846.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.845.0...v3.846.0) (2025-07-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.845.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.844.0...v3.845.0) (2025-07-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.844.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.843.0...v3.844.0) (2025-07-09)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.840.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.839.0...v3.840.0) (2025-06-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.839.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.838.0...v3.839.0) (2025-06-27)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.835.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.834.0...v3.835.0) (2025-06-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.826.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.825.0...v3.826.0) (2025-06-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.825.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.824.0...v3.825.0) (2025-06-05)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.824.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.823.0...v3.824.0) (2025-06-04)


### Bug Fixes

* **signature-v4-multi-region:** report available sigv4a dependency ([#7113](https://github.com/aws/aws-sdk-js-v3/issues/7113)) ([a96c5df](https://github.com/aws/aws-sdk-js-v3/commit/a96c5df2f1b8e5bcca160a2e4300af2d74f656d6))





# [3.823.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.822.0...v3.823.0) (2025-06-03)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.821.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.820.0...v3.821.0) (2025-05-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.816.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.815.0...v3.816.0) (2025-05-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.812.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.811.0...v3.812.0) (2025-05-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.810.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.809.0...v3.810.0) (2025-05-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.808.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.807.0...v3.808.0) (2025-05-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.806.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.805.0...v3.806.0) (2025-05-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.804.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.803.0...v3.804.0) (2025-05-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.803.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.802.0...v3.803.0) (2025-05-05)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.800.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.799.0...v3.800.0) (2025-04-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.799.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.798.0...v3.799.0) (2025-04-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.798.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.797.0...v3.798.0) (2025-04-28)


### Features

* **signature-v4-multi-region:** add support for sigv4a package ([#6267](https://github.com/aws/aws-sdk-js-v3/issues/6267)) ([ecbba9f](https://github.com/aws/aws-sdk-js-v3/commit/ecbba9f6573ee0513a92b163f7b5db4c70e4390a))





# [3.796.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.795.0...v3.796.0) (2025-04-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.775.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.774.0...v3.775.0) (2025-03-25)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.774.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.773.0...v3.774.0) (2025-03-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.758.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.757.0...v3.758.0) (2025-02-27)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.750.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.749.0...v3.750.0) (2025-02-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.749.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.748.0...v3.749.0) (2025-02-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.744.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.743.0...v3.744.0) (2025-02-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.740.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.739.0...v3.740.0) (2025-01-31)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.734.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.733.0...v3.734.0) (2025-01-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.733.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.732.0...v3.733.0) (2025-01-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.731.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.730.0...v3.731.0) (2025-01-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.730.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.729.0...v3.730.0) (2025-01-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.723.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.722.0...v3.723.0) (2025-01-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.716.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.715.0...v3.716.0) (2024-12-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.714.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.713.0...v3.714.0) (2024-12-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.713.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.712.0...v3.713.0) (2024-12-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.709.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.708.0...v3.709.0) (2024-12-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.696.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.695.0...v3.696.0) (2024-11-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.693.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.692.0...v3.693.0) (2024-11-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.692.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.691.0...v3.692.0) (2024-11-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.691.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.690.0...v3.691.0) (2024-11-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.687.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.686.0...v3.687.0) (2024-11-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.686.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.685.0...v3.686.0) (2024-11-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.685.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.684.0...v3.685.0) (2024-11-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.682.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.681.0...v3.682.0) (2024-10-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.679.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.678.0...v3.679.0) (2024-10-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.678.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.677.0...v3.678.0) (2024-10-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.677.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.676.0...v3.677.0) (2024-10-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.674.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.673.0...v3.674.0) (2024-10-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.669.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.668.0...v3.669.0) (2024-10-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.667.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.666.0...v3.667.0) (2024-10-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.666.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.665.0...v3.666.0) (2024-10-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.665.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.664.0...v3.665.0) (2024-10-04)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.664.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.663.0...v3.664.0) (2024-10-03)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.662.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.661.0...v3.662.0) (2024-10-01)


### Bug Fixes

* **s3-request-presigner:** enable overriding hoistable headers ([#6535](https://github.com/aws/aws-sdk-js-v3/issues/6535)) ([3c2e59c](https://github.com/aws/aws-sdk-js-v3/commit/3c2e59cfddd753d1c9739332b9195ae5eadde4df))





## [3.658.1](https://github.com/aws/aws-sdk-js-v3/compare/v3.658.0...v3.658.1) (2024-09-25)


### Bug Fixes

* **clients:** allow empty string field values for headers ([#6511](https://github.com/aws/aws-sdk-js-v3/issues/6511)) ([1273ff3](https://github.com/aws/aws-sdk-js-v3/commit/1273ff317071749cfeb88caad9df7492256c03e2))





# [3.658.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.657.0...v3.658.0) (2024-09-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.654.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.653.0...v3.654.0) (2024-09-18)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





## [3.651.1](https://github.com/aws/aws-sdk-js-v3/compare/v3.651.0...v3.651.1) (2024-09-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.649.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.648.0...v3.649.0) (2024-09-10)


### Features

* **endpoints:** codegen sync for request creation performance improvements ([#6449](https://github.com/aws/aws-sdk-js-v3/issues/6449)) ([c8e8f28](https://github.com/aws/aws-sdk-js-v3/commit/c8e8f28d0714c8165162e1411b5f740ba729a93a))





# [3.635.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.634.0...v3.635.0) (2024-08-20)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.633.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.632.0...v3.633.0) (2024-08-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.629.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.628.0...v3.629.0) (2024-08-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.626.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.625.0...v3.626.0) (2024-08-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.624.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.623.0...v3.624.0) (2024-08-05)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.622.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.621.0...v3.622.0) (2024-08-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.621.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.620.1...v3.621.0) (2024-07-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.620.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.619.0...v3.620.0) (2024-07-25)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.617.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.616.0...v3.617.0) (2024-07-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.616.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.615.0...v3.616.0) (2024-07-18)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.614.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.613.0...v3.614.0) (2024-07-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.609.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.608.0...v3.609.0) (2024-07-02)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.598.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.597.0...v3.598.0) (2024-06-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.587.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.586.0...v3.587.0) (2024-05-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.582.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.581.0...v3.582.0) (2024-05-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.577.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.576.0...v3.577.0) (2024-05-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.575.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.574.0...v3.575.0) (2024-05-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.572.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.571.0...v3.572.0) (2024-05-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.569.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.568.0...v3.569.0) (2024-05-03)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.568.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.567.0...v3.568.0) (2024-05-02)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.567.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.566.0...v3.567.0) (2024-05-01)


### Features

* end support for Node.js 14.x ([#6034](https://github.com/aws/aws-sdk-js-v3/issues/6034)) ([d196411](https://github.com/aws/aws-sdk-js-v3/commit/d19641119f07d62c29f12348f448cd834d841533))





# [3.556.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.555.0...v3.556.0) (2024-04-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.552.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.551.0...v3.552.0) (2024-04-09)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.535.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.534.0...v3.535.0) (2024-03-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.533.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.532.0...v3.533.0) (2024-03-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.525.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.524.0...v3.525.0) (2024-02-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.523.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.522.0...v3.523.0) (2024-02-27)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.521.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.520.0...v3.521.0) (2024-02-23)


### Features

* requestHandler ctor param pass-through ([#5820](https://github.com/aws/aws-sdk-js-v3/issues/5820)) ([9fec71d](https://github.com/aws/aws-sdk-js-v3/commit/9fec71d1933cd8e3db118c164bca16edc2305532))





# [3.515.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.514.0...v3.515.0) (2024-02-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.511.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.510.0...v3.511.0) (2024-02-09)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.502.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.501.0...v3.502.0) (2024-01-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.499.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.498.0...v3.499.0) (2024-01-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.496.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.495.0...v3.496.0) (2024-01-19)


### Bug Fixes

* get full list of exports for esm compat in dist-cjs ([#5694](https://github.com/aws/aws-sdk-js-v3/issues/5694)) ([5d26da6](https://github.com/aws/aws-sdk-js-v3/commit/5d26da6d07b593ae286ca674fb3cbff7c833cbb0))





# [3.495.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.494.0...v3.495.0) (2024-01-18)


### Features

* use bundled dist-cjs build ([#5687](https://github.com/aws/aws-sdk-js-v3/issues/5687)) ([5f79e22](https://github.com/aws/aws-sdk-js-v3/commit/5f79e225e32f0b2ed5b432ae4e4108663eb0acfb))





# [3.489.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.488.0...v3.489.0) (2024-01-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.485.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.484.0...v3.485.0) (2024-01-03)


### Features

* **credential-providers:** add credentialScope field ([#5606](https://github.com/aws/aws-sdk-js-v3/issues/5606)) ([04c1459](https://github.com/aws/aws-sdk-js-v3/commit/04c14592898ac63ed87d47f2a53320ccaa991083))





# [3.484.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.483.0...v3.484.0) (2023-12-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.481.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.480.0...v3.481.0) (2023-12-26)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.474.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.473.0...v3.474.0) (2023-12-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.470.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.469.0...v3.470.0) (2023-12-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.468.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.467.0...v3.468.0) (2023-12-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.465.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.464.0...v3.465.0) (2023-12-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.461.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.460.0...v3.461.0) (2023-11-28)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.460.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.459.0...v3.460.0) (2023-11-28)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.451.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.450.0...v3.451.0) (2023-11-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.449.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.448.0...v3.449.0) (2023-11-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.437.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.436.0...v3.437.0) (2023-10-26)


### Bug Fixes

* **signature-v4-crt:** remove dynamic imports (!) ([#5225](https://github.com/aws/aws-sdk-js-v3/issues/5225)) ([89f97b5](https://github.com/aws/aws-sdk-js-v3/commit/89f97b5cea8052510471cdad69acced9f5be60d1))





# [3.433.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.432.0...v3.433.0) (2023-10-20)


### Bug Fixes

* **codegen:** use partial record for enum keyed types ([#5391](https://github.com/aws/aws-sdk-js-v3/issues/5391)) ([70c2107](https://github.com/aws/aws-sdk-js-v3/commit/70c2107b970d035bfedb211278c88fdbfc2e5334))





# [3.428.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.427.0...v3.428.0) (2023-10-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.425.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.424.0...v3.425.0) (2023-10-04)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.418.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.417.0...v3.418.0) (2023-09-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.413.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.412.0...v3.413.0) (2023-09-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.412.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.411.0...v3.412.0) (2023-09-13)


### Bug Fixes

* **signature-v4-multi-region:** make conditional require call in node.js only ([#5203](https://github.com/aws/aws-sdk-js-v3/issues/5203)) ([0a68c97](https://github.com/aws/aws-sdk-js-v3/commit/0a68c97cc1c987ff77a0c8c2696252126b1f71e6))





# [3.410.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.409.0...v3.410.0) (2023-09-11)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.408.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.407.0...v3.408.0) (2023-09-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.398.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.397.0...v3.398.0) (2023-08-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.391.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.390.0...v3.391.0) (2023-08-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.387.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.386.0...v3.387.0) (2023-08-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.378.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.377.0...v3.378.0) (2023-07-26)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.370.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.369.0...v3.370.0) (2023-07-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.369.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.368.0...v3.369.0) (2023-07-11)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.363.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.362.0...v3.363.0) (2023-06-29)


### Features

* **clients:** use migrated [@smithy](https://github.com/smithy) packages ([#4873](https://github.com/aws/aws-sdk-js-v3/issues/4873)) ([d036e2e](https://github.com/aws/aws-sdk-js-v3/commit/d036e2e43cd33cfd497871f97dde907c3078b2fd))





# [3.357.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.356.0...v3.357.0) (2023-06-21)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.354.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.353.0...v3.354.0) (2023-06-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.347.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.346.0...v3.347.0) (2023-06-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.344.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.343.0...v3.344.0) (2023-06-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.342.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.341.0...v3.342.0) (2023-05-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.341.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.340.0...v3.341.0) (2023-05-26)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.338.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.337.0...v3.338.0) (2023-05-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.337.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.336.0...v3.337.0) (2023-05-22)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.329.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.328.0...v3.329.0) (2023-05-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.310.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.309.0...v3.310.0) (2023-04-10)


### Bug Fixes

* use updated dist glob pattern in package.json ([#4628](https://github.com/aws/aws-sdk-js-v3/issues/4628)) ([352393d](https://github.com/aws/aws-sdk-js-v3/commit/352393dcdba5ba16dca589c265c40e22913c7f2b))





# [3.306.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.305.0...v3.306.0) (2023-04-04)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.303.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.302.0...v3.303.0) (2023-03-30)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.299.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.298.0...v3.299.0) (2023-03-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.296.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.295.0...v3.296.0) (2023-03-21)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.295.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.294.0...v3.295.0) (2023-03-20)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.292.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.291.0...v3.292.0) (2023-03-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.290.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.289.0...v3.290.0) (2023-03-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.289.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.288.0...v3.289.0) (2023-03-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.282.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.281.0...v3.282.0) (2023-03-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.272.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.271.0...v3.272.0) (2023-02-15)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.271.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.270.0...v3.271.0) (2023-02-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.267.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.266.1...v3.267.0) (2023-02-08)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





## [3.266.1](https://github.com/aws/aws-sdk-js-v3/compare/v3.266.0...v3.266.1) (2023-02-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.266.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.265.0...v3.266.0) (2023-02-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.264.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.263.0...v3.264.0) (2023-02-02)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.257.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.256.0...v3.257.0) (2023-01-24)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.254.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.253.0...v3.254.0) (2023-01-19)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.226.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.225.0...v3.226.0) (2022-12-07)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.224.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.223.0...v3.224.0) (2022-12-05)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.222.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.221.0...v3.222.0) (2022-12-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.215.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.214.0...v3.215.0) (2022-11-21)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.212.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.211.0...v3.212.0) (2022-11-16)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.208.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.207.0...v3.208.0) (2022-11-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.201.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.200.0...v3.201.0) (2022-11-01)


### Features

* end support for Node.js 12.x ([#4123](https://github.com/aws/aws-sdk-js-v3/issues/4123)) ([83f913e](https://github.com/aws/aws-sdk-js-v3/commit/83f913ec2ac3878d8726c6964f585550dc5caf3e))





# [3.200.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.199.0...v3.200.0) (2022-10-31)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.198.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.197.0...v3.198.0) (2022-10-27)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.197.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.196.0...v3.197.0) (2022-10-26)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.193.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.192.0...v3.193.0) (2022-10-20)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.190.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.189.0...v3.190.0) (2022-10-17)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.188.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.187.0...v3.188.0) (2022-10-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.186.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.185.0...v3.186.0) (2022-10-06)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.183.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.182.0...v3.183.0) (2022-10-03)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.180.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.179.0...v3.180.0) (2022-09-27)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.178.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.177.0...v3.178.0) (2022-09-23)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.171.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.170.0...v3.171.0) (2022-09-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.170.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.169.0...v3.170.0) (2022-09-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.168.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.167.0...v3.168.0) (2022-09-09)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.163.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.162.0...v3.163.0) (2022-09-01)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.162.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.161.0...v3.162.0) (2022-08-31)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.160.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.159.0...v3.160.0) (2022-08-29)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.159.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.158.0...v3.159.0) (2022-08-26)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.130.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.129.0...v3.130.0) (2022-07-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.128.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.127.0...v3.128.0) (2022-07-12)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.127.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.126.0...v3.127.0) (2022-07-11)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.118.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.117.0...v3.118.0) (2022-06-24)


### Bug Fixes

* **signature-v4-crt:** bump aws-crt to 1.12.5 ([#3734](https://github.com/aws/aws-sdk-js-v3/issues/3734)) ([647d02e](https://github.com/aws/aws-sdk-js-v3/commit/647d02e9e3e7068828edf14372206fa926ae94dd))





# [3.110.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.109.0...v3.110.0) (2022-06-14)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.109.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.108.1...v3.109.0) (2022-06-13)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.88.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.87.0...v3.88.0) (2022-05-10)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.78.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.77.0...v3.78.0) (2022-04-26)

**Note:** Version bump only for package @aws-sdk/signature-v4-multi-region





# [3.66.0](https://github.com/aws/aws-sdk-js-v3/compare/v3.65.0...v3.66.0) (2022-04-07)


### Features

* **signature-v4-multi-region:** support multi-region sigv4a signer ([#3518](https://github.com/aws/aws-sdk-js-v3/issues/3518)) ([16aa220](https://github.com/aws/aws-sdk-js-v3/commit/16aa22042c92b33c702f775b87e830fb767e479c))
