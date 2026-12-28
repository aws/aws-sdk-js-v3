// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CreateDataSubscriptionCommandInput,
  type CreateDataSubscriptionCommandOutput,
  CreateDataSubscriptionCommand,
} from "./commands/CreateDataSubscriptionCommand";
import {
  type DeleteDataSubscriptionCommandInput,
  type DeleteDataSubscriptionCommandOutput,
  DeleteDataSubscriptionCommand,
} from "./commands/DeleteDataSubscriptionCommand";
import {
  type GetBuyerDashboardCommandInput,
  type GetBuyerDashboardCommandOutput,
  GetBuyerDashboardCommand,
} from "./commands/GetBuyerDashboardCommand";
import {
  type GetDataSubscriptionCommandInput,
  type GetDataSubscriptionCommandOutput,
  GetDataSubscriptionCommand,
} from "./commands/GetDataSubscriptionCommand";
import {
  type ListDataSubscriptionsCommandInput,
  type ListDataSubscriptionsCommandOutput,
  ListDataSubscriptionsCommand,
} from "./commands/ListDataSubscriptionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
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
import { MarketplaceReportingClient } from "./MarketplaceReportingClient";
import { paginateListDataSubscriptions } from "./pagination/ListDataSubscriptionsPaginator";

const commands = {
  CreateDataSubscriptionCommand,
  DeleteDataSubscriptionCommand,
  GetBuyerDashboardCommand,
  GetDataSubscriptionCommand,
  ListDataSubscriptionsCommand,
  ListTagsForResourceCommand,
  TagResourceCommand,
  UntagResourceCommand,
};
const paginators = {
  paginateListDataSubscriptions,
};

/**
 * @public
 */
export interface MarketplaceReportingRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface MarketplaceReporting {
  /**
   * @see {@link CreateDataSubscriptionCommand}
   */
  createDataSubscription(
    args: CreateDataSubscriptionCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<CreateDataSubscriptionCommandOutput>;
  createDataSubscription(
    args: CreateDataSubscriptionCommandInput,
    cb: (err: any, data?: CreateDataSubscriptionCommandOutput) => void
  ): void;
  createDataSubscription(
    args: CreateDataSubscriptionCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: CreateDataSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataSubscriptionCommand}
   */
  deleteDataSubscription(
    args: DeleteDataSubscriptionCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<DeleteDataSubscriptionCommandOutput>;
  deleteDataSubscription(
    args: DeleteDataSubscriptionCommandInput,
    cb: (err: any, data?: DeleteDataSubscriptionCommandOutput) => void
  ): void;
  deleteDataSubscription(
    args: DeleteDataSubscriptionCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: DeleteDataSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBuyerDashboardCommand}
   */
  getBuyerDashboard(
    args: GetBuyerDashboardCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<GetBuyerDashboardCommandOutput>;
  getBuyerDashboard(
    args: GetBuyerDashboardCommandInput,
    cb: (err: any, data?: GetBuyerDashboardCommandOutput) => void
  ): void;
  getBuyerDashboard(
    args: GetBuyerDashboardCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: GetBuyerDashboardCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataSubscriptionCommand}
   */
  getDataSubscription(
    args: GetDataSubscriptionCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<GetDataSubscriptionCommandOutput>;
  getDataSubscription(
    args: GetDataSubscriptionCommandInput,
    cb: (err: any, data?: GetDataSubscriptionCommandOutput) => void
  ): void;
  getDataSubscription(
    args: GetDataSubscriptionCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: GetDataSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSubscriptionsCommand}
   */
  listDataSubscriptions(): Promise<ListDataSubscriptionsCommandOutput>;
  listDataSubscriptions(
    args: ListDataSubscriptionsCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<ListDataSubscriptionsCommandOutput>;
  listDataSubscriptions(
    args: ListDataSubscriptionsCommandInput,
    cb: (err: any, data?: ListDataSubscriptionsCommandOutput) => void
  ): void;
  listDataSubscriptions(
    args: ListDataSubscriptionsCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: ListDataSubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: MarketplaceReportingRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: MarketplaceReportingRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataSubscriptionsCommandOutput}.
   */
  paginateListDataSubscriptions(
    args?: ListDataSubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataSubscriptionsCommandOutput, NonNullable<ListDataSubscriptionsCommandOutput["dataSubscriptions"]>[number]>;
}

/**
 * The Amazon Web Services Marketplace `GetBuyerDashboard` API enables you to get a procurement insights dashboard programmatically. The
 * API gets the agreement and cost analysis dashboards with data for all of the Amazon Web Services accounts in your Amazon Web Services
 * Organization.
 *
 * To use the Amazon Web Services Marketplace Reporting API, you must complete the following prerequisites:
 *
 * - Enable all features for your organization. For more information, see [Enabling all features for an organization with
 *   Organizations](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html), in
 *   the *Organizations User Guide*.
 * - Call the service as the Organizations management account or an account registered as a delegated administrator for the procurement
 *   insights service.
 *
 *   For more information about management accounts, see [Tutorial: Creating and configuring an
 *   organization](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tutorials_basic.html) and [Managing the management
 *   account with Organizations](https://docs.aws.amazon.com/organizations/latest/userguide/orgs-manage_accounts_management.html), both in
 *   the *Organizations User Guide*.
 *
 *   For more information about delegated administrators, see [Using delegated
 *   administrators](https://docs.aws.amazon.com/marketplace/latest/buyerguide/management-delegates.html), in the *Amazon Web Services
 *   Marketplace Buyer Guide*.
 * - Create an IAM policy that enables the `aws-marketplace:GetBuyerDashboard` and `organizations:DescribeOrganization` permissions. In
 *   addition, the management account requires the `organizations:EnableAWSServiceAccess` and `iam:CreateServiceLinkedRole` permissions to
 *   create. For more information about creating the policy, see [Policies and permissions in Identity and Access
 *   Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html), in the *IAM User Guide*.
 *
 *   > **Note:** Access can be shared only by registering the desired linked account as a delegated administrator. That requires
 *   `organizations:RegisterDelegatedAdministrator` `organizations:ListDelegatedAdministrators` and
 *   `organizations:DeregisterDelegatedAdministrator` permissions.
 * - Use the Amazon Web Services Marketplace console to create the `AWSServiceRoleForProcurementInsightsPolicy` service-linked role. The
 *   role enables Amazon Web Services Marketplace procurement visibility integration. The management account requires an IAM policy with
 *   the `organizations:EnableAWSServiceAccess` and `iam:CreateServiceLinkedRole` permissions to create the service-linked role and enable
 *   the service access. For more information, see [Granting access to
 *   Organizations](https://docs.aws.amazon.com/marketplace/latest/buyerguide/orgs-access-slr.html) and [Service-linked role to share
 *   procurement data](https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-service-linked-role-procurement.html) in
 *   the *Amazon Web Services Marketplace Buyer Guide*.
 * - After creating the service-linked role, you must enable trusted access that grants Amazon Web Services Marketplace permission to
 *   access data from your Organizations. For more information, see [Granting access to
 *   Organizations](https://docs.aws.amazon.com/marketplace/latest/buyerguide/orgs-access-slr.html) in the *Amazon Web Services
 *   Marketplace Buyer Guide*.
 *
 * @public
 */
export class MarketplaceReporting extends MarketplaceReportingClient implements MarketplaceReporting {}
createAggregatedClient(commands, MarketplaceReporting, { paginators });
