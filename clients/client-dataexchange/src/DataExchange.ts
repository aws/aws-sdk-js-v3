// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AcceptDataGrantCommandInput,
  type AcceptDataGrantCommandOutput,
  AcceptDataGrantCommand,
} from "./commands/AcceptDataGrantCommand";
import { type CancelJobCommandInput, type CancelJobCommandOutput, CancelJobCommand } from "./commands/CancelJobCommand";
import {
  type CreateDataGrantCommandInput,
  type CreateDataGrantCommandOutput,
  CreateDataGrantCommand,
} from "./commands/CreateDataGrantCommand";
import {
  type CreateDataSetCommandInput,
  type CreateDataSetCommandOutput,
  CreateDataSetCommand,
} from "./commands/CreateDataSetCommand";
import {
  type CreateEventActionCommandInput,
  type CreateEventActionCommandOutput,
  CreateEventActionCommand,
} from "./commands/CreateEventActionCommand";
import { type CreateJobCommandInput, type CreateJobCommandOutput, CreateJobCommand } from "./commands/CreateJobCommand";
import {
  type CreateRevisionCommandInput,
  type CreateRevisionCommandOutput,
  CreateRevisionCommand,
} from "./commands/CreateRevisionCommand";
import {
  type DeleteAssetCommandInput,
  type DeleteAssetCommandOutput,
  DeleteAssetCommand,
} from "./commands/DeleteAssetCommand";
import {
  type DeleteDataGrantCommandInput,
  type DeleteDataGrantCommandOutput,
  DeleteDataGrantCommand,
} from "./commands/DeleteDataGrantCommand";
import {
  type DeleteDataSetCommandInput,
  type DeleteDataSetCommandOutput,
  DeleteDataSetCommand,
} from "./commands/DeleteDataSetCommand";
import {
  type DeleteEventActionCommandInput,
  type DeleteEventActionCommandOutput,
  DeleteEventActionCommand,
} from "./commands/DeleteEventActionCommand";
import {
  type DeleteRevisionCommandInput,
  type DeleteRevisionCommandOutput,
  DeleteRevisionCommand,
} from "./commands/DeleteRevisionCommand";
import { type GetAssetCommandInput, type GetAssetCommandOutput, GetAssetCommand } from "./commands/GetAssetCommand";
import {
  type GetDataGrantCommandInput,
  type GetDataGrantCommandOutput,
  GetDataGrantCommand,
} from "./commands/GetDataGrantCommand";
import {
  type GetDataSetCommandInput,
  type GetDataSetCommandOutput,
  GetDataSetCommand,
} from "./commands/GetDataSetCommand";
import {
  type GetEventActionCommandInput,
  type GetEventActionCommandOutput,
  GetEventActionCommand,
} from "./commands/GetEventActionCommand";
import { type GetJobCommandInput, type GetJobCommandOutput, GetJobCommand } from "./commands/GetJobCommand";
import {
  type GetReceivedDataGrantCommandInput,
  type GetReceivedDataGrantCommandOutput,
  GetReceivedDataGrantCommand,
} from "./commands/GetReceivedDataGrantCommand";
import {
  type GetRevisionCommandInput,
  type GetRevisionCommandOutput,
  GetRevisionCommand,
} from "./commands/GetRevisionCommand";
import {
  type ListDataGrantsCommandInput,
  type ListDataGrantsCommandOutput,
  ListDataGrantsCommand,
} from "./commands/ListDataGrantsCommand";
import {
  type ListDataSetRevisionsCommandInput,
  type ListDataSetRevisionsCommandOutput,
  ListDataSetRevisionsCommand,
} from "./commands/ListDataSetRevisionsCommand";
import {
  type ListDataSetsCommandInput,
  type ListDataSetsCommandOutput,
  ListDataSetsCommand,
} from "./commands/ListDataSetsCommand";
import {
  type ListEventActionsCommandInput,
  type ListEventActionsCommandOutput,
  ListEventActionsCommand,
} from "./commands/ListEventActionsCommand";
import { type ListJobsCommandInput, type ListJobsCommandOutput, ListJobsCommand } from "./commands/ListJobsCommand";
import {
  type ListReceivedDataGrantsCommandInput,
  type ListReceivedDataGrantsCommandOutput,
  ListReceivedDataGrantsCommand,
} from "./commands/ListReceivedDataGrantsCommand";
import {
  type ListRevisionAssetsCommandInput,
  type ListRevisionAssetsCommandOutput,
  ListRevisionAssetsCommand,
} from "./commands/ListRevisionAssetsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RevokeRevisionCommandInput,
  type RevokeRevisionCommandOutput,
  RevokeRevisionCommand,
} from "./commands/RevokeRevisionCommand";
import {
  type SendApiAssetCommandInput,
  type SendApiAssetCommandOutput,
  SendApiAssetCommand,
} from "./commands/SendApiAssetCommand";
import {
  type SendDataSetNotificationCommandInput,
  type SendDataSetNotificationCommandOutput,
  SendDataSetNotificationCommand,
} from "./commands/SendDataSetNotificationCommand";
import { type StartJobCommandInput, type StartJobCommandOutput, StartJobCommand } from "./commands/StartJobCommand";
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
  type UpdateAssetCommandInput,
  type UpdateAssetCommandOutput,
  UpdateAssetCommand,
} from "./commands/UpdateAssetCommand";
import {
  type UpdateDataSetCommandInput,
  type UpdateDataSetCommandOutput,
  UpdateDataSetCommand,
} from "./commands/UpdateDataSetCommand";
import {
  type UpdateEventActionCommandInput,
  type UpdateEventActionCommandOutput,
  UpdateEventActionCommand,
} from "./commands/UpdateEventActionCommand";
import {
  type UpdateRevisionCommandInput,
  type UpdateRevisionCommandOutput,
  UpdateRevisionCommand,
} from "./commands/UpdateRevisionCommand";
import { DataExchangeClient } from "./DataExchangeClient";
import { paginateListDataGrants } from "./pagination/ListDataGrantsPaginator";
import { paginateListDataSetRevisions } from "./pagination/ListDataSetRevisionsPaginator";
import { paginateListDataSets } from "./pagination/ListDataSetsPaginator";
import { paginateListEventActions } from "./pagination/ListEventActionsPaginator";
import { paginateListJobs } from "./pagination/ListJobsPaginator";
import { paginateListReceivedDataGrants } from "./pagination/ListReceivedDataGrantsPaginator";
import { paginateListRevisionAssets } from "./pagination/ListRevisionAssetsPaginator";

const commands = {
  AcceptDataGrantCommand,
  CancelJobCommand,
  CreateDataGrantCommand,
  CreateDataSetCommand,
  CreateEventActionCommand,
  CreateJobCommand,
  CreateRevisionCommand,
  DeleteAssetCommand,
  DeleteDataGrantCommand,
  DeleteDataSetCommand,
  DeleteEventActionCommand,
  DeleteRevisionCommand,
  GetAssetCommand,
  GetDataGrantCommand,
  GetDataSetCommand,
  GetEventActionCommand,
  GetJobCommand,
  GetReceivedDataGrantCommand,
  GetRevisionCommand,
  ListDataGrantsCommand,
  ListDataSetRevisionsCommand,
  ListDataSetsCommand,
  ListEventActionsCommand,
  ListJobsCommand,
  ListReceivedDataGrantsCommand,
  ListRevisionAssetsCommand,
  ListTagsForResourceCommand,
  RevokeRevisionCommand,
  SendApiAssetCommand,
  SendDataSetNotificationCommand,
  StartJobCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAssetCommand,
  UpdateDataSetCommand,
  UpdateEventActionCommand,
  UpdateRevisionCommand,
};
const paginators = {
  paginateListDataGrants,
  paginateListDataSetRevisions,
  paginateListDataSets,
  paginateListEventActions,
  paginateListJobs,
  paginateListReceivedDataGrants,
  paginateListRevisionAssets,
};

/**
 * @public
 */
export interface DataExchangeRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface DataExchange {
  /**
   * @see {@link AcceptDataGrantCommand}
   */
  acceptDataGrant(
    args: AcceptDataGrantCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<AcceptDataGrantCommandOutput>;
  acceptDataGrant(
    args: AcceptDataGrantCommandInput,
    cb: (err: any, data?: AcceptDataGrantCommandOutput) => void
  ): void;
  acceptDataGrant(
    args: AcceptDataGrantCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: AcceptDataGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelJobCommand}
   */
  cancelJob(
    args: CancelJobCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<CancelJobCommandOutput>;
  cancelJob(
    args: CancelJobCommandInput,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;
  cancelJob(
    args: CancelJobCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataGrantCommand}
   */
  createDataGrant(
    args: CreateDataGrantCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<CreateDataGrantCommandOutput>;
  createDataGrant(
    args: CreateDataGrantCommandInput,
    cb: (err: any, data?: CreateDataGrantCommandOutput) => void
  ): void;
  createDataGrant(
    args: CreateDataGrantCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: CreateDataGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataSetCommand}
   */
  createDataSet(
    args: CreateDataSetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<CreateDataSetCommandOutput>;
  createDataSet(
    args: CreateDataSetCommandInput,
    cb: (err: any, data?: CreateDataSetCommandOutput) => void
  ): void;
  createDataSet(
    args: CreateDataSetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: CreateDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEventActionCommand}
   */
  createEventAction(
    args: CreateEventActionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<CreateEventActionCommandOutput>;
  createEventAction(
    args: CreateEventActionCommandInput,
    cb: (err: any, data?: CreateEventActionCommandOutput) => void
  ): void;
  createEventAction(
    args: CreateEventActionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: CreateEventActionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateJobCommand}
   */
  createJob(
    args: CreateJobCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<CreateJobCommandOutput>;
  createJob(
    args: CreateJobCommandInput,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;
  createJob(
    args: CreateJobCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRevisionCommand}
   */
  createRevision(
    args: CreateRevisionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<CreateRevisionCommandOutput>;
  createRevision(
    args: CreateRevisionCommandInput,
    cb: (err: any, data?: CreateRevisionCommandOutput) => void
  ): void;
  createRevision(
    args: CreateRevisionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: CreateRevisionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssetCommand}
   */
  deleteAsset(
    args: DeleteAssetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<DeleteAssetCommandOutput>;
  deleteAsset(
    args: DeleteAssetCommandInput,
    cb: (err: any, data?: DeleteAssetCommandOutput) => void
  ): void;
  deleteAsset(
    args: DeleteAssetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: DeleteAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataGrantCommand}
   */
  deleteDataGrant(
    args: DeleteDataGrantCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<DeleteDataGrantCommandOutput>;
  deleteDataGrant(
    args: DeleteDataGrantCommandInput,
    cb: (err: any, data?: DeleteDataGrantCommandOutput) => void
  ): void;
  deleteDataGrant(
    args: DeleteDataGrantCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: DeleteDataGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataSetCommand}
   */
  deleteDataSet(
    args: DeleteDataSetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<DeleteDataSetCommandOutput>;
  deleteDataSet(
    args: DeleteDataSetCommandInput,
    cb: (err: any, data?: DeleteDataSetCommandOutput) => void
  ): void;
  deleteDataSet(
    args: DeleteDataSetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: DeleteDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEventActionCommand}
   */
  deleteEventAction(
    args: DeleteEventActionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<DeleteEventActionCommandOutput>;
  deleteEventAction(
    args: DeleteEventActionCommandInput,
    cb: (err: any, data?: DeleteEventActionCommandOutput) => void
  ): void;
  deleteEventAction(
    args: DeleteEventActionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: DeleteEventActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRevisionCommand}
   */
  deleteRevision(
    args: DeleteRevisionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<DeleteRevisionCommandOutput>;
  deleteRevision(
    args: DeleteRevisionCommandInput,
    cb: (err: any, data?: DeleteRevisionCommandOutput) => void
  ): void;
  deleteRevision(
    args: DeleteRevisionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: DeleteRevisionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssetCommand}
   */
  getAsset(
    args: GetAssetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<GetAssetCommandOutput>;
  getAsset(
    args: GetAssetCommandInput,
    cb: (err: any, data?: GetAssetCommandOutput) => void
  ): void;
  getAsset(
    args: GetAssetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: GetAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataGrantCommand}
   */
  getDataGrant(
    args: GetDataGrantCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<GetDataGrantCommandOutput>;
  getDataGrant(
    args: GetDataGrantCommandInput,
    cb: (err: any, data?: GetDataGrantCommandOutput) => void
  ): void;
  getDataGrant(
    args: GetDataGrantCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: GetDataGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataSetCommand}
   */
  getDataSet(
    args: GetDataSetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<GetDataSetCommandOutput>;
  getDataSet(
    args: GetDataSetCommandInput,
    cb: (err: any, data?: GetDataSetCommandOutput) => void
  ): void;
  getDataSet(
    args: GetDataSetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: GetDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEventActionCommand}
   */
  getEventAction(
    args: GetEventActionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<GetEventActionCommandOutput>;
  getEventAction(
    args: GetEventActionCommandInput,
    cb: (err: any, data?: GetEventActionCommandOutput) => void
  ): void;
  getEventAction(
    args: GetEventActionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: GetEventActionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobCommand}
   */
  getJob(
    args: GetJobCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<GetJobCommandOutput>;
  getJob(
    args: GetJobCommandInput,
    cb: (err: any, data?: GetJobCommandOutput) => void
  ): void;
  getJob(
    args: GetJobCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: GetJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReceivedDataGrantCommand}
   */
  getReceivedDataGrant(
    args: GetReceivedDataGrantCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<GetReceivedDataGrantCommandOutput>;
  getReceivedDataGrant(
    args: GetReceivedDataGrantCommandInput,
    cb: (err: any, data?: GetReceivedDataGrantCommandOutput) => void
  ): void;
  getReceivedDataGrant(
    args: GetReceivedDataGrantCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: GetReceivedDataGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRevisionCommand}
   */
  getRevision(
    args: GetRevisionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<GetRevisionCommandOutput>;
  getRevision(
    args: GetRevisionCommandInput,
    cb: (err: any, data?: GetRevisionCommandOutput) => void
  ): void;
  getRevision(
    args: GetRevisionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: GetRevisionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataGrantsCommand}
   */
  listDataGrants(): Promise<ListDataGrantsCommandOutput>;
  listDataGrants(
    args: ListDataGrantsCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListDataGrantsCommandOutput>;
  listDataGrants(
    args: ListDataGrantsCommandInput,
    cb: (err: any, data?: ListDataGrantsCommandOutput) => void
  ): void;
  listDataGrants(
    args: ListDataGrantsCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListDataGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSetRevisionsCommand}
   */
  listDataSetRevisions(
    args: ListDataSetRevisionsCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListDataSetRevisionsCommandOutput>;
  listDataSetRevisions(
    args: ListDataSetRevisionsCommandInput,
    cb: (err: any, data?: ListDataSetRevisionsCommandOutput) => void
  ): void;
  listDataSetRevisions(
    args: ListDataSetRevisionsCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListDataSetRevisionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSetsCommand}
   */
  listDataSets(): Promise<ListDataSetsCommandOutput>;
  listDataSets(
    args: ListDataSetsCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListDataSetsCommandOutput>;
  listDataSets(
    args: ListDataSetsCommandInput,
    cb: (err: any, data?: ListDataSetsCommandOutput) => void
  ): void;
  listDataSets(
    args: ListDataSetsCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListDataSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEventActionsCommand}
   */
  listEventActions(): Promise<ListEventActionsCommandOutput>;
  listEventActions(
    args: ListEventActionsCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListEventActionsCommandOutput>;
  listEventActions(
    args: ListEventActionsCommandInput,
    cb: (err: any, data?: ListEventActionsCommandOutput) => void
  ): void;
  listEventActions(
    args: ListEventActionsCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListEventActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsCommand}
   */
  listJobs(): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;
  listJobs(
    args: ListJobsCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReceivedDataGrantsCommand}
   */
  listReceivedDataGrants(): Promise<ListReceivedDataGrantsCommandOutput>;
  listReceivedDataGrants(
    args: ListReceivedDataGrantsCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListReceivedDataGrantsCommandOutput>;
  listReceivedDataGrants(
    args: ListReceivedDataGrantsCommandInput,
    cb: (err: any, data?: ListReceivedDataGrantsCommandOutput) => void
  ): void;
  listReceivedDataGrants(
    args: ListReceivedDataGrantsCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListReceivedDataGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRevisionAssetsCommand}
   */
  listRevisionAssets(
    args: ListRevisionAssetsCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListRevisionAssetsCommandOutput>;
  listRevisionAssets(
    args: ListRevisionAssetsCommandInput,
    cb: (err: any, data?: ListRevisionAssetsCommandOutput) => void
  ): void;
  listRevisionAssets(
    args: ListRevisionAssetsCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListRevisionAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeRevisionCommand}
   */
  revokeRevision(
    args: RevokeRevisionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<RevokeRevisionCommandOutput>;
  revokeRevision(
    args: RevokeRevisionCommandInput,
    cb: (err: any, data?: RevokeRevisionCommandOutput) => void
  ): void;
  revokeRevision(
    args: RevokeRevisionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: RevokeRevisionCommandOutput) => void
  ): void;

  /**
   * @see {@link SendApiAssetCommand}
   */
  sendApiAsset(
    args: SendApiAssetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<SendApiAssetCommandOutput>;
  sendApiAsset(
    args: SendApiAssetCommandInput,
    cb: (err: any, data?: SendApiAssetCommandOutput) => void
  ): void;
  sendApiAsset(
    args: SendApiAssetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: SendApiAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link SendDataSetNotificationCommand}
   */
  sendDataSetNotification(
    args: SendDataSetNotificationCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<SendDataSetNotificationCommandOutput>;
  sendDataSetNotification(
    args: SendDataSetNotificationCommandInput,
    cb: (err: any, data?: SendDataSetNotificationCommandOutput) => void
  ): void;
  sendDataSetNotification(
    args: SendDataSetNotificationCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: SendDataSetNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartJobCommand}
   */
  startJob(
    args: StartJobCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<StartJobCommandOutput>;
  startJob(
    args: StartJobCommandInput,
    cb: (err: any, data?: StartJobCommandOutput) => void
  ): void;
  startJob(
    args: StartJobCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: StartJobCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssetCommand}
   */
  updateAsset(
    args: UpdateAssetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<UpdateAssetCommandOutput>;
  updateAsset(
    args: UpdateAssetCommandInput,
    cb: (err: any, data?: UpdateAssetCommandOutput) => void
  ): void;
  updateAsset(
    args: UpdateAssetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: UpdateAssetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataSetCommand}
   */
  updateDataSet(
    args: UpdateDataSetCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<UpdateDataSetCommandOutput>;
  updateDataSet(
    args: UpdateDataSetCommandInput,
    cb: (err: any, data?: UpdateDataSetCommandOutput) => void
  ): void;
  updateDataSet(
    args: UpdateDataSetCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: UpdateDataSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEventActionCommand}
   */
  updateEventAction(
    args: UpdateEventActionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<UpdateEventActionCommandOutput>;
  updateEventAction(
    args: UpdateEventActionCommandInput,
    cb: (err: any, data?: UpdateEventActionCommandOutput) => void
  ): void;
  updateEventAction(
    args: UpdateEventActionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: UpdateEventActionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRevisionCommand}
   */
  updateRevision(
    args: UpdateRevisionCommandInput,
    options?: DataExchangeRequestOptions
  ): Promise<UpdateRevisionCommandOutput>;
  updateRevision(
    args: UpdateRevisionCommandInput,
    cb: (err: any, data?: UpdateRevisionCommandOutput) => void
  ): void;
  updateRevision(
    args: UpdateRevisionCommandInput,
    options: DataExchangeRequestOptions,
    cb: (err: any, data?: UpdateRevisionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataGrantsCommandOutput}.
   */
  paginateListDataGrants(
    args?: ListDataGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataGrantsCommandOutput, NonNullable<ListDataGrantsCommandOutput["DataGrantSummaries"]>[number]>;

  /**
   * @see {@link ListDataSetRevisionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataSetRevisionsCommandOutput}.
   */
  paginateListDataSetRevisions(
    args: ListDataSetRevisionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataSetRevisionsCommandOutput, NonNullable<ListDataSetRevisionsCommandOutput["Revisions"]>[number]>;

  /**
   * @see {@link ListDataSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataSetsCommandOutput}.
   */
  paginateListDataSets(
    args?: ListDataSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataSetsCommandOutput, NonNullable<ListDataSetsCommandOutput["DataSets"]>[number]>;

  /**
   * @see {@link ListEventActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEventActionsCommandOutput}.
   */
  paginateListEventActions(
    args?: ListEventActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEventActionsCommandOutput, NonNullable<ListEventActionsCommandOutput["EventActions"]>[number]>;

  /**
   * @see {@link ListJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobsCommandOutput}.
   */
  paginateListJobs(
    args?: ListJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["Jobs"]>[number]>;

  /**
   * @see {@link ListReceivedDataGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReceivedDataGrantsCommandOutput}.
   */
  paginateListReceivedDataGrants(
    args?: ListReceivedDataGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReceivedDataGrantsCommandOutput, NonNullable<ListReceivedDataGrantsCommandOutput["DataGrantSummaries"]>[number]>;

  /**
   * @see {@link ListRevisionAssetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRevisionAssetsCommandOutput}.
   */
  paginateListRevisionAssets(
    args: ListRevisionAssetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRevisionAssetsCommandOutput, NonNullable<ListRevisionAssetsCommandOutput["Assets"]>[number]>;
}

/**
 * AWS Data Exchange is a service that makes it easy for AWS customers to exchange data in the cloud. You can use the AWS Data Exchange
 * APIs to create, update, manage, and access file-based data set in the AWS Cloud.
 *
 * As a subscriber, you can view and access the data sets that you have an entitlement to through a subscription. You can use the APIs to
 * download or copy your entitled data sets to Amazon Simple Storage Service (Amazon S3) for use across a variety of AWS analytics and
 * machine learning services.
 *
 * As a provider, you can create and manage your data sets that you would like to publish to a product. Being able to package and provide
 * your data sets into products requires a few steps to determine eligibility. For more information, visit the *AWS Data Exchange User
 * Guide*.
 *
 * A data set is a collection of data that can be changed or updated over time. Data sets can be updated using revisions, which represent
 * a new version or incremental change to a data set. A revision contains one or more assets. An asset in AWS Data Exchange is a piece of
 * data that can be stored as an Amazon S3 object, Redshift datashare, API Gateway API, AWS Lake Formation data permission, or Amazon S3
 * data access. The asset can be a structured data file, an image file, or some other data file. Jobs are asynchronous import or export
 * operations used to create or copy assets.
 *
 * @public
 */
export class DataExchange extends DataExchangeClient implements DataExchange {}
createAggregatedClient(commands, DataExchange, { paginators });
