// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateLookupRequest, UpdateLookupResponse } from "../models/models_1";
import { UpdateLookup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateLookupCommand}.
 */
export interface UpdateLookupCommandInput extends UpdateLookupRequest {}
/**
 * @public
 *
 * The output of {@link UpdateLookupCommand}.
 */
export interface UpdateLookupCommandOutput extends UpdateLookupResponse, __MetadataBearer {}

/**
 * Replaces a lookup table's content, its description, or both.
 *
 * Only the fields you provide are changed. Replacing the content replaces
 * every row: there is no partial row update.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, UpdateLookupCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, UpdateLookupCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // UpdateLookupRequest
 *   identifier: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   body: "STRING_VALUE",
 *   queryId: "STRING_VALUE",
 *   kmsKeyArn: "STRING_VALUE",
 * };
 * const command = new UpdateLookupCommand(input);
 * const response = await client.send(command);
 * // { // UpdateLookupResponse
 * //   arn: "STRING_VALUE", // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param UpdateLookupCommandInput - {@link UpdateLookupCommandInput}
 * @returns {@link UpdateLookupCommandOutput}
 * @see {@link UpdateLookupCommandInput} for command's `input` shape.
 * @see {@link UpdateLookupCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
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
 * @example Replace a lookup table's content
 * ```javascript
 * // The following example replaces every row of a lookup table. The omitted description is left unchanged. Call GetLookup to read the table's metadata after the update. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   body: "service,team
 * checkout,payments
 * search,discovery
 * catalog,retail
 * ",
 *   identifier: "3k7f2m9qx4pd8w1n6v0b5j2tz"
 * };
 * const command = new UpdateLookupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:cloudwatch:us-east-1:123456789012:lookup/service_owners/3k7f2m9qx4pd8w1n6v0b5j2tz",
 *   updatedAt: "2026-10-20T16:04:09Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateLookupCommand extends command<UpdateLookupCommandInput, UpdateLookupCommandOutput>(
  _ep0,
  _mw0,
  "UpdateLookup",
  UpdateLookup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateLookupRequest;
      output: UpdateLookupResponse;
    };
    sdk: {
      input: UpdateLookupCommandInput;
      output: UpdateLookupCommandOutput;
    };
  };
}
