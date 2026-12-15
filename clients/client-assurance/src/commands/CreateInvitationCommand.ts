// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateInvitationInput, CreateInvitationOutput } from "../models/models_0";
import { CreateInvitation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateInvitationCommand}.
 */
export interface CreateInvitationCommandInput extends CreateInvitationInput {}
/**
 * @public
 *
 * The output of {@link CreateInvitationCommand}.
 */
export interface CreateInvitationCommandOutput extends CreateInvitationOutput, __MetadataBearer {}

/**
 * <p>Creates a pending invitation for a customer account to connect to an environment. Call this operation from the account that owns the environment.</p> <p>At most one non-terminal (PENDING or ACTIVE) invitation can exist per <code>(environment, inviteeAccountId)</code> pair. If you call this operation when a non-terminal invitation already exists, the service returns <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreateInvitationCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreateInvitationCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreateInvitationInput
 *   environmentArn: "STRING_VALUE", // required
 *   inviteeAccountId: "STRING_VALUE", // required
 * };
 * const command = new CreateInvitationCommand(input);
 * const response = await client.send(command);
 * // { // CreateInvitationOutput
 * //   status: "PENDING" || "ACTIVE" || "REJECTED" || "REVOKED" || "EXPIRED", // required
 * //   expiresAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param CreateInvitationCommandInput - {@link CreateInvitationCommandInput}
 * @returns {@link CreateInvitationCommandOutput}
 * @see {@link CreateInvitationCommandInput} for command's `input` shape.
 * @see {@link CreateInvitationCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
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
 * @example Invite an account to an environment
 * ```javascript
 * // Invites the payments team's member account to connect to the governance environment running the PCI-DSS assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   inviteeAccountId: "444455556666"
 * };
 * const command = new CreateInvitationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   expiresAt: "2026-03-21T09:30:00Z",
 *   status: "PENDING"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateInvitationCommand extends command<CreateInvitationCommandInput, CreateInvitationCommandOutput>(
  _ep0,
  _mw0,
  "CreateInvitation",
  CreateInvitation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateInvitationInput;
      output: CreateInvitationOutput;
    };
    sdk: {
      input: CreateInvitationCommandInput;
      output: CreateInvitationCommandOutput;
    };
  };
}
