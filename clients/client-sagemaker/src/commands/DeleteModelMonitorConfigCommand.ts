// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteModelMonitorConfigRequest, DeleteModelMonitorConfigResponse } from "../models/models_2";
import { DeleteModelMonitorConfig$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteModelMonitorConfigCommand}.
 */
export interface DeleteModelMonitorConfigCommandInput extends DeleteModelMonitorConfigRequest {}
/**
 * @public
 *
 * The output of {@link DeleteModelMonitorConfigCommand}.
 */
export interface DeleteModelMonitorConfigCommandOutput extends DeleteModelMonitorConfigResponse, __MetadataBearer {}

/**
 * <p>Deletes a model monitor configuration. You identify the configuration by its name or Amazon Resource Name (ARN). Deletion is asynchronous: the status of the configuration changes to <code>Deleting</code>, and SageMaker AI removes the configuration when deletion completes. The response is empty.</p> <note> <p>This operation is in public preview release for Amazon SageMaker AI and is subject to change. This feature is not recommended for production environments.</p> </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, DeleteModelMonitorConfigCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, DeleteModelMonitorConfigCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // DeleteModelMonitorConfigRequest
 *   ModelMonitorConfigNameOrArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteModelMonitorConfigCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteModelMonitorConfigCommandInput - {@link DeleteModelMonitorConfigCommandInput}
 * @returns {@link DeleteModelMonitorConfigCommandOutput}
 * @see {@link DeleteModelMonitorConfigCommandInput} for command's `input` shape.
 * @see {@link DeleteModelMonitorConfigCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict when you attempted to modify a SageMaker entity such as an <code>Experiment</code> or <code>Artifact</code>.</p>
 *
 * @throws {@link ResourceNotFound} (client fault)
 *  <p>Resource being access is not found.</p>
 *
 * @throws {@link SageMakerServiceException}
 * <p>Base exception class for all service exceptions from SageMaker service.</p>
 *
 *
 * @public
 */
export class DeleteModelMonitorConfigCommand extends command<DeleteModelMonitorConfigCommandInput, DeleteModelMonitorConfigCommandOutput>(
  _ep0,
  _mw0,
  "DeleteModelMonitorConfig",
  DeleteModelMonitorConfig$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteModelMonitorConfigRequest;
      output: {};
    };
    sdk: {
      input: DeleteModelMonitorConfigCommandInput;
      output: DeleteModelMonitorConfigCommandOutput;
    };
  };
}
