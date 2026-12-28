// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type BatchUpdateRecommendationResourceExclusionCommandInput,
  type BatchUpdateRecommendationResourceExclusionCommandOutput,
  BatchUpdateRecommendationResourceExclusionCommand,
} from "./commands/BatchUpdateRecommendationResourceExclusionCommand";
import {
  type GetOrganizationRecommendationCommandInput,
  type GetOrganizationRecommendationCommandOutput,
  GetOrganizationRecommendationCommand,
} from "./commands/GetOrganizationRecommendationCommand";
import {
  type GetRecommendationCommandInput,
  type GetRecommendationCommandOutput,
  GetRecommendationCommand,
} from "./commands/GetRecommendationCommand";
import {
  type ListChecksCommandInput,
  type ListChecksCommandOutput,
  ListChecksCommand,
} from "./commands/ListChecksCommand";
import {
  type ListOrganizationRecommendationAccountsCommandInput,
  type ListOrganizationRecommendationAccountsCommandOutput,
  ListOrganizationRecommendationAccountsCommand,
} from "./commands/ListOrganizationRecommendationAccountsCommand";
import {
  type ListOrganizationRecommendationResourcesCommandInput,
  type ListOrganizationRecommendationResourcesCommandOutput,
  ListOrganizationRecommendationResourcesCommand,
} from "./commands/ListOrganizationRecommendationResourcesCommand";
import {
  type ListOrganizationRecommendationsCommandInput,
  type ListOrganizationRecommendationsCommandOutput,
  ListOrganizationRecommendationsCommand,
} from "./commands/ListOrganizationRecommendationsCommand";
import {
  type ListRecommendationResourcesCommandInput,
  type ListRecommendationResourcesCommandOutput,
  ListRecommendationResourcesCommand,
} from "./commands/ListRecommendationResourcesCommand";
import {
  type ListRecommendationsCommandInput,
  type ListRecommendationsCommandOutput,
  ListRecommendationsCommand,
} from "./commands/ListRecommendationsCommand";
import {
  type ListRecommendationsForResourceCommandInput,
  type ListRecommendationsForResourceCommandOutput,
  ListRecommendationsForResourceCommand,
} from "./commands/ListRecommendationsForResourceCommand";
import {
  type UpdateOrganizationRecommendationLifecycleCommandInput,
  type UpdateOrganizationRecommendationLifecycleCommandOutput,
  UpdateOrganizationRecommendationLifecycleCommand,
} from "./commands/UpdateOrganizationRecommendationLifecycleCommand";
import {
  type UpdateRecommendationLifecycleCommandInput,
  type UpdateRecommendationLifecycleCommandOutput,
  UpdateRecommendationLifecycleCommand,
} from "./commands/UpdateRecommendationLifecycleCommand";
import { paginateListChecks } from "./pagination/ListChecksPaginator";
import {
  paginateListOrganizationRecommendationAccounts,
} from "./pagination/ListOrganizationRecommendationAccountsPaginator";
import {
  paginateListOrganizationRecommendationResources,
} from "./pagination/ListOrganizationRecommendationResourcesPaginator";
import { paginateListOrganizationRecommendations } from "./pagination/ListOrganizationRecommendationsPaginator";
import { paginateListRecommendationResources } from "./pagination/ListRecommendationResourcesPaginator";
import { paginateListRecommendationsForResource } from "./pagination/ListRecommendationsForResourcePaginator";
import { paginateListRecommendations } from "./pagination/ListRecommendationsPaginator";
import { TrustedAdvisorClient } from "./TrustedAdvisorClient";

const commands = {
  BatchUpdateRecommendationResourceExclusionCommand,
  GetOrganizationRecommendationCommand,
  GetRecommendationCommand,
  ListChecksCommand,
  ListOrganizationRecommendationAccountsCommand,
  ListOrganizationRecommendationResourcesCommand,
  ListOrganizationRecommendationsCommand,
  ListRecommendationResourcesCommand,
  ListRecommendationsCommand,
  ListRecommendationsForResourceCommand,
  UpdateOrganizationRecommendationLifecycleCommand,
  UpdateRecommendationLifecycleCommand,
};
const paginators = {
  paginateListChecks,
  paginateListOrganizationRecommendationAccounts,
  paginateListOrganizationRecommendationResources,
  paginateListOrganizationRecommendations,
  paginateListRecommendationResources,
  paginateListRecommendations,
  paginateListRecommendationsForResource,
};

/**
 * @public
 */
export interface TrustedAdvisorRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface TrustedAdvisor {
  /**
   * @see {@link BatchUpdateRecommendationResourceExclusionCommand}
   */
  batchUpdateRecommendationResourceExclusion(
    args: BatchUpdateRecommendationResourceExclusionCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<BatchUpdateRecommendationResourceExclusionCommandOutput>;
  batchUpdateRecommendationResourceExclusion(
    args: BatchUpdateRecommendationResourceExclusionCommandInput,
    cb: (err: any, data?: BatchUpdateRecommendationResourceExclusionCommandOutput) => void
  ): void;
  batchUpdateRecommendationResourceExclusion(
    args: BatchUpdateRecommendationResourceExclusionCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: BatchUpdateRecommendationResourceExclusionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOrganizationRecommendationCommand}
   */
  getOrganizationRecommendation(
    args: GetOrganizationRecommendationCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<GetOrganizationRecommendationCommandOutput>;
  getOrganizationRecommendation(
    args: GetOrganizationRecommendationCommandInput,
    cb: (err: any, data?: GetOrganizationRecommendationCommandOutput) => void
  ): void;
  getOrganizationRecommendation(
    args: GetOrganizationRecommendationCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: GetOrganizationRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRecommendationCommand}
   */
  getRecommendation(
    args: GetRecommendationCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<GetRecommendationCommandOutput>;
  getRecommendation(
    args: GetRecommendationCommandInput,
    cb: (err: any, data?: GetRecommendationCommandOutput) => void
  ): void;
  getRecommendation(
    args: GetRecommendationCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: GetRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChecksCommand}
   */
  listChecks(): Promise<ListChecksCommandOutput>;
  listChecks(
    args: ListChecksCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<ListChecksCommandOutput>;
  listChecks(
    args: ListChecksCommandInput,
    cb: (err: any, data?: ListChecksCommandOutput) => void
  ): void;
  listChecks(
    args: ListChecksCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: ListChecksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationRecommendationAccountsCommand}
   */
  listOrganizationRecommendationAccounts(
    args: ListOrganizationRecommendationAccountsCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<ListOrganizationRecommendationAccountsCommandOutput>;
  listOrganizationRecommendationAccounts(
    args: ListOrganizationRecommendationAccountsCommandInput,
    cb: (err: any, data?: ListOrganizationRecommendationAccountsCommandOutput) => void
  ): void;
  listOrganizationRecommendationAccounts(
    args: ListOrganizationRecommendationAccountsCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: ListOrganizationRecommendationAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationRecommendationResourcesCommand}
   */
  listOrganizationRecommendationResources(
    args: ListOrganizationRecommendationResourcesCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<ListOrganizationRecommendationResourcesCommandOutput>;
  listOrganizationRecommendationResources(
    args: ListOrganizationRecommendationResourcesCommandInput,
    cb: (err: any, data?: ListOrganizationRecommendationResourcesCommandOutput) => void
  ): void;
  listOrganizationRecommendationResources(
    args: ListOrganizationRecommendationResourcesCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: ListOrganizationRecommendationResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationRecommendationsCommand}
   */
  listOrganizationRecommendations(): Promise<ListOrganizationRecommendationsCommandOutput>;
  listOrganizationRecommendations(
    args: ListOrganizationRecommendationsCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<ListOrganizationRecommendationsCommandOutput>;
  listOrganizationRecommendations(
    args: ListOrganizationRecommendationsCommandInput,
    cb: (err: any, data?: ListOrganizationRecommendationsCommandOutput) => void
  ): void;
  listOrganizationRecommendations(
    args: ListOrganizationRecommendationsCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: ListOrganizationRecommendationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecommendationResourcesCommand}
   */
  listRecommendationResources(
    args: ListRecommendationResourcesCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<ListRecommendationResourcesCommandOutput>;
  listRecommendationResources(
    args: ListRecommendationResourcesCommandInput,
    cb: (err: any, data?: ListRecommendationResourcesCommandOutput) => void
  ): void;
  listRecommendationResources(
    args: ListRecommendationResourcesCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: ListRecommendationResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecommendationsCommand}
   */
  listRecommendations(): Promise<ListRecommendationsCommandOutput>;
  listRecommendations(
    args: ListRecommendationsCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<ListRecommendationsCommandOutput>;
  listRecommendations(
    args: ListRecommendationsCommandInput,
    cb: (err: any, data?: ListRecommendationsCommandOutput) => void
  ): void;
  listRecommendations(
    args: ListRecommendationsCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: ListRecommendationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecommendationsForResourceCommand}
   */
  listRecommendationsForResource(
    args: ListRecommendationsForResourceCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<ListRecommendationsForResourceCommandOutput>;
  listRecommendationsForResource(
    args: ListRecommendationsForResourceCommandInput,
    cb: (err: any, data?: ListRecommendationsForResourceCommandOutput) => void
  ): void;
  listRecommendationsForResource(
    args: ListRecommendationsForResourceCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: ListRecommendationsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOrganizationRecommendationLifecycleCommand}
   */
  updateOrganizationRecommendationLifecycle(
    args: UpdateOrganizationRecommendationLifecycleCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<UpdateOrganizationRecommendationLifecycleCommandOutput>;
  updateOrganizationRecommendationLifecycle(
    args: UpdateOrganizationRecommendationLifecycleCommandInput,
    cb: (err: any, data?: UpdateOrganizationRecommendationLifecycleCommandOutput) => void
  ): void;
  updateOrganizationRecommendationLifecycle(
    args: UpdateOrganizationRecommendationLifecycleCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: UpdateOrganizationRecommendationLifecycleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRecommendationLifecycleCommand}
   */
  updateRecommendationLifecycle(
    args: UpdateRecommendationLifecycleCommandInput,
    options?: TrustedAdvisorRequestOptions
  ): Promise<UpdateRecommendationLifecycleCommandOutput>;
  updateRecommendationLifecycle(
    args: UpdateRecommendationLifecycleCommandInput,
    cb: (err: any, data?: UpdateRecommendationLifecycleCommandOutput) => void
  ): void;
  updateRecommendationLifecycle(
    args: UpdateRecommendationLifecycleCommandInput,
    options: TrustedAdvisorRequestOptions,
    cb: (err: any, data?: UpdateRecommendationLifecycleCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChecksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListChecksCommandOutput}.
   */
  paginateListChecks(
    args?: ListChecksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListChecksCommandOutput, NonNullable<ListChecksCommandOutput["checkSummaries"]>[number]>;

  /**
   * @see {@link ListOrganizationRecommendationAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOrganizationRecommendationAccountsCommandOutput}.
   */
  paginateListOrganizationRecommendationAccounts(
    args: ListOrganizationRecommendationAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOrganizationRecommendationAccountsCommandOutput, NonNullable<ListOrganizationRecommendationAccountsCommandOutput["accountRecommendationLifecycleSummaries"]>[number]>;

  /**
   * @see {@link ListOrganizationRecommendationResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOrganizationRecommendationResourcesCommandOutput}.
   */
  paginateListOrganizationRecommendationResources(
    args: ListOrganizationRecommendationResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOrganizationRecommendationResourcesCommandOutput, NonNullable<ListOrganizationRecommendationResourcesCommandOutput["organizationRecommendationResourceSummaries"]>[number]>;

  /**
   * @see {@link ListOrganizationRecommendationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOrganizationRecommendationsCommandOutput}.
   */
  paginateListOrganizationRecommendations(
    args?: ListOrganizationRecommendationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOrganizationRecommendationsCommandOutput, NonNullable<ListOrganizationRecommendationsCommandOutput["organizationRecommendationSummaries"]>[number]>;

  /**
   * @see {@link ListRecommendationResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecommendationResourcesCommandOutput}.
   */
  paginateListRecommendationResources(
    args: ListRecommendationResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRecommendationResourcesCommandOutput, NonNullable<ListRecommendationResourcesCommandOutput["recommendationResourceSummaries"]>[number]>;

  /**
   * @see {@link ListRecommendationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecommendationsCommandOutput}.
   */
  paginateListRecommendations(
    args?: ListRecommendationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRecommendationsCommandOutput, NonNullable<ListRecommendationsCommandOutput["recommendationSummaries"]>[number]>;

  /**
   * @see {@link ListRecommendationsForResourceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecommendationsForResourceCommandOutput}.
   */
  paginateListRecommendationsForResource(
    args: ListRecommendationsForResourceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRecommendationsForResourceCommandOutput, NonNullable<ListRecommendationsForResourceCommandOutput["recommendationForResourceSummaries"]>[number]>;
}

/**
 * TrustedAdvisor Public API
 *
 * @public
 */
export class TrustedAdvisor extends TrustedAdvisorClient implements TrustedAdvisor {}
createAggregatedClient(commands, TrustedAdvisor, { paginators });
