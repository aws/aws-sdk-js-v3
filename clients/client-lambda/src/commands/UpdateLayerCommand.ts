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
 * Updates the description of an [Lambda layer](https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html) resource. The
 * layer must be in the `Active` state. To change the layer's tags, use TagResource.
 *
 * The layer's `LastUpdateStatus` is `InProgress` until the update finishes. Use GetLayer to check when the `LastUpdateStatus` is
 * `Successful`.
 *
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
 *
 * One of the parameters in the request is not valid.
 *
 * @throws {@link ResourceConflictException} (client fault)
 *
 * The resource already exists, or another operation is in progress.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource specified in the request does not exist.
 *
 * @throws {@link ServiceException} (server fault)
 *
 * The Lambda service encountered an internal error.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The request throughput limit was exceeded. For more information, see [Lambda
 * quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html#api-requests).
 *
 * @throws {@link LambdaServiceException}
 *
 * Base exception class for all service exceptions from Lambda service.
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
