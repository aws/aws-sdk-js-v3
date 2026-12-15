// Update this commit when taking up new changes from smithy-typescript.
module.exports = {
  // Use full commit hash as we explicitly fetch it.
  // Comparison link (update with previous hash):
  // https://github.com/smithy-lang/smithy-typescript/compare/56723ea17952eef716a7f3bc14ba8607ad04409d...e7ba54c424e56f587b547b0910ee53040d083a1d
  SMITHY_TS_COMMIT: "e7ba54c424e56f587b547b0910ee53040d083a1d",
};

if (module.exports.SMITHY_TS_COMMIT.length < 40) {
  throw new Error(`Configured SMITHY_TS_COMMIT=${module.exports.SMITHY_TS_COMMIT} must be long hash (40 char).`);
}
