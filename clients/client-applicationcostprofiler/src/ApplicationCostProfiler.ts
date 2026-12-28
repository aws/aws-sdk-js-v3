// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { ApplicationCostProfilerClient } from "./ApplicationCostProfilerClient";
import {
  type DeleteReportDefinitionCommandInput,
  type DeleteReportDefinitionCommandOutput,
  DeleteReportDefinitionCommand,
} from "./commands/DeleteReportDefinitionCommand";
import {
  type GetReportDefinitionCommandInput,
  type GetReportDefinitionCommandOutput,
  GetReportDefinitionCommand,
} from "./commands/GetReportDefinitionCommand";
import {
  type ImportApplicationUsageCommandInput,
  type ImportApplicationUsageCommandOutput,
  ImportApplicationUsageCommand,
} from "./commands/ImportApplicationUsageCommand";
import {
  type ListReportDefinitionsCommandInput,
  type ListReportDefinitionsCommandOutput,
  ListReportDefinitionsCommand,
} from "./commands/ListReportDefinitionsCommand";
import {
  type PutReportDefinitionCommandInput,
  type PutReportDefinitionCommandOutput,
  PutReportDefinitionCommand,
} from "./commands/PutReportDefinitionCommand";
import {
  type UpdateReportDefinitionCommandInput,
  type UpdateReportDefinitionCommandOutput,
  UpdateReportDefinitionCommand,
} from "./commands/UpdateReportDefinitionCommand";
import { paginateListReportDefinitions } from "./pagination/ListReportDefinitionsPaginator";

const commands = {
  DeleteReportDefinitionCommand,
  GetReportDefinitionCommand,
  ImportApplicationUsageCommand,
  ListReportDefinitionsCommand,
  PutReportDefinitionCommand,
  UpdateReportDefinitionCommand,
};
const paginators = {
  paginateListReportDefinitions,
};

/**
 * @public
 */
export interface ApplicationCostProfilerRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ApplicationCostProfiler {
  /**
   * @see {@link DeleteReportDefinitionCommand}
   */
  deleteReportDefinition(
    args: DeleteReportDefinitionCommandInput,
    options?: ApplicationCostProfilerRequestOptions
  ): Promise<DeleteReportDefinitionCommandOutput>;
  deleteReportDefinition(
    args: DeleteReportDefinitionCommandInput,
    cb: (err: any, data?: DeleteReportDefinitionCommandOutput) => void
  ): void;
  deleteReportDefinition(
    args: DeleteReportDefinitionCommandInput,
    options: ApplicationCostProfilerRequestOptions,
    cb: (err: any, data?: DeleteReportDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReportDefinitionCommand}
   */
  getReportDefinition(
    args: GetReportDefinitionCommandInput,
    options?: ApplicationCostProfilerRequestOptions
  ): Promise<GetReportDefinitionCommandOutput>;
  getReportDefinition(
    args: GetReportDefinitionCommandInput,
    cb: (err: any, data?: GetReportDefinitionCommandOutput) => void
  ): void;
  getReportDefinition(
    args: GetReportDefinitionCommandInput,
    options: ApplicationCostProfilerRequestOptions,
    cb: (err: any, data?: GetReportDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportApplicationUsageCommand}
   */
  importApplicationUsage(
    args: ImportApplicationUsageCommandInput,
    options?: ApplicationCostProfilerRequestOptions
  ): Promise<ImportApplicationUsageCommandOutput>;
  importApplicationUsage(
    args: ImportApplicationUsageCommandInput,
    cb: (err: any, data?: ImportApplicationUsageCommandOutput) => void
  ): void;
  importApplicationUsage(
    args: ImportApplicationUsageCommandInput,
    options: ApplicationCostProfilerRequestOptions,
    cb: (err: any, data?: ImportApplicationUsageCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReportDefinitionsCommand}
   */
  listReportDefinitions(): Promise<ListReportDefinitionsCommandOutput>;
  listReportDefinitions(
    args: ListReportDefinitionsCommandInput,
    options?: ApplicationCostProfilerRequestOptions
  ): Promise<ListReportDefinitionsCommandOutput>;
  listReportDefinitions(
    args: ListReportDefinitionsCommandInput,
    cb: (err: any, data?: ListReportDefinitionsCommandOutput) => void
  ): void;
  listReportDefinitions(
    args: ListReportDefinitionsCommandInput,
    options: ApplicationCostProfilerRequestOptions,
    cb: (err: any, data?: ListReportDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutReportDefinitionCommand}
   */
  putReportDefinition(
    args: PutReportDefinitionCommandInput,
    options?: ApplicationCostProfilerRequestOptions
  ): Promise<PutReportDefinitionCommandOutput>;
  putReportDefinition(
    args: PutReportDefinitionCommandInput,
    cb: (err: any, data?: PutReportDefinitionCommandOutput) => void
  ): void;
  putReportDefinition(
    args: PutReportDefinitionCommandInput,
    options: ApplicationCostProfilerRequestOptions,
    cb: (err: any, data?: PutReportDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateReportDefinitionCommand}
   */
  updateReportDefinition(
    args: UpdateReportDefinitionCommandInput,
    options?: ApplicationCostProfilerRequestOptions
  ): Promise<UpdateReportDefinitionCommandOutput>;
  updateReportDefinition(
    args: UpdateReportDefinitionCommandInput,
    cb: (err: any, data?: UpdateReportDefinitionCommandOutput) => void
  ): void;
  updateReportDefinition(
    args: UpdateReportDefinitionCommandInput,
    options: ApplicationCostProfilerRequestOptions,
    cb: (err: any, data?: UpdateReportDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReportDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReportDefinitionsCommandOutput}.
   */
  paginateListReportDefinitions(
    args?: ListReportDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReportDefinitionsCommandOutput, NonNullable<ListReportDefinitionsCommandOutput["reportDefinitions"]>[number]>;
}

/**
 * This reference provides descriptions of the AWS Application Cost Profiler API.
 *
 * The AWS Application Cost Profiler API provides programmatic access to view, create, update, and delete application cost report
 * definitions, as well as to import your usage data into the Application Cost Profiler service.
 *
 * For more information about using this service, see the [AWS Application Cost Profiler User
 * Guide](https://docs.aws.amazon.com/application-cost-profiler/latest/userguide/introduction.html).
 *
 * @public
 */
export class ApplicationCostProfiler extends ApplicationCostProfilerClient implements ApplicationCostProfiler {}
createAggregatedClient(commands, ApplicationCostProfiler, { paginators });
