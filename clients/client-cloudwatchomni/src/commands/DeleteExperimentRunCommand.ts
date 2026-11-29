// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteExperimentRunInput, DeleteExperimentRunOutput } from "../models/models_0";
import { DeleteExperimentRun$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteExperimentRunCommand}.
 */
export interface DeleteExperimentRunCommandInput extends DeleteExperimentRunInput {}
/**
 * @public
 *
 * The output of {@link DeleteExperimentRunCommand}.
 */
export interface DeleteExperimentRunCommandOutput extends DeleteExperimentRunOutput, __MetadataBearer {}

/**
 * Deletes a run that has ended.
 *
 * Also deletes the run's stored results and cases, and the live control run of a target run.
 * Records in the experiment's results log group, in the log stream \{experimentId\}/\{runId\}, are
 * kept, so a deleted run's ID cannot be reused: PutExperimentRunResults fails with a
 * ConflictException (RUN_ID_DELETED). Deleting a run that does not exist or was already deleted
 * succeeds, but the experiment must exist.
 *
 * Fails with a ConflictException (RUN_ACTIVE) while the run is RUNNING or STOPPING; stop or
 * complete it first. Also fails with RUN_REFERENCED for a live control run while its target run
 * exists, and for the control of a RUNNING or STOPPING run. A run with many cases can need more
 * than one call: DELETE_IN_PROGRESS means the delete is still in progress, and repeating the call
 * continues it.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, DeleteExperimentRunCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, DeleteExperimentRunCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // DeleteExperimentRunInput
 *   experimentId: "STRING_VALUE", // required
 *   runId: "STRING_VALUE", // required
 * };
 * const command = new DeleteExperimentRunCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteExperimentRunCommandInput - {@link DeleteExperimentRunCommandInput}
 * @returns {@link DeleteExperimentRunCommandOutput}
 * @see {@link DeleteExperimentRunCommandInput} for command's `input` shape.
 * @see {@link DeleteExperimentRunCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example Delete a run
 * ```javascript
 * // The following example deletes a reported run that has ended. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   experimentId: "exp-01JD8K3M5N7P9Q2R4S6T8V0W1X",
 *   runId: "ci-build-4821"
 * };
 * const command = new DeleteExperimentRunCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteExperimentRunCommand extends command<DeleteExperimentRunCommandInput, DeleteExperimentRunCommandOutput>(
  _ep0,
  _mw0,
  "DeleteExperimentRun",
  DeleteExperimentRun$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteExperimentRunInput;
      output: {};
    };
    sdk: {
      input: DeleteExperimentRunCommandInput;
      output: DeleteExperimentRunCommandOutput;
    };
  };
}
