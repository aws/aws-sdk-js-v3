// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AcceptInvitationInput, AcceptInvitationOutput } from "../models/models_0";
import { AcceptInvitation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AcceptInvitationCommand}.
 */
export interface AcceptInvitationCommandInput extends AcceptInvitationInput {}
/**
 * @public
 *
 * The output of {@link AcceptInvitationCommand}.
 */
export interface AcceptInvitationCommandOutput extends AcceptInvitationOutput, __MetadataBearer {}

/**
 * Accepts a pending invitation to connect your account to an environment. To use this operation, you must have permission to call
 * `iam:CreateServiceLinkedRole`.
 *
 * The invitation becomes ACTIVE when AWS Assurance can assume its service-linked role in your account. If AWS Assurance can't create or
 * assume the role, the request fails and the invitation stays PENDING.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, AcceptInvitationCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, AcceptInvitationCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // AcceptInvitationInput
 *   environmentArn: "STRING_VALUE", // required
 * };
 * const command = new AcceptInvitationCommand(input);
 * const response = await client.send(command);
 * // { // AcceptInvitationOutput
 * //   status: "PENDING" || "ACTIVE" || "REJECTED" || "REVOKED" || "EXPIRED", // required
 * // };
 *
 * ```
 *
 * @param AcceptInvitationCommandInput - {@link AcceptInvitationCommandInput}
 * @returns {@link AcceptInvitationCommandOutput}
 * @see {@link AcceptInvitationCommandInput} for command's `input` shape.
 * @see {@link AcceptInvitationCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * A conflict occurred (for example, resource already exists).
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @example Accept an invitation
 * ```javascript
 * // Accepts the invitation to connect the payments team's member account to the governance environment with the AWS Assurance service-linked role.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new AcceptInvitationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   status: "ACTIVE"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class AcceptInvitationCommand extends command<AcceptInvitationCommandInput, AcceptInvitationCommandOutput>(
  _ep0,
  _mw0,
  "AcceptInvitation",
  AcceptInvitation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AcceptInvitationInput;
      output: AcceptInvitationOutput;
    };
    sdk: {
      input: AcceptInvitationCommandInput;
      output: AcceptInvitationCommandOutput;
    };
  };
}
