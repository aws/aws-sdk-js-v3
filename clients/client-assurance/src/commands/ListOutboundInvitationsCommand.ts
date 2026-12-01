// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListOutboundInvitationsInput, ListOutboundInvitationsOutput } from "../models/models_0";
import { ListOutboundInvitations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOutboundInvitationsCommand}.
 */
export interface ListOutboundInvitationsCommandInput extends ListOutboundInvitationsInput {}
/**
 * @public
 *
 * The output of {@link ListOutboundInvitationsCommand}.
 */
export interface ListOutboundInvitationsCommandOutput extends ListOutboundInvitationsOutput, __MetadataBearer {}

/**
 * <p>Lists the invitations that you extended from an environment you own. Supports pagination and an optional status filter.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListOutboundInvitationsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListOutboundInvitationsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListOutboundInvitationsInput
 *   environmentArn: "STRING_VALUE", // required
 *   status: "PENDING" || "ACTIVE" || "REJECTED" || "REVOKED" || "EXPIRED",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListOutboundInvitationsCommand(input);
 * const response = await client.send(command);
 * // { // ListOutboundInvitationsOutput
 * //   invitationSummaries: [ // InvitationSummaryList // required
 * //     { // InvitationSummary
 * //       inviteeAccountId: "STRING_VALUE", // required
 * //       status: "PENDING" || "ACTIVE" || "REJECTED" || "REVOKED" || "EXPIRED", // required
 * //       expiresAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOutboundInvitationsCommandInput - {@link ListOutboundInvitationsCommandInput}
 * @returns {@link ListOutboundInvitationsCommandOutput}
 * @see {@link ListOutboundInvitationsCommandInput} for command's `input` shape.
 * @see {@link ListOutboundInvitationsCommandOutput} for command's `response` shape.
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
 * @example List invitations from an owned environment
 * ```javascript
 * // Lists the invitations the payments team extended from its governance environment to customer accounts.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   status: "ACTIVE"
 * };
 * const command = new ListOutboundInvitationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   invitationSummaries: [
 *     {
 *       inviteeAccountId: "444455556666",
 *       status: "ACTIVE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListOutboundInvitationsCommand extends command<ListOutboundInvitationsCommandInput, ListOutboundInvitationsCommandOutput>(
  _ep0,
  _mw0,
  "ListOutboundInvitations",
  ListOutboundInvitations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOutboundInvitationsInput;
      output: ListOutboundInvitationsOutput;
    };
    sdk: {
      input: ListOutboundInvitationsCommandInput;
      output: ListOutboundInvitationsCommandOutput;
    };
  };
}
