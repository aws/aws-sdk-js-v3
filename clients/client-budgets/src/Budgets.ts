// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import { BudgetsClient } from "./BudgetsClient";
import {
  type CreateBudgetActionCommandInput,
  type CreateBudgetActionCommandOutput,
  CreateBudgetActionCommand,
} from "./commands/CreateBudgetActionCommand";
import {
  type CreateBudgetCommandInput,
  type CreateBudgetCommandOutput,
  CreateBudgetCommand,
} from "./commands/CreateBudgetCommand";
import {
  type CreateNotificationCommandInput,
  type CreateNotificationCommandOutput,
  CreateNotificationCommand,
} from "./commands/CreateNotificationCommand";
import {
  type CreateSubscriberCommandInput,
  type CreateSubscriberCommandOutput,
  CreateSubscriberCommand,
} from "./commands/CreateSubscriberCommand";
import {
  type DeleteBudgetActionCommandInput,
  type DeleteBudgetActionCommandOutput,
  DeleteBudgetActionCommand,
} from "./commands/DeleteBudgetActionCommand";
import {
  type DeleteBudgetCommandInput,
  type DeleteBudgetCommandOutput,
  DeleteBudgetCommand,
} from "./commands/DeleteBudgetCommand";
import {
  type DeleteNotificationCommandInput,
  type DeleteNotificationCommandOutput,
  DeleteNotificationCommand,
} from "./commands/DeleteNotificationCommand";
import {
  type DeleteSubscriberCommandInput,
  type DeleteSubscriberCommandOutput,
  DeleteSubscriberCommand,
} from "./commands/DeleteSubscriberCommand";
import {
  type DescribeBudgetActionCommandInput,
  type DescribeBudgetActionCommandOutput,
  DescribeBudgetActionCommand,
} from "./commands/DescribeBudgetActionCommand";
import {
  type DescribeBudgetActionHistoriesCommandInput,
  type DescribeBudgetActionHistoriesCommandOutput,
  DescribeBudgetActionHistoriesCommand,
} from "./commands/DescribeBudgetActionHistoriesCommand";
import {
  type DescribeBudgetActionsForAccountCommandInput,
  type DescribeBudgetActionsForAccountCommandOutput,
  DescribeBudgetActionsForAccountCommand,
} from "./commands/DescribeBudgetActionsForAccountCommand";
import {
  type DescribeBudgetActionsForBudgetCommandInput,
  type DescribeBudgetActionsForBudgetCommandOutput,
  DescribeBudgetActionsForBudgetCommand,
} from "./commands/DescribeBudgetActionsForBudgetCommand";
import {
  type DescribeBudgetCommandInput,
  type DescribeBudgetCommandOutput,
  DescribeBudgetCommand,
} from "./commands/DescribeBudgetCommand";
import {
  type DescribeBudgetNotificationsForAccountCommandInput,
  type DescribeBudgetNotificationsForAccountCommandOutput,
  DescribeBudgetNotificationsForAccountCommand,
} from "./commands/DescribeBudgetNotificationsForAccountCommand";
import {
  type DescribeBudgetPerformanceHistoryCommandInput,
  type DescribeBudgetPerformanceHistoryCommandOutput,
  DescribeBudgetPerformanceHistoryCommand,
} from "./commands/DescribeBudgetPerformanceHistoryCommand";
import {
  type DescribeBudgetsCommandInput,
  type DescribeBudgetsCommandOutput,
  DescribeBudgetsCommand,
} from "./commands/DescribeBudgetsCommand";
import {
  type DescribeBudgetSpendCommandInput,
  type DescribeBudgetSpendCommandOutput,
  DescribeBudgetSpendCommand,
} from "./commands/DescribeBudgetSpendCommand";
import {
  type DescribeBudgetSpendForPrincipalCommandInput,
  type DescribeBudgetSpendForPrincipalCommandOutput,
  DescribeBudgetSpendForPrincipalCommand,
} from "./commands/DescribeBudgetSpendForPrincipalCommand";
import {
  type DescribeNotificationsForBudgetCommandInput,
  type DescribeNotificationsForBudgetCommandOutput,
  DescribeNotificationsForBudgetCommand,
} from "./commands/DescribeNotificationsForBudgetCommand";
import {
  type DescribeSubscribersForNotificationCommandInput,
  type DescribeSubscribersForNotificationCommandOutput,
  DescribeSubscribersForNotificationCommand,
} from "./commands/DescribeSubscribersForNotificationCommand";
import {
  type ExecuteBudgetActionCommandInput,
  type ExecuteBudgetActionCommandOutput,
  ExecuteBudgetActionCommand,
} from "./commands/ExecuteBudgetActionCommand";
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
import {
  type UpdateBudgetActionCommandInput,
  type UpdateBudgetActionCommandOutput,
  UpdateBudgetActionCommand,
} from "./commands/UpdateBudgetActionCommand";
import {
  type UpdateBudgetCommandInput,
  type UpdateBudgetCommandOutput,
  UpdateBudgetCommand,
} from "./commands/UpdateBudgetCommand";
import {
  type UpdateNotificationCommandInput,
  type UpdateNotificationCommandOutput,
  UpdateNotificationCommand,
} from "./commands/UpdateNotificationCommand";
import {
  type UpdateSubscriberCommandInput,
  type UpdateSubscriberCommandOutput,
  UpdateSubscriberCommand,
} from "./commands/UpdateSubscriberCommand";
import { paginateDescribeBudgetActionHistories } from "./pagination/DescribeBudgetActionHistoriesPaginator";
import { paginateDescribeBudgetActionsForAccount } from "./pagination/DescribeBudgetActionsForAccountPaginator";
import { paginateDescribeBudgetActionsForBudget } from "./pagination/DescribeBudgetActionsForBudgetPaginator";
import {
  paginateDescribeBudgetNotificationsForAccount,
} from "./pagination/DescribeBudgetNotificationsForAccountPaginator";
import { paginateDescribeBudgetPerformanceHistory } from "./pagination/DescribeBudgetPerformanceHistoryPaginator";
import { paginateDescribeBudgets } from "./pagination/DescribeBudgetsPaginator";
import { paginateDescribeBudgetSpendForPrincipal } from "./pagination/DescribeBudgetSpendForPrincipalPaginator";
import { paginateDescribeBudgetSpend } from "./pagination/DescribeBudgetSpendPaginator";
import { paginateDescribeNotificationsForBudget } from "./pagination/DescribeNotificationsForBudgetPaginator";
import { paginateDescribeSubscribersForNotification } from "./pagination/DescribeSubscribersForNotificationPaginator";

const commands = {
  CreateBudgetCommand,
  CreateBudgetActionCommand,
  CreateNotificationCommand,
  CreateSubscriberCommand,
  DeleteBudgetCommand,
  DeleteBudgetActionCommand,
  DeleteNotificationCommand,
  DeleteSubscriberCommand,
  DescribeBudgetCommand,
  DescribeBudgetActionCommand,
  DescribeBudgetActionHistoriesCommand,
  DescribeBudgetActionsForAccountCommand,
  DescribeBudgetActionsForBudgetCommand,
  DescribeBudgetNotificationsForAccountCommand,
  DescribeBudgetPerformanceHistoryCommand,
  DescribeBudgetsCommand,
  DescribeBudgetSpendCommand,
  DescribeBudgetSpendForPrincipalCommand,
  DescribeNotificationsForBudgetCommand,
  DescribeSubscribersForNotificationCommand,
  ExecuteBudgetActionCommand,
  ListTagsForResourceCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateBudgetCommand,
  UpdateBudgetActionCommand,
  UpdateNotificationCommand,
  UpdateSubscriberCommand,
};
const paginators = {
  paginateDescribeBudgetActionHistories,
  paginateDescribeBudgetActionsForAccount,
  paginateDescribeBudgetActionsForBudget,
  paginateDescribeBudgetNotificationsForAccount,
  paginateDescribeBudgetPerformanceHistory,
  paginateDescribeBudgets,
  paginateDescribeBudgetSpend,
  paginateDescribeBudgetSpendForPrincipal,
  paginateDescribeNotificationsForBudget,
  paginateDescribeSubscribersForNotification,
};

/**
 * @public
 */
export interface BudgetsRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Budgets {
  /**
   * @see {@link CreateBudgetCommand}
   */
  createBudget(
    args: CreateBudgetCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<CreateBudgetCommandOutput>;
  createBudget(
    args: CreateBudgetCommandInput,
    cb: (err: any, data?: CreateBudgetCommandOutput) => void
  ): void;
  createBudget(
    args: CreateBudgetCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: CreateBudgetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBudgetActionCommand}
   */
  createBudgetAction(
    args: CreateBudgetActionCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<CreateBudgetActionCommandOutput>;
  createBudgetAction(
    args: CreateBudgetActionCommandInput,
    cb: (err: any, data?: CreateBudgetActionCommandOutput) => void
  ): void;
  createBudgetAction(
    args: CreateBudgetActionCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: CreateBudgetActionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNotificationCommand}
   */
  createNotification(
    args: CreateNotificationCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<CreateNotificationCommandOutput>;
  createNotification(
    args: CreateNotificationCommandInput,
    cb: (err: any, data?: CreateNotificationCommandOutput) => void
  ): void;
  createNotification(
    args: CreateNotificationCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: CreateNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubscriberCommand}
   */
  createSubscriber(
    args: CreateSubscriberCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<CreateSubscriberCommandOutput>;
  createSubscriber(
    args: CreateSubscriberCommandInput,
    cb: (err: any, data?: CreateSubscriberCommandOutput) => void
  ): void;
  createSubscriber(
    args: CreateSubscriberCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: CreateSubscriberCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBudgetCommand}
   */
  deleteBudget(
    args: DeleteBudgetCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DeleteBudgetCommandOutput>;
  deleteBudget(
    args: DeleteBudgetCommandInput,
    cb: (err: any, data?: DeleteBudgetCommandOutput) => void
  ): void;
  deleteBudget(
    args: DeleteBudgetCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DeleteBudgetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBudgetActionCommand}
   */
  deleteBudgetAction(
    args: DeleteBudgetActionCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DeleteBudgetActionCommandOutput>;
  deleteBudgetAction(
    args: DeleteBudgetActionCommandInput,
    cb: (err: any, data?: DeleteBudgetActionCommandOutput) => void
  ): void;
  deleteBudgetAction(
    args: DeleteBudgetActionCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DeleteBudgetActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNotificationCommand}
   */
  deleteNotification(
    args: DeleteNotificationCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DeleteNotificationCommandOutput>;
  deleteNotification(
    args: DeleteNotificationCommandInput,
    cb: (err: any, data?: DeleteNotificationCommandOutput) => void
  ): void;
  deleteNotification(
    args: DeleteNotificationCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DeleteNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubscriberCommand}
   */
  deleteSubscriber(
    args: DeleteSubscriberCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DeleteSubscriberCommandOutput>;
  deleteSubscriber(
    args: DeleteSubscriberCommandInput,
    cb: (err: any, data?: DeleteSubscriberCommandOutput) => void
  ): void;
  deleteSubscriber(
    args: DeleteSubscriberCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DeleteSubscriberCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetCommand}
   */
  describeBudget(
    args: DescribeBudgetCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetCommandOutput>;
  describeBudget(
    args: DescribeBudgetCommandInput,
    cb: (err: any, data?: DescribeBudgetCommandOutput) => void
  ): void;
  describeBudget(
    args: DescribeBudgetCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetActionCommand}
   */
  describeBudgetAction(
    args: DescribeBudgetActionCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetActionCommandOutput>;
  describeBudgetAction(
    args: DescribeBudgetActionCommandInput,
    cb: (err: any, data?: DescribeBudgetActionCommandOutput) => void
  ): void;
  describeBudgetAction(
    args: DescribeBudgetActionCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetActionHistoriesCommand}
   */
  describeBudgetActionHistories(
    args: DescribeBudgetActionHistoriesCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetActionHistoriesCommandOutput>;
  describeBudgetActionHistories(
    args: DescribeBudgetActionHistoriesCommandInput,
    cb: (err: any, data?: DescribeBudgetActionHistoriesCommandOutput) => void
  ): void;
  describeBudgetActionHistories(
    args: DescribeBudgetActionHistoriesCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetActionHistoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetActionsForAccountCommand}
   */
  describeBudgetActionsForAccount(
    args: DescribeBudgetActionsForAccountCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetActionsForAccountCommandOutput>;
  describeBudgetActionsForAccount(
    args: DescribeBudgetActionsForAccountCommandInput,
    cb: (err: any, data?: DescribeBudgetActionsForAccountCommandOutput) => void
  ): void;
  describeBudgetActionsForAccount(
    args: DescribeBudgetActionsForAccountCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetActionsForAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetActionsForBudgetCommand}
   */
  describeBudgetActionsForBudget(
    args: DescribeBudgetActionsForBudgetCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetActionsForBudgetCommandOutput>;
  describeBudgetActionsForBudget(
    args: DescribeBudgetActionsForBudgetCommandInput,
    cb: (err: any, data?: DescribeBudgetActionsForBudgetCommandOutput) => void
  ): void;
  describeBudgetActionsForBudget(
    args: DescribeBudgetActionsForBudgetCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetActionsForBudgetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetNotificationsForAccountCommand}
   */
  describeBudgetNotificationsForAccount(
    args: DescribeBudgetNotificationsForAccountCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetNotificationsForAccountCommandOutput>;
  describeBudgetNotificationsForAccount(
    args: DescribeBudgetNotificationsForAccountCommandInput,
    cb: (err: any, data?: DescribeBudgetNotificationsForAccountCommandOutput) => void
  ): void;
  describeBudgetNotificationsForAccount(
    args: DescribeBudgetNotificationsForAccountCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetNotificationsForAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetPerformanceHistoryCommand}
   */
  describeBudgetPerformanceHistory(
    args: DescribeBudgetPerformanceHistoryCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetPerformanceHistoryCommandOutput>;
  describeBudgetPerformanceHistory(
    args: DescribeBudgetPerformanceHistoryCommandInput,
    cb: (err: any, data?: DescribeBudgetPerformanceHistoryCommandOutput) => void
  ): void;
  describeBudgetPerformanceHistory(
    args: DescribeBudgetPerformanceHistoryCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetPerformanceHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetsCommand}
   */
  describeBudgets(
    args: DescribeBudgetsCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetsCommandOutput>;
  describeBudgets(
    args: DescribeBudgetsCommandInput,
    cb: (err: any, data?: DescribeBudgetsCommandOutput) => void
  ): void;
  describeBudgets(
    args: DescribeBudgetsCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetSpendCommand}
   */
  describeBudgetSpend(
    args: DescribeBudgetSpendCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetSpendCommandOutput>;
  describeBudgetSpend(
    args: DescribeBudgetSpendCommandInput,
    cb: (err: any, data?: DescribeBudgetSpendCommandOutput) => void
  ): void;
  describeBudgetSpend(
    args: DescribeBudgetSpendCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetSpendCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetSpendForPrincipalCommand}
   */
  describeBudgetSpendForPrincipal(
    args: DescribeBudgetSpendForPrincipalCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeBudgetSpendForPrincipalCommandOutput>;
  describeBudgetSpendForPrincipal(
    args: DescribeBudgetSpendForPrincipalCommandInput,
    cb: (err: any, data?: DescribeBudgetSpendForPrincipalCommandOutput) => void
  ): void;
  describeBudgetSpendForPrincipal(
    args: DescribeBudgetSpendForPrincipalCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeBudgetSpendForPrincipalCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNotificationsForBudgetCommand}
   */
  describeNotificationsForBudget(
    args: DescribeNotificationsForBudgetCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeNotificationsForBudgetCommandOutput>;
  describeNotificationsForBudget(
    args: DescribeNotificationsForBudgetCommandInput,
    cb: (err: any, data?: DescribeNotificationsForBudgetCommandOutput) => void
  ): void;
  describeNotificationsForBudget(
    args: DescribeNotificationsForBudgetCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeNotificationsForBudgetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSubscribersForNotificationCommand}
   */
  describeSubscribersForNotification(
    args: DescribeSubscribersForNotificationCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<DescribeSubscribersForNotificationCommandOutput>;
  describeSubscribersForNotification(
    args: DescribeSubscribersForNotificationCommandInput,
    cb: (err: any, data?: DescribeSubscribersForNotificationCommandOutput) => void
  ): void;
  describeSubscribersForNotification(
    args: DescribeSubscribersForNotificationCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: DescribeSubscribersForNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteBudgetActionCommand}
   */
  executeBudgetAction(
    args: ExecuteBudgetActionCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<ExecuteBudgetActionCommandOutput>;
  executeBudgetAction(
    args: ExecuteBudgetActionCommandInput,
    cb: (err: any, data?: ExecuteBudgetActionCommandOutput) => void
  ): void;
  executeBudgetAction(
    args: ExecuteBudgetActionCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: ExecuteBudgetActionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBudgetCommand}
   */
  updateBudget(
    args: UpdateBudgetCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<UpdateBudgetCommandOutput>;
  updateBudget(
    args: UpdateBudgetCommandInput,
    cb: (err: any, data?: UpdateBudgetCommandOutput) => void
  ): void;
  updateBudget(
    args: UpdateBudgetCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: UpdateBudgetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBudgetActionCommand}
   */
  updateBudgetAction(
    args: UpdateBudgetActionCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<UpdateBudgetActionCommandOutput>;
  updateBudgetAction(
    args: UpdateBudgetActionCommandInput,
    cb: (err: any, data?: UpdateBudgetActionCommandOutput) => void
  ): void;
  updateBudgetAction(
    args: UpdateBudgetActionCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: UpdateBudgetActionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNotificationCommand}
   */
  updateNotification(
    args: UpdateNotificationCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<UpdateNotificationCommandOutput>;
  updateNotification(
    args: UpdateNotificationCommandInput,
    cb: (err: any, data?: UpdateNotificationCommandOutput) => void
  ): void;
  updateNotification(
    args: UpdateNotificationCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: UpdateNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSubscriberCommand}
   */
  updateSubscriber(
    args: UpdateSubscriberCommandInput,
    options?: BudgetsRequestOptions
  ): Promise<UpdateSubscriberCommandOutput>;
  updateSubscriber(
    args: UpdateSubscriberCommandInput,
    cb: (err: any, data?: UpdateSubscriberCommandOutput) => void
  ): void;
  updateSubscriber(
    args: UpdateSubscriberCommandInput,
    options: BudgetsRequestOptions,
    cb: (err: any, data?: UpdateSubscriberCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBudgetActionHistoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetActionHistoriesCommandOutput}.
   */
  paginateDescribeBudgetActionHistories(
    args: DescribeBudgetActionHistoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetActionHistoriesCommandOutput>;

  /**
   * @see {@link DescribeBudgetActionsForAccountCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetActionsForAccountCommandOutput}.
   */
  paginateDescribeBudgetActionsForAccount(
    args: DescribeBudgetActionsForAccountCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetActionsForAccountCommandOutput>;

  /**
   * @see {@link DescribeBudgetActionsForBudgetCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetActionsForBudgetCommandOutput}.
   */
  paginateDescribeBudgetActionsForBudget(
    args: DescribeBudgetActionsForBudgetCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetActionsForBudgetCommandOutput>;

  /**
   * @see {@link DescribeBudgetNotificationsForAccountCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetNotificationsForAccountCommandOutput}.
   */
  paginateDescribeBudgetNotificationsForAccount(
    args: DescribeBudgetNotificationsForAccountCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetNotificationsForAccountCommandOutput>;

  /**
   * @see {@link DescribeBudgetPerformanceHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetPerformanceHistoryCommandOutput}.
   */
  paginateDescribeBudgetPerformanceHistory(
    args: DescribeBudgetPerformanceHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetPerformanceHistoryCommandOutput>;

  /**
   * @see {@link DescribeBudgetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetsCommandOutput}.
   */
  paginateDescribeBudgets(
    args: DescribeBudgetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetsCommandOutput>;

  /**
   * @see {@link DescribeBudgetSpendCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetSpendCommandOutput}.
   */
  paginateDescribeBudgetSpend(
    args: DescribeBudgetSpendCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetSpendCommandOutput>;

  /**
   * @see {@link DescribeBudgetSpendForPrincipalCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBudgetSpendForPrincipalCommandOutput}.
   */
  paginateDescribeBudgetSpendForPrincipal(
    args: DescribeBudgetSpendForPrincipalCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBudgetSpendForPrincipalCommandOutput>;

  /**
   * @see {@link DescribeNotificationsForBudgetCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNotificationsForBudgetCommandOutput}.
   */
  paginateDescribeNotificationsForBudget(
    args: DescribeNotificationsForBudgetCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeNotificationsForBudgetCommandOutput>;

  /**
   * @see {@link DescribeSubscribersForNotificationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSubscribersForNotificationCommandOutput}.
   */
  paginateDescribeSubscribersForNotification(
    args: DescribeSubscribersForNotificationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeSubscribersForNotificationCommandOutput>;
}

/**
 * <p>Use the Amazon Web Services Budgets API to plan your service usage, service costs, and instance reservations. This API reference provides descriptions, syntax, and usage examples for each of the actions and data types for the Amazon Web Services Budgets feature. </p>
 *          <p>Budgets provide you with a way to see the following information:</p>
 *          <ul>
 *             <li>
 *                <p>How close your plan is to your budgeted amount or to the free tier limits</p>
 *             </li>
 *             <li>
 *                <p>Your usage-to-date, including how much you've used of your Reserved Instances (RIs)</p>
 *             </li>
 *             <li>
 *                <p>Your current estimated charges from Amazon Web Services, and how much your predicted usage will accrue in charges by the end of the month</p>
 *             </li>
 *             <li>
 *                <p>How much of your budget has been used</p>
 *             </li>
 *          </ul>
 *          <p>Amazon Web Services updates your budget status several times a day. Budgets track your unblended costs, subscriptions, refunds, and RIs. You can create the following types of budgets:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <b>Cost budgets</b> - Plan how much you want to spend on a service.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Usage budgets</b> - Plan how much you want to use one or more services.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>RI utilization budgets</b> - Define a utilization threshold, and receive alerts when your RI usage falls below that threshold. This lets you see if your RIs are unused or under-utilized.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>RI coverage budgets</b> - Define a coverage threshold, and receive alerts when the number of your instance hours that are covered by RIs fall below that threshold. This lets you see how much of your instance usage is covered by a reservation.</p>
 *             </li>
 *          </ul>
 *          <p>Service Endpoint</p>
 *          <p>The Amazon Web Services Budgets API provides the following endpoint:</p>
 *          <ul>
 *             <li>
 *                <p>https://budgets.amazonaws.com</p>
 *             </li>
 *          </ul>
 *          <p>For information about costs that are associated with the Amazon Web Services Budgets API, see <a href="https://aws.amazon.com/aws-cost-management/pricing/">Amazon Web Services Cost Management Pricing</a>.</p>
 * @public
 */
export class Budgets extends BudgetsClient implements Budgets {}
createAggregatedClient(commands, Budgets, { paginators });
