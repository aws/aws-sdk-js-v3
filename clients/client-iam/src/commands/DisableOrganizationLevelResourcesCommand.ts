// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DisableOrganizationLevelResourcesRequest,
  DisableOrganizationLevelResourcesResponse,
} from "../models/models_0";
import { DisableOrganizationLevelResources$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisableOrganizationLevelResourcesCommand}.
 */
export interface DisableOrganizationLevelResourcesCommandInput extends DisableOrganizationLevelResourcesRequest {}
/**
 * @public
 *
 * The output of {@link DisableOrganizationLevelResourcesCommand}.
 */
export interface DisableOrganizationLevelResourcesCommandOutput extends DisableOrganizationLevelResourcesResponse, __MetadataBearer {}

/**
 * <p>Disables your organization's ability to create organization-level resources. An
 *             organization-level resource is an IAM resource that your organization owns instead of
 *             an individual Amazon Web Services account owning it. After you disable this capability, your
 *             organization returns to its default state and cannot create organization-level resources
 *             until the management account enables the capability again.</p>
 *          <p>The organization-level resources that this capability governs include workload
 *             identity providers and workload identity templates that you create with a
 *                 <code>ResourceScope</code> of <code>ORGANIZATION</code>.</p>
 *          <p>Delete your organization's organization-level resources before you call this
 *             operation. If any organization-level resource still exists, IAM rejects the request
 *             with <code>OrganizationLevelResourcesExistException</code>. To delete an
 *             organization-scoped workload identity provider or workload identity template, see <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeleteWorkloadIdentityProvider.html">DeleteWorkloadIdentityProvider</a> and <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeleteWorkloadIdentityTemplate.html">DeleteWorkloadIdentityTemplate</a>.</p>
 *          <p>This operation acts on the organization that the calling account belongs to. Only the
 *             management account of that organization can call this operation. A delegated
 *             administrator for IAM cannot call it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, DisableOrganizationLevelResourcesCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, DisableOrganizationLevelResourcesCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = {};
 * const command = new DisableOrganizationLevelResourcesCommand(input);
 * const response = await client.send(command);
 * // { // DisableOrganizationLevelResourcesResponse
 * //   OrganizationId: "STRING_VALUE",
 * //   EnabledFeatures: [ // FeaturesListType
 * //     "RootCredentialsManagement" || "RootSessions" || "OrganizationIamResources",
 * //   ],
 * // };
 *
 * ```
 *
 * @param DisableOrganizationLevelResourcesCommandInput - {@link DisableOrganizationLevelResourcesCommandInput}
 * @returns {@link DisableOrganizationLevelResourcesCommandOutput}
 * @see {@link DisableOrganizationLevelResourcesCommandInput} for command's `input` shape.
 * @see {@link DisableOrganizationLevelResourcesCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link CallerIsNotManagementAccountException} (client fault)
 *  <p>The request was rejected because the account making the request is not the management
 *       account for the organization.</p>
 *
 * @throws {@link OrganizationLevelResourcesExistException} (client fault)
 *  <p>The request was rejected because your organization still has organization-level resources.
 *       Delete them before you disable organization-level resources for your organization.</p>
 *
 * @throws {@link OrganizationNotFoundException} (client fault)
 *  <p>The request was rejected because no organization is associated with your account.</p>
 *
 * @throws {@link OrganizationNotInAllFeaturesModeException} (client fault)
 *  <p>The request was rejected because your organization does not have All features enabled. For
 *       more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set">Available feature sets</a> in the <i>Organizations User
 *       Guide</i>.</p>
 *
 * @throws {@link ServiceAccessNotEnabledException} (client fault)
 *  <p>The request was rejected because trusted access is not enabled for IAM in Organizations. For details, see IAM and Organizations in the <i>Organizations User Guide</i>.</p>
 *
 * @throws {@link ServiceFailureException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or
 *       failure.</p>
 *
 * @throws {@link IAMServiceException}
 * <p>Base exception class for all service exceptions from IAM service.</p>
 *
 *
 * @public
 */
export class DisableOrganizationLevelResourcesCommand extends command<DisableOrganizationLevelResourcesCommandInput, DisableOrganizationLevelResourcesCommandOutput>(
  _ep0,
  _mw0,
  "DisableOrganizationLevelResources",
  DisableOrganizationLevelResources$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: DisableOrganizationLevelResourcesResponse;
    };
    sdk: {
      input: DisableOrganizationLevelResourcesCommandInput;
      output: DisableOrganizationLevelResourcesCommandOutput;
    };
  };
}
