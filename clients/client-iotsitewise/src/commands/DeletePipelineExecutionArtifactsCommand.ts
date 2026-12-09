// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeletePipelineExecutionArtifactsRequest,
  DeletePipelineExecutionArtifactsResponse,
} from "../models/models_0";
import { DeletePipelineExecutionArtifacts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeletePipelineExecutionArtifactsCommand}.
 */
export interface DeletePipelineExecutionArtifactsCommandInput extends DeletePipelineExecutionArtifactsRequest {}
/**
 * @public
 *
 * The output of {@link DeletePipelineExecutionArtifactsCommand}.
 */
export interface DeletePipelineExecutionArtifactsCommandOutput extends DeletePipelineExecutionArtifactsResponse, __MetadataBearer {}

/**
 * <p>Deletes the retained artifacts of a FAILED pipeline execution before their retention period ends,
 * including the shared storage that its compute nodes used. The pipeline execution remains FAILED, but
 * it can no longer be re-driven once deletion begins. This operation is asynchronous: it returns
 * DELETING while the retained artifacts are being deleted and DELETED once they are deleted. This
 * operation is idempotent: calling it when retained artifacts are already DELETING or DELETED returns
 * success with the current status. Calling it on an execution that is not FAILED returns a conflict
 * error. Use DescribePipelineExecution to check the deletion status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IoTSiteWiseClient, DeletePipelineExecutionArtifactsCommand } from "@aws-sdk/client-iotsitewise"; // ES Modules import
 * // const { IoTSiteWiseClient, DeletePipelineExecutionArtifactsCommand } = require("@aws-sdk/client-iotsitewise"); // CommonJS import
 * // import type { IoTSiteWiseClientConfig } from "@aws-sdk/client-iotsitewise";
 * const config = {}; // type is IoTSiteWiseClientConfig
 * const client = new IoTSiteWiseClient(config);
 * const input = { // DeletePipelineExecutionArtifactsRequest
 *   workspaceName: "STRING_VALUE", // required
 *   pipelineName: "STRING_VALUE", // required
 *   pipelineExecutionId: "STRING_VALUE", // required
 * };
 * const command = new DeletePipelineExecutionArtifactsCommand(input);
 * const response = await client.send(command);
 * // { // DeletePipelineExecutionArtifactsResponse
 * //   artifactsPersistenceStatus: "AVAILABLE" || "DELETING" || "DELETED", // required
 * // };
 *
 * ```
 *
 * @param DeletePipelineExecutionArtifactsCommandInput - {@link DeletePipelineExecutionArtifactsCommandInput}
 * @returns {@link DeletePipelineExecutionArtifactsCommandOutput}
 * @see {@link DeletePipelineExecutionArtifactsCommandInput} for command's `input` shape.
 * @see {@link DeletePipelineExecutionArtifactsCommandOutput} for command's `response` shape.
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
 * @example Delete the retained artifacts of a failed pipeline execution
 * ```javascript
 * // Starts deleting the retained artifacts of a FAILED pipeline execution. The status is DELETING until deletion finishes.
 * const input = {
 *   pipelineExecutionId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   pipelineName: "my-pipeline",
 *   workspaceName: "my-workspace"
 * };
 * const command = new DeletePipelineExecutionArtifactsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   artifactsPersistenceStatus: "DELETING"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeletePipelineExecutionArtifactsCommand extends command<DeletePipelineExecutionArtifactsCommandInput, DeletePipelineExecutionArtifactsCommandOutput>(
  _ep0,
  _mw0,
  "DeletePipelineExecutionArtifacts",
  DeletePipelineExecutionArtifacts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeletePipelineExecutionArtifactsRequest;
      output: DeletePipelineExecutionArtifactsResponse;
    };
    sdk: {
      input: DeletePipelineExecutionArtifactsCommandInput;
      output: DeletePipelineExecutionArtifactsCommandOutput;
    };
  };
}
