// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CreateExperimentTemplateCommandInput,
  type CreateExperimentTemplateCommandOutput,
  CreateExperimentTemplateCommand,
} from "./commands/CreateExperimentTemplateCommand";
import {
  type CreateTargetAccountConfigurationCommandInput,
  type CreateTargetAccountConfigurationCommandOutput,
  CreateTargetAccountConfigurationCommand,
} from "./commands/CreateTargetAccountConfigurationCommand";
import {
  type DeleteExperimentTemplateCommandInput,
  type DeleteExperimentTemplateCommandOutput,
  DeleteExperimentTemplateCommand,
} from "./commands/DeleteExperimentTemplateCommand";
import {
  type DeleteTargetAccountConfigurationCommandInput,
  type DeleteTargetAccountConfigurationCommandOutput,
  DeleteTargetAccountConfigurationCommand,
} from "./commands/DeleteTargetAccountConfigurationCommand";
import { type GetActionCommandInput, type GetActionCommandOutput, GetActionCommand } from "./commands/GetActionCommand";
import {
  type GetExperimentCommandInput,
  type GetExperimentCommandOutput,
  GetExperimentCommand,
} from "./commands/GetExperimentCommand";
import {
  type GetExperimentTargetAccountConfigurationCommandInput,
  type GetExperimentTargetAccountConfigurationCommandOutput,
  GetExperimentTargetAccountConfigurationCommand,
} from "./commands/GetExperimentTargetAccountConfigurationCommand";
import {
  type GetExperimentTemplateCommandInput,
  type GetExperimentTemplateCommandOutput,
  GetExperimentTemplateCommand,
} from "./commands/GetExperimentTemplateCommand";
import {
  type GetSafetyLeverCommandInput,
  type GetSafetyLeverCommandOutput,
  GetSafetyLeverCommand,
} from "./commands/GetSafetyLeverCommand";
import {
  type GetTargetAccountConfigurationCommandInput,
  type GetTargetAccountConfigurationCommandOutput,
  GetTargetAccountConfigurationCommand,
} from "./commands/GetTargetAccountConfigurationCommand";
import {
  type GetTargetResourceTypeCommandInput,
  type GetTargetResourceTypeCommandOutput,
  GetTargetResourceTypeCommand,
} from "./commands/GetTargetResourceTypeCommand";
import {
  type ListActionsCommandInput,
  type ListActionsCommandOutput,
  ListActionsCommand,
} from "./commands/ListActionsCommand";
import {
  type ListExperimentResolvedTargetsCommandInput,
  type ListExperimentResolvedTargetsCommandOutput,
  ListExperimentResolvedTargetsCommand,
} from "./commands/ListExperimentResolvedTargetsCommand";
import {
  type ListExperimentsCommandInput,
  type ListExperimentsCommandOutput,
  ListExperimentsCommand,
} from "./commands/ListExperimentsCommand";
import {
  type ListExperimentTargetAccountConfigurationsCommandInput,
  type ListExperimentTargetAccountConfigurationsCommandOutput,
  ListExperimentTargetAccountConfigurationsCommand,
} from "./commands/ListExperimentTargetAccountConfigurationsCommand";
import {
  type ListExperimentTemplatesCommandInput,
  type ListExperimentTemplatesCommandOutput,
  ListExperimentTemplatesCommand,
} from "./commands/ListExperimentTemplatesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTargetAccountConfigurationsCommandInput,
  type ListTargetAccountConfigurationsCommandOutput,
  ListTargetAccountConfigurationsCommand,
} from "./commands/ListTargetAccountConfigurationsCommand";
import {
  type ListTargetResourceTypesCommandInput,
  type ListTargetResourceTypesCommandOutput,
  ListTargetResourceTypesCommand,
} from "./commands/ListTargetResourceTypesCommand";
import {
  type StartExperimentCommandInput,
  type StartExperimentCommandOutput,
  StartExperimentCommand,
} from "./commands/StartExperimentCommand";
import {
  type StopExperimentCommandInput,
  type StopExperimentCommandOutput,
  StopExperimentCommand,
} from "./commands/StopExperimentCommand";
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
  type UpdateExperimentTemplateCommandInput,
  type UpdateExperimentTemplateCommandOutput,
  UpdateExperimentTemplateCommand,
} from "./commands/UpdateExperimentTemplateCommand";
import {
  type UpdateSafetyLeverStateCommandInput,
  type UpdateSafetyLeverStateCommandOutput,
  UpdateSafetyLeverStateCommand,
} from "./commands/UpdateSafetyLeverStateCommand";
import {
  type UpdateTargetAccountConfigurationCommandInput,
  type UpdateTargetAccountConfigurationCommandOutput,
  UpdateTargetAccountConfigurationCommand,
} from "./commands/UpdateTargetAccountConfigurationCommand";
import { FisClient } from "./FisClient";
import { paginateListActions } from "./pagination/ListActionsPaginator";
import { paginateListExperimentResolvedTargets } from "./pagination/ListExperimentResolvedTargetsPaginator";
import { paginateListExperiments } from "./pagination/ListExperimentsPaginator";
import { paginateListExperimentTemplates } from "./pagination/ListExperimentTemplatesPaginator";
import { paginateListTargetAccountConfigurations } from "./pagination/ListTargetAccountConfigurationsPaginator";
import { paginateListTargetResourceTypes } from "./pagination/ListTargetResourceTypesPaginator";

const commands = {
  CreateExperimentTemplateCommand,
  CreateTargetAccountConfigurationCommand,
  DeleteExperimentTemplateCommand,
  DeleteTargetAccountConfigurationCommand,
  GetActionCommand,
  GetExperimentCommand,
  GetExperimentTargetAccountConfigurationCommand,
  GetExperimentTemplateCommand,
  GetSafetyLeverCommand,
  GetTargetAccountConfigurationCommand,
  GetTargetResourceTypeCommand,
  ListActionsCommand,
  ListExperimentResolvedTargetsCommand,
  ListExperimentsCommand,
  ListExperimentTargetAccountConfigurationsCommand,
  ListExperimentTemplatesCommand,
  ListTagsForResourceCommand,
  ListTargetAccountConfigurationsCommand,
  ListTargetResourceTypesCommand,
  StartExperimentCommand,
  StopExperimentCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateExperimentTemplateCommand,
  UpdateSafetyLeverStateCommand,
  UpdateTargetAccountConfigurationCommand,
};
const paginators = {
  paginateListActions,
  paginateListExperimentResolvedTargets,
  paginateListExperiments,
  paginateListExperimentTemplates,
  paginateListTargetAccountConfigurations,
  paginateListTargetResourceTypes,
};

/**
 * @public
 */
export interface FisRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Fis {
  /**
   * @see {@link CreateExperimentTemplateCommand}
   */
  createExperimentTemplate(
    args: CreateExperimentTemplateCommandInput,
    options?: FisRequestOptions
  ): Promise<CreateExperimentTemplateCommandOutput>;
  createExperimentTemplate(
    args: CreateExperimentTemplateCommandInput,
    cb: (err: any, data?: CreateExperimentTemplateCommandOutput) => void
  ): void;
  createExperimentTemplate(
    args: CreateExperimentTemplateCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: CreateExperimentTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTargetAccountConfigurationCommand}
   */
  createTargetAccountConfiguration(
    args: CreateTargetAccountConfigurationCommandInput,
    options?: FisRequestOptions
  ): Promise<CreateTargetAccountConfigurationCommandOutput>;
  createTargetAccountConfiguration(
    args: CreateTargetAccountConfigurationCommandInput,
    cb: (err: any, data?: CreateTargetAccountConfigurationCommandOutput) => void
  ): void;
  createTargetAccountConfiguration(
    args: CreateTargetAccountConfigurationCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: CreateTargetAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteExperimentTemplateCommand}
   */
  deleteExperimentTemplate(
    args: DeleteExperimentTemplateCommandInput,
    options?: FisRequestOptions
  ): Promise<DeleteExperimentTemplateCommandOutput>;
  deleteExperimentTemplate(
    args: DeleteExperimentTemplateCommandInput,
    cb: (err: any, data?: DeleteExperimentTemplateCommandOutput) => void
  ): void;
  deleteExperimentTemplate(
    args: DeleteExperimentTemplateCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: DeleteExperimentTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTargetAccountConfigurationCommand}
   */
  deleteTargetAccountConfiguration(
    args: DeleteTargetAccountConfigurationCommandInput,
    options?: FisRequestOptions
  ): Promise<DeleteTargetAccountConfigurationCommandOutput>;
  deleteTargetAccountConfiguration(
    args: DeleteTargetAccountConfigurationCommandInput,
    cb: (err: any, data?: DeleteTargetAccountConfigurationCommandOutput) => void
  ): void;
  deleteTargetAccountConfiguration(
    args: DeleteTargetAccountConfigurationCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: DeleteTargetAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetActionCommand}
   */
  getAction(
    args: GetActionCommandInput,
    options?: FisRequestOptions
  ): Promise<GetActionCommandOutput>;
  getAction(
    args: GetActionCommandInput,
    cb: (err: any, data?: GetActionCommandOutput) => void
  ): void;
  getAction(
    args: GetActionCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: GetActionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExperimentCommand}
   */
  getExperiment(
    args: GetExperimentCommandInput,
    options?: FisRequestOptions
  ): Promise<GetExperimentCommandOutput>;
  getExperiment(
    args: GetExperimentCommandInput,
    cb: (err: any, data?: GetExperimentCommandOutput) => void
  ): void;
  getExperiment(
    args: GetExperimentCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: GetExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExperimentTargetAccountConfigurationCommand}
   */
  getExperimentTargetAccountConfiguration(
    args: GetExperimentTargetAccountConfigurationCommandInput,
    options?: FisRequestOptions
  ): Promise<GetExperimentTargetAccountConfigurationCommandOutput>;
  getExperimentTargetAccountConfiguration(
    args: GetExperimentTargetAccountConfigurationCommandInput,
    cb: (err: any, data?: GetExperimentTargetAccountConfigurationCommandOutput) => void
  ): void;
  getExperimentTargetAccountConfiguration(
    args: GetExperimentTargetAccountConfigurationCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: GetExperimentTargetAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExperimentTemplateCommand}
   */
  getExperimentTemplate(
    args: GetExperimentTemplateCommandInput,
    options?: FisRequestOptions
  ): Promise<GetExperimentTemplateCommandOutput>;
  getExperimentTemplate(
    args: GetExperimentTemplateCommandInput,
    cb: (err: any, data?: GetExperimentTemplateCommandOutput) => void
  ): void;
  getExperimentTemplate(
    args: GetExperimentTemplateCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: GetExperimentTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSafetyLeverCommand}
   */
  getSafetyLever(
    args: GetSafetyLeverCommandInput,
    options?: FisRequestOptions
  ): Promise<GetSafetyLeverCommandOutput>;
  getSafetyLever(
    args: GetSafetyLeverCommandInput,
    cb: (err: any, data?: GetSafetyLeverCommandOutput) => void
  ): void;
  getSafetyLever(
    args: GetSafetyLeverCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: GetSafetyLeverCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTargetAccountConfigurationCommand}
   */
  getTargetAccountConfiguration(
    args: GetTargetAccountConfigurationCommandInput,
    options?: FisRequestOptions
  ): Promise<GetTargetAccountConfigurationCommandOutput>;
  getTargetAccountConfiguration(
    args: GetTargetAccountConfigurationCommandInput,
    cb: (err: any, data?: GetTargetAccountConfigurationCommandOutput) => void
  ): void;
  getTargetAccountConfiguration(
    args: GetTargetAccountConfigurationCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: GetTargetAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTargetResourceTypeCommand}
   */
  getTargetResourceType(
    args: GetTargetResourceTypeCommandInput,
    options?: FisRequestOptions
  ): Promise<GetTargetResourceTypeCommandOutput>;
  getTargetResourceType(
    args: GetTargetResourceTypeCommandInput,
    cb: (err: any, data?: GetTargetResourceTypeCommandOutput) => void
  ): void;
  getTargetResourceType(
    args: GetTargetResourceTypeCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: GetTargetResourceTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link ListActionsCommand}
   */
  listActions(): Promise<ListActionsCommandOutput>;
  listActions(
    args: ListActionsCommandInput,
    options?: FisRequestOptions
  ): Promise<ListActionsCommandOutput>;
  listActions(
    args: ListActionsCommandInput,
    cb: (err: any, data?: ListActionsCommandOutput) => void
  ): void;
  listActions(
    args: ListActionsCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExperimentResolvedTargetsCommand}
   */
  listExperimentResolvedTargets(
    args: ListExperimentResolvedTargetsCommandInput,
    options?: FisRequestOptions
  ): Promise<ListExperimentResolvedTargetsCommandOutput>;
  listExperimentResolvedTargets(
    args: ListExperimentResolvedTargetsCommandInput,
    cb: (err: any, data?: ListExperimentResolvedTargetsCommandOutput) => void
  ): void;
  listExperimentResolvedTargets(
    args: ListExperimentResolvedTargetsCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListExperimentResolvedTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExperimentsCommand}
   */
  listExperiments(): Promise<ListExperimentsCommandOutput>;
  listExperiments(
    args: ListExperimentsCommandInput,
    options?: FisRequestOptions
  ): Promise<ListExperimentsCommandOutput>;
  listExperiments(
    args: ListExperimentsCommandInput,
    cb: (err: any, data?: ListExperimentsCommandOutput) => void
  ): void;
  listExperiments(
    args: ListExperimentsCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListExperimentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExperimentTargetAccountConfigurationsCommand}
   */
  listExperimentTargetAccountConfigurations(
    args: ListExperimentTargetAccountConfigurationsCommandInput,
    options?: FisRequestOptions
  ): Promise<ListExperimentTargetAccountConfigurationsCommandOutput>;
  listExperimentTargetAccountConfigurations(
    args: ListExperimentTargetAccountConfigurationsCommandInput,
    cb: (err: any, data?: ListExperimentTargetAccountConfigurationsCommandOutput) => void
  ): void;
  listExperimentTargetAccountConfigurations(
    args: ListExperimentTargetAccountConfigurationsCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListExperimentTargetAccountConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExperimentTemplatesCommand}
   */
  listExperimentTemplates(): Promise<ListExperimentTemplatesCommandOutput>;
  listExperimentTemplates(
    args: ListExperimentTemplatesCommandInput,
    options?: FisRequestOptions
  ): Promise<ListExperimentTemplatesCommandOutput>;
  listExperimentTemplates(
    args: ListExperimentTemplatesCommandInput,
    cb: (err: any, data?: ListExperimentTemplatesCommandOutput) => void
  ): void;
  listExperimentTemplates(
    args: ListExperimentTemplatesCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListExperimentTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: FisRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTargetAccountConfigurationsCommand}
   */
  listTargetAccountConfigurations(
    args: ListTargetAccountConfigurationsCommandInput,
    options?: FisRequestOptions
  ): Promise<ListTargetAccountConfigurationsCommandOutput>;
  listTargetAccountConfigurations(
    args: ListTargetAccountConfigurationsCommandInput,
    cb: (err: any, data?: ListTargetAccountConfigurationsCommandOutput) => void
  ): void;
  listTargetAccountConfigurations(
    args: ListTargetAccountConfigurationsCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListTargetAccountConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTargetResourceTypesCommand}
   */
  listTargetResourceTypes(): Promise<ListTargetResourceTypesCommandOutput>;
  listTargetResourceTypes(
    args: ListTargetResourceTypesCommandInput,
    options?: FisRequestOptions
  ): Promise<ListTargetResourceTypesCommandOutput>;
  listTargetResourceTypes(
    args: ListTargetResourceTypesCommandInput,
    cb: (err: any, data?: ListTargetResourceTypesCommandOutput) => void
  ): void;
  listTargetResourceTypes(
    args: ListTargetResourceTypesCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: ListTargetResourceTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartExperimentCommand}
   */
  startExperiment(
    args: StartExperimentCommandInput,
    options?: FisRequestOptions
  ): Promise<StartExperimentCommandOutput>;
  startExperiment(
    args: StartExperimentCommandInput,
    cb: (err: any, data?: StartExperimentCommandOutput) => void
  ): void;
  startExperiment(
    args: StartExperimentCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: StartExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link StopExperimentCommand}
   */
  stopExperiment(
    args: StopExperimentCommandInput,
    options?: FisRequestOptions
  ): Promise<StopExperimentCommandOutput>;
  stopExperiment(
    args: StopExperimentCommandInput,
    cb: (err: any, data?: StopExperimentCommandOutput) => void
  ): void;
  stopExperiment(
    args: StopExperimentCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: StopExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: FisRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: FisRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateExperimentTemplateCommand}
   */
  updateExperimentTemplate(
    args: UpdateExperimentTemplateCommandInput,
    options?: FisRequestOptions
  ): Promise<UpdateExperimentTemplateCommandOutput>;
  updateExperimentTemplate(
    args: UpdateExperimentTemplateCommandInput,
    cb: (err: any, data?: UpdateExperimentTemplateCommandOutput) => void
  ): void;
  updateExperimentTemplate(
    args: UpdateExperimentTemplateCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: UpdateExperimentTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSafetyLeverStateCommand}
   */
  updateSafetyLeverState(
    args: UpdateSafetyLeverStateCommandInput,
    options?: FisRequestOptions
  ): Promise<UpdateSafetyLeverStateCommandOutput>;
  updateSafetyLeverState(
    args: UpdateSafetyLeverStateCommandInput,
    cb: (err: any, data?: UpdateSafetyLeverStateCommandOutput) => void
  ): void;
  updateSafetyLeverState(
    args: UpdateSafetyLeverStateCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: UpdateSafetyLeverStateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTargetAccountConfigurationCommand}
   */
  updateTargetAccountConfiguration(
    args: UpdateTargetAccountConfigurationCommandInput,
    options?: FisRequestOptions
  ): Promise<UpdateTargetAccountConfigurationCommandOutput>;
  updateTargetAccountConfiguration(
    args: UpdateTargetAccountConfigurationCommandInput,
    cb: (err: any, data?: UpdateTargetAccountConfigurationCommandOutput) => void
  ): void;
  updateTargetAccountConfiguration(
    args: UpdateTargetAccountConfigurationCommandInput,
    options: FisRequestOptions,
    cb: (err: any, data?: UpdateTargetAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListActionsCommandOutput}.
   */
  paginateListActions(
    args?: ListActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListActionsCommandOutput, NonNullable<ListActionsCommandOutput["actions"]>[number]>;

  /**
   * @see {@link ListExperimentResolvedTargetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExperimentResolvedTargetsCommandOutput}.
   */
  paginateListExperimentResolvedTargets(
    args: ListExperimentResolvedTargetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExperimentResolvedTargetsCommandOutput, NonNullable<ListExperimentResolvedTargetsCommandOutput["resolvedTargets"]>[number]>;

  /**
   * @see {@link ListExperimentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExperimentsCommandOutput}.
   */
  paginateListExperiments(
    args?: ListExperimentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExperimentsCommandOutput, NonNullable<ListExperimentsCommandOutput["experiments"]>[number]>;

  /**
   * @see {@link ListExperimentTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExperimentTemplatesCommandOutput}.
   */
  paginateListExperimentTemplates(
    args?: ListExperimentTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExperimentTemplatesCommandOutput, NonNullable<ListExperimentTemplatesCommandOutput["experimentTemplates"]>[number]>;

  /**
   * @see {@link ListTargetAccountConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTargetAccountConfigurationsCommandOutput}.
   */
  paginateListTargetAccountConfigurations(
    args: ListTargetAccountConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTargetAccountConfigurationsCommandOutput, NonNullable<ListTargetAccountConfigurationsCommandOutput["targetAccountConfigurations"]>[number]>;

  /**
   * @see {@link ListTargetResourceTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTargetResourceTypesCommandOutput}.
   */
  paginateListTargetResourceTypes(
    args?: ListTargetResourceTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTargetResourceTypesCommandOutput, NonNullable<ListTargetResourceTypesCommandOutput["targetResourceTypes"]>[number]>;
}

/**
 * Amazon Web Services Fault Injection Service is a managed service that enables you to perform fault injection experiments on your Amazon
 * Web Services workloads. For more information, see the [Fault Injection Service User
 * Guide](https://docs.aws.amazon.com/fis/latest/userguide/).
 *
 * @public
 */
export class Fis extends FisClient implements Fis {}
createAggregatedClient(commands, Fis, { paginators });
