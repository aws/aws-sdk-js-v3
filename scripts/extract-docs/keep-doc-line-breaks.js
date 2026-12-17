/**
 * Preloaded into api-extractor by extract-docs.
 *
 * api-extractor writes each doc paragraph to *.api.json on one line, which breaks
 * Markdown lists and block quotes in the doc comments. This keeps the line breaks.
 */
const path = require("node:path");

let tsdoc;
try {
  const apiExtractor = require.resolve("@microsoft/api-extractor/package.json", { paths: [process.cwd()] });
  tsdoc = require(require.resolve("@microsoft/tsdoc", { paths: [path.dirname(apiExtractor)] }));
} catch (e) {
  // Not an api-extractor process.
}

if (tsdoc) {
  const { DocNodeKind, DocNodeTransforms, TSDocEmitter } = tsdoc;

  DocNodeTransforms.trimSpacesInParagraph = (paragraph) => paragraph;

  const renderNode = TSDocEmitter.prototype._renderNode;
  TSDocEmitter.prototype._renderNode = function (docNode) {
    if (docNode && docNode.kind === DocNodeKind.SoftBreak) {
      return this._writeNewline();
    }
    return renderNode.call(this, docNode);
  };
}
