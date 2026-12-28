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
  type AssociateMemberCommandInput,
  type AssociateMemberCommandOutput,
  AssociateMemberCommand,
} from "./commands/AssociateMemberCommand";
import {
  type BatchAssociateCodeSecurityScanConfigurationCommandInput,
  type BatchAssociateCodeSecurityScanConfigurationCommandOutput,
  BatchAssociateCodeSecurityScanConfigurationCommand,
} from "./commands/BatchAssociateCodeSecurityScanConfigurationCommand";
import {
  type BatchDisassociateCodeSecurityScanConfigurationCommandInput,
  type BatchDisassociateCodeSecurityScanConfigurationCommandOutput,
  BatchDisassociateCodeSecurityScanConfigurationCommand,
} from "./commands/BatchDisassociateCodeSecurityScanConfigurationCommand";
import {
  type BatchGetAccountStatusCommandInput,
  type BatchGetAccountStatusCommandOutput,
  BatchGetAccountStatusCommand,
} from "./commands/BatchGetAccountStatusCommand";
import {
  type BatchGetCodeSnippetCommandInput,
  type BatchGetCodeSnippetCommandOutput,
  BatchGetCodeSnippetCommand,
} from "./commands/BatchGetCodeSnippetCommand";
import {
  type BatchGetFindingDetailsCommandInput,
  type BatchGetFindingDetailsCommandOutput,
  BatchGetFindingDetailsCommand,
} from "./commands/BatchGetFindingDetailsCommand";
import {
  type BatchGetFreeTrialInfoCommandInput,
  type BatchGetFreeTrialInfoCommandOutput,
  BatchGetFreeTrialInfoCommand,
} from "./commands/BatchGetFreeTrialInfoCommand";
import {
  type BatchGetMemberEc2DeepInspectionStatusCommandInput,
  type BatchGetMemberEc2DeepInspectionStatusCommandOutput,
  BatchGetMemberEc2DeepInspectionStatusCommand,
} from "./commands/BatchGetMemberEc2DeepInspectionStatusCommand";
import {
  type BatchUpdateMemberEc2DeepInspectionStatusCommandInput,
  type BatchUpdateMemberEc2DeepInspectionStatusCommandOutput,
  BatchUpdateMemberEc2DeepInspectionStatusCommand,
} from "./commands/BatchUpdateMemberEc2DeepInspectionStatusCommand";
import {
  type CancelFindingsReportCommandInput,
  type CancelFindingsReportCommandOutput,
  CancelFindingsReportCommand,
} from "./commands/CancelFindingsReportCommand";
import {
  type CancelSbomExportCommandInput,
  type CancelSbomExportCommandOutput,
  CancelSbomExportCommand,
} from "./commands/CancelSbomExportCommand";
import {
  type CreateCisScanConfigurationCommandInput,
  type CreateCisScanConfigurationCommandOutput,
  CreateCisScanConfigurationCommand,
} from "./commands/CreateCisScanConfigurationCommand";
import {
  type CreateCodeSecurityIntegrationCommandInput,
  type CreateCodeSecurityIntegrationCommandOutput,
  CreateCodeSecurityIntegrationCommand,
} from "./commands/CreateCodeSecurityIntegrationCommand";
import {
  type CreateCodeSecurityScanConfigurationCommandInput,
  type CreateCodeSecurityScanConfigurationCommandOutput,
  CreateCodeSecurityScanConfigurationCommand,
} from "./commands/CreateCodeSecurityScanConfigurationCommand";
import {
  type CreateConnectorCommandInput,
  type CreateConnectorCommandOutput,
  CreateConnectorCommand,
} from "./commands/CreateConnectorCommand";
import {
  type CreateFilterCommandInput,
  type CreateFilterCommandOutput,
  CreateFilterCommand,
} from "./commands/CreateFilterCommand";
import {
  type CreateFindingsReportCommandInput,
  type CreateFindingsReportCommandOutput,
  CreateFindingsReportCommand,
} from "./commands/CreateFindingsReportCommand";
import {
  type CreateSbomExportCommandInput,
  type CreateSbomExportCommandOutput,
  CreateSbomExportCommand,
} from "./commands/CreateSbomExportCommand";
import {
  type DeleteCisScanConfigurationCommandInput,
  type DeleteCisScanConfigurationCommandOutput,
  DeleteCisScanConfigurationCommand,
} from "./commands/DeleteCisScanConfigurationCommand";
import {
  type DeleteCodeSecurityIntegrationCommandInput,
  type DeleteCodeSecurityIntegrationCommandOutput,
  DeleteCodeSecurityIntegrationCommand,
} from "./commands/DeleteCodeSecurityIntegrationCommand";
import {
  type DeleteCodeSecurityScanConfigurationCommandInput,
  type DeleteCodeSecurityScanConfigurationCommandOutput,
  DeleteCodeSecurityScanConfigurationCommand,
} from "./commands/DeleteCodeSecurityScanConfigurationCommand";
import {
  type DeleteConnectorCommandInput,
  type DeleteConnectorCommandOutput,
  DeleteConnectorCommand,
} from "./commands/DeleteConnectorCommand";
import {
  type DeleteFilterCommandInput,
  type DeleteFilterCommandOutput,
  DeleteFilterCommand,
} from "./commands/DeleteFilterCommand";
import {
  type DescribeOrganizationConfigurationCommandInput,
  type DescribeOrganizationConfigurationCommandOutput,
  DescribeOrganizationConfigurationCommand,
} from "./commands/DescribeOrganizationConfigurationCommand";
import { type DisableCommandInput, type DisableCommandOutput, DisableCommand } from "./commands/DisableCommand";
import {
  type DisableDelegatedAdminAccountCommandInput,
  type DisableDelegatedAdminAccountCommandOutput,
  DisableDelegatedAdminAccountCommand,
} from "./commands/DisableDelegatedAdminAccountCommand";
import {
  type DisassociateMemberCommandInput,
  type DisassociateMemberCommandOutput,
  DisassociateMemberCommand,
} from "./commands/DisassociateMemberCommand";
import { type EnableCommandInput, type EnableCommandOutput, EnableCommand } from "./commands/EnableCommand";
import {
  type EnableDelegatedAdminAccountCommandInput,
  type EnableDelegatedAdminAccountCommandOutput,
  EnableDelegatedAdminAccountCommand,
} from "./commands/EnableDelegatedAdminAccountCommand";
import {
  type GetCisScanReportCommandInput,
  type GetCisScanReportCommandOutput,
  GetCisScanReportCommand,
} from "./commands/GetCisScanReportCommand";
import {
  type GetCisScanResultDetailsCommandInput,
  type GetCisScanResultDetailsCommandOutput,
  GetCisScanResultDetailsCommand,
} from "./commands/GetCisScanResultDetailsCommand";
import {
  type GetClustersForImageCommandInput,
  type GetClustersForImageCommandOutput,
  GetClustersForImageCommand,
} from "./commands/GetClustersForImageCommand";
import {
  type GetCodeSecurityIntegrationCommandInput,
  type GetCodeSecurityIntegrationCommandOutput,
  GetCodeSecurityIntegrationCommand,
} from "./commands/GetCodeSecurityIntegrationCommand";
import {
  type GetCodeSecurityScanCommandInput,
  type GetCodeSecurityScanCommandOutput,
  GetCodeSecurityScanCommand,
} from "./commands/GetCodeSecurityScanCommand";
import {
  type GetCodeSecurityScanConfigurationCommandInput,
  type GetCodeSecurityScanConfigurationCommandOutput,
  GetCodeSecurityScanConfigurationCommand,
} from "./commands/GetCodeSecurityScanConfigurationCommand";
import {
  type GetConfigurationCommandInput,
  type GetConfigurationCommandOutput,
  GetConfigurationCommand,
} from "./commands/GetConfigurationCommand";
import {
  type GetDelegatedAdminAccountCommandInput,
  type GetDelegatedAdminAccountCommandOutput,
  GetDelegatedAdminAccountCommand,
} from "./commands/GetDelegatedAdminAccountCommand";
import {
  type GetEc2DeepInspectionConfigurationCommandInput,
  type GetEc2DeepInspectionConfigurationCommandOutput,
  GetEc2DeepInspectionConfigurationCommand,
} from "./commands/GetEc2DeepInspectionConfigurationCommand";
import {
  type GetEncryptionKeyCommandInput,
  type GetEncryptionKeyCommandOutput,
  GetEncryptionKeyCommand,
} from "./commands/GetEncryptionKeyCommand";
import {
  type GetFindingsReportStatusCommandInput,
  type GetFindingsReportStatusCommandOutput,
  GetFindingsReportStatusCommand,
} from "./commands/GetFindingsReportStatusCommand";
import { type GetMemberCommandInput, type GetMemberCommandOutput, GetMemberCommand } from "./commands/GetMemberCommand";
import {
  type GetOnDemandScanStatusCommandInput,
  type GetOnDemandScanStatusCommandOutput,
  GetOnDemandScanStatusCommand,
} from "./commands/GetOnDemandScanStatusCommand";
import {
  type GetSbomExportCommandInput,
  type GetSbomExportCommandOutput,
  GetSbomExportCommand,
} from "./commands/GetSbomExportCommand";
import {
  type ListAccountPermissionsCommandInput,
  type ListAccountPermissionsCommandOutput,
  ListAccountPermissionsCommand,
} from "./commands/ListAccountPermissionsCommand";
import {
  type ListCisScanConfigurationsCommandInput,
  type ListCisScanConfigurationsCommandOutput,
  ListCisScanConfigurationsCommand,
} from "./commands/ListCisScanConfigurationsCommand";
import {
  type ListCisScanResultsAggregatedByChecksCommandInput,
  type ListCisScanResultsAggregatedByChecksCommandOutput,
  ListCisScanResultsAggregatedByChecksCommand,
} from "./commands/ListCisScanResultsAggregatedByChecksCommand";
import {
  type ListCisScanResultsAggregatedByTargetResourceCommandInput,
  type ListCisScanResultsAggregatedByTargetResourceCommandOutput,
  ListCisScanResultsAggregatedByTargetResourceCommand,
} from "./commands/ListCisScanResultsAggregatedByTargetResourceCommand";
import {
  type ListCisScansCommandInput,
  type ListCisScansCommandOutput,
  ListCisScansCommand,
} from "./commands/ListCisScansCommand";
import {
  type ListCodeSecurityIntegrationsCommandInput,
  type ListCodeSecurityIntegrationsCommandOutput,
  ListCodeSecurityIntegrationsCommand,
} from "./commands/ListCodeSecurityIntegrationsCommand";
import {
  type ListCodeSecurityScanConfigurationAssociationsCommandInput,
  type ListCodeSecurityScanConfigurationAssociationsCommandOutput,
  ListCodeSecurityScanConfigurationAssociationsCommand,
} from "./commands/ListCodeSecurityScanConfigurationAssociationsCommand";
import {
  type ListCodeSecurityScanConfigurationsCommandInput,
  type ListCodeSecurityScanConfigurationsCommandOutput,
  ListCodeSecurityScanConfigurationsCommand,
} from "./commands/ListCodeSecurityScanConfigurationsCommand";
import {
  type ListConnectorScanConfigurationsCommandInput,
  type ListConnectorScanConfigurationsCommandOutput,
  ListConnectorScanConfigurationsCommand,
} from "./commands/ListConnectorScanConfigurationsCommand";
import {
  type ListConnectorsCommandInput,
  type ListConnectorsCommandOutput,
  ListConnectorsCommand,
} from "./commands/ListConnectorsCommand";
import {
  type ListCoverageCommandInput,
  type ListCoverageCommandOutput,
  ListCoverageCommand,
} from "./commands/ListCoverageCommand";
import {
  type ListCoverageStatisticsCommandInput,
  type ListCoverageStatisticsCommandOutput,
  ListCoverageStatisticsCommand,
} from "./commands/ListCoverageStatisticsCommand";
import {
  type ListDelegatedAdminAccountsCommandInput,
  type ListDelegatedAdminAccountsCommandOutput,
  ListDelegatedAdminAccountsCommand,
} from "./commands/ListDelegatedAdminAccountsCommand";
import {
  type ListFiltersCommandInput,
  type ListFiltersCommandOutput,
  ListFiltersCommand,
} from "./commands/ListFiltersCommand";
import {
  type ListFindingAggregationsCommandInput,
  type ListFindingAggregationsCommandOutput,
  ListFindingAggregationsCommand,
} from "./commands/ListFindingAggregationsCommand";
import {
  type ListFindingsCommandInput,
  type ListFindingsCommandOutput,
  ListFindingsCommand,
} from "./commands/ListFindingsCommand";
import {
  type ListMembersCommandInput,
  type ListMembersCommandOutput,
  ListMembersCommand,
} from "./commands/ListMembersCommand";
import {
  type ListOnDemandScansCommandInput,
  type ListOnDemandScansCommandOutput,
  ListOnDemandScansCommand,
} from "./commands/ListOnDemandScansCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListUsageTotalsCommandInput,
  type ListUsageTotalsCommandOutput,
  ListUsageTotalsCommand,
} from "./commands/ListUsageTotalsCommand";
import {
  type ResetEncryptionKeyCommandInput,
  type ResetEncryptionKeyCommandOutput,
  ResetEncryptionKeyCommand,
} from "./commands/ResetEncryptionKeyCommand";
import {
  type SearchVulnerabilitiesCommandInput,
  type SearchVulnerabilitiesCommandOutput,
  SearchVulnerabilitiesCommand,
} from "./commands/SearchVulnerabilitiesCommand";
import {
  type SendCisSessionHealthCommandInput,
  type SendCisSessionHealthCommandOutput,
  SendCisSessionHealthCommand,
} from "./commands/SendCisSessionHealthCommand";
import {
  type SendCisSessionTelemetryCommandInput,
  type SendCisSessionTelemetryCommandOutput,
  SendCisSessionTelemetryCommand,
} from "./commands/SendCisSessionTelemetryCommand";
import {
  type StartCisSessionCommandInput,
  type StartCisSessionCommandOutput,
  StartCisSessionCommand,
} from "./commands/StartCisSessionCommand";
import {
  type StartCodeSecurityScanCommandInput,
  type StartCodeSecurityScanCommandOutput,
  StartCodeSecurityScanCommand,
} from "./commands/StartCodeSecurityScanCommand";
import {
  type StartOnDemandScanCommandInput,
  type StartOnDemandScanCommandOutput,
  StartOnDemandScanCommand,
} from "./commands/StartOnDemandScanCommand";
import {
  type StopCisSessionCommandInput,
  type StopCisSessionCommandOutput,
  StopCisSessionCommand,
} from "./commands/StopCisSessionCommand";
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
  type UpdateCisScanConfigurationCommandInput,
  type UpdateCisScanConfigurationCommandOutput,
  UpdateCisScanConfigurationCommand,
} from "./commands/UpdateCisScanConfigurationCommand";
import {
  type UpdateCodeSecurityIntegrationCommandInput,
  type UpdateCodeSecurityIntegrationCommandOutput,
  UpdateCodeSecurityIntegrationCommand,
} from "./commands/UpdateCodeSecurityIntegrationCommand";
import {
  type UpdateCodeSecurityScanConfigurationCommandInput,
  type UpdateCodeSecurityScanConfigurationCommandOutput,
  UpdateCodeSecurityScanConfigurationCommand,
} from "./commands/UpdateCodeSecurityScanConfigurationCommand";
import {
  type UpdateConfigurationCommandInput,
  type UpdateConfigurationCommandOutput,
  UpdateConfigurationCommand,
} from "./commands/UpdateConfigurationCommand";
import {
  type UpdateConnectorCommandInput,
  type UpdateConnectorCommandOutput,
  UpdateConnectorCommand,
} from "./commands/UpdateConnectorCommand";
import {
  type UpdateConnectorScanConfigurationCommandInput,
  type UpdateConnectorScanConfigurationCommandOutput,
  UpdateConnectorScanConfigurationCommand,
} from "./commands/UpdateConnectorScanConfigurationCommand";
import {
  type UpdateEc2DeepInspectionConfigurationCommandInput,
  type UpdateEc2DeepInspectionConfigurationCommandOutput,
  UpdateEc2DeepInspectionConfigurationCommand,
} from "./commands/UpdateEc2DeepInspectionConfigurationCommand";
import {
  type UpdateEncryptionKeyCommandInput,
  type UpdateEncryptionKeyCommandOutput,
  UpdateEncryptionKeyCommand,
} from "./commands/UpdateEncryptionKeyCommand";
import {
  type UpdateFilterCommandInput,
  type UpdateFilterCommandOutput,
  UpdateFilterCommand,
} from "./commands/UpdateFilterCommand";
import {
  type UpdateOrganizationConfigurationCommandInput,
  type UpdateOrganizationConfigurationCommandOutput,
  UpdateOrganizationConfigurationCommand,
} from "./commands/UpdateOrganizationConfigurationCommand";
import {
  type UpdateOrgEc2DeepInspectionConfigurationCommandInput,
  type UpdateOrgEc2DeepInspectionConfigurationCommandOutput,
  UpdateOrgEc2DeepInspectionConfigurationCommand,
} from "./commands/UpdateOrgEc2DeepInspectionConfigurationCommand";
import { Inspector2Client } from "./Inspector2Client";
import type { Inspector2ServiceException } from "./models/Inspector2ServiceException";
import { paginateGetCisScanResultDetails } from "./pagination/GetCisScanResultDetailsPaginator";
import { paginateGetClustersForImage } from "./pagination/GetClustersForImagePaginator";
import { paginateListAccountPermissions } from "./pagination/ListAccountPermissionsPaginator";
import { paginateListCisScanConfigurations } from "./pagination/ListCisScanConfigurationsPaginator";
import {
  paginateListCisScanResultsAggregatedByChecks,
} from "./pagination/ListCisScanResultsAggregatedByChecksPaginator";
import {
  paginateListCisScanResultsAggregatedByTargetResource,
} from "./pagination/ListCisScanResultsAggregatedByTargetResourcePaginator";
import { paginateListCisScans } from "./pagination/ListCisScansPaginator";
import { paginateListConnectorScanConfigurations } from "./pagination/ListConnectorScanConfigurationsPaginator";
import { paginateListConnectors } from "./pagination/ListConnectorsPaginator";
import { paginateListCoverage } from "./pagination/ListCoveragePaginator";
import { paginateListCoverageStatistics } from "./pagination/ListCoverageStatisticsPaginator";
import { paginateListDelegatedAdminAccounts } from "./pagination/ListDelegatedAdminAccountsPaginator";
import { paginateListFilters } from "./pagination/ListFiltersPaginator";
import { paginateListFindingAggregations } from "./pagination/ListFindingAggregationsPaginator";
import { paginateListFindings } from "./pagination/ListFindingsPaginator";
import { paginateListMembers } from "./pagination/ListMembersPaginator";
import { paginateListOnDemandScans } from "./pagination/ListOnDemandScansPaginator";
import { paginateListUsageTotals } from "./pagination/ListUsageTotalsPaginator";
import { paginateSearchVulnerabilities } from "./pagination/SearchVulnerabilitiesPaginator";
import { waitUntilConnectorConnected } from "./waiters/waitForConnectorConnected";
import { waitUntilConnectorDeleted } from "./waiters/waitForConnectorDeleted";
import { waitUntilConnectorEnabled } from "./waiters/waitForConnectorEnabled";

const commands = {
  AssociateMemberCommand,
  BatchAssociateCodeSecurityScanConfigurationCommand,
  BatchDisassociateCodeSecurityScanConfigurationCommand,
  BatchGetAccountStatusCommand,
  BatchGetCodeSnippetCommand,
  BatchGetFindingDetailsCommand,
  BatchGetFreeTrialInfoCommand,
  BatchGetMemberEc2DeepInspectionStatusCommand,
  BatchUpdateMemberEc2DeepInspectionStatusCommand,
  CancelFindingsReportCommand,
  CancelSbomExportCommand,
  CreateCisScanConfigurationCommand,
  CreateCodeSecurityIntegrationCommand,
  CreateCodeSecurityScanConfigurationCommand,
  CreateConnectorCommand,
  CreateFilterCommand,
  CreateFindingsReportCommand,
  CreateSbomExportCommand,
  DeleteCisScanConfigurationCommand,
  DeleteCodeSecurityIntegrationCommand,
  DeleteCodeSecurityScanConfigurationCommand,
  DeleteConnectorCommand,
  DeleteFilterCommand,
  DescribeOrganizationConfigurationCommand,
  DisableCommand,
  DisableDelegatedAdminAccountCommand,
  DisassociateMemberCommand,
  EnableCommand,
  EnableDelegatedAdminAccountCommand,
  GetCisScanReportCommand,
  GetCisScanResultDetailsCommand,
  GetClustersForImageCommand,
  GetCodeSecurityIntegrationCommand,
  GetCodeSecurityScanCommand,
  GetCodeSecurityScanConfigurationCommand,
  GetConfigurationCommand,
  GetDelegatedAdminAccountCommand,
  GetEc2DeepInspectionConfigurationCommand,
  GetEncryptionKeyCommand,
  GetFindingsReportStatusCommand,
  GetMemberCommand,
  GetOnDemandScanStatusCommand,
  GetSbomExportCommand,
  ListAccountPermissionsCommand,
  ListCisScanConfigurationsCommand,
  ListCisScanResultsAggregatedByChecksCommand,
  ListCisScanResultsAggregatedByTargetResourceCommand,
  ListCisScansCommand,
  ListCodeSecurityIntegrationsCommand,
  ListCodeSecurityScanConfigurationAssociationsCommand,
  ListCodeSecurityScanConfigurationsCommand,
  ListConnectorsCommand,
  ListConnectorScanConfigurationsCommand,
  ListCoverageCommand,
  ListCoverageStatisticsCommand,
  ListDelegatedAdminAccountsCommand,
  ListFiltersCommand,
  ListFindingAggregationsCommand,
  ListFindingsCommand,
  ListMembersCommand,
  ListOnDemandScansCommand,
  ListTagsForResourceCommand,
  ListUsageTotalsCommand,
  ResetEncryptionKeyCommand,
  SearchVulnerabilitiesCommand,
  SendCisSessionHealthCommand,
  SendCisSessionTelemetryCommand,
  StartCisSessionCommand,
  StartCodeSecurityScanCommand,
  StartOnDemandScanCommand,
  StopCisSessionCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateCisScanConfigurationCommand,
  UpdateCodeSecurityIntegrationCommand,
  UpdateCodeSecurityScanConfigurationCommand,
  UpdateConfigurationCommand,
  UpdateConnectorCommand,
  UpdateConnectorScanConfigurationCommand,
  UpdateEc2DeepInspectionConfigurationCommand,
  UpdateEncryptionKeyCommand,
  UpdateFilterCommand,
  UpdateOrganizationConfigurationCommand,
  UpdateOrgEc2DeepInspectionConfigurationCommand,
};
const paginators = {
  paginateGetCisScanResultDetails,
  paginateGetClustersForImage,
  paginateListAccountPermissions,
  paginateListCisScanConfigurations,
  paginateListCisScanResultsAggregatedByChecks,
  paginateListCisScanResultsAggregatedByTargetResource,
  paginateListCisScans,
  paginateListConnectors,
  paginateListConnectorScanConfigurations,
  paginateListCoverage,
  paginateListCoverageStatistics,
  paginateListDelegatedAdminAccounts,
  paginateListFilters,
  paginateListFindingAggregations,
  paginateListFindings,
  paginateListMembers,
  paginateListOnDemandScans,
  paginateListUsageTotals,
  paginateSearchVulnerabilities,
};
const waiters = {
  waitUntilConnectorEnabled,
  waitUntilConnectorDeleted,
  waitUntilConnectorConnected,
};

/**
 * @public
 */
export interface Inspector2RequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Inspector2 {
  /**
   * @see {@link AssociateMemberCommand}
   */
  associateMember(
    args: AssociateMemberCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<AssociateMemberCommandOutput>;
  associateMember(
    args: AssociateMemberCommandInput,
    cb: (err: any, data?: AssociateMemberCommandOutput) => void
  ): void;
  associateMember(
    args: AssociateMemberCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: AssociateMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchAssociateCodeSecurityScanConfigurationCommand}
   */
  batchAssociateCodeSecurityScanConfiguration(
    args: BatchAssociateCodeSecurityScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchAssociateCodeSecurityScanConfigurationCommandOutput>;
  batchAssociateCodeSecurityScanConfiguration(
    args: BatchAssociateCodeSecurityScanConfigurationCommandInput,
    cb: (err: any, data?: BatchAssociateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;
  batchAssociateCodeSecurityScanConfiguration(
    args: BatchAssociateCodeSecurityScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchAssociateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDisassociateCodeSecurityScanConfigurationCommand}
   */
  batchDisassociateCodeSecurityScanConfiguration(
    args: BatchDisassociateCodeSecurityScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchDisassociateCodeSecurityScanConfigurationCommandOutput>;
  batchDisassociateCodeSecurityScanConfiguration(
    args: BatchDisassociateCodeSecurityScanConfigurationCommandInput,
    cb: (err: any, data?: BatchDisassociateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;
  batchDisassociateCodeSecurityScanConfiguration(
    args: BatchDisassociateCodeSecurityScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchDisassociateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAccountStatusCommand}
   */
  batchGetAccountStatus(): Promise<BatchGetAccountStatusCommandOutput>;
  batchGetAccountStatus(
    args: BatchGetAccountStatusCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchGetAccountStatusCommandOutput>;
  batchGetAccountStatus(
    args: BatchGetAccountStatusCommandInput,
    cb: (err: any, data?: BatchGetAccountStatusCommandOutput) => void
  ): void;
  batchGetAccountStatus(
    args: BatchGetAccountStatusCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchGetAccountStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetCodeSnippetCommand}
   */
  batchGetCodeSnippet(
    args: BatchGetCodeSnippetCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchGetCodeSnippetCommandOutput>;
  batchGetCodeSnippet(
    args: BatchGetCodeSnippetCommandInput,
    cb: (err: any, data?: BatchGetCodeSnippetCommandOutput) => void
  ): void;
  batchGetCodeSnippet(
    args: BatchGetCodeSnippetCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchGetCodeSnippetCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetFindingDetailsCommand}
   */
  batchGetFindingDetails(
    args: BatchGetFindingDetailsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchGetFindingDetailsCommandOutput>;
  batchGetFindingDetails(
    args: BatchGetFindingDetailsCommandInput,
    cb: (err: any, data?: BatchGetFindingDetailsCommandOutput) => void
  ): void;
  batchGetFindingDetails(
    args: BatchGetFindingDetailsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchGetFindingDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetFreeTrialInfoCommand}
   */
  batchGetFreeTrialInfo(
    args: BatchGetFreeTrialInfoCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchGetFreeTrialInfoCommandOutput>;
  batchGetFreeTrialInfo(
    args: BatchGetFreeTrialInfoCommandInput,
    cb: (err: any, data?: BatchGetFreeTrialInfoCommandOutput) => void
  ): void;
  batchGetFreeTrialInfo(
    args: BatchGetFreeTrialInfoCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchGetFreeTrialInfoCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetMemberEc2DeepInspectionStatusCommand}
   */
  batchGetMemberEc2DeepInspectionStatus(): Promise<BatchGetMemberEc2DeepInspectionStatusCommandOutput>;
  batchGetMemberEc2DeepInspectionStatus(
    args: BatchGetMemberEc2DeepInspectionStatusCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchGetMemberEc2DeepInspectionStatusCommandOutput>;
  batchGetMemberEc2DeepInspectionStatus(
    args: BatchGetMemberEc2DeepInspectionStatusCommandInput,
    cb: (err: any, data?: BatchGetMemberEc2DeepInspectionStatusCommandOutput) => void
  ): void;
  batchGetMemberEc2DeepInspectionStatus(
    args: BatchGetMemberEc2DeepInspectionStatusCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchGetMemberEc2DeepInspectionStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchUpdateMemberEc2DeepInspectionStatusCommand}
   */
  batchUpdateMemberEc2DeepInspectionStatus(
    args: BatchUpdateMemberEc2DeepInspectionStatusCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<BatchUpdateMemberEc2DeepInspectionStatusCommandOutput>;
  batchUpdateMemberEc2DeepInspectionStatus(
    args: BatchUpdateMemberEc2DeepInspectionStatusCommandInput,
    cb: (err: any, data?: BatchUpdateMemberEc2DeepInspectionStatusCommandOutput) => void
  ): void;
  batchUpdateMemberEc2DeepInspectionStatus(
    args: BatchUpdateMemberEc2DeepInspectionStatusCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: BatchUpdateMemberEc2DeepInspectionStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelFindingsReportCommand}
   */
  cancelFindingsReport(
    args: CancelFindingsReportCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CancelFindingsReportCommandOutput>;
  cancelFindingsReport(
    args: CancelFindingsReportCommandInput,
    cb: (err: any, data?: CancelFindingsReportCommandOutput) => void
  ): void;
  cancelFindingsReport(
    args: CancelFindingsReportCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CancelFindingsReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelSbomExportCommand}
   */
  cancelSbomExport(
    args: CancelSbomExportCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CancelSbomExportCommandOutput>;
  cancelSbomExport(
    args: CancelSbomExportCommandInput,
    cb: (err: any, data?: CancelSbomExportCommandOutput) => void
  ): void;
  cancelSbomExport(
    args: CancelSbomExportCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CancelSbomExportCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCisScanConfigurationCommand}
   */
  createCisScanConfiguration(
    args: CreateCisScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CreateCisScanConfigurationCommandOutput>;
  createCisScanConfiguration(
    args: CreateCisScanConfigurationCommandInput,
    cb: (err: any, data?: CreateCisScanConfigurationCommandOutput) => void
  ): void;
  createCisScanConfiguration(
    args: CreateCisScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CreateCisScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCodeSecurityIntegrationCommand}
   */
  createCodeSecurityIntegration(
    args: CreateCodeSecurityIntegrationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CreateCodeSecurityIntegrationCommandOutput>;
  createCodeSecurityIntegration(
    args: CreateCodeSecurityIntegrationCommandInput,
    cb: (err: any, data?: CreateCodeSecurityIntegrationCommandOutput) => void
  ): void;
  createCodeSecurityIntegration(
    args: CreateCodeSecurityIntegrationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CreateCodeSecurityIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCodeSecurityScanConfigurationCommand}
   */
  createCodeSecurityScanConfiguration(
    args: CreateCodeSecurityScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CreateCodeSecurityScanConfigurationCommandOutput>;
  createCodeSecurityScanConfiguration(
    args: CreateCodeSecurityScanConfigurationCommandInput,
    cb: (err: any, data?: CreateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;
  createCodeSecurityScanConfiguration(
    args: CreateCodeSecurityScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CreateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectorCommand}
   */
  createConnector(
    args: CreateConnectorCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CreateConnectorCommandOutput>;
  createConnector(
    args: CreateConnectorCommandInput,
    cb: (err: any, data?: CreateConnectorCommandOutput) => void
  ): void;
  createConnector(
    args: CreateConnectorCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CreateConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFilterCommand}
   */
  createFilter(
    args: CreateFilterCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CreateFilterCommandOutput>;
  createFilter(
    args: CreateFilterCommandInput,
    cb: (err: any, data?: CreateFilterCommandOutput) => void
  ): void;
  createFilter(
    args: CreateFilterCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CreateFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFindingsReportCommand}
   */
  createFindingsReport(
    args: CreateFindingsReportCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CreateFindingsReportCommandOutput>;
  createFindingsReport(
    args: CreateFindingsReportCommandInput,
    cb: (err: any, data?: CreateFindingsReportCommandOutput) => void
  ): void;
  createFindingsReport(
    args: CreateFindingsReportCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CreateFindingsReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSbomExportCommand}
   */
  createSbomExport(
    args: CreateSbomExportCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<CreateSbomExportCommandOutput>;
  createSbomExport(
    args: CreateSbomExportCommandInput,
    cb: (err: any, data?: CreateSbomExportCommandOutput) => void
  ): void;
  createSbomExport(
    args: CreateSbomExportCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: CreateSbomExportCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCisScanConfigurationCommand}
   */
  deleteCisScanConfiguration(
    args: DeleteCisScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DeleteCisScanConfigurationCommandOutput>;
  deleteCisScanConfiguration(
    args: DeleteCisScanConfigurationCommandInput,
    cb: (err: any, data?: DeleteCisScanConfigurationCommandOutput) => void
  ): void;
  deleteCisScanConfiguration(
    args: DeleteCisScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DeleteCisScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCodeSecurityIntegrationCommand}
   */
  deleteCodeSecurityIntegration(
    args: DeleteCodeSecurityIntegrationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DeleteCodeSecurityIntegrationCommandOutput>;
  deleteCodeSecurityIntegration(
    args: DeleteCodeSecurityIntegrationCommandInput,
    cb: (err: any, data?: DeleteCodeSecurityIntegrationCommandOutput) => void
  ): void;
  deleteCodeSecurityIntegration(
    args: DeleteCodeSecurityIntegrationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DeleteCodeSecurityIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCodeSecurityScanConfigurationCommand}
   */
  deleteCodeSecurityScanConfiguration(
    args: DeleteCodeSecurityScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DeleteCodeSecurityScanConfigurationCommandOutput>;
  deleteCodeSecurityScanConfiguration(
    args: DeleteCodeSecurityScanConfigurationCommandInput,
    cb: (err: any, data?: DeleteCodeSecurityScanConfigurationCommandOutput) => void
  ): void;
  deleteCodeSecurityScanConfiguration(
    args: DeleteCodeSecurityScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DeleteCodeSecurityScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectorCommand}
   */
  deleteConnector(
    args: DeleteConnectorCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DeleteConnectorCommandOutput>;
  deleteConnector(
    args: DeleteConnectorCommandInput,
    cb: (err: any, data?: DeleteConnectorCommandOutput) => void
  ): void;
  deleteConnector(
    args: DeleteConnectorCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DeleteConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFilterCommand}
   */
  deleteFilter(
    args: DeleteFilterCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DeleteFilterCommandOutput>;
  deleteFilter(
    args: DeleteFilterCommandInput,
    cb: (err: any, data?: DeleteFilterCommandOutput) => void
  ): void;
  deleteFilter(
    args: DeleteFilterCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DeleteFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOrganizationConfigurationCommand}
   */
  describeOrganizationConfiguration(): Promise<DescribeOrganizationConfigurationCommandOutput>;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DescribeOrganizationConfigurationCommandOutput>;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableCommand}
   */
  disable(): Promise<DisableCommandOutput>;
  disable(
    args: DisableCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DisableCommandOutput>;
  disable(
    args: DisableCommandInput,
    cb: (err: any, data?: DisableCommandOutput) => void
  ): void;
  disable(
    args: DisableCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DisableCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableDelegatedAdminAccountCommand}
   */
  disableDelegatedAdminAccount(
    args: DisableDelegatedAdminAccountCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DisableDelegatedAdminAccountCommandOutput>;
  disableDelegatedAdminAccount(
    args: DisableDelegatedAdminAccountCommandInput,
    cb: (err: any, data?: DisableDelegatedAdminAccountCommandOutput) => void
  ): void;
  disableDelegatedAdminAccount(
    args: DisableDelegatedAdminAccountCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DisableDelegatedAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateMemberCommand}
   */
  disassociateMember(
    args: DisassociateMemberCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<DisassociateMemberCommandOutput>;
  disassociateMember(
    args: DisassociateMemberCommandInput,
    cb: (err: any, data?: DisassociateMemberCommandOutput) => void
  ): void;
  disassociateMember(
    args: DisassociateMemberCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: DisassociateMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableCommand}
   */
  enable(
    args: EnableCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<EnableCommandOutput>;
  enable(
    args: EnableCommandInput,
    cb: (err: any, data?: EnableCommandOutput) => void
  ): void;
  enable(
    args: EnableCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: EnableCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableDelegatedAdminAccountCommand}
   */
  enableDelegatedAdminAccount(
    args: EnableDelegatedAdminAccountCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<EnableDelegatedAdminAccountCommandOutput>;
  enableDelegatedAdminAccount(
    args: EnableDelegatedAdminAccountCommandInput,
    cb: (err: any, data?: EnableDelegatedAdminAccountCommandOutput) => void
  ): void;
  enableDelegatedAdminAccount(
    args: EnableDelegatedAdminAccountCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: EnableDelegatedAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCisScanReportCommand}
   */
  getCisScanReport(
    args: GetCisScanReportCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetCisScanReportCommandOutput>;
  getCisScanReport(
    args: GetCisScanReportCommandInput,
    cb: (err: any, data?: GetCisScanReportCommandOutput) => void
  ): void;
  getCisScanReport(
    args: GetCisScanReportCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetCisScanReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCisScanResultDetailsCommand}
   */
  getCisScanResultDetails(
    args: GetCisScanResultDetailsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetCisScanResultDetailsCommandOutput>;
  getCisScanResultDetails(
    args: GetCisScanResultDetailsCommandInput,
    cb: (err: any, data?: GetCisScanResultDetailsCommandOutput) => void
  ): void;
  getCisScanResultDetails(
    args: GetCisScanResultDetailsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetCisScanResultDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetClustersForImageCommand}
   */
  getClustersForImage(
    args: GetClustersForImageCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetClustersForImageCommandOutput>;
  getClustersForImage(
    args: GetClustersForImageCommandInput,
    cb: (err: any, data?: GetClustersForImageCommandOutput) => void
  ): void;
  getClustersForImage(
    args: GetClustersForImageCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetClustersForImageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeSecurityIntegrationCommand}
   */
  getCodeSecurityIntegration(
    args: GetCodeSecurityIntegrationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetCodeSecurityIntegrationCommandOutput>;
  getCodeSecurityIntegration(
    args: GetCodeSecurityIntegrationCommandInput,
    cb: (err: any, data?: GetCodeSecurityIntegrationCommandOutput) => void
  ): void;
  getCodeSecurityIntegration(
    args: GetCodeSecurityIntegrationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetCodeSecurityIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeSecurityScanCommand}
   */
  getCodeSecurityScan(
    args: GetCodeSecurityScanCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetCodeSecurityScanCommandOutput>;
  getCodeSecurityScan(
    args: GetCodeSecurityScanCommandInput,
    cb: (err: any, data?: GetCodeSecurityScanCommandOutput) => void
  ): void;
  getCodeSecurityScan(
    args: GetCodeSecurityScanCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetCodeSecurityScanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeSecurityScanConfigurationCommand}
   */
  getCodeSecurityScanConfiguration(
    args: GetCodeSecurityScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetCodeSecurityScanConfigurationCommandOutput>;
  getCodeSecurityScanConfiguration(
    args: GetCodeSecurityScanConfigurationCommandInput,
    cb: (err: any, data?: GetCodeSecurityScanConfigurationCommandOutput) => void
  ): void;
  getCodeSecurityScanConfiguration(
    args: GetCodeSecurityScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetCodeSecurityScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigurationCommand}
   */
  getConfiguration(): Promise<GetConfigurationCommandOutput>;
  getConfiguration(
    args: GetConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetConfigurationCommandOutput>;
  getConfiguration(
    args: GetConfigurationCommandInput,
    cb: (err: any, data?: GetConfigurationCommandOutput) => void
  ): void;
  getConfiguration(
    args: GetConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDelegatedAdminAccountCommand}
   */
  getDelegatedAdminAccount(): Promise<GetDelegatedAdminAccountCommandOutput>;
  getDelegatedAdminAccount(
    args: GetDelegatedAdminAccountCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetDelegatedAdminAccountCommandOutput>;
  getDelegatedAdminAccount(
    args: GetDelegatedAdminAccountCommandInput,
    cb: (err: any, data?: GetDelegatedAdminAccountCommandOutput) => void
  ): void;
  getDelegatedAdminAccount(
    args: GetDelegatedAdminAccountCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetDelegatedAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEc2DeepInspectionConfigurationCommand}
   */
  getEc2DeepInspectionConfiguration(): Promise<GetEc2DeepInspectionConfigurationCommandOutput>;
  getEc2DeepInspectionConfiguration(
    args: GetEc2DeepInspectionConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetEc2DeepInspectionConfigurationCommandOutput>;
  getEc2DeepInspectionConfiguration(
    args: GetEc2DeepInspectionConfigurationCommandInput,
    cb: (err: any, data?: GetEc2DeepInspectionConfigurationCommandOutput) => void
  ): void;
  getEc2DeepInspectionConfiguration(
    args: GetEc2DeepInspectionConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetEc2DeepInspectionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEncryptionKeyCommand}
   */
  getEncryptionKey(
    args: GetEncryptionKeyCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetEncryptionKeyCommandOutput>;
  getEncryptionKey(
    args: GetEncryptionKeyCommandInput,
    cb: (err: any, data?: GetEncryptionKeyCommandOutput) => void
  ): void;
  getEncryptionKey(
    args: GetEncryptionKeyCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetEncryptionKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsReportStatusCommand}
   */
  getFindingsReportStatus(): Promise<GetFindingsReportStatusCommandOutput>;
  getFindingsReportStatus(
    args: GetFindingsReportStatusCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetFindingsReportStatusCommandOutput>;
  getFindingsReportStatus(
    args: GetFindingsReportStatusCommandInput,
    cb: (err: any, data?: GetFindingsReportStatusCommandOutput) => void
  ): void;
  getFindingsReportStatus(
    args: GetFindingsReportStatusCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetFindingsReportStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMemberCommand}
   */
  getMember(
    args: GetMemberCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetMemberCommandOutput>;
  getMember(
    args: GetMemberCommandInput,
    cb: (err: any, data?: GetMemberCommandOutput) => void
  ): void;
  getMember(
    args: GetMemberCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOnDemandScanStatusCommand}
   */
  getOnDemandScanStatus(
    args: GetOnDemandScanStatusCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetOnDemandScanStatusCommandOutput>;
  getOnDemandScanStatus(
    args: GetOnDemandScanStatusCommandInput,
    cb: (err: any, data?: GetOnDemandScanStatusCommandOutput) => void
  ): void;
  getOnDemandScanStatus(
    args: GetOnDemandScanStatusCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetOnDemandScanStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSbomExportCommand}
   */
  getSbomExport(
    args: GetSbomExportCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<GetSbomExportCommandOutput>;
  getSbomExport(
    args: GetSbomExportCommandInput,
    cb: (err: any, data?: GetSbomExportCommandOutput) => void
  ): void;
  getSbomExport(
    args: GetSbomExportCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: GetSbomExportCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountPermissionsCommand}
   */
  listAccountPermissions(): Promise<ListAccountPermissionsCommandOutput>;
  listAccountPermissions(
    args: ListAccountPermissionsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListAccountPermissionsCommandOutput>;
  listAccountPermissions(
    args: ListAccountPermissionsCommandInput,
    cb: (err: any, data?: ListAccountPermissionsCommandOutput) => void
  ): void;
  listAccountPermissions(
    args: ListAccountPermissionsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListAccountPermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCisScanConfigurationsCommand}
   */
  listCisScanConfigurations(): Promise<ListCisScanConfigurationsCommandOutput>;
  listCisScanConfigurations(
    args: ListCisScanConfigurationsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCisScanConfigurationsCommandOutput>;
  listCisScanConfigurations(
    args: ListCisScanConfigurationsCommandInput,
    cb: (err: any, data?: ListCisScanConfigurationsCommandOutput) => void
  ): void;
  listCisScanConfigurations(
    args: ListCisScanConfigurationsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCisScanConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCisScanResultsAggregatedByChecksCommand}
   */
  listCisScanResultsAggregatedByChecks(
    args: ListCisScanResultsAggregatedByChecksCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCisScanResultsAggregatedByChecksCommandOutput>;
  listCisScanResultsAggregatedByChecks(
    args: ListCisScanResultsAggregatedByChecksCommandInput,
    cb: (err: any, data?: ListCisScanResultsAggregatedByChecksCommandOutput) => void
  ): void;
  listCisScanResultsAggregatedByChecks(
    args: ListCisScanResultsAggregatedByChecksCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCisScanResultsAggregatedByChecksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCisScanResultsAggregatedByTargetResourceCommand}
   */
  listCisScanResultsAggregatedByTargetResource(
    args: ListCisScanResultsAggregatedByTargetResourceCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCisScanResultsAggregatedByTargetResourceCommandOutput>;
  listCisScanResultsAggregatedByTargetResource(
    args: ListCisScanResultsAggregatedByTargetResourceCommandInput,
    cb: (err: any, data?: ListCisScanResultsAggregatedByTargetResourceCommandOutput) => void
  ): void;
  listCisScanResultsAggregatedByTargetResource(
    args: ListCisScanResultsAggregatedByTargetResourceCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCisScanResultsAggregatedByTargetResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCisScansCommand}
   */
  listCisScans(): Promise<ListCisScansCommandOutput>;
  listCisScans(
    args: ListCisScansCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCisScansCommandOutput>;
  listCisScans(
    args: ListCisScansCommandInput,
    cb: (err: any, data?: ListCisScansCommandOutput) => void
  ): void;
  listCisScans(
    args: ListCisScansCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCisScansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeSecurityIntegrationsCommand}
   */
  listCodeSecurityIntegrations(): Promise<ListCodeSecurityIntegrationsCommandOutput>;
  listCodeSecurityIntegrations(
    args: ListCodeSecurityIntegrationsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCodeSecurityIntegrationsCommandOutput>;
  listCodeSecurityIntegrations(
    args: ListCodeSecurityIntegrationsCommandInput,
    cb: (err: any, data?: ListCodeSecurityIntegrationsCommandOutput) => void
  ): void;
  listCodeSecurityIntegrations(
    args: ListCodeSecurityIntegrationsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCodeSecurityIntegrationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeSecurityScanConfigurationAssociationsCommand}
   */
  listCodeSecurityScanConfigurationAssociations(
    args: ListCodeSecurityScanConfigurationAssociationsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCodeSecurityScanConfigurationAssociationsCommandOutput>;
  listCodeSecurityScanConfigurationAssociations(
    args: ListCodeSecurityScanConfigurationAssociationsCommandInput,
    cb: (err: any, data?: ListCodeSecurityScanConfigurationAssociationsCommandOutput) => void
  ): void;
  listCodeSecurityScanConfigurationAssociations(
    args: ListCodeSecurityScanConfigurationAssociationsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCodeSecurityScanConfigurationAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeSecurityScanConfigurationsCommand}
   */
  listCodeSecurityScanConfigurations(): Promise<ListCodeSecurityScanConfigurationsCommandOutput>;
  listCodeSecurityScanConfigurations(
    args: ListCodeSecurityScanConfigurationsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCodeSecurityScanConfigurationsCommandOutput>;
  listCodeSecurityScanConfigurations(
    args: ListCodeSecurityScanConfigurationsCommandInput,
    cb: (err: any, data?: ListCodeSecurityScanConfigurationsCommandOutput) => void
  ): void;
  listCodeSecurityScanConfigurations(
    args: ListCodeSecurityScanConfigurationsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCodeSecurityScanConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectorsCommand}
   */
  listConnectors(): Promise<ListConnectorsCommandOutput>;
  listConnectors(
    args: ListConnectorsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListConnectorsCommandOutput>;
  listConnectors(
    args: ListConnectorsCommandInput,
    cb: (err: any, data?: ListConnectorsCommandOutput) => void
  ): void;
  listConnectors(
    args: ListConnectorsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectorScanConfigurationsCommand}
   */
  listConnectorScanConfigurations(): Promise<ListConnectorScanConfigurationsCommandOutput>;
  listConnectorScanConfigurations(
    args: ListConnectorScanConfigurationsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListConnectorScanConfigurationsCommandOutput>;
  listConnectorScanConfigurations(
    args: ListConnectorScanConfigurationsCommandInput,
    cb: (err: any, data?: ListConnectorScanConfigurationsCommandOutput) => void
  ): void;
  listConnectorScanConfigurations(
    args: ListConnectorScanConfigurationsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListConnectorScanConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoverageCommand}
   */
  listCoverage(): Promise<ListCoverageCommandOutput>;
  listCoverage(
    args: ListCoverageCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCoverageCommandOutput>;
  listCoverage(
    args: ListCoverageCommandInput,
    cb: (err: any, data?: ListCoverageCommandOutput) => void
  ): void;
  listCoverage(
    args: ListCoverageCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCoverageCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoverageStatisticsCommand}
   */
  listCoverageStatistics(): Promise<ListCoverageStatisticsCommandOutput>;
  listCoverageStatistics(
    args: ListCoverageStatisticsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListCoverageStatisticsCommandOutput>;
  listCoverageStatistics(
    args: ListCoverageStatisticsCommandInput,
    cb: (err: any, data?: ListCoverageStatisticsCommandOutput) => void
  ): void;
  listCoverageStatistics(
    args: ListCoverageStatisticsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListCoverageStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDelegatedAdminAccountsCommand}
   */
  listDelegatedAdminAccounts(): Promise<ListDelegatedAdminAccountsCommandOutput>;
  listDelegatedAdminAccounts(
    args: ListDelegatedAdminAccountsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListDelegatedAdminAccountsCommandOutput>;
  listDelegatedAdminAccounts(
    args: ListDelegatedAdminAccountsCommandInput,
    cb: (err: any, data?: ListDelegatedAdminAccountsCommandOutput) => void
  ): void;
  listDelegatedAdminAccounts(
    args: ListDelegatedAdminAccountsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListDelegatedAdminAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFiltersCommand}
   */
  listFilters(): Promise<ListFiltersCommandOutput>;
  listFilters(
    args: ListFiltersCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListFiltersCommandOutput>;
  listFilters(
    args: ListFiltersCommandInput,
    cb: (err: any, data?: ListFiltersCommandOutput) => void
  ): void;
  listFilters(
    args: ListFiltersCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListFiltersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFindingAggregationsCommand}
   */
  listFindingAggregations(
    args: ListFindingAggregationsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListFindingAggregationsCommandOutput>;
  listFindingAggregations(
    args: ListFindingAggregationsCommandInput,
    cb: (err: any, data?: ListFindingAggregationsCommandOutput) => void
  ): void;
  listFindingAggregations(
    args: ListFindingAggregationsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListFindingAggregationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFindingsCommand}
   */
  listFindings(): Promise<ListFindingsCommandOutput>;
  listFindings(
    args: ListFindingsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListFindingsCommandOutput>;
  listFindings(
    args: ListFindingsCommandInput,
    cb: (err: any, data?: ListFindingsCommandOutput) => void
  ): void;
  listFindings(
    args: ListFindingsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMembersCommand}
   */
  listMembers(): Promise<ListMembersCommandOutput>;
  listMembers(
    args: ListMembersCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListMembersCommandOutput>;
  listMembers(
    args: ListMembersCommandInput,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;
  listMembers(
    args: ListMembersCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOnDemandScansCommand}
   */
  listOnDemandScans(
    args: ListOnDemandScansCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListOnDemandScansCommandOutput>;
  listOnDemandScans(
    args: ListOnDemandScansCommandInput,
    cb: (err: any, data?: ListOnDemandScansCommandOutput) => void
  ): void;
  listOnDemandScans(
    args: ListOnDemandScansCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListOnDemandScansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUsageTotalsCommand}
   */
  listUsageTotals(): Promise<ListUsageTotalsCommandOutput>;
  listUsageTotals(
    args: ListUsageTotalsCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ListUsageTotalsCommandOutput>;
  listUsageTotals(
    args: ListUsageTotalsCommandInput,
    cb: (err: any, data?: ListUsageTotalsCommandOutput) => void
  ): void;
  listUsageTotals(
    args: ListUsageTotalsCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ListUsageTotalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetEncryptionKeyCommand}
   */
  resetEncryptionKey(
    args: ResetEncryptionKeyCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<ResetEncryptionKeyCommandOutput>;
  resetEncryptionKey(
    args: ResetEncryptionKeyCommandInput,
    cb: (err: any, data?: ResetEncryptionKeyCommandOutput) => void
  ): void;
  resetEncryptionKey(
    args: ResetEncryptionKeyCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: ResetEncryptionKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchVulnerabilitiesCommand}
   */
  searchVulnerabilities(
    args: SearchVulnerabilitiesCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<SearchVulnerabilitiesCommandOutput>;
  searchVulnerabilities(
    args: SearchVulnerabilitiesCommandInput,
    cb: (err: any, data?: SearchVulnerabilitiesCommandOutput) => void
  ): void;
  searchVulnerabilities(
    args: SearchVulnerabilitiesCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: SearchVulnerabilitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link SendCisSessionHealthCommand}
   */
  sendCisSessionHealth(
    args: SendCisSessionHealthCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<SendCisSessionHealthCommandOutput>;
  sendCisSessionHealth(
    args: SendCisSessionHealthCommandInput,
    cb: (err: any, data?: SendCisSessionHealthCommandOutput) => void
  ): void;
  sendCisSessionHealth(
    args: SendCisSessionHealthCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: SendCisSessionHealthCommandOutput) => void
  ): void;

  /**
   * @see {@link SendCisSessionTelemetryCommand}
   */
  sendCisSessionTelemetry(
    args: SendCisSessionTelemetryCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<SendCisSessionTelemetryCommandOutput>;
  sendCisSessionTelemetry(
    args: SendCisSessionTelemetryCommandInput,
    cb: (err: any, data?: SendCisSessionTelemetryCommandOutput) => void
  ): void;
  sendCisSessionTelemetry(
    args: SendCisSessionTelemetryCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: SendCisSessionTelemetryCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCisSessionCommand}
   */
  startCisSession(
    args: StartCisSessionCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<StartCisSessionCommandOutput>;
  startCisSession(
    args: StartCisSessionCommandInput,
    cb: (err: any, data?: StartCisSessionCommandOutput) => void
  ): void;
  startCisSession(
    args: StartCisSessionCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: StartCisSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCodeSecurityScanCommand}
   */
  startCodeSecurityScan(
    args: StartCodeSecurityScanCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<StartCodeSecurityScanCommandOutput>;
  startCodeSecurityScan(
    args: StartCodeSecurityScanCommandInput,
    cb: (err: any, data?: StartCodeSecurityScanCommandOutput) => void
  ): void;
  startCodeSecurityScan(
    args: StartCodeSecurityScanCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: StartCodeSecurityScanCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOnDemandScanCommand}
   */
  startOnDemandScan(
    args: StartOnDemandScanCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<StartOnDemandScanCommandOutput>;
  startOnDemandScan(
    args: StartOnDemandScanCommandInput,
    cb: (err: any, data?: StartOnDemandScanCommandOutput) => void
  ): void;
  startOnDemandScan(
    args: StartOnDemandScanCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: StartOnDemandScanCommandOutput) => void
  ): void;

  /**
   * @see {@link StopCisSessionCommand}
   */
  stopCisSession(
    args: StopCisSessionCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<StopCisSessionCommandOutput>;
  stopCisSession(
    args: StopCisSessionCommandInput,
    cb: (err: any, data?: StopCisSessionCommandOutput) => void
  ): void;
  stopCisSession(
    args: StopCisSessionCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: StopCisSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCisScanConfigurationCommand}
   */
  updateCisScanConfiguration(
    args: UpdateCisScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateCisScanConfigurationCommandOutput>;
  updateCisScanConfiguration(
    args: UpdateCisScanConfigurationCommandInput,
    cb: (err: any, data?: UpdateCisScanConfigurationCommandOutput) => void
  ): void;
  updateCisScanConfiguration(
    args: UpdateCisScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateCisScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCodeSecurityIntegrationCommand}
   */
  updateCodeSecurityIntegration(
    args: UpdateCodeSecurityIntegrationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateCodeSecurityIntegrationCommandOutput>;
  updateCodeSecurityIntegration(
    args: UpdateCodeSecurityIntegrationCommandInput,
    cb: (err: any, data?: UpdateCodeSecurityIntegrationCommandOutput) => void
  ): void;
  updateCodeSecurityIntegration(
    args: UpdateCodeSecurityIntegrationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateCodeSecurityIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCodeSecurityScanConfigurationCommand}
   */
  updateCodeSecurityScanConfiguration(
    args: UpdateCodeSecurityScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateCodeSecurityScanConfigurationCommandOutput>;
  updateCodeSecurityScanConfiguration(
    args: UpdateCodeSecurityScanConfigurationCommandInput,
    cb: (err: any, data?: UpdateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;
  updateCodeSecurityScanConfiguration(
    args: UpdateCodeSecurityScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateCodeSecurityScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConfigurationCommand}
   */
  updateConfiguration(): Promise<UpdateConfigurationCommandOutput>;
  updateConfiguration(
    args: UpdateConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateConfigurationCommandOutput>;
  updateConfiguration(
    args: UpdateConfigurationCommandInput,
    cb: (err: any, data?: UpdateConfigurationCommandOutput) => void
  ): void;
  updateConfiguration(
    args: UpdateConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectorCommand}
   */
  updateConnector(
    args: UpdateConnectorCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateConnectorCommandOutput>;
  updateConnector(
    args: UpdateConnectorCommandInput,
    cb: (err: any, data?: UpdateConnectorCommandOutput) => void
  ): void;
  updateConnector(
    args: UpdateConnectorCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectorScanConfigurationCommand}
   */
  updateConnectorScanConfiguration(
    args: UpdateConnectorScanConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateConnectorScanConfigurationCommandOutput>;
  updateConnectorScanConfiguration(
    args: UpdateConnectorScanConfigurationCommandInput,
    cb: (err: any, data?: UpdateConnectorScanConfigurationCommandOutput) => void
  ): void;
  updateConnectorScanConfiguration(
    args: UpdateConnectorScanConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateConnectorScanConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEc2DeepInspectionConfigurationCommand}
   */
  updateEc2DeepInspectionConfiguration(): Promise<UpdateEc2DeepInspectionConfigurationCommandOutput>;
  updateEc2DeepInspectionConfiguration(
    args: UpdateEc2DeepInspectionConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateEc2DeepInspectionConfigurationCommandOutput>;
  updateEc2DeepInspectionConfiguration(
    args: UpdateEc2DeepInspectionConfigurationCommandInput,
    cb: (err: any, data?: UpdateEc2DeepInspectionConfigurationCommandOutput) => void
  ): void;
  updateEc2DeepInspectionConfiguration(
    args: UpdateEc2DeepInspectionConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateEc2DeepInspectionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEncryptionKeyCommand}
   */
  updateEncryptionKey(
    args: UpdateEncryptionKeyCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateEncryptionKeyCommandOutput>;
  updateEncryptionKey(
    args: UpdateEncryptionKeyCommandInput,
    cb: (err: any, data?: UpdateEncryptionKeyCommandOutput) => void
  ): void;
  updateEncryptionKey(
    args: UpdateEncryptionKeyCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateEncryptionKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFilterCommand}
   */
  updateFilter(
    args: UpdateFilterCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateFilterCommandOutput>;
  updateFilter(
    args: UpdateFilterCommandInput,
    cb: (err: any, data?: UpdateFilterCommandOutput) => void
  ): void;
  updateFilter(
    args: UpdateFilterCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOrganizationConfigurationCommand}
   */
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateOrganizationConfigurationCommandOutput>;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOrgEc2DeepInspectionConfigurationCommand}
   */
  updateOrgEc2DeepInspectionConfiguration(
    args: UpdateOrgEc2DeepInspectionConfigurationCommandInput,
    options?: Inspector2RequestOptions
  ): Promise<UpdateOrgEc2DeepInspectionConfigurationCommandOutput>;
  updateOrgEc2DeepInspectionConfiguration(
    args: UpdateOrgEc2DeepInspectionConfigurationCommandInput,
    cb: (err: any, data?: UpdateOrgEc2DeepInspectionConfigurationCommandOutput) => void
  ): void;
  updateOrgEc2DeepInspectionConfiguration(
    args: UpdateOrgEc2DeepInspectionConfigurationCommandInput,
    options: Inspector2RequestOptions,
    cb: (err: any, data?: UpdateOrgEc2DeepInspectionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCisScanResultDetailsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCisScanResultDetailsCommandOutput}.
   */
  paginateGetCisScanResultDetails(
    args: GetCisScanResultDetailsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCisScanResultDetailsCommandOutput, NonNullable<GetCisScanResultDetailsCommandOutput["scanResultDetails"]>[number]>;

  /**
   * @see {@link GetClustersForImageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetClustersForImageCommandOutput}.
   */
  paginateGetClustersForImage(
    args: GetClustersForImageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetClustersForImageCommandOutput, NonNullable<GetClustersForImageCommandOutput["cluster"]>[number]>;

  /**
   * @see {@link ListAccountPermissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountPermissionsCommandOutput}.
   */
  paginateListAccountPermissions(
    args?: ListAccountPermissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccountPermissionsCommandOutput, NonNullable<ListAccountPermissionsCommandOutput["permissions"]>[number]>;

  /**
   * @see {@link ListCisScanConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCisScanConfigurationsCommandOutput}.
   */
  paginateListCisScanConfigurations(
    args?: ListCisScanConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCisScanConfigurationsCommandOutput, NonNullable<ListCisScanConfigurationsCommandOutput["scanConfigurations"]>[number]>;

  /**
   * @see {@link ListCisScanResultsAggregatedByChecksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCisScanResultsAggregatedByChecksCommandOutput}.
   */
  paginateListCisScanResultsAggregatedByChecks(
    args: ListCisScanResultsAggregatedByChecksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCisScanResultsAggregatedByChecksCommandOutput, NonNullable<ListCisScanResultsAggregatedByChecksCommandOutput["checkAggregations"]>[number]>;

  /**
   * @see {@link ListCisScanResultsAggregatedByTargetResourceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCisScanResultsAggregatedByTargetResourceCommandOutput}.
   */
  paginateListCisScanResultsAggregatedByTargetResource(
    args: ListCisScanResultsAggregatedByTargetResourceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCisScanResultsAggregatedByTargetResourceCommandOutput, NonNullable<ListCisScanResultsAggregatedByTargetResourceCommandOutput["targetResourceAggregations"]>[number]>;

  /**
   * @see {@link ListCisScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCisScansCommandOutput}.
   */
  paginateListCisScans(
    args?: ListCisScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCisScansCommandOutput, NonNullable<ListCisScansCommandOutput["scans"]>[number]>;

  /**
   * @see {@link ListConnectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectorsCommandOutput}.
   */
  paginateListConnectors(
    args?: ListConnectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectorsCommandOutput, NonNullable<ListConnectorsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListConnectorScanConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectorScanConfigurationsCommandOutput}.
   */
  paginateListConnectorScanConfigurations(
    args?: ListConnectorScanConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectorScanConfigurationsCommandOutput, NonNullable<ListConnectorScanConfigurationsCommandOutput["scanConfigurations"]>[number]>;

  /**
   * @see {@link ListCoverageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoverageCommandOutput}.
   */
  paginateListCoverage(
    args?: ListCoverageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoverageCommandOutput, NonNullable<ListCoverageCommandOutput["coveredResources"]>[number]>;

  /**
   * @see {@link ListCoverageStatisticsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoverageStatisticsCommandOutput}.
   */
  paginateListCoverageStatistics(
    args?: ListCoverageStatisticsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoverageStatisticsCommandOutput, NonNullable<ListCoverageStatisticsCommandOutput["countsByGroup"]>[number]>;

  /**
   * @see {@link ListDelegatedAdminAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDelegatedAdminAccountsCommandOutput}.
   */
  paginateListDelegatedAdminAccounts(
    args?: ListDelegatedAdminAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDelegatedAdminAccountsCommandOutput, NonNullable<ListDelegatedAdminAccountsCommandOutput["delegatedAdminAccounts"]>[number]>;

  /**
   * @see {@link ListFiltersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFiltersCommandOutput}.
   */
  paginateListFilters(
    args?: ListFiltersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFiltersCommandOutput, NonNullable<ListFiltersCommandOutput["filters"]>[number]>;

  /**
   * @see {@link ListFindingAggregationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFindingAggregationsCommandOutput}.
   */
  paginateListFindingAggregations(
    args: ListFindingAggregationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFindingAggregationsCommandOutput, NonNullable<ListFindingAggregationsCommandOutput["responses"]>[number]>;

  /**
   * @see {@link ListFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFindingsCommandOutput}.
   */
  paginateListFindings(
    args?: ListFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["findings"]>[number]>;

  /**
   * @see {@link ListMembersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMembersCommandOutput}.
   */
  paginateListMembers(
    args?: ListMembersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMembersCommandOutput, NonNullable<ListMembersCommandOutput["members"]>[number]>;

  /**
   * @see {@link ListOnDemandScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOnDemandScansCommandOutput}.
   */
  paginateListOnDemandScans(
    args: ListOnDemandScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOnDemandScansCommandOutput, NonNullable<ListOnDemandScansCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListUsageTotalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUsageTotalsCommandOutput}.
   */
  paginateListUsageTotals(
    args?: ListUsageTotalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUsageTotalsCommandOutput, NonNullable<ListUsageTotalsCommandOutput["totals"]>[number]>;

  /**
   * @see {@link SearchVulnerabilitiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchVulnerabilitiesCommandOutput}.
   */
  paginateSearchVulnerabilities(
    args: SearchVulnerabilitiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchVulnerabilitiesCommandOutput, NonNullable<SearchVulnerabilitiesCommandOutput["vulnerabilities"]>[number]>;

  /**
   * @see {@link ListConnectorsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConnectorEnabled(
    args: ListConnectorsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Inspector2>, "client">
  ): Promise<WaiterResult<ListConnectorsCommandOutput>>;

  /**
   * @see {@link ListConnectorsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConnectorDeleted(
    args: ListConnectorsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Inspector2>, "client">
  ): Promise<WaiterResult<ListConnectorsCommandOutput>>;

  /**
   * @see {@link ListConnectorsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConnectorConnected(
    args: ListConnectorsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Inspector2>, "client">
  ): Promise<WaiterResult<ListConnectorsCommandOutput>>;
}

/**
 * Amazon Inspector is a vulnerability discovery service that automates continuous scanning for security vulnerabilities within your
 * Amazon EC2, Amazon ECR, and Amazon Web Services Lambda environments.
 *
 * @public
 */
export class Inspector2 extends Inspector2Client implements Inspector2 {}
createAggregatedClient(commands, Inspector2, { paginators, waiters });
