// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  ArtifactHttpMethod,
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
 * <p>A software package implicated by a finding.</p>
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
   * <p>The package Manager.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector.</p>
   * @public
   */
  collectorArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector Data Access Role.</p>
   * @public
   */
  collectorDataAccessRoleArn: string | undefined;
}

/**
 * <p>The associated Collector.</p>
 * @public
 */
export interface AssociatedCollector {
  /**
   * <p>The identifier of the collector.</p>
   * @public
   */
  collectorId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The associated Collector.</p>
   * @public
   */
  associatedCollector: AssociatedCollector | undefined;
}

/**
 * <p>A field that failed validation.</p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>The path to the field that failed validation.</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>Why the field failed validation.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>The associated Environment.</p>
 * @public
 */
export interface AssociatedEnvironment {
  /**
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * <p>Input for deleting multiple pentests.</p>
 * @public
 */
export interface BatchDeletePentestsInput {
  /**
   * <p>List of pentest IDs to delete.</p>
   * @public
   */
  pentestIds: string[] | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;
}

/**
 * <p>Authentication information used to access protected resources.</p>
 * @public
 */
export interface PentestAuthentication {
  /**
   * <p>Provider type for the authentication credentials.</p>
   * @public
   */
  providerType?: PentestAuthenticationProviderType | undefined;

  /**
   * <p>Authentication credential value or reference.</p>
   * @public
   */
  value?: string | undefined;
}

/**
 * <p>Represents an entity that interacts with the system during security testing.</p>
 * @public
 */
export interface PentestActor {
  /**
   * <p>Unique identifier for the actor (case-insensitive).</p>
   * @public
   */
  identifier?: string | undefined;

  /**
   * <p>List of URIs accessible with the actor's credentials.</p>
   * @public
   */
  uris?: string[] | undefined;

  /**
   * <p>Authentication information used by the actor to access resources.</p>
   * @public
   */
  authentication?: PentestAuthentication | undefined;

  /**
   * <p>Additional description or details about the actor.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Whether email-based MFA is enabled for this actor.</p>
   * @public
   */
  enableEmailMfa?: boolean | undefined;

  /**
   * <p>Server-generated email address that receives this actor's MFA codes, by forwarding or by direct sign-up on the target application.</p>
   * @public
   */
  mfaForwardingAddress?: string | undefined;
}

/**
 * <p>Client certificate for mTLS authentication to target hosts.</p>
 * @public
 */
export interface PentestClientCertificate {
  /**
   * <p>Customer-chosen name for this client certificate, used in error messages.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Secrets Manager ARN containing the certificate and private key.</p>
   * @public
   */
  secretArn: string | undefined;

  /**
   * <p>Origins (scheme + host + optional port) this certificate applies to. Paths are rejected. Matched to assets.endpoints by hostname. One cert per hostname.</p>
   * @public
   */
  origins: string[] | undefined;
}

/**
 * <p>Information about a document relevant to security testing.</p>
 * @public
 */
export interface PentestDocumentInfo {
  /**
   * <p>S3 storage location of the document.</p>
   * @public
   */
  s3Location?: string | undefined;
}

/**
 * <p>Represents a web application endpoint to be tested.</p>
 * @public
 */
export interface PentestEndpoint {
  /**
   * <p>URI of the endpoint to test.</p>
   * @public
   */
  uri?: string | undefined;
}

/**
 * <p>Information about an integrated repository.</p>
 * @public
 */
export interface PentestIntegratedRepository {
  /**
   * <p>Integration identifier.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>External provider resource identifier, e.g., Github repository identifier.</p>
   * @public
   */
  providerResourceId: string | undefined;

  /**
   * <p>An optional override for the repository branch.</p>
   * @public
   */
  branch?: string | undefined;
}

/**
 * <p>Information about a source code repository for static analysis.</p>
 * @public
 */
export interface PentestSourceCodeRepository {
  /**
   * <p>S3 storage location of the repository.</p>
   * @public
   */
  s3Location?: string | undefined;
}

/**
 * <p>Source of a trusted CA certificate. Exactly one member must be set.</p>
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
   * <p>PEM-encoded X.509 certificate supplied inline.</p>
   * @public
   */
  export interface InlinePemMember {
    inlinePem: string;
    s3Location?: never;
    $unknown?: never;
  }

  /**
   * <p>S3 location URI string of a customer-staged certificate.</p>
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
 * <p>Trust anchor used when validating a target endpoint's TLS certificate.</p>
 * @public
 */
export interface PentestTrustedCaCertificate {
  /**
   * <p>Where to read the certificate from.</p>
   * @public
   */
  source: PentestCaCertificateSource | undefined;
}

/**
 * <p>Collection of assets to be tested or used during a penetration test.</p>
 * @public
 */
export interface PentestAssets {
  /**
   * <p>List of web application endpoints to test.</p>
   * @public
   */
  endpoints?: PentestEndpoint[] | undefined;

  /**
   * <p>List of actors that interact with the system.</p>
   * @public
   */
  actors?: PentestActor[] | undefined;

  /**
   * <p>List of documents providing context for testing.</p>
   * @public
   */
  documents?: PentestDocumentInfo[] | undefined;

  /**
   * <p>List of source code repositories for static analysis.</p>
   * @public
   */
  sourceCode?: PentestSourceCodeRepository[] | undefined;

  /**
   * <p>List of integrated code repositories.</p>
   * @public
   */
  integratedRepositories?: PentestIntegratedRepository[] | undefined;

  /**
   * <p>Trust anchors for validating target endpoint TLS certificates, for endpoints served by a private/internal CA, an intermediate CA, or a self-signed certificate.</p>
   * @public
   */
  trustedCaCertificates?: PentestTrustedCaCertificate[] | undefined;

  /**
   * <p>Client certificates for mTLS authentication to target hosts.</p>
   * @public
   */
  clientCertificates?: PentestClientCertificate[] | undefined;
}

/**
 * <p>Reference to logs stored in CloudWatch.</p>
 * @public
 */
export interface PentestCloudWatchLog {
  /**
   * <p>Name of the CloudWatch log group.</p>
   * @public
   */
  logGroup?: string | undefined;

  /**
   * <p>Name of the CloudWatch log stream.</p>
   * @public
   */
  logStream?: string | undefined;
}

/**
 * <p>Custom headers to be set for network requests.</p>
 * @public
 */
export interface PentestCustomHeader {
  /**
   * <p>Name of header to set value for.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Value to set for header.</p>
   * @public
   */
  value?: string | undefined;
}

/**
 * <p>Network traffic filtering rules.</p>
 * @public
 */
export interface PentestNetworkTrafficRule {
  /**
   * <p>Action to take when the rule matches.</p>
   * @public
   */
  effect?: PentestNetworkTrafficRuleEffect | undefined;

  /**
   * <p>Pattern to match against.</p>
   * @public
   */
  pattern?: string | undefined;

  /**
   * <p>Type of network traffic rule.</p>
   * @public
   */
  networkTrafficRuleType?: PentestNetworkTrafficRuleType | undefined;
}

/**
 * <p>Configuration for network traffic filtering.</p>
 * @public
 */
export interface PentestNetworkTrafficConfig {
  /**
   * <p>The list of network traffic rules that control which URLs are allowed or denied during testing.</p>
   * @public
   */
  rules?: PentestNetworkTrafficRule[] | undefined;

  /**
   * <p>The list of custom HTTP headers to include in network traffic during testing.</p>
   * @public
   */
  customHeaders?: PentestCustomHeader[] | undefined;
}

/**
 * <p>Customer VPC configuration that the security testing environment accesses.</p>
 * @public
 */
export interface PentestVpcConfig {
  /**
   * <p>ARN of the customer VPC.</p>
   * @public
   */
  vpcArn?: string | undefined;

  /**
   * <p>List of security group ARNs in the customer VPC.</p>
   * @public
   */
  securityGroupArns?: string[] | undefined;

  /**
   * <p>List of subnet ARNs in the customer VPC.</p>
   * @public
   */
  subnetArns?: string[] | undefined;
}

/**
 * <p>Represents a penetration test configuration and execution details.</p>
 * @public
 */
export interface Pentest {
  /**
   * <p>Unique identifier for the pentest.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>Title or name of the penetration test.</p>
   * @public
   */
  title: string | undefined;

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
   * <p>Collection of assets to be tested or used during the penetration test.</p>
   * @public
   */
  assets: PentestAssets | undefined;

  /**
   * <p>A list of risk types excluded from the pentest execution.</p>
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * <p>Service role ARN for accessing customer resources.</p>
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * <p>CloudWatch log group and stream prefix where pentest execution logs are stored.</p>
   * @public
   */
  logConfig?: PentestCloudWatchLog | undefined;

  /**
   * <p>VPC configuration that the security testing environment accesses.</p>
   * @public
   */
  vpcConfig?: PentestVpcConfig | undefined;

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
   * <p>Max billable hours for jobs created from this pentest.</p>
   * @public
   */
  maxTaskHours?: number | undefined;
}

/**
 * <p>Information about a failed pentest deletion attempt.</p>
 * @public
 */
export interface DeletePentestFailure {
  /**
   * <p>Identifier of the pentest that failed to delete.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Reason for the deletion failure.</p>
   * @public
   */
  reason?: string | undefined;
}

/**
 * <p>Output for the BatchDeletePentests operation.</p>
 * @public
 */
export interface BatchDeletePentestsOutput {
  /**
   * <p>List of successfully deleted pentests.</p>
   * @public
   */
  deleted?: Pentest[] | undefined;

  /**
   * <p>List of pentests that could not be deleted and the reasons for failure.</p>
   * @public
   */
  failed?: DeletePentestFailure[] | undefined;
}

/**
 * <p>Input for BatchGetPentestFindings operation.</p>
 * @public
 */
export interface BatchGetPentestFindingsInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>List of finding IDs to retrieve.</p>
   * @public
   */
  findingIds: string[] | undefined;
}

/**
 * <p>Code remediation details for a single repository.</p>
 * @public
 */
export interface PentestCodeRemediationTaskDetails {
  /**
   * <p>The name of an associated repository where the remediation was applied.</p>
   * @public
   */
  repoName?: string | undefined;

  /**
   * <p>The link to the code diff for the remediation.</p>
   * @public
   */
  codeDiffLink?: string | undefined;

  /**
   * <p>The link to the pull request created for the remediation.</p>
   * @public
   */
  pullRequestLink?: string | undefined;

  /**
   * <p>Status of the code remediation job for this repository.</p>
   * @public
   */
  status?: PentestCodeRemediationJobStatus | undefined;

  /**
   * <p>Code that classifies the code remediation job status.</p>
   * @public
   */
  statusCode?: string | undefined;

  /**
   * <p>Reason for the code remediation job status.</p>
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * <p>Code remediation task for a finding.</p>
 * @public
 */
export interface PentestCodeRemediationTask {
  /**
   * <p>Code remediation task status.</p>
   * @public
   */
  status: PentestCodeRemediationTaskStatus | undefined;

  /**
   * <p>Reason of the code remediation task status.</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>Code remediation task details.</p>
   * @public
   */
  taskDetails?: PentestCodeRemediationTaskDetails[] | undefined;
}

/**
 * <p>Environment variable for a verification script.</p>
 * @public
 */
export interface PentestVerificationScriptEnvVar {
  /**
   * <p>Environment variable name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Environment variable value.</p>
   * @public
   */
  value?: string | undefined;
}

/**
 * <p>Verification script metadata for reproducing a finding.</p>
 * @public
 */
export interface PentestVerificationScript {
  /**
   * <p>Type of script: python or bash.</p>
   * @public
   */
  scriptType?: string | undefined;

  /**
   * <p>Script URL.</p>
   * @public
   */
  scriptUrl?: string | undefined;

  /**
   * <p>Instructions for running the script.</p>
   * @public
   */
  instructions?: string | undefined;

  /**
   * <p>Environment variables required to run the script (redacted values).</p>
   * @public
   */
  envVars?: PentestVerificationScriptEnvVar[] | undefined;
}

/**
 * <p>Represents a security vulnerability or issue discovered during testing.</p>
 * @public
 */
export interface PentestFinding {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Unique identifier for the finding.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>Identifier of the parent penetration test.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Identifier of the pentest job ID.</p>
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * <p>Identifier of the associated task.</p>
   * @public
   */
  taskId?: string | undefined;

  /**
   * <p>Name or title of the finding.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Detailed description of the security vulnerability.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Current status of the finding.</p>
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * <p>Type of security risk identified.</p>
   * @public
   */
  riskType?: string | undefined;

  /**
   * <p>Severity level of the identified risk.</p>
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * <p>Risk score associated with the finding.</p>
   * @public
   */
  riskScore?: string | undefined;

  /**
   * <p>Justification for the assigned risk score.</p>
   * @public
   */
  reasoning?: string | undefined;

  /**
   * <p>Confidence level of the finding.</p>
   * @public
   */
  confidence?: PentestConfidenceLevel | undefined;

  /**
   * <p>Proof-of-concept code demonstrating the vulnerability.</p>
   * @public
   */
  attackScript?: string | undefined;

  /**
   * <p>Code Remediation Task.</p>
   * @public
   */
  codeRemediationTask?: PentestCodeRemediationTask | undefined;

  /**
   * <p>Identifier of the task or agent that last updated this finding.</p>
   * @public
   */
  lastUpdatedBy?: string | undefined;

  /**
   * <p>Timestamp when the finding was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the finding was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Suggested code changes to fix the vulnerability.</p>
   * @public
   */
  remediationCode?: string | undefined;

  /**
   * <p>Optional customer note for the finding.</p>
   * @public
   */
  customerNote?: string | undefined;

  /**
   * <p>Verification script metadata for reproducing the finding.</p>
   * @public
   */
  verificationScript?: PentestVerificationScript | undefined;

  /**
   * <p>Sandbox validation status of the finding.</p>
   * @public
   */
  validationStatus?: PentestFindingValidationStatus | undefined;

  /**
   * <p>Summary of automatic adjustments applied to this finding based on learned preferences. Not yet set for pentest findings: the pentest runtime does not send it when it stores the finding.</p>
   * @public
   */
  alignmentRationale?: string | undefined;

  /**
   * <p>Identifier of the original finding that this revalidation finding is linked to.</p>
   * @public
   */
  originalFindingId?: string | undefined;

  /**
   * <p>Identifier of the revalidation jobs that retested this finding.</p>
   * @public
   */
  revalidationJobIds?: string[] | undefined;
}

/**
 * <p>Output for the BatchGetPentestFindings operation.</p>
 * @public
 */
export interface BatchGetPentestFindingsOutput {
  /**
   * <p>List of successfully retrieved findings.</p>
   * @public
   */
  findings?: PentestFinding[] | undefined;

  /**
   * <p>List of finding IDs that could not be found.</p>
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * <p>Input for BatchGetPentestJobs operation.</p>
 * @public
 */
export interface BatchGetPentestJobsInput {
  /**
   * <p>List of pentest job IDs to retrieve.</p>
   * @public
   */
  pentestJobIds: string[] | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;
}

/**
 * <p>Error information regarding the pentest job.</p>
 * @public
 */
export interface PentestErrorInformation {
  /**
   * <p>Pentest job failure error code.</p>
   * @public
   */
  code?: PentestErrorCode | undefined;

  /**
   * <p>Pentest job failure error message.</p>
   * @public
   */
  message?: string | undefined;
}

/**
 * <p>Additional context about a pentest or task execution.</p>
 * @public
 */
export interface PentestExecutionContext {
  /**
   * <p>The category of context.</p>
   * @public
   */
  contextType?: PentestContextType | undefined;

  /**
   * <p>Context associated with a pentest or task execution.</p>
   * @public
   */
  context?: string | undefined;

  /**
   * <p>Timestamp associated with a pentest or task execution.</p>
   * @public
   */
  timestamp?: Date | undefined;
}

/**
 * <p>Represents a single step in pentest job execution.</p>
 * @public
 */
export interface PentestStep {
  /**
   * <p>Name of the execution step.</p>
   * @public
   */
  name?: PentestStepName | undefined;

  /**
   * <p>Current status of the step.</p>
   * @public
   */
  status?: PentestStepStatus | undefined;

  /**
   * <p>Timestamp when the step was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the step was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Represents a pentest job.</p>
 * @public
 */
export interface PentestJob {
  /**
   * <p>List of web application endpoints to test.</p>
   * @public
   */
  endpoints?: PentestEndpoint[] | undefined;

  /**
   * <p>List of actors that interact with the system.</p>
   * @public
   */
  actors?: PentestActor[] | undefined;

  /**
   * <p>List of documents providing context for testing.</p>
   * @public
   */
  documents?: PentestDocumentInfo[] | undefined;

  /**
   * <p>List of source code repositories for static analysis.</p>
   * @public
   */
  sourceCode?: PentestSourceCodeRepository[] | undefined;

  /**
   * <p>A list of execution context messages associated with the pentest job.</p>
   * @public
   */
  executionContext?: PentestExecutionContext[] | undefined;

  /**
   * <p>Trust anchors for validating target endpoint TLS certificates, for endpoints served by a private/internal CA, an intermediate CA, or a self-signed certificate.</p>
   * @public
   */
  trustedCaCertificates?: PentestTrustedCaCertificate[] | undefined;

  /**
   * <p>Client certificates for mTLS authentication to target hosts.</p>
   * @public
   */
  clientCertificates?: PentestClientCertificate[] | undefined;

  /**
   * <p>List of execution steps for the pentest job.</p>
   * @public
   */
  steps?: PentestStep[] | undefined;

  /**
   * <p>Unique identifier of the pentest job.</p>
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * <p>Identifier of the parent penetration test.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Current status of the pentest job.</p>
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * <p>Timestamp when the pentest job was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the pentest job was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Title or name of the penetration test.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>A list of risk types excluded from the pentest job.</p>
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * <p>Service role ARN for accessing customer resources.</p>
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * <p>CloudWatch log group and stream prefix where pentest job logs are stored.</p>
   * @public
   */
  logConfig?: PentestCloudWatchLog | undefined;

  /**
   * <p>VPC configuration that the security testing environment accesses.</p>
   * @public
   */
  vpcConfig?: PentestVpcConfig | undefined;

  /**
   * <p>Configuration for network traffic filtering.</p>
   * @public
   */
  networkTrafficConfig?: PentestNetworkTrafficConfig | undefined;

  /**
   * <p>Overview or description of the pentest job.</p>
   * @public
   */
  overview?: string | undefined;

  /**
   * <p>Error information regarding the pentest job.</p>
   * @public
   */
  errorInformation?: PentestErrorInformation | undefined;

  /**
   * <p>List of integrated code repositories.</p>
   * @public
   */
  integratedRepositories?: PentestIntegratedRepository[] | undefined;

  /**
   * <p>Strategy for code remediation on findings.</p>
   * @public
   */
  codeRemediationStrategy?: PentestCodeRemediationStrategy | undefined;

  /**
   * <p>Strategy for cleaning up resources after pentest job completion.</p>
   * @public
   */
  cleanUpStrategy?: PentestCleanUpStrategy | undefined;

  /**
   * <p>Max billable hours for the pentest job.</p>
   * @public
   */
  maxTaskHours?: number | undefined;

  /**
   * <p>List of managed skills to disable for this pentest job.</p>
   * @public
   */
  disableManagedSkills?: PentestSkillType[] | undefined;

  /**
   * <p>Type of pentest job execution (FULL or REVALIDATION). Defaults to FULL.</p>
   * @public
   */
  jobType?: PentestJobType | undefined;

  /**
   * <p>List of finding IDs to revalidate. Required when jobType is REVALIDATION.</p>
   * @public
   */
  selectedFindingIds?: string[] | undefined;

  /**
   * <p>Identifier of the threat model run this pentest job triggered.</p>
   * @public
   */
  pentestThreatModelRunId?: string | undefined;
}

/**
 * <p>Output for the BatchGetPentestJobs operation.</p>
 * @public
 */
export interface BatchGetPentestJobsOutput {
  /**
   * <p>List of successfully retrieved pentests jobs.</p>
   * @public
   */
  pentestJobs?: PentestJob[] | undefined;

  /**
   * <p>List of pentest job IDs that could not be found.</p>
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * <p>Input for retrieving multiple tasks by their IDs for a pentest job.</p>
 * @public
 */
export interface BatchGetPentestJobTasksInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>List of task IDs to retrieve.</p>
   * @public
   */
  taskIds: string[] | undefined;
}

/**
 * <p>Represents a category classification for tasks.</p>
 * @public
 */
export interface PentestCategory {
  /**
   * <p>Name of the category.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Whether this is the primary category for the task.</p>
   * @public
   */
  isPrimary?: boolean | undefined;
}

/**
 * <p>Location information for execution logs.</p>
 * @public
 */
export interface PentestLogLocation {
  /**
   * <p>Type of log storage.</p>
   * @public
   */
  logType?: PentestLogType | undefined;

  /**
   * <p>CloudWatch log information if logs are stored in CloudWatch.</p>
   * @public
   */
  cloudWatchLog?: PentestCloudWatchLog | undefined;
}

/**
 * <p>Represents a specific security testing task within a penetration test.</p>
 * @public
 */
export interface PentestTask {
  /**
   * <p>List of categories associated with this task.</p>
   * @public
   */
  categories?: PentestCategory[] | undefined;

  /**
   * <p>Unique identifier for the task.</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId?: string | undefined;

  /**
   * <p>Identifier of the parent penetration test.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Identifier of the pentest job that ran this task.</p>
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * <p>Title or name of the task.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Detailed description of the task's purpose and scope.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Type of security risk this task is designed to test.</p>
   * @public
   */
  riskType?: PentestRiskType | undefined;

  /**
   * <p>Timestamp when the task was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the task was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Current status of the task execution.</p>
   * @public
   */
  executionStatus?: PentestTaskExecutionStatus | undefined;

  /**
   * <p>Location of execution logs for auditing and review.</p>
   * @public
   */
  logsLocation?: PentestLogLocation | undefined;

  /**
   * <p>Active work hours for the task.</p>
   * @public
   */
  taskHours?: number | undefined;
}

/**
 * <p>Output for the BatchGetPentestJobTasks operation.</p>
 * @public
 */
export interface BatchGetPentestJobTasksOutput {
  /**
   * <p>List of successfully retrieved tasks.</p>
   * @public
   */
  tasks?: PentestTask[] | undefined;

  /**
   * <p>List of task IDs that could not be found.</p>
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * <p>Input for retrieving multiple pentests by their IDs.</p>
 * @public
 */
export interface BatchGetPentestsInput {
  /**
   * <p>List of pentest IDs to retrieve.</p>
   * @public
   */
  pentestIds: string[] | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;
}

/**
 * <p>Output for the BatchGetPentests operation.</p>
 * @public
 */
export interface BatchGetPentestsOutput {
  /**
   * <p>List of successfully retrieved pentests.</p>
   * @public
   */
  pentests?: Pentest[] | undefined;

  /**
   * <p>List of pentest IDs that could not be found.</p>
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * <p>Input for batch getting pentest threat model runs.</p>
 * @public
 */
export interface BatchGetPentestThreatModelRunsInput {
  /**
   * <p>The list of pentest threat model run identifiers to retrieve.</p>
   * @public
   */
  pentestThreatModelRunIds: string[] | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;
}

/**
 * <p>A pentest threat model run, which identifies the threats to the application under test.</p>
 * @public
 */
export interface PentestThreatModelRun {
  /**
   * <p>The unique identifier of the pentest threat model run.</p>
   * @public
   */
  pentestThreatModelRunId?: string | undefined;

  /**
   * <p>The unique identifier of the pentest that the threat model run belongs to.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>ID of the Continuum Environment the threat model run is in.</p>
   * @public
   */
  environmentId?: string | undefined;

  /**
   * <p>The title of the pentest threat model run.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The status of the pentest threat model run.</p>
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * <p>The date and time the pentest threat model run was created, in UTC format.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time the pentest threat model run was last updated, in UTC format.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>The date and time the pentest threat model run execution started, in UTC format.</p>
   * @public
   */
  executionStartTime?: Date | undefined;

  /**
   * <p>The date and time the pentest threat model run execution ended, in UTC format.</p>
   * @public
   */
  executionEndTime?: Date | undefined;

  /**
   * <p>List of source code repositories for threat modeling.</p>
   * @public
   */
  sourceCode?: PentestSourceCodeRepository[] | undefined;

  /**
   * <p>List of integrated code repositories for threat modeling.</p>
   * @public
   */
  integratedRepositories?: PentestIntegratedRepository[] | undefined;

  /**
   * <p>List of documents used for threat modeling.</p>
   * @public
   */
  documents?: PentestDocumentInfo[] | undefined;

  /**
   * <p>Details of why the pentest threat model run ended without completing.</p>
   * @public
   */
  errorInformation?: PentestErrorInformation | undefined;

  /**
   * <p>System overview generated during threat modeling.</p>
   * @public
   */
  systemOverview?: string | undefined;
}

/**
 * <p>Output for batch getting pentest threat model runs.</p>
 * @public
 */
export interface BatchGetPentestThreatModelRunsOutput {
  /**
   * <p>The list of pentest threat model runs that were found.</p>
   * @public
   */
  pentestThreatModelRuns: PentestThreatModelRun[] | undefined;

  /**
   * <p>The list of pentest threat model run identifiers that were not found.</p>
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * <p>Input for batch getting threats.</p>
 * @public
 */
export interface BatchGetPentestThreatsInput {
  /**
   * <p>List of threat IDs to retrieve.</p>
   * @public
   */
  threatIds: string[] | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;
}

/**
 * <p>The data flow diagram element that a threat is anchored to.</p>
 * @public
 */
export interface PentestThreatAnchorShape {
  /**
   * <p>The kind of data flow diagram element.</p>
   * @public
   */
  kind?: string | undefined;

  /**
   * <p>The identifier of the data flow diagram element.</p>
   * @public
   */
  id?: string | undefined;
}

/**
 * <p>A source code file that supports a threat.</p>
 * @public
 */
export interface PentestThreatEvidenceShape {
  /**
   * <p>The package identifier containing the evidence file.</p>
   * @public
   */
  packageId?: string | undefined;

  /**
   * <p>A short statement citing the files that support the threat.</p>
   * @public
   */
  path?: string | undefined;
}

/**
 * <p>A threat identified by a pentest threat model run.</p>
 * @public
 */
export interface PentestThreat {
  /**
   * <p>The unique identifier of the threat.</p>
   * @public
   */
  threatId?: string | undefined;

  /**
   * <p>The unique identifier of the pentest threat model run that produced the threat.</p>
   * @public
   */
  pentestThreatModelRunId?: string | undefined;

  /**
   * <p>A short title summarizing the threat.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The natural-language threat statement.</p>
   * @public
   */
  statement?: string | undefined;

  /**
   * <p>The severity of the threat.</p>
   * @public
   */
  severity?: PentestThreatSeverity | undefined;

  /**
   * <p>The status of the threat.</p>
   * @public
   */
  status?: PentestThreatStatus | undefined;

  /**
   * <p>The actor or origin of the threat.</p>
   * @public
   */
  threatSource?: string | undefined;

  /**
   * <p>The conditions required for the threat to be exploitable.</p>
   * @public
   */
  prerequisites?: string | undefined;

  /**
   * <p>What the threat source can do.</p>
   * @public
   */
  threatAction?: string | undefined;

  /**
   * <p>The direct consequence of the threat action.</p>
   * @public
   */
  threatImpact?: string | undefined;

  /**
   * <p>The specific assets affected by the threat.</p>
   * @public
   */
  impactedAssets?: string[] | undefined;

  /**
   * <p>The data flow diagram element this threat is anchored to.</p>
   * @public
   */
  anchor?: PentestThreatAnchorShape | undefined;

  /**
   * <p>The source code files supporting the threat.</p>
   * @public
   */
  evidence?: PentestThreatEvidenceShape[] | undefined;

  /**
   * <p>The STRIDE categories applicable to this threat.</p>
   * @public
   */
  stride?: StrideCategory[] | undefined;

  /**
   * <p>The recommended mitigation guidance for this threat.</p>
   * @public
   */
  recommendation?: string | undefined;

  /**
   * <p>Whether a customer or the service created the threat.</p>
   * @public
   */
  createdBy?: PentestThreatActor | undefined;

  /**
   * <p>The date and time the threat was created, in UTC format.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time the threat was last updated, in UTC format.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Output for batch getting threats.</p>
 * @public
 */
export interface BatchGetPentestThreatsOutput {
  /**
   * <p>The list of threats that were found.</p>
   * @public
   */
  threats: PentestThreat[] | undefined;

  /**
   * <p>The list of threat identifiers that were not found.</p>
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * <p>Input for batch retrieving target domains.</p>
 * @public
 */
export interface BatchGetTargetDomainsInput {
  /**
   * <p>List of target domain IDs to retrieve.</p>
   * @public
   */
  targetDomainIds: string[] | undefined;
}

/**
 * <p>Represents dns txt verification details.</p>
 * @public
 */
export interface TargetDomainDnsVerification {
  /**
   * <p>Token used to verify domain ownership.</p>
   * @public
   */
  token?: string | undefined;

  /**
   * <p>Record name to be added in DNS for target domain.</p>
   * @public
   */
  dnsRecordName?: string | undefined;

  /**
   * <p>Type of record to be added in DNS for target domain.</p>
   * @public
   */
  dnsRecordType?: TargetDomainDnsRecordType | undefined;
}

/**
 * <p>Represents http route verification details.</p>
 * @public
 */
export interface TargetDomainHttpVerification {
  /**
   * <p>Token used to verify domain ownership.</p>
   * @public
   */
  token?: string | undefined;

  /**
   * <p>Route path where verification token should be placed.</p>
   * @public
   */
  routePath?: string | undefined;
}

/**
 * <p>Verification details to verify registered target domain.</p>
 * @public
 */
export interface TargetDomainVerificationDetails {
  /**
   * <p>Type of domain ownership verification method.</p>
   * @public
   */
  method?: DomainVerificationMethod | undefined;

  /**
   * <p>Represents dns txt verification details.</p>
   * @public
   */
  dnsTxt?: TargetDomainDnsVerification | undefined;

  /**
   * <p>Represents http route verification details.</p>
   * @public
   */
  httpRoute?: TargetDomainHttpVerification | undefined;
}

/**
 * <p>Represents an target domain.</p>
 * @public
 */
export interface TargetDomain {
  /**
   * <p>Unique identifier of the target domain.</p>
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * <p>Name of the registered target domain.</p>
   * @public
   */
  domainName: string | undefined;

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

  /**
   * <p>Current verification status of the registered target domain.</p>
   * @public
   */
  verificationStatus?: TargetDomainStatus | undefined;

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
}

/**
 * <p>Output for the BatchGetTargetDomains operation.</p>
 * @public
 */
export interface BatchGetTargetDomainsOutput {
  /**
   * <p>List of retrieved target domains.</p>
   * @public
   */
  targetDomains?: TargetDomain[] | undefined;

  /**
   * <p>List of target domain IDs that could not be found.</p>
   * @public
   */
  notFound?: string[] | undefined;
}

/**
 * <p>Collector data access configuration returned for an environment.</p>
 * @public
 */
export interface CollectorDetails {
  /**
   * <p>The Amazon Resource Name (ARN) of the collector Data Access Role.</p>
   * @public
   */
  collectorDataAccessRoleArn?: string | undefined;
}

/**
 * <p>Per-scan cap on new issues. When a scan produces more pursued findings than the cap, Continuum starts issues for the highest-ranked findings (severity, then CVSS base score) after the scan completes, and records the rest as NOT_PURSUED with notPursuedReason ISSUE_BUDGET. Like scan-produced findings not pursued because of the focus mode, those findings are retained by the service but are not returned by GetCodeFinding or ListCodeFindings. The cap applies only to findings a scan produces, never to findings submitted with CreateCodeFinding. 0 removes the cap. The cap in force when a scan starts applies to that scan; a change takes effect at the next scan.</p>
 * @public
 */
export interface IssueBudget {
  /**
   * <p>Maximum new issues per scan, 1 to 1000. 0 removes the cap.</p>
   * @public
   */
  maxIssuesPerScan: number | undefined;
}

/**
 * <p>Network policy for agent execution.</p>
 * @public
 */
export interface EnvironmentNetworkConfiguration {
  /**
   * <p>The allowed Domains.</p>
   * @public
   */
  allowedDomains?: string[] | undefined;
}

/**
 * <p>Environment-level operating policy.</p>
 * @public
 */
export interface EnvironmentConfiguration {
  /**
   * <p>Network policy for agent execution.</p>
   * @public
   */
  network?: EnvironmentNetworkConfiguration | undefined;

  /**
   * <p>The scan Frequency.</p>
   * @public
   */
  scanFrequency?: string | undefined;

  /**
   * <p>The patch Creation Policy.</p>
   * @public
   */
  patchCreationPolicy?: PatchCreationPolicy | undefined;

  /**
   * <p>Which findings Continuum pursues, by the severity reported when the finding is created. Defaults to COMPREHENSIVE.</p>
   * @public
   */
  focusMode?: FocusMode | undefined;

  /**
   * <p>Caps the new issues each scan may start. Absent, or maxIssuesPerScan 0, means no cap. A change takes effect at the next scan.</p>
   * @public
   */
  issueBudget?: IssueBudget | undefined;
}

/**
 * <p>The code Scan Summary.</p>
 * @public
 */
export interface CodeScanSummary {
  /**
   * <p>The identifier of the scan Run.</p>
   * @public
   */
  scanRunId: string | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: ScanStatus | undefined;

  /**
   * <p>The origin.</p>
   * @public
   */
  origin: ScanOrigin | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The completed At.</p>
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * <p>The failure Message.</p>
   * @public
   */
  failureMessage?: string | undefined;

  /**
   * <p>The failure Stage.</p>
   * @public
   */
  failureStage?: ScanFailureStage | undefined;
}

/**
 * <p>One repository selected from a previously-created integration.</p>
 * @public
 */
export interface EnvironmentRepositorySource {
  /**
   * Integration that provides the selected repository.
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>The repository.</p>
   * @public
   */
  repository: string | undefined;

  /**
   * <p>The default Branch.</p>
   * @public
   */
  defaultBranch?: string | undefined;
}

/**
 * <p>An S3 source for one environment, backed by a previously-created S3 integration.</p>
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
   * <p>The code Prefix.</p>
   * @public
   */
  codePrefix?: string | undefined;

  /**
   * <p>The context Prefix.</p>
   * @public
   */
  contextPrefix?: string | undefined;
}

/**
 * <p>GA source configuration for code and customer-authored context.</p>
 * @public
 */
export interface EnvironmentSourceConfiguration {
  /**
   * <p>The s3 Sources.</p>
   * @public
   */
  s3Sources?: EnvironmentS3IntegrationSource[] | undefined;

  /**
   * <p>The repository Sources.</p>
   * @public
   */
  repositorySources?: EnvironmentRepositorySource[] | undefined;
}

/**
 * <p>The code Configuration Details.</p>
 * @public
 */
export interface CodeConfigurationDetails {
  /**
   * <p>Collector data access configuration returned for an environment.</p>
   * @public
   */
  collectorDetails?: CollectorDetails | undefined;

  /**
   * <p>GA source configuration for code and customer-authored context.</p>
   * @public
   */
  sourceConfiguration?: EnvironmentSourceConfiguration | undefined;

  /**
   * <p>Environment-level operating policy.</p>
   * @public
   */
  environmentConfiguration?: EnvironmentConfiguration | undefined;

  /**
   * <p>The latest Scan.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The ocsf Document.</p>
   * @public
   */
  ocsfDocument: __DocumentType | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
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
   * <p>The identifier of the finding.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the finding.</p>
   * @public
   */
  findingArn: string | undefined;

  /**
   * <p>The title.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>The lifecycle status of a finding as it moves through Continuum's processing pipeline. CONFIRMED and DISCARDED are terminal states — a CONFIRMED finding is promoted into a separate Issue (not yet implemented), which owns the subsequent remediation lifecycle; the finding's own status does not change after that.</p>
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The identifier of the finding.</p>
   * @public
   */
  findingId: string | undefined;
}

/**
 * <p>One compliance check behind a posture finding.</p>
 * @public
 */
export interface FindingComplianceCheck {
  /**
   * <p>The identifier of the uid.</p>
   * @public
   */
  uid?: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The description.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * <p>The compliance posture a finding reports, for the Application Security Posture Finding class. Absent for a vulnerability finding.</p>
 * @public
 */
export interface FindingPosture {
  /**
   * <p>The application.</p>
   * @public
   */
  application?: string | undefined;

  /**
   * <p>The identifier of the application Uid.</p>
   * @public
   */
  applicationUid?: string | undefined;

  /**
   * <p>The application Version.</p>
   * @public
   */
  applicationVersion?: string | undefined;

  /**
   * <p>The control.</p>
   * @public
   */
  control?: string | undefined;

  /**
   * <p>The description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The standards.</p>
   * @public
   */
  standards?: string[] | undefined;

  /**
   * <p>The requirements.</p>
   * @public
   */
  requirements?: string[] | undefined;

  /**
   * <p>The checks.</p>
   * @public
   */
  checks?: FindingComplianceCheck[] | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status?: string | undefined;

  /**
   * <p>The identifier of the status.</p>
   * @public
   */
  statusId?: number | undefined;

  /**
   * <p>The remediation.</p>
   * @public
   */
  remediation?: string | undefined;

  /**
   * <p>The remediation References.</p>
   * @public
   */
  remediationReferences?: string[] | undefined;
}

/**
 * <p>A cloud or application resource a finding concerns.</p>
 * @public
 */
export interface FindingResource {
  /**
   * <p>The identifier of the uid.</p>
   * @public
   */
  uid?: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The type.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The region.</p>
   * @public
   */
  region?: string | undefined;
}

/**
 * <p>A code citation supporting a validation verdict.</p>
 * @public
 */
export interface FindingEvidence {
  /**
   * <p>The file.</p>
   * @public
   */
  file?: string | undefined;

  /**
   * <p>The line.</p>
   * @public
   */
  line?: number | undefined;

  /**
   * <p>The snippet.</p>
   * @public
   */
  snippet?: string | undefined;
}

/**
 * <p>A validator's assessment of a finding. Present only when validation actually ran — absent for finding types that are ingested untested, rather than reporting a verdict Continuum did not reach.</p>
 * @public
 */
export interface FindingValidation {
  /**
   * <p>A validator's conclusion about whether a finding is real.</p>
   * @public
   */
  verdict: FindingVerdict | undefined;

  /**
   * <p>Why a validator rejected a finding. NONE accompanies a true positive.</p>
   * @public
   */
  blockingReason?: FindingBlockingReason | undefined;

  /**
   * <p>The confidence.</p>
   * @public
   */
  confidence?: number | undefined;

  /**
   * <p>The rationale.</p>
   * @public
   */
  rationale?: string | undefined;

  /**
   * <p>A validator's severity conclusion. UNCHANGED means the producer's reported severity stands.</p>
   * @public
   */
  severityAdjustment?: FindingSeverityAdjustment | undefined;

  /**
   * <p>The mitigating Controls.</p>
   * @public
   */
  mitigatingControls?: string[] | undefined;

  /**
   * <p>The preconditions.</p>
   * @public
   */
  preconditions?: string[] | undefined;

  /**
   * <p>The evidence.</p>
   * @public
   */
  evidence?: FindingEvidence[] | undefined;
}

/**
 * <p>A code location a finding points at.</p>
 * @public
 */
export interface FindingLocation {
  /**
   * <p>The file Path.</p>
   * @public
   */
  filePath?: string | undefined;

  /**
   * <p>The start Line.</p>
   * @public
   */
  startLine?: number | undefined;

  /**
   * <p>The end Line.</p>
   * @public
   */
  endLine?: number | undefined;
}

/**
 * <p>One vulnerability reported by a finding. A customer document may report several; each carries its own identity, locations and remediation.</p>
 * @public
 */
export interface FindingVulnerability {
  /**
   * <p>The title.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The identifier of the cwe.</p>
   * @public
   */
  cweId?: string | undefined;

  /**
   * <p>The cwe Caption.</p>
   * @public
   */
  cweCaption?: string | undefined;

  /**
   * <p>The additional Cwe Ids.</p>
   * @public
   */
  additionalCweIds?: string[] | undefined;

  /**
   * <p>The identifier of the cve.</p>
   * @public
   */
  cveId?: string | undefined;

  /**
   * <p>The cvss Base Score.</p>
   * @public
   */
  cvssBaseScore?: number | undefined;

  /**
   * <p>The fix Coverage.</p>
   * @public
   */
  fixCoverage?: string | undefined;

  /**
   * <p>The identifier of the fix Coverage.</p>
   * @public
   */
  fixCoverageId?: number | undefined;

  /**
   * <p>The locations.</p>
   * @public
   */
  locations?: FindingLocation[] | undefined;

  /**
   * <p>The remediation.</p>
   * @public
   */
  remediation?: string | undefined;

  /**
   * <p>The remediation References.</p>
   * @public
   */
  remediationReferences?: string[] | undefined;

  /**
   * <p>The code.</p>
   * @public
   */
  code?: string | undefined;

  /**
   * <p>The details.</p>
   * @public
   */
  details?: string | undefined;

  /**
   * <p>The affected Packages.</p>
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
   * <p>What kind of finding this is, and who produced it.</p>
   * @public
   */
  type: FindingType | undefined;

  /**
   * <p>The title.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>The severity.</p>
   * @public
   */
  severity: FindingSeverityId | undefined;

  /**
   * <p>The summary.</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>The detailed Description.</p>
   * @public
   */
  detailedDescription?: string | undefined;

  /**
   * <p>The category.</p>
   * @public
   */
  category?: string | undefined;

  /**
   * <p>The sub Category.</p>
   * @public
   */
  subCategory?: string | undefined;

  /**
   * <p>The cwe Ids.</p>
   * @public
   */
  cweIds?: string[] | undefined;

  /**
   * <p>The owasp Category.</p>
   * @public
   */
  owaspCategory?: string | undefined;

  /**
   * <p>The mitigation.</p>
   * @public
   */
  mitigation?: string | undefined;

  /**
   * <p>The file Path.</p>
   * @public
   */
  filePath?: string | undefined;

  /**
   * <p>The line Number.</p>
   * @public
   */
  lineNumber?: number | undefined;

  /**
   * <p>The identifier of the cve.</p>
   * @public
   */
  cveId?: string | undefined;

  /**
   * <p>The cvss Base Score.</p>
   * @public
   */
  cvssBaseScore?: number | undefined;

  /**
   * <p>The affected Packages.</p>
   * @public
   */
  affectedPackages?: AffectedPackage[] | undefined;

  /**
   * <p>The vulnerable Code.</p>
   * @public
   */
  vulnerableCode?: string | undefined;

  /**
   * <p>The relevant Inputs.</p>
   * @public
   */
  relevantInputs?: string[] | undefined;

  /**
   * <p>The steps To Reproduce.</p>
   * @public
   */
  stepsToReproduce?: string[] | undefined;

  /**
   * The validator's assessment. Absent when no validation ran.
   * @public
   */
  validation?: FindingValidation | undefined;

  /**
   * <p>The end Line.</p>
   * @public
   */
  endLine?: number | undefined;

  /**
   * <p>The mitre Techniques.</p>
   * @public
   */
  mitreTechniques?: string[] | undefined;

  /**
   * <p>The remediation References.</p>
   * @public
   */
  remediationReferences?: string[] | undefined;

  /**
   * <p>The ocsf Class.</p>
   * @public
   */
  ocsfClass?: FindingOcsfClass | undefined;

  /**
   * <p>The ocsf Schema Version.</p>
   * @public
   */
  ocsfSchemaVersion?: string | undefined;

  /**
   * <p>The product Name.</p>
   * @public
   */
  productName?: string | undefined;

  /**
   * <p>The product Vendor Name.</p>
   * @public
   */
  productVendorName?: string | undefined;

  /**
   * <p>The product Version.</p>
   * @public
   */
  productVersion?: string | undefined;

  /**
   * <p>The source Status.</p>
   * @public
   */
  sourceStatus?: string | undefined;

  /**
   * <p>The identifier of the source Status.</p>
   * @public
   */
  sourceStatusId?: number | undefined;

  /**
   * <p>The first Seen At.</p>
   * @public
   */
  firstSeenAt?: Date | undefined;

  /**
   * <p>The finding Types.</p>
   * @public
   */
  findingTypes?: string[] | undefined;

  /**
   * <p>The vulnerabilities.</p>
   * @public
   */
  vulnerabilities?: FindingVulnerability[] | undefined;

  /**
   * <p>The resources.</p>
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
   * <p>The identifier of the finding.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the finding.</p>
   * @public
   */
  findingArn: string | undefined;

  /**
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The source.</p>
   * @public
   */
  source: string | undefined;

  /**
   * <p>The identifier of the source Finding.</p>
   * @public
   */
  sourceFindingId: string | undefined;

  /**
   * <p>The reported At.</p>
   * @public
   */
  reportedAt: Date | undefined;

  /**
   * <p>The lifecycle status of a finding as it moves through Continuum's processing pipeline. CONFIRMED and DISCARDED are terminal states — a CONFIRMED finding is promoted into a separate Issue (not yet implemented), which owns the subsequent remediation lifecycle; the finding's own status does not change after that.</p>
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * <p>The status Updated At.</p>
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The identifier of the scan Run.</p>
   * @public
   */
  scanRunId?: string | undefined;

  /**
   * <p>The status Message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>Why a finding was not escalated into an issue. Present only when status is DISCARDED.</p>
   * @public
   */
  discardReason?: FindingDiscardReason | undefined;

  /**
   * <p>The discard Reasoning.</p>
   * @public
   */
  discardReasoning?: string | undefined;

  /**
   * <p>The identifier of the duplicate Of Issue.</p>
   * @public
   */
  duplicateOfIssueId?: string | undefined;

  /**
   * <p>The identifier of the created Issue.</p>
   * @public
   */
  createdIssueId?: string | undefined;

  /**
   * <p>The completed At.</p>
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * <p>May be present when status is NOT_PURSUED: why Continuum did not pursue it. Only findings submitted with CreateCodeFinding are returned when not pursued, so in practice FOCUS_MODE.</p>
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
   * <p>The identifier of the environment.</p>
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
 * <p>A summary of a finding returned in list responses. Shares FindingLifecycleFields with the read operations so the list and get projections cannot drift. Carries a lean content subset — fetch the finding for its full contents.</p>
 * @public
 */
export interface FindingSummary {
  /**
   * <p>The identifier of the finding.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the finding.</p>
   * @public
   */
  findingArn: string | undefined;

  /**
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The source.</p>
   * @public
   */
  source: string | undefined;

  /**
   * <p>The identifier of the source Finding.</p>
   * @public
   */
  sourceFindingId: string | undefined;

  /**
   * <p>The reported At.</p>
   * @public
   */
  reportedAt: Date | undefined;

  /**
   * <p>The lifecycle status of a finding as it moves through Continuum's processing pipeline. CONFIRMED and DISCARDED are terminal states — a CONFIRMED finding is promoted into a separate Issue (not yet implemented), which owns the subsequent remediation lifecycle; the finding's own status does not change after that.</p>
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * <p>The status Updated At.</p>
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The identifier of the scan Run.</p>
   * @public
   */
  scanRunId?: string | undefined;

  /**
   * <p>The status Message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>Why a finding was not escalated into an issue. Present only when status is DISCARDED.</p>
   * @public
   */
  discardReason?: FindingDiscardReason | undefined;

  /**
   * <p>The discard Reasoning.</p>
   * @public
   */
  discardReasoning?: string | undefined;

  /**
   * <p>The identifier of the duplicate Of Issue.</p>
   * @public
   */
  duplicateOfIssueId?: string | undefined;

  /**
   * <p>The identifier of the created Issue.</p>
   * @public
   */
  createdIssueId?: string | undefined;

  /**
   * <p>The completed At.</p>
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * <p>What kind of finding this is, and who produced it.</p>
   * @public
   */
  type: FindingType | undefined;

  /**
   * <p>The title.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>The severity.</p>
   * @public
   */
  severity: FindingSeverityId | undefined;

  /**
   * <p>The category.</p>
   * @public
   */
  category?: string | undefined;

  /**
   * <p>The file Path.</p>
   * @public
   */
  filePath?: string | undefined;

  /**
   * <p>May be present when status is NOT_PURSUED: why Continuum did not pursue it. Only findings submitted with CreateCodeFinding are listed when not pursued, so in practice FOCUS_MODE.</p>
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
   * <p>The items.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The identifier of the issue.</p>
   * @public
   */
  issueId: string | undefined;
}

/**
 * <p>The issue Patch Delivery.</p>
 * @public
 */
export interface IssuePatchDelivery {
  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: IssuePatchDeliveryStatus | undefined;

  /**
   * <p>The patch Count.</p>
   * @public
   */
  patchCount: number | undefined;

  /**
   * <p>The succeeded Count.</p>
   * @public
   */
  succeededCount: number | undefined;

  /**
   * <p>The failed Count.</p>
   * @public
   */
  failedCount: number | undefined;

  /**
   * <p>The failure Reasons.</p>
   * @public
   */
  failureReasons?: DeliveryReason[] | undefined;

  /**
   * <p>Distinct modeled reasons of the skipped deliveries, in ascending order. Absent when no skipped delivery has a reason.</p>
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
   * <p>The identifier of the issue.</p>
   * @public
   */
  issueId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the issue.</p>
   * @public
   */
  issueArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The synopsis.</p>
   * @public
   */
  synopsis: string | undefined;

  /**
   * <p>The severity.</p>
   * @public
   */
  severity?: IssueSeverity | undefined;

  /**
   * <p>The confidence.</p>
   * @public
   */
  confidence?: number | undefined;

  /**
   * <p>The severity Reasoning.</p>
   * @public
   */
  severityReasoning?: string | undefined;

  /**
   * <p>The summary.</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>The finding Ids.</p>
   * @public
   */
  findingIds: string[] | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: IssueStatus | undefined;

  /**
   * <p>The phase.</p>
   * @public
   */
  phase?: IssuePhase | undefined;

  /**
   * <p>The status Reason.</p>
   * @public
   */
  statusReason?: IssueStatusReason | undefined;

  /**
   * <p>The status Message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The status Updated At.</p>
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>The evidence Availability.</p>
   * @public
   */
  evidenceAvailability?: IssueEvidenceAvailability | undefined;

  /**
   * <p>The patch Delivery.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The identifier of the issue.</p>
   * @public
   */
  issueId: string | undefined;

  /**
   * <p>The identifier of the artifact.</p>
   * @public
   */
  artifactId: string | undefined;
}

/**
 * <p>The state of a delivered pull or merge request, as Continuum last read it from GitHub or GitLab. Continuum reads it again each time a scan of the environment is queued.</p>
 * @public
 */
export interface DeliveredChangeRequest {
  /**
   * <p>Whether the pull or merge request is still open, was merged, or was closed without being merged.</p>
   * @public
   */
  state: DeliveredChangeRequestState | undefined;

  /**
   * <p>When it was merged. Present only when <code>state</code> is MERGED and the provider reported the time.</p>
   * @public
   */
  mergedAt?: Date | undefined;

  /**
   * <p>When it was closed, merged or not. Absent while it is open.</p>
   * @public
   */
  closedAt?: Date | undefined;

  /**
   * <p>When Continuum last read it from the provider.</p>
   * @public
   */
  checkedAt: Date | undefined;
}

/**
 * <p>The git Hub Target.</p>
 * @public
 */
export interface GitHubTarget {
  /**
   * <p>The owner.</p>
   * @public
   */
  owner: string | undefined;

  /**
   * <p>The repository.</p>
   * @public
   */
  repository: string | undefined;

  /**
   * <p>The pull Request Number.</p>
   * @public
   */
  pullRequestNumber?: number | undefined;

  /**
   * <p>The head Sha.</p>
   * @public
   */
  headSha?: string | undefined;
}

/**
 * <p>The GitLab project a patch is delivered to, and the merge request that carries it once opened.</p>
 * @public
 */
export interface GitLabTarget {
  /**
   * <p>The project's full path (for example <code>group/subgroup/project</code>) as the Build recorded it.</p>
   * @public
   */
  projectPath: string | undefined;

  /**
   * <p>Project-scoped merge request number assigned by GitLab (the <code>!N</code> it shows; its API calls it the IID).</p>
   * @public
   */
  mergeRequestNumber?: number | undefined;

  /**
   * <p>Canonical HTTPS URL returned by GitLab for the opened merge request. Absent until publication has returned a merge request.</p>
   * @public
   */
  mergeRequestUri?: string | undefined;

  /**
   * <p>The head commit SHA of the merge request. Absent until the merge request is opened.</p>
   * @public
   */
  headSha?: string | undefined;
}

/**
 * <p>The s3 Target.</p>
 * @public
 */
export interface S3Target {
  /**
   * <p>The bucket.</p>
   * @public
   */
  bucket: string | undefined;

  /**
   * <p>The key.</p>
   * @public
   */
  key: string | undefined;

  /**
   * <p>The version.</p>
   * @public
   */
  version?: string | undefined;
}

/**
 * <p>The destination Target.</p>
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
   * <p>The s3.</p>
   * @public
   */
  export interface S3Member {
    s3: S3Target;
    github?: never;
    gitlab?: never;
    $unknown?: never;
  }

  /**
   * <p>The github.</p>
   * @public
   */
  export interface GithubMember {
    s3?: never;
    github: GitHubTarget;
    gitlab?: never;
    $unknown?: never;
  }

  /**
   * <p>The GitLab project the patch is delivered to, including the merge request once it is opened.</p>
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
 * <p>Delivery of a patch to a destination the customer owns: an object in the environment's source bucket or a pull request in the source repository.</p>
 * @public
 */
export interface PatchDelivery {
  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: DeliveryStatus | undefined;

  /**
   * <p>The target.</p>
   * @public
   */
  target?: DestinationTarget | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The pull request (GitHub) or merge request (GitLab) this patch was delivered as, as Continuum last read it from the provider. Absent until Continuum first reads it, and for deliveries that are not a pull or merge request.</p>
   * @public
   */
  changeRequest?: DeliveredChangeRequest | undefined;
}

/**
 * <p>Projected content for a PATCH artifact: the remediation patch for one repository, with the descriptors needed to verify and apply it and the state of its delivery to the customer's own bucket or repository.</p>
 * @public
 */
export interface PatchBody {
  /**
   * <p>The patch.</p>
   * @public
   */
  patch: string | undefined;

  /**
   * <p>The format.</p>
   * @public
   */
  format?: PatchFormat | undefined;

  /**
   * <p>The repository Name.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The patch Sha256.</p>
   * @public
   */
  patchSha256: string | undefined;

  /**
   * <p>The size Bytes.</p>
   * @public
   */
  sizeBytes: number | undefined;

  /**
   * <p>Delivery of a patch to a destination the customer owns: an object in the environment's source bucket or a pull request in the source repository.</p>
   * @public
   */
  delivery?: PatchDelivery | undefined;
}

/**
 * <p>Deterministic values the producer computed from its assessment, as distinct from the assessment itself.</p>
 * @public
 */
export interface SignalComputation {
  /**
   * <p>The likelihood Band.</p>
   * @public
   */
  likelihoodBand?: SignalBand | undefined;

  /**
   * <p>The impact Band.</p>
   * @public
   */
  impactBand?: SignalBand | undefined;

  /**
   * <p>The barriers.</p>
   * @public
   */
  barriers?: number | undefined;
}

/**
 * <p>A producer's structured rationale for a signal's confidence.</p>
 * @public
 */
export interface SignalConfidenceReasoning {
  /**
   * <p>The summary.</p>
   * @public
   */
  summary: string | undefined;

  /**
   * <p>The factors.</p>
   * @public
   */
  factors?: string[] | undefined;
}

/**
 * <p>What validation established about exploitability, as summarized onto the scoring signal derived from it.</p>
 * @public
 */
export interface SignalExploitability {
  /**
   * <p>The verdict.</p>
   * @public
   */
  verdict?: ExploitabilityVerdict | undefined;

  /**
   * <p>The reached Crown Jewels.</p>
   * @public
   */
  reachedCrownJewels?: boolean | undefined;

  /**
   * <p>The highest Layer Reached.</p>
   * @public
   */
  highestLayerReached?: number | undefined;

  /**
   * <p>The confidence Tier.</p>
   * @public
   */
  confidenceTier?: ValidationConfidenceTier | undefined;

  /**
   * <p>The scriptable.</p>
   * @public
   */
  scriptable?: boolean | undefined;

  /**
   * <p>The identifier of the source Validation Artifact.</p>
   * @public
   */
  sourceValidationArtifactId?: string | undefined;
}

/**
 * <p>The assessed attacker-gains dimension with the basis behind it.</p>
 * @public
 */
export interface SignalAttackerGainsDimension {
  /**
   * <p>The value.</p>
   * @public
   */
  value?: SignalAttackerGains | undefined;

  /**
   * <p>The basis.</p>
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * <p>The reason.</p>
   * @public
   */
  reason?: string | undefined;

  /**
   * <p>The missing Info.</p>
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * <p>The assessed blast-radius dimension with the basis behind it.</p>
 * @public
 */
export interface SignalBlastRadiusDimension {
  /**
   * <p>The value.</p>
   * @public
   */
  value?: SignalBlastRadius | undefined;

  /**
   * <p>The basis.</p>
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * <p>The reason.</p>
   * @public
   */
  reason?: string | undefined;

  /**
   * <p>The missing Info.</p>
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * <p>The assessed target-value dimension with the basis behind it.</p>
 * @public
 */
export interface SignalTargetValueDimension {
  /**
   * <p>The value.</p>
   * @public
   */
  value?: SignalTargetValue | undefined;

  /**
   * <p>The basis.</p>
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * <p>The reason.</p>
   * @public
   */
  reason?: string | undefined;

  /**
   * <p>The missing Info.</p>
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * <p>The three impact dimensions an impact signal assessed. The computed impact band is derived from attackerGains and blastRadius, then shifted by targetValue.</p>
 * @public
 */
export interface SignalImpactDimensions {
  /**
   * <p>The assessed attacker-gains dimension with the basis behind it.</p>
   * @public
   */
  attackerGains?: SignalAttackerGainsDimension | undefined;

  /**
   * <p>The assessed blast-radius dimension with the basis behind it.</p>
   * @public
   */
  blastRadius?: SignalBlastRadiusDimension | undefined;

  /**
   * <p>The assessed target-value dimension with the basis behind it.</p>
   * @public
   */
  targetValue?: SignalTargetValueDimension | undefined;
}

/**
 * <p>The assessed access-level precondition with the basis behind it.</p>
 * @public
 */
export interface SignalAccessPrecondition {
  /**
   * <p>The value.</p>
   * @public
   */
  value?: SignalAccessLevel | undefined;

  /**
   * <p>The basis.</p>
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * <p>The reason.</p>
   * @public
   */
  reason?: string | undefined;

  /**
   * <p>The missing Info.</p>
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * <p>One assessed precondition with the basis behind it.</p>
 * @public
 */
export interface SignalPrecondition {
  /**
   * <p>The value.</p>
   * @public
   */
  value?: boolean | undefined;

  /**
   * <p>The basis.</p>
   * @public
   */
  basis?: SignalBasis | undefined;

  /**
   * <p>The reason.</p>
   * @public
   */
  reason?: string | undefined;

  /**
   * <p>The missing Info.</p>
   * @public
   */
  missingInfo?: string | undefined;
}

/**
 * <p>The four preconditions a likelihood signal assessed.</p>
 * @public
 */
export interface SignalPreconditions {
  /**
   * <p>One assessed precondition with the basis behind it.</p>
   * @public
   */
  reachableFromAttacker?: SignalPrecondition | undefined;

  /**
   * <p>One assessed precondition with the basis behind it.</p>
   * @public
   */
  configurationNeeded?: SignalPrecondition | undefined;

  /**
   * <p>The assessed access-level precondition with the basis behind it.</p>
   * @public
   */
  accessLevel?: SignalAccessPrecondition | undefined;

  /**
   * <p>One assessed precondition with the basis behind it.</p>
   * @public
   */
  userInteractionRequired?: SignalPrecondition | undefined;
}

/**
 * <p>One producer's conclusion about one subject on one scoring dimension.</p>
 * @public
 */
export interface PrevalidationSignal {
  /**
   * <p>The subject Ref.</p>
   * @public
   */
  subjectRef?: string | undefined;

  /**
   * <p>The dimension.</p>
   * @public
   */
  dimension?: SignalDimension | undefined;

  /**
   * <p>The signal Strength.</p>
   * @public
   */
  signalStrength?: SignalStrength | undefined;

  /**
   * <p>The conclusion.</p>
   * @public
   */
  conclusion?: string | undefined;

  /**
   * <p>The identifier of the producer.</p>
   * @public
   */
  producerId?: string | undefined;

  /**
   * <p>The producer Version.</p>
   * @public
   */
  producerVersion?: string | undefined;

  /**
   * <p>The confidence.</p>
   * @public
   */
  confidence?: number | undefined;

  /**
   * <p>A producer's structured rationale for a signal's confidence.</p>
   * @public
   */
  confidenceReasoning?: SignalConfidenceReasoning | undefined;

  /**
   * <p>Deterministic values the producer computed from its assessment, as distinct from the assessment itself.</p>
   * @public
   */
  computed?: SignalComputation | undefined;

  /**
   * <p>The four preconditions a likelihood signal assessed.</p>
   * @public
   */
  preconditions?: SignalPreconditions | undefined;

  /**
   * <p>The three impact dimensions an impact signal assessed. The computed impact band is derived from attackerGains and blastRadius, then shifted by targetValue.</p>
   * @public
   */
  impactDimensions?: SignalImpactDimensions | undefined;

  /**
   * <p>What validation established about exploitability, as summarized onto the scoring signal derived from it.</p>
   * @public
   */
  exploitability?: SignalExploitability | undefined;
}

/**
 * <p>Projected content for an EVIDENCE artifact carrying prioritization's prevalidation signals.</p>
 * @public
 */
export interface PrevalidationSignalsBody {
  /**
   * <p>The produced By.</p>
   * @public
   */
  producedBy?: string | undefined;

  /**
   * <p>The signals.</p>
   * @public
   */
  signals?: PrevalidationSignal[] | undefined;
}

/**
 * <p>Projected content for a REMEDIATION_PROPOSAL artifact: the patch the remediation agent produced, with the descriptors needed to apply and verify it.</p>
 * @public
 */
export interface RemediationProposalBody {
  /**
   * <p>The patch.</p>
   * @public
   */
  patch: string | undefined;

  /**
   * <p>The format.</p>
   * @public
   */
  format?: PatchFormat | undefined;

  /**
   * <p>The filename.</p>
   * @public
   */
  filename?: string | undefined;

  /**
   * <p>The patch Sha256.</p>
   * @public
   */
  patchSha256?: string | undefined;
}

/**
 * <p>The validation Proof Material.</p>
 * @public
 */
export interface ValidationProofMaterial {
  /**
   * <p>The content.</p>
   * @public
   */
  content: string | undefined;

  /**
   * <p>Where the file lived, relative to the validation workspace root, e.g. ".scanner/harness/ctxmod.py". Absent on command-only entries or when not recorded.</p>
   * @public
   */
  path?: string | undefined;
}

/**
 * <p>The validation Proof Code.</p>
 * @public
 */
export interface ValidationProofCode {
  /**
   * <p>The proof Code.</p>
   * @public
   */
  proofCode: ValidationProofMaterial[] | undefined;

  /**
   * <p>Exact command the existing gate ran. Absent: invocation was not recorded.</p>
   * @public
   */
  command?: string | undefined;

  /**
   * <p>Repository-relative gate directory; a single dot means root. Absent: not recorded.</p>
   * @public
   */
  workingDirectory?: string | undefined;
}

/**
 * <p>The validation Proof Output.</p>
 * @public
 */
export interface ValidationProofOutput {
  /**
   * <p>The console Output.</p>
   * @public
   */
  consoleOutput: string | undefined;
}

/**
 * <p>One predeclared result path, read by the runtime around the existing gate.</p>
 * @public
 */
export interface ValidationProofResultMaterial {
  /**
   * <p>Canonical workspace-relative path or sandbox /tmp/... path.</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>Computed by comparing runtime reads, never selected by the agent.</p>
   * @public
   */
  change: ValidationProofResultChange | undefined;

  /**
   * <p>Present iff the result existed before the gate. Empty text is a real zero-byte file. MODIFIED and DELETED require it. UNCHANGED has both contents present and equal, or both absent.</p>
   * @public
   */
  before?: string | undefined;

  /**
   * <p>Present iff the result existed after the gate. Empty text is a real zero-byte file. CREATED and MODIFIED require it. UNCHANGED has both contents present and equal, or both absent.</p>
   * @public
   */
  after?: string | undefined;
}

/**
 * <p>Agent-declared boundary, prerequisites and substitutions, not verified inventory.</p>
 * @public
 */
export interface ValidationProofSetting {
  /**
   * <p>What was exercised for real. Plain text, including literal technical expressions.</p>
   * @public
   */
  testBoundary: string | undefined;

  /**
   * <p>Preconditions the agent declared. Empty means none declared.</p>
   * @public
   */
  conditions: string[] | undefined;

  /**
   * <p>Mocks or substitutes the agent declared. Empty means none declared.</p>
   * @public
   */
  substitutions: string[] | undefined;
}

/**
 * <p>Proof of exploitability the validation agent produced by executing code against the repository under test, with the output that execution produced.</p>
 * @public
 */
export interface ValidationExecutedProof {
  /**
   * <p>The code.</p>
   * @public
   */
  code: ValidationProofCode | undefined;

  /**
   * <p>The output.</p>
   * @public
   */
  output?: ValidationProofOutput | undefined;

  /**
   * <p>The observed Effect.</p>
   * @public
   */
  observedEffect?: ExploitEffect | undefined;

  /**
   * <p>Agent-declared real boundary, conditions and substitutions. Absent: not recorded.</p>
   * @public
   */
  setting?: ValidationProofSetting | undefined;

  /**
   * <p>Runtime before/after states of paths declared before the gate. Empty means none declared. Absent: result materials were not recorded.</p>
   * @public
   */
  resultMaterials?: ValidationProofResultMaterial[] | undefined;
}

/**
 * <p>A concrete exploit payload and the effect validation observed from it.</p>
 * @public
 */
export interface ValidationExploitArtifact {
  /**
   * <p>The payload.</p>
   * @public
   */
  payload: string | undefined;

  /**
   * <p>The target Url.</p>
   * @public
   */
  targetUrl: string | undefined;

  /**
   * <p>The http Method.</p>
   * @public
   */
  httpMethod: ArtifactHttpMethod | undefined;

  /**
   * <p>The headers.</p>
   * @public
   */
  headers?: Record<string, string> | undefined;

  /**
   * <p>The response Status.</p>
   * @public
   */
  responseStatus?: number | undefined;

  /**
   * <p>The response Snippet.</p>
   * @public
   */
  responseSnippet?: string | undefined;

  /**
   * <p>The effect.</p>
   * @public
   */
  effect: ExploitEffect | undefined;
}

/**
 * <p>Validation's verdict for one attack flow.</p>
 * @public
 */
export interface FlowVerdict {
  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>The verdict.</p>
   * @public
   */
  verdict: FlowVerdictValue | undefined;

  /**
   * <p>The confidence.</p>
   * @public
   */
  confidence?: number | undefined;

  /**
   * <p>The evidence.</p>
   * @public
   */
  evidence?: string[] | undefined;
}

/**
 * <p>One step in the validation agent's reasoning chain.</p>
 * @public
 */
export interface ReasoningStep {
  /**
   * <p>The step.</p>
   * @public
   */
  step: number | undefined;

  /**
   * <p>The claim.</p>
   * @public
   */
  claim: string | undefined;

  /**
   * <p>The source.</p>
   * @public
   */
  source: string | undefined;

  /**
   * <p>The confidence.</p>
   * @public
   */
  confidence?: number | undefined;
}

/**
 * <p>Validation's result for one finding within a multi-finding bundle.</p>
 * @public
 */
export interface PerFindingResult {
  /**
   * <p>The identifier of the finding.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>The exploitable.</p>
   * @public
   */
  exploitable: ExploitabilityVerdict | undefined;

  /**
   * <p>The confidence.</p>
   * @public
   */
  confidence?: number | undefined;

  /**
   * <p>The flow Verdicts.</p>
   * @public
   */
  flowVerdicts?: FlowVerdict[] | undefined;

  /**
   * <p>The reasoning Chain.</p>
   * @public
   */
  reasoningChain?: ReasoningStep[] | undefined;

  /**
   * <p>A concrete exploit payload and the effect validation observed from it.</p>
   * @public
   */
  exploitArtifact?: ValidationExploitArtifact | undefined;
}

/**
 * <p>Source lines retained by the runtime, apart from secret redaction.</p>
 * @public
 */
export interface ValidationSourceReference {
  /**
   * <p>The diagram node supported by these lines.</p>
   * @public
   */
  nodeId: string | undefined;

  /**
   * <p>File relative to the validation workspace root.</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>First line, one-based and inclusive.</p>
   * @public
   */
  startLine: number | undefined;

  /**
   * <p>Last line, inclusive. Absent means one line.</p>
   * @public
   */
  endLine?: number | undefined;

  /**
   * <p>Exact source text read by the runtime, apart from secret redaction.</p>
   * @public
   */
  excerpt: string | undefined;
}

/**
 * <p>Proof of exploitability the validation agent produced by reading the repository's source, with nothing built or run. Further members, such as diagram and references, can be added later as optional details.</p>
 * @public
 */
export interface ValidationSourceAnalysis {
  /**
   * <p>The summary.</p>
   * @public
   */
  summary: string | undefined;

  /**
   * <p>The inferred Effect.</p>
   * @public
   */
  inferredEffect?: ExploitEffect | undefined;

  /**
   * <p>Mermaid flowchart of the entry-to-sink path. Absent: none produced.</p>
   * @public
   */
  diagram?: string | undefined;

  /**
   * <p>Exact source lines cited by diagram nodes. Absent: none retained.</p>
   * @public
   */
  references?: ValidationSourceReference[] | undefined;
}

/**
 * <p>Projected content for a VALIDATION_EVIDENCE artifact: the validation agent's durable proof of exploitability.</p>
 * @public
 */
export interface ValidationEvidenceBody {
  /**
   * <p>The exploitable.</p>
   * @public
   */
  exploitable: ExploitabilityVerdict | undefined;

  /**
   * <p>The terminal Status.</p>
   * @public
   */
  terminalStatus?: ValidationTerminalStatus | undefined;

  /**
   * <p>The flow Verdicts.</p>
   * @public
   */
  flowVerdicts?: FlowVerdict[] | undefined;

  /**
   * <p>The attack Flows Confirmed.</p>
   * @public
   */
  attackFlowsConfirmed?: string[] | undefined;

  /**
   * <p>A concrete exploit payload and the effect validation observed from it.</p>
   * @public
   */
  exploitArtifact?: ValidationExploitArtifact | undefined;

  /**
   * <p>Proof of exploitability the validation agent produced by executing code against the repository under test, with the output that execution produced.</p>
   * @public
   */
  executedProof?: ValidationExecutedProof | undefined;

  /**
   * <p>Proof of exploitability the validation agent produced by reading the repository's source, with nothing built or run. Further members, such as diagram and references, can be added later as optional details.</p>
   * @public
   */
  sourceAnalysis?: ValidationSourceAnalysis | undefined;

  /**
   * <p>The per Finding Results.</p>
   * @public
   */
  perFindingResults?: PerFindingResult[] | undefined;
}

/**
 * <p>The projected body of an artifact. The active member is selected by the artifact's artifactType, and for a type that carries more than one payload kind by the stored content's own discriminator; <code>raw</code> carries content for types with no defined shape yet and for content that did not match its shape.</p>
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
   * <p>Projected content for a VALIDATION_EVIDENCE artifact: the validation agent's durable proof of exploitability.</p>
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
   * <p>Projected content for an EVIDENCE artifact carrying prioritization's prevalidation signals.</p>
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
   * <p>Projected content for a REMEDIATION_PROPOSAL artifact: the patch the remediation agent produced, with the descriptors needed to apply and verify it.</p>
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
   * <p>Projected content for a PATCH artifact: the remediation patch for one repository, with the descriptors needed to verify and apply it and the state of its delivery to the customer's own bucket or repository.</p>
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
   * <p>The raw.</p>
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
 * <p>The issue Artifact Producer Summary.</p>
 * @public
 */
export interface IssueArtifactProducerSummary {
  /**
   * <p>The agent.</p>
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
   * <p>The identifier of the artifact.</p>
   * @public
   */
  artifactId: string | undefined;

  /**
   * <p>The artifact Type.</p>
   * @public
   */
  artifactType: IssueArtifactType | undefined;

  /**
   * <p>The media Type.</p>
   * @public
   */
  mediaType: string | undefined;

  /**
   * <p>The projected body of an artifact. The active member is selected by the artifact's artifactType, and for a type that carries more than one payload kind by the stored content's own discriminator; <code>raw</code> carries content for types with no defined shape yet and for content that did not match its shape.</p>
   * @public
   */
  body: IssueArtifactBody | undefined;

  /**
   * <p>The metadata.</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>The producer.</p>
   * @public
   */
  producer: IssueArtifactProducerSummary | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The identifier of the issue.</p>
   * @public
   */
  issueId: string | undefined;

  /**
   * <p>The artifact Type.</p>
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
 * <p>A summary of an artifact returned in list responses.</p>
 * @public
 */
export interface IssueArtifactItem {
  /**
   * <p>The identifier of the artifact.</p>
   * @public
   */
  artifactId: string | undefined;

  /**
   * <p>The artifact Type.</p>
   * @public
   */
  artifactType: IssueArtifactType | undefined;

  /**
   * <p>The media Type.</p>
   * @public
   */
  mediaType: string | undefined;

  /**
   * <p>The producer.</p>
   * @public
   */
  producer: IssueArtifactProducerSummary | undefined;

  /**
   * <p>The content Size Bytes.</p>
   * @public
   */
  contentSizeBytes: number | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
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
   * <p>The items.</p>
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
   * <p>The identifier of the environment.</p>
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
 * <p>A summary of an issue returned in list responses.</p>
 * @public
 */
export interface IssueSummary {
  /**
   * <p>The identifier of the issue.</p>
   * @public
   */
  issueId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the issue.</p>
   * @public
   */
  issueArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The severity.</p>
   * @public
   */
  severity?: IssueSeverity | undefined;

  /**
   * <p>The confidence.</p>
   * @public
   */
  confidence?: number | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: IssueStatus | undefined;

  /**
   * <p>The phase.</p>
   * @public
   */
  phase?: IssuePhase | undefined;

  /**
   * <p>The status Reason.</p>
   * @public
   */
  statusReason?: IssueStatusReason | undefined;

  /**
   * <p>The status Message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The status Updated At.</p>
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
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
   * <p>The items.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateCodeScanOutput {
  /**
   * <p>The scan.</p>
   * @public
   */
  scan: CodeScanSummary | undefined;
}

/**
 * @public
 */
export interface GetCodeScanInput {
  /**
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The identifier of the scan Run.</p>
   * @public
   */
  scanRunId: string | undefined;
}

/**
 * <p>The code Scan Data.</p>
 * @public
 */
export interface CodeScanData {
  /**
   * <p>The identifier of the scan Run.</p>
   * @public
   */
  scanRunId: string | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: ScanStatus | undefined;

  /**
   * <p>The origin.</p>
   * @public
   */
  origin: ScanOrigin | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The completed At.</p>
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * <p>The failure Message.</p>
   * @public
   */
  failureMessage?: string | undefined;

  /**
   * <p>The failure Stage.</p>
   * @public
   */
  failureStage?: ScanFailureStage | undefined;
}

/**
 * @public
 */
export interface GetCodeScanOutput {
  /**
   * <p>The scan.</p>
   * @public
   */
  scan: CodeScanData | undefined;
}

/**
 * @public
 */
export interface ListCodeScansInput {
  /**
   * <p>The identifier of the environment.</p>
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
   * <p>The scans.</p>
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
 * <p>The kubernetes Cluster Role Configuration.</p>
 * @public
 */
export interface KubernetesClusterRoleConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the role.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The identifier of the external.</p>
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
   * <p>The type.</p>
   * @public
   */
  type?: CollectorType | undefined;

  /**
   * <p>The kubernetes Cluster Role.</p>
   * @public
   */
  kubernetesClusterRole?: KubernetesClusterRoleConfiguration | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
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
   * <p>The identifier of the collector.</p>
   * @public
   */
  collectorId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector.</p>
   * @public
   */
  collectorArn: string | undefined;

  /**
   * <p>The type.</p>
   * @public
   */
  type: CollectorType | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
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
   * <p>The identifier of the collector.</p>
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
   * <p>The identifier of the collector.</p>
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
   * <p>The identifier of the collector.</p>
   * @public
   */
  collectorId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector.</p>
   * @public
   */
  collectorArn: string | undefined;

  /**
   * <p>The type.</p>
   * @public
   */
  type: CollectorType | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the config Recorder.</p>
   * @public
   */
  configRecorderArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the kubernetes Cluster Role.</p>
   * @public
   */
  kubernetesClusterRoleArn?: string | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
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
   * <p>The identifier of the account.</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>The identifier of the collector.</p>
   * @public
   */
  collectorId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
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
   * <p>The identifier of the collector.</p>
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
   * <p>The associated Environments.</p>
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
 * <p>The collector Summary.</p>
 * @public
 */
export interface CollectorSummary {
  /**
   * <p>The identifier of the collector.</p>
   * @public
   */
  collectorId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector.</p>
   * @public
   */
  collectorArn: string | undefined;

  /**
   * <p>The type.</p>
   * @public
   */
  type: CollectorType | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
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
   * <p>The items.</p>
   * @public
   */
  items: CollectorSummary[] | undefined;
}

/**
 * <p>The remove Kubernetes Cluster Role.</p>
 * @public
 */
export interface RemoveKubernetesClusterRole {}

/**
 * <p>The kubernetes Cluster Role Update.</p>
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
   * <p>The set.</p>
   * @public
   */
  export interface SetMember {
    set: KubernetesClusterRoleConfiguration;
    remove?: never;
    $unknown?: never;
  }

  /**
   * <p>The remove.</p>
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
 * Specifies the mutable Collector properties. At least one property must be supplied. k8ClusterRole models an atomic set-or-remove mutation, so roleArn and externalId are replaced or removed together.
 * @public
 */
export interface UpdateCollectorInput {
  /**
   * <p>The identifier of the collector.</p>
   * @public
   */
  collectorId: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The kubernetes Cluster Role.</p>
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
   * <p>The identifier of the collector.</p>
   * @public
   */
  collectorId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector.</p>
   * @public
   */
  collectorArn: string | undefined;

  /**
   * <p>The type.</p>
   * @public
   */
  type: CollectorType | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: CollectorStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the config Recorder.</p>
   * @public
   */
  configRecorderArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the kubernetes Cluster Role.</p>
   * @public
   */
  kubernetesClusterRoleArn?: string | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Identifies a package or a set of versions of a package. The ecosystem and name are required; the version members narrow the match when present. Omitting both version members matches every version.</p>
 * @public
 */
export interface PackageIdentity {
  /**
   * <p>The package ecosystem, such as <code>npm</code> or <code>pypi</code>.</p>
   * @public
   */
  ecosystem: string | undefined;

  /**
   * <p>The package name, as used in its ecosystem.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Exact version. Mutually exclusive with versionRange, validated server-side.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>A version range as one or more comparisons separated by commas, such as <code>&gt;=1.0, &lt;2.0</code>. Each comparison is <code>=</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, or <code>&lt;=</code> followed by a version in the ecosystem's own format. Ecosystem shorthands such as <code>^1.0</code> or <code>~=1.2</code> aren't accepted. Mutually exclusive with version.</p>
   * @public
   */
  versionRange?: string | undefined;
}

/**
 * <p>The value of a condition. Specify exactly one member, matching the signal and operator: <code>packageIdentity</code> for PACKAGE_IDENTITY with MATCHES, <code>severity</code> for INSPECTOR_SEVERITY with AT_LEAST, EQUALS, or NOT_EQUALS, <code>stringValue</code> for EQUALS or NOT_EQUALS, and <code>stringSet</code> for IN.</p>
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
   * <p>The package to match, for the PACKAGE_IDENTITY signal.</p>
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
   * <p>An Amazon Inspector severity, for the INSPECTOR_SEVERITY signal.</p>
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
   * <p>A single value, for the EQUALS and NOT_EQUALS operators.</p>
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
   * <p>A set of up to 20 values, for the IN operator.</p>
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
 * <p>A single condition: a signal, an operator, and a value. The service checks that the operator and value are valid for the signal when the policy is created or updated.</p>
 * @public
 */
export interface Condition {
  /**
   * <p>The package attribute that the condition tests.</p>
   * @public
   */
  signal: Signal | undefined;

  /**
   * <p>How the signal is compared with the value.</p>
   * @public
   */
  operator: Operator | undefined;

  /**
   * <p>The value to compare the signal with. Omit it for the PRESENT operator, which takes no value.</p>
   * @public
   */
  value?: ConditionValue | undefined;
}

/**
 * <p>Input for <code>CreatePackageDecision</code>.</p>
 * @public
 */
export interface CreatePackageDecisionRequest {
  /**
   * <p>The package URL (purl) of the package version to evaluate, such as <code>pkg:npm/lodash@4.17.21</code>.</p>
   * @public
   */
  purl: string | undefined;

  /**
   * <p>Idempotency token. Generated SDKs fill it automatically. Within one hour, the same token with the same parameters returns the original decision, and the same token with different parameters returns ValidationException. Requests without a token are rejected with ValidationException.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Output for <code>CreatePackageDecision</code>.</p>
 * @public
 */
export interface CreatePackageDecisionResponse {
  /**
   * <p>The ID of the decision. Use it with GetPackageDecision and ListDecisionEvidence.</p>
   * @public
   */
  decisionId: string | undefined;

  /**
   * <p>The package URL (purl) that was evaluated, as accepted by the service.</p>
   * @public
   */
  canonicalPurl: string | undefined;

  /**
   * <p>The result of policy evaluation: DENY when the malicious-package baseline or a deny rule matched and no policy exception suppressed it, otherwise ALLOW.</p>
   * @public
   */
  evaluatedAction: PackageAction | undefined;

  /**
   * <p>The action to take. It differs from evaluatedAction only when enforcementMode is AUDIT: evaluatedAction is then DENY and enforcementAction is ALLOW.</p>
   * @public
   */
  enforcementAction: PackageAction | undefined;

  /**
   * <p>The strongest enforcement mode among matches that a policy exception didn't suppress: ENFORCE for the malicious-package baseline or an enforced rule, AUDIT for an audit-mode rule. NONE when there is no such match, including when policy exceptions suppressed every match.</p>
   * @public
   */
  enforcementMode: EnforcementMode | undefined;

  /**
   * <p>Why the decision was made.</p>
   * @public
   */
  reason: DecisionReason | undefined;
}

/**
 * <p>Input for creating a new penetration test.</p>
 * @public
 */
export interface CreatePentestInput {
  /**
   * <p>Title of the penetration test.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>Assets to be tested during the penetration test.</p>
   * @public
   */
  assets?: PentestAssets | undefined;

  /**
   * <p>A list of risk types excluded from the pentest execution.</p>
   * @public
   */
  excludeRiskTypes?: PentestRiskType[] | undefined;

  /**
   * <p>Service role ARN for accessing customer resources.</p>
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
 * <p>Output for the CreatePentest operation.</p>
 * @public
 */
export interface CreatePentestOutput {
  /**
   * <p>Identifier of the created pentest.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Title of the created pentest.</p>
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
   * <p>Assets to be tested in the created pentest.</p>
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
   * <p>Service role ARN for accessing customer resources.</p>
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId?: string | undefined;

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
 * <p>The conditions of a rule. All of them must be true for the rule to match.</p>
 * @public
 */
export interface DenyWhen {
  /**
   * <p>The conditions, from 1 to 20. All of them must be true for the rule to match.</p>
   * @public
   */
  allOf: Condition[] | undefined;
}

/**
 * <p>A single deny rule. The rule matches a package when all of its conditions are true. When several rules match, the strongest enforcement mode wins.</p>
 * @public
 */
export interface Rule {
  /**
   * <p>The identifier of the rule, unique within the policy. Policy exceptions and decision evidence refer to rules by this ID.</p>
   * @public
   */
  ruleId: string | undefined;

  /**
   * <p>What happens when the rule matches. ENFORCE denies the package. AUDIT records the match and allows the package.</p>
   * @public
   */
  enforcementMode: PolicyEnforcementMode | undefined;

  /**
   * <p>The conditions that must all be true for the rule to match.</p>
   * @public
   */
  denyWhen: DenyWhen | undefined;
}

/**
 * <p>A deny-only policy owned by one account in one Region. A policy holds up to five rules, and each rule is evaluated on its own. A package is denied when an ENFORCE rule matches it and no active policy exception suppresses that rule.</p>
 * @public
 */
export interface SupplyChainPolicy {
  /**
   * <p>The display name of the policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The deny rules of the policy, from 1 to 5.</p>
   * @public
   */
  rules: Rule[] | undefined;
}

/**
 * <p>Input for <code>CreateSupplyChainPolicy</code>.</p>
 * @public
 */
export interface CreateSupplyChainPolicyRequest {
  /**
   * <p>The policy to create: its name, description, and rules.</p>
   * @public
   */
  policy: SupplyChainPolicy | undefined;

  /**
   * <p>Tags to add to the policy when it's created.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Idempotency token. Generated SDKs fill it automatically. Within one hour, the same token with the same policy returns the policy it created. The same token with a different policy, or after that policy was deleted, returns ConflictException. Tags are not compared, and a repeated create leaves the policy's tags unchanged.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Output for <code>CreateSupplyChainPolicy</code>.</p>
 * @public
 */
export interface CreateSupplyChainPolicyResponse {
  /**
   * <p>Opaque identifier generated by the service.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The policy as stored.</p>
   * @public
   */
  policy: SupplyChainPolicy | undefined;

  /**
   * <p>The time the policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time the policy was last updated. Equal to createdAt for a new policy.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The tags on the policy.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Temporarily suppresses specific rules of exactly one referenced customer or service-managed policy. An exception never produces an allow decision.</p>
 * @public
 */
export interface SupplyChainPolicyException {
  /**
   * <p>Customer-chosen display name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of the policy that the exception applies to, either a customer-managed or a service-managed policy in the same account and Region.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The IDs of the rules in that policy to suppress.</p>
   * @public
   */
  ruleIds: string[] | undefined;

  /**
   * <p>The package that the exception applies to. Rules are suppressed only for packages that match this identity.</p>
   * @public
   */
  package: PackageIdentity | undefined;

  /**
   * <p>Why the exception is needed.</p>
   * @public
   */
  justification: string | undefined;

  /**
   * <p>Must be in the future and no later than 365 days after the exception was originally created.</p>
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * <p>Input for <code>CreateSupplyChainPolicyException</code>.</p>
 * @public
 */
export interface CreateSupplyChainPolicyExceptionRequest {
  /**
   * <p>The exception to create: the policy and rules it suppresses, the package it applies to, a justification, and an expiry time.</p>
   * @public
   */
  exception: SupplyChainPolicyException | undefined;

  /**
   * <p>Tags to add to the policy exception when it's created.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Idempotency token. Generated SDKs fill it automatically. Within one hour, the same token with the same exception returns the exception it created. The same token with a different exception, or after that exception was deleted, returns ConflictException. Tags are not compared, and a repeated create leaves the exception's tags unchanged.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Output for <code>CreateSupplyChainPolicyException</code>.</p>
 * @public
 */
export interface CreateSupplyChainPolicyExceptionResponse {
  /**
   * <p>Opaque identifier generated by the service.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the policy exception.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The policy exception as stored.</p>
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
   * <p>The time the policy exception was last updated. Equal to createdAt for a new exception.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The tags on the policy exception.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Input for creating a new target domain.</p>
 * @public
 */
export interface CreateTargetDomainInput {
  /**
   * <p>Domain name of the target domain.</p>
   * @public
   */
  targetDomainName: string | undefined;

  /**
   * <p>Verification method for the target domain.</p>
   * @public
   */
  verificationMethod: DomainVerificationMethod | undefined;

  /**
   * <p>Tags to add to the target domain when it's created.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Output for the CreateTargetDomain operation.</p>
 * @public
 */
export interface CreateTargetDomainOutput {
  /**
   * <p>Unique identifier of the created target domain.</p>
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * <p>Name of the created target domain.</p>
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
 * <p>Input for <code>DeleteSupplyChainPolicy</code>.</p>
 * @public
 */
export interface DeleteSupplyChainPolicyRequest {
  /**
   * <p>The ID of the policy to delete.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Input for <code>DeleteSupplyChainPolicyException</code>.</p>
 * @public
 */
export interface DeleteSupplyChainPolicyExceptionRequest {
  /**
   * <p>The ID of the policy exception to delete.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Input for deleting a target domain.</p>
 * @public
 */
export interface DeleteTargetDomainInput {
  /**
   * <p>Unique identifier of the target domain to delete.</p>
   * @public
   */
  targetDomainId: string | undefined;
}

/**
 * <p>Output for the DeleteTargetDomain operation.</p>
 * @public
 */
export interface DeleteTargetDomainOutput {
  /**
   * <p>Unique identifier of the deleted target domain.</p>
   * @public
   */
  targetDomainId?: string | undefined;
}

/**
 * <p>The create Code Configuration.</p>
 * @public
 */
export interface CreateCodeConfiguration {
  /**
   * <p>GA source configuration for code and customer-authored context.</p>
   * @public
   */
  sourceConfiguration?: EnvironmentSourceConfiguration | undefined;

  /**
   * <p>Environment-level operating policy.</p>
   * @public
   */
  environmentConfiguration?: EnvironmentConfiguration | undefined;
}

/**
 * <p>Customer VPC configuration that the security testing environment accesses.</p>
 * @public
 */
export interface PentestVpc {
  /**
   * <p>ARN of the customer VPC.</p>
   * @public
   */
  vpcArn: string | undefined;

  /**
   * <p>List of security group ARNs in the customer VPC.</p>
   * @public
   */
  securityGroupArns: string[] | undefined;

  /**
   * <p>List of subnet ARNs in the customer VPC.</p>
   * @public
   */
  subnetArns: string[] | undefined;
}

/**
 * <p>AWS resource configuration.</p>
 * @public
 */
export interface PentestAwsResources {
  /**
   * <p>VPC configurations.</p>
   * @public
   */
  vpcs?: PentestVpc[] | undefined;

  /**
   * <p>CloudWatch log group ARNs.</p>
   * @public
   */
  logGroups?: string[] | undefined;

  /**
   * <p>S3 bucket ARNs.</p>
   * @public
   */
  s3Buckets?: string[] | undefined;

  /**
   * <p>SecretsManager secret ARNs used to store tester credentials for pentests.</p>
   * @public
   */
  secretArns?: string[] | undefined;

  /**
   * <p>Lambda function ARNs used to retrieve tester credentials for pentests.</p>
   * @public
   */
  lambdaFunctionArns?: string[] | undefined;

  /**
   * <p>IAM role ARNs. The caller must have <code>iam:PassRole</code> permission for every role supplied.</p>
   * @public
   */
  iamRoles?: string[] | undefined;
}

/**
 * <p>Pentest settings for an environment. Every member is optional. On <code>UpdateEnvironment</code>, an empty object removes the environment's pentest configuration, and each member that is set replaces the stored member while unset members keep their stored values. On <code>CreateEnvironment</code>, an empty object is rejected.</p>
 * @public
 */
export interface PentestConfigurationInput {
  /**
   * <p>AWS resource configurations.</p>
   * @public
   */
  awsResources?: PentestAwsResources | undefined;

  /**
   * <p>List of target domain IDs that can be used in pentests. Each ID names a target domain in the caller's account, with the ARN <code>arn:\{partition\}:continuum:\{region\}:\{account\}:pentest-target-domain/\{targetDomainId\}</code>.</p>
   * @public
   */
  targetDomainIds?: string[] | undefined;
}

/**
 * <p>The create Environment Configuration.</p>
 * @public
 */
export interface CreateEnvironmentConfiguration {
  /**
   * <p>The code Configuration.</p>
   * @public
   */
  codeConfiguration?: CreateCodeConfiguration | undefined;

  /**
   * <p>Configuration for pentesting. An empty object is rejected.</p>
   * @public
   */
  pentestConfiguration?: PentestConfigurationInput | undefined;
}

/**
 * Specifies the name and type-specific configuration of the new environment. Source and operating-policy settings belong to configuration.codeConfiguration. Pentest settings belong to configuration.pentestConfiguration.
 * @public
 */
export interface CreateEnvironmentInput {
  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The configuration.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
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
   * <p>The identifier of the environment.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the collector.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;
}

/**
 * <p>Pentest settings stored for an environment. Returned only when the environment has a pentest configuration.</p>
 * @public
 */
export interface PentestConfigurationDetails {
  /**
   * <p>AWS resource configurations.</p>
   * @public
   */
  awsResources?: PentestAwsResources | undefined;

  /**
   * <p>List of target domain IDs that can be used in pentests.</p>
   * @public
   */
  targetDomainIds?: string[] | undefined;

  /**
   * <p>The timestamp when the pentest configuration was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>The environment Configuration Details.</p>
 * @public
 */
export interface EnvironmentConfigurationDetails {
  /**
   * <p>The code Configuration.</p>
   * @public
   */
  codeConfiguration?: CodeConfigurationDetails | undefined;

  /**
   * <p>The environment's pentest configuration. Omitted when the environment has no pentest configuration.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * <p>The status Message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The status Updated At.</p>
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The configuration.</p>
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
   * <p>The identifier of the environment.</p>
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
   * <p>The associated Collectors.</p>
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
 * <p>The environment List Entry.</p>
 * @public
 */
export interface EnvironmentListEntry {
  /**
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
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
   * <p>The items.</p>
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
 * <p>The update Code Configuration.</p>
 * @public
 */
export interface UpdateCodeConfiguration {
  /**
   * <p>GA source configuration for code and customer-authored context.</p>
   * @public
   */
  sourceConfiguration?: EnvironmentSourceConfiguration | undefined;

  /**
   * <p>Environment-level operating policy.</p>
   * @public
   */
  environmentConfiguration?: EnvironmentConfiguration | undefined;
}

/**
 * <p>The update Environment Configuration.</p>
 * @public
 */
export interface UpdateEnvironmentConfiguration {
  /**
   * <p>The code Configuration.</p>
   * @public
   */
  codeConfiguration?: UpdateCodeConfiguration | undefined;

  /**
   * <p>Changes to the pentest configuration. Omission or null preserves it. An empty object, or an object whose members are all null, removes it. Each member that is set replaces the stored member; unset members keep their stored values.</p>
   * @public
   */
  pentestConfiguration?: PentestConfigurationInput | undefined;
}

/**
 * Specifies the mutable environment properties. Supply a name, a change under configuration.codeConfiguration, or configuration.pentestConfiguration. Its sourceConfiguration.s3Sources and sourceConfiguration.repositorySources replace the S3 source and repository selections. Its environmentConfiguration has patch semantics: omitted members preserve stored values, scanFrequency updates scan cadence, and network, patchCreationPolicy and focusMode replace the corresponding policies. A focusMode change applies only to findings created after it; findings created before it are unaffected.
 * @public
 */
export interface UpdateEnvironmentInput {
  /**
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The configuration.</p>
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
   * <p>The identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The current status of the resource.</p>
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * <p>The status Message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The status Updated At.</p>
   * @public
   */
  statusUpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The configuration.</p>
   * @public
   */
  configuration: EnvironmentConfigurationDetails | undefined;
}

/**
 * <p>Input for <code>GetPackageDecision</code>.</p>
 * @public
 */
export interface GetPackageDecisionRequest {
  /**
   * <p>The ID of the decision, as returned by CreatePackageDecision.</p>
   * @public
   */
  decisionId: string | undefined;
}

/**
 * <p>Output for <code>GetPackageDecision</code>.</p>
 * @public
 */
export interface GetPackageDecisionResponse {
  /**
   * <p>The ID of the decision.</p>
   * @public
   */
  decisionId: string | undefined;

  /**
   * <p>The time the package was evaluated. Policy exceptions are applied based on this time.</p>
   * @public
   */
  evaluatedAt: Date | undefined;

  /**
   * <p>The time the decision was recorded.</p>
   * @public
   */
  completedAt: Date | undefined;

  /**
   * <p>The package URL (purl) that was evaluated, as accepted by the service.</p>
   * @public
   */
  canonicalPurl: string | undefined;

  /**
   * <p>The result of policy evaluation: DENY when the malicious-package baseline or a deny rule matched and no policy exception suppressed it, otherwise ALLOW.</p>
   * @public
   */
  evaluatedAction: PackageAction | undefined;

  /**
   * <p>The action the caller was told to take. It differs from evaluatedAction only when enforcementMode is AUDIT.</p>
   * @public
   */
  enforcementAction: PackageAction | undefined;

  /**
   * <p>The strongest enforcement mode among matches that a policy exception didn't suppress: ENFORCE for the malicious-package baseline or an enforced rule, AUDIT for an audit-mode rule. NONE when there is no such match, including when policy exceptions suppressed every match.</p>
   * @public
   */
  enforcementMode: EnforcementMode | undefined;

  /**
   * <p>Why the decision was made.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The policy.</p>
   * @public
   */
  policy: string | undefined;

  /**
   * <p>The identifier of the revision.</p>
   * @public
   */
  revisionId: string | undefined;
}

/**
 * <p>Input for <code>GetSupplyChainManagedPolicy</code>.</p>
 * @public
 */
export interface GetSupplyChainManagedPolicyRequest {
  /**
   * <p>The ID of the service-managed policy. ListSupplyChainPolicies returns the IDs.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Output for <code>GetSupplyChainManagedPolicy</code>.</p>
 * @public
 */
export interface GetSupplyChainManagedPolicyResponse {
  /**
   * <p>The ID of the service-managed policy.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the service-managed policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The AWS service that manages the policy, as a service principal.</p>
   * @public
   */
  managedBy: string | undefined;

  /**
   * <p>The name, description, and rules of the policy.</p>
   * @public
   */
  policy: SupplyChainPolicy | undefined;
}

/**
 * <p>Input for <code>GetSupplyChainPolicy</code>.</p>
 * @public
 */
export interface GetSupplyChainPolicyRequest {
  /**
   * <p>The ID of the policy.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Output for <code>GetSupplyChainPolicy</code>.</p>
 * @public
 */
export interface GetSupplyChainPolicyResponse {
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
   * <p>The name, description, and rules of the policy.</p>
   * @public
   */
  policy: SupplyChainPolicy | undefined;

  /**
   * <p>The time the policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time the policy was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The tags on the policy.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Input for <code>GetSupplyChainPolicyException</code>.</p>
 * @public
 */
export interface GetSupplyChainPolicyExceptionRequest {
  /**
   * <p>The ID of the policy exception.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Output for <code>GetSupplyChainPolicyException</code>.</p>
 * @public
 */
export interface GetSupplyChainPolicyExceptionResponse {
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
   * <p>The definition of the policy exception.</p>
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
   * <p>The time the policy exception was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The tags on the policy exception.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Input for <code>GetVulnerability</code>.</p>
 * @public
 */
export interface GetVulnerabilityRequest {
  /**
   * <p>The vulnerability ID, such as CVE-2024-1234 or an ID from MandatoryBaselineEvidence.vulnerabilityIds.</p>
   * @public
   */
  vulnerabilityId: string | undefined;
}

/**
 * <p>Output for <code>GetVulnerability</code>.</p>
 * @public
 */
export interface GetVulnerabilityResponse {
  /**
   * <p>The vulnerability ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Whether Amazon Inspector classifies this vulnerability as malicious.</p>
   * @public
   */
  malicious?: boolean | undefined;

  /**
   * <p>Amazon Inspector's severity rating.</p>
   * @public
   */
  severity?: VulnerabilitySeverity | undefined;

  /**
   * <p>Amazon Inspector's analysis state.</p>
   * @public
   */
  analysisState?: VulnerabilityAnalysisState | undefined;

  /**
   * <p>A description of the vulnerability.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The CWE numbers of the weaknesses behind the vulnerability.</p>
   * @public
   */
  cwes?: number[] | undefined;

  /**
   * <p>URLs of advisories that describe the vulnerability.</p>
   * @public
   */
  advisoryUrls?: string[] | undefined;
}

/**
 * <p>Write-only OAuth credentials used to authorize a GitHub.com integration. Not stored or returned after creation.</p>
 * @public
 */
export interface GitHubAuthorizationConfiguration {
  /**
   * <p>OAuth authorization code returned by GitHub after the user authorizes the application.</p>
   * @public
   */
  authorizationCode: string | undefined;

  /**
   * <p>Opaque <code>state</code> echoed back by GitHub in its OAuth callback. Must match the state that StartIntegrationAuthorization returned to the same AWS account; the authorization request must have sent that call's codeChallenge. The state can be redeemed once.</p>
   * @public
   */
  state: string | undefined;

  /**
   * <p>Optional redirect URL used to obtain the authorization code. Must match one of the redirect URLs registered on the GitHub App. If omitted, the App's default redirect URL is used. Not stored or returned.</p>
   * @public
   */
  redirectUrl?: string | undefined;
}

/**
 * <p>Configuration for a GitHub.com integration using the OAuth authorization code flow.</p>
 * @public
 */
export interface GitHubConfiguration {
  /**
   * <p>OAuth authorization used to establish the integration. Required on create; not returned on read operations.</p>
   * @public
   */
  authorization?: GitHubAuthorizationConfiguration | undefined;

  /**
   * <p>Optional name of the GitHub organization to associate with the integration. If omitted, the integration is associated with the authenticated user's personal account.</p>
   * @public
   */
  organizationName?: string | undefined;
}

/**
 * <p>Configuration for a GitLab integration using a pasted access token.</p>
 * @public
 */
export interface GitLabConfiguration {
  /**
   * <p>HTTPS base URL of the GitLab instance (gitlab.com or self-managed).</p>
   * @public
   */
  instanceUrl: string | undefined;

  /**
   * <p>Whether the integration targets a group or a single project.</p>
   * @public
   */
  targetType: GitLabTargetType | undefined;

  /**
   * <p>Group or project path the integration targets.</p>
   * @public
   */
  targetPath: string | undefined;

  /**
   * <p>GitLab access token. Write-only; not stored or returned after creation.</p>
   * @public
   */
  accessToken: string | undefined;
}

/**
 * <p>Configuration for a customer-managed S3 integration.</p>
 * @public
 */
export interface S3Configuration {
  /**
   * <p>The bucket.</p>
   * @public
   */
  bucket: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the role.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The identifier of the external.</p>
   * @public
   */
  externalId: string | undefined;
}

/**
 * <p>Provider-specific configuration for a Continuum integration. Exactly one member is set.</p>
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
   * <p>Configuration for a GitHub.com integration using the OAuth authorization code flow.</p>
   * @public
   */
  export interface GithubMember {
    github: GitHubConfiguration;
    gitlab?: never;
    s3?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for a GitLab integration using a pasted access token.</p>
   * @public
   */
  export interface GitlabMember {
    github?: never;
    gitlab: GitLabConfiguration;
    s3?: never;
    $unknown?: never;
  }

  /**
   * <p>Configuration for a customer-managed S3 integration.</p>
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
 * <p>Specifies the provider configuration and name for the new integration.</p>
 * @public
 */
export interface CreateIntegrationInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Provider-specific configuration. Exactly one union member is set.</p>
   * @public
   */
  providerConfiguration: ProviderConfiguration | undefined;

  /**
   * <p>Identifies a customer managed KMS key. On create, accepts a key ID, key ARN, alias name, or alias ARN. On read, the service returns the resolved key ARN.</p>
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * <p>The tags on a resource, as a map of tag keys to tag values. A resource carries at most 50 tags of your own, plus up to 3 <code>aws:cloudformation:</code> tags when a CloudFormation stack creates it.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Contains the original identifier, ARN, and creation time of the new or replayed integration. A replay can refer to an integration that has since been deleted.</p>
 * @public
 */
export interface CreateIntegrationOutput {
  /**
   * <p>Unique identifier of a Continuum integration.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>ARN of a Continuum integration, of the form <code>arn:\{partition\}:continuum:\{region\}:\{account\}:integrations/\{integrationId\}</code>.</p>
   * @public
   */
  integrationArn: string | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Identifies a customer managed KMS key. On create, accepts a key ID, key ARN, alias name, or alias ARN. On read, the service returns the resolved key ARN.</p>
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * <p>The tags on a resource, as a map of tag keys to tag values. A resource carries at most 50 tags of your own, plus up to 3 <code>aws:cloudformation:</code> tags when a CloudFormation stack creates it.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Specifies the integration to delete.</p>
 * @public
 */
export interface DeleteIntegrationInput {
  /**
   * <p>The identifier of the integration.</p>
   * @public
   */
  integrationId: string | undefined;
}

/**
 * <p>Specifies the integration to retrieve.</p>
 * @public
 */
export interface GetIntegrationInput {
  /**
   * <p>The identifier of the integration.</p>
   * @public
   */
  integrationId: string | undefined;
}

/**
 * <p>Details for a GitHub.com integration.</p>
 * @public
 */
export interface GitHubDetails {
  /**
   * <p>The name of the GitHub organization associated with the integration.</p>
   * @public
   */
  organizationName?: string | undefined;
}

/**
 * <p>Details for a GitLab integration.</p>
 * @public
 */
export interface GitLabDetails {
  /**
   * <p>The HTTPS base URL of the GitLab instance.</p>
   * @public
   */
  instanceUrl: string | undefined;

  /**
   * <p>Whether the integration targets a group or a single project.</p>
   * @public
   */
  targetType: GitLabTargetType | undefined;

  /**
   * <p>The group or project path the integration targets.</p>
   * @public
   */
  targetPath: string | undefined;

  /**
   * <p>How the integration's access token is rotated. AUTOMATIC only when the pasted token had the self-rotate scope and rotation was opted in at installation time.</p>
   * @public
   */
  tokenRotation: GitLabTokenRotation | undefined;

  /**
   * <p>The expiry of the stored access token, for non-rotating tokens only. A rotated token's original expiry is stale, so this is omitted when tokenRotation is AUTOMATIC.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * <p>Public details for a customer-managed S3 integration. The sensitive external ID is intentionally omitted.</p>
 * @public
 */
export interface S3Details {
  /**
   * <p>The bucket.</p>
   * @public
   */
  bucket: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the role.</p>
   * @public
   */
  roleArn: string | undefined;
}

/**
 * <p>Provider-specific details for an integration. Only one member will be present.</p>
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
   * <p>Details for a GitHub.com integration.</p>
   * @public
   */
  export interface GithubMember {
    github: GitHubDetails;
    gitlab?: never;
    s3?: never;
    $unknown?: never;
  }

  /**
   * <p>Details for a GitLab integration.</p>
   * @public
   */
  export interface GitlabMember {
    github?: never;
    gitlab: GitLabDetails;
    s3?: never;
    $unknown?: never;
  }

  /**
   * <p>Public details for a customer-managed S3 integration. The sensitive external ID is intentionally omitted.</p>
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
 * <p>Contains metadata for the requested integration.</p>
 * @public
 */
export interface GetIntegrationOutput {
  /**
   * <p>The identifier of the integration.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the integration.</p>
   * @public
   */
  integrationArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The immutable provider type for the integration.</p>
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * <p>Provider-specific details for an integration. Only one member will be present.</p>
   * @public
   */
  providerDetails: ProviderDetails | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Identifies a customer managed KMS key. On create, accepts a key ID, key ARN, alias name, or alias ARN. On read, the service returns the resolved key ARN.</p>
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * <p>The tags on a resource, as a map of tag keys to tag values. A resource carries at most 50 tags of your own, plus up to 3 <code>aws:cloudformation:</code> tags when a CloudFormation stack creates it.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Specifies pagination parameters for listing integrations.</p>
 * @public
 */
export interface ListIntegrationsInput {
  /**
   * <p>The maximum number of results to return in a single call. Must be between 1 and 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A pagination token returned by a previous call, used to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of an integration returned in list responses.</p>
 * @public
 */
export interface IntegrationSummary {
  /**
   * <p>The identifier of the integration.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the integration.</p>
   * @public
   */
  integrationArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The immutable provider type for the integration.</p>
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * <p>Provider-specific details for an integration. Only one member will be present.</p>
   * @public
   */
  providerDetails: ProviderDetails | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>ARN of the customer managed KMS key, if the integration was created with one.</p>
   * @public
   */
  kmsKeyId?: string | undefined;
}

/**
 * <p>Contains the list of integration summaries and an optional pagination token.</p>
 * @public
 */
export interface ListIntegrationsOutput {
  /**
   * <p>The items.</p>
   * @public
   */
  items: IntegrationSummary[] | undefined;

  /**
   * <p>A pagination token returned by a previous call, used to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Replacement credentials for a customer-managed S3 integration. The bucket cannot be changed.</p>
 * @public
 */
export interface UpdateS3Configuration {
  /**
   * <p>The Amazon Resource Name (ARN) of the role.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The identifier of the external.</p>
   * @public
   */
  externalId?: string | undefined;
}

/**
 * <p>The update Provider Configuration.</p>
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
   * <p>Replacement credentials for a customer-managed S3 integration. The bucket cannot be changed.</p>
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
 * <p>Specifies the S3 integration and the credentials to validate and save.</p>
 * @public
 */
export interface UpdateIntegrationInput {
  /**
   * <p>The identifier of the integration.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>Provider-specific changes to apply. The union member must match the integration's provider type, and only S3 integrations can be updated.</p>
   * @public
   */
  providerConfiguration: UpdateProviderConfiguration | undefined;
}

/**
 * <p>Contains the current state of the updated S3 integration. The sensitive external ID is omitted.</p>
 * @public
 */
export interface UpdateIntegrationOutput {
  /**
   * <p>Unique identifier of a Continuum integration.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>ARN of a Continuum integration, of the form <code>arn:\{partition\}:continuum:\{region\}:\{account\}:integrations/\{integrationId\}</code>.</p>
   * @public
   */
  integrationArn: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The immutable provider type for the integration.</p>
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * <p>Provider-specific details for an integration. Only one member will be present.</p>
   * @public
   */
  providerDetails: ProviderDetails | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Input for <code>ListDecisionEvidence</code>.</p>
 * @public
 */
export interface ListDecisionEvidenceRequest {
  /**
   * <p>The ID of the decision, as returned by CreatePackageDecision.</p>
   * @public
   */
  decisionId: string | undefined;

  /**
   * <p>The maximum number of evidence items to return, from 1 to 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token returned by a previous call, to get the next page of evidence.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Evidence that the service-managed malicious-package baseline matched the package.</p>
 * @public
 */
export interface MandatoryBaselineEvidence {
  /**
   * <p>The ARN of the service-managed policy that matched.</p>
   * @public
   */
  baselineArn: string | undefined;

  /**
   * <p>The vulnerability IDs that Amazon Inspector associated with the package at evaluation time, returned unchanged. The list doesn't say which ID caused the malicious verdict. Pass any of them to GetVulnerability.</p>
   * @public
   */
  vulnerabilityIds?: string[] | undefined;
}

/**
 * <p>Evidence that a policy exception applied to the decision.</p>
 * @public
 */
export interface PolicyExceptionEvidence {
  /**
   * <p>The ARN of the policy exception.</p>
   * @public
   */
  exceptionArn: string | undefined;

  /**
   * <p>The ARN of the policy that the exception applies to.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The IDs of the rules that the exception suppressed.</p>
   * @public
   */
  ruleIds: string[] | undefined;
}

/**
 * <p>Evidence that a rule in one of your policies matched the package.</p>
 * @public
 */
export interface PolicyRuleMatchEvidence {
  /**
   * <p>The ARN of the policy.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The ID of the rule that matched.</p>
   * @public
   */
  ruleId: string | undefined;

  /**
   * <p>The enforcement mode of the rule.</p>
   * @public
   */
  enforcementMode: EnforcementMode | undefined;
}

/**
 * <p>One item of evidence recorded for a decision. Exactly one member is set.</p>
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
   * <p>The service-managed malicious-package baseline matched the package.</p>
   * @public
   */
  export interface MandatoryBaselineMember {
    mandatoryBaseline: MandatoryBaselineEvidence;
    policyRuleMatch?: never;
    policyException?: never;
    $unknown?: never;
  }

  /**
   * <p>A rule in one of your policies matched the package.</p>
   * @public
   */
  export interface PolicyRuleMatchMember {
    mandatoryBaseline?: never;
    policyRuleMatch: PolicyRuleMatchEvidence;
    policyException?: never;
    $unknown?: never;
  }

  /**
   * <p>A policy exception suppressed one or more matching rules.</p>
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
 * <p>Output for <code>ListDecisionEvidence</code>.</p>
 * @public
 */
export interface ListDecisionEvidenceResponse {
  /**
   * <p>The evidence recorded for the decision.</p>
   * @public
   */
  evidence: DecisionEvidence[] | undefined;

  /**
   * <p>The token to pass in the next call to get the next page of evidence. Absent when there is no more evidence.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for <code>ListPackageDecisions</code>.</p>
 * @public
 */
export interface ListPackageDecisionsRequest {
  /**
   * <p>Only return decisions completed at or after this time.</p>
   * @public
   */
  completedAfter?: Date | undefined;

  /**
   * <p>Only return decisions completed before this time.</p>
   * @public
   */
  completedBefore?: Date | undefined;

  /**
   * <p>The maximum number of decisions to return, from 1 to 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token returned by a previous call, to get the next page of decisions.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A package decision returned by ListPackageDecisions.</p>
 * @public
 */
export interface PackageDecisionSummary {
  /**
   * <p>The ID of the decision.</p>
   * @public
   */
  decisionId: string | undefined;

  /**
   * <p>The time the package was evaluated. Policy exceptions are applied based on this time.</p>
   * @public
   */
  evaluatedAt: Date | undefined;

  /**
   * <p>The time the decision was recorded.</p>
   * @public
   */
  completedAt: Date | undefined;

  /**
   * <p>The package URL (purl) that was evaluated, as accepted by the service.</p>
   * @public
   */
  canonicalPurl: string | undefined;

  /**
   * <p>The result of policy evaluation: DENY when the malicious-package baseline or a deny rule matched and no policy exception suppressed it, otherwise ALLOW.</p>
   * @public
   */
  evaluatedAction: PackageAction | undefined;

  /**
   * <p>The action the caller was told to take. It differs from evaluatedAction only when enforcementMode is AUDIT.</p>
   * @public
   */
  enforcementAction: PackageAction | undefined;

  /**
   * <p>The strongest enforcement mode among matches that a policy exception didn't suppress: ENFORCE for the malicious-package baseline or an enforced rule, AUDIT for an audit-mode rule. NONE when there is no such match, including when policy exceptions suppressed every match.</p>
   * @public
   */
  enforcementMode: EnforcementMode | undefined;

  /**
   * <p>Why the decision was made.</p>
   * @public
   */
  reason: DecisionReason | undefined;
}

/**
 * <p>Output for <code>ListPackageDecisions</code>.</p>
 * @public
 */
export interface ListPackageDecisionsResponse {
  /**
   * <p>The decisions, newest first.</p>
   * @public
   */
  decisions: PackageDecisionSummary[] | undefined;

  /**
   * <p>The token to pass in the next call to get the next page of decisions. Absent when there are no more decisions.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for the ListPentestActorMessages operation.</p>
 * @public
 */
export interface ListPentestActorMessagesInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>ID of the pentest the actor belongs to.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>Identifier of the actor whose messages to list (case-insensitive).</p>
   * @public
   */
  actorIdentifier: string | undefined;

  /**
   * <p>Maximum number of messages to return in a single request.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>An MFA message received for an actor on a delivery channel.</p>
 * @public
 */
export interface PentestActorMessage {
  /**
   * <p>Address the message was sent from: an email address, or an E.164 phone number for SMS.</p>
   * @public
   */
  sender?: string | undefined;

  /**
   * <p>Subject line of the message; present for email, absent for channels without a subject.</p>
   * @public
   */
  subject?: string | undefined;

  /**
   * <p>Plain-text body of the message, containing the MFA code or verification link.</p>
   * @public
   */
  body?: string | undefined;

  /**
   * <p>Time the message was received.</p>
   * @public
   */
  receivedAt?: Date | undefined;
}

/**
 * <p>Output for the ListPentestActorMessages operation.</p>
 * @public
 */
export interface ListPentestActorMessagesOutput {
  /**
   * <p>Messages received for the actor, most recent first.</p>
   * @public
   */
  messages?: PentestActorMessage[] | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for ListPentestDiscoveredEndpoints operation.</p>
 * @public
 */
export interface ListPentestDiscoveredEndpointsInput {
  /**
   * <p>Maximum number of discovered endpoints to return in a single request (default: 50).</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Identifier of the pentest job ID for which to retrieve discovered endpoints.</p>
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Optional URI prefix filter to narrow down results.</p>
   * @public
   */
  prefix?: string | undefined;

  /**
   * <p>Token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Represents a discovered endpoint during pentest execution.</p>
 * @public
 */
export interface PentestDiscoveredEndpoint {
  /**
   * <p>The URI of the discovered endpoint.</p>
   * @public
   */
  uri: string | undefined;

  /**
   * <p>Identifier of the pentest job that discovered this endpoint.</p>
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * <p>Identifier of the task that discovered this endpoint.</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Optional evidence or additional information about the endpoint.</p>
   * @public
   */
  evidence?: string | undefined;

  /**
   * <p>Operation or action associated with the endpoint.</p>
   * @public
   */
  operation?: string | undefined;

  /**
   * <p>Additional description of the endpoint.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * <p>Output for the ListPentestDiscoveredEndpoints operation.</p>
 * @public
 */
export interface ListPentestDiscoveredEndpointsOutput {
  /**
   * <p>List of discovered endpoints for the pentest job.</p>
   * @public
   */
  discoveredEndpoints?: PentestDiscoveredEndpoint[] | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for ListPentestFindings operation with filtering support.</p>
 * @public
 */
export interface ListPentestFindingsInput {
  /**
   * <p>Maximum number of findings to return in a single request (default: 50).</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Identifier of the pentest job to list findings for.</p>
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Filter findings by risk level.</p>
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * <p>Filter findings by status.</p>
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * <p>Filter findings by confidence level.</p>
   * @public
   */
  confidence?: PentestConfidenceLevel | undefined;

  /**
   * <p>Filter findings by name (case-insensitive substring search).</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Filter findings by risk type.</p>
   * @public
   */
  riskType?: string | undefined;
}

/**
 * <p>Summary information for a security finding.</p>
 * @public
 */
export interface PentestFindingSummary {
  /**
   * <p>Unique identifier for the finding.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>ID of the Continuum Environment the finding is in.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Identifier of the parent penetration test.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Identifier of the pentest job ID.</p>
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * <p>Name or title of the finding.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Current status of the finding.</p>
   * @public
   */
  status?: PentestFindingStatus | undefined;

  /**
   * <p>Type of security risk identified.</p>
   * @public
   */
  riskType?: string | undefined;

  /**
   * <p>Severity level of the identified risk.</p>
   * @public
   */
  riskLevel?: PentestRiskLevel | undefined;

  /**
   * <p>Confidence level of the finding.</p>
   * @public
   */
  confidence?: PentestConfidenceLevel | undefined;

  /**
   * <p>Timestamp when the finding was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the finding was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Sandbox validation status of the finding.</p>
   * @public
   */
  validationStatus?: PentestFindingValidationStatus | undefined;
}

/**
 * <p>Output for the ListPentestFindings operation.</p>
 * @public
 */
export interface ListPentestFindingsOutput {
  /**
   * <p>List of finding summaries matching the filter criteria.</p>
   * @public
   */
  findingsSummaries?: PentestFindingSummary[] | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Specifies the Environment whose integrated resources to list, and optional filters by integration and resource type.</p>
 * @public
 */
export interface ListPentestIntegratedResourcesInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Filter integrated resources by a specific integration.</p>
   * @public
   */
  integrationId?: string | undefined;

  /**
   * <p>Filter integrated resources by resource type.</p>
   * @public
   */
  resourceType?: PentestResourceType | undefined;

  /**
   * <p>A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request. For subsequent calls, use the nextToken value returned from the previous request.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single call.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Capabilities for GitHub repositories.</p>
 * @public
 */
export interface PentestGitHubResourceCapabilities {
  /**
   * <p>Create pull requests with automated fixes.</p>
   * @public
   */
  remediateCode?: boolean | undefined;
}

/**
 * <p>Capabilities for GitLab repositories.</p>
 * @public
 */
export interface PentestGitLabResourceCapabilities {
  /**
   * <p>Create merge requests with automated fixes.</p>
   * @public
   */
  remediateCode?: boolean | undefined;
}

/**
 * <p>Provider-specific capabilities for integrated resources.</p>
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
   * <p>The capabilities of a GitHub repository.</p>
   * @public
   */
  export interface GithubMember {
    github: PentestGitHubResourceCapabilities;
    gitlab?: never;
    $unknown?: never;
  }

  /**
   * <p>The capabilities of a GitLab project.</p>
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
 * <p>Metadata about an integrated GitHub repository.</p>
 * @public
 */
export interface PentestGitHubRepositoryMetadata {
  /**
   * <p>Name of the resource, such as the repository name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * Unique resource identifier from the vendor
   * @public
   */
  providerResourceId: string | undefined;

  /**
   * <p>Owner of the repository.</p>
   * @public
   */
  owner: string | undefined;

  /**
   * <p>Reference branch e.g. main.</p>
   * @public
   */
  reference?: string | undefined;

  /**
   * <p>Base URL of the self-hosted GitHub Enterprise Server instance hosting this repository. Absent for GitHub.com.</p>
   * @public
   */
  instanceUrl?: string | undefined;

  /**
   * <p>Access / Visibility Type of the integrated resource.</p>
   * @public
   */
  accessType?: PentestRepositoryAccessType | undefined;
}

/**
 * <p>Metadata about an integrated GitLab project.</p>
 * @public
 */
export interface PentestGitLabRepositoryMetadata {
  /**
   * <p>Name of the resource, such as the project name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * Unique resource identifier from the vendor
   * @public
   */
  providerResourceId: string | undefined;

  /**
   * <p>Namespace (group or user path) that owns the project.</p>
   * @public
   */
  namespace: string | undefined;

  /**
   * <p>Reference branch e.g. main.</p>
   * @public
   */
  reference?: string | undefined;

  /**
   * <p>Base URL of the self-managed GitLab instance hosting this project. Absent for GitLab.com.</p>
   * @public
   */
  instanceUrl?: string | undefined;

  /**
   * <p>Access / Visibility Type of the integrated resource.</p>
   * @public
   */
  accessType?: PentestRepositoryAccessType | undefined;
}

/**
 * <p>Provider-specific metadata about an integrated resource. Exactly one member is set.</p>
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
   * <p>The GitHub repository metadata.</p>
   * @public
   */
  export interface GithubRepositoryMember {
    githubRepository: PentestGitHubRepositoryMetadata;
    gitlabRepository?: never;
    $unknown?: never;
  }

  /**
   * <p>The GitLab repository metadata.</p>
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
 * <p>Summary information about an integrated resource.</p>
 * @public
 */
export interface PentestIntegratedResourceSummary {
  /**
   * <p>The unique identifier of the integration that provides access to the resource.</p>
   * @public
   */
  integrationId: string | undefined;

  /**
   * <p>The metadata for the integrated resource.</p>
   * @public
   */
  resource: PentestIntegratedResourceMetadata | undefined;

  /**
   * <p>The capabilities enabled for the integrated resource.</p>
   * @public
   */
  capabilities?: PentestProviderResourceCapabilities | undefined;
}

/**
 * <p>Contains a page of integrated resource summaries.</p>
 * @public
 */
export interface ListPentestIntegratedResourcesOutput {
  /**
   * <p>The list of integrated resource summaries.</p>
   * @public
   */
  integratedResourceSummaries: PentestIntegratedResourceSummary[] | undefined;

  /**
   * <p>A token to use to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for ListPentestJobs operation.</p>
 * @public
 */
export interface ListPentestJobsInput {
  /**
   * <p>Maximum number of pentest jobs to return in a single request.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Identifier of the pentest for which to retrieve associated jobs.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Optional filter that returns only pentest jobs of the given type.</p>
   * @public
   */
  jobType?: PentestJobType | undefined;
}

/**
 * <p>Summary information for a pentest job.</p>
 * @public
 */
export interface PentestJobSummary {
  /**
   * <p>Unique identifier of the pentest job.</p>
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * <p>Identifier of the parent penetration test.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>Title or name of the penetration test.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Current status of the pentest job.</p>
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * <p>Timestamp when the pentest job was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the pentest job was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Type of pentest job execution.</p>
   * @public
   */
  jobType?: PentestJobType | undefined;
}

/**
 * <p>Output for the ListPentestJobs operation.</p>
 * @public
 */
export interface ListPentestJobsOutput {
  /**
   * <p>List of pentest job summaries associated with the pentest.</p>
   * @public
   */
  pentestJobSummaries?: PentestJobSummary[] | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for listing tasks associated with a specific pentest job.</p>
 * @public
 */
export interface ListPentestJobTasksInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Maximum number of tasks to return in a single request.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Identifier of the pentest job whose tasks to list.</p>
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * <p>Filter tasks by step name.</p>
   * @public
   */
  stepName?: PentestStepName | undefined;

  /**
   * <p>Filter tasks by category name.</p>
   * @public
   */
  categoryName?: string | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary information for a security testing task.</p>
 * @public
 */
export interface PentestTaskSummary {
  /**
   * <p>Unique identifier for the task.</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>Identifier of the parent penetration test.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Identifier of the pentest job that ran this task.</p>
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId?: string | undefined;

  /**
   * <p>Title or name of the task.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Type of security risk this task is designed to test.</p>
   * @public
   */
  riskType?: PentestRiskType | undefined;

  /**
   * <p>Current status of the task execution.</p>
   * @public
   */
  executionStatus?: PentestTaskExecutionStatus | undefined;

  /**
   * <p>Timestamp when the task was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the task was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Active work hours for the task.</p>
   * @public
   */
  taskHours?: number | undefined;
}

/**
 * <p>Output for the ListPentestJobTasks operation.</p>
 * @public
 */
export interface ListPentestJobTasksOutput {
  /**
   * <p>List of task summaries associated with the specified pentest job.</p>
   * @public
   */
  taskSummaries?: PentestTaskSummary[] | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for listing pentests with optional filtering.</p>
 * @public
 */
export interface ListPentestsInput {
  /**
   * <p>Maximum number of pentests to return in a single request.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;
}

/**
 * <p>Summary information for a penetration test.</p>
 * @public
 */
export interface PentestSummary {
  /**
   * <p>Unique identifier for the pentest.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>ID of the Continuum Environment the pentest is in.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Title or name of the penetration test.</p>
   * @public
   */
  title: string | undefined;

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
}

/**
 * <p>Output for the ListPentests operation.</p>
 * @public
 */
export interface ListPentestsOutput {
  /**
   * <p>The list of pentest summaries.</p>
   * @public
   */
  pentestSummaries?: PentestSummary[] | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for listing pentest threat model runs.</p>
 * @public
 */
export interface ListPentestThreatModelRunsInput {
  /**
   * <p>Identifier of the parent pentest whose threat model runs to list.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The maximum number of results to return in a single call.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request. For subsequent calls, use the nextToken value returned from the previous request.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary information about a pentest threat model run.</p>
 * @public
 */
export interface PentestThreatModelRunSummary {
  /**
   * <p>The unique identifier of the pentest threat model run.</p>
   * @public
   */
  pentestThreatModelRunId: string | undefined;

  /**
   * <p>The unique identifier of the pentest that the threat model run belongs to.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>ID of the Continuum Environment the threat model run is in.</p>
   * @public
   */
  environmentId?: string | undefined;

  /**
   * <p>The title of the pentest threat model run.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The status of the pentest threat model run.</p>
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * <p>The date and time the pentest threat model run was created, in UTC format.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time the pentest threat model run was last updated, in UTC format.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Output for listing pentest threat model runs.</p>
 * @public
 */
export interface ListPentestThreatModelRunsOutput {
  /**
   * <p>The list of pentest threat model run summaries.</p>
   * @public
   */
  pentestThreatModelRunSummaries: PentestThreatModelRunSummary[] | undefined;

  /**
   * <p>A token to use to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for listing threats.</p>
 * @public
 */
export interface ListPentestThreatsInput {
  /**
   * <p>Identifier of the pentest threat model run.</p>
   * @public
   */
  pentestThreatModelRunId: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Pagination token.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Maximum number of threats to return.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Summary information about a threat.</p>
 * @public
 */
export interface PentestThreatSummary {
  /**
   * <p>The unique identifier of the threat.</p>
   * @public
   */
  threatId?: string | undefined;

  /**
   * <p>The unique identifier of the pentest threat model run that produced the threat.</p>
   * @public
   */
  pentestThreatModelRunId?: string | undefined;

  /**
   * <p>A short title summarizing the threat.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The natural-language threat statement.</p>
   * @public
   */
  statement?: string | undefined;

  /**
   * <p>The severity of the threat.</p>
   * @public
   */
  severity?: PentestThreatSeverity | undefined;

  /**
   * <p>The status of the threat.</p>
   * @public
   */
  status?: PentestThreatStatus | undefined;

  /**
   * <p>The STRIDE categories applicable to this threat.</p>
   * @public
   */
  stride?: StrideCategory[] | undefined;

  /**
   * <p>Whether a customer or the service created the threat.</p>
   * @public
   */
  createdBy?: PentestThreatActor | undefined;

  /**
   * <p>The date and time the threat was created, in UTC format.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time the threat was last updated, in UTC format.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Output for listing threats.</p>
 * @public
 */
export interface ListPentestThreatsOutput {
  /**
   * <p>The list of threat summaries.</p>
   * @public
   */
  threats: PentestThreatSummary[] | undefined;

  /**
   * <p>A token to use to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for <code>ListSupplyChainPolicies</code>.</p>
 * @public
 */
export interface ListSupplyChainPoliciesRequest {
  /**
   * <p>Filters the response by policy ownership. When omitted, both customer-managed and service-managed policies are returned.</p>
   * @public
   */
  policyType?: SupplyChainPolicyType | undefined;

  /**
   * <p>The maximum number of policies to return, from 1 to 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token returned by a previous call, to get the next page of policies.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Metadata for a read-only policy managed by an AWS service.</p>
 * @public
 */
export interface ManagedPolicySummary {
  /**
   * <p>The ID of the service-managed policy.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Identifies this entry as a service-managed policy.</p>
   * @public
   */
  policyType: SupplyChainPolicyType | undefined;

  /**
   * <p>The ARN of the service-managed policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The AWS service that manages the policy, as a service principal.</p>
   * @public
   */
  managedBy: string | undefined;

  /**
   * <p>The display name of the policy.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * <p>Metadata returned by ListSupplyChainPolicies. Use GetSupplyChainPolicy to retrieve rules and description.</p>
 * @public
 */
export interface PolicySummary {
  /**
   * <p>The ID of the policy.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Identifies this entry as a customer-managed policy.</p>
   * @public
   */
  policyType: SupplyChainPolicyType | undefined;

  /**
   * <p>The ARN of the policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The display name of the policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The time the policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time the policy was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>One customer-owned or service-managed policy returned by the list operation.</p>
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
   * <p>A customer-managed policy.</p>
   * @public
   */
  export interface PolicyMember {
    policy: PolicySummary;
    managedPolicy?: never;
    $unknown?: never;
  }

  /**
   * <p>A service-managed policy.</p>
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
 * <p>Output for <code>ListSupplyChainPolicies</code>.</p>
 * @public
 */
export interface ListSupplyChainPoliciesResponse {
  /**
   * <p>The policies, one entry per policy.</p>
   * @public
   */
  policies: PolicyListEntry[] | undefined;

  /**
   * <p>The token to pass in the next call to get the next page of policies. Absent when there are no more policies.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for <code>ListSupplyChainPolicyExceptions</code>.</p>
 * @public
 */
export interface ListSupplyChainPolicyExceptionsRequest {
  /**
   * <p>The maximum number of policy exceptions to return, from 1 to 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token returned by a previous call, to get the next page of policy exceptions.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Metadata returned by ListSupplyChainPolicyExceptions. Use GetSupplyChainPolicyException to retrieve package scope and justification.</p>
 * @public
 */
export interface PolicyExceptionSummary {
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
   * <p>The display name of the policy exception.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of the policy that the exception applies to.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The IDs of the rules that the exception suppresses.</p>
   * @public
   */
  ruleIds: string[] | undefined;

  /**
   * <p>Computed from expiresAt at read time.</p>
   * @public
   */
  status: ExceptionStatus | undefined;

  /**
   * <p>The time the policy exception expires.</p>
   * @public
   */
  expiresAt: Date | undefined;

  /**
   * <p>The time the policy exception was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time the policy exception was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Output for <code>ListSupplyChainPolicyExceptions</code>.</p>
 * @public
 */
export interface ListSupplyChainPolicyExceptionsResponse {
  /**
   * <p>The policy exceptions.</p>
   * @public
   */
  exceptions: PolicyExceptionSummary[] | undefined;

  /**
   * <p>The token to pass in the next call to get the next page of policy exceptions. Absent when there are no more policy exceptions.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * <p>The ARN of the resource whose tags to return.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * <p>The tags on the resource, as a map of tag keys to tag values.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Input for listing target domains.</p>
 * @public
 */
export interface ListTargetDomainsInput {
  /**
   * <p>Token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Maximum number of target domains to return.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Summary information for a target domain.</p>
 * @public
 */
export interface TargetDomainSummary {
  /**
   * <p>Unique identifier of the target domain.</p>
   * @public
   */
  targetDomainId: string | undefined;

  /**
   * <p>Name of the registered target domain.</p>
   * @public
   */
  domainName: string | undefined;

  /**
   * <p>Current verification status of the registered target domain.</p>
   * @public
   */
  verificationStatus?: TargetDomainStatus | undefined;
}

/**
 * <p>Output for the ListTargetDomains operation.</p>
 * @public
 */
export interface ListTargetDomainsOutput {
  /**
   * <p>List of target domain summaries.</p>
   * @public
   */
  targetDomainSummaries?: TargetDomainSummary[] | undefined;

  /**
   * <p>Token for next page of results.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The resource policy document to attach.</p> <p>The following example policy allows the specified AWS account (the environment account) to call <code>continuum:GetCollectorDataAccessAuthorization</code> on the collector identified by the resource ARN. This authorizes cross-account collector data access.</p>
   * @public
   */
  policy?: string | undefined;

  /**
   * <p>The identifier of the expected Revision.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The policy.</p>
   * @public
   */
  policy: string | undefined;

  /**
   * <p>The identifier of the revision.</p>
   * @public
   */
  revisionId: string | undefined;
}

/**
 * <p>Specifies the provider to authorize and, optionally, the name the new integration will use.</p>
 * @public
 */
export interface StartIntegrationAuthorizationInput {
  /**
   * <p>Provider to authorize.</p>
   * @public
   */
  providerType: IntegrationAuthorizationProviderType | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  name?: string | undefined;
}

/**
 * <p>Contains the values to send to the provider's authorization endpoint.</p>
 * @public
 */
export interface StartIntegrationAuthorizationOutput {
  /**
   * <p>An opaque OAuth <code>state</code> value that binds the authorization callback to the request that started it.</p>
   * @public
   */
  state: string | undefined;

  /**
   * <p>PKCE code challenge to send as the OAuth <code>code_challenge</code> parameter.</p>
   * @public
   */
  codeChallenge: string | undefined;

  /**
   * <p>The code Challenge Method.</p>
   * @public
   */
  codeChallengeMethod: OAuthCodeChallengeMethod | undefined;

  /**
   * <p>Time after which CreateIntegration no longer accepts this authorization. Uses the same date-time wire format as every other Continuum integration timestamp.</p>
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * <p>Input for the StartPentestCodeRemediation operation.</p>
 * @public
 */
export interface StartPentestCodeRemediationInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Identifier of the pentest job to start code remediation for.</p>
   * @public
   */
  pentestJobId: string | undefined;

  /**
   * <p>Identifiers of the findings to start code remediation for.</p>
   * @public
   */
  findingIds: string[] | undefined;
}

/**
 * <p>Output for the StartPentestCodeRemediation operation.</p>
 * @public
 */
export interface StartPentestCodeRemediationOutput {}

/**
 * <p>Input for starting the execution of a pentest.</p>
 * @public
 */
export interface StartPentestJobInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Identifier of the pentest to execute.</p>
   * @public
   */
  pentestId: string | undefined;

  /**
   * <p>Type of job execution. Defaults to FULL if not specified.</p>
   * @public
   */
  jobType?: PentestJobType | undefined;

  /**
   * <p>List of finding IDs to revalidate. Required when jobType is REVALIDATION.</p>
   * @public
   */
  selectedFindingIds?: string[] | undefined;
}

/**
 * <p>Output for the StartPentestJob operation.</p>
 * @public
 */
export interface StartPentestJobOutput {
  /**
   * <p>Title of the pentest job.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Current status of the pentest job.</p>
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * <p>Timestamp when the pentest job was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the pentest job was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Unique identifier of the pentest.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>Unique identifier of the pentest job.</p>
   * @public
   */
  pentestJobId?: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId?: string | undefined;
}

/**
 * <p>Input for starting a pentest threat model run.</p>
 * @public
 */
export interface StartPentestThreatModelRunInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Identifier of the pentest to generate a threat model run for.</p>
   * @public
   */
  pentestId: string | undefined;
}

/**
 * <p>Output for the StartPentestThreatModelRun operation.</p>
 * @public
 */
export interface StartPentestThreatModelRunOutput {
  /**
   * <p>Unique identifier of the pentest threat model run.</p>
   * @public
   */
  pentestThreatModelRunId: string | undefined;

  /**
   * <p>Identifier of the pentest.</p>
   * @public
   */
  pentestId?: string | undefined;

  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId?: string | undefined;

  /**
   * <p>Title of the pentest threat model run.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Current status of the pentest threat model run.</p>
   * @public
   */
  status?: PentestJobStatus | undefined;

  /**
   * <p>Timestamp when the pentest threat model run was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Timestamp when the pentest threat model run was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Input for stopping the execution of a pentest.</p>
 * @public
 */
export interface StopPentestJobInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Identifier of the pentest job to stop.</p>
   * @public
   */
  pentestJobId: string | undefined;
}

/**
 * <p>Output for the StopPentestJob operation.</p>
 * @public
 */
export interface StopPentestJobOutput {}

/**
 * <p>Input for stopping a pentest threat model run.</p>
 * @public
 */
export interface StopPentestThreatModelRunInput {
  /**
   * <p>ID of the Continuum Environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>Unique identifier of the pentest threat model run to stop.</p>
   * @public
   */
  pentestThreatModelRunId: string | undefined;
}

/**
 * <p>Output for the StopPentestThreatModelRun operation.</p>
 * @public
 */
export interface StopPentestThreatModelRunOutput {}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * <p>The ARN of the resource to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags to add, as a map of tag keys to tag values.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * <p>The ARN of the resource to untag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}
