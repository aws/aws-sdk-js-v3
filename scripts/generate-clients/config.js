// Update this commit when taking up new changes from smithy-typescript.
module.exports = {
  // Use full commit hash as we explicitly fetch it.
  // Comparison link (update with previous hash):
  // https://github.com/smithy-lang/smithy-typescript/compare/1c4c5449d55fef8a4552023ef502dd9d6a11bfe3...3940fdf836f6b89cb3a139fc1fe3a4bf83337cb9
  SMITHY_TS_COMMIT: "3940fdf836f6b89cb3a139fc1fe3a4bf83337cb9",
};

if (module.exports.SMITHY_TS_COMMIT.length < 40) {
  throw new Error(`Configured SMITHY_TS_COMMIT=${module.exports.SMITHY_TS_COMMIT} must be long hash (40 char).`);
}
