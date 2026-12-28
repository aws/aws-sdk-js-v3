// Update this commit when taking up new changes from smithy-typescript.
module.exports = {
  // Use full commit hash as we explicitly fetch it.
  // Comparison link (update with previous hash):
  // https://github.com/smithy-lang/smithy-typescript/compare/7c3c4cd87e5e835a34b0faa7a2e3a31e84595403...17b70cb44af308c40ff0588052f121664413afe9
  SMITHY_TS_COMMIT: "17b70cb44af308c40ff0588052f121664413afe9",
};

if (module.exports.SMITHY_TS_COMMIT.length < 40) {
  throw new Error(`Configured SMITHY_TS_COMMIT=${module.exports.SMITHY_TS_COMMIT} must be long hash (40 char).`);
}
