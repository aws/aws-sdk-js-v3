// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AddApplicationCloudWatchLoggingOptionCommandInput,
  type AddApplicationCloudWatchLoggingOptionCommandOutput,
  AddApplicationCloudWatchLoggingOptionCommand,
} from "./commands/AddApplicationCloudWatchLoggingOptionCommand";
import {
  type AddApplicationInputCommandInput,
  type AddApplicationInputCommandOutput,
  AddApplicationInputCommand,
} from "./commands/AddApplicationInputCommand";
import {
  type AddApplicationInputProcessingConfigurationCommandInput,
  type AddApplicationInputProcessingConfigurationCommandOutput,
  AddApplicationInputProcessingConfigurationCommand,
} from "./commands/AddApplicationInputProcessingConfigurationCommand";
import {
  type AddApplicationOutputCommandInput,
  type AddApplicationOutputCommandOutput,
  AddApplicationOutputCommand,
} from "./commands/AddApplicationOutputCommand";
import {
  type AddApplicationReferenceDataSourceCommandInput,
  type AddApplicationReferenceDataSourceCommandOutput,
  AddApplicationReferenceDataSourceCommand,
} from "./commands/AddApplicationReferenceDataSourceCommand";
import {
  type AddApplicationVpcConfigurationCommandInput,
  type AddApplicationVpcConfigurationCommandOutput,
  AddApplicationVpcConfigurationCommand,
} from "./commands/AddApplicationVpcConfigurationCommand";
import {
  type CreateApplicationCommandInput,
  type CreateApplicationCommandOutput,
  CreateApplicationCommand,
} from "./commands/CreateApplicationCommand";
import {
  type CreateApplicationPresignedUrlCommandInput,
  type CreateApplicationPresignedUrlCommandOutput,
  CreateApplicationPresignedUrlCommand,
} from "./commands/CreateApplicationPresignedUrlCommand";
import {
  type CreateApplicationSnapshotCommandInput,
  type CreateApplicationSnapshotCommandOutput,
  CreateApplicationSnapshotCommand,
} from "./commands/CreateApplicationSnapshotCommand";
import {
  type CreateSnapshotCommandInput,
  type CreateSnapshotCommandOutput,
  CreateSnapshotCommand,
} from "./commands/CreateSnapshotCommand";
import {
  type DeleteApplicationCloudWatchLoggingOptionCommandInput,
  type DeleteApplicationCloudWatchLoggingOptionCommandOutput,
  DeleteApplicationCloudWatchLoggingOptionCommand,
} from "./commands/DeleteApplicationCloudWatchLoggingOptionCommand";
import {
  type DeleteApplicationCommandInput,
  type DeleteApplicationCommandOutput,
  DeleteApplicationCommand,
} from "./commands/DeleteApplicationCommand";
import {
  type DeleteApplicationInputProcessingConfigurationCommandInput,
  type DeleteApplicationInputProcessingConfigurationCommandOutput,
  DeleteApplicationInputProcessingConfigurationCommand,
} from "./commands/DeleteApplicationInputProcessingConfigurationCommand";
import {
  type DeleteApplicationOutputCommandInput,
  type DeleteApplicationOutputCommandOutput,
  DeleteApplicationOutputCommand,
} from "./commands/DeleteApplicationOutputCommand";
import {
  type DeleteApplicationReferenceDataSourceCommandInput,
  type DeleteApplicationReferenceDataSourceCommandOutput,
  DeleteApplicationReferenceDataSourceCommand,
} from "./commands/DeleteApplicationReferenceDataSourceCommand";
import {
  type DeleteApplicationSnapshotCommandInput,
  type DeleteApplicationSnapshotCommandOutput,
  DeleteApplicationSnapshotCommand,
} from "./commands/DeleteApplicationSnapshotCommand";
import {
  type DeleteApplicationVpcConfigurationCommandInput,
  type DeleteApplicationVpcConfigurationCommandOutput,
  DeleteApplicationVpcConfigurationCommand,
} from "./commands/DeleteApplicationVpcConfigurationCommand";
import {
  type DeleteSnapshotCommandInput,
  type DeleteSnapshotCommandOutput,
  DeleteSnapshotCommand,
} from "./commands/DeleteSnapshotCommand";
import {
  type DescribeApplicationCommandInput,
  type DescribeApplicationCommandOutput,
  DescribeApplicationCommand,
} from "./commands/DescribeApplicationCommand";
import {
  type DescribeApplicationOperationCommandInput,
  type DescribeApplicationOperationCommandOutput,
  DescribeApplicationOperationCommand,
} from "./commands/DescribeApplicationOperationCommand";
import {
  type DescribeApplicationSnapshotCommandInput,
  type DescribeApplicationSnapshotCommandOutput,
  DescribeApplicationSnapshotCommand,
} from "./commands/DescribeApplicationSnapshotCommand";
import {
  type DescribeApplicationVersionCommandInput,
  type DescribeApplicationVersionCommandOutput,
  DescribeApplicationVersionCommand,
} from "./commands/DescribeApplicationVersionCommand";
import {
  type DescribeSnapshotCommandInput,
  type DescribeSnapshotCommandOutput,
  DescribeSnapshotCommand,
} from "./commands/DescribeSnapshotCommand";
import {
  type DescribeSnapshotOperationCommandInput,
  type DescribeSnapshotOperationCommandOutput,
  DescribeSnapshotOperationCommand,
} from "./commands/DescribeSnapshotOperationCommand";
import {
  type DiscoverInputSchemaCommandInput,
  type DiscoverInputSchemaCommandOutput,
  DiscoverInputSchemaCommand,
} from "./commands/DiscoverInputSchemaCommand";
import {
  type ExportSnapshotCommandInput,
  type ExportSnapshotCommandOutput,
  ExportSnapshotCommand,
} from "./commands/ExportSnapshotCommand";
import {
  type ImportSnapshotCommandInput,
  type ImportSnapshotCommandOutput,
  ImportSnapshotCommand,
} from "./commands/ImportSnapshotCommand";
import {
  type ListApplicationOperationsCommandInput,
  type ListApplicationOperationsCommandOutput,
  ListApplicationOperationsCommand,
} from "./commands/ListApplicationOperationsCommand";
import {
  type ListApplicationsCommandInput,
  type ListApplicationsCommandOutput,
  ListApplicationsCommand,
} from "./commands/ListApplicationsCommand";
import {
  type ListApplicationSnapshotsCommandInput,
  type ListApplicationSnapshotsCommandOutput,
  ListApplicationSnapshotsCommand,
} from "./commands/ListApplicationSnapshotsCommand";
import {
  type ListApplicationVersionsCommandInput,
  type ListApplicationVersionsCommandOutput,
  ListApplicationVersionsCommand,
} from "./commands/ListApplicationVersionsCommand";
import {
  type ListSnapshotOperationsCommandInput,
  type ListSnapshotOperationsCommandOutput,
  ListSnapshotOperationsCommand,
} from "./commands/ListSnapshotOperationsCommand";
import {
  type ListSnapshotsCommandInput,
  type ListSnapshotsCommandOutput,
  ListSnapshotsCommand,
} from "./commands/ListSnapshotsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RollbackApplicationCommandInput,
  type RollbackApplicationCommandOutput,
  RollbackApplicationCommand,
} from "./commands/RollbackApplicationCommand";
import {
  type StartApplicationCommandInput,
  type StartApplicationCommandOutput,
  StartApplicationCommand,
} from "./commands/StartApplicationCommand";
import {
  type StopApplicationCommandInput,
  type StopApplicationCommandOutput,
  StopApplicationCommand,
} from "./commands/StopApplicationCommand";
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
  type UpdateApplicationCommandInput,
  type UpdateApplicationCommandOutput,
  UpdateApplicationCommand,
} from "./commands/UpdateApplicationCommand";
import {
  type UpdateApplicationMaintenanceConfigurationCommandInput,
  type UpdateApplicationMaintenanceConfigurationCommandOutput,
  UpdateApplicationMaintenanceConfigurationCommand,
} from "./commands/UpdateApplicationMaintenanceConfigurationCommand";
import { KinesisAnalyticsV2Client } from "./KinesisAnalyticsV2Client";
import { paginateListApplicationOperations } from "./pagination/ListApplicationOperationsPaginator";
import { paginateListApplicationSnapshots } from "./pagination/ListApplicationSnapshotsPaginator";
import { paginateListApplications } from "./pagination/ListApplicationsPaginator";
import { paginateListApplicationVersions } from "./pagination/ListApplicationVersionsPaginator";
import { paginateListSnapshotOperations } from "./pagination/ListSnapshotOperationsPaginator";
import { paginateListSnapshots } from "./pagination/ListSnapshotsPaginator";

const commands = {
  AddApplicationCloudWatchLoggingOptionCommand,
  AddApplicationInputCommand,
  AddApplicationInputProcessingConfigurationCommand,
  AddApplicationOutputCommand,
  AddApplicationReferenceDataSourceCommand,
  AddApplicationVpcConfigurationCommand,
  CreateApplicationCommand,
  CreateApplicationPresignedUrlCommand,
  CreateApplicationSnapshotCommand,
  CreateSnapshotCommand,
  DeleteApplicationCommand,
  DeleteApplicationCloudWatchLoggingOptionCommand,
  DeleteApplicationInputProcessingConfigurationCommand,
  DeleteApplicationOutputCommand,
  DeleteApplicationReferenceDataSourceCommand,
  DeleteApplicationSnapshotCommand,
  DeleteApplicationVpcConfigurationCommand,
  DeleteSnapshotCommand,
  DescribeApplicationCommand,
  DescribeApplicationOperationCommand,
  DescribeApplicationSnapshotCommand,
  DescribeApplicationVersionCommand,
  DescribeSnapshotCommand,
  DescribeSnapshotOperationCommand,
  DiscoverInputSchemaCommand,
  ExportSnapshotCommand,
  ImportSnapshotCommand,
  ListApplicationOperationsCommand,
  ListApplicationsCommand,
  ListApplicationSnapshotsCommand,
  ListApplicationVersionsCommand,
  ListSnapshotOperationsCommand,
  ListSnapshotsCommand,
  ListTagsForResourceCommand,
  RollbackApplicationCommand,
  StartApplicationCommand,
  StopApplicationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateApplicationCommand,
  UpdateApplicationMaintenanceConfigurationCommand,
};
const paginators = {
  paginateListApplicationOperations,
  paginateListApplications,
  paginateListApplicationSnapshots,
  paginateListApplicationVersions,
  paginateListSnapshotOperations,
  paginateListSnapshots,
};

/**
 * @public
 */
export interface KinesisAnalyticsV2RequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface KinesisAnalyticsV2 {
  /**
   * @see {@link AddApplicationCloudWatchLoggingOptionCommand}
   */
  addApplicationCloudWatchLoggingOption(
    args: AddApplicationCloudWatchLoggingOptionCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<AddApplicationCloudWatchLoggingOptionCommandOutput>;
  addApplicationCloudWatchLoggingOption(
    args: AddApplicationCloudWatchLoggingOptionCommandInput,
    cb: (err: any, data?: AddApplicationCloudWatchLoggingOptionCommandOutput) => void
  ): void;
  addApplicationCloudWatchLoggingOption(
    args: AddApplicationCloudWatchLoggingOptionCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: AddApplicationCloudWatchLoggingOptionCommandOutput) => void
  ): void;

  /**
   * @see {@link AddApplicationInputCommand}
   */
  addApplicationInput(
    args: AddApplicationInputCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<AddApplicationInputCommandOutput>;
  addApplicationInput(
    args: AddApplicationInputCommandInput,
    cb: (err: any, data?: AddApplicationInputCommandOutput) => void
  ): void;
  addApplicationInput(
    args: AddApplicationInputCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: AddApplicationInputCommandOutput) => void
  ): void;

  /**
   * @see {@link AddApplicationInputProcessingConfigurationCommand}
   */
  addApplicationInputProcessingConfiguration(
    args: AddApplicationInputProcessingConfigurationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<AddApplicationInputProcessingConfigurationCommandOutput>;
  addApplicationInputProcessingConfiguration(
    args: AddApplicationInputProcessingConfigurationCommandInput,
    cb: (err: any, data?: AddApplicationInputProcessingConfigurationCommandOutput) => void
  ): void;
  addApplicationInputProcessingConfiguration(
    args: AddApplicationInputProcessingConfigurationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: AddApplicationInputProcessingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link AddApplicationOutputCommand}
   */
  addApplicationOutput(
    args: AddApplicationOutputCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<AddApplicationOutputCommandOutput>;
  addApplicationOutput(
    args: AddApplicationOutputCommandInput,
    cb: (err: any, data?: AddApplicationOutputCommandOutput) => void
  ): void;
  addApplicationOutput(
    args: AddApplicationOutputCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: AddApplicationOutputCommandOutput) => void
  ): void;

  /**
   * @see {@link AddApplicationReferenceDataSourceCommand}
   */
  addApplicationReferenceDataSource(
    args: AddApplicationReferenceDataSourceCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<AddApplicationReferenceDataSourceCommandOutput>;
  addApplicationReferenceDataSource(
    args: AddApplicationReferenceDataSourceCommandInput,
    cb: (err: any, data?: AddApplicationReferenceDataSourceCommandOutput) => void
  ): void;
  addApplicationReferenceDataSource(
    args: AddApplicationReferenceDataSourceCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: AddApplicationReferenceDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AddApplicationVpcConfigurationCommand}
   */
  addApplicationVpcConfiguration(
    args: AddApplicationVpcConfigurationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<AddApplicationVpcConfigurationCommandOutput>;
  addApplicationVpcConfiguration(
    args: AddApplicationVpcConfigurationCommandInput,
    cb: (err: any, data?: AddApplicationVpcConfigurationCommandOutput) => void
  ): void;
  addApplicationVpcConfiguration(
    args: AddApplicationVpcConfigurationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: AddApplicationVpcConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApplicationCommand}
   */
  createApplication(
    args: CreateApplicationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<CreateApplicationCommandOutput>;
  createApplication(
    args: CreateApplicationCommandInput,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;
  createApplication(
    args: CreateApplicationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApplicationPresignedUrlCommand}
   */
  createApplicationPresignedUrl(
    args: CreateApplicationPresignedUrlCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<CreateApplicationPresignedUrlCommandOutput>;
  createApplicationPresignedUrl(
    args: CreateApplicationPresignedUrlCommandInput,
    cb: (err: any, data?: CreateApplicationPresignedUrlCommandOutput) => void
  ): void;
  createApplicationPresignedUrl(
    args: CreateApplicationPresignedUrlCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: CreateApplicationPresignedUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApplicationSnapshotCommand}
   */
  createApplicationSnapshot(
    args: CreateApplicationSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<CreateApplicationSnapshotCommandOutput>;
  createApplicationSnapshot(
    args: CreateApplicationSnapshotCommandInput,
    cb: (err: any, data?: CreateApplicationSnapshotCommandOutput) => void
  ): void;
  createApplicationSnapshot(
    args: CreateApplicationSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: CreateApplicationSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotCommand}
   */
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<CreateSnapshotCommandOutput>;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationCommand}
   */
  deleteApplication(
    args: DeleteApplicationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteApplicationCommandOutput>;
  deleteApplication(
    args: DeleteApplicationCommandInput,
    cb: (err: any, data?: DeleteApplicationCommandOutput) => void
  ): void;
  deleteApplication(
    args: DeleteApplicationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationCloudWatchLoggingOptionCommand}
   */
  deleteApplicationCloudWatchLoggingOption(
    args: DeleteApplicationCloudWatchLoggingOptionCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteApplicationCloudWatchLoggingOptionCommandOutput>;
  deleteApplicationCloudWatchLoggingOption(
    args: DeleteApplicationCloudWatchLoggingOptionCommandInput,
    cb: (err: any, data?: DeleteApplicationCloudWatchLoggingOptionCommandOutput) => void
  ): void;
  deleteApplicationCloudWatchLoggingOption(
    args: DeleteApplicationCloudWatchLoggingOptionCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteApplicationCloudWatchLoggingOptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationInputProcessingConfigurationCommand}
   */
  deleteApplicationInputProcessingConfiguration(
    args: DeleteApplicationInputProcessingConfigurationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteApplicationInputProcessingConfigurationCommandOutput>;
  deleteApplicationInputProcessingConfiguration(
    args: DeleteApplicationInputProcessingConfigurationCommandInput,
    cb: (err: any, data?: DeleteApplicationInputProcessingConfigurationCommandOutput) => void
  ): void;
  deleteApplicationInputProcessingConfiguration(
    args: DeleteApplicationInputProcessingConfigurationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteApplicationInputProcessingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationOutputCommand}
   */
  deleteApplicationOutput(
    args: DeleteApplicationOutputCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteApplicationOutputCommandOutput>;
  deleteApplicationOutput(
    args: DeleteApplicationOutputCommandInput,
    cb: (err: any, data?: DeleteApplicationOutputCommandOutput) => void
  ): void;
  deleteApplicationOutput(
    args: DeleteApplicationOutputCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteApplicationOutputCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationReferenceDataSourceCommand}
   */
  deleteApplicationReferenceDataSource(
    args: DeleteApplicationReferenceDataSourceCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteApplicationReferenceDataSourceCommandOutput>;
  deleteApplicationReferenceDataSource(
    args: DeleteApplicationReferenceDataSourceCommandInput,
    cb: (err: any, data?: DeleteApplicationReferenceDataSourceCommandOutput) => void
  ): void;
  deleteApplicationReferenceDataSource(
    args: DeleteApplicationReferenceDataSourceCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteApplicationReferenceDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationSnapshotCommand}
   */
  deleteApplicationSnapshot(
    args: DeleteApplicationSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteApplicationSnapshotCommandOutput>;
  deleteApplicationSnapshot(
    args: DeleteApplicationSnapshotCommandInput,
    cb: (err: any, data?: DeleteApplicationSnapshotCommandOutput) => void
  ): void;
  deleteApplicationSnapshot(
    args: DeleteApplicationSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteApplicationSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationVpcConfigurationCommand}
   */
  deleteApplicationVpcConfiguration(
    args: DeleteApplicationVpcConfigurationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteApplicationVpcConfigurationCommandOutput>;
  deleteApplicationVpcConfiguration(
    args: DeleteApplicationVpcConfigurationCommandInput,
    cb: (err: any, data?: DeleteApplicationVpcConfigurationCommandOutput) => void
  ): void;
  deleteApplicationVpcConfiguration(
    args: DeleteApplicationVpcConfigurationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteApplicationVpcConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapshotCommand}
   */
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DeleteSnapshotCommandOutput>;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationCommand}
   */
  describeApplication(
    args: DescribeApplicationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DescribeApplicationCommandOutput>;
  describeApplication(
    args: DescribeApplicationCommandInput,
    cb: (err: any, data?: DescribeApplicationCommandOutput) => void
  ): void;
  describeApplication(
    args: DescribeApplicationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DescribeApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationOperationCommand}
   */
  describeApplicationOperation(
    args: DescribeApplicationOperationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DescribeApplicationOperationCommandOutput>;
  describeApplicationOperation(
    args: DescribeApplicationOperationCommandInput,
    cb: (err: any, data?: DescribeApplicationOperationCommandOutput) => void
  ): void;
  describeApplicationOperation(
    args: DescribeApplicationOperationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DescribeApplicationOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationSnapshotCommand}
   */
  describeApplicationSnapshot(
    args: DescribeApplicationSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DescribeApplicationSnapshotCommandOutput>;
  describeApplicationSnapshot(
    args: DescribeApplicationSnapshotCommandInput,
    cb: (err: any, data?: DescribeApplicationSnapshotCommandOutput) => void
  ): void;
  describeApplicationSnapshot(
    args: DescribeApplicationSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DescribeApplicationSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationVersionCommand}
   */
  describeApplicationVersion(
    args: DescribeApplicationVersionCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DescribeApplicationVersionCommandOutput>;
  describeApplicationVersion(
    args: DescribeApplicationVersionCommandInput,
    cb: (err: any, data?: DescribeApplicationVersionCommandOutput) => void
  ): void;
  describeApplicationVersion(
    args: DescribeApplicationVersionCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DescribeApplicationVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotCommand}
   */
  describeSnapshot(
    args: DescribeSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DescribeSnapshotCommandOutput>;
  describeSnapshot(
    args: DescribeSnapshotCommandInput,
    cb: (err: any, data?: DescribeSnapshotCommandOutput) => void
  ): void;
  describeSnapshot(
    args: DescribeSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DescribeSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotOperationCommand}
   */
  describeSnapshotOperation(
    args: DescribeSnapshotOperationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DescribeSnapshotOperationCommandOutput>;
  describeSnapshotOperation(
    args: DescribeSnapshotOperationCommandInput,
    cb: (err: any, data?: DescribeSnapshotOperationCommandOutput) => void
  ): void;
  describeSnapshotOperation(
    args: DescribeSnapshotOperationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DescribeSnapshotOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link DiscoverInputSchemaCommand}
   */
  discoverInputSchema(
    args: DiscoverInputSchemaCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<DiscoverInputSchemaCommandOutput>;
  discoverInputSchema(
    args: DiscoverInputSchemaCommandInput,
    cb: (err: any, data?: DiscoverInputSchemaCommandOutput) => void
  ): void;
  discoverInputSchema(
    args: DiscoverInputSchemaCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: DiscoverInputSchemaCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportSnapshotCommand}
   */
  exportSnapshot(
    args: ExportSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ExportSnapshotCommandOutput>;
  exportSnapshot(
    args: ExportSnapshotCommandInput,
    cb: (err: any, data?: ExportSnapshotCommandOutput) => void
  ): void;
  exportSnapshot(
    args: ExportSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ExportSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportSnapshotCommand}
   */
  importSnapshot(
    args: ImportSnapshotCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ImportSnapshotCommandOutput>;
  importSnapshot(
    args: ImportSnapshotCommandInput,
    cb: (err: any, data?: ImportSnapshotCommandOutput) => void
  ): void;
  importSnapshot(
    args: ImportSnapshotCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ImportSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationOperationsCommand}
   */
  listApplicationOperations(
    args: ListApplicationOperationsCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ListApplicationOperationsCommandOutput>;
  listApplicationOperations(
    args: ListApplicationOperationsCommandInput,
    cb: (err: any, data?: ListApplicationOperationsCommandOutput) => void
  ): void;
  listApplicationOperations(
    args: ListApplicationOperationsCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ListApplicationOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationsCommand}
   */
  listApplications(): Promise<ListApplicationsCommandOutput>;
  listApplications(
    args: ListApplicationsCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ListApplicationsCommandOutput>;
  listApplications(
    args: ListApplicationsCommandInput,
    cb: (err: any, data?: ListApplicationsCommandOutput) => void
  ): void;
  listApplications(
    args: ListApplicationsCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ListApplicationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationSnapshotsCommand}
   */
  listApplicationSnapshots(
    args: ListApplicationSnapshotsCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ListApplicationSnapshotsCommandOutput>;
  listApplicationSnapshots(
    args: ListApplicationSnapshotsCommandInput,
    cb: (err: any, data?: ListApplicationSnapshotsCommandOutput) => void
  ): void;
  listApplicationSnapshots(
    args: ListApplicationSnapshotsCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ListApplicationSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationVersionsCommand}
   */
  listApplicationVersions(
    args: ListApplicationVersionsCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ListApplicationVersionsCommandOutput>;
  listApplicationVersions(
    args: ListApplicationVersionsCommandInput,
    cb: (err: any, data?: ListApplicationVersionsCommandOutput) => void
  ): void;
  listApplicationVersions(
    args: ListApplicationVersionsCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ListApplicationVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSnapshotOperationsCommand}
   */
  listSnapshotOperations(
    args: ListSnapshotOperationsCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ListSnapshotOperationsCommandOutput>;
  listSnapshotOperations(
    args: ListSnapshotOperationsCommandInput,
    cb: (err: any, data?: ListSnapshotOperationsCommandOutput) => void
  ): void;
  listSnapshotOperations(
    args: ListSnapshotOperationsCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ListSnapshotOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSnapshotsCommand}
   */
  listSnapshots(): Promise<ListSnapshotsCommandOutput>;
  listSnapshots(
    args: ListSnapshotsCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ListSnapshotsCommandOutput>;
  listSnapshots(
    args: ListSnapshotsCommandInput,
    cb: (err: any, data?: ListSnapshotsCommandOutput) => void
  ): void;
  listSnapshots(
    args: ListSnapshotsCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ListSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RollbackApplicationCommand}
   */
  rollbackApplication(
    args: RollbackApplicationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<RollbackApplicationCommandOutput>;
  rollbackApplication(
    args: RollbackApplicationCommandInput,
    cb: (err: any, data?: RollbackApplicationCommandOutput) => void
  ): void;
  rollbackApplication(
    args: RollbackApplicationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: RollbackApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartApplicationCommand}
   */
  startApplication(
    args: StartApplicationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<StartApplicationCommandOutput>;
  startApplication(
    args: StartApplicationCommandInput,
    cb: (err: any, data?: StartApplicationCommandOutput) => void
  ): void;
  startApplication(
    args: StartApplicationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: StartApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link StopApplicationCommand}
   */
  stopApplication(
    args: StopApplicationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<StopApplicationCommandOutput>;
  stopApplication(
    args: StopApplicationCommandInput,
    cb: (err: any, data?: StopApplicationCommandOutput) => void
  ): void;
  stopApplication(
    args: StopApplicationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: StopApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateApplicationCommand}
   */
  updateApplication(
    args: UpdateApplicationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<UpdateApplicationCommandOutput>;
  updateApplication(
    args: UpdateApplicationCommandInput,
    cb: (err: any, data?: UpdateApplicationCommandOutput) => void
  ): void;
  updateApplication(
    args: UpdateApplicationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: UpdateApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateApplicationMaintenanceConfigurationCommand}
   */
  updateApplicationMaintenanceConfiguration(
    args: UpdateApplicationMaintenanceConfigurationCommandInput,
    options?: KinesisAnalyticsV2RequestOptions
  ): Promise<UpdateApplicationMaintenanceConfigurationCommandOutput>;
  updateApplicationMaintenanceConfiguration(
    args: UpdateApplicationMaintenanceConfigurationCommandInput,
    cb: (err: any, data?: UpdateApplicationMaintenanceConfigurationCommandOutput) => void
  ): void;
  updateApplicationMaintenanceConfiguration(
    args: UpdateApplicationMaintenanceConfigurationCommandInput,
    options: KinesisAnalyticsV2RequestOptions,
    cb: (err: any, data?: UpdateApplicationMaintenanceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApplicationOperationsCommandOutput}.
   */
  paginateListApplicationOperations(
    args: ListApplicationOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApplicationOperationsCommandOutput, NonNullable<ListApplicationOperationsCommandOutput["ApplicationOperationInfoList"]>[number]>;

  /**
   * @see {@link ListApplicationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApplicationsCommandOutput}.
   */
  paginateListApplications(
    args?: ListApplicationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["ApplicationSummaries"]>[number]>;

  /**
   * @see {@link ListApplicationSnapshotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApplicationSnapshotsCommandOutput}.
   */
  paginateListApplicationSnapshots(
    args: ListApplicationSnapshotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApplicationSnapshotsCommandOutput, NonNullable<ListApplicationSnapshotsCommandOutput["SnapshotSummaries"]>[number]>;

  /**
   * @see {@link ListApplicationVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApplicationVersionsCommandOutput}.
   */
  paginateListApplicationVersions(
    args: ListApplicationVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApplicationVersionsCommandOutput, NonNullable<ListApplicationVersionsCommandOutput["ApplicationVersionSummaries"]>[number]>;

  /**
   * @see {@link ListSnapshotOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSnapshotOperationsCommandOutput}.
   */
  paginateListSnapshotOperations(
    args: ListSnapshotOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSnapshotOperationsCommandOutput, NonNullable<ListSnapshotOperationsCommandOutput["SnapshotOperationInfoList"]>[number]>;

  /**
   * @see {@link ListSnapshotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSnapshotsCommandOutput}.
   */
  paginateListSnapshots(
    args?: ListSnapshotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSnapshotsCommandOutput, NonNullable<ListSnapshotsCommandOutput["SnapshotInfoList"]>[number]>;
}

/**
 * > **Note:** Amazon Managed Service for Apache Flink was previously known as Amazon Kinesis Data Analytics for Apache Flink.
 *
 * Amazon Managed Service for Apache Flink is a fully managed service that you can use to process and analyze streaming data using Java,
 * Python, SQL, or Scala. The service enables you to quickly author and run Java, SQL, or Scala code against streaming sources to perform
 * time series analytics, feed real-time dashboards, and create real-time metrics.
 *
 * @public
 */
export class KinesisAnalyticsV2 extends KinesisAnalyticsV2Client implements KinesisAnalyticsV2 {}
createAggregatedClient(commands, KinesisAnalyticsV2, { paginators });
