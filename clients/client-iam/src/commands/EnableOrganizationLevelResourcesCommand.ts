// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  EnableOrganizationLevelResourcesRequest,
  EnableOrganizationLevelResourcesResponse,
} from "../models/models_0";
import { EnableOrganizationLevelResources$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableOrganizationLevelResourcesCommand}.
 */
export interface EnableOrganizationLevelResourcesCommandInput extends EnableOrganizationLevelResourcesRequest {}
/**
 * @public
 *
 * The output of {@link EnableOrganizationLevelResourcesCommand}.
 */
export interface EnableOrganizationLevelResourcesCommandOutput extends EnableOrganizationLevelResourcesResponse, __MetadataBearer {}

/**
 * <p>Enables your organization to create organization-level resources. An
 *             organization-level resource is an IAM resource that your organization owns instead of
 *             an individual Amazon Web Services account owning it.</p>
 *          <p>Creating organization-level resources is an opt-in capability. Your organization
 *             cannot create organization-level resources until the management account enables the
 *             capability by calling this operation.</p>
 *          <p>The organization-level resources that this capability governs include workload
 *             identity providers and workload identity templates that you create with a
 *                 <code>ResourceScope</code> of <code>ORGANIZATION</code>. For more information, see
 *                 <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateWorkloadIdentityProvider.html">CreateWorkloadIdentityProvider</a> and <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateWorkloadIdentityTemplate.html">CreateWorkloadIdentityTemplate</a>.</p>
 *          <p>This operation acts on the organization that the calling account belongs to. Only the
 *             management account of that organization can call this operation. A delegated
 *             administrator for IAM cannot call it.</p>
 *          <p>Before you call this operation, your organization must be configured with the
 *             following settings:</p>
 *          <ul>
 *             <li>
 *                <p>You must manage your Amazon Web Services accounts in <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">Organizations</a>.</p>
 *             </li>
 *             <li>
 *                <p>Your organization must have All features enabled. For more information, see
 *                         <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set">Available feature sets</a> in the <i>Organizations User
 *                         Guide</i>.</p>
 *             </li>
 *             <li>
 *                <p>Enable trusted access for Identity and Access Management in Organizations. For details, see
 *                         <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-iam.html">IAM and Organizations</a> in the <i>Organizations User
 *                         Guide</i>.</p>
 *             </li>
 *          </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, EnableOrganizationLevelResourcesCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, EnableOrganizationLevelResourcesCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = {};
 * const command = new EnableOrganizationLevelResourcesCommand(input);
 * const response = await client.send(command);
 * // { // EnableOrganizationLevelResourcesResponse
 * //   OrganizationId: "STRING_VALUE",
 * //   EnabledFeatures: [ // FeaturesListType
 * //     "RootCredentialsManagement" || "RootSessions" || "OrganizationIamResources",
 * //   ],
 * // };
 *
 * ```
 *
 * @param EnableOrganizationLevelResourcesCommandInput - {@link EnableOrganizationLevelResourcesCommandInput}
 * @returns {@link EnableOrganizationLevelResourcesCommandOutput}
 * @see {@link EnableOrganizationLevelResourcesCommandInput} for command's `input` shape.
 * @see {@link EnableOrganizationLevelResourcesCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link CallerIsNotManagementAccountException} (client fault)
 *  <p>The request was rejected because the account making the request is not the management
 *       account for the organization.</p>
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
export class EnableOrganizationLevelResourcesCommand extends command<EnableOrganizationLevelResourcesCommandInput, EnableOrganizationLevelResourcesCommandOutput>(
  _ep0,
  _mw0,
  "EnableOrganizationLevelResources",
  EnableOrganizationLevelResources$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: EnableOrganizationLevelResourcesResponse;
    };
    sdk: {
      input: EnableOrganizationLevelResourcesCommandInput;
      output: EnableOrganizationLevelResourcesCommandOutput;
    };
  };
}
