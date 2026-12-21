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
export interface UntagResourceInput {
  /**
   * The ARN of the resource to untag.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}

/**
 * Input for updating an existing penetration test.
 *
 * @public
 */
export interface UpdatePentestInput {
  /**
   * Identifier of the pentest to update.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * New title for the pentest.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * Updated assets to be tested.
   *
   * @public
   */
  assets?: PentestAssets | undefined;

  /**
   * A list of risk types excluded from the pentest execution.
   *
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * Updated service role ARN for accessing customer resources.
   *
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * CloudWatch log group and stream prefix where pentest execution logs are stored.
   *
   * @public
   */
  logConfig?: PentestCloudWatchLog | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Configuration for network traffic filtering.
   *
   * @public
   */
  networkTrafficConfig?: PentestNetworkTrafficConfig | undefined;

  /**
   * Strategy for code remediation on findings.
   *
   * @public
   */
  codeRemediationStrategy?: PentestCodeRemediationStrategy | undefined;

  /**
   * Strategy for threat modeling when the pentest runs.
   *
   * @public
   */
  threatModelingStrategy?: PentestThreatModelingStrategy | undefined;

  /**
   * Strategy for cleaning up resources after pentest job completion.
   *
   * @public
   */
  cleanUpStrategy?: PentestCleanUpStrategy | undefined;

  /**
   * List of managed skills to disable for this pentest.
   *
   * @public
   */
  disableManagedSkills?: PentestSkillType[] | undefined;

  /**
   * VPC configuration that the security testing environment accesses.
   *
   * @public
   */
  vpcConfig?: PentestVpcConfig | undefined;

  /**
   * Max billable agent-hours for jobs created from this pentest.
   *
   * @public
   */
  maxTaskHours?: number | undefined;
}

/**
 * Output for the UpdatePentest operation.
 *
 * @public
 */
export interface UpdatePentestOutput {
  /**
   * Identifier of the updated pentest.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * Title of the updated pentest.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * Timestamp when the pentest was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the pentest was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Assets to be tested in the updated pentest.
   *
   * @public
   */
  assets?: PentestAssets | undefined;

  /**
   * A list of risk types excluded from the pentest execution.
   *
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * CloudWatch log group and stream prefix where pentest execution logs are stored.
   *
   * @public
   */
  logConfig?: PentestCloudWatchLog | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * Service role ARN for accessing customer resources.
   *
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * Strategy for cleaning up resources after pentest job completion.
   *
   * @public
   */
  cleanUpStrategy?: PentestCleanUpStrategy | undefined;

  /**
   * Max billable agent-hours for jobs created from this pentest.
   *
   * @public
   */
  maxTaskHours?: number | undefined;
}

/**
 * Input for updating an existing security finding.
 *
 * @public
 */
export interface UpdatePentestFindingInput {
  /**
   * Identifier of the finding to update.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Updated severity level of the identified risk.
   *
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * Updated status of the finding.
   *
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * Optional customer note for the finding.
   *
   * @public
   */
  customerNote?: string | undefined;

  /**
   * Updated name or title of the finding.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Updated description of the security vulnerability.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Updated type of security risk identified.
   *
   * @public
   */
  riskType?: string | undefined;

  /**
   * Updated risk score associated with the finding.
   *
   * @public
   */
  riskScore?: string | undefined;

  /**
   * Updated proof-of-concept code demonstrating the vulnerability.
   *
   * @public
   */
  attackScript?: string | undefined;

  /**
   * Updated justification or evidence for the assigned risk score.
   *
   * @public
   */
  reasoning?: string | undefined;
}

/**
 * Output for the UpdatePentestFinding operation.
 *
 * @public
 */
export interface UpdatePentestFindingOutput {}

/**
 * A GitHub repository to integrate as a resource.
 *
 * @public
 */
export interface PentestGitHubRepositoryResource {
  /**
   * Name of the resource, such as the repository name.
   *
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
   * Owner of the repository.
   *
   * @public
   */
  owner: string | undefined;
}

/**
 * A GitLab project to integrate as a resource.
 *
 * @public
 */
export interface PentestGitLabRepositoryResource {
  /**
   * Name of the resource, such as the project name.
   *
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
   * Namespace (group or user path) that owns the project.
   *
   * @public
   */
  namespace: string | undefined;
}

/**
 * A resource from a third-party provider. Set exactly one member, for the provider of the resource.
 *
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
   * The GitHub repository resource information.
   *
   * @public
   */
  export interface GithubRepositoryMember {
    githubRepository: PentestGitHubRepositoryResource;
    gitlabRepository?: never;
    $unknown?: never;
  }

  /**
   * The GitLab repository resource information.
   *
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
 * A resource to integrate, with the capabilities to enable for it.
 *
 * @public
 */
export interface PentestIntegratedResourceInputItem {
  /**
   * Configuration of the resource.
   *
   * @public
   */
  resource: PentestIntegratedResource | undefined;

  /**
   * Provider-specific capabilities for the resource.
   *
   * @public
   */
  capabilities?: PentestProviderResourceCapabilities | undefined;
}

/**
 * Specifies the Environment, the integration, and the resources to integrate.
 *
 * @public
 */
export interface UpdatePentestIntegratedResourcesInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * ID of the integration.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * List of integrated resources.
   *
   * @public
   */
  items: PentestIntegratedResourceInputItem[] | undefined;
}

/**
 * Contains no data. A successful response means that the integrated resources were updated.
 *
 * @public
 */
export interface UpdatePentestIntegratedResourcesOutput {}

/**
 * Input for `UpdateSupplyChainPolicy`.
 *
 * @public
 */
export interface UpdateSupplyChainPolicyRequest {
  /**
   * The ID of the policy to update.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The updated policy. The name must match the existing name, and the rules must include every existing rule ID.
   *
   * @public
   */
  policy: SupplyChainPolicy | undefined;
}

/**
 * Output for `UpdateSupplyChainPolicy`.
 *
 * @public
 */
export interface UpdateSupplyChainPolicyResponse {
  /**
   * The ID of the policy.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The policy as stored after the update.
   *
   * @public
   */
  policy: SupplyChainPolicy | undefined;

  /**
   * The time the policy was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time of this update.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Input for `UpdateSupplyChainPolicyException`.
 *
 * @public
 */
export interface UpdateSupplyChainPolicyExceptionRequest {
  /**
   * The ID of the policy exception to update.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The updated policy exception. The name and policyArn must match the existing exception.
   *
   * @public
   */
  exception: SupplyChainPolicyException | undefined;
}

/**
 * Output for `UpdateSupplyChainPolicyException`.
 *
 * @public
 */
export interface UpdateSupplyChainPolicyExceptionResponse {
  /**
   * The ID of the policy exception.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the policy exception.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The policy exception as stored after the update.
   *
   * @public
   */
  exception: SupplyChainPolicyException | undefined;

  /**
   * Computed from expiresAt at read time.
   *
   * @public
   */
  status: ExceptionStatus | undefined;

  /**
   * The time the policy exception was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time of this update.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Input for updating a target domain.
 *
 * @public
 */
export interface UpdateTargetDomainInput {
  /**
   * Unique identifier of the created target domain.
   *
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * Verification method for the target domain.
   *
   * @public
   */
  verificationMethod: DomainVerificationMethod | undefined;
}

/**
 * Output for the UpdateTargetDomain operation.
 *
 * @public
 */
export interface UpdateTargetDomainOutput {
  /**
   * Unique identifier of the target domain.
   *
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * Name of the target domain.
   *
   * @public
   */
  domainName: string | undefined;

  /**
   * Current verification status of the registered target domain.
   *
   * @public
   */
  verificationStatus: TargetDomainStatus | undefined;

  /**
   * Reason for the current target domain verification status.
   *
   * @public
   */
  verificationStatusReason?: string | undefined;

  /**
   * Verification details to verify registered target domain.
   *
   * @public
   */
  verificationDetails?: TargetDomainVerificationDetails | undefined;

  /**
   * Timestamp when the target domain was registered.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the target domain was last successfully verified.
   *
   * @public
   */
  verifiedAt?: Date | undefined;
}

/**
 * Input for verifying ownership for a registered target domain.
 *
 * @public
 */
export interface VerifyTargetDomainInput {
  /**
   * Unique identifier of the target domain.
   *
   * @public
   */
  targetDomainId: string | undefined;
}

/**
 * Output for verifying ownership for a registered target domain.
 *
 * @public
 */
export interface VerifyTargetDomainOutput {
  /**
   * Unique identifier of the target domain.
   *
   * @public
   */
  targetDomainId?: string | undefined;

  /**
   * Name of the registered target domain.
   *
   * @public
   */
  domainName?: string | undefined;

  /**
   * Timestamp when the target domain was registered.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the target domain was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Timestamp when the target domain was last successfully verified.
   *
   * @public
   */
  verifiedAt?: Date | undefined;

  /**
   * Current verification status of the registered target domain.
   *
   * @public
   */
  status?: TargetDomainStatus | undefined;

  /**
   * Reason for the current target domain verification status.
   *
   * @public
   */
  verificationStatusReason?: string | undefined;
}
