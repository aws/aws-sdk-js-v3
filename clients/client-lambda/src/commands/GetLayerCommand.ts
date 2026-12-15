// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetLayerRequest, GetLayerResponse } from "../models/models_0";
import { GetLayer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetLayerCommand}.
 */
export interface GetLayerCommandInput extends GetLayerRequest {}
/**
 * @public
 *
 * The output of {@link GetLayerCommand}.
 */
export interface GetLayerCommandOutput extends GetLayerResponse, __MetadataBearer {}

/**
 * <p>Gets information about an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a> resource, including its state and description. To get information about a version of the layer, use <a>GetLayerVersion</a>.</p> <p>If the layer name has versions but no layer resource, GetLayer returns <code>ResourceNotFoundException</code>. To get information about those versions, use <a>ListLayerVersions</a> and <a>GetLayerVersion</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, GetLayerCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, GetLayerCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // GetLayerRequest
 *   LayerName: "STRING_VALUE", // required
 * };
 * const command = new GetLayerCommand(input);
 * const response = await client.send(command);
 * // { // GetLayerResponse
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
 * @param GetLayerCommandInput - {@link GetLayerCommandInput}
 * @returns {@link GetLayerCommandOutput}
 * @see {@link GetLayerCommandInput} for command's `input` shape.
 * @see {@link GetLayerCommandOutput} for command's `response` shape.
 * @see {@link LambdaClientResolvedConfig | config} for LambdaClient's `config` shape.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *  <p>One of the parameters in the request is not valid.</p>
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
export class GetLayerCommand extends command<GetLayerCommandInput, GetLayerCommandOutput>(
  _ep0,
  _mw0,
  "GetLayer",
  GetLayer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetLayerRequest;
      output: GetLayerResponse;
    };
    sdk: {
      input: GetLayerCommandInput;
      output: GetLayerCommandOutput;
    };
  };
}
