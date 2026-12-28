// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AssociateCreatedArtifactCommandInput,
  type AssociateCreatedArtifactCommandOutput,
  AssociateCreatedArtifactCommand,
} from "./commands/AssociateCreatedArtifactCommand";
import {
  type AssociateDiscoveredResourceCommandInput,
  type AssociateDiscoveredResourceCommandOutput,
  AssociateDiscoveredResourceCommand,
} from "./commands/AssociateDiscoveredResourceCommand";
import {
  type AssociateSourceResourceCommandInput,
  type AssociateSourceResourceCommandOutput,
  AssociateSourceResourceCommand,
} from "./commands/AssociateSourceResourceCommand";
import {
  type CreateProgressUpdateStreamCommandInput,
  type CreateProgressUpdateStreamCommandOutput,
  CreateProgressUpdateStreamCommand,
} from "./commands/CreateProgressUpdateStreamCommand";
import {
  type DeleteProgressUpdateStreamCommandInput,
  type DeleteProgressUpdateStreamCommandOutput,
  DeleteProgressUpdateStreamCommand,
} from "./commands/DeleteProgressUpdateStreamCommand";
import {
  type DescribeApplicationStateCommandInput,
  type DescribeApplicationStateCommandOutput,
  DescribeApplicationStateCommand,
} from "./commands/DescribeApplicationStateCommand";
import {
  type DescribeMigrationTaskCommandInput,
  type DescribeMigrationTaskCommandOutput,
  DescribeMigrationTaskCommand,
} from "./commands/DescribeMigrationTaskCommand";
import {
  type DisassociateCreatedArtifactCommandInput,
  type DisassociateCreatedArtifactCommandOutput,
  DisassociateCreatedArtifactCommand,
} from "./commands/DisassociateCreatedArtifactCommand";
import {
  type DisassociateDiscoveredResourceCommandInput,
  type DisassociateDiscoveredResourceCommandOutput,
  DisassociateDiscoveredResourceCommand,
} from "./commands/DisassociateDiscoveredResourceCommand";
import {
  type DisassociateSourceResourceCommandInput,
  type DisassociateSourceResourceCommandOutput,
  DisassociateSourceResourceCommand,
} from "./commands/DisassociateSourceResourceCommand";
import {
  type ImportMigrationTaskCommandInput,
  type ImportMigrationTaskCommandOutput,
  ImportMigrationTaskCommand,
} from "./commands/ImportMigrationTaskCommand";
import {
  type ListApplicationStatesCommandInput,
  type ListApplicationStatesCommandOutput,
  ListApplicationStatesCommand,
} from "./commands/ListApplicationStatesCommand";
import {
  type ListCreatedArtifactsCommandInput,
  type ListCreatedArtifactsCommandOutput,
  ListCreatedArtifactsCommand,
} from "./commands/ListCreatedArtifactsCommand";
import {
  type ListDiscoveredResourcesCommandInput,
  type ListDiscoveredResourcesCommandOutput,
  ListDiscoveredResourcesCommand,
} from "./commands/ListDiscoveredResourcesCommand";
import {
  type ListMigrationTasksCommandInput,
  type ListMigrationTasksCommandOutput,
  ListMigrationTasksCommand,
} from "./commands/ListMigrationTasksCommand";
import {
  type ListMigrationTaskUpdatesCommandInput,
  type ListMigrationTaskUpdatesCommandOutput,
  ListMigrationTaskUpdatesCommand,
} from "./commands/ListMigrationTaskUpdatesCommand";
import {
  type ListProgressUpdateStreamsCommandInput,
  type ListProgressUpdateStreamsCommandOutput,
  ListProgressUpdateStreamsCommand,
} from "./commands/ListProgressUpdateStreamsCommand";
import {
  type ListSourceResourcesCommandInput,
  type ListSourceResourcesCommandOutput,
  ListSourceResourcesCommand,
} from "./commands/ListSourceResourcesCommand";
import {
  type NotifyApplicationStateCommandInput,
  type NotifyApplicationStateCommandOutput,
  NotifyApplicationStateCommand,
} from "./commands/NotifyApplicationStateCommand";
import {
  type NotifyMigrationTaskStateCommandInput,
  type NotifyMigrationTaskStateCommandOutput,
  NotifyMigrationTaskStateCommand,
} from "./commands/NotifyMigrationTaskStateCommand";
import {
  type PutResourceAttributesCommandInput,
  type PutResourceAttributesCommandOutput,
  PutResourceAttributesCommand,
} from "./commands/PutResourceAttributesCommand";
import { MigrationHubClient } from "./MigrationHubClient";
import { paginateListApplicationStates } from "./pagination/ListApplicationStatesPaginator";
import { paginateListCreatedArtifacts } from "./pagination/ListCreatedArtifactsPaginator";
import { paginateListDiscoveredResources } from "./pagination/ListDiscoveredResourcesPaginator";
import { paginateListMigrationTasks } from "./pagination/ListMigrationTasksPaginator";
import { paginateListMigrationTaskUpdates } from "./pagination/ListMigrationTaskUpdatesPaginator";
import { paginateListProgressUpdateStreams } from "./pagination/ListProgressUpdateStreamsPaginator";
import { paginateListSourceResources } from "./pagination/ListSourceResourcesPaginator";

const commands = {
  AssociateCreatedArtifactCommand,
  AssociateDiscoveredResourceCommand,
  AssociateSourceResourceCommand,
  CreateProgressUpdateStreamCommand,
  DeleteProgressUpdateStreamCommand,
  DescribeApplicationStateCommand,
  DescribeMigrationTaskCommand,
  DisassociateCreatedArtifactCommand,
  DisassociateDiscoveredResourceCommand,
  DisassociateSourceResourceCommand,
  ImportMigrationTaskCommand,
  ListApplicationStatesCommand,
  ListCreatedArtifactsCommand,
  ListDiscoveredResourcesCommand,
  ListMigrationTasksCommand,
  ListMigrationTaskUpdatesCommand,
  ListProgressUpdateStreamsCommand,
  ListSourceResourcesCommand,
  NotifyApplicationStateCommand,
  NotifyMigrationTaskStateCommand,
  PutResourceAttributesCommand,
};
const paginators = {
  paginateListApplicationStates,
  paginateListCreatedArtifacts,
  paginateListDiscoveredResources,
  paginateListMigrationTasks,
  paginateListMigrationTaskUpdates,
  paginateListProgressUpdateStreams,
  paginateListSourceResources,
};

/**
 * @public
 */
export interface MigrationHubRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface MigrationHub {
  /**
   * @see {@link AssociateCreatedArtifactCommand}
   */
  associateCreatedArtifact(
    args: AssociateCreatedArtifactCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<AssociateCreatedArtifactCommandOutput>;
  associateCreatedArtifact(
    args: AssociateCreatedArtifactCommandInput,
    cb: (err: any, data?: AssociateCreatedArtifactCommandOutput) => void
  ): void;
  associateCreatedArtifact(
    args: AssociateCreatedArtifactCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: AssociateCreatedArtifactCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateDiscoveredResourceCommand}
   */
  associateDiscoveredResource(
    args: AssociateDiscoveredResourceCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<AssociateDiscoveredResourceCommandOutput>;
  associateDiscoveredResource(
    args: AssociateDiscoveredResourceCommandInput,
    cb: (err: any, data?: AssociateDiscoveredResourceCommandOutput) => void
  ): void;
  associateDiscoveredResource(
    args: AssociateDiscoveredResourceCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: AssociateDiscoveredResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateSourceResourceCommand}
   */
  associateSourceResource(
    args: AssociateSourceResourceCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<AssociateSourceResourceCommandOutput>;
  associateSourceResource(
    args: AssociateSourceResourceCommandInput,
    cb: (err: any, data?: AssociateSourceResourceCommandOutput) => void
  ): void;
  associateSourceResource(
    args: AssociateSourceResourceCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: AssociateSourceResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProgressUpdateStreamCommand}
   */
  createProgressUpdateStream(
    args: CreateProgressUpdateStreamCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<CreateProgressUpdateStreamCommandOutput>;
  createProgressUpdateStream(
    args: CreateProgressUpdateStreamCommandInput,
    cb: (err: any, data?: CreateProgressUpdateStreamCommandOutput) => void
  ): void;
  createProgressUpdateStream(
    args: CreateProgressUpdateStreamCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: CreateProgressUpdateStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProgressUpdateStreamCommand}
   */
  deleteProgressUpdateStream(
    args: DeleteProgressUpdateStreamCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<DeleteProgressUpdateStreamCommandOutput>;
  deleteProgressUpdateStream(
    args: DeleteProgressUpdateStreamCommandInput,
    cb: (err: any, data?: DeleteProgressUpdateStreamCommandOutput) => void
  ): void;
  deleteProgressUpdateStream(
    args: DeleteProgressUpdateStreamCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: DeleteProgressUpdateStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationStateCommand}
   */
  describeApplicationState(
    args: DescribeApplicationStateCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<DescribeApplicationStateCommandOutput>;
  describeApplicationState(
    args: DescribeApplicationStateCommandInput,
    cb: (err: any, data?: DescribeApplicationStateCommandOutput) => void
  ): void;
  describeApplicationState(
    args: DescribeApplicationStateCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: DescribeApplicationStateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMigrationTaskCommand}
   */
  describeMigrationTask(
    args: DescribeMigrationTaskCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<DescribeMigrationTaskCommandOutput>;
  describeMigrationTask(
    args: DescribeMigrationTaskCommandInput,
    cb: (err: any, data?: DescribeMigrationTaskCommandOutput) => void
  ): void;
  describeMigrationTask(
    args: DescribeMigrationTaskCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: DescribeMigrationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCreatedArtifactCommand}
   */
  disassociateCreatedArtifact(
    args: DisassociateCreatedArtifactCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<DisassociateCreatedArtifactCommandOutput>;
  disassociateCreatedArtifact(
    args: DisassociateCreatedArtifactCommandInput,
    cb: (err: any, data?: DisassociateCreatedArtifactCommandOutput) => void
  ): void;
  disassociateCreatedArtifact(
    args: DisassociateCreatedArtifactCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: DisassociateCreatedArtifactCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateDiscoveredResourceCommand}
   */
  disassociateDiscoveredResource(
    args: DisassociateDiscoveredResourceCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<DisassociateDiscoveredResourceCommandOutput>;
  disassociateDiscoveredResource(
    args: DisassociateDiscoveredResourceCommandInput,
    cb: (err: any, data?: DisassociateDiscoveredResourceCommandOutput) => void
  ): void;
  disassociateDiscoveredResource(
    args: DisassociateDiscoveredResourceCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: DisassociateDiscoveredResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateSourceResourceCommand}
   */
  disassociateSourceResource(
    args: DisassociateSourceResourceCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<DisassociateSourceResourceCommandOutput>;
  disassociateSourceResource(
    args: DisassociateSourceResourceCommandInput,
    cb: (err: any, data?: DisassociateSourceResourceCommandOutput) => void
  ): void;
  disassociateSourceResource(
    args: DisassociateSourceResourceCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: DisassociateSourceResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportMigrationTaskCommand}
   */
  importMigrationTask(
    args: ImportMigrationTaskCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ImportMigrationTaskCommandOutput>;
  importMigrationTask(
    args: ImportMigrationTaskCommandInput,
    cb: (err: any, data?: ImportMigrationTaskCommandOutput) => void
  ): void;
  importMigrationTask(
    args: ImportMigrationTaskCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ImportMigrationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationStatesCommand}
   */
  listApplicationStates(): Promise<ListApplicationStatesCommandOutput>;
  listApplicationStates(
    args: ListApplicationStatesCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ListApplicationStatesCommandOutput>;
  listApplicationStates(
    args: ListApplicationStatesCommandInput,
    cb: (err: any, data?: ListApplicationStatesCommandOutput) => void
  ): void;
  listApplicationStates(
    args: ListApplicationStatesCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ListApplicationStatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCreatedArtifactsCommand}
   */
  listCreatedArtifacts(
    args: ListCreatedArtifactsCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ListCreatedArtifactsCommandOutput>;
  listCreatedArtifacts(
    args: ListCreatedArtifactsCommandInput,
    cb: (err: any, data?: ListCreatedArtifactsCommandOutput) => void
  ): void;
  listCreatedArtifacts(
    args: ListCreatedArtifactsCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ListCreatedArtifactsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDiscoveredResourcesCommand}
   */
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ListDiscoveredResourcesCommandOutput>;
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    cb: (err: any, data?: ListDiscoveredResourcesCommandOutput) => void
  ): void;
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ListDiscoveredResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMigrationTasksCommand}
   */
  listMigrationTasks(): Promise<ListMigrationTasksCommandOutput>;
  listMigrationTasks(
    args: ListMigrationTasksCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ListMigrationTasksCommandOutput>;
  listMigrationTasks(
    args: ListMigrationTasksCommandInput,
    cb: (err: any, data?: ListMigrationTasksCommandOutput) => void
  ): void;
  listMigrationTasks(
    args: ListMigrationTasksCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ListMigrationTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMigrationTaskUpdatesCommand}
   */
  listMigrationTaskUpdates(
    args: ListMigrationTaskUpdatesCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ListMigrationTaskUpdatesCommandOutput>;
  listMigrationTaskUpdates(
    args: ListMigrationTaskUpdatesCommandInput,
    cb: (err: any, data?: ListMigrationTaskUpdatesCommandOutput) => void
  ): void;
  listMigrationTaskUpdates(
    args: ListMigrationTaskUpdatesCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ListMigrationTaskUpdatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProgressUpdateStreamsCommand}
   */
  listProgressUpdateStreams(): Promise<ListProgressUpdateStreamsCommandOutput>;
  listProgressUpdateStreams(
    args: ListProgressUpdateStreamsCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ListProgressUpdateStreamsCommandOutput>;
  listProgressUpdateStreams(
    args: ListProgressUpdateStreamsCommandInput,
    cb: (err: any, data?: ListProgressUpdateStreamsCommandOutput) => void
  ): void;
  listProgressUpdateStreams(
    args: ListProgressUpdateStreamsCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ListProgressUpdateStreamsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSourceResourcesCommand}
   */
  listSourceResources(
    args: ListSourceResourcesCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<ListSourceResourcesCommandOutput>;
  listSourceResources(
    args: ListSourceResourcesCommandInput,
    cb: (err: any, data?: ListSourceResourcesCommandOutput) => void
  ): void;
  listSourceResources(
    args: ListSourceResourcesCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: ListSourceResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link NotifyApplicationStateCommand}
   */
  notifyApplicationState(
    args: NotifyApplicationStateCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<NotifyApplicationStateCommandOutput>;
  notifyApplicationState(
    args: NotifyApplicationStateCommandInput,
    cb: (err: any, data?: NotifyApplicationStateCommandOutput) => void
  ): void;
  notifyApplicationState(
    args: NotifyApplicationStateCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: NotifyApplicationStateCommandOutput) => void
  ): void;

  /**
   * @see {@link NotifyMigrationTaskStateCommand}
   */
  notifyMigrationTaskState(
    args: NotifyMigrationTaskStateCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<NotifyMigrationTaskStateCommandOutput>;
  notifyMigrationTaskState(
    args: NotifyMigrationTaskStateCommandInput,
    cb: (err: any, data?: NotifyMigrationTaskStateCommandOutput) => void
  ): void;
  notifyMigrationTaskState(
    args: NotifyMigrationTaskStateCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: NotifyMigrationTaskStateCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourceAttributesCommand}
   */
  putResourceAttributes(
    args: PutResourceAttributesCommandInput,
    options?: MigrationHubRequestOptions
  ): Promise<PutResourceAttributesCommandOutput>;
  putResourceAttributes(
    args: PutResourceAttributesCommandInput,
    cb: (err: any, data?: PutResourceAttributesCommandOutput) => void
  ): void;
  putResourceAttributes(
    args: PutResourceAttributesCommandInput,
    options: MigrationHubRequestOptions,
    cb: (err: any, data?: PutResourceAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationStatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApplicationStatesCommandOutput}.
   */
  paginateListApplicationStates(
    args?: ListApplicationStatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApplicationStatesCommandOutput, NonNullable<ListApplicationStatesCommandOutput["ApplicationStateList"]>[number]>;

  /**
   * @see {@link ListCreatedArtifactsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCreatedArtifactsCommandOutput}.
   */
  paginateListCreatedArtifacts(
    args: ListCreatedArtifactsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCreatedArtifactsCommandOutput, NonNullable<ListCreatedArtifactsCommandOutput["CreatedArtifactList"]>[number]>;

  /**
   * @see {@link ListDiscoveredResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDiscoveredResourcesCommandOutput}.
   */
  paginateListDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDiscoveredResourcesCommandOutput, NonNullable<ListDiscoveredResourcesCommandOutput["DiscoveredResourceList"]>[number]>;

  /**
   * @see {@link ListMigrationTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMigrationTasksCommandOutput}.
   */
  paginateListMigrationTasks(
    args?: ListMigrationTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMigrationTasksCommandOutput, NonNullable<ListMigrationTasksCommandOutput["MigrationTaskSummaryList"]>[number]>;

  /**
   * @see {@link ListMigrationTaskUpdatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMigrationTaskUpdatesCommandOutput}.
   */
  paginateListMigrationTaskUpdates(
    args: ListMigrationTaskUpdatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMigrationTaskUpdatesCommandOutput, NonNullable<ListMigrationTaskUpdatesCommandOutput["MigrationTaskUpdateList"]>[number]>;

  /**
   * @see {@link ListProgressUpdateStreamsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProgressUpdateStreamsCommandOutput}.
   */
  paginateListProgressUpdateStreams(
    args?: ListProgressUpdateStreamsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProgressUpdateStreamsCommandOutput, NonNullable<ListProgressUpdateStreamsCommandOutput["ProgressUpdateStreamSummaryList"]>[number]>;

  /**
   * @see {@link ListSourceResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSourceResourcesCommandOutput}.
   */
  paginateListSourceResources(
    args: ListSourceResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSourceResourcesCommandOutput, NonNullable<ListSourceResourcesCommandOutput["SourceResourceList"]>[number]>;
}

/**
 * The AWS Migration Hub API methods help to obtain server and application migration status and integrate your resource-specific migration
 * tool by providing a programmatic interface to Migration Hub.
 *
 * Remember that you must set your AWS Migration Hub home region before you call any of these APIs, or a `HomeRegionNotSetException` error
 * will be returned. Also, you must make the API calls while in your home region.
 *
 * @public
 */
export class MigrationHub extends MigrationHubClient implements MigrationHub {}
createAggregatedClient(commands, MigrationHub, { paginators });
