// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDelegationRenewalInput, CreateDelegationRenewalOutput } from "../models/models_0";
import { CreateDelegationRenewal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDelegationRenewalCommand}.
 */
export interface CreateDelegationRenewalCommandInput extends CreateDelegationRenewalInput {}
/**
 * @public
 *
 * The output of {@link CreateDelegationRenewalCommand}.
 */
export interface CreateDelegationRenewalCommandOutput extends CreateDelegationRenewalOutput, __MetadataBearer {}

/**
 * <p>Proposes a new expiration date for a delegation. Only the service provider that created the delegation can call this operation, and only while the delegation is <code>ACCEPTED</code>, has not expired, and has no pending renewal. Otherwise, the operation fails with <code>ConflictException</code>. Your account must have an eligible Amazon Web Services Support plan; otherwise, the operation fails with <code>AccessDeniedException</code>.</p> <p>The customer responds with AcceptDelegationRenewal or RejectDelegationRenewal. While the renewal is pending, the delegation's <code>RenewalStatus</code> is <code>PENDING_RENEWAL</code> and its <code>Status</code> does not change. You cannot replace a pending renewal; propose a new one after the customer accepts or rejects it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, CreateDelegationRenewalCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, CreateDelegationRenewalCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // CreateDelegationRenewalInput
 *   ClientToken: "STRING_VALUE",
 *   DelegationArn: "STRING_VALUE", // required
 *   ProposedExpiresAt: new Date("TIMESTAMP"), // required
 *   Message: "STRING_VALUE",
 * };
 * const command = new CreateDelegationRenewalCommand(input);
 * const response = await client.send(command);
 * // { // CreateDelegationRenewalOutput
 * //   Delegation: { // DelegationDetail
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
 * //     ProposedExpiresAt: new Date("TIMESTAMP"),
 * //     DefaultAccessGroupArn: "STRING_VALUE",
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
 * //     TargetName: "STRING_VALUE",
 * //     Message: "STRING_VALUE",
 * //     Tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     RoleTags: { // RoleTagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     AcceptanceAcknowledgments: [ // DelegationAcknowledgmentList
 * //       "POLICY_AND_SCOPE_REVIEWED",
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateDelegationRenewalCommandInput - {@link CreateDelegationRenewalCommandInput}
 * @returns {@link CreateDelegationRenewalCommandOutput}
 * @see {@link CreateDelegationRenewalCommandInput} for command's `input` shape.
 * @see {@link CreateDelegationRenewalCommandOutput} for command's `response` shape.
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
export class CreateDelegationRenewalCommand extends command<CreateDelegationRenewalCommandInput, CreateDelegationRenewalCommandOutput>(
  _ep0,
  _mw0,
  "CreateDelegationRenewal",
  CreateDelegationRenewal$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDelegationRenewalInput;
      output: CreateDelegationRenewalOutput;
    };
    sdk: {
      input: CreateDelegationRenewalCommandInput;
      output: CreateDelegationRenewalCommandOutput;
    };
  };
}
