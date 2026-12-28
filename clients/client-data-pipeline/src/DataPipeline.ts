// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type ActivatePipelineCommandInput,
  type ActivatePipelineCommandOutput,
  ActivatePipelineCommand,
} from "./commands/ActivatePipelineCommand";
import { type AddTagsCommandInput, type AddTagsCommandOutput, AddTagsCommand } from "./commands/AddTagsCommand";
import {
  type CreatePipelineCommandInput,
  type CreatePipelineCommandOutput,
  CreatePipelineCommand,
} from "./commands/CreatePipelineCommand";
import {
  type DeactivatePipelineCommandInput,
  type DeactivatePipelineCommandOutput,
  DeactivatePipelineCommand,
} from "./commands/DeactivatePipelineCommand";
import {
  type DeletePipelineCommandInput,
  type DeletePipelineCommandOutput,
  DeletePipelineCommand,
} from "./commands/DeletePipelineCommand";
import {
  type DescribeObjectsCommandInput,
  type DescribeObjectsCommandOutput,
  DescribeObjectsCommand,
} from "./commands/DescribeObjectsCommand";
import {
  type DescribePipelinesCommandInput,
  type DescribePipelinesCommandOutput,
  DescribePipelinesCommand,
} from "./commands/DescribePipelinesCommand";
import {
  type EvaluateExpressionCommandInput,
  type EvaluateExpressionCommandOutput,
  EvaluateExpressionCommand,
} from "./commands/EvaluateExpressionCommand";
import {
  type GetPipelineDefinitionCommandInput,
  type GetPipelineDefinitionCommandOutput,
  GetPipelineDefinitionCommand,
} from "./commands/GetPipelineDefinitionCommand";
import {
  type ListPipelinesCommandInput,
  type ListPipelinesCommandOutput,
  ListPipelinesCommand,
} from "./commands/ListPipelinesCommand";
import {
  type PollForTaskCommandInput,
  type PollForTaskCommandOutput,
  PollForTaskCommand,
} from "./commands/PollForTaskCommand";
import {
  type PutPipelineDefinitionCommandInput,
  type PutPipelineDefinitionCommandOutput,
  PutPipelineDefinitionCommand,
} from "./commands/PutPipelineDefinitionCommand";
import {
  type QueryObjectsCommandInput,
  type QueryObjectsCommandOutput,
  QueryObjectsCommand,
} from "./commands/QueryObjectsCommand";
import {
  type RemoveTagsCommandInput,
  type RemoveTagsCommandOutput,
  RemoveTagsCommand,
} from "./commands/RemoveTagsCommand";
import {
  type ReportTaskProgressCommandInput,
  type ReportTaskProgressCommandOutput,
  ReportTaskProgressCommand,
} from "./commands/ReportTaskProgressCommand";
import {
  type ReportTaskRunnerHeartbeatCommandInput,
  type ReportTaskRunnerHeartbeatCommandOutput,
  ReportTaskRunnerHeartbeatCommand,
} from "./commands/ReportTaskRunnerHeartbeatCommand";
import { type SetStatusCommandInput, type SetStatusCommandOutput, SetStatusCommand } from "./commands/SetStatusCommand";
import {
  type SetTaskStatusCommandInput,
  type SetTaskStatusCommandOutput,
  SetTaskStatusCommand,
} from "./commands/SetTaskStatusCommand";
import {
  type ValidatePipelineDefinitionCommandInput,
  type ValidatePipelineDefinitionCommandOutput,
  ValidatePipelineDefinitionCommand,
} from "./commands/ValidatePipelineDefinitionCommand";
import { DataPipelineClient } from "./DataPipelineClient";
import { paginateDescribeObjects } from "./pagination/DescribeObjectsPaginator";
import { paginateListPipelines } from "./pagination/ListPipelinesPaginator";
import { paginateQueryObjects } from "./pagination/QueryObjectsPaginator";

const commands = {
  ActivatePipelineCommand,
  AddTagsCommand,
  CreatePipelineCommand,
  DeactivatePipelineCommand,
  DeletePipelineCommand,
  DescribeObjectsCommand,
  DescribePipelinesCommand,
  EvaluateExpressionCommand,
  GetPipelineDefinitionCommand,
  ListPipelinesCommand,
  PollForTaskCommand,
  PutPipelineDefinitionCommand,
  QueryObjectsCommand,
  RemoveTagsCommand,
  ReportTaskProgressCommand,
  ReportTaskRunnerHeartbeatCommand,
  SetStatusCommand,
  SetTaskStatusCommand,
  ValidatePipelineDefinitionCommand,
};
const paginators = {
  paginateDescribeObjects,
  paginateListPipelines,
  paginateQueryObjects,
};

/**
 * @public
 */
export interface DataPipelineRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface DataPipeline {
  /**
   * @see {@link ActivatePipelineCommand}
   */
  activatePipeline(
    args: ActivatePipelineCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<ActivatePipelineCommandOutput>;
  activatePipeline(
    args: ActivatePipelineCommandInput,
    cb: (err: any, data?: ActivatePipelineCommandOutput) => void
  ): void;
  activatePipeline(
    args: ActivatePipelineCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: ActivatePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link AddTagsCommand}
   */
  addTags(
    args: AddTagsCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<AddTagsCommandOutput>;
  addTags(
    args: AddTagsCommandInput,
    cb: (err: any, data?: AddTagsCommandOutput) => void
  ): void;
  addTags(
    args: AddTagsCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: AddTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePipelineCommand}
   */
  createPipeline(
    args: CreatePipelineCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<CreatePipelineCommandOutput>;
  createPipeline(
    args: CreatePipelineCommandInput,
    cb: (err: any, data?: CreatePipelineCommandOutput) => void
  ): void;
  createPipeline(
    args: CreatePipelineCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: CreatePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DeactivatePipelineCommand}
   */
  deactivatePipeline(
    args: DeactivatePipelineCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<DeactivatePipelineCommandOutput>;
  deactivatePipeline(
    args: DeactivatePipelineCommandInput,
    cb: (err: any, data?: DeactivatePipelineCommandOutput) => void
  ): void;
  deactivatePipeline(
    args: DeactivatePipelineCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: DeactivatePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePipelineCommand}
   */
  deletePipeline(
    args: DeletePipelineCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<DeletePipelineCommandOutput>;
  deletePipeline(
    args: DeletePipelineCommandInput,
    cb: (err: any, data?: DeletePipelineCommandOutput) => void
  ): void;
  deletePipeline(
    args: DeletePipelineCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: DeletePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeObjectsCommand}
   */
  describeObjects(
    args: DescribeObjectsCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<DescribeObjectsCommandOutput>;
  describeObjects(
    args: DescribeObjectsCommandInput,
    cb: (err: any, data?: DescribeObjectsCommandOutput) => void
  ): void;
  describeObjects(
    args: DescribeObjectsCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: DescribeObjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePipelinesCommand}
   */
  describePipelines(
    args: DescribePipelinesCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<DescribePipelinesCommandOutput>;
  describePipelines(
    args: DescribePipelinesCommandInput,
    cb: (err: any, data?: DescribePipelinesCommandOutput) => void
  ): void;
  describePipelines(
    args: DescribePipelinesCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: DescribePipelinesCommandOutput) => void
  ): void;

  /**
   * @see {@link EvaluateExpressionCommand}
   */
  evaluateExpression(
    args: EvaluateExpressionCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<EvaluateExpressionCommandOutput>;
  evaluateExpression(
    args: EvaluateExpressionCommandInput,
    cb: (err: any, data?: EvaluateExpressionCommandOutput) => void
  ): void;
  evaluateExpression(
    args: EvaluateExpressionCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: EvaluateExpressionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPipelineDefinitionCommand}
   */
  getPipelineDefinition(
    args: GetPipelineDefinitionCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<GetPipelineDefinitionCommandOutput>;
  getPipelineDefinition(
    args: GetPipelineDefinitionCommandInput,
    cb: (err: any, data?: GetPipelineDefinitionCommandOutput) => void
  ): void;
  getPipelineDefinition(
    args: GetPipelineDefinitionCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: GetPipelineDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelinesCommand}
   */
  listPipelines(): Promise<ListPipelinesCommandOutput>;
  listPipelines(
    args: ListPipelinesCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<ListPipelinesCommandOutput>;
  listPipelines(
    args: ListPipelinesCommandInput,
    cb: (err: any, data?: ListPipelinesCommandOutput) => void
  ): void;
  listPipelines(
    args: ListPipelinesCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: ListPipelinesCommandOutput) => void
  ): void;

  /**
   * @see {@link PollForTaskCommand}
   */
  pollForTask(
    args: PollForTaskCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<PollForTaskCommandOutput>;
  pollForTask(
    args: PollForTaskCommandInput,
    cb: (err: any, data?: PollForTaskCommandOutput) => void
  ): void;
  pollForTask(
    args: PollForTaskCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: PollForTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link PutPipelineDefinitionCommand}
   */
  putPipelineDefinition(
    args: PutPipelineDefinitionCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<PutPipelineDefinitionCommandOutput>;
  putPipelineDefinition(
    args: PutPipelineDefinitionCommandInput,
    cb: (err: any, data?: PutPipelineDefinitionCommandOutput) => void
  ): void;
  putPipelineDefinition(
    args: PutPipelineDefinitionCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: PutPipelineDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link QueryObjectsCommand}
   */
  queryObjects(
    args: QueryObjectsCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<QueryObjectsCommandOutput>;
  queryObjects(
    args: QueryObjectsCommandInput,
    cb: (err: any, data?: QueryObjectsCommandOutput) => void
  ): void;
  queryObjects(
    args: QueryObjectsCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: QueryObjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveTagsCommand}
   */
  removeTags(
    args: RemoveTagsCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<RemoveTagsCommandOutput>;
  removeTags(
    args: RemoveTagsCommandInput,
    cb: (err: any, data?: RemoveTagsCommandOutput) => void
  ): void;
  removeTags(
    args: RemoveTagsCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: RemoveTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ReportTaskProgressCommand}
   */
  reportTaskProgress(
    args: ReportTaskProgressCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<ReportTaskProgressCommandOutput>;
  reportTaskProgress(
    args: ReportTaskProgressCommandInput,
    cb: (err: any, data?: ReportTaskProgressCommandOutput) => void
  ): void;
  reportTaskProgress(
    args: ReportTaskProgressCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: ReportTaskProgressCommandOutput) => void
  ): void;

  /**
   * @see {@link ReportTaskRunnerHeartbeatCommand}
   */
  reportTaskRunnerHeartbeat(
    args: ReportTaskRunnerHeartbeatCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<ReportTaskRunnerHeartbeatCommandOutput>;
  reportTaskRunnerHeartbeat(
    args: ReportTaskRunnerHeartbeatCommandInput,
    cb: (err: any, data?: ReportTaskRunnerHeartbeatCommandOutput) => void
  ): void;
  reportTaskRunnerHeartbeat(
    args: ReportTaskRunnerHeartbeatCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: ReportTaskRunnerHeartbeatCommandOutput) => void
  ): void;

  /**
   * @see {@link SetStatusCommand}
   */
  setStatus(
    args: SetStatusCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<SetStatusCommandOutput>;
  setStatus(
    args: SetStatusCommandInput,
    cb: (err: any, data?: SetStatusCommandOutput) => void
  ): void;
  setStatus(
    args: SetStatusCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: SetStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link SetTaskStatusCommand}
   */
  setTaskStatus(
    args: SetTaskStatusCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<SetTaskStatusCommandOutput>;
  setTaskStatus(
    args: SetTaskStatusCommandInput,
    cb: (err: any, data?: SetTaskStatusCommandOutput) => void
  ): void;
  setTaskStatus(
    args: SetTaskStatusCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: SetTaskStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidatePipelineDefinitionCommand}
   */
  validatePipelineDefinition(
    args: ValidatePipelineDefinitionCommandInput,
    options?: DataPipelineRequestOptions
  ): Promise<ValidatePipelineDefinitionCommandOutput>;
  validatePipelineDefinition(
    args: ValidatePipelineDefinitionCommandInput,
    cb: (err: any, data?: ValidatePipelineDefinitionCommandOutput) => void
  ): void;
  validatePipelineDefinition(
    args: ValidatePipelineDefinitionCommandInput,
    options: DataPipelineRequestOptions,
    cb: (err: any, data?: ValidatePipelineDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeObjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeObjectsCommandOutput}.
   */
  paginateDescribeObjects(
    args: DescribeObjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeObjectsCommandOutput, NonNullable<DescribeObjectsCommandOutput["pipelineObjects"]>[number]>;

  /**
   * @see {@link ListPipelinesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelinesCommandOutput}.
   */
  paginateListPipelines(
    args?: ListPipelinesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelinesCommandOutput, NonNullable<ListPipelinesCommandOutput["pipelineIdList"]>[number]>;

  /**
   * @see {@link QueryObjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link QueryObjectsCommandOutput}.
   */
  paginateQueryObjects(
    args: QueryObjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<QueryObjectsCommandOutput, NonNullable<QueryObjectsCommandOutput["ids"]>[number]>;
}

/**
 * AWS Data Pipeline configures and manages a data-driven workflow called a pipeline. AWS Data Pipeline handles the details of scheduling
 * and ensuring that data dependencies are met so that your application can focus on processing the data.
 *
 * AWS Data Pipeline provides a JAR implementation of a task runner called AWS Data Pipeline Task Runner. AWS Data Pipeline Task Runner
 * provides logic for common data management scenarios, such as performing database queries and running data analysis using Amazon Elastic
 * MapReduce (Amazon EMR). You can use AWS Data Pipeline Task Runner as your task runner, or you can write your own task runner to provide
 * custom data management.
 *
 *
 *
 * AWS Data Pipeline implements two main sets of functionality. Use the first set to create a pipeline and define data sources, schedules,
 * dependencies, and the transforms to be performed on the data. Use the second set in your task runner application to receive the next
 * task ready for processing. The logic for performing the task, such as querying the data, running data analysis, or converting the data
 * from one format to another, is contained within the task runner. The task runner performs the task assigned to it by the web service,
 * reporting progress to the web service as it does so. When the task is done, the task runner reports the final success or failure of the
 * task to the web service.
 *
 * @public
 */
export class DataPipeline extends DataPipelineClient implements DataPipeline {}
createAggregatedClient(commands, DataPipeline, { paginators });
