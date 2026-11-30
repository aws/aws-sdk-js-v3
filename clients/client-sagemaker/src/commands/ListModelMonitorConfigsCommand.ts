// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListModelMonitorConfigsRequest, ListModelMonitorConfigsResponse } from "../models/models_4";
import { ListModelMonitorConfigs$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListModelMonitorConfigsCommand}.
 */
export interface ListModelMonitorConfigsCommandInput extends ListModelMonitorConfigsRequest {}
/**
 * @public
 *
 * The output of {@link ListModelMonitorConfigsCommand}.
 */
export interface ListModelMonitorConfigsCommandOutput extends ListModelMonitorConfigsResponse, __MetadataBearer {}

/**
 * <p>Lists the model monitor configurations that are attached to a single target, a SageMaker AI endpoint or an Amazon Bedrock model, in your account. SageMaker AI lists the configurations newest first. Results are paginated. To get the next page, use <code>NextToken</code>. A target can have more than one configuration, so the response includes every configuration that is attached to the target that you specify.</p> <note> <p>This operation is in public preview release for Amazon SageMaker AI and is subject to change. This feature is not recommended for production environments.</p> </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, ListModelMonitorConfigsCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, ListModelMonitorConfigsCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // ListModelMonitorConfigsRequest
 *   TargetType: "SageMakerEndpoint" || "BedrockModel", // required
 *   TargetName: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new ListModelMonitorConfigsCommand(input);
 * const response = await client.send(command);
 * // { // ListModelMonitorConfigsResponse
 * //   ModelMonitorConfigSummaries: [ // ModelMonitorConfigSummaryList // required
 * //     { // ModelMonitorConfigSummary
 * //       ModelMonitorConfigArn: "STRING_VALUE", // required
 * //       ModelMonitorConfigName: "STRING_VALUE", // required
 * //       Status: "Creating" || "Active" || "Inactive" || "Updating" || "Deleting" || "Failed" || "DeleteFailed", // required
 * //       Target: { // ModelMonitorTarget
 * //         TargetType: "SageMakerEndpoint" || "BedrockModel", // required
 * //         TargetName: "STRING_VALUE", // required
 * //       },
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListModelMonitorConfigsCommandInput - {@link ListModelMonitorConfigsCommandInput}
 * @returns {@link ListModelMonitorConfigsCommandOutput}
 * @see {@link ListModelMonitorConfigsCommandInput} for command's `input` shape.
 * @see {@link ListModelMonitorConfigsCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link SageMakerServiceException}
 * <p>Base exception class for all service exceptions from SageMaker service.</p>
 *
 *
 * @public
 */
export class ListModelMonitorConfigsCommand extends command<ListModelMonitorConfigsCommandInput, ListModelMonitorConfigsCommandOutput>(
  _ep0,
  _mw0,
  "ListModelMonitorConfigs",
  ListModelMonitorConfigs$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListModelMonitorConfigsRequest;
      output: ListModelMonitorConfigsResponse;
    };
    sdk: {
      input: ListModelMonitorConfigsCommandInput;
      output: ListModelMonitorConfigsCommandOutput;
    };
  };
}
