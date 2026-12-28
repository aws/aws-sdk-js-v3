// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { ArtifactClient } from "./ArtifactClient";
import {
  type CreateComplianceInquiryCommandInput,
  type CreateComplianceInquiryCommandOutput,
  CreateComplianceInquiryCommand,
} from "./commands/CreateComplianceInquiryCommand";
import {
  type ExportComplianceInquiryCommandInput,
  type ExportComplianceInquiryCommandOutput,
  ExportComplianceInquiryCommand,
} from "./commands/ExportComplianceInquiryCommand";
import {
  type GetAccountSettingsCommandInput,
  type GetAccountSettingsCommandOutput,
  GetAccountSettingsCommand,
} from "./commands/GetAccountSettingsCommand";
import {
  type GetComplianceInquiryMetadataCommandInput,
  type GetComplianceInquiryMetadataCommandOutput,
  GetComplianceInquiryMetadataCommand,
} from "./commands/GetComplianceInquiryMetadataCommand";
import { type GetReportCommandInput, type GetReportCommandOutput, GetReportCommand } from "./commands/GetReportCommand";
import {
  type GetReportMetadataCommandInput,
  type GetReportMetadataCommandOutput,
  GetReportMetadataCommand,
} from "./commands/GetReportMetadataCommand";
import {
  type GetTermForReportCommandInput,
  type GetTermForReportCommandOutput,
  GetTermForReportCommand,
} from "./commands/GetTermForReportCommand";
import {
  type ListComplianceInquiriesCommandInput,
  type ListComplianceInquiriesCommandOutput,
  ListComplianceInquiriesCommand,
} from "./commands/ListComplianceInquiriesCommand";
import {
  type ListComplianceInquiryQueriesCommandInput,
  type ListComplianceInquiryQueriesCommandOutput,
  ListComplianceInquiryQueriesCommand,
} from "./commands/ListComplianceInquiryQueriesCommand";
import {
  type ListCustomerAgreementsCommandInput,
  type ListCustomerAgreementsCommandOutput,
  ListCustomerAgreementsCommand,
} from "./commands/ListCustomerAgreementsCommand";
import {
  type ListReportsCommandInput,
  type ListReportsCommandOutput,
  ListReportsCommand,
} from "./commands/ListReportsCommand";
import {
  type ListReportVersionsCommandInput,
  type ListReportVersionsCommandOutput,
  ListReportVersionsCommand,
} from "./commands/ListReportVersionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutAccountSettingsCommandInput,
  type PutAccountSettingsCommandOutput,
  PutAccountSettingsCommand,
} from "./commands/PutAccountSettingsCommand";
import {
  type PutComplianceInquiryFeedbackCommandInput,
  type PutComplianceInquiryFeedbackCommandOutput,
  PutComplianceInquiryFeedbackCommand,
} from "./commands/PutComplianceInquiryFeedbackCommand";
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
import { paginateListComplianceInquiries } from "./pagination/ListComplianceInquiriesPaginator";
import { paginateListComplianceInquiryQueries } from "./pagination/ListComplianceInquiryQueriesPaginator";
import { paginateListCustomerAgreements } from "./pagination/ListCustomerAgreementsPaginator";
import { paginateListReports } from "./pagination/ListReportsPaginator";
import { paginateListReportVersions } from "./pagination/ListReportVersionsPaginator";

const commands = {
  CreateComplianceInquiryCommand,
  ExportComplianceInquiryCommand,
  GetAccountSettingsCommand,
  GetComplianceInquiryMetadataCommand,
  GetReportCommand,
  GetReportMetadataCommand,
  GetTermForReportCommand,
  ListComplianceInquiriesCommand,
  ListComplianceInquiryQueriesCommand,
  ListCustomerAgreementsCommand,
  ListReportsCommand,
  ListReportVersionsCommand,
  ListTagsForResourceCommand,
  PutAccountSettingsCommand,
  PutComplianceInquiryFeedbackCommand,
  TagResourceCommand,
  UntagResourceCommand,
};
const paginators = {
  paginateListComplianceInquiries,
  paginateListComplianceInquiryQueries,
  paginateListCustomerAgreements,
  paginateListReports,
  paginateListReportVersions,
};

/**
 * @public
 */
export interface ArtifactRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Artifact {
  /**
   * @see {@link CreateComplianceInquiryCommand}
   */
  createComplianceInquiry(
    args: CreateComplianceInquiryCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<CreateComplianceInquiryCommandOutput>;
  createComplianceInquiry(
    args: CreateComplianceInquiryCommandInput,
    cb: (err: any, data?: CreateComplianceInquiryCommandOutput) => void
  ): void;
  createComplianceInquiry(
    args: CreateComplianceInquiryCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: CreateComplianceInquiryCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportComplianceInquiryCommand}
   */
  exportComplianceInquiry(
    args: ExportComplianceInquiryCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<ExportComplianceInquiryCommandOutput>;
  exportComplianceInquiry(
    args: ExportComplianceInquiryCommandInput,
    cb: (err: any, data?: ExportComplianceInquiryCommandOutput) => void
  ): void;
  exportComplianceInquiry(
    args: ExportComplianceInquiryCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: ExportComplianceInquiryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountSettingsCommand}
   */
  getAccountSettings(): Promise<GetAccountSettingsCommandOutput>;
  getAccountSettings(
    args: GetAccountSettingsCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<GetAccountSettingsCommandOutput>;
  getAccountSettings(
    args: GetAccountSettingsCommandInput,
    cb: (err: any, data?: GetAccountSettingsCommandOutput) => void
  ): void;
  getAccountSettings(
    args: GetAccountSettingsCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: GetAccountSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComplianceInquiryMetadataCommand}
   */
  getComplianceInquiryMetadata(
    args: GetComplianceInquiryMetadataCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<GetComplianceInquiryMetadataCommandOutput>;
  getComplianceInquiryMetadata(
    args: GetComplianceInquiryMetadataCommandInput,
    cb: (err: any, data?: GetComplianceInquiryMetadataCommandOutput) => void
  ): void;
  getComplianceInquiryMetadata(
    args: GetComplianceInquiryMetadataCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: GetComplianceInquiryMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReportCommand}
   */
  getReport(
    args: GetReportCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<GetReportCommandOutput>;
  getReport(
    args: GetReportCommandInput,
    cb: (err: any, data?: GetReportCommandOutput) => void
  ): void;
  getReport(
    args: GetReportCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: GetReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReportMetadataCommand}
   */
  getReportMetadata(
    args: GetReportMetadataCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<GetReportMetadataCommandOutput>;
  getReportMetadata(
    args: GetReportMetadataCommandInput,
    cb: (err: any, data?: GetReportMetadataCommandOutput) => void
  ): void;
  getReportMetadata(
    args: GetReportMetadataCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: GetReportMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTermForReportCommand}
   */
  getTermForReport(
    args: GetTermForReportCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<GetTermForReportCommandOutput>;
  getTermForReport(
    args: GetTermForReportCommandInput,
    cb: (err: any, data?: GetTermForReportCommandOutput) => void
  ): void;
  getTermForReport(
    args: GetTermForReportCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: GetTermForReportCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComplianceInquiriesCommand}
   */
  listComplianceInquiries(): Promise<ListComplianceInquiriesCommandOutput>;
  listComplianceInquiries(
    args: ListComplianceInquiriesCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<ListComplianceInquiriesCommandOutput>;
  listComplianceInquiries(
    args: ListComplianceInquiriesCommandInput,
    cb: (err: any, data?: ListComplianceInquiriesCommandOutput) => void
  ): void;
  listComplianceInquiries(
    args: ListComplianceInquiriesCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: ListComplianceInquiriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComplianceInquiryQueriesCommand}
   */
  listComplianceInquiryQueries(
    args: ListComplianceInquiryQueriesCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<ListComplianceInquiryQueriesCommandOutput>;
  listComplianceInquiryQueries(
    args: ListComplianceInquiryQueriesCommandInput,
    cb: (err: any, data?: ListComplianceInquiryQueriesCommandOutput) => void
  ): void;
  listComplianceInquiryQueries(
    args: ListComplianceInquiryQueriesCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: ListComplianceInquiryQueriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomerAgreementsCommand}
   */
  listCustomerAgreements(): Promise<ListCustomerAgreementsCommandOutput>;
  listCustomerAgreements(
    args: ListCustomerAgreementsCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<ListCustomerAgreementsCommandOutput>;
  listCustomerAgreements(
    args: ListCustomerAgreementsCommandInput,
    cb: (err: any, data?: ListCustomerAgreementsCommandOutput) => void
  ): void;
  listCustomerAgreements(
    args: ListCustomerAgreementsCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: ListCustomerAgreementsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReportsCommand}
   */
  listReports(): Promise<ListReportsCommandOutput>;
  listReports(
    args: ListReportsCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<ListReportsCommandOutput>;
  listReports(
    args: ListReportsCommandInput,
    cb: (err: any, data?: ListReportsCommandOutput) => void
  ): void;
  listReports(
    args: ListReportsCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: ListReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReportVersionsCommand}
   */
  listReportVersions(
    args: ListReportVersionsCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<ListReportVersionsCommandOutput>;
  listReportVersions(
    args: ListReportVersionsCommandInput,
    cb: (err: any, data?: ListReportVersionsCommandOutput) => void
  ): void;
  listReportVersions(
    args: ListReportVersionsCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: ListReportVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountSettingsCommand}
   */
  putAccountSettings(): Promise<PutAccountSettingsCommandOutput>;
  putAccountSettings(
    args: PutAccountSettingsCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<PutAccountSettingsCommandOutput>;
  putAccountSettings(
    args: PutAccountSettingsCommandInput,
    cb: (err: any, data?: PutAccountSettingsCommandOutput) => void
  ): void;
  putAccountSettings(
    args: PutAccountSettingsCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: PutAccountSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutComplianceInquiryFeedbackCommand}
   */
  putComplianceInquiryFeedback(
    args: PutComplianceInquiryFeedbackCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<PutComplianceInquiryFeedbackCommandOutput>;
  putComplianceInquiryFeedback(
    args: PutComplianceInquiryFeedbackCommandInput,
    cb: (err: any, data?: PutComplianceInquiryFeedbackCommandOutput) => void
  ): void;
  putComplianceInquiryFeedback(
    args: PutComplianceInquiryFeedbackCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: PutComplianceInquiryFeedbackCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ArtifactRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ArtifactRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComplianceInquiriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComplianceInquiriesCommandOutput}.
   */
  paginateListComplianceInquiries(
    args?: ListComplianceInquiriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComplianceInquiriesCommandOutput, NonNullable<ListComplianceInquiriesCommandOutput["complianceInquiries"]>[number]>;

  /**
   * @see {@link ListComplianceInquiryQueriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComplianceInquiryQueriesCommandOutput}.
   */
  paginateListComplianceInquiryQueries(
    args: ListComplianceInquiryQueriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComplianceInquiryQueriesCommandOutput, NonNullable<ListComplianceInquiryQueriesCommandOutput["queries"]>[number]>;

  /**
   * @see {@link ListCustomerAgreementsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomerAgreementsCommandOutput}.
   */
  paginateListCustomerAgreements(
    args?: ListCustomerAgreementsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomerAgreementsCommandOutput, NonNullable<ListCustomerAgreementsCommandOutput["customerAgreements"]>[number]>;

  /**
   * @see {@link ListReportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReportsCommandOutput}.
   */
  paginateListReports(
    args?: ListReportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReportsCommandOutput, NonNullable<ListReportsCommandOutput["reports"]>[number]>;

  /**
   * @see {@link ListReportVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReportVersionsCommandOutput}.
   */
  paginateListReportVersions(
    args: ListReportVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReportVersionsCommandOutput, NonNullable<ListReportVersionsCommandOutput["reports"]>[number]>;
}

/**
 * This reference provides descriptions of the low-level AWS Artifact Service API.
 *
 * @public
 */
export class Artifact extends ArtifactClient implements Artifact {}
createAggregatedClient(commands, Artifact, { paginators });
