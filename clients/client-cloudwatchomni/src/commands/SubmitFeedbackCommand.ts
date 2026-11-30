// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SubmitFeedbackInput, SubmitFeedbackOutput } from "../models/models_1";
import { SubmitFeedback$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SubmitFeedbackCommand}.
 */
export interface SubmitFeedbackCommandInput extends SubmitFeedbackInput {}
/**
 * @public
 *
 * The output of {@link SubmitFeedbackCommand}.
 */
export interface SubmitFeedbackCommandOutput extends SubmitFeedbackOutput, __MetadataBearer {}

/**
 * This operation is in preview release for Amazon CloudWatch Omni and is subject to change.
 *
 * Sends feedback about the CloudWatch Omni observability experience. Describe what was
 * helpful, wrong, or missing in the `text` member. The feedback is recorded against the
 * calling account, which is taken from the caller's identity rather than from the request.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, SubmitFeedbackCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, SubmitFeedbackCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // SubmitFeedbackInput
 *   text: "STRING_VALUE", // required
 * };
 * const command = new SubmitFeedbackCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param SubmitFeedbackCommandInput - {@link SubmitFeedbackCommandInput}
 * @returns {@link SubmitFeedbackCommandOutput}
 * @see {@link SubmitFeedbackCommandInput} for command's `input` shape.
 * @see {@link SubmitFeedbackCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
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
 * @example Send free-text feedback
 * ```javascript
 * // The following example sends a free-text comment about an observability finding. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   text: "The observation for the checkout service identified the wrong root cause."
 * };
 * const command = new SubmitFeedbackCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class SubmitFeedbackCommand extends command<SubmitFeedbackCommandInput, SubmitFeedbackCommandOutput>(
  _ep0,
  _mw0,
  "SubmitFeedback",
  SubmitFeedback$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SubmitFeedbackInput;
      output: {};
    };
    sdk: {
      input: SubmitFeedbackCommandInput;
      output: SubmitFeedbackCommandOutput;
    };
  };
}
