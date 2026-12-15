// smithy-typescript generated code
import type {
  ClusterStatus,
  ClusterStatusReasonCode,
  EncryptionStatus,
  EncryptionType,
  MetricGroup,
  StreamFailureErrorCode,
  StreamFormat,
  StreamOrdering,
  StreamStatus,
} from "./enums";

/**
 * <p>A metric group to enable for advanced monitoring.</p>
 * @public
 */
export interface MetricGroupRequest {
  /**
   * <p>The name of the metric group to enable.</p>
   * @public
   */
  metricGroup: MetricGroup | undefined;
}

/**
 * <p>Defines the structure for multi-Region cluster configurations, containing the witness region and linked cluster settings.</p>
 * @public
 */
export interface MultiRegionProperties {
  /**
   * <p>The Amazon Web Services Region that serves as the witness region for a multi-Region cluster. The witness Region helps maintain cluster consistency and quorum.</p>
   * @public
   */
  witnessRegion?: string | undefined;

  /**
   * <p>The set of peered clusters that form the multi-Region cluster configuration. Each peered cluster represents a database instance in a different Amazon Web Services Region.</p>
   * @public
   */
  clusters?: string[] | undefined;
}

/**
 * <p>Specifies a point in time to nanosecond precision, as a number of whole seconds since the Unix epoch (1970-01-01T00:00:00Z) plus a number of nanoseconds within that second. Use it when you need finer precision than a timestamp.</p>
 * @public
 */
export interface Timespec {
  /**
   * <p>The number of whole seconds since the Unix epoch (1970-01-01T00:00:00Z). The maximum value is 9999-12-31T23:59:59Z.</p>
   * @public
   */
  seconds: number | undefined;

  /**
   * <p>The number of nanoseconds after <code>seconds</code>. The default is 0.</p>
   * @public
   */
  nanoseconds?: number | undefined;
}

/**
 * <p>Specifies a point in a source cluster's history, either as a timestamp to millisecond precision or as a <code>Timespec</code> to nanosecond precision. Specify exactly one.</p>
 * @public
 */
export type PointInTimeTarget =
  | PointInTimeTarget.TimespecMember
  | PointInTimeTarget.TimestampMember
  | PointInTimeTarget.$UnknownMember;

/**
 * @public
 */
export namespace PointInTimeTarget {
  /**
   * <p>The point in time, to millisecond precision.</p>
   * @public
   */
  export interface TimestampMember {
    timestamp: Date;
    timespec?: never;
    $unknown?: never;
  }

  /**
   * <p>The point in time, to nanosecond precision.</p>
   * @public
   */
  export interface TimespecMember {
    timestamp?: never;
    timespec: Timespec;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    timestamp?: never;
    timespec?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    timestamp: (value: Date) => T;
    timespec: (value: Timespec) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Specifies the source cluster and the point in its history to create a new cluster from. The point in time must be within the source cluster's recovery window. Creating a cluster from a source doesn't change the source cluster.</p>
 * @public
 */
export interface PointInTimeSource {
  /**
   * <p>The source cluster's ID or ARN. You can specify the source cluster as either of the following:</p> <ul> <li> <p>The source cluster ID.</p> </li> <li> <p>The source cluster ARN.</p> </li> </ul> <p>The source cluster must be in the same partition, Amazon Web Services Region, and account as the new cluster. You can specify a deleted cluster until its <code>recoverableUntil</code> time.</p>
   * @public
   */
  sourceClusterIdentifier: string | undefined;

  /**
   * <p>The point in the source cluster's history to create the cluster from.</p>
   * @public
   */
  target: PointInTimeTarget | undefined;
}

/**
 * <p>Specifies where a new cluster's data comes from. To create a cluster from a source cluster's data at a point in time, specify <code>pointInTime</code>. If you don't specify a source, the cluster is created empty.</p>
 * @public
 */
export type ClusterSource =
  | ClusterSource.PointInTimeMember
  | ClusterSource.$UnknownMember;

/**
 * @public
 */
export namespace ClusterSource {
  /**
   * <p>Creates the cluster from a source cluster's data at a point in time.</p>
   * @public
   */
  export interface PointInTimeMember {
    pointInTime: PointInTimeSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    pointInTime?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    pointInTime: (value: PointInTimeSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateClusterInput {
  /**
   * <p>If enabled, you can't delete your cluster. You must first disable this property before you can delete your cluster.</p>
   * @public
   */
  deletionProtectionEnabled?: boolean | undefined;

  /**
   * <p>The KMS key that encrypts and protects the data on your cluster. You can specify the ARN, ID, or alias of an existing key or have Amazon Web Services create a default key for you.</p>
   * @public
   */
  kmsEncryptionKey?: string | undefined;

  /**
   * <p>A map of key and value pairs to use to tag your cluster.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you don't specify a client token, the Amazon Web Services SDK automatically generates one.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The configuration settings when creating a multi-Region cluster, including the witness region and linked cluster properties.</p>
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * <p>An optional resource-based policy document in JSON format that defines access permissions for the cluster.</p>
   * @public
   */
  policy?: string | undefined;

  /**
   * <p>The number of days that you can recover the cluster to an earlier point in time. To opt the cluster out of point-in-time recovery, specify 0.</p> <p>If you don't specify <code>recoveryPeriodInDays</code> and you create a new cluster, it defaults to 0. If you create a cluster from a source and don't specify it, the new cluster copies the source cluster's recovery period.</p>
   * @public
   */
  recoveryPeriodInDays?: number | undefined;

  /**
   * <p>The data to create the cluster from. To create a cluster from a source cluster's data at a point in time, specify <code>pointInTime</code>. If you omit this parameter, the cluster is created empty.</p> <p>Creating a cluster from a source doesn't change the source cluster. The new cluster is <code>CREATING</code> until its data is restored. While it is, <i>GetCluster</i> returns its progress in <code>creationProgressPercent</code>.</p> <p>To create a multi-Region cluster from a multi-Region source, call <i>CreateCluster</i> in each Region with that Region's source cluster and the same point in time, then peer the new clusters. If the Regions don't agree on the source, the clusters fail when they peer, and <i>GetCluster</i> returns the reason in <code>statusReason</code>.</p>
   * @public
   */
  source?: ClusterSource | undefined;

  /**
   * <p>The metric groups to enable for advanced monitoring on the cluster. Advanced monitoring collects detailed database metrics and logs to help you analyze and resolve performance issues. If you omit this parameter, no metric groups are enabled.</p>
   * @public
   */
  metricGroups?: MetricGroupRequest[] | undefined;

  /**
   * <p>An optional field that controls whether to bypass the lockout prevention check. When set to true, this parameter allows you to apply a policy that might lock you out of the cluster. Use with caution.</p>
   * @public
   */
  bypassPolicyLockoutSafetyCheck?: boolean | undefined;
}

/**
 * <p>Configuration details about encryption for the cluster including the KMS key ARN, encryption type, and encryption status.</p>
 * @public
 */
export interface EncryptionDetails {
  /**
   * <p>The type of encryption that protects the data on your cluster.</p>
   * @public
   */
  encryptionType: EncryptionType | undefined;

  /**
   * <p>The ARN of the KMS key that encrypts data in the cluster.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>The status of encryption for the cluster.</p>
   * @public
   */
  encryptionStatus: EncryptionStatus | undefined;
}

/**
 * <p>A metric group that you enabled for advanced monitoring on a cluster.</p>
 * @public
 */
export interface MetricGroupResponse {
  /**
   * <p>The name of the metric group that you enabled.</p>
   * @public
   */
  metricGroup: MetricGroup | undefined;
}

/**
 * <p>Contains a cluster's point-in-time recovery settings and recovery window. You can recover a cluster to any point from <code>earliestRecoverableTime</code> to the current time. For a <code>DELETING</code> or <code>DELETED</code> cluster, that range ends at <code>deletionTime</code>. After you delete a cluster, you can recover it until <code>recoverableUntil</code>.</p>
 * @public
 */
export interface RecoveryDetails {
  /**
   * <p>The earliest point in time that you can recover the cluster to. Absent when <code>recoveryPeriodInDays</code> is 0, and absent until the cluster first becomes <code>ACTIVE</code>.</p>
   * @public
   */
  earliestRecoverableTime?: Date | undefined;

  /**
   * <p>The number of days that you can recover the cluster to an earlier point in time. A value of 0 means that the cluster is opted out of point-in-time recovery.</p>
   * @public
   */
  recoveryPeriodInDays: number | undefined;

  /**
   * <p>The time until which you can restore a deleted cluster: its deletion time plus its recovery period. After this time, Aurora DSQL permanently deletes the cluster. Present only when the status is <code>DELETING</code> or <code>DELETED</code> and the cluster can still be recovered.</p>
   * @public
   */
  recoverableUntil?: Date | undefined;
}

/**
 * <p>Contains information about the source cluster that you created a cluster from.</p>
 * @public
 */
export interface PointInTimeSourceDetails {
  /**
   * <p>The ARN of the source cluster.</p>
   * @public
   */
  sourceClusterArn: string | undefined;
}

/**
 * <p>Contains information about the source that you created a cluster from, including the source cluster's ARN.</p>
 * @public
 */
export type ClusterSourceDetails =
  | ClusterSourceDetails.PointInTimeMember
  | ClusterSourceDetails.$UnknownMember;

/**
 * @public
 */
export namespace ClusterSourceDetails {
  /**
   * <p>The source cluster that the cluster was created from.</p>
   * @public
   */
  export interface PointInTimeMember {
    pointInTime: PointInTimeSourceDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    pointInTime?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    pointInTime: (value: PointInTimeSourceDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The output of a created cluster.</p>
 * @public
 */
export interface CreateClusterOutput {
  /**
   * <p>The ID of the created cluster.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>The ARN of the created cluster.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the created cluster.</p>
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * <p>The time when Aurora DSQL created the cluster.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>The multi-Region cluster configuration details that were set during cluster creation</p>
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * <p>The encryption configuration for the cluster that was specified during the creation process, including the KMS key identifier and encryption state.</p>
   * @public
   */
  encryptionDetails?: EncryptionDetails | undefined;

  /**
   * <p>Whether deletion protection is enabled on this cluster.</p>
   * @public
   */
  deletionProtectionEnabled: boolean | undefined;

  /**
   * <p>The connection endpoint for the created cluster.</p>
   * @public
   */
  endpoint?: string | undefined;

  /**
   * <p>The point-in-time recovery settings of the created cluster.</p>
   * @public
   */
  recoveryDetails?: RecoveryDetails | undefined;

  /**
   * <p>The source cluster that you created the cluster from. Absent if you created an empty cluster.</p>
   * @public
   */
  source?: ClusterSourceDetails | undefined;

  /**
   * <p>The metric groups that you enabled for advanced monitoring on the created cluster.</p>
   * @public
   */
  metricGroups?: MetricGroupResponse[] | undefined;
}

/**
 * <p>Stores information about a field passed inside a request that resulted in an validation error.</p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>The name of the field.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A message describing why this field failed validation.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterInput {
  /**
   * <p>The ID of the cluster to delete.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you don't specify a client token, the Amazon Web Services SDK automatically generates one.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>The output from a deleted cluster.</p>
 * @public
 */
export interface DeleteClusterOutput {
  /**
   * <p>The ID of the deleted cluster.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>The ARN of the deleted cluster.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the cluster.</p>
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * <p>The time of when the cluster was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface DeleteClusterPolicyInput {
  /**
   * <p>The ID of the cluster.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>The expected version of the policy to delete. This parameter ensures that you're deleting the correct version of the policy and helps prevent accidental deletions.</p>
   * @public
   */
  expectedPolicyVersion?: string | undefined;

  /**
   * <p>Idempotency token so a request is only processed once.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterPolicyOutput {
  /**
   * <p>The version of the policy that was deleted.</p>
   * @public
   */
  policyVersion: string | undefined;
}

/**
 * @public
 */
export interface GetClusterInput {
  /**
   * <p>The ID of the cluster to retrieve.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>Specifies whether to return a deleted cluster that you can still recover. If <code>true</code>, a deleted cluster is returned with the status <code>DELETED</code> until its <code>recoverableUntil</code> time. If you omit this parameter or specify <code>false</code>, a deleted cluster isn't found.</p>
   * @public
   */
  includeDeleted?: boolean | undefined;
}

/**
 * <p>Contains the reason that a cluster is in its current status. <i>GetCluster</i> returns it when the status is <code>FAILED</code>, for example when a cluster that you create from a source can't be restored.</p>
 * @public
 */
export interface ClusterStatusReason {
  /**
   * <p>The reason code. For what each code means, see <a href="https://docs.aws.amazon.com/aurora-dsql/latest/userguide/point-in-time-recovery.html#pitr-restore-failures">Troubleshooting point-in-time restore failures</a> in the <i>Aurora DSQL User Guide</i>.</p>
   * @public
   */
  error: ClusterStatusReasonCode | undefined;
}

/**
 * <p>The output of a cluster.</p>
 * @public
 */
export interface GetClusterOutput {
  /**
   * <p>The ID of the retrieved cluster.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>The ARN of the retrieved cluster.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the retrieved cluster.</p>
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * <p>The time of when the cluster was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>Whether deletion protection is enabled in this cluster.</p>
   * @public
   */
  deletionProtectionEnabled: boolean | undefined;

  /**
   * <p>The last point in time that Aurora DSQL keeps data for the cluster. It's close to the time when you deleted the cluster. Present only when the status is <code>DELETING</code> or <code>DELETED</code>.</p>
   * @public
   */
  deletionTime?: Date | undefined;

  /**
   * <p>Returns the current multi-Region cluster configuration, including witness region and linked cluster information.</p>
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * <p>Map of tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The current encryption configuration details for the cluster.</p>
   * @public
   */
  encryptionDetails?: EncryptionDetails | undefined;

  /**
   * <p>The connection endpoint for the cluster.</p>
   * @public
   */
  endpoint?: string | undefined;

  /**
   * <p>The point-in-time recovery settings and recovery window of the cluster.</p>
   * @public
   */
  recoveryDetails?: RecoveryDetails | undefined;

  /**
   * <p>The source cluster that you created the cluster from. Absent if you created an empty cluster.</p>
   * @public
   */
  source?: ClusterSourceDetails | undefined;

  /**
   * <p>The percentage of the cluster's data restored so far when you create the cluster from a source. Present only while a cluster that you create from a source is <code>CREATING</code>.</p>
   * @public
   */
  creationProgressPercent?: number | undefined;

  /**
   * <p>The reason that the cluster is in its current status. Present only when the status is <code>FAILED</code>.</p>
   * @public
   */
  statusReason?: ClusterStatusReason | undefined;

  /**
   * <p>The metric groups that you enabled for advanced monitoring on the cluster. If you haven't enabled any metric groups, the list is empty.</p>
   * @public
   */
  metricGroups?: MetricGroupResponse[] | undefined;
}

/**
 * @public
 */
export interface GetClusterPolicyInput {
  /**
   * <p>The ID of the cluster to retrieve the policy from.</p>
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface GetClusterPolicyOutput {
  /**
   * <p>The resource-based policy document attached to the cluster, returned as a JSON string.</p>
   * @public
   */
  policy: string | undefined;

  /**
   * <p>The version of the policy document. This version number is incremented each time the policy is updated.</p>
   * @public
   */
  policyVersion: string | undefined;
}

/**
 * @public
 */
export interface GetVpcEndpointServiceNameInput {
  /**
   * <p>The ID of the cluster to retrieve.</p>
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface GetVpcEndpointServiceNameOutput {
  /**
   * <p>The VPC endpoint service name.</p>
   * @public
   */
  serviceName: string | undefined;

  /**
   * <p>The VPC connection endpoint for the cluster.</p>
   * @public
   */
  clusterVpcEndpoint?: string | undefined;
}

/**
 * @public
 */
export interface ListClustersInput {
  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If your initial ListClusters operation returns a nextToken, you can include the returned nextToken in following ListClusters operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Specifies whether to include deleted clusters that you can still recover. If <code>true</code>, the list includes deleted clusters whose <code>recoverableUntil</code> time hasn't passed. If you omit this parameter or specify <code>false</code>, deleted clusters aren't listed.</p>
   * @public
   */
  includeDeleted?: boolean | undefined;
}

/**
 * <p>A summary of the properties of a cluster.</p>
 * @public
 */
export interface ClusterSummary {
  /**
   * <p>The ID of the cluster.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>The ARN of the cluster.</p>
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface ListClustersOutput {
  /**
   * <p>If nextToken is returned, there are more results available. The value of nextToken is a unique pagination token for each page. To retrieve the next page, make the call again using the returned token.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of the returned clusters.</p>
   * @public
   */
  clusters: ClusterSummary[] | undefined;
}

/**
 * @public
 */
export interface PutClusterPolicyInput {
  /**
   * <p>The ID of the cluster.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>The resource-based policy document to attach to the cluster. This should be a valid JSON policy document that defines permissions and conditions.</p>
   * @public
   */
  policy: string | undefined;

  /**
   * <p>A flag that allows you to bypass the policy lockout safety check. When set to true, this parameter allows you to apply a policy that might lock you out of the cluster. Use with caution.</p>
   * @public
   */
  bypassPolicyLockoutSafetyCheck?: boolean | undefined;

  /**
   * <p>The expected version of the current policy. This parameter ensures that you're updating the correct version of the policy and helps prevent concurrent modification conflicts.</p>
   * @public
   */
  expectedPolicyVersion?: string | undefined;

  /**
   * <p>Idempotency token so a request is only processed once.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutClusterPolicyOutput {
  /**
   * <p>The version of the policy after it has been updated or created.</p>
   * @public
   */
  policyVersion: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterInput {
  /**
   * <p>The ID of the cluster you want to update.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>Specifies whether to enable deletion protection in your cluster.</p>
   * @public
   */
  deletionProtectionEnabled?: boolean | undefined;

  /**
   * <p>The KMS key that encrypts and protects the data on your cluster. You can specify the ARN, ID, or alias of an existing key or have Amazon Web Services create a default key for you.</p> <p>To switch to the key owned by Amazon Web Services, specify the reserved value <code>AWS_OWNED_KMS_KEY</code>.</p>
   * @public
   */
  kmsEncryptionKey?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you don't specify a client token, the Amazon Web Services SDK automatically generates one.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The new multi-Region cluster configuration settings to be applied during an update operation.</p>
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * <p>The number of days that you can recover the cluster to an earlier point in time. To opt the cluster out of point-in-time recovery, specify 0. If you omit this parameter, the recovery period doesn't change.</p>
   * @public
   */
  recoveryPeriodInDays?: number | undefined;

  /**
   * <p>The complete set of metric groups to enable for advanced monitoring on the cluster. This list replaces the current set, so any metric group that you don't include is disabled. To disable all metric groups, specify an empty list (<code>[]</code>). If you omit this parameter, the current setting doesn't change.</p> <p>To view the metric groups enabled on a cluster, use <i>GetCluster</i>.</p>
   * @public
   */
  metricGroups?: MetricGroupRequest[] | undefined;
}

/**
 * <p>The details of the cluster after it has been updated.</p>
 * @public
 */
export interface UpdateClusterOutput {
  /**
   * <p>The ID of the cluster to update.</p>
   * @public
   */
  identifier: string | undefined;

  /**
   * <p>The ARN of the updated cluster.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the updated cluster.</p>
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * <p>The time of when the cluster was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * <p>Kinesis stream target configuration.</p>
 * @public
 */
export interface KinesisTargetDefinition {
  /**
   * <p>The ARN of the Kinesis stream.</p>
   * @public
   */
  streamArn: string | undefined;

  /**
   * <p>The ARN of the IAM role that grants permission to write to the Kinesis stream. This can be a standard role (<code>arn:aws:iam::account-id:role/role-name</code>) or a role with a path prefix (<code>arn:aws:iam::account-id:role/service-role/role-name</code>), such as roles auto-created by the console.</p>
   * @public
   */
  roleArn: string | undefined;
}

/**
 * <p>Target definition for stream destination.</p>
 * @public
 */
export type TargetDefinition =
  | TargetDefinition.KinesisMember
  | TargetDefinition.$UnknownMember;

/**
 * @public
 */
export namespace TargetDefinition {
  /**
   * <p>Kinesis stream target configuration.</p>
   * @public
   */
  export interface KinesisMember {
    kinesis: KinesisTargetDefinition;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    kinesis?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    kinesis: (value: KinesisTargetDefinition) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateStreamInput {
  /**
   * <p>The ID of the cluster for which to create the stream.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>The target destination configuration for the stream. Contains Kinesis stream configuration including stream ARN and IAM role ARN.</p>
   * @public
   */
  targetDefinition: TargetDefinition | undefined;

  /**
   * <p>The ordering mode for the stream. Determines how change events are ordered when delivered to the target.</p>
   * @public
   */
  ordering: StreamOrdering | undefined;

  /**
   * <p>The format of the stream records.</p>
   * @public
   */
  format: StreamFormat | undefined;

  /**
   * <p>A map of key and value pairs to use to tag your stream.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you don't specify a client token, the Amazon Web Services SDK automatically generates one.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>The output of a created stream.</p>
 * @public
 */
export interface CreateStreamOutput {
  /**
   * <p>The ID of the cluster for the created stream.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>The ID of the created stream.</p>
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * <p>The ARN of the created stream.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the created stream.</p>
   * @public
   */
  status: StreamStatus | undefined;

  /**
   * <p>The time when Aurora DSQL created the stream.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>The ordering mode of the created stream.</p>
   * @public
   */
  ordering: StreamOrdering | undefined;

  /**
   * <p>The format of the created stream records.</p>
   * @public
   */
  format: StreamFormat | undefined;
}

/**
 * @public
 */
export interface DeleteStreamInput {
  /**
   * <p>The ID of the cluster containing the stream to delete.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>The ID of the stream to delete.</p>
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you don't specify a client token, the Amazon Web Services SDK automatically generates one.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>The output from a deleted stream.</p>
 * @public
 */
export interface DeleteStreamOutput {
  /**
   * <p>The ID of the cluster for the deleted stream.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>The ID of the deleted stream.</p>
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * <p>The ARN of the deleted stream.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the stream.</p>
   * @public
   */
  status: StreamStatus | undefined;

  /**
   * <p>The time when the stream was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * <p>The ARN of the resource for which you want to list the tags.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * <p>A map of key and value pairs that you used to tag your resource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetStreamInput {
  /**
   * <p>The ID of the cluster containing the stream to retrieve.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>The ID of the stream to retrieve.</p>
   * @public
   */
  streamIdentifier: string | undefined;
}

/**
 * <p>Stream status reason with error and timestamp.</p>
 * @public
 */
export interface StatusReason {
  /**
   * <p>The error code for the stream failure.</p>
   * @public
   */
  error: StreamFailureErrorCode | undefined;

  /**
   * <p>The timestamp when the status was updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>The output of a retrieved stream.</p>
 * @public
 */
export interface GetStreamOutput {
  /**
   * <p>The ID of the cluster for the retrieved stream.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>The ID of the retrieved stream.</p>
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * <p>The ARN of the retrieved stream.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The current status of the retrieved stream.</p>
   * @public
   */
  status: StreamStatus | undefined;

  /**
   * <p>The time when the stream was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>The ordering mode of the stream.</p>
   * @public
   */
  ordering: StreamOrdering | undefined;

  /**
   * <p>The format of the stream records.</p>
   * @public
   */
  format: StreamFormat | undefined;

  /**
   * <p>The target definition for the stream destination.</p>
   * @public
   */
  targetDefinition?: TargetDefinition | undefined;

  /**
   * <p>Stream status reason with error code and timestamp (if applicable).</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>A map of tags associated with the stream.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListStreamsInput {
  /**
   * <p>The ID of the cluster for which to list streams.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of results. Default: 10.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If your initial ListStreams operation returns a nextToken, you can include the returned nextToken in following ListStreams operations, which returns results in the next page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary information about a stream.</p>
 * @public
 */
export interface StreamSummary {
  /**
   * <p>The ID of the cluster.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>The ID of the stream.</p>
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * <p>The ARN of the stream.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The timestamp when the stream was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>The current status of the stream.</p>
   * @public
   */
  status: StreamStatus | undefined;
}

/**
 * @public
 */
export interface ListStreamsOutput {
  /**
   * <p>If nextToken is returned, there are more results available. The value of nextToken is a unique pagination token for each page. To retrieve the next page, make the call again using the returned token.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of the returned streams.</p>
   * @public
   */
  streams: StreamSummary[] | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * <p>The ARN of the resource that you want to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>A map of key and value pairs to use to tag your resource.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * <p>The ARN of the resource from which to remove tags.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The array of keys of the tags that you want to remove.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}
