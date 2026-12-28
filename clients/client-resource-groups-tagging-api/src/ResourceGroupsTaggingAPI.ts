// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type DescribeReportCreationCommandInput,
  type DescribeReportCreationCommandOutput,
  DescribeReportCreationCommand,
} from "./commands/DescribeReportCreationCommand";
import {
  type GetComplianceSummaryCommandInput,
  type GetComplianceSummaryCommandOutput,
  GetComplianceSummaryCommand,
} from "./commands/GetComplianceSummaryCommand";
import {
  type GetResourcesCommandInput,
  type GetResourcesCommandOutput,
  GetResourcesCommand,
} from "./commands/GetResourcesCommand";
import {
  type GetTagKeysCommandInput,
  type GetTagKeysCommandOutput,
  GetTagKeysCommand,
} from "./commands/GetTagKeysCommand";
import {
  type GetTagValuesCommandInput,
  type GetTagValuesCommandOutput,
  GetTagValuesCommand,
} from "./commands/GetTagValuesCommand";
import {
  type ListRequiredTagsCommandInput,
  type ListRequiredTagsCommandOutput,
  ListRequiredTagsCommand,
} from "./commands/ListRequiredTagsCommand";
import {
  type StartReportCreationCommandInput,
  type StartReportCreationCommandOutput,
  StartReportCreationCommand,
} from "./commands/StartReportCreationCommand";
import {
  type TagResourcesCommandInput,
  type TagResourcesCommandOutput,
  TagResourcesCommand,
} from "./commands/TagResourcesCommand";
import {
  type UntagResourcesCommandInput,
  type UntagResourcesCommandOutput,
  UntagResourcesCommand,
} from "./commands/UntagResourcesCommand";
import { paginateGetComplianceSummary } from "./pagination/GetComplianceSummaryPaginator";
import { paginateGetResources } from "./pagination/GetResourcesPaginator";
import { paginateGetTagKeys } from "./pagination/GetTagKeysPaginator";
import { paginateGetTagValues } from "./pagination/GetTagValuesPaginator";
import { paginateListRequiredTags } from "./pagination/ListRequiredTagsPaginator";
import { ResourceGroupsTaggingAPIClient } from "./ResourceGroupsTaggingAPIClient";

const commands = {
  DescribeReportCreationCommand,
  GetComplianceSummaryCommand,
  GetResourcesCommand,
  GetTagKeysCommand,
  GetTagValuesCommand,
  ListRequiredTagsCommand,
  StartReportCreationCommand,
  TagResourcesCommand,
  UntagResourcesCommand,
};
const paginators = {
  paginateGetComplianceSummary,
  paginateGetResources,
  paginateGetTagKeys,
  paginateGetTagValues,
  paginateListRequiredTags,
};

/**
 * @public
 */
export interface ResourceGroupsTaggingAPIRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ResourceGroupsTaggingAPI {
  /**
   * @see {@link DescribeReportCreationCommand}
   */
  describeReportCreation(): Promise<DescribeReportCreationCommandOutput>;
  describeReportCreation(
    args: DescribeReportCreationCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<DescribeReportCreationCommandOutput>;
  describeReportCreation(
    args: DescribeReportCreationCommandInput,
    cb: (err: any, data?: DescribeReportCreationCommandOutput) => void
  ): void;
  describeReportCreation(
    args: DescribeReportCreationCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: DescribeReportCreationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComplianceSummaryCommand}
   */
  getComplianceSummary(): Promise<GetComplianceSummaryCommandOutput>;
  getComplianceSummary(
    args: GetComplianceSummaryCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<GetComplianceSummaryCommandOutput>;
  getComplianceSummary(
    args: GetComplianceSummaryCommandInput,
    cb: (err: any, data?: GetComplianceSummaryCommandOutput) => void
  ): void;
  getComplianceSummary(
    args: GetComplianceSummaryCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: GetComplianceSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcesCommand}
   */
  getResources(): Promise<GetResourcesCommandOutput>;
  getResources(
    args: GetResourcesCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<GetResourcesCommandOutput>;
  getResources(
    args: GetResourcesCommandInput,
    cb: (err: any, data?: GetResourcesCommandOutput) => void
  ): void;
  getResources(
    args: GetResourcesCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: GetResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTagKeysCommand}
   */
  getTagKeys(): Promise<GetTagKeysCommandOutput>;
  getTagKeys(
    args: GetTagKeysCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<GetTagKeysCommandOutput>;
  getTagKeys(
    args: GetTagKeysCommandInput,
    cb: (err: any, data?: GetTagKeysCommandOutput) => void
  ): void;
  getTagKeys(
    args: GetTagKeysCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: GetTagKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTagValuesCommand}
   */
  getTagValues(
    args: GetTagValuesCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<GetTagValuesCommandOutput>;
  getTagValues(
    args: GetTagValuesCommandInput,
    cb: (err: any, data?: GetTagValuesCommandOutput) => void
  ): void;
  getTagValues(
    args: GetTagValuesCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: GetTagValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRequiredTagsCommand}
   */
  listRequiredTags(): Promise<ListRequiredTagsCommandOutput>;
  listRequiredTags(
    args: ListRequiredTagsCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<ListRequiredTagsCommandOutput>;
  listRequiredTags(
    args: ListRequiredTagsCommandInput,
    cb: (err: any, data?: ListRequiredTagsCommandOutput) => void
  ): void;
  listRequiredTags(
    args: ListRequiredTagsCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: ListRequiredTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartReportCreationCommand}
   */
  startReportCreation(
    args: StartReportCreationCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<StartReportCreationCommandOutput>;
  startReportCreation(
    args: StartReportCreationCommandInput,
    cb: (err: any, data?: StartReportCreationCommandOutput) => void
  ): void;
  startReportCreation(
    args: StartReportCreationCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: StartReportCreationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourcesCommand}
   */
  tagResources(
    args: TagResourcesCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<TagResourcesCommandOutput>;
  tagResources(
    args: TagResourcesCommandInput,
    cb: (err: any, data?: TagResourcesCommandOutput) => void
  ): void;
  tagResources(
    args: TagResourcesCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: TagResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourcesCommand}
   */
  untagResources(
    args: UntagResourcesCommandInput,
    options?: ResourceGroupsTaggingAPIRequestOptions
  ): Promise<UntagResourcesCommandOutput>;
  untagResources(
    args: UntagResourcesCommandInput,
    cb: (err: any, data?: UntagResourcesCommandOutput) => void
  ): void;
  untagResources(
    args: UntagResourcesCommandInput,
    options: ResourceGroupsTaggingAPIRequestOptions,
    cb: (err: any, data?: UntagResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComplianceSummaryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetComplianceSummaryCommandOutput}.
   */
  paginateGetComplianceSummary(
    args?: GetComplianceSummaryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetComplianceSummaryCommandOutput, NonNullable<GetComplianceSummaryCommandOutput["SummaryList"]>[number]>;

  /**
   * @see {@link GetResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetResourcesCommandOutput}.
   */
  paginateGetResources(
    args?: GetResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetResourcesCommandOutput, NonNullable<GetResourcesCommandOutput["ResourceTagMappingList"]>[number]>;

  /**
   * @see {@link GetTagKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTagKeysCommandOutput}.
   */
  paginateGetTagKeys(
    args?: GetTagKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTagKeysCommandOutput, NonNullable<GetTagKeysCommandOutput["TagKeys"]>[number]>;

  /**
   * @see {@link GetTagValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTagValuesCommandOutput}.
   */
  paginateGetTagValues(
    args: GetTagValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTagValuesCommandOutput, NonNullable<GetTagValuesCommandOutput["TagValues"]>[number]>;

  /**
   * @see {@link ListRequiredTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRequiredTagsCommandOutput}.
   */
  paginateListRequiredTags(
    args?: ListRequiredTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRequiredTagsCommandOutput, NonNullable<ListRequiredTagsCommandOutput["RequiredTags"]>[number]>;
}

/**
 * Resource Groups Tagging API
 *
 * @public
 */
export class ResourceGroupsTaggingAPI extends ResourceGroupsTaggingAPIClient implements ResourceGroupsTaggingAPI {}
createAggregatedClient(commands, ResourceGroupsTaggingAPI, { paginators });
