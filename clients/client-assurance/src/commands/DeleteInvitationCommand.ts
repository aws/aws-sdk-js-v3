// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteInvitationInput, DeleteInvitationOutput } from "../models/models_0";
import { DeleteInvitation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteInvitationCommand}.
 */
export interface DeleteInvitationCommandInput extends DeleteInvitationInput {}
/**
 * @public
 *
 * The output of {@link DeleteInvitationCommand}.
 */
export interface DeleteInvitationCommandOutput extends DeleteInvitationOutput, __MetadataBearer {}

/**
 * <p>Deletes an invitation or unlinks a connected account for an environment. Call this operation from the environment owner account. This operation is idempotent—deleting an already-removed invitation or connection has no effect.</p> <p>Withdraws a pending invitation or removes an active connection, in any state. After you remove the connection, AWS Assurance no longer evaluates that account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeleteInvitationCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeleteInvitationCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeleteInvitationInput
 *   environmentArn: "STRING_VALUE", // required
 *   inviteeAccountId: "STRING_VALUE", // required
 * };
 * const command = new DeleteInvitationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteInvitationCommandInput - {@link DeleteInvitationCommandInput}
 * @returns {@link DeleteInvitationCommandOutput}
 * @see {@link DeleteInvitationCommandInput} for command's `input` shape.
 * @see {@link DeleteInvitationCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Delete an invitation or unlink an account
 * ```javascript
 * // Unlinks the payments team's member account from the governance environment after the PCI-DSS assessment concludes.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   inviteeAccountId: "444455556666"
 * };
 * const command = new DeleteInvitationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteInvitationCommand extends command<DeleteInvitationCommandInput, DeleteInvitationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteInvitation",
  DeleteInvitation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteInvitationInput;
      output: {};
    };
    sdk: {
      input: DeleteInvitationCommandInput;
      output: DeleteInvitationCommandOutput;
    };
  };
}
