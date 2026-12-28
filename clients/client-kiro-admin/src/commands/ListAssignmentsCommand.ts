// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAssignmentsRequest, ListAssignmentsResponse } from "../models/models_0";
import { ListAssignments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAssignmentsCommand}.
 */
export interface ListAssignmentsCommandInput extends ListAssignmentsRequest {}
/**
 * @public
 *
 * The output of {@link ListAssignmentsCommand}.
 */
export interface ListAssignmentsCommandOutput extends ListAssignmentsResponse, __MetadataBearer {}

/**
 * Lists the users and groups subscribed to a Kiro tier, or the users and groups in your
 * account's credit pool.
 *
 * Set `assignmentCategory` to `SUBSCRIPTION` to list subscribed users and groups across all
 * Kiro tiers. Set it to `CREDIT_POOL` to list the users and
 * groups in the credit pool. The results are the assignments you created with CreateAssignment. A group
 * is listed once, not expanded into its members.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, ListAssignmentsCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, ListAssignmentsCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // ListAssignmentsRequest
 *   assignmentCategory: "SUBSCRIPTION" || "CREDIT_POOL", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListAssignmentsCommand(input);
 * const response = await client.send(command);
 * // { // ListAssignmentsResponse
 * //   assignments: [ // AssignmentSummaryList // required
 * //     { // AssignmentSummary
 * //       principalId: "STRING_VALUE", // required
 * //       principalType: "USER" || "GROUP", // required
 * //       subscriptionType: "CREDIT_POOL" || "KIRO_PRO" || "KIRO_PRO_PLUS" || "KIRO_POWER" || "KIRO_PRO_MAX", // required
 * //       createdAt: new Date("TIMESTAMP"),
 * //       expiresAt: new Date("TIMESTAMP"),
 * //       scheduledSubscriptionType: "CREDIT_POOL" || "KIRO_PRO" || "KIRO_PRO_PLUS" || "KIRO_POWER" || "KIRO_PRO_MAX",
 * //       scheduledChangeAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAssignmentsCommandInput - {@link ListAssignmentsCommandInput}
 * @returns {@link ListAssignmentsCommandOutput}
 * @see {@link ListAssignmentsCommandInput} for command's `input` shape.
 * @see {@link ListAssignmentsCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource doesn't exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because of request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link KiroAdminServiceException}
 *
 * Base exception class for all service exceptions from KiroAdmin service.
 *
 * @example List subscriptions
 * ```javascript
 * // Lists the users and groups that have a Kiro subscription.
 * const input = {
 *   assignmentCategory: "SUBSCRIPTION",
 *   maxResults: 10
 * };
 * const command = new ListAssignmentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assignments: [
 *     {
 *       createdAt: 1767225600,
 *       principalId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *       principalType: "USER",
 *       subscriptionType: "KIRO_PRO"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAssignmentsCommand extends command<ListAssignmentsCommandInput, ListAssignmentsCommandOutput>(
  _ep0,
  _mw0,
  "ListAssignments",
  ListAssignments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAssignmentsRequest;
      output: ListAssignmentsResponse;
    };
    sdk: {
      input: ListAssignmentsCommandInput;
      output: ListAssignmentsCommandOutput;
    };
  };
}
