// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CreateConnectorCommandInput,
  type CreateConnectorCommandOutput,
  CreateConnectorCommand,
} from "./commands/CreateConnectorCommand";
import {
  type CreateCustomPluginCommandInput,
  type CreateCustomPluginCommandOutput,
  CreateCustomPluginCommand,
} from "./commands/CreateCustomPluginCommand";
import {
  type CreateWorkerConfigurationCommandInput,
  type CreateWorkerConfigurationCommandOutput,
  CreateWorkerConfigurationCommand,
} from "./commands/CreateWorkerConfigurationCommand";
import {
  type DeleteConnectorCommandInput,
  type DeleteConnectorCommandOutput,
  DeleteConnectorCommand,
} from "./commands/DeleteConnectorCommand";
import {
  type DeleteCustomPluginCommandInput,
  type DeleteCustomPluginCommandOutput,
  DeleteCustomPluginCommand,
} from "./commands/DeleteCustomPluginCommand";
import {
  type DeleteWorkerConfigurationCommandInput,
  type DeleteWorkerConfigurationCommandOutput,
  DeleteWorkerConfigurationCommand,
} from "./commands/DeleteWorkerConfigurationCommand";
import {
  type DescribeConnectorCommandInput,
  type DescribeConnectorCommandOutput,
  DescribeConnectorCommand,
} from "./commands/DescribeConnectorCommand";
import {
  type DescribeConnectorOperationCommandInput,
  type DescribeConnectorOperationCommandOutput,
  DescribeConnectorOperationCommand,
} from "./commands/DescribeConnectorOperationCommand";
import {
  type DescribeCustomPluginCommandInput,
  type DescribeCustomPluginCommandOutput,
  DescribeCustomPluginCommand,
} from "./commands/DescribeCustomPluginCommand";
import {
  type DescribeWorkerConfigurationCommandInput,
  type DescribeWorkerConfigurationCommandOutput,
  DescribeWorkerConfigurationCommand,
} from "./commands/DescribeWorkerConfigurationCommand";
import {
  type ListConnectorOperationsCommandInput,
  type ListConnectorOperationsCommandOutput,
  ListConnectorOperationsCommand,
} from "./commands/ListConnectorOperationsCommand";
import {
  type ListConnectorsCommandInput,
  type ListConnectorsCommandOutput,
  ListConnectorsCommand,
} from "./commands/ListConnectorsCommand";
import {
  type ListCustomPluginsCommandInput,
  type ListCustomPluginsCommandOutput,
  ListCustomPluginsCommand,
} from "./commands/ListCustomPluginsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListWorkerConfigurationsCommandInput,
  type ListWorkerConfigurationsCommandOutput,
  ListWorkerConfigurationsCommand,
} from "./commands/ListWorkerConfigurationsCommand";
import {
  type PauseConnectorCommandInput,
  type PauseConnectorCommandOutput,
  PauseConnectorCommand,
} from "./commands/PauseConnectorCommand";
import {
  type RestartConnectorCommandInput,
  type RestartConnectorCommandOutput,
  RestartConnectorCommand,
} from "./commands/RestartConnectorCommand";
import {
  type ResumeConnectorCommandInput,
  type ResumeConnectorCommandOutput,
  ResumeConnectorCommand,
} from "./commands/ResumeConnectorCommand";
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
  type UpdateConnectorCommandInput,
  type UpdateConnectorCommandOutput,
  UpdateConnectorCommand,
} from "./commands/UpdateConnectorCommand";
import { KafkaConnectClient } from "./KafkaConnectClient";
import { paginateListConnectorOperations } from "./pagination/ListConnectorOperationsPaginator";
import { paginateListConnectors } from "./pagination/ListConnectorsPaginator";
import { paginateListCustomPlugins } from "./pagination/ListCustomPluginsPaginator";
import { paginateListWorkerConfigurations } from "./pagination/ListWorkerConfigurationsPaginator";

const commands = {
  CreateConnectorCommand,
  CreateCustomPluginCommand,
  CreateWorkerConfigurationCommand,
  DeleteConnectorCommand,
  DeleteCustomPluginCommand,
  DeleteWorkerConfigurationCommand,
  DescribeConnectorCommand,
  DescribeConnectorOperationCommand,
  DescribeCustomPluginCommand,
  DescribeWorkerConfigurationCommand,
  ListConnectorOperationsCommand,
  ListConnectorsCommand,
  ListCustomPluginsCommand,
  ListTagsForResourceCommand,
  ListWorkerConfigurationsCommand,
  PauseConnectorCommand,
  RestartConnectorCommand,
  ResumeConnectorCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateConnectorCommand,
};
const paginators = {
  paginateListConnectorOperations,
  paginateListConnectors,
  paginateListCustomPlugins,
  paginateListWorkerConfigurations,
};

/**
 * @public
 */
export interface KafkaConnectRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface KafkaConnect {
  /**
   * @see {@link CreateConnectorCommand}
   */
  createConnector(
    args: CreateConnectorCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<CreateConnectorCommandOutput>;
  createConnector(
    args: CreateConnectorCommandInput,
    cb: (err: any, data?: CreateConnectorCommandOutput) => void
  ): void;
  createConnector(
    args: CreateConnectorCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: CreateConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomPluginCommand}
   */
  createCustomPlugin(
    args: CreateCustomPluginCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<CreateCustomPluginCommandOutput>;
  createCustomPlugin(
    args: CreateCustomPluginCommandInput,
    cb: (err: any, data?: CreateCustomPluginCommandOutput) => void
  ): void;
  createCustomPlugin(
    args: CreateCustomPluginCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: CreateCustomPluginCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkerConfigurationCommand}
   */
  createWorkerConfiguration(
    args: CreateWorkerConfigurationCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<CreateWorkerConfigurationCommandOutput>;
  createWorkerConfiguration(
    args: CreateWorkerConfigurationCommandInput,
    cb: (err: any, data?: CreateWorkerConfigurationCommandOutput) => void
  ): void;
  createWorkerConfiguration(
    args: CreateWorkerConfigurationCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: CreateWorkerConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectorCommand}
   */
  deleteConnector(
    args: DeleteConnectorCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<DeleteConnectorCommandOutput>;
  deleteConnector(
    args: DeleteConnectorCommandInput,
    cb: (err: any, data?: DeleteConnectorCommandOutput) => void
  ): void;
  deleteConnector(
    args: DeleteConnectorCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: DeleteConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomPluginCommand}
   */
  deleteCustomPlugin(
    args: DeleteCustomPluginCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<DeleteCustomPluginCommandOutput>;
  deleteCustomPlugin(
    args: DeleteCustomPluginCommandInput,
    cb: (err: any, data?: DeleteCustomPluginCommandOutput) => void
  ): void;
  deleteCustomPlugin(
    args: DeleteCustomPluginCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: DeleteCustomPluginCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkerConfigurationCommand}
   */
  deleteWorkerConfiguration(
    args: DeleteWorkerConfigurationCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<DeleteWorkerConfigurationCommandOutput>;
  deleteWorkerConfiguration(
    args: DeleteWorkerConfigurationCommandInput,
    cb: (err: any, data?: DeleteWorkerConfigurationCommandOutput) => void
  ): void;
  deleteWorkerConfiguration(
    args: DeleteWorkerConfigurationCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: DeleteWorkerConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConnectorCommand}
   */
  describeConnector(
    args: DescribeConnectorCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<DescribeConnectorCommandOutput>;
  describeConnector(
    args: DescribeConnectorCommandInput,
    cb: (err: any, data?: DescribeConnectorCommandOutput) => void
  ): void;
  describeConnector(
    args: DescribeConnectorCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: DescribeConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConnectorOperationCommand}
   */
  describeConnectorOperation(
    args: DescribeConnectorOperationCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<DescribeConnectorOperationCommandOutput>;
  describeConnectorOperation(
    args: DescribeConnectorOperationCommandInput,
    cb: (err: any, data?: DescribeConnectorOperationCommandOutput) => void
  ): void;
  describeConnectorOperation(
    args: DescribeConnectorOperationCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: DescribeConnectorOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomPluginCommand}
   */
  describeCustomPlugin(
    args: DescribeCustomPluginCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<DescribeCustomPluginCommandOutput>;
  describeCustomPlugin(
    args: DescribeCustomPluginCommandInput,
    cb: (err: any, data?: DescribeCustomPluginCommandOutput) => void
  ): void;
  describeCustomPlugin(
    args: DescribeCustomPluginCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: DescribeCustomPluginCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkerConfigurationCommand}
   */
  describeWorkerConfiguration(
    args: DescribeWorkerConfigurationCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<DescribeWorkerConfigurationCommandOutput>;
  describeWorkerConfiguration(
    args: DescribeWorkerConfigurationCommandInput,
    cb: (err: any, data?: DescribeWorkerConfigurationCommandOutput) => void
  ): void;
  describeWorkerConfiguration(
    args: DescribeWorkerConfigurationCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: DescribeWorkerConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectorOperationsCommand}
   */
  listConnectorOperations(
    args: ListConnectorOperationsCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<ListConnectorOperationsCommandOutput>;
  listConnectorOperations(
    args: ListConnectorOperationsCommandInput,
    cb: (err: any, data?: ListConnectorOperationsCommandOutput) => void
  ): void;
  listConnectorOperations(
    args: ListConnectorOperationsCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: ListConnectorOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectorsCommand}
   */
  listConnectors(): Promise<ListConnectorsCommandOutput>;
  listConnectors(
    args: ListConnectorsCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<ListConnectorsCommandOutput>;
  listConnectors(
    args: ListConnectorsCommandInput,
    cb: (err: any, data?: ListConnectorsCommandOutput) => void
  ): void;
  listConnectors(
    args: ListConnectorsCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: ListConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomPluginsCommand}
   */
  listCustomPlugins(): Promise<ListCustomPluginsCommandOutput>;
  listCustomPlugins(
    args: ListCustomPluginsCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<ListCustomPluginsCommandOutput>;
  listCustomPlugins(
    args: ListCustomPluginsCommandInput,
    cb: (err: any, data?: ListCustomPluginsCommandOutput) => void
  ): void;
  listCustomPlugins(
    args: ListCustomPluginsCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: ListCustomPluginsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkerConfigurationsCommand}
   */
  listWorkerConfigurations(): Promise<ListWorkerConfigurationsCommandOutput>;
  listWorkerConfigurations(
    args: ListWorkerConfigurationsCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<ListWorkerConfigurationsCommandOutput>;
  listWorkerConfigurations(
    args: ListWorkerConfigurationsCommandInput,
    cb: (err: any, data?: ListWorkerConfigurationsCommandOutput) => void
  ): void;
  listWorkerConfigurations(
    args: ListWorkerConfigurationsCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: ListWorkerConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link PauseConnectorCommand}
   */
  pauseConnector(
    args: PauseConnectorCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<PauseConnectorCommandOutput>;
  pauseConnector(
    args: PauseConnectorCommandInput,
    cb: (err: any, data?: PauseConnectorCommandOutput) => void
  ): void;
  pauseConnector(
    args: PauseConnectorCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: PauseConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link RestartConnectorCommand}
   */
  restartConnector(
    args: RestartConnectorCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<RestartConnectorCommandOutput>;
  restartConnector(
    args: RestartConnectorCommandInput,
    cb: (err: any, data?: RestartConnectorCommandOutput) => void
  ): void;
  restartConnector(
    args: RestartConnectorCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: RestartConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link ResumeConnectorCommand}
   */
  resumeConnector(
    args: ResumeConnectorCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<ResumeConnectorCommandOutput>;
  resumeConnector(
    args: ResumeConnectorCommandInput,
    cb: (err: any, data?: ResumeConnectorCommandOutput) => void
  ): void;
  resumeConnector(
    args: ResumeConnectorCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: ResumeConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectorCommand}
   */
  updateConnector(
    args: UpdateConnectorCommandInput,
    options?: KafkaConnectRequestOptions
  ): Promise<UpdateConnectorCommandOutput>;
  updateConnector(
    args: UpdateConnectorCommandInput,
    cb: (err: any, data?: UpdateConnectorCommandOutput) => void
  ): void;
  updateConnector(
    args: UpdateConnectorCommandInput,
    options: KafkaConnectRequestOptions,
    cb: (err: any, data?: UpdateConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectorOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectorOperationsCommandOutput}.
   */
  paginateListConnectorOperations(
    args: ListConnectorOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectorOperationsCommandOutput, NonNullable<ListConnectorOperationsCommandOutput["connectorOperations"]>[number]>;

  /**
   * @see {@link ListConnectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectorsCommandOutput}.
   */
  paginateListConnectors(
    args?: ListConnectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectorsCommandOutput, NonNullable<ListConnectorsCommandOutput["connectors"]>[number]>;

  /**
   * @see {@link ListCustomPluginsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomPluginsCommandOutput}.
   */
  paginateListCustomPlugins(
    args?: ListCustomPluginsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomPluginsCommandOutput, NonNullable<ListCustomPluginsCommandOutput["customPlugins"]>[number]>;

  /**
   * @see {@link ListWorkerConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkerConfigurationsCommandOutput}.
   */
  paginateListWorkerConfigurations(
    args?: ListWorkerConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkerConfigurationsCommandOutput, NonNullable<ListWorkerConfigurationsCommandOutput["workerConfigurations"]>[number]>;
}

/**
 * @public
 */
export class KafkaConnect extends KafkaConnectClient implements KafkaConnect {}
createAggregatedClient(commands, KafkaConnect, { paginators });
