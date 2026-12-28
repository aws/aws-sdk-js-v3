// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CreateAwsLogSourceCommandInput,
  type CreateAwsLogSourceCommandOutput,
  CreateAwsLogSourceCommand,
} from "./commands/CreateAwsLogSourceCommand";
import {
  type CreateCustomLogSourceCommandInput,
  type CreateCustomLogSourceCommandOutput,
  CreateCustomLogSourceCommand,
} from "./commands/CreateCustomLogSourceCommand";
import {
  type CreateDataLakeCommandInput,
  type CreateDataLakeCommandOutput,
  CreateDataLakeCommand,
} from "./commands/CreateDataLakeCommand";
import {
  type CreateDataLakeExceptionSubscriptionCommandInput,
  type CreateDataLakeExceptionSubscriptionCommandOutput,
  CreateDataLakeExceptionSubscriptionCommand,
} from "./commands/CreateDataLakeExceptionSubscriptionCommand";
import {
  type CreateDataLakeOrganizationConfigurationCommandInput,
  type CreateDataLakeOrganizationConfigurationCommandOutput,
  CreateDataLakeOrganizationConfigurationCommand,
} from "./commands/CreateDataLakeOrganizationConfigurationCommand";
import {
  type CreateSubscriberCommandInput,
  type CreateSubscriberCommandOutput,
  CreateSubscriberCommand,
} from "./commands/CreateSubscriberCommand";
import {
  type CreateSubscriberNotificationCommandInput,
  type CreateSubscriberNotificationCommandOutput,
  CreateSubscriberNotificationCommand,
} from "./commands/CreateSubscriberNotificationCommand";
import {
  type DeleteAwsLogSourceCommandInput,
  type DeleteAwsLogSourceCommandOutput,
  DeleteAwsLogSourceCommand,
} from "./commands/DeleteAwsLogSourceCommand";
import {
  type DeleteCustomLogSourceCommandInput,
  type DeleteCustomLogSourceCommandOutput,
  DeleteCustomLogSourceCommand,
} from "./commands/DeleteCustomLogSourceCommand";
import {
  type DeleteDataLakeCommandInput,
  type DeleteDataLakeCommandOutput,
  DeleteDataLakeCommand,
} from "./commands/DeleteDataLakeCommand";
import {
  type DeleteDataLakeExceptionSubscriptionCommandInput,
  type DeleteDataLakeExceptionSubscriptionCommandOutput,
  DeleteDataLakeExceptionSubscriptionCommand,
} from "./commands/DeleteDataLakeExceptionSubscriptionCommand";
import {
  type DeleteDataLakeOrganizationConfigurationCommandInput,
  type DeleteDataLakeOrganizationConfigurationCommandOutput,
  DeleteDataLakeOrganizationConfigurationCommand,
} from "./commands/DeleteDataLakeOrganizationConfigurationCommand";
import {
  type DeleteSubscriberCommandInput,
  type DeleteSubscriberCommandOutput,
  DeleteSubscriberCommand,
} from "./commands/DeleteSubscriberCommand";
import {
  type DeleteSubscriberNotificationCommandInput,
  type DeleteSubscriberNotificationCommandOutput,
  DeleteSubscriberNotificationCommand,
} from "./commands/DeleteSubscriberNotificationCommand";
import {
  type DeregisterDataLakeDelegatedAdministratorCommandInput,
  type DeregisterDataLakeDelegatedAdministratorCommandOutput,
  DeregisterDataLakeDelegatedAdministratorCommand,
} from "./commands/DeregisterDataLakeDelegatedAdministratorCommand";
import {
  type GetDataLakeExceptionSubscriptionCommandInput,
  type GetDataLakeExceptionSubscriptionCommandOutput,
  GetDataLakeExceptionSubscriptionCommand,
} from "./commands/GetDataLakeExceptionSubscriptionCommand";
import {
  type GetDataLakeOrganizationConfigurationCommandInput,
  type GetDataLakeOrganizationConfigurationCommandOutput,
  GetDataLakeOrganizationConfigurationCommand,
} from "./commands/GetDataLakeOrganizationConfigurationCommand";
import {
  type GetDataLakeSourcesCommandInput,
  type GetDataLakeSourcesCommandOutput,
  GetDataLakeSourcesCommand,
} from "./commands/GetDataLakeSourcesCommand";
import {
  type GetSubscriberCommandInput,
  type GetSubscriberCommandOutput,
  GetSubscriberCommand,
} from "./commands/GetSubscriberCommand";
import {
  type ListDataLakeExceptionsCommandInput,
  type ListDataLakeExceptionsCommandOutput,
  ListDataLakeExceptionsCommand,
} from "./commands/ListDataLakeExceptionsCommand";
import {
  type ListDataLakesCommandInput,
  type ListDataLakesCommandOutput,
  ListDataLakesCommand,
} from "./commands/ListDataLakesCommand";
import {
  type ListLogSourcesCommandInput,
  type ListLogSourcesCommandOutput,
  ListLogSourcesCommand,
} from "./commands/ListLogSourcesCommand";
import {
  type ListSubscribersCommandInput,
  type ListSubscribersCommandOutput,
  ListSubscribersCommand,
} from "./commands/ListSubscribersCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RegisterDataLakeDelegatedAdministratorCommandInput,
  type RegisterDataLakeDelegatedAdministratorCommandOutput,
  RegisterDataLakeDelegatedAdministratorCommand,
} from "./commands/RegisterDataLakeDelegatedAdministratorCommand";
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
  type UpdateDataLakeCommandInput,
  type UpdateDataLakeCommandOutput,
  UpdateDataLakeCommand,
} from "./commands/UpdateDataLakeCommand";
import {
  type UpdateDataLakeExceptionSubscriptionCommandInput,
  type UpdateDataLakeExceptionSubscriptionCommandOutput,
  UpdateDataLakeExceptionSubscriptionCommand,
} from "./commands/UpdateDataLakeExceptionSubscriptionCommand";
import {
  type UpdateSubscriberCommandInput,
  type UpdateSubscriberCommandOutput,
  UpdateSubscriberCommand,
} from "./commands/UpdateSubscriberCommand";
import {
  type UpdateSubscriberNotificationCommandInput,
  type UpdateSubscriberNotificationCommandOutput,
  UpdateSubscriberNotificationCommand,
} from "./commands/UpdateSubscriberNotificationCommand";
import { paginateGetDataLakeSources } from "./pagination/GetDataLakeSourcesPaginator";
import { paginateListDataLakeExceptions } from "./pagination/ListDataLakeExceptionsPaginator";
import { paginateListLogSources } from "./pagination/ListLogSourcesPaginator";
import { paginateListSubscribers } from "./pagination/ListSubscribersPaginator";
import { SecurityLakeClient } from "./SecurityLakeClient";

const commands = {
  CreateAwsLogSourceCommand,
  CreateCustomLogSourceCommand,
  CreateDataLakeCommand,
  CreateDataLakeExceptionSubscriptionCommand,
  CreateDataLakeOrganizationConfigurationCommand,
  CreateSubscriberCommand,
  CreateSubscriberNotificationCommand,
  DeleteAwsLogSourceCommand,
  DeleteCustomLogSourceCommand,
  DeleteDataLakeCommand,
  DeleteDataLakeExceptionSubscriptionCommand,
  DeleteDataLakeOrganizationConfigurationCommand,
  DeleteSubscriberCommand,
  DeleteSubscriberNotificationCommand,
  DeregisterDataLakeDelegatedAdministratorCommand,
  GetDataLakeExceptionSubscriptionCommand,
  GetDataLakeOrganizationConfigurationCommand,
  GetDataLakeSourcesCommand,
  GetSubscriberCommand,
  ListDataLakeExceptionsCommand,
  ListDataLakesCommand,
  ListLogSourcesCommand,
  ListSubscribersCommand,
  ListTagsForResourceCommand,
  RegisterDataLakeDelegatedAdministratorCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateDataLakeCommand,
  UpdateDataLakeExceptionSubscriptionCommand,
  UpdateSubscriberCommand,
  UpdateSubscriberNotificationCommand,
};
const paginators = {
  paginateGetDataLakeSources,
  paginateListDataLakeExceptions,
  paginateListLogSources,
  paginateListSubscribers,
};

/**
 * @public
 */
export interface SecurityLakeRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface SecurityLake {
  /**
   * @see {@link CreateAwsLogSourceCommand}
   */
  createAwsLogSource(
    args: CreateAwsLogSourceCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<CreateAwsLogSourceCommandOutput>;
  createAwsLogSource(
    args: CreateAwsLogSourceCommandInput,
    cb: (err: any, data?: CreateAwsLogSourceCommandOutput) => void
  ): void;
  createAwsLogSource(
    args: CreateAwsLogSourceCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: CreateAwsLogSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomLogSourceCommand}
   */
  createCustomLogSource(
    args: CreateCustomLogSourceCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<CreateCustomLogSourceCommandOutput>;
  createCustomLogSource(
    args: CreateCustomLogSourceCommandInput,
    cb: (err: any, data?: CreateCustomLogSourceCommandOutput) => void
  ): void;
  createCustomLogSource(
    args: CreateCustomLogSourceCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: CreateCustomLogSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataLakeCommand}
   */
  createDataLake(
    args: CreateDataLakeCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<CreateDataLakeCommandOutput>;
  createDataLake(
    args: CreateDataLakeCommandInput,
    cb: (err: any, data?: CreateDataLakeCommandOutput) => void
  ): void;
  createDataLake(
    args: CreateDataLakeCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: CreateDataLakeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataLakeExceptionSubscriptionCommand}
   */
  createDataLakeExceptionSubscription(
    args: CreateDataLakeExceptionSubscriptionCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<CreateDataLakeExceptionSubscriptionCommandOutput>;
  createDataLakeExceptionSubscription(
    args: CreateDataLakeExceptionSubscriptionCommandInput,
    cb: (err: any, data?: CreateDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;
  createDataLakeExceptionSubscription(
    args: CreateDataLakeExceptionSubscriptionCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: CreateDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataLakeOrganizationConfigurationCommand}
   */
  createDataLakeOrganizationConfiguration(): Promise<CreateDataLakeOrganizationConfigurationCommandOutput>;
  createDataLakeOrganizationConfiguration(
    args: CreateDataLakeOrganizationConfigurationCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<CreateDataLakeOrganizationConfigurationCommandOutput>;
  createDataLakeOrganizationConfiguration(
    args: CreateDataLakeOrganizationConfigurationCommandInput,
    cb: (err: any, data?: CreateDataLakeOrganizationConfigurationCommandOutput) => void
  ): void;
  createDataLakeOrganizationConfiguration(
    args: CreateDataLakeOrganizationConfigurationCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: CreateDataLakeOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubscriberCommand}
   */
  createSubscriber(
    args: CreateSubscriberCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<CreateSubscriberCommandOutput>;
  createSubscriber(
    args: CreateSubscriberCommandInput,
    cb: (err: any, data?: CreateSubscriberCommandOutput) => void
  ): void;
  createSubscriber(
    args: CreateSubscriberCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: CreateSubscriberCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubscriberNotificationCommand}
   */
  createSubscriberNotification(
    args: CreateSubscriberNotificationCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<CreateSubscriberNotificationCommandOutput>;
  createSubscriberNotification(
    args: CreateSubscriberNotificationCommandInput,
    cb: (err: any, data?: CreateSubscriberNotificationCommandOutput) => void
  ): void;
  createSubscriberNotification(
    args: CreateSubscriberNotificationCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: CreateSubscriberNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAwsLogSourceCommand}
   */
  deleteAwsLogSource(
    args: DeleteAwsLogSourceCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeleteAwsLogSourceCommandOutput>;
  deleteAwsLogSource(
    args: DeleteAwsLogSourceCommandInput,
    cb: (err: any, data?: DeleteAwsLogSourceCommandOutput) => void
  ): void;
  deleteAwsLogSource(
    args: DeleteAwsLogSourceCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeleteAwsLogSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomLogSourceCommand}
   */
  deleteCustomLogSource(
    args: DeleteCustomLogSourceCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeleteCustomLogSourceCommandOutput>;
  deleteCustomLogSource(
    args: DeleteCustomLogSourceCommandInput,
    cb: (err: any, data?: DeleteCustomLogSourceCommandOutput) => void
  ): void;
  deleteCustomLogSource(
    args: DeleteCustomLogSourceCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeleteCustomLogSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataLakeCommand}
   */
  deleteDataLake(
    args: DeleteDataLakeCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeleteDataLakeCommandOutput>;
  deleteDataLake(
    args: DeleteDataLakeCommandInput,
    cb: (err: any, data?: DeleteDataLakeCommandOutput) => void
  ): void;
  deleteDataLake(
    args: DeleteDataLakeCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeleteDataLakeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataLakeExceptionSubscriptionCommand}
   */
  deleteDataLakeExceptionSubscription(): Promise<DeleteDataLakeExceptionSubscriptionCommandOutput>;
  deleteDataLakeExceptionSubscription(
    args: DeleteDataLakeExceptionSubscriptionCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeleteDataLakeExceptionSubscriptionCommandOutput>;
  deleteDataLakeExceptionSubscription(
    args: DeleteDataLakeExceptionSubscriptionCommandInput,
    cb: (err: any, data?: DeleteDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;
  deleteDataLakeExceptionSubscription(
    args: DeleteDataLakeExceptionSubscriptionCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeleteDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataLakeOrganizationConfigurationCommand}
   */
  deleteDataLakeOrganizationConfiguration(): Promise<DeleteDataLakeOrganizationConfigurationCommandOutput>;
  deleteDataLakeOrganizationConfiguration(
    args: DeleteDataLakeOrganizationConfigurationCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeleteDataLakeOrganizationConfigurationCommandOutput>;
  deleteDataLakeOrganizationConfiguration(
    args: DeleteDataLakeOrganizationConfigurationCommandInput,
    cb: (err: any, data?: DeleteDataLakeOrganizationConfigurationCommandOutput) => void
  ): void;
  deleteDataLakeOrganizationConfiguration(
    args: DeleteDataLakeOrganizationConfigurationCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeleteDataLakeOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubscriberCommand}
   */
  deleteSubscriber(
    args: DeleteSubscriberCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeleteSubscriberCommandOutput>;
  deleteSubscriber(
    args: DeleteSubscriberCommandInput,
    cb: (err: any, data?: DeleteSubscriberCommandOutput) => void
  ): void;
  deleteSubscriber(
    args: DeleteSubscriberCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeleteSubscriberCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubscriberNotificationCommand}
   */
  deleteSubscriberNotification(
    args: DeleteSubscriberNotificationCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeleteSubscriberNotificationCommandOutput>;
  deleteSubscriberNotification(
    args: DeleteSubscriberNotificationCommandInput,
    cb: (err: any, data?: DeleteSubscriberNotificationCommandOutput) => void
  ): void;
  deleteSubscriberNotification(
    args: DeleteSubscriberNotificationCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeleteSubscriberNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterDataLakeDelegatedAdministratorCommand}
   */
  deregisterDataLakeDelegatedAdministrator(): Promise<DeregisterDataLakeDelegatedAdministratorCommandOutput>;
  deregisterDataLakeDelegatedAdministrator(
    args: DeregisterDataLakeDelegatedAdministratorCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<DeregisterDataLakeDelegatedAdministratorCommandOutput>;
  deregisterDataLakeDelegatedAdministrator(
    args: DeregisterDataLakeDelegatedAdministratorCommandInput,
    cb: (err: any, data?: DeregisterDataLakeDelegatedAdministratorCommandOutput) => void
  ): void;
  deregisterDataLakeDelegatedAdministrator(
    args: DeregisterDataLakeDelegatedAdministratorCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: DeregisterDataLakeDelegatedAdministratorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakeExceptionSubscriptionCommand}
   */
  getDataLakeExceptionSubscription(): Promise<GetDataLakeExceptionSubscriptionCommandOutput>;
  getDataLakeExceptionSubscription(
    args: GetDataLakeExceptionSubscriptionCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<GetDataLakeExceptionSubscriptionCommandOutput>;
  getDataLakeExceptionSubscription(
    args: GetDataLakeExceptionSubscriptionCommandInput,
    cb: (err: any, data?: GetDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;
  getDataLakeExceptionSubscription(
    args: GetDataLakeExceptionSubscriptionCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: GetDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakeOrganizationConfigurationCommand}
   */
  getDataLakeOrganizationConfiguration(): Promise<GetDataLakeOrganizationConfigurationCommandOutput>;
  getDataLakeOrganizationConfiguration(
    args: GetDataLakeOrganizationConfigurationCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<GetDataLakeOrganizationConfigurationCommandOutput>;
  getDataLakeOrganizationConfiguration(
    args: GetDataLakeOrganizationConfigurationCommandInput,
    cb: (err: any, data?: GetDataLakeOrganizationConfigurationCommandOutput) => void
  ): void;
  getDataLakeOrganizationConfiguration(
    args: GetDataLakeOrganizationConfigurationCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: GetDataLakeOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakeSourcesCommand}
   */
  getDataLakeSources(): Promise<GetDataLakeSourcesCommandOutput>;
  getDataLakeSources(
    args: GetDataLakeSourcesCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<GetDataLakeSourcesCommandOutput>;
  getDataLakeSources(
    args: GetDataLakeSourcesCommandInput,
    cb: (err: any, data?: GetDataLakeSourcesCommandOutput) => void
  ): void;
  getDataLakeSources(
    args: GetDataLakeSourcesCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: GetDataLakeSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubscriberCommand}
   */
  getSubscriber(
    args: GetSubscriberCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<GetSubscriberCommandOutput>;
  getSubscriber(
    args: GetSubscriberCommandInput,
    cb: (err: any, data?: GetSubscriberCommandOutput) => void
  ): void;
  getSubscriber(
    args: GetSubscriberCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: GetSubscriberCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataLakeExceptionsCommand}
   */
  listDataLakeExceptions(): Promise<ListDataLakeExceptionsCommandOutput>;
  listDataLakeExceptions(
    args: ListDataLakeExceptionsCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<ListDataLakeExceptionsCommandOutput>;
  listDataLakeExceptions(
    args: ListDataLakeExceptionsCommandInput,
    cb: (err: any, data?: ListDataLakeExceptionsCommandOutput) => void
  ): void;
  listDataLakeExceptions(
    args: ListDataLakeExceptionsCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: ListDataLakeExceptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataLakesCommand}
   */
  listDataLakes(): Promise<ListDataLakesCommandOutput>;
  listDataLakes(
    args: ListDataLakesCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<ListDataLakesCommandOutput>;
  listDataLakes(
    args: ListDataLakesCommandInput,
    cb: (err: any, data?: ListDataLakesCommandOutput) => void
  ): void;
  listDataLakes(
    args: ListDataLakesCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: ListDataLakesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLogSourcesCommand}
   */
  listLogSources(): Promise<ListLogSourcesCommandOutput>;
  listLogSources(
    args: ListLogSourcesCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<ListLogSourcesCommandOutput>;
  listLogSources(
    args: ListLogSourcesCommandInput,
    cb: (err: any, data?: ListLogSourcesCommandOutput) => void
  ): void;
  listLogSources(
    args: ListLogSourcesCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: ListLogSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSubscribersCommand}
   */
  listSubscribers(): Promise<ListSubscribersCommandOutput>;
  listSubscribers(
    args: ListSubscribersCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<ListSubscribersCommandOutput>;
  listSubscribers(
    args: ListSubscribersCommandInput,
    cb: (err: any, data?: ListSubscribersCommandOutput) => void
  ): void;
  listSubscribers(
    args: ListSubscribersCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: ListSubscribersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterDataLakeDelegatedAdministratorCommand}
   */
  registerDataLakeDelegatedAdministrator(
    args: RegisterDataLakeDelegatedAdministratorCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<RegisterDataLakeDelegatedAdministratorCommandOutput>;
  registerDataLakeDelegatedAdministrator(
    args: RegisterDataLakeDelegatedAdministratorCommandInput,
    cb: (err: any, data?: RegisterDataLakeDelegatedAdministratorCommandOutput) => void
  ): void;
  registerDataLakeDelegatedAdministrator(
    args: RegisterDataLakeDelegatedAdministratorCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: RegisterDataLakeDelegatedAdministratorCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataLakeCommand}
   */
  updateDataLake(
    args: UpdateDataLakeCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<UpdateDataLakeCommandOutput>;
  updateDataLake(
    args: UpdateDataLakeCommandInput,
    cb: (err: any, data?: UpdateDataLakeCommandOutput) => void
  ): void;
  updateDataLake(
    args: UpdateDataLakeCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: UpdateDataLakeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataLakeExceptionSubscriptionCommand}
   */
  updateDataLakeExceptionSubscription(
    args: UpdateDataLakeExceptionSubscriptionCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<UpdateDataLakeExceptionSubscriptionCommandOutput>;
  updateDataLakeExceptionSubscription(
    args: UpdateDataLakeExceptionSubscriptionCommandInput,
    cb: (err: any, data?: UpdateDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;
  updateDataLakeExceptionSubscription(
    args: UpdateDataLakeExceptionSubscriptionCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: UpdateDataLakeExceptionSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSubscriberCommand}
   */
  updateSubscriber(
    args: UpdateSubscriberCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<UpdateSubscriberCommandOutput>;
  updateSubscriber(
    args: UpdateSubscriberCommandInput,
    cb: (err: any, data?: UpdateSubscriberCommandOutput) => void
  ): void;
  updateSubscriber(
    args: UpdateSubscriberCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: UpdateSubscriberCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSubscriberNotificationCommand}
   */
  updateSubscriberNotification(
    args: UpdateSubscriberNotificationCommandInput,
    options?: SecurityLakeRequestOptions
  ): Promise<UpdateSubscriberNotificationCommandOutput>;
  updateSubscriberNotification(
    args: UpdateSubscriberNotificationCommandInput,
    cb: (err: any, data?: UpdateSubscriberNotificationCommandOutput) => void
  ): void;
  updateSubscriberNotification(
    args: UpdateSubscriberNotificationCommandInput,
    options: SecurityLakeRequestOptions,
    cb: (err: any, data?: UpdateSubscriberNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakeSourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetDataLakeSourcesCommandOutput}.
   */
  paginateGetDataLakeSources(
    args?: GetDataLakeSourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetDataLakeSourcesCommandOutput, NonNullable<GetDataLakeSourcesCommandOutput["dataLakeSources"]>[number]>;

  /**
   * @see {@link ListDataLakeExceptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataLakeExceptionsCommandOutput}.
   */
  paginateListDataLakeExceptions(
    args?: ListDataLakeExceptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataLakeExceptionsCommandOutput, NonNullable<ListDataLakeExceptionsCommandOutput["exceptions"]>[number]>;

  /**
   * @see {@link ListLogSourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLogSourcesCommandOutput}.
   */
  paginateListLogSources(
    args?: ListLogSourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLogSourcesCommandOutput, NonNullable<ListLogSourcesCommandOutput["sources"]>[number]>;

  /**
   * @see {@link ListSubscribersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSubscribersCommandOutput}.
   */
  paginateListSubscribers(
    args?: ListSubscribersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSubscribersCommandOutput, NonNullable<ListSubscribersCommandOutput["subscribers"]>[number]>;
}

/**
 * Amazon Security Lake is a fully managed security data lake service. You can use Security Lake to automatically centralize security data
 * from cloud, on-premises, and custom sources into a data lake that's stored in your Amazon Web Services account. Amazon Web Services
 * Organizations is an account management service that lets you consolidate multiple Amazon Web Services accounts into an organization
 * that you create and centrally manage. With Organizations, you can create member accounts and invite existing accounts to join your
 * organization. Security Lake helps you analyze security data for a more complete understanding of your security posture across the
 * entire organization. It can also help you improve the protection of your workloads, applications, and data.
 *
 * The data lake is backed by Amazon Simple Storage Service (Amazon S3) buckets, and you retain ownership over your data.
 *
 * Amazon Security Lake integrates with CloudTrail, a service that provides a record of actions taken by a user, role, or an Amazon Web
 * Services service. In Security Lake, CloudTrail captures API calls for Security Lake as events. The calls captured include calls from
 * the Security Lake console and code calls to the Security Lake API operations. If you create a trail, you can enable continuous delivery
 * of CloudTrail events to an Amazon S3 bucket, including events for Security Lake. If you don't configure a trail, you can still view the
 * most recent events in the CloudTrail console in Event history. Using the information collected by CloudTrail you can determine the
 * request that was made to Security Lake, the IP address from which the request was made, who made the request, when it was made, and
 * additional details. To learn more about Security Lake information in CloudTrail, see the [Amazon Security Lake User
 * Guide](https://docs.aws.amazon.com/security-lake/latest/userguide/securitylake-cloudtrail.html).
 *
 * Security Lake automates the collection of security-related log and event data from integrated Amazon Web Services services and
 * third-party services. It also helps you manage the lifecycle of data with customizable retention and replication settings. Security
 * Lake converts ingested data into Apache Parquet format and a standard open-source schema called the Open Cybersecurity Schema Framework
 * (OCSF).
 *
 * Other Amazon Web Services services and third-party services can subscribe to the data that's stored in Security Lake for incident
 * response and security data analytics.
 *
 * @public
 */
export class SecurityLake extends SecurityLakeClient implements SecurityLake {}
createAggregatedClient(commands, SecurityLake, { paginators });
