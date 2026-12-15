// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateProvisioningRolesForOrganizationInput,
  CreateProvisioningRolesForOrganizationOutput,
} from "../models/models_0";
import { CreateProvisioningRolesForOrganization$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProvisioningRolesForOrganizationCommand}.
 */
export interface CreateProvisioningRolesForOrganizationCommandInput extends CreateProvisioningRolesForOrganizationInput {}
/**
 * @public
 *
 * The output of {@link CreateProvisioningRolesForOrganizationCommand}.
 */
export interface CreateProvisioningRolesForOrganizationCommandOutput extends CreateProvisioningRolesForOrganizationOutput, __MetadataBearer {}

/**
 * Creates the IAM roles that an organization member account needs before a
 * space can be set up in it: the provisioning role, the space data access role,
 * and the dataset integration role. It also creates an AgentCore evaluation role
 * when `agentCoreEvaluationRoleConfiguration` is set.
 * The provisioning role is reused when it already exists in the target account.
 * The other roles are created once per `clientToken`: retrying with the same
 * token and input returns the same roles.
 *
 * The caller must be the organization's management account or a delegated
 * administrator with an access grant on the organization domain. The target
 * account must be an active member of the same organization as the domain, and
 * must not be the management account.
 *
 * Fails with ServiceQuotaExceededException when the target member account
 * already has the maximum number of roles of a type the call creates, or has
 * reached an IAM quota.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, CreateProvisioningRolesForOrganizationCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, CreateProvisioningRolesForOrganizationCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // CreateProvisioningRolesForOrganizationInput
 *   domainId: "STRING_VALUE", // required
 *   targetAccountId: "STRING_VALUE", // required
 *   spaceDataAccessRoleConfiguration: { // SpaceDataAccessRoleConfiguration
 *     includePolicies: [ // SpaceDataAccessRoleManagedPolicyList
 *       "MODEL_INFERENCE" || "DEVOPS_AGENT" || "AWS_INTEGRATION",
 *     ],
 *   },
 *   agentCoreEvaluationRoleConfiguration: {},
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateProvisioningRolesForOrganizationCommand(input);
 * const response = await client.send(command);
 * // { // CreateProvisioningRolesForOrganizationOutput
 * //   provisioningRole: { // ProvisioningRole
 * //     arn: "STRING_VALUE", // required
 * //   },
 * //   spaceDataAccessRole: { // SpaceDataAccessRole
 * //     arn: "STRING_VALUE", // required
 * //   },
 * //   datasetIntegrationRole: { // DatasetIntegrationRole
 * //     arn: "STRING_VALUE", // required
 * //   },
 * //   agentCoreEvaluationRole: { // AgentCoreEvaluationRole
 * //     arn: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateProvisioningRolesForOrganizationCommandInput - {@link CreateProvisioningRolesForOrganizationCommandInput}
 * @returns {@link CreateProvisioningRolesForOrganizationCommandOutput}
 * @see {@link CreateProvisioningRolesForOrganizationCommandInput} for command's `input` shape.
 * @see {@link CreateProvisioningRolesForOrganizationCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  A service quota was exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example Create the default provisioning role and other roles required to set up an Omni space and enable dataset forwarding in a member account
 * ```javascript
 * // The following example creates the provisioning role, the space data access role, the dataset integration role, and an AgentCore evaluation role in an organization member account. CloudWatchOmniSpaceAccessPolicy is always attached to the space data access role and is not configurable; the example also attaches the optional model inference, DevOps agent, and AWS integration policies to it. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   agentCoreEvaluationRoleConfiguration:   { /* empty *\/ },
 *   domainId: "d-1a2b3c4d5e",
 *   spaceDataAccessRoleConfiguration: {
 *     includePolicies: [
 *       "MODEL_INFERENCE",
 *       "DEVOPS_AGENT",
 *       "AWS_INTEGRATION"
 *     ]
 *   },
 *   targetAccountId: "123456789012"
 * };
 * const command = new CreateProvisioningRolesForOrganizationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   agentCoreEvaluationRole: {
 *     arn: "arn:aws:iam::123456789012:role/service-role/AgentCoreEvaluationRole-Org-us-east-1-1767225600123"
 *   },
 *   datasetIntegrationRole: {
 *     arn: "arn:aws:iam::123456789012:role/service-role/CloudWatchOmniDatasetIntegrationRole-Org-1767225600123"
 *   },
 *   provisioningRole: {
 *     arn: "arn:aws:iam::123456789012:role/service-role/CloudWatchOmniProvisioningRole"
 *   },
 *   spaceDataAccessRole: {
 *     arn: "arn:aws:iam::123456789012:role/service-role/CloudWatchOmniSpaceDataAccessRole-Org-1767225600123"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateProvisioningRolesForOrganizationCommand extends command<CreateProvisioningRolesForOrganizationCommandInput, CreateProvisioningRolesForOrganizationCommandOutput>(
  _ep0,
  _mw0,
  "CreateProvisioningRolesForOrganization",
  CreateProvisioningRolesForOrganization$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProvisioningRolesForOrganizationInput;
      output: CreateProvisioningRolesForOrganizationOutput;
    };
    sdk: {
      input: CreateProvisioningRolesForOrganizationCommandInput;
      output: CreateProvisioningRolesForOrganizationCommandOutput;
    };
  };
}
