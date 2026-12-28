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
  type CreateAnomalyMonitorCommandInput,
  type CreateAnomalyMonitorCommandOutput,
  CreateAnomalyMonitorCommand,
} from "./commands/CreateAnomalyMonitorCommand";
import {
  type CreateAnomalySubscriptionCommandInput,
  type CreateAnomalySubscriptionCommandOutput,
  CreateAnomalySubscriptionCommand,
} from "./commands/CreateAnomalySubscriptionCommand";
import {
  type CreateCostCategoryDefinitionCommandInput,
  type CreateCostCategoryDefinitionCommandOutput,
  CreateCostCategoryDefinitionCommand,
} from "./commands/CreateCostCategoryDefinitionCommand";
import {
  type DeleteAnomalyMonitorCommandInput,
  type DeleteAnomalyMonitorCommandOutput,
  DeleteAnomalyMonitorCommand,
} from "./commands/DeleteAnomalyMonitorCommand";
import {
  type DeleteAnomalySubscriptionCommandInput,
  type DeleteAnomalySubscriptionCommandOutput,
  DeleteAnomalySubscriptionCommand,
} from "./commands/DeleteAnomalySubscriptionCommand";
import {
  type DeleteCostCategoryDefinitionCommandInput,
  type DeleteCostCategoryDefinitionCommandOutput,
  DeleteCostCategoryDefinitionCommand,
} from "./commands/DeleteCostCategoryDefinitionCommand";
import {
  type DescribeCostCategoryDefinitionCommandInput,
  type DescribeCostCategoryDefinitionCommandOutput,
  DescribeCostCategoryDefinitionCommand,
} from "./commands/DescribeCostCategoryDefinitionCommand";
import {
  type GetAnomaliesCommandInput,
  type GetAnomaliesCommandOutput,
  GetAnomaliesCommand,
} from "./commands/GetAnomaliesCommand";
import {
  type GetAnomalyMonitorsCommandInput,
  type GetAnomalyMonitorsCommandOutput,
  GetAnomalyMonitorsCommand,
} from "./commands/GetAnomalyMonitorsCommand";
import {
  type GetAnomalySubscriptionsCommandInput,
  type GetAnomalySubscriptionsCommandOutput,
  GetAnomalySubscriptionsCommand,
} from "./commands/GetAnomalySubscriptionsCommand";
import {
  type GetApproximateUsageRecordsCommandInput,
  type GetApproximateUsageRecordsCommandOutput,
  GetApproximateUsageRecordsCommand,
} from "./commands/GetApproximateUsageRecordsCommand";
import {
  type GetCommitmentPurchaseAnalysisCommandInput,
  type GetCommitmentPurchaseAnalysisCommandOutput,
  GetCommitmentPurchaseAnalysisCommand,
} from "./commands/GetCommitmentPurchaseAnalysisCommand";
import {
  type GetCostAndUsageCommandInput,
  type GetCostAndUsageCommandOutput,
  GetCostAndUsageCommand,
} from "./commands/GetCostAndUsageCommand";
import {
  type GetCostAndUsageComparisonsCommandInput,
  type GetCostAndUsageComparisonsCommandOutput,
  GetCostAndUsageComparisonsCommand,
} from "./commands/GetCostAndUsageComparisonsCommand";
import {
  type GetCostAndUsageWithResourcesCommandInput,
  type GetCostAndUsageWithResourcesCommandOutput,
  GetCostAndUsageWithResourcesCommand,
} from "./commands/GetCostAndUsageWithResourcesCommand";
import {
  type GetCostCategoriesCommandInput,
  type GetCostCategoriesCommandOutput,
  GetCostCategoriesCommand,
} from "./commands/GetCostCategoriesCommand";
import {
  type GetCostComparisonDriversCommandInput,
  type GetCostComparisonDriversCommandOutput,
  GetCostComparisonDriversCommand,
} from "./commands/GetCostComparisonDriversCommand";
import {
  type GetCostForecastCommandInput,
  type GetCostForecastCommandOutput,
  GetCostForecastCommand,
} from "./commands/GetCostForecastCommand";
import {
  type GetDimensionValuesCommandInput,
  type GetDimensionValuesCommandOutput,
  GetDimensionValuesCommand,
} from "./commands/GetDimensionValuesCommand";
import {
  type GetReservationCoverageCommandInput,
  type GetReservationCoverageCommandOutput,
  GetReservationCoverageCommand,
} from "./commands/GetReservationCoverageCommand";
import {
  type GetReservationPurchaseRecommendationCommandInput,
  type GetReservationPurchaseRecommendationCommandOutput,
  GetReservationPurchaseRecommendationCommand,
} from "./commands/GetReservationPurchaseRecommendationCommand";
import {
  type GetReservationUtilizationCommandInput,
  type GetReservationUtilizationCommandOutput,
  GetReservationUtilizationCommand,
} from "./commands/GetReservationUtilizationCommand";
import {
  type GetRightsizingRecommendationCommandInput,
  type GetRightsizingRecommendationCommandOutput,
  GetRightsizingRecommendationCommand,
} from "./commands/GetRightsizingRecommendationCommand";
import {
  type GetSavingsPlanPurchaseRecommendationDetailsCommandInput,
  type GetSavingsPlanPurchaseRecommendationDetailsCommandOutput,
  GetSavingsPlanPurchaseRecommendationDetailsCommand,
} from "./commands/GetSavingsPlanPurchaseRecommendationDetailsCommand";
import {
  type GetSavingsPlansCoverageCommandInput,
  type GetSavingsPlansCoverageCommandOutput,
  GetSavingsPlansCoverageCommand,
} from "./commands/GetSavingsPlansCoverageCommand";
import {
  type GetSavingsPlansPurchaseRecommendationCommandInput,
  type GetSavingsPlansPurchaseRecommendationCommandOutput,
  GetSavingsPlansPurchaseRecommendationCommand,
} from "./commands/GetSavingsPlansPurchaseRecommendationCommand";
import {
  type GetSavingsPlansUtilizationCommandInput,
  type GetSavingsPlansUtilizationCommandOutput,
  GetSavingsPlansUtilizationCommand,
} from "./commands/GetSavingsPlansUtilizationCommand";
import {
  type GetSavingsPlansUtilizationDetailsCommandInput,
  type GetSavingsPlansUtilizationDetailsCommandOutput,
  GetSavingsPlansUtilizationDetailsCommand,
} from "./commands/GetSavingsPlansUtilizationDetailsCommand";
import { type GetTagsCommandInput, type GetTagsCommandOutput, GetTagsCommand } from "./commands/GetTagsCommand";
import {
  type GetUsageForecastCommandInput,
  type GetUsageForecastCommandOutput,
  GetUsageForecastCommand,
} from "./commands/GetUsageForecastCommand";
import {
  type ListCommitmentPurchaseAnalysesCommandInput,
  type ListCommitmentPurchaseAnalysesCommandOutput,
  ListCommitmentPurchaseAnalysesCommand,
} from "./commands/ListCommitmentPurchaseAnalysesCommand";
import {
  type ListCostAllocationTagBackfillHistoryCommandInput,
  type ListCostAllocationTagBackfillHistoryCommandOutput,
  ListCostAllocationTagBackfillHistoryCommand,
} from "./commands/ListCostAllocationTagBackfillHistoryCommand";
import {
  type ListCostAllocationTagsCommandInput,
  type ListCostAllocationTagsCommandOutput,
  ListCostAllocationTagsCommand,
} from "./commands/ListCostAllocationTagsCommand";
import {
  type ListCostCategoryDefinitionsCommandInput,
  type ListCostCategoryDefinitionsCommandOutput,
  ListCostCategoryDefinitionsCommand,
} from "./commands/ListCostCategoryDefinitionsCommand";
import {
  type ListCostCategoryResourceAssociationsCommandInput,
  type ListCostCategoryResourceAssociationsCommandOutput,
  ListCostCategoryResourceAssociationsCommand,
} from "./commands/ListCostCategoryResourceAssociationsCommand";
import {
  type ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
  type ListSavingsPlansPurchaseRecommendationGenerationCommandOutput,
  ListSavingsPlansPurchaseRecommendationGenerationCommand,
} from "./commands/ListSavingsPlansPurchaseRecommendationGenerationCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ProvideAnomalyFeedbackCommandInput,
  type ProvideAnomalyFeedbackCommandOutput,
  ProvideAnomalyFeedbackCommand,
} from "./commands/ProvideAnomalyFeedbackCommand";
import {
  type StartCommitmentPurchaseAnalysisCommandInput,
  type StartCommitmentPurchaseAnalysisCommandOutput,
  StartCommitmentPurchaseAnalysisCommand,
} from "./commands/StartCommitmentPurchaseAnalysisCommand";
import {
  type StartCostAllocationTagBackfillCommandInput,
  type StartCostAllocationTagBackfillCommandOutput,
  StartCostAllocationTagBackfillCommand,
} from "./commands/StartCostAllocationTagBackfillCommand";
import {
  type StartSavingsPlansPurchaseRecommendationGenerationCommandInput,
  type StartSavingsPlansPurchaseRecommendationGenerationCommandOutput,
  StartSavingsPlansPurchaseRecommendationGenerationCommand,
} from "./commands/StartSavingsPlansPurchaseRecommendationGenerationCommand";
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
  type UpdateAnomalyMonitorCommandInput,
  type UpdateAnomalyMonitorCommandOutput,
  UpdateAnomalyMonitorCommand,
} from "./commands/UpdateAnomalyMonitorCommand";
import {
  type UpdateAnomalySubscriptionCommandInput,
  type UpdateAnomalySubscriptionCommandOutput,
  UpdateAnomalySubscriptionCommand,
} from "./commands/UpdateAnomalySubscriptionCommand";
import {
  type UpdateCostAllocationTagsStatusCommandInput,
  type UpdateCostAllocationTagsStatusCommandOutput,
  UpdateCostAllocationTagsStatusCommand,
} from "./commands/UpdateCostAllocationTagsStatusCommand";
import {
  type UpdateCostCategoryDefinitionCommandInput,
  type UpdateCostCategoryDefinitionCommandOutput,
  UpdateCostCategoryDefinitionCommand,
} from "./commands/UpdateCostCategoryDefinitionCommand";
import { CostExplorerClient } from "./CostExplorerClient";
import { paginateGetAnomalies } from "./pagination/GetAnomaliesPaginator";
import { paginateGetAnomalyMonitors } from "./pagination/GetAnomalyMonitorsPaginator";
import { paginateGetAnomalySubscriptions } from "./pagination/GetAnomalySubscriptionsPaginator";
import { paginateGetCostAndUsageComparisons } from "./pagination/GetCostAndUsageComparisonsPaginator";
import { paginateGetCostComparisonDrivers } from "./pagination/GetCostComparisonDriversPaginator";
import {
  paginateGetReservationPurchaseRecommendation,
} from "./pagination/GetReservationPurchaseRecommendationPaginator";
import { paginateGetRightsizingRecommendation } from "./pagination/GetRightsizingRecommendationPaginator";
import { paginateGetSavingsPlansCoverage } from "./pagination/GetSavingsPlansCoveragePaginator";
import { paginateGetSavingsPlansUtilizationDetails } from "./pagination/GetSavingsPlansUtilizationDetailsPaginator";
import { paginateListCommitmentPurchaseAnalyses } from "./pagination/ListCommitmentPurchaseAnalysesPaginator";
import {
  paginateListCostAllocationTagBackfillHistory,
} from "./pagination/ListCostAllocationTagBackfillHistoryPaginator";
import { paginateListCostAllocationTags } from "./pagination/ListCostAllocationTagsPaginator";
import { paginateListCostCategoryDefinitions } from "./pagination/ListCostCategoryDefinitionsPaginator";
import {
  paginateListCostCategoryResourceAssociations,
} from "./pagination/ListCostCategoryResourceAssociationsPaginator";
import {
  paginateListSavingsPlansPurchaseRecommendationGeneration,
} from "./pagination/ListSavingsPlansPurchaseRecommendationGenerationPaginator";

const commands = {
  CreateAnomalyMonitorCommand,
  CreateAnomalySubscriptionCommand,
  CreateCostCategoryDefinitionCommand,
  DeleteAnomalyMonitorCommand,
  DeleteAnomalySubscriptionCommand,
  DeleteCostCategoryDefinitionCommand,
  DescribeCostCategoryDefinitionCommand,
  GetAnomaliesCommand,
  GetAnomalyMonitorsCommand,
  GetAnomalySubscriptionsCommand,
  GetApproximateUsageRecordsCommand,
  GetCommitmentPurchaseAnalysisCommand,
  GetCostAndUsageCommand,
  GetCostAndUsageComparisonsCommand,
  GetCostAndUsageWithResourcesCommand,
  GetCostCategoriesCommand,
  GetCostComparisonDriversCommand,
  GetCostForecastCommand,
  GetDimensionValuesCommand,
  GetReservationCoverageCommand,
  GetReservationPurchaseRecommendationCommand,
  GetReservationUtilizationCommand,
  GetRightsizingRecommendationCommand,
  GetSavingsPlanPurchaseRecommendationDetailsCommand,
  GetSavingsPlansCoverageCommand,
  GetSavingsPlansPurchaseRecommendationCommand,
  GetSavingsPlansUtilizationCommand,
  GetSavingsPlansUtilizationDetailsCommand,
  GetTagsCommand,
  GetUsageForecastCommand,
  ListCommitmentPurchaseAnalysesCommand,
  ListCostAllocationTagBackfillHistoryCommand,
  ListCostAllocationTagsCommand,
  ListCostCategoryDefinitionsCommand,
  ListCostCategoryResourceAssociationsCommand,
  ListSavingsPlansPurchaseRecommendationGenerationCommand,
  ListTagsForResourceCommand,
  ProvideAnomalyFeedbackCommand,
  StartCommitmentPurchaseAnalysisCommand,
  StartCostAllocationTagBackfillCommand,
  StartSavingsPlansPurchaseRecommendationGenerationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAnomalyMonitorCommand,
  UpdateAnomalySubscriptionCommand,
  UpdateCostAllocationTagsStatusCommand,
  UpdateCostCategoryDefinitionCommand,
};
const paginators = {
  paginateGetAnomalies,
  paginateGetAnomalyMonitors,
  paginateGetAnomalySubscriptions,
  paginateGetCostAndUsageComparisons,
  paginateGetCostComparisonDrivers,
  paginateGetReservationPurchaseRecommendation,
  paginateGetRightsizingRecommendation,
  paginateGetSavingsPlansCoverage,
  paginateGetSavingsPlansUtilizationDetails,
  paginateListCommitmentPurchaseAnalyses,
  paginateListCostAllocationTagBackfillHistory,
  paginateListCostAllocationTags,
  paginateListCostCategoryDefinitions,
  paginateListCostCategoryResourceAssociations,
  paginateListSavingsPlansPurchaseRecommendationGeneration,
};

/**
 * @public
 */
export interface CostExplorerRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CostExplorer {
  /**
   * @see {@link CreateAnomalyMonitorCommand}
   */
  createAnomalyMonitor(
    args: CreateAnomalyMonitorCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<CreateAnomalyMonitorCommandOutput>;
  createAnomalyMonitor(
    args: CreateAnomalyMonitorCommandInput,
    cb: (err: any, data?: CreateAnomalyMonitorCommandOutput) => void
  ): void;
  createAnomalyMonitor(
    args: CreateAnomalyMonitorCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: CreateAnomalyMonitorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAnomalySubscriptionCommand}
   */
  createAnomalySubscription(
    args: CreateAnomalySubscriptionCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<CreateAnomalySubscriptionCommandOutput>;
  createAnomalySubscription(
    args: CreateAnomalySubscriptionCommandInput,
    cb: (err: any, data?: CreateAnomalySubscriptionCommandOutput) => void
  ): void;
  createAnomalySubscription(
    args: CreateAnomalySubscriptionCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: CreateAnomalySubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCostCategoryDefinitionCommand}
   */
  createCostCategoryDefinition(
    args: CreateCostCategoryDefinitionCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<CreateCostCategoryDefinitionCommandOutput>;
  createCostCategoryDefinition(
    args: CreateCostCategoryDefinitionCommandInput,
    cb: (err: any, data?: CreateCostCategoryDefinitionCommandOutput) => void
  ): void;
  createCostCategoryDefinition(
    args: CreateCostCategoryDefinitionCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: CreateCostCategoryDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAnomalyMonitorCommand}
   */
  deleteAnomalyMonitor(
    args: DeleteAnomalyMonitorCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<DeleteAnomalyMonitorCommandOutput>;
  deleteAnomalyMonitor(
    args: DeleteAnomalyMonitorCommandInput,
    cb: (err: any, data?: DeleteAnomalyMonitorCommandOutput) => void
  ): void;
  deleteAnomalyMonitor(
    args: DeleteAnomalyMonitorCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: DeleteAnomalyMonitorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAnomalySubscriptionCommand}
   */
  deleteAnomalySubscription(
    args: DeleteAnomalySubscriptionCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<DeleteAnomalySubscriptionCommandOutput>;
  deleteAnomalySubscription(
    args: DeleteAnomalySubscriptionCommandInput,
    cb: (err: any, data?: DeleteAnomalySubscriptionCommandOutput) => void
  ): void;
  deleteAnomalySubscription(
    args: DeleteAnomalySubscriptionCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: DeleteAnomalySubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCostCategoryDefinitionCommand}
   */
  deleteCostCategoryDefinition(
    args: DeleteCostCategoryDefinitionCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<DeleteCostCategoryDefinitionCommandOutput>;
  deleteCostCategoryDefinition(
    args: DeleteCostCategoryDefinitionCommandInput,
    cb: (err: any, data?: DeleteCostCategoryDefinitionCommandOutput) => void
  ): void;
  deleteCostCategoryDefinition(
    args: DeleteCostCategoryDefinitionCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: DeleteCostCategoryDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCostCategoryDefinitionCommand}
   */
  describeCostCategoryDefinition(
    args: DescribeCostCategoryDefinitionCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<DescribeCostCategoryDefinitionCommandOutput>;
  describeCostCategoryDefinition(
    args: DescribeCostCategoryDefinitionCommandInput,
    cb: (err: any, data?: DescribeCostCategoryDefinitionCommandOutput) => void
  ): void;
  describeCostCategoryDefinition(
    args: DescribeCostCategoryDefinitionCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: DescribeCostCategoryDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAnomaliesCommand}
   */
  getAnomalies(
    args: GetAnomaliesCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetAnomaliesCommandOutput>;
  getAnomalies(
    args: GetAnomaliesCommandInput,
    cb: (err: any, data?: GetAnomaliesCommandOutput) => void
  ): void;
  getAnomalies(
    args: GetAnomaliesCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetAnomaliesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAnomalyMonitorsCommand}
   */
  getAnomalyMonitors(): Promise<GetAnomalyMonitorsCommandOutput>;
  getAnomalyMonitors(
    args: GetAnomalyMonitorsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetAnomalyMonitorsCommandOutput>;
  getAnomalyMonitors(
    args: GetAnomalyMonitorsCommandInput,
    cb: (err: any, data?: GetAnomalyMonitorsCommandOutput) => void
  ): void;
  getAnomalyMonitors(
    args: GetAnomalyMonitorsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetAnomalyMonitorsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAnomalySubscriptionsCommand}
   */
  getAnomalySubscriptions(): Promise<GetAnomalySubscriptionsCommandOutput>;
  getAnomalySubscriptions(
    args: GetAnomalySubscriptionsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetAnomalySubscriptionsCommandOutput>;
  getAnomalySubscriptions(
    args: GetAnomalySubscriptionsCommandInput,
    cb: (err: any, data?: GetAnomalySubscriptionsCommandOutput) => void
  ): void;
  getAnomalySubscriptions(
    args: GetAnomalySubscriptionsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetAnomalySubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApproximateUsageRecordsCommand}
   */
  getApproximateUsageRecords(
    args: GetApproximateUsageRecordsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetApproximateUsageRecordsCommandOutput>;
  getApproximateUsageRecords(
    args: GetApproximateUsageRecordsCommandInput,
    cb: (err: any, data?: GetApproximateUsageRecordsCommandOutput) => void
  ): void;
  getApproximateUsageRecords(
    args: GetApproximateUsageRecordsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetApproximateUsageRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCommitmentPurchaseAnalysisCommand}
   */
  getCommitmentPurchaseAnalysis(
    args: GetCommitmentPurchaseAnalysisCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetCommitmentPurchaseAnalysisCommandOutput>;
  getCommitmentPurchaseAnalysis(
    args: GetCommitmentPurchaseAnalysisCommandInput,
    cb: (err: any, data?: GetCommitmentPurchaseAnalysisCommandOutput) => void
  ): void;
  getCommitmentPurchaseAnalysis(
    args: GetCommitmentPurchaseAnalysisCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetCommitmentPurchaseAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCostAndUsageCommand}
   */
  getCostAndUsage(
    args: GetCostAndUsageCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetCostAndUsageCommandOutput>;
  getCostAndUsage(
    args: GetCostAndUsageCommandInput,
    cb: (err: any, data?: GetCostAndUsageCommandOutput) => void
  ): void;
  getCostAndUsage(
    args: GetCostAndUsageCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetCostAndUsageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCostAndUsageComparisonsCommand}
   */
  getCostAndUsageComparisons(
    args: GetCostAndUsageComparisonsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetCostAndUsageComparisonsCommandOutput>;
  getCostAndUsageComparisons(
    args: GetCostAndUsageComparisonsCommandInput,
    cb: (err: any, data?: GetCostAndUsageComparisonsCommandOutput) => void
  ): void;
  getCostAndUsageComparisons(
    args: GetCostAndUsageComparisonsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetCostAndUsageComparisonsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCostAndUsageWithResourcesCommand}
   */
  getCostAndUsageWithResources(
    args: GetCostAndUsageWithResourcesCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetCostAndUsageWithResourcesCommandOutput>;
  getCostAndUsageWithResources(
    args: GetCostAndUsageWithResourcesCommandInput,
    cb: (err: any, data?: GetCostAndUsageWithResourcesCommandOutput) => void
  ): void;
  getCostAndUsageWithResources(
    args: GetCostAndUsageWithResourcesCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetCostAndUsageWithResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCostCategoriesCommand}
   */
  getCostCategories(
    args: GetCostCategoriesCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetCostCategoriesCommandOutput>;
  getCostCategories(
    args: GetCostCategoriesCommandInput,
    cb: (err: any, data?: GetCostCategoriesCommandOutput) => void
  ): void;
  getCostCategories(
    args: GetCostCategoriesCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetCostCategoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCostComparisonDriversCommand}
   */
  getCostComparisonDrivers(
    args: GetCostComparisonDriversCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetCostComparisonDriversCommandOutput>;
  getCostComparisonDrivers(
    args: GetCostComparisonDriversCommandInput,
    cb: (err: any, data?: GetCostComparisonDriversCommandOutput) => void
  ): void;
  getCostComparisonDrivers(
    args: GetCostComparisonDriversCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetCostComparisonDriversCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCostForecastCommand}
   */
  getCostForecast(
    args: GetCostForecastCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetCostForecastCommandOutput>;
  getCostForecast(
    args: GetCostForecastCommandInput,
    cb: (err: any, data?: GetCostForecastCommandOutput) => void
  ): void;
  getCostForecast(
    args: GetCostForecastCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetCostForecastCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDimensionValuesCommand}
   */
  getDimensionValues(
    args: GetDimensionValuesCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetDimensionValuesCommandOutput>;
  getDimensionValues(
    args: GetDimensionValuesCommandInput,
    cb: (err: any, data?: GetDimensionValuesCommandOutput) => void
  ): void;
  getDimensionValues(
    args: GetDimensionValuesCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetDimensionValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReservationCoverageCommand}
   */
  getReservationCoverage(
    args: GetReservationCoverageCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetReservationCoverageCommandOutput>;
  getReservationCoverage(
    args: GetReservationCoverageCommandInput,
    cb: (err: any, data?: GetReservationCoverageCommandOutput) => void
  ): void;
  getReservationCoverage(
    args: GetReservationCoverageCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetReservationCoverageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReservationPurchaseRecommendationCommand}
   */
  getReservationPurchaseRecommendation(
    args: GetReservationPurchaseRecommendationCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetReservationPurchaseRecommendationCommandOutput>;
  getReservationPurchaseRecommendation(
    args: GetReservationPurchaseRecommendationCommandInput,
    cb: (err: any, data?: GetReservationPurchaseRecommendationCommandOutput) => void
  ): void;
  getReservationPurchaseRecommendation(
    args: GetReservationPurchaseRecommendationCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetReservationPurchaseRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReservationUtilizationCommand}
   */
  getReservationUtilization(
    args: GetReservationUtilizationCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetReservationUtilizationCommandOutput>;
  getReservationUtilization(
    args: GetReservationUtilizationCommandInput,
    cb: (err: any, data?: GetReservationUtilizationCommandOutput) => void
  ): void;
  getReservationUtilization(
    args: GetReservationUtilizationCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetReservationUtilizationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRightsizingRecommendationCommand}
   */
  getRightsizingRecommendation(
    args: GetRightsizingRecommendationCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetRightsizingRecommendationCommandOutput>;
  getRightsizingRecommendation(
    args: GetRightsizingRecommendationCommandInput,
    cb: (err: any, data?: GetRightsizingRecommendationCommandOutput) => void
  ): void;
  getRightsizingRecommendation(
    args: GetRightsizingRecommendationCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetRightsizingRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSavingsPlanPurchaseRecommendationDetailsCommand}
   */
  getSavingsPlanPurchaseRecommendationDetails(
    args: GetSavingsPlanPurchaseRecommendationDetailsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetSavingsPlanPurchaseRecommendationDetailsCommandOutput>;
  getSavingsPlanPurchaseRecommendationDetails(
    args: GetSavingsPlanPurchaseRecommendationDetailsCommandInput,
    cb: (err: any, data?: GetSavingsPlanPurchaseRecommendationDetailsCommandOutput) => void
  ): void;
  getSavingsPlanPurchaseRecommendationDetails(
    args: GetSavingsPlanPurchaseRecommendationDetailsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetSavingsPlanPurchaseRecommendationDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSavingsPlansCoverageCommand}
   */
  getSavingsPlansCoverage(
    args: GetSavingsPlansCoverageCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetSavingsPlansCoverageCommandOutput>;
  getSavingsPlansCoverage(
    args: GetSavingsPlansCoverageCommandInput,
    cb: (err: any, data?: GetSavingsPlansCoverageCommandOutput) => void
  ): void;
  getSavingsPlansCoverage(
    args: GetSavingsPlansCoverageCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetSavingsPlansCoverageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSavingsPlansPurchaseRecommendationCommand}
   */
  getSavingsPlansPurchaseRecommendation(
    args: GetSavingsPlansPurchaseRecommendationCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetSavingsPlansPurchaseRecommendationCommandOutput>;
  getSavingsPlansPurchaseRecommendation(
    args: GetSavingsPlansPurchaseRecommendationCommandInput,
    cb: (err: any, data?: GetSavingsPlansPurchaseRecommendationCommandOutput) => void
  ): void;
  getSavingsPlansPurchaseRecommendation(
    args: GetSavingsPlansPurchaseRecommendationCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetSavingsPlansPurchaseRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSavingsPlansUtilizationCommand}
   */
  getSavingsPlansUtilization(
    args: GetSavingsPlansUtilizationCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetSavingsPlansUtilizationCommandOutput>;
  getSavingsPlansUtilization(
    args: GetSavingsPlansUtilizationCommandInput,
    cb: (err: any, data?: GetSavingsPlansUtilizationCommandOutput) => void
  ): void;
  getSavingsPlansUtilization(
    args: GetSavingsPlansUtilizationCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetSavingsPlansUtilizationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSavingsPlansUtilizationDetailsCommand}
   */
  getSavingsPlansUtilizationDetails(
    args: GetSavingsPlansUtilizationDetailsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetSavingsPlansUtilizationDetailsCommandOutput>;
  getSavingsPlansUtilizationDetails(
    args: GetSavingsPlansUtilizationDetailsCommandInput,
    cb: (err: any, data?: GetSavingsPlansUtilizationDetailsCommandOutput) => void
  ): void;
  getSavingsPlansUtilizationDetails(
    args: GetSavingsPlansUtilizationDetailsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetSavingsPlansUtilizationDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTagsCommand}
   */
  getTags(
    args: GetTagsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetTagsCommandOutput>;
  getTags(
    args: GetTagsCommandInput,
    cb: (err: any, data?: GetTagsCommandOutput) => void
  ): void;
  getTags(
    args: GetTagsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUsageForecastCommand}
   */
  getUsageForecast(
    args: GetUsageForecastCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<GetUsageForecastCommandOutput>;
  getUsageForecast(
    args: GetUsageForecastCommandInput,
    cb: (err: any, data?: GetUsageForecastCommandOutput) => void
  ): void;
  getUsageForecast(
    args: GetUsageForecastCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: GetUsageForecastCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCommitmentPurchaseAnalysesCommand}
   */
  listCommitmentPurchaseAnalyses(): Promise<ListCommitmentPurchaseAnalysesCommandOutput>;
  listCommitmentPurchaseAnalyses(
    args: ListCommitmentPurchaseAnalysesCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ListCommitmentPurchaseAnalysesCommandOutput>;
  listCommitmentPurchaseAnalyses(
    args: ListCommitmentPurchaseAnalysesCommandInput,
    cb: (err: any, data?: ListCommitmentPurchaseAnalysesCommandOutput) => void
  ): void;
  listCommitmentPurchaseAnalyses(
    args: ListCommitmentPurchaseAnalysesCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ListCommitmentPurchaseAnalysesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCostAllocationTagBackfillHistoryCommand}
   */
  listCostAllocationTagBackfillHistory(): Promise<ListCostAllocationTagBackfillHistoryCommandOutput>;
  listCostAllocationTagBackfillHistory(
    args: ListCostAllocationTagBackfillHistoryCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ListCostAllocationTagBackfillHistoryCommandOutput>;
  listCostAllocationTagBackfillHistory(
    args: ListCostAllocationTagBackfillHistoryCommandInput,
    cb: (err: any, data?: ListCostAllocationTagBackfillHistoryCommandOutput) => void
  ): void;
  listCostAllocationTagBackfillHistory(
    args: ListCostAllocationTagBackfillHistoryCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ListCostAllocationTagBackfillHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCostAllocationTagsCommand}
   */
  listCostAllocationTags(): Promise<ListCostAllocationTagsCommandOutput>;
  listCostAllocationTags(
    args: ListCostAllocationTagsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ListCostAllocationTagsCommandOutput>;
  listCostAllocationTags(
    args: ListCostAllocationTagsCommandInput,
    cb: (err: any, data?: ListCostAllocationTagsCommandOutput) => void
  ): void;
  listCostAllocationTags(
    args: ListCostAllocationTagsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ListCostAllocationTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCostCategoryDefinitionsCommand}
   */
  listCostCategoryDefinitions(): Promise<ListCostCategoryDefinitionsCommandOutput>;
  listCostCategoryDefinitions(
    args: ListCostCategoryDefinitionsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ListCostCategoryDefinitionsCommandOutput>;
  listCostCategoryDefinitions(
    args: ListCostCategoryDefinitionsCommandInput,
    cb: (err: any, data?: ListCostCategoryDefinitionsCommandOutput) => void
  ): void;
  listCostCategoryDefinitions(
    args: ListCostCategoryDefinitionsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ListCostCategoryDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCostCategoryResourceAssociationsCommand}
   */
  listCostCategoryResourceAssociations(): Promise<ListCostCategoryResourceAssociationsCommandOutput>;
  listCostCategoryResourceAssociations(
    args: ListCostCategoryResourceAssociationsCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ListCostCategoryResourceAssociationsCommandOutput>;
  listCostCategoryResourceAssociations(
    args: ListCostCategoryResourceAssociationsCommandInput,
    cb: (err: any, data?: ListCostCategoryResourceAssociationsCommandOutput) => void
  ): void;
  listCostCategoryResourceAssociations(
    args: ListCostCategoryResourceAssociationsCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ListCostCategoryResourceAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSavingsPlansPurchaseRecommendationGenerationCommand}
   */
  listSavingsPlansPurchaseRecommendationGeneration(): Promise<ListSavingsPlansPurchaseRecommendationGenerationCommandOutput>;
  listSavingsPlansPurchaseRecommendationGeneration(
    args: ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ListSavingsPlansPurchaseRecommendationGenerationCommandOutput>;
  listSavingsPlansPurchaseRecommendationGeneration(
    args: ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
    cb: (err: any, data?: ListSavingsPlansPurchaseRecommendationGenerationCommandOutput) => void
  ): void;
  listSavingsPlansPurchaseRecommendationGeneration(
    args: ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ListSavingsPlansPurchaseRecommendationGenerationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ProvideAnomalyFeedbackCommand}
   */
  provideAnomalyFeedback(
    args: ProvideAnomalyFeedbackCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<ProvideAnomalyFeedbackCommandOutput>;
  provideAnomalyFeedback(
    args: ProvideAnomalyFeedbackCommandInput,
    cb: (err: any, data?: ProvideAnomalyFeedbackCommandOutput) => void
  ): void;
  provideAnomalyFeedback(
    args: ProvideAnomalyFeedbackCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: ProvideAnomalyFeedbackCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCommitmentPurchaseAnalysisCommand}
   */
  startCommitmentPurchaseAnalysis(
    args: StartCommitmentPurchaseAnalysisCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<StartCommitmentPurchaseAnalysisCommandOutput>;
  startCommitmentPurchaseAnalysis(
    args: StartCommitmentPurchaseAnalysisCommandInput,
    cb: (err: any, data?: StartCommitmentPurchaseAnalysisCommandOutput) => void
  ): void;
  startCommitmentPurchaseAnalysis(
    args: StartCommitmentPurchaseAnalysisCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: StartCommitmentPurchaseAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCostAllocationTagBackfillCommand}
   */
  startCostAllocationTagBackfill(
    args: StartCostAllocationTagBackfillCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<StartCostAllocationTagBackfillCommandOutput>;
  startCostAllocationTagBackfill(
    args: StartCostAllocationTagBackfillCommandInput,
    cb: (err: any, data?: StartCostAllocationTagBackfillCommandOutput) => void
  ): void;
  startCostAllocationTagBackfill(
    args: StartCostAllocationTagBackfillCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: StartCostAllocationTagBackfillCommandOutput) => void
  ): void;

  /**
   * @see {@link StartSavingsPlansPurchaseRecommendationGenerationCommand}
   */
  startSavingsPlansPurchaseRecommendationGeneration(): Promise<StartSavingsPlansPurchaseRecommendationGenerationCommandOutput>;
  startSavingsPlansPurchaseRecommendationGeneration(
    args: StartSavingsPlansPurchaseRecommendationGenerationCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<StartSavingsPlansPurchaseRecommendationGenerationCommandOutput>;
  startSavingsPlansPurchaseRecommendationGeneration(
    args: StartSavingsPlansPurchaseRecommendationGenerationCommandInput,
    cb: (err: any, data?: StartSavingsPlansPurchaseRecommendationGenerationCommandOutput) => void
  ): void;
  startSavingsPlansPurchaseRecommendationGeneration(
    args: StartSavingsPlansPurchaseRecommendationGenerationCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: StartSavingsPlansPurchaseRecommendationGenerationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAnomalyMonitorCommand}
   */
  updateAnomalyMonitor(
    args: UpdateAnomalyMonitorCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<UpdateAnomalyMonitorCommandOutput>;
  updateAnomalyMonitor(
    args: UpdateAnomalyMonitorCommandInput,
    cb: (err: any, data?: UpdateAnomalyMonitorCommandOutput) => void
  ): void;
  updateAnomalyMonitor(
    args: UpdateAnomalyMonitorCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: UpdateAnomalyMonitorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAnomalySubscriptionCommand}
   */
  updateAnomalySubscription(
    args: UpdateAnomalySubscriptionCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<UpdateAnomalySubscriptionCommandOutput>;
  updateAnomalySubscription(
    args: UpdateAnomalySubscriptionCommandInput,
    cb: (err: any, data?: UpdateAnomalySubscriptionCommandOutput) => void
  ): void;
  updateAnomalySubscription(
    args: UpdateAnomalySubscriptionCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: UpdateAnomalySubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCostAllocationTagsStatusCommand}
   */
  updateCostAllocationTagsStatus(
    args: UpdateCostAllocationTagsStatusCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<UpdateCostAllocationTagsStatusCommandOutput>;
  updateCostAllocationTagsStatus(
    args: UpdateCostAllocationTagsStatusCommandInput,
    cb: (err: any, data?: UpdateCostAllocationTagsStatusCommandOutput) => void
  ): void;
  updateCostAllocationTagsStatus(
    args: UpdateCostAllocationTagsStatusCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: UpdateCostAllocationTagsStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCostCategoryDefinitionCommand}
   */
  updateCostCategoryDefinition(
    args: UpdateCostCategoryDefinitionCommandInput,
    options?: CostExplorerRequestOptions
  ): Promise<UpdateCostCategoryDefinitionCommandOutput>;
  updateCostCategoryDefinition(
    args: UpdateCostCategoryDefinitionCommandInput,
    cb: (err: any, data?: UpdateCostCategoryDefinitionCommandOutput) => void
  ): void;
  updateCostCategoryDefinition(
    args: UpdateCostCategoryDefinitionCommandInput,
    options: CostExplorerRequestOptions,
    cb: (err: any, data?: UpdateCostCategoryDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAnomaliesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAnomaliesCommandOutput}.
   */
  paginateGetAnomalies(
    args: GetAnomaliesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetAnomaliesCommandOutput, NonNullable<GetAnomaliesCommandOutput["Anomalies"]>[number]>;

  /**
   * @see {@link GetAnomalyMonitorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAnomalyMonitorsCommandOutput}.
   */
  paginateGetAnomalyMonitors(
    args?: GetAnomalyMonitorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetAnomalyMonitorsCommandOutput, NonNullable<GetAnomalyMonitorsCommandOutput["AnomalyMonitors"]>[number]>;

  /**
   * @see {@link GetAnomalySubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAnomalySubscriptionsCommandOutput}.
   */
  paginateGetAnomalySubscriptions(
    args?: GetAnomalySubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetAnomalySubscriptionsCommandOutput, NonNullable<GetAnomalySubscriptionsCommandOutput["AnomalySubscriptions"]>[number]>;

  /**
   * @see {@link GetCostAndUsageComparisonsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCostAndUsageComparisonsCommandOutput}.
   */
  paginateGetCostAndUsageComparisons(
    args: GetCostAndUsageComparisonsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCostAndUsageComparisonsCommandOutput, NonNullable<GetCostAndUsageComparisonsCommandOutput["CostAndUsageComparisons"]>[number]>;

  /**
   * @see {@link GetCostComparisonDriversCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCostComparisonDriversCommandOutput}.
   */
  paginateGetCostComparisonDrivers(
    args: GetCostComparisonDriversCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCostComparisonDriversCommandOutput, NonNullable<GetCostComparisonDriversCommandOutput["CostComparisonDrivers"]>[number]>;

  /**
   * @see {@link GetReservationPurchaseRecommendationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetReservationPurchaseRecommendationCommandOutput}.
   */
  paginateGetReservationPurchaseRecommendation(
    args: GetReservationPurchaseRecommendationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetReservationPurchaseRecommendationCommandOutput, NonNullable<GetReservationPurchaseRecommendationCommandOutput["Recommendations"]>[number]>;

  /**
   * @see {@link GetRightsizingRecommendationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetRightsizingRecommendationCommandOutput}.
   */
  paginateGetRightsizingRecommendation(
    args: GetRightsizingRecommendationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetRightsizingRecommendationCommandOutput, NonNullable<GetRightsizingRecommendationCommandOutput["RightsizingRecommendations"]>[number]>;

  /**
   * @see {@link GetSavingsPlansCoverageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSavingsPlansCoverageCommandOutput}.
   */
  paginateGetSavingsPlansCoverage(
    args: GetSavingsPlansCoverageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetSavingsPlansCoverageCommandOutput>;

  /**
   * @see {@link GetSavingsPlansUtilizationDetailsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSavingsPlansUtilizationDetailsCommandOutput}.
   */
  paginateGetSavingsPlansUtilizationDetails(
    args: GetSavingsPlansUtilizationDetailsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetSavingsPlansUtilizationDetailsCommandOutput>;

  /**
   * @see {@link ListCommitmentPurchaseAnalysesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCommitmentPurchaseAnalysesCommandOutput}.
   */
  paginateListCommitmentPurchaseAnalyses(
    args?: ListCommitmentPurchaseAnalysesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCommitmentPurchaseAnalysesCommandOutput, NonNullable<ListCommitmentPurchaseAnalysesCommandOutput["AnalysisSummaryList"]>[number]>;

  /**
   * @see {@link ListCostAllocationTagBackfillHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCostAllocationTagBackfillHistoryCommandOutput}.
   */
  paginateListCostAllocationTagBackfillHistory(
    args?: ListCostAllocationTagBackfillHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCostAllocationTagBackfillHistoryCommandOutput, NonNullable<ListCostAllocationTagBackfillHistoryCommandOutput["BackfillRequests"]>[number]>;

  /**
   * @see {@link ListCostAllocationTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCostAllocationTagsCommandOutput}.
   */
  paginateListCostAllocationTags(
    args?: ListCostAllocationTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCostAllocationTagsCommandOutput, NonNullable<ListCostAllocationTagsCommandOutput["CostAllocationTags"]>[number]>;

  /**
   * @see {@link ListCostCategoryDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCostCategoryDefinitionsCommandOutput}.
   */
  paginateListCostCategoryDefinitions(
    args?: ListCostCategoryDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCostCategoryDefinitionsCommandOutput, NonNullable<ListCostCategoryDefinitionsCommandOutput["CostCategoryReferences"]>[number]>;

  /**
   * @see {@link ListCostCategoryResourceAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCostCategoryResourceAssociationsCommandOutput}.
   */
  paginateListCostCategoryResourceAssociations(
    args?: ListCostCategoryResourceAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCostCategoryResourceAssociationsCommandOutput, NonNullable<ListCostCategoryResourceAssociationsCommandOutput["CostCategoryResourceAssociations"]>[number]>;

  /**
   * @see {@link ListSavingsPlansPurchaseRecommendationGenerationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSavingsPlansPurchaseRecommendationGenerationCommandOutput}.
   */
  paginateListSavingsPlansPurchaseRecommendationGeneration(
    args?: ListSavingsPlansPurchaseRecommendationGenerationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSavingsPlansPurchaseRecommendationGenerationCommandOutput, NonNullable<ListSavingsPlansPurchaseRecommendationGenerationCommandOutput["GenerationSummaryList"]>[number]>;
}

/**
 * You can use the Cost Explorer API to programmatically query your cost and usage data. You can query for aggregated data such as total
 * monthly costs or total daily usage. You can also query for granular data. This might include the number of daily write operations for
 * Amazon DynamoDB database tables in your production environment.
 *
 * Service Endpoint
 *
 * The Cost Explorer API provides the following endpoint:
 *
 * - `https://ce.us-east-1.amazonaws.com`
 *
 * For information about the costs that are associated with the Cost Explorer API, see [Amazon Web Services Cost Management
 * Pricing](http://aws.amazon.com/aws-cost-management/pricing/).
 *
 * @public
 */
export class CostExplorer extends CostExplorerClient implements CostExplorer {}
createAggregatedClient(commands, CostExplorer, { paginators });
