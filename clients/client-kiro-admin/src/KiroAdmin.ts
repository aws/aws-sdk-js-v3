// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type BatchDescribeGroupsCommandInput,
  type BatchDescribeGroupsCommandOutput,
  BatchDescribeGroupsCommand,
} from "./commands/BatchDescribeGroupsCommand";
import {
  type BatchDescribeUsersCommandInput,
  type BatchDescribeUsersCommandOutput,
  BatchDescribeUsersCommand,
} from "./commands/BatchDescribeUsersCommand";
import {
  type CreateAssignmentCommandInput,
  type CreateAssignmentCommandOutput,
  CreateAssignmentCommand,
} from "./commands/CreateAssignmentCommand";
import {
  type CreateProfileCommandInput,
  type CreateProfileCommandOutput,
  CreateProfileCommand,
} from "./commands/CreateProfileCommand";
import {
  type DeleteAssignmentCommandInput,
  type DeleteAssignmentCommandOutput,
  DeleteAssignmentCommand,
} from "./commands/DeleteAssignmentCommand";
import {
  type DeleteProfileCommandInput,
  type DeleteProfileCommandOutput,
  DeleteProfileCommand,
} from "./commands/DeleteProfileCommand";
import {
  type GetPaymentModelEligibilityCommandInput,
  type GetPaymentModelEligibilityCommandOutput,
  GetPaymentModelEligibilityCommand,
} from "./commands/GetPaymentModelEligibilityCommand";
import {
  type ListAssignmentsCommandInput,
  type ListAssignmentsCommandOutput,
  ListAssignmentsCommand,
} from "./commands/ListAssignmentsCommand";
import {
  type ListCreditPurchasesCommandInput,
  type ListCreditPurchasesCommandOutput,
  ListCreditPurchasesCommand,
} from "./commands/ListCreditPurchasesCommand";
import {
  type ListGroupsCommandInput,
  type ListGroupsCommandOutput,
  ListGroupsCommand,
} from "./commands/ListGroupsCommand";
import {
  type ListProfilesCommandInput,
  type ListProfilesCommandOutput,
  ListProfilesCommand,
} from "./commands/ListProfilesCommand";
import {
  type ListUsageLimitsCommandInput,
  type ListUsageLimitsCommandOutput,
  ListUsageLimitsCommand,
} from "./commands/ListUsageLimitsCommand";
import { type ListUsersCommandInput, type ListUsersCommandOutput, ListUsersCommand } from "./commands/ListUsersCommand";
import {
  type SetUsageLimitCommandInput,
  type SetUsageLimitCommandOutput,
  SetUsageLimitCommand,
} from "./commands/SetUsageLimitCommand";
import {
  type UpdateAssignmentCommandInput,
  type UpdateAssignmentCommandOutput,
  UpdateAssignmentCommand,
} from "./commands/UpdateAssignmentCommand";
import {
  type UpdateProfileCommandInput,
  type UpdateProfileCommandOutput,
  UpdateProfileCommand,
} from "./commands/UpdateProfileCommand";
import { KiroAdminClient } from "./KiroAdminClient";
import type { KiroAdminServiceException } from "./models/KiroAdminServiceException";
import { paginateListAssignments } from "./pagination/ListAssignmentsPaginator";
import { paginateListCreditPurchases } from "./pagination/ListCreditPurchasesPaginator";
import { paginateListGroups } from "./pagination/ListGroupsPaginator";
import { paginateListProfiles } from "./pagination/ListProfilesPaginator";
import { paginateListUsageLimits } from "./pagination/ListUsageLimitsPaginator";
import { paginateListUsers } from "./pagination/ListUsersPaginator";
import { waitUntilProfileActive } from "./waiters/waitForProfileActive";

const commands = {
  BatchDescribeGroupsCommand,
  BatchDescribeUsersCommand,
  CreateAssignmentCommand,
  CreateProfileCommand,
  DeleteAssignmentCommand,
  DeleteProfileCommand,
  GetPaymentModelEligibilityCommand,
  ListAssignmentsCommand,
  ListCreditPurchasesCommand,
  ListGroupsCommand,
  ListProfilesCommand,
  ListUsageLimitsCommand,
  ListUsersCommand,
  SetUsageLimitCommand,
  UpdateAssignmentCommand,
  UpdateProfileCommand,
};
const paginators = {
  paginateListAssignments,
  paginateListCreditPurchases,
  paginateListGroups,
  paginateListProfiles,
  paginateListUsageLimits,
  paginateListUsers,
};
const waiters = {
  waitUntilProfileActive,
};

/**
 * @public
 */
export interface KiroAdminRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface KiroAdmin {
  /**
   * @see {@link BatchDescribeGroupsCommand}
   */
  batchDescribeGroups(
    args: BatchDescribeGroupsCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<BatchDescribeGroupsCommandOutput>;
  batchDescribeGroups(
    args: BatchDescribeGroupsCommandInput,
    cb: (err: any, data?: BatchDescribeGroupsCommandOutput) => void
  ): void;
  batchDescribeGroups(
    args: BatchDescribeGroupsCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: BatchDescribeGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDescribeUsersCommand}
   */
  batchDescribeUsers(
    args: BatchDescribeUsersCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<BatchDescribeUsersCommandOutput>;
  batchDescribeUsers(
    args: BatchDescribeUsersCommandInput,
    cb: (err: any, data?: BatchDescribeUsersCommandOutput) => void
  ): void;
  batchDescribeUsers(
    args: BatchDescribeUsersCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: BatchDescribeUsersCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAssignmentCommand}
   */
  createAssignment(): Promise<CreateAssignmentCommandOutput>;
  createAssignment(
    args: CreateAssignmentCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<CreateAssignmentCommandOutput>;
  createAssignment(
    args: CreateAssignmentCommandInput,
    cb: (err: any, data?: CreateAssignmentCommandOutput) => void
  ): void;
  createAssignment(
    args: CreateAssignmentCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: CreateAssignmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProfileCommand}
   */
  createProfile(
    args: CreateProfileCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<CreateProfileCommandOutput>;
  createProfile(
    args: CreateProfileCommandInput,
    cb: (err: any, data?: CreateProfileCommandOutput) => void
  ): void;
  createProfile(
    args: CreateProfileCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: CreateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssignmentCommand}
   */
  deleteAssignment(): Promise<DeleteAssignmentCommandOutput>;
  deleteAssignment(
    args: DeleteAssignmentCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<DeleteAssignmentCommandOutput>;
  deleteAssignment(
    args: DeleteAssignmentCommandInput,
    cb: (err: any, data?: DeleteAssignmentCommandOutput) => void
  ): void;
  deleteAssignment(
    args: DeleteAssignmentCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: DeleteAssignmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProfileCommand}
   */
  deleteProfile(
    args: DeleteProfileCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<DeleteProfileCommandOutput>;
  deleteProfile(
    args: DeleteProfileCommandInput,
    cb: (err: any, data?: DeleteProfileCommandOutput) => void
  ): void;
  deleteProfile(
    args: DeleteProfileCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: DeleteProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPaymentModelEligibilityCommand}
   */
  getPaymentModelEligibility(): Promise<GetPaymentModelEligibilityCommandOutput>;
  getPaymentModelEligibility(
    args: GetPaymentModelEligibilityCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<GetPaymentModelEligibilityCommandOutput>;
  getPaymentModelEligibility(
    args: GetPaymentModelEligibilityCommandInput,
    cb: (err: any, data?: GetPaymentModelEligibilityCommandOutput) => void
  ): void;
  getPaymentModelEligibility(
    args: GetPaymentModelEligibilityCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: GetPaymentModelEligibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssignmentsCommand}
   */
  listAssignments(
    args: ListAssignmentsCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<ListAssignmentsCommandOutput>;
  listAssignments(
    args: ListAssignmentsCommandInput,
    cb: (err: any, data?: ListAssignmentsCommandOutput) => void
  ): void;
  listAssignments(
    args: ListAssignmentsCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: ListAssignmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCreditPurchasesCommand}
   */
  listCreditPurchases(): Promise<ListCreditPurchasesCommandOutput>;
  listCreditPurchases(
    args: ListCreditPurchasesCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<ListCreditPurchasesCommandOutput>;
  listCreditPurchases(
    args: ListCreditPurchasesCommandInput,
    cb: (err: any, data?: ListCreditPurchasesCommandOutput) => void
  ): void;
  listCreditPurchases(
    args: ListCreditPurchasesCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: ListCreditPurchasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGroupsCommand}
   */
  listGroups(
    args: ListGroupsCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<ListGroupsCommandOutput>;
  listGroups(
    args: ListGroupsCommandInput,
    cb: (err: any, data?: ListGroupsCommandOutput) => void
  ): void;
  listGroups(
    args: ListGroupsCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: ListGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProfilesCommand}
   */
  listProfiles(): Promise<ListProfilesCommandOutput>;
  listProfiles(
    args: ListProfilesCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<ListProfilesCommandOutput>;
  listProfiles(
    args: ListProfilesCommandInput,
    cb: (err: any, data?: ListProfilesCommandOutput) => void
  ): void;
  listProfiles(
    args: ListProfilesCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: ListProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUsageLimitsCommand}
   */
  listUsageLimits(): Promise<ListUsageLimitsCommandOutput>;
  listUsageLimits(
    args: ListUsageLimitsCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<ListUsageLimitsCommandOutput>;
  listUsageLimits(
    args: ListUsageLimitsCommandInput,
    cb: (err: any, data?: ListUsageLimitsCommandOutput) => void
  ): void;
  listUsageLimits(
    args: ListUsageLimitsCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: ListUsageLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUsersCommand}
   */
  listUsers(
    args: ListUsersCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<ListUsersCommandOutput>;
  listUsers(
    args: ListUsersCommandInput,
    cb: (err: any, data?: ListUsersCommandOutput) => void
  ): void;
  listUsers(
    args: ListUsersCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: ListUsersCommandOutput) => void
  ): void;

  /**
   * @see {@link SetUsageLimitCommand}
   */
  setUsageLimit(
    args: SetUsageLimitCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<SetUsageLimitCommandOutput>;
  setUsageLimit(
    args: SetUsageLimitCommandInput,
    cb: (err: any, data?: SetUsageLimitCommandOutput) => void
  ): void;
  setUsageLimit(
    args: SetUsageLimitCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: SetUsageLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssignmentCommand}
   */
  updateAssignment(
    args: UpdateAssignmentCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<UpdateAssignmentCommandOutput>;
  updateAssignment(
    args: UpdateAssignmentCommandInput,
    cb: (err: any, data?: UpdateAssignmentCommandOutput) => void
  ): void;
  updateAssignment(
    args: UpdateAssignmentCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: UpdateAssignmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProfileCommand}
   */
  updateProfile(
    args: UpdateProfileCommandInput,
    options?: KiroAdminRequestOptions
  ): Promise<UpdateProfileCommandOutput>;
  updateProfile(
    args: UpdateProfileCommandInput,
    cb: (err: any, data?: UpdateProfileCommandOutput) => void
  ): void;
  updateProfile(
    args: UpdateProfileCommandInput,
    options: KiroAdminRequestOptions,
    cb: (err: any, data?: UpdateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssignmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssignmentsCommandOutput}.
   */
  paginateListAssignments(
    args: ListAssignmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssignmentsCommandOutput, NonNullable<ListAssignmentsCommandOutput["assignments"]>[number]>;

  /**
   * @see {@link ListCreditPurchasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCreditPurchasesCommandOutput}.
   */
  paginateListCreditPurchases(
    args?: ListCreditPurchasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCreditPurchasesCommandOutput, NonNullable<ListCreditPurchasesCommandOutput["creditPurchases"]>[number]>;

  /**
   * @see {@link ListGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGroupsCommandOutput}.
   */
  paginateListGroups(
    args: ListGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGroupsCommandOutput, NonNullable<ListGroupsCommandOutput["groups"]>[number]>;

  /**
   * @see {@link ListProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProfilesCommandOutput}.
   */
  paginateListProfiles(
    args?: ListProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["profiles"]>[number]>;

  /**
   * @see {@link ListUsageLimitsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUsageLimitsCommandOutput}.
   */
  paginateListUsageLimits(
    args?: ListUsageLimitsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUsageLimitsCommandOutput, NonNullable<ListUsageLimitsCommandOutput["usageLimits"]>[number]>;

  /**
   * @see {@link ListUsersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUsersCommandOutput}.
   */
  paginateListUsers(
    args: ListUsersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["users"]>[number]>;

  /**
   * @see {@link ListProfilesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilProfileActive(
    args: ListProfilesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<KiroAdmin>, "client">
  ): Promise<WaiterResult<ListProfilesCommandOutput>>;
}

/**
 * Use the Kiro Admin API to manage Kiro subscriptions and credit pools for the users and groups in your
 * organization.
 *
 * With the Kiro Admin API, you can:
 *
 * - Create, update, delete, and list your Kiro profiles, and find the identifiers you need for other
 *   calls, such as the profile ARN and the credit pool ARN.
 * - Subscribe users and groups to a Kiro subscription tier, change their tier, unsubscribe them, and list
 *   who is subscribed.
 * - Add users and groups to a credit pool and list its members, and set and list credit usage limits for
 *   the pool, a group, or a user.
 * - Look up the users and groups in the external identity provider connected to your Kiro profile.
 * - Check whether your account can use a prepaid or postpaid credit pool, and list your credit purchases.
 *
 * Users and groups must already exist in IAM Identity Center or in your external identity provider. To
 * manage users and groups in IAM Identity Center, use the Identity Store API.
 *
 * For more information, see [Subscription management](https://kiro.dev/docs/enterprise/subscription-management/)
 * in the Kiro documentation.
 * @public
 */
export class KiroAdmin extends KiroAdminClient implements KiroAdmin {}
createAggregatedClient(commands, KiroAdmin, { paginators, waiters });
