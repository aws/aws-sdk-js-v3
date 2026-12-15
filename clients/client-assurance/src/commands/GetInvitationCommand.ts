// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetInvitationInput, GetInvitationOutput } from "../models/models_0";
import { GetInvitation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetInvitationCommand}.
 */
export interface GetInvitationCommandInput extends GetInvitationInput {}
/**
 * @public
 *
 * The output of {@link GetInvitationCommand}.
 */
export interface GetInvitationCommandOutput extends GetInvitationOutput, __MetadataBearer {}

/**
 * <p>Retrieves a single invitation, identified by <code>environmentArn</code> and <code>inviteeAccountId</code>. You can call this operation from the account that owns the environment or from the invited account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetInvitationCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetInvitationCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetInvitationInput
 *   environmentArn: "STRING_VALUE", // required
 *   inviteeAccountId: "STRING_VALUE",
 * };
 * const command = new GetInvitationCommand(input);
 * const response = await client.send(command);
 * // { // GetInvitationOutput
 * //   environmentArn: "STRING_VALUE",
 * //   inviteeAccountId: "STRING_VALUE", // required
 * //   status: "PENDING" || "ACTIVE" || "REJECTED" || "REVOKED" || "EXPIRED", // required
 * //   roleArn: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   expiresAt: new Date("TIMESTAMP"),
 * //   updatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetInvitationCommandInput - {@link GetInvitationCommandInput}
 * @returns {@link GetInvitationCommandOutput}
 * @see {@link GetInvitationCommandInput} for command's `input` shape.
 * @see {@link GetInvitationCommandOutput} for command's `response` shape.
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
 * @example Retrieve an invitation
 * ```javascript
 * // Retrieves the invitation extended to the payments team's member account for the governance environment running the PCI-DSS assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   inviteeAccountId: "444455556666"
 * };
 * const command = new GetInvitationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   createdAt: "2026-03-14T09:30:00Z",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   inviteeAccountId: "444455556666",
 *   roleArn: "arn:aws:iam::444455556666:role/aws-service-role/assurance.amazonaws.com/AWSServiceRoleForAssurance",
 *   status: "ACTIVE",
 *   updatedAt: "2026-03-14T10:15:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetInvitationCommand extends command<GetInvitationCommandInput, GetInvitationCommandOutput>(
  _ep0,
  _mw0,
  "GetInvitation",
  GetInvitation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetInvitationInput;
      output: GetInvitationOutput;
    };
    sdk: {
      input: GetInvitationCommandInput;
      output: GetInvitationCommandOutput;
    };
  };
}
