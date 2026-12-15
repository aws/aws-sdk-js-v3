// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateLayerRequest, UpdateLayerResponse } from "../models/models_0";
import { UpdateLayer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateLayerCommand}.
 */
export interface UpdateLayerCommandInput extends UpdateLayerRequest {}
/**
 * @public
 *
 * The output of {@link UpdateLayerCommand}.
 */
export interface UpdateLayerCommandOutput extends UpdateLayerResponse, __MetadataBearer {}

/**
 * <p>Updates the description of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a> resource. The layer must be in the <code>Active</code> state. To change the layer's tags, use <a>TagResource</a>.</p> <p>The layer's <code>LastUpdateStatus</code> is <code>InProgress</code> until the update finishes. Use <a>GetLayer</a> to check when the <code>LastUpdateStatus</code> is <code>Successful</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, UpdateLayerCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, UpdateLayerCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // UpdateLayerRequest
 *   LayerName: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 * };
 * const command = new UpdateLayerCommand(input);
 * const response = await client.send(command);
 * // { // UpdateLayerResponse
 * //   LayerName: "STRING_VALUE",
 * //   LayerArn: "STRING_VALUE",
 * //   Description: "STRING_VALUE",
 * //   State: "Active" || "Deleting" || "Failed" || "Pending",
 * //   LastModified: "STRING_VALUE",
 * //   StateReason: "STRING_VALUE",
 * //   StateReasonCode: "InternalError",
 * //   LastUpdateStatus: "Successful" || "Failed" || "InProgress",
 * //   LastUpdateStatusReason: "STRING_VALUE",
 * //   LastUpdateStatusReasonCode: "InternalError",
 * // };
 *
 * ```
 *
 * @param UpdateLayerCommandInput - {@link UpdateLayerCommandInput}
 * @returns {@link UpdateLayerCommandOutput}
 * @see {@link UpdateLayerCommandInput} for command's `input` shape.
 * @see {@link UpdateLayerCommandOutput} for command's `response` shape.
 * @see {@link LambdaClientResolvedConfig | config} for LambdaClient's `config` shape.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *  <p>One of the parameters in the request is not valid.</p>
 *
 * @throws {@link ResourceConflictException} (client fault)
 *  <p>The resource already exists, or another operation is in progress.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource specified in the request does not exist.</p>
 *
 * @throws {@link ServiceException} (server fault)
 *  <p>The Lambda service encountered an internal error.</p>
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  <p>The request throughput limit was exceeded. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html#api-requests">Lambda quotas</a>.</p>
 *
 * @throws {@link LambdaServiceException}
 * <p>Base exception class for all service exceptions from Lambda service.</p>
 *
 *
 * @public
 */
export class UpdateLayerCommand extends command<UpdateLayerCommandInput, UpdateLayerCommandOutput>(
  _ep0,
  _mw0,
  "UpdateLayer",
  UpdateLayer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateLayerRequest;
      output: UpdateLayerResponse;
    };
    sdk: {
      input: UpdateLayerCommandInput;
      output: UpdateLayerCommandOutput;
    };
  };
}
