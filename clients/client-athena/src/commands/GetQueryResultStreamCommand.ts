// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer, StreamingBlobPayloadOutputTypes } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetQueryResultStreamInput, GetQueryResultStreamOutput } from "../models/models_0";
import { GetQueryResultStream$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetQueryResultStreamCommand}.
 */
export interface GetQueryResultStreamCommandInput extends GetQueryResultStreamInput {}
/**
 * @public
 *
 * The output of {@link GetQueryResultStreamCommand}.
 */
export interface GetQueryResultStreamCommandOutput extends Omit<GetQueryResultStreamOutput, "Body">, __MetadataBearer {
  Body: StreamingBlobPayloadOutputTypes;
}

/**
 * <p>Returns query results as a raw binary stream for a single query execution specified by
 *                 <code>QueryExecutionId</code>. Streams the raw result data in Apache Arrow
 *                 Inter-Process Communication (IPC) Stream format without transformation.
 *                 Use <a>StartQueryExecution</a> to run a query.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AthenaClient, GetQueryResultStreamCommand } from "@aws-sdk/client-athena"; // ES Modules import
 * // const { AthenaClient, GetQueryResultStreamCommand } = require("@aws-sdk/client-athena"); // CommonJS import
 * // import type { AthenaClientConfig } from "@aws-sdk/client-athena";
 * const config = {}; // type is AthenaClientConfig
 * const client = new AthenaClient(config);
 * const input = { // GetQueryResultStreamInput
 *   QueryExecutionId: "STRING_VALUE", // required
 *   Range: "STRING_VALUE",
 * };
 * const command = new GetQueryResultStreamCommand(input);
 * const response = await client.send(command);
 * // consume or destroy the stream to free the socket.
 * const bytes = await response.Body.transformToByteArray();
 * // const str = await response.Body.transformToString();
 * // response.Body.destroy(); // only applicable to Node.js Readable streams.
 *
 * // { // GetQueryResultStreamOutput
 * //   Body: "<SdkStream>", // see \@smithy/types -> StreamingBlobPayloadOutputTypes // required
 * //   ContentType: "STRING_VALUE",
 * //   ContentRange: "STRING_VALUE",
 * //   AcceptRanges: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetQueryResultStreamCommandInput - {@link GetQueryResultStreamCommandInput}
 * @returns {@link GetQueryResultStreamCommandOutput}
 * @see {@link GetQueryResultStreamCommandInput} for command's `input` shape.
 * @see {@link GetQueryResultStreamCommandOutput} for command's `response` shape.
 * @see {@link AthenaClientResolvedConfig | config} for AthenaClient's `config` shape.
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Indicates a platform issue, which may be due to a transient condition or
 *             outage.</p>
 *
 * @throws {@link InvalidRequestException} (client fault)
 *  <p>Indicates that something is wrong with the input to the request. For example, a
 *             required parameter may be missing or out of range.</p>
 *
 * @throws {@link RangeNotSatisfiableException} (client fault)
 *  <p>The byte range specified in the <code>Range</code> header cannot be satisfied for the
 *                 query result. Returned with HTTP status code 416.</p>
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  <p>Indicates that the request was throttled.</p>
 *
 * @throws {@link AthenaServiceException}
 * <p>Base exception class for all service exceptions from Athena service.</p>
 *
 *
 * @public
 */
export class GetQueryResultStreamCommand extends command<GetQueryResultStreamCommandInput, GetQueryResultStreamCommandOutput>(
  _ep0,
  _mw0,
  "GetQueryResultStream",
  GetQueryResultStream$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetQueryResultStreamInput;
      output: GetQueryResultStreamOutput;
    };
    sdk: {
      input: GetQueryResultStreamCommandInput;
      output: GetQueryResultStreamCommandOutput;
    };
  };
}
