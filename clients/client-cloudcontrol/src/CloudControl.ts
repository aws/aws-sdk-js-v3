// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import { CloudControlClient } from "./CloudControlClient";
import {
  type CancelResourceRequestCommandInput,
  type CancelResourceRequestCommandOutput,
  CancelResourceRequestCommand,
} from "./commands/CancelResourceRequestCommand";
import {
  type CreateResourceCommandInput,
  type CreateResourceCommandOutput,
  CreateResourceCommand,
} from "./commands/CreateResourceCommand";
import {
  type DeleteResourceCommandInput,
  type DeleteResourceCommandOutput,
  DeleteResourceCommand,
} from "./commands/DeleteResourceCommand";
import {
  type GetResourceCommandInput,
  type GetResourceCommandOutput,
  GetResourceCommand,
} from "./commands/GetResourceCommand";
import {
  type GetResourceRequestStatusCommandInput,
  type GetResourceRequestStatusCommandOutput,
  GetResourceRequestStatusCommand,
} from "./commands/GetResourceRequestStatusCommand";
import {
  type ListResourceRequestsCommandInput,
  type ListResourceRequestsCommandOutput,
  ListResourceRequestsCommand,
} from "./commands/ListResourceRequestsCommand";
import {
  type ListResourcesCommandInput,
  type ListResourcesCommandOutput,
  ListResourcesCommand,
} from "./commands/ListResourcesCommand";
import {
  type UpdateResourceCommandInput,
  type UpdateResourceCommandOutput,
  UpdateResourceCommand,
} from "./commands/UpdateResourceCommand";
import type { CloudControlServiceException } from "./models/CloudControlServiceException";
import { paginateListResourceRequests } from "./pagination/ListResourceRequestsPaginator";
import { paginateListResources } from "./pagination/ListResourcesPaginator";
import { waitUntilResourceRequestSuccess } from "./waiters/waitForResourceRequestSuccess";

const commands = {
  CancelResourceRequestCommand,
  CreateResourceCommand,
  DeleteResourceCommand,
  GetResourceCommand,
  GetResourceRequestStatusCommand,
  ListResourceRequestsCommand,
  ListResourcesCommand,
  UpdateResourceCommand,
};
const paginators = {
  paginateListResourceRequests,
  paginateListResources,
};
const waiters = {
  waitUntilResourceRequestSuccess,
};

/**
 * @public
 */
export interface CloudControlRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CloudControl {
  /**
   * @see {@link CancelResourceRequestCommand}
   */
  cancelResourceRequest(
    args: CancelResourceRequestCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<CancelResourceRequestCommandOutput>;
  cancelResourceRequest(
    args: CancelResourceRequestCommandInput,
    cb: (err: any, data?: CancelResourceRequestCommandOutput) => void
  ): void;
  cancelResourceRequest(
    args: CancelResourceRequestCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: CancelResourceRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateResourceCommand}
   */
  createResource(
    args: CreateResourceCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<CreateResourceCommandOutput>;
  createResource(
    args: CreateResourceCommandInput,
    cb: (err: any, data?: CreateResourceCommandOutput) => void
  ): void;
  createResource(
    args: CreateResourceCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: CreateResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourceCommand}
   */
  deleteResource(
    args: DeleteResourceCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<DeleteResourceCommandOutput>;
  deleteResource(
    args: DeleteResourceCommandInput,
    cb: (err: any, data?: DeleteResourceCommandOutput) => void
  ): void;
  deleteResource(
    args: DeleteResourceCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: DeleteResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceCommand}
   */
  getResource(
    args: GetResourceCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<GetResourceCommandOutput>;
  getResource(
    args: GetResourceCommandInput,
    cb: (err: any, data?: GetResourceCommandOutput) => void
  ): void;
  getResource(
    args: GetResourceCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: GetResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceRequestStatusCommand}
   */
  getResourceRequestStatus(
    args: GetResourceRequestStatusCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<GetResourceRequestStatusCommandOutput>;
  getResourceRequestStatus(
    args: GetResourceRequestStatusCommandInput,
    cb: (err: any, data?: GetResourceRequestStatusCommandOutput) => void
  ): void;
  getResourceRequestStatus(
    args: GetResourceRequestStatusCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: GetResourceRequestStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceRequestsCommand}
   */
  listResourceRequests(): Promise<ListResourceRequestsCommandOutput>;
  listResourceRequests(
    args: ListResourceRequestsCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<ListResourceRequestsCommandOutput>;
  listResourceRequests(
    args: ListResourceRequestsCommandInput,
    cb: (err: any, data?: ListResourceRequestsCommandOutput) => void
  ): void;
  listResourceRequests(
    args: ListResourceRequestsCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: ListResourceRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourcesCommand}
   */
  listResources(
    args: ListResourcesCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<ListResourcesCommandOutput>;
  listResources(
    args: ListResourcesCommandInput,
    cb: (err: any, data?: ListResourcesCommandOutput) => void
  ): void;
  listResources(
    args: ListResourcesCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: ListResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateResourceCommand}
   */
  updateResource(
    args: UpdateResourceCommandInput,
    options?: CloudControlRequestOptions
  ): Promise<UpdateResourceCommandOutput>;
  updateResource(
    args: UpdateResourceCommandInput,
    cb: (err: any, data?: UpdateResourceCommandOutput) => void
  ): void;
  updateResource(
    args: UpdateResourceCommandInput,
    options: CloudControlRequestOptions,
    cb: (err: any, data?: UpdateResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceRequestsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceRequestsCommandOutput}.
   */
  paginateListResourceRequests(
    args?: ListResourceRequestsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceRequestsCommandOutput, NonNullable<ListResourceRequestsCommandOutput["ResourceRequestStatusSummaries"]>[number]>;

  /**
   * @see {@link ListResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourcesCommandOutput}.
   */
  paginateListResources(
    args: ListResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourcesCommandOutput, NonNullable<ListResourcesCommandOutput["ResourceDescriptions"]>[number]>;

  /**
   * @see {@link GetResourceRequestStatusCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilResourceRequestSuccess(
    args: GetResourceRequestStatusCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudControl>, "client">
  ): Promise<WaiterResult<GetResourceRequestStatusCommandOutput>>;
}

/**
 * For more information about Amazon Web Services Cloud Control API, see the [Amazon Web Services Cloud Control API User
 * Guide](https://docs.aws.amazon.com/cloudcontrolapi/latest/userguide/what-is-cloudcontrolapi.html).
 *
 * @public
 */
export class CloudControl extends CloudControlClient implements CloudControl {}
createAggregatedClient(commands, CloudControl, { paginators, waiters });
