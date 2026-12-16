// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteLayerRequest, DeleteLayerResponse } from "../models/models_0";
import { DeleteLayer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteLayerCommand}.
 */
export interface DeleteLayerCommandInput extends DeleteLayerRequest {}
/**
 * @public
 *
 * The output of {@link DeleteLayerCommand}.
 */
export interface DeleteLayerCommandOutput extends DeleteLayerResponse, __MetadataBearer {}

/**
 * Deletes an [Lambda layer](https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html) resource and all of its versions.
 * Lambda also deletes the permissions of each version and the tags of the layer.
 *
 * The layer enters the `Deleting` state and might not be deleted immediately. You can't recover a deleted layer. After you delete a
 * layer, it can take several minutes before you can create a layer with the same name. If the layer name has versions but no layer
 * resource, `DeleteLayer` returns `ResourceNotFoundException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, DeleteLayerCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, DeleteLayerCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // DeleteLayerRequest
 *   LayerName: "STRING_VALUE", // required
 * };
 * const command = new DeleteLayerCommand(input);
 * const response = await client.send(command);
 * // { // DeleteLayerResponse
 * //   LayerName: "STRING_VALUE",
 * //   LayerArn: "STRING_VALUE",
 * //   Description: "STRING_VALUE",
 * //   State: "Active" || "Deleting" || "Failed" || "Pending",
 * //   LastModified: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteLayerCommandInput - {@link DeleteLayerCommandInput}
 * @returns {@link DeleteLayerCommandOutput}
 * @see {@link DeleteLayerCommandInput} for command's `input` shape.
 * @see {@link DeleteLayerCommandOutput} for command's `response` shape.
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
export class DeleteLayerCommand extends command<DeleteLayerCommandInput, DeleteLayerCommandOutput>(
  _ep0,
  _mw0,
  "DeleteLayer",
  DeleteLayer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteLayerRequest;
      output: DeleteLayerResponse;
    };
    sdk: {
      input: DeleteLayerCommandInput;
      output: DeleteLayerCommandOutput;
    };
  };
}
