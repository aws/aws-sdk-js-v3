// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { AppMonetizationClient } from "./AppMonetizationClient";
import {
  type ArchiveMetricCommandInput,
  type ArchiveMetricCommandOutput,
  ArchiveMetricCommand,
} from "./commands/ArchiveMetricCommand";
import {
  type ArchivePlanCommandInput,
  type ArchivePlanCommandOutput,
  ArchivePlanCommand,
} from "./commands/ArchivePlanCommand";
import {
  type CancelSubscriptionCommandInput,
  type CancelSubscriptionCommandOutput,
  CancelSubscriptionCommand,
} from "./commands/CancelSubscriptionCommand";
import { type CreateAppCommandInput, type CreateAppCommandOutput, CreateAppCommand } from "./commands/CreateAppCommand";
import {
  type CreateAppPaymentRegistrationCommandInput,
  type CreateAppPaymentRegistrationCommandOutput,
  CreateAppPaymentRegistrationCommand,
} from "./commands/CreateAppPaymentRegistrationCommand";
import {
  type CreateBillingPortalSessionCommandInput,
  type CreateBillingPortalSessionCommandOutput,
  CreateBillingPortalSessionCommand,
} from "./commands/CreateBillingPortalSessionCommand";
import {
  type CreateMetricCommandInput,
  type CreateMetricCommandOutput,
  CreateMetricCommand,
} from "./commands/CreateMetricCommand";
import {
  type CreateOneTimeCheckoutSessionCommandInput,
  type CreateOneTimeCheckoutSessionCommandOutput,
  CreateOneTimeCheckoutSessionCommand,
} from "./commands/CreateOneTimeCheckoutSessionCommand";
import {
  type CreateOneTimePriceCommandInput,
  type CreateOneTimePriceCommandOutput,
  CreateOneTimePriceCommand,
} from "./commands/CreateOneTimePriceCommand";
import {
  type CreatePlanCommandInput,
  type CreatePlanCommandOutput,
  CreatePlanCommand,
} from "./commands/CreatePlanCommand";
import {
  type CreateSubscriptionCheckoutSessionCommandInput,
  type CreateSubscriptionCheckoutSessionCommandOutput,
  CreateSubscriptionCheckoutSessionCommand,
} from "./commands/CreateSubscriptionCheckoutSessionCommand";
import { type DeleteAppCommandInput, type DeleteAppCommandOutput, DeleteAppCommand } from "./commands/DeleteAppCommand";
import {
  type DeleteOneTimePriceCommandInput,
  type DeleteOneTimePriceCommandOutput,
  DeleteOneTimePriceCommand,
} from "./commands/DeleteOneTimePriceCommand";
import {
  type DeleteThirdPartyCostCommandInput,
  type DeleteThirdPartyCostCommandOutput,
  DeleteThirdPartyCostCommand,
} from "./commands/DeleteThirdPartyCostCommand";
import { type GetAppCommandInput, type GetAppCommandOutput, GetAppCommand } from "./commands/GetAppCommand";
import {
  type GetAppInfraCostSummaryCommandInput,
  type GetAppInfraCostSummaryCommandOutput,
  GetAppInfraCostSummaryCommand,
} from "./commands/GetAppInfraCostSummaryCommand";
import {
  type GetAppPaymentRegistrationCommandInput,
  type GetAppPaymentRegistrationCommandOutput,
  GetAppPaymentRegistrationCommand,
} from "./commands/GetAppPaymentRegistrationCommand";
import {
  type GetAppRevenueSummaryCommandInput,
  type GetAppRevenueSummaryCommandOutput,
  GetAppRevenueSummaryCommand,
} from "./commands/GetAppRevenueSummaryCommand";
import {
  type GetAppSubscriptionSummaryCommandInput,
  type GetAppSubscriptionSummaryCommandOutput,
  GetAppSubscriptionSummaryCommand,
} from "./commands/GetAppSubscriptionSummaryCommand";
import {
  type GetAppUsageSummaryCommandInput,
  type GetAppUsageSummaryCommandOutput,
  GetAppUsageSummaryCommand,
} from "./commands/GetAppUsageSummaryCommand";
import {
  type GetEntitlementDecisionCommandInput,
  type GetEntitlementDecisionCommandOutput,
  GetEntitlementDecisionCommand,
} from "./commands/GetEntitlementDecisionCommand";
import { type GetMetricCommandInput, type GetMetricCommandOutput, GetMetricCommand } from "./commands/GetMetricCommand";
import {
  type GetMetricUsageCommandInput,
  type GetMetricUsageCommandOutput,
  GetMetricUsageCommand,
} from "./commands/GetMetricUsageCommand";
import {
  type GetOneTimePriceCommandInput,
  type GetOneTimePriceCommandOutput,
  GetOneTimePriceCommand,
} from "./commands/GetOneTimePriceCommand";
import { type GetPlanCommandInput, type GetPlanCommandOutput, GetPlanCommand } from "./commands/GetPlanCommand";
import {
  type GetPlanRecommendationCommandInput,
  type GetPlanRecommendationCommandOutput,
  GetPlanRecommendationCommand,
} from "./commands/GetPlanRecommendationCommand";
import {
  type GetSubscriptionCommandInput,
  type GetSubscriptionCommandOutput,
  GetSubscriptionCommand,
} from "./commands/GetSubscriptionCommand";
import {
  type GetSubscriptionHistoryCommandInput,
  type GetSubscriptionHistoryCommandOutput,
  GetSubscriptionHistoryCommand,
} from "./commands/GetSubscriptionHistoryCommand";
import {
  type GetThirdPartyCostCommandInput,
  type GetThirdPartyCostCommandOutput,
  GetThirdPartyCostCommand,
} from "./commands/GetThirdPartyCostCommand";
import { type ListAppsCommandInput, type ListAppsCommandOutput, ListAppsCommand } from "./commands/ListAppsCommand";
import {
  type ListMetricsCommandInput,
  type ListMetricsCommandOutput,
  ListMetricsCommand,
} from "./commands/ListMetricsCommand";
import {
  type ListOneTimePricesCommandInput,
  type ListOneTimePricesCommandOutput,
  ListOneTimePricesCommand,
} from "./commands/ListOneTimePricesCommand";
import { type ListPlansCommandInput, type ListPlansCommandOutput, ListPlansCommand } from "./commands/ListPlansCommand";
import {
  type ListSubscriptionsCommandInput,
  type ListSubscriptionsCommandOutput,
  ListSubscriptionsCommand,
} from "./commands/ListSubscriptionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListThirdPartyCostsCommandInput,
  type ListThirdPartyCostsCommandOutput,
  ListThirdPartyCostsCommand,
} from "./commands/ListThirdPartyCostsCommand";
import {
  type PublishDraftCommandInput,
  type PublishDraftCommandOutput,
  PublishDraftCommand,
} from "./commands/PublishDraftCommand";
import {
  type PutAwsServiceEventCommandInput,
  type PutAwsServiceEventCommandOutput,
  PutAwsServiceEventCommand,
} from "./commands/PutAwsServiceEventCommand";
import {
  type PutCustomChargesCommandInput,
  type PutCustomChargesCommandOutput,
  PutCustomChargesCommand,
} from "./commands/PutCustomChargesCommand";
import { type PutEventCommandInput, type PutEventCommandOutput, PutEventCommand } from "./commands/PutEventCommand";
import {
  type PutThirdPartyCostCommandInput,
  type PutThirdPartyCostCommandOutput,
  PutThirdPartyCostCommand,
} from "./commands/PutThirdPartyCostCommand";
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
import { type UpdateAppCommandInput, type UpdateAppCommandOutput, UpdateAppCommand } from "./commands/UpdateAppCommand";
import {
  type UpdateAppPaymentRegistrationCommandInput,
  type UpdateAppPaymentRegistrationCommandOutput,
  UpdateAppPaymentRegistrationCommand,
} from "./commands/UpdateAppPaymentRegistrationCommand";
import {
  type UpdateMetricCommandInput,
  type UpdateMetricCommandOutput,
  UpdateMetricCommand,
} from "./commands/UpdateMetricCommand";
import {
  type UpdateOneTimePriceCommandInput,
  type UpdateOneTimePriceCommandOutput,
  UpdateOneTimePriceCommand,
} from "./commands/UpdateOneTimePriceCommand";
import {
  type UpdatePlanCommandInput,
  type UpdatePlanCommandOutput,
  UpdatePlanCommand,
} from "./commands/UpdatePlanCommand";
import { paginateGetMetricUsage } from "./pagination/GetMetricUsagePaginator";
import { paginateGetSubscriptionHistory } from "./pagination/GetSubscriptionHistoryPaginator";
import { paginateListApps } from "./pagination/ListAppsPaginator";
import { paginateListMetrics } from "./pagination/ListMetricsPaginator";
import { paginateListOneTimePrices } from "./pagination/ListOneTimePricesPaginator";
import { paginateListPlans } from "./pagination/ListPlansPaginator";
import { paginateListSubscriptions } from "./pagination/ListSubscriptionsPaginator";
import { paginateListThirdPartyCosts } from "./pagination/ListThirdPartyCostsPaginator";

const commands = {
  ArchiveMetricCommand,
  ArchivePlanCommand,
  CancelSubscriptionCommand,
  CreateAppCommand,
  CreateAppPaymentRegistrationCommand,
  CreateBillingPortalSessionCommand,
  CreateMetricCommand,
  CreateOneTimeCheckoutSessionCommand,
  CreateOneTimePriceCommand,
  CreatePlanCommand,
  CreateSubscriptionCheckoutSessionCommand,
  DeleteAppCommand,
  DeleteOneTimePriceCommand,
  DeleteThirdPartyCostCommand,
  GetAppCommand,
  GetAppInfraCostSummaryCommand,
  GetAppPaymentRegistrationCommand,
  GetAppRevenueSummaryCommand,
  GetAppSubscriptionSummaryCommand,
  GetAppUsageSummaryCommand,
  GetEntitlementDecisionCommand,
  GetMetricCommand,
  GetMetricUsageCommand,
  GetOneTimePriceCommand,
  GetPlanCommand,
  GetPlanRecommendationCommand,
  GetSubscriptionCommand,
  GetSubscriptionHistoryCommand,
  GetThirdPartyCostCommand,
  ListAppsCommand,
  ListMetricsCommand,
  ListOneTimePricesCommand,
  ListPlansCommand,
  ListSubscriptionsCommand,
  ListTagsForResourceCommand,
  ListThirdPartyCostsCommand,
  PublishDraftCommand,
  PutAwsServiceEventCommand,
  PutCustomChargesCommand,
  PutEventCommand,
  PutThirdPartyCostCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAppCommand,
  UpdateAppPaymentRegistrationCommand,
  UpdateMetricCommand,
  UpdateOneTimePriceCommand,
  UpdatePlanCommand,
};
const paginators = {
  paginateGetMetricUsage,
  paginateGetSubscriptionHistory,
  paginateListApps,
  paginateListMetrics,
  paginateListOneTimePrices,
  paginateListPlans,
  paginateListSubscriptions,
  paginateListThirdPartyCosts,
};

/**
 * @public
 */
export interface AppMonetizationRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AppMonetization {
  /**
   * @see {@link ArchiveMetricCommand}
   */
  archiveMetric(
    args: ArchiveMetricCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ArchiveMetricCommandOutput>;
  archiveMetric(
    args: ArchiveMetricCommandInput,
    cb: (err: any, data?: ArchiveMetricCommandOutput) => void
  ): void;
  archiveMetric(
    args: ArchiveMetricCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ArchiveMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link ArchivePlanCommand}
   */
  archivePlan(
    args: ArchivePlanCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ArchivePlanCommandOutput>;
  archivePlan(
    args: ArchivePlanCommandInput,
    cb: (err: any, data?: ArchivePlanCommandOutput) => void
  ): void;
  archivePlan(
    args: ArchivePlanCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ArchivePlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelSubscriptionCommand}
   */
  cancelSubscription(
    args: CancelSubscriptionCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CancelSubscriptionCommandOutput>;
  cancelSubscription(
    args: CancelSubscriptionCommandInput,
    cb: (err: any, data?: CancelSubscriptionCommandOutput) => void
  ): void;
  cancelSubscription(
    args: CancelSubscriptionCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CancelSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAppCommand}
   */
  createApp(
    args: CreateAppCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreateAppCommandOutput>;
  createApp(
    args: CreateAppCommandInput,
    cb: (err: any, data?: CreateAppCommandOutput) => void
  ): void;
  createApp(
    args: CreateAppCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreateAppCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAppPaymentRegistrationCommand}
   */
  createAppPaymentRegistration(
    args: CreateAppPaymentRegistrationCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreateAppPaymentRegistrationCommandOutput>;
  createAppPaymentRegistration(
    args: CreateAppPaymentRegistrationCommandInput,
    cb: (err: any, data?: CreateAppPaymentRegistrationCommandOutput) => void
  ): void;
  createAppPaymentRegistration(
    args: CreateAppPaymentRegistrationCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreateAppPaymentRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBillingPortalSessionCommand}
   */
  createBillingPortalSession(
    args: CreateBillingPortalSessionCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreateBillingPortalSessionCommandOutput>;
  createBillingPortalSession(
    args: CreateBillingPortalSessionCommandInput,
    cb: (err: any, data?: CreateBillingPortalSessionCommandOutput) => void
  ): void;
  createBillingPortalSession(
    args: CreateBillingPortalSessionCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreateBillingPortalSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMetricCommand}
   */
  createMetric(
    args: CreateMetricCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreateMetricCommandOutput>;
  createMetric(
    args: CreateMetricCommandInput,
    cb: (err: any, data?: CreateMetricCommandOutput) => void
  ): void;
  createMetric(
    args: CreateMetricCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreateMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOneTimeCheckoutSessionCommand}
   */
  createOneTimeCheckoutSession(
    args: CreateOneTimeCheckoutSessionCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreateOneTimeCheckoutSessionCommandOutput>;
  createOneTimeCheckoutSession(
    args: CreateOneTimeCheckoutSessionCommandInput,
    cb: (err: any, data?: CreateOneTimeCheckoutSessionCommandOutput) => void
  ): void;
  createOneTimeCheckoutSession(
    args: CreateOneTimeCheckoutSessionCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreateOneTimeCheckoutSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOneTimePriceCommand}
   */
  createOneTimePrice(
    args: CreateOneTimePriceCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreateOneTimePriceCommandOutput>;
  createOneTimePrice(
    args: CreateOneTimePriceCommandInput,
    cb: (err: any, data?: CreateOneTimePriceCommandOutput) => void
  ): void;
  createOneTimePrice(
    args: CreateOneTimePriceCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreateOneTimePriceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePlanCommand}
   */
  createPlan(
    args: CreatePlanCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreatePlanCommandOutput>;
  createPlan(
    args: CreatePlanCommandInput,
    cb: (err: any, data?: CreatePlanCommandOutput) => void
  ): void;
  createPlan(
    args: CreatePlanCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreatePlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubscriptionCheckoutSessionCommand}
   */
  createSubscriptionCheckoutSession(
    args: CreateSubscriptionCheckoutSessionCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<CreateSubscriptionCheckoutSessionCommandOutput>;
  createSubscriptionCheckoutSession(
    args: CreateSubscriptionCheckoutSessionCommandInput,
    cb: (err: any, data?: CreateSubscriptionCheckoutSessionCommandOutput) => void
  ): void;
  createSubscriptionCheckoutSession(
    args: CreateSubscriptionCheckoutSessionCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: CreateSubscriptionCheckoutSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAppCommand}
   */
  deleteApp(
    args: DeleteAppCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<DeleteAppCommandOutput>;
  deleteApp(
    args: DeleteAppCommandInput,
    cb: (err: any, data?: DeleteAppCommandOutput) => void
  ): void;
  deleteApp(
    args: DeleteAppCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: DeleteAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOneTimePriceCommand}
   */
  deleteOneTimePrice(
    args: DeleteOneTimePriceCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<DeleteOneTimePriceCommandOutput>;
  deleteOneTimePrice(
    args: DeleteOneTimePriceCommandInput,
    cb: (err: any, data?: DeleteOneTimePriceCommandOutput) => void
  ): void;
  deleteOneTimePrice(
    args: DeleteOneTimePriceCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: DeleteOneTimePriceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteThirdPartyCostCommand}
   */
  deleteThirdPartyCost(
    args: DeleteThirdPartyCostCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<DeleteThirdPartyCostCommandOutput>;
  deleteThirdPartyCost(
    args: DeleteThirdPartyCostCommandInput,
    cb: (err: any, data?: DeleteThirdPartyCostCommandOutput) => void
  ): void;
  deleteThirdPartyCost(
    args: DeleteThirdPartyCostCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: DeleteThirdPartyCostCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppCommand}
   */
  getApp(
    args: GetAppCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetAppCommandOutput>;
  getApp(
    args: GetAppCommandInput,
    cb: (err: any, data?: GetAppCommandOutput) => void
  ): void;
  getApp(
    args: GetAppCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetAppCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppInfraCostSummaryCommand}
   */
  getAppInfraCostSummary(
    args: GetAppInfraCostSummaryCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetAppInfraCostSummaryCommandOutput>;
  getAppInfraCostSummary(
    args: GetAppInfraCostSummaryCommandInput,
    cb: (err: any, data?: GetAppInfraCostSummaryCommandOutput) => void
  ): void;
  getAppInfraCostSummary(
    args: GetAppInfraCostSummaryCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetAppInfraCostSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppPaymentRegistrationCommand}
   */
  getAppPaymentRegistration(
    args: GetAppPaymentRegistrationCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetAppPaymentRegistrationCommandOutput>;
  getAppPaymentRegistration(
    args: GetAppPaymentRegistrationCommandInput,
    cb: (err: any, data?: GetAppPaymentRegistrationCommandOutput) => void
  ): void;
  getAppPaymentRegistration(
    args: GetAppPaymentRegistrationCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetAppPaymentRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppRevenueSummaryCommand}
   */
  getAppRevenueSummary(
    args: GetAppRevenueSummaryCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetAppRevenueSummaryCommandOutput>;
  getAppRevenueSummary(
    args: GetAppRevenueSummaryCommandInput,
    cb: (err: any, data?: GetAppRevenueSummaryCommandOutput) => void
  ): void;
  getAppRevenueSummary(
    args: GetAppRevenueSummaryCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetAppRevenueSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppSubscriptionSummaryCommand}
   */
  getAppSubscriptionSummary(
    args: GetAppSubscriptionSummaryCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetAppSubscriptionSummaryCommandOutput>;
  getAppSubscriptionSummary(
    args: GetAppSubscriptionSummaryCommandInput,
    cb: (err: any, data?: GetAppSubscriptionSummaryCommandOutput) => void
  ): void;
  getAppSubscriptionSummary(
    args: GetAppSubscriptionSummaryCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetAppSubscriptionSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppUsageSummaryCommand}
   */
  getAppUsageSummary(
    args: GetAppUsageSummaryCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetAppUsageSummaryCommandOutput>;
  getAppUsageSummary(
    args: GetAppUsageSummaryCommandInput,
    cb: (err: any, data?: GetAppUsageSummaryCommandOutput) => void
  ): void;
  getAppUsageSummary(
    args: GetAppUsageSummaryCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetAppUsageSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEntitlementDecisionCommand}
   */
  getEntitlementDecision(
    args: GetEntitlementDecisionCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetEntitlementDecisionCommandOutput>;
  getEntitlementDecision(
    args: GetEntitlementDecisionCommandInput,
    cb: (err: any, data?: GetEntitlementDecisionCommandOutput) => void
  ): void;
  getEntitlementDecision(
    args: GetEntitlementDecisionCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetEntitlementDecisionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetricCommand}
   */
  getMetric(
    args: GetMetricCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetMetricCommandOutput>;
  getMetric(
    args: GetMetricCommandInput,
    cb: (err: any, data?: GetMetricCommandOutput) => void
  ): void;
  getMetric(
    args: GetMetricCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetricUsageCommand}
   */
  getMetricUsage(
    args: GetMetricUsageCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetMetricUsageCommandOutput>;
  getMetricUsage(
    args: GetMetricUsageCommandInput,
    cb: (err: any, data?: GetMetricUsageCommandOutput) => void
  ): void;
  getMetricUsage(
    args: GetMetricUsageCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetMetricUsageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOneTimePriceCommand}
   */
  getOneTimePrice(
    args: GetOneTimePriceCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetOneTimePriceCommandOutput>;
  getOneTimePrice(
    args: GetOneTimePriceCommandInput,
    cb: (err: any, data?: GetOneTimePriceCommandOutput) => void
  ): void;
  getOneTimePrice(
    args: GetOneTimePriceCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetOneTimePriceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPlanCommand}
   */
  getPlan(
    args: GetPlanCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetPlanCommandOutput>;
  getPlan(
    args: GetPlanCommandInput,
    cb: (err: any, data?: GetPlanCommandOutput) => void
  ): void;
  getPlan(
    args: GetPlanCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPlanRecommendationCommand}
   */
  getPlanRecommendation(
    args: GetPlanRecommendationCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetPlanRecommendationCommandOutput>;
  getPlanRecommendation(
    args: GetPlanRecommendationCommandInput,
    cb: (err: any, data?: GetPlanRecommendationCommandOutput) => void
  ): void;
  getPlanRecommendation(
    args: GetPlanRecommendationCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetPlanRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubscriptionCommand}
   */
  getSubscription(
    args: GetSubscriptionCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetSubscriptionCommandOutput>;
  getSubscription(
    args: GetSubscriptionCommandInput,
    cb: (err: any, data?: GetSubscriptionCommandOutput) => void
  ): void;
  getSubscription(
    args: GetSubscriptionCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubscriptionHistoryCommand}
   */
  getSubscriptionHistory(
    args: GetSubscriptionHistoryCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetSubscriptionHistoryCommandOutput>;
  getSubscriptionHistory(
    args: GetSubscriptionHistoryCommandInput,
    cb: (err: any, data?: GetSubscriptionHistoryCommandOutput) => void
  ): void;
  getSubscriptionHistory(
    args: GetSubscriptionHistoryCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetSubscriptionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetThirdPartyCostCommand}
   */
  getThirdPartyCost(
    args: GetThirdPartyCostCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<GetThirdPartyCostCommandOutput>;
  getThirdPartyCost(
    args: GetThirdPartyCostCommandInput,
    cb: (err: any, data?: GetThirdPartyCostCommandOutput) => void
  ): void;
  getThirdPartyCost(
    args: GetThirdPartyCostCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: GetThirdPartyCostCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAppsCommand}
   */
  listApps(): Promise<ListAppsCommandOutput>;
  listApps(
    args: ListAppsCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ListAppsCommandOutput>;
  listApps(
    args: ListAppsCommandInput,
    cb: (err: any, data?: ListAppsCommandOutput) => void
  ): void;
  listApps(
    args: ListAppsCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ListAppsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMetricsCommand}
   */
  listMetrics(
    args: ListMetricsCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ListMetricsCommandOutput>;
  listMetrics(
    args: ListMetricsCommandInput,
    cb: (err: any, data?: ListMetricsCommandOutput) => void
  ): void;
  listMetrics(
    args: ListMetricsCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ListMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOneTimePricesCommand}
   */
  listOneTimePrices(
    args: ListOneTimePricesCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ListOneTimePricesCommandOutput>;
  listOneTimePrices(
    args: ListOneTimePricesCommandInput,
    cb: (err: any, data?: ListOneTimePricesCommandOutput) => void
  ): void;
  listOneTimePrices(
    args: ListOneTimePricesCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ListOneTimePricesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPlansCommand}
   */
  listPlans(
    args: ListPlansCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ListPlansCommandOutput>;
  listPlans(
    args: ListPlansCommandInput,
    cb: (err: any, data?: ListPlansCommandOutput) => void
  ): void;
  listPlans(
    args: ListPlansCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ListPlansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSubscriptionsCommand}
   */
  listSubscriptions(
    args: ListSubscriptionsCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ListSubscriptionsCommandOutput>;
  listSubscriptions(
    args: ListSubscriptionsCommandInput,
    cb: (err: any, data?: ListSubscriptionsCommandOutput) => void
  ): void;
  listSubscriptions(
    args: ListSubscriptionsCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ListSubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThirdPartyCostsCommand}
   */
  listThirdPartyCosts(
    args: ListThirdPartyCostsCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<ListThirdPartyCostsCommandOutput>;
  listThirdPartyCosts(
    args: ListThirdPartyCostsCommandInput,
    cb: (err: any, data?: ListThirdPartyCostsCommandOutput) => void
  ): void;
  listThirdPartyCosts(
    args: ListThirdPartyCostsCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: ListThirdPartyCostsCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishDraftCommand}
   */
  publishDraft(
    args: PublishDraftCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<PublishDraftCommandOutput>;
  publishDraft(
    args: PublishDraftCommandInput,
    cb: (err: any, data?: PublishDraftCommandOutput) => void
  ): void;
  publishDraft(
    args: PublishDraftCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: PublishDraftCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAwsServiceEventCommand}
   */
  putAwsServiceEvent(
    args: PutAwsServiceEventCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<PutAwsServiceEventCommandOutput>;
  putAwsServiceEvent(
    args: PutAwsServiceEventCommandInput,
    cb: (err: any, data?: PutAwsServiceEventCommandOutput) => void
  ): void;
  putAwsServiceEvent(
    args: PutAwsServiceEventCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: PutAwsServiceEventCommandOutput) => void
  ): void;

  /**
   * @see {@link PutCustomChargesCommand}
   */
  putCustomCharges(
    args: PutCustomChargesCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<PutCustomChargesCommandOutput>;
  putCustomCharges(
    args: PutCustomChargesCommandInput,
    cb: (err: any, data?: PutCustomChargesCommandOutput) => void
  ): void;
  putCustomCharges(
    args: PutCustomChargesCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: PutCustomChargesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEventCommand}
   */
  putEvent(
    args: PutEventCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<PutEventCommandOutput>;
  putEvent(
    args: PutEventCommandInput,
    cb: (err: any, data?: PutEventCommandOutput) => void
  ): void;
  putEvent(
    args: PutEventCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: PutEventCommandOutput) => void
  ): void;

  /**
   * @see {@link PutThirdPartyCostCommand}
   */
  putThirdPartyCost(
    args: PutThirdPartyCostCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<PutThirdPartyCostCommandOutput>;
  putThirdPartyCost(
    args: PutThirdPartyCostCommandInput,
    cb: (err: any, data?: PutThirdPartyCostCommandOutput) => void
  ): void;
  putThirdPartyCost(
    args: PutThirdPartyCostCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: PutThirdPartyCostCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAppCommand}
   */
  updateApp(
    args: UpdateAppCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<UpdateAppCommandOutput>;
  updateApp(
    args: UpdateAppCommandInput,
    cb: (err: any, data?: UpdateAppCommandOutput) => void
  ): void;
  updateApp(
    args: UpdateAppCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: UpdateAppCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAppPaymentRegistrationCommand}
   */
  updateAppPaymentRegistration(
    args: UpdateAppPaymentRegistrationCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<UpdateAppPaymentRegistrationCommandOutput>;
  updateAppPaymentRegistration(
    args: UpdateAppPaymentRegistrationCommandInput,
    cb: (err: any, data?: UpdateAppPaymentRegistrationCommandOutput) => void
  ): void;
  updateAppPaymentRegistration(
    args: UpdateAppPaymentRegistrationCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: UpdateAppPaymentRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMetricCommand}
   */
  updateMetric(
    args: UpdateMetricCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<UpdateMetricCommandOutput>;
  updateMetric(
    args: UpdateMetricCommandInput,
    cb: (err: any, data?: UpdateMetricCommandOutput) => void
  ): void;
  updateMetric(
    args: UpdateMetricCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: UpdateMetricCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOneTimePriceCommand}
   */
  updateOneTimePrice(
    args: UpdateOneTimePriceCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<UpdateOneTimePriceCommandOutput>;
  updateOneTimePrice(
    args: UpdateOneTimePriceCommandInput,
    cb: (err: any, data?: UpdateOneTimePriceCommandOutput) => void
  ): void;
  updateOneTimePrice(
    args: UpdateOneTimePriceCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: UpdateOneTimePriceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePlanCommand}
   */
  updatePlan(
    args: UpdatePlanCommandInput,
    options?: AppMonetizationRequestOptions
  ): Promise<UpdatePlanCommandOutput>;
  updatePlan(
    args: UpdatePlanCommandInput,
    cb: (err: any, data?: UpdatePlanCommandOutput) => void
  ): void;
  updatePlan(
    args: UpdatePlanCommandInput,
    options: AppMonetizationRequestOptions,
    cb: (err: any, data?: UpdatePlanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetricUsageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetMetricUsageCommandOutput}.
   */
  paginateGetMetricUsage(
    args: GetMetricUsageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetMetricUsageCommandOutput, NonNullable<GetMetricUsageCommandOutput["usage"]>[number]>;

  /**
   * @see {@link GetSubscriptionHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSubscriptionHistoryCommandOutput}.
   */
  paginateGetSubscriptionHistory(
    args: GetSubscriptionHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSubscriptionHistoryCommandOutput, NonNullable<GetSubscriptionHistoryCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListAppsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAppsCommandOutput}.
   */
  paginateListApps(
    args?: ListAppsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["apps"]>[number]>;

  /**
   * @see {@link ListMetricsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMetricsCommandOutput}.
   */
  paginateListMetrics(
    args: ListMetricsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMetricsCommandOutput, NonNullable<ListMetricsCommandOutput["metrics"]>[number]>;

  /**
   * @see {@link ListOneTimePricesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOneTimePricesCommandOutput}.
   */
  paginateListOneTimePrices(
    args: ListOneTimePricesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOneTimePricesCommandOutput, NonNullable<ListOneTimePricesCommandOutput["oneTimePrices"]>[number]>;

  /**
   * @see {@link ListPlansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPlansCommandOutput}.
   */
  paginateListPlans(
    args: ListPlansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPlansCommandOutput, NonNullable<ListPlansCommandOutput["plans"]>[number]>;

  /**
   * @see {@link ListSubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSubscriptionsCommandOutput}.
   */
  paginateListSubscriptions(
    args: ListSubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSubscriptionsCommandOutput, NonNullable<ListSubscriptionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListThirdPartyCostsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThirdPartyCostsCommandOutput}.
   */
  paginateListThirdPartyCosts(
    args: ListThirdPartyCostsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThirdPartyCostsCommandOutput, NonNullable<ListThirdPartyCostsCommandOutput["items"]>[number]>;
}

/**
 * AWS App Monetization is a billing and entitlement service for applications that you build on
 * AWS. You define pricing plans and usage metrics for an app, record usage as it occurs, and check
 * whether a user is entitled to a feature. Your users subscribe, pay, and manage their billing
 * through hosted pages that AWS App Monetization provides. The service also reports subscription,
 * usage, revenue, and AWS infrastructure cost analytics for each app.
 * @public
 */
export class AppMonetization extends AppMonetizationClient implements AppMonetization {}
createAggregatedClient(commands, AppMonetization, { paginators });
