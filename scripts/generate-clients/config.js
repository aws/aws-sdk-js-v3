// Update this commit when taking up new changes from smithy-typescript.
module.exports = {
  // Use full commit hash as we explicitly fetch it.
  // Comparison link (update with previous hash):
  // https://github.com/smithy-lang/smithy-typescript/compare/1c4c5449d55fef8a4552023ef502dd9d6a11bfe3...7c3c4cd87e5e835a34b0faa7a2e3a31e84595403
  SMITHY_TS_COMMIT: "7c3c4cd87e5e835a34b0faa7a2e3a31e84595403",
};

if (module.exports.SMITHY_TS_COMMIT.length < 40) {
  throw new Error(`Configured SMITHY_TS_COMMIT=${module.exports.SMITHY_TS_COMMIT} must be long hash (40 char).`);
}
