// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteExperimentInput, DeleteExperimentOutput } from "../models/models_0";
import { DeleteExperiment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteExperimentCommand}.
 */
export interface DeleteExperimentCommandInput extends DeleteExperimentInput {}
/**
 * @public
 *
 * The output of {@link DeleteExperimentCommand}.
 */
export interface DeleteExperimentCommandOutput extends DeleteExperimentOutput, __MetadataBearer {}

/**
 * Deletes an experiment and its runs.
 *
 * The runs' stored results and cases are also deleted; records in the caller's log group are kept. Fails with a
 * ConflictException while a run is RUNNING or STOPPING; stop the runs first. Deleting an experiment that does not
 * exist or was already deleted succeeds.
 *
 * A large experiment can take more than one call: while the delete is still in progress, the call fails with a
 * ConflictException (DELETE_IN_PROGRESS), and repeating the call continues it.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, DeleteExperimentCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, DeleteExperimentCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // DeleteExperimentInput
 *   experimentId: "STRING_VALUE", // required
 * };
 * const command = new DeleteExperimentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteExperimentCommandInput - {@link DeleteExperimentCommandInput}
 * @returns {@link DeleteExperimentCommandOutput}
 * @see {@link DeleteExperimentCommandInput} for command's `input` shape.
 * @see {@link DeleteExperimentCommandOutput} for command's `response` shape.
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
 * @example Delete an experiment
 * ```javascript
 * // The following example deletes an experiment that has no RUNNING or STOPPING runs. The response is empty. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   experimentId: "exp-01JC8Z5V7Q3M9K2T4R6W8Y0ABC"
 * };
 * const command = new DeleteExperimentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteExperimentCommand extends command<DeleteExperimentCommandInput, DeleteExperimentCommandOutput>(
  _ep0,
  _mw0,
  "DeleteExperiment",
  DeleteExperiment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteExperimentInput;
      output: {};
    };
    sdk: {
      input: DeleteExperimentCommandInput;
      output: DeleteExperimentCommandOutput;
    };
  };
}
