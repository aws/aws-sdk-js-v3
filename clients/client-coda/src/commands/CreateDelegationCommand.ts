// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDelegationInput, CreateDelegationOutput } from "../models/models_0";
import { CreateDelegation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDelegationCommand}.
 */
export interface CreateDelegationCommandInput extends CreateDelegationInput {}
/**
 * @public
 *
 * The output of {@link CreateDelegationCommand}.
 */
export interface CreateDelegationCommandOutput extends CreateDelegationOutput, __MetadataBearer {}

/**
 * <p>Offers a package of capabilities to a customer account, or to an organization or organizational units (OUs) in Organizations. Your account must have an eligible Amazon Web Services Support plan; otherwise, the operation fails with <code>AccessDeniedException</code>. The delegation starts in <code>REQUESTED</code> status. If the customer does not accept or reject it within 7 days, it moves to <code>REQUEST_EXPIRED</code>. If the request would exceed your quota for pending delegations, or for the rate of delegations offered to the same target account, the operation fails with <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, CreateDelegationCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, CreateDelegationCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // CreateDelegationInput
 *   ClientToken: "STRING_VALUE",
 *   PackageArn: "STRING_VALUE", // required
 *   DefaultAccessGroupArn: "STRING_VALUE", // required
 *   Target: { // DelegationTarget Union: only one key present
 *     Account: "STRING_VALUE",
 *     Organization: { // OrganizationTarget
 *       ManagementAccountId: "STRING_VALUE", // required
 *     },
 *     OrganizationalUnits: { // OrganizationalUnitsTarget
 *       ManagementAccountId: "STRING_VALUE", // required
 *       OrganizationalUnitIds: [ // OrganizationalUnitIdList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   },
 *   TargetName: "STRING_VALUE",
 *   ExpiresAt: new Date("TIMESTAMP"), // required
 *   Message: "STRING_VALUE",
 *   Description: "STRING_VALUE",
 *   CapabilityParameters: [ // DelegationCapabilityParameterList
 *     { // DelegationCapabilityParameter
 *       CapabilityArn: "STRING_VALUE", // required
 *       Parameters: [ // ParameterValueList
 *         { // ParameterValue
 *           Name: "STRING_VALUE", // required
 *           Value: "STRING_VALUE", // required
 *         },
 *       ],
 *       RoleName: "STRING_VALUE",
 *     },
 *   ],
 *   RoleTags: { // RoleTagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateDelegationCommand(input);
 * const response = await client.send(command);
 * // { // CreateDelegationOutput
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
 * @param CreateDelegationCommandInput - {@link CreateDelegationCommandInput}
 * @returns {@link CreateDelegationCommandOutput}
 * @see {@link CreateDelegationCommandInput} for command's `input` shape.
 * @see {@link CreateDelegationCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request was rejected because it would exceed a service quota.</p>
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
export class CreateDelegationCommand extends command<CreateDelegationCommandInput, CreateDelegationCommandOutput>(
  _ep0,
  _mw0,
  "CreateDelegation",
  CreateDelegation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDelegationInput;
      output: CreateDelegationOutput;
    };
    sdk: {
      input: CreateDelegationCommandInput;
      output: CreateDelegationCommandOutput;
    };
  };
}
