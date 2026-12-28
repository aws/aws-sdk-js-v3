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
import { paginateListDataSubscriptions } from "./pagination/ListDataSubscriptionsPaginator";
import { PartnerCentralAnalyticsClient } from "./PartnerCentralAnalyticsClient";

const commands = {
  CreateDataSubscriptionCommand,
  DeleteDataSubscriptionCommand,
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
export interface PartnerCentralAnalyticsRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface PartnerCentralAnalytics {
  /**
   * @see {@link CreateDataSubscriptionCommand}
   */
  createDataSubscription(
    args: CreateDataSubscriptionCommandInput,
    options?: PartnerCentralAnalyticsRequestOptions
  ): Promise<CreateDataSubscriptionCommandOutput>;
  createDataSubscription(
    args: CreateDataSubscriptionCommandInput,
    cb: (err: any, data?: CreateDataSubscriptionCommandOutput) => void
  ): void;
  createDataSubscription(
    args: CreateDataSubscriptionCommandInput,
    options: PartnerCentralAnalyticsRequestOptions,
    cb: (err: any, data?: CreateDataSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataSubscriptionCommand}
   */
  deleteDataSubscription(
    args: DeleteDataSubscriptionCommandInput,
    options?: PartnerCentralAnalyticsRequestOptions
  ): Promise<DeleteDataSubscriptionCommandOutput>;
  deleteDataSubscription(
    args: DeleteDataSubscriptionCommandInput,
    cb: (err: any, data?: DeleteDataSubscriptionCommandOutput) => void
  ): void;
  deleteDataSubscription(
    args: DeleteDataSubscriptionCommandInput,
    options: PartnerCentralAnalyticsRequestOptions,
    cb: (err: any, data?: DeleteDataSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataSubscriptionCommand}
   */
  getDataSubscription(
    args: GetDataSubscriptionCommandInput,
    options?: PartnerCentralAnalyticsRequestOptions
  ): Promise<GetDataSubscriptionCommandOutput>;
  getDataSubscription(
    args: GetDataSubscriptionCommandInput,
    cb: (err: any, data?: GetDataSubscriptionCommandOutput) => void
  ): void;
  getDataSubscription(
    args: GetDataSubscriptionCommandInput,
    options: PartnerCentralAnalyticsRequestOptions,
    cb: (err: any, data?: GetDataSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSubscriptionsCommand}
   */
  listDataSubscriptions(
    args: ListDataSubscriptionsCommandInput,
    options?: PartnerCentralAnalyticsRequestOptions
  ): Promise<ListDataSubscriptionsCommandOutput>;
  listDataSubscriptions(
    args: ListDataSubscriptionsCommandInput,
    cb: (err: any, data?: ListDataSubscriptionsCommandOutput) => void
  ): void;
  listDataSubscriptions(
    args: ListDataSubscriptionsCommandInput,
    options: PartnerCentralAnalyticsRequestOptions,
    cb: (err: any, data?: ListDataSubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: PartnerCentralAnalyticsRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: PartnerCentralAnalyticsRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: PartnerCentralAnalyticsRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: PartnerCentralAnalyticsRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: PartnerCentralAnalyticsRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: PartnerCentralAnalyticsRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataSubscriptionsCommandOutput}.
   */
  paginateListDataSubscriptions(
    args: ListDataSubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataSubscriptionsCommandOutput, NonNullable<ListDataSubscriptionsCommandOutput["dataSubscriptions"]>[number]>;
}

/**
 * Partner Central Analytics Service
 * @public
 */
export class PartnerCentralAnalytics extends PartnerCentralAnalyticsClient implements PartnerCentralAnalytics {}
createAggregatedClient(commands, PartnerCentralAnalytics, { paginators });
