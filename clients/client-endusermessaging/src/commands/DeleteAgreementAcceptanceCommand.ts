// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAgreementAcceptanceInput, DeleteAgreementAcceptanceOutput } from "../models/models_0";
import { DeleteAgreementAcceptance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAgreementAcceptanceCommand}.
 */
export interface DeleteAgreementAcceptanceCommandInput extends DeleteAgreementAcceptanceInput {}
/**
 * @public
 *
 * The output of {@link DeleteAgreementAcceptanceCommand}.
 */
export interface DeleteAgreementAcceptanceCommandOutput extends DeleteAgreementAcceptanceOutput, __MetadataBearer {}

/**
 * <p>Deletes an agreement acceptance. A later CreateAgreementAcceptance returns a new ID. You can't delete an agreement acceptance while its status is REVOKED. To withdraw your acceptance but keep the record visible, use UpdateAgreementAcceptance with an acceptanceStatus of WITHDRAWN.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EndUserMessagingClient, DeleteAgreementAcceptanceCommand } from "@aws-sdk/client-endusermessaging"; // ES Modules import
 * // const { EndUserMessagingClient, DeleteAgreementAcceptanceCommand } = require("@aws-sdk/client-endusermessaging"); // CommonJS import
 * // import type { EndUserMessagingClientConfig } from "@aws-sdk/client-endusermessaging";
 * const config = {}; // type is EndUserMessagingClientConfig
 * const client = new EndUserMessagingClient(config);
 * const input = { // DeleteAgreementAcceptanceInput
 *   acceptanceId: "STRING_VALUE", // required
 * };
 * const command = new DeleteAgreementAcceptanceCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAgreementAcceptanceCommandInput - {@link DeleteAgreementAcceptanceCommandInput}
 * @returns {@link DeleteAgreementAcceptanceCommandOutput}
 * @see {@link DeleteAgreementAcceptanceCommandInput} for command's `input` shape.
 * @see {@link DeleteAgreementAcceptanceCommandOutput} for command's `response` shape.
 * @see {@link EndUserMessagingClientResolvedConfig | config} for EndUserMessagingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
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
export class DeleteAgreementAcceptanceCommand extends command<DeleteAgreementAcceptanceCommandInput, DeleteAgreementAcceptanceCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAgreementAcceptance",
  DeleteAgreementAcceptance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAgreementAcceptanceInput;
      output: {};
    };
    sdk: {
      input: DeleteAgreementAcceptanceCommandInput;
      output: DeleteAgreementAcceptanceCommandOutput;
    };
  };
}
