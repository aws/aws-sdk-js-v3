// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AgentPlatform = {
  LINUX_DEB: "LINUX_DEB",
  LINUX_RPM: "LINUX_RPM",
  LINUX_SCRIPT: "LINUX_SCRIPT",
  LINUX_SUSE_RPM: "LINUX_SUSE_RPM",
  WINDOWS: "WINDOWS",
} as const;
/**
 * @public
 */
export type AgentPlatform = (typeof AgentPlatform)[keyof typeof AgentPlatform];

/**
 * @public
 * @enum
 */
export const ApplianceEnvironmentType = {
  EC2: "EC2",
  VMWARE: "VMWARE",
} as const;
/**
 * @public
 */
export type ApplianceEnvironmentType = (typeof ApplianceEnvironmentType)[keyof typeof ApplianceEnvironmentType];

/**
 * @public
 * @enum
 */
export const ApplianceHealthStatus = {
  CRITICAL: "CRITICAL",
  HEALTHY: "HEALTHY",
  UNKNOWN: "UNKNOWN",
  WARNING: "WARNING",
} as const;
/**
 * @public
 */
export type ApplianceHealthStatus = (typeof ApplianceHealthStatus)[keyof typeof ApplianceHealthStatus];

/**
 * @public
 * @enum
 */
export const ApplianceManagementStatus = {
  AVAILABLE: "AVAILABLE",
  DELETED: "DELETED",
  DELETE_FAILED: "DELETE_FAILED",
  DELETING: "DELETING",
  DISCONNECTED: "DISCONNECTED",
  PENDING: "PENDING",
  SUSPENDED: "SUSPENDED",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type ApplianceManagementStatus = (typeof ApplianceManagementStatus)[keyof typeof ApplianceManagementStatus];

/**
 * @public
 * @enum
 */
export const ApplianceOperationMode = {
  PAUSED: "PAUSED",
  PENDING: "PENDING",
  RUNNING: "RUNNING",
} as const;
/**
 * @public
 */
export type ApplianceOperationMode = (typeof ApplianceOperationMode)[keyof typeof ApplianceOperationMode];

/**
 * @public
 * @enum
 */
export const NodeHealthStatus = {
  CRITICAL: "CRITICAL",
  HEALTHY: "HEALTHY",
  UNKNOWN: "UNKNOWN",
  WARNING: "WARNING",
} as const;
/**
 * @public
 */
export type NodeHealthStatus = (typeof NodeHealthStatus)[keyof typeof NodeHealthStatus];

/**
 * @public
 * @enum
 */
export const NodeManagementStatus = {
  AVAILABLE: "AVAILABLE",
  DELETED: "DELETED",
  DELETING: "DELETING",
  FAILED: "FAILED",
  PENDING_NODE_ADDITION: "PENDING_NODE_ADDITION",
  PENDING_VERIFICATION: "PENDING_VERIFICATION",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type NodeManagementStatus = (typeof NodeManagementStatus)[keyof typeof NodeManagementStatus];

/**
 * @public
 * @enum
 */
export const ApplianceOperationModeForUpdate = {
  PAUSED: "PAUSED",
  RUNNING: "RUNNING",
} as const;
/**
 * @public
 */
export type ApplianceOperationModeForUpdate =
  (typeof ApplianceOperationModeForUpdate)[keyof typeof ApplianceOperationModeForUpdate];

/**
 * @public
 * @enum
 */
export const DiskType = {
  DATA: "DATA",
  METADATA: "METADATA",
} as const;
/**
 * @public
 */
export type DiskType = (typeof DiskType)[keyof typeof DiskType];

/**
 * @public
 * @enum
 */
export const ServiceQuotaResourceType = {
  ACCOUNT: "ACCOUNT",
} as const;
/**
 * @public
 */
export type ServiceQuotaResourceType = (typeof ServiceQuotaResourceType)[keyof typeof ServiceQuotaResourceType];

/**
 * @public
 * @enum
 */
export const NasProtocol = {
  NFS_3: "NFS_3",
  NFS_4_1: "NFS_4_1",
  SMB: "SMB",
} as const;
/**
 * @public
 */
export type NasProtocol = (typeof NasProtocol)[keyof typeof NasProtocol];

/**
 * @public
 * @enum
 */
export const ResourceProviderType = {
  MSSQL_SERVER: "MSSQL_SERVER",
  NAS_SHARE: "NAS_SHARE",
  ORACLEDB_CLUSTER: "ORACLEDB_CLUSTER",
  ORACLEDB_SERVER: "ORACLEDB_SERVER",
  SERVER_HOST: "SERVER_HOST",
  VMWARE_ESXI: "VMWARE_ESXI",
  VMWARE_VCENTER: "VMWARE_VCENTER",
} as const;
/**
 * @public
 */
export type ResourceProviderType = (typeof ResourceProviderType)[keyof typeof ResourceProviderType];

/**
 * @public
 * @enum
 */
export const ServerFilesystemBackupConsistency = {
  CRASH_CONSISTENT: "CRASH_CONSISTENT",
  CRASH_CONSISTENT_FALLBACK_TO_NON_CONSISTENT: "CRASH_CONSISTENT_FALLBACK_TO_NON_CONSISTENT",
  NON_CONSISTENT: "NON_CONSISTENT",
} as const;
/**
 * @public
 */
export type ServerFilesystemBackupConsistency =
  (typeof ServerFilesystemBackupConsistency)[keyof typeof ServerFilesystemBackupConsistency];

/**
 * @public
 * @enum
 */
export const VmwareVmBackupConsistency = {
  /**
   * Take an application-consistent snapshot; fail if not possible.
   */
  APP_CONSISTENT: "APP_CONSISTENT",
  /**
   * Attempt application-consistent snapshot; fall back to crash-consistent on failure.
   */
  APP_CONSISTENT_FALLBACK_TO_CRASH_CONSISTENT: "APP_CONSISTENT_FALLBACK_TO_CRASH_CONSISTENT",
  /**
   * Take a crash-consistent snapshot only.
   */
  CRASH_CONSISTENT: "CRASH_CONSISTENT",
} as const;
/**
 * @public
 */
export type VmwareVmBackupConsistency = (typeof VmwareVmBackupConsistency)[keyof typeof VmwareVmBackupConsistency];

/**
 * @public
 * @enum
 */
export const SizingNodeType = {
  EC2: "EC2",
  VMWARE: "VMWARE",
} as const;
/**
 * @public
 */
export type SizingNodeType = (typeof SizingNodeType)[keyof typeof SizingNodeType];

/**
 * @public
 * @enum
 */
export const SizingIntervalUnit = {
  DAYS: "DAYS",
  HOURS: "HOURS",
  MONTHS: "MONTHS",
  WEEKS: "WEEKS",
  YEARS: "YEARS",
} as const;
/**
 * @public
 */
export type SizingIntervalUnit = (typeof SizingIntervalUnit)[keyof typeof SizingIntervalUnit];

/**
 * @public
 * @enum
 */
export const SizingNasDataProfile = {
  NON_DEDUPABLE: "NON_DEDUPABLE",
  STANDARD: "STANDARD",
  STRUCTURED: "STRUCTURED",
} as const;
/**
 * @public
 */
export type SizingNasDataProfile = (typeof SizingNasDataProfile)[keyof typeof SizingNasDataProfile];

/**
 * @public
 * @enum
 */
export const ResourceProviderAgentComplianceStatus = {
  NON_COMPLIANT: "NON_COMPLIANT",
  UPGRADE_AVAILABLE: "UPGRADE_AVAILABLE",
  UP_TO_DATE: "UP_TO_DATE",
} as const;
/**
 * @public
 */
export type ResourceProviderAgentComplianceStatus =
  (typeof ResourceProviderAgentComplianceStatus)[keyof typeof ResourceProviderAgentComplianceStatus];

/**
 * @public
 * @enum
 */
export const ResourceProviderAgentUpgradeStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  PENDING: "PENDING",
  RUNNING: "RUNNING",
} as const;
/**
 * @public
 */
export type ResourceProviderAgentUpgradeStatus =
  (typeof ResourceProviderAgentUpgradeStatus)[keyof typeof ResourceProviderAgentUpgradeStatus];

/**
 * @public
 * @enum
 */
export const ResourceProviderStatus = {
  DELETING: "DELETING",
  DELETION_FAILED: "DELETION_FAILED",
  MIGRATING: "MIGRATING",
  MIGRATION_FAILED: "MIGRATION_FAILED",
  SYNCING: "SYNCING",
  SYNC_COMPLETED: "SYNC_COMPLETED",
  SYNC_FAILED: "SYNC_FAILED",
} as const;
/**
 * @public
 */
export type ResourceProviderStatus = (typeof ResourceProviderStatus)[keyof typeof ResourceProviderStatus];

/**
 * @public
 * @enum
 */
export const ResourceTargetStatus = {
  AVAILABLE: "AVAILABLE",
  DELETING: "DELETING",
  MIGRATING: "MIGRATING",
  NOT_FOUND: "NOT_FOUND",
  UNAVAILABLE: "UNAVAILABLE",
} as const;
/**
 * @public
 */
export type ResourceTargetStatus = (typeof ResourceTargetStatus)[keyof typeof ResourceTargetStatus];

/**
 * @public
 * @enum
 */
export const ResourceTargetConfigurationSource = {
  PROVIDER: "PROVIDER",
  TARGET: "TARGET",
} as const;
/**
 * @public
 */
export type ResourceTargetConfigurationSource =
  (typeof ResourceTargetConfigurationSource)[keyof typeof ResourceTargetConfigurationSource];

/**
 * @public
 * @enum
 */
export const MssqlDatabaseRecoveryModel = {
  BULK_LOGGED: "BULK_LOGGED",
  FULL: "FULL",
  SIMPLE: "SIMPLE",
} as const;
/**
 * @public
 */
export type MssqlDatabaseRecoveryModel = (typeof MssqlDatabaseRecoveryModel)[keyof typeof MssqlDatabaseRecoveryModel];

/**
 * @public
 * @enum
 */
export const ResourceTargetType = {
  MSSQL_DATABASE: "MSSQL_DATABASE",
  NAS_FILESYSTEM: "NAS_FILESYSTEM",
  ORACLEDB_DATABASE: "ORACLEDB_DATABASE",
  SERVER_FILESYSTEM: "SERVER_FILESYSTEM",
  VMWARE_VM: "VMWARE_VM",
} as const;
/**
 * @public
 */
export type ResourceTargetType = (typeof ResourceTargetType)[keyof typeof ResourceTargetType];

/**
 * @public
 * @enum
 */
export const DiskStatus = {
  ASSOCIATED: "ASSOCIATED",
  AVAILABLE: "AVAILABLE",
} as const;
/**
 * @public
 */
export type DiskStatus = (typeof DiskStatus)[keyof typeof DiskStatus];
