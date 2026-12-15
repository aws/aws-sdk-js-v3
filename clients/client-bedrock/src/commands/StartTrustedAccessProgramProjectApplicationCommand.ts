// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  StartTrustedAccessProgramProjectApplicationRequest,
  StartTrustedAccessProgramProjectApplicationResponse,
} from "../models/models_1";
import { StartTrustedAccessProgramProjectApplication$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartTrustedAccessProgramProjectApplicationCommand}.
 */
export interface StartTrustedAccessProgramProjectApplicationCommandInput extends StartTrustedAccessProgramProjectApplicationRequest {}
/**
 * @public
 *
 * The output of {@link StartTrustedAccessProgramProjectApplicationCommand}.
 */
export interface StartTrustedAccessProgramProjectApplicationCommandOutput extends StartTrustedAccessProgramProjectApplicationResponse, __MetadataBearer {}

/**
 * Prepare a provider application handoff for a named project. The project must be active in this Region and owned by the calling account.
 * Archived projects return ValidationException. This does not submit an application, grant eligibility, or change enrollment. Programs
 * without self-service applications return ValidationException with guidance to contact the AWS account team. Repeated calls can issue
 * fresh tokens. Successful responses use Cache-Control: no-store.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockClient, StartTrustedAccessProgramProjectApplicationCommand } from "@aws-sdk/client-bedrock"; // ES Modules import
 * // const { BedrockClient, StartTrustedAccessProgramProjectApplicationCommand } = require("@aws-sdk/client-bedrock"); // CommonJS import
 * // import type { BedrockClientConfig } from "@aws-sdk/client-bedrock";
 * const config = {}; // type is BedrockClientConfig
 * const client = new BedrockClient(config);
 * const input = { // StartTrustedAccessProgramProjectApplicationRequest
 *   programIdentifier: "STRING_VALUE", // required
 *   projectIdentifier: "STRING_VALUE", // required
 * };
 * const command = new StartTrustedAccessProgramProjectApplicationCommand(input);
 * const response = await client.send(command);
 * // { // StartTrustedAccessProgramProjectApplicationResponse
 * //   result: { // TrustedAccessProgramApplicationResult Union: only one key present
 * //     providerHandoff: { // TrustedAccessProgramProviderHandoff
 * //       enrollmentUrl: "STRING_VALUE",
 * //       applicationToken: "STRING_VALUE", // required
 * //       applicationTokenExpiresAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param StartTrustedAccessProgramProjectApplicationCommandInput - {@link StartTrustedAccessProgramProjectApplicationCommandInput}
 * @returns {@link StartTrustedAccessProgramProjectApplicationCommandOutput}
 * @see {@link StartTrustedAccessProgramProjectApplicationCommandInput} for command's `input` shape.
 * @see {@link StartTrustedAccessProgramProjectApplicationCommandOutput} for command's `response` shape.
 * @see {@link BedrockClientResolvedConfig | config} for BedrockClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The request is denied because of missing access permissions.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred. Retry your request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource Amazon Resource Name (ARN) was not found. Check the Amazon Resource Name (ARN) and try your request again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The number of requests exceeds the limit. Resubmit your request later.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Input validation failed. Check your request parameters and retry the request.
 *
 * @throws {@link BedrockServiceException}
 *
 * Base exception class for all service exceptions from Bedrock service.
 *
 * @public
 */
export class StartTrustedAccessProgramProjectApplicationCommand extends command<StartTrustedAccessProgramProjectApplicationCommandInput, StartTrustedAccessProgramProjectApplicationCommandOutput>(
  _ep0,
  _mw0,
  "StartTrustedAccessProgramProjectApplication",
  StartTrustedAccessProgramProjectApplication$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartTrustedAccessProgramProjectApplicationRequest;
      output: StartTrustedAccessProgramProjectApplicationResponse;
    };
    sdk: {
      input: StartTrustedAccessProgramProjectApplicationCommandInput;
      output: StartTrustedAccessProgramProjectApplicationCommandOutput;
    };
  };
}
