// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type AddLFTagsToResourceCommandInput,
  type AddLFTagsToResourceCommandOutput,
  AddLFTagsToResourceCommand,
} from "./commands/AddLFTagsToResourceCommand";
import {
  type AnalyzeAccessCommandInput,
  type AnalyzeAccessCommandOutput,
  AnalyzeAccessCommand,
} from "./commands/AnalyzeAccessCommand";
import {
  type AssumeDecoratedRoleWithSAMLCommandInput,
  type AssumeDecoratedRoleWithSAMLCommandOutput,
  AssumeDecoratedRoleWithSAMLCommand,
} from "./commands/AssumeDecoratedRoleWithSAMLCommand";
import {
  type AttachRLSPolicyCommandInput,
  type AttachRLSPolicyCommandOutput,
  AttachRLSPolicyCommand,
} from "./commands/AttachRLSPolicyCommand";
import {
  type BatchGrantPermissionsCommandInput,
  type BatchGrantPermissionsCommandOutput,
  BatchGrantPermissionsCommand,
} from "./commands/BatchGrantPermissionsCommand";
import {
  type BatchRevokePermissionsCommandInput,
  type BatchRevokePermissionsCommandOutput,
  BatchRevokePermissionsCommand,
} from "./commands/BatchRevokePermissionsCommand";
import {
  type CancelTransactionCommandInput,
  type CancelTransactionCommandOutput,
  CancelTransactionCommand,
} from "./commands/CancelTransactionCommand";
import {
  type CommitTransactionCommandInput,
  type CommitTransactionCommandOutput,
  CommitTransactionCommand,
} from "./commands/CommitTransactionCommand";
import {
  type CreateDataCellsFilterCommandInput,
  type CreateDataCellsFilterCommandOutput,
  CreateDataCellsFilterCommand,
} from "./commands/CreateDataCellsFilterCommand";
import {
  type CreateLakeFormationIdentityCenterConfigurationCommandInput,
  type CreateLakeFormationIdentityCenterConfigurationCommandOutput,
  CreateLakeFormationIdentityCenterConfigurationCommand,
} from "./commands/CreateLakeFormationIdentityCenterConfigurationCommand";
import {
  type CreateLakeFormationOptInCommandInput,
  type CreateLakeFormationOptInCommandOutput,
  CreateLakeFormationOptInCommand,
} from "./commands/CreateLakeFormationOptInCommand";
import {
  type CreateLFTagCommandInput,
  type CreateLFTagCommandOutput,
  CreateLFTagCommand,
} from "./commands/CreateLFTagCommand";
import {
  type CreateLFTagExpressionCommandInput,
  type CreateLFTagExpressionCommandOutput,
  CreateLFTagExpressionCommand,
} from "./commands/CreateLFTagExpressionCommand";
import {
  type CreateRLSPolicyCommandInput,
  type CreateRLSPolicyCommandOutput,
  CreateRLSPolicyCommand,
} from "./commands/CreateRLSPolicyCommand";
import {
  type DeleteDataCellsFilterCommandInput,
  type DeleteDataCellsFilterCommandOutput,
  DeleteDataCellsFilterCommand,
} from "./commands/DeleteDataCellsFilterCommand";
import {
  type DeleteLakeFormationIdentityCenterConfigurationCommandInput,
  type DeleteLakeFormationIdentityCenterConfigurationCommandOutput,
  DeleteLakeFormationIdentityCenterConfigurationCommand,
} from "./commands/DeleteLakeFormationIdentityCenterConfigurationCommand";
import {
  type DeleteLakeFormationOptInCommandInput,
  type DeleteLakeFormationOptInCommandOutput,
  DeleteLakeFormationOptInCommand,
} from "./commands/DeleteLakeFormationOptInCommand";
import {
  type DeleteLFTagCommandInput,
  type DeleteLFTagCommandOutput,
  DeleteLFTagCommand,
} from "./commands/DeleteLFTagCommand";
import {
  type DeleteLFTagExpressionCommandInput,
  type DeleteLFTagExpressionCommandOutput,
  DeleteLFTagExpressionCommand,
} from "./commands/DeleteLFTagExpressionCommand";
import {
  type DeleteObjectsOnCancelCommandInput,
  type DeleteObjectsOnCancelCommandOutput,
  DeleteObjectsOnCancelCommand,
} from "./commands/DeleteObjectsOnCancelCommand";
import {
  type DeleteRLSPolicyCommandInput,
  type DeleteRLSPolicyCommandOutput,
  DeleteRLSPolicyCommand,
} from "./commands/DeleteRLSPolicyCommand";
import {
  type DeregisterResourceCommandInput,
  type DeregisterResourceCommandOutput,
  DeregisterResourceCommand,
} from "./commands/DeregisterResourceCommand";
import {
  type DescribeLakeFormationIdentityCenterConfigurationCommandInput,
  type DescribeLakeFormationIdentityCenterConfigurationCommandOutput,
  DescribeLakeFormationIdentityCenterConfigurationCommand,
} from "./commands/DescribeLakeFormationIdentityCenterConfigurationCommand";
import {
  type DescribeResourceCommandInput,
  type DescribeResourceCommandOutput,
  DescribeResourceCommand,
} from "./commands/DescribeResourceCommand";
import {
  type DescribeTransactionCommandInput,
  type DescribeTransactionCommandOutput,
  DescribeTransactionCommand,
} from "./commands/DescribeTransactionCommand";
import {
  type DetachRLSPolicyCommandInput,
  type DetachRLSPolicyCommandOutput,
  DetachRLSPolicyCommand,
} from "./commands/DetachRLSPolicyCommand";
import {
  type ExtendTransactionCommandInput,
  type ExtendTransactionCommandOutput,
  ExtendTransactionCommand,
} from "./commands/ExtendTransactionCommand";
import {
  type GetDataCellsFilterCommandInput,
  type GetDataCellsFilterCommandOutput,
  GetDataCellsFilterCommand,
} from "./commands/GetDataCellsFilterCommand";
import {
  type GetDataLakePrincipalCommandInput,
  type GetDataLakePrincipalCommandOutput,
  GetDataLakePrincipalCommand,
} from "./commands/GetDataLakePrincipalCommand";
import {
  type GetDataLakeSettingsCommandInput,
  type GetDataLakeSettingsCommandOutput,
  GetDataLakeSettingsCommand,
} from "./commands/GetDataLakeSettingsCommand";
import {
  type GetEffectivePermissionsForPathCommandInput,
  type GetEffectivePermissionsForPathCommandOutput,
  GetEffectivePermissionsForPathCommand,
} from "./commands/GetEffectivePermissionsForPathCommand";
import {
  type GetGlueFunctionSessionContextCommandInput,
  type GetGlueFunctionSessionContextCommandOutput,
  GetGlueFunctionSessionContextCommand,
} from "./commands/GetGlueFunctionSessionContextCommand";
import { type GetLFTagCommandInput, type GetLFTagCommandOutput, GetLFTagCommand } from "./commands/GetLFTagCommand";
import {
  type GetLFTagExpressionCommandInput,
  type GetLFTagExpressionCommandOutput,
  GetLFTagExpressionCommand,
} from "./commands/GetLFTagExpressionCommand";
import {
  type GetQueryStateCommandInput,
  type GetQueryStateCommandOutput,
  GetQueryStateCommand,
} from "./commands/GetQueryStateCommand";
import {
  type GetQueryStatisticsCommandInput,
  type GetQueryStatisticsCommandOutput,
  GetQueryStatisticsCommand,
} from "./commands/GetQueryStatisticsCommand";
import {
  type GetResourceLFTagsCommandInput,
  type GetResourceLFTagsCommandOutput,
  GetResourceLFTagsCommand,
} from "./commands/GetResourceLFTagsCommand";
import {
  type GetRLSPolicyCommandInput,
  type GetRLSPolicyCommandOutput,
  GetRLSPolicyCommand,
} from "./commands/GetRLSPolicyCommand";
import {
  type GetTableObjectsCommandInput,
  type GetTableObjectsCommandOutput,
  GetTableObjectsCommand,
} from "./commands/GetTableObjectsCommand";
import {
  type GetTemporaryDataLocationCredentialsCommandInput,
  type GetTemporaryDataLocationCredentialsCommandOutput,
  GetTemporaryDataLocationCredentialsCommand,
} from "./commands/GetTemporaryDataLocationCredentialsCommand";
import {
  type GetTemporaryGlueFunctionCredentialsCommandInput,
  type GetTemporaryGlueFunctionCredentialsCommandOutput,
  GetTemporaryGlueFunctionCredentialsCommand,
} from "./commands/GetTemporaryGlueFunctionCredentialsCommand";
import {
  type GetTemporaryGluePartitionCredentialsCommandInput,
  type GetTemporaryGluePartitionCredentialsCommandOutput,
  GetTemporaryGluePartitionCredentialsCommand,
} from "./commands/GetTemporaryGluePartitionCredentialsCommand";
import {
  type GetTemporaryGlueTableCredentialsCommandInput,
  type GetTemporaryGlueTableCredentialsCommandOutput,
  GetTemporaryGlueTableCredentialsCommand,
} from "./commands/GetTemporaryGlueTableCredentialsCommand";
import {
  type GetWorkUnitResultsCommandInput,
  type GetWorkUnitResultsCommandOutput,
  GetWorkUnitResultsCommand,
} from "./commands/GetWorkUnitResultsCommand";
import {
  type GetWorkUnitsCommandInput,
  type GetWorkUnitsCommandOutput,
  GetWorkUnitsCommand,
} from "./commands/GetWorkUnitsCommand";
import {
  type GrantPermissionsCommandInput,
  type GrantPermissionsCommandOutput,
  GrantPermissionsCommand,
} from "./commands/GrantPermissionsCommand";
import {
  type ListDataCellsFilterCommandInput,
  type ListDataCellsFilterCommandOutput,
  ListDataCellsFilterCommand,
} from "./commands/ListDataCellsFilterCommand";
import {
  type ListLakeFormationOptInsCommandInput,
  type ListLakeFormationOptInsCommandOutput,
  ListLakeFormationOptInsCommand,
} from "./commands/ListLakeFormationOptInsCommand";
import {
  type ListLFTagExpressionsCommandInput,
  type ListLFTagExpressionsCommandOutput,
  ListLFTagExpressionsCommand,
} from "./commands/ListLFTagExpressionsCommand";
import {
  type ListLFTagsCommandInput,
  type ListLFTagsCommandOutput,
  ListLFTagsCommand,
} from "./commands/ListLFTagsCommand";
import {
  type ListPermissionsCommandInput,
  type ListPermissionsCommandOutput,
  ListPermissionsCommand,
} from "./commands/ListPermissionsCommand";
import {
  type ListResourcesCommandInput,
  type ListResourcesCommandOutput,
  ListResourcesCommand,
} from "./commands/ListResourcesCommand";
import {
  type ListRLSPoliciesCommandInput,
  type ListRLSPoliciesCommandOutput,
  ListRLSPoliciesCommand,
} from "./commands/ListRLSPoliciesCommand";
import {
  type ListRLSPolicyAttachmentsCommandInput,
  type ListRLSPolicyAttachmentsCommandOutput,
  ListRLSPolicyAttachmentsCommand,
} from "./commands/ListRLSPolicyAttachmentsCommand";
import {
  type ListTableStorageOptimizersCommandInput,
  type ListTableStorageOptimizersCommandOutput,
  ListTableStorageOptimizersCommand,
} from "./commands/ListTableStorageOptimizersCommand";
import {
  type ListTransactionsCommandInput,
  type ListTransactionsCommandOutput,
  ListTransactionsCommand,
} from "./commands/ListTransactionsCommand";
import {
  type PutDataLakeSettingsCommandInput,
  type PutDataLakeSettingsCommandOutput,
  PutDataLakeSettingsCommand,
} from "./commands/PutDataLakeSettingsCommand";
import {
  type RegisterResourceCommandInput,
  type RegisterResourceCommandOutput,
  RegisterResourceCommand,
} from "./commands/RegisterResourceCommand";
import {
  type RemoveLFTagsFromResourceCommandInput,
  type RemoveLFTagsFromResourceCommandOutput,
  RemoveLFTagsFromResourceCommand,
} from "./commands/RemoveLFTagsFromResourceCommand";
import {
  type RevokePermissionsCommandInput,
  type RevokePermissionsCommandOutput,
  RevokePermissionsCommand,
} from "./commands/RevokePermissionsCommand";
import {
  type SearchDatabasesByLFTagsCommandInput,
  type SearchDatabasesByLFTagsCommandOutput,
  SearchDatabasesByLFTagsCommand,
} from "./commands/SearchDatabasesByLFTagsCommand";
import {
  type SearchTablesByLFTagsCommandInput,
  type SearchTablesByLFTagsCommandOutput,
  SearchTablesByLFTagsCommand,
} from "./commands/SearchTablesByLFTagsCommand";
import {
  type StartQueryPlanningCommandInput,
  type StartQueryPlanningCommandOutput,
  StartQueryPlanningCommand,
} from "./commands/StartQueryPlanningCommand";
import {
  type StartTransactionCommandInput,
  type StartTransactionCommandOutput,
  StartTransactionCommand,
} from "./commands/StartTransactionCommand";
import {
  type UpdateDataCellsFilterCommandInput,
  type UpdateDataCellsFilterCommandOutput,
  UpdateDataCellsFilterCommand,
} from "./commands/UpdateDataCellsFilterCommand";
import {
  type UpdateLakeFormationIdentityCenterConfigurationCommandInput,
  type UpdateLakeFormationIdentityCenterConfigurationCommandOutput,
  UpdateLakeFormationIdentityCenterConfigurationCommand,
} from "./commands/UpdateLakeFormationIdentityCenterConfigurationCommand";
import {
  type UpdateLFTagCommandInput,
  type UpdateLFTagCommandOutput,
  UpdateLFTagCommand,
} from "./commands/UpdateLFTagCommand";
import {
  type UpdateLFTagExpressionCommandInput,
  type UpdateLFTagExpressionCommandOutput,
  UpdateLFTagExpressionCommand,
} from "./commands/UpdateLFTagExpressionCommand";
import {
  type UpdateResourceCommandInput,
  type UpdateResourceCommandOutput,
  UpdateResourceCommand,
} from "./commands/UpdateResourceCommand";
import {
  type UpdateRLSPolicyCommandInput,
  type UpdateRLSPolicyCommandOutput,
  UpdateRLSPolicyCommand,
} from "./commands/UpdateRLSPolicyCommand";
import {
  type UpdateTableObjectsCommandInput,
  type UpdateTableObjectsCommandOutput,
  UpdateTableObjectsCommand,
} from "./commands/UpdateTableObjectsCommand";
import {
  type UpdateTableStorageOptimizerCommandInput,
  type UpdateTableStorageOptimizerCommandOutput,
  UpdateTableStorageOptimizerCommand,
} from "./commands/UpdateTableStorageOptimizerCommand";
import { LakeFormationClient } from "./LakeFormationClient";
import { paginateGetEffectivePermissionsForPath } from "./pagination/GetEffectivePermissionsForPathPaginator";
import { paginateGetTableObjects } from "./pagination/GetTableObjectsPaginator";
import { paginateGetWorkUnits } from "./pagination/GetWorkUnitsPaginator";
import { paginateListDataCellsFilter } from "./pagination/ListDataCellsFilterPaginator";
import { paginateListLakeFormationOptIns } from "./pagination/ListLakeFormationOptInsPaginator";
import { paginateListLFTagExpressions } from "./pagination/ListLFTagExpressionsPaginator";
import { paginateListLFTags } from "./pagination/ListLFTagsPaginator";
import { paginateListPermissions } from "./pagination/ListPermissionsPaginator";
import { paginateListResources } from "./pagination/ListResourcesPaginator";
import { paginateListRLSPolicies } from "./pagination/ListRLSPoliciesPaginator";
import { paginateListRLSPolicyAttachments } from "./pagination/ListRLSPolicyAttachmentsPaginator";
import { paginateListTableStorageOptimizers } from "./pagination/ListTableStorageOptimizersPaginator";
import { paginateListTransactions } from "./pagination/ListTransactionsPaginator";
import { paginateSearchDatabasesByLFTags } from "./pagination/SearchDatabasesByLFTagsPaginator";
import { paginateSearchTablesByLFTags } from "./pagination/SearchTablesByLFTagsPaginator";

const commands = {
  AddLFTagsToResourceCommand,
  AnalyzeAccessCommand,
  AssumeDecoratedRoleWithSAMLCommand,
  AttachRLSPolicyCommand,
  BatchGrantPermissionsCommand,
  BatchRevokePermissionsCommand,
  CancelTransactionCommand,
  CommitTransactionCommand,
  CreateDataCellsFilterCommand,
  CreateLakeFormationIdentityCenterConfigurationCommand,
  CreateLakeFormationOptInCommand,
  CreateLFTagCommand,
  CreateLFTagExpressionCommand,
  CreateRLSPolicyCommand,
  DeleteDataCellsFilterCommand,
  DeleteLakeFormationIdentityCenterConfigurationCommand,
  DeleteLakeFormationOptInCommand,
  DeleteLFTagCommand,
  DeleteLFTagExpressionCommand,
  DeleteObjectsOnCancelCommand,
  DeleteRLSPolicyCommand,
  DeregisterResourceCommand,
  DescribeLakeFormationIdentityCenterConfigurationCommand,
  DescribeResourceCommand,
  DescribeTransactionCommand,
  DetachRLSPolicyCommand,
  ExtendTransactionCommand,
  GetDataCellsFilterCommand,
  GetDataLakePrincipalCommand,
  GetDataLakeSettingsCommand,
  GetEffectivePermissionsForPathCommand,
  GetGlueFunctionSessionContextCommand,
  GetLFTagCommand,
  GetLFTagExpressionCommand,
  GetQueryStateCommand,
  GetQueryStatisticsCommand,
  GetResourceLFTagsCommand,
  GetRLSPolicyCommand,
  GetTableObjectsCommand,
  GetTemporaryDataLocationCredentialsCommand,
  GetTemporaryGlueFunctionCredentialsCommand,
  GetTemporaryGluePartitionCredentialsCommand,
  GetTemporaryGlueTableCredentialsCommand,
  GetWorkUnitResultsCommand,
  GetWorkUnitsCommand,
  GrantPermissionsCommand,
  ListDataCellsFilterCommand,
  ListLakeFormationOptInsCommand,
  ListLFTagExpressionsCommand,
  ListLFTagsCommand,
  ListPermissionsCommand,
  ListResourcesCommand,
  ListRLSPoliciesCommand,
  ListRLSPolicyAttachmentsCommand,
  ListTableStorageOptimizersCommand,
  ListTransactionsCommand,
  PutDataLakeSettingsCommand,
  RegisterResourceCommand,
  RemoveLFTagsFromResourceCommand,
  RevokePermissionsCommand,
  SearchDatabasesByLFTagsCommand,
  SearchTablesByLFTagsCommand,
  StartQueryPlanningCommand,
  StartTransactionCommand,
  UpdateDataCellsFilterCommand,
  UpdateLakeFormationIdentityCenterConfigurationCommand,
  UpdateLFTagCommand,
  UpdateLFTagExpressionCommand,
  UpdateResourceCommand,
  UpdateRLSPolicyCommand,
  UpdateTableObjectsCommand,
  UpdateTableStorageOptimizerCommand,
};
const paginators = {
  paginateGetEffectivePermissionsForPath,
  paginateGetTableObjects,
  paginateGetWorkUnits,
  paginateListDataCellsFilter,
  paginateListLakeFormationOptIns,
  paginateListLFTagExpressions,
  paginateListLFTags,
  paginateListPermissions,
  paginateListResources,
  paginateListRLSPolicies,
  paginateListRLSPolicyAttachments,
  paginateListTableStorageOptimizers,
  paginateListTransactions,
  paginateSearchDatabasesByLFTags,
  paginateSearchTablesByLFTags,
};

/**
 * @public
 */
export interface LakeFormationRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface LakeFormation {
  /**
   * @see {@link AddLFTagsToResourceCommand}
   */
  addLFTagsToResource(
    args: AddLFTagsToResourceCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<AddLFTagsToResourceCommandOutput>;
  addLFTagsToResource(
    args: AddLFTagsToResourceCommandInput,
    cb: (err: any, data?: AddLFTagsToResourceCommandOutput) => void
  ): void;
  addLFTagsToResource(
    args: AddLFTagsToResourceCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: AddLFTagsToResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AnalyzeAccessCommand}
   */
  analyzeAccess(
    args: AnalyzeAccessCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<AnalyzeAccessCommandOutput>;
  analyzeAccess(
    args: AnalyzeAccessCommandInput,
    cb: (err: any, data?: AnalyzeAccessCommandOutput) => void
  ): void;
  analyzeAccess(
    args: AnalyzeAccessCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: AnalyzeAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link AssumeDecoratedRoleWithSAMLCommand}
   */
  assumeDecoratedRoleWithSAML(
    args: AssumeDecoratedRoleWithSAMLCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<AssumeDecoratedRoleWithSAMLCommandOutput>;
  assumeDecoratedRoleWithSAML(
    args: AssumeDecoratedRoleWithSAMLCommandInput,
    cb: (err: any, data?: AssumeDecoratedRoleWithSAMLCommandOutput) => void
  ): void;
  assumeDecoratedRoleWithSAML(
    args: AssumeDecoratedRoleWithSAMLCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: AssumeDecoratedRoleWithSAMLCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachRLSPolicyCommand}
   */
  attachRLSPolicy(
    args: AttachRLSPolicyCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<AttachRLSPolicyCommandOutput>;
  attachRLSPolicy(
    args: AttachRLSPolicyCommandInput,
    cb: (err: any, data?: AttachRLSPolicyCommandOutput) => void
  ): void;
  attachRLSPolicy(
    args: AttachRLSPolicyCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: AttachRLSPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGrantPermissionsCommand}
   */
  batchGrantPermissions(
    args: BatchGrantPermissionsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<BatchGrantPermissionsCommandOutput>;
  batchGrantPermissions(
    args: BatchGrantPermissionsCommandInput,
    cb: (err: any, data?: BatchGrantPermissionsCommandOutput) => void
  ): void;
  batchGrantPermissions(
    args: BatchGrantPermissionsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: BatchGrantPermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchRevokePermissionsCommand}
   */
  batchRevokePermissions(
    args: BatchRevokePermissionsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<BatchRevokePermissionsCommandOutput>;
  batchRevokePermissions(
    args: BatchRevokePermissionsCommandInput,
    cb: (err: any, data?: BatchRevokePermissionsCommandOutput) => void
  ): void;
  batchRevokePermissions(
    args: BatchRevokePermissionsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: BatchRevokePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelTransactionCommand}
   */
  cancelTransaction(
    args: CancelTransactionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CancelTransactionCommandOutput>;
  cancelTransaction(
    args: CancelTransactionCommandInput,
    cb: (err: any, data?: CancelTransactionCommandOutput) => void
  ): void;
  cancelTransaction(
    args: CancelTransactionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CancelTransactionCommandOutput) => void
  ): void;

  /**
   * @see {@link CommitTransactionCommand}
   */
  commitTransaction(
    args: CommitTransactionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CommitTransactionCommandOutput>;
  commitTransaction(
    args: CommitTransactionCommandInput,
    cb: (err: any, data?: CommitTransactionCommandOutput) => void
  ): void;
  commitTransaction(
    args: CommitTransactionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CommitTransactionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataCellsFilterCommand}
   */
  createDataCellsFilter(
    args: CreateDataCellsFilterCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CreateDataCellsFilterCommandOutput>;
  createDataCellsFilter(
    args: CreateDataCellsFilterCommandInput,
    cb: (err: any, data?: CreateDataCellsFilterCommandOutput) => void
  ): void;
  createDataCellsFilter(
    args: CreateDataCellsFilterCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CreateDataCellsFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLakeFormationIdentityCenterConfigurationCommand}
   */
  createLakeFormationIdentityCenterConfiguration(): Promise<CreateLakeFormationIdentityCenterConfigurationCommandOutput>;
  createLakeFormationIdentityCenterConfiguration(
    args: CreateLakeFormationIdentityCenterConfigurationCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CreateLakeFormationIdentityCenterConfigurationCommandOutput>;
  createLakeFormationIdentityCenterConfiguration(
    args: CreateLakeFormationIdentityCenterConfigurationCommandInput,
    cb: (err: any, data?: CreateLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;
  createLakeFormationIdentityCenterConfiguration(
    args: CreateLakeFormationIdentityCenterConfigurationCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CreateLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLakeFormationOptInCommand}
   */
  createLakeFormationOptIn(
    args: CreateLakeFormationOptInCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CreateLakeFormationOptInCommandOutput>;
  createLakeFormationOptIn(
    args: CreateLakeFormationOptInCommandInput,
    cb: (err: any, data?: CreateLakeFormationOptInCommandOutput) => void
  ): void;
  createLakeFormationOptIn(
    args: CreateLakeFormationOptInCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CreateLakeFormationOptInCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLFTagCommand}
   */
  createLFTag(
    args: CreateLFTagCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CreateLFTagCommandOutput>;
  createLFTag(
    args: CreateLFTagCommandInput,
    cb: (err: any, data?: CreateLFTagCommandOutput) => void
  ): void;
  createLFTag(
    args: CreateLFTagCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CreateLFTagCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLFTagExpressionCommand}
   */
  createLFTagExpression(
    args: CreateLFTagExpressionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CreateLFTagExpressionCommandOutput>;
  createLFTagExpression(
    args: CreateLFTagExpressionCommandInput,
    cb: (err: any, data?: CreateLFTagExpressionCommandOutput) => void
  ): void;
  createLFTagExpression(
    args: CreateLFTagExpressionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CreateLFTagExpressionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRLSPolicyCommand}
   */
  createRLSPolicy(
    args: CreateRLSPolicyCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<CreateRLSPolicyCommandOutput>;
  createRLSPolicy(
    args: CreateRLSPolicyCommandInput,
    cb: (err: any, data?: CreateRLSPolicyCommandOutput) => void
  ): void;
  createRLSPolicy(
    args: CreateRLSPolicyCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: CreateRLSPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataCellsFilterCommand}
   */
  deleteDataCellsFilter(): Promise<DeleteDataCellsFilterCommandOutput>;
  deleteDataCellsFilter(
    args: DeleteDataCellsFilterCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeleteDataCellsFilterCommandOutput>;
  deleteDataCellsFilter(
    args: DeleteDataCellsFilterCommandInput,
    cb: (err: any, data?: DeleteDataCellsFilterCommandOutput) => void
  ): void;
  deleteDataCellsFilter(
    args: DeleteDataCellsFilterCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeleteDataCellsFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLakeFormationIdentityCenterConfigurationCommand}
   */
  deleteLakeFormationIdentityCenterConfiguration(): Promise<DeleteLakeFormationIdentityCenterConfigurationCommandOutput>;
  deleteLakeFormationIdentityCenterConfiguration(
    args: DeleteLakeFormationIdentityCenterConfigurationCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeleteLakeFormationIdentityCenterConfigurationCommandOutput>;
  deleteLakeFormationIdentityCenterConfiguration(
    args: DeleteLakeFormationIdentityCenterConfigurationCommandInput,
    cb: (err: any, data?: DeleteLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;
  deleteLakeFormationIdentityCenterConfiguration(
    args: DeleteLakeFormationIdentityCenterConfigurationCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeleteLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLakeFormationOptInCommand}
   */
  deleteLakeFormationOptIn(
    args: DeleteLakeFormationOptInCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeleteLakeFormationOptInCommandOutput>;
  deleteLakeFormationOptIn(
    args: DeleteLakeFormationOptInCommandInput,
    cb: (err: any, data?: DeleteLakeFormationOptInCommandOutput) => void
  ): void;
  deleteLakeFormationOptIn(
    args: DeleteLakeFormationOptInCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeleteLakeFormationOptInCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLFTagCommand}
   */
  deleteLFTag(
    args: DeleteLFTagCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeleteLFTagCommandOutput>;
  deleteLFTag(
    args: DeleteLFTagCommandInput,
    cb: (err: any, data?: DeleteLFTagCommandOutput) => void
  ): void;
  deleteLFTag(
    args: DeleteLFTagCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeleteLFTagCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLFTagExpressionCommand}
   */
  deleteLFTagExpression(
    args: DeleteLFTagExpressionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeleteLFTagExpressionCommandOutput>;
  deleteLFTagExpression(
    args: DeleteLFTagExpressionCommandInput,
    cb: (err: any, data?: DeleteLFTagExpressionCommandOutput) => void
  ): void;
  deleteLFTagExpression(
    args: DeleteLFTagExpressionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeleteLFTagExpressionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteObjectsOnCancelCommand}
   */
  deleteObjectsOnCancel(
    args: DeleteObjectsOnCancelCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeleteObjectsOnCancelCommandOutput>;
  deleteObjectsOnCancel(
    args: DeleteObjectsOnCancelCommandInput,
    cb: (err: any, data?: DeleteObjectsOnCancelCommandOutput) => void
  ): void;
  deleteObjectsOnCancel(
    args: DeleteObjectsOnCancelCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeleteObjectsOnCancelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRLSPolicyCommand}
   */
  deleteRLSPolicy(
    args: DeleteRLSPolicyCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeleteRLSPolicyCommandOutput>;
  deleteRLSPolicy(
    args: DeleteRLSPolicyCommandInput,
    cb: (err: any, data?: DeleteRLSPolicyCommandOutput) => void
  ): void;
  deleteRLSPolicy(
    args: DeleteRLSPolicyCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeleteRLSPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterResourceCommand}
   */
  deregisterResource(
    args: DeregisterResourceCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DeregisterResourceCommandOutput>;
  deregisterResource(
    args: DeregisterResourceCommandInput,
    cb: (err: any, data?: DeregisterResourceCommandOutput) => void
  ): void;
  deregisterResource(
    args: DeregisterResourceCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DeregisterResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLakeFormationIdentityCenterConfigurationCommand}
   */
  describeLakeFormationIdentityCenterConfiguration(): Promise<DescribeLakeFormationIdentityCenterConfigurationCommandOutput>;
  describeLakeFormationIdentityCenterConfiguration(
    args: DescribeLakeFormationIdentityCenterConfigurationCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DescribeLakeFormationIdentityCenterConfigurationCommandOutput>;
  describeLakeFormationIdentityCenterConfiguration(
    args: DescribeLakeFormationIdentityCenterConfigurationCommandInput,
    cb: (err: any, data?: DescribeLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;
  describeLakeFormationIdentityCenterConfiguration(
    args: DescribeLakeFormationIdentityCenterConfigurationCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DescribeLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeResourceCommand}
   */
  describeResource(
    args: DescribeResourceCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DescribeResourceCommandOutput>;
  describeResource(
    args: DescribeResourceCommandInput,
    cb: (err: any, data?: DescribeResourceCommandOutput) => void
  ): void;
  describeResource(
    args: DescribeResourceCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DescribeResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransactionCommand}
   */
  describeTransaction(
    args: DescribeTransactionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DescribeTransactionCommandOutput>;
  describeTransaction(
    args: DescribeTransactionCommandInput,
    cb: (err: any, data?: DescribeTransactionCommandOutput) => void
  ): void;
  describeTransaction(
    args: DescribeTransactionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DescribeTransactionCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachRLSPolicyCommand}
   */
  detachRLSPolicy(
    args: DetachRLSPolicyCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<DetachRLSPolicyCommandOutput>;
  detachRLSPolicy(
    args: DetachRLSPolicyCommandInput,
    cb: (err: any, data?: DetachRLSPolicyCommandOutput) => void
  ): void;
  detachRLSPolicy(
    args: DetachRLSPolicyCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: DetachRLSPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ExtendTransactionCommand}
   */
  extendTransaction(): Promise<ExtendTransactionCommandOutput>;
  extendTransaction(
    args: ExtendTransactionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ExtendTransactionCommandOutput>;
  extendTransaction(
    args: ExtendTransactionCommandInput,
    cb: (err: any, data?: ExtendTransactionCommandOutput) => void
  ): void;
  extendTransaction(
    args: ExtendTransactionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ExtendTransactionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataCellsFilterCommand}
   */
  getDataCellsFilter(
    args: GetDataCellsFilterCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetDataCellsFilterCommandOutput>;
  getDataCellsFilter(
    args: GetDataCellsFilterCommandInput,
    cb: (err: any, data?: GetDataCellsFilterCommandOutput) => void
  ): void;
  getDataCellsFilter(
    args: GetDataCellsFilterCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetDataCellsFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakePrincipalCommand}
   */
  getDataLakePrincipal(): Promise<GetDataLakePrincipalCommandOutput>;
  getDataLakePrincipal(
    args: GetDataLakePrincipalCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetDataLakePrincipalCommandOutput>;
  getDataLakePrincipal(
    args: GetDataLakePrincipalCommandInput,
    cb: (err: any, data?: GetDataLakePrincipalCommandOutput) => void
  ): void;
  getDataLakePrincipal(
    args: GetDataLakePrincipalCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetDataLakePrincipalCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakeSettingsCommand}
   */
  getDataLakeSettings(): Promise<GetDataLakeSettingsCommandOutput>;
  getDataLakeSettings(
    args: GetDataLakeSettingsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetDataLakeSettingsCommandOutput>;
  getDataLakeSettings(
    args: GetDataLakeSettingsCommandInput,
    cb: (err: any, data?: GetDataLakeSettingsCommandOutput) => void
  ): void;
  getDataLakeSettings(
    args: GetDataLakeSettingsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetDataLakeSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEffectivePermissionsForPathCommand}
   */
  getEffectivePermissionsForPath(
    args: GetEffectivePermissionsForPathCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetEffectivePermissionsForPathCommandOutput>;
  getEffectivePermissionsForPath(
    args: GetEffectivePermissionsForPathCommandInput,
    cb: (err: any, data?: GetEffectivePermissionsForPathCommandOutput) => void
  ): void;
  getEffectivePermissionsForPath(
    args: GetEffectivePermissionsForPathCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetEffectivePermissionsForPathCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGlueFunctionSessionContextCommand}
   */
  getGlueFunctionSessionContext(
    args: GetGlueFunctionSessionContextCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetGlueFunctionSessionContextCommandOutput>;
  getGlueFunctionSessionContext(
    args: GetGlueFunctionSessionContextCommandInput,
    cb: (err: any, data?: GetGlueFunctionSessionContextCommandOutput) => void
  ): void;
  getGlueFunctionSessionContext(
    args: GetGlueFunctionSessionContextCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetGlueFunctionSessionContextCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLFTagCommand}
   */
  getLFTag(
    args: GetLFTagCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetLFTagCommandOutput>;
  getLFTag(
    args: GetLFTagCommandInput,
    cb: (err: any, data?: GetLFTagCommandOutput) => void
  ): void;
  getLFTag(
    args: GetLFTagCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetLFTagCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLFTagExpressionCommand}
   */
  getLFTagExpression(
    args: GetLFTagExpressionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetLFTagExpressionCommandOutput>;
  getLFTagExpression(
    args: GetLFTagExpressionCommandInput,
    cb: (err: any, data?: GetLFTagExpressionCommandOutput) => void
  ): void;
  getLFTagExpression(
    args: GetLFTagExpressionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetLFTagExpressionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQueryStateCommand}
   */
  getQueryState(
    args: GetQueryStateCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetQueryStateCommandOutput>;
  getQueryState(
    args: GetQueryStateCommandInput,
    cb: (err: any, data?: GetQueryStateCommandOutput) => void
  ): void;
  getQueryState(
    args: GetQueryStateCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetQueryStateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQueryStatisticsCommand}
   */
  getQueryStatistics(
    args: GetQueryStatisticsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetQueryStatisticsCommandOutput>;
  getQueryStatistics(
    args: GetQueryStatisticsCommandInput,
    cb: (err: any, data?: GetQueryStatisticsCommandOutput) => void
  ): void;
  getQueryStatistics(
    args: GetQueryStatisticsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetQueryStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceLFTagsCommand}
   */
  getResourceLFTags(
    args: GetResourceLFTagsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetResourceLFTagsCommandOutput>;
  getResourceLFTags(
    args: GetResourceLFTagsCommandInput,
    cb: (err: any, data?: GetResourceLFTagsCommandOutput) => void
  ): void;
  getResourceLFTags(
    args: GetResourceLFTagsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetResourceLFTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRLSPolicyCommand}
   */
  getRLSPolicy(
    args: GetRLSPolicyCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetRLSPolicyCommandOutput>;
  getRLSPolicy(
    args: GetRLSPolicyCommandInput,
    cb: (err: any, data?: GetRLSPolicyCommandOutput) => void
  ): void;
  getRLSPolicy(
    args: GetRLSPolicyCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetRLSPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTableObjectsCommand}
   */
  getTableObjects(
    args: GetTableObjectsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetTableObjectsCommandOutput>;
  getTableObjects(
    args: GetTableObjectsCommandInput,
    cb: (err: any, data?: GetTableObjectsCommandOutput) => void
  ): void;
  getTableObjects(
    args: GetTableObjectsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetTableObjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTemporaryDataLocationCredentialsCommand}
   */
  getTemporaryDataLocationCredentials(): Promise<GetTemporaryDataLocationCredentialsCommandOutput>;
  getTemporaryDataLocationCredentials(
    args: GetTemporaryDataLocationCredentialsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetTemporaryDataLocationCredentialsCommandOutput>;
  getTemporaryDataLocationCredentials(
    args: GetTemporaryDataLocationCredentialsCommandInput,
    cb: (err: any, data?: GetTemporaryDataLocationCredentialsCommandOutput) => void
  ): void;
  getTemporaryDataLocationCredentials(
    args: GetTemporaryDataLocationCredentialsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetTemporaryDataLocationCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTemporaryGlueFunctionCredentialsCommand}
   */
  getTemporaryGlueFunctionCredentials(
    args: GetTemporaryGlueFunctionCredentialsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetTemporaryGlueFunctionCredentialsCommandOutput>;
  getTemporaryGlueFunctionCredentials(
    args: GetTemporaryGlueFunctionCredentialsCommandInput,
    cb: (err: any, data?: GetTemporaryGlueFunctionCredentialsCommandOutput) => void
  ): void;
  getTemporaryGlueFunctionCredentials(
    args: GetTemporaryGlueFunctionCredentialsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetTemporaryGlueFunctionCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTemporaryGluePartitionCredentialsCommand}
   */
  getTemporaryGluePartitionCredentials(
    args: GetTemporaryGluePartitionCredentialsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetTemporaryGluePartitionCredentialsCommandOutput>;
  getTemporaryGluePartitionCredentials(
    args: GetTemporaryGluePartitionCredentialsCommandInput,
    cb: (err: any, data?: GetTemporaryGluePartitionCredentialsCommandOutput) => void
  ): void;
  getTemporaryGluePartitionCredentials(
    args: GetTemporaryGluePartitionCredentialsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetTemporaryGluePartitionCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTemporaryGlueTableCredentialsCommand}
   */
  getTemporaryGlueTableCredentials(
    args: GetTemporaryGlueTableCredentialsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetTemporaryGlueTableCredentialsCommandOutput>;
  getTemporaryGlueTableCredentials(
    args: GetTemporaryGlueTableCredentialsCommandInput,
    cb: (err: any, data?: GetTemporaryGlueTableCredentialsCommandOutput) => void
  ): void;
  getTemporaryGlueTableCredentials(
    args: GetTemporaryGlueTableCredentialsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetTemporaryGlueTableCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkUnitResultsCommand}
   */
  getWorkUnitResults(
    args: GetWorkUnitResultsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetWorkUnitResultsCommandOutput>;
  getWorkUnitResults(
    args: GetWorkUnitResultsCommandInput,
    cb: (err: any, data?: GetWorkUnitResultsCommandOutput) => void
  ): void;
  getWorkUnitResults(
    args: GetWorkUnitResultsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetWorkUnitResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkUnitsCommand}
   */
  getWorkUnits(
    args: GetWorkUnitsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GetWorkUnitsCommandOutput>;
  getWorkUnits(
    args: GetWorkUnitsCommandInput,
    cb: (err: any, data?: GetWorkUnitsCommandOutput) => void
  ): void;
  getWorkUnits(
    args: GetWorkUnitsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GetWorkUnitsCommandOutput) => void
  ): void;

  /**
   * @see {@link GrantPermissionsCommand}
   */
  grantPermissions(
    args: GrantPermissionsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<GrantPermissionsCommandOutput>;
  grantPermissions(
    args: GrantPermissionsCommandInput,
    cb: (err: any, data?: GrantPermissionsCommandOutput) => void
  ): void;
  grantPermissions(
    args: GrantPermissionsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: GrantPermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataCellsFilterCommand}
   */
  listDataCellsFilter(): Promise<ListDataCellsFilterCommandOutput>;
  listDataCellsFilter(
    args: ListDataCellsFilterCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListDataCellsFilterCommandOutput>;
  listDataCellsFilter(
    args: ListDataCellsFilterCommandInput,
    cb: (err: any, data?: ListDataCellsFilterCommandOutput) => void
  ): void;
  listDataCellsFilter(
    args: ListDataCellsFilterCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListDataCellsFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLakeFormationOptInsCommand}
   */
  listLakeFormationOptIns(): Promise<ListLakeFormationOptInsCommandOutput>;
  listLakeFormationOptIns(
    args: ListLakeFormationOptInsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListLakeFormationOptInsCommandOutput>;
  listLakeFormationOptIns(
    args: ListLakeFormationOptInsCommandInput,
    cb: (err: any, data?: ListLakeFormationOptInsCommandOutput) => void
  ): void;
  listLakeFormationOptIns(
    args: ListLakeFormationOptInsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListLakeFormationOptInsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLFTagExpressionsCommand}
   */
  listLFTagExpressions(): Promise<ListLFTagExpressionsCommandOutput>;
  listLFTagExpressions(
    args: ListLFTagExpressionsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListLFTagExpressionsCommandOutput>;
  listLFTagExpressions(
    args: ListLFTagExpressionsCommandInput,
    cb: (err: any, data?: ListLFTagExpressionsCommandOutput) => void
  ): void;
  listLFTagExpressions(
    args: ListLFTagExpressionsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListLFTagExpressionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLFTagsCommand}
   */
  listLFTags(): Promise<ListLFTagsCommandOutput>;
  listLFTags(
    args: ListLFTagsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListLFTagsCommandOutput>;
  listLFTags(
    args: ListLFTagsCommandInput,
    cb: (err: any, data?: ListLFTagsCommandOutput) => void
  ): void;
  listLFTags(
    args: ListLFTagsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListLFTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPermissionsCommand}
   */
  listPermissions(): Promise<ListPermissionsCommandOutput>;
  listPermissions(
    args: ListPermissionsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListPermissionsCommandOutput>;
  listPermissions(
    args: ListPermissionsCommandInput,
    cb: (err: any, data?: ListPermissionsCommandOutput) => void
  ): void;
  listPermissions(
    args: ListPermissionsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListPermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourcesCommand}
   */
  listResources(): Promise<ListResourcesCommandOutput>;
  listResources(
    args: ListResourcesCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListResourcesCommandOutput>;
  listResources(
    args: ListResourcesCommandInput,
    cb: (err: any, data?: ListResourcesCommandOutput) => void
  ): void;
  listResources(
    args: ListResourcesCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRLSPoliciesCommand}
   */
  listRLSPolicies(): Promise<ListRLSPoliciesCommandOutput>;
  listRLSPolicies(
    args: ListRLSPoliciesCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListRLSPoliciesCommandOutput>;
  listRLSPolicies(
    args: ListRLSPoliciesCommandInput,
    cb: (err: any, data?: ListRLSPoliciesCommandOutput) => void
  ): void;
  listRLSPolicies(
    args: ListRLSPoliciesCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListRLSPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRLSPolicyAttachmentsCommand}
   */
  listRLSPolicyAttachments(): Promise<ListRLSPolicyAttachmentsCommandOutput>;
  listRLSPolicyAttachments(
    args: ListRLSPolicyAttachmentsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListRLSPolicyAttachmentsCommandOutput>;
  listRLSPolicyAttachments(
    args: ListRLSPolicyAttachmentsCommandInput,
    cb: (err: any, data?: ListRLSPolicyAttachmentsCommandOutput) => void
  ): void;
  listRLSPolicyAttachments(
    args: ListRLSPolicyAttachmentsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListRLSPolicyAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTableStorageOptimizersCommand}
   */
  listTableStorageOptimizers(
    args: ListTableStorageOptimizersCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListTableStorageOptimizersCommandOutput>;
  listTableStorageOptimizers(
    args: ListTableStorageOptimizersCommandInput,
    cb: (err: any, data?: ListTableStorageOptimizersCommandOutput) => void
  ): void;
  listTableStorageOptimizers(
    args: ListTableStorageOptimizersCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListTableStorageOptimizersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTransactionsCommand}
   */
  listTransactions(): Promise<ListTransactionsCommandOutput>;
  listTransactions(
    args: ListTransactionsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<ListTransactionsCommandOutput>;
  listTransactions(
    args: ListTransactionsCommandInput,
    cb: (err: any, data?: ListTransactionsCommandOutput) => void
  ): void;
  listTransactions(
    args: ListTransactionsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: ListTransactionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDataLakeSettingsCommand}
   */
  putDataLakeSettings(
    args: PutDataLakeSettingsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<PutDataLakeSettingsCommandOutput>;
  putDataLakeSettings(
    args: PutDataLakeSettingsCommandInput,
    cb: (err: any, data?: PutDataLakeSettingsCommandOutput) => void
  ): void;
  putDataLakeSettings(
    args: PutDataLakeSettingsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: PutDataLakeSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterResourceCommand}
   */
  registerResource(
    args: RegisterResourceCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<RegisterResourceCommandOutput>;
  registerResource(
    args: RegisterResourceCommandInput,
    cb: (err: any, data?: RegisterResourceCommandOutput) => void
  ): void;
  registerResource(
    args: RegisterResourceCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: RegisterResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveLFTagsFromResourceCommand}
   */
  removeLFTagsFromResource(
    args: RemoveLFTagsFromResourceCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<RemoveLFTagsFromResourceCommandOutput>;
  removeLFTagsFromResource(
    args: RemoveLFTagsFromResourceCommandInput,
    cb: (err: any, data?: RemoveLFTagsFromResourceCommandOutput) => void
  ): void;
  removeLFTagsFromResource(
    args: RemoveLFTagsFromResourceCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: RemoveLFTagsFromResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokePermissionsCommand}
   */
  revokePermissions(
    args: RevokePermissionsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<RevokePermissionsCommandOutput>;
  revokePermissions(
    args: RevokePermissionsCommandInput,
    cb: (err: any, data?: RevokePermissionsCommandOutput) => void
  ): void;
  revokePermissions(
    args: RevokePermissionsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: RevokePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchDatabasesByLFTagsCommand}
   */
  searchDatabasesByLFTags(
    args: SearchDatabasesByLFTagsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<SearchDatabasesByLFTagsCommandOutput>;
  searchDatabasesByLFTags(
    args: SearchDatabasesByLFTagsCommandInput,
    cb: (err: any, data?: SearchDatabasesByLFTagsCommandOutput) => void
  ): void;
  searchDatabasesByLFTags(
    args: SearchDatabasesByLFTagsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: SearchDatabasesByLFTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchTablesByLFTagsCommand}
   */
  searchTablesByLFTags(
    args: SearchTablesByLFTagsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<SearchTablesByLFTagsCommandOutput>;
  searchTablesByLFTags(
    args: SearchTablesByLFTagsCommandInput,
    cb: (err: any, data?: SearchTablesByLFTagsCommandOutput) => void
  ): void;
  searchTablesByLFTags(
    args: SearchTablesByLFTagsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: SearchTablesByLFTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartQueryPlanningCommand}
   */
  startQueryPlanning(
    args: StartQueryPlanningCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<StartQueryPlanningCommandOutput>;
  startQueryPlanning(
    args: StartQueryPlanningCommandInput,
    cb: (err: any, data?: StartQueryPlanningCommandOutput) => void
  ): void;
  startQueryPlanning(
    args: StartQueryPlanningCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: StartQueryPlanningCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTransactionCommand}
   */
  startTransaction(): Promise<StartTransactionCommandOutput>;
  startTransaction(
    args: StartTransactionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<StartTransactionCommandOutput>;
  startTransaction(
    args: StartTransactionCommandInput,
    cb: (err: any, data?: StartTransactionCommandOutput) => void
  ): void;
  startTransaction(
    args: StartTransactionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: StartTransactionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataCellsFilterCommand}
   */
  updateDataCellsFilter(
    args: UpdateDataCellsFilterCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateDataCellsFilterCommandOutput>;
  updateDataCellsFilter(
    args: UpdateDataCellsFilterCommandInput,
    cb: (err: any, data?: UpdateDataCellsFilterCommandOutput) => void
  ): void;
  updateDataCellsFilter(
    args: UpdateDataCellsFilterCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateDataCellsFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLakeFormationIdentityCenterConfigurationCommand}
   */
  updateLakeFormationIdentityCenterConfiguration(): Promise<UpdateLakeFormationIdentityCenterConfigurationCommandOutput>;
  updateLakeFormationIdentityCenterConfiguration(
    args: UpdateLakeFormationIdentityCenterConfigurationCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateLakeFormationIdentityCenterConfigurationCommandOutput>;
  updateLakeFormationIdentityCenterConfiguration(
    args: UpdateLakeFormationIdentityCenterConfigurationCommandInput,
    cb: (err: any, data?: UpdateLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;
  updateLakeFormationIdentityCenterConfiguration(
    args: UpdateLakeFormationIdentityCenterConfigurationCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateLakeFormationIdentityCenterConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLFTagCommand}
   */
  updateLFTag(
    args: UpdateLFTagCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateLFTagCommandOutput>;
  updateLFTag(
    args: UpdateLFTagCommandInput,
    cb: (err: any, data?: UpdateLFTagCommandOutput) => void
  ): void;
  updateLFTag(
    args: UpdateLFTagCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateLFTagCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLFTagExpressionCommand}
   */
  updateLFTagExpression(
    args: UpdateLFTagExpressionCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateLFTagExpressionCommandOutput>;
  updateLFTagExpression(
    args: UpdateLFTagExpressionCommandInput,
    cb: (err: any, data?: UpdateLFTagExpressionCommandOutput) => void
  ): void;
  updateLFTagExpression(
    args: UpdateLFTagExpressionCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateLFTagExpressionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateResourceCommand}
   */
  updateResource(
    args: UpdateResourceCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateResourceCommandOutput>;
  updateResource(
    args: UpdateResourceCommandInput,
    cb: (err: any, data?: UpdateResourceCommandOutput) => void
  ): void;
  updateResource(
    args: UpdateResourceCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRLSPolicyCommand}
   */
  updateRLSPolicy(
    args: UpdateRLSPolicyCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateRLSPolicyCommandOutput>;
  updateRLSPolicy(
    args: UpdateRLSPolicyCommandInput,
    cb: (err: any, data?: UpdateRLSPolicyCommandOutput) => void
  ): void;
  updateRLSPolicy(
    args: UpdateRLSPolicyCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateRLSPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTableObjectsCommand}
   */
  updateTableObjects(
    args: UpdateTableObjectsCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateTableObjectsCommandOutput>;
  updateTableObjects(
    args: UpdateTableObjectsCommandInput,
    cb: (err: any, data?: UpdateTableObjectsCommandOutput) => void
  ): void;
  updateTableObjects(
    args: UpdateTableObjectsCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateTableObjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTableStorageOptimizerCommand}
   */
  updateTableStorageOptimizer(
    args: UpdateTableStorageOptimizerCommandInput,
    options?: LakeFormationRequestOptions
  ): Promise<UpdateTableStorageOptimizerCommandOutput>;
  updateTableStorageOptimizer(
    args: UpdateTableStorageOptimizerCommandInput,
    cb: (err: any, data?: UpdateTableStorageOptimizerCommandOutput) => void
  ): void;
  updateTableStorageOptimizer(
    args: UpdateTableStorageOptimizerCommandInput,
    options: LakeFormationRequestOptions,
    cb: (err: any, data?: UpdateTableStorageOptimizerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEffectivePermissionsForPathCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetEffectivePermissionsForPathCommandOutput}.
   */
  paginateGetEffectivePermissionsForPath(
    args: GetEffectivePermissionsForPathCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetEffectivePermissionsForPathCommandOutput>;

  /**
   * @see {@link GetTableObjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTableObjectsCommandOutput}.
   */
  paginateGetTableObjects(
    args: GetTableObjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetTableObjectsCommandOutput>;

  /**
   * @see {@link GetWorkUnitsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetWorkUnitsCommandOutput}.
   */
  paginateGetWorkUnits(
    args: GetWorkUnitsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetWorkUnitsCommandOutput, NonNullable<GetWorkUnitsCommandOutput["WorkUnitRanges"]>[number]>;

  /**
   * @see {@link ListDataCellsFilterCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataCellsFilterCommandOutput}.
   */
  paginateListDataCellsFilter(
    args?: ListDataCellsFilterCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataCellsFilterCommandOutput, NonNullable<ListDataCellsFilterCommandOutput["DataCellsFilters"]>[number]>;

  /**
   * @see {@link ListLakeFormationOptInsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLakeFormationOptInsCommandOutput}.
   */
  paginateListLakeFormationOptIns(
    args?: ListLakeFormationOptInsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListLakeFormationOptInsCommandOutput>;

  /**
   * @see {@link ListLFTagExpressionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLFTagExpressionsCommandOutput}.
   */
  paginateListLFTagExpressions(
    args?: ListLFTagExpressionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLFTagExpressionsCommandOutput, NonNullable<ListLFTagExpressionsCommandOutput["LFTagExpressions"]>[number]>;

  /**
   * @see {@link ListLFTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLFTagsCommandOutput}.
   */
  paginateListLFTags(
    args?: ListLFTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLFTagsCommandOutput, NonNullable<ListLFTagsCommandOutput["LFTags"]>[number]>;

  /**
   * @see {@link ListPermissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPermissionsCommandOutput}.
   */
  paginateListPermissions(
    args?: ListPermissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPermissionsCommandOutput>;

  /**
   * @see {@link ListResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourcesCommandOutput}.
   */
  paginateListResources(
    args?: ListResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListResourcesCommandOutput>;

  /**
   * @see {@link ListRLSPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRLSPoliciesCommandOutput}.
   */
  paginateListRLSPolicies(
    args?: ListRLSPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRLSPoliciesCommandOutput, NonNullable<ListRLSPoliciesCommandOutput["RLSPolicies"]>[number]>;

  /**
   * @see {@link ListRLSPolicyAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRLSPolicyAttachmentsCommandOutput}.
   */
  paginateListRLSPolicyAttachments(
    args?: ListRLSPolicyAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRLSPolicyAttachmentsCommandOutput, NonNullable<ListRLSPolicyAttachmentsCommandOutput["RLSPolicyAttachments"]>[number]>;

  /**
   * @see {@link ListTableStorageOptimizersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTableStorageOptimizersCommandOutput}.
   */
  paginateListTableStorageOptimizers(
    args: ListTableStorageOptimizersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTableStorageOptimizersCommandOutput>;

  /**
   * @see {@link ListTransactionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTransactionsCommandOutput}.
   */
  paginateListTransactions(
    args?: ListTransactionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTransactionsCommandOutput>;

  /**
   * @see {@link SearchDatabasesByLFTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchDatabasesByLFTagsCommandOutput}.
   */
  paginateSearchDatabasesByLFTags(
    args: SearchDatabasesByLFTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchDatabasesByLFTagsCommandOutput, NonNullable<SearchDatabasesByLFTagsCommandOutput["DatabaseList"]>[number]>;

  /**
   * @see {@link SearchTablesByLFTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchTablesByLFTagsCommandOutput}.
   */
  paginateSearchTablesByLFTags(
    args: SearchTablesByLFTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchTablesByLFTagsCommandOutput, NonNullable<SearchTablesByLFTagsCommandOutput["TableList"]>[number]>;
}

/**
 * Lake Formation
 *
 * Defines the public endpoint for the Lake Formation service.
 *
 * @public
 */
export class LakeFormation extends LakeFormationClient implements LakeFormation {}
createAggregatedClient(commands, LakeFormation, { paginators });
