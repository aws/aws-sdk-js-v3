// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AcceptDelegationRenewalInput, AcceptDelegationRenewalOutput } from "../models/models_0";
import { AcceptDelegationRenewal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AcceptDelegationRenewalCommand}.
 */
export interface AcceptDelegationRenewalCommandInput extends AcceptDelegationRenewalInput {}
/**
 * @public
 *
 * The output of {@link AcceptDelegationRenewalCommand}.
 */
export interface AcceptDelegationRenewalCommandOutput extends AcceptDelegationRenewalOutput, __MetadataBearer {}

/**
 * <p>Accepts a pending renewal and changes the delegation's expiration to its <code>ProposedExpiresAt</code> value. Only the customer that the delegation targets can call this operation, and only while the delegation is <code>ACCEPTED</code>, has not expired, and has a pending renewal. Otherwise, the operation fails with <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, AcceptDelegationRenewalCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, AcceptDelegationRenewalCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // AcceptDelegationRenewalInput
 *   ClientToken: "STRING_VALUE",
 *   DelegationArn: "STRING_VALUE", // required
 * };
 * const command = new AcceptDelegationRenewalCommand(input);
 * const response = await client.send(command);
 * // { // AcceptDelegationRenewalOutput
 * //   Delegation: { // DelegationTransition
 * //     DelegationArn: "STRING_VALUE", // required
 * //     PackageArn: "STRING_VALUE", // required
 * //     TargetAccountId: "STRING_VALUE", // required
 * //     Status: "REQUESTED" || "REJECTED" || "CANCELLED" || "ACCEPTED" || "REQUEST_EXPIRED" || "EXPIRED" || "REVOKED" || "SUSPENDED", // required
 * //     StatusReason: "STRING_VALUE",
 * //     Description: "STRING_VALUE",
 * //     ExpiresAt: new Date("TIMESTAMP"), // required
 * //     AcceptedAt: new Date("TIMESTAMP"),
 * //     RevokedAt: new Date("TIMESTAMP"),
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //     RenewalStatus: "PENDING_RENEWAL" || "RENEWED" || "RENEWAL_REJECTED" || "RENEWAL_REQUEST_EXPIRED",
 * //     Target: { // DelegationTarget Union: only one key present
 * //       Account: "STRING_VALUE",
 * //       Organization: { // OrganizationTarget
 * //         ManagementAccountId: "STRING_VALUE", // required
 * //       },
 * //       OrganizationalUnits: { // OrganizationalUnitsTarget
 * //         ManagementAccountId: "STRING_VALUE", // required
 * //         OrganizationalUnitIds: [ // OrganizationalUnitIdList // required
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //     },
 * //     AcceptanceAcknowledgments: [ // DelegationAcknowledgmentList
 * //       "POLICY_AND_SCOPE_REVIEWED",
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param AcceptDelegationRenewalCommandInput - {@link AcceptDelegationRenewalCommandInput}
 * @returns {@link AcceptDelegationRenewalCommandOutput}
 * @see {@link AcceptDelegationRenewalCommandInput} for command's `input` shape.
 * @see {@link AcceptDelegationRenewalCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was rejected because it conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was rejected because it referenced a resource that does not exist.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAServiceException}
 * <p>Base exception class for all service exceptions from CODA service.</p>
 *
 *
 * @public
 */
export class AcceptDelegationRenewalCommand extends command<AcceptDelegationRenewalCommandInput, AcceptDelegationRenewalCommandOutput>(
  _ep0,
  _mw0,
  "AcceptDelegationRenewal",
  AcceptDelegationRenewal$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AcceptDelegationRenewalInput;
      output: AcceptDelegationRenewalOutput;
    };
    sdk: {
      input: AcceptDelegationRenewalCommandInput;
      output: AcceptDelegationRenewalCommandOutput;
    };
  };
}
