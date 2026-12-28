// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { BackupExternalClient } from "./BackupExternalClient";
import {
  type AssociateDiskCommandInput,
  type AssociateDiskCommandOutput,
  AssociateDiskCommand,
} from "./commands/AssociateDiskCommand";
import {
  type CreateApplianceCommandInput,
  type CreateApplianceCommandOutput,
  CreateApplianceCommand,
} from "./commands/CreateApplianceCommand";
import {
  type CreateResourceProviderCommandInput,
  type CreateResourceProviderCommandOutput,
  CreateResourceProviderCommand,
} from "./commands/CreateResourceProviderCommand";
import {
  type DeleteApplianceCommandInput,
  type DeleteApplianceCommandOutput,
  DeleteApplianceCommand,
} from "./commands/DeleteApplianceCommand";
import {
  type DeleteNodeCommandInput,
  type DeleteNodeCommandOutput,
  DeleteNodeCommand,
} from "./commands/DeleteNodeCommand";
import {
  type DeleteResourceProviderCommandInput,
  type DeleteResourceProviderCommandOutput,
  DeleteResourceProviderCommand,
} from "./commands/DeleteResourceProviderCommand";
import {
  type DeleteResourceTargetCommandInput,
  type DeleteResourceTargetCommandOutput,
  DeleteResourceTargetCommand,
} from "./commands/DeleteResourceTargetCommand";
import {
  type GetActivationCredentialsCommandInput,
  type GetActivationCredentialsCommandOutput,
  GetActivationCredentialsCommand,
} from "./commands/GetActivationCredentialsCommand";
import {
  type GetAgentDownloadCommandInput,
  type GetAgentDownloadCommandOutput,
  GetAgentDownloadCommand,
} from "./commands/GetAgentDownloadCommand";
import {
  type GetAgentUpgradeSettingsCommandInput,
  type GetAgentUpgradeSettingsCommandOutput,
  GetAgentUpgradeSettingsCommand,
} from "./commands/GetAgentUpgradeSettingsCommand";
import {
  type GetApplianceCommandInput,
  type GetApplianceCommandOutput,
  GetApplianceCommand,
} from "./commands/GetApplianceCommand";
import {
  type GetApplianceSizingRecommendationCommandInput,
  type GetApplianceSizingRecommendationCommandOutput,
  GetApplianceSizingRecommendationCommand,
} from "./commands/GetApplianceSizingRecommendationCommand";
import { type GetNodeCommandInput, type GetNodeCommandOutput, GetNodeCommand } from "./commands/GetNodeCommand";
import {
  type GetResourceProviderCommandInput,
  type GetResourceProviderCommandOutput,
  GetResourceProviderCommand,
} from "./commands/GetResourceProviderCommand";
import {
  type GetResourceTargetCommandInput,
  type GetResourceTargetCommandOutput,
  GetResourceTargetCommand,
} from "./commands/GetResourceTargetCommand";
import {
  type ListAppliancesCommandInput,
  type ListAppliancesCommandOutput,
  ListAppliancesCommand,
} from "./commands/ListAppliancesCommand";
import { type ListDisksCommandInput, type ListDisksCommandOutput, ListDisksCommand } from "./commands/ListDisksCommand";
import { type ListNodesCommandInput, type ListNodesCommandOutput, ListNodesCommand } from "./commands/ListNodesCommand";
import {
  type ListResourceProvidersCommandInput,
  type ListResourceProvidersCommandOutput,
  ListResourceProvidersCommand,
} from "./commands/ListResourceProvidersCommand";
import {
  type ListResourceTargetsCommandInput,
  type ListResourceTargetsCommandOutput,
  ListResourceTargetsCommand,
} from "./commands/ListResourceTargetsCommand";
import { type ListTagsCommandInput, type ListTagsCommandOutput, ListTagsCommand } from "./commands/ListTagsCommand";
import {
  type PutAgentUpgradeSettingsCommandInput,
  type PutAgentUpgradeSettingsCommandOutput,
  PutAgentUpgradeSettingsCommand,
} from "./commands/PutAgentUpgradeSettingsCommand";
import {
  type StartResourceProviderAgentUpgradeCommandInput,
  type StartResourceProviderAgentUpgradeCommandOutput,
  StartResourceProviderAgentUpgradeCommand,
} from "./commands/StartResourceProviderAgentUpgradeCommand";
import {
  type StartResourceProviderMigrationCommandInput,
  type StartResourceProviderMigrationCommandOutput,
  StartResourceProviderMigrationCommand,
} from "./commands/StartResourceProviderMigrationCommand";
import {
  type StartResourceProviderSyncCommandInput,
  type StartResourceProviderSyncCommandOutput,
  StartResourceProviderSyncCommand,
} from "./commands/StartResourceProviderSyncCommand";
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
  type UpdateApplianceCommandInput,
  type UpdateApplianceCommandOutput,
  UpdateApplianceCommand,
} from "./commands/UpdateApplianceCommand";
import {
  type UpdateResourceProviderCommandInput,
  type UpdateResourceProviderCommandOutput,
  UpdateResourceProviderCommand,
} from "./commands/UpdateResourceProviderCommand";
import {
  type UpdateResourceTargetCommandInput,
  type UpdateResourceTargetCommandOutput,
  UpdateResourceTargetCommand,
} from "./commands/UpdateResourceTargetCommand";
import {
  type VerifyNodesCommandInput,
  type VerifyNodesCommandOutput,
  VerifyNodesCommand,
} from "./commands/VerifyNodesCommand";
import { paginateListAppliances } from "./pagination/ListAppliancesPaginator";
import { paginateListDisks } from "./pagination/ListDisksPaginator";
import { paginateListNodes } from "./pagination/ListNodesPaginator";
import { paginateListResourceProviders } from "./pagination/ListResourceProvidersPaginator";
import { paginateListResourceTargets } from "./pagination/ListResourceTargetsPaginator";

const commands = {
  AssociateDiskCommand,
  CreateApplianceCommand,
  CreateResourceProviderCommand,
  DeleteApplianceCommand,
  DeleteNodeCommand,
  DeleteResourceProviderCommand,
  DeleteResourceTargetCommand,
  GetActivationCredentialsCommand,
  GetAgentDownloadCommand,
  GetAgentUpgradeSettingsCommand,
  GetApplianceCommand,
  GetApplianceSizingRecommendationCommand,
  GetNodeCommand,
  GetResourceProviderCommand,
  GetResourceTargetCommand,
  ListAppliancesCommand,
  ListDisksCommand,
  ListNodesCommand,
  ListResourceProvidersCommand,
  ListResourceTargetsCommand,
  ListTagsCommand,
  PutAgentUpgradeSettingsCommand,
  StartResourceProviderAgentUpgradeCommand,
  StartResourceProviderMigrationCommand,
  StartResourceProviderSyncCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateApplianceCommand,
  UpdateResourceProviderCommand,
  UpdateResourceTargetCommand,
  VerifyNodesCommand,
};
const paginators = {
  paginateListAppliances,
  paginateListDisks,
  paginateListNodes,
  paginateListResourceProviders,
  paginateListResourceTargets,
};

/**
 * @public
 */
export interface BackupExternalRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface BackupExternal {
  /**
   * @see {@link AssociateDiskCommand}
   */
  associateDisk(
    args: AssociateDiskCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<AssociateDiskCommandOutput>;
  associateDisk(
    args: AssociateDiskCommandInput,
    cb: (err: any, data?: AssociateDiskCommandOutput) => void
  ): void;
  associateDisk(
    args: AssociateDiskCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: AssociateDiskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApplianceCommand}
   */
  createAppliance(
    args: CreateApplianceCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<CreateApplianceCommandOutput>;
  createAppliance(
    args: CreateApplianceCommandInput,
    cb: (err: any, data?: CreateApplianceCommandOutput) => void
  ): void;
  createAppliance(
    args: CreateApplianceCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: CreateApplianceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateResourceProviderCommand}
   */
  createResourceProvider(
    args: CreateResourceProviderCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<CreateResourceProviderCommandOutput>;
  createResourceProvider(
    args: CreateResourceProviderCommandInput,
    cb: (err: any, data?: CreateResourceProviderCommandOutput) => void
  ): void;
  createResourceProvider(
    args: CreateResourceProviderCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: CreateResourceProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplianceCommand}
   */
  deleteAppliance(
    args: DeleteApplianceCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<DeleteApplianceCommandOutput>;
  deleteAppliance(
    args: DeleteApplianceCommandInput,
    cb: (err: any, data?: DeleteApplianceCommandOutput) => void
  ): void;
  deleteAppliance(
    args: DeleteApplianceCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: DeleteApplianceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNodeCommand}
   */
  deleteNode(
    args: DeleteNodeCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<DeleteNodeCommandOutput>;
  deleteNode(
    args: DeleteNodeCommandInput,
    cb: (err: any, data?: DeleteNodeCommandOutput) => void
  ): void;
  deleteNode(
    args: DeleteNodeCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: DeleteNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourceProviderCommand}
   */
  deleteResourceProvider(
    args: DeleteResourceProviderCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<DeleteResourceProviderCommandOutput>;
  deleteResourceProvider(
    args: DeleteResourceProviderCommandInput,
    cb: (err: any, data?: DeleteResourceProviderCommandOutput) => void
  ): void;
  deleteResourceProvider(
    args: DeleteResourceProviderCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: DeleteResourceProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourceTargetCommand}
   */
  deleteResourceTarget(
    args: DeleteResourceTargetCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<DeleteResourceTargetCommandOutput>;
  deleteResourceTarget(
    args: DeleteResourceTargetCommandInput,
    cb: (err: any, data?: DeleteResourceTargetCommandOutput) => void
  ): void;
  deleteResourceTarget(
    args: DeleteResourceTargetCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: DeleteResourceTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetActivationCredentialsCommand}
   */
  getActivationCredentials(
    args: GetActivationCredentialsCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetActivationCredentialsCommandOutput>;
  getActivationCredentials(
    args: GetActivationCredentialsCommandInput,
    cb: (err: any, data?: GetActivationCredentialsCommandOutput) => void
  ): void;
  getActivationCredentials(
    args: GetActivationCredentialsCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetActivationCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentDownloadCommand}
   */
  getAgentDownload(
    args: GetAgentDownloadCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetAgentDownloadCommandOutput>;
  getAgentDownload(
    args: GetAgentDownloadCommandInput,
    cb: (err: any, data?: GetAgentDownloadCommandOutput) => void
  ): void;
  getAgentDownload(
    args: GetAgentDownloadCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetAgentDownloadCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentUpgradeSettingsCommand}
   */
  getAgentUpgradeSettings(
    args: GetAgentUpgradeSettingsCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetAgentUpgradeSettingsCommandOutput>;
  getAgentUpgradeSettings(
    args: GetAgentUpgradeSettingsCommandInput,
    cb: (err: any, data?: GetAgentUpgradeSettingsCommandOutput) => void
  ): void;
  getAgentUpgradeSettings(
    args: GetAgentUpgradeSettingsCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetAgentUpgradeSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApplianceCommand}
   */
  getAppliance(
    args: GetApplianceCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetApplianceCommandOutput>;
  getAppliance(
    args: GetApplianceCommandInput,
    cb: (err: any, data?: GetApplianceCommandOutput) => void
  ): void;
  getAppliance(
    args: GetApplianceCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetApplianceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApplianceSizingRecommendationCommand}
   */
  getApplianceSizingRecommendation(
    args: GetApplianceSizingRecommendationCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetApplianceSizingRecommendationCommandOutput>;
  getApplianceSizingRecommendation(
    args: GetApplianceSizingRecommendationCommandInput,
    cb: (err: any, data?: GetApplianceSizingRecommendationCommandOutput) => void
  ): void;
  getApplianceSizingRecommendation(
    args: GetApplianceSizingRecommendationCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetApplianceSizingRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNodeCommand}
   */
  getNode(
    args: GetNodeCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetNodeCommandOutput>;
  getNode(
    args: GetNodeCommandInput,
    cb: (err: any, data?: GetNodeCommandOutput) => void
  ): void;
  getNode(
    args: GetNodeCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceProviderCommand}
   */
  getResourceProvider(
    args: GetResourceProviderCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetResourceProviderCommandOutput>;
  getResourceProvider(
    args: GetResourceProviderCommandInput,
    cb: (err: any, data?: GetResourceProviderCommandOutput) => void
  ): void;
  getResourceProvider(
    args: GetResourceProviderCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetResourceProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceTargetCommand}
   */
  getResourceTarget(
    args: GetResourceTargetCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<GetResourceTargetCommandOutput>;
  getResourceTarget(
    args: GetResourceTargetCommandInput,
    cb: (err: any, data?: GetResourceTargetCommandOutput) => void
  ): void;
  getResourceTarget(
    args: GetResourceTargetCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: GetResourceTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAppliancesCommand}
   */
  listAppliances(): Promise<ListAppliancesCommandOutput>;
  listAppliances(
    args: ListAppliancesCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<ListAppliancesCommandOutput>;
  listAppliances(
    args: ListAppliancesCommandInput,
    cb: (err: any, data?: ListAppliancesCommandOutput) => void
  ): void;
  listAppliances(
    args: ListAppliancesCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: ListAppliancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDisksCommand}
   */
  listDisks(
    args: ListDisksCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<ListDisksCommandOutput>;
  listDisks(
    args: ListDisksCommandInput,
    cb: (err: any, data?: ListDisksCommandOutput) => void
  ): void;
  listDisks(
    args: ListDisksCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: ListDisksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNodesCommand}
   */
  listNodes(
    args: ListNodesCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<ListNodesCommandOutput>;
  listNodes(
    args: ListNodesCommandInput,
    cb: (err: any, data?: ListNodesCommandOutput) => void
  ): void;
  listNodes(
    args: ListNodesCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: ListNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceProvidersCommand}
   */
  listResourceProviders(): Promise<ListResourceProvidersCommandOutput>;
  listResourceProviders(
    args: ListResourceProvidersCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<ListResourceProvidersCommandOutput>;
  listResourceProviders(
    args: ListResourceProvidersCommandInput,
    cb: (err: any, data?: ListResourceProvidersCommandOutput) => void
  ): void;
  listResourceProviders(
    args: ListResourceProvidersCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: ListResourceProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceTargetsCommand}
   */
  listResourceTargets(): Promise<ListResourceTargetsCommandOutput>;
  listResourceTargets(
    args: ListResourceTargetsCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<ListResourceTargetsCommandOutput>;
  listResourceTargets(
    args: ListResourceTargetsCommandInput,
    cb: (err: any, data?: ListResourceTargetsCommandOutput) => void
  ): void;
  listResourceTargets(
    args: ListResourceTargetsCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: ListResourceTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsCommand}
   */
  listTags(
    args: ListTagsCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<ListTagsCommandOutput>;
  listTags(
    args: ListTagsCommandInput,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;
  listTags(
    args: ListTagsCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAgentUpgradeSettingsCommand}
   */
  putAgentUpgradeSettings(
    args: PutAgentUpgradeSettingsCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<PutAgentUpgradeSettingsCommandOutput>;
  putAgentUpgradeSettings(
    args: PutAgentUpgradeSettingsCommandInput,
    cb: (err: any, data?: PutAgentUpgradeSettingsCommandOutput) => void
  ): void;
  putAgentUpgradeSettings(
    args: PutAgentUpgradeSettingsCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: PutAgentUpgradeSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartResourceProviderAgentUpgradeCommand}
   */
  startResourceProviderAgentUpgrade(
    args: StartResourceProviderAgentUpgradeCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<StartResourceProviderAgentUpgradeCommandOutput>;
  startResourceProviderAgentUpgrade(
    args: StartResourceProviderAgentUpgradeCommandInput,
    cb: (err: any, data?: StartResourceProviderAgentUpgradeCommandOutput) => void
  ): void;
  startResourceProviderAgentUpgrade(
    args: StartResourceProviderAgentUpgradeCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: StartResourceProviderAgentUpgradeCommandOutput) => void
  ): void;

  /**
   * @see {@link StartResourceProviderMigrationCommand}
   */
  startResourceProviderMigration(
    args: StartResourceProviderMigrationCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<StartResourceProviderMigrationCommandOutput>;
  startResourceProviderMigration(
    args: StartResourceProviderMigrationCommandInput,
    cb: (err: any, data?: StartResourceProviderMigrationCommandOutput) => void
  ): void;
  startResourceProviderMigration(
    args: StartResourceProviderMigrationCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: StartResourceProviderMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartResourceProviderSyncCommand}
   */
  startResourceProviderSync(
    args: StartResourceProviderSyncCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<StartResourceProviderSyncCommandOutput>;
  startResourceProviderSync(
    args: StartResourceProviderSyncCommandInput,
    cb: (err: any, data?: StartResourceProviderSyncCommandOutput) => void
  ): void;
  startResourceProviderSync(
    args: StartResourceProviderSyncCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: StartResourceProviderSyncCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateApplianceCommand}
   */
  updateAppliance(
    args: UpdateApplianceCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<UpdateApplianceCommandOutput>;
  updateAppliance(
    args: UpdateApplianceCommandInput,
    cb: (err: any, data?: UpdateApplianceCommandOutput) => void
  ): void;
  updateAppliance(
    args: UpdateApplianceCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: UpdateApplianceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateResourceProviderCommand}
   */
  updateResourceProvider(
    args: UpdateResourceProviderCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<UpdateResourceProviderCommandOutput>;
  updateResourceProvider(
    args: UpdateResourceProviderCommandInput,
    cb: (err: any, data?: UpdateResourceProviderCommandOutput) => void
  ): void;
  updateResourceProvider(
    args: UpdateResourceProviderCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: UpdateResourceProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateResourceTargetCommand}
   */
  updateResourceTarget(
    args: UpdateResourceTargetCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<UpdateResourceTargetCommandOutput>;
  updateResourceTarget(
    args: UpdateResourceTargetCommandInput,
    cb: (err: any, data?: UpdateResourceTargetCommandOutput) => void
  ): void;
  updateResourceTarget(
    args: UpdateResourceTargetCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: UpdateResourceTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link VerifyNodesCommand}
   */
  verifyNodes(
    args: VerifyNodesCommandInput,
    options?: BackupExternalRequestOptions
  ): Promise<VerifyNodesCommandOutput>;
  verifyNodes(
    args: VerifyNodesCommandInput,
    cb: (err: any, data?: VerifyNodesCommandOutput) => void
  ): void;
  verifyNodes(
    args: VerifyNodesCommandInput,
    options: BackupExternalRequestOptions,
    cb: (err: any, data?: VerifyNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAppliancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAppliancesCommandOutput}.
   */
  paginateListAppliances(
    args?: ListAppliancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAppliancesCommandOutput, NonNullable<ListAppliancesCommandOutput["Appliances"]>[number]>;

  /**
   * @see {@link ListDisksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDisksCommandOutput}.
   */
  paginateListDisks(
    args: ListDisksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDisksCommandOutput, NonNullable<ListDisksCommandOutput["Disks"]>[number]>;

  /**
   * @see {@link ListNodesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNodesCommandOutput}.
   */
  paginateListNodes(
    args: ListNodesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNodesCommandOutput, NonNullable<ListNodesCommandOutput["Nodes"]>[number]>;

  /**
   * @see {@link ListResourceProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceProvidersCommandOutput}.
   */
  paginateListResourceProviders(
    args?: ListResourceProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceProvidersCommandOutput, NonNullable<ListResourceProvidersCommandOutput["Items"]>[number]>;

  /**
   * @see {@link ListResourceTargetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceTargetsCommandOutput}.
   */
  paginateListResourceTargets(
    args?: ListResourceTargetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceTargetsCommandOutput, NonNullable<ListResourceTargetsCommandOutput["Items"]>[number]>;
}

/**
 * Provides operations to manage appliances, resource providers, and resource targets in AWS Backup External.
 * @public
 */
export class BackupExternal extends BackupExternalClient implements BackupExternal {}
createAggregatedClient(commands, BackupExternal, { paginators });
