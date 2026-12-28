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
  type AssociateRepositoriesCommandInput,
  type AssociateRepositoriesCommandOutput,
  AssociateRepositoriesCommand,
} from "./commands/AssociateRepositoriesCommand";
import {
  type BatchCheckLayerAvailabilityCommandInput,
  type BatchCheckLayerAvailabilityCommandOutput,
  BatchCheckLayerAvailabilityCommand,
} from "./commands/BatchCheckLayerAvailabilityCommand";
import {
  type BatchDeleteImageCommandInput,
  type BatchDeleteImageCommandOutput,
  BatchDeleteImageCommand,
} from "./commands/BatchDeleteImageCommand";
import {
  type CompleteLayerUploadCommandInput,
  type CompleteLayerUploadCommandOutput,
  CompleteLayerUploadCommand,
} from "./commands/CompleteLayerUploadCommand";
import {
  type CreatePremiumRepositoryCommandInput,
  type CreatePremiumRepositoryCommandOutput,
  CreatePremiumRepositoryCommand,
} from "./commands/CreatePremiumRepositoryCommand";
import {
  type CreateRepositoryCommandInput,
  type CreateRepositoryCommandOutput,
  CreateRepositoryCommand,
} from "./commands/CreateRepositoryCommand";
import {
  type DeletePremiumRepositoryCommandInput,
  type DeletePremiumRepositoryCommandOutput,
  DeletePremiumRepositoryCommand,
} from "./commands/DeletePremiumRepositoryCommand";
import {
  type DeletePremiumRepositoryPolicyCommandInput,
  type DeletePremiumRepositoryPolicyCommandOutput,
  DeletePremiumRepositoryPolicyCommand,
} from "./commands/DeletePremiumRepositoryPolicyCommand";
import {
  type DeleteRepositoryCommandInput,
  type DeleteRepositoryCommandOutput,
  DeleteRepositoryCommand,
} from "./commands/DeleteRepositoryCommand";
import {
  type DeleteRepositoryPolicyCommandInput,
  type DeleteRepositoryPolicyCommandOutput,
  DeleteRepositoryPolicyCommand,
} from "./commands/DeleteRepositoryPolicyCommand";
import {
  type DescribeEntitledImagesCommandInput,
  type DescribeEntitledImagesCommandOutput,
  DescribeEntitledImagesCommand,
} from "./commands/DescribeEntitledImagesCommand";
import {
  type DescribeEntitledImageTagsCommandInput,
  type DescribeEntitledImageTagsCommandOutput,
  DescribeEntitledImageTagsCommand,
} from "./commands/DescribeEntitledImageTagsCommand";
import {
  type DescribeEntitledRepositoriesCommandInput,
  type DescribeEntitledRepositoriesCommandOutput,
  DescribeEntitledRepositoriesCommand,
} from "./commands/DescribeEntitledRepositoriesCommand";
import {
  type DescribeImageScanFindingsCommandInput,
  type DescribeImageScanFindingsCommandOutput,
  DescribeImageScanFindingsCommand,
} from "./commands/DescribeImageScanFindingsCommand";
import {
  type DescribeImagesCommandInput,
  type DescribeImagesCommandOutput,
  DescribeImagesCommand,
} from "./commands/DescribeImagesCommand";
import {
  type DescribeImageTagsCommandInput,
  type DescribeImageTagsCommandOutput,
  DescribeImageTagsCommand,
} from "./commands/DescribeImageTagsCommand";
import {
  type DescribePremiumRepositoriesCommandInput,
  type DescribePremiumRepositoriesCommandOutput,
  DescribePremiumRepositoriesCommand,
} from "./commands/DescribePremiumRepositoriesCommand";
import {
  type DescribeRegistriesCommandInput,
  type DescribeRegistriesCommandOutput,
  DescribeRegistriesCommand,
} from "./commands/DescribeRegistriesCommand";
import {
  type DescribeRepositoriesCommandInput,
  type DescribeRepositoriesCommandOutput,
  DescribeRepositoriesCommand,
} from "./commands/DescribeRepositoriesCommand";
import {
  type DisassociateRepositoriesCommandInput,
  type DisassociateRepositoriesCommandOutput,
  DisassociateRepositoriesCommand,
} from "./commands/DisassociateRepositoriesCommand";
import {
  type GetAuthorizationTokenCommandInput,
  type GetAuthorizationTokenCommandOutput,
  GetAuthorizationTokenCommand,
} from "./commands/GetAuthorizationTokenCommand";
import {
  type GetDownloadUrlForPublisherReportCommandInput,
  type GetDownloadUrlForPublisherReportCommandOutput,
  GetDownloadUrlForPublisherReportCommand,
} from "./commands/GetDownloadUrlForPublisherReportCommand";
import {
  type GetPremiumRepositoryCatalogDataCommandInput,
  type GetPremiumRepositoryCatalogDataCommandOutput,
  GetPremiumRepositoryCatalogDataCommand,
} from "./commands/GetPremiumRepositoryCatalogDataCommand";
import {
  type GetPremiumRepositoryPolicyCommandInput,
  type GetPremiumRepositoryPolicyCommandOutput,
  GetPremiumRepositoryPolicyCommand,
} from "./commands/GetPremiumRepositoryPolicyCommand";
import {
  type GetRegistryCatalogDataCommandInput,
  type GetRegistryCatalogDataCommandOutput,
  GetRegistryCatalogDataCommand,
} from "./commands/GetRegistryCatalogDataCommand";
import {
  type GetRepositoryCatalogDataCommandInput,
  type GetRepositoryCatalogDataCommandOutput,
  GetRepositoryCatalogDataCommand,
} from "./commands/GetRepositoryCatalogDataCommand";
import {
  type GetRepositoryPolicyCommandInput,
  type GetRepositoryPolicyCommandOutput,
  GetRepositoryPolicyCommand,
} from "./commands/GetRepositoryPolicyCommand";
import {
  type InitiateLayerUploadCommandInput,
  type InitiateLayerUploadCommandOutput,
  InitiateLayerUploadCommand,
} from "./commands/InitiateLayerUploadCommand";
import {
  type ListPublisherReportsCommandInput,
  type ListPublisherReportsCommandOutput,
  ListPublisherReportsCommand,
} from "./commands/ListPublisherReportsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import { type PutImageCommandInput, type PutImageCommandOutput, PutImageCommand } from "./commands/PutImageCommand";
import {
  type PutPremiumRepositoryCatalogDataCommandInput,
  type PutPremiumRepositoryCatalogDataCommandOutput,
  PutPremiumRepositoryCatalogDataCommand,
} from "./commands/PutPremiumRepositoryCatalogDataCommand";
import {
  type PutPremiumRepositoryProductsCommandInput,
  type PutPremiumRepositoryProductsCommandOutput,
  PutPremiumRepositoryProductsCommand,
} from "./commands/PutPremiumRepositoryProductsCommand";
import {
  type PutRegistryCatalogDataCommandInput,
  type PutRegistryCatalogDataCommandOutput,
  PutRegistryCatalogDataCommand,
} from "./commands/PutRegistryCatalogDataCommand";
import {
  type PutRepositoryCatalogDataCommandInput,
  type PutRepositoryCatalogDataCommandOutput,
  PutRepositoryCatalogDataCommand,
} from "./commands/PutRepositoryCatalogDataCommand";
import {
  type SetImageStatusCommandInput,
  type SetImageStatusCommandOutput,
  SetImageStatusCommand,
} from "./commands/SetImageStatusCommand";
import {
  type SetPremiumRepositoryPolicyCommandInput,
  type SetPremiumRepositoryPolicyCommandOutput,
  SetPremiumRepositoryPolicyCommand,
} from "./commands/SetPremiumRepositoryPolicyCommand";
import {
  type SetRepositoryPolicyCommandInput,
  type SetRepositoryPolicyCommandOutput,
  SetRepositoryPolicyCommand,
} from "./commands/SetRepositoryPolicyCommand";
import {
  type SetRepositoryStateCommandInput,
  type SetRepositoryStateCommandOutput,
  SetRepositoryStateCommand,
} from "./commands/SetRepositoryStateCommand";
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
  type UploadLayerPartCommandInput,
  type UploadLayerPartCommandOutput,
  UploadLayerPartCommand,
} from "./commands/UploadLayerPartCommand";
import { ECRPUBLICClient } from "./ECRPUBLICClient";
import type { ECRPUBLICServiceException } from "./models/ECRPUBLICServiceException";
import { paginateDescribeEntitledImages } from "./pagination/DescribeEntitledImagesPaginator";
import { paginateDescribeEntitledImageTags } from "./pagination/DescribeEntitledImageTagsPaginator";
import { paginateDescribeEntitledRepositories } from "./pagination/DescribeEntitledRepositoriesPaginator";
import { paginateDescribeImageScanFindings } from "./pagination/DescribeImageScanFindingsPaginator";
import { paginateDescribeImages } from "./pagination/DescribeImagesPaginator";
import { paginateDescribeImageTags } from "./pagination/DescribeImageTagsPaginator";
import { paginateDescribePremiumRepositories } from "./pagination/DescribePremiumRepositoriesPaginator";
import { paginateDescribeRegistries } from "./pagination/DescribeRegistriesPaginator";
import { paginateDescribeRepositories } from "./pagination/DescribeRepositoriesPaginator";
import { paginateListPublisherReports } from "./pagination/ListPublisherReportsPaginator";
import { waitUntilImageScanComplete } from "./waiters/waitForImageScanComplete";

const commands = {
  AssociateRepositoriesCommand,
  BatchCheckLayerAvailabilityCommand,
  BatchDeleteImageCommand,
  CompleteLayerUploadCommand,
  CreatePremiumRepositoryCommand,
  CreateRepositoryCommand,
  DeletePremiumRepositoryCommand,
  DeletePremiumRepositoryPolicyCommand,
  DeleteRepositoryCommand,
  DeleteRepositoryPolicyCommand,
  DescribeEntitledImagesCommand,
  DescribeEntitledImageTagsCommand,
  DescribeEntitledRepositoriesCommand,
  DescribeImagesCommand,
  DescribeImageScanFindingsCommand,
  DescribeImageTagsCommand,
  DescribePremiumRepositoriesCommand,
  DescribeRegistriesCommand,
  DescribeRepositoriesCommand,
  DisassociateRepositoriesCommand,
  GetAuthorizationTokenCommand,
  GetDownloadUrlForPublisherReportCommand,
  GetPremiumRepositoryCatalogDataCommand,
  GetPremiumRepositoryPolicyCommand,
  GetRegistryCatalogDataCommand,
  GetRepositoryCatalogDataCommand,
  GetRepositoryPolicyCommand,
  InitiateLayerUploadCommand,
  ListPublisherReportsCommand,
  ListTagsForResourceCommand,
  PutImageCommand,
  PutPremiumRepositoryCatalogDataCommand,
  PutPremiumRepositoryProductsCommand,
  PutRegistryCatalogDataCommand,
  PutRepositoryCatalogDataCommand,
  SetImageStatusCommand,
  SetPremiumRepositoryPolicyCommand,
  SetRepositoryPolicyCommand,
  SetRepositoryStateCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UploadLayerPartCommand,
};
const paginators = {
  paginateDescribeEntitledImages,
  paginateDescribeEntitledImageTags,
  paginateDescribeEntitledRepositories,
  paginateDescribeImages,
  paginateDescribeImageScanFindings,
  paginateDescribeImageTags,
  paginateDescribePremiumRepositories,
  paginateDescribeRegistries,
  paginateDescribeRepositories,
  paginateListPublisherReports,
};
const waiters = {
  waitUntilImageScanComplete,
};

/**
 * @public
 */
export interface ECRPUBLICRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ECRPUBLIC {
  /**
   * @see {@link AssociateRepositoriesCommand}
   */
  associateRepositories(
    args: AssociateRepositoriesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<AssociateRepositoriesCommandOutput>;
  associateRepositories(
    args: AssociateRepositoriesCommandInput,
    cb: (err: any, data?: AssociateRepositoriesCommandOutput) => void
  ): void;
  associateRepositories(
    args: AssociateRepositoriesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: AssociateRepositoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchCheckLayerAvailabilityCommand}
   */
  batchCheckLayerAvailability(
    args: BatchCheckLayerAvailabilityCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<BatchCheckLayerAvailabilityCommandOutput>;
  batchCheckLayerAvailability(
    args: BatchCheckLayerAvailabilityCommandInput,
    cb: (err: any, data?: BatchCheckLayerAvailabilityCommandOutput) => void
  ): void;
  batchCheckLayerAvailability(
    args: BatchCheckLayerAvailabilityCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: BatchCheckLayerAvailabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeleteImageCommand}
   */
  batchDeleteImage(
    args: BatchDeleteImageCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<BatchDeleteImageCommandOutput>;
  batchDeleteImage(
    args: BatchDeleteImageCommandInput,
    cb: (err: any, data?: BatchDeleteImageCommandOutput) => void
  ): void;
  batchDeleteImage(
    args: BatchDeleteImageCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: BatchDeleteImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CompleteLayerUploadCommand}
   */
  completeLayerUpload(
    args: CompleteLayerUploadCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<CompleteLayerUploadCommandOutput>;
  completeLayerUpload(
    args: CompleteLayerUploadCommandInput,
    cb: (err: any, data?: CompleteLayerUploadCommandOutput) => void
  ): void;
  completeLayerUpload(
    args: CompleteLayerUploadCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: CompleteLayerUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePremiumRepositoryCommand}
   */
  createPremiumRepository(
    args: CreatePremiumRepositoryCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<CreatePremiumRepositoryCommandOutput>;
  createPremiumRepository(
    args: CreatePremiumRepositoryCommandInput,
    cb: (err: any, data?: CreatePremiumRepositoryCommandOutput) => void
  ): void;
  createPremiumRepository(
    args: CreatePremiumRepositoryCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: CreatePremiumRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRepositoryCommand}
   */
  createRepository(
    args: CreateRepositoryCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<CreateRepositoryCommandOutput>;
  createRepository(
    args: CreateRepositoryCommandInput,
    cb: (err: any, data?: CreateRepositoryCommandOutput) => void
  ): void;
  createRepository(
    args: CreateRepositoryCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: CreateRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePremiumRepositoryCommand}
   */
  deletePremiumRepository(
    args: DeletePremiumRepositoryCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DeletePremiumRepositoryCommandOutput>;
  deletePremiumRepository(
    args: DeletePremiumRepositoryCommandInput,
    cb: (err: any, data?: DeletePremiumRepositoryCommandOutput) => void
  ): void;
  deletePremiumRepository(
    args: DeletePremiumRepositoryCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DeletePremiumRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePremiumRepositoryPolicyCommand}
   */
  deletePremiumRepositoryPolicy(
    args: DeletePremiumRepositoryPolicyCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DeletePremiumRepositoryPolicyCommandOutput>;
  deletePremiumRepositoryPolicy(
    args: DeletePremiumRepositoryPolicyCommandInput,
    cb: (err: any, data?: DeletePremiumRepositoryPolicyCommandOutput) => void
  ): void;
  deletePremiumRepositoryPolicy(
    args: DeletePremiumRepositoryPolicyCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DeletePremiumRepositoryPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRepositoryCommand}
   */
  deleteRepository(
    args: DeleteRepositoryCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DeleteRepositoryCommandOutput>;
  deleteRepository(
    args: DeleteRepositoryCommandInput,
    cb: (err: any, data?: DeleteRepositoryCommandOutput) => void
  ): void;
  deleteRepository(
    args: DeleteRepositoryCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DeleteRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRepositoryPolicyCommand}
   */
  deleteRepositoryPolicy(
    args: DeleteRepositoryPolicyCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DeleteRepositoryPolicyCommandOutput>;
  deleteRepositoryPolicy(
    args: DeleteRepositoryPolicyCommandInput,
    cb: (err: any, data?: DeleteRepositoryPolicyCommandOutput) => void
  ): void;
  deleteRepositoryPolicy(
    args: DeleteRepositoryPolicyCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DeleteRepositoryPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEntitledImagesCommand}
   */
  describeEntitledImages(
    args: DescribeEntitledImagesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeEntitledImagesCommandOutput>;
  describeEntitledImages(
    args: DescribeEntitledImagesCommandInput,
    cb: (err: any, data?: DescribeEntitledImagesCommandOutput) => void
  ): void;
  describeEntitledImages(
    args: DescribeEntitledImagesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeEntitledImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEntitledImageTagsCommand}
   */
  describeEntitledImageTags(
    args: DescribeEntitledImageTagsCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeEntitledImageTagsCommandOutput>;
  describeEntitledImageTags(
    args: DescribeEntitledImageTagsCommandInput,
    cb: (err: any, data?: DescribeEntitledImageTagsCommandOutput) => void
  ): void;
  describeEntitledImageTags(
    args: DescribeEntitledImageTagsCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeEntitledImageTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEntitledRepositoriesCommand}
   */
  describeEntitledRepositories(): Promise<DescribeEntitledRepositoriesCommandOutput>;
  describeEntitledRepositories(
    args: DescribeEntitledRepositoriesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeEntitledRepositoriesCommandOutput>;
  describeEntitledRepositories(
    args: DescribeEntitledRepositoriesCommandInput,
    cb: (err: any, data?: DescribeEntitledRepositoriesCommandOutput) => void
  ): void;
  describeEntitledRepositories(
    args: DescribeEntitledRepositoriesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeEntitledRepositoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImagesCommand}
   */
  describeImages(
    args: DescribeImagesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeImagesCommandOutput>;
  describeImages(
    args: DescribeImagesCommandInput,
    cb: (err: any, data?: DescribeImagesCommandOutput) => void
  ): void;
  describeImages(
    args: DescribeImagesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageScanFindingsCommand}
   */
  describeImageScanFindings(
    args: DescribeImageScanFindingsCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeImageScanFindingsCommandOutput>;
  describeImageScanFindings(
    args: DescribeImageScanFindingsCommandInput,
    cb: (err: any, data?: DescribeImageScanFindingsCommandOutput) => void
  ): void;
  describeImageScanFindings(
    args: DescribeImageScanFindingsCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeImageScanFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageTagsCommand}
   */
  describeImageTags(
    args: DescribeImageTagsCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeImageTagsCommandOutput>;
  describeImageTags(
    args: DescribeImageTagsCommandInput,
    cb: (err: any, data?: DescribeImageTagsCommandOutput) => void
  ): void;
  describeImageTags(
    args: DescribeImageTagsCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeImageTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePremiumRepositoriesCommand}
   */
  describePremiumRepositories(): Promise<DescribePremiumRepositoriesCommandOutput>;
  describePremiumRepositories(
    args: DescribePremiumRepositoriesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribePremiumRepositoriesCommandOutput>;
  describePremiumRepositories(
    args: DescribePremiumRepositoriesCommandInput,
    cb: (err: any, data?: DescribePremiumRepositoriesCommandOutput) => void
  ): void;
  describePremiumRepositories(
    args: DescribePremiumRepositoriesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribePremiumRepositoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRegistriesCommand}
   */
  describeRegistries(): Promise<DescribeRegistriesCommandOutput>;
  describeRegistries(
    args: DescribeRegistriesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeRegistriesCommandOutput>;
  describeRegistries(
    args: DescribeRegistriesCommandInput,
    cb: (err: any, data?: DescribeRegistriesCommandOutput) => void
  ): void;
  describeRegistries(
    args: DescribeRegistriesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeRegistriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRepositoriesCommand}
   */
  describeRepositories(): Promise<DescribeRepositoriesCommandOutput>;
  describeRepositories(
    args: DescribeRepositoriesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DescribeRepositoriesCommandOutput>;
  describeRepositories(
    args: DescribeRepositoriesCommandInput,
    cb: (err: any, data?: DescribeRepositoriesCommandOutput) => void
  ): void;
  describeRepositories(
    args: DescribeRepositoriesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DescribeRepositoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateRepositoriesCommand}
   */
  disassociateRepositories(
    args: DisassociateRepositoriesCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<DisassociateRepositoriesCommandOutput>;
  disassociateRepositories(
    args: DisassociateRepositoriesCommandInput,
    cb: (err: any, data?: DisassociateRepositoriesCommandOutput) => void
  ): void;
  disassociateRepositories(
    args: DisassociateRepositoriesCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: DisassociateRepositoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAuthorizationTokenCommand}
   */
  getAuthorizationToken(): Promise<GetAuthorizationTokenCommandOutput>;
  getAuthorizationToken(
    args: GetAuthorizationTokenCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<GetAuthorizationTokenCommandOutput>;
  getAuthorizationToken(
    args: GetAuthorizationTokenCommandInput,
    cb: (err: any, data?: GetAuthorizationTokenCommandOutput) => void
  ): void;
  getAuthorizationToken(
    args: GetAuthorizationTokenCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: GetAuthorizationTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDownloadUrlForPublisherReportCommand}
   */
  getDownloadUrlForPublisherReport(
    args: GetDownloadUrlForPublisherReportCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<GetDownloadUrlForPublisherReportCommandOutput>;
  getDownloadUrlForPublisherReport(
    args: GetDownloadUrlForPublisherReportCommandInput,
    cb: (err: any, data?: GetDownloadUrlForPublisherReportCommandOutput) => void
  ): void;
  getDownloadUrlForPublisherReport(
    args: GetDownloadUrlForPublisherReportCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: GetDownloadUrlForPublisherReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPremiumRepositoryCatalogDataCommand}
   */
  getPremiumRepositoryCatalogData(
    args: GetPremiumRepositoryCatalogDataCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<GetPremiumRepositoryCatalogDataCommandOutput>;
  getPremiumRepositoryCatalogData(
    args: GetPremiumRepositoryCatalogDataCommandInput,
    cb: (err: any, data?: GetPremiumRepositoryCatalogDataCommandOutput) => void
  ): void;
  getPremiumRepositoryCatalogData(
    args: GetPremiumRepositoryCatalogDataCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: GetPremiumRepositoryCatalogDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPremiumRepositoryPolicyCommand}
   */
  getPremiumRepositoryPolicy(
    args: GetPremiumRepositoryPolicyCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<GetPremiumRepositoryPolicyCommandOutput>;
  getPremiumRepositoryPolicy(
    args: GetPremiumRepositoryPolicyCommandInput,
    cb: (err: any, data?: GetPremiumRepositoryPolicyCommandOutput) => void
  ): void;
  getPremiumRepositoryPolicy(
    args: GetPremiumRepositoryPolicyCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: GetPremiumRepositoryPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRegistryCatalogDataCommand}
   */
  getRegistryCatalogData(): Promise<GetRegistryCatalogDataCommandOutput>;
  getRegistryCatalogData(
    args: GetRegistryCatalogDataCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<GetRegistryCatalogDataCommandOutput>;
  getRegistryCatalogData(
    args: GetRegistryCatalogDataCommandInput,
    cb: (err: any, data?: GetRegistryCatalogDataCommandOutput) => void
  ): void;
  getRegistryCatalogData(
    args: GetRegistryCatalogDataCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: GetRegistryCatalogDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRepositoryCatalogDataCommand}
   */
  getRepositoryCatalogData(
    args: GetRepositoryCatalogDataCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<GetRepositoryCatalogDataCommandOutput>;
  getRepositoryCatalogData(
    args: GetRepositoryCatalogDataCommandInput,
    cb: (err: any, data?: GetRepositoryCatalogDataCommandOutput) => void
  ): void;
  getRepositoryCatalogData(
    args: GetRepositoryCatalogDataCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: GetRepositoryCatalogDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRepositoryPolicyCommand}
   */
  getRepositoryPolicy(
    args: GetRepositoryPolicyCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<GetRepositoryPolicyCommandOutput>;
  getRepositoryPolicy(
    args: GetRepositoryPolicyCommandInput,
    cb: (err: any, data?: GetRepositoryPolicyCommandOutput) => void
  ): void;
  getRepositoryPolicy(
    args: GetRepositoryPolicyCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: GetRepositoryPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link InitiateLayerUploadCommand}
   */
  initiateLayerUpload(
    args: InitiateLayerUploadCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<InitiateLayerUploadCommandOutput>;
  initiateLayerUpload(
    args: InitiateLayerUploadCommandInput,
    cb: (err: any, data?: InitiateLayerUploadCommandOutput) => void
  ): void;
  initiateLayerUpload(
    args: InitiateLayerUploadCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: InitiateLayerUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPublisherReportsCommand}
   */
  listPublisherReports(): Promise<ListPublisherReportsCommandOutput>;
  listPublisherReports(
    args: ListPublisherReportsCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<ListPublisherReportsCommandOutput>;
  listPublisherReports(
    args: ListPublisherReportsCommandInput,
    cb: (err: any, data?: ListPublisherReportsCommandOutput) => void
  ): void;
  listPublisherReports(
    args: ListPublisherReportsCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: ListPublisherReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutImageCommand}
   */
  putImage(
    args: PutImageCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<PutImageCommandOutput>;
  putImage(
    args: PutImageCommandInput,
    cb: (err: any, data?: PutImageCommandOutput) => void
  ): void;
  putImage(
    args: PutImageCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: PutImageCommandOutput) => void
  ): void;

  /**
   * @see {@link PutPremiumRepositoryCatalogDataCommand}
   */
  putPremiumRepositoryCatalogData(
    args: PutPremiumRepositoryCatalogDataCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<PutPremiumRepositoryCatalogDataCommandOutput>;
  putPremiumRepositoryCatalogData(
    args: PutPremiumRepositoryCatalogDataCommandInput,
    cb: (err: any, data?: PutPremiumRepositoryCatalogDataCommandOutput) => void
  ): void;
  putPremiumRepositoryCatalogData(
    args: PutPremiumRepositoryCatalogDataCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: PutPremiumRepositoryCatalogDataCommandOutput) => void
  ): void;

  /**
   * @see {@link PutPremiumRepositoryProductsCommand}
   */
  putPremiumRepositoryProducts(
    args: PutPremiumRepositoryProductsCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<PutPremiumRepositoryProductsCommandOutput>;
  putPremiumRepositoryProducts(
    args: PutPremiumRepositoryProductsCommandInput,
    cb: (err: any, data?: PutPremiumRepositoryProductsCommandOutput) => void
  ): void;
  putPremiumRepositoryProducts(
    args: PutPremiumRepositoryProductsCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: PutPremiumRepositoryProductsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutRegistryCatalogDataCommand}
   */
  putRegistryCatalogData(): Promise<PutRegistryCatalogDataCommandOutput>;
  putRegistryCatalogData(
    args: PutRegistryCatalogDataCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<PutRegistryCatalogDataCommandOutput>;
  putRegistryCatalogData(
    args: PutRegistryCatalogDataCommandInput,
    cb: (err: any, data?: PutRegistryCatalogDataCommandOutput) => void
  ): void;
  putRegistryCatalogData(
    args: PutRegistryCatalogDataCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: PutRegistryCatalogDataCommandOutput) => void
  ): void;

  /**
   * @see {@link PutRepositoryCatalogDataCommand}
   */
  putRepositoryCatalogData(
    args: PutRepositoryCatalogDataCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<PutRepositoryCatalogDataCommandOutput>;
  putRepositoryCatalogData(
    args: PutRepositoryCatalogDataCommandInput,
    cb: (err: any, data?: PutRepositoryCatalogDataCommandOutput) => void
  ): void;
  putRepositoryCatalogData(
    args: PutRepositoryCatalogDataCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: PutRepositoryCatalogDataCommandOutput) => void
  ): void;

  /**
   * @see {@link SetImageStatusCommand}
   */
  setImageStatus(
    args: SetImageStatusCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<SetImageStatusCommandOutput>;
  setImageStatus(
    args: SetImageStatusCommandInput,
    cb: (err: any, data?: SetImageStatusCommandOutput) => void
  ): void;
  setImageStatus(
    args: SetImageStatusCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: SetImageStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link SetPremiumRepositoryPolicyCommand}
   */
  setPremiumRepositoryPolicy(
    args: SetPremiumRepositoryPolicyCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<SetPremiumRepositoryPolicyCommandOutput>;
  setPremiumRepositoryPolicy(
    args: SetPremiumRepositoryPolicyCommandInput,
    cb: (err: any, data?: SetPremiumRepositoryPolicyCommandOutput) => void
  ): void;
  setPremiumRepositoryPolicy(
    args: SetPremiumRepositoryPolicyCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: SetPremiumRepositoryPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link SetRepositoryPolicyCommand}
   */
  setRepositoryPolicy(
    args: SetRepositoryPolicyCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<SetRepositoryPolicyCommandOutput>;
  setRepositoryPolicy(
    args: SetRepositoryPolicyCommandInput,
    cb: (err: any, data?: SetRepositoryPolicyCommandOutput) => void
  ): void;
  setRepositoryPolicy(
    args: SetRepositoryPolicyCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: SetRepositoryPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link SetRepositoryStateCommand}
   */
  setRepositoryState(
    args: SetRepositoryStateCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<SetRepositoryStateCommandOutput>;
  setRepositoryState(
    args: SetRepositoryStateCommandInput,
    cb: (err: any, data?: SetRepositoryStateCommandOutput) => void
  ): void;
  setRepositoryState(
    args: SetRepositoryStateCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: SetRepositoryStateCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UploadLayerPartCommand}
   */
  uploadLayerPart(
    args: UploadLayerPartCommandInput,
    options?: ECRPUBLICRequestOptions
  ): Promise<UploadLayerPartCommandOutput>;
  uploadLayerPart(
    args: UploadLayerPartCommandInput,
    cb: (err: any, data?: UploadLayerPartCommandOutput) => void
  ): void;
  uploadLayerPart(
    args: UploadLayerPartCommandInput,
    options: ECRPUBLICRequestOptions,
    cb: (err: any, data?: UploadLayerPartCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEntitledImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEntitledImagesCommandOutput}.
   */
  paginateDescribeEntitledImages(
    args: DescribeEntitledImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEntitledImagesCommandOutput, NonNullable<DescribeEntitledImagesCommandOutput["imageDetails"]>[number]>;

  /**
   * @see {@link DescribeEntitledImageTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEntitledImageTagsCommandOutput}.
   */
  paginateDescribeEntitledImageTags(
    args: DescribeEntitledImageTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEntitledImageTagsCommandOutput, NonNullable<DescribeEntitledImageTagsCommandOutput["imageTagDetails"]>[number]>;

  /**
   * @see {@link DescribeEntitledRepositoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEntitledRepositoriesCommandOutput}.
   */
  paginateDescribeEntitledRepositories(
    args?: DescribeEntitledRepositoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEntitledRepositoriesCommandOutput, NonNullable<DescribeEntitledRepositoriesCommandOutput["repositories"]>[number]>;

  /**
   * @see {@link DescribeImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImagesCommandOutput}.
   */
  paginateDescribeImages(
    args: DescribeImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImagesCommandOutput, NonNullable<DescribeImagesCommandOutput["imageDetails"]>[number]>;

  /**
   * @see {@link DescribeImageScanFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImageScanFindingsCommandOutput}.
   */
  paginateDescribeImageScanFindings(
    args: DescribeImageScanFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImageScanFindingsCommandOutput, NonNullable<NonNullable<DescribeImageScanFindingsCommandOutput["imageScanFindings"]>["findings"]>[number]>;

  /**
   * @see {@link DescribeImageTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImageTagsCommandOutput}.
   */
  paginateDescribeImageTags(
    args: DescribeImageTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImageTagsCommandOutput, NonNullable<DescribeImageTagsCommandOutput["imageTagDetails"]>[number]>;

  /**
   * @see {@link DescribePremiumRepositoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribePremiumRepositoriesCommandOutput}.
   */
  paginateDescribePremiumRepositories(
    args?: DescribePremiumRepositoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribePremiumRepositoriesCommandOutput, NonNullable<DescribePremiumRepositoriesCommandOutput["repositories"]>[number]>;

  /**
   * @see {@link DescribeRegistriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeRegistriesCommandOutput}.
   */
  paginateDescribeRegistries(
    args?: DescribeRegistriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeRegistriesCommandOutput, NonNullable<DescribeRegistriesCommandOutput["registries"]>[number]>;

  /**
   * @see {@link DescribeRepositoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeRepositoriesCommandOutput}.
   */
  paginateDescribeRepositories(
    args?: DescribeRepositoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeRepositoriesCommandOutput, NonNullable<DescribeRepositoriesCommandOutput["repositories"]>[number]>;

  /**
   * @see {@link ListPublisherReportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPublisherReportsCommandOutput}.
   */
  paginateListPublisherReports(
    args?: ListPublisherReportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPublisherReportsCommandOutput, NonNullable<ListPublisherReportsCommandOutput["reports"]>[number]>;

  /**
   * @see {@link DescribeImageScanFindingsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageScanComplete(
    args: DescribeImageScanFindingsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECRPUBLIC>, "client">
  ): Promise<WaiterResult<DescribeImageScanFindingsCommandOutput>>;
}

/**
 * Amazon Elastic Container Registry Public
 *
 * Amazon Elastic Container Registry Public (Amazon ECR Public) is a managed container image registry service. Amazon ECR provides both
 * public and private registries to host your container images. You can use the Docker CLI or your preferred client to push, pull, and
 * manage images. Amazon ECR provides a secure, scalable, and reliable registry for your Docker or Open Container Initiative (OCI) images.
 * Amazon ECR supports public repositories with this API. For information about the Amazon ECR API for private repositories, see [Amazon
 * Elastic Container Registry API Reference](https://docs.aws.amazon.com/AmazonECR/latest/APIReference/Welcome.html).
 *
 * @public
 */
export class ECRPUBLIC extends ECRPUBLICClient implements ECRPUBLIC {}
createAggregatedClient(commands, ECRPUBLIC, { paginators, waiters });
