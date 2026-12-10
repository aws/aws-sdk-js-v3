// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateAgreementAcceptanceInput, CreateAgreementAcceptanceOutput } from "../models/models_0";
import { CreateAgreementAcceptance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAgreementAcceptanceCommand}.
 */
export interface CreateAgreementAcceptanceCommandInput extends CreateAgreementAcceptanceInput {}
/**
 * @public
 *
 * The output of {@link CreateAgreementAcceptanceCommand}.
 */
export interface CreateAgreementAcceptanceCommandOutput extends CreateAgreementAcceptanceOutput, __MetadataBearer {}

/**
 * <p>Accepts an agreement for your account. An account has at most one agreement acceptance for each agreement, in any status. If you withdrew an acceptance, use UpdateAgreementAcceptance to accept again. If AWS revoked your acceptance, you can't create a new one.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EndUserMessagingClient, CreateAgreementAcceptanceCommand } from "@aws-sdk/client-endusermessaging"; // ES Modules import
 * // const { EndUserMessagingClient, CreateAgreementAcceptanceCommand } = require("@aws-sdk/client-endusermessaging"); // CommonJS import
 * // import type { EndUserMessagingClientConfig } from "@aws-sdk/client-endusermessaging";
 * const config = {}; // type is EndUserMessagingClientConfig
 * const client = new EndUserMessagingClient(config);
 * const input = { // CreateAgreementAcceptanceInput
 *   agreementName: "STRING_VALUE", // required
 *   tags: [ // TagList
 *     { // Tag
 *       key: "STRING_VALUE", // required
 *       value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new CreateAgreementAcceptanceCommand(input);
 * const response = await client.send(command);
 * // { // CreateAgreementAcceptanceOutput
 * //   agreementAcceptance: { // AgreementAcceptance
 * //     acceptanceId: "STRING_VALUE", // required
 * //     acceptanceArn: "STRING_VALUE", // required
 * //     accountId: "STRING_VALUE", // required
 * //     homeRegion: "STRING_VALUE",
 * //     acceptanceStatus: "ACCEPTED" || "WITHDRAWN" || "REVOKED", // required
 * //     agreementName: "STRING_VALUE", // required
 * //     acceptedAgreementVersion: "STRING_VALUE", // required
 * //     agreement: { // Agreement
 * //       agreementName: "STRING_VALUE", // required
 * //       agreementVersion: "STRING_VALUE", // required
 * //       agreementUrl: "STRING_VALUE",
 * //       agreementStatus: "ACTIVE" || "INACTIVE" || "ARCHIVED", // required
 * //       archivedAt: new Date("TIMESTAMP"),
 * //       effectiveAt: new Date("TIMESTAMP"),
 * //       expiresAt: new Date("TIMESTAMP"),
 * //     },
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"),
 * //     tags: [ // TagList
 * //       { // Tag
 * //         key: "STRING_VALUE", // required
 * //         value: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateAgreementAcceptanceCommandInput - {@link CreateAgreementAcceptanceCommandInput}
 * @returns {@link CreateAgreementAcceptanceCommandOutput}
 * @see {@link CreateAgreementAcceptanceCommandInput} for command's `input` shape.
 * @see {@link CreateAgreementAcceptanceCommandOutput} for command's `response` shape.
 * @see {@link EndUserMessagingClientResolvedConfig | config} for EndUserMessagingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred during the processing of the request.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded the allowed request rate.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the service. Check your request parameters and retry the request.</p>
 *
 * @throws {@link EndUserMessagingServiceException}
 * <p>Base exception class for all service exceptions from EndUserMessaging service.</p>
 *
 *
 * @public
 */
export class CreateAgreementAcceptanceCommand extends command<CreateAgreementAcceptanceCommandInput, CreateAgreementAcceptanceCommandOutput>(
  _ep0,
  _mw0,
  "CreateAgreementAcceptance",
  CreateAgreementAcceptance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAgreementAcceptanceInput;
      output: CreateAgreementAcceptanceOutput;
    };
    sdk: {
      input: CreateAgreementAcceptanceCommandInput;
      output: CreateAgreementAcceptanceCommandOutput;
    };
  };
}
