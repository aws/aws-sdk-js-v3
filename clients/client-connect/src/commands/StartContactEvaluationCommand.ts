// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartContactEvaluationRequest, StartContactEvaluationResponse } from "../models/models_3";
import { StartContactEvaluation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartContactEvaluationCommand}.
 */
export interface StartContactEvaluationCommandInput extends StartContactEvaluationRequest {}
/**
 * @public
 *
 * The output of {@link StartContactEvaluationCommand}.
 */
export interface StartContactEvaluationCommandOutput extends StartContactEvaluationResponse, __MetadataBearer {}

/**
 * <p>Starts an empty evaluation in the specified Connect Customer instance, using the given evaluation form for the
 *    particular contact. The evaluation form version used for the contact evaluation corresponds to the currently
 *    activated version. If no version is activated for the evaluation form, the contact evaluation cannot be started. </p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, StartContactEvaluationCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, StartContactEvaluationCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // StartContactEvaluationRequest
 *   InstanceId: "STRING_VALUE", // required
 *   ContactId: "STRING_VALUE", // required
 *   EvaluationFormId: "STRING_VALUE", // required
 *   ContactParticipant: { // EvaluationContactParticipant
 *     ContactParticipantRole: "AGENT" || "SYSTEM" || "CUSTOM_BOT" || "CUSTOMER" || "LEX_BOT" || "AI_AGENT",
 *     ContactParticipantId: "STRING_VALUE",
 *   },
 *   AutoEvaluationConfiguration: { // AutoEvaluationConfiguration
 *     Enabled: true || false, // required
 *   },
 *   ClientToken: "STRING_VALUE",
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new StartContactEvaluationCommand(input);
 * const response = await client.send(command);
 * // { // StartContactEvaluationResponse
 * //   EvaluationId: "STRING_VALUE", // required
 * //   EvaluationArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param StartContactEvaluationCommandInput - {@link StartContactEvaluationCommandInput}
 * @returns {@link StartContactEvaluationCommandOutput}
 * @see {@link StartContactEvaluationCommandInput} for command's `input` shape.
 * @see {@link StartContactEvaluationCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>Request processing failed because of an error or failure with the service.</p>
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>One or more of the specified parameters are not valid.</p>
 *
 * @throws {@link ResourceConflictException} (client fault)
 *  <p>A resource already has that name.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The service quota has been exceeded.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The throttling limit has been exceeded.</p>
 *
 * @throws {@link ConnectServiceException}
 * <p>Base exception class for all service exceptions from Connect service.</p>
 *
 *
 * @public
 */
export class StartContactEvaluationCommand extends command<StartContactEvaluationCommandInput, StartContactEvaluationCommandOutput>(
  _ep0,
  _mw0,
  "StartContactEvaluation",
  StartContactEvaluation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartContactEvaluationRequest;
      output: StartContactEvaluationResponse;
    };
    sdk: {
      input: StartContactEvaluationCommandInput;
      output: StartContactEvaluationCommandOutput;
    };
  };
}
