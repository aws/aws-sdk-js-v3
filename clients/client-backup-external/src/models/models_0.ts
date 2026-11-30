// smithy-typescript generated code
import type {
  AgentPlatform,
  ApplianceEnvironmentType,
  ApplianceHealthStatus,
  ApplianceManagementStatus,
  ApplianceOperationMode,
  ApplianceOperationModeForUpdate,
  DiskStatus,
  DiskType,
  MssqlDatabaseRecoveryModel,
  NasProtocol,
  NodeHealthStatus,
  NodeManagementStatus,
  ResourceProviderAgentComplianceStatus,
  ResourceProviderAgentUpgradeStatus,
  ResourceProviderStatus,
  ResourceProviderType,
  ResourceTargetConfigurationSource,
  ResourceTargetStatus,
  ResourceTargetType,
  ServerFilesystemBackupConsistency,
  SizingIntervalUnit,
  SizingNasDataProfile,
  SizingNodeType,
  VmwareVmBackupConsistency,
} from "./enums";

/**
 * Contains a notification about an appliance or node.
 * @public
 */
export interface Notification {
  /**
   * The notification message.
   * @public
   */
  Message: string | undefined;
}

/**
 * Contains summary information about an appliance.
 * @public
 */
export interface ApplianceListMember {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The name of the appliance.
   * @public
   */
  ApplianceName: string | undefined;

  /**
   * The environment in which the appliance runs.
   * @public
   */
  EnvironmentType: ApplianceEnvironmentType | undefined;

  /**
   * The management status of the appliance.
   * @public
   */
  ApplianceManagementStatus: ApplianceManagementStatus | undefined;

  /**
   * The operation mode of the appliance.
   * @public
   */
  ApplianceOperationMode: ApplianceOperationMode | undefined;

  /**
   * The health status of the appliance.
   * @public
   */
  HealthStatus?: ApplianceHealthStatus | undefined;

  /**
   * The notifications for the appliance.
   * @public
   */
  Notifications?: Notification[] | undefined;

  /**
   * The date and time that the appliance was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the appliance was deleted.
   * @public
   */
  DeletedAt?: Date | undefined;

  /**
   * The date and time that the appliance was last patched.
   * @public
   */
  PatchedAt?: Date | undefined;
}

/**
 * The network configuration for creating an appliance.
 * @public
 */
export interface ApplianceNetworkConfigurationForCreate {
  /**
   * The subnet gateway for the appliance.
   * @public
   */
  SubnetGateway: string | undefined;

  /**
   * The subnet mask for the appliance.
   * @public
   */
  SubnetMask: string | undefined;

  /**
   * The Domain Name System (DNS) servers for the appliance.
   * @public
   */
  DnsServers: string[] | undefined;

  /**
   * The Network Time Protocol (NTP) servers for the appliance.
   * @public
   */
  NtpServers: string[] | undefined;

  /**
   * The domain name for the appliance.
   * @public
   */
  DomainName?: string | undefined;

  /**
   * The domain search list for the appliance.
   * @public
   */
  SearchDomains?: string[] | undefined;
}

/**
 * The network configuration of an appliance.
 * @public
 */
export interface ApplianceNetworkConfigurationForGetAppliance {
  /**
   * The domain name for the appliance.
   * @public
   */
  DomainName?: string | undefined;

  /**
   * The domain search list for the appliance.
   * @public
   */
  SearchDomains?: string[] | undefined;

  /**
   * The Domain Name System (DNS) servers for the appliance.
   * @public
   */
  DnsServers?: string[] | undefined;

  /**
   * The Network Time Protocol (NTP) servers for the appliance.
   * @public
   */
  NtpServers?: string[] | undefined;

  /**
   * The subnet gateway for the appliance.
   * @public
   */
  SubnetGateway: string | undefined;

  /**
   * The subnet mask for the appliance.
   * @public
   */
  SubnetMask: string | undefined;
}

/**
 * The network configuration to update for an appliance.
 * @public
 */
export interface ApplianceNetworkConfigurationForUpdate {
  /**
   * The domain name for the appliance.
   * @public
   */
  DomainName?: string | undefined;

  /**
   * The domain search list for the appliance.
   * @public
   */
  SearchDomains?: string[] | undefined;

  /**
   * The Domain Name System (DNS) servers for the appliance.
   * @public
   */
  DnsServers?: string[] | undefined;

  /**
   * The Network Time Protocol (NTP) servers for the appliance.
   * @public
   */
  NtpServers?: string[] | undefined;
}

/**
 * Contains summary information about an appliance node.
 * @public
 */
export interface ApplianceNodeListMember {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;

  /**
   * The IP address of the appliance node.
   * @public
   */
  IpAddress: string | undefined;

  /**
   * The environment in which the appliance runs.
   * @public
   */
  EnvironmentType: ApplianceEnvironmentType | undefined;

  /**
   * The management status of the appliance node.
   * @public
   */
  NodeManagementStatus: NodeManagementStatus | undefined;

  /**
   * The health status of the appliance node.
   * @public
   */
  HealthStatus?: NodeHealthStatus | undefined;

  /**
   * The notifications for the appliance node.
   * @public
   */
  Notifications?: Notification[] | undefined;

  /**
   * The date and time that the appliance node was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the appliance node was deleted.
   * @public
   */
  DeletedAt?: Date | undefined;

  /**
   * The software version of the appliance node.
   * @public
   */
  SoftwareVersion?: string | undefined;
}

/**
 * @public
 */
export interface AssociateDiskInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;

  /**
   * The identifier of the disk attached to the appliance node.
   * @public
   */
  DiskIdentifier: string | undefined;

  /**
   * The type of storage provided by the disk.
   * @public
   */
  DiskType: DiskType | undefined;
}

/**
 * @public
 */
export interface AssociateDiskOutput {}

/**
 * @public
 */
export interface CreateApplianceInput {
  /**
   * The name of the appliance.
   * @public
   */
  ApplianceName: string | undefined;

  /**
   * The environment in which the appliance runs.
   * @public
   */
  EnvironmentType: ApplianceEnvironmentType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role used by the
   * appliance.
   * @public
   */
  ApplianceIamRoleArn: string | undefined;

  /**
   * The number of node failures that the appliance can tolerate.
   * @public
   */
  NodeFaultTolerance: number | undefined;

  /**
   * The network configuration of the appliance.
   * @public
   */
  NetworkConfiguration: ApplianceNetworkConfigurationForCreate | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request is idempotent.
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The tags to associate with the appliance.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateApplianceOutput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The date and time that the appliance was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The appliance image to deploy: the Amazon Machine Image (AMI) ID for an `EC2` appliance, or the URL to
   * download the Open Virtual Appliance (OVA) image for a `VMWARE` appliance.
   * @public
   */
  Image?: string | undefined;

  /**
   * The URL to download the root certificate for the appliance's Open Virtual Appliance (OVA) image.
   * @public
   */
  AwsOvaImageRootCertificateDownloadUrl?: string | undefined;

  /**
   * The token used to activate the appliance.
   * @public
   */
  ActivationToken: string | undefined;

  /**
   * The date and time that the activation token expires.
   * @public
   */
  ActivationTokenExpiresAt: Date | undefined;
}

/**
 * The configuration for a Microsoft SQL Server.
 * @public
 */
export interface ResourceProviderConfigurationForMssqlServer {
  /**
   * A network endpoint used to connect to a resource — can be an IP address, hostname, or FQDN.
   * IPv6 addresses are unbracketed. Ports are not allowed.
   * Max length of 253 as per RFC 1035.
   * @public
   */
  Endpoint: string | undefined;
}

/**
 * The configuration for a network-attached storage (NAS) share.
 * @public
 */
export interface ResourceProviderConfigurationForNasShare {
  /**
   * NAS share path (e.g., "10.0.0.1:/nfs_share" or "//10.0.0.1/smb_share").
   * @public
   */
  SharePath: string | undefined;

  /**
   * The network protocol used to access the network-attached storage (NAS) share.
   * @public
   */
  Protocol: NasProtocol | undefined;
}

/**
 * The configuration for an Oracle database cluster.
 * @public
 */
export interface ResourceProviderConfigurationForOracledbCluster {
  /**
   * Alternative endpoint used if the SCAN endpoint is not directly reachable.
   * @public
   */
  AlternativeEndpoint?: string | undefined;

  /**
   * SCAN endpoint used to connect to the cluster.
   * @public
   */
  Endpoint: string | undefined;
}

/**
 * The configuration for an Oracle database server.
 * @public
 */
export interface ResourceProviderConfigurationForOracledbServer {
  /**
   * A network endpoint used to connect to a resource — can be an IP address, hostname, or FQDN.
   * IPv6 addresses are unbracketed. Ports are not allowed.
   * Max length of 253 as per RFC 1035.
   * @public
   */
  Endpoint: string | undefined;
}

/**
 * The configuration for a server host.
 * @public
 */
export interface ResourceProviderConfigurationForServerHost {
  /**
   * A network endpoint used to connect to a resource — can be an IP address, hostname, or FQDN.
   * IPv6 addresses are unbracketed. Ports are not allowed.
   * Max length of 253 as per RFC 1035.
   * @public
   */
  Endpoint: string | undefined;
}

/**
 * The configuration for a VMware ESXi host.
 * @public
 */
export interface ResourceProviderConfigurationForVmwareEsxi {
  /**
   * A network endpoint used to connect to a resource — can be an IP address, hostname, or FQDN.
   * IPv6 addresses are unbracketed. Ports are not allowed.
   * Max length of 253 as per RFC 1035.
   * @public
   */
  Endpoint: string | undefined;

  /**
   * Maximum number of concurrent backup streams per datastore.
   * @public
   */
  MaxConcurrentStreamsPerDatastore?: number | undefined;

  /**
   * Minimum percentage of free datastore space required for a backup to proceed.
   * Only one of percentage or GB may be passed.
   * @public
   */
  MinFreeDatastoreSpaceForBackupPercentage?: number | undefined;

  /**
   * Minimum GB of free datastore space required for a backup to proceed.
   * Only one of percentage or GB may be passed.
   * @public
   */
  MinFreeDatastoreSpaceForBackupGB?: number | undefined;
}

/**
 * The configuration for a VMware vCenter Server.
 * @public
 */
export interface ResourceProviderConfigurationForVmwareVcenter {
  /**
   * A network endpoint used to connect to a resource — can be an IP address, hostname, or FQDN.
   * IPv6 addresses are unbracketed. Ports are not allowed.
   * Max length of 253 as per RFC 1035.
   * @public
   */
  Endpoint: string | undefined;

  /**
   * Maximum number of concurrent backup streams per datastore.
   * @public
   */
  MaxConcurrentStreamsPerDatastore?: number | undefined;

  /**
   * Minimum percentage of free datastore space required for a backup to proceed.
   * Only one of percentage or GB may be passed.
   * @public
   */
  MinFreeDatastoreSpaceForBackupPercentage?: number | undefined;

  /**
   * Minimum GB of free datastore space required for a backup to proceed.
   * Only one of percentage or GB may be passed.
   * @public
   */
  MinFreeDatastoreSpaceForBackupGB?: number | undefined;

  /**
   * Maximum number of VMs that can be backed up concurrently from a vCenter.
   * @public
   */
  MaxConcurrentVmBackups?: number | undefined;
}

/**
 * The configuration for a resource provider, according to its type.
 * @public
 */
export type ResourceProviderConfiguration =
  | ResourceProviderConfiguration.MssqlServerMember
  | ResourceProviderConfiguration.NasShareMember
  | ResourceProviderConfiguration.OracledbClusterMember
  | ResourceProviderConfiguration.OracledbServerMember
  | ResourceProviderConfiguration.ServerHostMember
  | ResourceProviderConfiguration.VmwareEsxiMember
  | ResourceProviderConfiguration.VmwareVcenterMember
  | ResourceProviderConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ResourceProviderConfiguration {
  /**
   * The configuration for a Microsoft SQL Server.
   * @public
   */
  export interface MssqlServerMember {
    MssqlServer: ResourceProviderConfigurationForMssqlServer;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The configuration for a network-attached storage (NAS) share.
   * @public
   */
  export interface NasShareMember {
    MssqlServer?: never;
    NasShare: ResourceProviderConfigurationForNasShare;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The configuration for an Oracle database server.
   * @public
   */
  export interface OracledbServerMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer: ResourceProviderConfigurationForOracledbServer;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The configuration for an Oracle database cluster.
   * @public
   */
  export interface OracledbClusterMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster: ResourceProviderConfigurationForOracledbCluster;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The configuration for a server host.
   * @public
   */
  export interface ServerHostMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost: ResourceProviderConfigurationForServerHost;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The configuration for a VMware ESXi host.
   * @public
   */
  export interface VmwareEsxiMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi: ResourceProviderConfigurationForVmwareEsxi;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The configuration for a VMware vCenter Server.
   * @public
   */
  export interface VmwareVcenterMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter: ResourceProviderConfigurationForVmwareVcenter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    MssqlServer: (value: ResourceProviderConfigurationForMssqlServer) => T;
    NasShare: (value: ResourceProviderConfigurationForNasShare) => T;
    OracledbServer: (value: ResourceProviderConfigurationForOracledbServer) => T;
    OracledbCluster: (value: ResourceProviderConfigurationForOracledbCluster) => T;
    ServerHost: (value: ResourceProviderConfigurationForServerHost) => T;
    VmwareEsxi: (value: ResourceProviderConfigurationForVmwareEsxi) => T;
    VmwareVcenter: (value: ResourceProviderConfigurationForVmwareVcenter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The backup configuration for a Microsoft SQL Server database.
 * @public
 */
export interface ResourceTargetConfigurationForMssqlDatabase {
  /**
   * A required threshold, in days, that decides whether a backup job takes a full or an incremental backup.
   * When an on-demand or scheduled backup job runs, the job takes a full backup if the target's most recent
   * full backup is older than this many days; otherwise it takes an incremental backup, falling back to a
   * full backup if an incremental is not possible.
   * @public
   */
  FullBackupAfterDays: number | undefined;

  /**
   * An optional schedule expression that decides whether a backup job takes a full or an incremental backup.
   * When a backup job runs, the job takes a full backup if none has been taken since the most recent point
   * this expression matched. It is evaluated alongside `FullBackupAfterDays`; if either matches, a full backup
   * is taken. This is not a backup schedule and does not start backup jobs. Only cron expressions are supported.
   * Example: `cron(0 3 ? * SUN *)` for every Sunday at 03:00 UTC.
   * @public
   */
  FullBackupAfterScheduleExpression?: string | undefined;

  /**
   * Number of parallel streams to use for the backup.
   * @public
   */
  BackupStreamCount?: number | undefined;

  /**
   * Whether to take a copy-only backup, which does not disturb the normal backup sequence
   * (it does not reset the differential base or truncate the transaction log).
   * Used during migration from another backup solution.
   * @public
   */
  IsCopyOnlyFull: boolean | undefined;

  /**
   * If log backup is enabled, the frequency for log backup in minutes
   * @public
   */
  LogBackupFrequencyInMinutes?: number | undefined;
}

/**
 * The backup configuration for a network-attached storage (NAS) filesystem.
 * @public
 */
export interface ResourceTargetConfigurationForNasFilesystem {
  /**
   * Specifies whether unencrypted data transfer is allowed for the network-attached storage (NAS) filesystem.
   * @public
   */
  AllowUnencryptedDataTransfer: boolean | undefined;
}

/**
 * The backup configuration for an Oracle database.
 * @public
 */
export interface ResourceTargetConfigurationForOracledbDatabase {
  /**
   * A required threshold, in days, that decides whether a backup job takes a full or an incremental backup.
   * When an on-demand or scheduled backup job runs, the job takes a full backup if the target's most recent
   * full backup is older than this many days; otherwise it takes an incremental backup, falling back to a
   * full backup if an incremental is not possible.
   * @public
   */
  FullBackupAfterDays: number | undefined;

  /**
   * An optional schedule expression that decides whether a backup job takes a full or an incremental backup.
   * When a backup job runs, the job takes a full backup if none has been taken since the most recent point
   * this expression matched. It is evaluated alongside `FullBackupAfterDays`; if either matches, a full backup
   * is taken. This is not a backup schedule and does not start backup jobs. Only cron expressions are supported.
   * Example: `cron(0 3 ? * SUN *)` for every Sunday at 03:00 UTC.
   * @public
   */
  FullBackupAfterScheduleExpression?: string | undefined;

  /**
   * The number of backup channels to use for the Oracle database.
   * @public
   */
  BackupChannelCount?: number | undefined;

  /**
   * Hostname of the node to use as the backup leader.
   * @public
   */
  BackupNodeHostName?: string | undefined;

  /**
   * If log backup is enabled, the frequency for log backup in minutes
   * @public
   */
  LogBackupFrequencyInMinutes?: number | undefined;

  /**
   * The log retention period for the host in hours.
   * @public
   */
  LogRetentionOnHostInHours?: number | undefined;
}

/**
 * Script to run after a backup.
 * @public
 */
export interface ServerFilesystemPostBackupScript {
  /**
   * The parameters to pass to the backup script.
   * @public
   */
  ScriptParams?: string | undefined;

  /**
   * A relative path to a script within the `user_scripts` folder in the agent
   * installation directory on the server.
   * @public
   */
  ScriptPath: string | undefined;

  /**
   * The timeout for the backup script, in minutes.
   * @public
   */
  TimeoutInMinutes?: number | undefined;
}

/**
 * Script to run before a backup.
 * @public
 */
export interface ServerFilesystemPreBackupScript {
  /**
   * Specifies whether to continue the backup if the pre-backup script fails.
   * @public
   */
  ContinueBackupOnScriptFailure: boolean | undefined;

  /**
   * The parameters to pass to the backup script.
   * @public
   */
  ScriptParams?: string | undefined;

  /**
   * A relative path to a script within the `user_scripts` folder in the agent
   * installation directory on the server.
   * @public
   */
  ScriptPath: string | undefined;

  /**
   * The timeout for the backup script, in minutes.
   * @public
   */
  TimeoutInMinutes?: number | undefined;
}

/**
 * The backup configuration for a server filesystem.
 * @public
 */
export interface ResourceTargetConfigurationForServerFilesystem {
  /**
   * Backup consistency behavior for a server filesystem backup.
   * CRASH_CONSISTENT_* is only applicable to Windows servers.
   * @public
   */
  BackupConsistency?: ServerFilesystemBackupConsistency | undefined;

  /**
   * Script to run after a backup.
   * @public
   */
  PostBackupScript?: ServerFilesystemPostBackupScript | undefined;

  /**
   * Script to run before a backup.
   * @public
   */
  PreBackupScript?: ServerFilesystemPreBackupScript | undefined;
}

/**
 * The backup configuration for a VMware virtual machine.
 * @public
 */
export interface ResourceTargetConfigurationForVmwareVm {
  /**
   * The consistency behavior for the VMware virtual machine backup.
   * @public
   */
  BackupConsistency?: VmwareVmBackupConsistency | undefined;
}

/**
 * The default backup configurations for resource targets associated with a resource provider, by target type.
 * @public
 */
export interface ResourceTargetConfigurations {
  /**
   * The default backup configuration for a Microsoft SQL Server database.
   * @public
   */
  MssqlDatabase?: ResourceTargetConfigurationForMssqlDatabase | undefined;

  /**
   * The default backup configuration for a network-attached storage (NAS) filesystem.
   * @public
   */
  NasFilesystem?: ResourceTargetConfigurationForNasFilesystem | undefined;

  /**
   * The default backup configuration for an Oracle database.
   * @public
   */
  OracledbDatabase?: ResourceTargetConfigurationForOracledbDatabase | undefined;

  /**
   * The default backup configuration for a server filesystem.
   * @public
   */
  ServerFilesystem?: ResourceTargetConfigurationForServerFilesystem | undefined;

  /**
   * The default backup configuration for a VMware virtual machine.
   * @public
   */
  VmwareVm?: ResourceTargetConfigurationForVmwareVm | undefined;
}

/**
 * @public
 */
export interface CreateResourceProviderInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request is idempotent.
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The name of the resource provider.
   * @public
   */
  Name?: string | undefined;

  /**
   * The configuration of the resource provider.
   * @public
   */
  ProviderConfiguration: ResourceProviderConfiguration | undefined;

  /**
   * The type of resource provider.
   * @public
   */
  ProviderType: ResourceProviderType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Secrets Manager secret used to access the resource provider.
   * @public
   */
  SecretConfigurationArn?: string | undefined;

  /**
   * The tags to associate with the resource provider.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The default backup configurations for the resource provider's resource targets, by target type.
   * @public
   */
  TargetConfiguration: ResourceTargetConfigurations | undefined;

  /**
   * The tags to apply when the resource provider's resource targets are created.
   * @public
   */
  TargetTagsOnCreate?: Record<string, string> | undefined;

  /**
   * The tag keys whose values are synchronized from external resources to their resource targets.
   * @public
   */
  TargetTagKeysToSync?: string[] | undefined;

  /**
   * The number of days after which resource targets with a status of `NOT_FOUND` are automatically deleted.
   * @public
   */
  AutoDeleteNotFoundTargetsAfterDays?: number | undefined;
}

/**
 * @public
 */
export interface CreateResourceProviderOutput {
  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteApplianceInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * Specifies whether to delete the appliance without waiting for the appliance to confirm the deletion.
   * You can force deletion only when the appliance management status is `DISCONNECTED` or `DELETE_FAILED`.
   * @public
   */
  Force?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteApplianceOutput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The management status of the appliance.
   * @public
   */
  ApplianceManagementStatus: ApplianceManagementStatus | undefined;
}

/**
 * @public
 */
export interface DeleteNodeInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteNodeOutput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;

  /**
   * The management status of the appliance node.
   * @public
   */
  NodeManagementStatus: NodeManagementStatus | undefined;
}

/**
 * @public
 */
export interface DeleteResourceProviderInput {
  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourceProviderOutput {}

/**
 * @public
 */
export interface DeleteResourceTargetInput {
  /**
   * The Amazon Resource Name (ARN) of the resource target.
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourceTargetOutput {}

/**
 * @public
 */
export interface GetActivationCredentialsInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;
}

/**
 * @public
 */
export interface GetActivationCredentialsOutput {
  /**
   * The appliance image to deploy: the Amazon Machine Image (AMI) ID for an `EC2` appliance, or the URL to
   * download the Open Virtual Appliance (OVA) image for a `VMWARE` appliance.
   * @public
   */
  Image?: string | undefined;

  /**
   * The URL to download the root certificate for the appliance's Open Virtual Appliance (OVA) image.
   * @public
   */
  AwsOvaImageRootCertificateDownloadUrl?: string | undefined;

  /**
   * The date and time that the activation token expires.
   * @public
   */
  ActivationTokenExpiresAt: Date | undefined;

  /**
   * The token used to activate the appliance.
   * @public
   */
  ActivationToken: string | undefined;
}

/**
 * @public
 */
export interface GetAgentDownloadInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The platform and installation format for the agent download.
   * @public
   */
  Platform: AgentPlatform | undefined;
}

/**
 * @public
 */
export interface GetAgentDownloadOutput {
  /**
   * The URL to download the agent installer.
   * @public
   */
  AgentDownloadUrl: string | undefined;

  /**
   * The version of the agent available for download.
   * @public
   */
  AgentVersion: string | undefined;

  /**
   * Public URL of the certificate that signed the installer.
   * @public
   */
  SigningCertificateDownloadUrl?: string | undefined;

  /**
   * Presigned URL for this appliance's agent certificate bundle, passed to the agent
   * installer. Valid for 15 minutes.
   * @public
   */
  AgentCertificateBundleDownloadUrl?: string | undefined;
}

/**
 * @public
 */
export interface GetAgentUpgradeSettingsInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;
}

/**
 * @public
 */
export interface GetAgentUpgradeSettingsOutput {
  /**
   * Specifies whether automatic agent upgrades are enabled for the appliance.
   * @public
   */
  EnableAutoUpgrade: boolean | undefined;

  /**
   * Hour of day in UTC (0-23 inclusive).
   * @public
   */
  StartHourUtc?: number | undefined;

  /**
   * Hour of day in UTC (0-23 inclusive).
   * @public
   */
  EndHourUtc?: number | undefined;
}

/**
 * @public
 */
export interface GetApplianceInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;
}

/**
 * @public
 */
export interface GetApplianceOutput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The name of the appliance.
   * @public
   */
  ApplianceName: string | undefined;

  /**
   * The environment in which the appliance runs.
   * @public
   */
  EnvironmentType: ApplianceEnvironmentType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role used by the
   * appliance.
   * @public
   */
  ApplianceIamRoleArn: string | undefined;

  /**
   * The number of node failures that the appliance can tolerate.
   * @public
   */
  NodeFaultTolerance: number | undefined;

  /**
   * The network configuration of the appliance.
   * @public
   */
  NetworkConfiguration: ApplianceNetworkConfigurationForGetAppliance | undefined;

  /**
   * The management status of the appliance.
   * @public
   */
  ApplianceManagementStatus: ApplianceManagementStatus | undefined;

  /**
   * The operation mode of the appliance.
   * @public
   */
  ApplianceOperationMode: ApplianceOperationMode | undefined;

  /**
   * The health status of the appliance.
   * @public
   */
  HealthStatus?: ApplianceHealthStatus | undefined;

  /**
   * The notifications for the appliance.
   * @public
   */
  Notifications?: Notification[] | undefined;

  /**
   * The date and time that the appliance was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the appliance was deleted.
   * @public
   */
  DeletedAt?: Date | undefined;

  /**
   * The date and time that the appliance was last patched.
   * @public
   */
  PatchedAt?: Date | undefined;

  /**
   * The software version of the appliance.
   * @public
   */
  SoftwareVersion?: string | undefined;

  /**
   * The tags associated with the resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Describes a backup rule used to calculate appliance sizing recommendations.
 * @public
 */
export interface SizingBackupRule {
  /**
   * The interval between backups, in the units specified by `FrequencyUnit`. Specify `Frequency` and
   * `FrequencyUnit` together.
   * @public
   */
  Frequency?: number | undefined;

  /**
   * The unit of the backup frequency specified by `Frequency`.
   * @public
   */
  FrequencyUnit?: SizingIntervalUnit | undefined;

  /**
   * The backup retention period used in the sizing calculation, in days.
   * @public
   */
  DeleteAfterDays?: number | undefined;

  /**
   * Specifies whether continuous backup is included in the sizing calculation.
   * @public
   */
  EnableContinuousBackup?: boolean | undefined;

  /**
   * The interval between log backups used in the sizing calculation, in minutes.
   * @public
   */
  LogBackupFrequencyInMinutes?: number | undefined;
}

/**
 * The database backup configuration used to calculate appliance sizing recommendations.
 * @public
 */
export interface SizingDatabaseBackupConfiguration {
  /**
   * The backup rules used in the sizing calculation.
   * @public
   */
  BackupRules: SizingBackupRule[] | undefined;

  /**
   * The full backup threshold used in the sizing calculation, in days.
   * @public
   */
  FullBackupAfterDays: number | undefined;

  /**
   * The amount of transaction log data that the database generates each day, as a percentage of the
   * database size. Required when a backup rule has `EnableContinuousBackup` set to `true`, and not allowed
   * otherwise.
   * @public
   */
  LogChangeRatePercent?: number | undefined;
}

/**
 * The network-attached storage (NAS) backup configuration used to calculate appliance sizing recommendations.
 * @public
 */
export interface SizingNasBackupConfiguration {
  /**
   * The data profile of the network-attached storage (NAS) workload used in the sizing calculation.
   * @public
   */
  DataProfile: SizingNasDataProfile | undefined;

  /**
   * The initial number of files in the network-attached storage (NAS) workload, in millions.
   * @public
   */
  InitialFileCountInMillions: number | undefined;

  /**
   * The backup rules used in the sizing calculation.
   * @public
   */
  BackupRules: SizingBackupRule[] | undefined;
}

/**
 * The backup configuration for a virtual machine or physical server workload used for appliance sizing.
 * @public
 */
export interface SizingStandardBackupConfiguration {
  /**
   * The backup rules used in the sizing calculation.
   * @public
   */
  BackupRules: SizingBackupRule[] | undefined;
}

/**
 * The backup configuration for a workload used to calculate appliance sizing recommendations.
 * @public
 */
export type SizingBackupConfiguration =
  | SizingBackupConfiguration.MssqlDatabaseMember
  | SizingBackupConfiguration.NasMember
  | SizingBackupConfiguration.OracleDatabaseMember
  | SizingBackupConfiguration.PhysicalServerMember
  | SizingBackupConfiguration.VmwareVmMember
  | SizingBackupConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace SizingBackupConfiguration {
  /**
   * The backup configuration for a VMware virtual machine workload.
   * @public
   */
  export interface VmwareVmMember {
    VmwareVm: SizingStandardBackupConfiguration;
    MssqlDatabase?: never;
    OracleDatabase?: never;
    Nas?: never;
    PhysicalServer?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for a Microsoft SQL Server database workload.
   * @public
   */
  export interface MssqlDatabaseMember {
    VmwareVm?: never;
    MssqlDatabase: SizingDatabaseBackupConfiguration;
    OracleDatabase?: never;
    Nas?: never;
    PhysicalServer?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for an Oracle database workload.
   * @public
   */
  export interface OracleDatabaseMember {
    VmwareVm?: never;
    MssqlDatabase?: never;
    OracleDatabase: SizingDatabaseBackupConfiguration;
    Nas?: never;
    PhysicalServer?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for a network-attached storage (NAS) workload.
   * @public
   */
  export interface NasMember {
    VmwareVm?: never;
    MssqlDatabase?: never;
    OracleDatabase?: never;
    Nas: SizingNasBackupConfiguration;
    PhysicalServer?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for a physical server workload.
   * @public
   */
  export interface PhysicalServerMember {
    VmwareVm?: never;
    MssqlDatabase?: never;
    OracleDatabase?: never;
    Nas?: never;
    PhysicalServer: SizingStandardBackupConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    VmwareVm?: never;
    MssqlDatabase?: never;
    OracleDatabase?: never;
    Nas?: never;
    PhysicalServer?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    VmwareVm: (value: SizingStandardBackupConfiguration) => T;
    MssqlDatabase: (value: SizingDatabaseBackupConfiguration) => T;
    OracleDatabase: (value: SizingDatabaseBackupConfiguration) => T;
    Nas: (value: SizingNasBackupConfiguration) => T;
    PhysicalServer: (value: SizingStandardBackupConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Describes a workload used to calculate appliance sizing recommendations.
 * @public
 */
export interface SizingWorkload {
  /**
   * The initial size of the workload, in tebibytes (TiB).
   * @public
   */
  InitialSizeTiB: number | undefined;

  /**
   * The percentage of the workload's data that changes each day.
   * @public
   */
  ChangeRatePercent: number | undefined;

  /**
   * The annual growth rate of the workload, as a percentage.
   * @public
   */
  AnnualGrowthRatePercent: number | undefined;

  /**
   * The backup completion window for the workload, in minutes.
   * @public
   */
  CompletionWindowMinutes?: number | undefined;

  /**
   * Specifies whether copying backups to the cloud is included in the sizing calculation.
   * @public
   */
  EnableCopyToCloud?: boolean | undefined;

  /**
   * The backup configuration for the workload used in the sizing calculation.
   * @public
   */
  BackupConfiguration: SizingBackupConfiguration | undefined;
}

/**
 * @public
 */
export interface GetApplianceSizingRecommendationInput {
  /**
   * The workloads for which to calculate appliance sizing recommendations.
   * @public
   */
  Workloads: SizingWorkload[] | undefined;

  /**
   * The number of years for which to calculate appliance sizing projections.
   * @public
   */
  ProjectionYears: number | undefined;

  /**
   * The number of node failures that the appliance can tolerate.
   * @public
   */
  NodeFaultTolerance?: number | undefined;

  /**
   * The type of appliance node to use in the sizing calculation.
   * @public
   */
  NodeType: SizingNodeType | undefined;
}

/**
 * Contains the recommended node count and storage capacity for one year of a sizing projection.
 * @public
 */
export interface SizingProjection {
  /**
   * The year of the projection period that this projection describes, numbered from 1 to the value of
   * `ProjectionYears`.
   * @public
   */
  Year: number | undefined;

  /**
   * The recommended number of appliance nodes for the projection year.
   * @public
   */
  RequiredNodeCount: number | undefined;

  /**
   * The recommended data storage capacity per node, in tebibytes (TiB).
   * @public
   */
  DataStorageSizeTiBPerNode: number | undefined;

  /**
   * The recommended metadata storage capacity per node, in tebibytes (TiB).
   * @public
   */
  MetadataStorageSizeTiBPerNode: number | undefined;
}

/**
 * @public
 */
export interface GetApplianceSizingRecommendationOutput {
  /**
   * The yearly appliance sizing projections for the specified workloads.
   * @public
   */
  Projections: SizingProjection[] | undefined;
}

/**
 * @public
 */
export interface GetNodeInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;
}

/**
 * @public
 */
export interface GetNodeOutput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;

  /**
   * The IP address of the appliance node.
   * @public
   */
  IpAddress: string | undefined;

  /**
   * The environment in which the appliance runs.
   * @public
   */
  EnvironmentType: ApplianceEnvironmentType | undefined;

  /**
   * The management status of the appliance node.
   * @public
   */
  NodeManagementStatus: NodeManagementStatus | undefined;

  /**
   * The health status of the appliance node.
   * @public
   */
  HealthStatus?: NodeHealthStatus | undefined;

  /**
   * The notifications for the appliance node.
   * @public
   */
  Notifications?: Notification[] | undefined;

  /**
   * The date and time that the appliance node was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the appliance node was deleted.
   * @public
   */
  DeletedAt?: Date | undefined;

  /**
   * The software version of the appliance node.
   * @public
   */
  SoftwareVersion?: string | undefined;

  /**
   * The tags associated with the resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetResourceProviderInput {
  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;
}

/**
 * Contains metadata about a Microsoft SQL Server.
 * @public
 */
export interface ResourceProviderMetadataForMssqlServer {
  /**
   * The number of databases on the resource provider.
   * @public
   */
  DatabaseCount?: number | undefined;

  /**
   * The number of Microsoft SQL Server instances on the resource provider.
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The name of the operating system on the resource provider.
   * @public
   */
  OsName?: string | undefined;

  /**
   * The type of operating system on the resource provider.
   * @public
   */
  OsType?: string | undefined;
}

/**
 * Contains metadata about a network-attached storage (NAS) share.
 * @public
 */
export interface ResourceProviderMetadataForNasShare {}

/**
 * Contains metadata about an Oracle database cluster.
 * @public
 */
export interface ResourceProviderMetadataForOracledbCluster {
  /**
   * The number of nodes in the Oracle database cluster.
   * @public
   */
  ClusterNodeCount?: number | undefined;

  /**
   * The number of databases on the resource provider.
   * @public
   */
  DatabaseCount?: number | undefined;
}

/**
 * Contains metadata about an Oracle database server.
 * @public
 */
export interface ResourceProviderMetadataForOracledbServer {
  /**
   * The number of databases on the resource provider.
   * @public
   */
  DatabaseCount?: number | undefined;

  /**
   * The name of the operating system on the resource provider.
   * @public
   */
  OsName?: string | undefined;

  /**
   * The software version of the Oracle database.
   * @public
   */
  SoftwareVersion?: string | undefined;
}

/**
 * Contains metadata about a server host.
 * @public
 */
export interface ResourceProviderMetadataForServerHost {
  /**
   * The logical size of the server host, in bytes.
   * @public
   */
  LogicalSizeInBytes?: number | undefined;

  /**
   * The name of the operating system on the resource provider.
   * @public
   */
  OsName?: string | undefined;

  /**
   * The type of operating system on the resource provider.
   * @public
   */
  OsType?: string | undefined;
}

/**
 * Contains metadata about a VMware ESXi host.
 * @public
 */
export interface ResourceProviderMetadataForVmwareEsxi {}

/**
 * Contains metadata about a VMware vCenter Server.
 * @public
 */
export interface ResourceProviderMetadataForVmwareVcenter {}

/**
 * Contains metadata about a resource provider, according to its type.
 * @public
 */
export type ResourceProviderMetadata =
  | ResourceProviderMetadata.MssqlServerMember
  | ResourceProviderMetadata.NasShareMember
  | ResourceProviderMetadata.OracledbClusterMember
  | ResourceProviderMetadata.OracledbServerMember
  | ResourceProviderMetadata.ServerHostMember
  | ResourceProviderMetadata.VmwareEsxiMember
  | ResourceProviderMetadata.VmwareVcenterMember
  | ResourceProviderMetadata.$UnknownMember;

/**
 * @public
 */
export namespace ResourceProviderMetadata {
  /**
   * The metadata for a Microsoft SQL Server.
   * @public
   */
  export interface MssqlServerMember {
    MssqlServer: ResourceProviderMetadataForMssqlServer;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The metadata for a network-attached storage (NAS) share.
   * @public
   */
  export interface NasShareMember {
    MssqlServer?: never;
    NasShare: ResourceProviderMetadataForNasShare;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The metadata for an Oracle database server.
   * @public
   */
  export interface OracledbServerMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer: ResourceProviderMetadataForOracledbServer;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The metadata for an Oracle database cluster.
   * @public
   */
  export interface OracledbClusterMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster: ResourceProviderMetadataForOracledbCluster;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The metadata for a server host.
   * @public
   */
  export interface ServerHostMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost: ResourceProviderMetadataForServerHost;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The metadata for a VMware ESXi host.
   * @public
   */
  export interface VmwareEsxiMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi: ResourceProviderMetadataForVmwareEsxi;
    VmwareVcenter?: never;
    $unknown?: never;
  }

  /**
   * The metadata for a VMware vCenter Server.
   * @public
   */
  export interface VmwareVcenterMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter: ResourceProviderMetadataForVmwareVcenter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    MssqlServer?: never;
    NasShare?: never;
    OracledbServer?: never;
    OracledbCluster?: never;
    ServerHost?: never;
    VmwareEsxi?: never;
    VmwareVcenter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    MssqlServer: (value: ResourceProviderMetadataForMssqlServer) => T;
    NasShare: (value: ResourceProviderMetadataForNasShare) => T;
    OracledbServer: (value: ResourceProviderMetadataForOracledbServer) => T;
    OracledbCluster: (value: ResourceProviderMetadataForOracledbCluster) => T;
    ServerHost: (value: ResourceProviderMetadataForServerHost) => T;
    VmwareEsxi: (value: ResourceProviderMetadataForVmwareEsxi) => T;
    VmwareVcenter: (value: ResourceProviderMetadataForVmwareVcenter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetResourceProviderOutput {
  /**
   * The compliance status of the resource provider's agent version.
   * @public
   */
  AgentComplianceStatus?: ResourceProviderAgentComplianceStatus | undefined;

  /**
   * The status of the resource provider's agent upgrade.
   * @public
   */
  AgentUpgradeStatus?: ResourceProviderAgentUpgradeStatus | undefined;

  /**
   * The message describing the status of the resource provider's agent upgrade.
   * @public
   */
  AgentUpgradeStatusMessage?: string | undefined;

  /**
   * The current version of the resource provider's agent.
   * @public
   */
  AgentVersionCurrent?: string | undefined;

  /**
   * The latest version of the agent available for the resource provider.
   * @public
   */
  AgentVersionLatest?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;

  /**
   * The date and time that the resource provider was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the resource provider's most recent synchronization started.
   * @public
   */
  LastSyncStartedAt?: Date | undefined;

  /**
   * The date and time that the resource provider's most recent synchronization completed.
   * @public
   */
  LastSyncCompletedAt?: Date | undefined;

  /**
   * The name of the resource provider.
   * @public
   */
  Name?: string | undefined;

  /**
   * The configuration of the resource provider.
   * @public
   */
  ProviderConfiguration: ResourceProviderConfiguration | undefined;

  /**
   * The metadata describing the resource provider.
   * @public
   */
  ProviderMetadata?: ResourceProviderMetadata | undefined;

  /**
   * The type of resource provider.
   * @public
   */
  ProviderType: ResourceProviderType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Secrets Manager secret used to access the resource provider.
   * @public
   */
  SecretConfigurationArn?: string | undefined;

  /**
   * The status of the resource provider.
   * @public
   */
  Status: ResourceProviderStatus | undefined;

  /**
   * The message describing the status of the resource provider.
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The default backup configurations for the resource provider's resource targets, by target type.
   * @public
   */
  TargetConfiguration: ResourceTargetConfigurations | undefined;

  /**
   * The tags to apply when the resource provider's resource targets are created.
   * @public
   */
  TargetTagsOnCreate?: Record<string, string> | undefined;

  /**
   * The tag keys whose values are synchronized from external resources to their resource targets.
   * @public
   */
  TargetTagKeysToSync?: string[] | undefined;

  /**
   * The number of days after which resource targets with a status of `NOT_FOUND` are automatically deleted.
   * @public
   */
  AutoDeleteNotFoundTargetsAfterDays?: number | undefined;

  /**
   * The date and time that the resource provider was last updated.
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetResourceTargetInput {
  /**
   * The Amazon Resource Name (ARN) of the resource target.
   * @public
   */
  Arn: string | undefined;
}

/**
 * The backup configuration for a resource target, according to its type.
 * @public
 */
export type ResourceTargetConfiguration =
  | ResourceTargetConfiguration.MssqlDatabaseMember
  | ResourceTargetConfiguration.NasFilesystemMember
  | ResourceTargetConfiguration.OracledbDatabaseMember
  | ResourceTargetConfiguration.ServerFilesystemMember
  | ResourceTargetConfiguration.VmwareVmMember
  | ResourceTargetConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ResourceTargetConfiguration {
  /**
   * The backup configuration for a Microsoft SQL Server database.
   * @public
   */
  export interface MssqlDatabaseMember {
    MssqlDatabase: ResourceTargetConfigurationForMssqlDatabase;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for a network-attached storage (NAS) filesystem.
   * @public
   */
  export interface NasFilesystemMember {
    MssqlDatabase?: never;
    NasFilesystem: ResourceTargetConfigurationForNasFilesystem;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for an Oracle database.
   * @public
   */
  export interface OracledbDatabaseMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase: ResourceTargetConfigurationForOracledbDatabase;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for a server filesystem.
   * @public
   */
  export interface ServerFilesystemMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem: ResourceTargetConfigurationForServerFilesystem;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The backup configuration for a VMware virtual machine.
   * @public
   */
  export interface VmwareVmMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm: ResourceTargetConfigurationForVmwareVm;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    MssqlDatabase: (value: ResourceTargetConfigurationForMssqlDatabase) => T;
    NasFilesystem: (value: ResourceTargetConfigurationForNasFilesystem) => T;
    OracledbDatabase: (value: ResourceTargetConfigurationForOracledbDatabase) => T;
    ServerFilesystem: (value: ResourceTargetConfigurationForServerFilesystem) => T;
    VmwareVm: (value: ResourceTargetConfigurationForVmwareVm) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains metadata about a Microsoft SQL Server database.
 * @public
 */
export interface ResourceTargetMetadataForMssqlDatabase {
  /**
   * The compatibility level of the Microsoft SQL Server database.
   * @public
   */
  CompatibilityLevel?: string | undefined;

  /**
   * The name of the database.
   * @public
   */
  DatabaseName?: string | undefined;

  /**
   * The identifier of the database.
   * @public
   */
  DatabaseIdentifier?: string | undefined;

  /**
   * The FILESTREAM status of the Microsoft SQL Server database.
   * @public
   */
  FilestreamStatus?: string | undefined;

  /**
   * The name of the Microsoft SQL Server instance that contains the database.
   * @public
   */
  InstanceName?: string | undefined;

  /**
   * Specifies whether the database is a system database.
   * @public
   */
  IsSystemDb?: boolean | undefined;

  /**
   * The logical size of the database, in bytes.
   * @public
   */
  LogicalSizeInBytes?: number | undefined;

  /**
   * The recovery model of the Microsoft SQL Server database.
   * @public
   */
  RecoveryModel?: MssqlDatabaseRecoveryModel | undefined;

  /**
   * The software version of Microsoft SQL Server.
   * @public
   */
  SoftwareVersion?: string | undefined;

  /**
   * Specifies whether transparent data encryption is enabled for the database.
   * @public
   */
  TransparentDataEncryptionEnabled?: boolean | undefined;
}

/**
 * Contains metadata about a network-attached storage (NAS) filesystem.
 * @public
 */
export interface ResourceTargetMetadataForNasFilesystem {}

/**
 * Contains metadata about an Oracle database.
 * @public
 */
export interface ResourceTargetMetadataForOracledbDatabase {
  /**
   * The name of the database.
   * @public
   */
  DatabaseName?: string | undefined;

  /**
   * The identifier of the database.
   * @public
   */
  DatabaseIdentifier?: string | undefined;

  /**
   * The logical size of the database, in bytes.
   * @public
   */
  LogicalSizeInBytes?: number | undefined;

  /**
   * The software version of the Oracle database.
   * @public
   */
  SoftwareVersion?: string | undefined;

  /**
   * Specifies whether transparent data encryption is enabled for the database.
   * @public
   */
  TransparentDataEncryptionEnabled?: boolean | undefined;
}

/**
 * Contains metadata about a server filesystem.
 * @public
 */
export interface ResourceTargetMetadataForServerFilesystem {}

/**
 * Contains metadata about a VMware virtual machine.
 * @public
 */
export interface ResourceTargetMetadataForVmwareVm {
  /**
   * The type of guest operating system on the virtual machine.
   * @public
   */
  GuestOsType?: string | undefined;

  /**
   * The IP address of the virtual machine.
   * @public
   */
  IpAddress?: string | undefined;

  /**
   * The logical size of the virtual machine, in bytes.
   * @public
   */
  LogicalSizeInBytes?: number | undefined;

  /**
   * The path of the resource pool that contains the virtual machine.
   * @public
   */
  ResourcePoolPath?: string | undefined;

  /**
   * The virtual hardware version of the virtual machine.
   * @public
   */
  VirtualHardwareVersion?: string | undefined;

  /**
   * The path of the folder that contains the virtual machine.
   * @public
   */
  VmFolderPath?: string | undefined;

  /**
   * The name of the virtual machine.
   * @public
   */
  VmName?: string | undefined;

  /**
   * VMware managed object ID (e.g., `host-1`, `vm-1`, etc.)
   * @public
   */
  VmMoId?: string | undefined;

  /**
   * The status of VMware Tools on the virtual machine.
   * @public
   */
  VmwareToolsStatus?: string | undefined;
}

/**
 * Contains metadata about a resource target, according to its type.
 * @public
 */
export type ResourceTargetMetadata =
  | ResourceTargetMetadata.MssqlDatabaseMember
  | ResourceTargetMetadata.NasFilesystemMember
  | ResourceTargetMetadata.OracledbDatabaseMember
  | ResourceTargetMetadata.ServerFilesystemMember
  | ResourceTargetMetadata.VmwareVmMember
  | ResourceTargetMetadata.$UnknownMember;

/**
 * @public
 */
export namespace ResourceTargetMetadata {
  /**
   * The metadata for a Microsoft SQL Server database.
   * @public
   */
  export interface MssqlDatabaseMember {
    MssqlDatabase: ResourceTargetMetadataForMssqlDatabase;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The metadata for a network-attached storage (NAS) filesystem.
   * @public
   */
  export interface NasFilesystemMember {
    MssqlDatabase?: never;
    NasFilesystem: ResourceTargetMetadataForNasFilesystem;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The metadata for an Oracle database.
   * @public
   */
  export interface OracledbDatabaseMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase: ResourceTargetMetadataForOracledbDatabase;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The metadata for a server filesystem.
   * @public
   */
  export interface ServerFilesystemMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem: ResourceTargetMetadataForServerFilesystem;
    VmwareVm?: never;
    $unknown?: never;
  }

  /**
   * The metadata for a VMware virtual machine.
   * @public
   */
  export interface VmwareVmMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm: ResourceTargetMetadataForVmwareVm;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    MssqlDatabase?: never;
    NasFilesystem?: never;
    OracledbDatabase?: never;
    ServerFilesystem?: never;
    VmwareVm?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    MssqlDatabase: (value: ResourceTargetMetadataForMssqlDatabase) => T;
    NasFilesystem: (value: ResourceTargetMetadataForNasFilesystem) => T;
    OracledbDatabase: (value: ResourceTargetMetadataForOracledbDatabase) => T;
    ServerFilesystem: (value: ResourceTargetMetadataForServerFilesystem) => T;
    VmwareVm: (value: ResourceTargetMetadataForVmwareVm) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetResourceTargetOutput {
  /**
   * The Amazon Resource Name (ARN) of the resource target.
   * @public
   */
  Arn: string | undefined;

  /**
   * The date and time that the resource target was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The identifier of the resource target in the external system.
   * @public
   */
  ExternalIdentifier?: string | undefined;

  /**
   * The name of the resource target in the external system.
   * @public
   */
  ExternalName?: string | undefined;

  /**
   * The date and time that the resource target was last synchronized with its resource provider.
   * @public
   */
  LastSyncedAt?: Date | undefined;

  /**
   * The name of the resource target.
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource target's provider.
   * @public
   */
  ProviderArn: string | undefined;

  /**
   * The type of resource provider.
   * @public
   */
  ProviderType: ResourceProviderType | undefined;

  /**
   * The status of the resource target.
   * @public
   */
  Status: ResourceTargetStatus | undefined;

  /**
   * The message describing the status of the resource target.
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The backup configuration for the resource target.
   * @public
   */
  TargetConfiguration?: ResourceTargetConfiguration | undefined;

  /**
   * The source of the resource target's backup configuration.
   * @public
   */
  TargetConfigurationSource: ResourceTargetConfigurationSource | undefined;

  /**
   * The metadata describing the resource target.
   * @public
   */
  TargetMetadata?: ResourceTargetMetadata | undefined;

  /**
   * The type of resource target.
   * @public
   */
  TargetType: ResourceTargetType | undefined;

  /**
   * The date and time that the resource target was last updated.
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAppliancesInput {
  /**
   * The maximum number of results to return in a single response.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned by a previous call to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAppliancesOutput {
  /**
   * The list of appliance summaries.
   * @public
   */
  Appliances: ApplianceListMember[] | undefined;

  /**
   * The token to use to retrieve the next page of results. If there are no additional results, this value
   * is not returned.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDisksInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned by a previous call to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains information about a disk attached to an appliance node.
 * @public
 */
export interface ListDisksDiskSummary {
  /**
   * The identifier of the disk attached to the appliance node.
   * @public
   */
  DiskIdentifier: string | undefined;

  /**
   * The device path of the disk on the appliance node.
   * @public
   */
  DevicePath: string | undefined;

  /**
   * The size of the disk, in bytes.
   * @public
   */
  SizeInBytes: number | undefined;

  /**
   * The association status of the disk.
   * @public
   */
  Status: DiskStatus | undefined;

  /**
   * The date and time that the disk was associated with the appliance node.
   * @public
   */
  AssociatedAt?: Date | undefined;

  /**
   * The type of storage provided by the disk.
   * @public
   */
  DiskType?: DiskType | undefined;
}

/**
 * @public
 */
export interface ListDisksOutput {
  /**
   * The list of disks attached to the appliance node.
   * @public
   */
  Disks: ListDisksDiskSummary[] | undefined;

  /**
   * The token to use to retrieve the next page of results. If there are no additional results, this value
   * is not returned.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNodesInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned by a previous call to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNodesOutput {
  /**
   * The list of nodes belonging to the appliance.
   * @public
   */
  Nodes: ApplianceNodeListMember[] | undefined;

  /**
   * The token to use to retrieve the next page of results. If there are no additional results, this value
   * is not returned.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourceProvidersInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance by which to filter the results.
   * @public
   */
  ApplianceArn?: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned by a previous call to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The resource provider type by which to filter the results.
   * @public
   */
  ResourceProviderType?: ResourceProviderType | undefined;
}

/**
 * Contains summary information about a resource provider.
 * @public
 */
export interface ResourceProviderListItem {
  /**
   * The compliance status of the resource provider's agent version.
   * @public
   */
  AgentComplianceStatus?: ResourceProviderAgentComplianceStatus | undefined;

  /**
   * The status of the resource provider's agent upgrade.
   * @public
   */
  AgentUpgradeStatus?: ResourceProviderAgentUpgradeStatus | undefined;

  /**
   * The message describing the status of the resource provider's agent upgrade.
   * @public
   */
  AgentUpgradeStatusMessage?: string | undefined;

  /**
   * The current version of the resource provider's agent.
   * @public
   */
  AgentVersionCurrent?: string | undefined;

  /**
   * The latest version of the agent available for the resource provider.
   * @public
   */
  AgentVersionLatest?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;

  /**
   * The date and time that the resource provider was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the resource provider's most recent synchronization started.
   * @public
   */
  LastSyncStartedAt?: Date | undefined;

  /**
   * The date and time that the resource provider's most recent synchronization completed.
   * @public
   */
  LastSyncCompletedAt?: Date | undefined;

  /**
   * The name of the resource provider.
   * @public
   */
  Name?: string | undefined;

  /**
   * The type of resource provider.
   * @public
   */
  ProviderType: ResourceProviderType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Secrets Manager secret used to access the resource provider.
   * @public
   */
  SecretConfigurationArn?: string | undefined;

  /**
   * The status of the resource provider.
   * @public
   */
  Status: ResourceProviderStatus | undefined;

  /**
   * The message describing the status of the resource provider.
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The date and time that the resource provider was last updated.
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListResourceProvidersOutput {
  /**
   * The token to use to retrieve the next page of results. If there are no additional results, this value
   * is not returned.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The list of resource provider summaries.
   * @public
   */
  Items: ResourceProviderListItem[] | undefined;
}

/**
 * @public
 */
export interface ListResourceTargetsInput {
  /**
   * The maximum number of results to return in a single response.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned by a previous call to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource provider by which to filter the results.
   * @public
   */
  ResourceProviderArn?: string | undefined;

  /**
   * The resource target type by which to filter the results.
   * @public
   */
  ResourceTargetType?: ResourceTargetType | undefined;
}

/**
 * Contains summary information about a resource target.
 * @public
 */
export interface ResourceTargetListItem {
  /**
   * The Amazon Resource Name (ARN) of the resource target.
   * @public
   */
  Arn: string | undefined;

  /**
   * The date and time that the resource target was created.
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The identifier of the resource target in the external system.
   * @public
   */
  ExternalIdentifier?: string | undefined;

  /**
   * The name of the resource target in the external system.
   * @public
   */
  ExternalName?: string | undefined;

  /**
   * The date and time that the resource target was last synchronized with its resource provider.
   * @public
   */
  LastSyncedAt?: Date | undefined;

  /**
   * The name of the resource target.
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the resource target's provider.
   * @public
   */
  ProviderArn: string | undefined;

  /**
   * The type of resource provider.
   * @public
   */
  ProviderType: ResourceProviderType | undefined;

  /**
   * The status of the resource target.
   * @public
   */
  Status: ResourceTargetStatus | undefined;

  /**
   * The message describing the status of the resource target.
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The type of resource target.
   * @public
   */
  TargetType: ResourceTargetType | undefined;

  /**
   * The date and time that the resource target was last updated.
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListResourceTargetsOutput {
  /**
   * The list of resource target summaries.
   * @public
   */
  Items: ResourceTargetListItem[] | undefined;

  /**
   * The token to use to retrieve the next page of results. If there are no additional results, this value
   * is not returned.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsOutput {
  /**
   * The tags associated with the resource.
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutAgentUpgradeSettingsInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * Specifies whether automatic agent upgrades are enabled for the appliance.
   * @public
   */
  EnableAutoUpgrade: boolean | undefined;

  /**
   * Hour of day in UTC (0-23 inclusive).
   * @public
   */
  StartHourUtc?: number | undefined;

  /**
   * Hour of day in UTC (0-23 inclusive).
   * @public
   */
  EndHourUtc?: number | undefined;
}

/**
 * @public
 */
export interface PutAgentUpgradeSettingsOutput {}

/**
 * @public
 */
export interface StartResourceProviderAgentUpgradeInput {
  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface StartResourceProviderAgentUpgradeOutput {
  /**
   * The date and time that the resource provider's agent upgrade started.
   * @public
   */
  UpgradeStartedAt?: Date | undefined;
}

/**
 * @public
 */
export interface StartResourceProviderMigrationInput {
  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the appliance to which the resource provider is migrated.
   * @public
   */
  DestinationApplianceArn: string | undefined;
}

/**
 * @public
 */
export interface StartResourceProviderMigrationOutput {
  /**
   * The date and time that migration of the resource provider started.
   * @public
   */
  MigrationStartedAt?: Date | undefined;
}

/**
 * @public
 */
export interface StartResourceProviderSyncInput {
  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface StartResourceProviderSyncOutput {
  /**
   * The date and time that synchronization of the resource provider's resource targets started.
   * @public
   */
  SyncStartedAt?: Date | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The tags to add or update on the resource.
   * @public
   */
  Tags: Record<string, string> | undefined;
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
   * The Amazon Resource Name (ARN) of the resource.
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The keys of the tags to remove from the resource.
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}

/**
 * @public
 */
export interface UpdateApplianceInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The name of the appliance.
   * @public
   */
  ApplianceName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role used by the
   * appliance.
   * @public
   */
  ApplianceIamRoleArn?: string | undefined;

  /**
   * The number of node failures that the appliance can tolerate.
   * @public
   */
  NodeFaultTolerance?: number | undefined;

  /**
   * The network configuration of the appliance.
   * @public
   */
  NetworkConfiguration?: ApplianceNetworkConfigurationForUpdate | undefined;

  /**
   * The operation mode of the appliance.
   * @public
   */
  ApplianceOperationMode?: ApplianceOperationModeForUpdate | undefined;
}

/**
 * @public
 */
export interface UpdateApplianceOutput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The name of the appliance.
   * @public
   */
  ApplianceName?: string | undefined;

  /**
   * The operation mode of the appliance.
   * @public
   */
  ApplianceOperationMode?: ApplianceOperationMode | undefined;
}

/**
 * @public
 */
export interface UpdateResourceProviderInput {
  /**
   * The Amazon Resource Name (ARN) of the resource provider.
   * @public
   */
  Arn: string | undefined;

  /**
   * The name of the resource provider.
   * @public
   */
  Name?: string | undefined;

  /**
   * The configuration of the resource provider.
   * @public
   */
  ProviderConfiguration?: ResourceProviderConfiguration | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AWS Secrets Manager secret used to access the resource provider.
   * @public
   */
  SecretConfigurationArn?: string | undefined;

  /**
   * The default backup configurations for the resource provider's resource targets, by target type.
   * @public
   */
  TargetConfiguration?: ResourceTargetConfigurations | undefined;

  /**
   * The tags to apply when the resource provider's resource targets are created.
   * @public
   */
  TargetTagsOnCreate?: Record<string, string> | undefined;

  /**
   * The tag keys whose values are synchronized from external resources to their resource targets.
   * @public
   */
  TargetTagKeysToSync?: string[] | undefined;

  /**
   * The number of days after which resource targets with a status of `NOT_FOUND` are automatically deleted.
   * Specify `-1` to disable automatic deletion.
   * @public
   */
  AutoDeleteNotFoundTargetsAfterDays?: number | undefined;
}

/**
 * @public
 */
export interface UpdateResourceProviderOutput {}

/**
 * @public
 */
export interface UpdateResourceTargetInput {
  /**
   * The Amazon Resource Name (ARN) of the resource target.
   * @public
   */
  Arn: string | undefined;

  /**
   * The name of the resource target.
   * @public
   */
  Name?: string | undefined;

  /**
   * The backup configuration for the resource target.
   * @public
   */
  TargetConfiguration?: ResourceTargetConfiguration | undefined;

  /**
   * The source of the resource target's backup configuration.
   * @public
   */
  TargetConfigurationSource?: ResourceTargetConfigurationSource | undefined;
}

/**
 * @public
 */
export interface UpdateResourceTargetOutput {}

/**
 * @public
 */
export interface VerifyNodesInput {
  /**
   * The Amazon Resource Name (ARN) of the appliance.
   * @public
   */
  ApplianceArn: string | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the appliance nodes to verify.
   * @public
   */
  NodeArns: string[] | undefined;
}

/**
 * Contains the management status of a verified appliance node.
 * @public
 */
export interface VerifiedApplianceNodeListMember {
  /**
   * The Amazon Resource Name (ARN) of the appliance node.
   * @public
   */
  NodeArn: string | undefined;

  /**
   * The management status of the appliance node.
   * @public
   */
  NodeManagementStatus: NodeManagementStatus | undefined;
}

/**
 * @public
 */
export interface VerifyNodesOutput {
  /**
   * The verification results for the specified appliance nodes.
   * @public
   */
  VerifiedNodes: VerifiedApplianceNodeListMember[] | undefined;
}
