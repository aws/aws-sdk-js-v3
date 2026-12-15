// smithy-typescript generated code
import type {
  DomainVerificationMethod,
  ExceptionStatus,
  PentestCleanUpStrategy,
  PentestCodeRemediationStrategy,
  PentestFindingStatus,
  PentestRiskLevel,
  PentestRiskType,
  PentestSkillType,
  PentestThreatModelingStrategy,
  TargetDomainStatus,
} from "./enums";
import type {
  PentestAssets,
  PentestCloudWatchLog,
  PentestNetworkTrafficConfig,
  PentestProviderResourceCapabilities,
  PentestVpcConfig,
  SupplyChainPolicy,
  SupplyChainPolicyException,
  TargetDomainVerificationDetails,
} from "./models_0";

/**
 * @public
 */
export interface UntagResourceOutput {}

/**
 * <p>Input for updating an existing penetration test.</p>
 * @public
 */
export interface UpdatePentestInput {
  /**
   * <p>Identifier of the pentest to update.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>New title for the pentest.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Updated assets to be tested.</p>
   * @public
   */
  assets?: PentestAssets | undefined;

  /**
   * <p>A list of risk types excluded from the pentest execution.</p>
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * <p>Updated service role ARN for accessing customer resources.</p>
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * <p>CloudWatch log group and stream prefix where pentest execution logs are stored.</p>
   * @public
   */
  logConfig?: PentestCloudWatchLog | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Configuration for network traffic filtering.</p>
   * @public
   */
  networkTrafficConfig?: PentestNetworkTrafficConfig | undefined;

  /**
   * <p>Strategy for code remediation on findings.</p>
   * @public
   */
  codeRemediationStrategy?: PentestCodeRemediationStrategy | undefined;

  /**
   * <p>Strategy for threat modeling when the pentest runs.</p>
   * @public
   */
  threatModelingStrategy?: PentestThreatModelingStrategy | undefined;

  /**
   * <p>Strategy for cleaning up resources after pentest job completion.</p>
   * @public
   */
  cleanUpStrategy?: PentestCleanUpStrategy | undefined;

  /**
   * <p>List of managed skills to disable for this pentest.</p>
   * @public
   */
  disableManagedSkills?: PentestSkillType[] | undefined;

  /**
   * <p>VPC configuration that the security testing environment accesses.</p>
   * @public
   */
  vpcConfig?: PentestVpcConfig | undefined;

  /**
   * <p>Max billable agent-hours for jobs created from this pentest.</p>
   * @public
   */
  maxTaskHours?: number | undefined;
}

/**
 * <p>Output for the UpdatePentest operation.</p>
 * @public
 */
export interface UpdatePentestOutput {
  /**
   * <p>Identifier of the updated pentest.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>Title of the updated pentest.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Timestamp when the pentest was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the pentest was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Assets to be tested in the updated pentest.</p>
   * @public
   */
  assets?: PentestAssets | undefined;

  /**
   * <p>A list of risk types excluded from the pentest execution.</p>
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * <p>CloudWatch log group and stream prefix where pentest execution logs are stored.</p>
   * @public
   */
  logConfig?: PentestCloudWatchLog | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId?: string | undefined;

  /**
   * <p>Service role ARN for accessing customer resources.</p>
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * <p>Strategy for cleaning up resources after pentest job completion.</p>
   * @public
   */
  cleanUpStrategy?: PentestCleanUpStrategy | undefined;

  /**
   * <p>Max billable agent-hours for jobs created from this pentest.</p>
   * @public
   */
  maxTaskHours?: number | undefined;
}

/**
 * <p>Input for updating an existing security finding.</p>
 * @public
 */
export interface UpdatePentestFindingInput {
  /**
   * <p>Identifier of the finding to update.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Updated severity level of the identified risk.</p>
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * <p>Updated status of the finding.</p>
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * <p>Optional customer note for the finding.</p>
   * @public
   */
  customerNote?: string | undefined;

  /**
   * <p>Updated name or title of the finding.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Updated description of the security vulnerability.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Updated type of security risk identified.</p>
   * @public
   */
  riskType?: string | undefined;

  /**
   * <p>Updated risk score associated with the finding.</p>
   * @public
   */
  riskScore?: string | undefined;

  /**
   * <p>Updated proof-of-concept code demonstrating the vulnerability.</p>
   * @public
   */
  attackScript?: string | undefined;

  /**
   * <p>Updated justification or evidence for the assigned risk score.</p>
   * @public
   */
  reasoning?: string | undefined;
}

/**
 * <p>Output for the UpdatePentestFinding operation.</p>
 * @public
 */
export interface UpdatePentestFindingOutput {}

/**
 * <p>A GitHub repository to integrate as a resource.</p>
 * @public
 */
export interface PentestGitHubRepositoryResource {
  /**
   * <p>Name of the resource, such as the repository name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * Unique resource identifier from the vendor.
   *
   * @deprecated (since 2026-03-24) Will be removed from frontend service once console no longer uses it. (We may still use it internally for storage and mediation service. Don't blindly deprecate it completely.) The user has no knowledge on this id, this comes directly from the Provider, e.g: GitHub.
   * @public
   */
  providerResourceId?: string | undefined;

  /**
   * <p>Owner of the repository.</p>
   * @public
   */
  owner: string | undefined;
}

/**
 * <p>A GitLab project to integrate as a resource.</p>
 * @public
 */
export interface PentestGitLabRepositoryResource {
  /**
   * <p>Name of the resource, such as the project name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * Unique resource identifier from the vendor.
   *
   * @deprecated (since 2026-03-24) Will be removed from frontend service once console no longer uses it. (We may still use it internally for storage and mediation service. Don't blindly deprecate it completely.) The user has no knowledge on this id, this comes directly from the Provider, e.g: GitHub.
   * @public
   */
  providerResourceId?: string | undefined;

  /**
   * <p>Namespace (group or user path) that owns the project.</p>
   * @public
   */
  namespace: string | undefined;
}

/**
 * <p>A resource from a third-party provider. Set exactly one member, for the provider of the resource.</p>
 * @public
 */
export type PentestIntegratedResource =
  | PentestIntegratedResource.GithubRepositoryMember
  | PentestIntegratedResource.GitlabRepositoryMember
  | PentestIntegratedResource.$UnknownMember;

/**
 * @public
 */
export namespace PentestIntegratedResource {
  /**
   * <p>The GitHub repository resource information.</p>
   * @public
   */
  export interface GithubRepositoryMember {
    githubRepository: PentestGitHubRepositoryResource;
    gitlabRepository?: never;
    $unknown?: never;
  }

  /**
   * <p>The GitLab repository resource information.</p>
   * @public
   */
  export interface GitlabRepositoryMember {
    githubRepository?: never;
    gitlabRepository: PentestGitLabRepositoryResource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    githubRepository?: never;
    gitlabRepository?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    githubRepository: (value: PentestGitHubRepositoryResource) => T;
    gitlabRepository: (value: PentestGitLabRepositoryResource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A resource to integrate, with the capabilities to enable for it.</p>
 * @public
 */
export interface PentestIntegratedResourceInputItem {
  /**
   * <p>Configuration of the resource.</p>
   * @public
   */
  resource: PentestIntegratedResource | undefined;

  /**
   * <p>Provider-specific capabilities for the resource.</p>
   * @public
   */
  capabilities?: PentestProviderResourceCapabilities | undefined;
}

/**
 * <p>Specifies the Environment, the integration, and the resources to integrate.</p>
 * @public
 */
export interface UpdatePentestIntegratedResourcesInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>ID of the integration.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>List of integrated resources.</p>
   * @public
   */
  items: PentestIntegratedResourceInputItem[] | undefined;
}

/**
 * <p>Contains no data. A successful response means that the integrated resources were updated.</p>
 * @public
 */
export interface UpdatePentestIntegratedResourcesOutput {}

/**
 * <p>Input for <code>UpdateSupplyChainPolicy</code>.</p>
 * @public
 */
export interface UpdateSupplyChainPolicyRequest {
  /**
   * <p>The ID of the policy to update.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The updated policy. The name must match the existing name, and the rules must include every existing rule ID.</p>
   * @public
   */
  policy: SupplyChainPolicy | undefined;
}

/**
 * <p>Output for <code>UpdateSupplyChainPolicy</code>.</p>
 * @public
 */
export interface UpdateSupplyChainPolicyResponse {
  /**
   * <p>The ID of the policy.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The policy as stored after the update.</p>
   * @public
   */
  policy: SupplyChainPolicy | undefined;

  /**
   * <p>The time the policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time of this update.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Input for <code>UpdateSupplyChainPolicyException</code>.</p>
 * @public
 */
export interface UpdateSupplyChainPolicyExceptionRequest {
  /**
   * <p>The ID of the policy exception to update.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The updated policy exception. The name and policyArn must match the existing exception.</p>
   * @public
   */
  exception: SupplyChainPolicyException | undefined;
}

/**
 * <p>Output for <code>UpdateSupplyChainPolicyException</code>.</p>
 * @public
 */
export interface UpdateSupplyChainPolicyExceptionResponse {
  /**
   * <p>The ID of the policy exception.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the policy exception.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The policy exception as stored after the update.</p>
   * @public
   */
  exception: SupplyChainPolicyException | undefined;

  /**
   * <p>Computed from expiresAt at read time.</p>
   * @public
   */
  status: ExceptionStatus | undefined;

  /**
   * <p>The time the policy exception was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time of this update.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Input for updating a target domain.</p>
 * @public
 */
export interface UpdateTargetDomainInput {
  /**
   * <p>Unique identifier of the created target domain.</p>
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * <p>Verification method for the target domain.</p>
   * @public
   */
  verificationMethod: DomainVerificationMethod | undefined;
}

/**
 * <p>Output for the UpdateTargetDomain operation.</p>
 * @public
 */
export interface UpdateTargetDomainOutput {
  /**
   * <p>Unique identifier of the target domain.</p>
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * <p>Name of the target domain.</p>
   * @public
   */
  domainName: string | undefined;

  /**
   * <p>Current verification status of the registered target domain.</p>
   * @public
   */
  verificationStatus: TargetDomainStatus | undefined;

  /**
   * <p>Reason for the current target domain verification status.</p>
   * @public
   */
  verificationStatusReason?: string | undefined;

  /**
   * <p>Verification details to verify registered target domain.</p>
   * @public
   */
  verificationDetails?: TargetDomainVerificationDetails | undefined;

  /**
   * <p>Timestamp when the target domain was registered.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the target domain was last successfully verified.</p>
   * @public
   */
  verifiedAt?: Date | undefined;
}

/**
 * <p>Input for verifying ownership for a registered target domain.</p>
 * @public
 */
export interface VerifyTargetDomainInput {
  /**
   * <p>Unique identifier of the target domain.</p>
   * @public
   */
  targetDomainId: string | undefined;
}

/**
 * <p>Output for verifying ownership for a registered target domain.</p>
 * @public
 */
export interface VerifyTargetDomainOutput {
  /**
   * <p>Unique identifier of the target domain.</p>
   * @public
   */
  targetDomainId?: string | undefined;

  /**
   * <p>Name of the registered target domain.</p>
   * @public
   */
  domainName?: string | undefined;

  /**
   * <p>Timestamp when the target domain was registered.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the target domain was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Timestamp when the target domain was last successfully verified.</p>
   * @public
   */
  verifiedAt?: Date | undefined;

  /**
   * <p>Current verification status of the registered target domain.</p>
   * @public
   */
  status?: TargetDomainStatus | undefined;

  /**
   * <p>Reason for the current target domain verification status.</p>
   * @public
   */
  verificationStatusReason?: string | undefined;
}
