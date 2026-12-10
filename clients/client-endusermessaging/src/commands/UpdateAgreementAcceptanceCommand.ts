// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAgreementAcceptanceInput, UpdateAgreementAcceptanceOutput } from "../models/models_0";
import { UpdateAgreementAcceptance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAgreementAcceptanceCommand}.
 */
export interface UpdateAgreementAcceptanceCommandInput extends UpdateAgreementAcceptanceInput {}
/**
 * @public
 *
 * The output of {@link UpdateAgreementAcceptanceCommand}.
 */
export interface UpdateAgreementAcceptanceCommandOutput extends UpdateAgreementAcceptanceOutput, __MetadataBearer {}

/**
 * <p>Withdraws an agreement acceptance, accepts again after a withdrawal, or accepts the latest version of the agreement. You can't update an agreement acceptance while its status is REVOKED.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EndUserMessagingClient, UpdateAgreementAcceptanceCommand } from "@aws-sdk/client-endusermessaging"; // ES Modules import
 * // const { EndUserMessagingClient, UpdateAgreementAcceptanceCommand } = require("@aws-sdk/client-endusermessaging"); // CommonJS import
 * // import type { EndUserMessagingClientConfig } from "@aws-sdk/client-endusermessaging";
 * const config = {}; // type is EndUserMessagingClientConfig
 * const client = new EndUserMessagingClient(config);
 * const input = { // UpdateAgreementAcceptanceInput
 *   acceptanceId: "STRING_VALUE", // required
 *   acceptanceStatus: "ACCEPTED" || "WITHDRAWN" || "REVOKED",
 *   acceptedAgreementVersion: "STRING_VALUE",
 * };
 * const command = new UpdateAgreementAcceptanceCommand(input);
 * const response = await client.send(command);
 * // { // UpdateAgreementAcceptanceOutput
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
 * @param UpdateAgreementAcceptanceCommandInput - {@link UpdateAgreementAcceptanceCommandInput}
 * @returns {@link UpdateAgreementAcceptanceCommandOutput}
 * @see {@link UpdateAgreementAcceptanceCommandInput} for command's `input` shape.
 * @see {@link UpdateAgreementAcceptanceCommandOutput} for command's `response` shape.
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
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request references a resource that does not exist. Verify that the resource identifier is correct and try your request again.</p>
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
export class UpdateAgreementAcceptanceCommand extends command<UpdateAgreementAcceptanceCommandInput, UpdateAgreementAcceptanceCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAgreementAcceptance",
  UpdateAgreementAcceptance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAgreementAcceptanceInput;
      output: UpdateAgreementAcceptanceOutput;
    };
    sdk: {
      input: UpdateAgreementAcceptanceCommandInput;
      output: UpdateAgreementAcceptanceCommandOutput;
    };
  };
}
