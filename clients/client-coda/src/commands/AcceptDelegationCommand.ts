// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AcceptDelegationInput, AcceptDelegationOutput } from "../models/models_0";
import { AcceptDelegation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AcceptDelegationCommand}.
 */
export interface AcceptDelegationCommandInput extends AcceptDelegationInput {}
/**
 * @public
 *
 * The output of {@link AcceptDelegationCommand}.
 */
export interface AcceptDelegationCommandOutput extends AcceptDelegationOutput, __MetadataBearer {}

/**
 * Accepts a delegation that was offered to your account or organization. Only the customer that the delegation targets can call this
 * operation, and only while the delegation is `REQUESTED`. If the delegation is already `ACCEPTED`, the operation returns it unchanged.
 * For any other status, the operation fails with `ConflictException`.
 *
 * You must have permission to create and view CloudFormation stacks and stack sets and to create the IAM CODA service-linked role in the
 * target account. For an organization or OU target, you must call from the organization's management account and have permission to view
 * the organization, list the accounts in each OU, and activate trusted access for CloudFormation StackSets, which this operation
 * activates if it is not active. If provisioning cannot start, the operation fails with `ValidationException` or `ConflictException`. If
 * acceptance would exceed the service provider's quota for active delegations, the operation fails with `ServiceQuotaExceededException`.
 * In all cases, the delegation remains `REQUESTED`.
 *
 * After acceptance, IAM CODA creates a capability grant for each capability in the delegated package in each account that the delegation
 * covers, and associates the grants with the delegation's default access group.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, AcceptDelegationCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, AcceptDelegationCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // AcceptDelegationInput
 *   ClientToken: "STRING_VALUE",
 *   DelegationArn: "STRING_VALUE", // required
 *   Acknowledgments: [ // DelegationAcknowledgmentList // required
 *     "POLICY_AND_SCOPE_REVIEWED",
 *   ],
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
 * };
 * const command = new AcceptDelegationCommand(input);
 * const response = await client.send(command);
 * // { // AcceptDelegationOutput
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
 * @param AcceptDelegationCommandInput - {@link AcceptDelegationCommandInput}
 * @returns {@link AcceptDelegationCommandOutput}
 * @see {@link AcceptDelegationCommandInput} for command's `input` shape.
 * @see {@link AcceptDelegationCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request was rejected because it conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed because of an unexpected server-side error.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The request was rejected because it referenced a resource that does not exist.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request was rejected because it would exceed a service quota.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was rejected because of throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request was rejected because the input is not valid.
 *
 * @throws {@link CODAServiceException}
 *
 * Base exception class for all service exceptions from CODA service.
 *
 * @public
 */
export class AcceptDelegationCommand extends command<AcceptDelegationCommandInput, AcceptDelegationCommandOutput>(
  _ep0,
  _mw0,
  "AcceptDelegation",
  AcceptDelegation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AcceptDelegationInput;
      output: AcceptDelegationOutput;
    };
    sdk: {
      input: AcceptDelegationCommandInput;
      output: AcceptDelegationCommandOutput;
    };
  };
}
