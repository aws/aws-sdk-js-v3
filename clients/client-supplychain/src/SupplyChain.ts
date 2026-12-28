// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CreateBillOfMaterialsImportJobCommandInput,
  type CreateBillOfMaterialsImportJobCommandOutput,
  CreateBillOfMaterialsImportJobCommand,
} from "./commands/CreateBillOfMaterialsImportJobCommand";
import {
  type CreateDataIntegrationFlowCommandInput,
  type CreateDataIntegrationFlowCommandOutput,
  CreateDataIntegrationFlowCommand,
} from "./commands/CreateDataIntegrationFlowCommand";
import {
  type CreateDataLakeDatasetCommandInput,
  type CreateDataLakeDatasetCommandOutput,
  CreateDataLakeDatasetCommand,
} from "./commands/CreateDataLakeDatasetCommand";
import {
  type CreateDataLakeNamespaceCommandInput,
  type CreateDataLakeNamespaceCommandOutput,
  CreateDataLakeNamespaceCommand,
} from "./commands/CreateDataLakeNamespaceCommand";
import {
  type CreateInstanceCommandInput,
  type CreateInstanceCommandOutput,
  CreateInstanceCommand,
} from "./commands/CreateInstanceCommand";
import {
  type DeleteDataIntegrationFlowCommandInput,
  type DeleteDataIntegrationFlowCommandOutput,
  DeleteDataIntegrationFlowCommand,
} from "./commands/DeleteDataIntegrationFlowCommand";
import {
  type DeleteDataLakeDatasetCommandInput,
  type DeleteDataLakeDatasetCommandOutput,
  DeleteDataLakeDatasetCommand,
} from "./commands/DeleteDataLakeDatasetCommand";
import {
  type DeleteDataLakeNamespaceCommandInput,
  type DeleteDataLakeNamespaceCommandOutput,
  DeleteDataLakeNamespaceCommand,
} from "./commands/DeleteDataLakeNamespaceCommand";
import {
  type DeleteInstanceCommandInput,
  type DeleteInstanceCommandOutput,
  DeleteInstanceCommand,
} from "./commands/DeleteInstanceCommand";
import {
  type GetBillOfMaterialsImportJobCommandInput,
  type GetBillOfMaterialsImportJobCommandOutput,
  GetBillOfMaterialsImportJobCommand,
} from "./commands/GetBillOfMaterialsImportJobCommand";
import {
  type GetDataIntegrationEventCommandInput,
  type GetDataIntegrationEventCommandOutput,
  GetDataIntegrationEventCommand,
} from "./commands/GetDataIntegrationEventCommand";
import {
  type GetDataIntegrationFlowCommandInput,
  type GetDataIntegrationFlowCommandOutput,
  GetDataIntegrationFlowCommand,
} from "./commands/GetDataIntegrationFlowCommand";
import {
  type GetDataIntegrationFlowExecutionCommandInput,
  type GetDataIntegrationFlowExecutionCommandOutput,
  GetDataIntegrationFlowExecutionCommand,
} from "./commands/GetDataIntegrationFlowExecutionCommand";
import {
  type GetDataLakeDatasetCommandInput,
  type GetDataLakeDatasetCommandOutput,
  GetDataLakeDatasetCommand,
} from "./commands/GetDataLakeDatasetCommand";
import {
  type GetDataLakeNamespaceCommandInput,
  type GetDataLakeNamespaceCommandOutput,
  GetDataLakeNamespaceCommand,
} from "./commands/GetDataLakeNamespaceCommand";
import {
  type GetInstanceCommandInput,
  type GetInstanceCommandOutput,
  GetInstanceCommand,
} from "./commands/GetInstanceCommand";
import {
  type ListDataIntegrationEventsCommandInput,
  type ListDataIntegrationEventsCommandOutput,
  ListDataIntegrationEventsCommand,
} from "./commands/ListDataIntegrationEventsCommand";
import {
  type ListDataIntegrationFlowExecutionsCommandInput,
  type ListDataIntegrationFlowExecutionsCommandOutput,
  ListDataIntegrationFlowExecutionsCommand,
} from "./commands/ListDataIntegrationFlowExecutionsCommand";
import {
  type ListDataIntegrationFlowsCommandInput,
  type ListDataIntegrationFlowsCommandOutput,
  ListDataIntegrationFlowsCommand,
} from "./commands/ListDataIntegrationFlowsCommand";
import {
  type ListDataLakeDatasetsCommandInput,
  type ListDataLakeDatasetsCommandOutput,
  ListDataLakeDatasetsCommand,
} from "./commands/ListDataLakeDatasetsCommand";
import {
  type ListDataLakeNamespacesCommandInput,
  type ListDataLakeNamespacesCommandOutput,
  ListDataLakeNamespacesCommand,
} from "./commands/ListDataLakeNamespacesCommand";
import {
  type ListInstancesCommandInput,
  type ListInstancesCommandOutput,
  ListInstancesCommand,
} from "./commands/ListInstancesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type SendDataIntegrationEventCommandInput,
  type SendDataIntegrationEventCommandOutput,
  SendDataIntegrationEventCommand,
} from "./commands/SendDataIntegrationEventCommand";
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
  type UpdateDataIntegrationFlowCommandInput,
  type UpdateDataIntegrationFlowCommandOutput,
  UpdateDataIntegrationFlowCommand,
} from "./commands/UpdateDataIntegrationFlowCommand";
import {
  type UpdateDataLakeDatasetCommandInput,
  type UpdateDataLakeDatasetCommandOutput,
  UpdateDataLakeDatasetCommand,
} from "./commands/UpdateDataLakeDatasetCommand";
import {
  type UpdateDataLakeNamespaceCommandInput,
  type UpdateDataLakeNamespaceCommandOutput,
  UpdateDataLakeNamespaceCommand,
} from "./commands/UpdateDataLakeNamespaceCommand";
import {
  type UpdateInstanceCommandInput,
  type UpdateInstanceCommandOutput,
  UpdateInstanceCommand,
} from "./commands/UpdateInstanceCommand";
import { paginateListDataIntegrationEvents } from "./pagination/ListDataIntegrationEventsPaginator";
import { paginateListDataIntegrationFlowExecutions } from "./pagination/ListDataIntegrationFlowExecutionsPaginator";
import { paginateListDataIntegrationFlows } from "./pagination/ListDataIntegrationFlowsPaginator";
import { paginateListDataLakeDatasets } from "./pagination/ListDataLakeDatasetsPaginator";
import { paginateListDataLakeNamespaces } from "./pagination/ListDataLakeNamespacesPaginator";
import { paginateListInstances } from "./pagination/ListInstancesPaginator";
import { SupplyChainClient } from "./SupplyChainClient";

const commands = {
  CreateBillOfMaterialsImportJobCommand,
  CreateDataIntegrationFlowCommand,
  CreateDataLakeDatasetCommand,
  CreateDataLakeNamespaceCommand,
  CreateInstanceCommand,
  DeleteDataIntegrationFlowCommand,
  DeleteDataLakeDatasetCommand,
  DeleteDataLakeNamespaceCommand,
  DeleteInstanceCommand,
  GetBillOfMaterialsImportJobCommand,
  GetDataIntegrationEventCommand,
  GetDataIntegrationFlowCommand,
  GetDataIntegrationFlowExecutionCommand,
  GetDataLakeDatasetCommand,
  GetDataLakeNamespaceCommand,
  GetInstanceCommand,
  ListDataIntegrationEventsCommand,
  ListDataIntegrationFlowExecutionsCommand,
  ListDataIntegrationFlowsCommand,
  ListDataLakeDatasetsCommand,
  ListDataLakeNamespacesCommand,
  ListInstancesCommand,
  ListTagsForResourceCommand,
  SendDataIntegrationEventCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateDataIntegrationFlowCommand,
  UpdateDataLakeDatasetCommand,
  UpdateDataLakeNamespaceCommand,
  UpdateInstanceCommand,
};
const paginators = {
  paginateListDataIntegrationEvents,
  paginateListDataIntegrationFlowExecutions,
  paginateListDataIntegrationFlows,
  paginateListDataLakeDatasets,
  paginateListDataLakeNamespaces,
  paginateListInstances,
};

/**
 * @public
 */
export interface SupplyChainRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface SupplyChain {
  /**
   * @see {@link CreateBillOfMaterialsImportJobCommand}
   */
  createBillOfMaterialsImportJob(
    args: CreateBillOfMaterialsImportJobCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<CreateBillOfMaterialsImportJobCommandOutput>;
  createBillOfMaterialsImportJob(
    args: CreateBillOfMaterialsImportJobCommandInput,
    cb: (err: any, data?: CreateBillOfMaterialsImportJobCommandOutput) => void
  ): void;
  createBillOfMaterialsImportJob(
    args: CreateBillOfMaterialsImportJobCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: CreateBillOfMaterialsImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataIntegrationFlowCommand}
   */
  createDataIntegrationFlow(
    args: CreateDataIntegrationFlowCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<CreateDataIntegrationFlowCommandOutput>;
  createDataIntegrationFlow(
    args: CreateDataIntegrationFlowCommandInput,
    cb: (err: any, data?: CreateDataIntegrationFlowCommandOutput) => void
  ): void;
  createDataIntegrationFlow(
    args: CreateDataIntegrationFlowCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: CreateDataIntegrationFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataLakeDatasetCommand}
   */
  createDataLakeDataset(
    args: CreateDataLakeDatasetCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<CreateDataLakeDatasetCommandOutput>;
  createDataLakeDataset(
    args: CreateDataLakeDatasetCommandInput,
    cb: (err: any, data?: CreateDataLakeDatasetCommandOutput) => void
  ): void;
  createDataLakeDataset(
    args: CreateDataLakeDatasetCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: CreateDataLakeDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataLakeNamespaceCommand}
   */
  createDataLakeNamespace(
    args: CreateDataLakeNamespaceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<CreateDataLakeNamespaceCommandOutput>;
  createDataLakeNamespace(
    args: CreateDataLakeNamespaceCommandInput,
    cb: (err: any, data?: CreateDataLakeNamespaceCommandOutput) => void
  ): void;
  createDataLakeNamespace(
    args: CreateDataLakeNamespaceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: CreateDataLakeNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInstanceCommand}
   */
  createInstance(): Promise<CreateInstanceCommandOutput>;
  createInstance(
    args: CreateInstanceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<CreateInstanceCommandOutput>;
  createInstance(
    args: CreateInstanceCommandInput,
    cb: (err: any, data?: CreateInstanceCommandOutput) => void
  ): void;
  createInstance(
    args: CreateInstanceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: CreateInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataIntegrationFlowCommand}
   */
  deleteDataIntegrationFlow(
    args: DeleteDataIntegrationFlowCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<DeleteDataIntegrationFlowCommandOutput>;
  deleteDataIntegrationFlow(
    args: DeleteDataIntegrationFlowCommandInput,
    cb: (err: any, data?: DeleteDataIntegrationFlowCommandOutput) => void
  ): void;
  deleteDataIntegrationFlow(
    args: DeleteDataIntegrationFlowCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: DeleteDataIntegrationFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataLakeDatasetCommand}
   */
  deleteDataLakeDataset(
    args: DeleteDataLakeDatasetCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<DeleteDataLakeDatasetCommandOutput>;
  deleteDataLakeDataset(
    args: DeleteDataLakeDatasetCommandInput,
    cb: (err: any, data?: DeleteDataLakeDatasetCommandOutput) => void
  ): void;
  deleteDataLakeDataset(
    args: DeleteDataLakeDatasetCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: DeleteDataLakeDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataLakeNamespaceCommand}
   */
  deleteDataLakeNamespace(
    args: DeleteDataLakeNamespaceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<DeleteDataLakeNamespaceCommandOutput>;
  deleteDataLakeNamespace(
    args: DeleteDataLakeNamespaceCommandInput,
    cb: (err: any, data?: DeleteDataLakeNamespaceCommandOutput) => void
  ): void;
  deleteDataLakeNamespace(
    args: DeleteDataLakeNamespaceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: DeleteDataLakeNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInstanceCommand}
   */
  deleteInstance(
    args: DeleteInstanceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<DeleteInstanceCommandOutput>;
  deleteInstance(
    args: DeleteInstanceCommandInput,
    cb: (err: any, data?: DeleteInstanceCommandOutput) => void
  ): void;
  deleteInstance(
    args: DeleteInstanceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: DeleteInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBillOfMaterialsImportJobCommand}
   */
  getBillOfMaterialsImportJob(
    args: GetBillOfMaterialsImportJobCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<GetBillOfMaterialsImportJobCommandOutput>;
  getBillOfMaterialsImportJob(
    args: GetBillOfMaterialsImportJobCommandInput,
    cb: (err: any, data?: GetBillOfMaterialsImportJobCommandOutput) => void
  ): void;
  getBillOfMaterialsImportJob(
    args: GetBillOfMaterialsImportJobCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: GetBillOfMaterialsImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataIntegrationEventCommand}
   */
  getDataIntegrationEvent(
    args: GetDataIntegrationEventCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<GetDataIntegrationEventCommandOutput>;
  getDataIntegrationEvent(
    args: GetDataIntegrationEventCommandInput,
    cb: (err: any, data?: GetDataIntegrationEventCommandOutput) => void
  ): void;
  getDataIntegrationEvent(
    args: GetDataIntegrationEventCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: GetDataIntegrationEventCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataIntegrationFlowCommand}
   */
  getDataIntegrationFlow(
    args: GetDataIntegrationFlowCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<GetDataIntegrationFlowCommandOutput>;
  getDataIntegrationFlow(
    args: GetDataIntegrationFlowCommandInput,
    cb: (err: any, data?: GetDataIntegrationFlowCommandOutput) => void
  ): void;
  getDataIntegrationFlow(
    args: GetDataIntegrationFlowCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: GetDataIntegrationFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataIntegrationFlowExecutionCommand}
   */
  getDataIntegrationFlowExecution(
    args: GetDataIntegrationFlowExecutionCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<GetDataIntegrationFlowExecutionCommandOutput>;
  getDataIntegrationFlowExecution(
    args: GetDataIntegrationFlowExecutionCommandInput,
    cb: (err: any, data?: GetDataIntegrationFlowExecutionCommandOutput) => void
  ): void;
  getDataIntegrationFlowExecution(
    args: GetDataIntegrationFlowExecutionCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: GetDataIntegrationFlowExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakeDatasetCommand}
   */
  getDataLakeDataset(
    args: GetDataLakeDatasetCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<GetDataLakeDatasetCommandOutput>;
  getDataLakeDataset(
    args: GetDataLakeDatasetCommandInput,
    cb: (err: any, data?: GetDataLakeDatasetCommandOutput) => void
  ): void;
  getDataLakeDataset(
    args: GetDataLakeDatasetCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: GetDataLakeDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataLakeNamespaceCommand}
   */
  getDataLakeNamespace(
    args: GetDataLakeNamespaceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<GetDataLakeNamespaceCommandOutput>;
  getDataLakeNamespace(
    args: GetDataLakeNamespaceCommandInput,
    cb: (err: any, data?: GetDataLakeNamespaceCommandOutput) => void
  ): void;
  getDataLakeNamespace(
    args: GetDataLakeNamespaceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: GetDataLakeNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInstanceCommand}
   */
  getInstance(
    args: GetInstanceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<GetInstanceCommandOutput>;
  getInstance(
    args: GetInstanceCommandInput,
    cb: (err: any, data?: GetInstanceCommandOutput) => void
  ): void;
  getInstance(
    args: GetInstanceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: GetInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataIntegrationEventsCommand}
   */
  listDataIntegrationEvents(
    args: ListDataIntegrationEventsCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<ListDataIntegrationEventsCommandOutput>;
  listDataIntegrationEvents(
    args: ListDataIntegrationEventsCommandInput,
    cb: (err: any, data?: ListDataIntegrationEventsCommandOutput) => void
  ): void;
  listDataIntegrationEvents(
    args: ListDataIntegrationEventsCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: ListDataIntegrationEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataIntegrationFlowExecutionsCommand}
   */
  listDataIntegrationFlowExecutions(
    args: ListDataIntegrationFlowExecutionsCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<ListDataIntegrationFlowExecutionsCommandOutput>;
  listDataIntegrationFlowExecutions(
    args: ListDataIntegrationFlowExecutionsCommandInput,
    cb: (err: any, data?: ListDataIntegrationFlowExecutionsCommandOutput) => void
  ): void;
  listDataIntegrationFlowExecutions(
    args: ListDataIntegrationFlowExecutionsCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: ListDataIntegrationFlowExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataIntegrationFlowsCommand}
   */
  listDataIntegrationFlows(
    args: ListDataIntegrationFlowsCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<ListDataIntegrationFlowsCommandOutput>;
  listDataIntegrationFlows(
    args: ListDataIntegrationFlowsCommandInput,
    cb: (err: any, data?: ListDataIntegrationFlowsCommandOutput) => void
  ): void;
  listDataIntegrationFlows(
    args: ListDataIntegrationFlowsCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: ListDataIntegrationFlowsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataLakeDatasetsCommand}
   */
  listDataLakeDatasets(
    args: ListDataLakeDatasetsCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<ListDataLakeDatasetsCommandOutput>;
  listDataLakeDatasets(
    args: ListDataLakeDatasetsCommandInput,
    cb: (err: any, data?: ListDataLakeDatasetsCommandOutput) => void
  ): void;
  listDataLakeDatasets(
    args: ListDataLakeDatasetsCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: ListDataLakeDatasetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataLakeNamespacesCommand}
   */
  listDataLakeNamespaces(
    args: ListDataLakeNamespacesCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<ListDataLakeNamespacesCommandOutput>;
  listDataLakeNamespaces(
    args: ListDataLakeNamespacesCommandInput,
    cb: (err: any, data?: ListDataLakeNamespacesCommandOutput) => void
  ): void;
  listDataLakeNamespaces(
    args: ListDataLakeNamespacesCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: ListDataLakeNamespacesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstancesCommand}
   */
  listInstances(): Promise<ListInstancesCommandOutput>;
  listInstances(
    args: ListInstancesCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<ListInstancesCommandOutput>;
  listInstances(
    args: ListInstancesCommandInput,
    cb: (err: any, data?: ListInstancesCommandOutput) => void
  ): void;
  listInstances(
    args: ListInstancesCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: ListInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link SendDataIntegrationEventCommand}
   */
  sendDataIntegrationEvent(
    args: SendDataIntegrationEventCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<SendDataIntegrationEventCommandOutput>;
  sendDataIntegrationEvent(
    args: SendDataIntegrationEventCommandInput,
    cb: (err: any, data?: SendDataIntegrationEventCommandOutput) => void
  ): void;
  sendDataIntegrationEvent(
    args: SendDataIntegrationEventCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: SendDataIntegrationEventCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataIntegrationFlowCommand}
   */
  updateDataIntegrationFlow(
    args: UpdateDataIntegrationFlowCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<UpdateDataIntegrationFlowCommandOutput>;
  updateDataIntegrationFlow(
    args: UpdateDataIntegrationFlowCommandInput,
    cb: (err: any, data?: UpdateDataIntegrationFlowCommandOutput) => void
  ): void;
  updateDataIntegrationFlow(
    args: UpdateDataIntegrationFlowCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: UpdateDataIntegrationFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataLakeDatasetCommand}
   */
  updateDataLakeDataset(
    args: UpdateDataLakeDatasetCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<UpdateDataLakeDatasetCommandOutput>;
  updateDataLakeDataset(
    args: UpdateDataLakeDatasetCommandInput,
    cb: (err: any, data?: UpdateDataLakeDatasetCommandOutput) => void
  ): void;
  updateDataLakeDataset(
    args: UpdateDataLakeDatasetCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: UpdateDataLakeDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataLakeNamespaceCommand}
   */
  updateDataLakeNamespace(
    args: UpdateDataLakeNamespaceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<UpdateDataLakeNamespaceCommandOutput>;
  updateDataLakeNamespace(
    args: UpdateDataLakeNamespaceCommandInput,
    cb: (err: any, data?: UpdateDataLakeNamespaceCommandOutput) => void
  ): void;
  updateDataLakeNamespace(
    args: UpdateDataLakeNamespaceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: UpdateDataLakeNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInstanceCommand}
   */
  updateInstance(
    args: UpdateInstanceCommandInput,
    options?: SupplyChainRequestOptions
  ): Promise<UpdateInstanceCommandOutput>;
  updateInstance(
    args: UpdateInstanceCommandInput,
    cb: (err: any, data?: UpdateInstanceCommandOutput) => void
  ): void;
  updateInstance(
    args: UpdateInstanceCommandInput,
    options: SupplyChainRequestOptions,
    cb: (err: any, data?: UpdateInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataIntegrationEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataIntegrationEventsCommandOutput}.
   */
  paginateListDataIntegrationEvents(
    args: ListDataIntegrationEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataIntegrationEventsCommandOutput, NonNullable<ListDataIntegrationEventsCommandOutput["events"]>[number]>;

  /**
   * @see {@link ListDataIntegrationFlowExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataIntegrationFlowExecutionsCommandOutput}.
   */
  paginateListDataIntegrationFlowExecutions(
    args: ListDataIntegrationFlowExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataIntegrationFlowExecutionsCommandOutput, NonNullable<ListDataIntegrationFlowExecutionsCommandOutput["flowExecutions"]>[number]>;

  /**
   * @see {@link ListDataIntegrationFlowsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataIntegrationFlowsCommandOutput}.
   */
  paginateListDataIntegrationFlows(
    args: ListDataIntegrationFlowsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataIntegrationFlowsCommandOutput, NonNullable<ListDataIntegrationFlowsCommandOutput["flows"]>[number]>;

  /**
   * @see {@link ListDataLakeDatasetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataLakeDatasetsCommandOutput}.
   */
  paginateListDataLakeDatasets(
    args: ListDataLakeDatasetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataLakeDatasetsCommandOutput, NonNullable<ListDataLakeDatasetsCommandOutput["datasets"]>[number]>;

  /**
   * @see {@link ListDataLakeNamespacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataLakeNamespacesCommandOutput}.
   */
  paginateListDataLakeNamespaces(
    args: ListDataLakeNamespacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataLakeNamespacesCommandOutput, NonNullable<ListDataLakeNamespacesCommandOutput["namespaces"]>[number]>;

  /**
   * @see {@link ListInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstancesCommandOutput}.
   */
  paginateListInstances(
    args?: ListInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInstancesCommandOutput, NonNullable<ListInstancesCommandOutput["instances"]>[number]>;
}

/**
 * AWS Supply Chain is a cloud-based application that works with your enterprise resource planning (ERP) and supply chain management
 * systems. Using AWS Supply Chain, you can connect and extract your inventory, supply, and demand related data from existing ERP or
 * supply chain systems into a single data model.
 *
 * The AWS Supply Chain API supports configuration data import for Supply Planning.
 *
 * All AWS Supply chain API operations are Amazon-authenticated and certificate-signed. They not only require the use of the AWS SDK, but
 * also allow for the exclusive use of AWS Identity and Access Management users and roles to help facilitate access, trust, and permission
 * policies.
 *
 * @public
 */
export class SupplyChain extends SupplyChainClient implements SupplyChain {}
createAggregatedClient(commands, SupplyChain, { paginators });
