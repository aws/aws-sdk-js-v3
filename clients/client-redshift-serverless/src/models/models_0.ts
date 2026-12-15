// smithy-typescript generated code
import type {
  ExpressS3TableGranularity,
  IdentityFederationMode,
  LakehouseIdcRegistration,
  LakehouseRegistration,
  LogDestinationType,
  LogExport,
  ManagedWorkgroupStatus,
  NamespaceStatus,
  OfferingType,
  PerformanceTargetStatus,
  S3TableAction,
  S3TableGranularity,
  SnapshotStatus,
  State,
  UsageLimitBreachAction,
  UsageLimitPeriod,
  UsageLimitUsageType,
  WorkgroupStatus,
} from "./enums";

/**
 * <p>An object that represents the custom domain name association.</p>
 * @public
 */
export interface Association {
  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN).</p>
   * @public
   */
  customDomainCertificateArn?: string | undefined;

  /**
   * <p>The expiration time for the certificate.</p>
   * @public
   */
  customDomainCertificateExpiryTime?: Date | undefined;

  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName?: string | undefined;

  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName?: string | undefined;
}

/**
 * <p>An array of key-value pairs to set for advanced control over Amazon Redshift Serverless.</p>
 * @public
 */
export interface ConfigParameter {
  /**
   * <p>The key of the parameter. The options are <code>auto_mv</code>, <code>datestyle</code>, <code>enable_case_sensitive_identifier</code>, <code>enable_large_strings_opt_in</code>, <code>enable_user_activity_logging</code>, <code>query_group</code>, <code>search_path</code>, <code>require_ssl</code>, <code>use_fips_ssl</code>, and either <code>wlm_json_configuration</code> or query monitoring metrics that let you define performance boundaries. You can either specify individual query monitoring metrics (such as <code>max_scan_row_count</code>, <code>max_query_execution_time</code>) or use <code>wlm_json_configuration</code> to define query queues with rules, but not both. If you're using <code>wlm_json_configuration</code>, the maximum size of <code>parameterValue</code> is 8000 characters. For more information about query monitoring rules and available metrics, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html#cm-c-wlm-query-monitoring-metrics-serverless">Query monitoring metrics for Amazon Redshift Serverless</a>.</p>
   * @public
   */
  parameterKey?: string | undefined;

  /**
   * <p>The value of the parameter to set.</p>
   * @public
   */
  parameterValue?: string | undefined;
}

/**
 * <p>A map of key-value pairs.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The key to use in the tag.</p>
   * @public
   */
  key: string | undefined;

  /**
   * <p>The value of the tag.</p>
   * @public
   */
  value: string | undefined;
}

/**
 * @public
 */
export interface ConvertRecoveryPointToSnapshotRequest {
  /**
   * <p>The unique identifier of the recovery point.</p>
   * @public
   */
  recoveryPointId: string | undefined;

  /**
   * <p>The name of the snapshot.</p>
   * @public
   */
  snapshotName: string | undefined;

  /**
   * <p>How long to retain the snapshot.</p>
   * @public
   */
  retentionPeriod?: number | undefined;

  /**
   * <p>An array of <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_Tag.html">Tag objects</a> to associate with the created snapshot.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * <p>A snapshot object that contains databases.</p>
 * @public
 */
export interface Snapshot {
  /**
   * <p>The name of the namepsace.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the namespace the snapshot was created from.</p>
   * @public
   */
  namespaceArn?: string | undefined;

  /**
   * <p>The name of the snapshot.</p>
   * @public
   */
  snapshotName?: string | undefined;

  /**
   * <p>The timestamp of when the snapshot was created.</p>
   * @public
   */
  snapshotCreateTime?: Date | undefined;

  /**
   * <p>The username of the database within a snapshot.</p>
   * @public
   */
  adminUsername?: string | undefined;

  /**
   * <p>The status of the snapshot.</p>
   * @public
   */
  status?: SnapshotStatus | undefined;

  /**
   * <p>The unique identifier of the KMS key used to encrypt the snapshot.</p>
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * <p>The owner Amazon Web Services; account of the snapshot.</p>
   * @public
   */
  ownerAccount?: string | undefined;

  /**
   * <p>The total size, in megabytes, of how big the snapshot is.</p>
   * @public
   */
  totalBackupSizeInMegaBytes?: number | undefined;

  /**
   * <p>The size of the incremental backup in megabytes.</p>
   * @public
   */
  actualIncrementalBackupSizeInMegaBytes?: number | undefined;

  /**
   * <p>The size in megabytes of the data that has been backed up to a snapshot.</p>
   * @public
   */
  backupProgressInMegaBytes?: number | undefined;

  /**
   * <p>The rate at which data is backed up into a snapshot in megabytes per second.</p>
   * @public
   */
  currentBackupRateInMegaBytesPerSecond?: number | undefined;

  /**
   * <p>The estimated amount of seconds until the snapshot completes backup.</p>
   * @public
   */
  estimatedSecondsToCompletion?: number | undefined;

  /**
   * <p>The amount of time it took to back up data into a snapshot.</p>
   * @public
   */
  elapsedTimeInSeconds?: number | undefined;

  /**
   * <p>The period of time, in days, of how long the snapshot is retained.</p>
   * @public
   */
  snapshotRetentionPeriod?: number | undefined;

  /**
   * <p>The amount of days until the snapshot is deleted.</p>
   * @public
   */
  snapshotRemainingDays?: number | undefined;

  /**
   * <p>The timestamp of when data within the snapshot started getting retained.</p>
   * @public
   */
  snapshotRetentionStartTime?: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the snapshot.</p>
   * @public
   */
  snapshotArn?: string | undefined;

  /**
   * <p>All of the Amazon Web Services accounts that have access to restore a snapshot to a namespace.</p>
   * @public
   */
  accountsWithRestoreAccess?: string[] | undefined;

  /**
   * <p>All of the Amazon Web Services accounts that have access to restore a snapshot to a provisioned cluster.</p>
   * @public
   */
  accountsWithProvisionedRestoreAccess?: string[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the namespace's admin user credentials secret.</p>
   * @public
   */
  adminPasswordSecretArn?: string | undefined;

  /**
   * <p>The ID of the Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret.</p>
   * @public
   */
  adminPasswordSecretKmsKeyId?: string | undefined;
}

/**
 * @public
 */
export interface ConvertRecoveryPointToSnapshotResponse {
  /**
   * <p>The snapshot converted from the recovery point.</p>
   * @public
   */
  snapshot?: Snapshot | undefined;
}

/**
 * @public
 */
export interface CreateCustomDomainAssociationRequest {
  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The custom domain name to associate with the workgroup.</p>
   * @public
   */
  customDomainName: string | undefined;

  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN).</p>
   * @public
   */
  customDomainCertificateArn: string | undefined;
}

/**
 * @public
 */
export interface CreateCustomDomainAssociationResponse {
  /**
   * <p>The custom domain name to associate with the workgroup.</p>
   * @public
   */
  customDomainName?: string | undefined;

  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN).</p>
   * @public
   */
  customDomainCertificateArn?: string | undefined;

  /**
   * <p>The expiration time for the certificate.</p>
   * @public
   */
  customDomainCertificateExpiryTime?: Date | undefined;
}

/**
 * @public
 */
export interface CreateEndpointAccessRequest {
  /**
   * <p>The name of the VPC endpoint. An endpoint name must contain 1-30 characters. Valid characters are A-Z, a-z, 0-9, and hyphen(-). The first character must be a letter. The name can't contain two consecutive hyphens or end with a hyphen.</p>
   * @public
   */
  endpointName: string | undefined;

  /**
   * <p>The unique identifers of subnets from which Amazon Redshift Serverless chooses one to deploy a VPC endpoint.</p>
   * @public
   */
  subnetIds: string[] | undefined;

  /**
   * <p>The name of the workgroup to associate with the VPC endpoint.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The unique identifiers of the security group that defines the ports, protocols, and sources for inbound traffic that you are authorizing into your endpoint.</p>
   * @public
   */
  vpcSecurityGroupIds?: string[] | undefined;

  /**
   * <p>The owner Amazon Web Services account for the Amazon Redshift Serverless workgroup.</p>
   * @public
   */
  ownerAccount?: string | undefined;
}

/**
 * <p>Contains information about a network interface in an Amazon Redshift Serverless managed VPC endpoint. </p>
 * @public
 */
export interface NetworkInterface {
  /**
   * <p>The unique identifier of the network interface.</p>
   * @public
   */
  networkInterfaceId?: string | undefined;

  /**
   * <p>The unique identifier of the subnet.</p>
   * @public
   */
  subnetId?: string | undefined;

  /**
   * <p>The IPv4 address of the network interface within the subnet.</p>
   * @public
   */
  privateIpAddress?: string | undefined;

  /**
   * <p>The availability Zone.</p>
   * @public
   */
  availabilityZone?: string | undefined;

  /**
   * <p>The IPv6 address of the network interface within the subnet.</p>
   * @public
   */
  ipv6Address?: string | undefined;
}

/**
 * <p>The connection endpoint for connecting to Amazon Redshift Serverless through the proxy.</p>
 * @public
 */
export interface VpcEndpoint {
  /**
   * <p>The connection endpoint ID for connecting to Amazon Redshift Serverless.</p>
   * @public
   */
  vpcEndpointId?: string | undefined;

  /**
   * <p>The VPC identifier that the endpoint is associated with.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>One or more network interfaces of the endpoint. Also known as an interface endpoint.</p>
   * @public
   */
  networkInterfaces?: NetworkInterface[] | undefined;
}

/**
 * <p>Describes the members of a VPC security group.</p>
 * @public
 */
export interface VpcSecurityGroupMembership {
  /**
   * <p>The unique identifier of the VPC security group.</p>
   * @public
   */
  vpcSecurityGroupId?: string | undefined;

  /**
   * <p>The status of the VPC security group.</p>
   * @public
   */
  status?: string | undefined;
}

/**
 * <p>Information about an Amazon Redshift Serverless VPC endpoint.</p>
 * @public
 */
export interface EndpointAccess {
  /**
   * <p>The name of the VPC endpoint.</p>
   * @public
   */
  endpointName?: string | undefined;

  /**
   * <p>The status of the VPC endpoint.</p>
   * @public
   */
  endpointStatus?: string | undefined;

  /**
   * <p>The name of the workgroup associated with the endpoint.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The time that the endpoint was created.</p>
   * @public
   */
  endpointCreateTime?: Date | undefined;

  /**
   * <p>The port number on which Amazon Redshift Serverless accepts incoming connections.</p>
   * @public
   */
  port?: number | undefined;

  /**
   * <p>The DNS address of the endpoint.</p>
   * @public
   */
  address?: string | undefined;

  /**
   * <p>The unique identifier of subnets where Amazon Redshift Serverless choose to deploy the VPC endpoint.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>The security groups associated with the endpoint.</p>
   * @public
   */
  vpcSecurityGroups?: VpcSecurityGroupMembership[] | undefined;

  /**
   * <p>The connection endpoint for connecting to Amazon Redshift Serverless.</p>
   * @public
   */
  vpcEndpoint?: VpcEndpoint | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the VPC endpoint.</p>
   * @public
   */
  endpointArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateEndpointAccessResponse {
  /**
   * <p>The created VPC endpoint.</p>
   * @public
   */
  endpoint?: EndpointAccess | undefined;
}

/**
 * <p>The identity federation setting for a namespace, which controls how a TIP for IAM federated user's login is handled, and whether it is inherited from the account.</p>
 * @public
 */
export interface IdentityFederationSetting {
  /**
   * <p>The identity federation mode for the namespace, which determines how a TIP for IAM federated user's login is handled.</p> <p>Valid values are:</p> <ul> <li> <p> <code>DEFAULT</code> – Preserves existing IAM role-based access and records the IAM federated user's subject in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_STL_CONNECTION_LOG.html">STL_CONNECTION_LOG</a>. If the IAM role has no database user, the federated user logs in as the database user with the same name, which is created if it doesn't exist. The login fails if that database user exists but is not enabled for federation. Does not associate IdP groups with database roles.</p> </li> <li> <p> <code>FEDERATED</code> – Logs the IAM federated user in as the database user with the same name, or creates that user if none exists. Does not associate IdP groups with database roles.</p> </li> <li> <p> <code>FEDERATED_WITH_GROUPS</code> – Everything in <code>FEDERATED</code>. In addition, associates each IdP group with the existing database role with the same name. Associates a group with a system-defined role only if the system roles federation setting allows it.</p> </li> </ul>
   * @public
   */
  mode?: IdentityFederationMode | undefined;

  /**
   * <p>Whether the identity federation mode is inherited from the account. If <code>false</code>, the account-level mode is overridden for this namespace.</p>
   * @public
   */
  inherited?: boolean | undefined;
}

/**
 * <p>The system roles federation setting for a namespace, which controls the Amazon Redshift system-defined roles that an identity provider (IdP) group can grant to a TIP for IAM federated user with groups, and whether it is inherited from the account.</p>
 * @public
 */
export interface SystemRolesFederationSetting {
  /**
   * <p>The Amazon Redshift system-defined roles that an IdP group can grant to a TIP for IAM federated user with groups. An empty list means no system-defined roles. For the available roles, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_roles-default.html">System-defined roles</a> in the Amazon Redshift Database Developer Guide.</p>
   * @public
   */
  roles?: string[] | undefined;

  /**
   * <p>Whether the system roles federation setting is inherited from the account. If <code>false</code>, the account-level setting is overridden for this namespace.</p>
   * @public
   */
  inherited?: boolean | undefined;
}

/**
 * <p>The identity configuration of a namespace.</p>
 * @public
 */
export interface IdentityConfiguration {
  /**
   * <p>The identity federation setting for the namespace, which controls how a TIP for IAM federated user's login is handled.</p>
   * @public
   */
  identityFederation?: IdentityFederationSetting | undefined;

  /**
   * <p>The system roles federation setting for the namespace, which controls the Amazon Redshift system-defined roles that an identity provider (IdP) group can grant.</p>
   * @public
   */
  systemRolesFederation?: SystemRolesFederationSetting | undefined;
}

/**
 * @public
 */
export interface CreateNamespaceRequest {
  /**
   * <p>The name of the namespace.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The username of the administrator for the first database created in the namespace.</p>
   * @public
   */
  adminUsername?: string | undefined;

  /**
   * <p>The password of the administrator for the first database created in the namespace.</p> <p>You can't use <code>adminUserPassword</code> if <code>manageAdminPassword</code> is true. </p>
   * @public
   */
  adminUserPassword?: string | undefined;

  /**
   * <p>The name of the first database created in the namespace.</p>
   * @public
   */
  dbName?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services Key Management Service key used to encrypt your data.</p>
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to set as a default in the namespace.</p>
   * @public
   */
  defaultIamRoleArn?: string | undefined;

  /**
   * <p>A list of IAM roles to associate with the namespace.</p>
   * @public
   */
  iamRoles?: string[] | undefined;

  /**
   * <p>The types of logs the namespace can export. Available export types are <code>userlog</code>, <code>connectionlog</code>, and <code>useractivitylog</code>.</p>
   * @public
   */
  logExports?: LogExport[] | undefined;

  /**
   * <p>A list of tag instances.</p>
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * <p>If <code>true</code>, Amazon Redshift uses Secrets Manager to manage the namespace's admin credentials. You can't use <code>adminUserPassword</code> if <code>manageAdminPassword</code> is true. If <code>manageAdminPassword</code> is false or not set, Amazon Redshift uses <code>adminUserPassword</code> for the admin user account's password. </p>
   * @public
   */
  manageAdminPassword?: boolean | undefined;

  /**
   * <p>The ID of the Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret. You can only use this parameter if <code>manageAdminPassword</code> is true.</p>
   * @public
   */
  adminPasswordSecretKmsKeyId?: string | undefined;

  /**
   * <p>The ARN for the Redshift application that integrates with IAM Identity Center.</p>
   * @public
   */
  redshiftIdcApplicationArn?: string | undefined;

  /**
   * <p>The identity configuration for the namespace.</p>
   * @public
   */
  identityConfiguration?: IdentityConfiguration | undefined;
}

/**
 * <p>Describes the state of Amazon S3 Tables system-table log publishing for a namespace.</p>
 * @public
 */
export interface S3TablePublishStatus {
  /**
   * <p>The system tables currently being published.</p>
   * @public
   */
  s3Tables?: string[] | undefined;

  /**
   * <p>The identifier of the namespace in the S3 table bucket that holds the published tables.</p>
   * @public
   */
  s3TableNamespace?: string | undefined;

  /**
   * <p>The scope currently in effect. Values are <code>namespace</code> or <code>account</code>.</p>
   * @public
   */
  s3TableGranularity?: S3TableGranularity | undefined;

  /**
   * <p> <code>true</code> when the namespace is enrolled in every current and future system table rather than an explicit list of tables.</p>
   * @public
   */
  enabledAll?: boolean | undefined;

  /**
   * <p>A map of system table name to the time that table last received data, as an ISO-8601 timestamp. A table that has not yet been ingested is absent from the map. Use it to judge data freshness.</p>
   * @public
   */
  lastIngestionTimes?: Record<string, string> | undefined;
}

/**
 * <p>A collection of database objects and users.</p>
 * @public
 */
export interface Namespace {
  /**
   * <p>The Amazon Resource Name (ARN) associated with a namespace.</p>
   * @public
   */
  namespaceArn?: string | undefined;

  /**
   * <p>The unique identifier of a namespace.</p>
   * @public
   */
  namespaceId?: string | undefined;

  /**
   * <p>The name of the namespace. Must be between 3-64 alphanumeric characters in lowercase, and it cannot be a reserved word. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The username of the administrator for the first database created in the namespace.</p>
   * @public
   */
  adminUsername?: string | undefined;

  /**
   * <p>The name of the first database created in the namespace.</p>
   * @public
   */
  dbName?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services Key Management Service key used to encrypt your data.</p>
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to set as a default in the namespace.</p>
   * @public
   */
  defaultIamRoleArn?: string | undefined;

  /**
   * <p>A list of IAM roles to associate with the namespace.</p>
   * @public
   */
  iamRoles?: string[] | undefined;

  /**
   * <p>The types of logs the namespace can export. Available export types are User log, Connection log, and User activity log.</p>
   * @public
   */
  logExports?: LogExport[] | undefined;

  /**
   * <p>The status of the namespace.</p>
   * @public
   */
  status?: NamespaceStatus | undefined;

  /**
   * <p>The date of when the namespace was created.</p>
   * @public
   */
  creationDate?: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the namespace's admin user credentials secret.</p>
   * @public
   */
  adminPasswordSecretArn?: string | undefined;

  /**
   * <p>The ID of the Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret.</p>
   * @public
   */
  adminPasswordSecretKmsKeyId?: string | undefined;

  /**
   * <p>The status of the lakehouse registration for the namespace. Indicates whether the namespace is successfully registered with Amazon Redshift federated permissions.</p>
   * @public
   */
  lakehouseRegistrationStatus?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Glue Data Catalog associated with the namespace enabled with Amazon Redshift federated permissions.</p>
   * @public
   */
  catalogArn?: string | undefined;

  /**
   * <p>The current Amazon S3 Tables log-publishing status for the namespace. Not returned when S3 Tables publishing has never been configured for the namespace.</p>
   * @public
   */
  s3TablePublishStatus?: S3TablePublishStatus | undefined;

  /**
   * <p>The identity configuration of the namespace.</p>
   * @public
   */
  identityConfiguration?: IdentityConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateNamespaceResponse {
  /**
   * <p>The created namespace object.</p>
   * @public
   */
  namespace?: Namespace | undefined;
}

/**
 * @public
 */
export interface CreateReservationRequest {
  /**
   * <p>The number of Redshift Processing Units (RPUs) to reserve.</p>
   * @public
   */
  capacity: number | undefined;

  /**
   * <p>The ID of the offering associated with the reservation. The offering determines the payment schedule for the reservation.</p>
   * @public
   */
  offeringId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. This token must be a valid UUIDv4 value. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"> Making retries safe with idempotent APIs </a>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>The class of offering for the reservation. The offering class determines the payment schedule for the reservation.</p>
 * @public
 */
export interface ReservationOffering {
  /**
   * <p>The offering identifier.</p>
   * @public
   */
  offeringId?: string | undefined;

  /**
   * <p>The duration, in seconds, for which the reservation reserves the RPUs.</p>
   * @public
   */
  duration?: number | undefined;

  /**
   * <p>The up-front price you are charged for the reservation.</p>
   * @public
   */
  upfrontCharge?: number | undefined;

  /**
   * <p>The rate you are charged for each hour the reservation is active.</p>
   * @public
   */
  hourlyCharge?: number | undefined;

  /**
   * <p>The currency code for the offering.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>Determines the payment schedule for the reservation.</p>
   * @public
   */
  offeringType?: OfferingType | undefined;
}

/**
 * <p>Represents an Amazon Redshift Serverless reservation, which gives you the option to commit to a specified number of Redshift Processing Units (RPUs) for a year at a discount from Serverless on-demand (OD) rates.</p>
 * @public
 */
export interface Reservation {
  /**
   * <p>The identifier that uniquely identifies the serverless reservation.</p>
   * @public
   */
  reservationId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that uniquely identifies the serverless reservation.</p>
   * @public
   */
  reservationArn?: string | undefined;

  /**
   * <p>The start date for the serverless reservation. This is the date you created the reservation.</p>
   * @public
   */
  startDate?: Date | undefined;

  /**
   * <p>The end date for the serverless reservation. This date is one year after the start date that you specify.</p>
   * @public
   */
  endDate?: Date | undefined;

  /**
   * <p>The number of Redshift Processing Units (RPUs) to reserve.</p>
   * @public
   */
  capacity?: number | undefined;

  /**
   * <p>The type of offering for the reservation. The offering class determines the payment schedule for the reservation.</p>
   * @public
   */
  offering?: ReservationOffering | undefined;

  /**
   * <p>The status of the reservation. Possible values include the following:</p> <ul> <li> <p> <code>payment-pending</code> </p> </li> <li> <p> <code>active</code> </p> </li> <li> <p> <code>payment-failed</code> </p> </li> <li> <p> <code>retired</code> </p> </li> </ul>
   * @public
   */
  status?: string | undefined;
}

/**
 * @public
 */
export interface CreateReservationResponse {
  /**
   * <p>The reservation object that the <code>CreateReservation</code> action created.</p>
   * @public
   */
  reservation?: Reservation | undefined;
}

/**
 * <p>An IAM role or IAM user, identified by its ARN.</p>
 * @public
 */
export interface IamPrincipalInput {
  /**
   * <p>The ARN of the IAM role or IAM user. The principal must be in the same account as the caller.</p>
   * @public
   */
  arn: string | undefined;
}

/**
 * <p>An identity principal to associate with or remove from a role type. Only IAM principals are supported.</p>
 * @public
 */
export type PrincipalInput =
  | PrincipalInput.IamMember
  | PrincipalInput.$UnknownMember;

/**
 * @public
 */
export namespace PrincipalInput {
  /**
   * <p>An IAM role or IAM user.</p>
   * @public
   */
  export interface IamMember {
    iam: IamPrincipalInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    iam?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    iam: (value: IamPrincipalInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateRoleAssociationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the default endpoint. Only <code>express-default</code> is supported, and it must be in the same Amazon Web Services account as the caller. The ARN format is <code>arn:aws-partition:redshift-serverless:region:account-id:workgroup/express/express-default</code>, for example <code>arn:aws:redshift-serverless:us-east-1:111122223333:workgroup/express/express-default</code>.</p>
   * @public
   */
  targetArn: string | undefined;

  /**
   * <p>The case-sensitive system-defined role to associate the principal with. Valid values are <code>sys:superuser</code>, <code>sys:operator</code>, <code>sys:dba</code>, <code>sys:secadmin</code>, and <code>sys:monitor</code>. On the express configuration, <code>sys:operator</code>, <code>sys:dba</code>, and <code>sys:superuser</code> give the same permissions.</p>
   * @public
   */
  roleType: string | undefined;

  /**
   * <p>The IAM role or IAM user to associate with the role type, specified by its ARN. The principal must exist and must be in the same Amazon Web Services account as the caller.</p>
   * @public
   */
  principal: PrincipalInput | undefined;
}

/**
 * <p>An IAM role or IAM user in a role association.</p>
 * @public
 */
export interface IamPrincipalOutput {
  /**
   * <p>The ARN of the IAM role or IAM user.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The unique ID that IAM assigned to the principal. Amazon Redshift looks up this ID from the principal ARN when it creates the association. Role IDs begin with <code>AROA</code>, and user IDs begin with <code>AIDA</code>. The association is tied to this ID. A deleted and recreated IAM principal with the same ARN doesn't inherit the previous principal's association. The response omits this field when an idempotent <code>DeleteRoleAssociation</code> request finds no existing association.</p>
   * @public
   */
  resolvedUniqueId?: string | undefined;
}

/**
 * <p>An identity principal returned in a role association.</p>
 * @public
 */
export type PrincipalOutput =
  | PrincipalOutput.IamMember
  | PrincipalOutput.$UnknownMember;

/**
 * @public
 */
export namespace PrincipalOutput {
  /**
   * <p>An IAM role or IAM user.</p>
   * @public
   */
  export interface IamMember {
    iam: IamPrincipalOutput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    iam?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    iam: (value: IamPrincipalOutput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateRoleAssociationResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the default endpoint.</p>
   * @public
   */
  targetArn?: string | undefined;

  /**
   * <p>The system-defined role the principal is associated with.</p>
   * @public
   */
  roleType?: string | undefined;

  /**
   * <p>The associated principal, including its resolved unique ID.</p>
   * @public
   */
  principal?: PrincipalOutput | undefined;
}

/**
 * <p>The schedule of when Amazon Redshift Serverless should run the scheduled action.</p>
 * @public
 */
export type Schedule =
  | Schedule.AtMember
  | Schedule.CronMember
  | Schedule.$UnknownMember;

/**
 * @public
 */
export namespace Schedule {
  /**
   * <p>The timestamp of when Amazon Redshift Serverless should run the scheduled action. Timestamp is in UTC. Format of at expression is <code>yyyy-mm-ddThh:mm:ss</code>. For example, <code>2016-03-04T17:27:00</code>.</p>
   * @public
   */
  export interface AtMember {
    at: Date;
    cron?: never;
    $unknown?: never;
  }

  /**
   * <p>The cron expression to use to schedule a recurring scheduled action. Schedule invocations must be separated by at least one hour. Times are in UTC.</p> <p>Format of cron expressions is <code>(Minutes Hours Day-of-month Month Day-of-week Year)</code>. For example, <code>"(0 10 ? * MON *)"</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p>
   * @public
   */
  export interface CronMember {
    at?: never;
    cron: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    at?: never;
    cron?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    at: (value: Date) => T;
    cron: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The parameters that you can use to configure a <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_CreateScheduledAction.html">scheduled action</a> to create a snapshot. For more information about creating a scheduled action, see <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_CreateScheduledAction.html">CreateScheduledAction</a>.</p>
 * @public
 */
export interface CreateSnapshotScheduleActionParameters {
  /**
   * <p>The name of the namespace for which you want to configure a scheduled action to create a snapshot.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>A string prefix that is attached to the name of the snapshot created by the scheduled action. The final name of the snapshot is the string prefix appended by the date and time of when the snapshot was created.</p>
   * @public
   */
  snapshotNamePrefix: string | undefined;

  /**
   * <p>The retention period of the snapshot created by the scheduled action.</p>
   * @public
   */
  retentionPeriod?: number | undefined;

  /**
   * <p>An array of <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_Tag.html">Tag objects</a> to associate with the snapshot.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * <p>A JSON format string of the Amazon Redshift Serverless API operation with input parameters. The following is an example of a target action.</p> <p> <code>"\{"CreateSnapshot": \{"NamespaceName": "sampleNamespace","SnapshotName": "sampleSnapshot", "retentionPeriod": "1"\}\}"</code> </p>
 * @public
 */
export type TargetAction =
  | TargetAction.CreateSnapshotMember
  | TargetAction.$UnknownMember;

/**
 * @public
 */
export namespace TargetAction {
  /**
   * <p>The parameters that you can use to configure a <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_CreateScheduledAction.html">scheduled action</a> to create a snapshot. For more information about creating a scheduled action, see <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_CreateScheduledAction.html">CreateScheduledAction</a>.</p>
   * @public
   */
  export interface CreateSnapshotMember {
    createSnapshot: CreateSnapshotScheduleActionParameters;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    createSnapshot?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    createSnapshot: (value: CreateSnapshotScheduleActionParameters) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateScheduledActionRequest {
  /**
   * <p>The name of the scheduled action.</p>
   * @public
   */
  scheduledActionName: string | undefined;

  /**
   * <p>A JSON format string of the Amazon Redshift Serverless API operation with input parameters. The following is an example of a target action.</p> <p> <code>"\{"CreateSnapshot": \{"NamespaceName": "sampleNamespace","SnapshotName": "sampleSnapshot", "retentionPeriod": "1"\}\}"</code> </p>
   * @public
   */
  targetAction: TargetAction | undefined;

  /**
   * <p>The schedule for a one-time (at timestamp format) or recurring (cron format) scheduled action. Schedule invocations must be separated by at least one hour. Times are in UTC.</p> <ul> <li> <p>Format of at timestamp is <code>yyyy-mm-ddThh:mm:ss</code>. For example, <code>2016-03-04T17:27:00</code>.</p> </li> <li> <p>Format of cron expression is <code>(Minutes Hours Day-of-month Month Day-of-week Year)</code>. For example, <code>"(0 10 ? * MON *)"</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p> </li> </ul>
   * @public
   */
  schedule: Schedule | undefined;

  /**
   * <p>The ARN of the IAM role to assume to run the scheduled action. This IAM role must have permission to run the Amazon Redshift Serverless API operation in the scheduled action. This IAM role must allow the Amazon Redshift scheduler to schedule creating snapshots. (Principal scheduler.redshift.amazonaws.com) to assume permissions on your behalf. For more information about the IAM role to use with the Amazon Redshift scheduler, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using Identity-Based Policies for Amazon Redshift</a> in the Amazon Redshift Management Guide</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The name of the namespace for which to create a scheduled action.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>Indicates whether the schedule is enabled. If false, the scheduled action does not trigger. For more information about <code>state</code> of the scheduled action, see <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_ScheduledAction.html">ScheduledAction</a>.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>The description of the scheduled action.</p>
   * @public
   */
  scheduledActionDescription?: string | undefined;

  /**
   * <p>The start time in UTC when the schedule is active. Before this time, the scheduled action does not trigger.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The end time in UTC when the schedule is no longer active. After this time, the scheduled action does not trigger.</p>
   * @public
   */
  endTime?: Date | undefined;
}

/**
 * <p>The returned scheduled action object.</p>
 * @public
 */
export interface ScheduledActionResponse {
  /**
   * <p>The name of the scheduled action.</p>
   * @public
   */
  scheduledActionName?: string | undefined;

  /**
   * <p>The schedule for a one-time (at timestamp format) or recurring (cron format) scheduled action. Schedule invocations must be separated by at least one hour. Times are in UTC.</p> <ul> <li> <p>Format of at timestamp is <code>yyyy-mm-ddThh:mm:ss</code>. For example, <code>2016-03-04T17:27:00</code>.</p> </li> <li> <p>Format of cron expression is <code>(Minutes Hours Day-of-month Month Day-of-week Year)</code>. For example, <code>"(0 10 ? * MON *)"</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p> </li> </ul>
   * @public
   */
  schedule?: Schedule | undefined;

  /**
   * <p>The description of the scheduled action.</p>
   * @public
   */
  scheduledActionDescription?: string | undefined;

  /**
   * <p>An array of timestamps of when the next scheduled actions will trigger.</p>
   * @public
   */
  nextInvocations?: Date[] | undefined;

  /**
   * <p>The ARN of the IAM role to assume to run the scheduled action. This IAM role must have permission to run the Amazon Redshift Serverless API operation in the scheduled action. This IAM role must allow the Amazon Redshift scheduler to schedule creating snapshots. (Principal scheduler.redshift.amazonaws.com) to assume permissions on your behalf. For more information about the IAM role to use with the Amazon Redshift scheduler, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using Identity-Based Policies for Amazon Redshift</a> in the Amazon Redshift Management Guide</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The state of the scheduled action.</p>
   * @public
   */
  state?: State | undefined;

  /**
   * <p>The start time in UTC when the schedule is active. Before this time, the scheduled action does not trigger.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The end time of </p>
   * @public
   */
  endTime?: Date | undefined;

  /**
   * <p>A JSON format string of the Amazon Redshift Serverless API operation with input parameters. The following is an example of a target action.</p> <p> <code>"\{"CreateSnapshot": \{"NamespaceName": "sampleNamespace","SnapshotName": "sampleSnapshot", "retentionPeriod": "1"\}\}"</code> </p>
   * @public
   */
  targetAction?: TargetAction | undefined;

  /**
   * <p>The end time in UTC when the schedule is no longer active. After this time, the scheduled action does not trigger.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The uuid of the scheduled action.</p>
   * @public
   */
  scheduledActionUuid?: string | undefined;
}

/**
 * @public
 */
export interface CreateScheduledActionResponse {
  /**
   * <p>The returned <code>ScheduledAction</code> object that describes the properties of a scheduled action.</p>
   * @public
   */
  scheduledAction?: ScheduledActionResponse | undefined;
}

/**
 * @public
 */
export interface CreateSnapshotRequest {
  /**
   * <p>The namespace to create a snapshot for.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The name of the snapshot.</p>
   * @public
   */
  snapshotName: string | undefined;

  /**
   * <p>How long to retain the created snapshot.</p>
   * @public
   */
  retentionPeriod?: number | undefined;

  /**
   * <p>An array of <a href="https://docs.aws.amazon.com/redshift-serverless/latest/APIReference/API_Tag.html">Tag objects</a> to associate with the snapshot.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateSnapshotResponse {
  /**
   * <p>The created snapshot object.</p>
   * @public
   */
  snapshot?: Snapshot | undefined;
}

/**
 * @public
 */
export interface CreateSnapshotCopyConfigurationRequest {
  /**
   * <p>The name of the namespace to copy snapshots from.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The destination Amazon Web Services Region that you want to copy snapshots to.</p>
   * @public
   */
  destinationRegion: string | undefined;

  /**
   * <p>The retention period of the snapshots that you copy to the destination Amazon Web Services Region.</p>
   * @public
   */
  snapshotRetentionPeriod?: number | undefined;

  /**
   * <p>The KMS key to use to encrypt your snapshots in the destination Amazon Web Services Region.</p>
   * @public
   */
  destinationKmsKeyId?: string | undefined;
}

/**
 * <p>The object that you configure to copy snapshots from one namespace to a namespace in another Amazon Web Services Region.</p>
 * @public
 */
export interface SnapshotCopyConfiguration {
  /**
   * <p>The ID of the snapshot copy configuration object.</p>
   * @public
   */
  snapshotCopyConfigurationId?: string | undefined;

  /**
   * <p>The ARN of the snapshot copy configuration object.</p>
   * @public
   */
  snapshotCopyConfigurationArn?: string | undefined;

  /**
   * <p>The name of the namespace to copy snapshots from in the source Amazon Web Services Region.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The destination Amazon Web Services Region to copy snapshots to.</p>
   * @public
   */
  destinationRegion?: string | undefined;

  /**
   * <p>The retention period of snapshots that are copied to the destination Amazon Web Services Region.</p>
   * @public
   */
  snapshotRetentionPeriod?: number | undefined;

  /**
   * <p>The ID of the KMS key to use to encrypt your snapshots in the destination Amazon Web Services Region.</p>
   * @public
   */
  destinationKmsKeyId?: string | undefined;
}

/**
 * @public
 */
export interface CreateSnapshotCopyConfigurationResponse {
  /**
   * <p>The snapshot copy configuration object that is returned.</p>
   * @public
   */
  snapshotCopyConfiguration: SnapshotCopyConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateUsageLimitRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Redshift Serverless resource to create the usage limit for.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The type of Amazon Redshift Serverless usage to create a usage limit for.</p>
   * @public
   */
  usageType: UsageLimitUsageType | undefined;

  /**
   * <p>The limit amount. If time-based, this amount is in Redshift Processing Units (RPU) consumed per hour. If data-based, this amount is in terabytes (TB) of data transferred between Regions in cross-account sharing. The value must be a positive number.</p>
   * @public
   */
  amount: number | undefined;

  /**
   * <p>The time period that the amount applies to. A weekly period begins on Sunday. The default is monthly.</p>
   * @public
   */
  period?: UsageLimitPeriod | undefined;

  /**
   * <p>The action that Amazon Redshift Serverless takes when the limit is reached. The default is log.</p>
   * @public
   */
  breachAction?: UsageLimitBreachAction | undefined;
}

/**
 * <p>The usage limit object.</p>
 * @public
 */
export interface UsageLimit {
  /**
   * <p>The identifier of the usage limit.</p>
   * @public
   */
  usageLimitId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the resource associated with the usage limit.</p>
   * @public
   */
  usageLimitArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that identifies the Amazon Redshift Serverless resource.</p>
   * @public
   */
  resourceArn?: string | undefined;

  /**
   * <p>The Amazon Redshift Serverless feature to limit.</p>
   * @public
   */
  usageType?: UsageLimitUsageType | undefined;

  /**
   * <p>The limit amount. If time-based, this amount is in RPUs consumed per hour. If data-based, this amount is in terabytes (TB). The value must be a positive number.</p>
   * @public
   */
  amount?: number | undefined;

  /**
   * <p>The time period that the amount applies to. A weekly period begins on Sunday. The default is monthly.</p>
   * @public
   */
  period?: UsageLimitPeriod | undefined;

  /**
   * <p>The action that Amazon Redshift Serverless takes when the limit is reached.</p>
   * @public
   */
  breachAction?: UsageLimitBreachAction | undefined;
}

/**
 * @public
 */
export interface CreateUsageLimitResponse {
  /**
   * <p>The returned usage limit object.</p>
   * @public
   */
  usageLimit?: UsageLimit | undefined;
}

/**
 * <p>An object that represents the price performance target settings for the workgroup.</p>
 * @public
 */
export interface PerformanceTarget {
  /**
   * <p>Whether the price performance target is enabled for the workgroup.</p>
   * @public
   */
  status?: PerformanceTargetStatus | undefined;

  /**
   * <p>The target price performance level for the workgroup. Valid values include 1, 25, 50, 75, and 100. These correspond to the price performance levels LOW_COST, ECONOMICAL, BALANCED, RESOURCEFUL, and HIGH_PERFORMANCE.</p>
   * @public
   */
  level?: number | undefined;
}

/**
 * @public
 */
export interface CreateWorkgroupRequest {
  /**
   * <p>The name of the created workgroup.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The name of the namespace to associate with the workgroup.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The base data warehouse capacity of the workgroup in Redshift Processing Units (RPUs).</p>
   * @public
   */
  baseCapacity?: number | undefined;

  /**
   * <p>The value that specifies whether to turn on enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC instead of over the internet.</p>
   * @public
   */
  enhancedVpcRouting?: boolean | undefined;

  /**
   * <p>An array of parameters to set for advanced control over a database. The options are <code>auto_mv</code>, <code>datestyle</code>, <code>enable_case_sensitive_identifier</code>, <code>enable_large_strings_opt_in</code>, <code>enable_user_activity_logging</code>, <code>query_group</code>, <code>search_path</code>, <code>require_ssl</code>, <code>use_fips_ssl</code>, and either <code>wlm_json_configuration</code> or query monitoring metrics that let you define performance boundaries. You can either specify individual query monitoring metrics (such as <code>max_scan_row_count</code>, <code>max_query_execution_time</code>) or use <code>wlm_json_configuration</code> to define query queues with rules, but not both. If you're using <code>wlm_json_configuration</code>, the maximum size of <code>parameterValue</code> is 8000 characters. For more information about query monitoring rules and available metrics, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html#cm-c-wlm-query-monitoring-metrics-serverless"> Query monitoring metrics for Amazon Redshift Serverless</a>.</p>
   * @public
   */
  configParameters?: ConfigParameter[] | undefined;

  /**
   * <p>An array of security group IDs to associate with the workgroup.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>An array of VPC subnet IDs to associate with the workgroup.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>A value that specifies whether the workgroup can be accessed from a public network.</p>
   * @public
   */
  publiclyAccessible?: boolean | undefined;

  /**
   * <p>A array of tag instances.</p>
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * <p>The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.</p>
   * @public
   */
  port?: number | undefined;

  /**
   * <p>The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries. The max capacity is specified in RPUs.</p>
   * @public
   */
  maxCapacity?: number | undefined;

  /**
   * <p>An object that represents the price performance target settings for the workgroup.</p>
   * @public
   */
  pricePerformanceTarget?: PerformanceTarget | undefined;

  /**
   * <p>The IP address type that the workgroup supports. Possible values are <code>ipv4</code> and <code>dualstack</code>.</p>
   * @public
   */
  ipAddressType?: string | undefined;

  /**
   * <p>An optional parameter for the name of the track for the workgroup. If you don't provide a track name, the workgroup is assigned to the <code>current</code> track.</p>
   * @public
   */
  trackName?: string | undefined;

  /**
   * <p>If <code>true</code>, allocates additional compute resources for running automatic optimization operations.</p> <p>Default: false</p>
   * @public
   */
  extraComputeForAutomaticOptimization?: boolean | undefined;
}

/**
 * <p>The VPC endpoint object.</p>
 * @public
 */
export interface Endpoint {
  /**
   * <p>The DNS address of the VPC endpoint.</p>
   * @public
   */
  address?: string | undefined;

  /**
   * <p>The port that Amazon Redshift Serverless listens on.</p>
   * @public
   */
  port?: number | undefined;

  /**
   * <p>An array of <code>VpcEndpoint</code> objects.</p>
   * @public
   */
  vpcEndpoints?: VpcEndpoint[] | undefined;
}

/**
 * <p>The collection of computing resources from which an endpoint is created.</p>
 * @public
 */
export interface Workgroup {
  /**
   * <p>The unique identifier of the workgroup.</p>
   * @public
   */
  workgroupId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that links to the workgroup.</p>
   * @public
   */
  workgroupArn?: string | undefined;

  /**
   * <p>The name of the workgroup.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The namespace the workgroup is associated with.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The base data warehouse capacity of the workgroup in Redshift Processing Units (RPUs).</p>
   * @public
   */
  baseCapacity?: number | undefined;

  /**
   * <p>The value that specifies whether to enable enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC.</p>
   * @public
   */
  enhancedVpcRouting?: boolean | undefined;

  /**
   * <p>An array of parameters to set for advanced control over a database. The options are <code>auto_mv</code>, <code>datestyle</code>, <code>enable_case_sensitive_identifier</code>, <code>enable_large_strings_opt_in</code>, <code>enable_user_activity_logging</code>, <code>query_group</code>, <code>search_path</code>, <code>require_ssl</code>, <code>use_fips_ssl</code>, and either <code>wlm_json_configuration</code> or query monitoring metrics that let you define performance boundaries. You can either specify individual query monitoring metrics (such as <code>max_scan_row_count</code>, <code>max_query_execution_time</code>) or use <code>wlm_json_configuration</code> to define query queues with rules, but not both. If you're using <code>wlm_json_configuration</code>, the maximum size of <code>parameterValue</code> is 8000 characters. For more information about query monitoring rules and available metrics, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html#cm-c-wlm-query-monitoring-metrics-serverless"> Query monitoring metrics for Amazon Redshift Serverless</a>.</p>
   * @public
   */
  configParameters?: ConfigParameter[] | undefined;

  /**
   * <p>An array of security group IDs to associate with the workgroup.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>An array of subnet IDs the workgroup is associated with.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>The status of the workgroup.</p>
   * @public
   */
  status?: WorkgroupStatus | undefined;

  /**
   * <p>The endpoint that is created from the workgroup.</p>
   * @public
   */
  endpoint?: Endpoint | undefined;

  /**
   * <p>A value that specifies whether the workgroup can be accessible from a public network.</p>
   * @public
   */
  publiclyAccessible?: boolean | undefined;

  /**
   * <p>The creation date of the workgroup.</p>
   * @public
   */
  creationDate?: Date | undefined;

  /**
   * <p>The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.</p>
   * @public
   */
  port?: number | undefined;

  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName?: string | undefined;

  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN).</p>
   * @public
   */
  customDomainCertificateArn?: string | undefined;

  /**
   * <p>The expiration time for the certificate.</p>
   * @public
   */
  customDomainCertificateExpiryTime?: Date | undefined;

  /**
   * <p>The Amazon Redshift Serverless version of your workgroup. For more information about Amazon Redshift Serverless versions, see<a href="https://docs.aws.amazon.com/redshift/latest/mgmt/cluster-versions.html">Cluster versions for Amazon Redshift</a>.</p>
   * @public
   */
  workgroupVersion?: string | undefined;

  /**
   * <p>The patch version of your Amazon Redshift Serverless workgroup. For more information about patch versions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/cluster-versions.html">Cluster versions for Amazon Redshift</a>.</p>
   * @public
   */
  patchVersion?: string | undefined;

  /**
   * <p>The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries. The max capacity is specified in RPUs.</p>
   * @public
   */
  maxCapacity?: number | undefined;

  /**
   * <p>A list of VPCs. Each entry is the unique identifier of a virtual private cloud with access to Amazon Redshift Serverless. If all of the VPCs for the grantee are allowed, it shows an asterisk.</p>
   * @public
   */
  crossAccountVpcs?: string[] | undefined;

  /**
   * <p>The IP address type that the workgroup supports. Possible values are <code>ipv4</code> and <code>dualstack</code>.</p>
   * @public
   */
  ipAddressType?: string | undefined;

  /**
   * <p>An object that represents the price performance target settings for the workgroup.</p>
   * @public
   */
  pricePerformanceTarget?: PerformanceTarget | undefined;

  /**
   * <p>The name of the track for the workgroup.</p>
   * @public
   */
  trackName?: string | undefined;

  /**
   * <p>The name for the track that you want to assign to the workgroup. When the track changes, the workgroup is switched to the latest workgroup release available for the track. At this point, the track name is applied.</p>
   * @public
   */
  pendingTrackName?: string | undefined;

  /**
   * <p>A boolean value that, if <code>true</code>, indicates that the workgroup allocates additional compute resources to run automatic optimization operations.</p> <p>Default: false</p>
   * @public
   */
  extraComputeForAutomaticOptimization?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateWorkgroupResponse {
  /**
   * <p>The created workgroup object.</p>
   * @public
   */
  workgroup?: Workgroup | undefined;
}

/**
 * @public
 */
export interface DeleteEndpointAccessRequest {
  /**
   * <p>The name of the VPC endpoint to delete.</p>
   * @public
   */
  endpointName: string | undefined;
}

/**
 * @public
 */
export interface DeleteEndpointAccessResponse {
  /**
   * <p>The deleted VPC endpoint.</p>
   * @public
   */
  endpoint?: EndpointAccess | undefined;
}

/**
 * @public
 */
export interface GetEndpointAccessRequest {
  /**
   * <p>The name of the VPC endpoint to return information for.</p>
   * @public
   */
  endpointName: string | undefined;
}

/**
 * @public
 */
export interface GetEndpointAccessResponse {
  /**
   * <p>The returned VPC endpoint.</p>
   * @public
   */
  endpoint?: EndpointAccess | undefined;
}

/**
 * @public
 */
export interface ListEndpointAccessRequest {
  /**
   * <p>If your initial <code>ListEndpointAccess</code> operation returns a <code>nextToken</code>, you can include the returned <code>nextToken</code> in following <code>ListEndpointAccess</code> operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The name of the workgroup associated with the VPC endpoint to return.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The unique identifier of the virtual private cloud with access to Amazon Redshift Serverless.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>The owner Amazon Web Services account for the Amazon Redshift Serverless workgroup.</p>
   * @public
   */
  ownerAccount?: string | undefined;
}

/**
 * @public
 */
export interface ListEndpointAccessResponse {
  /**
   * <p>When <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The returned VPC endpoints.</p>
   * @public
   */
  endpoints: EndpointAccess[] | undefined;
}

/**
 * @public
 */
export interface UpdateEndpointAccessRequest {
  /**
   * <p>The name of the VPC endpoint to update.</p>
   * @public
   */
  endpointName: string | undefined;

  /**
   * <p>The list of VPC security groups associated with the endpoint after the endpoint is modified.</p>
   * @public
   */
  vpcSecurityGroupIds?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateEndpointAccessResponse {
  /**
   * <p>The updated VPC endpoint.</p>
   * @public
   */
  endpoint?: EndpointAccess | undefined;
}

/**
 * @public
 */
export interface DeleteCustomDomainAssociationRequest {
  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName: string | undefined;
}

/**
 * @public
 */
export interface DeleteCustomDomainAssociationResponse {}

/**
 * @public
 */
export interface DeleteNamespaceRequest {
  /**
   * <p>The name of the namespace to delete.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The name of the snapshot to be created before the namespace is deleted.</p>
   * @public
   */
  finalSnapshotName?: string | undefined;

  /**
   * <p>How long to retain the final snapshot.</p>
   * @public
   */
  finalSnapshotRetentionPeriod?: number | undefined;
}

/**
 * @public
 */
export interface DeleteNamespaceResponse {
  /**
   * <p>The deleted namespace object.</p>
   * @public
   */
  namespace: Namespace | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the policy to delete.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyResponse {}

/**
 * @public
 */
export interface DeleteRoleAssociationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the default endpoint. Only <code>express-default</code> is supported, and it must be in the same Amazon Web Services account as the caller. The ARN format is <code>arn:aws-partition:redshift-serverless:region:account-id:workgroup/express/express-default</code>, for example <code>arn:aws:redshift-serverless:us-east-1:111122223333:workgroup/express/express-default</code>.</p>
   * @public
   */
  targetArn: string | undefined;

  /**
   * <p>The case-sensitive system-defined role to remove the principal from. Valid values are <code>sys:superuser</code>, <code>sys:operator</code>, <code>sys:dba</code>, <code>sys:secadmin</code>, and <code>sys:monitor</code>.</p>
   * @public
   */
  roleType: string | undefined;

  /**
   * <p>The IAM role or IAM user to remove from the role type. Specify the ARN used to create the association. The IAM principal doesn't need to exist when you delete the association.</p>
   * @public
   */
  principal: PrincipalInput | undefined;
}

/**
 * @public
 */
export interface DeleteRoleAssociationResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the default endpoint.</p>
   * @public
   */
  targetArn?: string | undefined;

  /**
   * <p>The system-defined role specified in the request.</p>
   * @public
   */
  roleType?: string | undefined;

  /**
   * <p>The principal from the request. If the request removed an existing association, the response includes its resolved unique ID. If no association existed, the response omits the resolved unique ID.</p>
   * @public
   */
  principal?: PrincipalOutput | undefined;
}

/**
 * @public
 */
export interface DeleteScheduledActionRequest {
  /**
   * <p>The name of the scheduled action to delete.</p>
   * @public
   */
  scheduledActionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteScheduledActionResponse {
  /**
   * <p>The deleted scheduled action object.</p>
   * @public
   */
  scheduledAction?: ScheduledActionResponse | undefined;
}

/**
 * @public
 */
export interface DeleteSnapshotRequest {
  /**
   * <p>The name of the snapshot to be deleted.</p>
   * @public
   */
  snapshotName: string | undefined;
}

/**
 * @public
 */
export interface DeleteSnapshotResponse {
  /**
   * <p>The deleted snapshot object.</p>
   * @public
   */
  snapshot?: Snapshot | undefined;
}

/**
 * @public
 */
export interface DeleteSnapshotCopyConfigurationRequest {
  /**
   * <p>The ID of the snapshot copy configuration to delete.</p>
   * @public
   */
  snapshotCopyConfigurationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSnapshotCopyConfigurationResponse {
  /**
   * <p>The deleted snapshot copy configuration object.</p>
   * @public
   */
  snapshotCopyConfiguration: SnapshotCopyConfiguration | undefined;
}

/**
 * @public
 */
export interface DeleteUsageLimitRequest {
  /**
   * <p>The unique identifier of the usage limit to delete.</p>
   * @public
   */
  usageLimitId: string | undefined;
}

/**
 * @public
 */
export interface DeleteUsageLimitResponse {
  /**
   * <p>The deleted usage limit object.</p>
   * @public
   */
  usageLimit?: UsageLimit | undefined;
}

/**
 * @public
 */
export interface DeleteWorkgroupRequest {
  /**
   * <p>The name of the workgroup to be deleted.</p>
   * @public
   */
  workgroupName: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkgroupResponse {
  /**
   * <p>The deleted workgroup object.</p>
   * @public
   */
  workgroup: Workgroup | undefined;
}

/**
 * <p>Describes the state of publishing system tables to Amazon S3 Tables for Amazon Redshift Serverless with express configuration.</p>
 * @public
 */
export interface ExpressS3TablePublishStatus {
  /**
   * <p>The system tables currently being published.</p>
   * @public
   */
  s3Tables?: string[] | undefined;

  /**
   * <p>The identifier of the namespace in the S3 table bucket that holds the published tables.</p>
   * @public
   */
  s3TableNamespace?: string | undefined;

  /**
   * <p>The scope currently in effect: <code>workgroup</code> (Amazon Redshift Serverless with express configuration) or <code>account</code> (the Amazon Web Services account).</p>
   * @public
   */
  s3TableGranularity?: ExpressS3TableGranularity | undefined;

  /**
   * <p> <code>true</code> when every current and future system table is published, rather than an explicit list of tables.</p>
   * @public
   */
  enabledAll?: boolean | undefined;

  /**
   * <p>A map of system table name to the time that table last received data, as an ISO-8601 timestamp. A table that hasn't been ingested yet is absent from the map. Use it to judge data freshness.</p>
   * @public
   */
  lastIngestionTimes?: Record<string, string> | undefined;
}

/**
 * <p>The current logging configuration of Amazon Redshift Serverless with express configuration.</p>
 * @public
 */
export interface LoggingConfigurationStatus {
  /**
   * <p>The types of logs exported to Amazon CloudWatch for Amazon Redshift Serverless with express configuration. An empty list means no logs are exported.</p>
   * @public
   */
  logExports?: LogExport[] | undefined;

  /**
   * <p>The current status of publishing system tables to Amazon S3 Tables. This field is present only when publishing to S3 Tables is configured. An <code>UpdateExpressConfiguration</code> response includes it only when the request enables publishing to S3 Tables. To read the status after any other update, call <code>GetExpressConfiguration</code>.</p>
   * @public
   */
  s3TablePublishStatus?: ExpressS3TablePublishStatus | undefined;
}

/**
 * <p>The configuration of Amazon Redshift Serverless with express configuration.</p>
 * @public
 */
export interface ExpressConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the default endpoint, in the form <code>arn:aws-partition:redshift-serverless:region:account-id:workgroup/express/express-default</code>.</p>
   * @public
   */
  workgroupArn?: string | undefined;

  /**
   * <p>The name of the default endpoint. The value is always <code>express-default</code>.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>An array of parameters that are set for Amazon Redshift Serverless with express configuration. The response includes default values for parameters that you haven't set. Query monitoring rule parameters such as <code>max_join_row_count</code> are not returned when they are not set or are set to <code>-1</code>. The exception is <code>max_query_execution_time</code>, which defaults to <code>14400</code>.</p>
   * @public
   */
  configParameters?: ConfigParameter[] | undefined;

  /**
   * <p>The maximum capacity that Amazon Redshift Serverless with express configuration uses to serve queries, in Redshift Processing Units (RPUs). The response omits this field when no maximum capacity is set. In that case, capacity scales up to 512 RPUs.</p>
   * @public
   */
  maxCapacity?: number | undefined;

  /**
   * <p>The service-managed regional endpoint that you run queries against, in the form <code>express-default.express.region.redshift-serverless.amazonaws.com</code>. The port is always <code>5439</code>.</p>
   * @public
   */
  endpoint?: Endpoint | undefined;

  /**
   * <p>The name of the database. The value is always <code>dev</code>.</p>
   * @public
   */
  dbName?: string | undefined;

  /**
   * <p>The logging configuration of Amazon Redshift Serverless with express configuration: the audit logs exported to Amazon CloudWatch and the status of publishing system tables to Amazon S3 Tables.</p>
   * @public
   */
  loggingConfiguration?: LoggingConfigurationStatus | undefined;
}

/**
 * @public
 */
export interface GetExpressConfigurationRequest {}

/**
 * @public
 */
export interface GetExpressConfigurationResponse {
  /**
   * <p>The configuration of Amazon Redshift Serverless with express configuration.</p>
   * @public
   */
  expressConfiguration: ExpressConfiguration | undefined;
}

/**
 * <p>Specifies a change to the logging configuration of Amazon Redshift Serverless with express configuration. <code>logDestinationType</code> selects the destination. When it is <code>s3table</code>, the S3 Tables members apply. Omit <code>logExports</code> in this case. When it is <code>cloudwatch</code> or omitted, <code>logExports</code> is required. Omit the S3 Tables members in this case.</p>
 * @public
 */
export interface LoggingConfiguration {
  /**
   * <p>The types of logs to export to Amazon CloudWatch. Available export types are <code>userlog</code>, <code>connectionlog</code>, and <code>useractivitylog</code>. Specify an empty list to stop exporting logs. Required when <code>logDestinationType</code> is <code>cloudwatch</code> or omitted. Can't be specified when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  logExports?: LogExport[] | undefined;

  /**
   * <p>The destination for the log data. Valid values:</p> <ul> <li> <p> <code>cloudwatch</code> - Exports audit logs to Amazon CloudWatch. This is the default.</p> </li> <li> <p> <code>s3table</code> - Publishes system tables to Amazon S3 Tables.</p> </li> </ul>
   * @public
   */
  logDestinationType?: LogDestinationType | undefined;

  /**
   * <p>Whether to enable or disable publishing system tables to Amazon S3 Tables. Valid values are <code>Enable</code> and <code>Disable</code>, and they are case-sensitive. When omitted, defaults to <code>Enable</code>. Valid only when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  s3TableAction?: S3TableAction | undefined;

  /**
   * <p>The system tables to publish (on enable) or to stop publishing (on disable). Each value is either a system table view name that begins with <code>sys_</code> or the keyword <code>all</code>, in lowercase. Omitting this field, passing an empty list, or including <code>all</code> each select every current and future system table. Each name must be 1-128 characters, and the list can contain up to 256 names. Valid only when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  s3TableNames?: string[] | undefined;

  /**
   * <p>The identifier of the Key Management Service key used to encrypt the published Amazon S3 Tables data. When omitted, the data is encrypted with SSE-S3 (Amazon S3 managed keys). Valid only when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  s3TableKmsKeyId?: string | undefined;

  /**
   * <p>The scope of the Amazon S3 Tables destination. Valid only when <code>logDestinationType</code> is <code>s3table</code>. Valid values are case-sensitive:</p> <ul> <li> <p> <code>workgroup</code> - Scopes the published tables to Amazon Redshift Serverless with express configuration. This is the default.</p> </li> <li> <p> <code>account</code> - Scopes the published tables to the Amazon Web Services account.</p> </li> </ul>
   * @public
   */
  s3TableGranularity?: ExpressS3TableGranularity | undefined;
}

/**
 * @public
 */
export interface UpdateExpressConfigurationRequest {
  /**
   * <p>An array of parameters to set for advanced control over a database. The update merges with the current parameters: a parameter that you leave out of the request keeps its current value. You can set the following parameters:</p> <ul> <li> <p> <code>datestyle</code>, <code>enable_case_sensitive_identifier</code>, <code>enable_large_strings_opt_in</code>, <code>enable_user_activity_logging</code>, <code>query_group</code>, <code>search_path</code>, and <code>use_fips_ssl</code>.</p> </li> <li> <p>Query monitoring rules. To remove a rule, set its value to <code>-1</code>. Setting <code>max_query_execution_time</code> to <code>-1</code> also removes its default limit. The rules and their valid ranges are as follows:</p> <ul> <li> <p> <code>max_io_skew</code> – 0–99</p> </li> <li> <p> <code>max_join_row_count</code> – 0–999,999,999,999,999</p> </li> <li> <p> <code>max_nested_loop_join_row_count</code> – 0–999,999,999,999,999</p> </li> <li> <p> <code>max_query_blocks_read</code> – 0–1,048,575 (1 MB blocks)</p> </li> <li> <p> <code>max_query_execution_time</code> – 0–86,399 seconds (default <code>14400</code>)</p> </li> <li> <p> <code>max_query_queue_time</code> – 0–86,399 seconds</p> </li> <li> <p> <code>max_query_temp_blocks_to_disk</code> – 0–319,815,679 (1 MB blocks)</p> </li> <li> <p> <code>max_return_row_count</code> – 0–999,999,999,999,999</p> </li> <li> <p> <code>max_scan_row_count</code> – 0–999,999,999,999,999</p> </li> </ul> </li> </ul> <p>The following parameters, which Amazon Redshift Serverless supports, aren't supported on the express configuration: <code>wlm_json_configuration</code>, <code>require_ssl</code>, <code>max_query_cpu_time</code>, <code>max_query_cpu_usage_percent</code>, and <code>max_cpu_skew</code>. TLS is always required.</p>
   * @public
   */
  configParameters?: ConfigParameter[] | undefined;

  /**
   * <p>The maximum capacity that Amazon Redshift Serverless with express configuration uses to serve queries, in Redshift Processing Units (RPUs). Valid values are 64–1024, in multiples of 8. To remove a previously set maximum capacity, specify <code>-1</code>. Without a maximum capacity, capacity scales up to 512 RPUs.</p>
   * @public
   */
  maxCapacity?: number | undefined;

  /**
   * <p>The logging configuration to update: either the audit logs exported to Amazon CloudWatch, or publishing system tables to Amazon S3 Tables. You can change only one of the two in a single request.</p>
   * @public
   */
  loggingConfiguration?: LoggingConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateExpressConfigurationResponse {
  /**
   * <p>The updated configuration of Amazon Redshift Serverless with express configuration.</p>
   * @public
   */
  expressConfiguration: ExpressConfiguration | undefined;
}

/**
 * @public
 */
export interface GetCredentialsRequest {
  /**
   * <p>The name of the database to get temporary authorization to log on to.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens.</p> </li> <li> <p>Must contain only uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ).</p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words </a> in the Amazon Redshift Database Developer Guide</p> </li> </ul>
   * @public
   */
  dbName?: string | undefined;

  /**
   * <p>The number of seconds until the returned temporary password expires. The minimum is 900 seconds, and the maximum is 3600 seconds.</p>
   * @public
   */
  durationSeconds?: number | undefined;

  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The custom domain name associated with the workgroup. The custom domain name or the workgroup name must be included in the request.</p>
   * @public
   */
  customDomainName?: string | undefined;
}

/**
 * @public
 */
export interface GetCredentialsResponse {
  /**
   * <p>A database user name that is authorized to log on to the database <code>DbName</code> using the password <code>DbPassword</code>. If the specified <code>DbUser</code> exists in the database, the new user name has the same database privileges as the the user named in <code>DbUser</code>. By default, the user is added to PUBLIC.</p>
   * @public
   */
  dbUser?: string | undefined;

  /**
   * <p>A temporary password that authorizes the user name returned by <code>DbUser</code> to log on to the database <code>DbName</code>.</p>
   * @public
   */
  dbPassword?: string | undefined;

  /**
   * <p>The date and time the password in <code>DbPassword</code> expires.</p>
   * @public
   */
  expiration?: Date | undefined;

  /**
   * <p>The date and time of when the <code>DbUser</code> and <code>DbPassword</code> authorization refreshes.</p>
   * @public
   */
  nextRefreshTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetCustomDomainAssociationRequest {
  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName: string | undefined;

  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName: string | undefined;
}

/**
 * @public
 */
export interface GetCustomDomainAssociationResponse {
  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName?: string | undefined;

  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN).</p>
   * @public
   */
  customDomainCertificateArn?: string | undefined;

  /**
   * <p>The expiration time for the certificate.</p>
   * @public
   */
  customDomainCertificateExpiryTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetIdentityCenterAuthTokenRequest {
  /**
   * <p>A list of workgroup names for which to generate the Identity Center authentication token.</p> <p>Constraints:</p> <ul> <li> <p>Must contain between 1 and 20 workgroup names.</p> </li> <li> <p>Each workgroup name must be a valid Amazon Redshift Serverless workgroup identifier.</p> </li> <li> <p>All specified workgroups must have Identity Center integration enabled.</p> </li> </ul>
   * @public
   */
  workgroupNames: string[] | undefined;
}

/**
 * @public
 */
export interface GetIdentityCenterAuthTokenResponse {
  /**
   * <p>The Identity Center authentication token that can be used to access data in the specified workgroups.</p> <p>This token contains the Identity Center identity information and is encrypted for secure transmission.</p>
   * @public
   */
  token?: string | undefined;

  /**
   * <p>The date and time when the Identity Center authentication token expires.</p> <p>After this time, a new token must be requested for continued access.</p>
   * @public
   */
  expirationTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetNamespaceRequest {
  /**
   * <p>The name of the namespace to retrieve information for.</p>
   * @public
   */
  namespaceName: string | undefined;
}

/**
 * @public
 */
export interface GetNamespaceResponse {
  /**
   * <p>The returned namespace object.</p>
   * @public
   */
  namespace: Namespace | undefined;
}

/**
 * @public
 */
export interface GetRecoveryPointRequest {
  /**
   * <p>The unique identifier of the recovery point to return information for.</p>
   * @public
   */
  recoveryPointId: string | undefined;
}

/**
 * <p>The automatically created recovery point of a namespace. Recovery points are created every 30 minutes and kept for 24 hours.</p>
 * @public
 */
export interface RecoveryPoint {
  /**
   * <p>The unique identifier of the recovery point.</p>
   * @public
   */
  recoveryPointId?: string | undefined;

  /**
   * <p>The time the recovery point is created.</p>
   * @public
   */
  recoveryPointCreateTime?: Date | undefined;

  /**
   * <p>The total size of the data in the recovery point in megabytes.</p>
   * @public
   */
  totalSizeInMegaBytes?: number | undefined;

  /**
   * <p>The name of the namespace the recovery point is associated with.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The name of the workgroup the recovery point is associated with.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the namespace the recovery point is associated with.</p>
   * @public
   */
  namespaceArn?: string | undefined;
}

/**
 * @public
 */
export interface GetRecoveryPointResponse {
  /**
   * <p>The returned recovery point object.</p>
   * @public
   */
  recoveryPoint?: RecoveryPoint | undefined;
}

/**
 * @public
 */
export interface GetReservationRequest {
  /**
   * <p>The ID of the reservation to retrieve.</p>
   * @public
   */
  reservationId: string | undefined;
}

/**
 * @public
 */
export interface GetReservationResponse {
  /**
   * <p>The returned reservation object.</p>
   * @public
   */
  reservation: Reservation | undefined;
}

/**
 * @public
 */
export interface GetReservationOfferingRequest {
  /**
   * <p>The identifier for the offering..</p>
   * @public
   */
  offeringId: string | undefined;
}

/**
 * @public
 */
export interface GetReservationOfferingResponse {
  /**
   * <p>The returned reservation offering. The offering determines the payment schedule for the reservation.</p>
   * @public
   */
  reservationOffering: ReservationOffering | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to return.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * <p>The resource policy object. Currently, you can use policies to share snapshots across Amazon Web Services accounts.</p>
 * @public
 */
export interface ResourcePolicy {
  /**
   * <p>The Amazon Resource Name (ARN) of the policy.</p>
   * @public
   */
  resourceArn?: string | undefined;

  /**
   * <p>The resource policy.</p>
   * @public
   */
  policy?: string | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyResponse {
  /**
   * <p>The returned resource policy.</p>
   * @public
   */
  resourcePolicy?: ResourcePolicy | undefined;
}

/**
 * @public
 */
export interface GetScheduledActionRequest {
  /**
   * <p>The name of the scheduled action.</p>
   * @public
   */
  scheduledActionName: string | undefined;
}

/**
 * @public
 */
export interface GetScheduledActionResponse {
  /**
   * <p>The returned scheduled action object.</p>
   * @public
   */
  scheduledAction?: ScheduledActionResponse | undefined;
}

/**
 * @public
 */
export interface GetSnapshotRequest {
  /**
   * <p>The name of the snapshot to return.</p>
   * @public
   */
  snapshotName?: string | undefined;

  /**
   * <p>The owner Amazon Web Services account of a snapshot shared with another user.</p>
   * @public
   */
  ownerAccount?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the snapshot to return.</p>
   * @public
   */
  snapshotArn?: string | undefined;
}

/**
 * @public
 */
export interface GetSnapshotResponse {
  /**
   * <p>The returned snapshot object.</p>
   * @public
   */
  snapshot?: Snapshot | undefined;
}

/**
 * @public
 */
export interface GetTableRestoreStatusRequest {
  /**
   * <p>The ID of the <code>RestoreTableFromSnapshot</code> request to return status for.</p>
   * @public
   */
  tableRestoreRequestId: string | undefined;
}

/**
 * <p>Contains information about a table restore request.</p>
 * @public
 */
export interface TableRestoreStatus {
  /**
   * <p>The ID of the RestoreTableFromSnapshot request.</p>
   * @public
   */
  tableRestoreRequestId?: string | undefined;

  /**
   * <p>A value that describes the current state of the table restore request. Possible values are <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, and <code>IN_PROGRESS</code>.</p>
   * @public
   */
  status?: string | undefined;

  /**
   * <p>A message that explains the returned status. For example, if the status of the operation is <code>FAILED</code>, the message explains why the operation failed.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>The time that the table restore request was made, in Universal Coordinated Time (UTC).</p>
   * @public
   */
  requestTime?: Date | undefined;

  /**
   * <p>The namespace of the table being restored from.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The name of the workgroup being restored from.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The name of the snapshot being restored from.</p>
   * @public
   */
  snapshotName?: string | undefined;

  /**
   * <p>The amount of data restored to the new table so far, in megabytes (MB).</p>
   * @public
   */
  progressInMegaBytes?: number | undefined;

  /**
   * <p>The total amount of data to restore to the new table, in megabytes (MB).</p>
   * @public
   */
  totalDataInMegaBytes?: number | undefined;

  /**
   * <p>The name of the source database being restored from.</p>
   * @public
   */
  sourceDatabaseName?: string | undefined;

  /**
   * <p>The name of the source schema being restored from.</p>
   * @public
   */
  sourceSchemaName?: string | undefined;

  /**
   * <p>The name of the source table being restored from.</p>
   * @public
   */
  sourceTableName?: string | undefined;

  /**
   * <p>The name of the database to restore to.</p>
   * @public
   */
  targetDatabaseName?: string | undefined;

  /**
   * <p>The name of the schema to restore to.</p>
   * @public
   */
  targetSchemaName?: string | undefined;

  /**
   * <p>The name of the table to create from the restore operation.</p>
   * @public
   */
  newTableName?: string | undefined;

  /**
   * <p>The ID of the recovery point being restored from.</p>
   * @public
   */
  recoveryPointId?: string | undefined;
}

/**
 * @public
 */
export interface GetTableRestoreStatusResponse {
  /**
   * <p>The returned <code>TableRestoreStatus</code> object that contains information about the status of your <code>RestoreTableFromSnapshot</code> request.</p>
   * @public
   */
  tableRestoreStatus?: TableRestoreStatus | undefined;
}

/**
 * @public
 */
export interface GetTrackRequest {
  /**
   * <p>The name of the track of which its version is fetched.</p>
   * @public
   */
  trackName: string | undefined;
}

/**
 * <p>A track that you can switch the current track to.</p>
 * @public
 */
export interface UpdateTarget {
  /**
   * <p>The name of the new track.</p>
   * @public
   */
  trackName?: string | undefined;

  /**
   * <p>The workgroup version for the new track.</p>
   * @public
   */
  workgroupVersion?: string | undefined;
}

/**
 * <p>Defines a track that determines which Amazon Redshift version to apply after a new version is released. If the value for <code>ServerlessTrack</code> is <code>current</code>, the workgroup is updated to the most recently certified release. If the value is <code>trailing</code>, the workgroup is updated to the previously certified release.</p>
 * @public
 */
export interface ServerlessTrack {
  /**
   * <p>The name of the track. Valid values are <code>current</code> and <code>trailing</code>.</p>
   * @public
   */
  trackName?: string | undefined;

  /**
   * <p>The workgroup version number for the workgroup release.</p>
   * @public
   */
  workgroupVersion?: string | undefined;

  /**
   * <p>An array of <code>UpdateTarget</code> objects to update with the track.</p>
   * @public
   */
  updateTargets?: UpdateTarget[] | undefined;
}

/**
 * @public
 */
export interface GetTrackResponse {
  /**
   * <p>The version of the specified track.</p>
   * @public
   */
  track?: ServerlessTrack | undefined;
}

/**
 * @public
 */
export interface GetUsageLimitRequest {
  /**
   * <p>The unique identifier of the usage limit to return information for.</p>
   * @public
   */
  usageLimitId: string | undefined;
}

/**
 * @public
 */
export interface GetUsageLimitResponse {
  /**
   * <p>The returned usage limit object.</p>
   * @public
   */
  usageLimit?: UsageLimit | undefined;
}

/**
 * @public
 */
export interface GetWorkgroupRequest {
  /**
   * <p>The name of the workgroup to return information for.</p>
   * @public
   */
  workgroupName: string | undefined;
}

/**
 * @public
 */
export interface GetWorkgroupResponse {
  /**
   * <p>The returned workgroup object.</p>
   * @public
   */
  workgroup: Workgroup | undefined;
}

/**
 * @public
 */
export interface ListCustomDomainAssociationsRequest {
  /**
   * <p>When <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName?: string | undefined;

  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN).</p>
   * @public
   */
  customDomainCertificateArn?: string | undefined;
}

/**
 * @public
 */
export interface ListCustomDomainAssociationsResponse {
  /**
   * <p>When <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of Association objects.</p>
   * @public
   */
  associations?: Association[] | undefined;
}

/**
 * @public
 */
export interface ListManagedWorkgroupsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) for the managed workgroup in the Glue Data Catalog.</p>
   * @public
   */
  sourceArn?: string | undefined;

  /**
   * <p>If your initial ListManagedWorkgroups operation returns a nextToken, you can include the returned nextToken in following ListManagedWorkgroups operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>A collection of Amazon Redshift compute resources managed by Glue.</p>
 * @public
 */
export interface ManagedWorkgroupListItem {
  /**
   * <p>The name of the managed workgroup.</p>
   * @public
   */
  managedWorkgroupName?: string | undefined;

  /**
   * <p>The unique identifier of the managed workgroup.</p>
   * @public
   */
  managedWorkgroupId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the managed workgroup in the Glue Data Catalog.</p>
   * @public
   */
  sourceArn?: string | undefined;

  /**
   * <p>The status of the managed workgroup.</p>
   * @public
   */
  status?: ManagedWorkgroupStatus | undefined;

  /**
   * <p>The creation date of the managed workgroup.</p>
   * @public
   */
  creationDate?: Date | undefined;
}

/**
 * @public
 */
export interface ListManagedWorkgroupsResponse {
  /**
   * <p>If nextToken is returned, there are more results available. The value of nextToken is a unique pagination token for each page. To retrieve the next page, make the call again using the returned token.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The returned array of managed workgroups.</p>
   * @public
   */
  managedWorkgroups?: ManagedWorkgroupListItem[] | undefined;
}

/**
 * @public
 */
export interface ListNamespacesRequest {
  /**
   * <p>If your initial <code>ListNamespaces</code> operation returns a <code>nextToken</code>, you can include the returned <code>nextToken</code> in following <code>ListNamespaces</code> operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListNamespacesResponse {
  /**
   * <p>When <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The list of returned namespaces.</p>
   * @public
   */
  namespaces: Namespace[] | undefined;
}

/**
 * @public
 */
export interface ListRecoveryPointsRequest {
  /**
   * <p>If your initial <code>ListRecoveryPoints</code> operation returns a <code>nextToken</code>, you can include the returned <code>nextToken</code> in following <code>ListRecoveryPoints</code> operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The time when the recovery point's creation was initiated.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The time when creation of the recovery point finished.</p>
   * @public
   */
  endTime?: Date | undefined;

  /**
   * <p>The name of the namespace to list recovery points for.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the namespace from which to list recovery points.</p>
   * @public
   */
  namespaceArn?: string | undefined;
}

/**
 * @public
 */
export interface ListRecoveryPointsResponse {
  /**
   * <p>The returned recovery point objects.</p>
   * @public
   */
  recoveryPoints?: RecoveryPoint[] | undefined;

  /**
   * <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListReservationOfferingsRequest {
  /**
   * <p>The token for the next set of items to return. (You received this token from a previous call.)</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListReservationOfferingsResponse {
  /**
   * <p>The returned list of reservation offerings.</p>
   * @public
   */
  reservationOfferingsList: ReservationOffering[] | undefined;

  /**
   * <p>The token to use when requesting the next set of items.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListReservationsRequest {
  /**
   * <p>The token for the next set of items to return. (You received this token from a previous call.)</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of items to return for this call. The call also returns a token that you can specify in a subsequent call to get the next set of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListReservationsResponse {
  /**
   * <p>The serverless reservations returned by the request.</p>
   * @public
   */
  reservationsList: Reservation[] | undefined;

  /**
   * <p>The token to use when requesting the next set of items.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRoleAssociationsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the default endpoint. Only <code>express-default</code> is supported, and it must be in the same Amazon Web Services account as the caller. The ARN format is <code>arn:aws-partition:redshift-serverless:region:account-id:workgroup/express/express-default</code>, for example <code>arn:aws:redshift-serverless:us-east-1:111122223333:workgroup/express/express-default</code>.</p>
   * @public
   */
  targetArn: string | undefined;

  /**
   * <p>The case-sensitive system-defined role to list principals for. Valid values are <code>sys:superuser</code>, <code>sys:operator</code>, <code>sys:dba</code>, <code>sys:secadmin</code>, and <code>sys:monitor</code>. When omitted, returns all existing role associations for the target, grouped by role type.</p>
   * @public
   */
  roleType?: string | undefined;
}

/**
 * <p>A system-defined role and the principals associated with it.</p>
 * @public
 */
export interface RoleAssociationEntry {
  /**
   * <p>The system-defined role.</p>
   * @public
   */
  roleType: string | undefined;

  /**
   * <p>The principals associated with the role type.</p>
   * @public
   */
  principals: PrincipalOutput[] | undefined;
}

/**
 * @public
 */
export interface ListRoleAssociationsResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the default endpoint.</p>
   * @public
   */
  targetArn?: string | undefined;

  /**
   * <p>The existing role associations, grouped by role type. The list is empty when no associations match the request.</p>
   * @public
   */
  roleAssociations: RoleAssociationEntry[] | undefined;
}

/**
 * @public
 */
export interface ListScheduledActionsRequest {
  /**
   * <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. Use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The name of namespace associated with the scheduled action to retrieve.</p>
   * @public
   */
  namespaceName?: string | undefined;
}

/**
 * <p>Contains names of objects associated with a scheduled action.</p>
 * @public
 */
export interface ScheduledActionAssociation {
  /**
   * <p>Name of associated Amazon Redshift Serverless namespace.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>Name of associated scheduled action.</p>
   * @public
   */
  scheduledActionName?: string | undefined;
}

/**
 * @public
 */
export interface ListScheduledActionsResponse {
  /**
   * <p>If nextToken is returned, there are more results available. The value of nextToken is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>All of the returned scheduled action association objects.</p>
   * @public
   */
  scheduledActions?: ScheduledActionAssociation[] | undefined;
}

/**
 * @public
 */
export interface ListSnapshotCopyConfigurationsRequest {
  /**
   * <p>The namespace from which to list all snapshot copy configurations.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListSnapshotCopyConfigurationsResponse {
  /**
   * <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>All of the returned snapshot copy configurations.</p>
   * @public
   */
  snapshotCopyConfigurations: SnapshotCopyConfiguration[] | undefined;
}

/**
 * @public
 */
export interface ListSnapshotsRequest {
  /**
   * <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The namespace from which to list all snapshots.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the namespace from which to list all snapshots.</p>
   * @public
   */
  namespaceArn?: string | undefined;

  /**
   * <p>The owner Amazon Web Services account of the snapshot.</p>
   * @public
   */
  ownerAccount?: string | undefined;

  /**
   * <p>The time when the creation of the snapshot was initiated.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The timestamp showing when the snapshot creation finished.</p>
   * @public
   */
  endTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListSnapshotsResponse {
  /**
   * <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>All of the returned snapshot objects.</p>
   * @public
   */
  snapshots?: Snapshot[] | undefined;
}

/**
 * @public
 */
export interface ListTableRestoreStatusRequest {
  /**
   * <p>If your initial <code>ListTableRestoreStatus</code> operation returns a nextToken, you can include the returned <code>nextToken</code> in following <code>ListTableRestoreStatus</code> operations. This will return results on the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The namespace from which to list all of the statuses of <code>RestoreTableFromSnapshot</code> operations .</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The workgroup from which to list all of the statuses of <code>RestoreTableFromSnapshot</code> operations.</p>
   * @public
   */
  workgroupName?: string | undefined;
}

/**
 * @public
 */
export interface ListTableRestoreStatusResponse {
  /**
   * <p>If your initial <code>ListTableRestoreStatus</code> operation returns a <code>nextToken</code>, you can include the returned <code>nextToken</code> in following <code>ListTableRestoreStatus</code> operations. This will returns results on the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The array of returned <code>TableRestoreStatus</code> objects.</p>
   * @public
   */
  tableRestoreStatuses?: TableRestoreStatus[] | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to list tags for.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>A map of the key-value pairs assigned to the resource.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ListTracksRequest {
  /**
   * <p>If your initial <code>ListTracksRequest</code> operation returns a <code>nextToken</code>, you can include the returned <code>nextToken</code> in following <code>ListTracksRequest</code> operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified MaxRecords value, a value is returned in a marker field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListTracksResponse {
  /**
   * <p>The returned tracks.</p>
   * @public
   */
  tracks?: ServerlessTrack[] | undefined;

  /**
   * <p>When <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListUsageLimitsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) associated with the resource whose usage limits you want to list.</p>
   * @public
   */
  resourceArn?: string | undefined;

  /**
   * <p>The Amazon Redshift Serverless feature whose limits you want to see.</p>
   * @public
   */
  usageType?: UsageLimitUsageType | undefined;

  /**
   * <p>If your initial <code>ListUsageLimits</code> operation returns a <code>nextToken</code>, you can include the returned <code>nextToken</code> in following <code>ListUsageLimits</code> operations, which returns results in the next page. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to get the next page of results. The default is 100.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListUsageLimitsResponse {
  /**
   * <p>An array of returned usage limit objects.</p>
   * @public
   */
  usageLimits?: UsageLimit[] | undefined;

  /**
   * <p>When <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkgroupsRequest {
  /**
   * <p>If your initial ListWorkgroups operation returns a <code>nextToken</code>, you can include the returned <code>nextToken</code> in following ListNamespaces operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use <code>nextToken</code> to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The owner Amazon Web Services account for the Amazon Redshift Serverless workgroup.</p>
   * @public
   */
  ownerAccount?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkgroupsResponse {
  /**
   * <p> If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. To retrieve the next page, make the call again using the returned token.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The returned array of workgroups.</p>
   * @public
   */
  workgroups: Workgroup[] | undefined;
}

/**
 * @public
 */
export interface UpdateLakehouseConfigurationRequest {
  /**
   * <p>The name of the namespace whose lakehouse configuration you want to modify.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>Specifies whether to register or deregister the namespace with Amazon Redshift federated permissions. Valid values are <code>Register</code> or <code>Deregister</code>.</p>
   * @public
   */
  lakehouseRegistration?: LakehouseRegistration | undefined;

  /**
   * <p>The name of the Glue Data Catalog that will be associated with the namespace enabled with Amazon Redshift federated permissions.</p> <p>Pattern: <code>^[a-z0-9_-]*[a-z]+[a-z0-9_-]*$</code> </p>
   * @public
   */
  catalogName?: string | undefined;

  /**
   * <p>Modifies the Amazon Web Services IAM Identity Center trusted identity propagation on a namespace enabled with Amazon Redshift federated permissions. Valid values are <code>Associate</code> or <code>Disassociate</code>.</p>
   * @public
   */
  lakehouseIdcRegistration?: LakehouseIdcRegistration | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Identity Center application used for enabling Amazon Web Services IAM Identity Center trusted identity propagation on a namespace enabled with Amazon Redshift federated permissions.</p>
   * @public
   */
  lakehouseIdcApplicationArn?: string | undefined;

  /**
   * <p>A boolean value that, if <code>true</code>, validates the request without actually updating the lakehouse configuration. Use this to check for errors before making changes.</p>
   * @public
   */
  dryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateLakehouseConfigurationResponse {
  /**
   * <p>The name of the namespace.</p>
   * @public
   */
  namespaceName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Identity Center application used for enabling Amazon Web Services IAM Identity Center trusted identity propagation.</p>
   * @public
   */
  lakehouseIdcApplicationArn?: string | undefined;

  /**
   * <p>The current status of the lakehouse registration. Indicates whether the namespace is successfully registered with Amazon Redshift federated permissions.</p>
   * @public
   */
  lakehouseRegistrationStatus?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Glue Data Catalog associated with the lakehouse configuration.</p>
   * @public
   */
  catalogArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateNamespaceRequest {
  /**
   * <p>The name of the namespace to update. You can't update the name of a namespace once it is created.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The password of the administrator for the first database created in the namespace. This parameter must be updated together with <code>adminUsername</code>.</p> <p>You can't use <code>adminUserPassword</code> if <code>manageAdminPassword</code> is true. </p> <p>If your admin user account is locked, this operation also unlocks your account and resets the failed-login counter. This option is available only when account lockout security is enabled for the namespace.</p>
   * @public
   */
  adminUserPassword?: string | undefined;

  /**
   * <p>The username of the administrator for the first database created in the namespace. This parameter must be updated together with <code>adminUserPassword</code>.</p>
   * @public
   */
  adminUsername?: string | undefined;

  /**
   * <p>The ID of the Amazon Web Services Key Management Service key used to encrypt your data.</p>
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to set as a default in the namespace. This parameter must be updated together with <code>iamRoles</code>.</p>
   * @public
   */
  defaultIamRoleArn?: string | undefined;

  /**
   * <p>A list of IAM roles to associate with the namespace. This parameter must be updated together with <code>defaultIamRoleArn</code>.</p>
   * @public
   */
  iamRoles?: string[] | undefined;

  /**
   * <p>The types of logs the namespace can export. The export types are <code>userlog</code>, <code>connectionlog</code>, and <code>useractivitylog</code>.</p>
   * @public
   */
  logExports?: LogExport[] | undefined;

  /**
   * <p>If <code>true</code>, Amazon Redshift uses Secrets Manager to manage the namespace's admin credentials. You can't use <code>adminUserPassword</code> if <code>manageAdminPassword</code> is true. If <code>manageAdminPassword</code> is false or not set, Amazon Redshift uses <code>adminUserPassword</code> for the admin user account's password. </p>
   * @public
   */
  manageAdminPassword?: boolean | undefined;

  /**
   * <p>The ID of the Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret. You can only use this parameter if <code>manageAdminPassword</code> is true.</p>
   * @public
   */
  adminPasswordSecretKmsKeyId?: string | undefined;

  /**
   * <p>The destination for the log data. Valid values are <code>s3table</code> and <code>cloudwatch</code>.</p> <p>Set this to <code>s3table</code> to manage Amazon S3 Tables system-table publishing for the namespace.</p>
   * @public
   */
  logDestinationType?: LogDestinationType | undefined;

  /**
   * <p>Whether to enable or disable Amazon S3 Tables publishing. Valid values are <code>Enable</code> and <code>Disable</code>, matched case-insensitively.</p> <p>When omitted, defaults to <code>Enable</code>. Valid only when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  s3TableAction?: S3TableAction | undefined;

  /**
   * <p>The system tables to publish (on enable) or to stop publishing (on disable). Each value is either a system table view name that begins with <code>sys_</code> or the keyword <code>all</code>.</p> <p>Omitting this parameter, passing an empty list, or including <code>all</code> each select every current and future system table. Each name must be 1-128 characters, and the list can contain up to 256 names.</p> <p>Valid only when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  s3TableNames?: string[] | undefined;

  /**
   * <p>The identifier of the Key Management Service key used to encrypt the published Amazon S3 Tables data. When omitted, the data is encrypted with SSE-S3 (Amazon S3 managed keys).</p> <p>Valid only when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  s3TableKmsKeyId?: string | undefined;

  /**
   * <p>The scope of the Amazon S3 Tables destination. Valid values are <code>namespace</code> and <code>account</code>, matched case-insensitively. <code>namespace</code> scopes the published tables to this namespace; <code>account</code> scopes them to the Amazon Web Services account.</p> <p>Required when enabling. Omitting this parameter or passing a blank value fails with <code>ValidationException</code>. Valid only when <code>logDestinationType</code> is <code>s3table</code>.</p>
   * @public
   */
  s3TableGranularity?: S3TableGranularity | undefined;

  /**
   * <p>The identity configuration for the namespace.</p>
   * @public
   */
  identityConfiguration?: IdentityConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateNamespaceResponse {
  /**
   * <p>A list of tag instances.</p>
   * @public
   */
  namespace: Namespace | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the account to create or update a resource policy for.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The policy to create or update. For example, the following policy grants a user authorization to restore a snapshot.</p> <p> <code>"\{\"Version\": \"2012-10-17\", \"Statement\" : [\{ \"Sid\": \"AllowUserRestoreFromSnapshot\", \"Principal\":\{\"AWS\": [\"739247239426\"]\}, \"Action\": [\"redshift-serverless:RestoreFromSnapshot\"] , \"Effect\": \"Allow\" \}]\}"</code> </p>
   * @public
   */
  policy: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {
  /**
   * <p>The policy that was created or updated.</p>
   * @public
   */
  resourcePolicy?: ResourcePolicy | undefined;
}

/**
 * @public
 */
export interface RestoreFromRecoveryPointRequest {
  /**
   * <p>The unique identifier of the recovery point to restore from.</p>
   * @public
   */
  recoveryPointId: string | undefined;

  /**
   * <p>The name of the namespace to restore data into.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The name of the workgroup used to restore data.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>If <code>true</code>, maintain existing data sharing, zero-ETL and S3 event integrations when restoring. Otherwise, integrations will not be maintained after the restore operation. Integrations are only maintained when restored to the same serverless namespace.</p> <p>Default: true</p>
   * @public
   */
  maintainIntegration?: boolean | undefined;
}

/**
 * @public
 */
export interface RestoreFromRecoveryPointResponse {
  /**
   * <p>The unique identifier of the recovery point used for the restore.</p>
   * @public
   */
  recoveryPointId?: string | undefined;

  /**
   * <p>The namespace that data was restored into.</p>
   * @public
   */
  namespace?: Namespace | undefined;
}

/**
 * @public
 */
export interface RestoreTableFromRecoveryPointRequest {
  /**
   * <p>Namespace of the recovery point to restore from.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The workgroup to restore the table to.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The ID of the recovery point to restore the table from.</p>
   * @public
   */
  recoveryPointId: string | undefined;

  /**
   * <p>The name of the source database that contains the table being restored.</p>
   * @public
   */
  sourceDatabaseName: string | undefined;

  /**
   * <p>The name of the source schema that contains the table being restored.</p>
   * @public
   */
  sourceSchemaName?: string | undefined;

  /**
   * <p>The name of the source table being restored.</p>
   * @public
   */
  sourceTableName: string | undefined;

  /**
   * <p>The name of the database to restore the table to.</p>
   * @public
   */
  targetDatabaseName?: string | undefined;

  /**
   * <p>The name of the schema to restore the table to.</p>
   * @public
   */
  targetSchemaName?: string | undefined;

  /**
   * <p>The name of the table to create from the restore operation.</p>
   * @public
   */
  newTableName: string | undefined;

  /**
   * <p>Indicates whether name identifiers for database, schema, and table are case sensitive. If true, the names are case sensitive. If false, the names are not case sensitive. The default is false.</p>
   * @public
   */
  activateCaseSensitiveIdentifier?: boolean | undefined;
}

/**
 * @public
 */
export interface RestoreTableFromRecoveryPointResponse {
  /**
   * <p>Contains information about a table restore request.</p>
   * @public
   */
  tableRestoreStatus?: TableRestoreStatus | undefined;
}

/**
 * @public
 */
export interface UpdateScheduledActionRequest {
  /**
   * <p>The name of the scheduled action to update to.</p>
   * @public
   */
  scheduledActionName: string | undefined;

  /**
   * <p>A JSON format string of the Amazon Redshift Serverless API operation with input parameters. The following is an example of a target action.</p> <p> <code>"\{"CreateSnapshot": \{"NamespaceName": "sampleNamespace","SnapshotName": "sampleSnapshot", "retentionPeriod": "1"\}\}"</code> </p>
   * @public
   */
  targetAction?: TargetAction | undefined;

  /**
   * <p>The schedule for a one-time (at timestamp format) or recurring (cron format) scheduled action. Schedule invocations must be separated by at least one hour. Times are in UTC.</p> <ul> <li> <p>Format of at timestamp is <code>yyyy-mm-ddThh:mm:ss</code>. For example, <code>2016-03-04T17:27:00</code>.</p> </li> <li> <p>Format of cron expression is <code>(Minutes Hours Day-of-month Month Day-of-week Year)</code>. For example, <code>"(0 10 ? * MON *)"</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p> </li> </ul>
   * @public
   */
  schedule?: Schedule | undefined;

  /**
   * <p>The ARN of the IAM role to assume to run the scheduled action. This IAM role must have permission to run the Amazon Redshift Serverless API operation in the scheduled action. This IAM role must allow the Amazon Redshift scheduler to schedule creating snapshots (Principal scheduler.redshift.amazonaws.com) to assume permissions on your behalf. For more information about the IAM role to use with the Amazon Redshift scheduler, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using Identity-Based Policies for Amazon Redshift</a> in the Amazon Redshift Management Guide</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>Specifies whether to enable the scheduled action.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>The descripion of the scheduled action to update to.</p>
   * @public
   */
  scheduledActionDescription?: string | undefined;

  /**
   * <p>The start time in UTC of the scheduled action to update to.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The end time in UTC of the scheduled action to update.</p>
   * @public
   */
  endTime?: Date | undefined;
}

/**
 * @public
 */
export interface UpdateScheduledActionResponse {
  /**
   * <p>The ScheduledAction object that was updated.</p>
   * @public
   */
  scheduledAction?: ScheduledActionResponse | undefined;
}

/**
 * @public
 */
export interface RestoreFromSnapshotRequest {
  /**
   * <p>The name of the namespace to restore the snapshot to.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The name of the workgroup used to restore the snapshot.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The name of the snapshot to restore from. Must not be specified at the same time as <code>snapshotArn</code>.</p>
   * @public
   */
  snapshotName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the snapshot to restore from. Required if restoring from a provisioned cluster to Amazon Redshift Serverless. Must not be specified at the same time as <code>snapshotName</code>.</p> <p>The format of the ARN is arn:aws:redshift:&lt;region&gt;:&lt;account_id&gt;:snapshot:&lt;cluster_identifier&gt;/&lt;snapshot_identifier&gt;.</p>
   * @public
   */
  snapshotArn?: string | undefined;

  /**
   * <p>The Amazon Web Services account that owns the snapshot.</p>
   * @public
   */
  ownerAccount?: string | undefined;

  /**
   * <p>If <code>true</code>, Amazon Redshift uses Secrets Manager to manage the restored snapshot's admin credentials. If <code>MmanageAdminPassword</code> is false or not set, Amazon Redshift uses the admin credentials that the namespace or cluster had at the time the snapshot was taken.</p>
   * @public
   */
  manageAdminPassword?: boolean | undefined;

  /**
   * <p>The ID of the Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret.</p>
   * @public
   */
  adminPasswordSecretKmsKeyId?: string | undefined;

  /**
   * <p>If <code>true</code>, maintain existing data sharing, zero-ETL and S3 event integrations when restoring. Otherwise, integrations will not be maintained after the restore operation. Integrations are only maintained when restored to the same serverless namespace.</p> <p>Default: true</p>
   * @public
   */
  maintainIntegration?: boolean | undefined;
}

/**
 * @public
 */
export interface RestoreFromSnapshotResponse {
  /**
   * <p>The name of the snapshot used to restore the namespace.</p>
   * @public
   */
  snapshotName?: string | undefined;

  /**
   * <p>The owner Amazon Web Services; account of the snapshot that was restored.</p>
   * @public
   */
  ownerAccount?: string | undefined;

  /**
   * <p>A collection of database objects and users.</p>
   * @public
   */
  namespace?: Namespace | undefined;
}

/**
 * @public
 */
export interface RestoreTableFromSnapshotRequest {
  /**
   * <p>The namespace of the snapshot to restore from.</p>
   * @public
   */
  namespaceName: string | undefined;

  /**
   * <p>The workgroup to restore the table to.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The name of the snapshot to restore the table from.</p>
   * @public
   */
  snapshotName: string | undefined;

  /**
   * <p>The name of the source database that contains the table being restored.</p>
   * @public
   */
  sourceDatabaseName: string | undefined;

  /**
   * <p>The name of the source schema that contains the table being restored.</p>
   * @public
   */
  sourceSchemaName?: string | undefined;

  /**
   * <p>The name of the source table being restored.</p>
   * @public
   */
  sourceTableName: string | undefined;

  /**
   * <p>The name of the database to restore the table to.</p>
   * @public
   */
  targetDatabaseName?: string | undefined;

  /**
   * <p>The name of the schema to restore the table to.</p>
   * @public
   */
  targetSchemaName?: string | undefined;

  /**
   * <p>The name of the table to create from the restore operation.</p>
   * @public
   */
  newTableName: string | undefined;

  /**
   * <p>Indicates whether name identifiers for database, schema, and table are case sensitive. If true, the names are case sensitive. If false, the names are not case sensitive. The default is false.</p>
   * @public
   */
  activateCaseSensitiveIdentifier?: boolean | undefined;
}

/**
 * @public
 */
export interface RestoreTableFromSnapshotResponse {
  /**
   * <p>The TableRestoreStatus object that contains the status of the restore operation.</p>
   * @public
   */
  tableRestoreStatus?: TableRestoreStatus | undefined;
}

/**
 * @public
 */
export interface UpdateSnapshotRequest {
  /**
   * <p>The name of the snapshot.</p>
   * @public
   */
  snapshotName: string | undefined;

  /**
   * <p>The new retention period of the snapshot.</p>
   * @public
   */
  retentionPeriod?: number | undefined;
}

/**
 * @public
 */
export interface UpdateSnapshotResponse {
  /**
   * <p>The updated snapshot object.</p>
   * @public
   */
  snapshot?: Snapshot | undefined;
}

/**
 * @public
 */
export interface UpdateSnapshotCopyConfigurationRequest {
  /**
   * <p>The ID of the snapshot copy configuration to update.</p>
   * @public
   */
  snapshotCopyConfigurationId: string | undefined;

  /**
   * <p>The new retention period of how long to keep a snapshot in the destination Amazon Web Services Region.</p>
   * @public
   */
  snapshotRetentionPeriod?: number | undefined;
}

/**
 * @public
 */
export interface UpdateSnapshotCopyConfigurationResponse {
  /**
   * <p>The updated snapshot copy configuration object.</p>
   * @public
   */
  snapshotCopyConfiguration: SnapshotCopyConfiguration | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The map of the key-value pairs used to tag the resource.</p>
   * @public
   */
  tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to remove tags from.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tag or set of tags to remove from the resource.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UpdateCustomDomainAssociationRequest {
  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName: string | undefined;

  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN). This is optional.</p>
   * @public
   */
  customDomainCertificateArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateCustomDomainAssociationResponse {
  /**
   * <p>The custom domain name associated with the workgroup.</p>
   * @public
   */
  customDomainName?: string | undefined;

  /**
   * <p>The name of the workgroup associated with the database.</p>
   * @public
   */
  workgroupName?: string | undefined;

  /**
   * <p>The custom domain name’s certificate Amazon resource name (ARN).</p>
   * @public
   */
  customDomainCertificateArn?: string | undefined;

  /**
   * <p>The expiration time for the certificate.</p>
   * @public
   */
  customDomainCertificateExpiryTime?: Date | undefined;
}

/**
 * @public
 */
export interface UpdateUsageLimitRequest {
  /**
   * <p>The identifier of the usage limit to update.</p>
   * @public
   */
  usageLimitId: string | undefined;

  /**
   * <p>The new limit amount. If time-based, this amount is in Redshift Processing Units (RPU) consumed per hour. If data-based, this amount is in terabytes (TB) of data transferred between Regions in cross-account sharing. The value must be a positive number.</p>
   * @public
   */
  amount?: number | undefined;

  /**
   * <p>The new action that Amazon Redshift Serverless takes when the limit is reached.</p>
   * @public
   */
  breachAction?: UsageLimitBreachAction | undefined;
}

/**
 * @public
 */
export interface UpdateUsageLimitResponse {
  /**
   * <p>The updated usage limit object.</p>
   * @public
   */
  usageLimit?: UsageLimit | undefined;
}

/**
 * @public
 */
export interface UpdateWorkgroupRequest {
  /**
   * <p>The name of the workgroup to update. You can't update the name of a workgroup once it is created.</p>
   * @public
   */
  workgroupName: string | undefined;

  /**
   * <p>The new base data warehouse capacity in Redshift Processing Units (RPUs).</p>
   * @public
   */
  baseCapacity?: number | undefined;

  /**
   * <p>The value that specifies whether to turn on enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC.</p>
   * @public
   */
  enhancedVpcRouting?: boolean | undefined;

  /**
   * <p>An array of parameters to set for advanced control over a database. The options are <code>auto_mv</code>, <code>datestyle</code>, <code>enable_case_sensitive_identifier</code>, <code>enable_large_strings_opt_in</code>, <code>enable_user_activity_logging</code>, <code>query_group</code>, <code>search_path</code>, <code>require_ssl</code>, <code>use_fips_ssl</code>, and either <code>wlm_json_configuration</code> or query monitoring metrics that let you define performance boundaries. You can either specify individual query monitoring metrics (such as <code>max_scan_row_count</code>, <code>max_query_execution_time</code>) or use <code>wlm_json_configuration</code> to define query queues with rules, but not both. If you're using <code>wlm_json_configuration</code>, the maximum size of <code>parameterValue</code> is 8000 characters. For more information about query monitoring rules and available metrics, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html#cm-c-wlm-query-monitoring-metrics-serverless"> Query monitoring metrics for Amazon Redshift Serverless</a>.</p>
   * @public
   */
  configParameters?: ConfigParameter[] | undefined;

  /**
   * <p>A value that specifies whether the workgroup can be accessible from a public network.</p>
   * @public
   */
  publiclyAccessible?: boolean | undefined;

  /**
   * <p>An array of VPC subnet IDs to associate with the workgroup.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>An array of security group IDs to associate with the workgroup.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.</p>
   * @public
   */
  port?: number | undefined;

  /**
   * <p>The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries. The max capacity is specified in RPUs.</p>
   * @public
   */
  maxCapacity?: number | undefined;

  /**
   * <p>The IP address type that the workgroup supports. Possible values are <code>ipv4</code> and <code>dualstack</code>.</p>
   * @public
   */
  ipAddressType?: string | undefined;

  /**
   * <p>An object that represents the price performance target settings for the workgroup.</p>
   * @public
   */
  pricePerformanceTarget?: PerformanceTarget | undefined;

  /**
   * <p>An optional parameter for the name of the track for the workgroup. If you don't provide a track name, the workgroup is assigned to the <code>current</code> track.</p>
   * @public
   */
  trackName?: string | undefined;

  /**
   * <p>If <code>true</code>, allocates additional compute resources for running automatic optimization operations.</p> <p>Default: false</p>
   * @public
   */
  extraComputeForAutomaticOptimization?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateWorkgroupResponse {
  /**
   * <p>The updated workgroup object.</p>
   * @public
   */
  workgroup: Workgroup | undefined;
}
