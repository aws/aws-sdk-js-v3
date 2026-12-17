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
 * A metric group to enable for advanced monitoring.
 *
 * @public
 */
export interface MetricGroupRequest {
  /**
   * The name of the metric group to enable.
   *
   * @public
   */
  metricGroup: MetricGroup | undefined;
}

/**
 * Defines the structure for multi-Region cluster configurations, including the set of linked clusters and, for a cluster that has a
 * witness Region, the witness Region.
 *
 * @public
 */
export interface MultiRegionProperties {
  /**
   * The Amazon Web Services Region that serves as the witness region for a multi-Region cluster. The witness Region helps maintain cluster
   * consistency and quorum.
   *
   * This property applies only to a multi-Region cluster that has two peer Regions and a witness Region. A multi-Region cluster that has
   * three peer Regions has no witness Region and doesn't include this property.
   *
   * @public
   */
  witnessRegion?: string | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the clusters in the multi-Region cluster, one cluster per Amazon Web Services Region. In a request,
   * specify the ARNs of the peer clusters. *GetCluster* returns the ARNs of all the clusters in the multi-Region cluster, including the
   * cluster that you requested.
   *
   * @public
   */
  clusters?: string[] | undefined;

  /**
   * Specifies whether to create the cluster as part of a multi-Region cluster. To create a multi-Region cluster that has three peer Regions
   * and no witness Region, set this property to `true` and omit `witnessRegion`. The cluster stays in the `PENDING_SETUP` state until you
   * peer it with the other clusters by using *UpdateCluster*. For the steps, see [Create a three-Region
   * cluster](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/multi-region-aws-cli.html#creating-three-region-clusters) in
   * the *Aurora DSQL User Guide*.
   *
   * Specify this property only in requests. *GetCluster* doesn't return `multiRegionEnabled`.
   *
   * Aurora DSQL rejects the request in the following cases:
   *
   * - You provide `multiRegionProperties` without `multiRegionEnabled`, a `witnessRegion`, or `clusters`. To create a single-Region
   *   cluster, omit `multiRegionProperties`.
   * - In *CreateCluster*, you set `multiRegionEnabled` to `false` and also provide a `witnessRegion` or a non-empty `clusters` list.
   * - In *UpdateCluster*, you set `multiRegionEnabled` to `false`.
   *
   * Removing `multiRegionProperties` doesn't change a multi-Region cluster into a single-Region cluster.
   *
   * @public
   */
  multiRegionEnabled?: boolean | undefined;
}

/**
 * Specifies a point in time to nanosecond precision, as a number of whole seconds since the Unix epoch (1970-01-01T00:00:00Z) plus a
 * number of nanoseconds within that second. Use it when you need finer precision than a timestamp.
 *
 * @public
 */
export interface Timespec {
  /**
   * The number of whole seconds since the Unix epoch (1970-01-01T00:00:00Z). The maximum value is 9999-12-31T23:59:59Z.
   *
   * @public
   */
  seconds: number | undefined;

  /**
   * The number of nanoseconds after `seconds`. The default is 0.
   *
   * @public
   */
  nanoseconds?: number | undefined;
}

/**
 * Specifies a point in a source cluster's history, either as a timestamp to millisecond precision or as a `Timespec` to nanosecond
 * precision. Specify exactly one.
 *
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
   * The point in time, to millisecond precision.
   *
   * @public
   */
  export interface TimestampMember {
    timestamp: Date;
    timespec?: never;
    $unknown?: never;
  }

  /**
   * The point in time, to nanosecond precision.
   *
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
 * Specifies the source cluster and the point in its history to create a new cluster from. The point in time must be within the source
 * cluster's recovery window. Creating a cluster from a source doesn't change the source cluster.
 *
 * @public
 */
export interface PointInTimeSource {
  /**
   * The source cluster's ID or ARN. You can specify the source cluster as either of the following:
   *
   * - The source cluster ID.
   * - The source cluster ARN.
   *
   * The source cluster must be in the same partition, Amazon Web Services Region, and account as the new cluster. You can specify a deleted
   * cluster until its `recoverableUntil` time.
   *
   * @public
   */
  sourceClusterIdentifier: string | undefined;

  /**
   * The point in the source cluster's history to create the cluster from.
   *
   * @public
   */
  target: PointInTimeTarget | undefined;
}

/**
 * Specifies where a new cluster's data comes from. To create a cluster from a source cluster's data at a point in time, specify
 * `pointInTime`. If you don't specify a source, the cluster is created empty.
 *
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
   * Creates the cluster from a source cluster's data at a point in time.
   *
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
   * If enabled, you can't delete your cluster. You must first disable this property before you can delete your cluster.
   *
   * @public
   */
  deletionProtectionEnabled?: boolean | undefined;

  /**
   * The KMS key that encrypts and protects the data on your cluster. You can specify the ARN, ID, or alias of an existing key or have
   * Amazon Web Services create a default key for you.
   *
   * @public
   */
  kmsEncryptionKey?: string | undefined;

  /**
   * A map of key and value pairs to use to tag your cluster.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request
   * completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same
   * client token return the result from the original successful request and they have no additional effect.
   *
   * If you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Specifies the multi-Region cluster configuration for the new cluster, such as the `multiRegionEnabled` setting, a witness Region, or a
   * set of linked clusters. The members you provide depend on the cluster's topology.
   *
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * An optional resource-based policy document in JSON format that defines access permissions for the cluster.
   *
   * @public
   */
  policy?: string | undefined;

  /**
   * The number of days that you can recover the cluster to an earlier point in time. To opt the cluster out of point-in-time recovery,
   * specify 0.
   *
   * If you don't specify `recoveryPeriodInDays` and you create a new cluster, it defaults to 0. If you create a cluster from a source and
   * don't specify it, the new cluster copies the source cluster's recovery period.
   *
   * @public
   */
  recoveryPeriodInDays?: number | undefined;

  /**
   * The data to create the cluster from. To create a cluster from a source cluster's data at a point in time, specify `pointInTime`. If you
   * omit this parameter, the cluster is created empty.
   *
   * Creating a cluster from a source doesn't change the source cluster. The new cluster is `CREATING` until its data is restored. While it
   * is, *GetCluster* returns its progress in `creationProgressPercent`.
   *
   * To create a multi-Region cluster from a multi-Region source, call *CreateCluster* in each Region with that Region's source cluster and
   * the same point in time, then peer the new clusters. If the Regions don't agree on the source, the clusters fail when they peer,
   * and *GetCluster* returns the reason in `statusReason`.
   *
   * @public
   */
  source?: ClusterSource | undefined;

  /**
   * The metric groups to enable for advanced monitoring on the cluster. Advanced monitoring collects detailed database metrics and logs to
   * help you analyze and resolve performance issues. If you omit this parameter, no metric groups are enabled.
   *
   * @public
   */
  metricGroups?: MetricGroupRequest[] | undefined;

  /**
   * An optional field that controls whether to bypass the lockout prevention check. When set to true, this parameter allows you to apply a
   * policy that might lock you out of the cluster. Use with caution.
   *
   * @public
   */
  bypassPolicyLockoutSafetyCheck?: boolean | undefined;
}

/**
 * Configuration details about encryption for the cluster including the KMS key ARN, encryption type, and encryption status.
 *
 * @public
 */
export interface EncryptionDetails {
  /**
   * The type of encryption that protects the data on your cluster.
   *
   * @public
   */
  encryptionType: EncryptionType | undefined;

  /**
   * The ARN of the KMS key that encrypts data in the cluster.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * The status of encryption for the cluster.
   *
   * @public
   */
  encryptionStatus: EncryptionStatus | undefined;
}

/**
 * A metric group that you enabled for advanced monitoring on a cluster.
 *
 * @public
 */
export interface MetricGroupResponse {
  /**
   * The name of the metric group that you enabled.
   *
   * @public
   */
  metricGroup: MetricGroup | undefined;
}

/**
 * Contains a cluster's point-in-time recovery settings and recovery window. You can recover a cluster to any point from
 * `earliestRecoverableTime` to the current time. For a `DELETING` or `DELETED` cluster, that range ends at `deletionTime`. After you
 * delete a cluster, you can recover it until `recoverableUntil`.
 *
 * @public
 */
export interface RecoveryDetails {
  /**
   * The earliest point in time that you can recover the cluster to. Absent when `recoveryPeriodInDays` is 0, and absent until the cluster
   * first becomes `ACTIVE`.
   *
   * @public
   */
  earliestRecoverableTime?: Date | undefined;

  /**
   * The number of days that you can recover the cluster to an earlier point in time. A value of 0 means that the cluster is opted out of
   * point-in-time recovery.
   *
   * @public
   */
  recoveryPeriodInDays: number | undefined;

  /**
   * The time until which you can restore a deleted cluster: its deletion time plus its recovery period. After this time, Aurora DSQL
   * permanently deletes the cluster. Present only when the status is `DELETING` or `DELETED` and the cluster can still be recovered.
   *
   * @public
   */
  recoverableUntil?: Date | undefined;
}

/**
 * Contains information about the source cluster that you created a cluster from.
 *
 * @public
 */
export interface PointInTimeSourceDetails {
  /**
   * The ARN of the source cluster.
   *
   * @public
   */
  sourceClusterArn: string | undefined;
}

/**
 * Contains information about the source that you created a cluster from, including the source cluster's ARN.
 *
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
   * The source cluster that the cluster was created from.
   *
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
 * The output of a created cluster.
 *
 * @public
 */
export interface CreateClusterOutput {
  /**
   * The ID of the created cluster.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The ARN of the created cluster.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the created cluster.
   *
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * The time when Aurora DSQL created the cluster.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The multi-Region cluster configuration details that were set during cluster creation
   *
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * The encryption configuration for the cluster that was specified during the creation process, including the KMS key identifier and
   * encryption state.
   *
   * @public
   */
  encryptionDetails?: EncryptionDetails | undefined;

  /**
   * Whether deletion protection is enabled on this cluster.
   *
   * @public
   */
  deletionProtectionEnabled: boolean | undefined;

  /**
   * The connection endpoint for the created cluster.
   *
   * @public
   */
  endpoint?: string | undefined;

  /**
   * The point-in-time recovery settings of the created cluster.
   *
   * @public
   */
  recoveryDetails?: RecoveryDetails | undefined;

  /**
   * The source cluster that you created the cluster from. Absent if you created an empty cluster.
   *
   * @public
   */
  source?: ClusterSourceDetails | undefined;

  /**
   * The metric groups that you enabled for advanced monitoring on the created cluster.
   *
   * @public
   */
  metricGroups?: MetricGroupResponse[] | undefined;
}

/**
 * Stores information about a field passed inside a request that resulted in an validation error.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the field.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A message describing why this field failed validation.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterInput {
  /**
   * The ID of the cluster to delete.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request
   * completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same
   * client token return the result from the original successful request and they have no additional effect.
   *
   * If you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The output from a deleted cluster.
 *
 * @public
 */
export interface DeleteClusterOutput {
  /**
   * The ID of the deleted cluster.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The ARN of the deleted cluster.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the cluster.
   *
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * The time of when the cluster was created.
   *
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface DeleteClusterPolicyInput {
  /**
   * The ID of the cluster.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The expected version of the policy to delete. This parameter ensures that you're deleting the correct version of the policy and helps
   * prevent accidental deletions.
   *
   * @public
   */
  expectedPolicyVersion?: string | undefined;

  /**
   * Idempotency token so a request is only processed once.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterPolicyOutput {
  /**
   * The version of the policy that was deleted.
   *
   * @public
   */
  policyVersion: string | undefined;
}

/**
 * @public
 */
export interface GetClusterInput {
  /**
   * The ID of the cluster to retrieve.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * Specifies whether to return a deleted cluster that you can still recover. If `true`, a deleted cluster is returned with the status
   * `DELETED` until its `recoverableUntil` time. If you omit this parameter or specify `false`, a deleted cluster isn't found.
   *
   * @public
   */
  includeDeleted?: boolean | undefined;
}

/**
 * Contains the reason that a cluster is in its current status. *GetCluster* returns it when the status is `FAILED`, for example when a
 * cluster that you create from a source can't be restored.
 *
 * @public
 */
export interface ClusterStatusReason {
  /**
   * The reason code. For what each code means, see [Troubleshooting point-in-time restore
   * failures](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/point-in-time-recovery.html#pitr-restore-failures) in the *Aurora
   * DSQL User Guide*.
   *
   * @public
   */
  error: ClusterStatusReasonCode | undefined;
}

/**
 * The output of a cluster.
 *
 * @public
 */
export interface GetClusterOutput {
  /**
   * The ID of the retrieved cluster.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The ARN of the retrieved cluster.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the retrieved cluster.
   *
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * The time of when the cluster was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * Whether deletion protection is enabled in this cluster.
   *
   * @public
   */
  deletionProtectionEnabled: boolean | undefined;

  /**
   * The last point in time that Aurora DSQL keeps data for the cluster. It's close to the time when you deleted the cluster. Present only
   * when the status is `DELETING` or `DELETED`.
   *
   * @public
   */
  deletionTime?: Date | undefined;

  /**
   * The current multi-Region cluster configuration, which includes the linked clusters and, for a cluster that has a witness Region, the
   * witness Region.
   *
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * Map of tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The current encryption configuration details for the cluster.
   *
   * @public
   */
  encryptionDetails?: EncryptionDetails | undefined;

  /**
   * The connection endpoint for the cluster.
   *
   * @public
   */
  endpoint?: string | undefined;

  /**
   * The point-in-time recovery settings and recovery window of the cluster.
   *
   * @public
   */
  recoveryDetails?: RecoveryDetails | undefined;

  /**
   * The source cluster that you created the cluster from. Absent if you created an empty cluster.
   *
   * @public
   */
  source?: ClusterSourceDetails | undefined;

  /**
   * The percentage of the cluster's data restored so far when you create the cluster from a source. Present only while a cluster that you
   * create from a source is `CREATING`.
   *
   * @public
   */
  creationProgressPercent?: number | undefined;

  /**
   * The reason that the cluster is in its current status. Present only when the status is `FAILED`.
   *
   * @public
   */
  statusReason?: ClusterStatusReason | undefined;

  /**
   * The metric groups that you enabled for advanced monitoring on the cluster. If you haven't enabled any metric groups, the list is empty.
   *
   * @public
   */
  metricGroups?: MetricGroupResponse[] | undefined;
}

/**
 * @public
 */
export interface GetClusterPolicyInput {
  /**
   * The ID of the cluster to retrieve the policy from.
   *
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface GetClusterPolicyOutput {
  /**
   * The resource-based policy document attached to the cluster, returned as a JSON string.
   *
   * @public
   */
  policy: string | undefined;

  /**
   * The version of the policy document. This version number is incremented each time the policy is updated.
   *
   * @public
   */
  policyVersion: string | undefined;
}

/**
 * @public
 */
export interface GetVpcEndpointServiceNameInput {
  /**
   * The ID of the cluster to retrieve.
   *
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface GetVpcEndpointServiceNameOutput {
  /**
   * The VPC endpoint service name.
   *
   * @public
   */
  serviceName: string | undefined;

  /**
   * The VPC connection endpoint for the cluster.
   *
   * @public
   */
  clusterVpcEndpoint?: string | undefined;
}

/**
 * @public
 */
export interface ListClustersInput {
  /**
   * An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of
   * results.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * If your initial ListClusters operation returns a nextToken, you can include the returned nextToken in following ListClusters
   * operations, which returns results in the next page.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Specifies whether to include deleted clusters that you can still recover. If `true`, the list includes deleted clusters whose
   * `recoverableUntil` time hasn't passed. If you omit this parameter or specify `false`, deleted clusters aren't listed.
   *
   * @public
   */
  includeDeleted?: boolean | undefined;
}

/**
 * A summary of the properties of a cluster.
 *
 * @public
 */
export interface ClusterSummary {
  /**
   * The ID of the cluster.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The ARN of the cluster.
   *
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface ListClustersOutput {
  /**
   * If nextToken is returned, there are more results available. The value of nextToken is a unique pagination token for each page. To
   * retrieve the next page, make the call again using the returned token.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * An array of the returned clusters.
   *
   * @public
   */
  clusters: ClusterSummary[] | undefined;
}

/**
 * @public
 */
export interface PutClusterPolicyInput {
  /**
   * The ID of the cluster.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The resource-based policy document to attach to the cluster. This should be a valid JSON policy document that defines permissions and
   * conditions.
   *
   * @public
   */
  policy: string | undefined;

  /**
   * A flag that allows you to bypass the policy lockout safety check. When set to true, this parameter allows you to apply a policy that
   * might lock you out of the cluster. Use with caution.
   *
   * @public
   */
  bypassPolicyLockoutSafetyCheck?: boolean | undefined;

  /**
   * The expected version of the current policy. This parameter ensures that you're updating the correct version of the policy and helps
   * prevent concurrent modification conflicts.
   *
   * @public
   */
  expectedPolicyVersion?: string | undefined;

  /**
   * Idempotency token so a request is only processed once.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutClusterPolicyOutput {
  /**
   * The version of the policy after it has been updated or created.
   *
   * @public
   */
  policyVersion: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterInput {
  /**
   * The ID of the cluster you want to update.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * Specifies whether to enable deletion protection in your cluster.
   *
   * @public
   */
  deletionProtectionEnabled?: boolean | undefined;

  /**
   * The KMS key that encrypts and protects the data on your cluster. You can specify the ARN, ID, or alias of an existing key or have
   * Amazon Web Services create a default key for you.
   *
   * To switch to the key owned by Amazon Web Services, specify the reserved value `AWS_OWNED_KMS_KEY`.
   *
   * @public
   */
  kmsEncryptionKey?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request
   * completes only once. With an idempotent request, if the original request completes successfully. The subsequent retries with the same
   * client token return the result from the original successful request and they have no additional effect.
   *
   * If you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The new multi-Region cluster configuration settings to be applied during an update operation.
   *
   * @public
   */
  multiRegionProperties?: MultiRegionProperties | undefined;

  /**
   * The number of days that you can recover the cluster to an earlier point in time. To opt the cluster out of point-in-time recovery,
   * specify 0. If you omit this parameter, the recovery period doesn't change.
   *
   * @public
   */
  recoveryPeriodInDays?: number | undefined;

  /**
   * The complete set of metric groups to enable for advanced monitoring on the cluster. This list replaces the current set, so any metric
   * group that you don't include is disabled. To disable all metric groups, specify an empty list (`[]`). If you omit this parameter, the
   * current setting doesn't change.
   *
   * To view the metric groups enabled on a cluster, use *GetCluster*.
   *
   * @public
   */
  metricGroups?: MetricGroupRequest[] | undefined;
}

/**
 * The details of the cluster after it has been updated.
 *
 * @public
 */
export interface UpdateClusterOutput {
  /**
   * The ID of the cluster to update.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The ARN of the updated cluster.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the updated cluster.
   *
   * @public
   */
  status: ClusterStatus | undefined;

  /**
   * The time of when the cluster was created.
   *
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * Kinesis stream target configuration.
 *
 * @public
 */
export interface KinesisTargetDefinition {
  /**
   * The ARN of the Kinesis stream.
   *
   * @public
   */
  streamArn: string | undefined;

  /**
   * The ARN of the IAM role that grants permission to write to the Kinesis stream. This can be a standard role
   * (`arn:aws:iam::account-id:role/role-name`) or a role with a path prefix (`arn:aws:iam::account-id:role/service-role/role-name`), such
   * as roles auto-created by the console.
   *
   * @public
   */
  roleArn: string | undefined;
}

/**
 * Target definition for stream destination.
 *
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
   * Kinesis stream target configuration.
   *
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
   * The ID of the cluster for which to create the stream.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * The target destination configuration for the stream. Contains Kinesis stream configuration including stream ARN and IAM role ARN.
   *
   * @public
   */
  targetDefinition: TargetDefinition | undefined;

  /**
   * The ordering mode for the stream. Determines how change events are ordered when delivered to the target.
   *
   * @public
   */
  ordering: StreamOrdering | undefined;

  /**
   * The format of the stream records.
   *
   * @public
   */
  format: StreamFormat | undefined;

  /**
   * A map of key and value pairs to use to tag your stream.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request
   * completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same
   * client token return the result from the original successful request and they have no additional effect.
   *
   * If you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The output of a created stream.
 *
 * @public
 */
export interface CreateStreamOutput {
  /**
   * The ID of the cluster for the created stream.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * The ID of the created stream.
   *
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * The ARN of the created stream.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the created stream.
   *
   * @public
   */
  status: StreamStatus | undefined;

  /**
   * The time when Aurora DSQL created the stream.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The ordering mode of the created stream.
   *
   * @public
   */
  ordering: StreamOrdering | undefined;

  /**
   * The format of the created stream records.
   *
   * @public
   */
  format: StreamFormat | undefined;
}

/**
 * @public
 */
export interface DeleteStreamInput {
  /**
   * The ID of the cluster containing the stream to delete.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * The ID of the stream to delete.
   *
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request
   * completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same
   * client token return the result from the original successful request and they have no additional effect.
   *
   * If you don't specify a client token, the Amazon Web Services SDK automatically generates one.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The output from a deleted stream.
 *
 * @public
 */
export interface DeleteStreamOutput {
  /**
   * The ID of the cluster for the deleted stream.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * The ID of the deleted stream.
   *
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * The ARN of the deleted stream.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the stream.
   *
   * @public
   */
  status: StreamStatus | undefined;

  /**
   * The time when the stream was created.
   *
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The ARN of the resource for which you want to list the tags.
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
   * A map of key and value pairs that you used to tag your resource.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetStreamInput {
  /**
   * The ID of the cluster containing the stream to retrieve.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * The ID of the stream to retrieve.
   *
   * @public
   */
  streamIdentifier: string | undefined;
}

/**
 * Stream status reason with error and timestamp.
 *
 * @public
 */
export interface StatusReason {
  /**
   * The error code for the stream failure.
   *
   * @public
   */
  error: StreamFailureErrorCode | undefined;

  /**
   * The timestamp when the status was updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * The output of a retrieved stream.
 *
 * @public
 */
export interface GetStreamOutput {
  /**
   * The ID of the cluster for the retrieved stream.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * The ID of the retrieved stream.
   *
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * The ARN of the retrieved stream.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The current status of the retrieved stream.
   *
   * @public
   */
  status: StreamStatus | undefined;

  /**
   * The time when the stream was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The ordering mode of the stream.
   *
   * @public
   */
  ordering: StreamOrdering | undefined;

  /**
   * The format of the stream records.
   *
   * @public
   */
  format: StreamFormat | undefined;

  /**
   * The target definition for the stream destination.
   *
   * @public
   */
  targetDefinition?: TargetDefinition | undefined;

  /**
   * Stream status reason with error code and timestamp (if applicable).
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * A map of tags associated with the stream.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListStreamsInput {
  /**
   * The ID of the cluster for which to list streams.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * An optional parameter that specifies the maximum number of results to return. You can use nextToken to display the next page of
   * results. Default: 10.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * If your initial ListStreams operation returns a nextToken, you can include the returned nextToken in following ListStreams operations,
   * which returns results in the next page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information about a stream.
 *
 * @public
 */
export interface StreamSummary {
  /**
   * The ID of the cluster.
   *
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * The ID of the stream.
   *
   * @public
   */
  streamIdentifier: string | undefined;

  /**
   * The ARN of the stream.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The timestamp when the stream was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The current status of the stream.
   *
   * @public
   */
  status: StreamStatus | undefined;
}

/**
 * @public
 */
export interface ListStreamsOutput {
  /**
   * If nextToken is returned, there are more results available. The value of nextToken is a unique pagination token for each page. To
   * retrieve the next page, make the call again using the returned token.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * An array of the returned streams.
   *
   * @public
   */
  streams: StreamSummary[] | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The ARN of the resource that you want to tag.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * A map of key and value pairs to use to tag your resource.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * The ARN of the resource from which to remove tags.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The array of keys of the tags that you want to remove.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}
