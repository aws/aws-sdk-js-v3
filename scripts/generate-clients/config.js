// Update this commit when taking up new changes from smithy-typescript.
module.exports = {
  // Use full commit hash as we explicitly fetch it.
  // Comparison link (update with previous hash):
  // https://github.com/smithy-lang/smithy-typescript/compare/e7ba54c424e56f587b547b0910ee53040d083a1d...1c4c5449d55fef8a4552023ef502dd9d6a11bfe3
  SMITHY_TS_COMMIT: "1c4c5449d55fef8a4552023ef502dd9d6a11bfe3",
};

if (module.exports.SMITHY_TS_COMMIT.length < 40) {
  throw new Error(`Configured SMITHY_TS_COMMIT=${module.exports.SMITHY_TS_COMMIT} must be long hash (40 char).`);
}
