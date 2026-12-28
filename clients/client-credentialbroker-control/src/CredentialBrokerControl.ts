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
  type CreateCredentialProviderCommandInput,
  type CreateCredentialProviderCommandOutput,
  CreateCredentialProviderCommand,
} from "./commands/CreateCredentialProviderCommand";
import {
  type CreateCredentialProviderPoolCommandInput,
  type CreateCredentialProviderPoolCommandOutput,
  CreateCredentialProviderPoolCommand,
} from "./commands/CreateCredentialProviderPoolCommand";
import {
  type DeleteCredentialProviderCommandInput,
  type DeleteCredentialProviderCommandOutput,
  DeleteCredentialProviderCommand,
} from "./commands/DeleteCredentialProviderCommand";
import {
  type DeleteCredentialProviderPoolCommandInput,
  type DeleteCredentialProviderPoolCommandOutput,
  DeleteCredentialProviderPoolCommand,
} from "./commands/DeleteCredentialProviderPoolCommand";
import {
  type GetCredentialProviderCommandInput,
  type GetCredentialProviderCommandOutput,
  GetCredentialProviderCommand,
} from "./commands/GetCredentialProviderCommand";
import {
  type GetCredentialProviderPoolCommandInput,
  type GetCredentialProviderPoolCommandOutput,
  GetCredentialProviderPoolCommand,
} from "./commands/GetCredentialProviderPoolCommand";
import {
  type ListCredentialProviderPoolsCommandInput,
  type ListCredentialProviderPoolsCommandOutput,
  ListCredentialProviderPoolsCommand,
} from "./commands/ListCredentialProviderPoolsCommand";
import {
  type ListCredentialProvidersCommandInput,
  type ListCredentialProvidersCommandOutput,
  ListCredentialProvidersCommand,
} from "./commands/ListCredentialProvidersCommand";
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
  type UpdateCredentialProviderCommandInput,
  type UpdateCredentialProviderCommandOutput,
  UpdateCredentialProviderCommand,
} from "./commands/UpdateCredentialProviderCommand";
import {
  type UpdateCredentialProviderPoolCommandInput,
  type UpdateCredentialProviderPoolCommandOutput,
  UpdateCredentialProviderPoolCommand,
} from "./commands/UpdateCredentialProviderPoolCommand";
import { CredentialBrokerControlClient } from "./CredentialBrokerControlClient";
import type { CredentialBrokerControlServiceException } from "./models/CredentialBrokerControlServiceException";
import type { ResourceNotFoundException } from "./models/errors";
import { paginateListCredentialProviderPools } from "./pagination/ListCredentialProviderPoolsPaginator";
import { paginateListCredentialProviders } from "./pagination/ListCredentialProvidersPaginator";
import { waitUntilCredentialProviderDeleted } from "./waiters/waitForCredentialProviderDeleted";
import { waitUntilCredentialProviderPoolDeleted } from "./waiters/waitForCredentialProviderPoolDeleted";
import { waitUntilCredentialProviderPoolReady } from "./waiters/waitForCredentialProviderPoolReady";
import { waitUntilCredentialProviderReady } from "./waiters/waitForCredentialProviderReady";

const commands = {
  CreateCredentialProviderCommand,
  CreateCredentialProviderPoolCommand,
  DeleteCredentialProviderCommand,
  DeleteCredentialProviderPoolCommand,
  GetCredentialProviderCommand,
  GetCredentialProviderPoolCommand,
  ListCredentialProviderPoolsCommand,
  ListCredentialProvidersCommand,
  ListTagsForResourceCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateCredentialProviderCommand,
  UpdateCredentialProviderPoolCommand,
};
const paginators = {
  paginateListCredentialProviderPools,
  paginateListCredentialProviders,
};
const waiters = {
  waitUntilCredentialProviderReady,
  waitUntilCredentialProviderDeleted,
  waitUntilCredentialProviderPoolReady,
  waitUntilCredentialProviderPoolDeleted,
};

/**
 * @public
 */
export interface CredentialBrokerControlRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CredentialBrokerControl {
  /**
   * @see {@link CreateCredentialProviderCommand}
   */
  createCredentialProvider(
    args: CreateCredentialProviderCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<CreateCredentialProviderCommandOutput>;
  createCredentialProvider(
    args: CreateCredentialProviderCommandInput,
    cb: (err: any, data?: CreateCredentialProviderCommandOutput) => void
  ): void;
  createCredentialProvider(
    args: CreateCredentialProviderCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: CreateCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCredentialProviderPoolCommand}
   */
  createCredentialProviderPool(
    args: CreateCredentialProviderPoolCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<CreateCredentialProviderPoolCommandOutput>;
  createCredentialProviderPool(
    args: CreateCredentialProviderPoolCommandInput,
    cb: (err: any, data?: CreateCredentialProviderPoolCommandOutput) => void
  ): void;
  createCredentialProviderPool(
    args: CreateCredentialProviderPoolCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: CreateCredentialProviderPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCredentialProviderCommand}
   */
  deleteCredentialProvider(
    args: DeleteCredentialProviderCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<DeleteCredentialProviderCommandOutput>;
  deleteCredentialProvider(
    args: DeleteCredentialProviderCommandInput,
    cb: (err: any, data?: DeleteCredentialProviderCommandOutput) => void
  ): void;
  deleteCredentialProvider(
    args: DeleteCredentialProviderCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: DeleteCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCredentialProviderPoolCommand}
   */
  deleteCredentialProviderPool(
    args: DeleteCredentialProviderPoolCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<DeleteCredentialProviderPoolCommandOutput>;
  deleteCredentialProviderPool(
    args: DeleteCredentialProviderPoolCommandInput,
    cb: (err: any, data?: DeleteCredentialProviderPoolCommandOutput) => void
  ): void;
  deleteCredentialProviderPool(
    args: DeleteCredentialProviderPoolCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: DeleteCredentialProviderPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCredentialProviderCommand}
   */
  getCredentialProvider(
    args: GetCredentialProviderCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<GetCredentialProviderCommandOutput>;
  getCredentialProvider(
    args: GetCredentialProviderCommandInput,
    cb: (err: any, data?: GetCredentialProviderCommandOutput) => void
  ): void;
  getCredentialProvider(
    args: GetCredentialProviderCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: GetCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCredentialProviderPoolCommand}
   */
  getCredentialProviderPool(
    args: GetCredentialProviderPoolCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<GetCredentialProviderPoolCommandOutput>;
  getCredentialProviderPool(
    args: GetCredentialProviderPoolCommandInput,
    cb: (err: any, data?: GetCredentialProviderPoolCommandOutput) => void
  ): void;
  getCredentialProviderPool(
    args: GetCredentialProviderPoolCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: GetCredentialProviderPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCredentialProviderPoolsCommand}
   */
  listCredentialProviderPools(): Promise<ListCredentialProviderPoolsCommandOutput>;
  listCredentialProviderPools(
    args: ListCredentialProviderPoolsCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<ListCredentialProviderPoolsCommandOutput>;
  listCredentialProviderPools(
    args: ListCredentialProviderPoolsCommandInput,
    cb: (err: any, data?: ListCredentialProviderPoolsCommandOutput) => void
  ): void;
  listCredentialProviderPools(
    args: ListCredentialProviderPoolsCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: ListCredentialProviderPoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCredentialProvidersCommand}
   */
  listCredentialProviders(
    args: ListCredentialProvidersCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<ListCredentialProvidersCommandOutput>;
  listCredentialProviders(
    args: ListCredentialProvidersCommandInput,
    cb: (err: any, data?: ListCredentialProvidersCommandOutput) => void
  ): void;
  listCredentialProviders(
    args: ListCredentialProvidersCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: ListCredentialProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCredentialProviderCommand}
   */
  updateCredentialProvider(
    args: UpdateCredentialProviderCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<UpdateCredentialProviderCommandOutput>;
  updateCredentialProvider(
    args: UpdateCredentialProviderCommandInput,
    cb: (err: any, data?: UpdateCredentialProviderCommandOutput) => void
  ): void;
  updateCredentialProvider(
    args: UpdateCredentialProviderCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: UpdateCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCredentialProviderPoolCommand}
   */
  updateCredentialProviderPool(
    args: UpdateCredentialProviderPoolCommandInput,
    options?: CredentialBrokerControlRequestOptions
  ): Promise<UpdateCredentialProviderPoolCommandOutput>;
  updateCredentialProviderPool(
    args: UpdateCredentialProviderPoolCommandInput,
    cb: (err: any, data?: UpdateCredentialProviderPoolCommandOutput) => void
  ): void;
  updateCredentialProviderPool(
    args: UpdateCredentialProviderPoolCommandInput,
    options: CredentialBrokerControlRequestOptions,
    cb: (err: any, data?: UpdateCredentialProviderPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCredentialProviderPoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCredentialProviderPoolsCommandOutput}.
   */
  paginateListCredentialProviderPools(
    args?: ListCredentialProviderPoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCredentialProviderPoolsCommandOutput, NonNullable<ListCredentialProviderPoolsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListCredentialProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCredentialProvidersCommandOutput}.
   */
  paginateListCredentialProviders(
    args: ListCredentialProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCredentialProvidersCommandOutput, NonNullable<ListCredentialProvidersCommandOutput["items"]>[number]>;

  /**
   * @see {@link GetCredentialProviderCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCredentialProviderReady(
    args: GetCredentialProviderCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CredentialBrokerControl>, "client">
  ): Promise<WaiterResult<GetCredentialProviderCommandOutput>>;

  /**
   * @see {@link GetCredentialProviderCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCredentialProviderDeleted(
    args: GetCredentialProviderCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CredentialBrokerControl>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link GetCredentialProviderPoolCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCredentialProviderPoolReady(
    args: GetCredentialProviderPoolCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CredentialBrokerControl>, "client">
  ): Promise<WaiterResult<GetCredentialProviderPoolCommandOutput>>;

  /**
   * @see {@link GetCredentialProviderPoolCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCredentialProviderPoolDeleted(
    args: GetCredentialProviderPoolCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CredentialBrokerControl>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;
}

/**
 * AWS IAM CredentialBroker Control
 *
 * AWS IAM CredentialBroker obtains, refreshes, authorizes and vaults credentials issued by external identity providers and authorization
 * servers on behalf of your workloads, so the workloads never handle long-lived secrets directly.
 *
 * @public
 */
export class CredentialBrokerControl extends CredentialBrokerControlClient implements CredentialBrokerControl {}
createAggregatedClient(commands, CredentialBrokerControl, { paginators, waiters });
