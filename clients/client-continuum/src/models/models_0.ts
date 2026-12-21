// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  ArtifactHttpMethod,
  CodeSourceRepositoryProvider,
  CollectorStatus,
  CollectorType,
  DecisionReason,
  DeliveredChangeRequestState,
  DeliveryReason,
  DeliveryStatus,
  DomainVerificationMethod,
  EnforcementMode,
  EnvironmentStatus,
  ExceptionStatus,
  ExploitabilityVerdict,
  ExploitEffect,
  FindingBlockingReason,
  FindingDiscardReason,
  FindingOcsfClass,
  FindingSeverityAdjustment,
  FindingSeverityId,
  FindingStatus,
  FindingType,
  FindingVerdict,
  FlowVerdictValue,
  FocusMode,
  GitLabTargetType,
  GitLabTokenRotation,
  InspectorSeverity,
  IntegrationAuthorizationProviderType,
  IntegrationType,
  IssueArtifactType,
  IssueEvidenceAvailability,
  IssuePatchDeliveryStatus,
  IssuePhase,
  IssueSeverity,
  IssueStatus,
  IssueStatusReason,
  NotPursuedReason,
  OAuthCodeChallengeMethod,
  Operator,
  PackageAction,
  PatchCreationPolicy,
  PatchFormat,
  PentestAuthenticationProviderType,
  PentestCleanUpStrategy,
  PentestCodeRemediationJobStatus,
  PentestCodeRemediationStrategy,
  PentestCodeRemediationTaskStatus,
  PentestConfidenceLevel,
  PentestContextType,
  PentestErrorCode,
  PentestFindingStatus,
  PentestFindingValidationStatus,
  PentestJobStatus,
  PentestJobType,
  PentestLogType,
  PentestNetworkTrafficRuleEffect,
  PentestNetworkTrafficRuleType,
  PentestRepositoryAccessType,
  PentestResourceType,
  PentestRiskLevel,
  PentestRiskType,
  PentestSkillType,
  PentestStepName,
  PentestStepStatus,
  PentestTaskExecutionStatus,
  PentestThreatActor,
  PentestThreatModelingStrategy,
  PentestThreatSeverity,
  PentestThreatStatus,
  PolicyEnforcementMode,
  ScanFailureStage,
  ScanOrigin,
  ScanStatus,
  Signal,
  SignalAccessLevel,
  SignalAttackerGains,
  SignalBand,
  SignalBasis,
  SignalBlastRadius,
  SignalDimension,
  SignalStrength,
  SignalTargetValue,
  StrideCategory,
  SupplyChainPolicyType,
  TargetDomainDnsRecordType,
  TargetDomainStatus,
  ValidationConfidenceTier,
  ValidationProofResultChange,
  ValidationTerminalStatus,
  VulnerabilityAnalysisState,
  VulnerabilitySeverity,
} from "./enums";

/**
 * A software package implicated by a finding.
 *
 * @public
 */
export interface AffectedPackage {
  /**
   * The package name.
   * @public
   */
  name: string | undefined;

  /**
   * The affected version.
   * @public
   */
  version?: string | undefined;

  /**
   * The earliest version that resolves the issue, when one is known.
   * @public
   */
  fixedInVersion?: string | undefined;

  /**
   * The package Manager.
   *
   * @public
   */
  packageManager?: string | undefined;
}

/**
 * Specifies the Collector ARN and data-access role to associate with this Environment.
 * @public
 */
export interface AssociateCollectorInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector.
   *
   * @public
   */
  collectorArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector Data Access Role.
   *
   * @public
   */
  collectorDataAccessRoleArn: string | undefined;
}

/**
 * The associated Collector.
 *
 * @public
 */
export interface AssociatedCollector {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector.
   *
   * @public
   */
  collectorArn: string | undefined;
}

/**
 * Contains the Environment and the Collector associated by this request.
 * @public
 */
export interface AssociateCollectorOutput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The associated Collector.
   *
   * @public
   */
  associatedCollector: AssociatedCollector | undefined;
}

/**
 * A field that failed validation.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The path to the field that failed validation.
   *
   * @public
   */
  path: string | undefined;

  /**
   * Why the field failed validation.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * The associated Environment.
 *
 * @public
 */
export interface AssociatedEnvironment {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * Input for deleting multiple pentests.
 *
 * @public
 */
export interface BatchDeletePentestsInput {
  /**
   * List of pentest IDs to delete.
   *
   * @public
   */
  pentestIds: string[] | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * Authentication information used to access protected resources.
 *
 * @public
 */
export interface PentestAuthentication {
  /**
   * Provider type for the authentication credentials.
   *
   * @public
   */
  providerType?: PentestAuthenticationProviderType | undefined;

  /**
   * Authentication credential value or reference.
   *
   * @public
   */
  value?: string | undefined;
}

/**
 * Represents an entity that interacts with the system during security testing.
 *
 * @public
 */
export interface PentestActor {
  /**
   * Unique identifier for the actor (case-insensitive).
   *
   * @public
   */
  identifier?: string | undefined;

  /**
   * List of URIs accessible with the actor's credentials.
   *
   * @public
   */
  uris?: string[] | undefined;

  /**
   * Authentication information used by the actor to access resources.
   *
   * @public
   */
  authentication?: PentestAuthentication | undefined;

  /**
   * Additional description or details about the actor.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Whether email-based MFA is enabled for this actor.
   *
   * @public
   */
  enableEmailMfa?: boolean | undefined;

  /**
   * Server-generated email address that receives this actor's MFA codes, by forwarding or by direct sign-up on the target application.
   *
   * @public
   */
  mfaForwardingAddress?: string | undefined;
}

/**
 * Client certificate for mTLS authentication to target hosts.
 *
 * @public
 */
export interface PentestClientCertificate {
  /**
   * Customer-chosen name for this client certificate, used in error messages.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Secrets Manager ARN containing the certificate and private key.
   *
   * @public
   */
  secretArn: string | undefined;

  /**
   * Origins (scheme + host + optional port) this certificate applies to. Paths are rejected. Matched to assets.endpoints by hostname. One
   * cert per hostname.
   *
   * @public
   */
  origins: string[] | undefined;
}

/**
 * Information about a document relevant to security testing.
 *
 * @public
 */
export interface PentestDocumentInfo {
  /**
   * S3 storage location of the document.
   *
   * @public
   */
  s3Location?: string | undefined;
}

/**
 * Represents a web application endpoint to be tested.
 *
 * @public
 */
export interface PentestEndpoint {
  /**
   * URI of the endpoint to test.
   *
   * @public
   */
  uri?: string | undefined;
}

/**
 * Information about an integrated repository.
 *
 * @public
 */
export interface PentestIntegratedRepository {
  /**
   * Integration identifier.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * External provider resource identifier, e.g., Github repository identifier.
   *
   * @public
   */
  providerResourceId: string | undefined;

  /**
   * An optional override for the repository branch.
   *
   * @public
   */
  branch?: string | undefined;
}

/**
 * Information about a source code repository for static analysis.
 *
 * @public
 */
export interface PentestSourceCodeRepository {
  /**
   * S3 storage location of the repository.
   *
   * @public
   */
  s3Location?: string | undefined;
}

/**
 * Source of a trusted CA certificate. Exactly one member must be set.
 *
 * @public
 */
export type PentestCaCertificateSource =
  | PentestCaCertificateSource.InlinePemMember
  | PentestCaCertificateSource.S3LocationMember
  | PentestCaCertificateSource.$UnknownMember;

/**
 * @public
 */
export namespace PentestCaCertificateSource {
  /**
   * PEM-encoded X.509 certificate supplied inline.
   *
   * @public
   */
  export interface InlinePemMember {
    inlinePem: string;
    s3Location?: never;
    $unknown?: never;
  }

  /**
   * S3 location URI string of a customer-staged certificate.
   *
   * @public
   */
  export interface S3LocationMember {
    inlinePem?: never;
    s3Location: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    inlinePem?: never;
    s3Location?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    inlinePem: (value: string) => T;
    s3Location: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Trust anchor used when validating a target endpoint's TLS certificate.
 *
 * @public
 */
export interface PentestTrustedCaCertificate {
  /**
   * Where to read the certificate from.
   *
   * @public
   */
  source: PentestCaCertificateSource | undefined;
}

/**
 * Collection of assets to be tested or used during a penetration test.
 *
 * @public
 */
export interface PentestAssets {
  /**
   * List of web application endpoints to test.
   *
   * @public
   */
  endpoints?: PentestEndpoint[] | undefined;

  /**
   * List of actors that interact with the system.
   *
   * @public
   */
  actors?: PentestActor[] | undefined;

  /**
   * List of documents providing context for testing.
   *
   * @public
   */
  documents?: PentestDocumentInfo[] | undefined;

  /**
   * List of source code repositories for static analysis.
   *
   * @public
   */
  sourceCode?: PentestSourceCodeRepository[] | undefined;

  /**
   * List of integrated code repositories.
   *
   * @public
   */
  integratedRepositories?: PentestIntegratedRepository[] | undefined;

  /**
   * Trust anchors for validating target endpoint TLS certificates, for endpoints served by a private/internal CA, an intermediate CA, or a
   * self-signed certificate.
   *
   * @public
   */
  trustedCaCertificates?: PentestTrustedCaCertificate[] | undefined;

  /**
   * Client certificates for mTLS authentication to target hosts.
   *
   * @public
   */
  clientCertificates?: PentestClientCertificate[] | undefined;
}

/**
 * Reference to logs stored in CloudWatch.
 *
 * @public
 */
export interface PentestCloudWatchLog {
  /**
   * Name of the CloudWatch log group.
   *
   * @public
   */
  logGroup?: string | undefined;

  /**
   * Name of the CloudWatch log stream.
   *
   * @public
   */
  logStream?: string | undefined;
}

/**
 * Custom headers to be set for network requests.
 *
 * @public
 */
export interface PentestCustomHeader {
  /**
   * Name of header to set value for.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Value to set for header.
   *
   * @public
   */
  value?: string | undefined;
}

/**
 * Network traffic filtering rules.
 *
 * @public
 */
export interface PentestNetworkTrafficRule {
  /**
   * Action to take when the rule matches.
   *
   * @public
   */
  effect?: PentestNetworkTrafficRuleEffect | undefined;

  /**
   * Pattern to match against.
   *
   * @public
   */
  pattern?: string | undefined;

  /**
   * Type of network traffic rule.
   *
   * @public
   */
  networkTrafficRuleType?: PentestNetworkTrafficRuleType | undefined;
}

/**
 * Configuration for network traffic filtering.
 *
 * @public
 */
export interface PentestNetworkTrafficConfig {
  /**
   * The list of network traffic rules that control which URLs are allowed or denied during testing.
   *
   * @public
   */
  rules?: PentestNetworkTrafficRule[] | undefined;

  /**
   * The list of custom HTTP headers to include in network traffic during testing.
   *
   * @public
   */
  customHeaders?: PentestCustomHeader[] | undefined;
}

/**
 * Customer VPC configuration that the security testing environment accesses.
 *
 * @public
 */
export interface PentestVpcConfig {
  /**
   * ARN of the customer VPC.
   *
   * @public
   */
  vpcArn?: string | undefined;

  /**
   * List of security group ARNs in the customer VPC.
   *
   * @public
   */
  securityGroupArns?: string[] | undefined;

  /**
   * List of subnet ARNs in the customer VPC.
   *
   * @public
   */
  subnetArns?: string[] | undefined;
}

/**
 * Represents a penetration test configuration and execution details.
 *
 * @public
 */
export interface Pentest {
  /**
   * Unique identifier for the pentest.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * Title or name of the penetration test.
   *
   * @public
   */
  title: string | undefined;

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
   * Collection of assets to be tested or used during the penetration test.
   *
   * @public
   */
  assets: PentestAssets | undefined;

  /**
   * A list of risk types excluded from the pentest execution.
   *
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * Service role ARN for accessing customer resources.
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
   * VPC configuration that the security testing environment accesses.
   *
   * @public
   */
  vpcConfig?: PentestVpcConfig | undefined;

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
   * Max billable hours for jobs created from this pentest.
   *
   * @public
   */
  maxTaskHours?: number | undefined;
}

/**
 * Information about a failed pentest deletion attempt.
 *
 * @public
 */
export interface DeletePentestFailure {
  /**
   * Identifier of the pentest that failed to delete.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Reason for the deletion failure.
   *
   * @public
   */
  reason?: string | undefined;
}

/**
 * Output for the BatchDeletePentests operation.
 *
 * @public
 */
export interface BatchDeletePentestsOutput {
  /**
   * List of successfully deleted pentests.
   *
   * @public
   */
  deleted?: Pentest[] | undefined;

  /**
   * List of pentests that could not be deleted and the reasons for failure.
   *
   * @public
   */
  failed?: DeletePentestFailure[] | undefined;
}

/**
 * Input for BatchGetPentestFindings operation.
 *
 * @public
 */
export interface BatchGetPentestFindingsInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * List of finding IDs to retrieve.
   *
   * @public
   */
  findingIds: string[] | undefined;
}

/**
 * Code remediation details for a single repository.
 *
 * @public
 */
export interface PentestCodeRemediationTaskDetails {
  /**
   * The name of an associated repository where the remediation was applied.
   *
   * @public
   */
  repoName?: string | undefined;

  /**
   * The link to the code diff for the remediation.
   *
   * @public
   */
  codeDiffLink?: string | undefined;

  /**
   * The link to the pull request created for the remediation.
   *
   * @public
   */
  pullRequestLink?: string | undefined;

  /**
   * Status of the code remediation job for this repository.
   *
   * @public
   */
  status?: PentestCodeRemediationJobStatus | undefined;

  /**
   * Code that classifies the code remediation job status.
   *
   * @public
   */
  statusCode?: string | undefined;

  /**
   * Reason for the code remediation job status.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * Code remediation task for a finding.
 *
 * @public
 */
export interface PentestCodeRemediationTask {
  /**
   * Code remediation task status.
   *
   * @public
   */
  status: PentestCodeRemediationTaskStatus | undefined;

  /**
   * Reason of the code remediation task status.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * Code remediation task details.
   *
   * @public
   */
  taskDetails?: PentestCodeRemediationTaskDetails[] | undefined;
}

/**
 * Environment variable for a verification script.
 *
 * @public
 */
export interface PentestVerificationScriptEnvVar {
  /**
   * Environment variable name.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Environment variable value.
   *
   * @public
   */
  value?: string | undefined;
}

/**
 * Verification script metadata for reproducing a finding.
 *
 * @public
 */
export interface PentestVerificationScript {
  /**
   * Type of script: python or bash.
   *
   * @public
   */
  scriptType?: string | undefined;

  /**
   * Script URL.
   *
   * @public
   */
  scriptUrl?: string | undefined;

  /**
   * Instructions for running the script.
   *
   * @public
   */
  instructions?: string | undefined;

  /**
   * Environment variables required to run the script (redacted values).
   *
   * @public
   */
  envVars?: PentestVerificationScriptEnvVar[] | undefined;
}

/**
 * Represents a security vulnerability or issue discovered during testing.
 *
 * @public
 */
export interface PentestFinding {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Unique identifier for the finding.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * Identifier of the parent penetration test.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Identifier of the pentest job ID.
   *
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * Identifier of the associated task.
   *
   * @public
   */
  taskId?: string | undefined;

  /**
   * Name or title of the finding.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Detailed description of the security vulnerability.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Current status of the finding.
   *
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * Type of security risk identified.
   *
   * @public
   */
  riskType?: string | undefined;

  /**
   * Severity level of the identified risk.
   *
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * Risk score associated with the finding.
   *
   * @public
   */
  riskScore?: string | undefined;

  /**
   * Justification for the assigned risk score.
   *
   * @public
   */
  reasoning?: string | undefined;

  /**
   * Confidence level of the finding.
   *
   * @public
   */
  confidence?: PentestConfidenceLevel | undefined;

  /**
   * Proof-of-concept code demonstrating the vulnerability.
   *
   * @public
   */
  attackScript?: string | undefined;

  /**
   * Code Remediation Task.
   *
   * @public
   */
  codeRemediationTask?: PentestCodeRemediationTask | undefined;

  /**
   * Identifier of the task or agent that last updated this finding.
   *
   * @public
   */
  lastUpdatedBy?: string | undefined;

  /**
   * Timestamp when the finding was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the finding was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Suggested code changes to fix the vulnerability.
   *
   * @public
   */
  remediationCode?: string | undefined;

  /**
   * Optional customer note for the finding.
   *
   * @public
   */
  customerNote?: string | undefined;

  /**
   * Verification script metadata for reproducing the finding.
   *
   * @public
   */
  verificationScript?: PentestVerificationScript | undefined;

  /**
   * Sandbox validation status of the finding.
   *
   * @public
   */
  validationStatus?: PentestFindingValidationStatus | undefined;

  /**
   * Summary of automatic adjustments applied to this finding based on learned preferences. Not yet set for pentest findings: the pentest
   * runtime does not send it when it stores the finding.
   *
   * @public
   */
  alignmentRationale?: string | undefined;

  /**
   * Identifier of the original finding that this revalidation finding is linked to.
   *
   * @public
   */
  originalFindingId?: string | undefined;

  /**
   * Identifier of the revalidation jobs that retested this finding.
   *
   * @public
   */
  revalidationJobIds?: string[] | undefined;
}

/**
 * Output for the BatchGetPentestFindings operation.
 *
 * @public
 */
export interface BatchGetPentestFindingsOutput {
  /**
   * List of successfully retrieved findings.
   *
   * @public
   */
  findings?: PentestFinding[] | undefined;

  /**
   * List of finding IDs that could not be found.
   *
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * Input for BatchGetPentestJobs operation.
 *
 * @public
 */
export interface BatchGetPentestJobsInput {
  /**
   * List of pentest job IDs to retrieve.
   *
   * @public
   */
  pentestJobIds: string[] | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * Error information regarding the pentest job.
 *
 * @public
 */
export interface PentestErrorInformation {
  /**
   * Pentest job failure error code.
   *
   * @public
   */
  code?: PentestErrorCode | undefined;

  /**
   * Pentest job failure error message.
   *
   * @public
   */
  message?: string | undefined;
}

/**
 * Additional context about a pentest or task execution.
 *
 * @public
 */
export interface PentestExecutionContext {
  /**
   * The category of context.
   *
   * @public
   */
  contextType?: PentestContextType | undefined;

  /**
   * Context associated with a pentest or task execution.
   *
   * @public
   */
  context?: string | undefined;

  /**
   * Timestamp associated with a pentest or task execution.
   *
   * @public
   */
  timestamp?: Date | undefined;
}

/**
 * Represents a single step in pentest job execution.
 *
 * @public
 */
export interface PentestStep {
  /**
   * Name of the execution step.
   *
   * @public
   */
  name?: PentestStepName | undefined;

  /**
   * Current status of the step.
   *
   * @public
   */
  status?: PentestStepStatus | undefined;

  /**
   * Timestamp when the step was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the step was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * Represents a pentest job.
 *
 * @public
 */
export interface PentestJob {
  /**
   * List of web application endpoints to test.
   *
   * @public
   */
  endpoints?: PentestEndpoint[] | undefined;

  /**
   * List of actors that interact with the system.
   *
   * @public
   */
  actors?: PentestActor[] | undefined;

  /**
   * List of documents providing context for testing.
   *
   * @public
   */
  documents?: PentestDocumentInfo[] | undefined;

  /**
   * List of source code repositories for static analysis.
   *
   * @public
   */
  sourceCode?: PentestSourceCodeRepository[] | undefined;

  /**
   * A list of execution context messages associated with the pentest job.
   *
   * @public
   */
  executionContext?: PentestExecutionContext[] | undefined;

  /**
   * Trust anchors for validating target endpoint TLS certificates, for endpoints served by a private/internal CA, an intermediate CA, or a
   * self-signed certificate.
   *
   * @public
   */
  trustedCaCertificates?: PentestTrustedCaCertificate[] | undefined;

  /**
   * Client certificates for mTLS authentication to target hosts.
   *
   * @public
   */
  clientCertificates?: PentestClientCertificate[] | undefined;

  /**
   * List of execution steps for the pentest job.
   *
   * @public
   */
  steps?: PentestStep[] | undefined;

  /**
   * Unique identifier of the pentest job.
   *
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * Identifier of the parent penetration test.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Current status of the pentest job.
   *
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * Timestamp when the pentest job was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the pentest job was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Title or name of the penetration test.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * A list of risk types excluded from the pentest job.
   *
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * Service role ARN for accessing customer resources.
   *
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * CloudWatch log group and stream prefix where pentest job logs are stored.
   *
   * @public
   */
  logConfig?: PentestCloudWatchLog | undefined;

  /**
   * VPC configuration that the security testing environment accesses.
   *
   * @public
   */
  vpcConfig?: PentestVpcConfig | undefined;

  /**
   * Configuration for network traffic filtering.
   *
   * @public
   */
  networkTrafficConfig?: PentestNetworkTrafficConfig | undefined;

  /**
   * Overview or description of the pentest job.
   *
   * @public
   */
  overview?: string | undefined;

  /**
   * Error information regarding the pentest job.
   *
   * @public
   */
  errorInformation?: PentestErrorInformation | undefined;

  /**
   * List of integrated code repositories.
   *
   * @public
   */
  integratedRepositories?: PentestIntegratedRepository[] | undefined;

  /**
   * Strategy for code remediation on findings.
   *
   * @public
   */
  codeRemediationStrategy?: PentestCodeRemediationStrategy | undefined;

  /**
   * Strategy for cleaning up resources after pentest job completion.
   *
   * @public
   */
  cleanUpStrategy?: PentestCleanUpStrategy | undefined;

  /**
   * Max billable hours for the pentest job.
   *
   * @public
   */
  maxTaskHours?: number | undefined;

  /**
   * List of managed skills to disable for this pentest job.
   *
   * @public
   */
  disableManagedSkills?: PentestSkillType[] | undefined;

  /**
   * Type of pentest job execution (FULL or REVALIDATION). Defaults to FULL.
   *
   * @public
   */
  jobType?: PentestJobType | undefined;

  /**
   * List of finding IDs to revalidate. Required when jobType is REVALIDATION.
   *
   * @public
   */
  selectedFindingIds?: string[] | undefined;

  /**
   * Identifier of the threat model run this pentest job triggered.
   *
   * @public
   */
  pentestThreatModelRunId?: string | undefined;
}

/**
 * Output for the BatchGetPentestJobs operation.
 *
 * @public
 */
export interface BatchGetPentestJobsOutput {
  /**
   * List of successfully retrieved pentests jobs.
   *
   * @public
   */
  pentestJobs?: PentestJob[] | undefined;

  /**
   * List of pentest job IDs that could not be found.
   *
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * Input for retrieving multiple tasks by their IDs for a pentest job.
 *
 * @public
 */
export interface BatchGetPentestJobTasksInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * List of task IDs to retrieve.
   *
   * @public
   */
  taskIds: string[] | undefined;
}

/**
 * Represents a category classification for tasks.
 *
 * @public
 */
export interface PentestCategory {
  /**
   * Name of the category.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Whether this is the primary category for the task.
   *
   * @public
   */
  isPrimary?: boolean | undefined;
}

/**
 * Location information for execution logs.
 *
 * @public
 */
export interface PentestLogLocation {
  /**
   * Type of log storage.
   *
   * @public
   */
  logType?: PentestLogType | undefined;

  /**
   * CloudWatch log information if logs are stored in CloudWatch.
   *
   * @public
   */
  cloudWatchLog?: PentestCloudWatchLog | undefined;
}

/**
 * Represents a specific security testing task within a penetration test.
 *
 * @public
 */
export interface PentestTask {
  /**
   * List of categories associated with this task.
   *
   * @public
   */
  categories?: PentestCategory[] | undefined;

  /**
   * Unique identifier for the task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * Identifier of the parent penetration test.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Identifier of the pentest job that ran this task.
   *
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * Title or name of the task.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * Detailed description of the task's purpose and scope.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Type of security risk this task is designed to test.
   *
   * @public
   */
  riskType?: PentestRiskType | undefined;

  /**
   * Timestamp when the task was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the task was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Current status of the task execution.
   *
   * @public
   */
  executionStatus?: PentestTaskExecutionStatus | undefined;

  /**
   * Location of execution logs for auditing and review.
   *
   * @public
   */
  logsLocation?: PentestLogLocation | undefined;

  /**
   * Active work hours for the task.
   *
   * @public
   */
  taskHours?: number | undefined;
}

/**
 * Output for the BatchGetPentestJobTasks operation.
 *
 * @public
 */
export interface BatchGetPentestJobTasksOutput {
  /**
   * List of successfully retrieved tasks.
   *
   * @public
   */
  tasks?: PentestTask[] | undefined;

  /**
   * List of task IDs that could not be found.
   *
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * Input for retrieving multiple pentests by their IDs.
 *
 * @public
 */
export interface BatchGetPentestsInput {
  /**
   * List of pentest IDs to retrieve.
   *
   * @public
   */
  pentestIds: string[] | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * Output for the BatchGetPentests operation.
 *
 * @public
 */
export interface BatchGetPentestsOutput {
  /**
   * List of successfully retrieved pentests.
   *
   * @public
   */
  pentests?: Pentest[] | undefined;

  /**
   * List of pentest IDs that could not be found.
   *
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * Input for batch getting pentest threat model runs.
 *
 * @public
 */
export interface BatchGetPentestThreatModelRunsInput {
  /**
   * The list of pentest threat model run identifiers to retrieve.
   *
   * @public
   */
  pentestThreatModelRunIds: string[] | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * A pentest threat model run, which identifies the threats to the application under test.
 *
 * @public
 */
export interface PentestThreatModelRun {
  /**
   * The unique identifier of the pentest threat model run.
   *
   * @public
   */
  pentestThreatModelRunId?: string | undefined;

  /**
   * The unique identifier of the pentest that the threat model run belongs to.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * ID of the Continuum Environment the threat model run is in.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * The title of the pentest threat model run.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The status of the pentest threat model run.
   *
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * The date and time the pentest threat model run was created, in UTC format.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time the pentest threat model run was last updated, in UTC format.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The date and time the pentest threat model run execution started, in UTC format.
   *
   * @public
   */
  executionStartTime?: Date | undefined;

  /**
   * The date and time the pentest threat model run execution ended, in UTC format.
   *
   * @public
   */
  executionEndTime?: Date | undefined;

  /**
   * List of source code repositories for threat modeling.
   *
   * @public
   */
  sourceCode?: PentestSourceCodeRepository[] | undefined;

  /**
   * List of integrated code repositories for threat modeling.
   *
   * @public
   */
  integratedRepositories?: PentestIntegratedRepository[] | undefined;

  /**
   * List of documents used for threat modeling.
   *
   * @public
   */
  documents?: PentestDocumentInfo[] | undefined;

  /**
   * Details of why the pentest threat model run ended without completing.
   *
   * @public
   */
  errorInformation?: PentestErrorInformation | undefined;

  /**
   * System overview generated during threat modeling.
   *
   * @public
   */
  systemOverview?: string | undefined;
}

/**
 * Output for batch getting pentest threat model runs.
 *
 * @public
 */
export interface BatchGetPentestThreatModelRunsOutput {
  /**
   * The list of pentest threat model runs that were found.
   *
   * @public
   */
  pentestThreatModelRuns: PentestThreatModelRun[] | undefined;

  /**
   * The list of pentest threat model run identifiers that were not found.
   *
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * Input for batch getting threats.
 *
 * @public
 */
export interface BatchGetPentestThreatsInput {
  /**
   * List of threat IDs to retrieve.
   *
   * @public
   */
  threatIds: string[] | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * The data flow diagram element that a threat is anchored to.
 *
 * @public
 */
export interface PentestThreatAnchorShape {
  /**
   * The kind of data flow diagram element.
   *
   * @public
   */
  kind?: string | undefined;

  /**
   * The identifier of the data flow diagram element.
   *
   * @public
   */
  id?: string | undefined;
}

/**
 * A source code file that supports a threat.
 *
 * @public
 */
export interface PentestThreatEvidenceShape {
  /**
   * The package identifier containing the evidence file.
   *
   * @public
   */
  packageId?: string | undefined;

  /**
   * A short statement citing the files that support the threat.
   *
   * @public
   */
  path?: string | undefined;
}

/**
 * A threat identified by a pentest threat model run.
 *
 * @public
 */
export interface PentestThreat {
  /**
   * The unique identifier of the threat.
   *
   * @public
   */
  threatId?: string | undefined;

  /**
   * The unique identifier of the pentest threat model run that produced the threat.
   *
   * @public
   */
  pentestThreatModelRunId?: string | undefined;

  /**
   * A short title summarizing the threat.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The natural-language threat statement.
   *
   * @public
   */
  statement?: string | undefined;

  /**
   * The severity of the threat.
   *
   * @public
   */
  severity?: PentestThreatSeverity | undefined;

  /**
   * The status of the threat.
   *
   * @public
   */
  status?: PentestThreatStatus | undefined;

  /**
   * The actor or origin of the threat.
   *
   * @public
   */
  threatSource?: string | undefined;

  /**
   * The conditions required for the threat to be exploitable.
   *
   * @public
   */
  prerequisites?: string | undefined;

  /**
   * What the threat source can do.
   *
   * @public
   */
  threatAction?: string | undefined;

  /**
   * The direct consequence of the threat action.
   *
   * @public
   */
  threatImpact?: string | undefined;

  /**
   * The specific assets affected by the threat.
   *
   * @public
   */
  impactedAssets?: string[] | undefined;

  /**
   * The data flow diagram element this threat is anchored to.
   *
   * @public
   */
  anchor?: PentestThreatAnchorShape | undefined;

  /**
   * The source code files supporting the threat.
   *
   * @public
   */
  evidence?: PentestThreatEvidenceShape[] | undefined;

  /**
   * The STRIDE categories applicable to this threat.
   *
   * @public
   */
  stride?: StrideCategory[] | undefined;

  /**
   * The recommended mitigation guidance for this threat.
   *
   * @public
   */
  recommendation?: string | undefined;

  /**
   * Whether a customer or the service created the threat.
   *
   * @public
   */
  createdBy?: PentestThreatActor | undefined;

  /**
   * The date and time the threat was created, in UTC format.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time the threat was last updated, in UTC format.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * Output for batch getting threats.
 *
 * @public
 */
export interface BatchGetPentestThreatsOutput {
  /**
   * The list of threats that were found.
   *
   * @public
   */
  threats: PentestThreat[] | undefined;

  /**
   * The list of threat identifiers that were not found.
   *
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * Input for batch retrieving target domains.
 *
 * @public
 */
export interface BatchGetTargetDomainsInput {
  /**
   * List of target domain IDs to retrieve.
   *
   * @public
   */
  targetDomainIds: string[] | undefined;
}

/**
 * Represents dns txt verification details.
 *
 * @public
 */
export interface TargetDomainDnsVerification {
  /**
   * Token used to verify domain ownership.
   *
   * @public
   */
  token?: string | undefined;

  /**
   * Record name to be added in DNS for target domain.
   *
   * @public
   */
  dnsRecordName?: string | undefined;

  /**
   * Type of record to be added in DNS for target domain.
   *
   * @public
   */
  dnsRecordType?: TargetDomainDnsRecordType | undefined;
}

/**
 * Represents http route verification details.
 *
 * @public
 */
export interface TargetDomainHttpVerification {
  /**
   * Token used to verify domain ownership.
   *
   * @public
   */
  token?: string | undefined;

  /**
   * Route path where verification token should be placed.
   *
   * @public
   */
  routePath?: string | undefined;
}

/**
 * Verification details to verify registered target domain.
 *
 * @public
 */
export interface TargetDomainVerificationDetails {
  /**
   * Type of domain ownership verification method.
   *
   * @public
   */
  method?: DomainVerificationMethod | undefined;

  /**
   * Represents dns txt verification details.
   *
   * @public
   */
  dnsTxt?: TargetDomainDnsVerification | undefined;

  /**
   * Represents http route verification details.
   *
   * @public
   */
  httpRoute?: TargetDomainHttpVerification | undefined;
}

/**
 * Represents an target domain.
 *
 * @public
 */
export interface TargetDomain {
  /**
   * Unique identifier of the target domain.
   *
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * Name of the registered target domain.
   *
   * @public
   */
  domainName: string | undefined;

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

  /**
   * Current verification status of the registered target domain.
   *
   * @public
   */
  verificationStatus?: TargetDomainStatus | undefined;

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
}

/**
 * Output for the BatchGetTargetDomains operation.
 *
 * @public
 */
export interface BatchGetTargetDomainsOutput {
  /**
   * List of retrieved target domains.
   *
   * @public
   */
  targetDomains?: TargetDomain[] | undefined;

  /**
   * List of target domain IDs that could not be found.
   *
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * Collector data access configuration returned for an environment.
 *
 * @public
 */
export interface CollectorDetails {
  /**
   * The Amazon Resource Name (ARN) of the collector Data Access Role.
   *
   * @public
   */
  collectorDataAccessRoleArn?: string | undefined;
}

/**
 * Per-scan cap on new issues. When a scan produces more pursued findings than the cap, Continuum starts issues for the highest-ranked
 * findings (severity, then CVSS base score) after the scan completes, and records the rest as NOT_PURSUED with notPursuedReason
 * ISSUE_BUDGET. Like scan-produced findings not pursued because of the focus mode, those findings are retained by the service but are not
 * returned by GetCodeFinding or ListCodeFindings. The cap applies only to findings a scan produces, never to findings submitted with
 * CreateCodeFinding. 0 removes the cap. The cap in force when a scan starts applies to that scan; a change takes effect at the next scan.
 *
 * @public
 */
export interface IssueBudget {
  /**
   * Maximum new issues per scan, 1 to 1000. 0 removes the cap.
   *
   * @public
   */
  maxIssuesPerScan: number | undefined;
}

/**
 * Network policy for agent execution.
 *
 * @public
 */
export interface EnvironmentNetworkConfiguration {
  /**
   * The allowed Domains.
   *
   * @public
   */
  allowedDomains?: string[] | undefined;
}

/**
 * Environment-level operating policy.
 *
 * @public
 */
export interface EnvironmentConfiguration {
  /**
   * Network policy for agent execution.
   *
   * @public
   */
  network?: EnvironmentNetworkConfiguration | undefined;

  /**
   * The scan Frequency.
   *
   * @public
   */
  scanFrequency?: string | undefined;

  /**
   * The patch Creation Policy.
   *
   * @public
   */
  patchCreationPolicy?: PatchCreationPolicy | undefined;

  /**
   * Which findings Continuum pursues, by the severity reported when the finding is created. Defaults to COMPREHENSIVE.
   *
   * @public
   */
  focusMode?: FocusMode | undefined;

  /**
   * Caps the new issues each scan may start. Absent, or maxIssuesPerScan 0, means no cap. A change takes effect at the next scan.
   *
   * @public
   */
  issueBudget?: IssueBudget | undefined;
}

/**
 * The code Scan Summary.
 *
 * @public
 */
export interface CodeScanSummary {
  /**
   * The identifier of the scan Run.
   *
   * @public
   */
  scanRunId: string | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: ScanStatus | undefined;

  /**
   * The origin.
   *
   * @public
   */
  origin: ScanOrigin | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The completed At.
   *
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * The failure Message.
   *
   * @public
   */
  failureMessage?: string | undefined;

  /**
   * The failure Stage.
   *
   * @public
   */
  failureStage?: ScanFailureStage | undefined;
}

/**
 * One repository selected from a previously-created integration.
 *
 * @public
 */
export interface EnvironmentRepositorySource {
  /**
   * Integration that provides the selected repository.
   * @public
   */
  integrationId: string | undefined;

  /**
   * The repository.
   *
   * @public
   */
  repository: string | undefined;

  /**
   * The default Branch.
   *
   * @public
   */
  defaultBranch?: string | undefined;
}

/**
 * An S3 source for one environment, backed by a previously-created S3 integration.
 *
 * @public
 */
export interface EnvironmentS3IntegrationSource {
  /**
   * Identifier of an S3 integration in the caller's account. The integration supplies
   * the bucket, the read role, and the external ID Continuum uses to read the prefixes.
   * @public
   */
  integrationId: string | undefined;

  /**
   * The code Prefix.
   *
   * @public
   */
  codePrefix?: string | undefined;

  /**
   * The context Prefix.
   *
   * @public
   */
  contextPrefix?: string | undefined;
}

/**
 * GA source configuration for code and customer-authored context.
 *
 * @public
 */
export interface EnvironmentSourceConfiguration {
  /**
   * The s3 Sources.
   *
   * @public
   */
  s3Sources?: EnvironmentS3IntegrationSource[] | undefined;

  /**
   * The repository Sources.
   *
   * @public
   */
  repositorySources?: EnvironmentRepositorySource[] | undefined;
}

/**
 * The code Configuration Details.
 *
 * @public
 */
export interface CodeConfigurationDetails {
  /**
   * Collector data access configuration returned for an environment.
   *
   * @public
   */
  collectorDetails?: CollectorDetails | undefined;

  /**
   * GA source configuration for code and customer-authored context.
   *
   * @public
   */
  sourceConfiguration?: EnvironmentSourceConfiguration | undefined;

  /**
   * Environment-level operating policy.
   *
   * @public
   */
  environmentConfiguration?: EnvironmentConfiguration | undefined;

  /**
   * The latest Scan.
   *
   * @public
   */
  latestScan?: CodeScanSummary | undefined;
}

/**
 * Specifies the environment and the finding document to ingest.
 * @public
 */
export interface CreateCodeFindingInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The ocsf Document.
   *
   * @public
   */
  ocsfDocument: __DocumentType | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Contains the identifier, ARN, title, and initial status of the newly ingested finding.
 * @public
 */
export interface CreateCodeFindingOutput {
  /**
   * The identifier of the finding.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the finding.
   *
   * @public
   */
  findingArn: string | undefined;

  /**
   * The title.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The lifecycle status of a finding as it moves through Continuum's processing pipeline. CONFIRMED, DISCARDED, and NOT_PURSUED are
   * terminal states. A CONFIRMED finding is associated with an issue, which owns the subsequent remediation lifecycle. The finding's own
   * status doesn't change after that.
   *
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * Specifies the finding to retrieve.
 * @public
 */
export interface GetCodeFindingInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The identifier of the finding.
   *
   * @public
   */
  findingId: string | undefined;
}

/**
 * One compliance check behind a posture finding.
 *
 * @public
 */
export interface FindingComplianceCheck {
  /**
   * The identifier of the uid.
   *
   * @public
   */
  uid?: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The description.
   *
   * @public
   */
  description?: string | undefined;
}

/**
 * The compliance posture a finding reports, for the Application Security Posture Finding class. Absent for a vulnerability finding.
 *
 * @public
 */
export interface FindingPosture {
  /**
   * The application.
   *
   * @public
   */
  application?: string | undefined;

  /**
   * The identifier of the application Uid.
   *
   * @public
   */
  applicationUid?: string | undefined;

  /**
   * The application Version.
   *
   * @public
   */
  applicationVersion?: string | undefined;

  /**
   * The control.
   *
   * @public
   */
  control?: string | undefined;

  /**
   * The description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The standards.
   *
   * @public
   */
  standards?: string[] | undefined;

  /**
   * The requirements.
   *
   * @public
   */
  requirements?: string[] | undefined;

  /**
   * The checks.
   *
   * @public
   */
  checks?: FindingComplianceCheck[] | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The identifier of the status.
   *
   * @public
   */
  statusId?: number | undefined;

  /**
   * The remediation.
   *
   * @public
   */
  remediation?: string | undefined;

  /**
   * The remediation References.
   *
   * @public
   */
  remediationReferences?: string[] | undefined;
}

/**
 * A cloud or application resource a finding concerns.
 *
 * @public
 */
export interface FindingResource {
  /**
   * The identifier of the uid.
   *
   * @public
   */
  uid?: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The type.
   *
   * @public
   */
  type?: string | undefined;

  /**
   * The region.
   *
   * @public
   */
  region?: string | undefined;
}

/**
 * The historical code source selected for a finding or issue. This is provenance, not the environment's current configuration. The
 * referenced integration may have been removed.
 * @public
 */
export interface CodeSourceRepository {
  /**
   * The integration that supplied this repository when its source was pinned.
   * @public
   */
  integrationId: string | undefined;

  /**
   * The provider that supplied this repository.
   * @public
   */
  provider: CodeSourceRepositoryProvider | undefined;

  /**
   * GitHub owner/repo, GitLab full project path, or S3 logical archive name.
   * @public
   */
  repository: string | undefined;

  /**
   * The Build workspace directory used in workspace-qualified code paths.
   * @public
   */
  workspaceName: string | undefined;

  /**
   * Optional pinned GitHub or GitLab commit captured from the verified manifest
   * when the finding is pinned or released, then inherited by its issue.
   * Absent for S3 and for older or backfilled records whose manifest has expired
   * or did not record a commit. Read operations never fetch the manifest.
   * The repository can be known even when this member is absent.
   * @public
   */
  commitSha?: string | undefined;

  /**
   * Optional pinned GitHub or GitLab branch captured with the finding's source.
   * Absent for S3 and for older or backfilled records whose manifest has expired
   * or did not record a branch. Read operations never fetch the manifest.
   * @public
   */
  branch?: string | undefined;
}

/**
 * A code citation supporting a validation verdict.
 *
 * @public
 */
export interface FindingEvidence {
  /**
   * The file.
   *
   * @public
   */
  file?: string | undefined;

  /**
   * The line.
   *
   * @public
   */
  line?: number | undefined;

  /**
   * The snippet.
   *
   * @public
   */
  snippet?: string | undefined;
}

/**
 * A validator's assessment of a finding. Present only when validation actually ran — absent for finding types that are ingested untested,
 * rather than reporting a verdict Continuum did not reach.
 *
 * @public
 */
export interface FindingValidation {
  /**
   * A validator's conclusion about whether a finding is real.
   *
   * @public
   */
  verdict: FindingVerdict | undefined;

  /**
   * Why a validator rejected a finding. NONE accompanies a true positive.
   *
   * @public
   */
  blockingReason?: FindingBlockingReason | undefined;

  /**
   * The confidence.
   *
   * @public
   */
  confidence?: number | undefined;

  /**
   * The rationale.
   *
   * @public
   */
  rationale?: string | undefined;

  /**
   * A validator's severity conclusion. UNCHANGED means the producer's reported severity stands.
   *
   * @public
   */
  severityAdjustment?: FindingSeverityAdjustment | undefined;

  /**
   * The mitigating Controls.
   *
   * @public
   */
  mitigatingControls?: string[] | undefined;

  /**
   * The preconditions.
   *
   * @public
   */
  preconditions?: string[] | undefined;

  /**
   * The evidence.
   *
   * @public
   */
  evidence?: FindingEvidence[] | undefined;
}

/**
 * A code location a finding points at.
 *
 * @public
 */
export interface FindingLocation {
  /**
   * The file Path.
   *
   * @public
   */
  filePath?: string | undefined;

  /**
   * The start Line.
   *
   * @public
   */
  startLine?: number | undefined;

  /**
   * The end Line.
   *
   * @public
   */
  endLine?: number | undefined;
}

/**
 * One vulnerability reported by a finding. A customer document may report several; each carries its own identity, locations and
 * remediation.
 *
 * @public
 */
export interface FindingVulnerability {
  /**
   * The title.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The identifier of the cwe.
   *
   * @public
   */
  cweId?: string | undefined;

  /**
   * The cwe Caption.
   *
   * @public
   */
  cweCaption?: string | undefined;

  /**
   * The additional Cwe Ids.
   *
   * @public
   */
  additionalCweIds?: string[] | undefined;

  /**
   * The identifier of the cve.
   *
   * @public
   */
  cveId?: string | undefined;

  /**
   * The cvss Base Score.
   *
   * @public
   */
  cvssBaseScore?: number | undefined;

  /**
   * The fix Coverage.
   *
   * @public
   */
  fixCoverage?: string | undefined;

  /**
   * The identifier of the fix Coverage.
   *
   * @public
   */
  fixCoverageId?: number | undefined;

  /**
   * The locations.
   *
   * @public
   */
  locations?: FindingLocation[] | undefined;

  /**
   * The remediation.
   *
   * @public
   */
  remediation?: string | undefined;

  /**
   * The remediation References.
   *
   * @public
   */
  remediationReferences?: string[] | undefined;

  /**
   * The code.
   *
   * @public
   */
  code?: string | undefined;

  /**
   * The details.
   *
   * @public
   */
  details?: string | undefined;

  /**
   * The affected Packages.
   *
   * @public
   */
  affectedPackages?: AffectedPackage[] | undefined;
}

/**
 * Contains the current state and details of the requested finding. Which type-specific members are populated depends on `type`.
 * @public
 */
export interface GetCodeFindingOutput {
  /**
   * What kind of finding this is, and who produced it.
   *
   * @public
   */
  type: FindingType | undefined;

  /**
   * The title.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The severity.
   *
   * @public
   */
  severity: FindingSeverityId | undefined;

  /**
   * The summary.
   *
   * @public
   */
  summary?: string | undefined;

  /**
   * The detailed Description.
   *
   * @public
   */
  detailedDescription?: string | undefined;

  /**
   * The category.
   *
   * @public
   */
  category?: string | undefined;

  /**
   * The sub Category.
   *
   * @public
   */
  subCategory?: string | undefined;

  /**
   * The cwe Ids.
   *
   * @public
   */
  cweIds?: string[] | undefined;

  /**
   * The owasp Category.
   *
   * @public
   */
  owaspCategory?: string | undefined;

  /**
   * The mitigation.
   *
   * @public
   */
  mitigation?: string | undefined;

  /**
   * The file Path.
   *
   * @public
   */
  filePath?: string | undefined;

  /**
   * The line Number.
   *
   * @public
   */
  lineNumber?: number | undefined;

  /**
   * The identifier of the cve.
   *
   * @public
   */
  cveId?: string | undefined;

  /**
   * The cvss Base Score.
   *
   * @public
   */
  cvssBaseScore?: number | undefined;

  /**
   * The affected Packages.
   *
   * @public
   */
  affectedPackages?: AffectedPackage[] | undefined;

  /**
   * The vulnerable Code.
   *
   * @public
   */
  vulnerableCode?: string | undefined;

  /**
   * The relevant Inputs.
   *
   * @public
   */
  relevantInputs?: string[] | undefined;

  /**
   * The steps To Reproduce.
   *
   * @public
   */
  stepsToReproduce?: string[] | undefined;

  /**
   * The validator's assessment. Absent when no validation ran.
   * @public
   */
  validation?: FindingValidation | undefined;

  /**
   * The end Line.
   *
   * @public
   */
  endLine?: number | undefined;

  /**
   * The mitre Techniques.
   *
   * @public
   */
  mitreTechniques?: string[] | undefined;

  /**
   * The remediation References.
   *
   * @public
   */
  remediationReferences?: string[] | undefined;

  /**
   * The ocsf Class.
   *
   * @public
   */
  ocsfClass?: FindingOcsfClass | undefined;

  /**
   * The ocsf Schema Version.
   *
   * @public
   */
  ocsfSchemaVersion?: string | undefined;

  /**
   * The product Name.
   *
   * @public
   */
  productName?: string | undefined;

  /**
   * The product Vendor Name.
   *
   * @public
   */
  productVendorName?: string | undefined;

  /**
   * The product Version.
   *
   * @public
   */
  productVersion?: string | undefined;

  /**
   * The source Status.
   *
   * @public
   */
  sourceStatus?: string | undefined;

  /**
   * The identifier of the source Status.
   *
   * @public
   */
  sourceStatusId?: number | undefined;

  /**
   * The first Seen At.
   *
   * @public
   */
  firstSeenAt?: Date | undefined;

  /**
   * The finding Types.
   *
   * @public
   */
  findingTypes?: string[] | undefined;

  /**
   * The vulnerabilities.
   *
   * @public
   */
  vulnerabilities?: FindingVulnerability[] | undefined;

  /**
   * The resources.
   *
   * @public
   */
  resources?: FindingResource[] | undefined;

  /**
   * The compliance posture, for an Application Security Posture Finding.
   * Absent for a vulnerability finding.
   * @public
   */
  posture?: FindingPosture | undefined;

  /**
   * The identifier of the finding.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the finding.
   *
   * @public
   */
  findingArn: string | undefined;

  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The source.
   *
   * @public
   */
  source: string | undefined;

  /**
   * The identifier of the source Finding.
   *
   * @public
   */
  sourceFindingId: string | undefined;

  /**
   * The reported At.
   *
   * @public
   */
  reportedAt: Date | undefined;

  /**
   * The lifecycle status of a finding as it moves through Continuum's processing pipeline. CONFIRMED, DISCARDED, and NOT_PURSUED are
   * terminal states. A CONFIRMED finding is associated with an issue, which owns the subsequent remediation lifecycle. The finding's own
   * status doesn't change after that.
   *
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * The status Updated At.
   *
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The identifier of the scan Run.
   *
   * @public
   */
  scanRunId?: string | undefined;

  /**
   * The status Message.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * Why a finding was not escalated into an issue. Present only when status is DISCARDED.
   *
   * @public
   */
  discardReason?: FindingDiscardReason | undefined;

  /**
   * The discard Reasoning.
   *
   * @public
   */
  discardReasoning?: string | undefined;

  /**
   * The identifier of the duplicate Of Issue.
   *
   * @public
   */
  duplicateOfIssueId?: string | undefined;

  /**
   * The identifier of the created Issue.
   *
   * @public
   */
  createdIssueId?: string | undefined;

  /**
   * The completed At.
   *
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * The historical repository or archive this item came from. Absent when source
   * lineage is not yet pinned, or when older records cannot be resolved. Absence
   * means unknown, not the currently configured repository. An issue carries its
   * primary finding's source; all sourced members must have compatible repository provenance.
   * @public
   */
  sourceRepository?: CodeSourceRepository | undefined;

  /**
   * May be present when status is NOT_PURSUED: why Continuum did not pursue it. Only findings submitted with CreateCodeFinding are returned
   * when not pursued, so in practice FOCUS_MODE.
   *
   * @public
   */
  notPursuedReason?: NotPursuedReason | undefined;
}

/**
 * Specifies the environment and pagination parameters for listing findings.
 * @public
 */
export interface ListCodeFindingsInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The maximum number of results to return in a single call.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A pagination token returned by a previous call.
   * Set to null for the first request; use the returned token for subsequent calls.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a finding returned in list responses. Shares FindingLifecycleFields with the read operations so the list and get
 * projections cannot drift. Carries a lean content subset — fetch the finding for its full contents.
 *
 * @public
 */
export interface FindingSummary {
  /**
   * The identifier of the finding.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the finding.
   *
   * @public
   */
  findingArn: string | undefined;

  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The source.
   *
   * @public
   */
  source: string | undefined;

  /**
   * The identifier of the source Finding.
   *
   * @public
   */
  sourceFindingId: string | undefined;

  /**
   * The reported At.
   *
   * @public
   */
  reportedAt: Date | undefined;

  /**
   * The lifecycle status of a finding as it moves through Continuum's processing pipeline. CONFIRMED, DISCARDED, and NOT_PURSUED are
   * terminal states. A CONFIRMED finding is associated with an issue, which owns the subsequent remediation lifecycle. The finding's own
   * status doesn't change after that.
   *
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * The status Updated At.
   *
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The identifier of the scan Run.
   *
   * @public
   */
  scanRunId?: string | undefined;

  /**
   * The status Message.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * Why a finding was not escalated into an issue. Present only when status is DISCARDED.
   *
   * @public
   */
  discardReason?: FindingDiscardReason | undefined;

  /**
   * The discard Reasoning.
   *
   * @public
   */
  discardReasoning?: string | undefined;

  /**
   * The identifier of the duplicate Of Issue.
   *
   * @public
   */
  duplicateOfIssueId?: string | undefined;

  /**
   * The identifier of the created Issue.
   *
   * @public
   */
  createdIssueId?: string | undefined;

  /**
   * The completed At.
   *
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * The historical repository or archive this item came from. Absent when source
   * lineage is not yet pinned, or when older records cannot be resolved. Absence
   * means unknown, not the currently configured repository. An issue carries its
   * primary finding's source; all sourced members must have compatible repository provenance.
   * @public
   */
  sourceRepository?: CodeSourceRepository | undefined;

  /**
   * What kind of finding this is, and who produced it.
   *
   * @public
   */
  type: FindingType | undefined;

  /**
   * The title.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The severity.
   *
   * @public
   */
  severity: FindingSeverityId | undefined;

  /**
   * The category.
   *
   * @public
   */
  category?: string | undefined;

  /**
   * The file Path.
   *
   * @public
   */
  filePath?: string | undefined;

  /**
   * May be present when status is NOT_PURSUED: why Continuum did not pursue it. Only findings submitted with CreateCodeFinding are listed
   * when not pursued, so in practice FOCUS_MODE.
   *
   * @public
   */
  notPursuedReason?: NotPursuedReason | undefined;
}

/**
 * Contains the list of finding summaries and an optional pagination token.
 * @public
 */
export interface ListCodeFindingsOutput {
  /**
   * The items.
   *
   * @public
   */
  items: FindingSummary[] | undefined;

  /**
   * A pagination token to retrieve the next page of results.
   * Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Specifies the issue to retrieve.
 * @public
 */
export interface GetCodeIssueInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The identifier of the issue.
   *
   * @public
   */
  issueId: string | undefined;
}

/**
 * The issue Patch Delivery.
 *
 * @public
 */
export interface IssuePatchDelivery {
  /**
   * The current status of the resource.
   *
   * @public
   */
  status: IssuePatchDeliveryStatus | undefined;

  /**
   * The patch Count.
   *
   * @public
   */
  patchCount: number | undefined;

  /**
   * The succeeded Count.
   *
   * @public
   */
  succeededCount: number | undefined;

  /**
   * The failed Count.
   *
   * @public
   */
  failedCount: number | undefined;

  /**
   * The failure Reasons.
   *
   * @public
   */
  failureReasons?: DeliveryReason[] | undefined;

  /**
   * Distinct modeled reasons of the skipped deliveries, in ascending order. Absent when no skipped delivery has a reason.
   *
   * @public
   */
  skippedReasons?: DeliveryReason[] | undefined;
}

/**
 * Contains the current state and details of the requested issue.
 * @public
 */
export interface GetCodeIssueOutput {
  /**
   * The historical repository or archive this item came from. Absent when source
   * lineage is not yet pinned, or when older records cannot be resolved. Absence
   * means unknown, not the currently configured repository. An issue carries its
   * primary finding's source; all sourced members must have compatible repository provenance.
   * @public
   */
  sourceRepository?: CodeSourceRepository | undefined;

  /**
   * The identifier of the issue.
   *
   * @public
   */
  issueId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the issue.
   *
   * @public
   */
  issueArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The synopsis.
   *
   * @public
   */
  synopsis: string | undefined;

  /**
   * The severity.
   *
   * @public
   */
  severity?: IssueSeverity | undefined;

  /**
   * The confidence.
   *
   * @public
   */
  confidence?: number | undefined;

  /**
   * The severity Reasoning.
   *
   * @public
   */
  severityReasoning?: string | undefined;

  /**
   * The summary.
   *
   * @public
   */
  summary?: string | undefined;

  /**
   * The finding Ids.
   *
   * @public
   */
  findingIds: string[] | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: IssueStatus | undefined;

  /**
   * The phase.
   *
   * @public
   */
  phase?: IssuePhase | undefined;

  /**
   * The status Reason.
   *
   * @public
   */
  statusReason?: IssueStatusReason | undefined;

  /**
   * The status Message.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * The status Updated At.
   *
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The evidence Availability.
   *
   * @public
   */
  evidenceAvailability?: IssueEvidenceAvailability | undefined;

  /**
   * The patch Delivery.
   *
   * @public
   */
  patchDelivery?: IssuePatchDelivery | undefined;
}

/**
 * Specifies the artifact to retrieve.
 * @public
 */
export interface GetCodeIssueArtifactInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The identifier of the issue.
   *
   * @public
   */
  issueId: string | undefined;

  /**
   * The identifier of the artifact.
   *
   * @public
   */
  artifactId: string | undefined;
}

/**
 * The state of a delivered pull or merge request, as Continuum last read it from GitHub or GitLab. Continuum reads it again each time a
 * scan of the environment is queued.
 *
 * @public
 */
export interface DeliveredChangeRequest {
  /**
   * Whether the pull or merge request is still open, was merged, or was closed without being merged.
   *
   * @public
   */
  state: DeliveredChangeRequestState | undefined;

  /**
   * When it was merged. Present only when `state` is MERGED and the provider reported the time.
   *
   * @public
   */
  mergedAt?: Date | undefined;

  /**
   * When it was closed, merged or not. Absent while it is open.
   *
   * @public
   */
  closedAt?: Date | undefined;

  /**
   * When Continuum last read it from the provider.
   *
   * @public
   */
  checkedAt: Date | undefined;
}

/**
 * The git Hub Target.
 *
 * @public
 */
export interface GitHubTarget {
  /**
   * The owner.
   *
   * @public
   */
  owner: string | undefined;

  /**
   * The repository.
   *
   * @public
   */
  repository: string | undefined;

  /**
   * The pull Request Number.
   *
   * @public
   */
  pullRequestNumber?: number | undefined;

  /**
   * The head Sha.
   *
   * @public
   */
  headSha?: string | undefined;
}

/**
 * The GitLab project a patch is delivered to, and the merge request that carries it once opened.
 *
 * @public
 */
export interface GitLabTarget {
  /**
   * The project's full path (for example `group/subgroup/project`) as the Build recorded it.
   *
   * @public
   */
  projectPath: string | undefined;

  /**
   * Project-scoped merge request number assigned by GitLab (the `!N` it shows; its API calls it the IID).
   *
   * @public
   */
  mergeRequestNumber?: number | undefined;

  /**
   * Canonical HTTPS URL returned by GitLab for the opened merge request. Absent until publication has returned a merge request.
   *
   * @public
   */
  mergeRequestUri?: string | undefined;

  /**
   * The head commit SHA of the merge request. Absent until the merge request is opened.
   *
   * @public
   */
  headSha?: string | undefined;
}

/**
 * The s3 Target.
 *
 * @public
 */
export interface S3Target {
  /**
   * The bucket.
   *
   * @public
   */
  bucket: string | undefined;

  /**
   * The key.
   *
   * @public
   */
  key: string | undefined;

  /**
   * The version.
   *
   * @public
   */
  version?: string | undefined;
}

/**
 * The destination Target.
 *
 * @public
 */
export type DestinationTarget =
  | DestinationTarget.GithubMember
  | DestinationTarget.GitlabMember
  | DestinationTarget.S3Member
  | DestinationTarget.$UnknownMember;

/**
 * @public
 */
export namespace DestinationTarget {
  /**
   * The s3.
   *
   * @public
   */
  export interface S3Member {
    s3: S3Target;
    github?: never;
    gitlab?: never;
    $unknown?: never;
  }

  /**
   * The github.
   *
   * @public
   */
  export interface GithubMember {
    s3?: never;
    github: GitHubTarget;
    gitlab?: never;
    $unknown?: never;
  }

  /**
   * The GitLab project the patch is delivered to, including the merge request once it is opened.
   *
   * @public
   */
  export interface GitlabMember {
    s3?: never;
    github?: never;
    gitlab: GitLabTarget;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3?: never;
    github?: never;
    gitlab?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3: (value: S3Target) => T;
    github: (value: GitHubTarget) => T;
    gitlab: (value: GitLabTarget) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Delivery of a patch to a destination the customer owns: an object in the environment's source bucket or a pull request in the source
 * repository.
 *
 * @public
 */
export interface PatchDelivery {
  /**
   * The current status of the resource.
   *
   * @public
   */
  status: DeliveryStatus | undefined;

  /**
   * The target.
   *
   * @public
   */
  target?: DestinationTarget | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The pull request (GitHub) or merge request (GitLab) this patch was delivered as, as Continuum last read it from the provider. Absent
   * until Continuum first reads it, and for deliveries that are not a pull or merge request.
   *
   * @public
   */
  changeRequest?: DeliveredChangeRequest | undefined;
}

/**
 * Projected content for a PATCH artifact: the remediation patch for one repository, with the descriptors needed to verify and apply it
 * and the state of its delivery to the customer's own bucket or repository.
 *
 * @public
 */
export interface PatchBody {
  /**
   * The patch.
   *
   * @public
   */
  patch: string | undefined;

  /**
   * The format.
   *
   * @public
   */
  format?: PatchFormat | undefined;

  /**
   * The repository Name.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The patch Sha256.
   *
   * @public
   */
  patchSha256: string | undefined;

  /**
   * The size Bytes.
   *
   * @public
   */
  sizeBytes: number | undefined;

  /**
   * Delivery of a patch to a destination the customer owns: an object in the environment's source bucket or a pull request in the source
   * repository.
   *
   * @public
   */
  delivery?: PatchDelivery | undefined;
}

/**
 * Deterministic values the producer computed from its assessment, as distinct from the assessment itself.
 *
 * @public
 */
export interface SignalComputation {
  /**
   * The likelihood Band.
   *
   * @public
   */
  likelihoodBand?: SignalBand | undefined;

  /**
   * The impact Band.
   *
   * @public
   */
  impactBand?: SignalBand | undefined;

  /**
   * The barriers.
   *
   * @public
   */
  barriers?: number | undefined;
}

/**
 * A producer's structured rationale for a signal's confidence.
 *
 * @public
 */
export interface SignalConfidenceReasoning {
  /**
   * The summary.
   *
   * @public
   */
  summary: string | undefined;

  /**
   * The factors.
   *
   * @public
   */
  factors?: string[] | undefined;
}

/**
 * What validation established about exploitability, as summarized onto the scoring signal derived from it.
 *
 * @public
 */
export interface SignalExploitability {
  /**
   * The verdict.
   *
   * @public
   */
  verdict?: ExploitabilityVerdict | undefined;

  /**
   * The reached Crown Jewels.
   *
   * @public
   */
  reachedCrownJewels?: boolean | undefined;

  /**
   * The highest Layer Reached.
   *
   * @public
   */
  highestLayerReached?: number | undefined;

  /**
   * The confidence Tier.
   *
   * @public
   */
  confidenceTier?: ValidationConfidenceTier | undefined;

  /**
   * The scriptable.
   *
   * @public
   */
  scriptable?: boolean | undefined;

  /**
   * The identifier of the source Validation Artifact.
   *
   * @public
   */
  sourceValidationArtifactId?: string | undefined;
}

/**
 * The assessed attacker-gains dimension with the basis behind it.
 *
 * @public
 */
export interface SignalAttackerGainsDimension {
  /**
   * The value.
   *
   * @public
   */
  value?: SignalAttackerGains | undefined;

  /**
   * The basis.
   *
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * The reason.
   *
   * @public
   */
  reason?: string | undefined;

  /**
   * The missing Info.
   *
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * The assessed blast-radius dimension with the basis behind it.
 *
 * @public
 */
export interface SignalBlastRadiusDimension {
  /**
   * The value.
   *
   * @public
   */
  value?: SignalBlastRadius | undefined;

  /**
   * The basis.
   *
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * The reason.
   *
   * @public
   */
  reason?: string | undefined;

  /**
   * The missing Info.
   *
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * The assessed target-value dimension with the basis behind it.
 *
 * @public
 */
export interface SignalTargetValueDimension {
  /**
   * The value.
   *
   * @public
   */
  value?: SignalTargetValue | undefined;

  /**
   * The basis.
   *
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * The reason.
   *
   * @public
   */
  reason?: string | undefined;

  /**
   * The missing Info.
   *
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * The three impact dimensions an impact signal assessed. The computed impact band is derived from attackerGains and blastRadius, then
 * shifted by targetValue.
 *
 * @public
 */
export interface SignalImpactDimensions {
  /**
   * The assessed attacker-gains dimension with the basis behind it.
   *
   * @public
   */
  attackerGains?: SignalAttackerGainsDimension | undefined;

  /**
   * The assessed blast-radius dimension with the basis behind it.
   *
   * @public
   */
  blastRadius?: SignalBlastRadiusDimension | undefined;

  /**
   * The assessed target-value dimension with the basis behind it.
   *
   * @public
   */
  targetValue?: SignalTargetValueDimension | undefined;
}

/**
 * The assessed access-level precondition with the basis behind it.
 *
 * @public
 */
export interface SignalAccessPrecondition {
  /**
   * The value.
   *
   * @public
   */
  value?: SignalAccessLevel | undefined;

  /**
   * The basis.
   *
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * The reason.
   *
   * @public
   */
  reason?: string | undefined;

  /**
   * The missing Info.
   *
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * One assessed precondition with the basis behind it.
 *
 * @public
 */
export interface SignalPrecondition {
  /**
   * The value.
   *
   * @public
   */
  value?: boolean | undefined;

  /**
   * The basis.
   *
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * The reason.
   *
   * @public
   */
  reason?: string | undefined;

  /**
   * The missing Info.
   *
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * The four preconditions a likelihood signal assessed.
 *
 * @public
 */
export interface SignalPreconditions {
  /**
   * One assessed precondition with the basis behind it.
   *
   * @public
   */
  reachableFromAttacker?: SignalPrecondition | undefined;

  /**
   * One assessed precondition with the basis behind it.
   *
   * @public
   */
  configurationNeeded?: SignalPrecondition | undefined;

  /**
   * The assessed access-level precondition with the basis behind it.
   *
   * @public
   */
  accessLevel?: SignalAccessPrecondition | undefined;

  /**
   * One assessed precondition with the basis behind it.
   *
   * @public
   */
  userInteractionRequired?: SignalPrecondition | undefined;
}

/**
 * One producer's conclusion about one subject on one scoring dimension.
 *
 * @public
 */
export interface PrevalidationSignal {
  /**
   * The subject Ref.
   *
   * @public
   */
  subjectRef?: string | undefined;

  /**
   * The dimension.
   *
   * @public
   */
  dimension?: SignalDimension | undefined;

  /**
   * The signal Strength.
   *
   * @public
   */
  signalStrength?: SignalStrength | undefined;

  /**
   * The conclusion.
   *
   * @public
   */
  conclusion?: string | undefined;

  /**
   * The identifier of the producer.
   *
   * @public
   */
  producerId?: string | undefined;

  /**
   * The producer Version.
   *
   * @public
   */
  producerVersion?: string | undefined;

  /**
   * The confidence.
   *
   * @public
   */
  confidence?: number | undefined;

  /**
   * A producer's structured rationale for a signal's confidence.
   *
   * @public
   */
  confidenceReasoning?: SignalConfidenceReasoning | undefined;

  /**
   * Deterministic values the producer computed from its assessment, as distinct from the assessment itself.
   *
   * @public
   */
  computed?: SignalComputation | undefined;

  /**
   * The four preconditions a likelihood signal assessed.
   *
   * @public
   */
  preconditions?: SignalPreconditions | undefined;

  /**
   * The three impact dimensions an impact signal assessed. The computed impact band is derived from attackerGains and blastRadius, then
   * shifted by targetValue.
   *
   * @public
   */
  impactDimensions?: SignalImpactDimensions | undefined;

  /**
   * What validation established about exploitability, as summarized onto the scoring signal derived from it.
   *
   * @public
   */
  exploitability?: SignalExploitability | undefined;
}

/**
 * Projected content for an EVIDENCE artifact carrying prioritization's prevalidation signals.
 *
 * @public
 */
export interface PrevalidationSignalsBody {
  /**
   * The produced By.
   *
   * @public
   */
  producedBy?: string | undefined;

  /**
   * The signals.
   *
   * @public
   */
  signals?: PrevalidationSignal[] | undefined;
}

/**
 * Projected content for a REMEDIATION_PROPOSAL artifact: the patch the remediation agent produced, with the descriptors needed to apply
 * and verify it.
 *
 * @public
 */
export interface RemediationProposalBody {
  /**
   * The patch.
   *
   * @public
   */
  patch: string | undefined;

  /**
   * The format.
   *
   * @public
   */
  format?: PatchFormat | undefined;

  /**
   * The filename.
   *
   * @public
   */
  filename?: string | undefined;

  /**
   * The patch Sha256.
   *
   * @public
   */
  patchSha256?: string | undefined;
}

/**
 * The validation Proof Material.
 *
 * @public
 */
export interface ValidationProofMaterial {
  /**
   * The content.
   *
   * @public
   */
  content: string | undefined;

  /**
   * Where the file lived, relative to the validation workspace root, e.g. ".scanner/harness/ctxmod.py". Absent on command-only entries or
   * when not recorded.
   *
   * @public
   */
  path?: string | undefined;
}

/**
 * The validation Proof Code.
 *
 * @public
 */
export interface ValidationProofCode {
  /**
   * The proof Code.
   *
   * @public
   */
  proofCode: ValidationProofMaterial[] | undefined;

  /**
   * Exact command the existing gate ran. Absent: invocation was not recorded.
   *
   * @public
   */
  command?: string | undefined;

  /**
   * Repository-relative gate directory; a single dot means root. Absent: not recorded.
   *
   * @public
   */
  workingDirectory?: string | undefined;
}

/**
 * The validation Proof Output.
 *
 * @public
 */
export interface ValidationProofOutput {
  /**
   * The console Output.
   *
   * @public
   */
  consoleOutput: string | undefined;
}

/**
 * One predeclared result path, read by the runtime around the existing gate.
 *
 * @public
 */
export interface ValidationProofResultMaterial {
  /**
   * Canonical workspace-relative path or sandbox /tmp/... path.
   *
   * @public
   */
  path: string | undefined;

  /**
   * Computed by comparing runtime reads, never selected by the agent.
   *
   * @public
   */
  change: ValidationProofResultChange | undefined;

  /**
   * Present iff the result existed before the gate. Empty text is a real zero-byte file. MODIFIED and DELETED require it. UNCHANGED has
   * both contents present and equal, or both absent.
   *
   * @public
   */
  before?: string | undefined;

  /**
   * Present iff the result existed after the gate. Empty text is a real zero-byte file. CREATED and MODIFIED require it. UNCHANGED has both
   * contents present and equal, or both absent.
   *
   * @public
   */
  after?: string | undefined;
}

/**
 * Agent-declared boundary, prerequisites and substitutions, not verified inventory.
 *
 * @public
 */
export interface ValidationProofSetting {
  /**
   * What was exercised for real. Plain text, including literal technical expressions.
   *
   * @public
   */
  testBoundary: string | undefined;

  /**
   * Preconditions the agent declared. Empty means none declared.
   *
   * @public
   */
  conditions: string[] | undefined;

  /**
   * Mocks or substitutes the agent declared. Empty means none declared.
   *
   * @public
   */
  substitutions: string[] | undefined;
}

/**
 * Proof of exploitability the validation agent produced by executing code against the repository under test, with the output that
 * execution produced.
 *
 * @public
 */
export interface ValidationExecutedProof {
  /**
   * The code.
   *
   * @public
   */
  code: ValidationProofCode | undefined;

  /**
   * The output.
   *
   * @public
   */
  output?: ValidationProofOutput | undefined;

  /**
   * The observed Effect.
   *
   * @public
   */
  observedEffect?: ExploitEffect | undefined;

  /**
   * Agent-declared real boundary, conditions and substitutions. Absent: not recorded.
   *
   * @public
   */
  setting?: ValidationProofSetting | undefined;

  /**
   * Runtime before/after states of paths declared before the gate. Empty means none declared. Absent: result materials were not recorded.
   *
   * @public
   */
  resultMaterials?: ValidationProofResultMaterial[] | undefined;
}

/**
 * A concrete exploit payload and the effect validation observed from it.
 *
 * @public
 */
export interface ValidationExploitArtifact {
  /**
   * The payload.
   *
   * @public
   */
  payload: string | undefined;

  /**
   * The target Url.
   *
   * @public
   */
  targetUrl: string | undefined;

  /**
   * The http Method.
   *
   * @public
   */
  httpMethod: ArtifactHttpMethod | undefined;

  /**
   * The headers.
   *
   * @public
   */
  headers?: Record<string, string> | undefined;

  /**
   * The response Status.
   *
   * @public
   */
  responseStatus?: number | undefined;

  /**
   * The response Snippet.
   *
   * @public
   */
  responseSnippet?: string | undefined;

  /**
   * The effect.
   *
   * @public
   */
  effect: ExploitEffect | undefined;
}

/**
 * Validation's verdict for one attack flow.
 *
 * @public
 */
export interface FlowVerdict {
  /**
   * The identifier of the flow.
   *
   * @public
   */
  flowId: string | undefined;

  /**
   * The verdict.
   *
   * @public
   */
  verdict: FlowVerdictValue | undefined;

  /**
   * The confidence.
   *
   * @public
   */
  confidence?: number | undefined;

  /**
   * The evidence.
   *
   * @public
   */
  evidence?: string[] | undefined;
}

/**
 * One step in the validation agent's reasoning chain.
 *
 * @public
 */
export interface ReasoningStep {
  /**
   * The step.
   *
   * @public
   */
  step: number | undefined;

  /**
   * The claim.
   *
   * @public
   */
  claim: string | undefined;

  /**
   * The source.
   *
   * @public
   */
  source: string | undefined;

  /**
   * The confidence.
   *
   * @public
   */
  confidence?: number | undefined;
}

/**
 * Validation's result for one finding within a multi-finding bundle.
 *
 * @public
 */
export interface PerFindingResult {
  /**
   * The identifier of the finding.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * The exploitable.
   *
   * @public
   */
  exploitable: ExploitabilityVerdict | undefined;

  /**
   * The confidence.
   *
   * @public
   */
  confidence?: number | undefined;

  /**
   * The flow Verdicts.
   *
   * @public
   */
  flowVerdicts?: FlowVerdict[] | undefined;

  /**
   * The reasoning Chain.
   *
   * @public
   */
  reasoningChain?: ReasoningStep[] | undefined;

  /**
   * A concrete exploit payload and the effect validation observed from it.
   *
   * @public
   */
  exploitArtifact?: ValidationExploitArtifact | undefined;
}

/**
 * Source lines retained by the runtime, apart from secret redaction.
 *
 * @public
 */
export interface ValidationSourceReference {
  /**
   * The diagram node supported by these lines.
   *
   * @public
   */
  nodeId: string | undefined;

  /**
   * File relative to the validation workspace root.
   *
   * @public
   */
  path: string | undefined;

  /**
   * First line, one-based and inclusive.
   *
   * @public
   */
  startLine: number | undefined;

  /**
   * Last line, inclusive. Absent means one line.
   *
   * @public
   */
  endLine?: number | undefined;

  /**
   * Exact source text read by the runtime, apart from secret redaction.
   *
   * @public
   */
  excerpt: string | undefined;
}

/**
 * Proof of exploitability the validation agent produced by reading the repository's source, with nothing built or run. Further members,
 * such as diagram and references, can be added later as optional details.
 *
 * @public
 */
export interface ValidationSourceAnalysis {
  /**
   * The summary.
   *
   * @public
   */
  summary: string | undefined;

  /**
   * The inferred Effect.
   *
   * @public
   */
  inferredEffect?: ExploitEffect | undefined;

  /**
   * Mermaid flowchart of the entry-to-sink path. Absent: none produced.
   *
   * @public
   */
  diagram?: string | undefined;

  /**
   * Exact source lines cited by diagram nodes. Absent: none retained.
   *
   * @public
   */
  references?: ValidationSourceReference[] | undefined;
}

/**
 * Projected content for a VALIDATION_EVIDENCE artifact: the validation agent's durable proof of exploitability.
 *
 * @public
 */
export interface ValidationEvidenceBody {
  /**
   * The exploitable.
   *
   * @public
   */
  exploitable: ExploitabilityVerdict | undefined;

  /**
   * The terminal Status.
   *
   * @public
   */
  terminalStatus?: ValidationTerminalStatus | undefined;

  /**
   * The flow Verdicts.
   *
   * @public
   */
  flowVerdicts?: FlowVerdict[] | undefined;

  /**
   * The attack Flows Confirmed.
   *
   * @public
   */
  attackFlowsConfirmed?: string[] | undefined;

  /**
   * A concrete exploit payload and the effect validation observed from it.
   *
   * @public
   */
  exploitArtifact?: ValidationExploitArtifact | undefined;

  /**
   * Proof of exploitability the validation agent produced by executing code against the repository under test, with the output that
   * execution produced.
   *
   * @public
   */
  executedProof?: ValidationExecutedProof | undefined;

  /**
   * Proof of exploitability the validation agent produced by reading the repository's source, with nothing built or run. Further members,
   * such as diagram and references, can be added later as optional details.
   *
   * @public
   */
  sourceAnalysis?: ValidationSourceAnalysis | undefined;

  /**
   * The per Finding Results.
   *
   * @public
   */
  perFindingResults?: PerFindingResult[] | undefined;
}

/**
 * The projected body of an artifact. The active member is selected by the artifact's artifactType, and for a type that carries more than
 * one payload kind by the stored content's own discriminator; `raw` carries content for types with no defined shape yet and for content
 * that did not match its shape.
 *
 * @public
 */
export type IssueArtifactBody =
  | IssueArtifactBody.PatchMember
  | IssueArtifactBody.PrevalidationSignalsMember
  | IssueArtifactBody.RawMember
  | IssueArtifactBody.RemediationProposalMember
  | IssueArtifactBody.ValidationEvidenceMember
  | IssueArtifactBody.$UnknownMember;

/**
 * @public
 */
export namespace IssueArtifactBody {
  /**
   * Projected content for a VALIDATION_EVIDENCE artifact: the validation agent's durable proof of exploitability.
   *
   * @public
   */
  export interface ValidationEvidenceMember {
    validationEvidence: ValidationEvidenceBody;
    prevalidationSignals?: never;
    remediationProposal?: never;
    patch?: never;
    raw?: never;
    $unknown?: never;
  }

  /**
   * Projected content for an EVIDENCE artifact carrying prioritization's prevalidation signals.
   *
   * @public
   */
  export interface PrevalidationSignalsMember {
    validationEvidence?: never;
    prevalidationSignals: PrevalidationSignalsBody;
    remediationProposal?: never;
    patch?: never;
    raw?: never;
    $unknown?: never;
  }

  /**
   * Projected content for a REMEDIATION_PROPOSAL artifact: the patch the remediation agent produced, with the descriptors needed to apply
   * and verify it.
   *
   * @public
   */
  export interface RemediationProposalMember {
    validationEvidence?: never;
    prevalidationSignals?: never;
    remediationProposal: RemediationProposalBody;
    patch?: never;
    raw?: never;
    $unknown?: never;
  }

  /**
   * Projected content for a PATCH artifact: the remediation patch for one repository, with the descriptors needed to verify and apply it
   * and the state of its delivery to the customer's own bucket or repository.
   *
   * @public
   */
  export interface PatchMember {
    validationEvidence?: never;
    prevalidationSignals?: never;
    remediationProposal?: never;
    patch: PatchBody;
    raw?: never;
    $unknown?: never;
  }

  /**
   * The raw.
   *
   * @public
   */
  export interface RawMember {
    validationEvidence?: never;
    prevalidationSignals?: never;
    remediationProposal?: never;
    patch?: never;
    raw: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    validationEvidence?: never;
    prevalidationSignals?: never;
    remediationProposal?: never;
    patch?: never;
    raw?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    validationEvidence: (value: ValidationEvidenceBody) => T;
    prevalidationSignals: (value: PrevalidationSignalsBody) => T;
    remediationProposal: (value: RemediationProposalBody) => T;
    patch: (value: PatchBody) => T;
    raw: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The issue Artifact Producer Summary.
 *
 * @public
 */
export interface IssueArtifactProducerSummary {
  /**
   * The agent.
   *
   * @public
   */
  agent: string | undefined;
}

/**
 * Contains the requested artifact and its content.
 * @public
 */
export interface GetCodeIssueArtifactOutput {
  /**
   * The identifier of the artifact.
   *
   * @public
   */
  artifactId: string | undefined;

  /**
   * The artifact Type.
   *
   * @public
   */
  artifactType: IssueArtifactType | undefined;

  /**
   * The media Type.
   *
   * @public
   */
  mediaType: string | undefined;

  /**
   * The projected body of an artifact. The active member is selected by the artifact's artifactType, and for a type that carries more than
   * one payload kind by the stored content's own discriminator; `raw` carries content for types with no defined shape yet and for content
   * that did not match its shape.
   *
   * @public
   */
  body: IssueArtifactBody | undefined;

  /**
   * The metadata.
   *
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * The producer.
   *
   * @public
   */
  producer: IssueArtifactProducerSummary | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * Specifies the issue, optional filter, and pagination parameters for listing artifacts.
 * @public
 */
export interface ListCodeIssueArtifactsInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The identifier of the issue.
   *
   * @public
   */
  issueId: string | undefined;

  /**
   * The artifact Type.
   *
   * @public
   */
  artifactType?: IssueArtifactType | undefined;

  /**
   * The maximum number of results to return in a single call.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A pagination token returned by a previous call.
   * Set to null for the first request; use the returned token for subsequent calls.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of an artifact returned in list responses.
 *
 * @public
 */
export interface IssueArtifactItem {
  /**
   * The identifier of the artifact.
   *
   * @public
   */
  artifactId: string | undefined;

  /**
   * The artifact Type.
   *
   * @public
   */
  artifactType: IssueArtifactType | undefined;

  /**
   * The media Type.
   *
   * @public
   */
  mediaType: string | undefined;

  /**
   * The producer.
   *
   * @public
   */
  producer: IssueArtifactProducerSummary | undefined;

  /**
   * The content Size Bytes.
   *
   * @public
   */
  contentSizeBytes: number | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * Contains the list of artifact summaries and an optional pagination token.
 * @public
 */
export interface ListCodeIssueArtifactsOutput {
  /**
   * The items.
   *
   * @public
   */
  items: IssueArtifactItem[] | undefined;

  /**
   * A pagination token to retrieve the next page of results.
   * Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Specifies the environment and pagination parameters for listing issues.
 * @public
 */
export interface ListCodeIssuesInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The maximum number of results to return in a single call.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A pagination token returned by a previous call.
   * Set to null for the first request; use the returned token for subsequent calls.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of an issue returned in list responses.
 *
 * @public
 */
export interface IssueSummary {
  /**
   * The historical repository or archive this item came from. Absent when source
   * lineage is not yet pinned, or when older records cannot be resolved. Absence
   * means unknown, not the currently configured repository. An issue carries its
   * primary finding's source; all sourced members must have compatible repository provenance.
   * @public
   */
  sourceRepository?: CodeSourceRepository | undefined;

  /**
   * The identifier of the issue.
   *
   * @public
   */
  issueId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the issue.
   *
   * @public
   */
  issueArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The severity.
   *
   * @public
   */
  severity?: IssueSeverity | undefined;

  /**
   * The confidence.
   *
   * @public
   */
  confidence?: number | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: IssueStatus | undefined;

  /**
   * The phase.
   *
   * @public
   */
  phase?: IssuePhase | undefined;

  /**
   * The status Reason.
   *
   * @public
   */
  statusReason?: IssueStatusReason | undefined;

  /**
   * The status Message.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * The status Updated At.
   *
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * Contains the list of issue summaries and an optional pagination token.
 * @public
 */
export interface ListCodeIssuesOutput {
  /**
   * The items.
   *
   * @public
   */
  items: IssueSummary[] | undefined;

  /**
   * A pagination token to retrieve the next page of results.
   * Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateCodeScanInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateCodeScanOutput {
  /**
   * The scan.
   *
   * @public
   */
  scan: CodeScanSummary | undefined;
}

/**
 * @public
 */
export interface GetCodeScanInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The identifier of the scan Run.
   *
   * @public
   */
  scanRunId: string | undefined;
}

/**
 * The code Scan Data.
 *
 * @public
 */
export interface CodeScanData {
  /**
   * The identifier of the scan Run.
   *
   * @public
   */
  scanRunId: string | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: ScanStatus | undefined;

  /**
   * The origin.
   *
   * @public
   */
  origin: ScanOrigin | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The completed At.
   *
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * The failure Message.
   *
   * @public
   */
  failureMessage?: string | undefined;

  /**
   * The failure Stage.
   *
   * @public
   */
  failureStage?: ScanFailureStage | undefined;
}

/**
 * @public
 */
export interface GetCodeScanOutput {
  /**
   * The scan.
   *
   * @public
   */
  scan: CodeScanData | undefined;
}

/**
 * @public
 */
export interface ListCodeScansInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Maximum number of scans to return.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Pagination token returned by a prior request.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCodeScansOutput {
  /**
   * The scans.
   *
   * @public
   */
  scans: CodeScanSummary[] | undefined;

  /**
   * Pagination token for the next page, if present.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The kubernetes Cluster Role Configuration.
 *
 * @public
 */
export interface KubernetesClusterRoleConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the role.
   *
   * @public
   */
  roleArn: string | undefined;

  /**
   * The identifier of the external.
   *
   * @public
   */
  externalId?: string | undefined;
}

/**
 * Creates a Collector for the authenticated caller.
 * @public
 */
export interface CreateCollectorInput {
  /**
   * The type.
   *
   * @public
   */
  type?: CollectorType | undefined;

  /**
   * The kubernetes Cluster Role.
   *
   * @public
   */
  kubernetesClusterRole?: KubernetesClusterRoleConfiguration | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Tags to add to the Collector when it is created.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Contains the identifier and ARN of the newly created Collector.
 * @public
 */
export interface CreateCollectorOutput {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector.
   *
   * @public
   */
  collectorArn: string | undefined;

  /**
   * The type.
   *
   * @public
   */
  type: CollectorType | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The tags on the Collector.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Specifies the Collector to delete.
 * @public
 */
export interface DeleteCollectorInput {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;
}

/**
 * Specifies the Collector to retrieve.
 * @public
 */
export interface GetCollectorInput {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;
}

/**
 * Contains the current state of the Collector.
 * @public
 */
export interface GetCollectorOutput {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector.
   *
   * @public
   */
  collectorArn: string | undefined;

  /**
   * The type.
   *
   * @public
   */
  type: CollectorType | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the config Recorder.
   *
   * @public
   */
  configRecorderArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the kubernetes Cluster Role.
   *
   * @public
   */
  kubernetesClusterRoleArn?: string | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The tags on the Collector.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Identifies the Collector whose inventory is requested.
 * @public
 */
export interface GetCollectorDataAccessAuthorizationInput {
  /**
   * The identifier of the account.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  environmentArn?: string | undefined;
}

/**
 * Empty response returned when the authenticated caller is authorized to access the Collector's data.
 * @public
 */
export interface GetCollectorDataAccessAuthorizationOutput {}

/**
 * Specifies the Collector whose Environment associations to list.
 * @public
 */
export interface ListAssociatedEnvironmentsInput {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * Maximum number of Environment associations to return.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Pagination token returned by a prior request.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains one page of Environment summaries associated with the requested Collector.
 * @public
 */
export interface ListAssociatedEnvironmentsOutput {
  /**
   * The associated Environments.
   *
   * @public
   */
  associatedEnvironments: AssociatedEnvironment[] | undefined;

  /**
   * Pagination token for the next page, if present.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Specifies no request parameters. The target account is derived exclusively from the authenticated calling context.
 * @public
 */
export interface ListCollectorsInput {}

/**
 * The collector Summary.
 *
 * @public
 */
export interface CollectorSummary {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector.
   *
   * @public
   */
  collectorArn: string | undefined;

  /**
   * The type.
   *
   * @public
   */
  type: CollectorType | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * Contains summaries of the caller account's Collectors.
 * @public
 */
export interface ListCollectorsOutput {
  /**
   * The items.
   *
   * @public
   */
  items: CollectorSummary[] | undefined;
}

/**
 * The remove Kubernetes Cluster Role.
 *
 * @public
 */
export interface RemoveKubernetesClusterRole {}

/**
 * The kubernetes Cluster Role Update.
 *
 * @public
 */
export type KubernetesClusterRoleUpdate =
  | KubernetesClusterRoleUpdate.RemoveMember
  | KubernetesClusterRoleUpdate.SetMember
  | KubernetesClusterRoleUpdate.$UnknownMember;

/**
 * @public
 */
export namespace KubernetesClusterRoleUpdate {
  /**
   * The set.
   *
   * @public
   */
  export interface SetMember {
    set: KubernetesClusterRoleConfiguration;
    remove?: never;
    $unknown?: never;
  }

  /**
   * The remove.
   *
   * @public
   */
  export interface RemoveMember {
    set?: never;
    remove: RemoveKubernetesClusterRole;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    set?: never;
    remove?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    set: (value: KubernetesClusterRoleConfiguration) => T;
    remove: (value: RemoveKubernetesClusterRole) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Specifies the mutable Collector properties. At least one property must be supplied. k8ClusterRole models an atomic set-or-remove
 * mutation, so roleArn and externalId are replaced or removed together.
 * @public
 */
export interface UpdateCollectorInput {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The kubernetes Cluster Role.
   *
   * @public
   */
  kubernetesClusterRole?: KubernetesClusterRoleUpdate | undefined;
}

/**
 * Contains the current state of the updated Collector.
 * @public
 */
export interface UpdateCollectorOutput {
  /**
   * The identifier of the collector.
   *
   * @public
   */
  collectorId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector.
   *
   * @public
   */
  collectorArn: string | undefined;

  /**
   * The type.
   *
   * @public
   */
  type: CollectorType | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the config Recorder.
   *
   * @public
   */
  configRecorderArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the kubernetes Cluster Role.
   *
   * @public
   */
  kubernetesClusterRoleArn?: string | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Identifies a package or a set of versions of a package. The ecosystem and name are required; the version members narrow the match when
 * present. Omitting both version members matches every version.
 *
 * @public
 */
export interface PackageIdentity {
  /**
   * The package ecosystem, such as `npm` or `pypi`.
   *
   * @public
   */
  ecosystem: string | undefined;

  /**
   * The package name, as used in its ecosystem.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Exact version. Mutually exclusive with versionRange, validated server-side.
   *
   * @public
   */
  version?: string | undefined;

  /**
   * A version range as one or more comparisons separated by commas, such as `>=1.0, <2.0`. Each comparison is `=`, `>`, `>=`, `<`, or `<=`
   * followed by a version in the ecosystem's own format. Ecosystem shorthands such as `^1.0` or `~=1.2` aren't accepted. Mutually exclusive
   * with version.
   *
   * @public
   */
  versionRange?: string | undefined;
}

/**
 * The value of a condition. Specify exactly one member, matching the signal and operator: `packageIdentity` for PACKAGE_IDENTITY with
 * MATCHES, `severity` for INSPECTOR_SEVERITY with AT_LEAST, EQUALS, or NOT_EQUALS, and `stringSet` for INSPECTOR_SEVERITY with IN. No
 * signal takes `stringValue`.
 *
 * @public
 */
export type ConditionValue =
  | ConditionValue.PackageIdentityMember
  | ConditionValue.SeverityMember
  | ConditionValue.StringSetMember
  | ConditionValue.StringValueMember
  | ConditionValue.$UnknownMember;

/**
 * @public
 */
export namespace ConditionValue {
  /**
   * The package to match, for the PACKAGE_IDENTITY signal.
   *
   * @public
   */
  export interface PackageIdentityMember {
    packageIdentity: PackageIdentity;
    severity?: never;
    stringValue?: never;
    stringSet?: never;
    $unknown?: never;
  }

  /**
   * An Amazon Inspector severity, for the INSPECTOR_SEVERITY signal.
   *
   * @public
   */
  export interface SeverityMember {
    packageIdentity?: never;
    severity: InspectorSeverity;
    stringValue?: never;
    stringSet?: never;
    $unknown?: never;
  }

  /**
   * A single string value. No signal accepts it, so a condition that sets `stringValue` returns `ValidationException`. For one severity,
   * use `severity`.
   *
   * @public
   */
  export interface StringValueMember {
    packageIdentity?: never;
    severity?: never;
    stringValue: string;
    stringSet?: never;
    $unknown?: never;
  }

  /**
   * A set of up to 20 values, for the IN operator.
   *
   * @public
   */
  export interface StringSetMember {
    packageIdentity?: never;
    severity?: never;
    stringValue?: never;
    stringSet: string[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    packageIdentity?: never;
    severity?: never;
    stringValue?: never;
    stringSet?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    packageIdentity: (value: PackageIdentity) => T;
    severity: (value: InspectorSeverity) => T;
    stringValue: (value: string) => T;
    stringSet: (value: string[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A single condition: a signal, an operator, and a value. The service checks that the operator and value are valid for the signal when
 * the policy is created or updated.
 *
 * @public
 */
export interface Condition {
  /**
   * The package attribute that the condition tests.
   *
   * @public
   */
  signal: Signal | undefined;

  /**
   * How the signal is compared with the value.
   *
   * @public
   */
  operator: Operator | undefined;

  /**
   * The value to compare the signal with. Omit it for the PRESENT operator, which takes no value.
   *
   * @public
   */
  value?: ConditionValue | undefined;
}

/**
 * Input for `CreatePackageDecision`.
 *
 * @public
 */
export interface CreatePackageDecisionRequest {
  /**
   * The package URL (purl) of the package version to evaluate, such as `pkg:npm/lodash@4.17.21`.
   *
   * @public
   */
  purl: string | undefined;

  /**
   * Idempotency token. Generated SDKs fill it automatically. Within one hour, the same token with the same parameters returns the original
   * decision, and the same token with different parameters returns ValidationException. Requests without a token are rejected with
   * ValidationException.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Output for `CreatePackageDecision`.
 *
 * @public
 */
export interface CreatePackageDecisionResponse {
  /**
   * The ID of the decision. Use it with GetPackageDecision and ListDecisionEvidence.
   *
   * @public
   */
  decisionId: string | undefined;

  /**
   * The package URL (purl) that was evaluated, as accepted by the service.
   *
   * @public
   */
  canonicalPurl: string | undefined;

  /**
   * The result of policy evaluation: DENY when the malicious-package baseline or a deny rule matched and no policy exception suppressed it,
   * otherwise ALLOW.
   *
   * @public
   */
  evaluatedAction: PackageAction | undefined;

  /**
   * The action to take. It differs from evaluatedAction only when enforcementMode is AUDIT: evaluatedAction is then DENY and
   * enforcementAction is ALLOW.
   *
   * @public
   */
  enforcementAction: PackageAction | undefined;

  /**
   * The strongest enforcement mode among matches that a policy exception didn't suppress: ENFORCE for the malicious-package baseline or an
   * enforced rule, AUDIT for an audit-mode rule. NONE when there is no such match, including when policy exceptions suppressed every match.
   *
   * @public
   */
  enforcementMode: EnforcementMode | undefined;

  /**
   * Why the decision was made.
   *
   * @public
   */
  reason: DecisionReason | undefined;
}

/**
 * Input for creating a new penetration test.
 *
 * @public
 */
export interface CreatePentestInput {
  /**
   * Title of the penetration test.
   *
   * @public
   */
  title: string | undefined;

  /**
   * Assets to be tested during the penetration test.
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
   * Service role ARN for accessing customer resources.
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
 * Output for the CreatePentest operation.
 *
 * @public
 */
export interface CreatePentestOutput {
  /**
   * Identifier of the created pentest.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Title of the created pentest.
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
   * Assets to be tested in the created pentest.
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
   * Service role ARN for accessing customer resources.
   *
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId?: string | undefined;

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
 * The conditions of a rule. All of them must be true for the rule to match.
 *
 * @public
 */
export interface DenyWhen {
  /**
   * The conditions, from 1 to 20. All of them must be true for the rule to match.
   *
   * @public
   */
  allOf: Condition[] | undefined;
}

/**
 * A single deny rule. The rule matches a package when all of its conditions are true. When several rules match, the strongest enforcement
 * mode wins.
 *
 * @public
 */
export interface Rule {
  /**
   * The identifier of the rule, unique within the policy. Policy exceptions and decision evidence refer to rules by this ID.
   *
   * @public
   */
  ruleId: string | undefined;

  /**
   * What happens when the rule matches. ENFORCE denies the package. AUDIT records the match and allows the package.
   *
   * @public
   */
  enforcementMode: PolicyEnforcementMode | undefined;

  /**
   * The conditions that must all be true for the rule to match.
   *
   * @public
   */
  denyWhen: DenyWhen | undefined;
}

/**
 * A deny-only policy owned by one account in one Region. A policy holds up to five rules, and each rule is evaluated on its own. A
 * package is denied when an ENFORCE rule matches it and no active policy exception suppresses that rule.
 *
 * @public
 */
export interface SupplyChainPolicy {
  /**
   * The display name of the policy.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of the policy.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The deny rules of the policy, from 1 to 5.
   *
   * @public
   */
  rules: Rule[] | undefined;
}

/**
 * Input for `CreateSupplyChainPolicy`.
 *
 * @public
 */
export interface CreateSupplyChainPolicyRequest {
  /**
   * The policy to create: its name, description, and rules.
   *
   * @public
   */
  policy: SupplyChainPolicy | undefined;

  /**
   * Tags to add to the policy when it's created.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token. Generated SDKs fill it automatically. Within one hour, the same token with the same policy returns the policy it
   * created. The same token with a different policy, or after that policy was deleted, returns ConflictException. Tags are not compared,
   * and a repeated create leaves the policy's tags unchanged.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Output for `CreateSupplyChainPolicy`.
 *
 * @public
 */
export interface CreateSupplyChainPolicyResponse {
  /**
   * Opaque identifier generated by the service.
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
   * The policy as stored.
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
   * The time the policy was last updated. Equal to createdAt for a new policy.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The tags on the policy.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Temporarily suppresses specific rules of exactly one referenced customer or service-managed policy. An exception never produces an
 * allow decision.
 *
 * @public
 */
export interface SupplyChainPolicyException {
  /**
   * Customer-chosen display name.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The ARN of the policy that the exception applies to, either a customer-managed or a service-managed policy in the same account and
   * Region.
   *
   * @public
   */
  policyArn: string | undefined;

  /**
   * The IDs of the rules in that policy to suppress.
   *
   * @public
   */
  ruleIds: string[] | undefined;

  /**
   * The package that the exception applies to. Rules are suppressed only for packages that match this identity.
   *
   * @public
   */
  package: PackageIdentity | undefined;

  /**
   * Why the exception is needed.
   *
   * @public
   */
  justification: string | undefined;

  /**
   * Must be in the future and no later than 365 days after the exception was originally created.
   *
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * Input for `CreateSupplyChainPolicyException`.
 *
 * @public
 */
export interface CreateSupplyChainPolicyExceptionRequest {
  /**
   * The exception to create: the policy and rules it suppresses, the package it applies to, a justification, and an expiry time.
   *
   * @public
   */
  exception: SupplyChainPolicyException | undefined;

  /**
   * Tags to add to the policy exception when it's created.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token. Generated SDKs fill it automatically. Within one hour, the same token with the same exception returns the exception
   * it created. The same token with a different exception, or after that exception was deleted, returns ConflictException. Tags are not
   * compared, and a repeated create leaves the exception's tags unchanged.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Output for `CreateSupplyChainPolicyException`.
 *
 * @public
 */
export interface CreateSupplyChainPolicyExceptionResponse {
  /**
   * Opaque identifier generated by the service.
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
   * The policy exception as stored.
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
   * The time the policy exception was last updated. Equal to createdAt for a new exception.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The tags on the policy exception.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Input for creating a new target domain.
 *
 * @public
 */
export interface CreateTargetDomainInput {
  /**
   * Domain name of the target domain.
   *
   * @public
   */
  targetDomainName: string | undefined;

  /**
   * Verification method for the target domain.
   *
   * @public
   */
  verificationMethod: DomainVerificationMethod | undefined;

  /**
   * Tags to add to the target domain when it's created.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Output for the CreateTargetDomain operation.
 *
 * @public
 */
export interface CreateTargetDomainOutput {
  /**
   * Unique identifier of the created target domain.
   *
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * Name of the created target domain.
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
 * Input for `DeleteSupplyChainPolicy`.
 *
 * @public
 */
export interface DeleteSupplyChainPolicyRequest {
  /**
   * The ID of the policy to delete.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * Input for `DeleteSupplyChainPolicyException`.
 *
 * @public
 */
export interface DeleteSupplyChainPolicyExceptionRequest {
  /**
   * The ID of the policy exception to delete.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * Input for deleting a target domain.
 *
 * @public
 */
export interface DeleteTargetDomainInput {
  /**
   * Unique identifier of the target domain to delete.
   *
   * @public
   */
  targetDomainId: string | undefined;
}

/**
 * Output for the DeleteTargetDomain operation.
 *
 * @public
 */
export interface DeleteTargetDomainOutput {
  /**
   * Unique identifier of the deleted target domain.
   *
   * @public
   */
  targetDomainId?: string | undefined;
}

/**
 * The create Code Configuration.
 *
 * @public
 */
export interface CreateCodeConfiguration {
  /**
   * GA source configuration for code and customer-authored context.
   *
   * @public
   */
  sourceConfiguration?: EnvironmentSourceConfiguration | undefined;

  /**
   * Environment-level operating policy.
   *
   * @public
   */
  environmentConfiguration?: EnvironmentConfiguration | undefined;
}

/**
 * Customer VPC configuration that the security testing environment accesses.
 *
 * @public
 */
export interface PentestVpc {
  /**
   * ARN of the customer VPC.
   *
   * @public
   */
  vpcArn: string | undefined;

  /**
   * List of security group ARNs in the customer VPC.
   *
   * @public
   */
  securityGroupArns: string[] | undefined;

  /**
   * List of subnet ARNs in the customer VPC.
   *
   * @public
   */
  subnetArns: string[] | undefined;
}

/**
 * AWS resource configuration.
 *
 * @public
 */
export interface PentestAwsResources {
  /**
   * VPC configurations.
   *
   * @public
   */
  vpcs?: PentestVpc[] | undefined;

  /**
   * CloudWatch log group ARNs.
   *
   * @public
   */
  logGroups?: string[] | undefined;

  /**
   * S3 bucket ARNs.
   *
   * @public
   */
  s3Buckets?: string[] | undefined;

  /**
   * SecretsManager secret ARNs used to store tester credentials for pentests.
   *
   * @public
   */
  secretArns?: string[] | undefined;

  /**
   * Lambda function ARNs used to retrieve tester credentials for pentests.
   *
   * @public
   */
  lambdaFunctionArns?: string[] | undefined;

  /**
   * IAM role ARNs. The caller must have `iam:PassRole` permission for every role supplied.
   *
   * @public
   */
  iamRoles?: string[] | undefined;
}

/**
 * Pentest settings for an environment. Every member is optional. On `UpdateEnvironment`, an empty object removes the environment's
 * pentest configuration, and each member that is set replaces the stored member while unset members keep their stored values. On
 * `CreateEnvironment`, an empty object is rejected.
 *
 * @public
 */
export interface PentestConfigurationInput {
  /**
   * AWS resource configurations.
   *
   * @public
   */
  awsResources?: PentestAwsResources | undefined;

  /**
   * List of target domain IDs that can be used in pentests. Each ID names a target domain in the caller's account, with the ARN
   * `arn:\{partition\}:continuum:\{region\}:\{account\}:pentest-target-domain/\{targetDomainId\}`.
   *
   * @public
   */
  targetDomainIds?: string[] | undefined;
}

/**
 * The create Environment Configuration.
 *
 * @public
 */
export interface CreateEnvironmentConfiguration {
  /**
   * The code Configuration.
   *
   * @public
   */
  codeConfiguration?: CreateCodeConfiguration | undefined;

  /**
   * Configuration for pentesting. An empty object is rejected.
   *
   * @public
   */
  pentestConfiguration?: PentestConfigurationInput | undefined;
}

/**
 * Specifies the name and type-specific configuration of the new environment. Source and operating-policy settings belong to
 * configuration.codeConfiguration. Pentest settings belong to configuration.pentestConfiguration.
 * @public
 */
export interface CreateEnvironmentInput {
  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The configuration.
   *
   * @public
   */
  configuration?: CreateEnvironmentConfiguration | undefined;

  /**
   * Tags to add to the environment when it is created.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Contains the identifier and ARN of the newly created environment.
 * @public
 */
export interface CreateEnvironmentOutput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The tags on the environment.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Specifies the environment to delete.
 * @public
 */
export interface DeleteEnvironmentInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * Specifies the Collector to disassociate from this Environment.
 * @public
 */
export interface DisassociateCollectorInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the collector.
   *
   * @public
   */
  collectorArn: string | undefined;
}

/**
 * Specifies the environment to retrieve.
 * @public
 */
export interface GetEnvironmentInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * Pentest settings stored for an environment. Returned only when the environment has a pentest configuration.
 *
 * @public
 */
export interface PentestConfigurationDetails {
  /**
   * AWS resource configurations.
   *
   * @public
   */
  awsResources?: PentestAwsResources | undefined;

  /**
   * List of target domain IDs that can be used in pentests.
   *
   * @public
   */
  targetDomainIds?: string[] | undefined;

  /**
   * The timestamp when the pentest configuration was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * The environment Configuration Details.
 *
 * @public
 */
export interface EnvironmentConfigurationDetails {
  /**
   * The code Configuration.
   *
   * @public
   */
  codeConfiguration?: CodeConfigurationDetails | undefined;

  /**
   * The environment's pentest configuration. Omitted when the environment has no pentest configuration.
   *
   * @public
   */
  pentestConfiguration?: PentestConfigurationDetails | undefined;
}

/**
 * Contains the current state and configuration of the requested environment.
 * @public
 */
export interface GetEnvironmentOutput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * The status Message.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * The status Updated At.
   *
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The configuration.
   *
   * @public
   */
  configuration: EnvironmentConfigurationDetails | undefined;

  /**
   * The tags on the environment.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Specifies the Environment whose Collector associations to list.
 * @public
 */
export interface ListAssociatedCollectorsInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Maximum number of associated Collectors to return.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Pagination token returned by a prior request.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains one page of the Collectors associated with the requested Environment.
 * @public
 */
export interface ListAssociatedCollectorsOutput {
  /**
   * The associated Collectors.
   *
   * @public
   */
  associatedCollectors: AssociatedCollector[] | undefined;

  /**
   * Pagination token for the next page, if present.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Specifies pagination parameters for listing environments.
 *
 * Response-filtering justification: filtering is intentionally omitted because every
 * current consumer needs the canonical complete, account-scoped environment inventory,
 * and no useful selective server-side query use case is defined. Environment ID already
 * has the GetEnvironment lookup operation, and status, name, or timestamp filtering is
 * not needed by any current workflow. Adding speculative filters would require
 * unsupported access patterns and ambiguous semantics without reducing data returned
 * for existing consumers. If a concrete indexed query use case is introduced later, its
 * filter values must be bound to pagination tokens so a token cannot be replayed against
 * a different query. The formal API standards decision is recorded in the package-root
 * BR_EXCEPTIONS.md file.
 *
 * @public
 */
export interface ListEnvironmentsInput {
  /**
   * The maximum number of results to return in a single call.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A pagination token returned by a previous call.
   * Set to null for the first request; use the returned token for subsequent calls.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The environment List Entry.
 *
 * @public
 */
export interface EnvironmentListEntry {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * Contains environment metadata and an optional pagination token.
 * @public
 */
export interface ListEnvironmentsOutput {
  /**
   * The items.
   *
   * @public
   */
  items: EnvironmentListEntry[] | undefined;

  /**
   * A pagination token to retrieve the next page of results.
   * Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The update Code Configuration.
 *
 * @public
 */
export interface UpdateCodeConfiguration {
  /**
   * GA source configuration for code and customer-authored context.
   *
   * @public
   */
  sourceConfiguration?: EnvironmentSourceConfiguration | undefined;

  /**
   * Environment-level operating policy.
   *
   * @public
   */
  environmentConfiguration?: EnvironmentConfiguration | undefined;
}

/**
 * The update Environment Configuration.
 *
 * @public
 */
export interface UpdateEnvironmentConfiguration {
  /**
   * The code Configuration.
   *
   * @public
   */
  codeConfiguration?: UpdateCodeConfiguration | undefined;

  /**
   * Changes to the pentest configuration. Omission or null preserves it. An empty object, or an object whose members are all null, removes
   * it. Each member that is set replaces the stored member; unset members keep their stored values.
   *
   * @public
   */
  pentestConfiguration?: PentestConfigurationInput | undefined;
}

/**
 * Specifies the mutable environment properties. Supply a name, a change under configuration.codeConfiguration, or
 * configuration.pentestConfiguration. Its sourceConfiguration.s3Sources and sourceConfiguration.repositorySources replace the S3 source
 * and repository selections. Its environmentConfiguration has patch semantics: omitted members preserve stored values, scanFrequency
 * updates scan cadence, and network, patchCreationPolicy and focusMode replace the corresponding policies. A focusMode change applies
 * only to findings created after it; findings created before it are unaffected.
 * @public
 */
export interface UpdateEnvironmentInput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The configuration.
   *
   * @public
   */
  configuration?: UpdateEnvironmentConfiguration | undefined;
}

/**
 * Contains the current state of the updated environment. Use GetEnvironment to read its source and environment configuration.
 * @public
 */
export interface UpdateEnvironmentOutput {
  /**
   * The identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The current status of the resource.
   *
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * The status Message.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * The status Updated At.
   *
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The configuration.
   *
   * @public
   */
  configuration: EnvironmentConfigurationDetails | undefined;
}

/**
 * Input for `GetPackageDecision`.
 *
 * @public
 */
export interface GetPackageDecisionRequest {
  /**
   * The ID of the decision, as returned by CreatePackageDecision.
   *
   * @public
   */
  decisionId: string | undefined;
}

/**
 * Output for `GetPackageDecision`.
 *
 * @public
 */
export interface GetPackageDecisionResponse {
  /**
   * The ID of the decision.
   *
   * @public
   */
  decisionId: string | undefined;

  /**
   * The time the package was evaluated. Policy exceptions are applied based on this time.
   *
   * @public
   */
  evaluatedAt: Date | undefined;

  /**
   * The time the decision was recorded.
   *
   * @public
   */
  completedAt: Date | undefined;

  /**
   * The package URL (purl) that was evaluated, as accepted by the service.
   *
   * @public
   */
  canonicalPurl: string | undefined;

  /**
   * The result of policy evaluation: DENY when the malicious-package baseline or a deny rule matched and no policy exception suppressed it,
   * otherwise ALLOW.
   *
   * @public
   */
  evaluatedAction: PackageAction | undefined;

  /**
   * The action the caller was told to take. It differs from evaluatedAction only when enforcementMode is AUDIT.
   *
   * @public
   */
  enforcementAction: PackageAction | undefined;

  /**
   * The strongest enforcement mode among matches that a policy exception didn't suppress: ENFORCE for the malicious-package baseline or an
   * enforced rule, AUDIT for an audit-mode rule. NONE when there is no such match, including when policy exceptions suppressed every match.
   *
   * @public
   */
  enforcementMode: EnforcementMode | undefined;

  /**
   * Why the decision was made.
   *
   * @public
   */
  reason: DecisionReason | undefined;
}

/**
 * Specifies the resource.
 * @public
 */
export interface GetResourcePolicyInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  arn: string | undefined;
}

/**
 * Contains the resource policy.
 * @public
 */
export interface GetResourcePolicyOutput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The policy.
   *
   * @public
   */
  policy: string | undefined;

  /**
   * The identifier of the revision.
   *
   * @public
   */
  revisionId: string | undefined;
}

/**
 * Input for `GetSupplyChainManagedPolicy`.
 *
 * @public
 */
export interface GetSupplyChainManagedPolicyRequest {
  /**
   * The ID of the service-managed policy. ListSupplyChainPolicies returns the IDs.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * Output for `GetSupplyChainManagedPolicy`.
 *
 * @public
 */
export interface GetSupplyChainManagedPolicyResponse {
  /**
   * The ID of the service-managed policy.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the service-managed policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The AWS service that manages the policy, as a service principal.
   *
   * @public
   */
  managedBy: string | undefined;

  /**
   * The name, description, and rules of the policy.
   *
   * @public
   */
  policy: SupplyChainPolicy | undefined;
}

/**
 * Input for `GetSupplyChainPolicy`.
 *
 * @public
 */
export interface GetSupplyChainPolicyRequest {
  /**
   * The ID of the policy.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * Output for `GetSupplyChainPolicy`.
 *
 * @public
 */
export interface GetSupplyChainPolicyResponse {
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
   * The name, description, and rules of the policy.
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
   * The time the policy was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The tags on the policy.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Input for `GetSupplyChainPolicyException`.
 *
 * @public
 */
export interface GetSupplyChainPolicyExceptionRequest {
  /**
   * The ID of the policy exception.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * Output for `GetSupplyChainPolicyException`.
 *
 * @public
 */
export interface GetSupplyChainPolicyExceptionResponse {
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
   * The definition of the policy exception.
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
   * The time the policy exception was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The tags on the policy exception.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Input for `GetVulnerability`.
 *
 * @public
 */
export interface GetVulnerabilityRequest {
  /**
   * The vulnerability ID, such as CVE-2024-1234 or an ID from MandatoryBaselineEvidence.vulnerabilityIds.
   *
   * @public
   */
  vulnerabilityId: string | undefined;
}

/**
 * Output for `GetVulnerability`.
 *
 * @public
 */
export interface GetVulnerabilityResponse {
  /**
   * The vulnerability ID.
   *
   * @public
   */
  id: string | undefined;

  /**
   * Whether Amazon Inspector classifies this vulnerability as malicious.
   *
   * @public
   */
  malicious?: boolean | undefined;

  /**
   * Amazon Inspector's severity rating.
   *
   * @public
   */
  severity?: VulnerabilitySeverity | undefined;

  /**
   * Amazon Inspector's analysis state.
   *
   * @public
   */
  analysisState?: VulnerabilityAnalysisState | undefined;

  /**
   * A description of the vulnerability.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The CWE numbers of the weaknesses behind the vulnerability.
   *
   * @public
   */
  cwes?: number[] | undefined;

  /**
   * URLs of advisories that describe the vulnerability.
   *
   * @public
   */
  advisoryUrls?: string[] | undefined;
}

/**
 * Write-only OAuth credentials used to authorize a GitHub.com integration. Not stored or returned after creation.
 *
 * @public
 */
export interface GitHubAuthorizationConfiguration {
  /**
   * OAuth authorization code returned by GitHub after the user authorizes the application.
   *
   * @public
   */
  authorizationCode: string | undefined;

  /**
   * Opaque `state` echoed back by GitHub in its OAuth callback. Must match the state that StartIntegrationAuthorization returned to the
   * same AWS account; the authorization request must have sent that call's codeChallenge. The state can be redeemed once.
   *
   * @public
   */
  state: string | undefined;

  /**
   * Optional redirect URL used to obtain the authorization code. Must match one of the redirect URLs registered on the GitHub App. If
   * omitted, the App's default redirect URL is used. Not stored or returned.
   *
   * @public
   */
  redirectUrl?: string | undefined;
}

/**
 * Configuration for a GitHub.com integration. Authorize it with either an OAuth authorization code or an organization owner's access
 * token.
 *
 * @public
 */
export interface GitHubConfiguration {
  /**
   * OAuth authorization used to establish the integration. Optional when `accessToken` is set. Set exactly one of `authorization` and
   * `accessToken`. Not returned on read operations.
   *
   * @public
   */
  authorization?: GitHubAuthorizationConfiguration | undefined;

  /**
   * Optional name of the GitHub organization to associate with the integration. If omitted, the integration is associated with the
   * authenticated user's personal account.
   *
   * @public
   */
  organizationName?: string | undefined;

  /**
   * A GitHub access token used to establish the integration in place of `authorization`. Set exactly one of `authorization` and
   * `accessToken`. Requires `organizationName`. Write-only; not stored or returned after creation.
   *
   * Use a fine-grained personal access token that an owner of the GitHub organization created, with read access to Organization
   * Administration. The Continuum GitHub App must be installed on the organization.
   *
   * @public
   */
  accessToken?: string | undefined;
}

/**
 * Configuration for a GitLab integration using a pasted access token.
 *
 * @public
 */
export interface GitLabConfiguration {
  /**
   * HTTPS base URL of the GitLab instance (gitlab.com or self-managed).
   *
   * @public
   */
  instanceUrl: string | undefined;

  /**
   * Whether the integration targets a group or a single project.
   *
   * @public
   */
  targetType: GitLabTargetType | undefined;

  /**
   * Group or project path the integration targets.
   *
   * @public
   */
  targetPath: string | undefined;

  /**
   * GitLab access token. Write-only; not stored or returned after creation.
   *
   * @public
   */
  accessToken: string | undefined;
}

/**
 * Configuration for a customer-managed S3 integration.
 *
 * @public
 */
export interface S3Configuration {
  /**
   * The bucket.
   *
   * @public
   */
  bucket: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role.
   *
   * @public
   */
  roleArn: string | undefined;

  /**
   * The identifier of the external.
   *
   * @public
   */
  externalId: string | undefined;
}

/**
 * Provider-specific configuration for a Continuum integration. Exactly one member is set.
 *
 * @public
 */
export type ProviderConfiguration =
  | ProviderConfiguration.GithubMember
  | ProviderConfiguration.GitlabMember
  | ProviderConfiguration.S3Member
  | ProviderConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ProviderConfiguration {
  /**
   * Configuration for a GitHub.com integration. Authorize it with either an OAuth authorization code or an organization owner's access
   * token.
   *
   * @public
   */
  export interface GithubMember {
    github: GitHubConfiguration;
    gitlab?: never;
    s3?: never;
    $unknown?: never;
  }

  /**
   * Configuration for a GitLab integration using a pasted access token.
   *
   * @public
   */
  export interface GitlabMember {
    github?: never;
    gitlab: GitLabConfiguration;
    s3?: never;
    $unknown?: never;
  }

  /**
   * Configuration for a customer-managed S3 integration.
   *
   * @public
   */
  export interface S3Member {
    github?: never;
    gitlab?: never;
    s3: S3Configuration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    github?: never;
    gitlab?: never;
    s3?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    github: (value: GitHubConfiguration) => T;
    gitlab: (value: GitLabConfiguration) => T;
    s3: (value: S3Configuration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Specifies the provider configuration and name for the new integration.
 *
 * @public
 */
export interface CreateIntegrationInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Provider-specific configuration. Exactly one union member is set.
   *
   * @public
   */
  providerConfiguration: ProviderConfiguration | undefined;

  /**
   * Identifies a customer managed KMS key. On create, accepts a key ID, key ARN, alias name, or alias ARN. On read, the service returns the
   * resolved key ARN.
   *
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * The tags on a resource, as a map of tag keys to tag values. A resource carries at most 50 tags of your own, plus up to 3
   * `aws:cloudformation:` tags when a CloudFormation stack creates it.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Contains the original identifier, ARN, and creation time of the new or replayed integration. A replay can refer to an integration that
 * has since been deleted.
 *
 * @public
 */
export interface CreateIntegrationOutput {
  /**
   * Unique identifier of a Continuum integration.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * ARN of a Continuum integration, of the form `arn:\{partition\}:continuum:\{region\}:\{account\}:integrations/\{integrationId\}`.
   *
   * @public
   */
  integrationArn: string | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * Identifies a customer managed KMS key. On create, accepts a key ID, key ARN, alias name, or alias ARN. On read, the service returns the
   * resolved key ARN.
   *
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * The tags on a resource, as a map of tag keys to tag values. A resource carries at most 50 tags of your own, plus up to 3
   * `aws:cloudformation:` tags when a CloudFormation stack creates it.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Specifies the integration to delete.
 *
 * @public
 */
export interface DeleteIntegrationInput {
  /**
   * The identifier of the integration.
   *
   * @public
   */
  integrationId: string | undefined;
}

/**
 * Specifies the integration to retrieve.
 *
 * @public
 */
export interface GetIntegrationInput {
  /**
   * The identifier of the integration.
   *
   * @public
   */
  integrationId: string | undefined;
}

/**
 * Details for a GitHub.com integration.
 *
 * @public
 */
export interface GitHubDetails {
  /**
   * The name of the GitHub organization associated with the integration.
   *
   * @public
   */
  organizationName?: string | undefined;
}

/**
 * Details for a GitLab integration.
 *
 * @public
 */
export interface GitLabDetails {
  /**
   * The HTTPS base URL of the GitLab instance.
   *
   * @public
   */
  instanceUrl: string | undefined;

  /**
   * Whether the integration targets a group or a single project.
   *
   * @public
   */
  targetType: GitLabTargetType | undefined;

  /**
   * The group or project path the integration targets.
   *
   * @public
   */
  targetPath: string | undefined;

  /**
   * How the integration's access token is rotated. AUTOMATIC only when the pasted token had the self-rotate scope and rotation was opted in
   * at installation time.
   *
   * @public
   */
  tokenRotation: GitLabTokenRotation | undefined;

  /**
   * The expiry of the stored access token, for non-rotating tokens only. A rotated token's original expiry is stale, so this is omitted
   * when tokenRotation is AUTOMATIC.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * Public details for a customer-managed S3 integration. The sensitive external ID is intentionally omitted.
 *
 * @public
 */
export interface S3Details {
  /**
   * The bucket.
   *
   * @public
   */
  bucket: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role.
   *
   * @public
   */
  roleArn: string | undefined;
}

/**
 * Provider-specific details for an integration. Only one member will be present.
 *
 * @public
 */
export type ProviderDetails =
  | ProviderDetails.GithubMember
  | ProviderDetails.GitlabMember
  | ProviderDetails.S3Member
  | ProviderDetails.$UnknownMember;

/**
 * @public
 */
export namespace ProviderDetails {
  /**
   * Details for a GitHub.com integration.
   *
   * @public
   */
  export interface GithubMember {
    github: GitHubDetails;
    gitlab?: never;
    s3?: never;
    $unknown?: never;
  }

  /**
   * Details for a GitLab integration.
   *
   * @public
   */
  export interface GitlabMember {
    github?: never;
    gitlab: GitLabDetails;
    s3?: never;
    $unknown?: never;
  }

  /**
   * Public details for a customer-managed S3 integration. The sensitive external ID is intentionally omitted.
   *
   * @public
   */
  export interface S3Member {
    github?: never;
    gitlab?: never;
    s3: S3Details;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    github?: never;
    gitlab?: never;
    s3?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    github: (value: GitHubDetails) => T;
    gitlab: (value: GitLabDetails) => T;
    s3: (value: S3Details) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains metadata for the requested integration.
 *
 * @public
 */
export interface GetIntegrationOutput {
  /**
   * The identifier of the integration.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration.
   *
   * @public
   */
  integrationArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The immutable provider type for the integration.
   *
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * Provider-specific details for an integration. Only one member will be present.
   *
   * @public
   */
  providerDetails: ProviderDetails | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Identifies a customer managed KMS key. On create, accepts a key ID, key ARN, alias name, or alias ARN. On read, the service returns the
   * resolved key ARN.
   *
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * The tags on a resource, as a map of tag keys to tag values. A resource carries at most 50 tags of your own, plus up to 3
   * `aws:cloudformation:` tags when a CloudFormation stack creates it.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Specifies pagination parameters for listing integrations.
 *
 * @public
 */
export interface ListIntegrationsInput {
  /**
   * The maximum number of results to return in a single call. Must be between 1 and 100.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A pagination token returned by a previous call, used to retrieve the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of an integration returned in list responses.
 *
 * @public
 */
export interface IntegrationSummary {
  /**
   * The identifier of the integration.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration.
   *
   * @public
   */
  integrationArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The immutable provider type for the integration.
   *
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * Provider-specific details for an integration. Only one member will be present.
   *
   * @public
   */
  providerDetails: ProviderDetails | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * ARN of the customer managed KMS key, if the integration was created with one.
   *
   * @public
   */
  kmsKeyId?: string | undefined;
}

/**
 * Contains the list of integration summaries and an optional pagination token.
 *
 * @public
 */
export interface ListIntegrationsOutput {
  /**
   * The items.
   *
   * @public
   */
  items: IntegrationSummary[] | undefined;

  /**
   * A pagination token returned by a previous call, used to retrieve the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Replacement credentials for a customer-managed S3 integration. The bucket cannot be changed.
 *
 * @public
 */
export interface UpdateS3Configuration {
  /**
   * The Amazon Resource Name (ARN) of the role.
   *
   * @public
   */
  roleArn: string | undefined;

  /**
   * The identifier of the external.
   *
   * @public
   */
  externalId?: string | undefined;
}

/**
 * The update Provider Configuration.
 *
 * @public
 */
export type UpdateProviderConfiguration =
  | UpdateProviderConfiguration.S3Member
  | UpdateProviderConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace UpdateProviderConfiguration {
  /**
   * Replacement credentials for a customer-managed S3 integration. The bucket cannot be changed.
   *
   * @public
   */
  export interface S3Member {
    s3: UpdateS3Configuration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3: (value: UpdateS3Configuration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Specifies the S3 integration and the credentials to validate and save.
 *
 * @public
 */
export interface UpdateIntegrationInput {
  /**
   * The identifier of the integration.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * Provider-specific changes to apply. The union member must match the integration's provider type, and only S3 integrations can be
   * updated.
   *
   * @public
   */
  providerConfiguration: UpdateProviderConfiguration | undefined;
}

/**
 * Contains the current state of the updated S3 integration. The sensitive external ID is omitted.
 *
 * @public
 */
export interface UpdateIntegrationOutput {
  /**
   * Unique identifier of a Continuum integration.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * ARN of a Continuum integration, of the form `arn:\{partition\}:continuum:\{region\}:\{account\}:integrations/\{integrationId\}`.
   *
   * @public
   */
  integrationArn: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The immutable provider type for the integration.
   *
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * Provider-specific details for an integration. Only one member will be present.
   *
   * @public
   */
  providerDetails: ProviderDetails | undefined;

  /**
   * The timestamp when the resource was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the resource was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Input for `ListDecisionEvidence`.
 *
 * @public
 */
export interface ListDecisionEvidenceRequest {
  /**
   * The ID of the decision, as returned by CreatePackageDecision.
   *
   * @public
   */
  decisionId: string | undefined;

  /**
   * The maximum number of evidence items to return, from 1 to 100.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to get the next page of evidence.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Evidence that the service-managed malicious-package baseline matched the package.
 *
 * @public
 */
export interface MandatoryBaselineEvidence {
  /**
   * The ARN of the service-managed policy that matched.
   *
   * @public
   */
  baselineArn: string | undefined;

  /**
   * The vulnerability IDs that Amazon Inspector associated with the package at evaluation time, returned unchanged. The list doesn't say
   * which ID caused the malicious verdict. Pass any of them to GetVulnerability.
   *
   * @public
   */
  vulnerabilityIds?: string[] | undefined;
}

/**
 * Evidence that a policy exception applied to the decision.
 *
 * @public
 */
export interface PolicyExceptionEvidence {
  /**
   * The ARN of the policy exception.
   *
   * @public
   */
  exceptionArn: string | undefined;

  /**
   * The ARN of the policy that the exception applies to.
   *
   * @public
   */
  policyArn: string | undefined;

  /**
   * The IDs of the rules that the exception suppressed.
   *
   * @public
   */
  ruleIds: string[] | undefined;
}

/**
 * Evidence that a rule in one of your policies matched the package.
 *
 * @public
 */
export interface PolicyRuleMatchEvidence {
  /**
   * The ARN of the policy.
   *
   * @public
   */
  policyArn: string | undefined;

  /**
   * The ID of the rule that matched.
   *
   * @public
   */
  ruleId: string | undefined;

  /**
   * The enforcement mode of the rule.
   *
   * @public
   */
  enforcementMode: EnforcementMode | undefined;
}

/**
 * One item of evidence recorded for a decision. Exactly one member is set.
 *
 * @public
 */
export type DecisionEvidence =
  | DecisionEvidence.MandatoryBaselineMember
  | DecisionEvidence.PolicyExceptionMember
  | DecisionEvidence.PolicyRuleMatchMember
  | DecisionEvidence.$UnknownMember;

/**
 * @public
 */
export namespace DecisionEvidence {
  /**
   * The service-managed malicious-package baseline matched the package.
   *
   * @public
   */
  export interface MandatoryBaselineMember {
    mandatoryBaseline: MandatoryBaselineEvidence;
    policyRuleMatch?: never;
    policyException?: never;
    $unknown?: never;
  }

  /**
   * A rule in one of your policies matched the package.
   *
   * @public
   */
  export interface PolicyRuleMatchMember {
    mandatoryBaseline?: never;
    policyRuleMatch: PolicyRuleMatchEvidence;
    policyException?: never;
    $unknown?: never;
  }

  /**
   * A policy exception suppressed one or more matching rules.
   *
   * @public
   */
  export interface PolicyExceptionMember {
    mandatoryBaseline?: never;
    policyRuleMatch?: never;
    policyException: PolicyExceptionEvidence;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    mandatoryBaseline?: never;
    policyRuleMatch?: never;
    policyException?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    mandatoryBaseline: (value: MandatoryBaselineEvidence) => T;
    policyRuleMatch: (value: PolicyRuleMatchEvidence) => T;
    policyException: (value: PolicyExceptionEvidence) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Output for `ListDecisionEvidence`.
 *
 * @public
 */
export interface ListDecisionEvidenceResponse {
  /**
   * The evidence recorded for the decision.
   *
   * @public
   */
  evidence: DecisionEvidence[] | undefined;

  /**
   * The token to pass in the next call to get the next page of evidence. Absent when there is no more evidence.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for `ListPackageDecisions`.
 *
 * @public
 */
export interface ListPackageDecisionsRequest {
  /**
   * Only return decisions completed at or after this time.
   *
   * @public
   */
  completedAfter?: Date | undefined;

  /**
   * Only return decisions completed before this time.
   *
   * @public
   */
  completedBefore?: Date | undefined;

  /**
   * The maximum number of decisions to return, from 1 to 100.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to get the next page of decisions.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A package decision returned by ListPackageDecisions.
 *
 * @public
 */
export interface PackageDecisionSummary {
  /**
   * The ID of the decision.
   *
   * @public
   */
  decisionId: string | undefined;

  /**
   * The time the package was evaluated. Policy exceptions are applied based on this time.
   *
   * @public
   */
  evaluatedAt: Date | undefined;

  /**
   * The time the decision was recorded.
   *
   * @public
   */
  completedAt: Date | undefined;

  /**
   * The package URL (purl) that was evaluated, as accepted by the service.
   *
   * @public
   */
  canonicalPurl: string | undefined;

  /**
   * The result of policy evaluation: DENY when the malicious-package baseline or a deny rule matched and no policy exception suppressed it,
   * otherwise ALLOW.
   *
   * @public
   */
  evaluatedAction: PackageAction | undefined;

  /**
   * The action the caller was told to take. It differs from evaluatedAction only when enforcementMode is AUDIT.
   *
   * @public
   */
  enforcementAction: PackageAction | undefined;

  /**
   * The strongest enforcement mode among matches that a policy exception didn't suppress: ENFORCE for the malicious-package baseline or an
   * enforced rule, AUDIT for an audit-mode rule. NONE when there is no such match, including when policy exceptions suppressed every match.
   *
   * @public
   */
  enforcementMode: EnforcementMode | undefined;

  /**
   * Why the decision was made.
   *
   * @public
   */
  reason: DecisionReason | undefined;
}

/**
 * Output for `ListPackageDecisions`.
 *
 * @public
 */
export interface ListPackageDecisionsResponse {
  /**
   * The decisions, newest first.
   *
   * @public
   */
  decisions: PackageDecisionSummary[] | undefined;

  /**
   * The token to pass in the next call to get the next page of decisions. Absent when there are no more decisions.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for the ListPentestActorMessages operation.
 *
 * @public
 */
export interface ListPentestActorMessagesInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * ID of the pentest the actor belongs to.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * Identifier of the actor whose messages to list (case-insensitive).
   *
   * @public
   */
  actorIdentifier: string | undefined;

  /**
   * Maximum number of messages to return in a single request.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * An MFA message received for an actor on a delivery channel.
 *
 * @public
 */
export interface PentestActorMessage {
  /**
   * Address the message was sent from: an email address, or an E.164 phone number for SMS.
   *
   * @public
   */
  sender?: string | undefined;

  /**
   * Subject line of the message; present for email, absent for channels without a subject.
   *
   * @public
   */
  subject?: string | undefined;

  /**
   * Plain-text body of the message, containing the MFA code or verification link.
   *
   * @public
   */
  body?: string | undefined;

  /**
   * Time the message was received.
   *
   * @public
   */
  receivedAt?: Date | undefined;
}

/**
 * Output for the ListPentestActorMessages operation.
 *
 * @public
 */
export interface ListPentestActorMessagesOutput {
  /**
   * Messages received for the actor, most recent first.
   *
   * @public
   */
  messages?: PentestActorMessage[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListPentestDiscoveredEndpoints operation.
 *
 * @public
 */
export interface ListPentestDiscoveredEndpointsInput {
  /**
   * Maximum number of discovered endpoints to return in a single request (default: 50).
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Identifier of the pentest job ID for which to retrieve discovered endpoints.
   *
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Optional URI prefix filter to narrow down results.
   *
   * @public
   */
  prefix?: string | undefined;

  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Represents a discovered endpoint during pentest execution.
 *
 * @public
 */
export interface PentestDiscoveredEndpoint {
  /**
   * The URI of the discovered endpoint.
   *
   * @public
   */
  uri: string | undefined;

  /**
   * Identifier of the pentest job that discovered this endpoint.
   *
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * Identifier of the task that discovered this endpoint.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Optional evidence or additional information about the endpoint.
   *
   * @public
   */
  evidence?: string | undefined;

  /**
   * Operation or action associated with the endpoint.
   *
   * @public
   */
  operation?: string | undefined;

  /**
   * Additional description of the endpoint.
   *
   * @public
   */
  description?: string | undefined;
}

/**
 * Output for the ListPentestDiscoveredEndpoints operation.
 *
 * @public
 */
export interface ListPentestDiscoveredEndpointsOutput {
  /**
   * List of discovered endpoints for the pentest job.
   *
   * @public
   */
  discoveredEndpoints?: PentestDiscoveredEndpoint[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListPentestFindings operation with filtering support.
 *
 * @public
 */
export interface ListPentestFindingsInput {
  /**
   * Maximum number of findings to return in a single request (default: 50).
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Identifier of the pentest job to list findings for.
   *
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Filter findings by risk level.
   *
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * Filter findings by status.
   *
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * Filter findings by confidence level.
   *
   * @public
   */
  confidence?: PentestConfidenceLevel | undefined;

  /**
   * Filter findings by name (case-insensitive substring search).
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Filter findings by risk type.
   *
   * @public
   */
  riskType?: string | undefined;
}

/**
 * Summary information for a security finding.
 *
 * @public
 */
export interface PentestFindingSummary {
  /**
   * Unique identifier for the finding.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * ID of the Continuum Environment the finding is in.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Identifier of the parent penetration test.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Identifier of the pentest job ID.
   *
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * Name or title of the finding.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Current status of the finding.
   *
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * Type of security risk identified.
   *
   * @public
   */
  riskType?: string | undefined;

  /**
   * Severity level of the identified risk.
   *
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * Confidence level of the finding.
   *
   * @public
   */
  confidence?: PentestConfidenceLevel | undefined;

  /**
   * Timestamp when the finding was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the finding was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Sandbox validation status of the finding.
   *
   * @public
   */
  validationStatus?: PentestFindingValidationStatus | undefined;
}

/**
 * Output for the ListPentestFindings operation.
 *
 * @public
 */
export interface ListPentestFindingsOutput {
  /**
   * List of finding summaries matching the filter criteria.
   *
   * @public
   */
  findingsSummaries?: PentestFindingSummary[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Specifies the Environment whose integrated resources to list, and optional filters by integration and resource type.
 *
 * @public
 */
export interface ListPentestIntegratedResourcesInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Filter integrated resources by a specific integration.
   *
   * @public
   */
  integrationId?: string | undefined;

  /**
   * Filter integrated resources by resource type.
   *
   * @public
   */
  resourceType?: PentestResourceType | undefined;

  /**
   * A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request.
   * For subsequent calls, use the nextToken value returned from the previous request.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Capabilities for GitHub repositories.
 *
 * @public
 */
export interface PentestGitHubResourceCapabilities {
  /**
   * Create pull requests with automated fixes.
   *
   * @public
   */
  remediateCode?: boolean | undefined;
}

/**
 * Capabilities for GitLab repositories.
 *
 * @public
 */
export interface PentestGitLabResourceCapabilities {
  /**
   * Create merge requests with automated fixes.
   *
   * @public
   */
  remediateCode?: boolean | undefined;
}

/**
 * Provider-specific capabilities for integrated resources.
 *
 * @public
 */
export type PentestProviderResourceCapabilities =
  | PentestProviderResourceCapabilities.GithubMember
  | PentestProviderResourceCapabilities.GitlabMember
  | PentestProviderResourceCapabilities.$UnknownMember;

/**
 * @public
 */
export namespace PentestProviderResourceCapabilities {
  /**
   * The capabilities of a GitHub repository.
   *
   * @public
   */
  export interface GithubMember {
    github: PentestGitHubResourceCapabilities;
    gitlab?: never;
    $unknown?: never;
  }

  /**
   * The capabilities of a GitLab project.
   *
   * @public
   */
  export interface GitlabMember {
    github?: never;
    gitlab: PentestGitLabResourceCapabilities;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    github?: never;
    gitlab?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    github: (value: PentestGitHubResourceCapabilities) => T;
    gitlab: (value: PentestGitLabResourceCapabilities) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Metadata about an integrated GitHub repository.
 *
 * @public
 */
export interface PentestGitHubRepositoryMetadata {
  /**
   * Name of the resource, such as the repository name.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Unique resource identifier from the vendor
   * @public
   */
  providerResourceId: string | undefined;

  /**
   * Owner of the repository.
   *
   * @public
   */
  owner: string | undefined;

  /**
   * Reference branch e.g. main.
   *
   * @public
   */
  reference?: string | undefined;

  /**
   * Base URL of the self-hosted GitHub Enterprise Server instance hosting this repository. Absent for GitHub.com.
   *
   * @public
   */
  instanceUrl?: string | undefined;

  /**
   * Access / Visibility Type of the integrated resource.
   *
   * @public
   */
  accessType?: PentestRepositoryAccessType | undefined;
}

/**
 * Metadata about an integrated GitLab project.
 *
 * @public
 */
export interface PentestGitLabRepositoryMetadata {
  /**
   * Name of the resource, such as the project name.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Unique resource identifier from the vendor
   * @public
   */
  providerResourceId: string | undefined;

  /**
   * Namespace (group or user path) that owns the project.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * Reference branch e.g. main.
   *
   * @public
   */
  reference?: string | undefined;

  /**
   * Base URL of the self-managed GitLab instance hosting this project. Absent for GitLab.com.
   *
   * @public
   */
  instanceUrl?: string | undefined;

  /**
   * Access / Visibility Type of the integrated resource.
   *
   * @public
   */
  accessType?: PentestRepositoryAccessType | undefined;
}

/**
 * Provider-specific metadata about an integrated resource. Exactly one member is set.
 *
 * @public
 */
export type PentestIntegratedResourceMetadata =
  | PentestIntegratedResourceMetadata.GithubRepositoryMember
  | PentestIntegratedResourceMetadata.GitlabRepositoryMember
  | PentestIntegratedResourceMetadata.$UnknownMember;

/**
 * @public
 */
export namespace PentestIntegratedResourceMetadata {
  /**
   * The GitHub repository metadata.
   *
   * @public
   */
  export interface GithubRepositoryMember {
    githubRepository: PentestGitHubRepositoryMetadata;
    gitlabRepository?: never;
    $unknown?: never;
  }

  /**
   * The GitLab repository metadata.
   *
   * @public
   */
  export interface GitlabRepositoryMember {
    githubRepository?: never;
    gitlabRepository: PentestGitLabRepositoryMetadata;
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
    githubRepository: (value: PentestGitHubRepositoryMetadata) => T;
    gitlabRepository: (value: PentestGitLabRepositoryMetadata) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Summary information about an integrated resource.
 *
 * @public
 */
export interface PentestIntegratedResourceSummary {
  /**
   * The unique identifier of the integration that provides access to the resource.
   *
   * @public
   */
  integrationId: string | undefined;

  /**
   * The metadata for the integrated resource.
   *
   * @public
   */
  resource: PentestIntegratedResourceMetadata | undefined;

  /**
   * The capabilities enabled for the integrated resource.
   *
   * @public
   */
  capabilities?: PentestProviderResourceCapabilities | undefined;
}

/**
 * Contains a page of integrated resource summaries.
 *
 * @public
 */
export interface ListPentestIntegratedResourcesOutput {
  /**
   * The list of integrated resource summaries.
   *
   * @public
   */
  integratedResourceSummaries: PentestIntegratedResourceSummary[] | undefined;

  /**
   * A token to use to retrieve the next page of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListPentestJobs operation.
 *
 * @public
 */
export interface ListPentestJobsInput {
  /**
   * Maximum number of pentest jobs to return in a single request.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Identifier of the pentest for which to retrieve associated jobs.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Optional filter that returns only pentest jobs of the given type.
   *
   * @public
   */
  jobType?: PentestJobType | undefined;
}

/**
 * Summary information for a pentest job.
 *
 * @public
 */
export interface PentestJobSummary {
  /**
   * Unique identifier of the pentest job.
   *
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * Identifier of the parent penetration test.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * Title or name of the penetration test.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * Current status of the pentest job.
   *
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * Timestamp when the pentest job was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the pentest job was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Type of pentest job execution.
   *
   * @public
   */
  jobType?: PentestJobType | undefined;
}

/**
 * Output for the ListPentestJobs operation.
 *
 * @public
 */
export interface ListPentestJobsOutput {
  /**
   * List of pentest job summaries associated with the pentest.
   *
   * @public
   */
  pentestJobSummaries?: PentestJobSummary[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for listing tasks associated with a specific pentest job.
 *
 * @public
 */
export interface ListPentestJobTasksInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Maximum number of tasks to return in a single request.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Identifier of the pentest job whose tasks to list.
   *
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * Filter tasks by step name.
   *
   * @public
   */
  stepName?: PentestStepName | undefined;

  /**
   * Filter tasks by category name.
   *
   * @public
   */
  categoryName?: string | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information for a security testing task.
 *
 * @public
 */
export interface PentestTaskSummary {
  /**
   * Unique identifier for the task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * Identifier of the parent penetration test.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Identifier of the pentest job that ran this task.
   *
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * Title or name of the task.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * Type of security risk this task is designed to test.
   *
   * @public
   */
  riskType?: PentestRiskType | undefined;

  /**
   * Current status of the task execution.
   *
   * @public
   */
  executionStatus?: PentestTaskExecutionStatus | undefined;

  /**
   * Timestamp when the task was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the task was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Active work hours for the task.
   *
   * @public
   */
  taskHours?: number | undefined;
}

/**
 * Output for the ListPentestJobTasks operation.
 *
 * @public
 */
export interface ListPentestJobTasksOutput {
  /**
   * List of task summaries associated with the specified pentest job.
   *
   * @public
   */
  taskSummaries?: PentestTaskSummary[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for listing pentests with optional filtering.
 *
 * @public
 */
export interface ListPentestsInput {
  /**
   * Maximum number of pentests to return in a single request.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * Summary information for a penetration test.
 *
 * @public
 */
export interface PentestSummary {
  /**
   * Unique identifier for the pentest.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * ID of the Continuum Environment the pentest is in.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Title or name of the penetration test.
   *
   * @public
   */
  title: string | undefined;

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
}

/**
 * Output for the ListPentests operation.
 *
 * @public
 */
export interface ListPentestsOutput {
  /**
   * The list of pentest summaries.
   *
   * @public
   */
  pentestSummaries?: PentestSummary[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for listing pentest threat model runs.
 *
 * @public
 */
export interface ListPentestThreatModelRunsInput {
  /**
   * Identifier of the parent pentest whose threat model runs to list.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The maximum number of results to return in a single call.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request.
   * For subsequent calls, use the nextToken value returned from the previous request.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information about a pentest threat model run.
 *
 * @public
 */
export interface PentestThreatModelRunSummary {
  /**
   * The unique identifier of the pentest threat model run.
   *
   * @public
   */
  pentestThreatModelRunId: string | undefined;

  /**
   * The unique identifier of the pentest that the threat model run belongs to.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * ID of the Continuum Environment the threat model run is in.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * The title of the pentest threat model run.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The status of the pentest threat model run.
   *
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * The date and time the pentest threat model run was created, in UTC format.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time the pentest threat model run was last updated, in UTC format.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * Output for listing pentest threat model runs.
 *
 * @public
 */
export interface ListPentestThreatModelRunsOutput {
  /**
   * The list of pentest threat model run summaries.
   *
   * @public
   */
  pentestThreatModelRunSummaries: PentestThreatModelRunSummary[] | undefined;

  /**
   * A token to use to retrieve the next page of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for listing threats.
 *
 * @public
 */
export interface ListPentestThreatsInput {
  /**
   * Identifier of the pentest threat model run.
   *
   * @public
   */
  pentestThreatModelRunId: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Pagination token.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Maximum number of threats to return.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary information about a threat.
 *
 * @public
 */
export interface PentestThreatSummary {
  /**
   * The unique identifier of the threat.
   *
   * @public
   */
  threatId?: string | undefined;

  /**
   * The unique identifier of the pentest threat model run that produced the threat.
   *
   * @public
   */
  pentestThreatModelRunId?: string | undefined;

  /**
   * A short title summarizing the threat.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The natural-language threat statement.
   *
   * @public
   */
  statement?: string | undefined;

  /**
   * The severity of the threat.
   *
   * @public
   */
  severity?: PentestThreatSeverity | undefined;

  /**
   * The status of the threat.
   *
   * @public
   */
  status?: PentestThreatStatus | undefined;

  /**
   * The STRIDE categories applicable to this threat.
   *
   * @public
   */
  stride?: StrideCategory[] | undefined;

  /**
   * Whether a customer or the service created the threat.
   *
   * @public
   */
  createdBy?: PentestThreatActor | undefined;

  /**
   * The date and time the threat was created, in UTC format.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time the threat was last updated, in UTC format.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * Output for listing threats.
 *
 * @public
 */
export interface ListPentestThreatsOutput {
  /**
   * The list of threat summaries.
   *
   * @public
   */
  threats: PentestThreatSummary[] | undefined;

  /**
   * A token to use to retrieve the next page of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for `ListSupplyChainPolicies`.
 *
 * @public
 */
export interface ListSupplyChainPoliciesRequest {
  /**
   * Filters the response by policy ownership. When omitted, both customer-managed and service-managed policies are returned.
   *
   * @public
   */
  policyType?: SupplyChainPolicyType | undefined;

  /**
   * The maximum number of policies to return, from 1 to 100.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to get the next page of policies.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Metadata for a read-only policy managed by an AWS service.
 *
 * @public
 */
export interface ManagedPolicySummary {
  /**
   * The ID of the service-managed policy.
   *
   * @public
   */
  id: string | undefined;

  /**
   * Identifies this entry as a service-managed policy.
   *
   * @public
   */
  policyType: SupplyChainPolicyType | undefined;

  /**
   * The ARN of the service-managed policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The AWS service that manages the policy, as a service principal.
   *
   * @public
   */
  managedBy: string | undefined;

  /**
   * The display name of the policy.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * Metadata returned by ListSupplyChainPolicies. Use GetSupplyChainPolicy to retrieve rules and description.
 *
 * @public
 */
export interface PolicySummary {
  /**
   * The ID of the policy.
   *
   * @public
   */
  id: string | undefined;

  /**
   * Identifies this entry as a customer-managed policy.
   *
   * @public
   */
  policyType: SupplyChainPolicyType | undefined;

  /**
   * The ARN of the policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The display name of the policy.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The time the policy was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time the policy was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * One customer-owned or service-managed policy returned by the list operation.
 *
 * @public
 */
export type PolicyListEntry =
  | PolicyListEntry.ManagedPolicyMember
  | PolicyListEntry.PolicyMember
  | PolicyListEntry.$UnknownMember;

/**
 * @public
 */
export namespace PolicyListEntry {
  /**
   * A customer-managed policy.
   *
   * @public
   */
  export interface PolicyMember {
    policy: PolicySummary;
    managedPolicy?: never;
    $unknown?: never;
  }

  /**
   * A service-managed policy.
   *
   * @public
   */
  export interface ManagedPolicyMember {
    policy?: never;
    managedPolicy: ManagedPolicySummary;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    policy?: never;
    managedPolicy?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    policy: (value: PolicySummary) => T;
    managedPolicy: (value: ManagedPolicySummary) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Output for `ListSupplyChainPolicies`.
 *
 * @public
 */
export interface ListSupplyChainPoliciesResponse {
  /**
   * The policies, one entry per policy.
   *
   * @public
   */
  policies: PolicyListEntry[] | undefined;

  /**
   * The token to pass in the next call to get the next page of policies. Absent when there are no more policies.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for `ListSupplyChainPolicyExceptions`.
 *
 * @public
 */
export interface ListSupplyChainPolicyExceptionsRequest {
  /**
   * The maximum number of policy exceptions to return, from 1 to 100.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token returned by a previous call, to get the next page of policy exceptions.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Metadata returned by ListSupplyChainPolicyExceptions. Use GetSupplyChainPolicyException to retrieve package scope and justification.
 *
 * @public
 */
export interface PolicyExceptionSummary {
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
   * The display name of the policy exception.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The ARN of the policy that the exception applies to.
   *
   * @public
   */
  policyArn: string | undefined;

  /**
   * The IDs of the rules that the exception suppresses.
   *
   * @public
   */
  ruleIds: string[] | undefined;

  /**
   * Computed from expiresAt at read time.
   *
   * @public
   */
  status: ExceptionStatus | undefined;

  /**
   * The time the policy exception expires.
   *
   * @public
   */
  expiresAt: Date | undefined;

  /**
   * The time the policy exception was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time the policy exception was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Output for `ListSupplyChainPolicyExceptions`.
 *
 * @public
 */
export interface ListSupplyChainPolicyExceptionsResponse {
  /**
   * The policy exceptions.
   *
   * @public
   */
  exceptions: PolicyExceptionSummary[] | undefined;

  /**
   * The token to pass in the next call to get the next page of policy exceptions. Absent when there are no more policy exceptions.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The ARN of the resource whose tags to return.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The tags on the resource, as a map of tag keys to tag values.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Input for listing target domains.
 *
 * @public
 */
export interface ListTargetDomainsInput {
  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Maximum number of target domains to return.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary information for a target domain.
 *
 * @public
 */
export interface TargetDomainSummary {
  /**
   * Unique identifier of the target domain.
   *
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * Name of the registered target domain.
   *
   * @public
   */
  domainName: string | undefined;

  /**
   * Current verification status of the registered target domain.
   *
   * @public
   */
  verificationStatus?: TargetDomainStatus | undefined;
}

/**
 * Output for the ListTargetDomains operation.
 *
 * @public
 */
export interface ListTargetDomainsOutput {
  /**
   * List of target domain summaries.
   *
   * @public
   */
  targetDomainSummaries?: TargetDomainSummary[] | undefined;

  /**
   * Token for next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Specifies the resource and its new policy.
 * @public
 */
export interface PutResourcePolicyInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The resource policy document to attach.
   *
   * The following example policy allows the specified AWS account (the environment account) to call
   * `continuum:GetCollectorDataAccessAuthorization` on the collector identified by the resource ARN. This authorizes cross-account
   * collector data access.
   *
   * @public
   */
  policy?: string | undefined;

  /**
   * The identifier of the expected Revision.
   *
   * @public
   */
  expectedRevisionId?: string | undefined;
}

/**
 * Contains the stored resource policy.
 * @public
 */
export interface PutResourcePolicyOutput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The policy.
   *
   * @public
   */
  policy: string | undefined;

  /**
   * The identifier of the revision.
   *
   * @public
   */
  revisionId: string | undefined;
}

/**
 * Specifies the provider to authorize and, optionally, the name the new integration will use.
 *
 * @public
 */
export interface StartIntegrationAuthorizationInput {
  /**
   * Provider to authorize.
   *
   * @public
   */
  providerType: IntegrationAuthorizationProviderType | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  name?: string | undefined;
}

/**
 * Contains the values to send to the provider's authorization endpoint.
 *
 * @public
 */
export interface StartIntegrationAuthorizationOutput {
  /**
   * An opaque OAuth `state` value that binds the authorization callback to the request that started it.
   *
   * @public
   */
  state: string | undefined;

  /**
   * PKCE code challenge to send as the OAuth `code_challenge` parameter.
   *
   * @public
   */
  codeChallenge: string | undefined;

  /**
   * The code Challenge Method.
   *
   * @public
   */
  codeChallengeMethod: OAuthCodeChallengeMethod | undefined;

  /**
   * Time after which CreateIntegration no longer accepts this authorization. Uses the same date-time wire format as every other Continuum
   * integration timestamp.
   *
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * Input for the StartPentestCodeRemediation operation.
 *
 * @public
 */
export interface StartPentestCodeRemediationInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Identifier of the pentest job to start code remediation for.
   *
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * Identifiers of the findings to start code remediation for.
   *
   * @public
   */
  findingIds: string[] | undefined;
}

/**
 * Output for the StartPentestCodeRemediation operation.
 *
 * @public
 */
export interface StartPentestCodeRemediationOutput {}

/**
 * Input for starting the execution of a pentest.
 *
 * @public
 */
export interface StartPentestJobInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Identifier of the pentest to execute.
   *
   * @public
   */
  pentestId: string | undefined;

  /**
   * Type of job execution. Defaults to FULL if not specified.
   *
   * @public
   */
  jobType?: PentestJobType | undefined;

  /**
   * List of finding IDs to revalidate. Required when jobType is REVALIDATION.
   *
   * @public
   */
  selectedFindingIds?: string[] | undefined;
}

/**
 * Output for the StartPentestJob operation.
 *
 * @public
 */
export interface StartPentestJobOutput {
  /**
   * Title of the pentest job.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * Current status of the pentest job.
   *
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * Timestamp when the pentest job was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the pentest job was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Unique identifier of the pentest.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * Unique identifier of the pentest job.
   *
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId?: string | undefined;
}

/**
 * Input for starting a pentest threat model run.
 *
 * @public
 */
export interface StartPentestThreatModelRunInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Identifier of the pentest to generate a threat model run for.
   *
   * @public
   */
  pentestId: string | undefined;
}

/**
 * Output for the StartPentestThreatModelRun operation.
 *
 * @public
 */
export interface StartPentestThreatModelRunOutput {
  /**
   * Unique identifier of the pentest threat model run.
   *
   * @public
   */
  pentestThreatModelRunId: string | undefined;

  /**
   * Identifier of the pentest.
   *
   * @public
   */
  pentestId?: string | undefined;

  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * Title of the pentest threat model run.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * Current status of the pentest threat model run.
   *
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * Timestamp when the pentest threat model run was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Timestamp when the pentest threat model run was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * Input for stopping the execution of a pentest.
 *
 * @public
 */
export interface StopPentestJobInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Identifier of the pentest job to stop.
   *
   * @public
   */
  pentestJobId: string | undefined;
}

/**
 * Output for the StopPentestJob operation.
 *
 * @public
 */
export interface StopPentestJobOutput {}

/**
 * Input for stopping a pentest threat model run.
 *
 * @public
 */
export interface StopPentestThreatModelRunInput {
  /**
   * ID of the Continuum Environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * Unique identifier of the pentest threat model run to stop.
   *
   * @public
   */
  pentestThreatModelRunId: string | undefined;
}

/**
 * Output for the StopPentestThreatModelRun operation.
 *
 * @public
 */
export interface StopPentestThreatModelRunOutput {}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The ARN of the resource to tag.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add, as a map of tag keys to tag values.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}
