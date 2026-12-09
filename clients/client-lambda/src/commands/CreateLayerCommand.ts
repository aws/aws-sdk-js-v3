// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateLayerRequest, CreateLayerResponse } from "../models/models_0";
import { CreateLayer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateLayerCommand}.
 */
export interface CreateLayerCommandInput extends CreateLayerRequest {}
/**
 * @public
 *
 * The output of {@link CreateLayerCommand}.
 */
export interface CreateLayerCommandOutput extends CreateLayerResponse, __MetadataBearer {}

/**
 * <p>Creates an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a> resource. You can add a description and tags to the layer. You can use tags with attribute-based access control (ABAC) to control access to the layer and its versions. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html">Define permissions based on attributes with ABAC authorization</a>. To add a version to the layer, use <a>PublishLayerVersion</a>.</p> <p>The layer's <code>State</code> is <code>Pending</code> until the layer is ready. Use <a>GetLayer</a> to check when the <code>State</code> is <code>Active</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, CreateLayerCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, CreateLayerCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // CreateLayerRequest
 *   LayerName: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   Tags: { // Tags
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateLayerCommand(input);
 * const response = await client.send(command);
 * // { // CreateLayerResponse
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
 * @param CreateLayerCommandInput - {@link CreateLayerCommandInput}
 * @returns {@link CreateLayerCommandOutput}
 * @see {@link CreateLayerCommandInput} for command's `input` shape.
 * @see {@link CreateLayerCommandOutput} for command's `response` shape.
 * @see {@link LambdaClientResolvedConfig | config} for LambdaClient's `config` shape.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *  <p>One of the parameters in the request is not valid.</p>
 *
 * @throws {@link ResourceConflictException} (client fault)
 *  <p>The resource already exists, or another operation is in progress.</p>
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
export class CreateLayerCommand extends command<CreateLayerCommandInput, CreateLayerCommandOutput>(
  _ep0,
  _mw0,
  "CreateLayer",
  CreateLayer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateLayerRequest;
      output: CreateLayerResponse;
    };
    sdk: {
      input: CreateLayerCommandInput;
      output: CreateLayerCommandOutput;
    };
  };
}
