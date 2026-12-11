// Update this commit when taking up new changes from smithy-typescript.
module.exports = {
  // Use full commit hash as we explicitly fetch it.
  // Comparison link (update with previous hash):
  // https://github.com/smithy-lang/smithy-typescript/compare/e7ba54c424e56f587b547b0910ee53040d083a1d...4c8fc35ab183fec8de1dd2d3b8408e607956610f
  SMITHY_TS_COMMIT: "4c8fc35ab183fec8de1dd2d3b8408e607956610f",
};

if (module.exports.SMITHY_TS_COMMIT.length < 40) {
  throw new Error(`Configured SMITHY_TS_COMMIT=${module.exports.SMITHY_TS_COMMIT} must be long hash (40 char).`);
}
