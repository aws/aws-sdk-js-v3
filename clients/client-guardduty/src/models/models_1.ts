// smithy-typescript generated code
import type {
  ActionPriority,
  AssociationMode,
  AutoEnableMembers,
  Confidence,
  CoverageStatisticsType,
  DataSource,
  DetectionRuleConfigurationStatus,
  DetectionRuleDataSource,
  DetectionRuleSeverity,
  DetectionSource,
  DetectorStatus,
  EbsSnapshotPreservation,
  FeatureStatus,
  Feedback,
  FetchType,
  FetchVerdict,
  FilterAction,
  FindingPublishingFrequency,
  FindingStatisticType,
  GroupByType,
  InvestigationFilterCriterionKey,
  InvestigationIndicatorType,
  InvestigationResourceType,
  InvestigationSortField,
  InvestigationStatus,
  InvestigationType,
  IpSetFormat,
  IpSetStatus,
  ListMalwareScansCriterionKey,
  MalwareProtectionPlanStatus,
  MalwareProtectionResourceType,
  MalwareProtectionScanStatus,
  MalwareProtectionScanType,
  ManagedBy,
  ObservationType,
  OrderBy,
  OrgFeature,
  OrgFeatureAdditionalConfiguration,
  OrgFeatureStatus,
  RecommendationCategory,
  RecordType,
  RiskLevel,
  RuleLanguage,
  RuleSchema,
  ScanCategory,
  ScanCriterionKey,
  ScanResultStatus,
  ScanStatusReason,
  SummaryFormat,
  ThreatEntitySetFormat,
  ThreatEntitySetStatus,
  ThreatIntelSetFormat,
  ThreatIntelSetStatus,
  TriggerType,
  TrustedEntitySetFormat,
  TrustedEntitySetStatus,
  UsageFeature,
  UsageStatisticType,
} from "./enums";
import type {
  AccessKeyDetails,
  AccountAnalysis,
  AccountFreeTrialInfo,
  AccountLevelPermissions,
  AccountOverview,
  AccountStatistics,
  AccountSummary,
  Action,
  ActivityWindow,
  AdditionalInfo,
  AdminAccount,
  Administrator,
  AnalysisRecord,
  AssociationDetail,
  AssociationSummary,
  AttackPhase,
  BedrockGuardrailDetails,
  BucketLevelPermissions,
  CloudDetails,
  Container,
  ContinuousScanDetails,
  CorrelatedFinding,
  Countermeasure,
  CoverageFilterCriteria,
  CoverageResource,
  CoverageSortCriteria,
  CoverageStatistics,
  CreateProtectedResource,
  DataSourceConfigurations,
  DataSourceConfigurationsResult,
  DateStatistics,
  DefaultServerSideEncryption,
  Destination,
  DestinationProperties,
  Detection,
  DetectionCoverage,
  DetectionRuleFilter,
  DetectionRuleOrgConfiguration,
  DetectionRuleOrgConfigurationSummary,
  DetectionRuleRuntimeMonitoringDetails,
  DetectorFeatureConfiguration,
  DetectorFeatureConfigurationResult,
  Distribution,
  DnsContext,
  EbsSnapshot,
  EbsSnapshotDetails,
  EbsVolumeDetails,
  EbsVolumeScanDetails,
  Ec2ImageDetails,
  EcsClusterDetails,
  EksClusterDetails,
  Enrichment,
  Evidence,
  FetchCriterion,
  FilterCondition,
  FindingCriteria,
  FindingTypeCount,
  IamInstanceProfile,
  InvestigationDetectorFeatureConfiguration,
  InvestigationIndicator,
  MalwareProtectionPlanActions,
  PrivateIpAddressDetails,
  ProductCode,
  SecurityGroup,
  SeverityBreakdown,
  SharedResource,
  SortCriteria,
  Tag,
  TimeWindowGroup,
  TriggerDetails,
  UnprocessedAccount,
  Volume,
  VolumeDetail,
} from "./models_0";

/**
 * Contains the time range of the data that GuardDuty requested. The range is defined by a start time and a duration.
 *
 * @public
 */
export interface FetchTimeWindow {
  /**
   * The timestamp at which the time range starts.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The length of the time range, in minutes. Valid values are 1 to 120.
   *
   * @public
   */
  DurationInMinutes?: number | undefined;
}

/**
 * Contains the parameters of a request that GuardDuty made to retrieve data during an investigation. The members that are set depend on
 * the `FetchType` of the record.
 *
 * @public
 */
export interface FetchQuery {
  /**
   * The filter criteria that GuardDuty applied to the request.
   *
   * @public
   */
  Criteria?: FetchCriterion[] | undefined;

  /**
   * The time range of the data that GuardDuty requested.
   *
   * @public
   */
  TimeWindow?: FetchTimeWindow | undefined;

  /**
   * The maximum number of rows that GuardDuty requested. Valid values are 1 to 1,000.
   *
   * @public
   */
  RowLimit?: number | undefined;

  /**
   * The Amazon Web Services account ID that the request was made for.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The threat indicator that GuardDuty looked up, such as an IP address, a domain, or a file hash.
   *
   * @public
   */
  Indicator?: string | undefined;

  /**
   * The type of the threat indicator. Possible values are `IP`, `DOMAIN`, and `FILE`.
   *
   * @public
   */
  IndicatorType?: InvestigationIndicatorType | undefined;

  /**
   * The finding type whose documentation GuardDuty retrieved.
   *
   * @public
   */
  FindingType?: string | undefined;

  /**
   * The ID of the finding that GuardDuty retrieved.
   *
   * @public
   */
  FindingId?: string | undefined;
}

/**
 * Contains information about a finding type from the GuardDuty documentation.
 *
 * @public
 */
export interface FindingTypeDocumentation {
  /**
   * A short description of the finding type.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The severity of the finding type, as stated in the documentation.
   *
   * @public
   */
  Severity?: string | undefined;

  /**
   * The label that the documentation uses for the GuardDuty capability associated with the finding type. This value isn't a detector
   * feature name.
   *
   * @public
   */
  Feature?: string | undefined;

  /**
   * The full description of the finding type.
   *
   * @public
   */
  FullDescription?: string | undefined;

  /**
   * The recommended steps to remediate the finding type.
   *
   * @public
   */
  Remediation?: string | undefined;

  /**
   * Links to more information about the finding type.
   *
   * @public
   */
  LearnMoreLinks?: string[] | undefined;
}

/**
 * Contains the data that GuardDuty received in response to a request during an investigation. The members that are set depend on the
 * `FetchType` of the record.
 *
 * @public
 */
export interface FetchResult {
  /**
   * The identifiers of the items that were returned, such as finding IDs, event IDs, signal IDs, or account IDs, depending on `FetchType`.
   * The list contains at most 50 identifiers; `TotalCount` can be larger.
   *
   * @public
   */
  ItemIds?: string[] | undefined;

  /**
   * The total number of items that were returned. This value can be greater than the number of identifiers in `ItemIds`.
   *
   * @public
   */
  TotalCount?: number | undefined;

  /**
   * The configuration of the detector features that GuardDuty retrieved.
   *
   * @public
   */
  Features?: InvestigationDetectorFeatureConfiguration[] | undefined;

  /**
   * The reputation verdict for the threat indicator. Possible values are `THREAT`, `BENIGN`, and `NEUTRAL`. If the lookup returned more
   * than one result, the verdict describes the first result.
   *
   * @public
   */
  Verdict?: FetchVerdict | undefined;

  /**
   * The documentation for the finding type that GuardDuty retrieved.
   *
   * @public
   */
  Documentation?: FindingTypeDocumentation | undefined;
}

/**
 * Contains information about data that GuardDuty retrieved during an investigation, including what GuardDuty requested and what it
 * received.
 *
 * @public
 */
export interface FetchRecord {
  /**
   * The kind of data that GuardDuty retrieved. The value determines which members of `Query` and `Result` can be set. Possible values:
   *
   * - `FINDINGS` – GuardDuty findings.
   * - `DETECTOR` – The configuration of a GuardDuty detector.
   * - `REPUTATION` – Reputation information about a threat indicator, such as an IP address, a domain, or a file hash.
   * - `FINDING_TYPE_DOCUMENTATION` – The documentation for a finding type.
   * - `CLOUD_TRAIL_RAW_EVENTS` – Amazon Web Services CloudTrail events.
   * - `RUNTIME_SIGNALS` – Runtime signals.
   * - `MEMBER_ACCOUNTS` – A list of member accounts.
   *
   * @public
   */
  FetchType: FetchType | undefined;

  /**
   * The request that GuardDuty made. Not every record includes a query.
   *
   * @public
   */
  Query?: FetchQuery | undefined;

  /**
   * The data that GuardDuty received in response to the request. Not every record includes a result.
   *
   * @public
   */
  Result?: FetchResult | undefined;
}

/**
 * Contains information about the elastic network interface of the EC2 instance.
 *
 * @public
 */
export interface NetworkInterface {
  /**
   * A list of IPv6 addresses for the EC2 instance.
   *
   * @public
   */
  Ipv6Addresses?: string[] | undefined;

  /**
   * The ID of the network interface.
   *
   * @public
   */
  NetworkInterfaceId?: string | undefined;

  /**
   * The private DNS name of the EC2 instance.
   *
   * @public
   */
  PrivateDnsName?: string | undefined;

  /**
   * The private IP address of the EC2 instance.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * Other private IP address information of the EC2 instance.
   *
   * @public
   */
  PrivateIpAddresses?: PrivateIpAddressDetails[] | undefined;

  /**
   * The public DNS name of the EC2 instance.
   *
   * @public
   */
  PublicDnsName?: string | undefined;

  /**
   * The public IP address of the EC2 instance.
   *
   * @public
   */
  PublicIp?: string | undefined;

  /**
   * The security groups associated with the EC2 instance.
   *
   * @public
   */
  SecurityGroups?: SecurityGroup[] | undefined;

  /**
   * The subnet ID of the EC2 instance.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The VPC ID of the EC2 instance.
   *
   * @public
   */
  VpcId?: string | undefined;
}

/**
 * Contains information about the details of an instance.
 *
 * @public
 */
export interface InstanceDetails {
  /**
   * The Availability Zone of the EC2 instance.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The profile information of the EC2 instance.
   *
   * @public
   */
  IamInstanceProfile?: IamInstanceProfile | undefined;

  /**
   * The image description of the EC2 instance.
   *
   * @public
   */
  ImageDescription?: string | undefined;

  /**
   * The image ID of the EC2 instance.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The ID of the EC2 instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The state of the EC2 instance.
   *
   * @public
   */
  InstanceState?: string | undefined;

  /**
   * The type of the EC2 instance.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. Only applicable to Amazon Web Services Outposts instances.
   *
   * @public
   */
  OutpostArn?: string | undefined;

  /**
   * The launch time of the EC2 instance.
   *
   * @public
   */
  LaunchTime?: string | undefined;

  /**
   * The elastic network interface information of the EC2 instance.
   *
   * @public
   */
  NetworkInterfaces?: NetworkInterface[] | undefined;

  /**
   * The platform of the EC2 instance.
   *
   * @public
   */
  Platform?: string | undefined;

  /**
   * The product code of the EC2 instance.
   *
   * @public
   */
  ProductCodes?: ProductCode[] | undefined;

  /**
   * The tags of the EC2 instance.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Contains information about the impersonated user.
 *
 * @public
 */
export interface ImpersonatedUser {
  /**
   * Information about the `username` that was being impersonated.
   *
   * @public
   */
  Username?: string | undefined;

  /**
   * The `group` to which the user name belongs.
   *
   * @public
   */
  Groups?: string[] | undefined;
}

/**
 * Details about the Kubernetes user involved in a Kubernetes finding.
 *
 * @public
 */
export interface KubernetesUserDetails {
  /**
   * The username of the user who called the Kubernetes API.
   *
   * @public
   */
  Username?: string | undefined;

  /**
   * The user ID of the user who called the Kubernetes API.
   *
   * @public
   */
  Uid?: string | undefined;

  /**
   * The groups that include the user who called the Kubernetes API.
   *
   * @public
   */
  Groups?: string[] | undefined;

  /**
   * Entity that assumes the IAM role when Kubernetes RBAC permissions are assigned to that role.
   *
   * @public
   */
  SessionName?: string[] | undefined;

  /**
   * Information about the impersonated user.
   *
   * @public
   */
  ImpersonatedUser?: ImpersonatedUser | undefined;
}

/**
 * Details about the Kubernetes workload involved in a Kubernetes finding.
 *
 * @public
 */
export interface KubernetesWorkloadDetails {
  /**
   * Kubernetes workload name.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Kubernetes workload type (e.g. Pod, Deployment, etc.).
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * Kubernetes workload ID.
   *
   * @public
   */
  Uid?: string | undefined;

  /**
   * Kubernetes namespace that the workload is part of.
   *
   * @public
   */
  Namespace?: string | undefined;

  /**
   * Whether the hostNetwork flag is enabled for the pods included in the workload.
   *
   * @public
   */
  HostNetwork?: boolean | undefined;

  /**
   * The service account name that is associated with a Kubernetes workload.
   *
   * @public
   */
  ServiceAccountName?: string | undefined;

  /**
   * Containers running as part of the Kubernetes workload.
   *
   * @public
   */
  Containers?: Container[] | undefined;

  /**
   * Volumes used by the Kubernetes workload.
   *
   * @public
   */
  Volumes?: Volume[] | undefined;

  /**
   * Whether the host IPC flag is enabled for the pods in the workload.
   *
   * @public
   */
  HostIPC?: boolean | undefined;

  /**
   * Whether the host PID flag is enabled for the pods in the workload.
   *
   * @public
   */
  HostPID?: boolean | undefined;
}

/**
 * Details about Kubernetes resources such as a Kubernetes user or workload resource involved in a Kubernetes finding.
 *
 * @public
 */
export interface KubernetesDetails {
  /**
   * Details about the Kubernetes user involved in a Kubernetes finding.
   *
   * @public
   */
  KubernetesUserDetails?: KubernetesUserDetails | undefined;

  /**
   * Details about the Kubernetes workload involved in a Kubernetes finding.
   *
   * @public
   */
  KubernetesWorkloadDetails?: KubernetesWorkloadDetails | undefined;
}

/**
 * Amazon Virtual Private Cloud configuration details associated with your Lambda function.
 *
 * @public
 */
export interface VpcConfig {
  /**
   * The identifiers of the subnets that are associated with your Lambda function.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * The identifier of the Amazon Virtual Private Cloud.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The identifier of the security group attached to the Lambda function.
   *
   * @public
   */
  SecurityGroups?: SecurityGroup[] | undefined;
}

/**
 * Information about the Lambda function involved in the finding.
 *
 * @public
 */
export interface LambdaDetails {
  /**
   * Amazon Resource Name (ARN) of the Lambda function.
   *
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * Name of the Lambda function.
   *
   * @public
   */
  FunctionName?: string | undefined;

  /**
   * Description of the Lambda function.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The timestamp when the Lambda function was last modified. This field is in the UTC date string format `(2023-03-22T19:37:20.168Z)`.
   *
   * @public
   */
  LastModifiedAt?: Date | undefined;

  /**
   * The revision ID of the Lambda function version.
   *
   * @public
   */
  RevisionId?: string | undefined;

  /**
   * The version of the Lambda function.
   *
   * @public
   */
  FunctionVersion?: string | undefined;

  /**
   * The execution role of the Lambda function.
   *
   * @public
   */
  Role?: string | undefined;

  /**
   * Amazon Virtual Private Cloud configuration details associated with your Lambda function.
   *
   * @public
   */
  VpcConfig?: VpcConfig | undefined;

  /**
   * A list of tags attached to this resource, listed in the format of `key`:`value` pair.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Contains information about the AI model involved in a finding.
 *
 * @public
 */
export interface ModelDetail {
  /**
   * The identifier of the AI model.
   *
   * @public
   */
  ModelId?: string | undefined;
}

/**
 * Contains information about the resource type `RDSDBInstance` involved in a GuardDuty finding.
 *
 * @public
 */
export interface RdsDbInstanceDetails {
  /**
   * The identifier associated to the database instance that was involved in the finding.
   *
   * @public
   */
  DbInstanceIdentifier?: string | undefined;

  /**
   * The database engine of the database instance involved in the finding.
   *
   * @public
   */
  Engine?: string | undefined;

  /**
   * The version of the database engine that was involved in the finding.
   *
   * @public
   */
  EngineVersion?: string | undefined;

  /**
   * The identifier of the database cluster that contains the database instance ID involved in the finding.
   *
   * @public
   */
  DbClusterIdentifier?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that identifies the database instance involved in the finding.
   *
   * @public
   */
  DbInstanceArn?: string | undefined;

  /**
   * The unique ID of the database resource involved in the activity that prompted GuardDuty to generate the finding.
   *
   * @public
   */
  DbiResourceId?: string | undefined;

  /**
   * Information about the tag key-value pairs.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Contains information about the user and authentication details for a database instance involved in the finding.
 *
 * @public
 */
export interface RdsDbUserDetails {
  /**
   * The user name used in the anomalous login attempt.
   *
   * @public
   */
  User?: string | undefined;

  /**
   * The application name used in the anomalous login attempt.
   *
   * @public
   */
  Application?: string | undefined;

  /**
   * The name of the database instance involved in the anomalous login attempt.
   *
   * @public
   */
  Database?: string | undefined;

  /**
   * The version of the Secure Socket Layer (SSL) used for the network.
   *
   * @public
   */
  Ssl?: string | undefined;

  /**
   * The authentication method used by the user involved in the finding.
   *
   * @public
   */
  AuthMethod?: string | undefined;
}

/**
 * Contains information about the resource type `RDSLimitlessDB` that is involved in a GuardDuty finding.
 *
 * @public
 */
export interface RdsLimitlessDbDetails {
  /**
   * The name associated with the Limitless DB shard group.
   *
   * @public
   */
  DbShardGroupIdentifier?: string | undefined;

  /**
   * The resource identifier of the DB shard group within the Limitless Database.
   *
   * @public
   */
  DbShardGroupResourceId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that identifies the DB shard group.
   *
   * @public
   */
  DbShardGroupArn?: string | undefined;

  /**
   * The database engine of the database instance involved in the finding.
   *
   * @public
   */
  Engine?: string | undefined;

  /**
   * The version of the database engine.
   *
   * @public
   */
  EngineVersion?: string | undefined;

  /**
   * The name of the database cluster that is a part of the Limitless Database.
   *
   * @public
   */
  DbClusterIdentifier?: string | undefined;

  /**
   * Information about the tag key-value pair.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Contains information about the time range within the continuous backup in Amazon Web Services Backup that was scanned for a
 * point-in-time recovery resource.
 *
 * @public
 */
export interface ScanConfigurationContinuousScanDetails {
  /**
   * The timestamp representing the start of the time range that was scanned.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The timestamp representing the end of the time range that was scanned.
   *
   * @public
   */
  EndTime: Date | undefined;
}

/**
 * Contains details about the backup recovery point.
 *
 * @public
 */
export interface RecoveryPointDetails {
  /**
   * The Amazon Resource Name (ARN) of the recovery point.
   *
   * @public
   */
  RecoveryPointArn?: string | undefined;

  /**
   * The name of the backup vault containing the recovery point.
   *
   * @public
   */
  BackupVaultName?: string | undefined;

  /**
   * Contains information about the time range within the continuous backup in Amazon Web Services Backup that was scanned for a
   * point-in-time recovery resource.
   *
   * @public
   */
  ContinuousScanDetails?: ScanConfigurationContinuousScanDetails | undefined;
}

/**
 * Contains information on the owner of the bucket.
 *
 * @public
 */
export interface Owner {
  /**
   * The canonical user ID of the bucket owner. For information about locating your canonical user ID see [Finding Your Account Canonical
   * User ID.](https://docs.aws.amazon.com/general/latest/gr/acct-identifiers.html#FindingCanonicalId)
   *
   * @public
   */
  Id?: string | undefined;
}

/**
 * Contains information about how permissions are configured for the S3 bucket.
 *
 * @public
 */
export interface PermissionConfiguration {
  /**
   * Contains information about the bucket level permissions for the S3 bucket.
   *
   * @public
   */
  BucketLevelPermissions?: BucketLevelPermissions | undefined;

  /**
   * Contains information about the account level permissions on the S3 bucket.
   *
   * @public
   */
  AccountLevelPermissions?: AccountLevelPermissions | undefined;
}

/**
 * Describes the public access policies that apply to the S3 bucket.
 *
 * @public
 */
export interface PublicAccess {
  /**
   * Contains information about how permissions are configured for the S3 bucket.
   *
   * @public
   */
  PermissionConfiguration?: PermissionConfiguration | undefined;

  /**
   * Describes the effective permission on this bucket after factoring all attached policies.
   *
   * @public
   */
  EffectivePermission?: string | undefined;
}

/**
 * Information about the S3 object that was scanned
 *
 * @public
 */
export interface S3ObjectDetail {
  /**
   * Amazon Resource Name (ARN) of the S3 object.
   *
   * @public
   */
  ObjectArn?: string | undefined;

  /**
   * Key of the S3 object.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The entity tag is a hash of the S3 object. The ETag reflects changes only to the contents of an object, and not its metadata.
   *
   * @public
   */
  ETag?: string | undefined;

  /**
   * Hash of the threat detected in this finding.
   *
   * @public
   */
  Hash?: string | undefined;

  /**
   * Version ID of the object.
   *
   * @public
   */
  VersionId?: string | undefined;
}

/**
 * Contains information on the S3 bucket.
 *
 * @public
 */
export interface S3BucketDetail {
  /**
   * The Amazon Resource Name (ARN) of the S3 bucket.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the S3 bucket.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Describes whether the bucket is a source or destination bucket.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The date and time the bucket was created at.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The owner of the S3 bucket.
   *
   * @public
   */
  Owner?: Owner | undefined;

  /**
   * All tags attached to the S3 bucket
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Describes the server side encryption method used in the S3 bucket.
   *
   * @public
   */
  DefaultServerSideEncryption?: DefaultServerSideEncryption | undefined;

  /**
   * Describes the public access policies that apply to the S3 bucket.
   *
   * @public
   */
  PublicAccess?: PublicAccess | undefined;

  /**
   * Information about the S3 object that was scanned.
   *
   * @public
   */
  S3ObjectDetails?: S3ObjectDetail[] | undefined;
}

/**
 * Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.
 *
 * @public
 */
export interface Resource {
  /**
   * The IAM access key details (user information) of a user that engaged in the activity that prompted GuardDuty to generate a finding.
   *
   * @public
   */
  AccessKeyDetails?: AccessKeyDetails | undefined;

  /**
   * Contains information on the S3 bucket.
   *
   * @public
   */
  S3BucketDetails?: S3BucketDetail[] | undefined;

  /**
   * The information about the EC2 instance associated with the activity that prompted GuardDuty to generate a finding.
   *
   * @public
   */
  InstanceDetails?: InstanceDetails | undefined;

  /**
   * Details about the EKS cluster involved in a Kubernetes finding.
   *
   * @public
   */
  EksClusterDetails?: EksClusterDetails | undefined;

  /**
   * Details about the Kubernetes user and workload involved in a Kubernetes finding.
   *
   * @public
   */
  KubernetesDetails?: KubernetesDetails | undefined;

  /**
   * The type of Amazon Web Services resource.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * Contains list of scanned and skipped EBS volumes with details.
   *
   * @public
   */
  EbsVolumeDetails?: EbsVolumeDetails | undefined;

  /**
   * Contains information about the details of the ECS Cluster.
   *
   * @public
   */
  EcsClusterDetails?: EcsClusterDetails | undefined;

  /**
   * Details of a container.
   *
   * @public
   */
  ContainerDetails?: Container | undefined;

  /**
   * Contains information about the Lambda function that was involved in a finding.
   *
   * @public
   */
  LambdaDetails?: LambdaDetails | undefined;

  /**
   * Contains information about the database instance to which an anomalous login attempt was made.
   *
   * @public
   */
  RdsDbInstanceDetails?: RdsDbInstanceDetails | undefined;

  /**
   * Contains information about the RDS Limitless database that was involved in a GuardDuty finding.
   *
   * @public
   */
  RdsLimitlessDbDetails?: RdsLimitlessDbDetails | undefined;

  /**
   * Contains information about the user details through which anomalous login attempt was made.
   *
   * @public
   */
  RdsDbUserDetails?: RdsDbUserDetails | undefined;

  /**
   * Contains details about the EBS snapshot that was scanned.
   *
   * @public
   */
  EbsSnapshotDetails?: EbsSnapshotDetails | undefined;

  /**
   * Contains details about the EC2 image that was scanned.
   *
   * @public
   */
  Ec2ImageDetails?: Ec2ImageDetails | undefined;

  /**
   * Contains details about the backup recovery point that was scanned.
   *
   * @public
   */
  RecoveryPointDetails?: RecoveryPointDetails | undefined;

  /**
   * Contains information about the Bedrock guardrail that was involved in a finding.
   *
   * @public
   */
  BedrockGuardrailDetails?: BedrockGuardrailDetails | undefined;

  /**
   * Contains information about the AI models involved in a finding.
   *
   * @public
   */
  ModelDetails?: ModelDetail[] | undefined;
}

/**
 * Additional information about the generated finding.
 *
 * @public
 */
export interface ServiceAdditionalInfo {
  /**
   * This field specifies the value of the additional information.
   *
   * @public
   */
  Value?: string | undefined;

  /**
   * Describes the type of the additional information.
   *
   * @public
   */
  Type?: string | undefined;
}

/**
 * Contains information about the incremental scan configuration.
 *
 * @public
 */
export interface IncrementalScanDetails {
  /**
   * Amazon Resource Name (ARN) of the baseline resource used for incremental scanning. The scan will only process changes since this
   * baseline resource was created.
   *
   * @public
   */
  BaselineResourceArn: string | undefined;
}

/**
 * Contains finding configuration details about the malware scan.
 *
 * @public
 */
export interface MalwareProtectionFindingsScanConfiguration {
  /**
   * The event that triggered the malware scan.
   *
   * @public
   */
  TriggerType?: TriggerType | undefined;

  /**
   * Contains information about the incremental scan configuration.
   *
   * @public
   */
  IncrementalScanDetails?: IncrementalScanDetails | undefined;
}

/**
 * Contains detailed information about where a threat was detected.
 *
 * @public
 */
export interface ItemDetails {
  /**
   * Amazon Resource Name (ARN) of the resource where the threat was detected.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The path where the threat was detected.
   *
   * @public
   */
  ItemPath?: string | undefined;

  /**
   * The hash value of the infected item.
   *
   * @public
   */
  Hash?: string | undefined;

  /**
   * Additional information about the detected threat item.
   *
   * @public
   */
  AdditionalInfo?: AdditionalInfo | undefined;
}

/**
 * Information about the nested item path and hash of the protected resource.
 *
 * @public
 */
export interface ItemPath {
  /**
   * The nested item path where the infected file was found.
   *
   * @public
   */
  NestedItemPath?: string | undefined;

  /**
   * The hash value of the infected resource.
   *
   * @public
   */
  Hash?: string | undefined;
}

/**
 * Information about the detected threats associated with the generated finding.
 *
 * @public
 */
export interface Threat {
  /**
   * Name of the detected threat that caused GuardDuty to generate this finding.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Source of the threat that generated this finding.
   *
   * @public
   */
  Source?: string | undefined;

  /**
   * Information about the nested item path and hash of the protected resource.
   *
   * @public
   */
  ItemPaths?: ItemPath[] | undefined;

  /**
   * The number of occurrences of this specific threat detected during the scan.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The hash identifier of the detected malware threat.
   *
   * @public
   */
  Hash?: string | undefined;

  /**
   * Detailed information about the detected malware threat.
   *
   * @public
   */
  ItemDetails?: ItemDetails[] | undefined;
}

/**
 * Information about the malware scan that generated a GuardDuty finding.
 *
 * @public
 */
export interface MalwareScanDetails {
  /**
   * Information about the detected threats associated with the generated GuardDuty finding.
   *
   * @public
   */
  Threats?: Threat[] | undefined;

  /**
   * The unique identifier for the malware scan.
   *
   * @public
   */
  ScanId?: string | undefined;

  /**
   * The type of malware scan performed.
   *
   * @public
   */
  ScanType?: MalwareProtectionScanType | undefined;

  /**
   * The category of the malware scan.
   *
   * @public
   */
  ScanCategory?: ScanCategory | undefined;

  /**
   * The configuration settings used for the malware scan.
   *
   * @public
   */
  ScanConfiguration?: MalwareProtectionFindingsScanConfiguration | undefined;

  /**
   * The number of unique malware threats detected during the scan.
   *
   * @public
   */
  UniqueThreatCount?: number | undefined;
}

/**
 * Information about the runtime process details.
 *
 * @public
 */
export interface LineageObject {
  /**
   * The time when the process started. This is in UTC format.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The process ID of the child process.
   *
   * @public
   */
  NamespacePid?: number | undefined;

  /**
   * The user ID of the user that executed the process.
   *
   * @public
   */
  UserId?: number | undefined;

  /**
   * The name of the process.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The ID of the process.
   *
   * @public
   */
  Pid?: number | undefined;

  /**
   * The unique ID assigned to the process by GuardDuty.
   *
   * @public
   */
  Uuid?: string | undefined;

  /**
   * The absolute path of the process executable file.
   *
   * @public
   */
  ExecutablePath?: string | undefined;

  /**
   * The effective user ID that was used to execute the process.
   *
   * @public
   */
  Euid?: number | undefined;

  /**
   * The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.
   *
   * @public
   */
  ParentUuid?: string | undefined;
}

/**
 * Information about the observed process.
 *
 * @public
 */
export interface ProcessDetails {
  /**
   * The name of the process.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The absolute path of the process executable file.
   *
   * @public
   */
  ExecutablePath?: string | undefined;

  /**
   * The `SHA256` hash of the process executable.
   *
   * @public
   */
  ExecutableSha256?: string | undefined;

  /**
   * The ID of the child process.
   *
   * @public
   */
  NamespacePid?: number | undefined;

  /**
   * The present working directory of the process.
   *
   * @public
   */
  Pwd?: string | undefined;

  /**
   * The ID of the process.
   *
   * @public
   */
  Pid?: number | undefined;

  /**
   * The time when the process started. This is in UTC format.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The unique ID assigned to the process by GuardDuty.
   *
   * @public
   */
  Uuid?: string | undefined;

  /**
   * The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.
   *
   * @public
   */
  ParentUuid?: string | undefined;

  /**
   * The user that executed the process.
   *
   * @public
   */
  User?: string | undefined;

  /**
   * The unique ID of the user that executed the process.
   *
   * @public
   */
  UserId?: number | undefined;

  /**
   * The effective user ID of the user that executed the process.
   *
   * @public
   */
  Euid?: number | undefined;

  /**
   * Information about the process's lineage.
   *
   * @public
   */
  Lineage?: LineageObject[] | undefined;
}

/**
 * Additional information about the suspicious activity.
 *
 * @public
 */
export interface RuntimeContext {
  /**
   * Information about the process that modified the current process. This is available for multiple finding types.
   *
   * @public
   */
  ModifyingProcess?: ProcessDetails | undefined;

  /**
   * The timestamp at which the process modified the current process. The timestamp is in UTC date string format.
   *
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * The path to the script that was executed.
   *
   * @public
   */
  ScriptPath?: string | undefined;

  /**
   * The path to the new library that was loaded.
   *
   * @public
   */
  LibraryPath?: string | undefined;

  /**
   * The value of the LD_PRELOAD environment variable.
   *
   * @public
   */
  LdPreloadValue?: string | undefined;

  /**
   * The path to the docket socket that was accessed.
   *
   * @public
   */
  SocketPath?: string | undefined;

  /**
   * The path to the leveraged `runc` implementation.
   *
   * @public
   */
  RuncBinaryPath?: string | undefined;

  /**
   * The path in the container that modified the release agent file.
   *
   * @public
   */
  ReleaseAgentPath?: string | undefined;

  /**
   * The path on the host that is mounted by the container.
   *
   * @public
   */
  MountSource?: string | undefined;

  /**
   * The path in the container that is mapped to the host directory.
   *
   * @public
   */
  MountTarget?: string | undefined;

  /**
   * Represents the type of mounted fileSystem.
   *
   * @public
   */
  FileSystemType?: string | undefined;

  /**
   * Represents options that control the behavior of a runtime operation or action. For example, a filesystem mount operation may contain a
   * read-only flag.
   *
   * @public
   */
  Flags?: string[] | undefined;

  /**
   * The name of the module loaded into the kernel.
   *
   * @public
   */
  ModuleName?: string | undefined;

  /**
   * The path to the module loaded into the kernel.
   *
   * @public
   */
  ModuleFilePath?: string | undefined;

  /**
   * The `SHA256` hash of the module.
   *
   * @public
   */
  ModuleSha256?: string | undefined;

  /**
   * The path to the modified shell history file.
   *
   * @public
   */
  ShellHistoryFilePath?: string | undefined;

  /**
   * Information about the process that had its memory overwritten by the current process.
   *
   * @public
   */
  TargetProcess?: ProcessDetails | undefined;

  /**
   * Represents the communication protocol associated with the address. For example, the address family `AF_INET` is used for IP version of
   * 4 protocol.
   *
   * @public
   */
  AddressFamily?: string | undefined;

  /**
   * Specifies a particular protocol within the address family. Usually there is a single protocol in address families. For example, the
   * address family `AF_INET` only has the IP protocol.
   *
   * @public
   */
  IanaProtocolNumber?: number | undefined;

  /**
   * Specifies the Region of a process's address space such as stack and heap.
   *
   * @public
   */
  MemoryRegions?: string[] | undefined;

  /**
   * Name of the potentially suspicious tool.
   *
   * @public
   */
  ToolName?: string | undefined;

  /**
   * Category that the tool belongs to. Some of the examples are Backdoor Tool, Pentest Tool, Network Scanner, and Network Sniffer.
   *
   * @public
   */
  ToolCategory?: string | undefined;

  /**
   * Name of the security service that has been potentially disabled.
   *
   * @public
   */
  ServiceName?: string | undefined;

  /**
   * Example of the command line involved in the suspicious activity.
   *
   * @public
   */
  CommandLineExample?: string | undefined;

  /**
   * The suspicious file path for which the threat intelligence details were found.
   *
   * @public
   */
  ThreatFilePath?: string | undefined;

  /**
   * Represents the type of file operation that triggered the finding, such as Write, Delete, Rename, Link, or Symlink.
   *
   * @public
   */
  FileOperation?: string | undefined;

  /**
   * The path of the sensitive file that was modified. Modification includes write, delete, rename, link, or symlink operations. This field
   * is indexed for filtering.
   *
   * @public
   */
  FilePath?: string | undefined;

  /**
   * All file paths modified by the same process that triggered the finding, up to a maximum of 25 paths.
   *
   * @public
   */
  RelatedFilePaths?: string[] | undefined;
}

/**
 * Information about the process and any required context values for a specific finding.
 *
 * @public
 */
export interface RuntimeDetails {
  /**
   * Information about the observed process.
   *
   * @public
   */
  Process?: ProcessDetails | undefined;

  /**
   * Additional information about the suspicious activity.
   *
   * @public
   */
  Context?: RuntimeContext | undefined;
}

/**
 * Contains additional information about the generated finding.
 *
 * @public
 */
export interface Service {
  /**
   * Information about the activity that is described in a finding.
   *
   * @public
   */
  Action?: Action | undefined;

  /**
   * An evidence object associated with the service.
   *
   * @public
   */
  Evidence?: Evidence | undefined;

  /**
   * Indicates whether this finding is archived.
   *
   * @public
   */
  Archived?: boolean | undefined;

  /**
   * The total count of the occurrences of this finding type.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The detector ID for the GuardDuty service.
   *
   * @public
   */
  DetectorId?: string | undefined;

  /**
   * The first-seen timestamp of the activity that prompted GuardDuty to generate this finding.
   *
   * @public
   */
  EventFirstSeen?: string | undefined;

  /**
   * The last-seen timestamp of the activity that prompted GuardDuty to generate this finding.
   *
   * @public
   */
  EventLastSeen?: string | undefined;

  /**
   * The resource role information for this finding.
   *
   * @public
   */
  ResourceRole?: string | undefined;

  /**
   * The name of the Amazon Web Services service (GuardDuty) that generated a finding.
   *
   * @public
   */
  ServiceName?: string | undefined;

  /**
   * Feedback that was submitted about the finding.
   *
   * @public
   */
  UserFeedback?: string | undefined;

  /**
   * Contains additional information about the generated finding.
   *
   * @public
   */
  AdditionalInfo?: ServiceAdditionalInfo | undefined;

  /**
   * The name of the feature that generated a finding.
   *
   * @public
   */
  FeatureName?: string | undefined;

  /**
   * Returns details from the malware scan that created a finding.
   *
   * @public
   */
  EbsVolumeScanDetails?: EbsVolumeScanDetails | undefined;

  /**
   * Information about the process and any required context values for a specific finding
   *
   * @public
   */
  RuntimeDetails?: RuntimeDetails | undefined;

  /**
   * Contains information about the detected unusual behavior.
   *
   * @public
   */
  Detection?: Detection | undefined;

  /**
   * Returns details from the malware scan that generated a GuardDuty finding.
   *
   * @public
   */
  MalwareScanDetails?: MalwareScanDetails | undefined;
}

/**
 * Contains information about the finding that is generated when abnormal or suspicious activity is detected.
 *
 * @public
 */
export interface Finding {
  /**
   * The ID of the account in which the finding was generated.
   *
   * @public
   */
  AccountId: string | undefined;

  /**
   * The ARN of the finding.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The confidence score for the finding.
   *
   * @public
   */
  Confidence?: number | undefined;

  /**
   * The time and date when the finding was created.
   *
   * @public
   */
  CreatedAt: string | undefined;

  /**
   * The description of the finding.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID of the finding.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The partition associated with the finding.
   *
   * @public
   */
  Partition?: string | undefined;

  /**
   * The Region where the finding was generated. For findings generated from [Global Service
   * Events](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-global-service-events),
   * the Region value in the finding might differ from the Region where GuardDuty identifies the potential threat. For more information, see
   * [How GuardDuty handles Amazon Web Services CloudTrail global
   * events](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html#cloudtrail_global) in the *Amazon GuardDuty User
   * Guide*.
   *
   * @public
   */
  Region: string | undefined;

  /**
   * Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.
   *
   * @public
   */
  Resource: Resource | undefined;

  /**
   * The version of the schema used for the finding.
   *
   * @public
   */
  SchemaVersion: string | undefined;

  /**
   * Contains additional information about the generated finding.
   *
   * @public
   */
  Service?: Service | undefined;

  /**
   * The severity of the finding.
   *
   * @public
   */
  Severity: number | undefined;

  /**
   * The title of the finding.
   *
   * @public
   */
  Title?: string | undefined;

  /**
   * The type of finding.
   *
   * @public
   */
  Type: string | undefined;

  /**
   * The time and date when the finding was last updated.
   *
   * @public
   */
  UpdatedAt: string | undefined;

  /**
   * Amazon Resource Name (ARN) associated with the attack sequence finding.
   *
   * @public
   */
  AssociatedAttackSequenceArn?: string | undefined;

  /**
   * The name of the custom detection rule that generated this finding.
   *
   * @public
   */
  CustomDetectionRuleName?: string | undefined;
}

/**
 * Contains details about a GuardDuty finding.
 *
 * @public
 */
export interface FindingDetail {
  /**
   * The ID of the finding.
   *
   * @public
   */
  FindingId?: string | undefined;

  /**
   * The type of the finding.
   *
   * @public
   */
  FindingType?: string | undefined;

  /**
   * The severity of the finding.
   *
   * @public
   */
  Severity?: string | undefined;

  /**
   * The ID of the Amazon Web Services account in which the finding was generated.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The Amazon Web Services Region in which the finding was generated.
   *
   * @public
   */
  Region?: string | undefined;

  /**
   * The time range of the activity that the finding describes.
   *
   * @public
   */
  ActivityWindow?: ActivityWindow | undefined;
}

/**
 * Information about each finding type associated with the `groupedByFindingType` statistics.
 *
 * @public
 */
export interface FindingTypeStatistics {
  /**
   * Name of the finding type.
   *
   * @public
   */
  FindingType?: string | undefined;

  /**
   * The timestamp at which this finding type was last generated in your environment.
   *
   * @public
   */
  LastGeneratedAt?: Date | undefined;

  /**
   * The total number of findings associated with generated for each distinct finding type.
   *
   * @public
   */
  TotalFindings?: number | undefined;
}

/**
 * Information about each resource type associated with the `groupedByResource` statistics.
 *
 * @public
 */
export interface ResourceStatistics {
  /**
   * The ID of the Amazon Web Services account.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The timestamp at which the statistics for this resource was last generated.
   *
   * @public
   */
  LastGeneratedAt?: Date | undefined;

  /**
   * ID associated with each resource. The following list provides the mapping of the resource type and resource ID.
   *
   * **Mapping of resource and resource ID**
   *
   * - AccessKey - `resource.accessKeyDetails.accessKeyId`
   * - Container - `resource.containerDetails.id`
   * - ECSCluster - `resource.ecsClusterDetails.name`
   * - EKSCluster - `resource.eksClusterDetails.name`
   * - Instance - `resource.instanceDetails.instanceId`
   * - KubernetesCluster - `resource.kubernetesDetails.kubernetesWorkloadDetails.name`
   * - Lambda - `resource.lambdaDetails.functionName`
   * - RDSDBInstance - `resource.rdsDbInstanceDetails.dbInstanceIdentifier`
   * - S3Bucket - `resource.s3BucketDetails.name`
   * - S3Object - `resource.s3BucketDetails.name`
   *
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * The type of resource.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The total number of findings associated with this resource.
   *
   * @public
   */
  TotalFindings?: number | undefined;
}

/**
 * Information about severity level for each finding type.
 *
 * @public
 */
export interface SeverityStatistics {
  /**
   * The timestamp at which a finding type for a specific severity was last generated.
   *
   * @public
   */
  LastGeneratedAt?: Date | undefined;

  /**
   * The severity level associated with each finding type.
   *
   * @public
   */
  Severity?: number | undefined;

  /**
   * The total number of findings associated with this severity.
   *
   * @public
   */
  TotalFindings?: number | undefined;
}

/**
 * Contains information about finding statistics.
 *
 * @public
 */
export interface FindingStatistics {
  /**
   * Represents a list of map of severity to count statistics for a set of findings.
   *
   * @deprecated This parameter is deprecated. Please set GroupBy to 'SEVERITY' to return GroupedBySeverity instead.
   * @public
   */
  CountBySeverity?: Record<string, number> | undefined;

  /**
   * Represents a list of map of accounts with a findings count associated with each account.
   *
   * @public
   */
  GroupedByAccount?: AccountStatistics[] | undefined;

  /**
   * Represents a list of map of dates with a count of total findings generated on each date per severity level.
   *
   * @public
   */
  GroupedByDate?: DateStatistics[] | undefined;

  /**
   * Represents a list of map of finding types with a count of total findings generated for each type.
   *
   * Based on the `orderBy` parameter, this request returns either the most occurring finding types or the least occurring finding types. If
   * the `orderBy` parameter is `ASC`, this will represent the least occurring finding types in your account; otherwise, this will represent
   * the most occurring finding types. The default value of `orderBy` is `DESC`.
   *
   * @public
   */
  GroupedByFindingType?: FindingTypeStatistics[] | undefined;

  /**
   * Represents a list of map of top resources with a count of total findings.
   *
   * @public
   */
  GroupedByResource?: ResourceStatistics[] | undefined;

  /**
   * Represents a list of map of total findings for each severity level.
   *
   * @public
   */
  GroupedBySeverity?: SeverityStatistics[] | undefined;
}

/**
 * @public
 */
export interface GetAdministratorAccountRequest {
  /**
   * The unique ID of the detector of the GuardDuty member account.
   *
   * @public
   */
  DetectorId: string | undefined;
}

/**
 * @public
 */
export interface GetAdministratorAccountResponse {
  /**
   * The administrator account details.
   *
   * @public
   */
  Administrator: Administrator | undefined;
}

/**
 * @public
 */
export interface GetCoverageStatisticsRequest {
  /**
   * The unique ID of the GuardDuty detector.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * Represents the criteria used to filter the coverage statistics.
   *
   * @public
   */
  FilterCriteria?: CoverageFilterCriteria | undefined;

  /**
   * Represents the statistics type used to aggregate the coverage details.
   *
   * @public
   */
  StatisticsType: CoverageStatisticsType[] | undefined;
}

/**
 * @public
 */
export interface GetCoverageStatisticsResponse {
  /**
   * Represents the count aggregated by the `statusCode` and `resourceType`.
   *
   * @public
   */
  CoverageStatistics?: CoverageStatistics | undefined;
}

/**
 * @public
 */
export interface GetCustomDetectionRuleRequest {
  /**
   * The unique identifier for the custom detection rule.
   *
   * @public
   */
  RuleId: string | undefined;
}

/**
 * Contains the detection logic for a custom detection rule.
 *
 * @public
 */
export interface RuleDefinition {
  /**
   * The detection logic expression for the rule.
   *
   * @public
   */
  Expression: string | undefined;
}

/**
 * Contains the full details of a custom detection rule, including its detection logic.
 *
 * @public
 */
export interface RuleDetail {
  /**
   * The unique identifier for the rule.
   *
   * @public
   */
  RuleId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the rule.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The display name of the rule.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of what the rule detects.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * The severity level assigned to findings generated by this rule.
   *
   * @public
   */
  Severity: DetectionRuleSeverity | undefined;

  /**
   * The data source that the rule analyzes.
   *
   * @public
   */
  DataSource: DetectionRuleDataSource | undefined;

  /**
   * The MITRE ATT&amp;CK tactic associated with the rule.
   *
   * @public
   */
  Tactic: string | undefined;

  /**
   * The MITRE ATT&amp;CK technique associated with the rule.
   *
   * @public
   */
  Technique: string | undefined;

  /**
   * The Amazon Web Services service associated with the rule.
   *
   * @public
   */
  Service: string | undefined;

  /**
   * The detection logic definition for the rule.
   *
   * @public
   */
  Definition: RuleDefinition | undefined;

  /**
   * The language used for the detection logic expression.
   *
   * @public
   */
  Language?: RuleLanguage | undefined;

  /**
   * The schema version used by the rule definition.
   *
   * @public
   */
  Schema?: RuleSchema | undefined;

  /**
   * Runtime Monitoring-specific details for the rule, including the platforms on which the rule can run and the minimum GuardDuty agent
   * version required on each.
   *
   * @public
   */
  RuntimeMonitoringDetails?: DetectionRuleRuntimeMonitoringDetails | undefined;

  /**
   * The timestamp when the rule was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the rule was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetCustomDetectionRuleResponse {
  /**
   * The details of the custom detection rule.
   *
   * @public
   */
  Rule: RuleDetail | undefined;
}

/**
 * @public
 */
export interface GetCustomDetectionRuleAssociationRequest {
  /**
   * The unique identifier for the custom detection rule.
   *
   * @public
   */
  RuleId: string | undefined;

  /**
   * The unique identifier for the association.
   *
   * @public
   */
  AssociationId: string | undefined;
}

/**
 * @public
 */
export interface GetCustomDetectionRuleAssociationResponse {
  /**
   * The details of the custom detection rule association.
   *
   * @public
   */
  RuleAssociation: AssociationDetail | undefined;

  /**
   * The tags associated with the custom detection rule association resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetCustomDetectionRuleOrgConfigurationRequest {
  /**
   * The unique identifier for the custom detection rule.
   *
   * @public
   */
  RuleId: string | undefined;

  /**
   * The execution mode of the organization configuration to retrieve. Valid values: `LIVE` | `DRY_RUN`.
   *
   * @public
   */
  Mode: AssociationMode | undefined;
}

/**
 * @public
 */
export interface GetCustomDetectionRuleOrgConfigurationResponse {
  /**
   * The details of the organization configuration.
   *
   * @public
   */
  Configuration: DetectionRuleOrgConfiguration | undefined;
}

/**
 * @public
 */
export interface GetDetectorRequest {
  /**
   * The unique ID of the detector that you want to get.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;
}

/**
 * @public
 */
export interface GetDetectorResponse {
  /**
   * The timestamp of when the detector was created.
   *
   * @public
   */
  CreatedAt?: string | undefined;

  /**
   * The publishing frequency of the finding.
   *
   * @public
   */
  FindingPublishingFrequency?: FindingPublishingFrequency | undefined;

  /**
   * The GuardDuty service role.
   *
   * @public
   */
  ServiceRole: string | undefined;

  /**
   * The detector status.
   *
   * @public
   */
  Status: DetectorStatus | undefined;

  /**
   * The last-updated timestamp for the detector.
   *
   * @public
   */
  UpdatedAt?: string | undefined;

  /**
   * Describes which data sources are enabled for the detector.
   *
   * @deprecated This parameter is deprecated, use Features instead.
   * @public
   */
  DataSources?: DataSourceConfigurationsResult | undefined;

  /**
   * The tags of the detector resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Describes the features that have been enabled for the detector.
   *
   * @public
   */
  Features?: DetectorFeatureConfigurationResult[] | undefined;
}

/**
 * @public
 */
export interface GetFilterRequest {
  /**
   * The unique ID of the detector that is associated with this filter.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The name of the filter you want to get.
   *
   * @public
   */
  FilterName: string | undefined;
}

/**
 * @public
 */
export interface GetFilterResponse {
  /**
   * The name of the filter.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The description of the filter.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Specifies the action that is to be applied to the findings that match the filter.
   *
   * @public
   */
  Action: FilterAction | undefined;

  /**
   * Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the
   * findings.
   *
   * @public
   */
  Rank?: number | undefined;

  /**
   * Represents the criteria to be used in the filter for querying findings.
   *
   * @public
   */
  FindingCriteria: FindingCriteria | undefined;

  /**
   * The tags of the filter resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The timestamp when the filter was created. This field is not available for filters that were created before the lifecycle metadata
   * feature was enabled (legacy filters).
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the filter was last updated. For legacy filters, this field is present only after the filter has been updated at
   * least once since the lifecycle metadata feature was enabled.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The version of the filter. Every time the filter is updated, the version increments by 1. This field is not available for legacy
   * filters that were created before the lifecycle metadata feature was enabled.
   *
   * @public
   */
  Version?: number | undefined;
}

/**
 * @public
 */
export interface GetFindingsRequest {
  /**
   * The ID of the detector that specifies the GuardDuty service whose findings you want to retrieve.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The IDs of the findings that you want to retrieve.
   *
   * @public
   */
  FindingIds: string[] | undefined;

  /**
   * Represents the criteria used for sorting findings.
   *
   * @public
   */
  SortCriteria?: SortCriteria | undefined;
}

/**
 * @public
 */
export interface GetFindingsResponse {
  /**
   * A list of findings.
   *
   * @public
   */
  Findings: Finding[] | undefined;
}

/**
 * @public
 */
export interface GetFindingsStatisticsRequest {
  /**
   * The ID of the detector whose findings statistics you want to retrieve.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The types of finding statistics to retrieve.
   *
   * @deprecated This parameter is deprecated, please use GroupBy instead.
   * @public
   */
  FindingStatisticTypes?: FindingStatisticType[] | undefined;

  /**
   * Represents the criteria that is used for querying findings.
   *
   * @public
   */
  FindingCriteria?: FindingCriteria | undefined;

  /**
   * Displays the findings statistics grouped by one of the listed valid values.
   *
   * @public
   */
  GroupBy?: GroupByType | undefined;

  /**
   * Displays the sorted findings in the requested order. The default value of `orderBy` is `DESC`.
   *
   * You can use this parameter only with the `groupBy` parameter.
   *
   * @public
   */
  OrderBy?: OrderBy | undefined;

  /**
   * The maximum number of results to be returned in the response. The default value is 25.
   *
   * You can use this parameter only with the `groupBy` parameter.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface GetFindingsStatisticsResponse {
  /**
   * The finding statistics object.
   *
   * @public
   */
  FindingStatistics: FindingStatistics | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * This parameter is currently not supported.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetInvestigationRequest {
  /**
   * The unique ID of the GuardDuty detector associated with the investigation.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique identifier of the investigation to retrieve.
   *
   * @public
   */
  InvestigationId: string | undefined;

  /**
   * The format in which to return the investigation summary. Possible values:
   *
   * - `STRING` – (Default) Returns the summary as text in `Summary`.
   * - `STRUCTURED` – Returns a typed summary in `SummaryData`.
   *
   * GuardDuty returns a summary only when the investigation status is `COMPLETED`.
   *
   * @public
   */
  SummaryFormat?: SummaryFormat | undefined;
}

/**
 * Contains information about the product that produced an investigation.
 *
 * @public
 */
export interface Product {
  /**
   * The name of the product.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The specific feature within the product that produced the investigation.
   *
   * @public
   */
  Feature?: string | undefined;
}

/**
 * Contains metadata about the product and version that produced an investigation.
 *
 * @public
 */
export interface InvestigationMetadata {
  /**
   * The version of the investigation engine that produced the results.
   *
   * @public
   */
  Version: string | undefined;

  /**
   * Information about the product that produced the investigation.
   *
   * @public
   */
  Product: Product | undefined;
}

/**
 * Contains the start and end of a time window.
 *
 * @public
 */
export interface QueryTimeWindow {
  /**
   * The timestamp at which the time window starts.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The timestamp at which the time window ends.
   *
   * @public
   */
  EndTime?: Date | undefined;
}

/**
 * Contains information about what an investigation analyzed. Only the identifier that matches `InvestigationType` is set.
 *
 * @public
 */
export interface InvestigationScope {
  /**
   * The type of investigation. Possible values:
   *
   * - `FINDING` – An investigation of a specific GuardDuty finding.
   * - `ACCOUNT` – An investigation of the threat posture of an Amazon Web Services account.
   * - `ORGANIZATION` – An investigation of your organization's threat posture.
   *
   * @public
   */
  InvestigationType?: InvestigationType | undefined;

  /**
   * The ID of the finding that the investigation analyzed. Set only when `InvestigationType` is `FINDING`.
   *
   * @public
   */
  FindingId?: string | undefined;

  /**
   * The ID of the Amazon Web Services account that the investigation analyzed. Set only when `InvestigationType` is `ACCOUNT`.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The ID of the administrator account of the organization that the investigation analyzed. Set only when `InvestigationType` is
   * `ORGANIZATION`.
   *
   * @public
   */
  AdminAccountId?: string | undefined;

  /**
   * The time window over which the investigation queried data, set only when `InvestigationType` is `ACCOUNT` or `ORGANIZATION`.
   *
   * @public
   */
  QueryTimeWindow?: QueryTimeWindow | undefined;
}

/**
 * Contains the key observations of an investigation.
 *
 * @public
 */
export interface KeyObservations {
  /**
   * A short title for the key observations.
   *
   * @public
   */
  Title?: string | undefined;

  /**
   * A narrative explanation of the key observations.
   *
   * @public
   */
  Narrative?: string | undefined;

  /**
   * The individual key observations.
   *
   * @public
   */
  Observations?: string[] | undefined;
}

/**
 * Contains a summary of findings across an organization.
 *
 * @public
 */
export interface OrganizationFindingsSummary {
  /**
   * The total number of findings across the organization.
   *
   * @public
   */
  TotalFindings?: number | undefined;

  /**
   * The number of findings at each severity level across the organization.
   *
   * @public
   */
  SeverityBreakdown?: SeverityBreakdown | undefined;

  /**
   * The finding types that have the most findings, with counts.
   *
   * @public
   */
  TopFindingTypes?: FindingTypeCount[] | undefined;

  /**
   * The number of findings in each time window.
   *
   * @public
   */
  ByTimeWindow?: TimeWindowGroup[] | undefined;

  /**
   * The total number of accounts in the organization.
   *
   * @public
   */
  TotalAccountCount?: number | undefined;

  /**
   * The number of accounts that have findings.
   *
   * @public
   */
  AffectedAccountCount?: number | undefined;
}

/**
 * Contains an analysis of the findings across an organization.
 *
 * @public
 */
export interface OrganizationAnalysis {
  /**
   * A summary of the findings across the organization.
   *
   * @public
   */
  FindingsSummary?: OrganizationFindingsSummary | undefined;

  /**
   * The accounts in the organization that have findings, with the number of findings in each.
   *
   * @public
   */
  AccountBreakdown?: AccountSummary[] | undefined;
}

/**
 * Contains a recommended action.
 *
 * @public
 */
export interface Recommendation {
  /**
   * A short title for the recommendation.
   *
   * @public
   */
  Title?: string | undefined;

  /**
   * The reason for the recommendation.
   *
   * @public
   */
  Rationale?: string | undefined;

  /**
   * The category of the recommendation. Possible values are `ENABLE_PROTECTION`, `FURTHER_INVESTIGATION`, `SUPPRESSION_RULE`, `HARDENING`,
   * and `MONITORING`.
   *
   * @public
   */
  Category?: RecommendationCategory | undefined;

  /**
   * The priority of the recommendation. Possible values are `IMMEDIATE`, `SHORT_TERM`, and `STRATEGIC`.
   *
   * @public
   */
  Priority?: ActionPriority | undefined;

  /**
   * CLI commands that you can run to carry out the recommendation.
   *
   * @public
   */
  CliCommands?: string[] | undefined;
}

/**
 * Contains an assessment of the threat that a `FINDING` investigation identified.
 *
 * @public
 */
export interface ThreatAssessment {
  /**
   * The phases of the attack, in terms of MITRE ATT&amp;CK tactics.
   *
   * @public
   */
  AttackProgression?: AttackPhase[] | undefined;

  /**
   * A description of the likely threat actor.
   *
   * @public
   */
  ThreatActorProfile?: string | undefined;
}

/**
 * Contains the structured summary of a GuardDuty investigation. The fields that are present depend on the investigation type.
 *
 * @public
 */
export interface InvestigationSummaryData {
  /**
   * For a `FINDING` investigation, the type of the finding that the investigation analyzed.
   *
   * @public
   */
  FindingType?: string | undefined;

  /**
   * For a `FINDING` investigation, an assessment of the threat, including how the attack progressed.
   *
   * @public
   */
  ThreatAssessment?: ThreatAssessment | undefined;

  /**
   * For a `FINDING` investigation, actions that you can take to respond to the threat, grouped by defensive tactic.
   *
   * @public
   */
  Countermeasures?: Countermeasure[] | undefined;

  /**
   * For an `ACCOUNT` investigation, an analysis of the findings in the investigated account.
   *
   * @public
   */
  AccountAnalysis?: AccountAnalysis | undefined;

  /**
   * For an `ORGANIZATION` investigation, an analysis of the findings across the organization.
   *
   * @public
   */
  OrganizationAnalysis?: OrganizationAnalysis | undefined;

  /**
   * The key observations of the investigation.
   *
   * @public
   */
  KeyObservations?: KeyObservations | undefined;

  /**
   * For an `ACCOUNT` or `ORGANIZATION` investigation, the recommended actions.
   *
   * @public
   */
  Recommendations?: Recommendation[] | undefined;
}

/**
 * Contains the details and results of a GuardDuty investigation.
 *
 * @public
 */
export interface Investigation {
  /**
   * The unique identifier of the investigation.
   *
   * @public
   */
  InvestigationId: string | undefined;

  /**
   * The current status of the investigation. Possible values are `RUNNING`, `COMPLETED`, and `FAILED`.
   *
   * @public
   */
  Status: InvestigationStatus | undefined;

  /**
   * The natural-language prompt that initiated this investigation.
   *
   * @public
   */
  TriggerPrompt: string | undefined;

  /**
   * The account that initiated the investigation.
   *
   * @public
   */
  TriggeredBy: string | undefined;

  /**
   * Metadata about the product and version that produced the investigation.
   *
   * @public
   */
  Metadata?: InvestigationMetadata | undefined;

  /**
   * Details about the cloud environment in which the investigation was performed, including the provider, region, and account.
   *
   * @public
   */
  Cloud?: CloudDetails | undefined;

  /**
   * The assessed risk level of the investigated threat. Possible values are `Info`, `Low`, `Medium`, `High`, and `Critical`.
   *
   * @public
   */
  RiskLevel?: RiskLevel | undefined;

  /**
   * A human-readable description of the assessed risk.
   *
   * @public
   */
  Risk?: string | undefined;

  /**
   * The confidence level of the investigation's assessment. Possible values are `Unknown`, `Low`, `Medium`, and `High`.
   *
   * @public
   */
  Confidence?: Confidence | undefined;

  /**
   * A summary of the investigation results as text, up to 262,144 characters. Returned only when the investigation status is `COMPLETED`.
   * When you set `SummaryFormat` to `STRUCTURED`, the summary is returned in `SummaryData` instead, unless it isn't available in a
   * structured form, in which case it's returned in this field.
   *
   * @public
   */
  Summary?: string | undefined;

  /**
   * A structured summary of the investigation results. GuardDuty returns this field only when you set `SummaryFormat` to `STRUCTURED`, the
   * investigation status is `COMPLETED`, and the summary is available in a structured form. When this field is returned, `Summary` isn't
   * returned.
   *
   * @public
   */
  SummaryData?: InvestigationSummaryData | undefined;

  /**
   * Information about what the investigation analyzed, including the investigation type, the finding, account, or organization that was
   * analyzed, and, for `ACCOUNT` and `ORGANIZATION` investigations, the time window over which the investigation queried data. Returned
   * only when the investigation status is `COMPLETED`.
   *
   * @public
   */
  Scope?: InvestigationScope | undefined;

  /**
   * The timestamp at which the investigation started.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The timestamp at which the investigation completed.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * Details about the error if the investigation status is `FAILED`.
   *
   * @public
   */
  Error?: string | undefined;
}

/**
 * @public
 */
export interface GetInvestigationResponse {
  /**
   * The details and results of the requested investigation.
   *
   * @public
   */
  Investigation: Investigation | undefined;
}

/**
 * @public
 */
export interface GetInvitationsCountRequest {}

/**
 * @public
 */
export interface GetInvitationsCountResponse {
  /**
   * The number of received invitations.
   *
   * @public
   */
  InvitationsCount?: number | undefined;
}

/**
 * @public
 */
export interface GetIPSetRequest {
  /**
   * The unique ID of the detector that is associated with the IPSet.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique ID of the IPSet to retrieve.
   *
   * @public
   */
  IpSetId: string | undefined;
}

/**
 * @public
 */
export interface GetIPSetResponse {
  /**
   * The user-friendly name for the IPSet.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The format of the file that contains the IPSet.
   *
   * @public
   */
  Format: IpSetFormat | undefined;

  /**
   * The URI of the file that contains the IPSet.
   *
   * @public
   */
  Location: string | undefined;

  /**
   * The status of IPSet file that was uploaded.
   *
   * @public
   */
  Status: IpSetStatus | undefined;

  /**
   * The tags of the IPSet resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter. This field appears in the
   * response only if it was provided during IPSet creation or update.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;
}

/**
 * @public
 */
export interface GetMalwareProtectionPlanRequest {
  /**
   * A unique identifier associated with Malware Protection plan resource.
   *
   * @public
   */
  MalwareProtectionPlanId: string | undefined;
}

/**
 * Information about the issue code and message associated to the status of your Malware Protection plan.
 *
 * @public
 */
export interface MalwareProtectionPlanStatusReason {
  /**
   * Issue code.
   *
   * @public
   */
  Code?: string | undefined;

  /**
   * Issue message that specifies the reason. For information about potential troubleshooting steps, see [Troubleshooting Malware Protection
   * for S3 status issues](https://docs.aws.amazon.com/guardduty/latest/ug/troubleshoot-s3-malware-protection-status-errors.html) in
   * the *Amazon GuardDuty User Guide*.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface GetMalwareProtectionPlanResponse {
  /**
   * Amazon Resource Name (ARN) of the protected resource.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * Amazon Resource Name (ARN) of the IAM role that includes the permissions to scan and add tags to the associated protected resource.
   *
   * @public
   */
  Role?: string | undefined;

  /**
   * Information about the protected resource that is associated with the created Malware Protection plan. Presently, `S3Bucket` is the only
   * supported protected resource.
   *
   * @public
   */
  ProtectedResource?: CreateProtectedResource | undefined;

  /**
   * Information about whether the tags will be added to the S3 object after scanning.
   *
   * @public
   */
  Actions?: MalwareProtectionPlanActions | undefined;

  /**
   * The timestamp when the Malware Protection plan resource was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * Malware Protection plan status.
   *
   * @public
   */
  Status?: MalwareProtectionPlanStatus | undefined;

  /**
   * Information about the issue code and message associated to the status of your Malware Protection plan.
   *
   * @public
   */
  StatusReasons?: MalwareProtectionPlanStatusReason[] | undefined;

  /**
   * Tags added to the Malware Protection plan resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetMalwareScanRequest {
  /**
   * A unique identifier that gets generated when you invoke the API without any error. Each malware scan has a corresponding scan ID. Using
   * this scan ID, you can monitor the status of your malware scan.
   *
   * @public
   */
  ScanId: string | undefined;
}

/**
 * Contains information about the recovery point configuration used in the scan.
 *
 * @public
 */
export interface ScanConfigurationRecoveryPoint {
  /**
   * The name of the Amazon Web Services Backup vault that contains the recovery point for the scanned.
   *
   * @public
   */
  BackupVaultName?: string | undefined;

  /**
   * The time range within the continuous backup in Amazon Web Services Backup that was scanned for a point-in-time recovery resource.
   *
   * @public
   */
  ContinuousScanDetails?: ScanConfigurationContinuousScanDetails | undefined;
}

/**
 * Contains information about the configuration used for the malware scan.
 *
 * @public
 */
export interface ScanConfiguration {
  /**
   * Amazon Resource Name (ARN) of the IAM role that should contain the required permissions for the scan.
   *
   * @public
   */
  Role?: string | undefined;

  /**
   * Information about the entity that triggered the malware scan.
   *
   * @public
   */
  TriggerDetails?: TriggerDetails | undefined;

  /**
   * Information about the incremental scan configuration, if applicable.
   *
   * @public
   */
  IncrementalScanDetails?: IncrementalScanDetails | undefined;

  /**
   * Information about the recovery point configuration used for the scan, if applicable.
   *
   * @public
   */
  RecoveryPoint?: ScanConfigurationRecoveryPoint | undefined;
}

/**
 * Contains additional information about a resource that was scanned.
 *
 * @public
 */
export interface ScannedResourceDetails {
  /**
   * Contains information about the EBS volume that was scanned.
   *
   * @public
   */
  EbsVolume?: VolumeDetail | undefined;

  /**
   * Contains information about the EBS snapshot that was scanned.
   *
   * @public
   */
  EbsSnapshot?: EbsSnapshot | undefined;
}

/**
 * Contains information about a resource that was scanned as part of the malware scan operation.
 *
 * @public
 */
export interface ScannedResource {
  /**
   * Amazon Resource Name (ARN) of the scanned resource.
   *
   * @public
   */
  ScannedResourceArn?: string | undefined;

  /**
   * The resource type of the scanned resource.
   *
   * @public
   */
  ScannedResourceType?: MalwareProtectionResourceType | undefined;

  /**
   * The status of the scanned resource.
   *
   * @public
   */
  ScannedResourceStatus?: MalwareProtectionScanStatus | undefined;

  /**
   * The reason for the scan status of this particular resource, if applicable.
   *
   * @public
   */
  ScanStatusReason?: ScanStatusReason | undefined;

  /**
   * Information about the scanned resource.
   *
   * @public
   */
  ResourceDetails?: ScannedResourceDetails | undefined;
}

/**
 * Contains information about a specific threat that was detected during the malware scan.
 *
 * @public
 */
export interface ScanResultThreat {
  /**
   * The name of the detected threat.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The source that detected this threat.
   *
   * @public
   */
  Source?: DetectionSource | undefined;

  /**
   * The number of instances of this threat that were detected.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The hash value associated with the detected threat.
   *
   * @public
   */
  Hash?: string | undefined;

  /**
   * Additional information about where this threat was detected.
   *
   * @public
   */
  ItemDetails?: ItemDetails[] | undefined;
}

/**
 * Contains information about the results of the malware scan.
 *
 * @public
 */
export interface GetMalwareScanResultDetails {
  /**
   * Status indicating whether threats were found for a completed scan.
   *
   * @public
   */
  ScanResultStatus?: ScanResultStatus | undefined;

  /**
   * The total number of files that were skipped during the scan.
   *
   * @public
   */
  SkippedFileCount?: number | undefined;

  /**
   * The total number of files that failed to be scanned.
   *
   * @public
   */
  FailedFileCount?: number | undefined;

  /**
   * The total number of files in which threats were detected.
   *
   * @public
   */
  ThreatFoundFileCount?: number | undefined;

  /**
   * The total number of files that were processed during the scan.
   *
   * @public
   */
  TotalFileCount?: number | undefined;

  /**
   * The total number of bytes that were scanned.
   *
   * @public
   */
  TotalBytes?: number | undefined;

  /**
   * The total number of unique threats that were detected during the scan.
   *
   * @public
   */
  UniqueThreatCount?: number | undefined;

  /**
   * The threats that were detected during the malware scan.
   *
   * @public
   */
  Threats?: ScanResultThreat[] | undefined;
}

/**
 * @public
 */
export interface GetMalwareScanResponse {
  /**
   * A unique identifier associated with the malware scan. Each malware scan has a corresponding scan ID. Using this scan ID, you can
   * monitor the status of your malware scan.
   *
   * @public
   */
  ScanId?: string | undefined;

  /**
   * The unique ID of the detector that is associated with the request, if it belongs to an account which is a GuardDuty customer.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId?: string | undefined;

  /**
   * The unique detector ID of the administrator account that the request is associated with. If the account is an administrator, the
   * `AdminDetectorId` will be the same as the one used for
   * `DetectorId. If the customer is not a GuardDuty customer, this field will not be present.`.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  AdminDetectorId?: string | undefined;

  /**
   * Amazon Resource Name (ARN) of the resource on which a malware scan was invoked.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The type of resource that was scanned for malware.
   *
   * @public
   */
  ResourceType?: MalwareProtectionResourceType | undefined;

  /**
   * The total number of resources that were successfully scanned. This is dependent on the resource type.
   *
   * @public
   */
  ScannedResourcesCount?: number | undefined;

  /**
   * The total number of resources that were skipped during the scan.
   *
   * @public
   */
  SkippedResourcesCount?: number | undefined;

  /**
   * The total number of resources that failed to be scanned.
   *
   * @public
   */
  FailedResourcesCount?: number | undefined;

  /**
   * A list of resources along with their metadata that were scanned as part of the malware scan operation.
   *
   * @public
   */
  ScannedResources?: ScannedResource[] | undefined;

  /**
   * Information about the scan configuration used for the malware scan.
   *
   * @public
   */
  ScanConfiguration?: ScanConfiguration | undefined;

  /**
   * The category of the malware scan, indicating the type of scan performed.
   *
   * @public
   */
  ScanCategory?: ScanCategory | undefined;

  /**
   * A value representing the current status of the malware scan.
   *
   * @public
   */
  ScanStatus?: MalwareProtectionScanStatus | undefined;

  /**
   * Represents the reason for the current scan status, if applicable.
   *
   * @public
   */
  ScanStatusReason?: ScanStatusReason | undefined;

  /**
   * A value representing the initiator of the scan.
   *
   * @public
   */
  ScanType?: MalwareProtectionScanType | undefined;

  /**
   * The timestamp representing when the malware scan was started.
   *
   * @public
   */
  ScanStartedAt?: Date | undefined;

  /**
   * The timestamp representing when the malware scan was completed.
   *
   * @public
   */
  ScanCompletedAt?: Date | undefined;

  /**
   * Detailed information about the results of the malware scan, if the scan completed.
   *
   * @public
   */
  ScanResultDetails?: GetMalwareScanResultDetails | undefined;
}

/**
 * @public
 */
export interface GetMalwareScanSettingsRequest {
  /**
   * The unique ID of the detector that is associated with this scan.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;
}

/**
 * Represents the `key:value` pair to be matched against given resource property.
 *
 * @public
 */
export interface ScanConditionPair {
  /**
   * Represents the **key** in the map condition.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * Represents optional **value** in the map condition. If not specified, only the **key** will be matched.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Contains information about the condition.
 *
 * @public
 */
export interface ScanCondition {
  /**
   * Represents an *mapEqual* **condition to be applied to a single field when triggering for malware scan.**
   * @public
   */
  MapEquals: ScanConditionPair[] | undefined;
}

/**
 * Contains information about criteria used to filter resources before triggering malware scan.
 *
 * @public
 */
export interface ScanResourceCriteria {
  /**
   * Represents condition that when matched will allow a malware scan for a certain resource.
   *
   * @public
   */
  Include?: Partial<Record<ScanCriterionKey, ScanCondition>> | undefined;

  /**
   * Represents condition that when matched will prevent a malware scan for a certain resource.
   *
   * @public
   */
  Exclude?: Partial<Record<ScanCriterionKey, ScanCondition>> | undefined;
}

/**
 * @public
 */
export interface GetMalwareScanSettingsResponse {
  /**
   * Represents the criteria to be used in the filter for scanning resources.
   *
   * @public
   */
  ScanResourceCriteria?: ScanResourceCriteria | undefined;

  /**
   * An enum value representing possible snapshot preservation settings.
   *
   * @public
   */
  EbsSnapshotPreservation?: EbsSnapshotPreservation | undefined;
}

/**
 * @deprecated This input is deprecated, use GetAdministratorAccountRequest instead.
 * @public
 */
export interface GetMasterAccountRequest {
  /**
   * The unique ID of the detector of the GuardDuty member account.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;
}

/**
 * Contains information about the administrator account and invitation.
 *
 * @public
 */
export interface Master {
  /**
   * The ID of the account used as the administrator account.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The value used to validate the administrator account to the member account.
   *
   * @public
   */
  InvitationId?: string | undefined;

  /**
   * The status of the relationship between the administrator and member accounts.
   *
   * @public
   */
  RelationshipStatus?: string | undefined;

  /**
   * The timestamp when the invitation was sent.
   *
   * @public
   */
  InvitedAt?: string | undefined;
}

/**
 * @deprecated This output is deprecated, use GetAdministratorAccountResponse instead.
 * @public
 */
export interface GetMasterAccountResponse {
  /**
   * The administrator account details.
   *
   * @public
   */
  Master: Master | undefined;
}

/**
 * @public
 */
export interface GetMemberDetectorsRequest {
  /**
   * The detector ID for the administrator account.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A list of member account IDs.
   *
   * @public
   */
  AccountIds: string[] | undefined;
}

/**
 * Information about the additional configuration for the member account.
 *
 * @public
 */
export interface MemberAdditionalConfigurationResult {
  /**
   * Indicates the name of the additional configuration that is set for the member account.
   *
   * @public
   */
  Name?: OrgFeatureAdditionalConfiguration | undefined;

  /**
   * Indicates the status of the additional configuration that is set for the member account.
   *
   * @public
   */
  Status?: FeatureStatus | undefined;

  /**
   * The timestamp at which the additional configuration was set for the member account. This is in UTC format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * Indicates what manages the additional configuration. A value of `GUARDDUTY_POLICY` means a GuardDuty policy manages the additional
   * configuration.
   *
   * @public
   */
  ManagedBy?: ManagedBy | undefined;
}

/**
 * Contains information about the features for the member account.
 *
 * @public
 */
export interface MemberFeaturesConfigurationResult {
  /**
   * Indicates the name of the feature that is enabled for the detector.
   *
   * @public
   */
  Name?: OrgFeature | undefined;

  /**
   * Indicates the status of the feature that is enabled for the detector.
   *
   * @public
   */
  Status?: FeatureStatus | undefined;

  /**
   * The timestamp at which the feature object was updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * Indicates the additional configuration of the feature that is configured for the member account.
   *
   * @public
   */
  AdditionalConfiguration?: MemberAdditionalConfigurationResult[] | undefined;

  /**
   * Indicates what manages the feature. A value of `GUARDDUTY_POLICY` means a GuardDuty policy manages the feature.
   *
   * @public
   */
  ManagedBy?: ManagedBy | undefined;
}

/**
 * Contains information on which data sources are enabled for a member account.
 *
 * @public
 */
export interface MemberDataSourceConfiguration {
  /**
   * The account ID for the member account.
   *
   * @public
   */
  AccountId: string | undefined;

  /**
   * Contains information on the status of data sources for the account.
   *
   * @deprecated This parameter is deprecated, use Features instead.
   * @public
   */
  DataSources: DataSourceConfigurationsResult | undefined;

  /**
   * Contains information about the status of the features for the member account.
   *
   * @public
   */
  Features?: MemberFeaturesConfigurationResult[] | undefined;
}

/**
 * @public
 */
export interface GetMemberDetectorsResponse {
  /**
   * An object that describes which data sources are enabled for a member account.
   *
   * @public
   */
  MemberDataSourceConfigurations: MemberDataSourceConfiguration[] | undefined;

  /**
   * A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.
   *
   * @public
   */
  UnprocessedAccounts: UnprocessedAccount[] | undefined;
}

/**
 * @public
 */
export interface GetMembersRequest {
  /**
   * The unique ID of the detector of the GuardDuty account whose members you want to retrieve.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A list of account IDs of the GuardDuty member accounts that you want to describe.
   *
   * @public
   */
  AccountIds: string[] | undefined;
}

/**
 * Contains information about the member account.
 *
 * @public
 */
export interface Member {
  /**
   * The ID of the member account.
   *
   * @public
   */
  AccountId: string | undefined;

  /**
   * The detector ID of the member account.
   *
   * @public
   */
  DetectorId?: string | undefined;

  /**
   * The administrator account ID.
   *
   * @public
   */
  MasterId: string | undefined;

  /**
   * The email address of the member account.
   *
   * @public
   */
  Email: string | undefined;

  /**
   * The status of the relationship between the member and the administrator.
   *
   * @public
   */
  RelationshipStatus: string | undefined;

  /**
   * The timestamp when the invitation was sent.
   *
   * @public
   */
  InvitedAt?: string | undefined;

  /**
   * The last-updated timestamp of the member.
   *
   * @public
   */
  UpdatedAt: string | undefined;

  /**
   * The administrator account ID.
   *
   * @public
   */
  AdministratorId?: string | undefined;
}

/**
 * @public
 */
export interface GetMembersResponse {
  /**
   * A list of members.
   *
   * @public
   */
  Members: Member[] | undefined;

  /**
   * A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.
   *
   * @public
   */
  UnprocessedAccounts: UnprocessedAccount[] | undefined;
}

/**
 * Information about the coverage statistic for the additional configuration of the feature.
 *
 * @public
 */
export interface OrganizationFeatureStatisticsAdditionalConfiguration {
  /**
   * Name of the additional configuration within a feature.
   *
   * @public
   */
  Name?: OrgFeatureAdditionalConfiguration | undefined;

  /**
   * Total number of accounts that have enabled the additional configuration.
   *
   * @public
   */
  EnabledAccountsCount?: number | undefined;
}

/**
 * Information about the number of accounts that have enabled a specific feature.
 *
 * @public
 */
export interface OrganizationFeatureStatistics {
  /**
   * Name of the feature.
   *
   * @public
   */
  Name?: OrgFeature | undefined;

  /**
   * Total number of accounts that have enabled a specific feature.
   *
   * @public
   */
  EnabledAccountsCount?: number | undefined;

  /**
   * Name of the additional configuration.
   *
   * @public
   */
  AdditionalConfiguration?: OrganizationFeatureStatisticsAdditionalConfiguration[] | undefined;
}

/**
 * Information about the coverage statistics of the features for the entire Amazon Web Services organization.
 *
 * When you create a new Amazon Web Services organization, it might take up to 24 hours to generate the statistics summary for this
 * organization.
 *
 * @public
 */
export interface OrganizationStatistics {
  /**
   * Total number of accounts in your Amazon Web Services organization.
   *
   * @public
   */
  TotalAccountsCount?: number | undefined;

  /**
   * Total number of accounts in your Amazon Web Services organization that are associated with GuardDuty.
   *
   * @public
   */
  MemberAccountsCount?: number | undefined;

  /**
   * Total number of active accounts in your Amazon Web Services organization that are associated with GuardDuty.
   *
   * @public
   */
  ActiveAccountsCount?: number | undefined;

  /**
   * Total number of accounts that have enabled GuardDuty.
   *
   * @public
   */
  EnabledAccountsCount?: number | undefined;

  /**
   * Retrieves the coverage statistics for each feature.
   *
   * @public
   */
  CountByFeature?: OrganizationFeatureStatistics[] | undefined;
}

/**
 * Information about GuardDuty coverage statistics for members in your Amazon Web Services organization.
 *
 * @public
 */
export interface OrganizationDetails {
  /**
   * The timestamp at which the organization statistics was last updated. This is in UTC format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * Information about the GuardDuty coverage statistics for members in your Amazon Web Services organization.
   *
   * @public
   */
  OrganizationStatistics?: OrganizationStatistics | undefined;
}

/**
 * @public
 */
export interface GetOrganizationStatisticsResponse {
  /**
   * Information about the statistics report for your organization.
   *
   * @public
   */
  OrganizationDetails?: OrganizationDetails | undefined;
}

/**
 * @public
 */
export interface GetRemainingFreeTrialDaysRequest {
  /**
   * The unique ID of the detector of the GuardDuty member account.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A list of account identifiers of the GuardDuty member account.
   *
   * @public
   */
  AccountIds: string[] | undefined;
}

/**
 * @public
 */
export interface GetRemainingFreeTrialDaysResponse {
  /**
   * The member accounts which were included in a request and were processed successfully.
   *
   * @public
   */
  Accounts?: AccountFreeTrialInfo[] | undefined;

  /**
   * The member account that was included in a request but for which the request could not be processed.
   *
   * @public
   */
  UnprocessedAccounts?: UnprocessedAccount[] | undefined;
}

/**
 * @public
 */
export interface GetThreatEntitySetRequest {
  /**
   * The unique ID of the detector associated with the threat entity set resource.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique ID that helps GuardDuty identify the threat entity set.
   *
   * @public
   */
  ThreatEntitySetId: string | undefined;
}

/**
 * @public
 */
export interface GetThreatEntitySetResponse {
  /**
   * The name of the threat entity set associated with the specified `threatEntitySetId`.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The format of the file that contains the threat entity set.
   *
   * @public
   */
  Format: ThreatEntitySetFormat | undefined;

  /**
   * The URI of the file that contains the threat entity set.
   *
   * @public
   */
  Location: string | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;

  /**
   * The status of the associated threat entity set.
   *
   * @public
   */
  Status: ThreatEntitySetStatus | undefined;

  /**
   * The tags associated with the threat entity set resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The timestamp when the associated threat entity set was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the associated threat entity set was updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The error details when the status is shown as `ERROR`.
   *
   * @public
   */
  ErrorDetails?: string | undefined;
}

/**
 * @public
 */
export interface GetThreatIntelSetRequest {
  /**
   * The unique ID of the detector that is associated with the threatIntelSet.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique ID of the threatIntelSet that you want to get.
   *
   * @public
   */
  ThreatIntelSetId: string | undefined;
}

/**
 * @public
 */
export interface GetThreatIntelSetResponse {
  /**
   * A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in
   * this ThreatIntelSet.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The format of the threatIntelSet.
   *
   * @public
   */
  Format: ThreatIntelSetFormat | undefined;

  /**
   * The URI of the file that contains the ThreatIntelSet.
   *
   * @public
   */
  Location: string | undefined;

  /**
   * The status of threatIntelSet file uploaded.
   *
   * @public
   */
  Status: ThreatIntelSetStatus | undefined;

  /**
   * The tags of the threat list resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter. This field appears in the
   * response only if it was provided during ThreatIntelSet creation or update.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;
}

/**
 * @public
 */
export interface GetTrustedEntitySetRequest {
  /**
   * The unique ID of the GuardDuty detector associated with this trusted entity set.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique ID that helps GuardDuty identify the trusted entity set.
   *
   * @public
   */
  TrustedEntitySetId: string | undefined;
}

/**
 * @public
 */
export interface GetTrustedEntitySetResponse {
  /**
   * The name of the threat entity set associated with the specified `trustedEntitySetId`.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The format of the file that contains the trusted entity set.
   *
   * @public
   */
  Format: TrustedEntitySetFormat | undefined;

  /**
   * The URI of the file that contains the trusted entity set.
   *
   * @public
   */
  Location: string | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;

  /**
   * The status of the associated trusted entity set.
   *
   * @public
   */
  Status: TrustedEntitySetStatus | undefined;

  /**
   * The tags associated with trusted entity set resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The timestamp when the associated trusted entity set was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The timestamp when the associated trusted entity set was updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The error details when the status is shown as `ERROR`.
   *
   * @public
   */
  ErrorDetails?: string | undefined;
}

/**
 * Contains information about the criteria used to query usage statistics.
 *
 * @public
 */
export interface UsageCriteria {
  /**
   * The account IDs to aggregate usage statistics from.
   *
   * @public
   */
  AccountIds?: string[] | undefined;

  /**
   * The data sources to aggregate usage statistics from.
   *
   * @deprecated This parameter is deprecated, use Features instead.
   * @public
   */
  DataSources?: DataSource[] | undefined;

  /**
   * The resources to aggregate usage statistics from. Only accepts exact resource names.
   *
   * @public
   */
  Resources?: string[] | undefined;

  /**
   * The features to aggregate usage statistics from.
   *
   * @public
   */
  Features?: UsageFeature[] | undefined;
}

/**
 * @public
 */
export interface GetUsageStatisticsRequest {
  /**
   * The ID of the detector that specifies the GuardDuty service whose usage statistics you want to retrieve.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The type of usage statistics to retrieve.
   *
   * @public
   */
  UsageStatisticType: UsageStatisticType | undefined;

  /**
   * Represents the criteria used for querying usage.
   *
   * @public
   */
  UsageCriteria: UsageCriteria | undefined;

  /**
   * The currency unit you would like to view your usage statistics in. Current valid values are USD.
   *
   * @public
   */
  Unit?: string | undefined;

  /**
   * The maximum number of results to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request
   * to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after
   * the first page.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the total usage with the corresponding currency unit for that value.
 *
 * @public
 */
export interface Total {
  /**
   * The total usage.
   *
   * @public
   */
  Amount?: string | undefined;

  /**
   * The currency unit that the amount is given in.
   *
   * @public
   */
  Unit?: string | undefined;
}

/**
 * Contains information on the total of usage based on account IDs.
 *
 * @public
 */
export interface UsageAccountResult {
  /**
   * The Account ID that generated usage.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * Represents the total of usage for the Account ID.
   *
   * @public
   */
  Total?: Total | undefined;
}

/**
 * Contains information on the result of usage based on data source type.
 *
 * @public
 */
export interface UsageDataSourceResult {
  /**
   * The data source type that generated usage.
   *
   * @public
   */
  DataSource?: DataSource | undefined;

  /**
   * Represents the total of usage for the specified data source.
   *
   * @public
   */
  Total?: Total | undefined;
}

/**
 * Contains information about the result of the total usage based on the feature.
 *
 * @public
 */
export interface UsageFeatureResult {
  /**
   * The feature that generated the usage cost.
   *
   * @public
   */
  Feature?: UsageFeature | undefined;

  /**
   * Contains the total usage with the corresponding currency unit for that value.
   *
   * @public
   */
  Total?: Total | undefined;
}

/**
 * Contains information on the sum of usage based on an Amazon Web Services resource.
 *
 * @public
 */
export interface UsageResourceResult {
  /**
   * The Amazon Web Services resource that generated usage.
   *
   * @public
   */
  Resource?: string | undefined;

  /**
   * Represents the sum total of usage for the specified resource type.
   *
   * @public
   */
  Total?: Total | undefined;
}

/**
 * Contains information on the total of usage based on the topmost 50 account IDs.
 *
 * @public
 */
export interface UsageTopAccountResult {
  /**
   * The unique account ID.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * Contains the total usage with the corresponding currency unit for that value.
   *
   * @public
   */
  Total?: Total | undefined;
}

/**
 * Information about the usage statistics, calculated by top accounts by feature.
 *
 * @public
 */
export interface UsageTopAccountsResult {
  /**
   * Features by which you can generate the usage statistics.
   *
   * `RDS_LOGIN_EVENTS` is currently not supported with `topAccountsByFeature`.
   *
   * @public
   */
  Feature?: UsageFeature | undefined;

  /**
   * The accounts that contributed to the total usage cost.
   *
   * @public
   */
  Accounts?: UsageTopAccountResult[] | undefined;
}

/**
 * Contains the result of GuardDuty usage. If a UsageStatisticType is provided the result for other types will be null.
 *
 * @public
 */
export interface UsageStatistics {
  /**
   * The usage statistic sum organized by account ID.
   *
   * @public
   */
  SumByAccount?: UsageAccountResult[] | undefined;

  /**
   * Lists the top 50 accounts by feature that have generated the most GuardDuty usage, in the order from most to least expensive.
   *
   * Currently, this doesn't support `RDS_LOGIN_EVENTS`.
   *
   * @public
   */
  TopAccountsByFeature?: UsageTopAccountsResult[] | undefined;

  /**
   * The usage statistic sum organized by on data source.
   *
   * @public
   */
  SumByDataSource?: UsageDataSourceResult[] | undefined;

  /**
   * The usage statistic sum organized by resource.
   *
   * @public
   */
  SumByResource?: UsageResourceResult[] | undefined;

  /**
   * Lists the top 50 resources that have generated the most GuardDuty usage, in order from most to least expensive.
   *
   * @public
   */
  TopResources?: UsageResourceResult[] | undefined;

  /**
   * The usage statistic sum organized by feature.
   *
   * @public
   */
  SumByFeature?: UsageFeatureResult[] | undefined;
}

/**
 * @public
 */
export interface GetUsageStatisticsResponse {
  /**
   * The usage statistics object. If a UsageStatisticType was provided, the objects representing other types will be null.
   *
   * @public
   */
  UsageStatistics?: UsageStatistics | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface InviteMembersRequest {
  /**
   * The unique ID of the detector of the GuardDuty account with which you want to invite members.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A list of account IDs of the accounts that you want to invite to GuardDuty as members.
   *
   * @public
   */
  AccountIds: string[] | undefined;

  /**
   * A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as
   * members.
   *
   * @public
   */
  DisableEmailNotification?: boolean | undefined;

  /**
   * The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface InviteMembersResponse {
  /**
   * A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.
   *
   * @public
   */
  UnprocessedAccounts: UnprocessedAccount[] | undefined;
}

/**
 * @public
 */
export interface ListCoverageRequest {
  /**
   * The unique ID of the detector whose coverage details you want to retrieve.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request
   * to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after
   * the first page.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Represents the criteria used to filter the coverage details.
   *
   * @public
   */
  FilterCriteria?: CoverageFilterCriteria | undefined;

  /**
   * Represents the criteria used to sort the coverage details.
   *
   * @public
   */
  SortCriteria?: CoverageSortCriteria | undefined;
}

/**
 * @public
 */
export interface ListCoverageResponse {
  /**
   * A list of resources and their attributes providing cluster details.
   *
   * @public
   */
  Resources: CoverageResource[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCustomDetectionRuleAssociationsRequest {
  /**
   * The maximum number of results to return in a single page. Minimum value of 1, maximum value of 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A pagination token from a previous response. Use this token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The unique identifier for the custom detection rule to filter associations by.
   *
   * @public
   */
  RuleId?: string | undefined;

  /**
   * The rule execution mode to filter associations by.
   *
   * @public
   */
  Mode?: AssociationMode | undefined;
}

/**
 * @public
 */
export interface ListCustomDetectionRuleAssociationsResponse {
  /**
   * A list of custom detection rule association summaries.
   *
   * @public
   */
  RuleAssociations: AssociationSummary[] | undefined;

  /**
   * A pagination token to retrieve the next page of results. If this field is empty, there are no additional results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCustomDetectionRuleOrgConfigurationsRequest {
  /**
   * The maximum number of results to return in a single page. Minimum value of 1, maximum value of 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A pagination token from a previous response. Use this token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The configuration status to filter by.
   *
   * @public
   */
  Status?: DetectionRuleConfigurationStatus | undefined;
}

/**
 * @public
 */
export interface ListCustomDetectionRuleOrgConfigurationsResponse {
  /**
   * A list of organization configurations for custom detection rules.
   *
   * @public
   */
  Configurations: DetectionRuleOrgConfigurationSummary[] | undefined;

  /**
   * A pagination token to retrieve the next page of results. If this field is empty, there are no additional results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCustomDetectionRulesRequest {
  /**
   * The maximum number of results to return in a single page. Minimum value of 1, maximum value of 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A pagination token from a previous response. Use this token to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of filter criteria to apply when listing custom detection rules.
   *
   * @public
   */
  Filters?: DetectionRuleFilter[] | undefined;
}

/**
 * Contains summary information about a custom detection rule.
 *
 * @public
 */
export interface RuleSummary {
  /**
   * The unique identifier for the rule.
   *
   * @public
   */
  RuleId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the rule.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The display name of the rule.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of what the rule detects.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * The severity level assigned to findings generated by this rule.
   *
   * @public
   */
  Severity: DetectionRuleSeverity | undefined;

  /**
   * The data source that the rule analyzes.
   *
   * @public
   */
  DataSource: DetectionRuleDataSource | undefined;

  /**
   * The MITRE ATT&amp;CK tactic associated with the rule.
   *
   * @public
   */
  Tactic: string | undefined;

  /**
   * The MITRE ATT&amp;CK technique associated with the rule.
   *
   * @public
   */
  Technique: string | undefined;

  /**
   * The Amazon Web Services service associated with the rule.
   *
   * @public
   */
  Service: string | undefined;

  /**
   * The language used for the detection logic expression.
   *
   * @public
   */
  Language?: RuleLanguage | undefined;

  /**
   * The schema version used by the rule definition.
   *
   * @public
   */
  Schema?: RuleSchema | undefined;

  /**
   * The timestamp when the rule was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the rule was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCustomDetectionRulesResponse {
  /**
   * A list of custom detection rule summaries.
   *
   * @public
   */
  Rules: RuleSummary[] | undefined;

  /**
   * A pagination token to retrieve the next page of results. If this field is empty, there are no additional results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDetectorsRequest {
  /**
   * You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum
   * value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDetectorsResponse {
  /**
   * A list of detector IDs.
   *
   * @public
   */
  DetectorIds: string[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFiltersRequest {
  /**
   * The unique ID of the detector that is associated with the filter.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum
   * value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFiltersResponse {
  /**
   * A list of filter names.
   *
   * @public
   */
  FilterNames: string[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFindingsRequest {
  /**
   * The ID of the detector that specifies the GuardDuty service whose findings you want to list.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * Represents the criteria used for querying findings. Valid values include:
   *
   * - JSON field name
   * - accountId
   * - region
   * - confidence
   * - id
   * - resource.accessKeyDetails.accessKeyId
   * - resource.accessKeyDetails.principalId
   * - resource.accessKeyDetails.userName
   * - resource.accessKeyDetails.userType
   * - resource.instanceDetails.iamInstanceProfile.id
   * - resource.instanceDetails.imageId
   * - resource.instanceDetails.instanceId
   * - resource.instanceDetails.networkInterfaces.ipv6Addresses
   * - resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress
   * - resource.instanceDetails.networkInterfaces.publicDnsName
   * - resource.instanceDetails.networkInterfaces.publicIp
   * - resource.instanceDetails.networkInterfaces.securityGroups.groupId
   * - resource.instanceDetails.networkInterfaces.securityGroups.groupName
   * - resource.instanceDetails.networkInterfaces.subnetId
   * - resource.instanceDetails.networkInterfaces.vpcId
   * - resource.instanceDetails.tags.key
   * - resource.instanceDetails.tags.value
   * - resource.resourceType
   * - service.action.actionType
   * - service.action.awsApiCallAction.api
   * - service.action.awsApiCallAction.callerType
   * - service.action.awsApiCallAction.remoteIpDetails.city.cityName
   * - service.action.awsApiCallAction.remoteIpDetails.country.countryName
   * - service.action.awsApiCallAction.remoteIpDetails.ipAddressV4
   * - service.action.awsApiCallAction.remoteIpDetails.organization.asn
   * - service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg
   * - service.action.awsApiCallAction.serviceName
   * - service.action.dnsRequestAction.domain
   * - service.action.dnsRequestAction.domainWithSuffix
   * - service.action.networkConnectionAction.blocked
   * - service.action.networkConnectionAction.connectionDirection
   * - service.action.networkConnectionAction.localPortDetails.port
   * - service.action.networkConnectionAction.protocol
   * - service.action.networkConnectionAction.remoteIpDetails.country.countryName
   * - service.action.networkConnectionAction.remoteIpDetails.ipAddressV4
   * - service.action.networkConnectionAction.remoteIpDetails.organization.asn
   * - service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg
   * - service.action.networkConnectionAction.remotePortDetails.port
   * - service.additionalInfo.threatListName
   * - service.archived
   *
   *   When this attribute is set to 'true', only archived findings are listed. When it's set to 'false', only unarchived findings are
   *   listed. When this attribute is not set, all existing findings are listed.
   * - service.ebsVolumeScanDetails.scanId
   * - service.resourceRole
   * - severity
   * - type
   * - updatedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format: 1486685375000
   *
   * @public
   */
  FindingCriteria?: FindingCriteria | undefined;

  /**
   * Represents the criteria used for sorting findings.
   *
   * @public
   */
  SortCriteria?: SortCriteria | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value
   * is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFindingsResponse {
  /**
   * The IDs of the findings that you're listing.
   *
   * @public
   */
  FindingIds: string[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInvestigationRecordsRequest {
  /**
   * The unique ID of the GuardDuty detector associated with the investigation.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique identifier of the investigation whose records you want to list.
   *
   * @public
   */
  InvestigationId: string | undefined;

  /**
   * The types of records to return. Possible values are `UPDATE`, `FETCH`, `OBSERVATION`, `ANALYSIS`, and `METADATA`. If you don't specify
   * this parameter, GuardDuty returns records of all types.
   *
   * @public
   */
  RecordTypes?: RecordType[] | undefined;

  /**
   * The maximum number of records to return in a single response. Valid values are 1 to 50. The default value is 20. A response can contain
   * fewer records than this value, or no records, and still include a `NextToken`.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data. Use the same `InvestigationId` and `RecordTypes` values that you used in the previous request.
   *
   * If you specify this parameter for an investigation whose status isn't `COMPLETED`, the operation returns a `BadRequestException`. A
   * `NextToken` expires 24 hours after it's returned.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains operational details about an investigation, such as how long it took.
 *
 * @public
 */
export interface MetadataRecord {
  /**
   * The total time that the investigation took, in milliseconds.
   *
   * @public
   */
  TotalTimeMilliseconds?: number | undefined;
}

/**
 * Contains details about anomalous Kubernetes behavior.
 *
 * @public
 */
export interface KubernetesAnomaly {
  /**
   * A description of the unusual behavior.
   *
   * @public
   */
  UnusualBehavior?: string | undefined;

  /**
   * A description of the normal behavior that the activity was compared against.
   *
   * @public
   */
  BaselineContext?: string | undefined;

  /**
   * The anomaly score of the behavior.
   *
   * @public
   */
  AnomalyScore?: string | undefined;

  /**
   * The period over which the normal behavior was established.
   *
   * @public
   */
  TrainingPeriod?: string | undefined;
}

/**
 * Contains details about a Kubernetes API call.
 *
 * @public
 */
export interface KubernetesApiCall {
  /**
   * The name of the cluster.
   *
   * @public
   */
  ClusterName?: string | undefined;

  /**
   * The Kubernetes user name of the caller.
   *
   * @public
   */
  Username?: string | undefined;

  /**
   * The Kubernetes groups of the caller.
   *
   * @public
   */
  UserGroups?: string | undefined;

  /**
   * The ID of the caller.
   *
   * @public
   */
  UserId?: string | undefined;

  /**
   * The Kubernetes API verb, such as `get` or `create`.
   *
   * @public
   */
  Verb?: string | undefined;

  /**
   * The type of the Kubernetes resource.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The name of the Kubernetes resource.
   *
   * @public
   */
  ResourceName?: string | undefined;

  /**
   * The Kubernetes namespace of the resource.
   *
   * @public
   */
  Namespace?: string | undefined;

  /**
   * The URI of the request.
   *
   * @public
   */
  RequestUri?: string | undefined;

  /**
   * The status code of the API call.
   *
   * @public
   */
  StatusCode?: number | undefined;

  /**
   * The source IP addresses of the API call.
   *
   * @public
   */
  SourceIps?: string | undefined;

  /**
   * The user agent of the caller.
   *
   * @public
   */
  UserAgent?: string | undefined;

  /**
   * The number of matching API calls.
   *
   * @public
   */
  EventCount?: number | undefined;
}

/**
 * Contains details about a Kubernetes workload.
 *
 * @public
 */
export interface InvestigationKubernetesWorkload {
  /**
   * The type of the workload.
   *
   * @public
   */
  WorkloadType?: string | undefined;

  /**
   * The name of the workload.
   *
   * @public
   */
  WorkloadName?: string | undefined;

  /**
   * The containers in the workload.
   *
   * @public
   */
  Containers?: string | undefined;

  /**
   * The volumes of the workload.
   *
   * @public
   */
  Volumes?: string | undefined;

  /**
   * The security context of the workload.
   *
   * @public
   */
  SecurityContext?: string | undefined;
}

/**
 * Contains details about Kubernetes activity. A record contains either `ApiCall` and `Enrichment`, or `Anomaly` and `Workload`.
 *
 * @public
 */
export interface KubernetesActivity {
  /**
   * Details about a Kubernetes API call.
   *
   * @public
   */
  ApiCall?: KubernetesApiCall | undefined;

  /**
   * Details about anomalous Kubernetes behavior.
   *
   * @public
   */
  Anomaly?: KubernetesAnomaly | undefined;

  /**
   * The Kubernetes workload that is associated with the anomaly.
   *
   * @public
   */
  Workload?: InvestigationKubernetesWorkload | undefined;

  /**
   * Additional context about the API call, such as geolocation information.
   *
   * @public
   */
  Enrichment?: Enrichment | undefined;
}

/**
 * Contains information about a threat that a malware scan detected.
 *
 * @public
 */
export interface MalwareThreat {
  /**
   * The name of the threat.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The severity of the threat.
   *
   * @public
   */
  Severity?: string | undefined;

  /**
   * The number of files that the threat infected.
   *
   * @public
   */
  InfectedFileCount?: number | undefined;

  /**
   * Examples of files that the threat infected.
   *
   * @public
   */
  SampleFiles?: string | undefined;
}

/**
 * Contains details about a malware scan.
 *
 * @public
 */
export interface InvestigationMalwareScan {
  /**
   * The ID of the scan.
   *
   * @public
   */
  ScanId?: string | undefined;

  /**
   * The type of the scan. Possible values are `BACKUP_INITIATED`, `ON_DEMAND`, and `GUARDDUTY_INITIATED`.
   *
   * @public
   */
  ScanType?: MalwareProtectionScanType | undefined;

  /**
   * The category of the scan. Possible values are `FULL_SCAN` and `INCREMENTAL_SCAN`.
   *
   * @public
   */
  ScanCategory?: ScanCategory | undefined;

  /**
   * The ID of the finding that initiated the scan.
   *
   * @public
   */
  TriggerFindingId?: string | undefined;

  /**
   * The scan engines that the scan used.
   *
   * @public
   */
  EngineSources?: string | undefined;

  /**
   * The timestamp at which the scan started.
   *
   * @public
   */
  ScanStartedAt?: Date | undefined;

  /**
   * The timestamp at which the scan completed.
   *
   * @public
   */
  ScanCompletedAt?: Date | undefined;

  /**
   * The number of files that the scan scanned.
   *
   * @public
   */
  FilesScanned?: number | undefined;

  /**
   * The amount of data that the scan scanned, in GB.
   *
   * @public
   */
  GigabytesScanned?: number | undefined;

  /**
   * The number of volumes that the scan scanned.
   *
   * @public
   */
  VolumesScanned?: number | undefined;

  /**
   * The number of infected files.
   *
   * @public
   */
  InfectedFileCount?: number | undefined;

  /**
   * The type of the scanned resource.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The identifier of the scanned resource.
   *
   * @public
   */
  ResourceIdentifier?: string | undefined;

  /**
   * The highest severity among the threats that the scan detected.
   *
   * @public
   */
  HighestSeverity?: string | undefined;

  /**
   * The name of the threat that has the highest severity.
   *
   * @public
   */
  HighestSeverityThreatName?: string | undefined;

  /**
   * The number of unique threats that the scan detected.
   *
   * @public
   */
  UniqueThreatCount?: number | undefined;

  /**
   * The total number of infected items.
   *
   * @public
   */
  TotalInfectedItems?: number | undefined;

  /**
   * The threats that the scan detected.
   *
   * @public
   */
  Threats?: MalwareThreat[] | undefined;
}

/**
 * Contains information about how network activity deviates from normal behavior.
 *
 * @public
 */
export interface NetworkAnomaly {
  /**
   * The amount of data that is typical for the normal behavior.
   *
   * @public
   */
  BaselineBytes?: string | undefined;

  /**
   * How much the activity deviates from normal behavior.
   *
   * @public
   */
  Deviation?: string | undefined;

  /**
   * The number of days of activity that the normal behavior is based on.
   *
   * @public
   */
  ProfileAgeDays?: number | undefined;

  /**
   * The remote service that the activity involved.
   *
   * @public
   */
  RemoteService?: string | undefined;

  /**
   * The Region of the remote endpoint.
   *
   * @public
   */
  RemoteRegion?: string | undefined;

  /**
   * The duration of the activity.
   *
   * @public
   */
  Duration?: string | undefined;

  /**
   * The ratio of connection attempts that were reset.
   *
   * @public
   */
  ResetRatio?: string | undefined;

  /**
   * The number of target hosts.
   *
   * @public
   */
  TargetHostCount?: number | undefined;
}

/**
 * Contains counts that describe network activity, such as the number of requests or connection attempts.
 *
 * @public
 */
export interface NetworkCounts {
  /**
   * The number of requests.
   *
   * @public
   */
  RequestCount?: number | undefined;

  /**
   * The total number of connection attempts.
   *
   * @public
   */
  TotalAttempts?: number | undefined;

  /**
   * The number of connection attempts that were suspicious.
   *
   * @public
   */
  SuspiciousAttempts?: number | undefined;

  /**
   * The number of connection attempts that were reset.
   *
   * @public
   */
  ResetAttempts?: number | undefined;
}

/**
 * Contains information about the ports that network activity involved. A port value can be a single port, a range such as `51000-51010`,
 * or a comma-separated list such as `443,8080`.
 *
 * @public
 */
export interface NetworkPorts {
  /**
   * The port on the target of the activity.
   *
   * @public
   */
  TargetPort?: string | undefined;

  /**
   * The port on the remote host.
   *
   * @public
   */
  RemotePort?: string | undefined;

  /**
   * The port of the DNS resolver.
   *
   * @public
   */
  ResolverPort?: string | undefined;

  /**
   * The ports that the activity involved.
   *
   * @public
   */
  Ports?: string | undefined;

  /**
   * The ports that the activity used.
   *
   * @public
   */
  PortsUsed?: string | undefined;

  /**
   * The number of ports that the activity involved.
   *
   * @public
   */
  PortCount?: number | undefined;
}

/**
 * Contains the amount of data that network activity transferred.
 *
 * @public
 */
export interface NetworkTraffic {
  /**
   * The number of bytes sent.
   *
   * @public
   */
  BytesSent?: number | undefined;

  /**
   * The number of bytes received.
   *
   * @public
   */
  BytesReceived?: number | undefined;
}

/**
 * Contains details about network activity.
 *
 * @public
 */
export interface NetworkActivity {
  /**
   * The network protocol of the activity.
   *
   * @public
   */
  Protocol?: string | undefined;

  /**
   * The direction of the network connection, such as inbound or outbound.
   *
   * @public
   */
  Direction?: string | undefined;

  /**
   * The method that the network activity used.
   *
   * @public
   */
  Method?: string | undefined;

  /**
   * Indicates whether the network connection was blocked.
   *
   * @public
   */
  Blocked?: string | undefined;

  /**
   * The platform on which the network activity was observed.
   *
   * @public
   */
  Platform?: string | undefined;

  /**
   * The ports that the network activity involved.
   *
   * @public
   */
  Ports?: NetworkPorts | undefined;

  /**
   * The amount of data that the network activity transferred.
   *
   * @public
   */
  Traffic?: NetworkTraffic | undefined;

  /**
   * Details about how the network activity deviates from normal behavior.
   *
   * @public
   */
  Anomaly?: NetworkAnomaly | undefined;

  /**
   * DNS details about the network activity.
   *
   * @public
   */
  Dns?: DnsContext | undefined;

  /**
   * Counts that describe the network activity, such as the number of requests or connection attempts.
   *
   * @public
   */
  Counts?: NetworkCounts | undefined;

  /**
   * Additional context about the network activity, such as geolocation and threat intelligence information.
   *
   * @public
   */
  Enrichment?: Enrichment | undefined;
}

/**
 * Contains details about login activity on an Amazon RDS database.
 *
 * @public
 */
export interface RdsLoginActivity {
  /**
   * The outcome of the login attempts.
   *
   * @public
   */
  Outcome?: string | undefined;

  /**
   * The rate of the login attempts.
   *
   * @public
   */
  Rate?: string | undefined;

  /**
   * An explanation of how the login activity deviates from normal behavior.
   *
   * @public
   */
  AnomalyContext?: string | undefined;

  /**
   * The number of login attempts.
   *
   * @public
   */
  LoginCount?: number | undefined;

  /**
   * The time range of the login activity.
   *
   * @public
   */
  ActivityWindow?: ActivityWindow | undefined;

  /**
   * Additional context about the login activity, such as geolocation information.
   *
   * @public
   */
  Enrichment?: Enrichment | undefined;
}

/**
 * Contains information about a finding type that GuardDuty observed.
 *
 * @public
 */
export interface ObservedFindingType {
  /**
   * The finding type.
   *
   * @public
   */
  FindingType?: string | undefined;

  /**
   * The number of findings of this type.
   *
   * @public
   */
  Count?: number | undefined;

  /**
   * The highest severity score among the findings of this type, from 0 to 10.
   *
   * @public
   */
  SeverityMax?: number | undefined;

  /**
   * The resources that the findings of this type share with the investigated activity.
   *
   * @public
   */
  SharedResources?: SharedResource[] | undefined;
}

/**
 * Contains information about findings that are related to the investigated activity.
 *
 * @public
 */
export interface RelatedFindings {
  /**
   * The findings that GuardDuty correlated with the investigated activity, grouped by finding type.
   *
   * @public
   */
  Correlated?: CorrelatedFinding[] | undefined;

  /**
   * Other finding types that GuardDuty observed, with counts. These entries don't include finding IDs.
   *
   * @public
   */
  Observed?: ObservedFindingType[] | undefined;
}

/**
 * Contains a representative finding for an affected resource. GuardDuty selects one finding for each affected resource, based on
 * severity.
 *
 * @public
 */
export interface RepresentativeFinding {
  /**
   * The type of the affected resource.
   *
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * The identifier of the affected resource.
   *
   * @public
   */
  Identifier?: string | undefined;

  /**
   * The ID of the representative finding.
   *
   * @public
   */
  FindingId?: string | undefined;

  /**
   * The number of findings for the resource.
   *
   * @public
   */
  FindingCount?: number | undefined;

  /**
   * The assessed risk level of the resource. Possible values are `Info`, `Low`, `Medium`, `High`, and `Critical`.
   *
   * @public
   */
  RiskLevel?: RiskLevel | undefined;

  /**
   * The reason for the assessed risk level.
   *
   * @public
   */
  RiskRationale?: string | undefined;
}

/**
 * Contains details about an Amazon EC2 instance.
 *
 * @public
 */
export interface InvestigationEc2Instance {
  /**
   * The ID of the instance.
   *
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * The instance type.
   *
   * @public
   */
  InstanceType?: string | undefined;

  /**
   * The state of the instance.
   *
   * @public
   */
  InstanceState?: string | undefined;

  /**
   * The Availability Zone of the instance.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The private IP address of the instance.
   *
   * @public
   */
  PrivateIpAddress?: string | undefined;

  /**
   * The public IP address of the instance.
   *
   * @public
   */
  PublicIp?: string | undefined;

  /**
   * The ID of the VPC in which the instance runs.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The ID of the subnet in which the instance runs.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The ID of the Amazon Machine Image (AMI) that was used to launch the instance.
   *
   * @public
   */
  ImageId?: string | undefined;

  /**
   * The timestamp at which the instance was launched.
   *
   * @public
   */
  LaunchedAt?: Date | undefined;
}

/**
 * Contains details about an Amazon ECS cluster.
 *
 * @public
 */
export interface InvestigationEcsCluster {
  /**
   * The name of the cluster.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the cluster.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The status of the cluster.
   *
   * @public
   */
  Status?: string | undefined;
}

/**
 * Contains details about an Amazon EKS cluster.
 *
 * @public
 */
export interface InvestigationEksCluster {
  /**
   * The name of the cluster.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the cluster.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The status of the cluster.
   *
   * @public
   */
  Status?: string | undefined;

  /**
   * The ID of the VPC that is associated with the cluster.
   *
   * @public
   */
  VpcId?: string | undefined;
}

/**
 * Contains details about an Lambda function.
 *
 * @public
 */
export interface LambdaFunction {
  /**
   * The name of the function.
   *
   * @public
   */
  FunctionName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the function.
   *
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * The version of the function.
   *
   * @public
   */
  FunctionVersion?: string | undefined;

  /**
   * The execution role of the function.
   *
   * @public
   */
  Role?: string | undefined;

  /**
   * The description of the function.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The revision ID of the function version.
   *
   * @public
   */
  RevisionId?: string | undefined;

  /**
   * The timestamp at which the function was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * A summary of the VPC configuration of the function, as a single string.
   *
   * @public
   */
  VpcConfigurationSummary?: string | undefined;
}

/**
 * Contains details about an Amazon RDS database instance.
 *
 * @public
 */
export interface RdsDbInstance {
  /**
   * The identifier of the database instance.
   *
   * @public
   */
  DbInstanceIdentifier?: string | undefined;

  /**
   * The identifier of the database cluster that contains the instance.
   *
   * @public
   */
  DbClusterIdentifier?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the database instance.
   *
   * @public
   */
  DbInstanceArn?: string | undefined;

  /**
   * The unique resource ID of the database instance.
   *
   * @public
   */
  DbiResourceId?: string | undefined;

  /**
   * The database engine of the instance.
   *
   * @public
   */
  Engine?: string | undefined;

  /**
   * The version of the database engine.
   *
   * @public
   */
  EngineVersion?: string | undefined;
}

/**
 * Contains details about the user that logged in to an Amazon RDS database instance.
 *
 * @public
 */
export interface RdsDbUser {
  /**
   * The user name that was used to log in.
   *
   * @public
   */
  User?: string | undefined;

  /**
   * The name of the application that was used to log in.
   *
   * @public
   */
  Application?: string | undefined;

  /**
   * The name of the database that the user logged in to.
   *
   * @public
   */
  Database?: string | undefined;

  /**
   * The authentication method that the user used.
   *
   * @public
   */
  AuthMethod?: string | undefined;

  /**
   * The version of Secure Sockets Layer (SSL) that the connection used.
   *
   * @public
   */
  Ssl?: string | undefined;
}

/**
 * Contains details that are specific to the type of a resource. The member that is set matches the `ResourceType` of the resource, except
 * that `RdsDbInstance` and `RdsDbUser` can be set together.
 *
 * @public
 */
export interface InvestigationResourceData {
  /**
   * Details about an Amazon EC2 instance.
   *
   * @public
   */
  Ec2Instance?: InvestigationEc2Instance | undefined;

  /**
   * Details about an Lambda function.
   *
   * @public
   */
  LambdaFunction?: LambdaFunction | undefined;

  /**
   * Details about an Amazon RDS database instance.
   *
   * @public
   */
  RdsDbInstance?: RdsDbInstance | undefined;

  /**
   * Details about the user that logged in to an Amazon RDS database instance.
   *
   * @public
   */
  RdsDbUser?: RdsDbUser | undefined;

  /**
   * Details about an Amazon EKS cluster.
   *
   * @public
   */
  EksCluster?: InvestigationEksCluster | undefined;

  /**
   * Details about an Amazon ECS cluster.
   *
   * @public
   */
  EcsCluster?: InvestigationEcsCluster | undefined;
}

/**
 * Contains information about an Amazon Web Services resource that is relevant to an investigation.
 *
 * @public
 */
export interface InvestigationResource {
  /**
   * The unique identifier of the resource. This is the Amazon Resource Name (ARN) of the resource when it's available. Otherwise, it's the
   * name or ID of the resource.
   *
   * @public
   */
  Uid: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The type of the resource. Possible values are `EC2_INSTANCE`, `EBS_VOLUME`, `S3_BUCKET`, `IAM_ROLE`, `IAM_USER`, `IAM_ACCESS_KEY`,
   * `LAMBDA_FUNCTION`, `EKS_CLUSTER`, `ECS_CLUSTER`, `KUBERNETES_WORKLOAD`, `RDS_INSTANCE`, `RDS_DB_USER`, and `EC2_SECURITY_GROUP`.
   *
   * @public
   */
  ResourceType: InvestigationResourceType | undefined;

  /**
   * Details that are specific to the type of the resource.
   *
   * @public
   */
  Data?: InvestigationResourceData | undefined;
}

/**
 * Contains information about a group of runtime signals that have the same finding type.
 *
 * @public
 */
export interface SignalGroup {
  /**
   * The finding type of the group.
   *
   * @public
   */
  FindingType?: string | undefined;

  /**
   * The severity score of the signals in the group, from 0 to 10.
   *
   * @public
   */
  Severity?: number | undefined;

  /**
   * The number of signals in the group.
   *
   * @public
   */
  Count?: number | undefined;
}

/**
 * Contains a summary of runtime signals.
 *
 * @public
 */
export interface RuntimeSignals {
  /**
   * The runtime signals, grouped by finding type.
   *
   * @public
   */
  SignalGroups?: SignalGroup[] | undefined;

  /**
   * A key observation about the runtime signals.
   *
   * @public
   */
  KeyObservation?: string | undefined;
}

/**
 * Contains information about the identity that performed an activity.
 *
 * @public
 */
export interface InvestigationActor {
  /**
   * The access key ID that the identity used.
   *
   * @public
   */
  AccessKeyId?: string | undefined;

  /**
   * The ID of the principal.
   *
   * @public
   */
  PrincipalId?: string | undefined;

  /**
   * The name of the user.
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * The type of the identity, such as `IAMUser`, `AssumedRole`, or `Root`.
   *
   * @public
   */
  UserType?: string | undefined;

  /**
   * The user agent that the identity used.
   *
   * @public
   */
  UserAgent?: string | undefined;
}

/**
 * Contains details about Amazon S3 activity.
 *
 * @public
 */
export interface S3Activity {
  /**
   * The Amazon S3 API operation that was called.
   *
   * @public
   */
  Api?: string | undefined;

  /**
   * The name of the affected bucket, or `account-wide` if the activity isn't limited to one bucket.
   *
   * @public
   */
  AffectedBucket?: string | undefined;

  /**
   * Other Amazon S3 activity that is related to the observation.
   *
   * @public
   */
  OtherS3Activity?: string | undefined;

  /**
   * Related activity on Amazon Web Services services other than Amazon S3.
   *
   * @public
   */
  NonS3Activity?: string | undefined;

  /**
   * An assessment of the session in which the activity occurred.
   *
   * @public
   */
  SessionAssessment?: string | undefined;

  /**
   * The number of events.
   *
   * @public
   */
  EventCount?: number | undefined;

  /**
   * The identity that performed the activity.
   *
   * @public
   */
  Actor?: InvestigationActor | undefined;

  /**
   * The source address of the activity, or a description of the source.
   *
   * @public
   */
  SourceIp?: string | undefined;

  /**
   * Additional context about the activity, such as geolocation information.
   *
   * @public
   */
  Enrichment?: Enrichment | undefined;

  /**
   * The time range of the activity.
   *
   * @public
   */
  ActivityWindow?: ActivityWindow | undefined;
}

/**
 * Contains a fact that GuardDuty noted about your environment during an investigation, such as the affected resource, the activity on
 * that resource, or your detection coverage. The record contains at most one of the payload members, the one that matches
 * `ObservationType`. `Indicators` can accompany any observation type.
 *
 * @public
 */
export interface ObservationRecord {
  /**
   * The kind of observation. The value identifies the payload member that can be set: `FINDING_DETAIL` (`FindingDetail`), `RESOURCE`
   * (`Resource`), `NETWORK_ACTIVITY` (`NetworkActivity`), `RDS_LOGIN_ACTIVITY` (`RdsLoginActivity`), `S3_ACTIVITY` (`S3Activity`),
   * `KUBERNETES_ACTIVITY` (`KubernetesActivity`), `MALWARE_SCAN` (`MalwareScan`), `RELATED_FINDINGS` (`RelatedFindings`),
   * `DETECTION_COVERAGE` (`DetectionCoverage`), `ACCOUNT_OVERVIEW` (`AccountOverview`), `RECOMMENDATION` (`Recommendations`),
   * `RUNTIME_SIGNALS` (`RuntimeSignals`), `DISTRIBUTION` (`Distribution`), and `REPRESENTATIVE_RESOURCE` (`RepresentativeResources`).
   *
   * @public
   */
  ObservationType: ObservationType | undefined;

  /**
   * Details about a GuardDuty finding. Set when `ObservationType` is `FINDING_DETAIL`.
   *
   * @public
   */
  FindingDetail?: FindingDetail | undefined;

  /**
   * Details about an affected resource. Set when `ObservationType` is `RESOURCE`.
   *
   * @public
   */
  Resource?: InvestigationResource | undefined;

  /**
   * Details about network activity. Set when `ObservationType` is `NETWORK_ACTIVITY`.
   *
   * @public
   */
  NetworkActivity?: NetworkActivity | undefined;

  /**
   * Details about login activity on an Amazon RDS database. Set when `ObservationType` is `RDS_LOGIN_ACTIVITY`.
   *
   * @public
   */
  RdsLoginActivity?: RdsLoginActivity | undefined;

  /**
   * Details about Amazon S3 activity. Set when `ObservationType` is `S3_ACTIVITY`.
   *
   * @public
   */
  S3Activity?: S3Activity | undefined;

  /**
   * Details about Kubernetes activity. Set when `ObservationType` is `KUBERNETES_ACTIVITY`.
   *
   * @public
   */
  KubernetesActivity?: KubernetesActivity | undefined;

  /**
   * Details about a malware scan. Set when `ObservationType` is `MALWARE_SCAN`.
   *
   * @public
   */
  MalwareScan?: InvestigationMalwareScan | undefined;

  /**
   * Details about findings that are related to the investigated activity. Set when `ObservationType` is `RELATED_FINDINGS`.
   *
   * @public
   */
  RelatedFindings?: RelatedFindings | undefined;

  /**
   * Details about your detection coverage. Set when `ObservationType` is `DETECTION_COVERAGE`.
   *
   * @public
   */
  DetectionCoverage?: DetectionCoverage | undefined;

  /**
   * Overview information about an account. Set when `ObservationType` is `ACCOUNT_OVERVIEW`.
   *
   * @public
   */
  AccountOverview?: AccountOverview | undefined;

  /**
   * Recommended actions. Set when `ObservationType` is `RECOMMENDATION`.
   *
   * @public
   */
  Recommendations?: Recommendation[] | undefined;

  /**
   * A summary of runtime signals. Set when `ObservationType` is `RUNTIME_SIGNALS`.
   *
   * @public
   */
  RuntimeSignals?: RuntimeSignals | undefined;

  /**
   * A breakdown of findings along one dimension. Set when `ObservationType` is `DISTRIBUTION`.
   *
   * @public
   */
  Distribution?: Distribution | undefined;

  /**
   * Representative findings for the affected resources, one finding for each resource. Set when `ObservationType` is
   * `REPRESENTATIVE_RESOURCE`.
   *
   * @public
   */
  RepresentativeResources?: RepresentativeFinding[] | undefined;

  /**
   * The threat indicators associated with the observation, such as an IP address, a domain, or a file hash.
   *
   * @public
   */
  Indicators?: InvestigationIndicator[] | undefined;
}

/**
 * Contains the structured details for an investigation record. Only the member that matches the record type is set.
 *
 * @public
 */
export type SupportingData =
  | SupportingData.AnalysisMember
  | SupportingData.FetchMember
  | SupportingData.MetadataMember
  | SupportingData.ObservationMember
  | SupportingData.$UnknownMember;

/**
 * @public
 */
export namespace SupportingData {
  /**
   * Details about data that GuardDuty retrieved. Set for `FETCH` records.
   *
   * @public
   */
  export interface FetchMember {
    Fetch: FetchRecord;
    Analysis?: never;
    Observation?: never;
    Metadata?: never;
    $unknown?: never;
  }

  /**
   * Details about an assessment that GuardDuty derived from the data. Set for `ANALYSIS` records.
   *
   * @public
   */
  export interface AnalysisMember {
    Fetch?: never;
    Analysis: AnalysisRecord;
    Observation?: never;
    Metadata?: never;
    $unknown?: never;
  }

  /**
   * Details about a fact that GuardDuty noted about your environment. Set for `OBSERVATION` records.
   *
   * @public
   */
  export interface ObservationMember {
    Fetch?: never;
    Analysis?: never;
    Observation: ObservationRecord;
    Metadata?: never;
    $unknown?: never;
  }

  /**
   * Operational details about the investigation. Set for `METADATA` records.
   *
   * @public
   */
  export interface MetadataMember {
    Fetch?: never;
    Analysis?: never;
    Observation?: never;
    Metadata: MetadataRecord;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Fetch?: never;
    Analysis?: never;
    Observation?: never;
    Metadata?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Fetch: (value: FetchRecord) => T;
    Analysis: (value: AnalysisRecord) => T;
    Observation: (value: ObservationRecord) => T;
    Metadata: (value: MetadataRecord) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains information about one step in the reasoning that GuardDuty followed during an investigation.
 *
 * @public
 */
export interface InvestigationRecord {
  /**
   * The unique identifier of the record.
   *
   * @public
   */
  RecordId: string | undefined;

  /**
   * The type of the record. Possible values:
   *
   * - `UPDATE` – A progress milestone, such as the request that started the investigation or a response from GuardDuty.
   * - `FETCH` – Data that GuardDuty retrieved for the investigation, such as a finding, a detector configuration, or a list of your member
   *   accounts. The record includes what GuardDuty requested and what it received.
   * - `OBSERVATION` – A fact that GuardDuty noted about your environment, such as the affected resource, the activity on that resource, or
   *   your detection coverage.
   * - `ANALYSIS` – An assessment that GuardDuty derived from the data, such as a threat assessment, a comparison against normal behavior,
   *   or a process lineage.
   * - `METADATA` – Operational details about the investigation itself, such as how long the investigation took.
   *
   * @public
   */
  Type: RecordType | undefined;

  /**
   * A short title that describes the step.
   *
   * @public
   */
  Title: string | undefined;

  /**
   * A plain-text explanation of the step. A narrative can span several paragraphs. Not every record includes a narrative.
   *
   * @public
   */
  Narrative?: string | undefined;

  /**
   * The timestamp at which GuardDuty created the record.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The structured details for the step. The member that is set matches the record type. `UPDATE` records never include supporting data,
   * and records of other types don't always include it.
   *
   * @public
   */
  SupportingData?: SupportingData | undefined;
}

/**
 * @public
 */
export interface ListInvestigationRecordsResponse {
  /**
   * The unique identifier of the investigation.
   *
   * @public
   */
  InvestigationId: string | undefined;

  /**
   * The current status of the investigation. Possible values are `RUNNING`, `COMPLETED`, and `FAILED`. Records are returned only when the
   * status is `COMPLETED`. If the status is `RUNNING` or `FAILED`, the response contains an empty list of records and no `NextToken`.
   *
   * @public
   */
  Status: InvestigationStatus | undefined;

  /**
   * The records for the investigation, in the order that GuardDuty created them, oldest first. This list can contain fewer records than
   * `MaxResults`, or no records, even when more records are available. To check for more records, use `NextToken`.
   *
   * @public
   */
  Records: InvestigationRecord[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items. If this value is absent, there are no more
   * records to retrieve.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains the values that an investigation attribute must match. Specify `Equals`, `NotEquals`, or both, each with at least one value.
 * If you specify both, an investigation must match both conditions.
 *
 * @public
 */
export interface InvestigationFilterCondition {
  /**
   * The values to match. An investigation matches if its attribute value equals any of the specified values.
   *
   * @public
   */
  Equals?: string[] | undefined;

  /**
   * The values to exclude. An investigation matches only if its attribute value doesn't equal any of the specified values. An investigation
   * that has no value for the attribute also matches.
   *
   * @public
   */
  NotEquals?: string[] | undefined;
}

/**
 * Contains the criteria used to filter investigations.
 *
 * @public
 */
export interface InvestigationFilterCriteria {
  /**
   * A map of investigation attributes to the conditions that they must match. When you specify more than one attribute, an investigation
   * must match the conditions for every attribute. Valid attributes and values:
   *
   * - `STATUS` – `RUNNING`, `COMPLETED`, and `FAILED`.
   * - `RISK_LEVEL` – `Info`, `Low`, `Medium`, `High`, and `Critical`.
   * - `CONFIDENCE` – `Unknown`, `Low`, `Medium`, and `High`.
   * - `FINDING_ID` – A finding ID, which is 32 lowercase hexadecimal characters.
   * - `INVESTIGATION_TYPE` – `FINDING`, `ACCOUNT`, and `ORGANIZATION`.
   *
   * Values are case sensitive. GuardDuty sets the risk level, confidence, and investigation type of an investigation only when the
   * investigation completes.
   *
   * @public
   */
  Criterion?: Partial<Record<InvestigationFilterCriterionKey, InvestigationFilterCondition>> | undefined;
}

/**
 * Contains information about the criteria used for sorting investigations.
 *
 * @public
 */
export interface InvestigationSortCriteria {
  /**
   * The attribute by which to sort investigations.
   *
   * @public
   */
  AttributeName?: InvestigationSortField | undefined;

  /**
   * The order in which the sorted results are to be displayed.
   *
   * @public
   */
  OrderBy?: OrderBy | undefined;
}

/**
 * @public
 */
export interface ListInvestigationsRequest {
  /**
   * The unique ID of the GuardDuty detector whose investigations you want to list.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The criteria used to filter investigations. GuardDuty returns only the investigations that match all of the specified criteria.
   *
   * @public
   */
  FilterCriteria?: InvestigationFilterCriteria | undefined;

  /**
   * Represents the criteria used for sorting investigations.
   *
   * @public
   */
  SortCriteria?: InvestigationSortCriteria | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains summary information about a GuardDuty investigation.
 *
 * @public
 */
export interface InvestigationSummary {
  /**
   * The unique identifier of the investigation.
   *
   * @public
   */
  InvestigationId?: string | undefined;

  /**
   * The current status of the investigation.
   *
   * @public
   */
  Status?: InvestigationStatus | undefined;

  /**
   * The natural-language prompt that initiated this investigation.
   *
   * @public
   */
  TriggerPrompt?: string | undefined;

  /**
   * The assessed risk level of the investigated threat.
   *
   * @public
   */
  RiskLevel?: RiskLevel | undefined;

  /**
   * The confidence level of the investigation's assessment.
   *
   * @public
   */
  Confidence?: Confidence | undefined;

  /**
   * A short title summarizing the investigation.
   *
   * @public
   */
  Title?: string | undefined;

  /**
   * The type of investigation. Possible values are `FINDING`, `ACCOUNT`, and `ORGANIZATION`. GuardDuty sets this field when the
   * investigation completes.
   *
   * @public
   */
  InvestigationType?: InvestigationType | undefined;

  /**
   * For a `FINDING` investigation, the ID of the finding that the investigation analyzed. GuardDuty sets this field when the investigation
   * completes.
   *
   * @public
   */
  FindingId?: string | undefined;

  /**
   * The Amazon Web Services account ID associated with the investigation.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * For an `ORGANIZATION` investigation, the ID of the administrator account of the organization that the investigation analyzed. GuardDuty
   * sets this field when the investigation completes.
   *
   * @public
   */
  AdminAccountId?: string | undefined;

  /**
   * The timestamp at which the investigation started.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The timestamp at which the investigation completed.
   *
   * @public
   */
  EndTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListInvestigationsResponse {
  /**
   * A list of investigation summaries associated with the specified detector.
   *
   * @public
   */
  Investigations: InvestigationSummary[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInvitationsRequest {
  /**
   * You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum
   * value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains information about the invitation to become a member account.
 *
 * @public
 */
export interface Invitation {
  /**
   * The ID of the account that the invitation was sent from.
   *
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The ID of the invitation. This value is used to validate the inviter account to the member account.
   *
   * @public
   */
  InvitationId?: string | undefined;

  /**
   * The status of the relationship between the inviter and invitee accounts.
   *
   * @public
   */
  RelationshipStatus?: string | undefined;

  /**
   * The timestamp when the invitation was sent.
   *
   * @public
   */
  InvitedAt?: string | undefined;
}

/**
 * @public
 */
export interface ListInvitationsResponse {
  /**
   * A list of invitation descriptions.
   *
   * @public
   */
  Invitations?: Invitation[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIPSetsRequest {
  /**
   * The unique ID of the detector that is associated with IPSet.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value
   * is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIPSetsResponse {
  /**
   * The IDs of the IPSet resources.
   *
   * @public
   */
  IpSetIds: string[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMalwareProtectionPlansRequest {
  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of `NextToken` from the previous response to continue
   * listing data. The default page size is 100 plans.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Information about the Malware Protection plan resource.
 *
 * @public
 */
export interface MalwareProtectionPlanSummary {
  /**
   * A unique identifier associated with Malware Protection plan.
   *
   * @public
   */
  MalwareProtectionPlanId?: string | undefined;
}

/**
 * @public
 */
export interface ListMalwareProtectionPlansResponse {
  /**
   * A list of unique identifiers associated with each Malware Protection plan.
   *
   * @public
   */
  MalwareProtectionPlans?: MalwareProtectionPlanSummary[] | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of `NextToken` from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Represents a condition that when matched will be added to the response of the operation. Irrespective of using any filter criteria, an
 * administrator account can view the scan entries for all of its member accounts. However, each member account can view the scan entries
 * only for their own account.
 *
 * @public
 */
export interface ListMalwareScansFilterCriterion {
  /**
   * An enum value representing possible scan properties to match with given scan entries.
   *
   * @public
   */
  ListMalwareScansCriterionKey?: ListMalwareScansCriterionKey | undefined;

  /**
   * Contains information about the condition.
   *
   * @public
   */
  FilterCondition?: FilterCondition | undefined;
}

/**
 * Represents the criteria used to filter the malware scan entries.
 *
 * @public
 */
export interface ListMalwareScansFilterCriteria {
  /**
   * Represents a condition that when matched will be added to the response of the operation.
   *
   * @public
   */
  ListMalwareScansFilterCriterion?: ListMalwareScansFilterCriterion[] | undefined;
}

/**
 * @public
 */
export interface ListMalwareScansRequest {
  /**
   * You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum
   * value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Represents the criteria used to filter the malware scan entries.
   *
   * @public
   */
  FilterCriteria?: ListMalwareScansFilterCriteria | undefined;

  /**
   * Represents the criteria used for sorting malware scan entries.
   *
   * @public
   */
  SortCriteria?: SortCriteria | undefined;
}

/**
 * Contains information about a particular malware scan.
 *
 * @public
 */
export interface MalwareScan {
  /**
   * Amazon Resource Name (ARN) of the resource for the given malware scan.
   *
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * The type of resource that was scanned for malware.
   *
   * @public
   */
  ResourceType?: MalwareProtectionResourceType | undefined;

  /**
   * A unique identifier that gets generated when you invoke the API without any error. Each malware scan has a corresponding scan ID. Using
   * this scan ID, you can monitor the status of your malware scan.
   *
   * @public
   */
  ScanId?: string | undefined;

  /**
   * An enum value representing the current status of the malware scan.
   *
   * @public
   */
  ScanStatus?: MalwareProtectionScanStatus | undefined;

  /**
   * An enum value representing the result of the malware scan.
   *
   * @public
   */
  ScanResultStatus?: ScanResultStatus | undefined;

  /**
   * An enum value representing the type of scan that was initiated.
   *
   * @public
   */
  ScanType?: MalwareProtectionScanType | undefined;

  /**
   * The timestamp representing when the malware scan was started.
   *
   * @public
   */
  ScanStartedAt?: Date | undefined;

  /**
   * The timestamp representing when the malware scan was completed.
   *
   * @public
   */
  ScanCompletedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListMalwareScansResponse {
  /**
   * The list of malware scans associated with the provided input parameters.
   *
   * @public
   */
  Scans: MalwareScan[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more scans.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMembersRequest {
  /**
   * The unique ID of the detector that is associated with the member.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value
   * is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Specifies whether to only return associated members or to return all members (including members who haven't been invited yet or have
   * been disassociated). Member accounts must have been previously associated with the GuardDuty administrator account using
   * [`Create Members`](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_CreateMembers.html).
   *
   * @public
   */
  OnlyAssociated?: string | undefined;
}

/**
 * @public
 */
export interface ListMembersResponse {
  /**
   * A list of members.
   *
   * > **Note:** The values for `email` and `invitedAt` are available only if the member accounts are added by invitation.
   *
   * @public
   */
  Members?: Member[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOrganizationAdminAccountsRequest {
  /**
   * The maximum number of results to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request
   * to a list action. For subsequent calls, use the `NextToken` value returned from the previous request to continue listing results after
   * the first page.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOrganizationAdminAccountsResponse {
  /**
   * A list of accounts configured as GuardDuty delegated administrators.
   *
   * @public
   */
  AdminAccounts?: AdminAccount[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPublishingDestinationsRequest {
  /**
   * The detector ID for which you want to retrieve the publishing destination.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The maximum number of results to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request
   * to a list action. For subsequent calls, use the `NextToken` value returned from the previous request to continue listing results after
   * the first page.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPublishingDestinationsResponse {
  /**
   * A `Destinations` object that includes information about each publishing destination returned.
   *
   * @public
   */
  Destinations: Destination[] | undefined;

  /**
   * A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request
   * to a list action. For subsequent calls, use the `NextToken` value returned from the previous request to continue listing results after
   * the first page.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) for the given GuardDuty resource.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The tags associated with the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListThreatEntitySetsRequest {
  /**
   * The unique ID of the GuardDuty detector that is associated with this threat entity set.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListThreatEntitySetsResponse {
  /**
   * The IDs of the threat entity set resources.
   *
   * @public
   */
  ThreatEntitySetIds: string[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListThreatIntelSetsRequest {
  /**
   * The unique ID of the detector that is associated with the threatIntelSet.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum
   * value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter to paginate results in the response. Set the value of this parameter to null on your first call to the list
   * action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to
   * continue listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListThreatIntelSetsResponse {
  /**
   * The IDs of the ThreatIntelSet resources.
   *
   * @public
   */
  ThreatIntelSetIds: string[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTrustedEntitySetsRequest {
  /**
   * The unique ID of the GuardDuty detector that is associated with this threat entity set.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For
   * subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTrustedEntitySetsResponse {
  /**
   * The IDs of the trusted entity set resources.
   *
   * @public
   */
  TrustedEntitySetIds: string[] | undefined;

  /**
   * The pagination parameter to be used on the next list operation to retrieve more items.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * The S3 object path to initiate a scan, including bucket name, object key, and optional version ID.
 *
 * @public
 */
export interface S3ObjectForSendObjectMalwareScan {
  /**
   * The name of the S3 bucket containing the object to scan. The bucket must have GuardDuty Malware Protection enabled.
   *
   * @public
   */
  Bucket?: string | undefined;

  /**
   * The key (name) of the S3 object to scan for malware. This must be the full key path of the object within the bucket.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The version ID of the S3 object to scan. If not specified, the latest version of the object is scanned.
   *
   * @public
   */
  VersionId?: string | undefined;
}

/**
 * @public
 */
export interface SendObjectMalwareScanRequest {
  /**
   * The S3 object information for the object you want to scan. The bucket must have a Malware Protection plan configured to use this API.
   *
   * @public
   */
  S3Object?: S3ObjectForSendObjectMalwareScan | undefined;
}

/**
 * @public
 */
export interface SendObjectMalwareScanResponse {}

/**
 * Contains information about the recovery point configuration for scanning backup data from Amazon Web Services Backup.
 *
 * @public
 */
export interface RecoveryPoint {
  /**
   * The name of the Amazon Web Services Backup vault that contains the name of the recovery point to be scanned.
   *
   * @public
   */
  BackupVaultName: string | undefined;

  /**
   * Contains information about the time range within the continuous backup in Amazon Web Services Backup to scan.
   *
   * @public
   */
  ContinuousScanDetails?: ContinuousScanDetails | undefined;
}

/**
 * Contains information about the configuration to be used for the malware scan.
 *
 * @public
 */
export interface StartMalwareScanConfiguration {
  /**
   * Amazon Resource Name (ARN) of the IAM role that is used for scanning the resource.
   *
   * @public
   */
  Role: string | undefined;

  /**
   * Contains information about the incremental scan configuration. When specified, the scan will only process changes since the baseline
   * resource.
   *
   * @public
   */
  IncrementalScanDetails?: IncrementalScanDetails | undefined;

  /**
   * Contains information about the recovery point configuration for the requested scan.
   *
   * @public
   */
  RecoveryPoint?: RecoveryPoint | undefined;
}

/**
 * @public
 */
export interface StartMalwareScanRequest {
  /**
   * Amazon Resource Name (ARN) of the resource for which you invoked the API.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The idempotency token for the create request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Contains information about the configuration to be used for the malware scan.
   *
   * @public
   */
  ScanConfiguration?: StartMalwareScanConfiguration | undefined;
}

/**
 * @public
 */
export interface StartMalwareScanResponse {
  /**
   * A unique identifier that gets generated when you invoke the API without any error. Each malware scan has a corresponding scan ID. Using
   * this scan ID, you can monitor the status of your malware scan.
   *
   * @public
   */
  ScanId?: string | undefined;
}

/**
 * @public
 */
export interface StartMonitoringMembersRequest {
  /**
   * The unique ID of the detector of the GuardDuty administrator account associated with the member accounts to monitor.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A list of account IDs of the GuardDuty member accounts to start monitoring.
   *
   * @public
   */
  AccountIds: string[] | undefined;
}

/**
 * @public
 */
export interface StartMonitoringMembersResponse {
  /**
   * A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.
   *
   * @public
   */
  UnprocessedAccounts: UnprocessedAccount[] | undefined;
}

/**
 * @public
 */
export interface StopMonitoringMembersRequest {
  /**
   * The unique ID of the detector associated with the GuardDuty administrator account that is monitoring member accounts.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A list of account IDs for the member accounts to stop monitoring.
   *
   * @public
   */
  AccountIds: string[] | undefined;
}

/**
 * @public
 */
export interface StopMonitoringMembersResponse {
  /**
   * A list of objects that contain an accountId for each account that could not be processed, and a result string that indicates why the
   * account was not processed.
   *
   * @public
   */
  UnprocessedAccounts: UnprocessedAccount[] | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) for the GuardDuty resource to apply a tag to.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The tags to be added to a resource.
   *
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UnarchiveFindingsRequest {
  /**
   * The ID of the detector associated with the findings to unarchive.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The IDs of the findings to unarchive.
   *
   * @public
   */
  FindingIds: string[] | undefined;
}

/**
 * @public
 */
export interface UnarchiveFindingsResponse {}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) for the resource to remove tags from.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The tag keys to remove from the resource.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UpdateCustomDetectionRuleAssociationRequest {
  /**
   * The unique identifier for the custom detection rule.
   *
   * @public
   */
  RuleId: string | undefined;

  /**
   * The unique identifier for the association to update.
   *
   * @public
   */
  AssociationId: string | undefined;

  /**
   * The rule execution mode. Valid values: `LIVE` | `DRY_RUN`.
   *
   * @public
   */
  Mode: AssociationMode | undefined;
}

/**
 * @public
 */
export interface UpdateCustomDetectionRuleAssociationResponse {}

/**
 * @public
 */
export interface UpdateCustomDetectionRuleOrgConfigurationRequest {
  /**
   * The unique identifier for the custom detection rule.
   *
   * @public
   */
  RuleId: string | undefined;

  /**
   * The execution mode of the organization configuration. Valid values: `LIVE` | `DRY_RUN`.
   *
   * @public
   */
  Mode: AssociationMode | undefined;

  /**
   * The account IDs to include in the organization configuration. Mutually exclusive with `ExcludeAccountIds`.
   *
   * @public
   */
  IncludeAccountIds?: string[] | undefined;

  /**
   * The account IDs to exclude from the organization configuration. Mutually exclusive with `IncludeAccountIds`.
   *
   * @public
   */
  ExcludeAccountIds?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateCustomDetectionRuleOrgConfigurationResponse {}

/**
 * @public
 */
export interface UpdateDetectorRequest {
  /**
   * The unique ID of the detector to update.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * Specifies whether the detector is enabled or not enabled.
   *
   * @public
   */
  Enable?: boolean | undefined;

  /**
   * An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.
   *
   * @public
   */
  FindingPublishingFrequency?: FindingPublishingFrequency | undefined;

  /**
   * Describes which data sources will be updated.
   *
   * There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where
   * GuardDuty is presently supported. For more information, see [Regions and
   * endpoints](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html).
   *
   * @deprecated This parameter is deprecated, use Features instead.
   * @public
   */
  DataSources?: DataSourceConfigurations | undefined;

  /**
   * Provides the features that will be updated for the detector.
   *
   * @public
   */
  Features?: DetectorFeatureConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateDetectorResponse {}

/**
 * @public
 */
export interface UpdateFilterRequest {
  /**
   * The unique ID of the detector that specifies the GuardDuty service where you want to update a filter.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The name of the filter.
   *
   * @public
   */
  FilterName: string | undefined;

  /**
   * The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon,
   * underscore, parentheses (`\{ \}`, `[ ]`, and `( )`), forward slash, horizontal tab, vertical tab, newline, form feed, return, and
   * whitespace.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Specifies the action that is to be applied to the findings that match the filter.
   *
   * Default: NOOP
   *
   * @public
   */
  Action?: FilterAction | undefined;

  /**
   * Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the
   * findings.
   *
   * @public
   */
  Rank?: number | undefined;

  /**
   * Represents the criteria to be used in the filter for querying findings. The following fields are available for filtering:
   *
   * - accountId
   * - arn
   * - associatedAttackSequenceArn
   * - confidence
   * - createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - id
   * - partition
   * - region
   * - resource.accessKeyDetails.accessKeyId
   * - resource.accessKeyDetails.principalId
   * - resource.accessKeyDetails.userIdentity.accessKeyId
   * - resource.accessKeyDetails.userIdentity.accountId
   * - resource.accessKeyDetails.userIdentity.arn
   * - resource.accessKeyDetails.userIdentity.principalId
   * - resource.accessKeyDetails.userIdentity.sessionContext.attributes.mfaAuthenticated
   * - resource.accessKeyDetails.userIdentity.sessionContext.ec2RoleDelivery
   * - resource.accessKeyDetails.userIdentity.sessionContext.invokedBy
   * - resource.accessKeyDetails.userIdentity.sessionContext.sessionIssuer.accountId
   * - resource.accessKeyDetails.userIdentity.sessionContext.sessionIssuer.arn
   * - resource.accessKeyDetails.userIdentity.sessionContext.sessionIssuer.principalId
   * - resource.accessKeyDetails.userIdentity.sessionContext.sessionIssuer.type
   * - resource.accessKeyDetails.userIdentity.sessionContext.sessionIssuer.userName
   * - resource.accessKeyDetails.userIdentity.sessionContext.sourceIdentity
   * - resource.accessKeyDetails.userIdentity.sessionContext.webIdFederationData.attributes
   * - resource.accessKeyDetails.userIdentity.sessionContext.webIdFederationData.federatedProvider
   * - resource.accessKeyDetails.userIdentity.type
   * - resource.accessKeyDetails.userIdentity.userName
   * - resource.accessKeyDetails.userName
   * - resource.accessKeyDetails.userType
   * - resource.bedrockGuardrailDetails.guardrailArn
   * - resource.bedrockGuardrailDetails.guardrailVersion
   * - resource.containerDetails.containerRuntime
   * - resource.containerDetails.id
   * - resource.containerDetails.image
   * - resource.containerDetails.imagePrefix
   * - resource.containerDetails.name
   * - resource.containerDetails.securityContext.allowPrivilegeEscalation
   * - resource.containerDetails.securityContext.privileged
   * - resource.containerDetails.volumeMounts.mountPath
   * - resource.containerDetails.volumeMounts.name
   * - resource.ebsSnapshotDetails.snapshotArn
   * - resource.ebsVolumeDetails.scannedVolumeDetails.deviceName
   * - resource.ebsVolumeDetails.scannedVolumeDetails.encryptionType
   * - resource.ebsVolumeDetails.scannedVolumeDetails.kmsKeyArn
   * - resource.ebsVolumeDetails.scannedVolumeDetails.snapshotArn
   * - resource.ebsVolumeDetails.scannedVolumeDetails.volumeArn
   * - resource.ebsVolumeDetails.scannedVolumeDetails.volumeSizeInGB
   * - resource.ebsVolumeDetails.scannedVolumeDetails.volumeType
   * - resource.ebsVolumeDetails.skippedVolumeDetails.deviceName
   * - resource.ebsVolumeDetails.skippedVolumeDetails.encryptionType
   * - resource.ebsVolumeDetails.skippedVolumeDetails.kmsKeyArn
   * - resource.ebsVolumeDetails.skippedVolumeDetails.snapshotArn
   * - resource.ebsVolumeDetails.skippedVolumeDetails.volumeArn
   * - resource.ebsVolumeDetails.skippedVolumeDetails.volumeSizeInGB
   * - resource.ebsVolumeDetails.skippedVolumeDetails.volumeType
   * - resource.ec2ImageDetails.imageArn
   * - resource.ecsClusterDetails.activeServicesCount
   * - resource.ecsClusterDetails.arn
   * - resource.ecsClusterDetails.name
   * - resource.ecsClusterDetails.registeredContainerInstancesCount
   * - resource.ecsClusterDetails.runningTasksCount
   * - resource.ecsClusterDetails.status
   * - resource.ecsClusterDetails.tags.key
   * - resource.ecsClusterDetails.tags.value
   * - resource.ecsClusterDetails.taskDetails.arn
   * - resource.ecsClusterDetails.taskDetails.containers.containerRuntime
   * - resource.ecsClusterDetails.taskDetails.containers.id
   * - resource.ecsClusterDetails.taskDetails.containers.image
   * - resource.ecsClusterDetails.taskDetails.containers.imagePrefix
   * - resource.ecsClusterDetails.taskDetails.containers.name
   * - resource.ecsClusterDetails.taskDetails.containers.securityContext.allowPrivilegeEscalation
   * - resource.ecsClusterDetails.taskDetails.containers.securityContext.privileged
   * - resource.ecsClusterDetails.taskDetails.containers.volumeMounts.mountPath
   * - resource.ecsClusterDetails.taskDetails.containers.volumeMounts.name
   * - resource.ecsClusterDetails.taskDetails.createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - resource.ecsClusterDetails.taskDetails.definitionArn
   * - resource.ecsClusterDetails.taskDetails.group
   * - resource.ecsClusterDetails.taskDetails.launchType
   * - resource.ecsClusterDetails.taskDetails.startedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - resource.ecsClusterDetails.taskDetails.startedBy
   * - resource.ecsClusterDetails.taskDetails.tags.key
   * - resource.ecsClusterDetails.taskDetails.tags.value
   * - resource.ecsClusterDetails.taskDetails.version
   * - resource.ecsClusterDetails.taskDetails.volumes.hostPath.path
   * - resource.ecsClusterDetails.taskDetails.volumes.name
   * - resource.eksClusterDetails.arn
   * - resource.eksClusterDetails.createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - resource.eksClusterDetails.name
   * - resource.eksClusterDetails.status
   * - resource.eksClusterDetails.tags.key
   * - resource.eksClusterDetails.tags.value
   * - resource.eksClusterDetails.vpcId
   * - resource.instanceDetails.availabilityZone
   * - resource.instanceDetails.iamInstanceProfile.arn
   * - resource.instanceDetails.iamInstanceProfile.id
   * - resource.instanceDetails.imageDescription
   * - resource.instanceDetails.imageId
   * - resource.instanceDetails.instanceId
   * - resource.instanceDetails.instanceState
   * - resource.instanceDetails.instanceType
   * - resource.instanceDetails.launchTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - resource.instanceDetails.networkInterfaces.ipv6Addresses
   * - resource.instanceDetails.networkInterfaces.networkInterfaceId
   * - resource.instanceDetails.networkInterfaces.privateDnsName
   * - resource.instanceDetails.networkInterfaces.privateIpAddress
   * - resource.instanceDetails.networkInterfaces.privateIpAddresses.privateDnsName
   * - resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress
   * - resource.instanceDetails.networkInterfaces.publicDnsName
   * - resource.instanceDetails.networkInterfaces.publicIp
   * - resource.instanceDetails.networkInterfaces.securityGroups.groupId
   * - resource.instanceDetails.networkInterfaces.securityGroups.groupName
   * - resource.instanceDetails.networkInterfaces.subnetId
   * - resource.instanceDetails.networkInterfaces.vpcId
   * - resource.instanceDetails.outpostArn
   * - resource.instanceDetails.platform
   * - resource.instanceDetails.productCodes.productCodeId
   * - resource.instanceDetails.productCodes.productCodeType
   * - resource.instanceDetails.tags.key
   * - resource.instanceDetails.tags.value
   * - resource.kubernetesDetails.kubernetesUserDetails.groups
   * - resource.kubernetesDetails.kubernetesUserDetails.impersonatedUser.groups
   * - resource.kubernetesDetails.kubernetesUserDetails.impersonatedUser.username
   * - resource.kubernetesDetails.kubernetesUserDetails.sessionName
   * - resource.kubernetesDetails.kubernetesUserDetails.uid
   * - resource.kubernetesDetails.kubernetesUserDetails.username
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.containerRuntime
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.id
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.image
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.imagePrefix
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.name
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.securityContext.allowPrivilegeEscalation
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.securityContext.privileged
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.volumeMounts.mountPath
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.containers.volumeMounts.name
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.hostIpc
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.hostNetwork
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.hostPid
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.name
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.namespace
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.serviceAccountName
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.type
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.uid
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.volumes.hostPath.path
   * - resource.kubernetesDetails.kubernetesWorkloadDetails.volumes.name
   * - resource.lambdaDetails.description
   * - resource.lambdaDetails.functionArn
   * - resource.lambdaDetails.functionName
   * - resource.lambdaDetails.functionVersion
   * - resource.lambdaDetails.lastModifiedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - resource.lambdaDetails.revisionId
   * - resource.lambdaDetails.role
   * - resource.lambdaDetails.tags.key
   * - resource.lambdaDetails.tags.value
   * - resource.lambdaDetails.vpcConfig.securityGroups.groupId
   * - resource.lambdaDetails.vpcConfig.securityGroups.groupName
   * - resource.lambdaDetails.vpcConfig.subnetIds
   * - resource.lambdaDetails.vpcConfig.vpcId
   * - resource.rdsDbInstanceDetails.dbClusterIdentifier
   * - resource.rdsDbInstanceDetails.dbInstanceArn
   * - resource.rdsDbInstanceDetails.dbInstanceIdentifier
   * - resource.rdsDbInstanceDetails.dbSecurityGroups.name
   * - resource.rdsDbInstanceDetails.dbSecurityGroups.status
   * - resource.rdsDbInstanceDetails.dbiResourceId
   * - resource.rdsDbInstanceDetails.engine
   * - resource.rdsDbInstanceDetails.engineVersion
   * - resource.rdsDbInstanceDetails.iamDatabaseAuthenticationEnabled
   * - resource.rdsDbInstanceDetails.publiclyAccessible
   * - resource.rdsDbInstanceDetails.vpcId
   * - resource.rdsDbInstanceDetails.vpcSecurityGroups.status
   * - resource.rdsDbInstanceDetails.vpcSecurityGroups.vpcSecurityGroupId
   * - resource.rdsDbUserDetails.application
   * - resource.rdsDbUserDetails.authMethod
   * - resource.rdsDbUserDetails.database
   * - resource.rdsDbUserDetails.ssl
   * - resource.rdsDbUserDetails.user
   * - resource.rdsLimitlessDbDetails.dbClusterIdentifier
   * - resource.rdsLimitlessDbDetails.dbShardGroupArn
   * - resource.rdsLimitlessDbDetails.dbShardGroupIdentifier
   * - resource.rdsLimitlessDbDetails.dbShardGroupResourceId
   * - resource.rdsLimitlessDbDetails.engine
   * - resource.rdsLimitlessDbDetails.engineVersion
   * - resource.rdsLimitlessDbDetails.tags.key
   * - resource.rdsLimitlessDbDetails.tags.value
   * - resource.recoveryPointDetails.backupVaultName
   * - resource.recoveryPointDetails.recoveryPointArn
   * - resource.resourceType
   * - resource.s3BucketDetails.arn
   * - resource.s3BucketDetails.createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - resource.s3BucketDetails.defaultServerSideEncryption.encryptionType
   * - resource.s3BucketDetails.defaultServerSideEncryption.kmsMasterKeyArn
   * - resource.s3BucketDetails.name
   * - resource.s3BucketDetails.owner.id
   * - resource.s3BucketDetails.publicAccess.effectivePermission
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.accountLevelPermissions.blockPublicAccess.blockPublicAcls
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.accountLevelPermissions.blockPublicAccess.blockPublicPolicy
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.accountLevelPermissions.blockPublicAccess.ignorePublicAcls
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.accountLevelPermissions.blockPublicAccess.restrictPublicBuckets
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.accessControlList.allowsPublicReadAccess
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.accessControlList.allowsPublicWriteAccess
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.blockPublicAccess.blockPublicAcls
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.blockPublicAccess.blockPublicPolicy
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.blockPublicAccess.ignorePublicAcls
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.blockPublicAccess.restrictPublicBuckets
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.bucketPolicy.allowsPublicReadAccess
   * - resource.s3BucketDetails.publicAccess.permissionConfiguration.bucketLevelPermissions.bucketPolicy.allowsPublicWriteAccess
   * - resource.s3BucketDetails.s3ObjectDetails.eTag
   * - resource.s3BucketDetails.s3ObjectDetails.hash
   * - resource.s3BucketDetails.s3ObjectDetails.key
   * - resource.s3BucketDetails.s3ObjectDetails.objectArn
   * - resource.s3BucketDetails.s3ObjectDetails.versionId
   * - resource.s3BucketDetails.tags.key
   * - resource.s3BucketDetails.tags.value
   * - resource.s3BucketDetails.type
   * - schemaVersion
   * - service.action.actionType
   * - service.action.awsApiCallAction.api
   * - service.action.awsApiCallAction.callerType
   * - service.action.awsApiCallAction.domainDetails.domain
   * - service.action.awsApiCallAction.errorCode
   * - service.action.awsApiCallAction.remoteAccountDetails.accountId
   * - service.action.awsApiCallAction.remoteAccountDetails.affiliated
   * - service.action.awsApiCallAction.remoteAccountDetails.awsServiceName
   * - service.action.awsApiCallAction.remoteIpDetails.city.cityName
   * - service.action.awsApiCallAction.remoteIpDetails.country.countryCode
   * - service.action.awsApiCallAction.remoteIpDetails.country.countryName
   * - service.action.awsApiCallAction.remoteIpDetails.geoLocation.lat
   * - service.action.awsApiCallAction.remoteIpDetails.geoLocation.lon
   * - service.action.awsApiCallAction.remoteIpDetails.ipAddressV4
   * - service.action.awsApiCallAction.remoteIpDetails.ipAddressV6
   * - service.action.awsApiCallAction.remoteIpDetails.organization.asn
   * - service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg
   * - service.action.awsApiCallAction.remoteIpDetails.organization.isp
   * - service.action.awsApiCallAction.remoteIpDetails.organization.org
   * - service.action.awsApiCallAction.serviceName
   * - service.action.awsApiCallAction.userAgent
   * - service.action.dnsRequestAction.blocked
   * - service.action.dnsRequestAction.domain
   * - service.action.dnsRequestAction.domainWithSuffix
   * - service.action.dnsRequestAction.protocol
   * - service.action.dnsRequestAction.vpcOwnerAccountId
   * - service.action.kubernetesApiCallAction.namespace
   * - service.action.kubernetesApiCallAction.parameters
   * - service.action.kubernetesApiCallAction.remoteIpDetails.city.cityName
   * - service.action.kubernetesApiCallAction.remoteIpDetails.country.countryCode
   * - service.action.kubernetesApiCallAction.remoteIpDetails.country.countryName
   * - service.action.kubernetesApiCallAction.remoteIpDetails.geoLocation.lat
   * - service.action.kubernetesApiCallAction.remoteIpDetails.geoLocation.lon
   * - service.action.kubernetesApiCallAction.remoteIpDetails.ipAddressV4
   * - service.action.kubernetesApiCallAction.remoteIpDetails.ipAddressV6
   * - service.action.kubernetesApiCallAction.remoteIpDetails.organization.asn
   * - service.action.kubernetesApiCallAction.remoteIpDetails.organization.asnOrg
   * - service.action.kubernetesApiCallAction.remoteIpDetails.organization.isp
   * - service.action.kubernetesApiCallAction.remoteIpDetails.organization.org
   * - service.action.kubernetesApiCallAction.requestUri
   * - service.action.kubernetesApiCallAction.resource
   * - service.action.kubernetesApiCallAction.resourceName
   * - service.action.kubernetesApiCallAction.sourceIPs
   * - service.action.kubernetesApiCallAction.statusCode
   * - service.action.kubernetesApiCallAction.subresource
   * - service.action.kubernetesApiCallAction.userAgent
   * - service.action.kubernetesApiCallAction.verb
   * - service.action.kubernetesPermissionCheckedDetails.allowed
   * - service.action.kubernetesPermissionCheckedDetails.namespace
   * - service.action.kubernetesPermissionCheckedDetails.resource
   * - service.action.kubernetesPermissionCheckedDetails.verb
   * - service.action.kubernetesRoleBindingDetails.kind
   * - service.action.kubernetesRoleBindingDetails.name
   * - service.action.kubernetesRoleBindingDetails.roleRefKind
   * - service.action.kubernetesRoleBindingDetails.roleRefName
   * - service.action.kubernetesRoleBindingDetails.uid
   * - service.action.kubernetesRoleDetails.kind
   * - service.action.kubernetesRoleDetails.name
   * - service.action.kubernetesRoleDetails.uid
   * - service.action.networkConnectionAction.blocked
   * - service.action.networkConnectionAction.connectionDirection
   * - service.action.networkConnectionAction.localIpDetails.ipAddressV4
   * - service.action.networkConnectionAction.localIpDetails.ipAddressV6
   * - service.action.networkConnectionAction.localNetworkInterface
   * - service.action.networkConnectionAction.localPortDetails.port
   * - service.action.networkConnectionAction.localPortDetails.portName
   * - service.action.networkConnectionAction.protocol
   * - service.action.networkConnectionAction.remoteIpDetails.city.cityName
   * - service.action.networkConnectionAction.remoteIpDetails.country.countryCode
   * - service.action.networkConnectionAction.remoteIpDetails.country.countryName
   * - service.action.networkConnectionAction.remoteIpDetails.geoLocation.lat
   * - service.action.networkConnectionAction.remoteIpDetails.geoLocation.lon
   * - service.action.networkConnectionAction.remoteIpDetails.ipAddressV4
   * - service.action.networkConnectionAction.remoteIpDetails.ipAddressV6
   * - service.action.networkConnectionAction.remoteIpDetails.organization.asn
   * - service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg
   * - service.action.networkConnectionAction.remoteIpDetails.organization.isp
   * - service.action.networkConnectionAction.remoteIpDetails.organization.org
   * - service.action.networkConnectionAction.remotePortDetails.port
   * - service.action.networkConnectionAction.remotePortDetails.portName
   * - service.action.portProbeAction.blocked
   * - service.action.portProbeAction.portProbeDetails.localIpDetails.ipAddressV4
   * - service.action.portProbeAction.portProbeDetails.localIpDetails.ipAddressV6
   * - service.action.portProbeAction.portProbeDetails.localPortDetails.port
   * - service.action.portProbeAction.portProbeDetails.localPortDetails.portName
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.city.cityName
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.country.countryCode
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.country.countryName
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.geoLocation.lat
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.geoLocation.lon
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.ipAddressV4
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.ipAddressV6
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.organization.asn
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.organization.asnOrg
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.organization.isp
   * - service.action.portProbeAction.portProbeDetails.remoteIpDetails.organization.org
   * - service.action.rdsLoginAttemptAction.loginAttributes.application
   * - service.action.rdsLoginAttemptAction.loginAttributes.failedLoginAttempts
   * - service.action.rdsLoginAttemptAction.loginAttributes.successfulLoginAttempts
   * - service.action.rdsLoginAttemptAction.loginAttributes.user
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.city.cityName
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.country.countryCode
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.country.countryName
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.geoLocation.lat
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.geoLocation.lon
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.ipAddressV4
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.ipAddressV6
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.organization.asn
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.organization.asnOrg
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.organization.isp
   * - service.action.rdsLoginAttemptAction.remoteIpDetails.organization.org
   * - service.additionalInfo.agentDetails.agentId
   * - service.additionalInfo.agentDetails.agentVersion
   * - service.additionalInfo.anomalies.anomalousAPIs
   * - service.additionalInfo.authenticationMethod
   * - service.additionalInfo.averagePacketSizeIn
   * - service.additionalInfo.averagePacketSizeOut
   * - service.additionalInfo.context
   * - service.additionalInfo.domain
   * - service.additionalInfo.inBytes
   * - service.additionalInfo.localNetworkInterfaceOwner
   * - service.additionalInfo.localPort
   * - service.additionalInfo.outBytes
   * - service.additionalInfo.packetsIn
   * - service.additionalInfo.packetsOut
   * - service.additionalInfo.policyArn
   * - service.additionalInfo.policyName
   * - service.additionalInfo.remotePort
   * - service.additionalInfo.sample
   * - service.additionalInfo.scannedPort
   * - service.additionalInfo.threatFileSha256
   * - service.additionalInfo.threatListName
   * - service.additionalInfo.threatName
   * - service.additionalInfo.totalBytesIn
   * - service.additionalInfo.totalBytesOut
   * - service.additionalInfo.type
   * - service.additionalInfo.unusual.asnOrg
   * - service.additionalInfo.unusual.port
   * - service.additionalInfo.unusualProtocol
   * - service.additionalInfo.userAgent.fullUserAgent
   * - service.additionalInfo.userAgent.userAgentCategory
   * - service.additionalInfo.value
   * - service.additionalInfo.vpcOwnerAccountId
   * - service.archived
   * - service.count
   * - service.detection.sequence.actors.id
   * - service.detection.sequence.actors.process.name
   * - service.detection.sequence.actors.process.path
   * - service.detection.sequence.actors.process.sha256
   * - service.detection.sequence.actors.session.createdTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.actors.session.issuer
   * - service.detection.sequence.actors.session.mfaStatus
   * - service.detection.sequence.actors.session.uid
   * - service.detection.sequence.actors.user.account.account
   * - service.detection.sequence.actors.user.account.uid
   * - service.detection.sequence.actors.user.credentialUid
   * - service.detection.sequence.actors.user.name
   * - service.detection.sequence.actors.user.type
   * - service.detection.sequence.actors.user.uid
   * - service.detection.sequence.additionalSequenceTypes
   * - service.detection.sequence.description
   * - service.detection.sequence.endpoints.autonomousSystem.name
   * - service.detection.sequence.endpoints.autonomousSystem.number
   * - service.detection.sequence.endpoints.connection.direction
   * - service.detection.sequence.endpoints.domain
   * - service.detection.sequence.endpoints.id
   * - service.detection.sequence.endpoints.ip
   * - service.detection.sequence.endpoints.location.city
   * - service.detection.sequence.endpoints.location.country
   * - service.detection.sequence.endpoints.location.lat
   * - service.detection.sequence.endpoints.location.lon
   * - service.detection.sequence.endpoints.port
   * - service.detection.sequence.resources.accountId
   * - service.detection.sequence.resources.cloudPartition
   * - service.detection.sequence.resources.data.accessKey.principalId
   * - service.detection.sequence.resources.data.accessKey.userName
   * - service.detection.sequence.resources.data.accessKey.userType
   * - service.detection.sequence.resources.data.autoscalingAutoScalingGroup.ec2InstanceUids
   * - service.detection.sequence.resources.data.cloudformationStack.ec2InstanceUids
   * - service.detection.sequence.resources.data.container.image
   * - service.detection.sequence.resources.data.container.imageUid
   * - service.detection.sequence.resources.data.ec2Image.ec2InstanceUids
   * - service.detection.sequence.resources.data.ec2Instance.availabilityZone
   * - service.detection.sequence.resources.data.ec2Instance.ec2NetworkInterfaceUids
   * - service.detection.sequence.resources.data.ec2Instance.iamInstanceProfile.arn
   * - service.detection.sequence.resources.data.ec2Instance.iamInstanceProfile.id
   * - service.detection.sequence.resources.data.ec2Instance.imageDescription
   * - service.detection.sequence.resources.data.ec2Instance.instanceState
   * - service.detection.sequence.resources.data.ec2Instance.instanceType
   * - service.detection.sequence.resources.data.ec2Instance.outpostArn
   * - service.detection.sequence.resources.data.ec2Instance.platform
   * - service.detection.sequence.resources.data.ec2Instance.productCodes.productCodeId
   * - service.detection.sequence.resources.data.ec2Instance.productCodes.productCodeType
   * - service.detection.sequence.resources.data.ec2LaunchTemplate.ec2InstanceUids
   * - service.detection.sequence.resources.data.ec2LaunchTemplate.version
   * - service.detection.sequence.resources.data.ec2NetworkInterface.ipv6Addresses
   * - service.detection.sequence.resources.data.ec2NetworkInterface.privateIpAddresses.privateDnsName
   * - service.detection.sequence.resources.data.ec2NetworkInterface.privateIpAddresses.privateIpAddress
   * - service.detection.sequence.resources.data.ec2NetworkInterface.publicIp
   * - service.detection.sequence.resources.data.ec2NetworkInterface.securityGroups.groupId
   * - service.detection.sequence.resources.data.ec2NetworkInterface.securityGroups.groupName
   * - service.detection.sequence.resources.data.ec2NetworkInterface.subNetId
   * - service.detection.sequence.resources.data.ec2NetworkInterface.vpcId
   * - service.detection.sequence.resources.data.ec2Vpc.ec2InstanceUids
   * - service.detection.sequence.resources.data.ecsCluster.ec2InstanceUids
   * - service.detection.sequence.resources.data.ecsCluster.status
   * - service.detection.sequence.resources.data.ecsTask.containerUids
   * - service.detection.sequence.resources.data.ecsTask.createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.resources.data.ecsTask.launchType
   * - service.detection.sequence.resources.data.ecsTask.taskDefinitionArn
   * - service.detection.sequence.resources.data.eksCluster.arn
   * - service.detection.sequence.resources.data.eksCluster.createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.resources.data.eksCluster.ec2InstanceUids
   * - service.detection.sequence.resources.data.eksCluster.status
   * - service.detection.sequence.resources.data.eksCluster.vpcId
   * - service.detection.sequence.resources.data.iamInstanceProfile.ec2InstanceUids
   * - service.detection.sequence.resources.data.iamInstanceProfile.id
   * - service.detection.sequence.resources.data.kubernetesWorkload.containerUids
   * - service.detection.sequence.resources.data.kubernetesWorkload.namespace
   * - service.detection.sequence.resources.data.kubernetesWorkload.type
   * - service.detection.sequence.resources.data.s3Bucket.accountPublicAccess.publicAclAccess
   * - service.detection.sequence.resources.data.s3Bucket.accountPublicAccess.publicAclIgnoreBehavior
   * - service.detection.sequence.resources.data.s3Bucket.accountPublicAccess.publicBucketRestrictBehavior
   * - service.detection.sequence.resources.data.s3Bucket.accountPublicAccess.publicPolicyAccess
   * - service.detection.sequence.resources.data.s3Bucket.bucketPublicAccess.publicAclAccess
   * - service.detection.sequence.resources.data.s3Bucket.bucketPublicAccess.publicAclIgnoreBehavior
   * - service.detection.sequence.resources.data.s3Bucket.bucketPublicAccess.publicBucketRestrictBehavior
   * - service.detection.sequence.resources.data.s3Bucket.bucketPublicAccess.publicPolicyAccess
   * - service.detection.sequence.resources.data.s3Bucket.createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.resources.data.s3Bucket.effectivePermission
   * - service.detection.sequence.resources.data.s3Bucket.encryptionKeyArn
   * - service.detection.sequence.resources.data.s3Bucket.encryptionType
   * - service.detection.sequence.resources.data.s3Bucket.ownerId
   * - service.detection.sequence.resources.data.s3Bucket.publicReadAccess
   * - service.detection.sequence.resources.data.s3Bucket.publicWriteAccess
   * - service.detection.sequence.resources.data.s3Bucket.s3ObjectUids
   * - service.detection.sequence.resources.data.s3Object.eTag
   * - service.detection.sequence.resources.data.s3Object.key
   * - service.detection.sequence.resources.data.s3Object.versionId
   * - service.detection.sequence.resources.name
   * - service.detection.sequence.resources.region
   * - service.detection.sequence.resources.resourceType
   * - service.detection.sequence.resources.service
   * - service.detection.sequence.resources.tags.key
   * - service.detection.sequence.resources.tags.value
   * - service.detection.sequence.resources.uid
   * - service.detection.sequence.sequenceIndicators.key
   * - service.detection.sequence.sequenceIndicators.title
   * - service.detection.sequence.sequenceIndicators.values
   * - service.detection.sequence.signals.actorIds
   * - service.detection.sequence.signals.count
   * - service.detection.sequence.signals.createdAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.signals.description
   * - service.detection.sequence.signals.endpointIds
   * - service.detection.sequence.signals.firstSeenAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.signals.lastSeenAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.signals.name
   * - service.detection.sequence.signals.resourceUids
   * - service.detection.sequence.signals.severity
   * - service.detection.sequence.signals.signalIndicators.key
   * - service.detection.sequence.signals.signalIndicators.title
   * - service.detection.sequence.signals.signalIndicators.values
   * - service.detection.sequence.signals.type
   * - service.detection.sequence.signals.uid
   * - service.detection.sequence.signals.updatedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.detection.sequence.uid
   * - service.detectorId
   * - service.ebsVolumeScanDetails.scanCompletedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.ebsVolumeScanDetails.scanDetections.highestSeverityThreatDetails.count
   * - service.ebsVolumeScanDetails.scanDetections.highestSeverityThreatDetails.severity
   * - service.ebsVolumeScanDetails.scanDetections.highestSeverityThreatDetails.threatName
   * - service.ebsVolumeScanDetails.scanDetections.scannedItemCount.files
   * - service.ebsVolumeScanDetails.scanDetections.scannedItemCount.totalGb
   * - service.ebsVolumeScanDetails.scanDetections.scannedItemCount.volumes
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.itemCount
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.shortened
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.threatNames.filePaths.fileName
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.threatNames.filePaths.filePath
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.threatNames.filePaths.hash
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.threatNames.filePaths.volumeArn
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.threatNames.itemCount
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.threatNames.name
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.threatNames.severity
   * - service.ebsVolumeScanDetails.scanDetections.threatDetectedByName.uniqueThreatNameCount
   * - service.ebsVolumeScanDetails.scanDetections.threatsDetectedItemCount.files
   * - service.ebsVolumeScanDetails.scanId
   * - service.ebsVolumeScanDetails.scanStartedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.ebsVolumeScanDetails.scanType
   * - service.ebsVolumeScanDetails.sources
   * - service.ebsVolumeScanDetails.triggerFindingId
   * - service.eventFirstSeen
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.eventLastSeen
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.evidence.threatIntelligenceDetails.threatFileSha256
   * - service.evidence.threatIntelligenceDetails.threatListName
   * - service.evidence.threatIntelligenceDetails.threatNames
   * - service.featureName
   * - service.malwareScanDetails.scanCategory
   * - service.malwareScanDetails.scanConfiguration.incrementalScanDetails.baselineResourceArn
   * - service.malwareScanDetails.scanConfiguration.triggerType
   * - service.malwareScanDetails.scanId
   * - service.malwareScanDetails.scanType
   * - service.malwareScanDetails.threats.count
   * - service.malwareScanDetails.threats.hash
   * - service.malwareScanDetails.threats.itemDetails.additionalInfo.deviceName
   * - service.malwareScanDetails.threats.itemDetails.additionalInfo.versionId
   * - service.malwareScanDetails.threats.itemDetails.hash
   * - service.malwareScanDetails.threats.itemDetails.itemPath
   * - service.malwareScanDetails.threats.itemDetails.resourceArn
   * - service.malwareScanDetails.threats.itemPaths.hash
   * - service.malwareScanDetails.threats.itemPaths.nestedItemPath
   * - service.malwareScanDetails.threats.name
   * - service.malwareScanDetails.threats.source
   * - service.malwareScanDetails.uniqueThreatCount
   * - service.resourceRole
   * - service.runtimeDetails.context.addressFamily
   * - service.runtimeDetails.context.commandLineExample
   * - service.runtimeDetails.context.fileOperation
   * - service.runtimeDetails.context.filePath
   * - service.runtimeDetails.context.fileSystemType
   * - service.runtimeDetails.context.flags
   * - service.runtimeDetails.context.ianaProtocolNumber
   * - service.runtimeDetails.context.ldPreloadValue
   * - service.runtimeDetails.context.libraryPath
   * - service.runtimeDetails.context.memoryRegions
   * - service.runtimeDetails.context.modifiedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.runtimeDetails.context.modifyingProcess.euid
   * - service.runtimeDetails.context.modifyingProcess.executablePath
   * - service.runtimeDetails.context.modifyingProcess.executableSha256
   * - service.runtimeDetails.context.modifyingProcess.lineage.euid
   * - service.runtimeDetails.context.modifyingProcess.lineage.executablePath
   * - service.runtimeDetails.context.modifyingProcess.lineage.name
   * - service.runtimeDetails.context.modifyingProcess.lineage.namespacePid
   * - service.runtimeDetails.context.modifyingProcess.lineage.parentUuid
   * - service.runtimeDetails.context.modifyingProcess.lineage.pid
   * - service.runtimeDetails.context.modifyingProcess.lineage.startTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.runtimeDetails.context.modifyingProcess.lineage.userId
   * - service.runtimeDetails.context.modifyingProcess.lineage.uuid
   * - service.runtimeDetails.context.modifyingProcess.name
   * - service.runtimeDetails.context.modifyingProcess.namespacePid
   * - service.runtimeDetails.context.modifyingProcess.parentUuid
   * - service.runtimeDetails.context.modifyingProcess.pid
   * - service.runtimeDetails.context.modifyingProcess.pwd
   * - service.runtimeDetails.context.modifyingProcess.startTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.runtimeDetails.context.modifyingProcess.user
   * - service.runtimeDetails.context.modifyingProcess.userId
   * - service.runtimeDetails.context.modifyingProcess.uuid
   * - service.runtimeDetails.context.moduleFilePath
   * - service.runtimeDetails.context.moduleName
   * - service.runtimeDetails.context.moduleSha256
   * - service.runtimeDetails.context.mountSource
   * - service.runtimeDetails.context.mountTarget
   * - service.runtimeDetails.context.relatedFilePaths
   * - service.runtimeDetails.context.releaseAgentPath
   * - service.runtimeDetails.context.runcBinaryPath
   * - service.runtimeDetails.context.scriptPath
   * - service.runtimeDetails.context.serviceName
   * - service.runtimeDetails.context.shellHistoryFilePath
   * - service.runtimeDetails.context.socketPath
   * - service.runtimeDetails.context.targetProcess.euid
   * - service.runtimeDetails.context.targetProcess.executablePath
   * - service.runtimeDetails.context.targetProcess.executableSha256
   * - service.runtimeDetails.context.targetProcess.lineage.euid
   * - service.runtimeDetails.context.targetProcess.lineage.executablePath
   * - service.runtimeDetails.context.targetProcess.lineage.name
   * - service.runtimeDetails.context.targetProcess.lineage.namespacePid
   * - service.runtimeDetails.context.targetProcess.lineage.parentUuid
   * - service.runtimeDetails.context.targetProcess.lineage.pid
   * - service.runtimeDetails.context.targetProcess.lineage.startTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.runtimeDetails.context.targetProcess.lineage.userId
   * - service.runtimeDetails.context.targetProcess.lineage.uuid
   * - service.runtimeDetails.context.targetProcess.name
   * - service.runtimeDetails.context.targetProcess.namespacePid
   * - service.runtimeDetails.context.targetProcess.parentUuid
   * - service.runtimeDetails.context.targetProcess.pid
   * - service.runtimeDetails.context.targetProcess.pwd
   * - service.runtimeDetails.context.targetProcess.startTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.runtimeDetails.context.targetProcess.user
   * - service.runtimeDetails.context.targetProcess.userId
   * - service.runtimeDetails.context.targetProcess.uuid
   * - service.runtimeDetails.context.threatFilePath
   * - service.runtimeDetails.context.toolCategory
   * - service.runtimeDetails.context.toolName
   * - service.runtimeDetails.process.euid
   * - service.runtimeDetails.process.executablePath
   * - service.runtimeDetails.process.executableSha256
   * - service.runtimeDetails.process.lineage.euid
   * - service.runtimeDetails.process.lineage.executablePath
   * - service.runtimeDetails.process.lineage.name
   * - service.runtimeDetails.process.lineage.namespacePid
   * - service.runtimeDetails.process.lineage.parentUuid
   * - service.runtimeDetails.process.lineage.pid
   * - service.runtimeDetails.process.lineage.startTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.runtimeDetails.process.lineage.userId
   * - service.runtimeDetails.process.lineage.uuid
   * - service.runtimeDetails.process.name
   * - service.runtimeDetails.process.namespacePid
   * - service.runtimeDetails.process.parentUuid
   * - service.runtimeDetails.process.pid
   * - service.runtimeDetails.process.pwd
   * - service.runtimeDetails.process.startTime
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   * - service.runtimeDetails.process.user
   * - service.runtimeDetails.process.userId
   * - service.runtimeDetails.process.uuid
   * - service.serviceName
   * - service.userFeedback
   * - severity
   *
   *   To configure severity based filters, use the following for the
   *   [FindingCriteria](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_FindingCriteria.html) condition:
   *
   *   - **Low**: `["1", "2", "3"]`
   *   - **Medium**: `["4", "5", "6"]`
   *   - **High**: `["7", "8"]`
   *   - **Critical**: `["9", "10"]`
   *
   *   For more information, see [Findings severity
   *   levels](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings-severity.html) in the *Amazon GuardDuty User Guide*.
   * - type
   * - updatedAt
   *
   *   Type: Timestamp in Unix Epoch millisecond format. Ex: 1486685375000
   *
   * @public
   */
  FindingCriteria?: FindingCriteria | undefined;
}

/**
 * @public
 */
export interface UpdateFilterResponse {
  /**
   * The name of the filter.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface UpdateFindingsFeedbackRequest {
  /**
   * The ID of the detector that is associated with the findings for which you want to update the feedback.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The IDs of the findings that you want to mark as useful or not useful.
   *
   * @public
   */
  FindingIds: string[] | undefined;

  /**
   * The feedback for the finding.
   *
   * @public
   */
  Feedback: Feedback | undefined;

  /**
   * Additional feedback about the GuardDuty findings.
   *
   * @public
   */
  Comments?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFindingsFeedbackResponse {}

/**
 * @public
 */
export interface UpdateIPSetRequest {
  /**
   * The detectorID that specifies the GuardDuty service whose IPSet you want to update.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique ID that specifies the IPSet that you want to update.
   *
   * @public
   */
  IpSetId: string | undefined;

  /**
   * The unique ID that specifies the IPSet that you want to update.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The updated URI of the file that contains the IPSet.
   *
   * @public
   */
  Location?: string | undefined;

  /**
   * The updated Boolean value that specifies whether the IPSet is active or not.
   *
   * @public
   */
  Activate?: boolean | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;
}

/**
 * @public
 */
export interface UpdateIPSetResponse {}

/**
 * Information about the protected S3 bucket resource.
 *
 * @public
 */
export interface UpdateS3BucketResource {
  /**
   * Information about the specified object prefixes. The S3 object will be scanned only if it belongs to any of the specified object
   * prefixes.
   *
   * @public
   */
  ObjectPrefixes?: string[] | undefined;
}

/**
 * Information about the protected resource that is associated with the created Malware Protection plan. Presently, `S3Bucket` is the only
 * supported protected resource.
 *
 * @public
 */
export interface UpdateProtectedResource {
  /**
   * Information about the protected S3 bucket resource.
   *
   * @public
   */
  S3Bucket?: UpdateS3BucketResource | undefined;
}

/**
 * @public
 */
export interface UpdateMalwareProtectionPlanRequest {
  /**
   * A unique identifier associated with the Malware Protection plan.
   *
   * @public
   */
  MalwareProtectionPlanId: string | undefined;

  /**
   * Amazon Resource Name (ARN) of the IAM role with permissions to scan and add tags to the associated protected resource.
   *
   * @public
   */
  Role?: string | undefined;

  /**
   * Information about whether the tags will be added to the S3 object after scanning.
   *
   * @public
   */
  Actions?: MalwareProtectionPlanActions | undefined;

  /**
   * Information about the protected resource that is associated with the created Malware Protection plan. Presently, `S3Bucket` is the only
   * supported protected resource.
   *
   * @public
   */
  ProtectedResource?: UpdateProtectedResource | undefined;
}

/**
 * @public
 */
export interface UpdateMalwareScanSettingsRequest {
  /**
   * The unique ID of the detector that specifies the GuardDuty service where you want to update scan settings.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * Represents the criteria to be used in the filter for selecting resources to scan.
   *
   * @public
   */
  ScanResourceCriteria?: ScanResourceCriteria | undefined;

  /**
   * An enum value representing possible snapshot preservation settings.
   *
   * @public
   */
  EbsSnapshotPreservation?: EbsSnapshotPreservation | undefined;
}

/**
 * @public
 */
export interface UpdateMalwareScanSettingsResponse {}

/**
 * Information about the additional configuration for the member account.
 *
 * @public
 */
export interface MemberAdditionalConfiguration {
  /**
   * Name of the additional configuration.
   *
   * @public
   */
  Name?: OrgFeatureAdditionalConfiguration | undefined;

  /**
   * Status of the additional configuration.
   *
   * @public
   */
  Status?: FeatureStatus | undefined;
}

/**
 * Contains information about the features for the member account.
 *
 * @public
 */
export interface MemberFeaturesConfiguration {
  /**
   * The name of the feature.
   *
   * @public
   */
  Name?: OrgFeature | undefined;

  /**
   * The status of the feature.
   *
   * @public
   */
  Status?: FeatureStatus | undefined;

  /**
   * Additional configuration of the feature for the member account.
   *
   * @public
   */
  AdditionalConfiguration?: MemberAdditionalConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateMemberDetectorsRequest {
  /**
   * The detector ID of the administrator account.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * A list of member account IDs to be updated.
   *
   * @public
   */
  AccountIds: string[] | undefined;

  /**
   * Describes which data sources will be updated.
   *
   * @deprecated This parameter is deprecated, use Features instead.
   * @public
   */
  DataSources?: DataSourceConfigurations | undefined;

  /**
   * A list of features that will be updated for the specified member accounts.
   *
   * @public
   */
  Features?: MemberFeaturesConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateMemberDetectorsResponse {
  /**
   * A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.
   *
   * @public
   */
  UnprocessedAccounts: UnprocessedAccount[] | undefined;
}

/**
 * Organization-wide Kubernetes audit logs configuration.
 *
 * @public
 */
export interface OrganizationKubernetesAuditLogsConfiguration {
  /**
   * A value that contains information on whether Kubernetes audit logs should be enabled automatically as a data source for the
   * organization.
   *
   * @public
   */
  AutoEnable: boolean | undefined;
}

/**
 * Organization-wide Kubernetes data sources configurations.
 *
 * @public
 */
export interface OrganizationKubernetesConfiguration {
  /**
   * Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.
   *
   * @public
   */
  AuditLogs: OrganizationKubernetesAuditLogsConfiguration | undefined;
}

/**
 * Organization-wide EBS volumes scan configuration.
 *
 * @public
 */
export interface OrganizationEbsVolumes {
  /**
   * Whether scanning EBS volumes should be auto-enabled for new members joining the organization.
   *
   * @public
   */
  AutoEnable?: boolean | undefined;
}

/**
 * Organization-wide EC2 instances with findings scan configuration.
 *
 * @public
 */
export interface OrganizationScanEc2InstanceWithFindings {
  /**
   * Whether scanning EBS volumes should be auto-enabled for new members joining the organization.
   *
   * @public
   */
  EbsVolumes?: OrganizationEbsVolumes | undefined;
}

/**
 * Organization-wide Malware Protection configurations.
 *
 * @public
 */
export interface OrganizationMalwareProtectionConfiguration {
  /**
   * Whether Malware Protection for EC2 instances with findings should be auto-enabled for new members joining the organization.
   *
   * @public
   */
  ScanEc2InstanceWithFindings?: OrganizationScanEc2InstanceWithFindings | undefined;
}

/**
 * Describes whether S3 data event logs will be automatically enabled for new members of the organization.
 *
 * @public
 */
export interface OrganizationS3LogsConfiguration {
  /**
   * A value that contains information on whether S3 data event logs will be enabled automatically as a data source for the organization.
   *
   * @public
   */
  AutoEnable: boolean | undefined;
}

/**
 * An object that contains information on which data sources will be configured to be automatically enabled for new members within the
 * organization.
 *
 * @public
 */
export interface OrganizationDataSourceConfigurations {
  /**
   * Describes whether S3 data event logs are enabled for new members of the organization.
   *
   * @public
   */
  S3Logs?: OrganizationS3LogsConfiguration | undefined;

  /**
   * Describes the configuration of Kubernetes data sources for new members of the organization.
   *
   * @public
   */
  Kubernetes?: OrganizationKubernetesConfiguration | undefined;

  /**
   * Describes the configuration of Malware Protection for new members of the organization.
   *
   * @public
   */
  MalwareProtection?: OrganizationMalwareProtectionConfiguration | undefined;
}

/**
 * A list of additional configurations which will be configured for the organization.
 *
 * Additional configuration applies to only GuardDuty Runtime Monitoring protection plan.
 *
 * @public
 */
export interface OrganizationAdditionalConfiguration {
  /**
   * The name of the additional configuration that will be configured for the organization. These values are applicable to only Runtime
   * Monitoring protection plan.
   *
   * @public
   */
  Name?: OrgFeatureAdditionalConfiguration | undefined;

  /**
   * The status of the additional configuration that will be configured for the organization. Use one of the following values to configure
   * the feature status for the entire organization:
   *
   * - `NEW`: Indicates that when a new account joins the organization, they will have the additional configuration enabled automatically.
   * - `ALL`: Indicates that all accounts in the organization have the additional configuration enabled automatically. This includes `NEW`
   *   accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.
   *
   *   It may take up to 24 hours to update the configuration for all the member accounts.
   * - `NONE`: Indicates that the additional configuration will not be automatically enabled for any account in the organization. The
   *   administrator must manage the additional configuration for each account individually.
   *
   * @public
   */
  AutoEnable?: OrgFeatureStatus | undefined;
}

/**
 * A list of features which will be configured for the organization.
 *
 * @public
 */
export interface OrganizationFeatureConfiguration {
  /**
   * The name of the feature that will be configured for the organization.
   *
   * @public
   */
  Name?: OrgFeature | undefined;

  /**
   * Describes the status of the feature that is configured for the member accounts within the organization. One of the following values is
   * the status for the entire organization:
   *
   * - `NEW`: Indicates that when a new account joins the organization, they will have the feature enabled automatically.
   * - `ALL`: Indicates that all accounts in the organization have the feature enabled automatically. This includes `NEW` accounts that join
   *   the organization and accounts that may have been suspended or removed from the organization in GuardDuty.
   *
   *   It may take up to 24 hours to update the configuration for all the member accounts.
   * - `NONE`: Indicates that the feature will not be automatically enabled for any account in the organization. The administrator must
   *   manage the feature for each account individually.
   *
   * @public
   */
  AutoEnable?: OrgFeatureStatus | undefined;

  /**
   * The additional information that will be configured for the organization.
   *
   * @public
   */
  AdditionalConfiguration?: OrganizationAdditionalConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateOrganizationConfigurationRequest {
  /**
   * The ID of the detector that configures the delegated administrator.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * Represents whether to automatically enable member accounts in the organization. This applies to only new member accounts, not the
   * existing member accounts. When a new account joins the organization, the chosen features will be enabled for them by default.
   *
   * Even though this is still supported, we recommend using `AutoEnableOrganizationMembers` to achieve the similar results. You must
   * provide a value for either `autoEnableOrganizationMembers` or `autoEnable`.
   *
   * @deprecated This field is deprecated, use AutoEnableOrganizationMembers instead.
   * @public
   */
  AutoEnable?: boolean | undefined;

  /**
   * Describes which data sources will be updated.
   *
   * @deprecated This parameter is deprecated, use Features instead.
   * @public
   */
  DataSources?: OrganizationDataSourceConfigurations | undefined;

  /**
   * A list of features that will be configured for the organization.
   *
   * @public
   */
  Features?: OrganizationFeatureConfiguration[] | undefined;

  /**
   * Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. You must provide a value for
   * either `autoEnableOrganizationMembers` or `autoEnable`.
   *
   * Use one of the following configuration values for `autoEnableOrganizationMembers`:
   *
   * - `NEW`: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically.
   * - `ALL`: Indicates that all accounts in the organization have GuardDuty enabled automatically. This includes `NEW` accounts that join
   *   the organization and accounts that may have been suspended or removed from the organization in GuardDuty.
   *
   *   It may take up to 24 hours to update the configuration for all the member accounts.
   * - `NONE`: Indicates that GuardDuty will not be automatically enabled for any account in the organization. The administrator must manage
   *   GuardDuty for each account in the organization individually.
   *
   *   When you update the auto-enable setting from `ALL` or `NEW` to `NONE`, this action doesn't disable the corresponding option for your
   *   existing accounts. This configuration will apply to the new accounts that join the organization. After you update the auto-enable
   *   settings, no new account will have the corresponding option as enabled.
   *
   * @public
   */
  AutoEnableOrganizationMembers?: AutoEnableMembers | undefined;
}

/**
 * @public
 */
export interface UpdateOrganizationConfigurationResponse {}

/**
 * @public
 */
export interface UpdatePublishingDestinationRequest {
  /**
   * The ID of the detector associated with the publishing destinations to update.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The ID of the publishing destination to update.
   *
   * @public
   */
  DestinationId: string | undefined;

  /**
   * A `DestinationProperties` object that includes the `DestinationArn` and `KmsKeyArn` of the publishing destination.
   *
   * @public
   */
  DestinationProperties?: DestinationProperties | undefined;
}

/**
 * @public
 */
export interface UpdatePublishingDestinationResponse {}

/**
 * @public
 */
export interface UpdateThreatEntitySetRequest {
  /**
   * The unique ID of the GuardDuty detector associated with the threat entity set that you want to update.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The ID returned by GuardDuty after updating the threat entity set resource.
   *
   * @public
   */
  ThreatEntitySetId: string | undefined;

  /**
   * A user-friendly name to identify the trusted entity set.
   *
   * The name of your list can include lowercase letters, uppercase letters, numbers, dash (-), and underscore (_).
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The URI of the file that contains the trusted entity set.
   *
   * @public
   */
  Location?: string | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;

  /**
   * A boolean value that indicates whether GuardDuty is to start using this updated threat entity set. After you update an entity set, you
   * will need to activate it again. It might take up to 15 minutes for the updated entity set to be effective.
   *
   * @public
   */
  Activate?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateThreatEntitySetResponse {}

/**
 * @public
 */
export interface UpdateThreatIntelSetRequest {
  /**
   * The detectorID that specifies the GuardDuty service whose ThreatIntelSet you want to update.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The unique ID that specifies the ThreatIntelSet that you want to update.
   *
   * @public
   */
  ThreatIntelSetId: string | undefined;

  /**
   * The unique ID that specifies the ThreatIntelSet that you want to update.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The updated URI of the file that contains the ThreateIntelSet.
   *
   * @public
   */
  Location?: string | undefined;

  /**
   * The updated Boolean value that specifies whether the ThreateIntelSet is active or not.
   *
   * @public
   */
  Activate?: boolean | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;
}

/**
 * @public
 */
export interface UpdateThreatIntelSetResponse {}

/**
 * @public
 */
export interface UpdateTrustedEntitySetRequest {
  /**
   * The unique ID of the GuardDuty detector associated with the threat entity set that you want to update.
   *
   * To find the `detectorId` in the current Region, see the Settings page in the GuardDuty console, or run the
   * [ListDetectors](https://docs.aws.amazon.com/guardduty/latest/APIReference/API_ListDetectors.html) API.
   *
   * @public
   */
  DetectorId: string | undefined;

  /**
   * The ID returned by GuardDuty after updating the trusted entity set resource.
   *
   * @public
   */
  TrustedEntitySetId: string | undefined;

  /**
   * A user-friendly name to identify the trusted entity set.
   *
   * The name of your list can include lowercase letters, uppercase letters, numbers, dash (-), and underscore (_).
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The URI of the file that contains the trusted entity set.
   *
   * @public
   */
  Location?: string | undefined;

  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the **location** parameter.
   *
   * @public
   */
  ExpectedBucketOwner?: string | undefined;

  /**
   * A boolean value that indicates whether GuardDuty is to start using this updated trusted entity set. After you update an entity set, you
   * will need to activate it again. It might take up to 15 minutes for the updated entity set to be effective.
   *
   * @public
   */
  Activate?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateTrustedEntitySetResponse {}
