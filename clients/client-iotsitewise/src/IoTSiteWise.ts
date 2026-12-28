// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AssociateAssetsCommandInput,
  type AssociateAssetsCommandOutput,
  AssociateAssetsCommand,
} from "./commands/AssociateAssetsCommand";
import {
  type AssociateTimeSeriesToAssetPropertyCommandInput,
  type AssociateTimeSeriesToAssetPropertyCommandOutput,
  AssociateTimeSeriesToAssetPropertyCommand,
} from "./commands/AssociateTimeSeriesToAssetPropertyCommand";
import {
  type BatchAssociateDataSegmentsToDatasetCommandInput,
  type BatchAssociateDataSegmentsToDatasetCommandOutput,
  BatchAssociateDataSegmentsToDatasetCommand,
} from "./commands/BatchAssociateDataSegmentsToDatasetCommand";
import {
  type BatchAssociateProjectAssetsCommandInput,
  type BatchAssociateProjectAssetsCommandOutput,
  BatchAssociateProjectAssetsCommand,
} from "./commands/BatchAssociateProjectAssetsCommand";
import {
  type BatchDeleteDatasetDataSegmentsCommandInput,
  type BatchDeleteDatasetDataSegmentsCommandOutput,
  BatchDeleteDatasetDataSegmentsCommand,
} from "./commands/BatchDeleteDatasetDataSegmentsCommand";
import {
  type BatchDisassociateDataSegmentsFromDatasetCommandInput,
  type BatchDisassociateDataSegmentsFromDatasetCommandOutput,
  BatchDisassociateDataSegmentsFromDatasetCommand,
} from "./commands/BatchDisassociateDataSegmentsFromDatasetCommand";
import {
  type BatchDisassociateProjectAssetsCommandInput,
  type BatchDisassociateProjectAssetsCommandOutput,
  BatchDisassociateProjectAssetsCommand,
} from "./commands/BatchDisassociateProjectAssetsCommand";
import {
  type BatchGetAssetPropertyAggregatesCommandInput,
  type BatchGetAssetPropertyAggregatesCommandOutput,
  BatchGetAssetPropertyAggregatesCommand,
} from "./commands/BatchGetAssetPropertyAggregatesCommand";
import {
  type BatchGetAssetPropertyValueCommandInput,
  type BatchGetAssetPropertyValueCommandOutput,
  BatchGetAssetPropertyValueCommand,
} from "./commands/BatchGetAssetPropertyValueCommand";
import {
  type BatchGetAssetPropertyValueHistoryCommandInput,
  type BatchGetAssetPropertyValueHistoryCommandOutput,
  BatchGetAssetPropertyValueHistoryCommand,
} from "./commands/BatchGetAssetPropertyValueHistoryCommand";
import {
  type BatchPutAssetPropertyValueCommandInput,
  type BatchPutAssetPropertyValueCommandOutput,
  BatchPutAssetPropertyValueCommand,
} from "./commands/BatchPutAssetPropertyValueCommand";
import {
  type CancelEnrichmentJobCommandInput,
  type CancelEnrichmentJobCommandOutput,
  CancelEnrichmentJobCommand,
} from "./commands/CancelEnrichmentJobCommand";
import {
  type CancelPipelineExecutionCommandInput,
  type CancelPipelineExecutionCommandOutput,
  CancelPipelineExecutionCommand,
} from "./commands/CancelPipelineExecutionCommand";
import {
  type CancelQueryCommandInput,
  type CancelQueryCommandOutput,
  CancelQueryCommand,
} from "./commands/CancelQueryCommand";
import {
  type CreateAccessPolicyCommandInput,
  type CreateAccessPolicyCommandOutput,
  CreateAccessPolicyCommand,
} from "./commands/CreateAccessPolicyCommand";
import {
  type CreateApplicationCommandInput,
  type CreateApplicationCommandOutput,
  CreateApplicationCommand,
} from "./commands/CreateApplicationCommand";
import {
  type CreateAssetCommandInput,
  type CreateAssetCommandOutput,
  CreateAssetCommand,
} from "./commands/CreateAssetCommand";
import {
  type CreateAssetModelCommandInput,
  type CreateAssetModelCommandOutput,
  CreateAssetModelCommand,
} from "./commands/CreateAssetModelCommand";
import {
  type CreateAssetModelCompositeModelCommandInput,
  type CreateAssetModelCompositeModelCommandOutput,
  CreateAssetModelCompositeModelCommand,
} from "./commands/CreateAssetModelCompositeModelCommand";
import {
  type CreateBulkImportJobCommandInput,
  type CreateBulkImportJobCommandOutput,
  CreateBulkImportJobCommand,
} from "./commands/CreateBulkImportJobCommand";
import {
  type CreateComputationModelCommandInput,
  type CreateComputationModelCommandOutput,
  CreateComputationModelCommand,
} from "./commands/CreateComputationModelCommand";
import {
  type CreateDashboardCommandInput,
  type CreateDashboardCommandOutput,
  CreateDashboardCommand,
} from "./commands/CreateDashboardCommand";
import {
  type CreateDatasetCommandInput,
  type CreateDatasetCommandOutput,
  CreateDatasetCommand,
} from "./commands/CreateDatasetCommand";
import {
  type CreateDatasetExportJobCommandInput,
  type CreateDatasetExportJobCommandOutput,
  CreateDatasetExportJobCommand,
} from "./commands/CreateDatasetExportJobCommand";
import {
  type CreateEnrichmentJobCommandInput,
  type CreateEnrichmentJobCommandOutput,
  CreateEnrichmentJobCommand,
} from "./commands/CreateEnrichmentJobCommand";
import {
  type CreateGatewayCommandInput,
  type CreateGatewayCommandOutput,
  CreateGatewayCommand,
} from "./commands/CreateGatewayCommand";
import {
  type CreatePipelineCommandInput,
  type CreatePipelineCommandOutput,
  CreatePipelineCommand,
} from "./commands/CreatePipelineCommand";
import {
  type CreatePortalCommandInput,
  type CreatePortalCommandOutput,
  CreatePortalCommand,
} from "./commands/CreatePortalCommand";
import {
  type CreateProjectCommandInput,
  type CreateProjectCommandOutput,
  CreateProjectCommand,
} from "./commands/CreateProjectCommand";
import {
  type CreateTaskCommandInput,
  type CreateTaskCommandOutput,
  CreateTaskCommand,
} from "./commands/CreateTaskCommand";
import {
  type CreateWorkspaceCommandInput,
  type CreateWorkspaceCommandOutput,
  CreateWorkspaceCommand,
} from "./commands/CreateWorkspaceCommand";
import {
  type DeleteAccessPolicyCommandInput,
  type DeleteAccessPolicyCommandOutput,
  DeleteAccessPolicyCommand,
} from "./commands/DeleteAccessPolicyCommand";
import {
  type DeleteApplicationCommandInput,
  type DeleteApplicationCommandOutput,
  DeleteApplicationCommand,
} from "./commands/DeleteApplicationCommand";
import {
  type DeleteAssetCommandInput,
  type DeleteAssetCommandOutput,
  DeleteAssetCommand,
} from "./commands/DeleteAssetCommand";
import {
  type DeleteAssetModelCommandInput,
  type DeleteAssetModelCommandOutput,
  DeleteAssetModelCommand,
} from "./commands/DeleteAssetModelCommand";
import {
  type DeleteAssetModelCompositeModelCommandInput,
  type DeleteAssetModelCompositeModelCommandOutput,
  DeleteAssetModelCompositeModelCommand,
} from "./commands/DeleteAssetModelCompositeModelCommand";
import {
  type DeleteAssetModelInterfaceRelationshipCommandInput,
  type DeleteAssetModelInterfaceRelationshipCommandOutput,
  DeleteAssetModelInterfaceRelationshipCommand,
} from "./commands/DeleteAssetModelInterfaceRelationshipCommand";
import {
  type DeleteComputationModelCommandInput,
  type DeleteComputationModelCommandOutput,
  DeleteComputationModelCommand,
} from "./commands/DeleteComputationModelCommand";
import {
  type DeleteDashboardCommandInput,
  type DeleteDashboardCommandOutput,
  DeleteDashboardCommand,
} from "./commands/DeleteDashboardCommand";
import {
  type DeleteDatasetCommandInput,
  type DeleteDatasetCommandOutput,
  DeleteDatasetCommand,
} from "./commands/DeleteDatasetCommand";
import {
  type DeleteGatewayCommandInput,
  type DeleteGatewayCommandOutput,
  DeleteGatewayCommand,
} from "./commands/DeleteGatewayCommand";
import {
  type DeletePipelineCommandInput,
  type DeletePipelineCommandOutput,
  DeletePipelineCommand,
} from "./commands/DeletePipelineCommand";
import {
  type DeletePipelineExecutionArtifactsCommandInput,
  type DeletePipelineExecutionArtifactsCommandOutput,
  DeletePipelineExecutionArtifactsCommand,
} from "./commands/DeletePipelineExecutionArtifactsCommand";
import {
  type DeletePortalCommandInput,
  type DeletePortalCommandOutput,
  DeletePortalCommand,
} from "./commands/DeletePortalCommand";
import {
  type DeleteProjectCommandInput,
  type DeleteProjectCommandOutput,
  DeleteProjectCommand,
} from "./commands/DeleteProjectCommand";
import {
  type DeleteTaskCommandInput,
  type DeleteTaskCommandOutput,
  DeleteTaskCommand,
} from "./commands/DeleteTaskCommand";
import {
  type DeleteTimeSeriesCommandInput,
  type DeleteTimeSeriesCommandOutput,
  DeleteTimeSeriesCommand,
} from "./commands/DeleteTimeSeriesCommand";
import {
  type DeleteWorkspaceCommandInput,
  type DeleteWorkspaceCommandOutput,
  DeleteWorkspaceCommand,
} from "./commands/DeleteWorkspaceCommand";
import {
  type DescribeAccessPolicyCommandInput,
  type DescribeAccessPolicyCommandOutput,
  DescribeAccessPolicyCommand,
} from "./commands/DescribeAccessPolicyCommand";
import {
  type DescribeActionCommandInput,
  type DescribeActionCommandOutput,
  DescribeActionCommand,
} from "./commands/DescribeActionCommand";
import {
  type DescribeApplicationCommandInput,
  type DescribeApplicationCommandOutput,
  DescribeApplicationCommand,
} from "./commands/DescribeApplicationCommand";
import {
  type DescribeAssetCommandInput,
  type DescribeAssetCommandOutput,
  DescribeAssetCommand,
} from "./commands/DescribeAssetCommand";
import {
  type DescribeAssetCompositeModelCommandInput,
  type DescribeAssetCompositeModelCommandOutput,
  DescribeAssetCompositeModelCommand,
} from "./commands/DescribeAssetCompositeModelCommand";
import {
  type DescribeAssetModelCommandInput,
  type DescribeAssetModelCommandOutput,
  DescribeAssetModelCommand,
} from "./commands/DescribeAssetModelCommand";
import {
  type DescribeAssetModelCompositeModelCommandInput,
  type DescribeAssetModelCompositeModelCommandOutput,
  DescribeAssetModelCompositeModelCommand,
} from "./commands/DescribeAssetModelCompositeModelCommand";
import {
  type DescribeAssetModelInterfaceRelationshipCommandInput,
  type DescribeAssetModelInterfaceRelationshipCommandOutput,
  DescribeAssetModelInterfaceRelationshipCommand,
} from "./commands/DescribeAssetModelInterfaceRelationshipCommand";
import {
  type DescribeAssetPropertyCommandInput,
  type DescribeAssetPropertyCommandOutput,
  DescribeAssetPropertyCommand,
} from "./commands/DescribeAssetPropertyCommand";
import {
  type DescribeBulkImportJobCommandInput,
  type DescribeBulkImportJobCommandOutput,
  DescribeBulkImportJobCommand,
} from "./commands/DescribeBulkImportJobCommand";
import {
  type DescribeComputationModelCommandInput,
  type DescribeComputationModelCommandOutput,
  DescribeComputationModelCommand,
} from "./commands/DescribeComputationModelCommand";
import {
  type DescribeComputationModelExecutionSummaryCommandInput,
  type DescribeComputationModelExecutionSummaryCommandOutput,
  DescribeComputationModelExecutionSummaryCommand,
} from "./commands/DescribeComputationModelExecutionSummaryCommand";
import {
  type DescribeDashboardCommandInput,
  type DescribeDashboardCommandOutput,
  DescribeDashboardCommand,
} from "./commands/DescribeDashboardCommand";
import {
  type DescribeDatasetCommandInput,
  type DescribeDatasetCommandOutput,
  DescribeDatasetCommand,
} from "./commands/DescribeDatasetCommand";
import {
  type DescribeDatasetExportJobCommandInput,
  type DescribeDatasetExportJobCommandOutput,
  DescribeDatasetExportJobCommand,
} from "./commands/DescribeDatasetExportJobCommand";
import {
  type DescribeDefaultEncryptionConfigurationCommandInput,
  type DescribeDefaultEncryptionConfigurationCommandOutput,
  DescribeDefaultEncryptionConfigurationCommand,
} from "./commands/DescribeDefaultEncryptionConfigurationCommand";
import {
  type DescribeEnrichmentJobCommandInput,
  type DescribeEnrichmentJobCommandOutput,
  DescribeEnrichmentJobCommand,
} from "./commands/DescribeEnrichmentJobCommand";
import {
  type DescribeExecutionCommandInput,
  type DescribeExecutionCommandOutput,
  DescribeExecutionCommand,
} from "./commands/DescribeExecutionCommand";
import {
  type DescribeGatewayCapabilityConfigurationCommandInput,
  type DescribeGatewayCapabilityConfigurationCommandOutput,
  DescribeGatewayCapabilityConfigurationCommand,
} from "./commands/DescribeGatewayCapabilityConfigurationCommand";
import {
  type DescribeGatewayCommandInput,
  type DescribeGatewayCommandOutput,
  DescribeGatewayCommand,
} from "./commands/DescribeGatewayCommand";
import {
  type DescribeLoggingOptionsCommandInput,
  type DescribeLoggingOptionsCommandOutput,
  DescribeLoggingOptionsCommand,
} from "./commands/DescribeLoggingOptionsCommand";
import {
  type DescribePipelineCommandInput,
  type DescribePipelineCommandOutput,
  DescribePipelineCommand,
} from "./commands/DescribePipelineCommand";
import {
  type DescribePipelineExecutionCommandInput,
  type DescribePipelineExecutionCommandOutput,
  DescribePipelineExecutionCommand,
} from "./commands/DescribePipelineExecutionCommand";
import {
  type DescribePortalCommandInput,
  type DescribePortalCommandOutput,
  DescribePortalCommand,
} from "./commands/DescribePortalCommand";
import {
  type DescribeProjectCommandInput,
  type DescribeProjectCommandOutput,
  DescribeProjectCommand,
} from "./commands/DescribeProjectCommand";
import {
  type DescribeQueryCommandInput,
  type DescribeQueryCommandOutput,
  DescribeQueryCommand,
} from "./commands/DescribeQueryCommand";
import {
  type DescribeSearchCommandInput,
  type DescribeSearchCommandOutput,
  DescribeSearchCommand,
} from "./commands/DescribeSearchCommand";
import {
  type DescribeStorageConfigurationCommandInput,
  type DescribeStorageConfigurationCommandOutput,
  DescribeStorageConfigurationCommand,
} from "./commands/DescribeStorageConfigurationCommand";
import {
  type DescribeTaskCommandInput,
  type DescribeTaskCommandOutput,
  DescribeTaskCommand,
} from "./commands/DescribeTaskCommand";
import {
  type DescribeTimeSeriesCommandInput,
  type DescribeTimeSeriesCommandOutput,
  DescribeTimeSeriesCommand,
} from "./commands/DescribeTimeSeriesCommand";
import {
  type DescribeWorkspaceCommandInput,
  type DescribeWorkspaceCommandOutput,
  DescribeWorkspaceCommand,
} from "./commands/DescribeWorkspaceCommand";
import {
  type DisassociateAssetsCommandInput,
  type DisassociateAssetsCommandOutput,
  DisassociateAssetsCommand,
} from "./commands/DisassociateAssetsCommand";
import {
  type DisassociateTimeSeriesFromAssetPropertyCommandInput,
  type DisassociateTimeSeriesFromAssetPropertyCommandOutput,
  DisassociateTimeSeriesFromAssetPropertyCommand,
} from "./commands/DisassociateTimeSeriesFromAssetPropertyCommand";
import {
  type ExecuteActionCommandInput,
  type ExecuteActionCommandOutput,
  ExecuteActionCommand,
} from "./commands/ExecuteActionCommand";
import {
  type ExecuteQueryCommandInput,
  type ExecuteQueryCommandOutput,
  ExecuteQueryCommand,
} from "./commands/ExecuteQueryCommand";
import {
  type GetAssetPropertyAggregatesCommandInput,
  type GetAssetPropertyAggregatesCommandOutput,
  GetAssetPropertyAggregatesCommand,
} from "./commands/GetAssetPropertyAggregatesCommand";
import {
  type GetAssetPropertyValueCommandInput,
  type GetAssetPropertyValueCommandOutput,
  GetAssetPropertyValueCommand,
} from "./commands/GetAssetPropertyValueCommand";
import {
  type GetAssetPropertyValueHistoryCommandInput,
  type GetAssetPropertyValueHistoryCommandOutput,
  GetAssetPropertyValueHistoryCommand,
} from "./commands/GetAssetPropertyValueHistoryCommand";
import {
  type GetCaptureDataCommandInput,
  type GetCaptureDataCommandOutput,
  GetCaptureDataCommand,
} from "./commands/GetCaptureDataCommand";
import {
  type GetInterpolatedAssetPropertyValuesCommandInput,
  type GetInterpolatedAssetPropertyValuesCommandOutput,
  GetInterpolatedAssetPropertyValuesCommand,
} from "./commands/GetInterpolatedAssetPropertyValuesCommand";
import {
  type GetQueryResultsCommandInput,
  type GetQueryResultsCommandOutput,
  GetQueryResultsCommand,
} from "./commands/GetQueryResultsCommand";
import {
  type GetSearchResultsCommandInput,
  type GetSearchResultsCommandOutput,
  GetSearchResultsCommand,
} from "./commands/GetSearchResultsCommand";
import {
  type InvokeAssistantCommandInput,
  type InvokeAssistantCommandOutput,
  InvokeAssistantCommand,
} from "./commands/InvokeAssistantCommand";
import {
  type ListAccessPoliciesCommandInput,
  type ListAccessPoliciesCommandOutput,
  ListAccessPoliciesCommand,
} from "./commands/ListAccessPoliciesCommand";
import {
  type ListActionsCommandInput,
  type ListActionsCommandOutput,
  ListActionsCommand,
} from "./commands/ListActionsCommand";
import {
  type ListApplicationsCommandInput,
  type ListApplicationsCommandOutput,
  ListApplicationsCommand,
} from "./commands/ListApplicationsCommand";
import {
  type ListAssetModelCompositeModelsCommandInput,
  type ListAssetModelCompositeModelsCommandOutput,
  ListAssetModelCompositeModelsCommand,
} from "./commands/ListAssetModelCompositeModelsCommand";
import {
  type ListAssetModelPropertiesCommandInput,
  type ListAssetModelPropertiesCommandOutput,
  ListAssetModelPropertiesCommand,
} from "./commands/ListAssetModelPropertiesCommand";
import {
  type ListAssetModelsCommandInput,
  type ListAssetModelsCommandOutput,
  ListAssetModelsCommand,
} from "./commands/ListAssetModelsCommand";
import {
  type ListAssetPropertiesCommandInput,
  type ListAssetPropertiesCommandOutput,
  ListAssetPropertiesCommand,
} from "./commands/ListAssetPropertiesCommand";
import {
  type ListAssetRelationshipsCommandInput,
  type ListAssetRelationshipsCommandOutput,
  ListAssetRelationshipsCommand,
} from "./commands/ListAssetRelationshipsCommand";
import {
  type ListAssetsCommandInput,
  type ListAssetsCommandOutput,
  ListAssetsCommand,
} from "./commands/ListAssetsCommand";
import {
  type ListAssociatedAssetsCommandInput,
  type ListAssociatedAssetsCommandOutput,
  ListAssociatedAssetsCommand,
} from "./commands/ListAssociatedAssetsCommand";
import {
  type ListBulkImportJobsCommandInput,
  type ListBulkImportJobsCommandOutput,
  ListBulkImportJobsCommand,
} from "./commands/ListBulkImportJobsCommand";
import {
  type ListCompositionRelationshipsCommandInput,
  type ListCompositionRelationshipsCommandOutput,
  ListCompositionRelationshipsCommand,
} from "./commands/ListCompositionRelationshipsCommand";
import {
  type ListComputationModelDataBindingUsagesCommandInput,
  type ListComputationModelDataBindingUsagesCommandOutput,
  ListComputationModelDataBindingUsagesCommand,
} from "./commands/ListComputationModelDataBindingUsagesCommand";
import {
  type ListComputationModelResolveToResourcesCommandInput,
  type ListComputationModelResolveToResourcesCommandOutput,
  ListComputationModelResolveToResourcesCommand,
} from "./commands/ListComputationModelResolveToResourcesCommand";
import {
  type ListComputationModelsCommandInput,
  type ListComputationModelsCommandOutput,
  ListComputationModelsCommand,
} from "./commands/ListComputationModelsCommand";
import {
  type ListDashboardsCommandInput,
  type ListDashboardsCommandOutput,
  ListDashboardsCommand,
} from "./commands/ListDashboardsCommand";
import {
  type ListDatasetDataSegmentRelationshipsCommandInput,
  type ListDatasetDataSegmentRelationshipsCommandOutput,
  ListDatasetDataSegmentRelationshipsCommand,
} from "./commands/ListDatasetDataSegmentRelationshipsCommand";
import {
  type ListDatasetDataSegmentsCommandInput,
  type ListDatasetDataSegmentsCommandOutput,
  ListDatasetDataSegmentsCommand,
} from "./commands/ListDatasetDataSegmentsCommand";
import {
  type ListDatasetExportJobsCommandInput,
  type ListDatasetExportJobsCommandOutput,
  ListDatasetExportJobsCommand,
} from "./commands/ListDatasetExportJobsCommand";
import {
  type ListDatasetsCommandInput,
  type ListDatasetsCommandOutput,
  ListDatasetsCommand,
} from "./commands/ListDatasetsCommand";
import {
  type ListEnrichmentJobsCommandInput,
  type ListEnrichmentJobsCommandOutput,
  ListEnrichmentJobsCommand,
} from "./commands/ListEnrichmentJobsCommand";
import {
  type ListExecutionsCommandInput,
  type ListExecutionsCommandOutput,
  ListExecutionsCommand,
} from "./commands/ListExecutionsCommand";
import {
  type ListGatewaysCommandInput,
  type ListGatewaysCommandOutput,
  ListGatewaysCommand,
} from "./commands/ListGatewaysCommand";
import {
  type ListInterfaceRelationshipsCommandInput,
  type ListInterfaceRelationshipsCommandOutput,
  ListInterfaceRelationshipsCommand,
} from "./commands/ListInterfaceRelationshipsCommand";
import {
  type ListPipelineExecutionsCommandInput,
  type ListPipelineExecutionsCommandOutput,
  ListPipelineExecutionsCommand,
} from "./commands/ListPipelineExecutionsCommand";
import {
  type ListPipelinesCommandInput,
  type ListPipelinesCommandOutput,
  ListPipelinesCommand,
} from "./commands/ListPipelinesCommand";
import {
  type ListPortalsCommandInput,
  type ListPortalsCommandOutput,
  ListPortalsCommand,
} from "./commands/ListPortalsCommand";
import {
  type ListProjectAssetsCommandInput,
  type ListProjectAssetsCommandOutput,
  ListProjectAssetsCommand,
} from "./commands/ListProjectAssetsCommand";
import {
  type ListProjectsCommandInput,
  type ListProjectsCommandOutput,
  ListProjectsCommand,
} from "./commands/ListProjectsCommand";
import {
  type ListQueriesCommandInput,
  type ListQueriesCommandOutput,
  ListQueriesCommand,
} from "./commands/ListQueriesCommand";
import {
  type ListSearchesCommandInput,
  type ListSearchesCommandOutput,
  ListSearchesCommand,
} from "./commands/ListSearchesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import { type ListTasksCommandInput, type ListTasksCommandOutput, ListTasksCommand } from "./commands/ListTasksCommand";
import {
  type ListTimeSeriesCommandInput,
  type ListTimeSeriesCommandOutput,
  ListTimeSeriesCommand,
} from "./commands/ListTimeSeriesCommand";
import {
  type ListWorkspacesCommandInput,
  type ListWorkspacesCommandOutput,
  ListWorkspacesCommand,
} from "./commands/ListWorkspacesCommand";
import {
  type PutAssetModelInterfaceRelationshipCommandInput,
  type PutAssetModelInterfaceRelationshipCommandOutput,
  PutAssetModelInterfaceRelationshipCommand,
} from "./commands/PutAssetModelInterfaceRelationshipCommand";
import {
  type PutDefaultEncryptionConfigurationCommandInput,
  type PutDefaultEncryptionConfigurationCommandOutput,
  PutDefaultEncryptionConfigurationCommand,
} from "./commands/PutDefaultEncryptionConfigurationCommand";
import {
  type PutLoggingOptionsCommandInput,
  type PutLoggingOptionsCommandOutput,
  PutLoggingOptionsCommand,
} from "./commands/PutLoggingOptionsCommand";
import {
  type PutStorageConfigurationCommandInput,
  type PutStorageConfigurationCommandOutput,
  PutStorageConfigurationCommand,
} from "./commands/PutStorageConfigurationCommand";
import {
  type RedrivePipelineExecutionCommandInput,
  type RedrivePipelineExecutionCommandOutput,
  RedrivePipelineExecutionCommand,
} from "./commands/RedrivePipelineExecutionCommand";
import {
  type StartPipelineExecutionCommandInput,
  type StartPipelineExecutionCommandOutput,
  StartPipelineExecutionCommand,
} from "./commands/StartPipelineExecutionCommand";
import {
  type StartQueryCommandInput,
  type StartQueryCommandOutput,
  StartQueryCommand,
} from "./commands/StartQueryCommand";
import {
  type StartSearchCommandInput,
  type StartSearchCommandOutput,
  StartSearchCommand,
} from "./commands/StartSearchCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateAccessPolicyCommandInput,
  type UpdateAccessPolicyCommandOutput,
  UpdateAccessPolicyCommand,
} from "./commands/UpdateAccessPolicyCommand";
import {
  type UpdateAssetCommandInput,
  type UpdateAssetCommandOutput,
  UpdateAssetCommand,
} from "./commands/UpdateAssetCommand";
import {
  type UpdateAssetModelCommandInput,
  type UpdateAssetModelCommandOutput,
  UpdateAssetModelCommand,
} from "./commands/UpdateAssetModelCommand";
import {
  type UpdateAssetModelCompositeModelCommandInput,
  type UpdateAssetModelCompositeModelCommandOutput,
  UpdateAssetModelCompositeModelCommand,
} from "./commands/UpdateAssetModelCompositeModelCommand";
import {
  type UpdateAssetPropertyCommandInput,
  type UpdateAssetPropertyCommandOutput,
  UpdateAssetPropertyCommand,
} from "./commands/UpdateAssetPropertyCommand";
import {
  type UpdateComputationModelCommandInput,
  type UpdateComputationModelCommandOutput,
  UpdateComputationModelCommand,
} from "./commands/UpdateComputationModelCommand";
import {
  type UpdateDashboardCommandInput,
  type UpdateDashboardCommandOutput,
  UpdateDashboardCommand,
} from "./commands/UpdateDashboardCommand";
import {
  type UpdateDatasetCommandInput,
  type UpdateDatasetCommandOutput,
  UpdateDatasetCommand,
} from "./commands/UpdateDatasetCommand";
import {
  type UpdateGatewayCapabilityConfigurationCommandInput,
  type UpdateGatewayCapabilityConfigurationCommandOutput,
  UpdateGatewayCapabilityConfigurationCommand,
} from "./commands/UpdateGatewayCapabilityConfigurationCommand";
import {
  type UpdateGatewayCommandInput,
  type UpdateGatewayCommandOutput,
  UpdateGatewayCommand,
} from "./commands/UpdateGatewayCommand";
import {
  type UpdatePipelineCommandInput,
  type UpdatePipelineCommandOutput,
  UpdatePipelineCommand,
} from "./commands/UpdatePipelineCommand";
import {
  type UpdatePortalCommandInput,
  type UpdatePortalCommandOutput,
  UpdatePortalCommand,
} from "./commands/UpdatePortalCommand";
import {
  type UpdateProjectCommandInput,
  type UpdateProjectCommandOutput,
  UpdateProjectCommand,
} from "./commands/UpdateProjectCommand";
import {
  type UpdateTaskCommandInput,
  type UpdateTaskCommandOutput,
  UpdateTaskCommand,
} from "./commands/UpdateTaskCommand";
import {
  type UpdateWorkspaceCommandInput,
  type UpdateWorkspaceCommandOutput,
  UpdateWorkspaceCommand,
} from "./commands/UpdateWorkspaceCommand";
import { IoTSiteWiseClient } from "./IoTSiteWiseClient";
import type { ResourceNotFoundException } from "./models/errors";
import type { IoTSiteWiseServiceException } from "./models/IoTSiteWiseServiceException";
import { paginateBatchGetAssetPropertyAggregates } from "./pagination/BatchGetAssetPropertyAggregatesPaginator";
import { paginateBatchGetAssetPropertyValueHistory } from "./pagination/BatchGetAssetPropertyValueHistoryPaginator";
import { paginateBatchGetAssetPropertyValue } from "./pagination/BatchGetAssetPropertyValuePaginator";
import { paginateDescribePipelineExecution } from "./pagination/DescribePipelineExecutionPaginator";
import { paginateExecuteQuery } from "./pagination/ExecuteQueryPaginator";
import { paginateGetAssetPropertyAggregates } from "./pagination/GetAssetPropertyAggregatesPaginator";
import { paginateGetAssetPropertyValueHistory } from "./pagination/GetAssetPropertyValueHistoryPaginator";
import { paginateGetInterpolatedAssetPropertyValues } from "./pagination/GetInterpolatedAssetPropertyValuesPaginator";
import { paginateGetQueryResults } from "./pagination/GetQueryResultsPaginator";
import { paginateGetSearchResults } from "./pagination/GetSearchResultsPaginator";
import { paginateListAccessPolicies } from "./pagination/ListAccessPoliciesPaginator";
import { paginateListActions } from "./pagination/ListActionsPaginator";
import { paginateListApplications } from "./pagination/ListApplicationsPaginator";
import { paginateListAssetModelCompositeModels } from "./pagination/ListAssetModelCompositeModelsPaginator";
import { paginateListAssetModelProperties } from "./pagination/ListAssetModelPropertiesPaginator";
import { paginateListAssetModels } from "./pagination/ListAssetModelsPaginator";
import { paginateListAssetProperties } from "./pagination/ListAssetPropertiesPaginator";
import { paginateListAssetRelationships } from "./pagination/ListAssetRelationshipsPaginator";
import { paginateListAssets } from "./pagination/ListAssetsPaginator";
import { paginateListAssociatedAssets } from "./pagination/ListAssociatedAssetsPaginator";
import { paginateListBulkImportJobs } from "./pagination/ListBulkImportJobsPaginator";
import { paginateListCompositionRelationships } from "./pagination/ListCompositionRelationshipsPaginator";
import {
  paginateListComputationModelDataBindingUsages,
} from "./pagination/ListComputationModelDataBindingUsagesPaginator";
import {
  paginateListComputationModelResolveToResources,
} from "./pagination/ListComputationModelResolveToResourcesPaginator";
import { paginateListComputationModels } from "./pagination/ListComputationModelsPaginator";
import { paginateListDashboards } from "./pagination/ListDashboardsPaginator";
import { paginateListDatasetDataSegmentRelationships } from "./pagination/ListDatasetDataSegmentRelationshipsPaginator";
import { paginateListDatasetDataSegments } from "./pagination/ListDatasetDataSegmentsPaginator";
import { paginateListDatasetExportJobs } from "./pagination/ListDatasetExportJobsPaginator";
import { paginateListDatasets } from "./pagination/ListDatasetsPaginator";
import { paginateListEnrichmentJobs } from "./pagination/ListEnrichmentJobsPaginator";
import { paginateListExecutions } from "./pagination/ListExecutionsPaginator";
import { paginateListGateways } from "./pagination/ListGatewaysPaginator";
import { paginateListInterfaceRelationships } from "./pagination/ListInterfaceRelationshipsPaginator";
import { paginateListPipelineExecutions } from "./pagination/ListPipelineExecutionsPaginator";
import { paginateListPipelines } from "./pagination/ListPipelinesPaginator";
import { paginateListPortals } from "./pagination/ListPortalsPaginator";
import { paginateListProjectAssets } from "./pagination/ListProjectAssetsPaginator";
import { paginateListProjects } from "./pagination/ListProjectsPaginator";
import { paginateListQueries } from "./pagination/ListQueriesPaginator";
import { paginateListSearches } from "./pagination/ListSearchesPaginator";
import { paginateListTasks } from "./pagination/ListTasksPaginator";
import { paginateListTimeSeries } from "./pagination/ListTimeSeriesPaginator";
import { paginateListWorkspaces } from "./pagination/ListWorkspacesPaginator";
import { waitUntilAssetActive } from "./waiters/waitForAssetActive";
import { waitUntilAssetModelActive } from "./waiters/waitForAssetModelActive";
import { waitUntilAssetModelNotExists } from "./waiters/waitForAssetModelNotExists";
import { waitUntilAssetNotExists } from "./waiters/waitForAssetNotExists";
import { waitUntilPortalActive } from "./waiters/waitForPortalActive";
import { waitUntilPortalNotExists } from "./waiters/waitForPortalNotExists";

const commands = {
  AssociateAssetsCommand,
  AssociateTimeSeriesToAssetPropertyCommand,
  BatchAssociateDataSegmentsToDatasetCommand,
  BatchAssociateProjectAssetsCommand,
  BatchDeleteDatasetDataSegmentsCommand,
  BatchDisassociateDataSegmentsFromDatasetCommand,
  BatchDisassociateProjectAssetsCommand,
  BatchGetAssetPropertyAggregatesCommand,
  BatchGetAssetPropertyValueCommand,
  BatchGetAssetPropertyValueHistoryCommand,
  BatchPutAssetPropertyValueCommand,
  CancelEnrichmentJobCommand,
  CancelPipelineExecutionCommand,
  CancelQueryCommand,
  CreateAccessPolicyCommand,
  CreateApplicationCommand,
  CreateAssetCommand,
  CreateAssetModelCommand,
  CreateAssetModelCompositeModelCommand,
  CreateBulkImportJobCommand,
  CreateComputationModelCommand,
  CreateDashboardCommand,
  CreateDatasetCommand,
  CreateDatasetExportJobCommand,
  CreateEnrichmentJobCommand,
  CreateGatewayCommand,
  CreatePipelineCommand,
  CreatePortalCommand,
  CreateProjectCommand,
  CreateTaskCommand,
  CreateWorkspaceCommand,
  DeleteAccessPolicyCommand,
  DeleteApplicationCommand,
  DeleteAssetCommand,
  DeleteAssetModelCommand,
  DeleteAssetModelCompositeModelCommand,
  DeleteAssetModelInterfaceRelationshipCommand,
  DeleteComputationModelCommand,
  DeleteDashboardCommand,
  DeleteDatasetCommand,
  DeleteGatewayCommand,
  DeletePipelineCommand,
  DeletePipelineExecutionArtifactsCommand,
  DeletePortalCommand,
  DeleteProjectCommand,
  DeleteTaskCommand,
  DeleteTimeSeriesCommand,
  DeleteWorkspaceCommand,
  DescribeAccessPolicyCommand,
  DescribeActionCommand,
  DescribeApplicationCommand,
  DescribeAssetCommand,
  DescribeAssetCompositeModelCommand,
  DescribeAssetModelCommand,
  DescribeAssetModelCompositeModelCommand,
  DescribeAssetModelInterfaceRelationshipCommand,
  DescribeAssetPropertyCommand,
  DescribeBulkImportJobCommand,
  DescribeComputationModelCommand,
  DescribeComputationModelExecutionSummaryCommand,
  DescribeDashboardCommand,
  DescribeDatasetCommand,
  DescribeDatasetExportJobCommand,
  DescribeDefaultEncryptionConfigurationCommand,
  DescribeEnrichmentJobCommand,
  DescribeExecutionCommand,
  DescribeGatewayCommand,
  DescribeGatewayCapabilityConfigurationCommand,
  DescribeLoggingOptionsCommand,
  DescribePipelineCommand,
  DescribePipelineExecutionCommand,
  DescribePortalCommand,
  DescribeProjectCommand,
  DescribeQueryCommand,
  DescribeSearchCommand,
  DescribeStorageConfigurationCommand,
  DescribeTaskCommand,
  DescribeTimeSeriesCommand,
  DescribeWorkspaceCommand,
  DisassociateAssetsCommand,
  DisassociateTimeSeriesFromAssetPropertyCommand,
  ExecuteActionCommand,
  ExecuteQueryCommand,
  GetAssetPropertyAggregatesCommand,
  GetAssetPropertyValueCommand,
  GetAssetPropertyValueHistoryCommand,
  GetCaptureDataCommand,
  GetInterpolatedAssetPropertyValuesCommand,
  GetQueryResultsCommand,
  GetSearchResultsCommand,
  InvokeAssistantCommand,
  ListAccessPoliciesCommand,
  ListActionsCommand,
  ListApplicationsCommand,
  ListAssetModelCompositeModelsCommand,
  ListAssetModelPropertiesCommand,
  ListAssetModelsCommand,
  ListAssetPropertiesCommand,
  ListAssetRelationshipsCommand,
  ListAssetsCommand,
  ListAssociatedAssetsCommand,
  ListBulkImportJobsCommand,
  ListCompositionRelationshipsCommand,
  ListComputationModelDataBindingUsagesCommand,
  ListComputationModelResolveToResourcesCommand,
  ListComputationModelsCommand,
  ListDashboardsCommand,
  ListDatasetDataSegmentRelationshipsCommand,
  ListDatasetDataSegmentsCommand,
  ListDatasetExportJobsCommand,
  ListDatasetsCommand,
  ListEnrichmentJobsCommand,
  ListExecutionsCommand,
  ListGatewaysCommand,
  ListInterfaceRelationshipsCommand,
  ListPipelineExecutionsCommand,
  ListPipelinesCommand,
  ListPortalsCommand,
  ListProjectAssetsCommand,
  ListProjectsCommand,
  ListQueriesCommand,
  ListSearchesCommand,
  ListTagsForResourceCommand,
  ListTasksCommand,
  ListTimeSeriesCommand,
  ListWorkspacesCommand,
  PutAssetModelInterfaceRelationshipCommand,
  PutDefaultEncryptionConfigurationCommand,
  PutLoggingOptionsCommand,
  PutStorageConfigurationCommand,
  RedrivePipelineExecutionCommand,
  StartPipelineExecutionCommand,
  StartQueryCommand,
  StartSearchCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAccessPolicyCommand,
  UpdateAssetCommand,
  UpdateAssetModelCommand,
  UpdateAssetModelCompositeModelCommand,
  UpdateAssetPropertyCommand,
  UpdateComputationModelCommand,
  UpdateDashboardCommand,
  UpdateDatasetCommand,
  UpdateGatewayCommand,
  UpdateGatewayCapabilityConfigurationCommand,
  UpdatePipelineCommand,
  UpdatePortalCommand,
  UpdateProjectCommand,
  UpdateTaskCommand,
  UpdateWorkspaceCommand,
};
const paginators = {
  paginateBatchGetAssetPropertyAggregates,
  paginateBatchGetAssetPropertyValue,
  paginateBatchGetAssetPropertyValueHistory,
  paginateDescribePipelineExecution,
  paginateExecuteQuery,
  paginateGetAssetPropertyAggregates,
  paginateGetAssetPropertyValueHistory,
  paginateGetInterpolatedAssetPropertyValues,
  paginateGetQueryResults,
  paginateGetSearchResults,
  paginateListAccessPolicies,
  paginateListActions,
  paginateListApplications,
  paginateListAssetModelCompositeModels,
  paginateListAssetModelProperties,
  paginateListAssetModels,
  paginateListAssetProperties,
  paginateListAssetRelationships,
  paginateListAssets,
  paginateListAssociatedAssets,
  paginateListBulkImportJobs,
  paginateListCompositionRelationships,
  paginateListComputationModelDataBindingUsages,
  paginateListComputationModelResolveToResources,
  paginateListComputationModels,
  paginateListDashboards,
  paginateListDatasetDataSegmentRelationships,
  paginateListDatasetDataSegments,
  paginateListDatasetExportJobs,
  paginateListDatasets,
  paginateListEnrichmentJobs,
  paginateListExecutions,
  paginateListGateways,
  paginateListInterfaceRelationships,
  paginateListPipelineExecutions,
  paginateListPipelines,
  paginateListPortals,
  paginateListProjectAssets,
  paginateListProjects,
  paginateListQueries,
  paginateListSearches,
  paginateListTasks,
  paginateListTimeSeries,
  paginateListWorkspaces,
};
const waiters = {
  waitUntilAssetActive,
  waitUntilAssetNotExists,
  waitUntilAssetModelActive,
  waitUntilAssetModelNotExists,
  waitUntilPortalActive,
  waitUntilPortalNotExists,
};

/**
 * @public
 */
export interface IoTSiteWiseRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface IoTSiteWise {
  /**
   * @see {@link AssociateAssetsCommand}
   */
  associateAssets(
    args: AssociateAssetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<AssociateAssetsCommandOutput>;
  associateAssets(
    args: AssociateAssetsCommandInput,
    cb: (err: any, data?: AssociateAssetsCommandOutput) => void
  ): void;
  associateAssets(
    args: AssociateAssetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: AssociateAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTimeSeriesToAssetPropertyCommand}
   */
  associateTimeSeriesToAssetProperty(
    args: AssociateTimeSeriesToAssetPropertyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<AssociateTimeSeriesToAssetPropertyCommandOutput>;
  associateTimeSeriesToAssetProperty(
    args: AssociateTimeSeriesToAssetPropertyCommandInput,
    cb: (err: any, data?: AssociateTimeSeriesToAssetPropertyCommandOutput) => void
  ): void;
  associateTimeSeriesToAssetProperty(
    args: AssociateTimeSeriesToAssetPropertyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: AssociateTimeSeriesToAssetPropertyCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchAssociateDataSegmentsToDatasetCommand}
   */
  batchAssociateDataSegmentsToDataset(
    args: BatchAssociateDataSegmentsToDatasetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchAssociateDataSegmentsToDatasetCommandOutput>;
  batchAssociateDataSegmentsToDataset(
    args: BatchAssociateDataSegmentsToDatasetCommandInput,
    cb: (err: any, data?: BatchAssociateDataSegmentsToDatasetCommandOutput) => void
  ): void;
  batchAssociateDataSegmentsToDataset(
    args: BatchAssociateDataSegmentsToDatasetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchAssociateDataSegmentsToDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchAssociateProjectAssetsCommand}
   */
  batchAssociateProjectAssets(
    args: BatchAssociateProjectAssetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchAssociateProjectAssetsCommandOutput>;
  batchAssociateProjectAssets(
    args: BatchAssociateProjectAssetsCommandInput,
    cb: (err: any, data?: BatchAssociateProjectAssetsCommandOutput) => void
  ): void;
  batchAssociateProjectAssets(
    args: BatchAssociateProjectAssetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchAssociateProjectAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeleteDatasetDataSegmentsCommand}
   */
  batchDeleteDatasetDataSegments(
    args: BatchDeleteDatasetDataSegmentsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchDeleteDatasetDataSegmentsCommandOutput>;
  batchDeleteDatasetDataSegments(
    args: BatchDeleteDatasetDataSegmentsCommandInput,
    cb: (err: any, data?: BatchDeleteDatasetDataSegmentsCommandOutput) => void
  ): void;
  batchDeleteDatasetDataSegments(
    args: BatchDeleteDatasetDataSegmentsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchDeleteDatasetDataSegmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDisassociateDataSegmentsFromDatasetCommand}
   */
  batchDisassociateDataSegmentsFromDataset(
    args: BatchDisassociateDataSegmentsFromDatasetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchDisassociateDataSegmentsFromDatasetCommandOutput>;
  batchDisassociateDataSegmentsFromDataset(
    args: BatchDisassociateDataSegmentsFromDatasetCommandInput,
    cb: (err: any, data?: BatchDisassociateDataSegmentsFromDatasetCommandOutput) => void
  ): void;
  batchDisassociateDataSegmentsFromDataset(
    args: BatchDisassociateDataSegmentsFromDatasetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchDisassociateDataSegmentsFromDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDisassociateProjectAssetsCommand}
   */
  batchDisassociateProjectAssets(
    args: BatchDisassociateProjectAssetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchDisassociateProjectAssetsCommandOutput>;
  batchDisassociateProjectAssets(
    args: BatchDisassociateProjectAssetsCommandInput,
    cb: (err: any, data?: BatchDisassociateProjectAssetsCommandOutput) => void
  ): void;
  batchDisassociateProjectAssets(
    args: BatchDisassociateProjectAssetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchDisassociateProjectAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAssetPropertyAggregatesCommand}
   */
  batchGetAssetPropertyAggregates(
    args: BatchGetAssetPropertyAggregatesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchGetAssetPropertyAggregatesCommandOutput>;
  batchGetAssetPropertyAggregates(
    args: BatchGetAssetPropertyAggregatesCommandInput,
    cb: (err: any, data?: BatchGetAssetPropertyAggregatesCommandOutput) => void
  ): void;
  batchGetAssetPropertyAggregates(
    args: BatchGetAssetPropertyAggregatesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchGetAssetPropertyAggregatesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAssetPropertyValueCommand}
   */
  batchGetAssetPropertyValue(
    args: BatchGetAssetPropertyValueCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchGetAssetPropertyValueCommandOutput>;
  batchGetAssetPropertyValue(
    args: BatchGetAssetPropertyValueCommandInput,
    cb: (err: any, data?: BatchGetAssetPropertyValueCommandOutput) => void
  ): void;
  batchGetAssetPropertyValue(
    args: BatchGetAssetPropertyValueCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchGetAssetPropertyValueCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAssetPropertyValueHistoryCommand}
   */
  batchGetAssetPropertyValueHistory(
    args: BatchGetAssetPropertyValueHistoryCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchGetAssetPropertyValueHistoryCommandOutput>;
  batchGetAssetPropertyValueHistory(
    args: BatchGetAssetPropertyValueHistoryCommandInput,
    cb: (err: any, data?: BatchGetAssetPropertyValueHistoryCommandOutput) => void
  ): void;
  batchGetAssetPropertyValueHistory(
    args: BatchGetAssetPropertyValueHistoryCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchGetAssetPropertyValueHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchPutAssetPropertyValueCommand}
   */
  batchPutAssetPropertyValue(
    args: BatchPutAssetPropertyValueCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<BatchPutAssetPropertyValueCommandOutput>;
  batchPutAssetPropertyValue(
    args: BatchPutAssetPropertyValueCommandInput,
    cb: (err: any, data?: BatchPutAssetPropertyValueCommandOutput) => void
  ): void;
  batchPutAssetPropertyValue(
    args: BatchPutAssetPropertyValueCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: BatchPutAssetPropertyValueCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelEnrichmentJobCommand}
   */
  cancelEnrichmentJob(
    args: CancelEnrichmentJobCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CancelEnrichmentJobCommandOutput>;
  cancelEnrichmentJob(
    args: CancelEnrichmentJobCommandInput,
    cb: (err: any, data?: CancelEnrichmentJobCommandOutput) => void
  ): void;
  cancelEnrichmentJob(
    args: CancelEnrichmentJobCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CancelEnrichmentJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelPipelineExecutionCommand}
   */
  cancelPipelineExecution(
    args: CancelPipelineExecutionCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CancelPipelineExecutionCommandOutput>;
  cancelPipelineExecution(
    args: CancelPipelineExecutionCommandInput,
    cb: (err: any, data?: CancelPipelineExecutionCommandOutput) => void
  ): void;
  cancelPipelineExecution(
    args: CancelPipelineExecutionCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CancelPipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelQueryCommand}
   */
  cancelQuery(
    args: CancelQueryCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CancelQueryCommandOutput>;
  cancelQuery(
    args: CancelQueryCommandInput,
    cb: (err: any, data?: CancelQueryCommandOutput) => void
  ): void;
  cancelQuery(
    args: CancelQueryCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CancelQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccessPolicyCommand}
   */
  createAccessPolicy(
    args: CreateAccessPolicyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateAccessPolicyCommandOutput>;
  createAccessPolicy(
    args: CreateAccessPolicyCommandInput,
    cb: (err: any, data?: CreateAccessPolicyCommandOutput) => void
  ): void;
  createAccessPolicy(
    args: CreateAccessPolicyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateAccessPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApplicationCommand}
   */
  createApplication(
    args: CreateApplicationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateApplicationCommandOutput>;
  createApplication(
    args: CreateApplicationCommandInput,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;
  createApplication(
    args: CreateApplicationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssetCommand}
   */
  createAsset(
    args: CreateAssetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateAssetCommandOutput>;
  createAsset(
    args: CreateAssetCommandInput,
    cb: (err: any, data?: CreateAssetCommandOutput) => void
  ): void;
  createAsset(
    args: CreateAssetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssetModelCommand}
   */
  createAssetModel(
    args: CreateAssetModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateAssetModelCommandOutput>;
  createAssetModel(
    args: CreateAssetModelCommandInput,
    cb: (err: any, data?: CreateAssetModelCommandOutput) => void
  ): void;
  createAssetModel(
    args: CreateAssetModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateAssetModelCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssetModelCompositeModelCommand}
   */
  createAssetModelCompositeModel(
    args: CreateAssetModelCompositeModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateAssetModelCompositeModelCommandOutput>;
  createAssetModelCompositeModel(
    args: CreateAssetModelCompositeModelCommandInput,
    cb: (err: any, data?: CreateAssetModelCompositeModelCommandOutput) => void
  ): void;
  createAssetModelCompositeModel(
    args: CreateAssetModelCompositeModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateAssetModelCompositeModelCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBulkImportJobCommand}
   */
  createBulkImportJob(
    args: CreateBulkImportJobCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateBulkImportJobCommandOutput>;
  createBulkImportJob(
    args: CreateBulkImportJobCommandInput,
    cb: (err: any, data?: CreateBulkImportJobCommandOutput) => void
  ): void;
  createBulkImportJob(
    args: CreateBulkImportJobCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateBulkImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateComputationModelCommand}
   */
  createComputationModel(
    args: CreateComputationModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateComputationModelCommandOutput>;
  createComputationModel(
    args: CreateComputationModelCommandInput,
    cb: (err: any, data?: CreateComputationModelCommandOutput) => void
  ): void;
  createComputationModel(
    args: CreateComputationModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateComputationModelCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDashboardCommand}
   */
  createDashboard(
    args: CreateDashboardCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateDashboardCommandOutput>;
  createDashboard(
    args: CreateDashboardCommandInput,
    cb: (err: any, data?: CreateDashboardCommandOutput) => void
  ): void;
  createDashboard(
    args: CreateDashboardCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDatasetCommand}
   */
  createDataset(
    args: CreateDatasetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateDatasetCommandOutput>;
  createDataset(
    args: CreateDatasetCommandInput,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;
  createDataset(
    args: CreateDatasetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDatasetExportJobCommand}
   */
  createDatasetExportJob(
    args: CreateDatasetExportJobCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateDatasetExportJobCommandOutput>;
  createDatasetExportJob(
    args: CreateDatasetExportJobCommandInput,
    cb: (err: any, data?: CreateDatasetExportJobCommandOutput) => void
  ): void;
  createDatasetExportJob(
    args: CreateDatasetExportJobCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateDatasetExportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnrichmentJobCommand}
   */
  createEnrichmentJob(
    args: CreateEnrichmentJobCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateEnrichmentJobCommandOutput>;
  createEnrichmentJob(
    args: CreateEnrichmentJobCommandInput,
    cb: (err: any, data?: CreateEnrichmentJobCommandOutput) => void
  ): void;
  createEnrichmentJob(
    args: CreateEnrichmentJobCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateEnrichmentJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGatewayCommand}
   */
  createGateway(
    args: CreateGatewayCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateGatewayCommandOutput>;
  createGateway(
    args: CreateGatewayCommandInput,
    cb: (err: any, data?: CreateGatewayCommandOutput) => void
  ): void;
  createGateway(
    args: CreateGatewayCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePipelineCommand}
   */
  createPipeline(
    args: CreatePipelineCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreatePipelineCommandOutput>;
  createPipeline(
    args: CreatePipelineCommandInput,
    cb: (err: any, data?: CreatePipelineCommandOutput) => void
  ): void;
  createPipeline(
    args: CreatePipelineCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreatePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePortalCommand}
   */
  createPortal(
    args: CreatePortalCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreatePortalCommandOutput>;
  createPortal(
    args: CreatePortalCommandInput,
    cb: (err: any, data?: CreatePortalCommandOutput) => void
  ): void;
  createPortal(
    args: CreatePortalCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreatePortalCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProjectCommand}
   */
  createProject(
    args: CreateProjectCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateProjectCommandOutput>;
  createProject(
    args: CreateProjectCommandInput,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;
  createProject(
    args: CreateProjectCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTaskCommand}
   */
  createTask(
    args: CreateTaskCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateTaskCommandOutput>;
  createTask(
    args: CreateTaskCommandInput,
    cb: (err: any, data?: CreateTaskCommandOutput) => void
  ): void;
  createTask(
    args: CreateTaskCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceCommand}
   */
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<CreateWorkspaceCommandOutput>;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccessPolicyCommand}
   */
  deleteAccessPolicy(
    args: DeleteAccessPolicyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteAccessPolicyCommandOutput>;
  deleteAccessPolicy(
    args: DeleteAccessPolicyCommandInput,
    cb: (err: any, data?: DeleteAccessPolicyCommandOutput) => void
  ): void;
  deleteAccessPolicy(
    args: DeleteAccessPolicyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteAccessPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationCommand}
   */
  deleteApplication(
    args: DeleteApplicationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteApplicationCommandOutput>;
  deleteApplication(
    args: DeleteApplicationCommandInput,
    cb: (err: any, data?: DeleteApplicationCommandOutput) => void
  ): void;
  deleteApplication(
    args: DeleteApplicationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetCommand}
   */
  deleteAsset(
    args: DeleteAssetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteAssetCommandOutput>;
  deleteAsset(
    args: DeleteAssetCommandInput,
    cb: (err: any, data?: DeleteAssetCommandOutput) => void
  ): void;
  deleteAsset(
    args: DeleteAssetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetModelCommand}
   */
  deleteAssetModel(
    args: DeleteAssetModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteAssetModelCommandOutput>;
  deleteAssetModel(
    args: DeleteAssetModelCommandInput,
    cb: (err: any, data?: DeleteAssetModelCommandOutput) => void
  ): void;
  deleteAssetModel(
    args: DeleteAssetModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteAssetModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetModelCompositeModelCommand}
   */
  deleteAssetModelCompositeModel(
    args: DeleteAssetModelCompositeModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteAssetModelCompositeModelCommandOutput>;
  deleteAssetModelCompositeModel(
    args: DeleteAssetModelCompositeModelCommandInput,
    cb: (err: any, data?: DeleteAssetModelCompositeModelCommandOutput) => void
  ): void;
  deleteAssetModelCompositeModel(
    args: DeleteAssetModelCompositeModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteAssetModelCompositeModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetModelInterfaceRelationshipCommand}
   */
  deleteAssetModelInterfaceRelationship(
    args: DeleteAssetModelInterfaceRelationshipCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteAssetModelInterfaceRelationshipCommandOutput>;
  deleteAssetModelInterfaceRelationship(
    args: DeleteAssetModelInterfaceRelationshipCommandInput,
    cb: (err: any, data?: DeleteAssetModelInterfaceRelationshipCommandOutput) => void
  ): void;
  deleteAssetModelInterfaceRelationship(
    args: DeleteAssetModelInterfaceRelationshipCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteAssetModelInterfaceRelationshipCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteComputationModelCommand}
   */
  deleteComputationModel(
    args: DeleteComputationModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteComputationModelCommandOutput>;
  deleteComputationModel(
    args: DeleteComputationModelCommandInput,
    cb: (err: any, data?: DeleteComputationModelCommandOutput) => void
  ): void;
  deleteComputationModel(
    args: DeleteComputationModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteComputationModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDashboardCommand}
   */
  deleteDashboard(
    args: DeleteDashboardCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteDashboardCommandOutput>;
  deleteDashboard(
    args: DeleteDashboardCommandInput,
    cb: (err: any, data?: DeleteDashboardCommandOutput) => void
  ): void;
  deleteDashboard(
    args: DeleteDashboardCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDatasetCommand}
   */
  deleteDataset(
    args: DeleteDatasetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteDatasetCommandOutput>;
  deleteDataset(
    args: DeleteDatasetCommandInput,
    cb: (err: any, data?: DeleteDatasetCommandOutput) => void
  ): void;
  deleteDataset(
    args: DeleteDatasetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGatewayCommand}
   */
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteGatewayCommandOutput>;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePipelineCommand}
   */
  deletePipeline(
    args: DeletePipelineCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeletePipelineCommandOutput>;
  deletePipeline(
    args: DeletePipelineCommandInput,
    cb: (err: any, data?: DeletePipelineCommandOutput) => void
  ): void;
  deletePipeline(
    args: DeletePipelineCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeletePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePipelineExecutionArtifactsCommand}
   */
  deletePipelineExecutionArtifacts(
    args: DeletePipelineExecutionArtifactsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeletePipelineExecutionArtifactsCommandOutput>;
  deletePipelineExecutionArtifacts(
    args: DeletePipelineExecutionArtifactsCommandInput,
    cb: (err: any, data?: DeletePipelineExecutionArtifactsCommandOutput) => void
  ): void;
  deletePipelineExecutionArtifacts(
    args: DeletePipelineExecutionArtifactsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeletePipelineExecutionArtifactsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePortalCommand}
   */
  deletePortal(
    args: DeletePortalCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeletePortalCommandOutput>;
  deletePortal(
    args: DeletePortalCommandInput,
    cb: (err: any, data?: DeletePortalCommandOutput) => void
  ): void;
  deletePortal(
    args: DeletePortalCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeletePortalCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProjectCommand}
   */
  deleteProject(
    args: DeleteProjectCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteProjectCommandOutput>;
  deleteProject(
    args: DeleteProjectCommandInput,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;
  deleteProject(
    args: DeleteProjectCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTaskCommand}
   */
  deleteTask(
    args: DeleteTaskCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteTaskCommandOutput>;
  deleteTask(
    args: DeleteTaskCommandInput,
    cb: (err: any, data?: DeleteTaskCommandOutput) => void
  ): void;
  deleteTask(
    args: DeleteTaskCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTimeSeriesCommand}
   */
  deleteTimeSeries(): Promise<DeleteTimeSeriesCommandOutput>;
  deleteTimeSeries(
    args: DeleteTimeSeriesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteTimeSeriesCommandOutput>;
  deleteTimeSeries(
    args: DeleteTimeSeriesCommandInput,
    cb: (err: any, data?: DeleteTimeSeriesCommandOutput) => void
  ): void;
  deleteTimeSeries(
    args: DeleteTimeSeriesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteTimeSeriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceCommand}
   */
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DeleteWorkspaceCommandOutput>;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccessPolicyCommand}
   */
  describeAccessPolicy(
    args: DescribeAccessPolicyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeAccessPolicyCommandOutput>;
  describeAccessPolicy(
    args: DescribeAccessPolicyCommandInput,
    cb: (err: any, data?: DescribeAccessPolicyCommandOutput) => void
  ): void;
  describeAccessPolicy(
    args: DescribeAccessPolicyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeAccessPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeActionCommand}
   */
  describeAction(
    args: DescribeActionCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeActionCommandOutput>;
  describeAction(
    args: DescribeActionCommandInput,
    cb: (err: any, data?: DescribeActionCommandOutput) => void
  ): void;
  describeAction(
    args: DescribeActionCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationCommand}
   */
  describeApplication(
    args: DescribeApplicationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeApplicationCommandOutput>;
  describeApplication(
    args: DescribeApplicationCommandInput,
    cb: (err: any, data?: DescribeApplicationCommandOutput) => void
  ): void;
  describeApplication(
    args: DescribeApplicationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAssetCommand}
   */
  describeAsset(
    args: DescribeAssetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeAssetCommandOutput>;
  describeAsset(
    args: DescribeAssetCommandInput,
    cb: (err: any, data?: DescribeAssetCommandOutput) => void
  ): void;
  describeAsset(
    args: DescribeAssetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAssetCompositeModelCommand}
   */
  describeAssetCompositeModel(
    args: DescribeAssetCompositeModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeAssetCompositeModelCommandOutput>;
  describeAssetCompositeModel(
    args: DescribeAssetCompositeModelCommandInput,
    cb: (err: any, data?: DescribeAssetCompositeModelCommandOutput) => void
  ): void;
  describeAssetCompositeModel(
    args: DescribeAssetCompositeModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeAssetCompositeModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAssetModelCommand}
   */
  describeAssetModel(
    args: DescribeAssetModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeAssetModelCommandOutput>;
  describeAssetModel(
    args: DescribeAssetModelCommandInput,
    cb: (err: any, data?: DescribeAssetModelCommandOutput) => void
  ): void;
  describeAssetModel(
    args: DescribeAssetModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeAssetModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAssetModelCompositeModelCommand}
   */
  describeAssetModelCompositeModel(
    args: DescribeAssetModelCompositeModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeAssetModelCompositeModelCommandOutput>;
  describeAssetModelCompositeModel(
    args: DescribeAssetModelCompositeModelCommandInput,
    cb: (err: any, data?: DescribeAssetModelCompositeModelCommandOutput) => void
  ): void;
  describeAssetModelCompositeModel(
    args: DescribeAssetModelCompositeModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeAssetModelCompositeModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAssetModelInterfaceRelationshipCommand}
   */
  describeAssetModelInterfaceRelationship(
    args: DescribeAssetModelInterfaceRelationshipCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeAssetModelInterfaceRelationshipCommandOutput>;
  describeAssetModelInterfaceRelationship(
    args: DescribeAssetModelInterfaceRelationshipCommandInput,
    cb: (err: any, data?: DescribeAssetModelInterfaceRelationshipCommandOutput) => void
  ): void;
  describeAssetModelInterfaceRelationship(
    args: DescribeAssetModelInterfaceRelationshipCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeAssetModelInterfaceRelationshipCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAssetPropertyCommand}
   */
  describeAssetProperty(
    args: DescribeAssetPropertyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeAssetPropertyCommandOutput>;
  describeAssetProperty(
    args: DescribeAssetPropertyCommandInput,
    cb: (err: any, data?: DescribeAssetPropertyCommandOutput) => void
  ): void;
  describeAssetProperty(
    args: DescribeAssetPropertyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeAssetPropertyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBulkImportJobCommand}
   */
  describeBulkImportJob(
    args: DescribeBulkImportJobCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeBulkImportJobCommandOutput>;
  describeBulkImportJob(
    args: DescribeBulkImportJobCommandInput,
    cb: (err: any, data?: DescribeBulkImportJobCommandOutput) => void
  ): void;
  describeBulkImportJob(
    args: DescribeBulkImportJobCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeBulkImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeComputationModelCommand}
   */
  describeComputationModel(
    args: DescribeComputationModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeComputationModelCommandOutput>;
  describeComputationModel(
    args: DescribeComputationModelCommandInput,
    cb: (err: any, data?: DescribeComputationModelCommandOutput) => void
  ): void;
  describeComputationModel(
    args: DescribeComputationModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeComputationModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeComputationModelExecutionSummaryCommand}
   */
  describeComputationModelExecutionSummary(
    args: DescribeComputationModelExecutionSummaryCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeComputationModelExecutionSummaryCommandOutput>;
  describeComputationModelExecutionSummary(
    args: DescribeComputationModelExecutionSummaryCommandInput,
    cb: (err: any, data?: DescribeComputationModelExecutionSummaryCommandOutput) => void
  ): void;
  describeComputationModelExecutionSummary(
    args: DescribeComputationModelExecutionSummaryCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeComputationModelExecutionSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDashboardCommand}
   */
  describeDashboard(
    args: DescribeDashboardCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeDashboardCommandOutput>;
  describeDashboard(
    args: DescribeDashboardCommandInput,
    cb: (err: any, data?: DescribeDashboardCommandOutput) => void
  ): void;
  describeDashboard(
    args: DescribeDashboardCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDatasetCommand}
   */
  describeDataset(
    args: DescribeDatasetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeDatasetCommandOutput>;
  describeDataset(
    args: DescribeDatasetCommandInput,
    cb: (err: any, data?: DescribeDatasetCommandOutput) => void
  ): void;
  describeDataset(
    args: DescribeDatasetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDatasetExportJobCommand}
   */
  describeDatasetExportJob(
    args: DescribeDatasetExportJobCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeDatasetExportJobCommandOutput>;
  describeDatasetExportJob(
    args: DescribeDatasetExportJobCommandInput,
    cb: (err: any, data?: DescribeDatasetExportJobCommandOutput) => void
  ): void;
  describeDatasetExportJob(
    args: DescribeDatasetExportJobCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeDatasetExportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDefaultEncryptionConfigurationCommand}
   */
  describeDefaultEncryptionConfiguration(): Promise<DescribeDefaultEncryptionConfigurationCommandOutput>;
  describeDefaultEncryptionConfiguration(
    args: DescribeDefaultEncryptionConfigurationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeDefaultEncryptionConfigurationCommandOutput>;
  describeDefaultEncryptionConfiguration(
    args: DescribeDefaultEncryptionConfigurationCommandInput,
    cb: (err: any, data?: DescribeDefaultEncryptionConfigurationCommandOutput) => void
  ): void;
  describeDefaultEncryptionConfiguration(
    args: DescribeDefaultEncryptionConfigurationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeDefaultEncryptionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEnrichmentJobCommand}
   */
  describeEnrichmentJob(
    args: DescribeEnrichmentJobCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeEnrichmentJobCommandOutput>;
  describeEnrichmentJob(
    args: DescribeEnrichmentJobCommandInput,
    cb: (err: any, data?: DescribeEnrichmentJobCommandOutput) => void
  ): void;
  describeEnrichmentJob(
    args: DescribeEnrichmentJobCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeEnrichmentJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeExecutionCommand}
   */
  describeExecution(
    args: DescribeExecutionCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeExecutionCommandOutput>;
  describeExecution(
    args: DescribeExecutionCommandInput,
    cb: (err: any, data?: DescribeExecutionCommandOutput) => void
  ): void;
  describeExecution(
    args: DescribeExecutionCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGatewayCommand}
   */
  describeGateway(
    args: DescribeGatewayCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeGatewayCommandOutput>;
  describeGateway(
    args: DescribeGatewayCommandInput,
    cb: (err: any, data?: DescribeGatewayCommandOutput) => void
  ): void;
  describeGateway(
    args: DescribeGatewayCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGatewayCapabilityConfigurationCommand}
   */
  describeGatewayCapabilityConfiguration(
    args: DescribeGatewayCapabilityConfigurationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeGatewayCapabilityConfigurationCommandOutput>;
  describeGatewayCapabilityConfiguration(
    args: DescribeGatewayCapabilityConfigurationCommandInput,
    cb: (err: any, data?: DescribeGatewayCapabilityConfigurationCommandOutput) => void
  ): void;
  describeGatewayCapabilityConfiguration(
    args: DescribeGatewayCapabilityConfigurationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeGatewayCapabilityConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLoggingOptionsCommand}
   */
  describeLoggingOptions(): Promise<DescribeLoggingOptionsCommandOutput>;
  describeLoggingOptions(
    args: DescribeLoggingOptionsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeLoggingOptionsCommandOutput>;
  describeLoggingOptions(
    args: DescribeLoggingOptionsCommandInput,
    cb: (err: any, data?: DescribeLoggingOptionsCommandOutput) => void
  ): void;
  describeLoggingOptions(
    args: DescribeLoggingOptionsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeLoggingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePipelineCommand}
   */
  describePipeline(
    args: DescribePipelineCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribePipelineCommandOutput>;
  describePipeline(
    args: DescribePipelineCommandInput,
    cb: (err: any, data?: DescribePipelineCommandOutput) => void
  ): void;
  describePipeline(
    args: DescribePipelineCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePipelineExecutionCommand}
   */
  describePipelineExecution(
    args: DescribePipelineExecutionCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribePipelineExecutionCommandOutput>;
  describePipelineExecution(
    args: DescribePipelineExecutionCommandInput,
    cb: (err: any, data?: DescribePipelineExecutionCommandOutput) => void
  ): void;
  describePipelineExecution(
    args: DescribePipelineExecutionCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribePipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePortalCommand}
   */
  describePortal(
    args: DescribePortalCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribePortalCommandOutput>;
  describePortal(
    args: DescribePortalCommandInput,
    cb: (err: any, data?: DescribePortalCommandOutput) => void
  ): void;
  describePortal(
    args: DescribePortalCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribePortalCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProjectCommand}
   */
  describeProject(
    args: DescribeProjectCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeProjectCommandOutput>;
  describeProject(
    args: DescribeProjectCommandInput,
    cb: (err: any, data?: DescribeProjectCommandOutput) => void
  ): void;
  describeProject(
    args: DescribeProjectCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeQueryCommand}
   */
  describeQuery(
    args: DescribeQueryCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeQueryCommandOutput>;
  describeQuery(
    args: DescribeQueryCommandInput,
    cb: (err: any, data?: DescribeQueryCommandOutput) => void
  ): void;
  describeQuery(
    args: DescribeQueryCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSearchCommand}
   */
  describeSearch(
    args: DescribeSearchCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeSearchCommandOutput>;
  describeSearch(
    args: DescribeSearchCommandInput,
    cb: (err: any, data?: DescribeSearchCommandOutput) => void
  ): void;
  describeSearch(
    args: DescribeSearchCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeSearchCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStorageConfigurationCommand}
   */
  describeStorageConfiguration(): Promise<DescribeStorageConfigurationCommandOutput>;
  describeStorageConfiguration(
    args: DescribeStorageConfigurationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeStorageConfigurationCommandOutput>;
  describeStorageConfiguration(
    args: DescribeStorageConfigurationCommandInput,
    cb: (err: any, data?: DescribeStorageConfigurationCommandOutput) => void
  ): void;
  describeStorageConfiguration(
    args: DescribeStorageConfigurationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeStorageConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTaskCommand}
   */
  describeTask(
    args: DescribeTaskCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeTaskCommandOutput>;
  describeTask(
    args: DescribeTaskCommandInput,
    cb: (err: any, data?: DescribeTaskCommandOutput) => void
  ): void;
  describeTask(
    args: DescribeTaskCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTimeSeriesCommand}
   */
  describeTimeSeries(): Promise<DescribeTimeSeriesCommandOutput>;
  describeTimeSeries(
    args: DescribeTimeSeriesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeTimeSeriesCommandOutput>;
  describeTimeSeries(
    args: DescribeTimeSeriesCommandInput,
    cb: (err: any, data?: DescribeTimeSeriesCommandOutput) => void
  ): void;
  describeTimeSeries(
    args: DescribeTimeSeriesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeTimeSeriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceCommand}
   */
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DescribeWorkspaceCommandOutput>;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateAssetsCommand}
   */
  disassociateAssets(
    args: DisassociateAssetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DisassociateAssetsCommandOutput>;
  disassociateAssets(
    args: DisassociateAssetsCommandInput,
    cb: (err: any, data?: DisassociateAssetsCommandOutput) => void
  ): void;
  disassociateAssets(
    args: DisassociateAssetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DisassociateAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTimeSeriesFromAssetPropertyCommand}
   */
  disassociateTimeSeriesFromAssetProperty(
    args: DisassociateTimeSeriesFromAssetPropertyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<DisassociateTimeSeriesFromAssetPropertyCommandOutput>;
  disassociateTimeSeriesFromAssetProperty(
    args: DisassociateTimeSeriesFromAssetPropertyCommandInput,
    cb: (err: any, data?: DisassociateTimeSeriesFromAssetPropertyCommandOutput) => void
  ): void;
  disassociateTimeSeriesFromAssetProperty(
    args: DisassociateTimeSeriesFromAssetPropertyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: DisassociateTimeSeriesFromAssetPropertyCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteActionCommand}
   */
  executeAction(
    args: ExecuteActionCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ExecuteActionCommandOutput>;
  executeAction(
    args: ExecuteActionCommandInput,
    cb: (err: any, data?: ExecuteActionCommandOutput) => void
  ): void;
  executeAction(
    args: ExecuteActionCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ExecuteActionCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteQueryCommand}
   */
  executeQuery(
    args: ExecuteQueryCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ExecuteQueryCommandOutput>;
  executeQuery(
    args: ExecuteQueryCommandInput,
    cb: (err: any, data?: ExecuteQueryCommandOutput) => void
  ): void;
  executeQuery(
    args: ExecuteQueryCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ExecuteQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssetPropertyAggregatesCommand}
   */
  getAssetPropertyAggregates(
    args: GetAssetPropertyAggregatesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<GetAssetPropertyAggregatesCommandOutput>;
  getAssetPropertyAggregates(
    args: GetAssetPropertyAggregatesCommandInput,
    cb: (err: any, data?: GetAssetPropertyAggregatesCommandOutput) => void
  ): void;
  getAssetPropertyAggregates(
    args: GetAssetPropertyAggregatesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: GetAssetPropertyAggregatesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssetPropertyValueCommand}
   */
  getAssetPropertyValue(): Promise<GetAssetPropertyValueCommandOutput>;
  getAssetPropertyValue(
    args: GetAssetPropertyValueCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<GetAssetPropertyValueCommandOutput>;
  getAssetPropertyValue(
    args: GetAssetPropertyValueCommandInput,
    cb: (err: any, data?: GetAssetPropertyValueCommandOutput) => void
  ): void;
  getAssetPropertyValue(
    args: GetAssetPropertyValueCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: GetAssetPropertyValueCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssetPropertyValueHistoryCommand}
   */
  getAssetPropertyValueHistory(): Promise<GetAssetPropertyValueHistoryCommandOutput>;
  getAssetPropertyValueHistory(
    args: GetAssetPropertyValueHistoryCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<GetAssetPropertyValueHistoryCommandOutput>;
  getAssetPropertyValueHistory(
    args: GetAssetPropertyValueHistoryCommandInput,
    cb: (err: any, data?: GetAssetPropertyValueHistoryCommandOutput) => void
  ): void;
  getAssetPropertyValueHistory(
    args: GetAssetPropertyValueHistoryCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: GetAssetPropertyValueHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCaptureDataCommand}
   */
  getCaptureData(
    args: GetCaptureDataCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<GetCaptureDataCommandOutput>;
  getCaptureData(
    args: GetCaptureDataCommandInput,
    cb: (err: any, data?: GetCaptureDataCommandOutput) => void
  ): void;
  getCaptureData(
    args: GetCaptureDataCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: GetCaptureDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInterpolatedAssetPropertyValuesCommand}
   */
  getInterpolatedAssetPropertyValues(
    args: GetInterpolatedAssetPropertyValuesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<GetInterpolatedAssetPropertyValuesCommandOutput>;
  getInterpolatedAssetPropertyValues(
    args: GetInterpolatedAssetPropertyValuesCommandInput,
    cb: (err: any, data?: GetInterpolatedAssetPropertyValuesCommandOutput) => void
  ): void;
  getInterpolatedAssetPropertyValues(
    args: GetInterpolatedAssetPropertyValuesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: GetInterpolatedAssetPropertyValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQueryResultsCommand}
   */
  getQueryResults(
    args: GetQueryResultsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<GetQueryResultsCommandOutput>;
  getQueryResults(
    args: GetQueryResultsCommandInput,
    cb: (err: any, data?: GetQueryResultsCommandOutput) => void
  ): void;
  getQueryResults(
    args: GetQueryResultsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: GetQueryResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSearchResultsCommand}
   */
  getSearchResults(
    args: GetSearchResultsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<GetSearchResultsCommandOutput>;
  getSearchResults(
    args: GetSearchResultsCommandInput,
    cb: (err: any, data?: GetSearchResultsCommandOutput) => void
  ): void;
  getSearchResults(
    args: GetSearchResultsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: GetSearchResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeAssistantCommand}
   */
  invokeAssistant(
    args: InvokeAssistantCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<InvokeAssistantCommandOutput>;
  invokeAssistant(
    args: InvokeAssistantCommandInput,
    cb: (err: any, data?: InvokeAssistantCommandOutput) => void
  ): void;
  invokeAssistant(
    args: InvokeAssistantCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: InvokeAssistantCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessPoliciesCommand}
   */
  listAccessPolicies(): Promise<ListAccessPoliciesCommandOutput>;
  listAccessPolicies(
    args: ListAccessPoliciesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAccessPoliciesCommandOutput>;
  listAccessPolicies(
    args: ListAccessPoliciesCommandInput,
    cb: (err: any, data?: ListAccessPoliciesCommandOutput) => void
  ): void;
  listAccessPolicies(
    args: ListAccessPoliciesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAccessPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListActionsCommand}
   */
  listActions(
    args: ListActionsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListActionsCommandOutput>;
  listActions(
    args: ListActionsCommandInput,
    cb: (err: any, data?: ListActionsCommandOutput) => void
  ): void;
  listActions(
    args: ListActionsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationsCommand}
   */
  listApplications(): Promise<ListApplicationsCommandOutput>;
  listApplications(
    args: ListApplicationsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListApplicationsCommandOutput>;
  listApplications(
    args: ListApplicationsCommandInput,
    cb: (err: any, data?: ListApplicationsCommandOutput) => void
  ): void;
  listApplications(
    args: ListApplicationsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListApplicationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetModelCompositeModelsCommand}
   */
  listAssetModelCompositeModels(
    args: ListAssetModelCompositeModelsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAssetModelCompositeModelsCommandOutput>;
  listAssetModelCompositeModels(
    args: ListAssetModelCompositeModelsCommandInput,
    cb: (err: any, data?: ListAssetModelCompositeModelsCommandOutput) => void
  ): void;
  listAssetModelCompositeModels(
    args: ListAssetModelCompositeModelsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAssetModelCompositeModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetModelPropertiesCommand}
   */
  listAssetModelProperties(
    args: ListAssetModelPropertiesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAssetModelPropertiesCommandOutput>;
  listAssetModelProperties(
    args: ListAssetModelPropertiesCommandInput,
    cb: (err: any, data?: ListAssetModelPropertiesCommandOutput) => void
  ): void;
  listAssetModelProperties(
    args: ListAssetModelPropertiesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAssetModelPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetModelsCommand}
   */
  listAssetModels(): Promise<ListAssetModelsCommandOutput>;
  listAssetModels(
    args: ListAssetModelsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAssetModelsCommandOutput>;
  listAssetModels(
    args: ListAssetModelsCommandInput,
    cb: (err: any, data?: ListAssetModelsCommandOutput) => void
  ): void;
  listAssetModels(
    args: ListAssetModelsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAssetModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetPropertiesCommand}
   */
  listAssetProperties(
    args: ListAssetPropertiesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAssetPropertiesCommandOutput>;
  listAssetProperties(
    args: ListAssetPropertiesCommandInput,
    cb: (err: any, data?: ListAssetPropertiesCommandOutput) => void
  ): void;
  listAssetProperties(
    args: ListAssetPropertiesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAssetPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetRelationshipsCommand}
   */
  listAssetRelationships(
    args: ListAssetRelationshipsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAssetRelationshipsCommandOutput>;
  listAssetRelationships(
    args: ListAssetRelationshipsCommandInput,
    cb: (err: any, data?: ListAssetRelationshipsCommandOutput) => void
  ): void;
  listAssetRelationships(
    args: ListAssetRelationshipsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAssetRelationshipsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssetsCommand}
   */
  listAssets(): Promise<ListAssetsCommandOutput>;
  listAssets(
    args: ListAssetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAssetsCommandOutput>;
  listAssets(
    args: ListAssetsCommandInput,
    cb: (err: any, data?: ListAssetsCommandOutput) => void
  ): void;
  listAssets(
    args: ListAssetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedAssetsCommand}
   */
  listAssociatedAssets(
    args: ListAssociatedAssetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListAssociatedAssetsCommandOutput>;
  listAssociatedAssets(
    args: ListAssociatedAssetsCommandInput,
    cb: (err: any, data?: ListAssociatedAssetsCommandOutput) => void
  ): void;
  listAssociatedAssets(
    args: ListAssociatedAssetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListAssociatedAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBulkImportJobsCommand}
   */
  listBulkImportJobs(): Promise<ListBulkImportJobsCommandOutput>;
  listBulkImportJobs(
    args: ListBulkImportJobsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListBulkImportJobsCommandOutput>;
  listBulkImportJobs(
    args: ListBulkImportJobsCommandInput,
    cb: (err: any, data?: ListBulkImportJobsCommandOutput) => void
  ): void;
  listBulkImportJobs(
    args: ListBulkImportJobsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListBulkImportJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCompositionRelationshipsCommand}
   */
  listCompositionRelationships(
    args: ListCompositionRelationshipsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListCompositionRelationshipsCommandOutput>;
  listCompositionRelationships(
    args: ListCompositionRelationshipsCommandInput,
    cb: (err: any, data?: ListCompositionRelationshipsCommandOutput) => void
  ): void;
  listCompositionRelationships(
    args: ListCompositionRelationshipsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListCompositionRelationshipsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComputationModelDataBindingUsagesCommand}
   */
  listComputationModelDataBindingUsages(
    args: ListComputationModelDataBindingUsagesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListComputationModelDataBindingUsagesCommandOutput>;
  listComputationModelDataBindingUsages(
    args: ListComputationModelDataBindingUsagesCommandInput,
    cb: (err: any, data?: ListComputationModelDataBindingUsagesCommandOutput) => void
  ): void;
  listComputationModelDataBindingUsages(
    args: ListComputationModelDataBindingUsagesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListComputationModelDataBindingUsagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComputationModelResolveToResourcesCommand}
   */
  listComputationModelResolveToResources(
    args: ListComputationModelResolveToResourcesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListComputationModelResolveToResourcesCommandOutput>;
  listComputationModelResolveToResources(
    args: ListComputationModelResolveToResourcesCommandInput,
    cb: (err: any, data?: ListComputationModelResolveToResourcesCommandOutput) => void
  ): void;
  listComputationModelResolveToResources(
    args: ListComputationModelResolveToResourcesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListComputationModelResolveToResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComputationModelsCommand}
   */
  listComputationModels(): Promise<ListComputationModelsCommandOutput>;
  listComputationModels(
    args: ListComputationModelsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListComputationModelsCommandOutput>;
  listComputationModels(
    args: ListComputationModelsCommandInput,
    cb: (err: any, data?: ListComputationModelsCommandOutput) => void
  ): void;
  listComputationModels(
    args: ListComputationModelsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListComputationModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDashboardsCommand}
   */
  listDashboards(
    args: ListDashboardsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListDashboardsCommandOutput>;
  listDashboards(
    args: ListDashboardsCommandInput,
    cb: (err: any, data?: ListDashboardsCommandOutput) => void
  ): void;
  listDashboards(
    args: ListDashboardsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListDashboardsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetDataSegmentRelationshipsCommand}
   */
  listDatasetDataSegmentRelationships(
    args: ListDatasetDataSegmentRelationshipsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListDatasetDataSegmentRelationshipsCommandOutput>;
  listDatasetDataSegmentRelationships(
    args: ListDatasetDataSegmentRelationshipsCommandInput,
    cb: (err: any, data?: ListDatasetDataSegmentRelationshipsCommandOutput) => void
  ): void;
  listDatasetDataSegmentRelationships(
    args: ListDatasetDataSegmentRelationshipsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListDatasetDataSegmentRelationshipsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetDataSegmentsCommand}
   */
  listDatasetDataSegments(
    args: ListDatasetDataSegmentsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListDatasetDataSegmentsCommandOutput>;
  listDatasetDataSegments(
    args: ListDatasetDataSegmentsCommandInput,
    cb: (err: any, data?: ListDatasetDataSegmentsCommandOutput) => void
  ): void;
  listDatasetDataSegments(
    args: ListDatasetDataSegmentsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListDatasetDataSegmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetExportJobsCommand}
   */
  listDatasetExportJobs(
    args: ListDatasetExportJobsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListDatasetExportJobsCommandOutput>;
  listDatasetExportJobs(
    args: ListDatasetExportJobsCommandInput,
    cb: (err: any, data?: ListDatasetExportJobsCommandOutput) => void
  ): void;
  listDatasetExportJobs(
    args: ListDatasetExportJobsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListDatasetExportJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetsCommand}
   */
  listDatasets(
    args: ListDatasetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListDatasetsCommandOutput>;
  listDatasets(
    args: ListDatasetsCommandInput,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;
  listDatasets(
    args: ListDatasetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnrichmentJobsCommand}
   */
  listEnrichmentJobs(
    args: ListEnrichmentJobsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListEnrichmentJobsCommandOutput>;
  listEnrichmentJobs(
    args: ListEnrichmentJobsCommandInput,
    cb: (err: any, data?: ListEnrichmentJobsCommandOutput) => void
  ): void;
  listEnrichmentJobs(
    args: ListEnrichmentJobsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListEnrichmentJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExecutionsCommand}
   */
  listExecutions(
    args: ListExecutionsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListExecutionsCommandOutput>;
  listExecutions(
    args: ListExecutionsCommandInput,
    cb: (err: any, data?: ListExecutionsCommandOutput) => void
  ): void;
  listExecutions(
    args: ListExecutionsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewaysCommand}
   */
  listGateways(): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;
  listGateways(
    args: ListGatewaysCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInterfaceRelationshipsCommand}
   */
  listInterfaceRelationships(
    args: ListInterfaceRelationshipsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListInterfaceRelationshipsCommandOutput>;
  listInterfaceRelationships(
    args: ListInterfaceRelationshipsCommandInput,
    cb: (err: any, data?: ListInterfaceRelationshipsCommandOutput) => void
  ): void;
  listInterfaceRelationships(
    args: ListInterfaceRelationshipsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListInterfaceRelationshipsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelineExecutionsCommand}
   */
  listPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListPipelineExecutionsCommandOutput>;
  listPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    cb: (err: any, data?: ListPipelineExecutionsCommandOutput) => void
  ): void;
  listPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListPipelineExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelinesCommand}
   */
  listPipelines(
    args: ListPipelinesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListPipelinesCommandOutput>;
  listPipelines(
    args: ListPipelinesCommandInput,
    cb: (err: any, data?: ListPipelinesCommandOutput) => void
  ): void;
  listPipelines(
    args: ListPipelinesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListPipelinesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPortalsCommand}
   */
  listPortals(): Promise<ListPortalsCommandOutput>;
  listPortals(
    args: ListPortalsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListPortalsCommandOutput>;
  listPortals(
    args: ListPortalsCommandInput,
    cb: (err: any, data?: ListPortalsCommandOutput) => void
  ): void;
  listPortals(
    args: ListPortalsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListPortalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectAssetsCommand}
   */
  listProjectAssets(
    args: ListProjectAssetsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListProjectAssetsCommandOutput>;
  listProjectAssets(
    args: ListProjectAssetsCommandInput,
    cb: (err: any, data?: ListProjectAssetsCommandOutput) => void
  ): void;
  listProjectAssets(
    args: ListProjectAssetsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListProjectAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectsCommand}
   */
  listProjects(
    args: ListProjectsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListProjectsCommandOutput>;
  listProjects(
    args: ListProjectsCommandInput,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;
  listProjects(
    args: ListProjectsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListQueriesCommand}
   */
  listQueries(
    args: ListQueriesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListQueriesCommandOutput>;
  listQueries(
    args: ListQueriesCommandInput,
    cb: (err: any, data?: ListQueriesCommandOutput) => void
  ): void;
  listQueries(
    args: ListQueriesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListQueriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSearchesCommand}
   */
  listSearches(
    args: ListSearchesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListSearchesCommandOutput>;
  listSearches(
    args: ListSearchesCommandInput,
    cb: (err: any, data?: ListSearchesCommandOutput) => void
  ): void;
  listSearches(
    args: ListSearchesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListSearchesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTasksCommand}
   */
  listTasks(
    args: ListTasksCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListTasksCommandOutput>;
  listTasks(
    args: ListTasksCommandInput,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;
  listTasks(
    args: ListTasksCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTimeSeriesCommand}
   */
  listTimeSeries(): Promise<ListTimeSeriesCommandOutput>;
  listTimeSeries(
    args: ListTimeSeriesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListTimeSeriesCommandOutput>;
  listTimeSeries(
    args: ListTimeSeriesCommandInput,
    cb: (err: any, data?: ListTimeSeriesCommandOutput) => void
  ): void;
  listTimeSeries(
    args: ListTimeSeriesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListTimeSeriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspacesCommand}
   */
  listWorkspaces(): Promise<ListWorkspacesCommandOutput>;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<ListWorkspacesCommandOutput>;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAssetModelInterfaceRelationshipCommand}
   */
  putAssetModelInterfaceRelationship(
    args: PutAssetModelInterfaceRelationshipCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<PutAssetModelInterfaceRelationshipCommandOutput>;
  putAssetModelInterfaceRelationship(
    args: PutAssetModelInterfaceRelationshipCommandInput,
    cb: (err: any, data?: PutAssetModelInterfaceRelationshipCommandOutput) => void
  ): void;
  putAssetModelInterfaceRelationship(
    args: PutAssetModelInterfaceRelationshipCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: PutAssetModelInterfaceRelationshipCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDefaultEncryptionConfigurationCommand}
   */
  putDefaultEncryptionConfiguration(
    args: PutDefaultEncryptionConfigurationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<PutDefaultEncryptionConfigurationCommandOutput>;
  putDefaultEncryptionConfiguration(
    args: PutDefaultEncryptionConfigurationCommandInput,
    cb: (err: any, data?: PutDefaultEncryptionConfigurationCommandOutput) => void
  ): void;
  putDefaultEncryptionConfiguration(
    args: PutDefaultEncryptionConfigurationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: PutDefaultEncryptionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link PutLoggingOptionsCommand}
   */
  putLoggingOptions(
    args: PutLoggingOptionsCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<PutLoggingOptionsCommandOutput>;
  putLoggingOptions(
    args: PutLoggingOptionsCommandInput,
    cb: (err: any, data?: PutLoggingOptionsCommandOutput) => void
  ): void;
  putLoggingOptions(
    args: PutLoggingOptionsCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: PutLoggingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutStorageConfigurationCommand}
   */
  putStorageConfiguration(
    args: PutStorageConfigurationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<PutStorageConfigurationCommandOutput>;
  putStorageConfiguration(
    args: PutStorageConfigurationCommandInput,
    cb: (err: any, data?: PutStorageConfigurationCommandOutput) => void
  ): void;
  putStorageConfiguration(
    args: PutStorageConfigurationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: PutStorageConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link RedrivePipelineExecutionCommand}
   */
  redrivePipelineExecution(
    args: RedrivePipelineExecutionCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<RedrivePipelineExecutionCommandOutput>;
  redrivePipelineExecution(
    args: RedrivePipelineExecutionCommandInput,
    cb: (err: any, data?: RedrivePipelineExecutionCommandOutput) => void
  ): void;
  redrivePipelineExecution(
    args: RedrivePipelineExecutionCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: RedrivePipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPipelineExecutionCommand}
   */
  startPipelineExecution(
    args: StartPipelineExecutionCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<StartPipelineExecutionCommandOutput>;
  startPipelineExecution(
    args: StartPipelineExecutionCommandInput,
    cb: (err: any, data?: StartPipelineExecutionCommandOutput) => void
  ): void;
  startPipelineExecution(
    args: StartPipelineExecutionCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: StartPipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartQueryCommand}
   */
  startQuery(
    args: StartQueryCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<StartQueryCommandOutput>;
  startQuery(
    args: StartQueryCommandInput,
    cb: (err: any, data?: StartQueryCommandOutput) => void
  ): void;
  startQuery(
    args: StartQueryCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: StartQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link StartSearchCommand}
   */
  startSearch(
    args: StartSearchCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<StartSearchCommandOutput>;
  startSearch(
    args: StartSearchCommandInput,
    cb: (err: any, data?: StartSearchCommandOutput) => void
  ): void;
  startSearch(
    args: StartSearchCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: StartSearchCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccessPolicyCommand}
   */
  updateAccessPolicy(
    args: UpdateAccessPolicyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateAccessPolicyCommandOutput>;
  updateAccessPolicy(
    args: UpdateAccessPolicyCommandInput,
    cb: (err: any, data?: UpdateAccessPolicyCommandOutput) => void
  ): void;
  updateAccessPolicy(
    args: UpdateAccessPolicyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateAccessPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssetCommand}
   */
  updateAsset(
    args: UpdateAssetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateAssetCommandOutput>;
  updateAsset(
    args: UpdateAssetCommandInput,
    cb: (err: any, data?: UpdateAssetCommandOutput) => void
  ): void;
  updateAsset(
    args: UpdateAssetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssetModelCommand}
   */
  updateAssetModel(
    args: UpdateAssetModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateAssetModelCommandOutput>;
  updateAssetModel(
    args: UpdateAssetModelCommandInput,
    cb: (err: any, data?: UpdateAssetModelCommandOutput) => void
  ): void;
  updateAssetModel(
    args: UpdateAssetModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateAssetModelCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssetModelCompositeModelCommand}
   */
  updateAssetModelCompositeModel(
    args: UpdateAssetModelCompositeModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateAssetModelCompositeModelCommandOutput>;
  updateAssetModelCompositeModel(
    args: UpdateAssetModelCompositeModelCommandInput,
    cb: (err: any, data?: UpdateAssetModelCompositeModelCommandOutput) => void
  ): void;
  updateAssetModelCompositeModel(
    args: UpdateAssetModelCompositeModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateAssetModelCompositeModelCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssetPropertyCommand}
   */
  updateAssetProperty(
    args: UpdateAssetPropertyCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateAssetPropertyCommandOutput>;
  updateAssetProperty(
    args: UpdateAssetPropertyCommandInput,
    cb: (err: any, data?: UpdateAssetPropertyCommandOutput) => void
  ): void;
  updateAssetProperty(
    args: UpdateAssetPropertyCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateAssetPropertyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateComputationModelCommand}
   */
  updateComputationModel(
    args: UpdateComputationModelCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateComputationModelCommandOutput>;
  updateComputationModel(
    args: UpdateComputationModelCommandInput,
    cb: (err: any, data?: UpdateComputationModelCommandOutput) => void
  ): void;
  updateComputationModel(
    args: UpdateComputationModelCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateComputationModelCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDashboardCommand}
   */
  updateDashboard(
    args: UpdateDashboardCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateDashboardCommandOutput>;
  updateDashboard(
    args: UpdateDashboardCommandInput,
    cb: (err: any, data?: UpdateDashboardCommandOutput) => void
  ): void;
  updateDashboard(
    args: UpdateDashboardCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDatasetCommand}
   */
  updateDataset(
    args: UpdateDatasetCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateDatasetCommandOutput>;
  updateDataset(
    args: UpdateDatasetCommandInput,
    cb: (err: any, data?: UpdateDatasetCommandOutput) => void
  ): void;
  updateDataset(
    args: UpdateDatasetCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayCommand}
   */
  updateGateway(
    args: UpdateGatewayCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateGatewayCommandOutput>;
  updateGateway(
    args: UpdateGatewayCommandInput,
    cb: (err: any, data?: UpdateGatewayCommandOutput) => void
  ): void;
  updateGateway(
    args: UpdateGatewayCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayCapabilityConfigurationCommand}
   */
  updateGatewayCapabilityConfiguration(
    args: UpdateGatewayCapabilityConfigurationCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateGatewayCapabilityConfigurationCommandOutput>;
  updateGatewayCapabilityConfiguration(
    args: UpdateGatewayCapabilityConfigurationCommandInput,
    cb: (err: any, data?: UpdateGatewayCapabilityConfigurationCommandOutput) => void
  ): void;
  updateGatewayCapabilityConfiguration(
    args: UpdateGatewayCapabilityConfigurationCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateGatewayCapabilityConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePipelineCommand}
   */
  updatePipeline(
    args: UpdatePipelineCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdatePipelineCommandOutput>;
  updatePipeline(
    args: UpdatePipelineCommandInput,
    cb: (err: any, data?: UpdatePipelineCommandOutput) => void
  ): void;
  updatePipeline(
    args: UpdatePipelineCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdatePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePortalCommand}
   */
  updatePortal(
    args: UpdatePortalCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdatePortalCommandOutput>;
  updatePortal(
    args: UpdatePortalCommandInput,
    cb: (err: any, data?: UpdatePortalCommandOutput) => void
  ): void;
  updatePortal(
    args: UpdatePortalCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdatePortalCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProjectCommand}
   */
  updateProject(
    args: UpdateProjectCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateProjectCommandOutput>;
  updateProject(
    args: UpdateProjectCommandInput,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;
  updateProject(
    args: UpdateProjectCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTaskCommand}
   */
  updateTask(
    args: UpdateTaskCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateTaskCommandOutput>;
  updateTask(
    args: UpdateTaskCommandInput,
    cb: (err: any, data?: UpdateTaskCommandOutput) => void
  ): void;
  updateTask(
    args: UpdateTaskCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceCommand}
   */
  updateWorkspace(
    args: UpdateWorkspaceCommandInput,
    options?: IoTSiteWiseRequestOptions
  ): Promise<UpdateWorkspaceCommandOutput>;
  updateWorkspace(
    args: UpdateWorkspaceCommandInput,
    cb: (err: any, data?: UpdateWorkspaceCommandOutput) => void
  ): void;
  updateWorkspace(
    args: UpdateWorkspaceCommandInput,
    options: IoTSiteWiseRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAssetPropertyAggregatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link BatchGetAssetPropertyAggregatesCommandOutput}.
   */
  paginateBatchGetAssetPropertyAggregates(
    args: BatchGetAssetPropertyAggregatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<BatchGetAssetPropertyAggregatesCommandOutput>;

  /**
   * @see {@link BatchGetAssetPropertyValueCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link BatchGetAssetPropertyValueCommandOutput}.
   */
  paginateBatchGetAssetPropertyValue(
    args: BatchGetAssetPropertyValueCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<BatchGetAssetPropertyValueCommandOutput>;

  /**
   * @see {@link BatchGetAssetPropertyValueHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link BatchGetAssetPropertyValueHistoryCommandOutput}.
   */
  paginateBatchGetAssetPropertyValueHistory(
    args: BatchGetAssetPropertyValueHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<BatchGetAssetPropertyValueHistoryCommandOutput>;

  /**
   * @see {@link DescribePipelineExecutionCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribePipelineExecutionCommandOutput}.
   */
  paginateDescribePipelineExecution(
    args: DescribePipelineExecutionCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribePipelineExecutionCommandOutput, NonNullable<DescribePipelineExecutionCommandOutput["computeNodeExecutionDetails"]>[number]>;

  /**
   * @see {@link ExecuteQueryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ExecuteQueryCommandOutput}.
   */
  paginateExecuteQuery(
    args: ExecuteQueryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ExecuteQueryCommandOutput, NonNullable<ExecuteQueryCommandOutput["rows"]>[number]>;

  /**
   * @see {@link GetAssetPropertyAggregatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAssetPropertyAggregatesCommandOutput}.
   */
  paginateGetAssetPropertyAggregates(
    args: GetAssetPropertyAggregatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetAssetPropertyAggregatesCommandOutput, NonNullable<GetAssetPropertyAggregatesCommandOutput["aggregatedValues"]>[number]>;

  /**
   * @see {@link GetAssetPropertyValueHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAssetPropertyValueHistoryCommandOutput}.
   */
  paginateGetAssetPropertyValueHistory(
    args?: GetAssetPropertyValueHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetAssetPropertyValueHistoryCommandOutput, NonNullable<GetAssetPropertyValueHistoryCommandOutput["assetPropertyValueHistory"]>[number]>;

  /**
   * @see {@link GetInterpolatedAssetPropertyValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetInterpolatedAssetPropertyValuesCommandOutput}.
   */
  paginateGetInterpolatedAssetPropertyValues(
    args: GetInterpolatedAssetPropertyValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetInterpolatedAssetPropertyValuesCommandOutput, NonNullable<GetInterpolatedAssetPropertyValuesCommandOutput["interpolatedAssetPropertyValues"]>[number]>;

  /**
   * @see {@link GetQueryResultsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetQueryResultsCommandOutput}.
   */
  paginateGetQueryResults(
    args: GetQueryResultsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetQueryResultsCommandOutput, NonNullable<GetQueryResultsCommandOutput["rows"]>[number]>;

  /**
   * @see {@link GetSearchResultsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSearchResultsCommandOutput}.
   */
  paginateGetSearchResults(
    args: GetSearchResultsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSearchResultsCommandOutput, NonNullable<GetSearchResultsCommandOutput["searchResults"]>[number]>;

  /**
   * @see {@link ListAccessPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessPoliciesCommandOutput}.
   */
  paginateListAccessPolicies(
    args?: ListAccessPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessPoliciesCommandOutput, NonNullable<ListAccessPoliciesCommandOutput["accessPolicySummaries"]>[number]>;

  /**
   * @see {@link ListActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListActionsCommandOutput}.
   */
  paginateListActions(
    args: ListActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListActionsCommandOutput, NonNullable<ListActionsCommandOutput["actionSummaries"]>[number]>;

  /**
   * @see {@link ListApplicationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApplicationsCommandOutput}.
   */
  paginateListApplications(
    args?: ListApplicationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["applications"]>[number]>;

  /**
   * @see {@link ListAssetModelCompositeModelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetModelCompositeModelsCommandOutput}.
   */
  paginateListAssetModelCompositeModels(
    args: ListAssetModelCompositeModelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetModelCompositeModelsCommandOutput, NonNullable<ListAssetModelCompositeModelsCommandOutput["assetModelCompositeModelSummaries"]>[number]>;

  /**
   * @see {@link ListAssetModelPropertiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetModelPropertiesCommandOutput}.
   */
  paginateListAssetModelProperties(
    args: ListAssetModelPropertiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetModelPropertiesCommandOutput, NonNullable<ListAssetModelPropertiesCommandOutput["assetModelPropertySummaries"]>[number]>;

  /**
   * @see {@link ListAssetModelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetModelsCommandOutput}.
   */
  paginateListAssetModels(
    args?: ListAssetModelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetModelsCommandOutput, NonNullable<ListAssetModelsCommandOutput["assetModelSummaries"]>[number]>;

  /**
   * @see {@link ListAssetPropertiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetPropertiesCommandOutput}.
   */
  paginateListAssetProperties(
    args: ListAssetPropertiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetPropertiesCommandOutput, NonNullable<ListAssetPropertiesCommandOutput["assetPropertySummaries"]>[number]>;

  /**
   * @see {@link ListAssetRelationshipsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetRelationshipsCommandOutput}.
   */
  paginateListAssetRelationships(
    args: ListAssetRelationshipsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetRelationshipsCommandOutput, NonNullable<ListAssetRelationshipsCommandOutput["assetRelationshipSummaries"]>[number]>;

  /**
   * @see {@link ListAssetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssetsCommandOutput}.
   */
  paginateListAssets(
    args?: ListAssetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssetsCommandOutput, NonNullable<ListAssetsCommandOutput["assetSummaries"]>[number]>;

  /**
   * @see {@link ListAssociatedAssetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociatedAssetsCommandOutput}.
   */
  paginateListAssociatedAssets(
    args: ListAssociatedAssetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssociatedAssetsCommandOutput, NonNullable<ListAssociatedAssetsCommandOutput["assetSummaries"]>[number]>;

  /**
   * @see {@link ListBulkImportJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBulkImportJobsCommandOutput}.
   */
  paginateListBulkImportJobs(
    args?: ListBulkImportJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBulkImportJobsCommandOutput, NonNullable<ListBulkImportJobsCommandOutput["jobSummaries"]>[number]>;

  /**
   * @see {@link ListCompositionRelationshipsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCompositionRelationshipsCommandOutput}.
   */
  paginateListCompositionRelationships(
    args: ListCompositionRelationshipsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCompositionRelationshipsCommandOutput, NonNullable<ListCompositionRelationshipsCommandOutput["compositionRelationshipSummaries"]>[number]>;

  /**
   * @see {@link ListComputationModelDataBindingUsagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComputationModelDataBindingUsagesCommandOutput}.
   */
  paginateListComputationModelDataBindingUsages(
    args: ListComputationModelDataBindingUsagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComputationModelDataBindingUsagesCommandOutput, NonNullable<ListComputationModelDataBindingUsagesCommandOutput["dataBindingUsageSummaries"]>[number]>;

  /**
   * @see {@link ListComputationModelResolveToResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComputationModelResolveToResourcesCommandOutput}.
   */
  paginateListComputationModelResolveToResources(
    args: ListComputationModelResolveToResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComputationModelResolveToResourcesCommandOutput, NonNullable<ListComputationModelResolveToResourcesCommandOutput["computationModelResolveToResourceSummaries"]>[number]>;

  /**
   * @see {@link ListComputationModelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComputationModelsCommandOutput}.
   */
  paginateListComputationModels(
    args?: ListComputationModelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComputationModelsCommandOutput, NonNullable<ListComputationModelsCommandOutput["computationModelSummaries"]>[number]>;

  /**
   * @see {@link ListDashboardsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDashboardsCommandOutput}.
   */
  paginateListDashboards(
    args: ListDashboardsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDashboardsCommandOutput, NonNullable<ListDashboardsCommandOutput["dashboardSummaries"]>[number]>;

  /**
   * @see {@link ListDatasetDataSegmentRelationshipsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetDataSegmentRelationshipsCommandOutput}.
   */
  paginateListDatasetDataSegmentRelationships(
    args: ListDatasetDataSegmentRelationshipsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetDataSegmentRelationshipsCommandOutput, NonNullable<ListDatasetDataSegmentRelationshipsCommandOutput["dataSegmentRelationshipSummaries"]>[number]>;

  /**
   * @see {@link ListDatasetDataSegmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetDataSegmentsCommandOutput}.
   */
  paginateListDatasetDataSegments(
    args: ListDatasetDataSegmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetDataSegmentsCommandOutput, NonNullable<ListDatasetDataSegmentsCommandOutput["dataSegments"]>[number]>;

  /**
   * @see {@link ListDatasetExportJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetExportJobsCommandOutput}.
   */
  paginateListDatasetExportJobs(
    args: ListDatasetExportJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetExportJobsCommandOutput, NonNullable<ListDatasetExportJobsCommandOutput["jobs"]>[number]>;

  /**
   * @see {@link ListDatasetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetsCommandOutput}.
   */
  paginateListDatasets(
    args: ListDatasetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["datasetSummaries"]>[number]>;

  /**
   * @see {@link ListEnrichmentJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnrichmentJobsCommandOutput}.
   */
  paginateListEnrichmentJobs(
    args: ListEnrichmentJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnrichmentJobsCommandOutput, NonNullable<ListEnrichmentJobsCommandOutput["jobs"]>[number]>;

  /**
   * @see {@link ListExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExecutionsCommandOutput}.
   */
  paginateListExecutions(
    args: ListExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExecutionsCommandOutput, NonNullable<ListExecutionsCommandOutput["executionSummaries"]>[number]>;

  /**
   * @see {@link ListGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewaysCommandOutput}.
   */
  paginateListGateways(
    args?: ListGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["gatewaySummaries"]>[number]>;

  /**
   * @see {@link ListInterfaceRelationshipsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInterfaceRelationshipsCommandOutput}.
   */
  paginateListInterfaceRelationships(
    args: ListInterfaceRelationshipsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInterfaceRelationshipsCommandOutput, NonNullable<ListInterfaceRelationshipsCommandOutput["interfaceRelationshipSummaries"]>[number]>;

  /**
   * @see {@link ListPipelineExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelineExecutionsCommandOutput}.
   */
  paginateListPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelineExecutionsCommandOutput, NonNullable<ListPipelineExecutionsCommandOutput["pipelineExecutionSummaries"]>[number]>;

  /**
   * @see {@link ListPipelinesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelinesCommandOutput}.
   */
  paginateListPipelines(
    args: ListPipelinesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelinesCommandOutput, NonNullable<ListPipelinesCommandOutput["pipelineSummaries"]>[number]>;

  /**
   * @see {@link ListPortalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPortalsCommandOutput}.
   */
  paginateListPortals(
    args?: ListPortalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPortalsCommandOutput, NonNullable<ListPortalsCommandOutput["portalSummaries"]>[number]>;

  /**
   * @see {@link ListProjectAssetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectAssetsCommandOutput}.
   */
  paginateListProjectAssets(
    args: ListProjectAssetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectAssetsCommandOutput, NonNullable<ListProjectAssetsCommandOutput["assetIds"]>[number]>;

  /**
   * @see {@link ListProjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectsCommandOutput}.
   */
  paginateListProjects(
    args: ListProjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["projectSummaries"]>[number]>;

  /**
   * @see {@link ListQueriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListQueriesCommandOutput}.
   */
  paginateListQueries(
    args: ListQueriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListQueriesCommandOutput, NonNullable<ListQueriesCommandOutput["queries"]>[number]>;

  /**
   * @see {@link ListSearchesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSearchesCommandOutput}.
   */
  paginateListSearches(
    args: ListSearchesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSearchesCommandOutput, NonNullable<ListSearchesCommandOutput["searchSummaries"]>[number]>;

  /**
   * @see {@link ListTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTasksCommandOutput}.
   */
  paginateListTasks(
    args: ListTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["taskSummaries"]>[number]>;

  /**
   * @see {@link ListTimeSeriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTimeSeriesCommandOutput}.
   */
  paginateListTimeSeries(
    args?: ListTimeSeriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTimeSeriesCommandOutput, NonNullable<ListTimeSeriesCommandOutput["TimeSeriesSummaries"]>[number]>;

  /**
   * @see {@link ListWorkspacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspacesCommandOutput}.
   */
  paginateListWorkspaces(
    args?: ListWorkspacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["workspaceSummaries"]>[number]>;

  /**
   * @see {@link DescribeAssetCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAssetActive(
    args: DescribeAssetCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IoTSiteWise>, "client">
  ): Promise<WaiterResult<DescribeAssetCommandOutput>>;

  /**
   * @see {@link DescribeAssetCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAssetNotExists(
    args: DescribeAssetCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IoTSiteWise>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeAssetModelCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAssetModelActive(
    args: DescribeAssetModelCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IoTSiteWise>, "client">
  ): Promise<WaiterResult<DescribeAssetModelCommandOutput>>;

  /**
   * @see {@link DescribeAssetModelCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAssetModelNotExists(
    args: DescribeAssetModelCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IoTSiteWise>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribePortalCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPortalActive(
    args: DescribePortalCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IoTSiteWise>, "client">
  ): Promise<WaiterResult<DescribePortalCommandOutput>>;

  /**
   * @see {@link DescribePortalCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPortalNotExists(
    args: DescribePortalCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<IoTSiteWise>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;
}

/**
 * Welcome to the IoT SiteWise API Reference. IoT SiteWise is an Amazon Web Services service that connects [Industrial Internet of Things
 * (IIoT)](https://en.wikipedia.org/wiki/Internet_of_things#Industrial_applications) devices to the power of the Amazon Web Services
 * Cloud. For more information, see the [IoT SiteWise User Guide](https://docs.aws.amazon.com/iot-sitewise/latest/userguide/). For
 * information about IoT SiteWise quotas, see [Quotas](https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html) in the *IoT
 * SiteWise User Guide*.
 *
 * @public
 */
export class IoTSiteWise extends IoTSiteWiseClient implements IoTSiteWise {}
createAggregatedClient(commands, IoTSiteWise, { paginators, waiters });
