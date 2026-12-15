// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateParticipantTokenRequest, CreateParticipantTokenResponse } from "../models/models_0";
import { CreateParticipantToken$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateParticipantTokenCommand}.
 */
export interface CreateParticipantTokenCommandInput extends CreateParticipantTokenRequest {}
/**
 * @public
 *
 * The output of {@link CreateParticipantTokenCommand}.
 */
export interface CreateParticipantTokenCommandOutput extends CreateParticipantTokenResponse, __MetadataBearer {}

/**
 * Creates an additional token for a specified stage. This can be done after stage creation or when tokens expire. Tokens always are
 * scoped to the stage for which they are created.
 *
 * Encryption keys are owned by Amazon IVS and never used directly by your application.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IVSRealTimeClient, CreateParticipantTokenCommand } from "@aws-sdk/client-ivs-realtime"; // ES Modules import
 * // const { IVSRealTimeClient, CreateParticipantTokenCommand } = require("@aws-sdk/client-ivs-realtime"); // CommonJS import
 * // import type { IVSRealTimeClientConfig } from "@aws-sdk/client-ivs-realtime";
 * const config = {}; // type is IVSRealTimeClientConfig
 * const client = new IVSRealTimeClient(config);
 * const input = { // CreateParticipantTokenRequest
 *   stageArn: "STRING_VALUE", // required
 *   duration: Number("int"),
 *   userId: "STRING_VALUE",
 *   attributes: { // ParticipantTokenAttributes
 *     "<keys>": "STRING_VALUE",
 *   },
 *   capabilities: [ // ParticipantTokenCapabilities
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new CreateParticipantTokenCommand(input);
 * const response = await client.send(command);
 * // { // CreateParticipantTokenResponse
 * //   participantToken: { // ParticipantToken
 * //     participantId: "STRING_VALUE",
 * //     token: "STRING_VALUE",
 * //     userId: "STRING_VALUE",
 * //     attributes: { // ParticipantTokenAttributes
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     duration: Number("int"),
 * //     capabilities: [ // ParticipantTokenCapabilities
 * //       "STRING_VALUE",
 * //     ],
 * //     expirationTime: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateParticipantTokenCommandInput - {@link CreateParticipantTokenCommandInput}
 * @returns {@link CreateParticipantTokenCommandOutput}
 * @see {@link CreateParticipantTokenCommandInput} for command's `input` shape.
 * @see {@link CreateParticipantTokenCommandOutput} for command's `response` shape.
 * @see {@link IVSRealTimeClientResolvedConfig | config} for IVSRealTimeClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * User does not have sufficient access to perform this action.
 *
 * @throws {@link PendingVerification} (client fault)
 *
 * Your account is pending verification.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Request references a resource which does not exist.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * Request would cause a service quota to be exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by an Amazon Web Services service.
 *
 * @throws {@link IVSRealTimeServiceException}
 *
 * Base exception class for all service exceptions from IVSRealTime service.
 *
 * @public
 */
export class CreateParticipantTokenCommand extends command<CreateParticipantTokenCommandInput, CreateParticipantTokenCommandOutput>(
  _ep0,
  _mw0,
  "CreateParticipantToken",
  CreateParticipantToken$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateParticipantTokenRequest;
      output: CreateParticipantTokenResponse;
    };
    sdk: {
      input: CreateParticipantTokenCommandInput;
      output: CreateParticipantTokenCommandOutput;
    };
  };
}
