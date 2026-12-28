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
  type AssociateTrackerConsumerCommandInput,
  type AssociateTrackerConsumerCommandOutput,
  AssociateTrackerConsumerCommand,
} from "./commands/AssociateTrackerConsumerCommand";
import {
  type BatchDeleteDevicePositionHistoryCommandInput,
  type BatchDeleteDevicePositionHistoryCommandOutput,
  BatchDeleteDevicePositionHistoryCommand,
} from "./commands/BatchDeleteDevicePositionHistoryCommand";
import {
  type BatchDeleteGeofenceCommandInput,
  type BatchDeleteGeofenceCommandOutput,
  BatchDeleteGeofenceCommand,
} from "./commands/BatchDeleteGeofenceCommand";
import {
  type BatchEvaluateGeofencesCommandInput,
  type BatchEvaluateGeofencesCommandOutput,
  BatchEvaluateGeofencesCommand,
} from "./commands/BatchEvaluateGeofencesCommand";
import {
  type BatchGetDevicePositionCommandInput,
  type BatchGetDevicePositionCommandOutput,
  BatchGetDevicePositionCommand,
} from "./commands/BatchGetDevicePositionCommand";
import {
  type BatchPutGeofenceCommandInput,
  type BatchPutGeofenceCommandOutput,
  BatchPutGeofenceCommand,
} from "./commands/BatchPutGeofenceCommand";
import {
  type BatchUpdateDevicePositionCommandInput,
  type BatchUpdateDevicePositionCommandOutput,
  BatchUpdateDevicePositionCommand,
} from "./commands/BatchUpdateDevicePositionCommand";
import {
  type CalculateRouteCommandInput,
  type CalculateRouteCommandOutput,
  CalculateRouteCommand,
} from "./commands/CalculateRouteCommand";
import {
  type CalculateRouteMatrixCommandInput,
  type CalculateRouteMatrixCommandOutput,
  CalculateRouteMatrixCommand,
} from "./commands/CalculateRouteMatrixCommand";
import { type CancelJobCommandInput, type CancelJobCommandOutput, CancelJobCommand } from "./commands/CancelJobCommand";
import {
  type CreateGeofenceCollectionCommandInput,
  type CreateGeofenceCollectionCommandOutput,
  CreateGeofenceCollectionCommand,
} from "./commands/CreateGeofenceCollectionCommand";
import { type CreateKeyCommandInput, type CreateKeyCommandOutput, CreateKeyCommand } from "./commands/CreateKeyCommand";
import { type CreateMapCommandInput, type CreateMapCommandOutput, CreateMapCommand } from "./commands/CreateMapCommand";
import {
  type CreatePlaceIndexCommandInput,
  type CreatePlaceIndexCommandOutput,
  CreatePlaceIndexCommand,
} from "./commands/CreatePlaceIndexCommand";
import {
  type CreateRouteCalculatorCommandInput,
  type CreateRouteCalculatorCommandOutput,
  CreateRouteCalculatorCommand,
} from "./commands/CreateRouteCalculatorCommand";
import {
  type CreateTrackerCommandInput,
  type CreateTrackerCommandOutput,
  CreateTrackerCommand,
} from "./commands/CreateTrackerCommand";
import {
  type DeleteGeofenceCollectionCommandInput,
  type DeleteGeofenceCollectionCommandOutput,
  DeleteGeofenceCollectionCommand,
} from "./commands/DeleteGeofenceCollectionCommand";
import { type DeleteKeyCommandInput, type DeleteKeyCommandOutput, DeleteKeyCommand } from "./commands/DeleteKeyCommand";
import { type DeleteMapCommandInput, type DeleteMapCommandOutput, DeleteMapCommand } from "./commands/DeleteMapCommand";
import {
  type DeletePlaceIndexCommandInput,
  type DeletePlaceIndexCommandOutput,
  DeletePlaceIndexCommand,
} from "./commands/DeletePlaceIndexCommand";
import {
  type DeleteRouteCalculatorCommandInput,
  type DeleteRouteCalculatorCommandOutput,
  DeleteRouteCalculatorCommand,
} from "./commands/DeleteRouteCalculatorCommand";
import {
  type DeleteTrackerCommandInput,
  type DeleteTrackerCommandOutput,
  DeleteTrackerCommand,
} from "./commands/DeleteTrackerCommand";
import {
  type DescribeGeofenceCollectionCommandInput,
  type DescribeGeofenceCollectionCommandOutput,
  DescribeGeofenceCollectionCommand,
} from "./commands/DescribeGeofenceCollectionCommand";
import {
  type DescribeKeyCommandInput,
  type DescribeKeyCommandOutput,
  DescribeKeyCommand,
} from "./commands/DescribeKeyCommand";
import {
  type DescribeMapCommandInput,
  type DescribeMapCommandOutput,
  DescribeMapCommand,
} from "./commands/DescribeMapCommand";
import {
  type DescribePlaceIndexCommandInput,
  type DescribePlaceIndexCommandOutput,
  DescribePlaceIndexCommand,
} from "./commands/DescribePlaceIndexCommand";
import {
  type DescribeRouteCalculatorCommandInput,
  type DescribeRouteCalculatorCommandOutput,
  DescribeRouteCalculatorCommand,
} from "./commands/DescribeRouteCalculatorCommand";
import {
  type DescribeTrackerCommandInput,
  type DescribeTrackerCommandOutput,
  DescribeTrackerCommand,
} from "./commands/DescribeTrackerCommand";
import {
  type DisassociateTrackerConsumerCommandInput,
  type DisassociateTrackerConsumerCommandOutput,
  DisassociateTrackerConsumerCommand,
} from "./commands/DisassociateTrackerConsumerCommand";
import {
  type ForecastGeofenceEventsCommandInput,
  type ForecastGeofenceEventsCommandOutput,
  ForecastGeofenceEventsCommand,
} from "./commands/ForecastGeofenceEventsCommand";
import {
  type GetDevicePositionCommandInput,
  type GetDevicePositionCommandOutput,
  GetDevicePositionCommand,
} from "./commands/GetDevicePositionCommand";
import {
  type GetDevicePositionHistoryCommandInput,
  type GetDevicePositionHistoryCommandOutput,
  GetDevicePositionHistoryCommand,
} from "./commands/GetDevicePositionHistoryCommand";
import {
  type GetGeofenceCommandInput,
  type GetGeofenceCommandOutput,
  GetGeofenceCommand,
} from "./commands/GetGeofenceCommand";
import { type GetJobCommandInput, type GetJobCommandOutput, GetJobCommand } from "./commands/GetJobCommand";
import {
  type GetMapGlyphsCommandInput,
  type GetMapGlyphsCommandOutput,
  GetMapGlyphsCommand,
} from "./commands/GetMapGlyphsCommand";
import {
  type GetMapSpritesCommandInput,
  type GetMapSpritesCommandOutput,
  GetMapSpritesCommand,
} from "./commands/GetMapSpritesCommand";
import {
  type GetMapStyleDescriptorCommandInput,
  type GetMapStyleDescriptorCommandOutput,
  GetMapStyleDescriptorCommand,
} from "./commands/GetMapStyleDescriptorCommand";
import {
  type GetMapTileCommandInput,
  type GetMapTileCommandOutput,
  GetMapTileCommand,
} from "./commands/GetMapTileCommand";
import { type GetPlaceCommandInput, type GetPlaceCommandOutput, GetPlaceCommand } from "./commands/GetPlaceCommand";
import {
  type ListDevicePositionsCommandInput,
  type ListDevicePositionsCommandOutput,
  ListDevicePositionsCommand,
} from "./commands/ListDevicePositionsCommand";
import {
  type ListGeofenceCollectionsCommandInput,
  type ListGeofenceCollectionsCommandOutput,
  ListGeofenceCollectionsCommand,
} from "./commands/ListGeofenceCollectionsCommand";
import {
  type ListGeofencesCommandInput,
  type ListGeofencesCommandOutput,
  ListGeofencesCommand,
} from "./commands/ListGeofencesCommand";
import { type ListJobsCommandInput, type ListJobsCommandOutput, ListJobsCommand } from "./commands/ListJobsCommand";
import { type ListKeysCommandInput, type ListKeysCommandOutput, ListKeysCommand } from "./commands/ListKeysCommand";
import { type ListMapsCommandInput, type ListMapsCommandOutput, ListMapsCommand } from "./commands/ListMapsCommand";
import {
  type ListPlaceIndexesCommandInput,
  type ListPlaceIndexesCommandOutput,
  ListPlaceIndexesCommand,
} from "./commands/ListPlaceIndexesCommand";
import {
  type ListRouteCalculatorsCommandInput,
  type ListRouteCalculatorsCommandOutput,
  ListRouteCalculatorsCommand,
} from "./commands/ListRouteCalculatorsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTrackerConsumersCommandInput,
  type ListTrackerConsumersCommandOutput,
  ListTrackerConsumersCommand,
} from "./commands/ListTrackerConsumersCommand";
import {
  type ListTrackersCommandInput,
  type ListTrackersCommandOutput,
  ListTrackersCommand,
} from "./commands/ListTrackersCommand";
import {
  type PutGeofenceCommandInput,
  type PutGeofenceCommandOutput,
  PutGeofenceCommand,
} from "./commands/PutGeofenceCommand";
import {
  type SearchPlaceIndexForPositionCommandInput,
  type SearchPlaceIndexForPositionCommandOutput,
  SearchPlaceIndexForPositionCommand,
} from "./commands/SearchPlaceIndexForPositionCommand";
import {
  type SearchPlaceIndexForSuggestionsCommandInput,
  type SearchPlaceIndexForSuggestionsCommandOutput,
  SearchPlaceIndexForSuggestionsCommand,
} from "./commands/SearchPlaceIndexForSuggestionsCommand";
import {
  type SearchPlaceIndexForTextCommandInput,
  type SearchPlaceIndexForTextCommandOutput,
  SearchPlaceIndexForTextCommand,
} from "./commands/SearchPlaceIndexForTextCommand";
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
  type UpdateGeofenceCollectionCommandInput,
  type UpdateGeofenceCollectionCommandOutput,
  UpdateGeofenceCollectionCommand,
} from "./commands/UpdateGeofenceCollectionCommand";
import { type UpdateKeyCommandInput, type UpdateKeyCommandOutput, UpdateKeyCommand } from "./commands/UpdateKeyCommand";
import { type UpdateMapCommandInput, type UpdateMapCommandOutput, UpdateMapCommand } from "./commands/UpdateMapCommand";
import {
  type UpdatePlaceIndexCommandInput,
  type UpdatePlaceIndexCommandOutput,
  UpdatePlaceIndexCommand,
} from "./commands/UpdatePlaceIndexCommand";
import {
  type UpdateRouteCalculatorCommandInput,
  type UpdateRouteCalculatorCommandOutput,
  UpdateRouteCalculatorCommand,
} from "./commands/UpdateRouteCalculatorCommand";
import {
  type UpdateTrackerCommandInput,
  type UpdateTrackerCommandOutput,
  UpdateTrackerCommand,
} from "./commands/UpdateTrackerCommand";
import {
  type VerifyDevicePositionCommandInput,
  type VerifyDevicePositionCommandOutput,
  VerifyDevicePositionCommand,
} from "./commands/VerifyDevicePositionCommand";
import { LocationClient } from "./LocationClient";
import type { LocationServiceException } from "./models/LocationServiceException";
import { paginateForecastGeofenceEvents } from "./pagination/ForecastGeofenceEventsPaginator";
import { paginateGetDevicePositionHistory } from "./pagination/GetDevicePositionHistoryPaginator";
import { paginateListDevicePositions } from "./pagination/ListDevicePositionsPaginator";
import { paginateListGeofenceCollections } from "./pagination/ListGeofenceCollectionsPaginator";
import { paginateListGeofences } from "./pagination/ListGeofencesPaginator";
import { paginateListJobs } from "./pagination/ListJobsPaginator";
import { paginateListKeys } from "./pagination/ListKeysPaginator";
import { paginateListMaps } from "./pagination/ListMapsPaginator";
import { paginateListPlaceIndexes } from "./pagination/ListPlaceIndexesPaginator";
import { paginateListRouteCalculators } from "./pagination/ListRouteCalculatorsPaginator";
import { paginateListTrackerConsumers } from "./pagination/ListTrackerConsumersPaginator";
import { paginateListTrackers } from "./pagination/ListTrackersPaginator";
import { waitUntilJobCompleted } from "./waiters/waitForJobCompleted";

const commands = {
  AssociateTrackerConsumerCommand,
  BatchDeleteDevicePositionHistoryCommand,
  BatchDeleteGeofenceCommand,
  BatchEvaluateGeofencesCommand,
  BatchGetDevicePositionCommand,
  BatchPutGeofenceCommand,
  BatchUpdateDevicePositionCommand,
  CalculateRouteCommand,
  CalculateRouteMatrixCommand,
  CancelJobCommand,
  CreateGeofenceCollectionCommand,
  CreateKeyCommand,
  CreateMapCommand,
  CreatePlaceIndexCommand,
  CreateRouteCalculatorCommand,
  CreateTrackerCommand,
  DeleteGeofenceCollectionCommand,
  DeleteKeyCommand,
  DeleteMapCommand,
  DeletePlaceIndexCommand,
  DeleteRouteCalculatorCommand,
  DeleteTrackerCommand,
  DescribeGeofenceCollectionCommand,
  DescribeKeyCommand,
  DescribeMapCommand,
  DescribePlaceIndexCommand,
  DescribeRouteCalculatorCommand,
  DescribeTrackerCommand,
  DisassociateTrackerConsumerCommand,
  ForecastGeofenceEventsCommand,
  GetDevicePositionCommand,
  GetDevicePositionHistoryCommand,
  GetGeofenceCommand,
  GetJobCommand,
  GetMapGlyphsCommand,
  GetMapSpritesCommand,
  GetMapStyleDescriptorCommand,
  GetMapTileCommand,
  GetPlaceCommand,
  ListDevicePositionsCommand,
  ListGeofenceCollectionsCommand,
  ListGeofencesCommand,
  ListJobsCommand,
  ListKeysCommand,
  ListMapsCommand,
  ListPlaceIndexesCommand,
  ListRouteCalculatorsCommand,
  ListTagsForResourceCommand,
  ListTrackerConsumersCommand,
  ListTrackersCommand,
  PutGeofenceCommand,
  SearchPlaceIndexForPositionCommand,
  SearchPlaceIndexForSuggestionsCommand,
  SearchPlaceIndexForTextCommand,
  StartJobCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateGeofenceCollectionCommand,
  UpdateKeyCommand,
  UpdateMapCommand,
  UpdatePlaceIndexCommand,
  UpdateRouteCalculatorCommand,
  UpdateTrackerCommand,
  VerifyDevicePositionCommand,
};
const paginators = {
  paginateForecastGeofenceEvents,
  paginateGetDevicePositionHistory,
  paginateListDevicePositions,
  paginateListGeofenceCollections,
  paginateListGeofences,
  paginateListJobs,
  paginateListKeys,
  paginateListMaps,
  paginateListPlaceIndexes,
  paginateListRouteCalculators,
  paginateListTrackerConsumers,
  paginateListTrackers,
};
const waiters = {
  waitUntilJobCompleted,
};

/**
 * @public
 */
export interface LocationRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Location {
  /**
   * @see {@link AssociateTrackerConsumerCommand}
   */
  associateTrackerConsumer(
    args: AssociateTrackerConsumerCommandInput,
    options?: LocationRequestOptions
  ): Promise<AssociateTrackerConsumerCommandOutput>;
  associateTrackerConsumer(
    args: AssociateTrackerConsumerCommandInput,
    cb: (err: any, data?: AssociateTrackerConsumerCommandOutput) => void
  ): void;
  associateTrackerConsumer(
    args: AssociateTrackerConsumerCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: AssociateTrackerConsumerCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeleteDevicePositionHistoryCommand}
   */
  batchDeleteDevicePositionHistory(
    args: BatchDeleteDevicePositionHistoryCommandInput,
    options?: LocationRequestOptions
  ): Promise<BatchDeleteDevicePositionHistoryCommandOutput>;
  batchDeleteDevicePositionHistory(
    args: BatchDeleteDevicePositionHistoryCommandInput,
    cb: (err: any, data?: BatchDeleteDevicePositionHistoryCommandOutput) => void
  ): void;
  batchDeleteDevicePositionHistory(
    args: BatchDeleteDevicePositionHistoryCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: BatchDeleteDevicePositionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeleteGeofenceCommand}
   */
  batchDeleteGeofence(
    args: BatchDeleteGeofenceCommandInput,
    options?: LocationRequestOptions
  ): Promise<BatchDeleteGeofenceCommandOutput>;
  batchDeleteGeofence(
    args: BatchDeleteGeofenceCommandInput,
    cb: (err: any, data?: BatchDeleteGeofenceCommandOutput) => void
  ): void;
  batchDeleteGeofence(
    args: BatchDeleteGeofenceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: BatchDeleteGeofenceCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchEvaluateGeofencesCommand}
   */
  batchEvaluateGeofences(
    args: BatchEvaluateGeofencesCommandInput,
    options?: LocationRequestOptions
  ): Promise<BatchEvaluateGeofencesCommandOutput>;
  batchEvaluateGeofences(
    args: BatchEvaluateGeofencesCommandInput,
    cb: (err: any, data?: BatchEvaluateGeofencesCommandOutput) => void
  ): void;
  batchEvaluateGeofences(
    args: BatchEvaluateGeofencesCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: BatchEvaluateGeofencesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetDevicePositionCommand}
   */
  batchGetDevicePosition(
    args: BatchGetDevicePositionCommandInput,
    options?: LocationRequestOptions
  ): Promise<BatchGetDevicePositionCommandOutput>;
  batchGetDevicePosition(
    args: BatchGetDevicePositionCommandInput,
    cb: (err: any, data?: BatchGetDevicePositionCommandOutput) => void
  ): void;
  batchGetDevicePosition(
    args: BatchGetDevicePositionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: BatchGetDevicePositionCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchPutGeofenceCommand}
   */
  batchPutGeofence(
    args: BatchPutGeofenceCommandInput,
    options?: LocationRequestOptions
  ): Promise<BatchPutGeofenceCommandOutput>;
  batchPutGeofence(
    args: BatchPutGeofenceCommandInput,
    cb: (err: any, data?: BatchPutGeofenceCommandOutput) => void
  ): void;
  batchPutGeofence(
    args: BatchPutGeofenceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: BatchPutGeofenceCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchUpdateDevicePositionCommand}
   */
  batchUpdateDevicePosition(
    args: BatchUpdateDevicePositionCommandInput,
    options?: LocationRequestOptions
  ): Promise<BatchUpdateDevicePositionCommandOutput>;
  batchUpdateDevicePosition(
    args: BatchUpdateDevicePositionCommandInput,
    cb: (err: any, data?: BatchUpdateDevicePositionCommandOutput) => void
  ): void;
  batchUpdateDevicePosition(
    args: BatchUpdateDevicePositionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: BatchUpdateDevicePositionCommandOutput) => void
  ): void;

  /**
   * @see {@link CalculateRouteCommand}
   */
  calculateRoute(
    args: CalculateRouteCommandInput,
    options?: LocationRequestOptions
  ): Promise<CalculateRouteCommandOutput>;
  calculateRoute(
    args: CalculateRouteCommandInput,
    cb: (err: any, data?: CalculateRouteCommandOutput) => void
  ): void;
  calculateRoute(
    args: CalculateRouteCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CalculateRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link CalculateRouteMatrixCommand}
   */
  calculateRouteMatrix(
    args: CalculateRouteMatrixCommandInput,
    options?: LocationRequestOptions
  ): Promise<CalculateRouteMatrixCommandOutput>;
  calculateRouteMatrix(
    args: CalculateRouteMatrixCommandInput,
    cb: (err: any, data?: CalculateRouteMatrixCommandOutput) => void
  ): void;
  calculateRouteMatrix(
    args: CalculateRouteMatrixCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CalculateRouteMatrixCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelJobCommand}
   */
  cancelJob(
    args: CancelJobCommandInput,
    options?: LocationRequestOptions
  ): Promise<CancelJobCommandOutput>;
  cancelJob(
    args: CancelJobCommandInput,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;
  cancelJob(
    args: CancelJobCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGeofenceCollectionCommand}
   */
  createGeofenceCollection(
    args: CreateGeofenceCollectionCommandInput,
    options?: LocationRequestOptions
  ): Promise<CreateGeofenceCollectionCommandOutput>;
  createGeofenceCollection(
    args: CreateGeofenceCollectionCommandInput,
    cb: (err: any, data?: CreateGeofenceCollectionCommandOutput) => void
  ): void;
  createGeofenceCollection(
    args: CreateGeofenceCollectionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CreateGeofenceCollectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateKeyCommand}
   */
  createKey(
    args: CreateKeyCommandInput,
    options?: LocationRequestOptions
  ): Promise<CreateKeyCommandOutput>;
  createKey(
    args: CreateKeyCommandInput,
    cb: (err: any, data?: CreateKeyCommandOutput) => void
  ): void;
  createKey(
    args: CreateKeyCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CreateKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMapCommand}
   */
  createMap(
    args: CreateMapCommandInput,
    options?: LocationRequestOptions
  ): Promise<CreateMapCommandOutput>;
  createMap(
    args: CreateMapCommandInput,
    cb: (err: any, data?: CreateMapCommandOutput) => void
  ): void;
  createMap(
    args: CreateMapCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CreateMapCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePlaceIndexCommand}
   */
  createPlaceIndex(
    args: CreatePlaceIndexCommandInput,
    options?: LocationRequestOptions
  ): Promise<CreatePlaceIndexCommandOutput>;
  createPlaceIndex(
    args: CreatePlaceIndexCommandInput,
    cb: (err: any, data?: CreatePlaceIndexCommandOutput) => void
  ): void;
  createPlaceIndex(
    args: CreatePlaceIndexCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CreatePlaceIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRouteCalculatorCommand}
   */
  createRouteCalculator(
    args: CreateRouteCalculatorCommandInput,
    options?: LocationRequestOptions
  ): Promise<CreateRouteCalculatorCommandOutput>;
  createRouteCalculator(
    args: CreateRouteCalculatorCommandInput,
    cb: (err: any, data?: CreateRouteCalculatorCommandOutput) => void
  ): void;
  createRouteCalculator(
    args: CreateRouteCalculatorCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CreateRouteCalculatorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrackerCommand}
   */
  createTracker(
    args: CreateTrackerCommandInput,
    options?: LocationRequestOptions
  ): Promise<CreateTrackerCommandOutput>;
  createTracker(
    args: CreateTrackerCommandInput,
    cb: (err: any, data?: CreateTrackerCommandOutput) => void
  ): void;
  createTracker(
    args: CreateTrackerCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: CreateTrackerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGeofenceCollectionCommand}
   */
  deleteGeofenceCollection(
    args: DeleteGeofenceCollectionCommandInput,
    options?: LocationRequestOptions
  ): Promise<DeleteGeofenceCollectionCommandOutput>;
  deleteGeofenceCollection(
    args: DeleteGeofenceCollectionCommandInput,
    cb: (err: any, data?: DeleteGeofenceCollectionCommandOutput) => void
  ): void;
  deleteGeofenceCollection(
    args: DeleteGeofenceCollectionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DeleteGeofenceCollectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteKeyCommand}
   */
  deleteKey(
    args: DeleteKeyCommandInput,
    options?: LocationRequestOptions
  ): Promise<DeleteKeyCommandOutput>;
  deleteKey(
    args: DeleteKeyCommandInput,
    cb: (err: any, data?: DeleteKeyCommandOutput) => void
  ): void;
  deleteKey(
    args: DeleteKeyCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DeleteKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMapCommand}
   */
  deleteMap(
    args: DeleteMapCommandInput,
    options?: LocationRequestOptions
  ): Promise<DeleteMapCommandOutput>;
  deleteMap(
    args: DeleteMapCommandInput,
    cb: (err: any, data?: DeleteMapCommandOutput) => void
  ): void;
  deleteMap(
    args: DeleteMapCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DeleteMapCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePlaceIndexCommand}
   */
  deletePlaceIndex(
    args: DeletePlaceIndexCommandInput,
    options?: LocationRequestOptions
  ): Promise<DeletePlaceIndexCommandOutput>;
  deletePlaceIndex(
    args: DeletePlaceIndexCommandInput,
    cb: (err: any, data?: DeletePlaceIndexCommandOutput) => void
  ): void;
  deletePlaceIndex(
    args: DeletePlaceIndexCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DeletePlaceIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRouteCalculatorCommand}
   */
  deleteRouteCalculator(
    args: DeleteRouteCalculatorCommandInput,
    options?: LocationRequestOptions
  ): Promise<DeleteRouteCalculatorCommandOutput>;
  deleteRouteCalculator(
    args: DeleteRouteCalculatorCommandInput,
    cb: (err: any, data?: DeleteRouteCalculatorCommandOutput) => void
  ): void;
  deleteRouteCalculator(
    args: DeleteRouteCalculatorCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DeleteRouteCalculatorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrackerCommand}
   */
  deleteTracker(
    args: DeleteTrackerCommandInput,
    options?: LocationRequestOptions
  ): Promise<DeleteTrackerCommandOutput>;
  deleteTracker(
    args: DeleteTrackerCommandInput,
    cb: (err: any, data?: DeleteTrackerCommandOutput) => void
  ): void;
  deleteTracker(
    args: DeleteTrackerCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DeleteTrackerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGeofenceCollectionCommand}
   */
  describeGeofenceCollection(
    args: DescribeGeofenceCollectionCommandInput,
    options?: LocationRequestOptions
  ): Promise<DescribeGeofenceCollectionCommandOutput>;
  describeGeofenceCollection(
    args: DescribeGeofenceCollectionCommandInput,
    cb: (err: any, data?: DescribeGeofenceCollectionCommandOutput) => void
  ): void;
  describeGeofenceCollection(
    args: DescribeGeofenceCollectionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DescribeGeofenceCollectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeKeyCommand}
   */
  describeKey(
    args: DescribeKeyCommandInput,
    options?: LocationRequestOptions
  ): Promise<DescribeKeyCommandOutput>;
  describeKey(
    args: DescribeKeyCommandInput,
    cb: (err: any, data?: DescribeKeyCommandOutput) => void
  ): void;
  describeKey(
    args: DescribeKeyCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DescribeKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMapCommand}
   */
  describeMap(
    args: DescribeMapCommandInput,
    options?: LocationRequestOptions
  ): Promise<DescribeMapCommandOutput>;
  describeMap(
    args: DescribeMapCommandInput,
    cb: (err: any, data?: DescribeMapCommandOutput) => void
  ): void;
  describeMap(
    args: DescribeMapCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DescribeMapCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePlaceIndexCommand}
   */
  describePlaceIndex(
    args: DescribePlaceIndexCommandInput,
    options?: LocationRequestOptions
  ): Promise<DescribePlaceIndexCommandOutput>;
  describePlaceIndex(
    args: DescribePlaceIndexCommandInput,
    cb: (err: any, data?: DescribePlaceIndexCommandOutput) => void
  ): void;
  describePlaceIndex(
    args: DescribePlaceIndexCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DescribePlaceIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRouteCalculatorCommand}
   */
  describeRouteCalculator(
    args: DescribeRouteCalculatorCommandInput,
    options?: LocationRequestOptions
  ): Promise<DescribeRouteCalculatorCommandOutput>;
  describeRouteCalculator(
    args: DescribeRouteCalculatorCommandInput,
    cb: (err: any, data?: DescribeRouteCalculatorCommandOutput) => void
  ): void;
  describeRouteCalculator(
    args: DescribeRouteCalculatorCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DescribeRouteCalculatorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrackerCommand}
   */
  describeTracker(
    args: DescribeTrackerCommandInput,
    options?: LocationRequestOptions
  ): Promise<DescribeTrackerCommandOutput>;
  describeTracker(
    args: DescribeTrackerCommandInput,
    cb: (err: any, data?: DescribeTrackerCommandOutput) => void
  ): void;
  describeTracker(
    args: DescribeTrackerCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DescribeTrackerCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTrackerConsumerCommand}
   */
  disassociateTrackerConsumer(
    args: DisassociateTrackerConsumerCommandInput,
    options?: LocationRequestOptions
  ): Promise<DisassociateTrackerConsumerCommandOutput>;
  disassociateTrackerConsumer(
    args: DisassociateTrackerConsumerCommandInput,
    cb: (err: any, data?: DisassociateTrackerConsumerCommandOutput) => void
  ): void;
  disassociateTrackerConsumer(
    args: DisassociateTrackerConsumerCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: DisassociateTrackerConsumerCommandOutput) => void
  ): void;

  /**
   * @see {@link ForecastGeofenceEventsCommand}
   */
  forecastGeofenceEvents(
    args: ForecastGeofenceEventsCommandInput,
    options?: LocationRequestOptions
  ): Promise<ForecastGeofenceEventsCommandOutput>;
  forecastGeofenceEvents(
    args: ForecastGeofenceEventsCommandInput,
    cb: (err: any, data?: ForecastGeofenceEventsCommandOutput) => void
  ): void;
  forecastGeofenceEvents(
    args: ForecastGeofenceEventsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ForecastGeofenceEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDevicePositionCommand}
   */
  getDevicePosition(
    args: GetDevicePositionCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetDevicePositionCommandOutput>;
  getDevicePosition(
    args: GetDevicePositionCommandInput,
    cb: (err: any, data?: GetDevicePositionCommandOutput) => void
  ): void;
  getDevicePosition(
    args: GetDevicePositionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetDevicePositionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDevicePositionHistoryCommand}
   */
  getDevicePositionHistory(
    args: GetDevicePositionHistoryCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetDevicePositionHistoryCommandOutput>;
  getDevicePositionHistory(
    args: GetDevicePositionHistoryCommandInput,
    cb: (err: any, data?: GetDevicePositionHistoryCommandOutput) => void
  ): void;
  getDevicePositionHistory(
    args: GetDevicePositionHistoryCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetDevicePositionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGeofenceCommand}
   */
  getGeofence(
    args: GetGeofenceCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetGeofenceCommandOutput>;
  getGeofence(
    args: GetGeofenceCommandInput,
    cb: (err: any, data?: GetGeofenceCommandOutput) => void
  ): void;
  getGeofence(
    args: GetGeofenceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetGeofenceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobCommand}
   */
  getJob(
    args: GetJobCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetJobCommandOutput>;
  getJob(
    args: GetJobCommandInput,
    cb: (err: any, data?: GetJobCommandOutput) => void
  ): void;
  getJob(
    args: GetJobCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMapGlyphsCommand}
   */
  getMapGlyphs(
    args: GetMapGlyphsCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetMapGlyphsCommandOutput>;
  getMapGlyphs(
    args: GetMapGlyphsCommandInput,
    cb: (err: any, data?: GetMapGlyphsCommandOutput) => void
  ): void;
  getMapGlyphs(
    args: GetMapGlyphsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetMapGlyphsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMapSpritesCommand}
   */
  getMapSprites(
    args: GetMapSpritesCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetMapSpritesCommandOutput>;
  getMapSprites(
    args: GetMapSpritesCommandInput,
    cb: (err: any, data?: GetMapSpritesCommandOutput) => void
  ): void;
  getMapSprites(
    args: GetMapSpritesCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetMapSpritesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMapStyleDescriptorCommand}
   */
  getMapStyleDescriptor(
    args: GetMapStyleDescriptorCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetMapStyleDescriptorCommandOutput>;
  getMapStyleDescriptor(
    args: GetMapStyleDescriptorCommandInput,
    cb: (err: any, data?: GetMapStyleDescriptorCommandOutput) => void
  ): void;
  getMapStyleDescriptor(
    args: GetMapStyleDescriptorCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetMapStyleDescriptorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMapTileCommand}
   */
  getMapTile(
    args: GetMapTileCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetMapTileCommandOutput>;
  getMapTile(
    args: GetMapTileCommandInput,
    cb: (err: any, data?: GetMapTileCommandOutput) => void
  ): void;
  getMapTile(
    args: GetMapTileCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetMapTileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPlaceCommand}
   */
  getPlace(
    args: GetPlaceCommandInput,
    options?: LocationRequestOptions
  ): Promise<GetPlaceCommandOutput>;
  getPlace(
    args: GetPlaceCommandInput,
    cb: (err: any, data?: GetPlaceCommandOutput) => void
  ): void;
  getPlace(
    args: GetPlaceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: GetPlaceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDevicePositionsCommand}
   */
  listDevicePositions(
    args: ListDevicePositionsCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListDevicePositionsCommandOutput>;
  listDevicePositions(
    args: ListDevicePositionsCommandInput,
    cb: (err: any, data?: ListDevicePositionsCommandOutput) => void
  ): void;
  listDevicePositions(
    args: ListDevicePositionsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListDevicePositionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGeofenceCollectionsCommand}
   */
  listGeofenceCollections(): Promise<ListGeofenceCollectionsCommandOutput>;
  listGeofenceCollections(
    args: ListGeofenceCollectionsCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListGeofenceCollectionsCommandOutput>;
  listGeofenceCollections(
    args: ListGeofenceCollectionsCommandInput,
    cb: (err: any, data?: ListGeofenceCollectionsCommandOutput) => void
  ): void;
  listGeofenceCollections(
    args: ListGeofenceCollectionsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListGeofenceCollectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGeofencesCommand}
   */
  listGeofences(
    args: ListGeofencesCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListGeofencesCommandOutput>;
  listGeofences(
    args: ListGeofencesCommandInput,
    cb: (err: any, data?: ListGeofencesCommandOutput) => void
  ): void;
  listGeofences(
    args: ListGeofencesCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListGeofencesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsCommand}
   */
  listJobs(): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;
  listJobs(
    args: ListJobsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListKeysCommand}
   */
  listKeys(): Promise<ListKeysCommandOutput>;
  listKeys(
    args: ListKeysCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListKeysCommandOutput>;
  listKeys(
    args: ListKeysCommandInput,
    cb: (err: any, data?: ListKeysCommandOutput) => void
  ): void;
  listKeys(
    args: ListKeysCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMapsCommand}
   */
  listMaps(): Promise<ListMapsCommandOutput>;
  listMaps(
    args: ListMapsCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListMapsCommandOutput>;
  listMaps(
    args: ListMapsCommandInput,
    cb: (err: any, data?: ListMapsCommandOutput) => void
  ): void;
  listMaps(
    args: ListMapsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListMapsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPlaceIndexesCommand}
   */
  listPlaceIndexes(): Promise<ListPlaceIndexesCommandOutput>;
  listPlaceIndexes(
    args: ListPlaceIndexesCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListPlaceIndexesCommandOutput>;
  listPlaceIndexes(
    args: ListPlaceIndexesCommandInput,
    cb: (err: any, data?: ListPlaceIndexesCommandOutput) => void
  ): void;
  listPlaceIndexes(
    args: ListPlaceIndexesCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListPlaceIndexesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRouteCalculatorsCommand}
   */
  listRouteCalculators(): Promise<ListRouteCalculatorsCommandOutput>;
  listRouteCalculators(
    args: ListRouteCalculatorsCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListRouteCalculatorsCommandOutput>;
  listRouteCalculators(
    args: ListRouteCalculatorsCommandInput,
    cb: (err: any, data?: ListRouteCalculatorsCommandOutput) => void
  ): void;
  listRouteCalculators(
    args: ListRouteCalculatorsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListRouteCalculatorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrackerConsumersCommand}
   */
  listTrackerConsumers(
    args: ListTrackerConsumersCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListTrackerConsumersCommandOutput>;
  listTrackerConsumers(
    args: ListTrackerConsumersCommandInput,
    cb: (err: any, data?: ListTrackerConsumersCommandOutput) => void
  ): void;
  listTrackerConsumers(
    args: ListTrackerConsumersCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListTrackerConsumersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrackersCommand}
   */
  listTrackers(): Promise<ListTrackersCommandOutput>;
  listTrackers(
    args: ListTrackersCommandInput,
    options?: LocationRequestOptions
  ): Promise<ListTrackersCommandOutput>;
  listTrackers(
    args: ListTrackersCommandInput,
    cb: (err: any, data?: ListTrackersCommandOutput) => void
  ): void;
  listTrackers(
    args: ListTrackersCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: ListTrackersCommandOutput) => void
  ): void;

  /**
   * @see {@link PutGeofenceCommand}
   */
  putGeofence(
    args: PutGeofenceCommandInput,
    options?: LocationRequestOptions
  ): Promise<PutGeofenceCommandOutput>;
  putGeofence(
    args: PutGeofenceCommandInput,
    cb: (err: any, data?: PutGeofenceCommandOutput) => void
  ): void;
  putGeofence(
    args: PutGeofenceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: PutGeofenceCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchPlaceIndexForPositionCommand}
   */
  searchPlaceIndexForPosition(
    args: SearchPlaceIndexForPositionCommandInput,
    options?: LocationRequestOptions
  ): Promise<SearchPlaceIndexForPositionCommandOutput>;
  searchPlaceIndexForPosition(
    args: SearchPlaceIndexForPositionCommandInput,
    cb: (err: any, data?: SearchPlaceIndexForPositionCommandOutput) => void
  ): void;
  searchPlaceIndexForPosition(
    args: SearchPlaceIndexForPositionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: SearchPlaceIndexForPositionCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchPlaceIndexForSuggestionsCommand}
   */
  searchPlaceIndexForSuggestions(
    args: SearchPlaceIndexForSuggestionsCommandInput,
    options?: LocationRequestOptions
  ): Promise<SearchPlaceIndexForSuggestionsCommandOutput>;
  searchPlaceIndexForSuggestions(
    args: SearchPlaceIndexForSuggestionsCommandInput,
    cb: (err: any, data?: SearchPlaceIndexForSuggestionsCommandOutput) => void
  ): void;
  searchPlaceIndexForSuggestions(
    args: SearchPlaceIndexForSuggestionsCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: SearchPlaceIndexForSuggestionsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchPlaceIndexForTextCommand}
   */
  searchPlaceIndexForText(
    args: SearchPlaceIndexForTextCommandInput,
    options?: LocationRequestOptions
  ): Promise<SearchPlaceIndexForTextCommandOutput>;
  searchPlaceIndexForText(
    args: SearchPlaceIndexForTextCommandInput,
    cb: (err: any, data?: SearchPlaceIndexForTextCommandOutput) => void
  ): void;
  searchPlaceIndexForText(
    args: SearchPlaceIndexForTextCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: SearchPlaceIndexForTextCommandOutput) => void
  ): void;

  /**
   * @see {@link StartJobCommand}
   */
  startJob(
    args: StartJobCommandInput,
    options?: LocationRequestOptions
  ): Promise<StartJobCommandOutput>;
  startJob(
    args: StartJobCommandInput,
    cb: (err: any, data?: StartJobCommandOutput) => void
  ): void;
  startJob(
    args: StartJobCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: StartJobCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: LocationRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: LocationRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGeofenceCollectionCommand}
   */
  updateGeofenceCollection(
    args: UpdateGeofenceCollectionCommandInput,
    options?: LocationRequestOptions
  ): Promise<UpdateGeofenceCollectionCommandOutput>;
  updateGeofenceCollection(
    args: UpdateGeofenceCollectionCommandInput,
    cb: (err: any, data?: UpdateGeofenceCollectionCommandOutput) => void
  ): void;
  updateGeofenceCollection(
    args: UpdateGeofenceCollectionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: UpdateGeofenceCollectionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateKeyCommand}
   */
  updateKey(
    args: UpdateKeyCommandInput,
    options?: LocationRequestOptions
  ): Promise<UpdateKeyCommandOutput>;
  updateKey(
    args: UpdateKeyCommandInput,
    cb: (err: any, data?: UpdateKeyCommandOutput) => void
  ): void;
  updateKey(
    args: UpdateKeyCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: UpdateKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMapCommand}
   */
  updateMap(
    args: UpdateMapCommandInput,
    options?: LocationRequestOptions
  ): Promise<UpdateMapCommandOutput>;
  updateMap(
    args: UpdateMapCommandInput,
    cb: (err: any, data?: UpdateMapCommandOutput) => void
  ): void;
  updateMap(
    args: UpdateMapCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: UpdateMapCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePlaceIndexCommand}
   */
  updatePlaceIndex(
    args: UpdatePlaceIndexCommandInput,
    options?: LocationRequestOptions
  ): Promise<UpdatePlaceIndexCommandOutput>;
  updatePlaceIndex(
    args: UpdatePlaceIndexCommandInput,
    cb: (err: any, data?: UpdatePlaceIndexCommandOutput) => void
  ): void;
  updatePlaceIndex(
    args: UpdatePlaceIndexCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: UpdatePlaceIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRouteCalculatorCommand}
   */
  updateRouteCalculator(
    args: UpdateRouteCalculatorCommandInput,
    options?: LocationRequestOptions
  ): Promise<UpdateRouteCalculatorCommandOutput>;
  updateRouteCalculator(
    args: UpdateRouteCalculatorCommandInput,
    cb: (err: any, data?: UpdateRouteCalculatorCommandOutput) => void
  ): void;
  updateRouteCalculator(
    args: UpdateRouteCalculatorCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: UpdateRouteCalculatorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrackerCommand}
   */
  updateTracker(
    args: UpdateTrackerCommandInput,
    options?: LocationRequestOptions
  ): Promise<UpdateTrackerCommandOutput>;
  updateTracker(
    args: UpdateTrackerCommandInput,
    cb: (err: any, data?: UpdateTrackerCommandOutput) => void
  ): void;
  updateTracker(
    args: UpdateTrackerCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: UpdateTrackerCommandOutput) => void
  ): void;

  /**
   * @see {@link VerifyDevicePositionCommand}
   */
  verifyDevicePosition(
    args: VerifyDevicePositionCommandInput,
    options?: LocationRequestOptions
  ): Promise<VerifyDevicePositionCommandOutput>;
  verifyDevicePosition(
    args: VerifyDevicePositionCommandInput,
    cb: (err: any, data?: VerifyDevicePositionCommandOutput) => void
  ): void;
  verifyDevicePosition(
    args: VerifyDevicePositionCommandInput,
    options: LocationRequestOptions,
    cb: (err: any, data?: VerifyDevicePositionCommandOutput) => void
  ): void;

  /**
   * @see {@link ForecastGeofenceEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ForecastGeofenceEventsCommandOutput}.
   */
  paginateForecastGeofenceEvents(
    args: ForecastGeofenceEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ForecastGeofenceEventsCommandOutput, NonNullable<ForecastGeofenceEventsCommandOutput["ForecastedEvents"]>[number]>;

  /**
   * @see {@link GetDevicePositionHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetDevicePositionHistoryCommandOutput}.
   */
  paginateGetDevicePositionHistory(
    args: GetDevicePositionHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetDevicePositionHistoryCommandOutput, NonNullable<GetDevicePositionHistoryCommandOutput["DevicePositions"]>[number]>;

  /**
   * @see {@link ListDevicePositionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDevicePositionsCommandOutput}.
   */
  paginateListDevicePositions(
    args: ListDevicePositionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDevicePositionsCommandOutput, NonNullable<ListDevicePositionsCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListGeofenceCollectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGeofenceCollectionsCommandOutput}.
   */
  paginateListGeofenceCollections(
    args?: ListGeofenceCollectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGeofenceCollectionsCommandOutput, NonNullable<ListGeofenceCollectionsCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListGeofencesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGeofencesCommandOutput}.
   */
  paginateListGeofences(
    args: ListGeofencesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGeofencesCommandOutput, NonNullable<ListGeofencesCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobsCommandOutput}.
   */
  paginateListJobs(
    args?: ListJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListKeysCommandOutput}.
   */
  paginateListKeys(
    args?: ListKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListKeysCommandOutput, NonNullable<ListKeysCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListMapsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMapsCommandOutput}.
   */
  paginateListMaps(
    args?: ListMapsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMapsCommandOutput, NonNullable<ListMapsCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListPlaceIndexesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPlaceIndexesCommandOutput}.
   */
  paginateListPlaceIndexes(
    args?: ListPlaceIndexesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPlaceIndexesCommandOutput, NonNullable<ListPlaceIndexesCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListRouteCalculatorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRouteCalculatorsCommandOutput}.
   */
  paginateListRouteCalculators(
    args?: ListRouteCalculatorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRouteCalculatorsCommandOutput, NonNullable<ListRouteCalculatorsCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListTrackerConsumersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrackerConsumersCommandOutput}.
   */
  paginateListTrackerConsumers(
    args: ListTrackerConsumersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrackerConsumersCommandOutput, NonNullable<ListTrackerConsumersCommandOutput["ConsumerArns"]>[number]>;

  /**
   * @see {@link ListTrackersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrackersCommandOutput}.
   */
  paginateListTrackers(
    args?: ListTrackersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrackersCommandOutput, NonNullable<ListTrackersCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link GetJobCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilJobCompleted(
    args: GetJobCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Location>, "client">
  ): Promise<WaiterResult<GetJobCommandOutput>>;
}

/**
 * "Suite of geospatial services including Maps, Places, Routes, Tracking, and Geofencing"
 *
 * @public
 */
export class Location extends LocationClient implements Location {}
createAggregatedClient(commands, Location, { paginators, waiters });
