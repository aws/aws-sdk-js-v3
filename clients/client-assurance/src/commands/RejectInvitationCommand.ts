// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RejectInvitationInput, RejectInvitationOutput } from "../models/models_0";
import { RejectInvitation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RejectInvitationCommand}.
 */
export interface RejectInvitationCommandInput extends RejectInvitationInput {}
/**
 * @public
 *
 * The output of {@link RejectInvitationCommand}.
 */
export interface RejectInvitationCommandOutput extends RejectInvitationOutput, __MetadataBearer {}

/**
 * Rejects (declines) a pending invitation. Call this operation from the invited account. This operation is idempotent—re-rejecting an
 * already REJECTED invitation has no effect.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, RejectInvitationCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, RejectInvitationCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // RejectInvitationInput
 *   environmentArn: "STRING_VALUE", // required
 * };
 * const command = new RejectInvitationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param RejectInvitationCommandInput - {@link RejectInvitationCommandInput}
 * @returns {@link RejectInvitationCommandOutput}
 * @see {@link RejectInvitationCommandInput} for command's `input` shape.
 * @see {@link RejectInvitationCommandOutput} for command's `response` shape.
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
 * @example Reject an invitation
 * ```javascript
 * // Declines a pending invitation to connect the account to the governance environment running the PCI-DSS assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new RejectInvitationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RejectInvitationCommand extends command<RejectInvitationCommandInput, RejectInvitationCommandOutput>(
  _ep0,
  _mw0,
  "RejectInvitation",
  RejectInvitation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RejectInvitationInput;
      output: {};
    };
    sdk: {
      input: RejectInvitationCommandInput;
      output: RejectInvitationCommandOutput;
    };
  };
}
