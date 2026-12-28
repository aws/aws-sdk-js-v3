// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type BatchDeleteRecipeVersionCommandInput,
  type BatchDeleteRecipeVersionCommandOutput,
  BatchDeleteRecipeVersionCommand,
} from "./commands/BatchDeleteRecipeVersionCommand";
import {
  type CreateDatasetCommandInput,
  type CreateDatasetCommandOutput,
  CreateDatasetCommand,
} from "./commands/CreateDatasetCommand";
import {
  type CreateProfileJobCommandInput,
  type CreateProfileJobCommandOutput,
  CreateProfileJobCommand,
} from "./commands/CreateProfileJobCommand";
import {
  type CreateProjectCommandInput,
  type CreateProjectCommandOutput,
  CreateProjectCommand,
} from "./commands/CreateProjectCommand";
import {
  type CreateRecipeCommandInput,
  type CreateRecipeCommandOutput,
  CreateRecipeCommand,
} from "./commands/CreateRecipeCommand";
import {
  type CreateRecipeJobCommandInput,
  type CreateRecipeJobCommandOutput,
  CreateRecipeJobCommand,
} from "./commands/CreateRecipeJobCommand";
import {
  type CreateRulesetCommandInput,
  type CreateRulesetCommandOutput,
  CreateRulesetCommand,
} from "./commands/CreateRulesetCommand";
import {
  type CreateScheduleCommandInput,
  type CreateScheduleCommandOutput,
  CreateScheduleCommand,
} from "./commands/CreateScheduleCommand";
import {
  type DeleteDatasetCommandInput,
  type DeleteDatasetCommandOutput,
  DeleteDatasetCommand,
} from "./commands/DeleteDatasetCommand";
import { type DeleteJobCommandInput, type DeleteJobCommandOutput, DeleteJobCommand } from "./commands/DeleteJobCommand";
import {
  type DeleteProjectCommandInput,
  type DeleteProjectCommandOutput,
  DeleteProjectCommand,
} from "./commands/DeleteProjectCommand";
import {
  type DeleteRecipeVersionCommandInput,
  type DeleteRecipeVersionCommandOutput,
  DeleteRecipeVersionCommand,
} from "./commands/DeleteRecipeVersionCommand";
import {
  type DeleteRulesetCommandInput,
  type DeleteRulesetCommandOutput,
  DeleteRulesetCommand,
} from "./commands/DeleteRulesetCommand";
import {
  type DeleteScheduleCommandInput,
  type DeleteScheduleCommandOutput,
  DeleteScheduleCommand,
} from "./commands/DeleteScheduleCommand";
import {
  type DescribeDatasetCommandInput,
  type DescribeDatasetCommandOutput,
  DescribeDatasetCommand,
} from "./commands/DescribeDatasetCommand";
import {
  type DescribeJobCommandInput,
  type DescribeJobCommandOutput,
  DescribeJobCommand,
} from "./commands/DescribeJobCommand";
import {
  type DescribeJobRunCommandInput,
  type DescribeJobRunCommandOutput,
  DescribeJobRunCommand,
} from "./commands/DescribeJobRunCommand";
import {
  type DescribeProjectCommandInput,
  type DescribeProjectCommandOutput,
  DescribeProjectCommand,
} from "./commands/DescribeProjectCommand";
import {
  type DescribeRecipeCommandInput,
  type DescribeRecipeCommandOutput,
  DescribeRecipeCommand,
} from "./commands/DescribeRecipeCommand";
import {
  type DescribeRulesetCommandInput,
  type DescribeRulesetCommandOutput,
  DescribeRulesetCommand,
} from "./commands/DescribeRulesetCommand";
import {
  type DescribeScheduleCommandInput,
  type DescribeScheduleCommandOutput,
  DescribeScheduleCommand,
} from "./commands/DescribeScheduleCommand";
import {
  type ListDatasetsCommandInput,
  type ListDatasetsCommandOutput,
  ListDatasetsCommand,
} from "./commands/ListDatasetsCommand";
import {
  type ListJobRunsCommandInput,
  type ListJobRunsCommandOutput,
  ListJobRunsCommand,
} from "./commands/ListJobRunsCommand";
import { type ListJobsCommandInput, type ListJobsCommandOutput, ListJobsCommand } from "./commands/ListJobsCommand";
import {
  type ListProjectsCommandInput,
  type ListProjectsCommandOutput,
  ListProjectsCommand,
} from "./commands/ListProjectsCommand";
import {
  type ListRecipesCommandInput,
  type ListRecipesCommandOutput,
  ListRecipesCommand,
} from "./commands/ListRecipesCommand";
import {
  type ListRecipeVersionsCommandInput,
  type ListRecipeVersionsCommandOutput,
  ListRecipeVersionsCommand,
} from "./commands/ListRecipeVersionsCommand";
import {
  type ListRulesetsCommandInput,
  type ListRulesetsCommandOutput,
  ListRulesetsCommand,
} from "./commands/ListRulesetsCommand";
import {
  type ListSchedulesCommandInput,
  type ListSchedulesCommandOutput,
  ListSchedulesCommand,
} from "./commands/ListSchedulesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PublishRecipeCommandInput,
  type PublishRecipeCommandOutput,
  PublishRecipeCommand,
} from "./commands/PublishRecipeCommand";
import {
  type SendProjectSessionActionCommandInput,
  type SendProjectSessionActionCommandOutput,
  SendProjectSessionActionCommand,
} from "./commands/SendProjectSessionActionCommand";
import {
  type StartJobRunCommandInput,
  type StartJobRunCommandOutput,
  StartJobRunCommand,
} from "./commands/StartJobRunCommand";
import {
  type StartProjectSessionCommandInput,
  type StartProjectSessionCommandOutput,
  StartProjectSessionCommand,
} from "./commands/StartProjectSessionCommand";
import {
  type StopJobRunCommandInput,
  type StopJobRunCommandOutput,
  StopJobRunCommand,
} from "./commands/StopJobRunCommand";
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
  type UpdateDatasetCommandInput,
  type UpdateDatasetCommandOutput,
  UpdateDatasetCommand,
} from "./commands/UpdateDatasetCommand";
import {
  type UpdateProfileJobCommandInput,
  type UpdateProfileJobCommandOutput,
  UpdateProfileJobCommand,
} from "./commands/UpdateProfileJobCommand";
import {
  type UpdateProjectCommandInput,
  type UpdateProjectCommandOutput,
  UpdateProjectCommand,
} from "./commands/UpdateProjectCommand";
import {
  type UpdateRecipeCommandInput,
  type UpdateRecipeCommandOutput,
  UpdateRecipeCommand,
} from "./commands/UpdateRecipeCommand";
import {
  type UpdateRecipeJobCommandInput,
  type UpdateRecipeJobCommandOutput,
  UpdateRecipeJobCommand,
} from "./commands/UpdateRecipeJobCommand";
import {
  type UpdateRulesetCommandInput,
  type UpdateRulesetCommandOutput,
  UpdateRulesetCommand,
} from "./commands/UpdateRulesetCommand";
import {
  type UpdateScheduleCommandInput,
  type UpdateScheduleCommandOutput,
  UpdateScheduleCommand,
} from "./commands/UpdateScheduleCommand";
import { DataBrewClient } from "./DataBrewClient";
import { paginateListDatasets } from "./pagination/ListDatasetsPaginator";
import { paginateListJobRuns } from "./pagination/ListJobRunsPaginator";
import { paginateListJobs } from "./pagination/ListJobsPaginator";
import { paginateListProjects } from "./pagination/ListProjectsPaginator";
import { paginateListRecipes } from "./pagination/ListRecipesPaginator";
import { paginateListRecipeVersions } from "./pagination/ListRecipeVersionsPaginator";
import { paginateListRulesets } from "./pagination/ListRulesetsPaginator";
import { paginateListSchedules } from "./pagination/ListSchedulesPaginator";

const commands = {
  BatchDeleteRecipeVersionCommand,
  CreateDatasetCommand,
  CreateProfileJobCommand,
  CreateProjectCommand,
  CreateRecipeCommand,
  CreateRecipeJobCommand,
  CreateRulesetCommand,
  CreateScheduleCommand,
  DeleteDatasetCommand,
  DeleteJobCommand,
  DeleteProjectCommand,
  DeleteRecipeVersionCommand,
  DeleteRulesetCommand,
  DeleteScheduleCommand,
  DescribeDatasetCommand,
  DescribeJobCommand,
  DescribeJobRunCommand,
  DescribeProjectCommand,
  DescribeRecipeCommand,
  DescribeRulesetCommand,
  DescribeScheduleCommand,
  ListDatasetsCommand,
  ListJobRunsCommand,
  ListJobsCommand,
  ListProjectsCommand,
  ListRecipesCommand,
  ListRecipeVersionsCommand,
  ListRulesetsCommand,
  ListSchedulesCommand,
  ListTagsForResourceCommand,
  PublishRecipeCommand,
  SendProjectSessionActionCommand,
  StartJobRunCommand,
  StartProjectSessionCommand,
  StopJobRunCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateDatasetCommand,
  UpdateProfileJobCommand,
  UpdateProjectCommand,
  UpdateRecipeCommand,
  UpdateRecipeJobCommand,
  UpdateRulesetCommand,
  UpdateScheduleCommand,
};
const paginators = {
  paginateListDatasets,
  paginateListJobRuns,
  paginateListJobs,
  paginateListProjects,
  paginateListRecipes,
  paginateListRecipeVersions,
  paginateListRulesets,
  paginateListSchedules,
};

/**
 * @public
 */
export interface DataBrewRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface DataBrew {
  /**
   * @see {@link BatchDeleteRecipeVersionCommand}
   */
  batchDeleteRecipeVersion(
    args: BatchDeleteRecipeVersionCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<BatchDeleteRecipeVersionCommandOutput>;
  batchDeleteRecipeVersion(
    args: BatchDeleteRecipeVersionCommandInput,
    cb: (err: any, data?: BatchDeleteRecipeVersionCommandOutput) => void
  ): void;
  batchDeleteRecipeVersion(
    args: BatchDeleteRecipeVersionCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: BatchDeleteRecipeVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDatasetCommand}
   */
  createDataset(
    args: CreateDatasetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<CreateDatasetCommandOutput>;
  createDataset(
    args: CreateDatasetCommandInput,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;
  createDataset(
    args: CreateDatasetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProfileJobCommand}
   */
  createProfileJob(
    args: CreateProfileJobCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<CreateProfileJobCommandOutput>;
  createProfileJob(
    args: CreateProfileJobCommandInput,
    cb: (err: any, data?: CreateProfileJobCommandOutput) => void
  ): void;
  createProfileJob(
    args: CreateProfileJobCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: CreateProfileJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProjectCommand}
   */
  createProject(
    args: CreateProjectCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<CreateProjectCommandOutput>;
  createProject(
    args: CreateProjectCommandInput,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;
  createProject(
    args: CreateProjectCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRecipeCommand}
   */
  createRecipe(
    args: CreateRecipeCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<CreateRecipeCommandOutput>;
  createRecipe(
    args: CreateRecipeCommandInput,
    cb: (err: any, data?: CreateRecipeCommandOutput) => void
  ): void;
  createRecipe(
    args: CreateRecipeCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: CreateRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRecipeJobCommand}
   */
  createRecipeJob(
    args: CreateRecipeJobCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<CreateRecipeJobCommandOutput>;
  createRecipeJob(
    args: CreateRecipeJobCommandInput,
    cb: (err: any, data?: CreateRecipeJobCommandOutput) => void
  ): void;
  createRecipeJob(
    args: CreateRecipeJobCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: CreateRecipeJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRulesetCommand}
   */
  createRuleset(
    args: CreateRulesetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<CreateRulesetCommandOutput>;
  createRuleset(
    args: CreateRulesetCommandInput,
    cb: (err: any, data?: CreateRulesetCommandOutput) => void
  ): void;
  createRuleset(
    args: CreateRulesetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: CreateRulesetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateScheduleCommand}
   */
  createSchedule(
    args: CreateScheduleCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<CreateScheduleCommandOutput>;
  createSchedule(
    args: CreateScheduleCommandInput,
    cb: (err: any, data?: CreateScheduleCommandOutput) => void
  ): void;
  createSchedule(
    args: CreateScheduleCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: CreateScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDatasetCommand}
   */
  deleteDataset(
    args: DeleteDatasetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DeleteDatasetCommandOutput>;
  deleteDataset(
    args: DeleteDatasetCommandInput,
    cb: (err: any, data?: DeleteDatasetCommandOutput) => void
  ): void;
  deleteDataset(
    args: DeleteDatasetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DeleteDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteJobCommand}
   */
  deleteJob(
    args: DeleteJobCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DeleteJobCommandOutput>;
  deleteJob(
    args: DeleteJobCommandInput,
    cb: (err: any, data?: DeleteJobCommandOutput) => void
  ): void;
  deleteJob(
    args: DeleteJobCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DeleteJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProjectCommand}
   */
  deleteProject(
    args: DeleteProjectCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DeleteProjectCommandOutput>;
  deleteProject(
    args: DeleteProjectCommandInput,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;
  deleteProject(
    args: DeleteProjectCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRecipeVersionCommand}
   */
  deleteRecipeVersion(
    args: DeleteRecipeVersionCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DeleteRecipeVersionCommandOutput>;
  deleteRecipeVersion(
    args: DeleteRecipeVersionCommandInput,
    cb: (err: any, data?: DeleteRecipeVersionCommandOutput) => void
  ): void;
  deleteRecipeVersion(
    args: DeleteRecipeVersionCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DeleteRecipeVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRulesetCommand}
   */
  deleteRuleset(
    args: DeleteRulesetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DeleteRulesetCommandOutput>;
  deleteRuleset(
    args: DeleteRulesetCommandInput,
    cb: (err: any, data?: DeleteRulesetCommandOutput) => void
  ): void;
  deleteRuleset(
    args: DeleteRulesetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DeleteRulesetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteScheduleCommand}
   */
  deleteSchedule(
    args: DeleteScheduleCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DeleteScheduleCommandOutput>;
  deleteSchedule(
    args: DeleteScheduleCommandInput,
    cb: (err: any, data?: DeleteScheduleCommandOutput) => void
  ): void;
  deleteSchedule(
    args: DeleteScheduleCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DeleteScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDatasetCommand}
   */
  describeDataset(
    args: DescribeDatasetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DescribeDatasetCommandOutput>;
  describeDataset(
    args: DescribeDatasetCommandInput,
    cb: (err: any, data?: DescribeDatasetCommandOutput) => void
  ): void;
  describeDataset(
    args: DescribeDatasetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DescribeDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobCommand}
   */
  describeJob(
    args: DescribeJobCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DescribeJobCommandOutput>;
  describeJob(
    args: DescribeJobCommandInput,
    cb: (err: any, data?: DescribeJobCommandOutput) => void
  ): void;
  describeJob(
    args: DescribeJobCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DescribeJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobRunCommand}
   */
  describeJobRun(
    args: DescribeJobRunCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DescribeJobRunCommandOutput>;
  describeJobRun(
    args: DescribeJobRunCommandInput,
    cb: (err: any, data?: DescribeJobRunCommandOutput) => void
  ): void;
  describeJobRun(
    args: DescribeJobRunCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DescribeJobRunCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProjectCommand}
   */
  describeProject(
    args: DescribeProjectCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DescribeProjectCommandOutput>;
  describeProject(
    args: DescribeProjectCommandInput,
    cb: (err: any, data?: DescribeProjectCommandOutput) => void
  ): void;
  describeProject(
    args: DescribeProjectCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DescribeProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRecipeCommand}
   */
  describeRecipe(
    args: DescribeRecipeCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DescribeRecipeCommandOutput>;
  describeRecipe(
    args: DescribeRecipeCommandInput,
    cb: (err: any, data?: DescribeRecipeCommandOutput) => void
  ): void;
  describeRecipe(
    args: DescribeRecipeCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DescribeRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRulesetCommand}
   */
  describeRuleset(
    args: DescribeRulesetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DescribeRulesetCommandOutput>;
  describeRuleset(
    args: DescribeRulesetCommandInput,
    cb: (err: any, data?: DescribeRulesetCommandOutput) => void
  ): void;
  describeRuleset(
    args: DescribeRulesetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DescribeRulesetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScheduleCommand}
   */
  describeSchedule(
    args: DescribeScheduleCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<DescribeScheduleCommandOutput>;
  describeSchedule(
    args: DescribeScheduleCommandInput,
    cb: (err: any, data?: DescribeScheduleCommandOutput) => void
  ): void;
  describeSchedule(
    args: DescribeScheduleCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: DescribeScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetsCommand}
   */
  listDatasets(): Promise<ListDatasetsCommandOutput>;
  listDatasets(
    args: ListDatasetsCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListDatasetsCommandOutput>;
  listDatasets(
    args: ListDatasetsCommandInput,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;
  listDatasets(
    args: ListDatasetsCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobRunsCommand}
   */
  listJobRuns(
    args: ListJobRunsCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListJobRunsCommandOutput>;
  listJobRuns(
    args: ListJobRunsCommandInput,
    cb: (err: any, data?: ListJobRunsCommandOutput) => void
  ): void;
  listJobRuns(
    args: ListJobRunsCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListJobRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsCommand}
   */
  listJobs(): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;
  listJobs(
    args: ListJobsCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectsCommand}
   */
  listProjects(): Promise<ListProjectsCommandOutput>;
  listProjects(
    args: ListProjectsCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListProjectsCommandOutput>;
  listProjects(
    args: ListProjectsCommandInput,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;
  listProjects(
    args: ListProjectsCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecipesCommand}
   */
  listRecipes(): Promise<ListRecipesCommandOutput>;
  listRecipes(
    args: ListRecipesCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListRecipesCommandOutput>;
  listRecipes(
    args: ListRecipesCommandInput,
    cb: (err: any, data?: ListRecipesCommandOutput) => void
  ): void;
  listRecipes(
    args: ListRecipesCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListRecipesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecipeVersionsCommand}
   */
  listRecipeVersions(
    args: ListRecipeVersionsCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListRecipeVersionsCommandOutput>;
  listRecipeVersions(
    args: ListRecipeVersionsCommandInput,
    cb: (err: any, data?: ListRecipeVersionsCommandOutput) => void
  ): void;
  listRecipeVersions(
    args: ListRecipeVersionsCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListRecipeVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRulesetsCommand}
   */
  listRulesets(): Promise<ListRulesetsCommandOutput>;
  listRulesets(
    args: ListRulesetsCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListRulesetsCommandOutput>;
  listRulesets(
    args: ListRulesetsCommandInput,
    cb: (err: any, data?: ListRulesetsCommandOutput) => void
  ): void;
  listRulesets(
    args: ListRulesetsCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListRulesetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSchedulesCommand}
   */
  listSchedules(): Promise<ListSchedulesCommandOutput>;
  listSchedules(
    args: ListSchedulesCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListSchedulesCommandOutput>;
  listSchedules(
    args: ListSchedulesCommandInput,
    cb: (err: any, data?: ListSchedulesCommandOutput) => void
  ): void;
  listSchedules(
    args: ListSchedulesCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListSchedulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishRecipeCommand}
   */
  publishRecipe(
    args: PublishRecipeCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<PublishRecipeCommandOutput>;
  publishRecipe(
    args: PublishRecipeCommandInput,
    cb: (err: any, data?: PublishRecipeCommandOutput) => void
  ): void;
  publishRecipe(
    args: PublishRecipeCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: PublishRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link SendProjectSessionActionCommand}
   */
  sendProjectSessionAction(
    args: SendProjectSessionActionCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<SendProjectSessionActionCommandOutput>;
  sendProjectSessionAction(
    args: SendProjectSessionActionCommandInput,
    cb: (err: any, data?: SendProjectSessionActionCommandOutput) => void
  ): void;
  sendProjectSessionAction(
    args: SendProjectSessionActionCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: SendProjectSessionActionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartJobRunCommand}
   */
  startJobRun(
    args: StartJobRunCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<StartJobRunCommandOutput>;
  startJobRun(
    args: StartJobRunCommandInput,
    cb: (err: any, data?: StartJobRunCommandOutput) => void
  ): void;
  startJobRun(
    args: StartJobRunCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: StartJobRunCommandOutput) => void
  ): void;

  /**
   * @see {@link StartProjectSessionCommand}
   */
  startProjectSession(
    args: StartProjectSessionCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<StartProjectSessionCommandOutput>;
  startProjectSession(
    args: StartProjectSessionCommandInput,
    cb: (err: any, data?: StartProjectSessionCommandOutput) => void
  ): void;
  startProjectSession(
    args: StartProjectSessionCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: StartProjectSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link StopJobRunCommand}
   */
  stopJobRun(
    args: StopJobRunCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<StopJobRunCommandOutput>;
  stopJobRun(
    args: StopJobRunCommandInput,
    cb: (err: any, data?: StopJobRunCommandOutput) => void
  ): void;
  stopJobRun(
    args: StopJobRunCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: StopJobRunCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDatasetCommand}
   */
  updateDataset(
    args: UpdateDatasetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UpdateDatasetCommandOutput>;
  updateDataset(
    args: UpdateDatasetCommandInput,
    cb: (err: any, data?: UpdateDatasetCommandOutput) => void
  ): void;
  updateDataset(
    args: UpdateDatasetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UpdateDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProfileJobCommand}
   */
  updateProfileJob(
    args: UpdateProfileJobCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UpdateProfileJobCommandOutput>;
  updateProfileJob(
    args: UpdateProfileJobCommandInput,
    cb: (err: any, data?: UpdateProfileJobCommandOutput) => void
  ): void;
  updateProfileJob(
    args: UpdateProfileJobCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UpdateProfileJobCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProjectCommand}
   */
  updateProject(
    args: UpdateProjectCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UpdateProjectCommandOutput>;
  updateProject(
    args: UpdateProjectCommandInput,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;
  updateProject(
    args: UpdateProjectCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRecipeCommand}
   */
  updateRecipe(
    args: UpdateRecipeCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UpdateRecipeCommandOutput>;
  updateRecipe(
    args: UpdateRecipeCommandInput,
    cb: (err: any, data?: UpdateRecipeCommandOutput) => void
  ): void;
  updateRecipe(
    args: UpdateRecipeCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UpdateRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRecipeJobCommand}
   */
  updateRecipeJob(
    args: UpdateRecipeJobCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UpdateRecipeJobCommandOutput>;
  updateRecipeJob(
    args: UpdateRecipeJobCommandInput,
    cb: (err: any, data?: UpdateRecipeJobCommandOutput) => void
  ): void;
  updateRecipeJob(
    args: UpdateRecipeJobCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UpdateRecipeJobCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRulesetCommand}
   */
  updateRuleset(
    args: UpdateRulesetCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UpdateRulesetCommandOutput>;
  updateRuleset(
    args: UpdateRulesetCommandInput,
    cb: (err: any, data?: UpdateRulesetCommandOutput) => void
  ): void;
  updateRuleset(
    args: UpdateRulesetCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UpdateRulesetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateScheduleCommand}
   */
  updateSchedule(
    args: UpdateScheduleCommandInput,
    options?: DataBrewRequestOptions
  ): Promise<UpdateScheduleCommandOutput>;
  updateSchedule(
    args: UpdateScheduleCommandInput,
    cb: (err: any, data?: UpdateScheduleCommandOutput) => void
  ): void;
  updateSchedule(
    args: UpdateScheduleCommandInput,
    options: DataBrewRequestOptions,
    cb: (err: any, data?: UpdateScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetsCommandOutput}.
   */
  paginateListDatasets(
    args?: ListDatasetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["Datasets"]>[number]>;

  /**
   * @see {@link ListJobRunsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobRunsCommandOutput}.
   */
  paginateListJobRuns(
    args: ListJobRunsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobRunsCommandOutput, NonNullable<ListJobRunsCommandOutput["JobRuns"]>[number]>;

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
   * @see {@link ListProjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectsCommandOutput}.
   */
  paginateListProjects(
    args?: ListProjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["Projects"]>[number]>;

  /**
   * @see {@link ListRecipesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecipesCommandOutput}.
   */
  paginateListRecipes(
    args?: ListRecipesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRecipesCommandOutput, NonNullable<ListRecipesCommandOutput["Recipes"]>[number]>;

  /**
   * @see {@link ListRecipeVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecipeVersionsCommandOutput}.
   */
  paginateListRecipeVersions(
    args: ListRecipeVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRecipeVersionsCommandOutput, NonNullable<ListRecipeVersionsCommandOutput["Recipes"]>[number]>;

  /**
   * @see {@link ListRulesetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRulesetsCommandOutput}.
   */
  paginateListRulesets(
    args?: ListRulesetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRulesetsCommandOutput, NonNullable<ListRulesetsCommandOutput["Rulesets"]>[number]>;

  /**
   * @see {@link ListSchedulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSchedulesCommandOutput}.
   */
  paginateListSchedules(
    args?: ListSchedulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSchedulesCommandOutput, NonNullable<ListSchedulesCommandOutput["Schedules"]>[number]>;
}

/**
 * Glue DataBrew is a visual, cloud-scale data-preparation service. DataBrew simplifies data preparation tasks, targeting data issues that
 * are hard to spot and time-consuming to fix. DataBrew empowers users of all technical levels to visualize the data and perform one-click
 * data transformations, with no coding required.
 *
 * @public
 */
export class DataBrew extends DataBrewClient implements DataBrew {}
createAggregatedClient(commands, DataBrew, { paginators });
