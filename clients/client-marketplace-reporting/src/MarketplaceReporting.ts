// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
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
  ): Paginator<ListDataSubscriptionsCommandOutput>;
}

/**
 * <p>The Amazon Web Services Marketplace <code>GetBuyerDashboard</code> API enables you to get a procurement insights dashboard programmatically. The API gets the agreement and cost analysis dashboards with data for all of the Amazon Web Services accounts in your Amazon Web Services Organization. </p> <p>To use the Amazon Web Services Marketplace Reporting API, you must complete the following prerequisites:</p> <ul> <li> <p>Enable all features for your organization. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">Enabling all features for an organization with Organizations</a>, in the <i>Organizations User Guide</i>.</p> </li> <li> <p>Call the service as the Organizations management account or an account registered as a delegated administrator for the procurement insights service.</p> <p>For more information about management accounts, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tutorials_basic.html">Tutorial: Creating and configuring an organization</a> and <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs-manage_accounts_management.html">Managing the management account with Organizations</a>, both in the <i>Organizations User Guide</i>.</p> <p>For more information about delegated administrators, see <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/management-delegates.html">Using delegated administrators</a>, in the <i>Amazon Web Services Marketplace Buyer Guide</i>.</p> </li> <li> <p>Create an IAM policy that enables the <code>aws-marketplace:GetBuyerDashboard</code> and <code>organizations:DescribeOrganization</code> permissions. In addition, the management account requires the <code>organizations:EnableAWSServiceAccess</code> and <code>iam:CreateServiceLinkedRole</code> permissions to create. For more information about creating the policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html">Policies and permissions in Identity and Access Management</a>, in the <i>IAM User Guide</i>.</p> <note> <p>Access can be shared only by registering the desired linked account as a delegated administrator. That requires <code>organizations:RegisterDelegatedAdministrator</code> <code>organizations:ListDelegatedAdministrators</code> and <code>organizations:DeregisterDelegatedAdministrator</code> permissions.</p> </note> </li> <li> <p>Use the Amazon Web Services Marketplace console to create the <code>AWSServiceRoleForProcurementInsightsPolicy</code> service-linked role. The role enables Amazon Web Services Marketplace procurement visibility integration. The management account requires an IAM policy with the <code>organizations:EnableAWSServiceAccess</code> and <code>iam:CreateServiceLinkedRole</code> permissions to create the service-linked role and enable the service access. For more information, see <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/orgs-access-slr.html">Granting access to Organizations</a> and <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-service-linked-role-procurement.html">Service-linked role to share procurement data</a> in the <i>Amazon Web Services Marketplace Buyer Guide</i>.</p> </li> <li> <p>After creating the service-linked role, you must enable trusted access that grants Amazon Web Services Marketplace permission to access data from your Organizations. For more information, see <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/orgs-access-slr.html">Granting access to Organizations</a> in the <i>Amazon Web Services Marketplace Buyer Guide</i>.</p> </li> </ul>
 * @public
 */
export class MarketplaceReporting extends MarketplaceReportingClient implements MarketplaceReporting {}
createAggregatedClient(commands, MarketplaceReporting, { paginators });
