// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AddTagsToResourceCommandInput,
  type AddTagsToResourceCommandOutput,
  AddTagsToResourceCommand,
} from "./commands/AddTagsToResourceCommand";
import {
  type AuthorizeCacheSecurityGroupIngressCommandInput,
  type AuthorizeCacheSecurityGroupIngressCommandOutput,
  AuthorizeCacheSecurityGroupIngressCommand,
} from "./commands/AuthorizeCacheSecurityGroupIngressCommand";
import {
  type BatchApplyUpdateActionCommandInput,
  type BatchApplyUpdateActionCommandOutput,
  BatchApplyUpdateActionCommand,
} from "./commands/BatchApplyUpdateActionCommand";
import {
  type BatchStopUpdateActionCommandInput,
  type BatchStopUpdateActionCommandOutput,
  BatchStopUpdateActionCommand,
} from "./commands/BatchStopUpdateActionCommand";
import {
  type CompleteMigrationCommandInput,
  type CompleteMigrationCommandOutput,
  CompleteMigrationCommand,
} from "./commands/CompleteMigrationCommand";
import {
  type CopyServerlessCacheSnapshotCommandInput,
  type CopyServerlessCacheSnapshotCommandOutput,
  CopyServerlessCacheSnapshotCommand,
} from "./commands/CopyServerlessCacheSnapshotCommand";
import {
  type CopySnapshotCommandInput,
  type CopySnapshotCommandOutput,
  CopySnapshotCommand,
} from "./commands/CopySnapshotCommand";
import {
  type CreateCacheClusterCommandInput,
  type CreateCacheClusterCommandOutput,
  CreateCacheClusterCommand,
} from "./commands/CreateCacheClusterCommand";
import {
  type CreateCacheParameterGroupCommandInput,
  type CreateCacheParameterGroupCommandOutput,
  CreateCacheParameterGroupCommand,
} from "./commands/CreateCacheParameterGroupCommand";
import {
  type CreateCacheSecurityGroupCommandInput,
  type CreateCacheSecurityGroupCommandOutput,
  CreateCacheSecurityGroupCommand,
} from "./commands/CreateCacheSecurityGroupCommand";
import {
  type CreateCacheSubnetGroupCommandInput,
  type CreateCacheSubnetGroupCommandOutput,
  CreateCacheSubnetGroupCommand,
} from "./commands/CreateCacheSubnetGroupCommand";
import {
  type CreateGlobalReplicationGroupCommandInput,
  type CreateGlobalReplicationGroupCommandOutput,
  CreateGlobalReplicationGroupCommand,
} from "./commands/CreateGlobalReplicationGroupCommand";
import {
  type CreateReplicationGroupCommandInput,
  type CreateReplicationGroupCommandOutput,
  CreateReplicationGroupCommand,
} from "./commands/CreateReplicationGroupCommand";
import {
  type CreateServerlessCacheCommandInput,
  type CreateServerlessCacheCommandOutput,
  CreateServerlessCacheCommand,
} from "./commands/CreateServerlessCacheCommand";
import {
  type CreateServerlessCacheSnapshotCommandInput,
  type CreateServerlessCacheSnapshotCommandOutput,
  CreateServerlessCacheSnapshotCommand,
} from "./commands/CreateServerlessCacheSnapshotCommand";
import {
  type CreateSnapshotCommandInput,
  type CreateSnapshotCommandOutput,
  CreateSnapshotCommand,
} from "./commands/CreateSnapshotCommand";
import {
  type CreateUserCommandInput,
  type CreateUserCommandOutput,
  CreateUserCommand,
} from "./commands/CreateUserCommand";
import {
  type CreateUserGroupCommandInput,
  type CreateUserGroupCommandOutput,
  CreateUserGroupCommand,
} from "./commands/CreateUserGroupCommand";
import {
  type DecreaseNodeGroupsInGlobalReplicationGroupCommandInput,
  type DecreaseNodeGroupsInGlobalReplicationGroupCommandOutput,
  DecreaseNodeGroupsInGlobalReplicationGroupCommand,
} from "./commands/DecreaseNodeGroupsInGlobalReplicationGroupCommand";
import {
  type DecreaseReplicaCountCommandInput,
  type DecreaseReplicaCountCommandOutput,
  DecreaseReplicaCountCommand,
} from "./commands/DecreaseReplicaCountCommand";
import {
  type DeleteCacheClusterCommandInput,
  type DeleteCacheClusterCommandOutput,
  DeleteCacheClusterCommand,
} from "./commands/DeleteCacheClusterCommand";
import {
  type DeleteCacheParameterGroupCommandInput,
  type DeleteCacheParameterGroupCommandOutput,
  DeleteCacheParameterGroupCommand,
} from "./commands/DeleteCacheParameterGroupCommand";
import {
  type DeleteCacheSecurityGroupCommandInput,
  type DeleteCacheSecurityGroupCommandOutput,
  DeleteCacheSecurityGroupCommand,
} from "./commands/DeleteCacheSecurityGroupCommand";
import {
  type DeleteCacheSubnetGroupCommandInput,
  type DeleteCacheSubnetGroupCommandOutput,
  DeleteCacheSubnetGroupCommand,
} from "./commands/DeleteCacheSubnetGroupCommand";
import {
  type DeleteGlobalReplicationGroupCommandInput,
  type DeleteGlobalReplicationGroupCommandOutput,
  DeleteGlobalReplicationGroupCommand,
} from "./commands/DeleteGlobalReplicationGroupCommand";
import {
  type DeleteReplicationGroupCommandInput,
  type DeleteReplicationGroupCommandOutput,
  DeleteReplicationGroupCommand,
} from "./commands/DeleteReplicationGroupCommand";
import {
  type DeleteServerlessCacheCommandInput,
  type DeleteServerlessCacheCommandOutput,
  DeleteServerlessCacheCommand,
} from "./commands/DeleteServerlessCacheCommand";
import {
  type DeleteServerlessCacheSnapshotCommandInput,
  type DeleteServerlessCacheSnapshotCommandOutput,
  DeleteServerlessCacheSnapshotCommand,
} from "./commands/DeleteServerlessCacheSnapshotCommand";
import {
  type DeleteSnapshotCommandInput,
  type DeleteSnapshotCommandOutput,
  DeleteSnapshotCommand,
} from "./commands/DeleteSnapshotCommand";
import {
  type DeleteUserCommandInput,
  type DeleteUserCommandOutput,
  DeleteUserCommand,
} from "./commands/DeleteUserCommand";
import {
  type DeleteUserGroupCommandInput,
  type DeleteUserGroupCommandOutput,
  DeleteUserGroupCommand,
} from "./commands/DeleteUserGroupCommand";
import {
  type DescribeCacheClustersCommandInput,
  type DescribeCacheClustersCommandOutput,
  DescribeCacheClustersCommand,
} from "./commands/DescribeCacheClustersCommand";
import {
  type DescribeCacheEngineVersionsCommandInput,
  type DescribeCacheEngineVersionsCommandOutput,
  DescribeCacheEngineVersionsCommand,
} from "./commands/DescribeCacheEngineVersionsCommand";
import {
  type DescribeCacheParameterGroupsCommandInput,
  type DescribeCacheParameterGroupsCommandOutput,
  DescribeCacheParameterGroupsCommand,
} from "./commands/DescribeCacheParameterGroupsCommand";
import {
  type DescribeCacheParametersCommandInput,
  type DescribeCacheParametersCommandOutput,
  DescribeCacheParametersCommand,
} from "./commands/DescribeCacheParametersCommand";
import {
  type DescribeCacheSecurityGroupsCommandInput,
  type DescribeCacheSecurityGroupsCommandOutput,
  DescribeCacheSecurityGroupsCommand,
} from "./commands/DescribeCacheSecurityGroupsCommand";
import {
  type DescribeCacheSubnetGroupsCommandInput,
  type DescribeCacheSubnetGroupsCommandOutput,
  DescribeCacheSubnetGroupsCommand,
} from "./commands/DescribeCacheSubnetGroupsCommand";
import {
  type DescribeEngineDefaultParametersCommandInput,
  type DescribeEngineDefaultParametersCommandOutput,
  DescribeEngineDefaultParametersCommand,
} from "./commands/DescribeEngineDefaultParametersCommand";
import {
  type DescribeEventsCommandInput,
  type DescribeEventsCommandOutput,
  DescribeEventsCommand,
} from "./commands/DescribeEventsCommand";
import {
  type DescribeGlobalReplicationGroupsCommandInput,
  type DescribeGlobalReplicationGroupsCommandOutput,
  DescribeGlobalReplicationGroupsCommand,
} from "./commands/DescribeGlobalReplicationGroupsCommand";
import {
  type DescribeReplicationGroupsCommandInput,
  type DescribeReplicationGroupsCommandOutput,
  DescribeReplicationGroupsCommand,
} from "./commands/DescribeReplicationGroupsCommand";
import {
  type DescribeReservedCacheNodesCommandInput,
  type DescribeReservedCacheNodesCommandOutput,
  DescribeReservedCacheNodesCommand,
} from "./commands/DescribeReservedCacheNodesCommand";
import {
  type DescribeReservedCacheNodesOfferingsCommandInput,
  type DescribeReservedCacheNodesOfferingsCommandOutput,
  DescribeReservedCacheNodesOfferingsCommand,
} from "./commands/DescribeReservedCacheNodesOfferingsCommand";
import {
  type DescribeServerlessCachesCommandInput,
  type DescribeServerlessCachesCommandOutput,
  DescribeServerlessCachesCommand,
} from "./commands/DescribeServerlessCachesCommand";
import {
  type DescribeServerlessCacheSnapshotsCommandInput,
  type DescribeServerlessCacheSnapshotsCommandOutput,
  DescribeServerlessCacheSnapshotsCommand,
} from "./commands/DescribeServerlessCacheSnapshotsCommand";
import {
  type DescribeServiceUpdatesCommandInput,
  type DescribeServiceUpdatesCommandOutput,
  DescribeServiceUpdatesCommand,
} from "./commands/DescribeServiceUpdatesCommand";
import {
  type DescribeSnapshotsCommandInput,
  type DescribeSnapshotsCommandOutput,
  DescribeSnapshotsCommand,
} from "./commands/DescribeSnapshotsCommand";
import {
  type DescribeUpdateActionsCommandInput,
  type DescribeUpdateActionsCommandOutput,
  DescribeUpdateActionsCommand,
} from "./commands/DescribeUpdateActionsCommand";
import {
  type DescribeUserGroupsCommandInput,
  type DescribeUserGroupsCommandOutput,
  DescribeUserGroupsCommand,
} from "./commands/DescribeUserGroupsCommand";
import {
  type DescribeUsersCommandInput,
  type DescribeUsersCommandOutput,
  DescribeUsersCommand,
} from "./commands/DescribeUsersCommand";
import {
  type DisassociateGlobalReplicationGroupCommandInput,
  type DisassociateGlobalReplicationGroupCommandOutput,
  DisassociateGlobalReplicationGroupCommand,
} from "./commands/DisassociateGlobalReplicationGroupCommand";
import {
  type ExportServerlessCacheSnapshotCommandInput,
  type ExportServerlessCacheSnapshotCommandOutput,
  ExportServerlessCacheSnapshotCommand,
} from "./commands/ExportServerlessCacheSnapshotCommand";
import {
  type FailoverGlobalReplicationGroupCommandInput,
  type FailoverGlobalReplicationGroupCommandOutput,
  FailoverGlobalReplicationGroupCommand,
} from "./commands/FailoverGlobalReplicationGroupCommand";
import {
  type IncreaseNodeGroupsInGlobalReplicationGroupCommandInput,
  type IncreaseNodeGroupsInGlobalReplicationGroupCommandOutput,
  IncreaseNodeGroupsInGlobalReplicationGroupCommand,
} from "./commands/IncreaseNodeGroupsInGlobalReplicationGroupCommand";
import {
  type IncreaseReplicaCountCommandInput,
  type IncreaseReplicaCountCommandOutput,
  IncreaseReplicaCountCommand,
} from "./commands/IncreaseReplicaCountCommand";
import {
  type ListAllowedNodeTypeModificationsCommandInput,
  type ListAllowedNodeTypeModificationsCommandOutput,
  ListAllowedNodeTypeModificationsCommand,
} from "./commands/ListAllowedNodeTypeModificationsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ModifyCacheClusterCommandInput,
  type ModifyCacheClusterCommandOutput,
  ModifyCacheClusterCommand,
} from "./commands/ModifyCacheClusterCommand";
import {
  type ModifyCacheParameterGroupCommandInput,
  type ModifyCacheParameterGroupCommandOutput,
  ModifyCacheParameterGroupCommand,
} from "./commands/ModifyCacheParameterGroupCommand";
import {
  type ModifyCacheSubnetGroupCommandInput,
  type ModifyCacheSubnetGroupCommandOutput,
  ModifyCacheSubnetGroupCommand,
} from "./commands/ModifyCacheSubnetGroupCommand";
import {
  type ModifyGlobalReplicationGroupCommandInput,
  type ModifyGlobalReplicationGroupCommandOutput,
  ModifyGlobalReplicationGroupCommand,
} from "./commands/ModifyGlobalReplicationGroupCommand";
import {
  type ModifyReplicationGroupCommandInput,
  type ModifyReplicationGroupCommandOutput,
  ModifyReplicationGroupCommand,
} from "./commands/ModifyReplicationGroupCommand";
import {
  type ModifyReplicationGroupShardConfigurationCommandInput,
  type ModifyReplicationGroupShardConfigurationCommandOutput,
  ModifyReplicationGroupShardConfigurationCommand,
} from "./commands/ModifyReplicationGroupShardConfigurationCommand";
import {
  type ModifyServerlessCacheCommandInput,
  type ModifyServerlessCacheCommandOutput,
  ModifyServerlessCacheCommand,
} from "./commands/ModifyServerlessCacheCommand";
import {
  type ModifyUserCommandInput,
  type ModifyUserCommandOutput,
  ModifyUserCommand,
} from "./commands/ModifyUserCommand";
import {
  type ModifyUserGroupCommandInput,
  type ModifyUserGroupCommandOutput,
  ModifyUserGroupCommand,
} from "./commands/ModifyUserGroupCommand";
import {
  type PrepareMigrationCommandInput,
  type PrepareMigrationCommandOutput,
  PrepareMigrationCommand,
} from "./commands/PrepareMigrationCommand";
import {
  type PurchaseReservedCacheNodesOfferingCommandInput,
  type PurchaseReservedCacheNodesOfferingCommandOutput,
  PurchaseReservedCacheNodesOfferingCommand,
} from "./commands/PurchaseReservedCacheNodesOfferingCommand";
import {
  type RebalanceSlotsInGlobalReplicationGroupCommandInput,
  type RebalanceSlotsInGlobalReplicationGroupCommandOutput,
  RebalanceSlotsInGlobalReplicationGroupCommand,
} from "./commands/RebalanceSlotsInGlobalReplicationGroupCommand";
import {
  type RebootCacheClusterCommandInput,
  type RebootCacheClusterCommandOutput,
  RebootCacheClusterCommand,
} from "./commands/RebootCacheClusterCommand";
import {
  type RemoveTagsFromResourceCommandInput,
  type RemoveTagsFromResourceCommandOutput,
  RemoveTagsFromResourceCommand,
} from "./commands/RemoveTagsFromResourceCommand";
import {
  type ResetCacheParameterGroupCommandInput,
  type ResetCacheParameterGroupCommandOutput,
  ResetCacheParameterGroupCommand,
} from "./commands/ResetCacheParameterGroupCommand";
import {
  type RevokeCacheSecurityGroupIngressCommandInput,
  type RevokeCacheSecurityGroupIngressCommandOutput,
  RevokeCacheSecurityGroupIngressCommand,
} from "./commands/RevokeCacheSecurityGroupIngressCommand";
import {
  type StartMigrationCommandInput,
  type StartMigrationCommandOutput,
  StartMigrationCommand,
} from "./commands/StartMigrationCommand";
import {
  type StopMigrationCommandInput,
  type StopMigrationCommandOutput,
  StopMigrationCommand,
} from "./commands/StopMigrationCommand";
import {
  type TestFailoverCommandInput,
  type TestFailoverCommandOutput,
  TestFailoverCommand,
} from "./commands/TestFailoverCommand";
import {
  type TestMigrationCommandInput,
  type TestMigrationCommandOutput,
  TestMigrationCommand,
} from "./commands/TestMigrationCommand";
import { ElastiCacheClient } from "./ElastiCacheClient";
import type { ElastiCacheServiceException } from "./models/ElastiCacheServiceException";
import type { CacheClusterNotFoundFault, ReplicationGroupNotFoundFault } from "./models/errors";
import { paginateDescribeCacheClusters } from "./pagination/DescribeCacheClustersPaginator";
import { paginateDescribeCacheEngineVersions } from "./pagination/DescribeCacheEngineVersionsPaginator";
import { paginateDescribeCacheParameterGroups } from "./pagination/DescribeCacheParameterGroupsPaginator";
import { paginateDescribeCacheParameters } from "./pagination/DescribeCacheParametersPaginator";
import { paginateDescribeCacheSecurityGroups } from "./pagination/DescribeCacheSecurityGroupsPaginator";
import { paginateDescribeCacheSubnetGroups } from "./pagination/DescribeCacheSubnetGroupsPaginator";
import { paginateDescribeEngineDefaultParameters } from "./pagination/DescribeEngineDefaultParametersPaginator";
import { paginateDescribeEvents } from "./pagination/DescribeEventsPaginator";
import { paginateDescribeGlobalReplicationGroups } from "./pagination/DescribeGlobalReplicationGroupsPaginator";
import { paginateDescribeReplicationGroups } from "./pagination/DescribeReplicationGroupsPaginator";
import { paginateDescribeReservedCacheNodesOfferings } from "./pagination/DescribeReservedCacheNodesOfferingsPaginator";
import { paginateDescribeReservedCacheNodes } from "./pagination/DescribeReservedCacheNodesPaginator";
import { paginateDescribeServerlessCacheSnapshots } from "./pagination/DescribeServerlessCacheSnapshotsPaginator";
import { paginateDescribeServerlessCaches } from "./pagination/DescribeServerlessCachesPaginator";
import { paginateDescribeServiceUpdates } from "./pagination/DescribeServiceUpdatesPaginator";
import { paginateDescribeSnapshots } from "./pagination/DescribeSnapshotsPaginator";
import { paginateDescribeUpdateActions } from "./pagination/DescribeUpdateActionsPaginator";
import { paginateDescribeUserGroups } from "./pagination/DescribeUserGroupsPaginator";
import { paginateDescribeUsers } from "./pagination/DescribeUsersPaginator";
import { waitUntilCacheClusterAvailable } from "./waiters/waitForCacheClusterAvailable";
import { waitUntilCacheClusterDeleted } from "./waiters/waitForCacheClusterDeleted";
import { waitUntilReplicationGroupAvailable } from "./waiters/waitForReplicationGroupAvailable";
import { waitUntilReplicationGroupDeleted } from "./waiters/waitForReplicationGroupDeleted";

const commands = {
  AddTagsToResourceCommand,
  AuthorizeCacheSecurityGroupIngressCommand,
  BatchApplyUpdateActionCommand,
  BatchStopUpdateActionCommand,
  CompleteMigrationCommand,
  CopyServerlessCacheSnapshotCommand,
  CopySnapshotCommand,
  CreateCacheClusterCommand,
  CreateCacheParameterGroupCommand,
  CreateCacheSecurityGroupCommand,
  CreateCacheSubnetGroupCommand,
  CreateGlobalReplicationGroupCommand,
  CreateReplicationGroupCommand,
  CreateServerlessCacheCommand,
  CreateServerlessCacheSnapshotCommand,
  CreateSnapshotCommand,
  CreateUserCommand,
  CreateUserGroupCommand,
  DecreaseNodeGroupsInGlobalReplicationGroupCommand,
  DecreaseReplicaCountCommand,
  DeleteCacheClusterCommand,
  DeleteCacheParameterGroupCommand,
  DeleteCacheSecurityGroupCommand,
  DeleteCacheSubnetGroupCommand,
  DeleteGlobalReplicationGroupCommand,
  DeleteReplicationGroupCommand,
  DeleteServerlessCacheCommand,
  DeleteServerlessCacheSnapshotCommand,
  DeleteSnapshotCommand,
  DeleteUserCommand,
  DeleteUserGroupCommand,
  DescribeCacheClustersCommand,
  DescribeCacheEngineVersionsCommand,
  DescribeCacheParameterGroupsCommand,
  DescribeCacheParametersCommand,
  DescribeCacheSecurityGroupsCommand,
  DescribeCacheSubnetGroupsCommand,
  DescribeEngineDefaultParametersCommand,
  DescribeEventsCommand,
  DescribeGlobalReplicationGroupsCommand,
  DescribeReplicationGroupsCommand,
  DescribeReservedCacheNodesCommand,
  DescribeReservedCacheNodesOfferingsCommand,
  DescribeServerlessCachesCommand,
  DescribeServerlessCacheSnapshotsCommand,
  DescribeServiceUpdatesCommand,
  DescribeSnapshotsCommand,
  DescribeUpdateActionsCommand,
  DescribeUserGroupsCommand,
  DescribeUsersCommand,
  DisassociateGlobalReplicationGroupCommand,
  ExportServerlessCacheSnapshotCommand,
  FailoverGlobalReplicationGroupCommand,
  IncreaseNodeGroupsInGlobalReplicationGroupCommand,
  IncreaseReplicaCountCommand,
  ListAllowedNodeTypeModificationsCommand,
  ListTagsForResourceCommand,
  ModifyCacheClusterCommand,
  ModifyCacheParameterGroupCommand,
  ModifyCacheSubnetGroupCommand,
  ModifyGlobalReplicationGroupCommand,
  ModifyReplicationGroupCommand,
  ModifyReplicationGroupShardConfigurationCommand,
  ModifyServerlessCacheCommand,
  ModifyUserCommand,
  ModifyUserGroupCommand,
  PrepareMigrationCommand,
  PurchaseReservedCacheNodesOfferingCommand,
  RebalanceSlotsInGlobalReplicationGroupCommand,
  RebootCacheClusterCommand,
  RemoveTagsFromResourceCommand,
  ResetCacheParameterGroupCommand,
  RevokeCacheSecurityGroupIngressCommand,
  StartMigrationCommand,
  StopMigrationCommand,
  TestFailoverCommand,
  TestMigrationCommand,
};
const paginators = {
  paginateDescribeCacheClusters,
  paginateDescribeCacheEngineVersions,
  paginateDescribeCacheParameterGroups,
  paginateDescribeCacheParameters,
  paginateDescribeCacheSecurityGroups,
  paginateDescribeCacheSubnetGroups,
  paginateDescribeEngineDefaultParameters,
  paginateDescribeEvents,
  paginateDescribeGlobalReplicationGroups,
  paginateDescribeReplicationGroups,
  paginateDescribeReservedCacheNodes,
  paginateDescribeReservedCacheNodesOfferings,
  paginateDescribeServerlessCaches,
  paginateDescribeServerlessCacheSnapshots,
  paginateDescribeServiceUpdates,
  paginateDescribeSnapshots,
  paginateDescribeUpdateActions,
  paginateDescribeUserGroups,
  paginateDescribeUsers,
};
const waiters = {
  waitUntilCacheClusterAvailable,
  waitUntilCacheClusterDeleted,
  waitUntilReplicationGroupAvailable,
  waitUntilReplicationGroupDeleted,
};

/**
 * @public
 */
export interface ElastiCacheRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ElastiCache {
  /**
   * @see {@link AddTagsToResourceCommand}
   */
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<AddTagsToResourceCommandOutput>;
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    cb: (err: any, data?: AddTagsToResourceCommandOutput) => void
  ): void;
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: AddTagsToResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AuthorizeCacheSecurityGroupIngressCommand}
   */
  authorizeCacheSecurityGroupIngress(
    args: AuthorizeCacheSecurityGroupIngressCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<AuthorizeCacheSecurityGroupIngressCommandOutput>;
  authorizeCacheSecurityGroupIngress(
    args: AuthorizeCacheSecurityGroupIngressCommandInput,
    cb: (err: any, data?: AuthorizeCacheSecurityGroupIngressCommandOutput) => void
  ): void;
  authorizeCacheSecurityGroupIngress(
    args: AuthorizeCacheSecurityGroupIngressCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: AuthorizeCacheSecurityGroupIngressCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchApplyUpdateActionCommand}
   */
  batchApplyUpdateAction(
    args: BatchApplyUpdateActionCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<BatchApplyUpdateActionCommandOutput>;
  batchApplyUpdateAction(
    args: BatchApplyUpdateActionCommandInput,
    cb: (err: any, data?: BatchApplyUpdateActionCommandOutput) => void
  ): void;
  batchApplyUpdateAction(
    args: BatchApplyUpdateActionCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: BatchApplyUpdateActionCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchStopUpdateActionCommand}
   */
  batchStopUpdateAction(
    args: BatchStopUpdateActionCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<BatchStopUpdateActionCommandOutput>;
  batchStopUpdateAction(
    args: BatchStopUpdateActionCommandInput,
    cb: (err: any, data?: BatchStopUpdateActionCommandOutput) => void
  ): void;
  batchStopUpdateAction(
    args: BatchStopUpdateActionCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: BatchStopUpdateActionCommandOutput) => void
  ): void;

  /**
   * @see {@link CompleteMigrationCommand}
   */
  completeMigration(): Promise<CompleteMigrationCommandOutput>;
  completeMigration(
    args: CompleteMigrationCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CompleteMigrationCommandOutput>;
  completeMigration(
    args: CompleteMigrationCommandInput,
    cb: (err: any, data?: CompleteMigrationCommandOutput) => void
  ): void;
  completeMigration(
    args: CompleteMigrationCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CompleteMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link CopyServerlessCacheSnapshotCommand}
   */
  copyServerlessCacheSnapshot(
    args: CopyServerlessCacheSnapshotCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CopyServerlessCacheSnapshotCommandOutput>;
  copyServerlessCacheSnapshot(
    args: CopyServerlessCacheSnapshotCommandInput,
    cb: (err: any, data?: CopyServerlessCacheSnapshotCommandOutput) => void
  ): void;
  copyServerlessCacheSnapshot(
    args: CopyServerlessCacheSnapshotCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CopyServerlessCacheSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CopySnapshotCommand}
   */
  copySnapshot(
    args: CopySnapshotCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CopySnapshotCommandOutput>;
  copySnapshot(
    args: CopySnapshotCommandInput,
    cb: (err: any, data?: CopySnapshotCommandOutput) => void
  ): void;
  copySnapshot(
    args: CopySnapshotCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CopySnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCacheClusterCommand}
   */
  createCacheCluster(
    args: CreateCacheClusterCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateCacheClusterCommandOutput>;
  createCacheCluster(
    args: CreateCacheClusterCommandInput,
    cb: (err: any, data?: CreateCacheClusterCommandOutput) => void
  ): void;
  createCacheCluster(
    args: CreateCacheClusterCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateCacheClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCacheParameterGroupCommand}
   */
  createCacheParameterGroup(
    args: CreateCacheParameterGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateCacheParameterGroupCommandOutput>;
  createCacheParameterGroup(
    args: CreateCacheParameterGroupCommandInput,
    cb: (err: any, data?: CreateCacheParameterGroupCommandOutput) => void
  ): void;
  createCacheParameterGroup(
    args: CreateCacheParameterGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateCacheParameterGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCacheSecurityGroupCommand}
   */
  createCacheSecurityGroup(
    args: CreateCacheSecurityGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateCacheSecurityGroupCommandOutput>;
  createCacheSecurityGroup(
    args: CreateCacheSecurityGroupCommandInput,
    cb: (err: any, data?: CreateCacheSecurityGroupCommandOutput) => void
  ): void;
  createCacheSecurityGroup(
    args: CreateCacheSecurityGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateCacheSecurityGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCacheSubnetGroupCommand}
   */
  createCacheSubnetGroup(
    args: CreateCacheSubnetGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateCacheSubnetGroupCommandOutput>;
  createCacheSubnetGroup(
    args: CreateCacheSubnetGroupCommandInput,
    cb: (err: any, data?: CreateCacheSubnetGroupCommandOutput) => void
  ): void;
  createCacheSubnetGroup(
    args: CreateCacheSubnetGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateCacheSubnetGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGlobalReplicationGroupCommand}
   */
  createGlobalReplicationGroup(
    args: CreateGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateGlobalReplicationGroupCommandOutput>;
  createGlobalReplicationGroup(
    args: CreateGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: CreateGlobalReplicationGroupCommandOutput) => void
  ): void;
  createGlobalReplicationGroup(
    args: CreateGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateReplicationGroupCommand}
   */
  createReplicationGroup(
    args: CreateReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateReplicationGroupCommandOutput>;
  createReplicationGroup(
    args: CreateReplicationGroupCommandInput,
    cb: (err: any, data?: CreateReplicationGroupCommandOutput) => void
  ): void;
  createReplicationGroup(
    args: CreateReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServerlessCacheCommand}
   */
  createServerlessCache(
    args: CreateServerlessCacheCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateServerlessCacheCommandOutput>;
  createServerlessCache(
    args: CreateServerlessCacheCommandInput,
    cb: (err: any, data?: CreateServerlessCacheCommandOutput) => void
  ): void;
  createServerlessCache(
    args: CreateServerlessCacheCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateServerlessCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServerlessCacheSnapshotCommand}
   */
  createServerlessCacheSnapshot(
    args: CreateServerlessCacheSnapshotCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateServerlessCacheSnapshotCommandOutput>;
  createServerlessCacheSnapshot(
    args: CreateServerlessCacheSnapshotCommandInput,
    cb: (err: any, data?: CreateServerlessCacheSnapshotCommandOutput) => void
  ): void;
  createServerlessCacheSnapshot(
    args: CreateServerlessCacheSnapshotCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateServerlessCacheSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotCommand}
   */
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateSnapshotCommandOutput>;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserCommand}
   */
  createUser(
    args: CreateUserCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateUserCommandOutput>;
  createUser(
    args: CreateUserCommandInput,
    cb: (err: any, data?: CreateUserCommandOutput) => void
  ): void;
  createUser(
    args: CreateUserCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateUserCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserGroupCommand}
   */
  createUserGroup(
    args: CreateUserGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<CreateUserGroupCommandOutput>;
  createUserGroup(
    args: CreateUserGroupCommandInput,
    cb: (err: any, data?: CreateUserGroupCommandOutput) => void
  ): void;
  createUserGroup(
    args: CreateUserGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: CreateUserGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DecreaseNodeGroupsInGlobalReplicationGroupCommand}
   */
  decreaseNodeGroupsInGlobalReplicationGroup(
    args: DecreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DecreaseNodeGroupsInGlobalReplicationGroupCommandOutput>;
  decreaseNodeGroupsInGlobalReplicationGroup(
    args: DecreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: DecreaseNodeGroupsInGlobalReplicationGroupCommandOutput) => void
  ): void;
  decreaseNodeGroupsInGlobalReplicationGroup(
    args: DecreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DecreaseNodeGroupsInGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DecreaseReplicaCountCommand}
   */
  decreaseReplicaCount(
    args: DecreaseReplicaCountCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DecreaseReplicaCountCommandOutput>;
  decreaseReplicaCount(
    args: DecreaseReplicaCountCommandInput,
    cb: (err: any, data?: DecreaseReplicaCountCommandOutput) => void
  ): void;
  decreaseReplicaCount(
    args: DecreaseReplicaCountCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DecreaseReplicaCountCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCacheClusterCommand}
   */
  deleteCacheCluster(
    args: DeleteCacheClusterCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteCacheClusterCommandOutput>;
  deleteCacheCluster(
    args: DeleteCacheClusterCommandInput,
    cb: (err: any, data?: DeleteCacheClusterCommandOutput) => void
  ): void;
  deleteCacheCluster(
    args: DeleteCacheClusterCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteCacheClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCacheParameterGroupCommand}
   */
  deleteCacheParameterGroup(
    args: DeleteCacheParameterGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteCacheParameterGroupCommandOutput>;
  deleteCacheParameterGroup(
    args: DeleteCacheParameterGroupCommandInput,
    cb: (err: any, data?: DeleteCacheParameterGroupCommandOutput) => void
  ): void;
  deleteCacheParameterGroup(
    args: DeleteCacheParameterGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteCacheParameterGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCacheSecurityGroupCommand}
   */
  deleteCacheSecurityGroup(
    args: DeleteCacheSecurityGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteCacheSecurityGroupCommandOutput>;
  deleteCacheSecurityGroup(
    args: DeleteCacheSecurityGroupCommandInput,
    cb: (err: any, data?: DeleteCacheSecurityGroupCommandOutput) => void
  ): void;
  deleteCacheSecurityGroup(
    args: DeleteCacheSecurityGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteCacheSecurityGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCacheSubnetGroupCommand}
   */
  deleteCacheSubnetGroup(
    args: DeleteCacheSubnetGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteCacheSubnetGroupCommandOutput>;
  deleteCacheSubnetGroup(
    args: DeleteCacheSubnetGroupCommandInput,
    cb: (err: any, data?: DeleteCacheSubnetGroupCommandOutput) => void
  ): void;
  deleteCacheSubnetGroup(
    args: DeleteCacheSubnetGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteCacheSubnetGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGlobalReplicationGroupCommand}
   */
  deleteGlobalReplicationGroup(
    args: DeleteGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteGlobalReplicationGroupCommandOutput>;
  deleteGlobalReplicationGroup(
    args: DeleteGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: DeleteGlobalReplicationGroupCommandOutput) => void
  ): void;
  deleteGlobalReplicationGroup(
    args: DeleteGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteReplicationGroupCommand}
   */
  deleteReplicationGroup(
    args: DeleteReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteReplicationGroupCommandOutput>;
  deleteReplicationGroup(
    args: DeleteReplicationGroupCommandInput,
    cb: (err: any, data?: DeleteReplicationGroupCommandOutput) => void
  ): void;
  deleteReplicationGroup(
    args: DeleteReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServerlessCacheCommand}
   */
  deleteServerlessCache(
    args: DeleteServerlessCacheCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteServerlessCacheCommandOutput>;
  deleteServerlessCache(
    args: DeleteServerlessCacheCommandInput,
    cb: (err: any, data?: DeleteServerlessCacheCommandOutput) => void
  ): void;
  deleteServerlessCache(
    args: DeleteServerlessCacheCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteServerlessCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServerlessCacheSnapshotCommand}
   */
  deleteServerlessCacheSnapshot(
    args: DeleteServerlessCacheSnapshotCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteServerlessCacheSnapshotCommandOutput>;
  deleteServerlessCacheSnapshot(
    args: DeleteServerlessCacheSnapshotCommandInput,
    cb: (err: any, data?: DeleteServerlessCacheSnapshotCommandOutput) => void
  ): void;
  deleteServerlessCacheSnapshot(
    args: DeleteServerlessCacheSnapshotCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteServerlessCacheSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapshotCommand}
   */
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteSnapshotCommandOutput>;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserCommand}
   */
  deleteUser(
    args: DeleteUserCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteUserCommandOutput>;
  deleteUser(
    args: DeleteUserCommandInput,
    cb: (err: any, data?: DeleteUserCommandOutput) => void
  ): void;
  deleteUser(
    args: DeleteUserCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteUserCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserGroupCommand}
   */
  deleteUserGroup(
    args: DeleteUserGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DeleteUserGroupCommandOutput>;
  deleteUserGroup(
    args: DeleteUserGroupCommandInput,
    cb: (err: any, data?: DeleteUserGroupCommandOutput) => void
  ): void;
  deleteUserGroup(
    args: DeleteUserGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DeleteUserGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheClustersCommand}
   */
  describeCacheClusters(): Promise<DescribeCacheClustersCommandOutput>;
  describeCacheClusters(
    args: DescribeCacheClustersCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeCacheClustersCommandOutput>;
  describeCacheClusters(
    args: DescribeCacheClustersCommandInput,
    cb: (err: any, data?: DescribeCacheClustersCommandOutput) => void
  ): void;
  describeCacheClusters(
    args: DescribeCacheClustersCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeCacheClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheEngineVersionsCommand}
   */
  describeCacheEngineVersions(): Promise<DescribeCacheEngineVersionsCommandOutput>;
  describeCacheEngineVersions(
    args: DescribeCacheEngineVersionsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeCacheEngineVersionsCommandOutput>;
  describeCacheEngineVersions(
    args: DescribeCacheEngineVersionsCommandInput,
    cb: (err: any, data?: DescribeCacheEngineVersionsCommandOutput) => void
  ): void;
  describeCacheEngineVersions(
    args: DescribeCacheEngineVersionsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeCacheEngineVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheParameterGroupsCommand}
   */
  describeCacheParameterGroups(): Promise<DescribeCacheParameterGroupsCommandOutput>;
  describeCacheParameterGroups(
    args: DescribeCacheParameterGroupsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeCacheParameterGroupsCommandOutput>;
  describeCacheParameterGroups(
    args: DescribeCacheParameterGroupsCommandInput,
    cb: (err: any, data?: DescribeCacheParameterGroupsCommandOutput) => void
  ): void;
  describeCacheParameterGroups(
    args: DescribeCacheParameterGroupsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeCacheParameterGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheParametersCommand}
   */
  describeCacheParameters(
    args: DescribeCacheParametersCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeCacheParametersCommandOutput>;
  describeCacheParameters(
    args: DescribeCacheParametersCommandInput,
    cb: (err: any, data?: DescribeCacheParametersCommandOutput) => void
  ): void;
  describeCacheParameters(
    args: DescribeCacheParametersCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeCacheParametersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheSecurityGroupsCommand}
   */
  describeCacheSecurityGroups(): Promise<DescribeCacheSecurityGroupsCommandOutput>;
  describeCacheSecurityGroups(
    args: DescribeCacheSecurityGroupsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeCacheSecurityGroupsCommandOutput>;
  describeCacheSecurityGroups(
    args: DescribeCacheSecurityGroupsCommandInput,
    cb: (err: any, data?: DescribeCacheSecurityGroupsCommandOutput) => void
  ): void;
  describeCacheSecurityGroups(
    args: DescribeCacheSecurityGroupsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeCacheSecurityGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheSubnetGroupsCommand}
   */
  describeCacheSubnetGroups(): Promise<DescribeCacheSubnetGroupsCommandOutput>;
  describeCacheSubnetGroups(
    args: DescribeCacheSubnetGroupsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeCacheSubnetGroupsCommandOutput>;
  describeCacheSubnetGroups(
    args: DescribeCacheSubnetGroupsCommandInput,
    cb: (err: any, data?: DescribeCacheSubnetGroupsCommandOutput) => void
  ): void;
  describeCacheSubnetGroups(
    args: DescribeCacheSubnetGroupsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeCacheSubnetGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEngineDefaultParametersCommand}
   */
  describeEngineDefaultParameters(
    args: DescribeEngineDefaultParametersCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeEngineDefaultParametersCommandOutput>;
  describeEngineDefaultParameters(
    args: DescribeEngineDefaultParametersCommandInput,
    cb: (err: any, data?: DescribeEngineDefaultParametersCommandOutput) => void
  ): void;
  describeEngineDefaultParameters(
    args: DescribeEngineDefaultParametersCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeEngineDefaultParametersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEventsCommand}
   */
  describeEvents(): Promise<DescribeEventsCommandOutput>;
  describeEvents(
    args: DescribeEventsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeEventsCommandOutput>;
  describeEvents(
    args: DescribeEventsCommandInput,
    cb: (err: any, data?: DescribeEventsCommandOutput) => void
  ): void;
  describeEvents(
    args: DescribeEventsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGlobalReplicationGroupsCommand}
   */
  describeGlobalReplicationGroups(): Promise<DescribeGlobalReplicationGroupsCommandOutput>;
  describeGlobalReplicationGroups(
    args: DescribeGlobalReplicationGroupsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeGlobalReplicationGroupsCommandOutput>;
  describeGlobalReplicationGroups(
    args: DescribeGlobalReplicationGroupsCommandInput,
    cb: (err: any, data?: DescribeGlobalReplicationGroupsCommandOutput) => void
  ): void;
  describeGlobalReplicationGroups(
    args: DescribeGlobalReplicationGroupsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeGlobalReplicationGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReplicationGroupsCommand}
   */
  describeReplicationGroups(): Promise<DescribeReplicationGroupsCommandOutput>;
  describeReplicationGroups(
    args: DescribeReplicationGroupsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeReplicationGroupsCommandOutput>;
  describeReplicationGroups(
    args: DescribeReplicationGroupsCommandInput,
    cb: (err: any, data?: DescribeReplicationGroupsCommandOutput) => void
  ): void;
  describeReplicationGroups(
    args: DescribeReplicationGroupsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeReplicationGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedCacheNodesCommand}
   */
  describeReservedCacheNodes(): Promise<DescribeReservedCacheNodesCommandOutput>;
  describeReservedCacheNodes(
    args: DescribeReservedCacheNodesCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeReservedCacheNodesCommandOutput>;
  describeReservedCacheNodes(
    args: DescribeReservedCacheNodesCommandInput,
    cb: (err: any, data?: DescribeReservedCacheNodesCommandOutput) => void
  ): void;
  describeReservedCacheNodes(
    args: DescribeReservedCacheNodesCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeReservedCacheNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedCacheNodesOfferingsCommand}
   */
  describeReservedCacheNodesOfferings(): Promise<DescribeReservedCacheNodesOfferingsCommandOutput>;
  describeReservedCacheNodesOfferings(
    args: DescribeReservedCacheNodesOfferingsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeReservedCacheNodesOfferingsCommandOutput>;
  describeReservedCacheNodesOfferings(
    args: DescribeReservedCacheNodesOfferingsCommandInput,
    cb: (err: any, data?: DescribeReservedCacheNodesOfferingsCommandOutput) => void
  ): void;
  describeReservedCacheNodesOfferings(
    args: DescribeReservedCacheNodesOfferingsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeReservedCacheNodesOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServerlessCachesCommand}
   */
  describeServerlessCaches(): Promise<DescribeServerlessCachesCommandOutput>;
  describeServerlessCaches(
    args: DescribeServerlessCachesCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeServerlessCachesCommandOutput>;
  describeServerlessCaches(
    args: DescribeServerlessCachesCommandInput,
    cb: (err: any, data?: DescribeServerlessCachesCommandOutput) => void
  ): void;
  describeServerlessCaches(
    args: DescribeServerlessCachesCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeServerlessCachesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServerlessCacheSnapshotsCommand}
   */
  describeServerlessCacheSnapshots(): Promise<DescribeServerlessCacheSnapshotsCommandOutput>;
  describeServerlessCacheSnapshots(
    args: DescribeServerlessCacheSnapshotsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeServerlessCacheSnapshotsCommandOutput>;
  describeServerlessCacheSnapshots(
    args: DescribeServerlessCacheSnapshotsCommandInput,
    cb: (err: any, data?: DescribeServerlessCacheSnapshotsCommandOutput) => void
  ): void;
  describeServerlessCacheSnapshots(
    args: DescribeServerlessCacheSnapshotsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeServerlessCacheSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServiceUpdatesCommand}
   */
  describeServiceUpdates(): Promise<DescribeServiceUpdatesCommandOutput>;
  describeServiceUpdates(
    args: DescribeServiceUpdatesCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeServiceUpdatesCommandOutput>;
  describeServiceUpdates(
    args: DescribeServiceUpdatesCommandInput,
    cb: (err: any, data?: DescribeServiceUpdatesCommandOutput) => void
  ): void;
  describeServiceUpdates(
    args: DescribeServiceUpdatesCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeServiceUpdatesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotsCommand}
   */
  describeSnapshots(): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUpdateActionsCommand}
   */
  describeUpdateActions(): Promise<DescribeUpdateActionsCommandOutput>;
  describeUpdateActions(
    args: DescribeUpdateActionsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeUpdateActionsCommandOutput>;
  describeUpdateActions(
    args: DescribeUpdateActionsCommandInput,
    cb: (err: any, data?: DescribeUpdateActionsCommandOutput) => void
  ): void;
  describeUpdateActions(
    args: DescribeUpdateActionsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeUpdateActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUserGroupsCommand}
   */
  describeUserGroups(): Promise<DescribeUserGroupsCommandOutput>;
  describeUserGroups(
    args: DescribeUserGroupsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeUserGroupsCommandOutput>;
  describeUserGroups(
    args: DescribeUserGroupsCommandInput,
    cb: (err: any, data?: DescribeUserGroupsCommandOutput) => void
  ): void;
  describeUserGroups(
    args: DescribeUserGroupsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeUserGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUsersCommand}
   */
  describeUsers(): Promise<DescribeUsersCommandOutput>;
  describeUsers(
    args: DescribeUsersCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DescribeUsersCommandOutput>;
  describeUsers(
    args: DescribeUsersCommandInput,
    cb: (err: any, data?: DescribeUsersCommandOutput) => void
  ): void;
  describeUsers(
    args: DescribeUsersCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DescribeUsersCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateGlobalReplicationGroupCommand}
   */
  disassociateGlobalReplicationGroup(
    args: DisassociateGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<DisassociateGlobalReplicationGroupCommandOutput>;
  disassociateGlobalReplicationGroup(
    args: DisassociateGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: DisassociateGlobalReplicationGroupCommandOutput) => void
  ): void;
  disassociateGlobalReplicationGroup(
    args: DisassociateGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: DisassociateGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportServerlessCacheSnapshotCommand}
   */
  exportServerlessCacheSnapshot(
    args: ExportServerlessCacheSnapshotCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ExportServerlessCacheSnapshotCommandOutput>;
  exportServerlessCacheSnapshot(
    args: ExportServerlessCacheSnapshotCommandInput,
    cb: (err: any, data?: ExportServerlessCacheSnapshotCommandOutput) => void
  ): void;
  exportServerlessCacheSnapshot(
    args: ExportServerlessCacheSnapshotCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ExportServerlessCacheSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link FailoverGlobalReplicationGroupCommand}
   */
  failoverGlobalReplicationGroup(
    args: FailoverGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<FailoverGlobalReplicationGroupCommandOutput>;
  failoverGlobalReplicationGroup(
    args: FailoverGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: FailoverGlobalReplicationGroupCommandOutput) => void
  ): void;
  failoverGlobalReplicationGroup(
    args: FailoverGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: FailoverGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link IncreaseNodeGroupsInGlobalReplicationGroupCommand}
   */
  increaseNodeGroupsInGlobalReplicationGroup(
    args: IncreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<IncreaseNodeGroupsInGlobalReplicationGroupCommandOutput>;
  increaseNodeGroupsInGlobalReplicationGroup(
    args: IncreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: IncreaseNodeGroupsInGlobalReplicationGroupCommandOutput) => void
  ): void;
  increaseNodeGroupsInGlobalReplicationGroup(
    args: IncreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: IncreaseNodeGroupsInGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link IncreaseReplicaCountCommand}
   */
  increaseReplicaCount(
    args: IncreaseReplicaCountCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<IncreaseReplicaCountCommandOutput>;
  increaseReplicaCount(
    args: IncreaseReplicaCountCommandInput,
    cb: (err: any, data?: IncreaseReplicaCountCommandOutput) => void
  ): void;
  increaseReplicaCount(
    args: IncreaseReplicaCountCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: IncreaseReplicaCountCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAllowedNodeTypeModificationsCommand}
   */
  listAllowedNodeTypeModifications(): Promise<ListAllowedNodeTypeModificationsCommandOutput>;
  listAllowedNodeTypeModifications(
    args: ListAllowedNodeTypeModificationsCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ListAllowedNodeTypeModificationsCommandOutput>;
  listAllowedNodeTypeModifications(
    args: ListAllowedNodeTypeModificationsCommandInput,
    cb: (err: any, data?: ListAllowedNodeTypeModificationsCommandOutput) => void
  ): void;
  listAllowedNodeTypeModifications(
    args: ListAllowedNodeTypeModificationsCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ListAllowedNodeTypeModificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyCacheClusterCommand}
   */
  modifyCacheCluster(
    args: ModifyCacheClusterCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyCacheClusterCommandOutput>;
  modifyCacheCluster(
    args: ModifyCacheClusterCommandInput,
    cb: (err: any, data?: ModifyCacheClusterCommandOutput) => void
  ): void;
  modifyCacheCluster(
    args: ModifyCacheClusterCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyCacheClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyCacheParameterGroupCommand}
   */
  modifyCacheParameterGroup(
    args: ModifyCacheParameterGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyCacheParameterGroupCommandOutput>;
  modifyCacheParameterGroup(
    args: ModifyCacheParameterGroupCommandInput,
    cb: (err: any, data?: ModifyCacheParameterGroupCommandOutput) => void
  ): void;
  modifyCacheParameterGroup(
    args: ModifyCacheParameterGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyCacheParameterGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyCacheSubnetGroupCommand}
   */
  modifyCacheSubnetGroup(
    args: ModifyCacheSubnetGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyCacheSubnetGroupCommandOutput>;
  modifyCacheSubnetGroup(
    args: ModifyCacheSubnetGroupCommandInput,
    cb: (err: any, data?: ModifyCacheSubnetGroupCommandOutput) => void
  ): void;
  modifyCacheSubnetGroup(
    args: ModifyCacheSubnetGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyCacheSubnetGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyGlobalReplicationGroupCommand}
   */
  modifyGlobalReplicationGroup(
    args: ModifyGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyGlobalReplicationGroupCommandOutput>;
  modifyGlobalReplicationGroup(
    args: ModifyGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: ModifyGlobalReplicationGroupCommandOutput) => void
  ): void;
  modifyGlobalReplicationGroup(
    args: ModifyGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyReplicationGroupCommand}
   */
  modifyReplicationGroup(
    args: ModifyReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyReplicationGroupCommandOutput>;
  modifyReplicationGroup(
    args: ModifyReplicationGroupCommandInput,
    cb: (err: any, data?: ModifyReplicationGroupCommandOutput) => void
  ): void;
  modifyReplicationGroup(
    args: ModifyReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyReplicationGroupShardConfigurationCommand}
   */
  modifyReplicationGroupShardConfiguration(
    args: ModifyReplicationGroupShardConfigurationCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyReplicationGroupShardConfigurationCommandOutput>;
  modifyReplicationGroupShardConfiguration(
    args: ModifyReplicationGroupShardConfigurationCommandInput,
    cb: (err: any, data?: ModifyReplicationGroupShardConfigurationCommandOutput) => void
  ): void;
  modifyReplicationGroupShardConfiguration(
    args: ModifyReplicationGroupShardConfigurationCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyReplicationGroupShardConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyServerlessCacheCommand}
   */
  modifyServerlessCache(
    args: ModifyServerlessCacheCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyServerlessCacheCommandOutput>;
  modifyServerlessCache(
    args: ModifyServerlessCacheCommandInput,
    cb: (err: any, data?: ModifyServerlessCacheCommandOutput) => void
  ): void;
  modifyServerlessCache(
    args: ModifyServerlessCacheCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyServerlessCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyUserCommand}
   */
  modifyUser(
    args: ModifyUserCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyUserCommandOutput>;
  modifyUser(
    args: ModifyUserCommandInput,
    cb: (err: any, data?: ModifyUserCommandOutput) => void
  ): void;
  modifyUser(
    args: ModifyUserCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyUserCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyUserGroupCommand}
   */
  modifyUserGroup(
    args: ModifyUserGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ModifyUserGroupCommandOutput>;
  modifyUserGroup(
    args: ModifyUserGroupCommandInput,
    cb: (err: any, data?: ModifyUserGroupCommandOutput) => void
  ): void;
  modifyUserGroup(
    args: ModifyUserGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ModifyUserGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link PrepareMigrationCommand}
   */
  prepareMigration(
    args: PrepareMigrationCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<PrepareMigrationCommandOutput>;
  prepareMigration(
    args: PrepareMigrationCommandInput,
    cb: (err: any, data?: PrepareMigrationCommandOutput) => void
  ): void;
  prepareMigration(
    args: PrepareMigrationCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: PrepareMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link PurchaseReservedCacheNodesOfferingCommand}
   */
  purchaseReservedCacheNodesOffering(
    args: PurchaseReservedCacheNodesOfferingCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<PurchaseReservedCacheNodesOfferingCommandOutput>;
  purchaseReservedCacheNodesOffering(
    args: PurchaseReservedCacheNodesOfferingCommandInput,
    cb: (err: any, data?: PurchaseReservedCacheNodesOfferingCommandOutput) => void
  ): void;
  purchaseReservedCacheNodesOffering(
    args: PurchaseReservedCacheNodesOfferingCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: PurchaseReservedCacheNodesOfferingCommandOutput) => void
  ): void;

  /**
   * @see {@link RebalanceSlotsInGlobalReplicationGroupCommand}
   */
  rebalanceSlotsInGlobalReplicationGroup(
    args: RebalanceSlotsInGlobalReplicationGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<RebalanceSlotsInGlobalReplicationGroupCommandOutput>;
  rebalanceSlotsInGlobalReplicationGroup(
    args: RebalanceSlotsInGlobalReplicationGroupCommandInput,
    cb: (err: any, data?: RebalanceSlotsInGlobalReplicationGroupCommandOutput) => void
  ): void;
  rebalanceSlotsInGlobalReplicationGroup(
    args: RebalanceSlotsInGlobalReplicationGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: RebalanceSlotsInGlobalReplicationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link RebootCacheClusterCommand}
   */
  rebootCacheCluster(
    args: RebootCacheClusterCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<RebootCacheClusterCommandOutput>;
  rebootCacheCluster(
    args: RebootCacheClusterCommandInput,
    cb: (err: any, data?: RebootCacheClusterCommandOutput) => void
  ): void;
  rebootCacheCluster(
    args: RebootCacheClusterCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: RebootCacheClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveTagsFromResourceCommand}
   */
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<RemoveTagsFromResourceCommandOutput>;
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    cb: (err: any, data?: RemoveTagsFromResourceCommandOutput) => void
  ): void;
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: RemoveTagsFromResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetCacheParameterGroupCommand}
   */
  resetCacheParameterGroup(
    args: ResetCacheParameterGroupCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<ResetCacheParameterGroupCommandOutput>;
  resetCacheParameterGroup(
    args: ResetCacheParameterGroupCommandInput,
    cb: (err: any, data?: ResetCacheParameterGroupCommandOutput) => void
  ): void;
  resetCacheParameterGroup(
    args: ResetCacheParameterGroupCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: ResetCacheParameterGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeCacheSecurityGroupIngressCommand}
   */
  revokeCacheSecurityGroupIngress(
    args: RevokeCacheSecurityGroupIngressCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<RevokeCacheSecurityGroupIngressCommandOutput>;
  revokeCacheSecurityGroupIngress(
    args: RevokeCacheSecurityGroupIngressCommandInput,
    cb: (err: any, data?: RevokeCacheSecurityGroupIngressCommandOutput) => void
  ): void;
  revokeCacheSecurityGroupIngress(
    args: RevokeCacheSecurityGroupIngressCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: RevokeCacheSecurityGroupIngressCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMigrationCommand}
   */
  startMigration(): Promise<StartMigrationCommandOutput>;
  startMigration(
    args: StartMigrationCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<StartMigrationCommandOutput>;
  startMigration(
    args: StartMigrationCommandInput,
    cb: (err: any, data?: StartMigrationCommandOutput) => void
  ): void;
  startMigration(
    args: StartMigrationCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: StartMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link StopMigrationCommand}
   */
  stopMigration(
    args: StopMigrationCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<StopMigrationCommandOutput>;
  stopMigration(
    args: StopMigrationCommandInput,
    cb: (err: any, data?: StopMigrationCommandOutput) => void
  ): void;
  stopMigration(
    args: StopMigrationCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: StopMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link TestFailoverCommand}
   */
  testFailover(
    args: TestFailoverCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<TestFailoverCommandOutput>;
  testFailover(
    args: TestFailoverCommandInput,
    cb: (err: any, data?: TestFailoverCommandOutput) => void
  ): void;
  testFailover(
    args: TestFailoverCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: TestFailoverCommandOutput) => void
  ): void;

  /**
   * @see {@link TestMigrationCommand}
   */
  testMigration(
    args: TestMigrationCommandInput,
    options?: ElastiCacheRequestOptions
  ): Promise<TestMigrationCommandOutput>;
  testMigration(
    args: TestMigrationCommandInput,
    cb: (err: any, data?: TestMigrationCommandOutput) => void
  ): void;
  testMigration(
    args: TestMigrationCommandInput,
    options: ElastiCacheRequestOptions,
    cb: (err: any, data?: TestMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCacheClustersCommandOutput}.
   */
  paginateDescribeCacheClusters(
    args?: DescribeCacheClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCacheClustersCommandOutput, NonNullable<DescribeCacheClustersCommandOutput["CacheClusters"]>[number]>;

  /**
   * @see {@link DescribeCacheEngineVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCacheEngineVersionsCommandOutput}.
   */
  paginateDescribeCacheEngineVersions(
    args?: DescribeCacheEngineVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCacheEngineVersionsCommandOutput, NonNullable<DescribeCacheEngineVersionsCommandOutput["CacheEngineVersions"]>[number]>;

  /**
   * @see {@link DescribeCacheParameterGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCacheParameterGroupsCommandOutput}.
   */
  paginateDescribeCacheParameterGroups(
    args?: DescribeCacheParameterGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCacheParameterGroupsCommandOutput, NonNullable<DescribeCacheParameterGroupsCommandOutput["CacheParameterGroups"]>[number]>;

  /**
   * @see {@link DescribeCacheParametersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCacheParametersCommandOutput}.
   */
  paginateDescribeCacheParameters(
    args: DescribeCacheParametersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCacheParametersCommandOutput, NonNullable<DescribeCacheParametersCommandOutput["Parameters"]>[number]>;

  /**
   * @see {@link DescribeCacheSecurityGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCacheSecurityGroupsCommandOutput}.
   */
  paginateDescribeCacheSecurityGroups(
    args?: DescribeCacheSecurityGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCacheSecurityGroupsCommandOutput, NonNullable<DescribeCacheSecurityGroupsCommandOutput["CacheSecurityGroups"]>[number]>;

  /**
   * @see {@link DescribeCacheSubnetGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCacheSubnetGroupsCommandOutput}.
   */
  paginateDescribeCacheSubnetGroups(
    args?: DescribeCacheSubnetGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCacheSubnetGroupsCommandOutput, NonNullable<DescribeCacheSubnetGroupsCommandOutput["CacheSubnetGroups"]>[number]>;

  /**
   * @see {@link DescribeEngineDefaultParametersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEngineDefaultParametersCommandOutput}.
   */
  paginateDescribeEngineDefaultParameters(
    args: DescribeEngineDefaultParametersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEngineDefaultParametersCommandOutput, NonNullable<NonNullable<DescribeEngineDefaultParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]>;

  /**
   * @see {@link DescribeEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEventsCommandOutput}.
   */
  paginateDescribeEvents(
    args?: DescribeEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEventsCommandOutput, NonNullable<DescribeEventsCommandOutput["Events"]>[number]>;

  /**
   * @see {@link DescribeGlobalReplicationGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeGlobalReplicationGroupsCommandOutput}.
   */
  paginateDescribeGlobalReplicationGroups(
    args?: DescribeGlobalReplicationGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeGlobalReplicationGroupsCommandOutput, NonNullable<DescribeGlobalReplicationGroupsCommandOutput["GlobalReplicationGroups"]>[number]>;

  /**
   * @see {@link DescribeReplicationGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReplicationGroupsCommandOutput}.
   */
  paginateDescribeReplicationGroups(
    args?: DescribeReplicationGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeReplicationGroupsCommandOutput, NonNullable<DescribeReplicationGroupsCommandOutput["ReplicationGroups"]>[number]>;

  /**
   * @see {@link DescribeReservedCacheNodesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReservedCacheNodesCommandOutput}.
   */
  paginateDescribeReservedCacheNodes(
    args?: DescribeReservedCacheNodesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeReservedCacheNodesCommandOutput, NonNullable<DescribeReservedCacheNodesCommandOutput["ReservedCacheNodes"]>[number]>;

  /**
   * @see {@link DescribeReservedCacheNodesOfferingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReservedCacheNodesOfferingsCommandOutput}.
   */
  paginateDescribeReservedCacheNodesOfferings(
    args?: DescribeReservedCacheNodesOfferingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeReservedCacheNodesOfferingsCommandOutput, NonNullable<DescribeReservedCacheNodesOfferingsCommandOutput["ReservedCacheNodesOfferings"]>[number]>;

  /**
   * @see {@link DescribeServerlessCachesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeServerlessCachesCommandOutput}.
   */
  paginateDescribeServerlessCaches(
    args?: DescribeServerlessCachesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeServerlessCachesCommandOutput, NonNullable<DescribeServerlessCachesCommandOutput["ServerlessCaches"]>[number]>;

  /**
   * @see {@link DescribeServerlessCacheSnapshotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeServerlessCacheSnapshotsCommandOutput}.
   */
  paginateDescribeServerlessCacheSnapshots(
    args?: DescribeServerlessCacheSnapshotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeServerlessCacheSnapshotsCommandOutput, NonNullable<DescribeServerlessCacheSnapshotsCommandOutput["ServerlessCacheSnapshots"]>[number]>;

  /**
   * @see {@link DescribeServiceUpdatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeServiceUpdatesCommandOutput}.
   */
  paginateDescribeServiceUpdates(
    args?: DescribeServiceUpdatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeServiceUpdatesCommandOutput, NonNullable<DescribeServiceUpdatesCommandOutput["ServiceUpdates"]>[number]>;

  /**
   * @see {@link DescribeSnapshotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSnapshotsCommandOutput}.
   */
  paginateDescribeSnapshots(
    args?: DescribeSnapshotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]>;

  /**
   * @see {@link DescribeUpdateActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeUpdateActionsCommandOutput}.
   */
  paginateDescribeUpdateActions(
    args?: DescribeUpdateActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeUpdateActionsCommandOutput, NonNullable<DescribeUpdateActionsCommandOutput["UpdateActions"]>[number]>;

  /**
   * @see {@link DescribeUserGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeUserGroupsCommandOutput}.
   */
  paginateDescribeUserGroups(
    args?: DescribeUserGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeUserGroupsCommandOutput, NonNullable<DescribeUserGroupsCommandOutput["UserGroups"]>[number]>;

  /**
   * @see {@link DescribeUsersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeUsersCommandOutput}.
   */
  paginateDescribeUsers(
    args?: DescribeUsersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeUsersCommandOutput, NonNullable<DescribeUsersCommandOutput["Users"]>[number]>;

  /**
   * @see {@link DescribeCacheClustersCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCacheClusterAvailable(
    args: DescribeCacheClustersCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ElastiCache>, "client">
  ): Promise<WaiterResult<DescribeCacheClustersCommandOutput>>;

  /**
   * @see {@link DescribeCacheClustersCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCacheClusterDeleted(
    args: DescribeCacheClustersCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ElastiCache>, "client">
  ): Promise<WaiterResult<DescribeCacheClustersCommandOutput | CacheClusterNotFoundFault>>;

  /**
   * @see {@link DescribeReplicationGroupsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilReplicationGroupAvailable(
    args: DescribeReplicationGroupsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ElastiCache>, "client">
  ): Promise<WaiterResult<DescribeReplicationGroupsCommandOutput>>;

  /**
   * @see {@link DescribeReplicationGroupsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilReplicationGroupDeleted(
    args: DescribeReplicationGroupsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ElastiCache>, "client">
  ): Promise<WaiterResult<DescribeReplicationGroupsCommandOutput | ReplicationGroupNotFoundFault>>;
}

/**
 * Amazon ElastiCache
 *
 * Amazon ElastiCache is a web service that makes it easier to set up, operate, and scale a distributed cache in the cloud.
 *
 * With ElastiCache, customers get all of the benefits of a high-performance, in-memory cache with less of the administrative burden
 * involved in launching and managing a distributed cache. The service makes setup, scaling, and cluster failure handling much simpler
 * than in a self-managed cache deployment.
 *
 * In addition, through integration with Amazon CloudWatch, customers get enhanced visibility into the key performance statistics
 * associated with their cache and can receive alarms if a part of their cache runs hot.
 *
 * @public
 */
export class ElastiCache extends ElastiCacheClient implements ElastiCache {}
createAggregatedClient(commands, ElastiCache, { paginators, waiters });
