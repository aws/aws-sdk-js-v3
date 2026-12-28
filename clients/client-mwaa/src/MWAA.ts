// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CreateCliTokenCommandInput,
  type CreateCliTokenCommandOutput,
  CreateCliTokenCommand,
} from "./commands/CreateCliTokenCommand";
import {
  type CreateEnvironmentCommandInput,
  type CreateEnvironmentCommandOutput,
  CreateEnvironmentCommand,
} from "./commands/CreateEnvironmentCommand";
import {
  type CreateWebLoginTokenCommandInput,
  type CreateWebLoginTokenCommandOutput,
  CreateWebLoginTokenCommand,
} from "./commands/CreateWebLoginTokenCommand";
import {
  type DeleteEnvironmentCommandInput,
  type DeleteEnvironmentCommandOutput,
  DeleteEnvironmentCommand,
} from "./commands/DeleteEnvironmentCommand";
import {
  type GetEnvironmentCommandInput,
  type GetEnvironmentCommandOutput,
  GetEnvironmentCommand,
} from "./commands/GetEnvironmentCommand";
import {
  type InvokeRestApiCommandInput,
  type InvokeRestApiCommandOutput,
  InvokeRestApiCommand,
} from "./commands/InvokeRestApiCommand";
import {
  type ListEnvironmentsCommandInput,
  type ListEnvironmentsCommandOutput,
  ListEnvironmentsCommand,
} from "./commands/ListEnvironmentsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PublishMetricsCommandInput,
  type PublishMetricsCommandOutput,
  PublishMetricsCommand,
} from "./commands/PublishMetricsCommand";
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
  type UpdateEnvironmentCommandInput,
  type UpdateEnvironmentCommandOutput,
  UpdateEnvironmentCommand,
} from "./commands/UpdateEnvironmentCommand";
import { MWAAClient } from "./MWAAClient";
import { paginateListEnvironments } from "./pagination/ListEnvironmentsPaginator";

const commands = {
  CreateCliTokenCommand,
  CreateEnvironmentCommand,
  CreateWebLoginTokenCommand,
  DeleteEnvironmentCommand,
  GetEnvironmentCommand,
  InvokeRestApiCommand,
  ListEnvironmentsCommand,
  ListTagsForResourceCommand,
  PublishMetricsCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateEnvironmentCommand,
};
const paginators = {
  paginateListEnvironments,
};

/**
 * @public
 */
export interface MWAARequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface MWAA {
  /**
   * @see {@link CreateCliTokenCommand}
   */
  createCliToken(
    args: CreateCliTokenCommandInput,
    options?: MWAARequestOptions
  ): Promise<CreateCliTokenCommandOutput>;
  createCliToken(
    args: CreateCliTokenCommandInput,
    cb: (err: any, data?: CreateCliTokenCommandOutput) => void
  ): void;
  createCliToken(
    args: CreateCliTokenCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: CreateCliTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentCommand}
   */
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options?: MWAARequestOptions
  ): Promise<CreateEnvironmentCommandOutput>;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWebLoginTokenCommand}
   */
  createWebLoginToken(
    args: CreateWebLoginTokenCommandInput,
    options?: MWAARequestOptions
  ): Promise<CreateWebLoginTokenCommandOutput>;
  createWebLoginToken(
    args: CreateWebLoginTokenCommandInput,
    cb: (err: any, data?: CreateWebLoginTokenCommandOutput) => void
  ): void;
  createWebLoginToken(
    args: CreateWebLoginTokenCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: CreateWebLoginTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentCommand}
   */
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options?: MWAARequestOptions
  ): Promise<DeleteEnvironmentCommandOutput>;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentCommand}
   */
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options?: MWAARequestOptions
  ): Promise<GetEnvironmentCommandOutput>;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeRestApiCommand}
   */
  invokeRestApi(
    args: InvokeRestApiCommandInput,
    options?: MWAARequestOptions
  ): Promise<InvokeRestApiCommandOutput>;
  invokeRestApi(
    args: InvokeRestApiCommandInput,
    cb: (err: any, data?: InvokeRestApiCommandOutput) => void
  ): void;
  invokeRestApi(
    args: InvokeRestApiCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: InvokeRestApiCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentsCommand}
   */
  listEnvironments(): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options?: MWAARequestOptions
  ): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: MWAARequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishMetricsCommand}
   */
  publishMetrics(
    args: PublishMetricsCommandInput,
    options?: MWAARequestOptions
  ): Promise<PublishMetricsCommandOutput>;
  publishMetrics(
    args: PublishMetricsCommandInput,
    cb: (err: any, data?: PublishMetricsCommandOutput) => void
  ): void;
  publishMetrics(
    args: PublishMetricsCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: PublishMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: MWAARequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: MWAARequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentCommand}
   */
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options?: MWAARequestOptions
  ): Promise<UpdateEnvironmentCommandOutput>;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options: MWAARequestOptions,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentsCommandOutput}.
   */
  paginateListEnvironments(
    args?: ListEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["Environments"]>[number]>;
}

/**
 * Amazon Managed Workflows for Apache Airflow
 *
 * This section contains the Amazon Managed Workflows for Apache Airflow (MWAA) API reference documentation. For more information, see
 * [What is Amazon MWAA?](https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html).
 *
 * **Endpoints**
 *
 * - `api.airflow.\{region\}.amazonaws.com` (use `api.airflow.\{region\}.api.aws` for IPv6) - This endpoint is used for environment
 *   management.
 *
 *   - [CreateEnvironment](https://docs.aws.amazon.com/mwaa/latest/API/API_CreateEnvironment.html)
 *   - [DeleteEnvironment](https://docs.aws.amazon.com/mwaa/latest/API/API_DeleteEnvironment.html)
 *   - [GetEnvironment](https://docs.aws.amazon.com/mwaa/latest/API/API_GetEnvironment.html)
 *   - [ListEnvironments](https://docs.aws.amazon.com/mwaa/latest/API/API_ListEnvironments.html)
 *   - [ListTagsForResource](https://docs.aws.amazon.com/mwaa/latest/API/API_ListTagsForResource.html)
 *   - [TagResource](https://docs.aws.amazon.com/mwaa/latest/API/API_TagResource.html)
 *   - [UntagResource](https://docs.aws.amazon.com/mwaa/latest/API/API_UntagResource.html)
 *   - [UpdateEnvironment](https://docs.aws.amazon.com/mwaa/latest/API/API_UpdateEnvironment.html)
 * - `env.airflow.\{region\}.amazonaws.com` (use `env.airflow.\{region\}.api.aws` for IPv6) - This endpoint is used to operate the Airflow
 *   environment.
 *
 *   - [CreateCliToken](https://docs.aws.amazon.com/mwaa/latest/API/API_CreateCliToken.html)
 *   - [CreateWebLoginToken](https://docs.aws.amazon.com/mwaa/latest/API/API_CreateWebLoginToken.html)
 *   - [InvokeRestApi](https://docs.aws.amazon.com/mwaa/latest/API/API_InvokeRestApi.html)
 *
 * **Regions**
 *
 * For a list of supported regions, see [Amazon MWAA endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/mwaa.html) in
 * the *Amazon Web Services General Reference*.
 *
 * @public
 */
export class MWAA extends MWAAClient implements MWAA {}
createAggregatedClient(commands, MWAA, { paginators });
