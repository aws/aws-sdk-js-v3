import {
  AccessDeniedException,
  AccessDeniedException$,
  ClusterSource$,
  ClusterSourceDetails$,
  ClusterStatus,
  ClusterStatusReason$,
  ClusterStatusReasonCode,
  ClusterSummary$,
  ConflictException,
  ConflictException$,
  CreateCluster$,
  CreateClusterCommand,
  CreateClusterInput$,
  CreateClusterOutput$,
  CreateClusterVersionEntry$,
  CreateStream$,
  CreateStreamCommand,
  CreateStreamInput$,
  CreateStreamOutput$,
  DeleteCluster$,
  DeleteClusterCommand,
  DeleteClusterInput$,
  DeleteClusterOutput$,
  DeleteClusterPolicy$,
  DeleteClusterPolicyCommand,
  DeleteClusterPolicyInput$,
  DeleteClusterPolicyOutput$,
  DeleteStream$,
  DeleteStreamCommand,
  DeleteStreamInput$,
  DeleteStreamOutput$,
  DSQL,
  DSQLClient,
  DSQLServiceException,
  EncryptionDetails$,
  EncryptionStatus,
  EncryptionType,
  EphemeralDetails$,
  GetCluster$,
  GetClusterCommand,
  GetClusterInput$,
  GetClusterOutput$,
  GetClusterPolicy$,
  GetClusterPolicyCommand,
  GetClusterPolicyInput$,
  GetClusterPolicyOutput$,
  GetStream$,
  GetStreamCommand,
  GetStreamInput$,
  GetStreamOutput$,
  GetVpcEndpointServiceName$,
  GetVpcEndpointServiceNameCommand,
  GetVpcEndpointServiceNameInput$,
  GetVpcEndpointServiceNameOutput$,
  InternalServerException,
  InternalServerException$,
  KinesisTargetDefinition$,
  ListClusters$,
  ListClustersCommand,
  ListClustersInput$,
  ListClustersOutput$,
  ListStreams$,
  ListStreamsCommand,
  ListStreamsInput$,
  ListStreamsOutput$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceInput$,
  ListTagsForResourceOutput$,
  MetricGroup,
  MetricGroupRequest$,
  MetricGroupResponse$,
  MultiRegionProperties$,
  paginateListClusters,
  paginateListStreams,
  PointInTimeSource$,
  PointInTimeSourceDetails$,
  PointInTimeTarget$,
  PutClusterPolicy$,
  PutClusterPolicyCommand,
  PutClusterPolicyInput$,
  PutClusterPolicyOutput$,
  RecoveryDetails$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  StatusReason$,
  StreamFailureErrorCode,
  StreamFormat,
  StreamOrdering,
  StreamStatus,
  StreamSummary$,
  TagResource$,
  TagResourceCommand,
  TagResourceInput$,
  TargetDefinition$,
  ThrottlingException,
  ThrottlingException$,
  Timespec$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UpdateCluster$,
  UpdateClusterCommand,
  UpdateClusterInput$,
  UpdateClusterOutput$,
  ValidationException,
  ValidationException$,
  ValidationExceptionField$,
  ValidationExceptionReason,
  VersionAction,
  VersionEntryRequest$,
  VersionEntryResponse$,
  VersionStatus,
  waitForClusterActive,
  waitForClusterNotExists,
  waitForStreamActive,
  waitForStreamNotExists,
  waitUntilClusterActive,
  waitUntilClusterNotExists,
  waitUntilStreamActive,
  waitUntilStreamNotExists,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof DSQLClient === "function");
assert(typeof DSQL === "function");
// commands
assert(typeof CreateClusterCommand === "function");
assert(typeof CreateCluster$ === "object");
assert(typeof CreateStreamCommand === "function");
assert(typeof CreateStream$ === "object");
assert(typeof DeleteClusterCommand === "function");
assert(typeof DeleteCluster$ === "object");
assert(typeof DeleteClusterPolicyCommand === "function");
assert(typeof DeleteClusterPolicy$ === "object");
assert(typeof DeleteStreamCommand === "function");
assert(typeof DeleteStream$ === "object");
assert(typeof GetClusterCommand === "function");
assert(typeof GetCluster$ === "object");
assert(typeof GetClusterPolicyCommand === "function");
assert(typeof GetClusterPolicy$ === "object");
assert(typeof GetStreamCommand === "function");
assert(typeof GetStream$ === "object");
assert(typeof GetVpcEndpointServiceNameCommand === "function");
assert(typeof GetVpcEndpointServiceName$ === "object");
assert(typeof ListClustersCommand === "function");
assert(typeof ListClusters$ === "object");
assert(typeof ListStreamsCommand === "function");
assert(typeof ListStreams$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof PutClusterPolicyCommand === "function");
assert(typeof PutClusterPolicy$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateClusterCommand === "function");
assert(typeof UpdateCluster$ === "object");
// structural schemas
assert(typeof ClusterSource$ === "object");
assert(typeof ClusterSourceDetails$ === "object");
assert(typeof ClusterStatusReason$ === "object");
assert(typeof ClusterSummary$ === "object");
assert(typeof CreateClusterInput$ === "object");
assert(typeof CreateClusterOutput$ === "object");
assert(typeof CreateClusterVersionEntry$ === "object");
assert(typeof CreateStreamInput$ === "object");
assert(typeof CreateStreamOutput$ === "object");
assert(typeof DeleteClusterInput$ === "object");
assert(typeof DeleteClusterOutput$ === "object");
assert(typeof DeleteClusterPolicyInput$ === "object");
assert(typeof DeleteClusterPolicyOutput$ === "object");
assert(typeof DeleteStreamInput$ === "object");
assert(typeof DeleteStreamOutput$ === "object");
assert(typeof EncryptionDetails$ === "object");
assert(typeof EphemeralDetails$ === "object");
assert(typeof GetClusterInput$ === "object");
assert(typeof GetClusterOutput$ === "object");
assert(typeof GetClusterPolicyInput$ === "object");
assert(typeof GetClusterPolicyOutput$ === "object");
assert(typeof GetStreamInput$ === "object");
assert(typeof GetStreamOutput$ === "object");
assert(typeof GetVpcEndpointServiceNameInput$ === "object");
assert(typeof GetVpcEndpointServiceNameOutput$ === "object");
assert(typeof KinesisTargetDefinition$ === "object");
assert(typeof ListClustersInput$ === "object");
assert(typeof ListClustersOutput$ === "object");
assert(typeof ListStreamsInput$ === "object");
assert(typeof ListStreamsOutput$ === "object");
assert(typeof ListTagsForResourceInput$ === "object");
assert(typeof ListTagsForResourceOutput$ === "object");
assert(typeof MetricGroupRequest$ === "object");
assert(typeof MetricGroupResponse$ === "object");
assert(typeof MultiRegionProperties$ === "object");
assert(typeof PointInTimeSource$ === "object");
assert(typeof PointInTimeSourceDetails$ === "object");
assert(typeof PointInTimeTarget$ === "object");
assert(typeof PutClusterPolicyInput$ === "object");
assert(typeof PutClusterPolicyOutput$ === "object");
assert(typeof RecoveryDetails$ === "object");
assert(typeof StatusReason$ === "object");
assert(typeof StreamSummary$ === "object");
assert(typeof TagResourceInput$ === "object");
assert(typeof TargetDefinition$ === "object");
assert(typeof Timespec$ === "object");
assert(typeof UntagResourceInput$ === "object");
assert(typeof UpdateClusterInput$ === "object");
assert(typeof UpdateClusterOutput$ === "object");
assert(typeof ValidationExceptionField$ === "object");
assert(typeof VersionEntryRequest$ === "object");
assert(typeof VersionEntryResponse$ === "object");
// enums
assert(typeof ClusterStatus === "object");
assert(typeof ClusterStatusReasonCode === "object");
assert(typeof EncryptionStatus === "object");
assert(typeof EncryptionType === "object");
assert(typeof MetricGroup === "object");
assert(typeof StreamFailureErrorCode === "object");
assert(typeof StreamFormat === "object");
assert(typeof StreamOrdering === "object");
assert(typeof StreamStatus === "object");
assert(typeof ValidationExceptionReason === "object");
assert(typeof VersionAction === "object");
assert(typeof VersionStatus === "object");
// errors
assert(AccessDeniedException.prototype instanceof DSQLServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof DSQLServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof DSQLServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof DSQLServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof DSQLServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof DSQLServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof DSQLServiceException);
assert(typeof ValidationException$ === "object");
assert(DSQLServiceException.prototype instanceof Error);
// waiters
assert(typeof waitForClusterActive === "function");
assert(typeof waitForClusterNotExists === "function");
assert(typeof waitForStreamActive === "function");
assert(typeof waitForStreamNotExists === "function");
assert(typeof waitUntilClusterActive === "function");
assert(typeof waitUntilClusterNotExists === "function");
assert(typeof waitUntilStreamActive === "function");
assert(typeof waitUntilStreamNotExists === "function");
// paginators
assert(typeof paginateListClusters === "function");
assert(typeof paginateListStreams === "function");
console.log(`DSQL index test passed.`);
