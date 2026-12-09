// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RedrivePipelineExecutionRequest, RedrivePipelineExecutionResponse } from "../models/models_1";
import { RedrivePipelineExecution$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RedrivePipelineExecutionCommand}.
 */
export interface RedrivePipelineExecutionCommandInput extends RedrivePipelineExecutionRequest {}
/**
 * @public
 *
 * The output of {@link RedrivePipelineExecutionCommand}.
 */
export interface RedrivePipelineExecutionCommandOutput extends RedrivePipelineExecutionResponse, __MetadataBearer {}

/**
 * <p>Re-runs the failed compute nodes of a pipeline execution in place, on the same pipeline
 * execution. Compute nodes that succeeded are not re-run, and compute nodes that were blocked
 * by a failure run after their parents succeed. The execution keeps its inputs.</p>
 * <p>When computeNodeNames is omitted, every compute node that is FAILED at the time of the call
 * is re-run. When computeNodeNames is provided, only the named compute nodes are re-run. In both
 * cases the pipeline execution can be FAILED or RUNNING.</p>
 * <p>A FAILED pipeline execution can be re-driven only while its retained artifacts have not expired or
 * been deleted. Calling it on an execution in any state other than FAILED or RUNNING returns a
 * conflict error. Calling it on a FAILED execution whose retained artifacts have expired,
 * are being deleted or have been deleted returns a conflict error. Calling it when no compute node is
 * FAILED, or when a named compute node is not FAILED (for example, because it is already being re-run),
 * returns a conflict error. This operation is asynchronous; use DescribePipelineExecution to see the
 * execution status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IoTSiteWiseClient, RedrivePipelineExecutionCommand } from "@aws-sdk/client-iotsitewise"; // ES Modules import
 * // const { IoTSiteWiseClient, RedrivePipelineExecutionCommand } = require("@aws-sdk/client-iotsitewise"); // CommonJS import
 * // import type { IoTSiteWiseClientConfig } from "@aws-sdk/client-iotsitewise";
 * const config = {}; // type is IoTSiteWiseClientConfig
 * const client = new IoTSiteWiseClient(config);
 * const input = { // RedrivePipelineExecutionRequest
 *   workspaceName: "STRING_VALUE", // required
 *   pipelineName: "STRING_VALUE", // required
 *   pipelineExecutionId: "STRING_VALUE", // required
 *   computeNodeNames: [ // RedriveComputeNodeNameList
 *     "STRING_VALUE",
 *   ],
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new RedrivePipelineExecutionCommand(input);
 * const response = await client.send(command);
 * // { // RedrivePipelineExecutionResponse
 * //   pipelineExecutionId: "STRING_VALUE", // required
 * //   computeNodeNames: [ // RedriveComputeNodeNameList // required
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param RedrivePipelineExecutionCommandInput - {@link RedrivePipelineExecutionCommandInput}
 * @returns {@link RedrivePipelineExecutionCommandOutput}
 * @see {@link RedrivePipelineExecutionCommandInput} for command's `input` shape.
 * @see {@link RedrivePipelineExecutionCommandOutput} for command's `response` shape.
 * @see {@link IoTSiteWiseClientResolvedConfig | config} for IoTSiteWiseClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access is denied.</p>
 *
 * @throws {@link ConflictingOperationException} (client fault)
 *  <p>Your request has conflicting operations. This can occur if you're trying to perform more
 *       than one operation on the same resource at the same time.</p>
 *
 * @throws {@link InternalFailureException} (server fault)
 *  <p>IoT SiteWise can't process your request right now. Try again later.</p>
 *
 * @throws {@link InvalidRequestException} (client fault)
 *  <p>The request isn't valid. This can occur if your request contains malformed JSON or
 *       unsupported characters. Check your request and try again.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>You've reached the quota for a resource. For example, this can occur if you're trying to
 *       associate more than the allowed number of child assets or attempting to create more than the
 *       allowed number of properties for an asset model.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource can't be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>Your request exceeded a rate limit. For example, you might have exceeded the number of
 *       IoT SiteWise assets that can be created per second, the allowed number of messages per second, and so
 *       on.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>
 *
 * @throws {@link IoTSiteWiseServiceException}
 * <p>Base exception class for all service exceptions from IoTSiteWise service.</p>
 *
 *
 * @example Re-drive the failed compute nodes of a pipeline execution
 * ```javascript
 * // Re-runs every compute node that is FAILED in the pipeline execution. Omit computeNodeNames to re-run all failed compute nodes.
 * const input = {
 *   pipelineExecutionId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   pipelineName: "my-pipeline",
 *   workspaceName: "my-workspace"
 * };
 * const command = new RedrivePipelineExecutionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   computeNodeNames: [
 *     "transform-node"
 *   ],
 *   pipelineExecutionId: "a1b2c3d4-5678-90ab-cdef-111122223333"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class RedrivePipelineExecutionCommand extends command<RedrivePipelineExecutionCommandInput, RedrivePipelineExecutionCommandOutput>(
  _ep0,
  _mw0,
  "RedrivePipelineExecution",
  RedrivePipelineExecution$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RedrivePipelineExecutionRequest;
      output: RedrivePipelineExecutionResponse;
    };
    sdk: {
      input: RedrivePipelineExecutionCommandInput;
      output: RedrivePipelineExecutionCommandOutput;
    };
  };
}
