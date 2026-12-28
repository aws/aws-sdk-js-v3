// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { CodeGuruSecurityClient } from "./CodeGuruSecurityClient";
import {
  type BatchGetFindingsCommandInput,
  type BatchGetFindingsCommandOutput,
  BatchGetFindingsCommand,
} from "./commands/BatchGetFindingsCommand";
import {
  type CreateScanCommandInput,
  type CreateScanCommandOutput,
  CreateScanCommand,
} from "./commands/CreateScanCommand";
import {
  type CreateUploadUrlCommandInput,
  type CreateUploadUrlCommandOutput,
  CreateUploadUrlCommand,
} from "./commands/CreateUploadUrlCommand";
import {
  type GetAccountConfigurationCommandInput,
  type GetAccountConfigurationCommandOutput,
  GetAccountConfigurationCommand,
} from "./commands/GetAccountConfigurationCommand";
import {
  type GetFindingsCommandInput,
  type GetFindingsCommandOutput,
  GetFindingsCommand,
} from "./commands/GetFindingsCommand";
import {
  type GetMetricsSummaryCommandInput,
  type GetMetricsSummaryCommandOutput,
  GetMetricsSummaryCommand,
} from "./commands/GetMetricsSummaryCommand";
import { type GetScanCommandInput, type GetScanCommandOutput, GetScanCommand } from "./commands/GetScanCommand";
import {
  type ListFindingsMetricsCommandInput,
  type ListFindingsMetricsCommandOutput,
  ListFindingsMetricsCommand,
} from "./commands/ListFindingsMetricsCommand";
import { type ListScansCommandInput, type ListScansCommandOutput, ListScansCommand } from "./commands/ListScansCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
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
  type UpdateAccountConfigurationCommandInput,
  type UpdateAccountConfigurationCommandOutput,
  UpdateAccountConfigurationCommand,
} from "./commands/UpdateAccountConfigurationCommand";
import { paginateGetFindings } from "./pagination/GetFindingsPaginator";
import { paginateListFindingsMetrics } from "./pagination/ListFindingsMetricsPaginator";
import { paginateListScans } from "./pagination/ListScansPaginator";

const commands = {
  BatchGetFindingsCommand,
  CreateScanCommand,
  CreateUploadUrlCommand,
  GetAccountConfigurationCommand,
  GetFindingsCommand,
  GetMetricsSummaryCommand,
  GetScanCommand,
  ListFindingsMetricsCommand,
  ListScansCommand,
  ListTagsForResourceCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAccountConfigurationCommand,
};
const paginators = {
  paginateGetFindings,
  paginateListFindingsMetrics,
  paginateListScans,
};

/**
 * @public
 */
export interface CodeGuruSecurityRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CodeGuruSecurity {
  /**
   * @see {@link BatchGetFindingsCommand}
   */
  batchGetFindings(
    args: BatchGetFindingsCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<BatchGetFindingsCommandOutput>;
  batchGetFindings(
    args: BatchGetFindingsCommandInput,
    cb: (err: any, data?: BatchGetFindingsCommandOutput) => void
  ): void;
  batchGetFindings(
    args: BatchGetFindingsCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: BatchGetFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateScanCommand}
   */
  createScan(
    args: CreateScanCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<CreateScanCommandOutput>;
  createScan(
    args: CreateScanCommandInput,
    cb: (err: any, data?: CreateScanCommandOutput) => void
  ): void;
  createScan(
    args: CreateScanCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: CreateScanCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUploadUrlCommand}
   */
  createUploadUrl(
    args: CreateUploadUrlCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<CreateUploadUrlCommandOutput>;
  createUploadUrl(
    args: CreateUploadUrlCommandInput,
    cb: (err: any, data?: CreateUploadUrlCommandOutput) => void
  ): void;
  createUploadUrl(
    args: CreateUploadUrlCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: CreateUploadUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountConfigurationCommand}
   */
  getAccountConfiguration(): Promise<GetAccountConfigurationCommandOutput>;
  getAccountConfiguration(
    args: GetAccountConfigurationCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<GetAccountConfigurationCommandOutput>;
  getAccountConfiguration(
    args: GetAccountConfigurationCommandInput,
    cb: (err: any, data?: GetAccountConfigurationCommandOutput) => void
  ): void;
  getAccountConfiguration(
    args: GetAccountConfigurationCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: GetAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsCommand}
   */
  getFindings(
    args: GetFindingsCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<GetFindingsCommandOutput>;
  getFindings(
    args: GetFindingsCommandInput,
    cb: (err: any, data?: GetFindingsCommandOutput) => void
  ): void;
  getFindings(
    args: GetFindingsCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: GetFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetricsSummaryCommand}
   */
  getMetricsSummary(
    args: GetMetricsSummaryCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<GetMetricsSummaryCommandOutput>;
  getMetricsSummary(
    args: GetMetricsSummaryCommandInput,
    cb: (err: any, data?: GetMetricsSummaryCommandOutput) => void
  ): void;
  getMetricsSummary(
    args: GetMetricsSummaryCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: GetMetricsSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetScanCommand}
   */
  getScan(
    args: GetScanCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<GetScanCommandOutput>;
  getScan(
    args: GetScanCommandInput,
    cb: (err: any, data?: GetScanCommandOutput) => void
  ): void;
  getScan(
    args: GetScanCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: GetScanCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFindingsMetricsCommand}
   */
  listFindingsMetrics(
    args: ListFindingsMetricsCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<ListFindingsMetricsCommandOutput>;
  listFindingsMetrics(
    args: ListFindingsMetricsCommandInput,
    cb: (err: any, data?: ListFindingsMetricsCommandOutput) => void
  ): void;
  listFindingsMetrics(
    args: ListFindingsMetricsCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: ListFindingsMetricsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListScansCommand}
   */
  listScans(): Promise<ListScansCommandOutput>;
  listScans(
    args: ListScansCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<ListScansCommandOutput>;
  listScans(
    args: ListScansCommandInput,
    cb: (err: any, data?: ListScansCommandOutput) => void
  ): void;
  listScans(
    args: ListScansCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: ListScansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccountConfigurationCommand}
   */
  updateAccountConfiguration(
    args: UpdateAccountConfigurationCommandInput,
    options?: CodeGuruSecurityRequestOptions
  ): Promise<UpdateAccountConfigurationCommandOutput>;
  updateAccountConfiguration(
    args: UpdateAccountConfigurationCommandInput,
    cb: (err: any, data?: UpdateAccountConfigurationCommandOutput) => void
  ): void;
  updateAccountConfiguration(
    args: UpdateAccountConfigurationCommandInput,
    options: CodeGuruSecurityRequestOptions,
    cb: (err: any, data?: UpdateAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetFindingsCommandOutput}.
   */
  paginateGetFindings(
    args: GetFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetFindingsCommandOutput, NonNullable<GetFindingsCommandOutput["findings"]>[number]>;

  /**
   * @see {@link ListFindingsMetricsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFindingsMetricsCommandOutput}.
   */
  paginateListFindingsMetrics(
    args: ListFindingsMetricsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFindingsMetricsCommandOutput, NonNullable<ListFindingsMetricsCommandOutput["findingsMetrics"]>[number]>;

  /**
   * @see {@link ListScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListScansCommandOutput}.
   */
  paginateListScans(
    args?: ListScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListScansCommandOutput, NonNullable<ListScansCommandOutput["summaries"]>[number]>;
}

/**
 * > **Note:** On November 20, 2025, AWS will discontinue support for Amazon CodeGuru Security. After November 20, 2025, you will no
 * > longer be able to access the /codeguru/security console, service resources, or documentation. For more information, see
 * > [https://docs.aws.amazon.com/codeguru/latest/security-ug/end-of-support.html](https://docs.aws.amazon.com/codeguru/latest/security-ug/end-of-support.html).
 *
 * This section provides documentation for the Amazon CodeGuru Security API operations. CodeGuru Security is a service that uses program
 * analysis and machine learning to detect security policy violations and vulnerabilities, and recommends ways to address these security
 * risks.
 *
 * By proactively detecting and providing recommendations for addressing security risks, CodeGuru Security improves the overall security
 * of your application code. For more information about CodeGuru Security, see the [Amazon CodeGuru Security User
 * Guide](https://docs.aws.amazon.com/codeguru/latest/security-ug/what-is-codeguru-security.html).
 *
 * @public
 */
export class CodeGuruSecurity extends CodeGuruSecurityClient implements CodeGuruSecurity {}
createAggregatedClient(commands, CodeGuruSecurity, { paginators });
