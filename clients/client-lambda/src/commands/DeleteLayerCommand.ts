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
 * <p>Deletes an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a> resource and all of its versions. Lambda also deletes the permissions of each version and the tags of the layer.</p> <p>The layer enters the <code>Deleting</code> state and might not be deleted immediately. You can't recover a deleted layer. If the layer name has versions but no layer resource, <code>DeleteLayer</code> returns <code>ResourceNotFoundException</code>.</p>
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
