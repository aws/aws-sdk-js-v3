// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetLookupDataRequest, GetLookupDataResponse } from "../models/models_0";
import { GetLookupData$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetLookupDataCommand}.
 */
export interface GetLookupDataCommandInput extends GetLookupDataRequest {}
/**
 * @public
 *
 * The output of {@link GetLookupDataCommand}.
 */
export interface GetLookupDataCommandOutput extends GetLookupDataResponse, __MetadataBearer {}

/**
 * Returns the content of the specified lookup table as CSV.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, GetLookupDataCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, GetLookupDataCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // GetLookupDataRequest
 *   identifier: "STRING_VALUE", // required
 * };
 * const command = new GetLookupDataCommand(input);
 * const response = await client.send(command);
 * // { // GetLookupDataResponse
 * //   rows: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetLookupDataCommandInput - {@link GetLookupDataCommandInput}
 * @returns {@link GetLookupDataCommandOutput}
 * @see {@link GetLookupDataCommandInput} for command's `input` shape.
 * @see {@link GetLookupDataCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example Read a lookup table's content
 * ```javascript
 * // The following example returns every row of a lookup table as CSV, led by a header record of the column names. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   identifier: "3k7f2m9qx4pd8w1n6v0b5j2tz"
 * };
 * const command = new GetLookupDataCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   rows: "service,team
 * checkout,payments
 * search,discovery
 * "
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetLookupDataCommand extends command<GetLookupDataCommandInput, GetLookupDataCommandOutput>(
  _ep0,
  _mw0,
  "GetLookupData",
  GetLookupData$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetLookupDataRequest;
      output: GetLookupDataResponse;
    };
    sdk: {
      input: GetLookupDataCommandInput;
      output: GetLookupDataCommandOutput;
    };
  };
}
