// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListInboundInvitationsInput, ListInboundInvitationsOutput } from "../models/models_0";
import { ListInboundInvitations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListInboundInvitationsCommand}.
 */
export interface ListInboundInvitationsCommandInput extends ListInboundInvitationsInput {}
/**
 * @public
 *
 * The output of {@link ListInboundInvitationsCommand}.
 */
export interface ListInboundInvitationsCommandOutput extends ListInboundInvitationsOutput, __MetadataBearer {}

/**
 * <p>Lists the invitations addressed to your account, across all environments. This operation returns only the invitations sent to you. You can optionally filter by status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListInboundInvitationsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListInboundInvitationsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListInboundInvitationsInput
 *   status: "PENDING" || "ACTIVE" || "REJECTED" || "REVOKED" || "EXPIRED",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListInboundInvitationsCommand(input);
 * const response = await client.send(command);
 * // { // ListInboundInvitationsOutput
 * //   invitationSummaries: [ // InboundInvitationSummaryList // required
 * //     { // InboundInvitationSummary
 * //       environmentArn: "STRING_VALUE", // required
 * //       status: "PENDING" || "ACTIVE" || "REJECTED" || "REVOKED" || "EXPIRED", // required
 * //       expiresAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListInboundInvitationsCommandInput - {@link ListInboundInvitationsCommandInput}
 * @returns {@link ListInboundInvitationsCommandOutput}
 * @see {@link ListInboundInvitationsCommandInput} for command's `input` shape.
 * @see {@link ListInboundInvitationsCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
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
 * @example List invitations addressed to your account
 * ```javascript
 * // Lists pending invitations addressed to the payments team's member account across all governance environments.
 * const input = {
 *   status: "PENDING"
 * };
 * const command = new ListInboundInvitationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   invitationSummaries: [
 *     {
 *       environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       expiresAt: "2026-03-21T09:30:00Z",
 *       status: "PENDING"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListInboundInvitationsCommand extends command<ListInboundInvitationsCommandInput, ListInboundInvitationsCommandOutput>(
  _ep0,
  _mw0,
  "ListInboundInvitations",
  ListInboundInvitations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListInboundInvitationsInput;
      output: ListInboundInvitationsOutput;
    };
    sdk: {
      input: ListInboundInvitationsCommandInput;
      output: ListInboundInvitationsCommandOutput;
    };
  };
}
