// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type AcceptAdministratorInvitationCommandInput,
  type AcceptAdministratorInvitationCommandOutput,
  AcceptAdministratorInvitationCommand,
} from "./commands/AcceptAdministratorInvitationCommand";
import {
  type AcceptInvitationCommandInput,
  type AcceptInvitationCommandOutput,
  AcceptInvitationCommand,
} from "./commands/AcceptInvitationCommand";
import {
  type ArchiveFindingsCommandInput,
  type ArchiveFindingsCommandOutput,
  ArchiveFindingsCommand,
} from "./commands/ArchiveFindingsCommand";
import {
  type CreateCustomDetectionRuleAssociationCommandInput,
  type CreateCustomDetectionRuleAssociationCommandOutput,
  CreateCustomDetectionRuleAssociationCommand,
} from "./commands/CreateCustomDetectionRuleAssociationCommand";
import {
  type CreateCustomDetectionRuleOrgConfigurationCommandInput,
  type CreateCustomDetectionRuleOrgConfigurationCommandOutput,
  CreateCustomDetectionRuleOrgConfigurationCommand,
} from "./commands/CreateCustomDetectionRuleOrgConfigurationCommand";
import {
  type CreateDetectorCommandInput,
  type CreateDetectorCommandOutput,
  CreateDetectorCommand,
} from "./commands/CreateDetectorCommand";
import {
  type CreateFilterCommandInput,
  type CreateFilterCommandOutput,
  CreateFilterCommand,
} from "./commands/CreateFilterCommand";
import {
  type CreateInvestigationCommandInput,
  type CreateInvestigationCommandOutput,
  CreateInvestigationCommand,
} from "./commands/CreateInvestigationCommand";
import {
  type CreateIPSetCommandInput,
  type CreateIPSetCommandOutput,
  CreateIPSetCommand,
} from "./commands/CreateIPSetCommand";
import {
  type CreateMalwareProtectionPlanCommandInput,
  type CreateMalwareProtectionPlanCommandOutput,
  CreateMalwareProtectionPlanCommand,
} from "./commands/CreateMalwareProtectionPlanCommand";
import {
  type CreateMembersCommandInput,
  type CreateMembersCommandOutput,
  CreateMembersCommand,
} from "./commands/CreateMembersCommand";
import {
  type CreatePublishingDestinationCommandInput,
  type CreatePublishingDestinationCommandOutput,
  CreatePublishingDestinationCommand,
} from "./commands/CreatePublishingDestinationCommand";
import {
  type CreateSampleFindingsCommandInput,
  type CreateSampleFindingsCommandOutput,
  CreateSampleFindingsCommand,
} from "./commands/CreateSampleFindingsCommand";
import {
  type CreateThreatEntitySetCommandInput,
  type CreateThreatEntitySetCommandOutput,
  CreateThreatEntitySetCommand,
} from "./commands/CreateThreatEntitySetCommand";
import {
  type CreateThreatIntelSetCommandInput,
  type CreateThreatIntelSetCommandOutput,
  CreateThreatIntelSetCommand,
} from "./commands/CreateThreatIntelSetCommand";
import {
  type CreateTrustedEntitySetCommandInput,
  type CreateTrustedEntitySetCommandOutput,
  CreateTrustedEntitySetCommand,
} from "./commands/CreateTrustedEntitySetCommand";
import {
  type DeclineInvitationsCommandInput,
  type DeclineInvitationsCommandOutput,
  DeclineInvitationsCommand,
} from "./commands/DeclineInvitationsCommand";
import {
  type DeleteCustomDetectionRuleAssociationCommandInput,
  type DeleteCustomDetectionRuleAssociationCommandOutput,
  DeleteCustomDetectionRuleAssociationCommand,
} from "./commands/DeleteCustomDetectionRuleAssociationCommand";
import {
  type DeleteCustomDetectionRuleOrgConfigurationCommandInput,
  type DeleteCustomDetectionRuleOrgConfigurationCommandOutput,
  DeleteCustomDetectionRuleOrgConfigurationCommand,
} from "./commands/DeleteCustomDetectionRuleOrgConfigurationCommand";
import {
  type DeleteDetectorCommandInput,
  type DeleteDetectorCommandOutput,
  DeleteDetectorCommand,
} from "./commands/DeleteDetectorCommand";
import {
  type DeleteFilterCommandInput,
  type DeleteFilterCommandOutput,
  DeleteFilterCommand,
} from "./commands/DeleteFilterCommand";
import {
  type DeleteInvitationsCommandInput,
  type DeleteInvitationsCommandOutput,
  DeleteInvitationsCommand,
} from "./commands/DeleteInvitationsCommand";
import {
  type DeleteIPSetCommandInput,
  type DeleteIPSetCommandOutput,
  DeleteIPSetCommand,
} from "./commands/DeleteIPSetCommand";
import {
  type DeleteMalwareProtectionPlanCommandInput,
  type DeleteMalwareProtectionPlanCommandOutput,
  DeleteMalwareProtectionPlanCommand,
} from "./commands/DeleteMalwareProtectionPlanCommand";
import {
  type DeleteMembersCommandInput,
  type DeleteMembersCommandOutput,
  DeleteMembersCommand,
} from "./commands/DeleteMembersCommand";
import {
  type DeletePublishingDestinationCommandInput,
  type DeletePublishingDestinationCommandOutput,
  DeletePublishingDestinationCommand,
} from "./commands/DeletePublishingDestinationCommand";
import {
  type DeleteThreatEntitySetCommandInput,
  type DeleteThreatEntitySetCommandOutput,
  DeleteThreatEntitySetCommand,
} from "./commands/DeleteThreatEntitySetCommand";
import {
  type DeleteThreatIntelSetCommandInput,
  type DeleteThreatIntelSetCommandOutput,
  DeleteThreatIntelSetCommand,
} from "./commands/DeleteThreatIntelSetCommand";
import {
  type DeleteTrustedEntitySetCommandInput,
  type DeleteTrustedEntitySetCommandOutput,
  DeleteTrustedEntitySetCommand,
} from "./commands/DeleteTrustedEntitySetCommand";
import {
  type DescribeMalwareScansCommandInput,
  type DescribeMalwareScansCommandOutput,
  DescribeMalwareScansCommand,
} from "./commands/DescribeMalwareScansCommand";
import {
  type DescribeOrganizationConfigurationCommandInput,
  type DescribeOrganizationConfigurationCommandOutput,
  DescribeOrganizationConfigurationCommand,
} from "./commands/DescribeOrganizationConfigurationCommand";
import {
  type DescribePublishingDestinationCommandInput,
  type DescribePublishingDestinationCommandOutput,
  DescribePublishingDestinationCommand,
} from "./commands/DescribePublishingDestinationCommand";
import {
  type DisableOrganizationAdminAccountCommandInput,
  type DisableOrganizationAdminAccountCommandOutput,
  DisableOrganizationAdminAccountCommand,
} from "./commands/DisableOrganizationAdminAccountCommand";
import {
  type DisassociateFromAdministratorAccountCommandInput,
  type DisassociateFromAdministratorAccountCommandOutput,
  DisassociateFromAdministratorAccountCommand,
} from "./commands/DisassociateFromAdministratorAccountCommand";
import {
  type DisassociateFromMasterAccountCommandInput,
  type DisassociateFromMasterAccountCommandOutput,
  DisassociateFromMasterAccountCommand,
} from "./commands/DisassociateFromMasterAccountCommand";
import {
  type DisassociateMembersCommandInput,
  type DisassociateMembersCommandOutput,
  DisassociateMembersCommand,
} from "./commands/DisassociateMembersCommand";
import {
  type EnableOrganizationAdminAccountCommandInput,
  type EnableOrganizationAdminAccountCommandOutput,
  EnableOrganizationAdminAccountCommand,
} from "./commands/EnableOrganizationAdminAccountCommand";
import {
  type GetAdministratorAccountCommandInput,
  type GetAdministratorAccountCommandOutput,
  GetAdministratorAccountCommand,
} from "./commands/GetAdministratorAccountCommand";
import {
  type GetCoverageStatisticsCommandInput,
  type GetCoverageStatisticsCommandOutput,
  GetCoverageStatisticsCommand,
} from "./commands/GetCoverageStatisticsCommand";
import {
  type GetCustomDetectionRuleAssociationCommandInput,
  type GetCustomDetectionRuleAssociationCommandOutput,
  GetCustomDetectionRuleAssociationCommand,
} from "./commands/GetCustomDetectionRuleAssociationCommand";
import {
  type GetCustomDetectionRuleCommandInput,
  type GetCustomDetectionRuleCommandOutput,
  GetCustomDetectionRuleCommand,
} from "./commands/GetCustomDetectionRuleCommand";
import {
  type GetCustomDetectionRuleOrgConfigurationCommandInput,
  type GetCustomDetectionRuleOrgConfigurationCommandOutput,
  GetCustomDetectionRuleOrgConfigurationCommand,
} from "./commands/GetCustomDetectionRuleOrgConfigurationCommand";
import {
  type GetDetectorCommandInput,
  type GetDetectorCommandOutput,
  GetDetectorCommand,
} from "./commands/GetDetectorCommand";
import { type GetFilterCommandInput, type GetFilterCommandOutput, GetFilterCommand } from "./commands/GetFilterCommand";
import {
  type GetFindingsCommandInput,
  type GetFindingsCommandOutput,
  GetFindingsCommand,
} from "./commands/GetFindingsCommand";
import {
  type GetFindingsStatisticsCommandInput,
  type GetFindingsStatisticsCommandOutput,
  GetFindingsStatisticsCommand,
} from "./commands/GetFindingsStatisticsCommand";
import {
  type GetInvestigationCommandInput,
  type GetInvestigationCommandOutput,
  GetInvestigationCommand,
} from "./commands/GetInvestigationCommand";
import {
  type GetInvitationsCountCommandInput,
  type GetInvitationsCountCommandOutput,
  GetInvitationsCountCommand,
} from "./commands/GetInvitationsCountCommand";
import { type GetIPSetCommandInput, type GetIPSetCommandOutput, GetIPSetCommand } from "./commands/GetIPSetCommand";
import {
  type GetMalwareProtectionPlanCommandInput,
  type GetMalwareProtectionPlanCommandOutput,
  GetMalwareProtectionPlanCommand,
} from "./commands/GetMalwareProtectionPlanCommand";
import {
  type GetMalwareScanCommandInput,
  type GetMalwareScanCommandOutput,
  GetMalwareScanCommand,
} from "./commands/GetMalwareScanCommand";
import {
  type GetMalwareScanSettingsCommandInput,
  type GetMalwareScanSettingsCommandOutput,
  GetMalwareScanSettingsCommand,
} from "./commands/GetMalwareScanSettingsCommand";
import {
  type GetMasterAccountCommandInput,
  type GetMasterAccountCommandOutput,
  GetMasterAccountCommand,
} from "./commands/GetMasterAccountCommand";
import {
  type GetMemberDetectorsCommandInput,
  type GetMemberDetectorsCommandOutput,
  GetMemberDetectorsCommand,
} from "./commands/GetMemberDetectorsCommand";
import {
  type GetMembersCommandInput,
  type GetMembersCommandOutput,
  GetMembersCommand,
} from "./commands/GetMembersCommand";
import {
  type GetOrganizationStatisticsCommandInput,
  type GetOrganizationStatisticsCommandOutput,
  GetOrganizationStatisticsCommand,
} from "./commands/GetOrganizationStatisticsCommand";
import {
  type GetRemainingFreeTrialDaysCommandInput,
  type GetRemainingFreeTrialDaysCommandOutput,
  GetRemainingFreeTrialDaysCommand,
} from "./commands/GetRemainingFreeTrialDaysCommand";
import {
  type GetThreatEntitySetCommandInput,
  type GetThreatEntitySetCommandOutput,
  GetThreatEntitySetCommand,
} from "./commands/GetThreatEntitySetCommand";
import {
  type GetThreatIntelSetCommandInput,
  type GetThreatIntelSetCommandOutput,
  GetThreatIntelSetCommand,
} from "./commands/GetThreatIntelSetCommand";
import {
  type GetTrustedEntitySetCommandInput,
  type GetTrustedEntitySetCommandOutput,
  GetTrustedEntitySetCommand,
} from "./commands/GetTrustedEntitySetCommand";
import {
  type GetUsageStatisticsCommandInput,
  type GetUsageStatisticsCommandOutput,
  GetUsageStatisticsCommand,
} from "./commands/GetUsageStatisticsCommand";
import {
  type InviteMembersCommandInput,
  type InviteMembersCommandOutput,
  InviteMembersCommand,
} from "./commands/InviteMembersCommand";
import {
  type ListCoverageCommandInput,
  type ListCoverageCommandOutput,
  ListCoverageCommand,
} from "./commands/ListCoverageCommand";
import {
  type ListCustomDetectionRuleAssociationsCommandInput,
  type ListCustomDetectionRuleAssociationsCommandOutput,
  ListCustomDetectionRuleAssociationsCommand,
} from "./commands/ListCustomDetectionRuleAssociationsCommand";
import {
  type ListCustomDetectionRuleOrgConfigurationsCommandInput,
  type ListCustomDetectionRuleOrgConfigurationsCommandOutput,
  ListCustomDetectionRuleOrgConfigurationsCommand,
} from "./commands/ListCustomDetectionRuleOrgConfigurationsCommand";
import {
  type ListCustomDetectionRulesCommandInput,
  type ListCustomDetectionRulesCommandOutput,
  ListCustomDetectionRulesCommand,
} from "./commands/ListCustomDetectionRulesCommand";
import {
  type ListDetectorsCommandInput,
  type ListDetectorsCommandOutput,
  ListDetectorsCommand,
} from "./commands/ListDetectorsCommand";
import {
  type ListFiltersCommandInput,
  type ListFiltersCommandOutput,
  ListFiltersCommand,
} from "./commands/ListFiltersCommand";
import {
  type ListFindingsCommandInput,
  type ListFindingsCommandOutput,
  ListFindingsCommand,
} from "./commands/ListFindingsCommand";
import {
  type ListInvestigationRecordsCommandInput,
  type ListInvestigationRecordsCommandOutput,
  ListInvestigationRecordsCommand,
} from "./commands/ListInvestigationRecordsCommand";
import {
  type ListInvestigationsCommandInput,
  type ListInvestigationsCommandOutput,
  ListInvestigationsCommand,
} from "./commands/ListInvestigationsCommand";
import {
  type ListInvitationsCommandInput,
  type ListInvitationsCommandOutput,
  ListInvitationsCommand,
} from "./commands/ListInvitationsCommand";
import {
  type ListIPSetsCommandInput,
  type ListIPSetsCommandOutput,
  ListIPSetsCommand,
} from "./commands/ListIPSetsCommand";
import {
  type ListMalwareProtectionPlansCommandInput,
  type ListMalwareProtectionPlansCommandOutput,
  ListMalwareProtectionPlansCommand,
} from "./commands/ListMalwareProtectionPlansCommand";
import {
  type ListMalwareScansCommandInput,
  type ListMalwareScansCommandOutput,
  ListMalwareScansCommand,
} from "./commands/ListMalwareScansCommand";
import {
  type ListMembersCommandInput,
  type ListMembersCommandOutput,
  ListMembersCommand,
} from "./commands/ListMembersCommand";
import {
  type ListOrganizationAdminAccountsCommandInput,
  type ListOrganizationAdminAccountsCommandOutput,
  ListOrganizationAdminAccountsCommand,
} from "./commands/ListOrganizationAdminAccountsCommand";
import {
  type ListPublishingDestinationsCommandInput,
  type ListPublishingDestinationsCommandOutput,
  ListPublishingDestinationsCommand,
} from "./commands/ListPublishingDestinationsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListThreatEntitySetsCommandInput,
  type ListThreatEntitySetsCommandOutput,
  ListThreatEntitySetsCommand,
} from "./commands/ListThreatEntitySetsCommand";
import {
  type ListThreatIntelSetsCommandInput,
  type ListThreatIntelSetsCommandOutput,
  ListThreatIntelSetsCommand,
} from "./commands/ListThreatIntelSetsCommand";
import {
  type ListTrustedEntitySetsCommandInput,
  type ListTrustedEntitySetsCommandOutput,
  ListTrustedEntitySetsCommand,
} from "./commands/ListTrustedEntitySetsCommand";
import {
  type SendObjectMalwareScanCommandInput,
  type SendObjectMalwareScanCommandOutput,
  SendObjectMalwareScanCommand,
} from "./commands/SendObjectMalwareScanCommand";
import {
  type StartMalwareScanCommandInput,
  type StartMalwareScanCommandOutput,
  StartMalwareScanCommand,
} from "./commands/StartMalwareScanCommand";
import {
  type StartMonitoringMembersCommandInput,
  type StartMonitoringMembersCommandOutput,
  StartMonitoringMembersCommand,
} from "./commands/StartMonitoringMembersCommand";
import {
  type StopMonitoringMembersCommandInput,
  type StopMonitoringMembersCommandOutput,
  StopMonitoringMembersCommand,
} from "./commands/StopMonitoringMembersCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UnarchiveFindingsCommandInput,
  type UnarchiveFindingsCommandOutput,
  UnarchiveFindingsCommand,
} from "./commands/UnarchiveFindingsCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateCustomDetectionRuleAssociationCommandInput,
  type UpdateCustomDetectionRuleAssociationCommandOutput,
  UpdateCustomDetectionRuleAssociationCommand,
} from "./commands/UpdateCustomDetectionRuleAssociationCommand";
import {
  type UpdateCustomDetectionRuleOrgConfigurationCommandInput,
  type UpdateCustomDetectionRuleOrgConfigurationCommandOutput,
  UpdateCustomDetectionRuleOrgConfigurationCommand,
} from "./commands/UpdateCustomDetectionRuleOrgConfigurationCommand";
import {
  type UpdateDetectorCommandInput,
  type UpdateDetectorCommandOutput,
  UpdateDetectorCommand,
} from "./commands/UpdateDetectorCommand";
import {
  type UpdateFilterCommandInput,
  type UpdateFilterCommandOutput,
  UpdateFilterCommand,
} from "./commands/UpdateFilterCommand";
import {
  type UpdateFindingsFeedbackCommandInput,
  type UpdateFindingsFeedbackCommandOutput,
  UpdateFindingsFeedbackCommand,
} from "./commands/UpdateFindingsFeedbackCommand";
import {
  type UpdateIPSetCommandInput,
  type UpdateIPSetCommandOutput,
  UpdateIPSetCommand,
} from "./commands/UpdateIPSetCommand";
import {
  type UpdateMalwareProtectionPlanCommandInput,
  type UpdateMalwareProtectionPlanCommandOutput,
  UpdateMalwareProtectionPlanCommand,
} from "./commands/UpdateMalwareProtectionPlanCommand";
import {
  type UpdateMalwareScanSettingsCommandInput,
  type UpdateMalwareScanSettingsCommandOutput,
  UpdateMalwareScanSettingsCommand,
} from "./commands/UpdateMalwareScanSettingsCommand";
import {
  type UpdateMemberDetectorsCommandInput,
  type UpdateMemberDetectorsCommandOutput,
  UpdateMemberDetectorsCommand,
} from "./commands/UpdateMemberDetectorsCommand";
import {
  type UpdateOrganizationConfigurationCommandInput,
  type UpdateOrganizationConfigurationCommandOutput,
  UpdateOrganizationConfigurationCommand,
} from "./commands/UpdateOrganizationConfigurationCommand";
import {
  type UpdatePublishingDestinationCommandInput,
  type UpdatePublishingDestinationCommandOutput,
  UpdatePublishingDestinationCommand,
} from "./commands/UpdatePublishingDestinationCommand";
import {
  type UpdateThreatEntitySetCommandInput,
  type UpdateThreatEntitySetCommandOutput,
  UpdateThreatEntitySetCommand,
} from "./commands/UpdateThreatEntitySetCommand";
import {
  type UpdateThreatIntelSetCommandInput,
  type UpdateThreatIntelSetCommandOutput,
  UpdateThreatIntelSetCommand,
} from "./commands/UpdateThreatIntelSetCommand";
import {
  type UpdateTrustedEntitySetCommandInput,
  type UpdateTrustedEntitySetCommandOutput,
  UpdateTrustedEntitySetCommand,
} from "./commands/UpdateTrustedEntitySetCommand";
import { GuardDutyClient } from "./GuardDutyClient";
import { paginateDescribeMalwareScans } from "./pagination/DescribeMalwareScansPaginator";
import { paginateDescribeOrganizationConfiguration } from "./pagination/DescribeOrganizationConfigurationPaginator";
import { paginateGetUsageStatistics } from "./pagination/GetUsageStatisticsPaginator";
import { paginateListCoverage } from "./pagination/ListCoveragePaginator";
import { paginateListCustomDetectionRuleAssociations } from "./pagination/ListCustomDetectionRuleAssociationsPaginator";
import {
  paginateListCustomDetectionRuleOrgConfigurations,
} from "./pagination/ListCustomDetectionRuleOrgConfigurationsPaginator";
import { paginateListCustomDetectionRules } from "./pagination/ListCustomDetectionRulesPaginator";
import { paginateListDetectors } from "./pagination/ListDetectorsPaginator";
import { paginateListFilters } from "./pagination/ListFiltersPaginator";
import { paginateListFindings } from "./pagination/ListFindingsPaginator";
import { paginateListInvestigationRecords } from "./pagination/ListInvestigationRecordsPaginator";
import { paginateListInvestigations } from "./pagination/ListInvestigationsPaginator";
import { paginateListInvitations } from "./pagination/ListInvitationsPaginator";
import { paginateListIPSets } from "./pagination/ListIPSetsPaginator";
import { paginateListMalwareScans } from "./pagination/ListMalwareScansPaginator";
import { paginateListMembers } from "./pagination/ListMembersPaginator";
import { paginateListOrganizationAdminAccounts } from "./pagination/ListOrganizationAdminAccountsPaginator";
import { paginateListPublishingDestinations } from "./pagination/ListPublishingDestinationsPaginator";
import { paginateListThreatEntitySets } from "./pagination/ListThreatEntitySetsPaginator";
import { paginateListThreatIntelSets } from "./pagination/ListThreatIntelSetsPaginator";
import { paginateListTrustedEntitySets } from "./pagination/ListTrustedEntitySetsPaginator";

const commands = {
  AcceptAdministratorInvitationCommand,
  AcceptInvitationCommand,
  ArchiveFindingsCommand,
  CreateCustomDetectionRuleAssociationCommand,
  CreateCustomDetectionRuleOrgConfigurationCommand,
  CreateDetectorCommand,
  CreateFilterCommand,
  CreateInvestigationCommand,
  CreateIPSetCommand,
  CreateMalwareProtectionPlanCommand,
  CreateMembersCommand,
  CreatePublishingDestinationCommand,
  CreateSampleFindingsCommand,
  CreateThreatEntitySetCommand,
  CreateThreatIntelSetCommand,
  CreateTrustedEntitySetCommand,
  DeclineInvitationsCommand,
  DeleteCustomDetectionRuleAssociationCommand,
  DeleteCustomDetectionRuleOrgConfigurationCommand,
  DeleteDetectorCommand,
  DeleteFilterCommand,
  DeleteInvitationsCommand,
  DeleteIPSetCommand,
  DeleteMalwareProtectionPlanCommand,
  DeleteMembersCommand,
  DeletePublishingDestinationCommand,
  DeleteThreatEntitySetCommand,
  DeleteThreatIntelSetCommand,
  DeleteTrustedEntitySetCommand,
  DescribeMalwareScansCommand,
  DescribeOrganizationConfigurationCommand,
  DescribePublishingDestinationCommand,
  DisableOrganizationAdminAccountCommand,
  DisassociateFromAdministratorAccountCommand,
  DisassociateFromMasterAccountCommand,
  DisassociateMembersCommand,
  EnableOrganizationAdminAccountCommand,
  GetAdministratorAccountCommand,
  GetCoverageStatisticsCommand,
  GetCustomDetectionRuleCommand,
  GetCustomDetectionRuleAssociationCommand,
  GetCustomDetectionRuleOrgConfigurationCommand,
  GetDetectorCommand,
  GetFilterCommand,
  GetFindingsCommand,
  GetFindingsStatisticsCommand,
  GetInvestigationCommand,
  GetInvitationsCountCommand,
  GetIPSetCommand,
  GetMalwareProtectionPlanCommand,
  GetMalwareScanCommand,
  GetMalwareScanSettingsCommand,
  GetMasterAccountCommand,
  GetMemberDetectorsCommand,
  GetMembersCommand,
  GetOrganizationStatisticsCommand,
  GetRemainingFreeTrialDaysCommand,
  GetThreatEntitySetCommand,
  GetThreatIntelSetCommand,
  GetTrustedEntitySetCommand,
  GetUsageStatisticsCommand,
  InviteMembersCommand,
  ListCoverageCommand,
  ListCustomDetectionRuleAssociationsCommand,
  ListCustomDetectionRuleOrgConfigurationsCommand,
  ListCustomDetectionRulesCommand,
  ListDetectorsCommand,
  ListFiltersCommand,
  ListFindingsCommand,
  ListInvestigationRecordsCommand,
  ListInvestigationsCommand,
  ListInvitationsCommand,
  ListIPSetsCommand,
  ListMalwareProtectionPlansCommand,
  ListMalwareScansCommand,
  ListMembersCommand,
  ListOrganizationAdminAccountsCommand,
  ListPublishingDestinationsCommand,
  ListTagsForResourceCommand,
  ListThreatEntitySetsCommand,
  ListThreatIntelSetsCommand,
  ListTrustedEntitySetsCommand,
  SendObjectMalwareScanCommand,
  StartMalwareScanCommand,
  StartMonitoringMembersCommand,
  StopMonitoringMembersCommand,
  TagResourceCommand,
  UnarchiveFindingsCommand,
  UntagResourceCommand,
  UpdateCustomDetectionRuleAssociationCommand,
  UpdateCustomDetectionRuleOrgConfigurationCommand,
  UpdateDetectorCommand,
  UpdateFilterCommand,
  UpdateFindingsFeedbackCommand,
  UpdateIPSetCommand,
  UpdateMalwareProtectionPlanCommand,
  UpdateMalwareScanSettingsCommand,
  UpdateMemberDetectorsCommand,
  UpdateOrganizationConfigurationCommand,
  UpdatePublishingDestinationCommand,
  UpdateThreatEntitySetCommand,
  UpdateThreatIntelSetCommand,
  UpdateTrustedEntitySetCommand,
};
const paginators = {
  paginateDescribeMalwareScans,
  paginateDescribeOrganizationConfiguration,
  paginateGetUsageStatistics,
  paginateListCoverage,
  paginateListCustomDetectionRuleAssociations,
  paginateListCustomDetectionRuleOrgConfigurations,
  paginateListCustomDetectionRules,
  paginateListDetectors,
  paginateListFilters,
  paginateListFindings,
  paginateListInvestigationRecords,
  paginateListInvestigations,
  paginateListInvitations,
  paginateListIPSets,
  paginateListMalwareScans,
  paginateListMembers,
  paginateListOrganizationAdminAccounts,
  paginateListPublishingDestinations,
  paginateListThreatEntitySets,
  paginateListThreatIntelSets,
  paginateListTrustedEntitySets,
};

/**
 * @public
 */
export interface GuardDutyRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface GuardDuty {
  /**
   * @see {@link AcceptAdministratorInvitationCommand}
   */
  acceptAdministratorInvitation(
    args: AcceptAdministratorInvitationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<AcceptAdministratorInvitationCommandOutput>;
  acceptAdministratorInvitation(
    args: AcceptAdministratorInvitationCommandInput,
    cb: (err: any, data?: AcceptAdministratorInvitationCommandOutput) => void
  ): void;
  acceptAdministratorInvitation(
    args: AcceptAdministratorInvitationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: AcceptAdministratorInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptInvitationCommand}
   */
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<AcceptInvitationCommandOutput>;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link ArchiveFindingsCommand}
   */
  archiveFindings(
    args: ArchiveFindingsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ArchiveFindingsCommandOutput>;
  archiveFindings(
    args: ArchiveFindingsCommandInput,
    cb: (err: any, data?: ArchiveFindingsCommandOutput) => void
  ): void;
  archiveFindings(
    args: ArchiveFindingsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ArchiveFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomDetectionRuleAssociationCommand}
   */
  createCustomDetectionRuleAssociation(
    args: CreateCustomDetectionRuleAssociationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateCustomDetectionRuleAssociationCommandOutput>;
  createCustomDetectionRuleAssociation(
    args: CreateCustomDetectionRuleAssociationCommandInput,
    cb: (err: any, data?: CreateCustomDetectionRuleAssociationCommandOutput) => void
  ): void;
  createCustomDetectionRuleAssociation(
    args: CreateCustomDetectionRuleAssociationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateCustomDetectionRuleAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomDetectionRuleOrgConfigurationCommand}
   */
  createCustomDetectionRuleOrgConfiguration(
    args: CreateCustomDetectionRuleOrgConfigurationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateCustomDetectionRuleOrgConfigurationCommandOutput>;
  createCustomDetectionRuleOrgConfiguration(
    args: CreateCustomDetectionRuleOrgConfigurationCommandInput,
    cb: (err: any, data?: CreateCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;
  createCustomDetectionRuleOrgConfiguration(
    args: CreateCustomDetectionRuleOrgConfigurationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDetectorCommand}
   */
  createDetector(
    args: CreateDetectorCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateDetectorCommandOutput>;
  createDetector(
    args: CreateDetectorCommandInput,
    cb: (err: any, data?: CreateDetectorCommandOutput) => void
  ): void;
  createDetector(
    args: CreateDetectorCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFilterCommand}
   */
  createFilter(
    args: CreateFilterCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateFilterCommandOutput>;
  createFilter(
    args: CreateFilterCommandInput,
    cb: (err: any, data?: CreateFilterCommandOutput) => void
  ): void;
  createFilter(
    args: CreateFilterCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInvestigationCommand}
   */
  createInvestigation(
    args: CreateInvestigationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateInvestigationCommandOutput>;
  createInvestigation(
    args: CreateInvestigationCommandInput,
    cb: (err: any, data?: CreateInvestigationCommandOutput) => void
  ): void;
  createInvestigation(
    args: CreateInvestigationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateInvestigationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIPSetCommand}
   */
  createIPSet(
    args: CreateIPSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateIPSetCommandOutput>;
  createIPSet(
    args: CreateIPSetCommandInput,
    cb: (err: any, data?: CreateIPSetCommandOutput) => void
  ): void;
  createIPSet(
    args: CreateIPSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMalwareProtectionPlanCommand}
   */
  createMalwareProtectionPlan(
    args: CreateMalwareProtectionPlanCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateMalwareProtectionPlanCommandOutput>;
  createMalwareProtectionPlan(
    args: CreateMalwareProtectionPlanCommandInput,
    cb: (err: any, data?: CreateMalwareProtectionPlanCommandOutput) => void
  ): void;
  createMalwareProtectionPlan(
    args: CreateMalwareProtectionPlanCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateMalwareProtectionPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMembersCommand}
   */
  createMembers(
    args: CreateMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateMembersCommandOutput>;
  createMembers(
    args: CreateMembersCommandInput,
    cb: (err: any, data?: CreateMembersCommandOutput) => void
  ): void;
  createMembers(
    args: CreateMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePublishingDestinationCommand}
   */
  createPublishingDestination(
    args: CreatePublishingDestinationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreatePublishingDestinationCommandOutput>;
  createPublishingDestination(
    args: CreatePublishingDestinationCommandInput,
    cb: (err: any, data?: CreatePublishingDestinationCommandOutput) => void
  ): void;
  createPublishingDestination(
    args: CreatePublishingDestinationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreatePublishingDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSampleFindingsCommand}
   */
  createSampleFindings(
    args: CreateSampleFindingsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateSampleFindingsCommandOutput>;
  createSampleFindings(
    args: CreateSampleFindingsCommandInput,
    cb: (err: any, data?: CreateSampleFindingsCommandOutput) => void
  ): void;
  createSampleFindings(
    args: CreateSampleFindingsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateSampleFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateThreatEntitySetCommand}
   */
  createThreatEntitySet(
    args: CreateThreatEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateThreatEntitySetCommandOutput>;
  createThreatEntitySet(
    args: CreateThreatEntitySetCommandInput,
    cb: (err: any, data?: CreateThreatEntitySetCommandOutput) => void
  ): void;
  createThreatEntitySet(
    args: CreateThreatEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateThreatEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateThreatIntelSetCommand}
   */
  createThreatIntelSet(
    args: CreateThreatIntelSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateThreatIntelSetCommandOutput>;
  createThreatIntelSet(
    args: CreateThreatIntelSetCommandInput,
    cb: (err: any, data?: CreateThreatIntelSetCommandOutput) => void
  ): void;
  createThreatIntelSet(
    args: CreateThreatIntelSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateThreatIntelSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrustedEntitySetCommand}
   */
  createTrustedEntitySet(
    args: CreateTrustedEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<CreateTrustedEntitySetCommandOutput>;
  createTrustedEntitySet(
    args: CreateTrustedEntitySetCommandInput,
    cb: (err: any, data?: CreateTrustedEntitySetCommandOutput) => void
  ): void;
  createTrustedEntitySet(
    args: CreateTrustedEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: CreateTrustedEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeclineInvitationsCommand}
   */
  declineInvitations(
    args: DeclineInvitationsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeclineInvitationsCommandOutput>;
  declineInvitations(
    args: DeclineInvitationsCommandInput,
    cb: (err: any, data?: DeclineInvitationsCommandOutput) => void
  ): void;
  declineInvitations(
    args: DeclineInvitationsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeclineInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomDetectionRuleAssociationCommand}
   */
  deleteCustomDetectionRuleAssociation(
    args: DeleteCustomDetectionRuleAssociationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteCustomDetectionRuleAssociationCommandOutput>;
  deleteCustomDetectionRuleAssociation(
    args: DeleteCustomDetectionRuleAssociationCommandInput,
    cb: (err: any, data?: DeleteCustomDetectionRuleAssociationCommandOutput) => void
  ): void;
  deleteCustomDetectionRuleAssociation(
    args: DeleteCustomDetectionRuleAssociationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteCustomDetectionRuleAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomDetectionRuleOrgConfigurationCommand}
   */
  deleteCustomDetectionRuleOrgConfiguration(
    args: DeleteCustomDetectionRuleOrgConfigurationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteCustomDetectionRuleOrgConfigurationCommandOutput>;
  deleteCustomDetectionRuleOrgConfiguration(
    args: DeleteCustomDetectionRuleOrgConfigurationCommandInput,
    cb: (err: any, data?: DeleteCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;
  deleteCustomDetectionRuleOrgConfiguration(
    args: DeleteCustomDetectionRuleOrgConfigurationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDetectorCommand}
   */
  deleteDetector(
    args: DeleteDetectorCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteDetectorCommandOutput>;
  deleteDetector(
    args: DeleteDetectorCommandInput,
    cb: (err: any, data?: DeleteDetectorCommandOutput) => void
  ): void;
  deleteDetector(
    args: DeleteDetectorCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFilterCommand}
   */
  deleteFilter(
    args: DeleteFilterCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteFilterCommandOutput>;
  deleteFilter(
    args: DeleteFilterCommandInput,
    cb: (err: any, data?: DeleteFilterCommandOutput) => void
  ): void;
  deleteFilter(
    args: DeleteFilterCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInvitationsCommand}
   */
  deleteInvitations(
    args: DeleteInvitationsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteInvitationsCommandOutput>;
  deleteInvitations(
    args: DeleteInvitationsCommandInput,
    cb: (err: any, data?: DeleteInvitationsCommandOutput) => void
  ): void;
  deleteInvitations(
    args: DeleteInvitationsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIPSetCommand}
   */
  deleteIPSet(
    args: DeleteIPSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteIPSetCommandOutput>;
  deleteIPSet(
    args: DeleteIPSetCommandInput,
    cb: (err: any, data?: DeleteIPSetCommandOutput) => void
  ): void;
  deleteIPSet(
    args: DeleteIPSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMalwareProtectionPlanCommand}
   */
  deleteMalwareProtectionPlan(
    args: DeleteMalwareProtectionPlanCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteMalwareProtectionPlanCommandOutput>;
  deleteMalwareProtectionPlan(
    args: DeleteMalwareProtectionPlanCommandInput,
    cb: (err: any, data?: DeleteMalwareProtectionPlanCommandOutput) => void
  ): void;
  deleteMalwareProtectionPlan(
    args: DeleteMalwareProtectionPlanCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteMalwareProtectionPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMembersCommand}
   */
  deleteMembers(
    args: DeleteMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteMembersCommandOutput>;
  deleteMembers(
    args: DeleteMembersCommandInput,
    cb: (err: any, data?: DeleteMembersCommandOutput) => void
  ): void;
  deleteMembers(
    args: DeleteMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePublishingDestinationCommand}
   */
  deletePublishingDestination(
    args: DeletePublishingDestinationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeletePublishingDestinationCommandOutput>;
  deletePublishingDestination(
    args: DeletePublishingDestinationCommandInput,
    cb: (err: any, data?: DeletePublishingDestinationCommandOutput) => void
  ): void;
  deletePublishingDestination(
    args: DeletePublishingDestinationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeletePublishingDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteThreatEntitySetCommand}
   */
  deleteThreatEntitySet(
    args: DeleteThreatEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteThreatEntitySetCommandOutput>;
  deleteThreatEntitySet(
    args: DeleteThreatEntitySetCommandInput,
    cb: (err: any, data?: DeleteThreatEntitySetCommandOutput) => void
  ): void;
  deleteThreatEntitySet(
    args: DeleteThreatEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteThreatEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteThreatIntelSetCommand}
   */
  deleteThreatIntelSet(
    args: DeleteThreatIntelSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteThreatIntelSetCommandOutput>;
  deleteThreatIntelSet(
    args: DeleteThreatIntelSetCommandInput,
    cb: (err: any, data?: DeleteThreatIntelSetCommandOutput) => void
  ): void;
  deleteThreatIntelSet(
    args: DeleteThreatIntelSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteThreatIntelSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrustedEntitySetCommand}
   */
  deleteTrustedEntitySet(
    args: DeleteTrustedEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DeleteTrustedEntitySetCommandOutput>;
  deleteTrustedEntitySet(
    args: DeleteTrustedEntitySetCommandInput,
    cb: (err: any, data?: DeleteTrustedEntitySetCommandOutput) => void
  ): void;
  deleteTrustedEntitySet(
    args: DeleteTrustedEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DeleteTrustedEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMalwareScansCommand}
   */
  describeMalwareScans(
    args: DescribeMalwareScansCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DescribeMalwareScansCommandOutput>;
  describeMalwareScans(
    args: DescribeMalwareScansCommandInput,
    cb: (err: any, data?: DescribeMalwareScansCommandOutput) => void
  ): void;
  describeMalwareScans(
    args: DescribeMalwareScansCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DescribeMalwareScansCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOrganizationConfigurationCommand}
   */
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DescribeOrganizationConfigurationCommandOutput>;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePublishingDestinationCommand}
   */
  describePublishingDestination(
    args: DescribePublishingDestinationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DescribePublishingDestinationCommandOutput>;
  describePublishingDestination(
    args: DescribePublishingDestinationCommandInput,
    cb: (err: any, data?: DescribePublishingDestinationCommandOutput) => void
  ): void;
  describePublishingDestination(
    args: DescribePublishingDestinationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DescribePublishingDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableOrganizationAdminAccountCommand}
   */
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DisableOrganizationAdminAccountCommandOutput>;
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: DisableOrganizationAdminAccountCommandOutput) => void
  ): void;
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DisableOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFromAdministratorAccountCommand}
   */
  disassociateFromAdministratorAccount(
    args: DisassociateFromAdministratorAccountCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DisassociateFromAdministratorAccountCommandOutput>;
  disassociateFromAdministratorAccount(
    args: DisassociateFromAdministratorAccountCommandInput,
    cb: (err: any, data?: DisassociateFromAdministratorAccountCommandOutput) => void
  ): void;
  disassociateFromAdministratorAccount(
    args: DisassociateFromAdministratorAccountCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DisassociateFromAdministratorAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFromMasterAccountCommand}
   */
  disassociateFromMasterAccount(
    args: DisassociateFromMasterAccountCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DisassociateFromMasterAccountCommandOutput>;
  disassociateFromMasterAccount(
    args: DisassociateFromMasterAccountCommandInput,
    cb: (err: any, data?: DisassociateFromMasterAccountCommandOutput) => void
  ): void;
  disassociateFromMasterAccount(
    args: DisassociateFromMasterAccountCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DisassociateFromMasterAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateMembersCommand}
   */
  disassociateMembers(
    args: DisassociateMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<DisassociateMembersCommandOutput>;
  disassociateMembers(
    args: DisassociateMembersCommandInput,
    cb: (err: any, data?: DisassociateMembersCommandOutput) => void
  ): void;
  disassociateMembers(
    args: DisassociateMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: DisassociateMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableOrganizationAdminAccountCommand}
   */
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<EnableOrganizationAdminAccountCommandOutput>;
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: EnableOrganizationAdminAccountCommandOutput) => void
  ): void;
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: EnableOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAdministratorAccountCommand}
   */
  getAdministratorAccount(
    args: GetAdministratorAccountCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetAdministratorAccountCommandOutput>;
  getAdministratorAccount(
    args: GetAdministratorAccountCommandInput,
    cb: (err: any, data?: GetAdministratorAccountCommandOutput) => void
  ): void;
  getAdministratorAccount(
    args: GetAdministratorAccountCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetAdministratorAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCoverageStatisticsCommand}
   */
  getCoverageStatistics(
    args: GetCoverageStatisticsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetCoverageStatisticsCommandOutput>;
  getCoverageStatistics(
    args: GetCoverageStatisticsCommandInput,
    cb: (err: any, data?: GetCoverageStatisticsCommandOutput) => void
  ): void;
  getCoverageStatistics(
    args: GetCoverageStatisticsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetCoverageStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCustomDetectionRuleCommand}
   */
  getCustomDetectionRule(
    args: GetCustomDetectionRuleCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetCustomDetectionRuleCommandOutput>;
  getCustomDetectionRule(
    args: GetCustomDetectionRuleCommandInput,
    cb: (err: any, data?: GetCustomDetectionRuleCommandOutput) => void
  ): void;
  getCustomDetectionRule(
    args: GetCustomDetectionRuleCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetCustomDetectionRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCustomDetectionRuleAssociationCommand}
   */
  getCustomDetectionRuleAssociation(
    args: GetCustomDetectionRuleAssociationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetCustomDetectionRuleAssociationCommandOutput>;
  getCustomDetectionRuleAssociation(
    args: GetCustomDetectionRuleAssociationCommandInput,
    cb: (err: any, data?: GetCustomDetectionRuleAssociationCommandOutput) => void
  ): void;
  getCustomDetectionRuleAssociation(
    args: GetCustomDetectionRuleAssociationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetCustomDetectionRuleAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCustomDetectionRuleOrgConfigurationCommand}
   */
  getCustomDetectionRuleOrgConfiguration(
    args: GetCustomDetectionRuleOrgConfigurationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetCustomDetectionRuleOrgConfigurationCommandOutput>;
  getCustomDetectionRuleOrgConfiguration(
    args: GetCustomDetectionRuleOrgConfigurationCommandInput,
    cb: (err: any, data?: GetCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;
  getCustomDetectionRuleOrgConfiguration(
    args: GetCustomDetectionRuleOrgConfigurationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDetectorCommand}
   */
  getDetector(
    args: GetDetectorCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetDetectorCommandOutput>;
  getDetector(
    args: GetDetectorCommandInput,
    cb: (err: any, data?: GetDetectorCommandOutput) => void
  ): void;
  getDetector(
    args: GetDetectorCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFilterCommand}
   */
  getFilter(
    args: GetFilterCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetFilterCommandOutput>;
  getFilter(
    args: GetFilterCommandInput,
    cb: (err: any, data?: GetFilterCommandOutput) => void
  ): void;
  getFilter(
    args: GetFilterCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsCommand}
   */
  getFindings(
    args: GetFindingsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetFindingsCommandOutput>;
  getFindings(
    args: GetFindingsCommandInput,
    cb: (err: any, data?: GetFindingsCommandOutput) => void
  ): void;
  getFindings(
    args: GetFindingsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsStatisticsCommand}
   */
  getFindingsStatistics(
    args: GetFindingsStatisticsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetFindingsStatisticsCommandOutput>;
  getFindingsStatistics(
    args: GetFindingsStatisticsCommandInput,
    cb: (err: any, data?: GetFindingsStatisticsCommandOutput) => void
  ): void;
  getFindingsStatistics(
    args: GetFindingsStatisticsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetFindingsStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvestigationCommand}
   */
  getInvestigation(
    args: GetInvestigationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetInvestigationCommandOutput>;
  getInvestigation(
    args: GetInvestigationCommandInput,
    cb: (err: any, data?: GetInvestigationCommandOutput) => void
  ): void;
  getInvestigation(
    args: GetInvestigationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetInvestigationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvitationsCountCommand}
   */
  getInvitationsCount(): Promise<GetInvitationsCountCommandOutput>;
  getInvitationsCount(
    args: GetInvitationsCountCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetInvitationsCountCommandOutput>;
  getInvitationsCount(
    args: GetInvitationsCountCommandInput,
    cb: (err: any, data?: GetInvitationsCountCommandOutput) => void
  ): void;
  getInvitationsCount(
    args: GetInvitationsCountCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetInvitationsCountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIPSetCommand}
   */
  getIPSet(
    args: GetIPSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetIPSetCommandOutput>;
  getIPSet(
    args: GetIPSetCommandInput,
    cb: (err: any, data?: GetIPSetCommandOutput) => void
  ): void;
  getIPSet(
    args: GetIPSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMalwareProtectionPlanCommand}
   */
  getMalwareProtectionPlan(
    args: GetMalwareProtectionPlanCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetMalwareProtectionPlanCommandOutput>;
  getMalwareProtectionPlan(
    args: GetMalwareProtectionPlanCommandInput,
    cb: (err: any, data?: GetMalwareProtectionPlanCommandOutput) => void
  ): void;
  getMalwareProtectionPlan(
    args: GetMalwareProtectionPlanCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetMalwareProtectionPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMalwareScanCommand}
   */
  getMalwareScan(
    args: GetMalwareScanCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetMalwareScanCommandOutput>;
  getMalwareScan(
    args: GetMalwareScanCommandInput,
    cb: (err: any, data?: GetMalwareScanCommandOutput) => void
  ): void;
  getMalwareScan(
    args: GetMalwareScanCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetMalwareScanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMalwareScanSettingsCommand}
   */
  getMalwareScanSettings(
    args: GetMalwareScanSettingsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetMalwareScanSettingsCommandOutput>;
  getMalwareScanSettings(
    args: GetMalwareScanSettingsCommandInput,
    cb: (err: any, data?: GetMalwareScanSettingsCommandOutput) => void
  ): void;
  getMalwareScanSettings(
    args: GetMalwareScanSettingsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetMalwareScanSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMasterAccountCommand}
   */
  getMasterAccount(
    args: GetMasterAccountCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetMasterAccountCommandOutput>;
  getMasterAccount(
    args: GetMasterAccountCommandInput,
    cb: (err: any, data?: GetMasterAccountCommandOutput) => void
  ): void;
  getMasterAccount(
    args: GetMasterAccountCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetMasterAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMemberDetectorsCommand}
   */
  getMemberDetectors(
    args: GetMemberDetectorsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetMemberDetectorsCommandOutput>;
  getMemberDetectors(
    args: GetMemberDetectorsCommandInput,
    cb: (err: any, data?: GetMemberDetectorsCommandOutput) => void
  ): void;
  getMemberDetectors(
    args: GetMemberDetectorsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetMemberDetectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMembersCommand}
   */
  getMembers(
    args: GetMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetMembersCommandOutput>;
  getMembers(
    args: GetMembersCommandInput,
    cb: (err: any, data?: GetMembersCommandOutput) => void
  ): void;
  getMembers(
    args: GetMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOrganizationStatisticsCommand}
   */
  getOrganizationStatistics(): Promise<GetOrganizationStatisticsCommandOutput>;
  getOrganizationStatistics(
    args: GetOrganizationStatisticsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetOrganizationStatisticsCommandOutput>;
  getOrganizationStatistics(
    args: GetOrganizationStatisticsCommandInput,
    cb: (err: any, data?: GetOrganizationStatisticsCommandOutput) => void
  ): void;
  getOrganizationStatistics(
    args: GetOrganizationStatisticsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetOrganizationStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRemainingFreeTrialDaysCommand}
   */
  getRemainingFreeTrialDays(
    args: GetRemainingFreeTrialDaysCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetRemainingFreeTrialDaysCommandOutput>;
  getRemainingFreeTrialDays(
    args: GetRemainingFreeTrialDaysCommandInput,
    cb: (err: any, data?: GetRemainingFreeTrialDaysCommandOutput) => void
  ): void;
  getRemainingFreeTrialDays(
    args: GetRemainingFreeTrialDaysCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetRemainingFreeTrialDaysCommandOutput) => void
  ): void;

  /**
   * @see {@link GetThreatEntitySetCommand}
   */
  getThreatEntitySet(
    args: GetThreatEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetThreatEntitySetCommandOutput>;
  getThreatEntitySet(
    args: GetThreatEntitySetCommandInput,
    cb: (err: any, data?: GetThreatEntitySetCommandOutput) => void
  ): void;
  getThreatEntitySet(
    args: GetThreatEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetThreatEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetThreatIntelSetCommand}
   */
  getThreatIntelSet(
    args: GetThreatIntelSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetThreatIntelSetCommandOutput>;
  getThreatIntelSet(
    args: GetThreatIntelSetCommandInput,
    cb: (err: any, data?: GetThreatIntelSetCommandOutput) => void
  ): void;
  getThreatIntelSet(
    args: GetThreatIntelSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetThreatIntelSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTrustedEntitySetCommand}
   */
  getTrustedEntitySet(
    args: GetTrustedEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetTrustedEntitySetCommandOutput>;
  getTrustedEntitySet(
    args: GetTrustedEntitySetCommandInput,
    cb: (err: any, data?: GetTrustedEntitySetCommandOutput) => void
  ): void;
  getTrustedEntitySet(
    args: GetTrustedEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetTrustedEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUsageStatisticsCommand}
   */
  getUsageStatistics(
    args: GetUsageStatisticsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<GetUsageStatisticsCommandOutput>;
  getUsageStatistics(
    args: GetUsageStatisticsCommandInput,
    cb: (err: any, data?: GetUsageStatisticsCommandOutput) => void
  ): void;
  getUsageStatistics(
    args: GetUsageStatisticsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: GetUsageStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link InviteMembersCommand}
   */
  inviteMembers(
    args: InviteMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<InviteMembersCommandOutput>;
  inviteMembers(
    args: InviteMembersCommandInput,
    cb: (err: any, data?: InviteMembersCommandOutput) => void
  ): void;
  inviteMembers(
    args: InviteMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: InviteMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoverageCommand}
   */
  listCoverage(
    args: ListCoverageCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListCoverageCommandOutput>;
  listCoverage(
    args: ListCoverageCommandInput,
    cb: (err: any, data?: ListCoverageCommandOutput) => void
  ): void;
  listCoverage(
    args: ListCoverageCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListCoverageCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomDetectionRuleAssociationsCommand}
   */
  listCustomDetectionRuleAssociations(): Promise<ListCustomDetectionRuleAssociationsCommandOutput>;
  listCustomDetectionRuleAssociations(
    args: ListCustomDetectionRuleAssociationsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListCustomDetectionRuleAssociationsCommandOutput>;
  listCustomDetectionRuleAssociations(
    args: ListCustomDetectionRuleAssociationsCommandInput,
    cb: (err: any, data?: ListCustomDetectionRuleAssociationsCommandOutput) => void
  ): void;
  listCustomDetectionRuleAssociations(
    args: ListCustomDetectionRuleAssociationsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListCustomDetectionRuleAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomDetectionRuleOrgConfigurationsCommand}
   */
  listCustomDetectionRuleOrgConfigurations(): Promise<ListCustomDetectionRuleOrgConfigurationsCommandOutput>;
  listCustomDetectionRuleOrgConfigurations(
    args: ListCustomDetectionRuleOrgConfigurationsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListCustomDetectionRuleOrgConfigurationsCommandOutput>;
  listCustomDetectionRuleOrgConfigurations(
    args: ListCustomDetectionRuleOrgConfigurationsCommandInput,
    cb: (err: any, data?: ListCustomDetectionRuleOrgConfigurationsCommandOutput) => void
  ): void;
  listCustomDetectionRuleOrgConfigurations(
    args: ListCustomDetectionRuleOrgConfigurationsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListCustomDetectionRuleOrgConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomDetectionRulesCommand}
   */
  listCustomDetectionRules(): Promise<ListCustomDetectionRulesCommandOutput>;
  listCustomDetectionRules(
    args: ListCustomDetectionRulesCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListCustomDetectionRulesCommandOutput>;
  listCustomDetectionRules(
    args: ListCustomDetectionRulesCommandInput,
    cb: (err: any, data?: ListCustomDetectionRulesCommandOutput) => void
  ): void;
  listCustomDetectionRules(
    args: ListCustomDetectionRulesCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListCustomDetectionRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDetectorsCommand}
   */
  listDetectors(): Promise<ListDetectorsCommandOutput>;
  listDetectors(
    args: ListDetectorsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListDetectorsCommandOutput>;
  listDetectors(
    args: ListDetectorsCommandInput,
    cb: (err: any, data?: ListDetectorsCommandOutput) => void
  ): void;
  listDetectors(
    args: ListDetectorsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListDetectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFiltersCommand}
   */
  listFilters(
    args: ListFiltersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListFiltersCommandOutput>;
  listFilters(
    args: ListFiltersCommandInput,
    cb: (err: any, data?: ListFiltersCommandOutput) => void
  ): void;
  listFilters(
    args: ListFiltersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListFiltersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFindingsCommand}
   */
  listFindings(
    args: ListFindingsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListFindingsCommandOutput>;
  listFindings(
    args: ListFindingsCommandInput,
    cb: (err: any, data?: ListFindingsCommandOutput) => void
  ): void;
  listFindings(
    args: ListFindingsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvestigationRecordsCommand}
   */
  listInvestigationRecords(
    args: ListInvestigationRecordsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListInvestigationRecordsCommandOutput>;
  listInvestigationRecords(
    args: ListInvestigationRecordsCommandInput,
    cb: (err: any, data?: ListInvestigationRecordsCommandOutput) => void
  ): void;
  listInvestigationRecords(
    args: ListInvestigationRecordsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListInvestigationRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvestigationsCommand}
   */
  listInvestigations(
    args: ListInvestigationsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListInvestigationsCommandOutput>;
  listInvestigations(
    args: ListInvestigationsCommandInput,
    cb: (err: any, data?: ListInvestigationsCommandOutput) => void
  ): void;
  listInvestigations(
    args: ListInvestigationsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListInvestigationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvitationsCommand}
   */
  listInvitations(): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;
  listInvitations(
    args: ListInvitationsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIPSetsCommand}
   */
  listIPSets(
    args: ListIPSetsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListIPSetsCommandOutput>;
  listIPSets(
    args: ListIPSetsCommandInput,
    cb: (err: any, data?: ListIPSetsCommandOutput) => void
  ): void;
  listIPSets(
    args: ListIPSetsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListIPSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMalwareProtectionPlansCommand}
   */
  listMalwareProtectionPlans(): Promise<ListMalwareProtectionPlansCommandOutput>;
  listMalwareProtectionPlans(
    args: ListMalwareProtectionPlansCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListMalwareProtectionPlansCommandOutput>;
  listMalwareProtectionPlans(
    args: ListMalwareProtectionPlansCommandInput,
    cb: (err: any, data?: ListMalwareProtectionPlansCommandOutput) => void
  ): void;
  listMalwareProtectionPlans(
    args: ListMalwareProtectionPlansCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListMalwareProtectionPlansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMalwareScansCommand}
   */
  listMalwareScans(): Promise<ListMalwareScansCommandOutput>;
  listMalwareScans(
    args: ListMalwareScansCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListMalwareScansCommandOutput>;
  listMalwareScans(
    args: ListMalwareScansCommandInput,
    cb: (err: any, data?: ListMalwareScansCommandOutput) => void
  ): void;
  listMalwareScans(
    args: ListMalwareScansCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListMalwareScansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMembersCommand}
   */
  listMembers(
    args: ListMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListMembersCommandOutput>;
  listMembers(
    args: ListMembersCommandInput,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;
  listMembers(
    args: ListMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationAdminAccountsCommand}
   */
  listOrganizationAdminAccounts(): Promise<ListOrganizationAdminAccountsCommandOutput>;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListOrganizationAdminAccountsCommandOutput>;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    cb: (err: any, data?: ListOrganizationAdminAccountsCommandOutput) => void
  ): void;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListOrganizationAdminAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPublishingDestinationsCommand}
   */
  listPublishingDestinations(
    args: ListPublishingDestinationsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListPublishingDestinationsCommandOutput>;
  listPublishingDestinations(
    args: ListPublishingDestinationsCommandInput,
    cb: (err: any, data?: ListPublishingDestinationsCommandOutput) => void
  ): void;
  listPublishingDestinations(
    args: ListPublishingDestinationsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListPublishingDestinationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThreatEntitySetsCommand}
   */
  listThreatEntitySets(
    args: ListThreatEntitySetsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListThreatEntitySetsCommandOutput>;
  listThreatEntitySets(
    args: ListThreatEntitySetsCommandInput,
    cb: (err: any, data?: ListThreatEntitySetsCommandOutput) => void
  ): void;
  listThreatEntitySets(
    args: ListThreatEntitySetsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListThreatEntitySetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThreatIntelSetsCommand}
   */
  listThreatIntelSets(
    args: ListThreatIntelSetsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListThreatIntelSetsCommandOutput>;
  listThreatIntelSets(
    args: ListThreatIntelSetsCommandInput,
    cb: (err: any, data?: ListThreatIntelSetsCommandOutput) => void
  ): void;
  listThreatIntelSets(
    args: ListThreatIntelSetsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListThreatIntelSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrustedEntitySetsCommand}
   */
  listTrustedEntitySets(
    args: ListTrustedEntitySetsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<ListTrustedEntitySetsCommandOutput>;
  listTrustedEntitySets(
    args: ListTrustedEntitySetsCommandInput,
    cb: (err: any, data?: ListTrustedEntitySetsCommandOutput) => void
  ): void;
  listTrustedEntitySets(
    args: ListTrustedEntitySetsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: ListTrustedEntitySetsCommandOutput) => void
  ): void;

  /**
   * @see {@link SendObjectMalwareScanCommand}
   */
  sendObjectMalwareScan(): Promise<SendObjectMalwareScanCommandOutput>;
  sendObjectMalwareScan(
    args: SendObjectMalwareScanCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<SendObjectMalwareScanCommandOutput>;
  sendObjectMalwareScan(
    args: SendObjectMalwareScanCommandInput,
    cb: (err: any, data?: SendObjectMalwareScanCommandOutput) => void
  ): void;
  sendObjectMalwareScan(
    args: SendObjectMalwareScanCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: SendObjectMalwareScanCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMalwareScanCommand}
   */
  startMalwareScan(
    args: StartMalwareScanCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<StartMalwareScanCommandOutput>;
  startMalwareScan(
    args: StartMalwareScanCommandInput,
    cb: (err: any, data?: StartMalwareScanCommandOutput) => void
  ): void;
  startMalwareScan(
    args: StartMalwareScanCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: StartMalwareScanCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMonitoringMembersCommand}
   */
  startMonitoringMembers(
    args: StartMonitoringMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<StartMonitoringMembersCommandOutput>;
  startMonitoringMembers(
    args: StartMonitoringMembersCommandInput,
    cb: (err: any, data?: StartMonitoringMembersCommandOutput) => void
  ): void;
  startMonitoringMembers(
    args: StartMonitoringMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: StartMonitoringMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link StopMonitoringMembersCommand}
   */
  stopMonitoringMembers(
    args: StopMonitoringMembersCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<StopMonitoringMembersCommandOutput>;
  stopMonitoringMembers(
    args: StopMonitoringMembersCommandInput,
    cb: (err: any, data?: StopMonitoringMembersCommandOutput) => void
  ): void;
  stopMonitoringMembers(
    args: StopMonitoringMembersCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: StopMonitoringMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UnarchiveFindingsCommand}
   */
  unarchiveFindings(
    args: UnarchiveFindingsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UnarchiveFindingsCommandOutput>;
  unarchiveFindings(
    args: UnarchiveFindingsCommandInput,
    cb: (err: any, data?: UnarchiveFindingsCommandOutput) => void
  ): void;
  unarchiveFindings(
    args: UnarchiveFindingsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UnarchiveFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCustomDetectionRuleAssociationCommand}
   */
  updateCustomDetectionRuleAssociation(
    args: UpdateCustomDetectionRuleAssociationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateCustomDetectionRuleAssociationCommandOutput>;
  updateCustomDetectionRuleAssociation(
    args: UpdateCustomDetectionRuleAssociationCommandInput,
    cb: (err: any, data?: UpdateCustomDetectionRuleAssociationCommandOutput) => void
  ): void;
  updateCustomDetectionRuleAssociation(
    args: UpdateCustomDetectionRuleAssociationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateCustomDetectionRuleAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCustomDetectionRuleOrgConfigurationCommand}
   */
  updateCustomDetectionRuleOrgConfiguration(
    args: UpdateCustomDetectionRuleOrgConfigurationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateCustomDetectionRuleOrgConfigurationCommandOutput>;
  updateCustomDetectionRuleOrgConfiguration(
    args: UpdateCustomDetectionRuleOrgConfigurationCommandInput,
    cb: (err: any, data?: UpdateCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;
  updateCustomDetectionRuleOrgConfiguration(
    args: UpdateCustomDetectionRuleOrgConfigurationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateCustomDetectionRuleOrgConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDetectorCommand}
   */
  updateDetector(
    args: UpdateDetectorCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateDetectorCommandOutput>;
  updateDetector(
    args: UpdateDetectorCommandInput,
    cb: (err: any, data?: UpdateDetectorCommandOutput) => void
  ): void;
  updateDetector(
    args: UpdateDetectorCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateDetectorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFilterCommand}
   */
  updateFilter(
    args: UpdateFilterCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateFilterCommandOutput>;
  updateFilter(
    args: UpdateFilterCommandInput,
    cb: (err: any, data?: UpdateFilterCommandOutput) => void
  ): void;
  updateFilter(
    args: UpdateFilterCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFindingsFeedbackCommand}
   */
  updateFindingsFeedback(
    args: UpdateFindingsFeedbackCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateFindingsFeedbackCommandOutput>;
  updateFindingsFeedback(
    args: UpdateFindingsFeedbackCommandInput,
    cb: (err: any, data?: UpdateFindingsFeedbackCommandOutput) => void
  ): void;
  updateFindingsFeedback(
    args: UpdateFindingsFeedbackCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateFindingsFeedbackCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateIPSetCommand}
   */
  updateIPSet(
    args: UpdateIPSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateIPSetCommandOutput>;
  updateIPSet(
    args: UpdateIPSetCommandInput,
    cb: (err: any, data?: UpdateIPSetCommandOutput) => void
  ): void;
  updateIPSet(
    args: UpdateIPSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateIPSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMalwareProtectionPlanCommand}
   */
  updateMalwareProtectionPlan(
    args: UpdateMalwareProtectionPlanCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateMalwareProtectionPlanCommandOutput>;
  updateMalwareProtectionPlan(
    args: UpdateMalwareProtectionPlanCommandInput,
    cb: (err: any, data?: UpdateMalwareProtectionPlanCommandOutput) => void
  ): void;
  updateMalwareProtectionPlan(
    args: UpdateMalwareProtectionPlanCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateMalwareProtectionPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMalwareScanSettingsCommand}
   */
  updateMalwareScanSettings(
    args: UpdateMalwareScanSettingsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateMalwareScanSettingsCommandOutput>;
  updateMalwareScanSettings(
    args: UpdateMalwareScanSettingsCommandInput,
    cb: (err: any, data?: UpdateMalwareScanSettingsCommandOutput) => void
  ): void;
  updateMalwareScanSettings(
    args: UpdateMalwareScanSettingsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateMalwareScanSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMemberDetectorsCommand}
   */
  updateMemberDetectors(
    args: UpdateMemberDetectorsCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateMemberDetectorsCommandOutput>;
  updateMemberDetectors(
    args: UpdateMemberDetectorsCommandInput,
    cb: (err: any, data?: UpdateMemberDetectorsCommandOutput) => void
  ): void;
  updateMemberDetectors(
    args: UpdateMemberDetectorsCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateMemberDetectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOrganizationConfigurationCommand}
   */
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateOrganizationConfigurationCommandOutput>;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePublishingDestinationCommand}
   */
  updatePublishingDestination(
    args: UpdatePublishingDestinationCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdatePublishingDestinationCommandOutput>;
  updatePublishingDestination(
    args: UpdatePublishingDestinationCommandInput,
    cb: (err: any, data?: UpdatePublishingDestinationCommandOutput) => void
  ): void;
  updatePublishingDestination(
    args: UpdatePublishingDestinationCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdatePublishingDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateThreatEntitySetCommand}
   */
  updateThreatEntitySet(
    args: UpdateThreatEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateThreatEntitySetCommandOutput>;
  updateThreatEntitySet(
    args: UpdateThreatEntitySetCommandInput,
    cb: (err: any, data?: UpdateThreatEntitySetCommandOutput) => void
  ): void;
  updateThreatEntitySet(
    args: UpdateThreatEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateThreatEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateThreatIntelSetCommand}
   */
  updateThreatIntelSet(
    args: UpdateThreatIntelSetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateThreatIntelSetCommandOutput>;
  updateThreatIntelSet(
    args: UpdateThreatIntelSetCommandInput,
    cb: (err: any, data?: UpdateThreatIntelSetCommandOutput) => void
  ): void;
  updateThreatIntelSet(
    args: UpdateThreatIntelSetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateThreatIntelSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrustedEntitySetCommand}
   */
  updateTrustedEntitySet(
    args: UpdateTrustedEntitySetCommandInput,
    options?: GuardDutyRequestOptions
  ): Promise<UpdateTrustedEntitySetCommandOutput>;
  updateTrustedEntitySet(
    args: UpdateTrustedEntitySetCommandInput,
    cb: (err: any, data?: UpdateTrustedEntitySetCommandOutput) => void
  ): void;
  updateTrustedEntitySet(
    args: UpdateTrustedEntitySetCommandInput,
    options: GuardDutyRequestOptions,
    cb: (err: any, data?: UpdateTrustedEntitySetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMalwareScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeMalwareScansCommandOutput}.
   */
  paginateDescribeMalwareScans(
    args: DescribeMalwareScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeMalwareScansCommandOutput, NonNullable<DescribeMalwareScansCommandOutput["Scans"]>[number]>;

  /**
   * @see {@link DescribeOrganizationConfigurationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeOrganizationConfigurationCommandOutput}.
   */
  paginateDescribeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeOrganizationConfigurationCommandOutput>;

  /**
   * @see {@link GetUsageStatisticsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetUsageStatisticsCommandOutput}.
   */
  paginateGetUsageStatistics(
    args: GetUsageStatisticsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetUsageStatisticsCommandOutput>;

  /**
   * @see {@link ListCoverageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoverageCommandOutput}.
   */
  paginateListCoverage(
    args: ListCoverageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoverageCommandOutput, NonNullable<ListCoverageCommandOutput["Resources"]>[number]>;

  /**
   * @see {@link ListCustomDetectionRuleAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomDetectionRuleAssociationsCommandOutput}.
   */
  paginateListCustomDetectionRuleAssociations(
    args?: ListCustomDetectionRuleAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomDetectionRuleAssociationsCommandOutput, NonNullable<ListCustomDetectionRuleAssociationsCommandOutput["RuleAssociations"]>[number]>;

  /**
   * @see {@link ListCustomDetectionRuleOrgConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomDetectionRuleOrgConfigurationsCommandOutput}.
   */
  paginateListCustomDetectionRuleOrgConfigurations(
    args?: ListCustomDetectionRuleOrgConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomDetectionRuleOrgConfigurationsCommandOutput, NonNullable<ListCustomDetectionRuleOrgConfigurationsCommandOutput["Configurations"]>[number]>;

  /**
   * @see {@link ListCustomDetectionRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomDetectionRulesCommandOutput}.
   */
  paginateListCustomDetectionRules(
    args?: ListCustomDetectionRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomDetectionRulesCommandOutput, NonNullable<ListCustomDetectionRulesCommandOutput["Rules"]>[number]>;

  /**
   * @see {@link ListDetectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDetectorsCommandOutput}.
   */
  paginateListDetectors(
    args?: ListDetectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDetectorsCommandOutput, NonNullable<ListDetectorsCommandOutput["DetectorIds"]>[number]>;

  /**
   * @see {@link ListFiltersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFiltersCommandOutput}.
   */
  paginateListFilters(
    args: ListFiltersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFiltersCommandOutput, NonNullable<ListFiltersCommandOutput["FilterNames"]>[number]>;

  /**
   * @see {@link ListFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFindingsCommandOutput}.
   */
  paginateListFindings(
    args: ListFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["FindingIds"]>[number]>;

  /**
   * @see {@link ListInvestigationRecordsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvestigationRecordsCommandOutput}.
   */
  paginateListInvestigationRecords(
    args: ListInvestigationRecordsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInvestigationRecordsCommandOutput, NonNullable<ListInvestigationRecordsCommandOutput["Records"]>[number]>;

  /**
   * @see {@link ListInvestigationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvestigationsCommandOutput}.
   */
  paginateListInvestigations(
    args: ListInvestigationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInvestigationsCommandOutput, NonNullable<ListInvestigationsCommandOutput["Investigations"]>[number]>;

  /**
   * @see {@link ListInvitationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvitationsCommandOutput}.
   */
  paginateListInvitations(
    args?: ListInvitationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInvitationsCommandOutput, NonNullable<ListInvitationsCommandOutput["Invitations"]>[number]>;

  /**
   * @see {@link ListIPSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIPSetsCommandOutput}.
   */
  paginateListIPSets(
    args: ListIPSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIPSetsCommandOutput, NonNullable<ListIPSetsCommandOutput["IpSetIds"]>[number]>;

  /**
   * @see {@link ListMalwareScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMalwareScansCommandOutput}.
   */
  paginateListMalwareScans(
    args?: ListMalwareScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMalwareScansCommandOutput, NonNullable<ListMalwareScansCommandOutput["Scans"]>[number]>;

  /**
   * @see {@link ListMembersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMembersCommandOutput}.
   */
  paginateListMembers(
    args: ListMembersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMembersCommandOutput, NonNullable<ListMembersCommandOutput["Members"]>[number]>;

  /**
   * @see {@link ListOrganizationAdminAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOrganizationAdminAccountsCommandOutput}.
   */
  paginateListOrganizationAdminAccounts(
    args?: ListOrganizationAdminAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOrganizationAdminAccountsCommandOutput, NonNullable<ListOrganizationAdminAccountsCommandOutput["AdminAccounts"]>[number]>;

  /**
   * @see {@link ListPublishingDestinationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPublishingDestinationsCommandOutput}.
   */
  paginateListPublishingDestinations(
    args: ListPublishingDestinationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPublishingDestinationsCommandOutput>;

  /**
   * @see {@link ListThreatEntitySetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThreatEntitySetsCommandOutput}.
   */
  paginateListThreatEntitySets(
    args: ListThreatEntitySetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThreatEntitySetsCommandOutput, NonNullable<ListThreatEntitySetsCommandOutput["ThreatEntitySetIds"]>[number]>;

  /**
   * @see {@link ListThreatIntelSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThreatIntelSetsCommandOutput}.
   */
  paginateListThreatIntelSets(
    args: ListThreatIntelSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThreatIntelSetsCommandOutput, NonNullable<ListThreatIntelSetsCommandOutput["ThreatIntelSetIds"]>[number]>;

  /**
   * @see {@link ListTrustedEntitySetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrustedEntitySetsCommandOutput}.
   */
  paginateListTrustedEntitySets(
    args: ListTrustedEntitySetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrustedEntitySetsCommandOutput, NonNullable<ListTrustedEntitySetsCommandOutput["TrustedEntitySetIds"]>[number]>;
}

/**
 * Amazon GuardDuty is a continuous security monitoring service that analyzes and processes the following foundational data sources - VPC
 * flow logs, Amazon Web Services CloudTrail management event logs, CloudTrail S3 data event logs, EKS audit logs, DNS logs, Amazon EBS
 * volume data, runtime activity belonging to container workloads, such as Amazon EKS, Amazon ECS (including Amazon Web Services Fargate),
 * and Amazon EC2 instances. It uses threat intelligence feeds, such as lists of malicious IPs and domains, and machine learning to
 * identify unexpected, potentially unauthorized, and malicious activity within your Amazon Web Services environment. This can include
 * issues like escalations of privileges, uses of exposed credentials, or communication with malicious IPs, domains, or presence of
 * malware on your Amazon EC2 instances and container workloads. For example, GuardDuty can detect compromised EC2 instances and container
 * workloads serving malware, or mining bitcoin.
 *
 * GuardDuty also monitors Amazon Web Services account access behavior for signs of compromise, such as unauthorized infrastructure
 * deployments like EC2 instances deployed in a Region that has never been used, or unusual API calls like a password policy change to
 * reduce password strength.
 *
 * GuardDuty informs you about the status of your Amazon Web Services environment by producing security findings that you can view in the
 * GuardDuty console or through Amazon EventBridge. For more information, see the *[Amazon GuardDuty User
 * Guide](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)* .
 *
 * @public
 */
export class GuardDuty extends GuardDutyClient implements GuardDuty {}
createAggregatedClient(commands, GuardDuty, { paginators });
