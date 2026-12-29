// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const ClusterStatus = {
  ACTIVE: "ACTIVE",
  CREATING: "CREATING",
  DELETED: "DELETED",
  DELETING: "DELETING",
  FAILED: "FAILED",
  IDLE: "IDLE",
  INACTIVE: "INACTIVE",
  PENDING_DELETE: "PENDING_DELETE",
  PENDING_SETUP: "PENDING_SETUP",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type ClusterStatus = (typeof ClusterStatus)[keyof typeof ClusterStatus];

/**
 * @public
 * @enum
 */
export const MetricGroup = {
  /**
   * Shows which SQL statements run most often or take the most time. Collects execution count, execution time, and rows for each statement.
   */
  STATEMENT_STATISTICS: "STATEMENT_STATISTICS",
} as const;
/**
 * @public
 */
export type MetricGroup = (typeof MetricGroup)[keyof typeof MetricGroup];

/**
 * @public
 * @enum
 */
export const EncryptionStatus = {
  ENABLED: "ENABLED",
  ENABLING: "ENABLING",
  KMS_KEY_INACCESSIBLE: "KMS_KEY_INACCESSIBLE",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type EncryptionStatus = (typeof EncryptionStatus)[keyof typeof EncryptionStatus];

/**
 * @public
 * @enum
 */
export const EncryptionType = {
  AWS_OWNED_KMS_KEY: "AWS_OWNED_KMS_KEY",
  CUSTOMER_MANAGED_KMS_KEY: "CUSTOMER_MANAGED_KMS_KEY",
} as const;
/**
 * @public
 */
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType];

/**
 * @public
 * @enum
 */
export const VersionAction = {
  /**
   * The version accepts connections that request it, but isn't the default.
   */
  ALLOW: "ALLOW",
  /**
   * Aurora DSQL removes the version because the upgrade to it was canceled. This action appears only in responses. You can't specify it in
   * an *UpdateCluster* request.
   */
  CANCEL: "CANCEL",
  /**
   * Aurora DSQL retires the version permanently.
   */
  DECOMMISSION: "DECOMMISSION",
  /**
   * The version accepts connections and is the default for new connections.
   */
  DEFAULT: "DEFAULT",
  /**
   * The version stops accepting new connections and ends existing connections.
   */
  DRAIN: "DRAIN",
} as const;
/**
 * @public
 */
export type VersionAction = (typeof VersionAction)[keyof typeof VersionAction];

/**
 * @public
 * @enum
 */
export const VersionStatus = {
  /**
   * The action is complete.
   */
  COMPLETE: "COMPLETE",
  /**
   * The action failed.
   */
  FAILED: "FAILED",
  /**
   * The action is in progress.
   */
  IN_PROGRESS: "IN_PROGRESS",
  /**
   * In a multi-Region cluster, the action is waiting for the peer clusters.
   */
  PENDING_MULTI_REGION_SYNC: "PENDING_MULTI_REGION_SYNC",
} as const;
/**
 * @public
 */
export type VersionStatus = (typeof VersionStatus)[keyof typeof VersionStatus];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  CANNOT_PARSE: "cannotParse",
  DELETION_PROTECTION_ENABLED: "deletionProtectionEnabled",
  FIELD_VALIDATION_FAILED: "fieldValidationFailed",
  OTHER: "other",
  UNKNOWN_OPERATION: "unknownOperation",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const ClusterStatusReasonCode = {
  /**
   * Aurora DSQL can't access the AWS KMS key that you specified for the new cluster.
   */
  CLUSTER_CMK_INACCESSIBLE: "CLUSTER_CMK_INACCESSIBLE",
  /**
   * An internal error occurred.
   */
  INTERNAL_ERROR: "INTERNAL_ERROR",
  /**
   * In a multi-Region cluster, Aurora DSQL can't access the AWS KMS key that encrypts a peer cluster.
   */
  REMOTE_CLUSTER_CMK_INACCESSIBLE: "REMOTE_CLUSTER_CMK_INACCESSIBLE",
  /**
   * In a multi-Region cluster, Aurora DSQL can't access the AWS KMS key that encrypts a peer cluster's source cluster.
   */
  REMOTE_CLUSTER_SOURCE_CMK_INACCESSIBLE: "REMOTE_CLUSTER_SOURCE_CMK_INACCESSIBLE",
  /**
   * In a multi-Region cluster, the point in time is outside the recovery window of a peer cluster's source cluster.
   */
  REMOTE_CLUSTER_SOURCE_TIME_OUT_OF_RANGE: "REMOTE_CLUSTER_SOURCE_TIME_OUT_OF_RANGE",
  /**
   * In a multi-Region cluster, the peer clusters were created from source clusters that aren't peers of each other.
   */
  REMOTE_SOURCE_CLUSTER_ID_MISMATCH: "REMOTE_SOURCE_CLUSTER_ID_MISMATCH",
  /**
   * In a multi-Region cluster, some peer clusters were created from a source and others weren't.
   */
  REMOTE_SOURCE_PRESENCE_MISMATCH: "REMOTE_SOURCE_PRESENCE_MISMATCH",
  /**
   * In a multi-Region cluster, the peer clusters were created from different points in time.
   */
  REMOTE_SOURCE_TIME_MISMATCH: "REMOTE_SOURCE_TIME_MISMATCH",
  /**
   * Aurora DSQL can't access the AWS KMS key that encrypts the source cluster.
   */
  SOURCE_CMK_INACCESSIBLE: "SOURCE_CMK_INACCESSIBLE",
  /**
   * The point in time is outside the source cluster's recovery window.
   */
  SOURCE_TIME_OUT_OF_RANGE: "SOURCE_TIME_OUT_OF_RANGE",
} as const;
/**
 * @public
 */
export type ClusterStatusReasonCode = (typeof ClusterStatusReasonCode)[keyof typeof ClusterStatusReasonCode];

/**
 * @public
 * @enum
 */
export const StreamFormat = {
  JSON: "JSON",
} as const;
/**
 * @public
 */
export type StreamFormat = (typeof StreamFormat)[keyof typeof StreamFormat];

/**
 * @public
 * @enum
 */
export const StreamOrdering = {
  UNORDERED: "UNORDERED",
} as const;
/**
 * @public
 */
export type StreamOrdering = (typeof StreamOrdering)[keyof typeof StreamOrdering];

/**
 * @public
 * @enum
 */
export const StreamStatus = {
  ACTIVE: "ACTIVE",
  CREATING: "CREATING",
  DELETED: "DELETED",
  DELETING: "DELETING",
  FAILED: "FAILED",
  IMPAIRED: "IMPAIRED",
} as const;
/**
 * @public
 */
export type StreamStatus = (typeof StreamStatus)[keyof typeof StreamStatus];

/**
 * @public
 * @enum
 */
export const StreamFailureErrorCode = {
  CLUSTER_CMK_INACCESSIBLE: "CLUSTER_CMK_INACCESSIBLE",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  KINESIS_ACCESS_DENIED: "KINESIS_ACCESS_DENIED",
  KINESIS_KMS_ACCESS_DENIED: "KINESIS_KMS_ACCESS_DENIED",
  KINESIS_OVERSIZE_RECORD: "KINESIS_OVERSIZE_RECORD",
  KINESIS_STREAM_NOT_FOUND: "KINESIS_STREAM_NOT_FOUND",
  KINESIS_THROUGHPUT_EXCEEDED: "KINESIS_THROUGHPUT_EXCEEDED",
  ROLE_ACCESS_DENIED: "ROLE_ACCESS_DENIED",
} as const;
/**
 * @public
 */
export type StreamFailureErrorCode = (typeof StreamFailureErrorCode)[keyof typeof StreamFailureErrorCode];
