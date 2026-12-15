// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteLookupRequest, DeleteLookupResponse } from "../models/models_0";
import { DeleteLookup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteLookupCommand}.
 */
export interface DeleteLookupCommandInput extends DeleteLookupRequest {}
/**
 * @public
 *
 * The output of {@link DeleteLookupCommand}.
 */
export interface DeleteLookupCommandOutput extends DeleteLookupResponse, __MetadataBearer {}

/**
 * Deletes the specified lookup table.
 *
 * Queries that join against the lookup table fail after it is deleted.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, DeleteLookupCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, DeleteLookupCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // DeleteLookupRequest
 *   identifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteLookupCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteLookupCommandInput - {@link DeleteLookupCommandInput}
 * @returns {@link DeleteLookupCommandOutput}
 * @see {@link DeleteLookupCommandInput} for command's `input` shape.
 * @see {@link DeleteLookupCommandOutput} for command's `response` shape.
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
 * @example Delete a lookup table
 * ```javascript
 * // The following example deletes one specific lookup table by its id. The response body is empty. Queries that join against it fail after it is deleted. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   identifier: "3k7f2m9qx4pd8w1n6v0b5j2tz"
 * };
 * const command = new DeleteLookupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteLookupCommand extends command<DeleteLookupCommandInput, DeleteLookupCommandOutput>(
  _ep0,
  _mw0,
  "DeleteLookup",
  DeleteLookup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteLookupRequest;
      output: {};
    };
    sdk: {
      input: DeleteLookupCommandInput;
      output: DeleteLookupCommandOutput;
    };
  };
}
