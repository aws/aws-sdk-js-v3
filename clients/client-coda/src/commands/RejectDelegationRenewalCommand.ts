// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RejectDelegationRenewalInput, RejectDelegationRenewalOutput } from "../models/models_0";
import { RejectDelegationRenewal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RejectDelegationRenewalCommand}.
 */
export interface RejectDelegationRenewalCommandInput extends RejectDelegationRenewalInput {}
/**
 * @public
 *
 * The output of {@link RejectDelegationRenewalCommand}.
 */
export interface RejectDelegationRenewalCommandOutput extends RejectDelegationRenewalOutput, __MetadataBearer {}

/**
 * <p>Rejects a pending renewal. The delegation keeps its current <code>ExpiresAt</code> value. Only the customer that the delegation targets can call this operation, and only while the delegation is <code>ACCEPTED</code> and has a pending renewal. Otherwise, the operation fails with <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, RejectDelegationRenewalCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, RejectDelegationRenewalCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // RejectDelegationRenewalInput
 *   ClientToken: "STRING_VALUE",
 *   DelegationArn: "STRING_VALUE", // required
 *   StatusReason: "STRING_VALUE",
 * };
 * const command = new RejectDelegationRenewalCommand(input);
 * const response = await client.send(command);
 * // { // RejectDelegationRenewalOutput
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
 * @param RejectDelegationRenewalCommandInput - {@link RejectDelegationRenewalCommandInput}
 * @returns {@link RejectDelegationRenewalCommandOutput}
 * @see {@link RejectDelegationRenewalCommandInput} for command's `input` shape.
 * @see {@link RejectDelegationRenewalCommandOutput} for command's `response` shape.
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
export class RejectDelegationRenewalCommand extends command<RejectDelegationRenewalCommandInput, RejectDelegationRenewalCommandOutput>(
  _ep0,
  _mw0,
  "RejectDelegationRenewal",
  RejectDelegationRenewal$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RejectDelegationRenewalInput;
      output: RejectDelegationRenewalOutput;
    };
    sdk: {
      input: RejectDelegationRenewalCommandInput;
      output: RejectDelegationRenewalCommandOutput;
    };
  };
}
