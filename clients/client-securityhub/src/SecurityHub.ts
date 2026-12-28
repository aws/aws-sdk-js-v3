// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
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
  type BatchDeleteAutomationRulesCommandInput,
  type BatchDeleteAutomationRulesCommandOutput,
  BatchDeleteAutomationRulesCommand,
} from "./commands/BatchDeleteAutomationRulesCommand";
import {
  type BatchDisableStandardsCommandInput,
  type BatchDisableStandardsCommandOutput,
  BatchDisableStandardsCommand,
} from "./commands/BatchDisableStandardsCommand";
import {
  type BatchEnableStandardsCommandInput,
  type BatchEnableStandardsCommandOutput,
  BatchEnableStandardsCommand,
} from "./commands/BatchEnableStandardsCommand";
import {
  type BatchGetAutomationRulesCommandInput,
  type BatchGetAutomationRulesCommandOutput,
  BatchGetAutomationRulesCommand,
} from "./commands/BatchGetAutomationRulesCommand";
import {
  type BatchGetConfigurationPolicyAssociationsCommandInput,
  type BatchGetConfigurationPolicyAssociationsCommandOutput,
  BatchGetConfigurationPolicyAssociationsCommand,
} from "./commands/BatchGetConfigurationPolicyAssociationsCommand";
import {
  type BatchGetSecurityControlsCommandInput,
  type BatchGetSecurityControlsCommandOutput,
  BatchGetSecurityControlsCommand,
} from "./commands/BatchGetSecurityControlsCommand";
import {
  type BatchGetStandardsControlAssociationsCommandInput,
  type BatchGetStandardsControlAssociationsCommandOutput,
  BatchGetStandardsControlAssociationsCommand,
} from "./commands/BatchGetStandardsControlAssociationsCommand";
import {
  type BatchImportFindingsCommandInput,
  type BatchImportFindingsCommandOutput,
  BatchImportFindingsCommand,
} from "./commands/BatchImportFindingsCommand";
import {
  type BatchUpdateAutomationRulesCommandInput,
  type BatchUpdateAutomationRulesCommandOutput,
  BatchUpdateAutomationRulesCommand,
} from "./commands/BatchUpdateAutomationRulesCommand";
import {
  type BatchUpdateFindingsCommandInput,
  type BatchUpdateFindingsCommandOutput,
  BatchUpdateFindingsCommand,
} from "./commands/BatchUpdateFindingsCommand";
import {
  type BatchUpdateFindingsV2CommandInput,
  type BatchUpdateFindingsV2CommandOutput,
  BatchUpdateFindingsV2Command,
} from "./commands/BatchUpdateFindingsV2Command";
import {
  type BatchUpdateStandardsControlAssociationsCommandInput,
  type BatchUpdateStandardsControlAssociationsCommandOutput,
  BatchUpdateStandardsControlAssociationsCommand,
} from "./commands/BatchUpdateStandardsControlAssociationsCommand";
import {
  type CancelExportJobV2CommandInput,
  type CancelExportJobV2CommandOutput,
  CancelExportJobV2Command,
} from "./commands/CancelExportJobV2Command";
import {
  type CreateActionTargetCommandInput,
  type CreateActionTargetCommandOutput,
  CreateActionTargetCommand,
} from "./commands/CreateActionTargetCommand";
import {
  type CreateAggregatorV2CommandInput,
  type CreateAggregatorV2CommandOutput,
  CreateAggregatorV2Command,
} from "./commands/CreateAggregatorV2Command";
import {
  type CreateAutomationRuleCommandInput,
  type CreateAutomationRuleCommandOutput,
  CreateAutomationRuleCommand,
} from "./commands/CreateAutomationRuleCommand";
import {
  type CreateAutomationRuleV2CommandInput,
  type CreateAutomationRuleV2CommandOutput,
  CreateAutomationRuleV2Command,
} from "./commands/CreateAutomationRuleV2Command";
import {
  type CreateConfigurationPolicyCommandInput,
  type CreateConfigurationPolicyCommandOutput,
  CreateConfigurationPolicyCommand,
} from "./commands/CreateConfigurationPolicyCommand";
import {
  type CreateConnectorCommandInput,
  type CreateConnectorCommandOutput,
  CreateConnectorCommand,
} from "./commands/CreateConnectorCommand";
import {
  type CreateConnectorV2CommandInput,
  type CreateConnectorV2CommandOutput,
  CreateConnectorV2Command,
} from "./commands/CreateConnectorV2Command";
import {
  type CreateFindingAggregatorCommandInput,
  type CreateFindingAggregatorCommandOutput,
  CreateFindingAggregatorCommand,
} from "./commands/CreateFindingAggregatorCommand";
import {
  type CreateInsightCommandInput,
  type CreateInsightCommandOutput,
  CreateInsightCommand,
} from "./commands/CreateInsightCommand";
import {
  type CreateMembersCommandInput,
  type CreateMembersCommandOutput,
  CreateMembersCommand,
} from "./commands/CreateMembersCommand";
import {
  type CreateProviderDeploymentCommandInput,
  type CreateProviderDeploymentCommandOutput,
  CreateProviderDeploymentCommand,
} from "./commands/CreateProviderDeploymentCommand";
import {
  type CreateProviderTenantCommandInput,
  type CreateProviderTenantCommandOutput,
  CreateProviderTenantCommand,
} from "./commands/CreateProviderTenantCommand";
import {
  type CreateTicketV2CommandInput,
  type CreateTicketV2CommandOutput,
  CreateTicketV2Command,
} from "./commands/CreateTicketV2Command";
import {
  type DeclineInvitationsCommandInput,
  type DeclineInvitationsCommandOutput,
  DeclineInvitationsCommand,
} from "./commands/DeclineInvitationsCommand";
import {
  type DeleteActionTargetCommandInput,
  type DeleteActionTargetCommandOutput,
  DeleteActionTargetCommand,
} from "./commands/DeleteActionTargetCommand";
import {
  type DeleteAggregatorV2CommandInput,
  type DeleteAggregatorV2CommandOutput,
  DeleteAggregatorV2Command,
} from "./commands/DeleteAggregatorV2Command";
import {
  type DeleteAutomationRuleV2CommandInput,
  type DeleteAutomationRuleV2CommandOutput,
  DeleteAutomationRuleV2Command,
} from "./commands/DeleteAutomationRuleV2Command";
import {
  type DeleteConfigurationPolicyCommandInput,
  type DeleteConfigurationPolicyCommandOutput,
  DeleteConfigurationPolicyCommand,
} from "./commands/DeleteConfigurationPolicyCommand";
import {
  type DeleteConnectorCommandInput,
  type DeleteConnectorCommandOutput,
  DeleteConnectorCommand,
} from "./commands/DeleteConnectorCommand";
import {
  type DeleteConnectorV2CommandInput,
  type DeleteConnectorV2CommandOutput,
  DeleteConnectorV2Command,
} from "./commands/DeleteConnectorV2Command";
import {
  type DeleteFindingAggregatorCommandInput,
  type DeleteFindingAggregatorCommandOutput,
  DeleteFindingAggregatorCommand,
} from "./commands/DeleteFindingAggregatorCommand";
import {
  type DeleteInsightCommandInput,
  type DeleteInsightCommandOutput,
  DeleteInsightCommand,
} from "./commands/DeleteInsightCommand";
import {
  type DeleteInvitationsCommandInput,
  type DeleteInvitationsCommandOutput,
  DeleteInvitationsCommand,
} from "./commands/DeleteInvitationsCommand";
import {
  type DeleteMembersCommandInput,
  type DeleteMembersCommandOutput,
  DeleteMembersCommand,
} from "./commands/DeleteMembersCommand";
import {
  type DeleteProviderDeploymentCommandInput,
  type DeleteProviderDeploymentCommandOutput,
  DeleteProviderDeploymentCommand,
} from "./commands/DeleteProviderDeploymentCommand";
import {
  type DeleteProviderTenantCommandInput,
  type DeleteProviderTenantCommandOutput,
  DeleteProviderTenantCommand,
} from "./commands/DeleteProviderTenantCommand";
import {
  type DescribeActionTargetsCommandInput,
  type DescribeActionTargetsCommandOutput,
  DescribeActionTargetsCommand,
} from "./commands/DescribeActionTargetsCommand";
import {
  type DescribeHubCommandInput,
  type DescribeHubCommandOutput,
  DescribeHubCommand,
} from "./commands/DescribeHubCommand";
import {
  type DescribeOrganizationConfigurationCommandInput,
  type DescribeOrganizationConfigurationCommandOutput,
  DescribeOrganizationConfigurationCommand,
} from "./commands/DescribeOrganizationConfigurationCommand";
import {
  type DescribeProductsCommandInput,
  type DescribeProductsCommandOutput,
  DescribeProductsCommand,
} from "./commands/DescribeProductsCommand";
import {
  type DescribeProductsV2CommandInput,
  type DescribeProductsV2CommandOutput,
  DescribeProductsV2Command,
} from "./commands/DescribeProductsV2Command";
import {
  type DescribeSecurityHubV2CommandInput,
  type DescribeSecurityHubV2CommandOutput,
  DescribeSecurityHubV2Command,
} from "./commands/DescribeSecurityHubV2Command";
import {
  type DescribeStandardsCommandInput,
  type DescribeStandardsCommandOutput,
  DescribeStandardsCommand,
} from "./commands/DescribeStandardsCommand";
import {
  type DescribeStandardsControlsCommandInput,
  type DescribeStandardsControlsCommandOutput,
  DescribeStandardsControlsCommand,
} from "./commands/DescribeStandardsControlsCommand";
import {
  type DisableImportFindingsForProductCommandInput,
  type DisableImportFindingsForProductCommandOutput,
  DisableImportFindingsForProductCommand,
} from "./commands/DisableImportFindingsForProductCommand";
import {
  type DisableOrganizationAdminAccountCommandInput,
  type DisableOrganizationAdminAccountCommandOutput,
  DisableOrganizationAdminAccountCommand,
} from "./commands/DisableOrganizationAdminAccountCommand";
import {
  type DisableSecurityHubCommandInput,
  type DisableSecurityHubCommandOutput,
  DisableSecurityHubCommand,
} from "./commands/DisableSecurityHubCommand";
import {
  type DisableSecurityHubFeatureV2CommandInput,
  type DisableSecurityHubFeatureV2CommandOutput,
  DisableSecurityHubFeatureV2Command,
} from "./commands/DisableSecurityHubFeatureV2Command";
import {
  type DisableSecurityHubV2CommandInput,
  type DisableSecurityHubV2CommandOutput,
  DisableSecurityHubV2Command,
} from "./commands/DisableSecurityHubV2Command";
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
  type EnableImportFindingsForProductCommandInput,
  type EnableImportFindingsForProductCommandOutput,
  EnableImportFindingsForProductCommand,
} from "./commands/EnableImportFindingsForProductCommand";
import {
  type EnableOrganizationAdminAccountCommandInput,
  type EnableOrganizationAdminAccountCommandOutput,
  EnableOrganizationAdminAccountCommand,
} from "./commands/EnableOrganizationAdminAccountCommand";
import {
  type EnableSecurityHubCommandInput,
  type EnableSecurityHubCommandOutput,
  EnableSecurityHubCommand,
} from "./commands/EnableSecurityHubCommand";
import {
  type EnableSecurityHubFeatureV2CommandInput,
  type EnableSecurityHubFeatureV2CommandOutput,
  EnableSecurityHubFeatureV2Command,
} from "./commands/EnableSecurityHubFeatureV2Command";
import {
  type EnableSecurityHubV2CommandInput,
  type EnableSecurityHubV2CommandOutput,
  EnableSecurityHubV2Command,
} from "./commands/EnableSecurityHubV2Command";
import {
  type GenerateRecommendedPolicyV2CommandInput,
  type GenerateRecommendedPolicyV2CommandOutput,
  GenerateRecommendedPolicyV2Command,
} from "./commands/GenerateRecommendedPolicyV2Command";
import {
  type GetAdministratorAccountCommandInput,
  type GetAdministratorAccountCommandOutput,
  GetAdministratorAccountCommand,
} from "./commands/GetAdministratorAccountCommand";
import {
  type GetAggregatorV2CommandInput,
  type GetAggregatorV2CommandOutput,
  GetAggregatorV2Command,
} from "./commands/GetAggregatorV2Command";
import {
  type GetAutomationRuleV2CommandInput,
  type GetAutomationRuleV2CommandOutput,
  GetAutomationRuleV2Command,
} from "./commands/GetAutomationRuleV2Command";
import {
  type GetConfigurationPolicyAssociationCommandInput,
  type GetConfigurationPolicyAssociationCommandOutput,
  GetConfigurationPolicyAssociationCommand,
} from "./commands/GetConfigurationPolicyAssociationCommand";
import {
  type GetConfigurationPolicyCommandInput,
  type GetConfigurationPolicyCommandOutput,
  GetConfigurationPolicyCommand,
} from "./commands/GetConfigurationPolicyCommand";
import {
  type GetConnectorCommandInput,
  type GetConnectorCommandOutput,
  GetConnectorCommand,
} from "./commands/GetConnectorCommand";
import {
  type GetConnectorV2CommandInput,
  type GetConnectorV2CommandOutput,
  GetConnectorV2Command,
} from "./commands/GetConnectorV2Command";
import {
  type GetEnabledStandardsCommandInput,
  type GetEnabledStandardsCommandOutput,
  GetEnabledStandardsCommand,
} from "./commands/GetEnabledStandardsCommand";
import {
  type GetExportJobV2CommandInput,
  type GetExportJobV2CommandOutput,
  GetExportJobV2Command,
} from "./commands/GetExportJobV2Command";
import {
  type GetFindingAggregatorCommandInput,
  type GetFindingAggregatorCommandOutput,
  GetFindingAggregatorCommand,
} from "./commands/GetFindingAggregatorCommand";
import {
  type GetFindingHistoryCommandInput,
  type GetFindingHistoryCommandOutput,
  GetFindingHistoryCommand,
} from "./commands/GetFindingHistoryCommand";
import {
  type GetFindingsCommandInput,
  type GetFindingsCommandOutput,
  GetFindingsCommand,
} from "./commands/GetFindingsCommand";
import {
  type GetFindingStatisticsV2CommandInput,
  type GetFindingStatisticsV2CommandOutput,
  GetFindingStatisticsV2Command,
} from "./commands/GetFindingStatisticsV2Command";
import {
  type GetFindingsTrendsV2CommandInput,
  type GetFindingsTrendsV2CommandOutput,
  GetFindingsTrendsV2Command,
} from "./commands/GetFindingsTrendsV2Command";
import {
  type GetFindingsV2CommandInput,
  type GetFindingsV2CommandOutput,
  GetFindingsV2Command,
} from "./commands/GetFindingsV2Command";
import {
  type GetInsightResultsCommandInput,
  type GetInsightResultsCommandOutput,
  GetInsightResultsCommand,
} from "./commands/GetInsightResultsCommand";
import {
  type GetInsightsCommandInput,
  type GetInsightsCommandOutput,
  GetInsightsCommand,
} from "./commands/GetInsightsCommand";
import {
  type GetInvitationsCountCommandInput,
  type GetInvitationsCountCommandOutput,
  GetInvitationsCountCommand,
} from "./commands/GetInvitationsCountCommand";
import {
  type GetMasterAccountCommandInput,
  type GetMasterAccountCommandOutput,
  GetMasterAccountCommand,
} from "./commands/GetMasterAccountCommand";
import {
  type GetMembersCommandInput,
  type GetMembersCommandOutput,
  GetMembersCommand,
} from "./commands/GetMembersCommand";
import {
  type GetProviderDeploymentCommandInput,
  type GetProviderDeploymentCommandOutput,
  GetProviderDeploymentCommand,
} from "./commands/GetProviderDeploymentCommand";
import {
  type GetProviderTenantCommandInput,
  type GetProviderTenantCommandOutput,
  GetProviderTenantCommand,
} from "./commands/GetProviderTenantCommand";
import {
  type GetRecommendedPolicyV2CommandInput,
  type GetRecommendedPolicyV2CommandOutput,
  GetRecommendedPolicyV2Command,
} from "./commands/GetRecommendedPolicyV2Command";
import {
  type GetRemediationsV2CommandInput,
  type GetRemediationsV2CommandOutput,
  GetRemediationsV2Command,
} from "./commands/GetRemediationsV2Command";
import {
  type GetResourcesStatisticsV2CommandInput,
  type GetResourcesStatisticsV2CommandOutput,
  GetResourcesStatisticsV2Command,
} from "./commands/GetResourcesStatisticsV2Command";
import {
  type GetResourcesTrendsV2CommandInput,
  type GetResourcesTrendsV2CommandOutput,
  GetResourcesTrendsV2Command,
} from "./commands/GetResourcesTrendsV2Command";
import {
  type GetResourcesV2CommandInput,
  type GetResourcesV2CommandOutput,
  GetResourcesV2Command,
} from "./commands/GetResourcesV2Command";
import {
  type GetSecurityControlDefinitionCommandInput,
  type GetSecurityControlDefinitionCommandOutput,
  GetSecurityControlDefinitionCommand,
} from "./commands/GetSecurityControlDefinitionCommand";
import {
  type GetSoftwareResourcesV2CommandInput,
  type GetSoftwareResourcesV2CommandOutput,
  GetSoftwareResourcesV2Command,
} from "./commands/GetSoftwareResourcesV2Command";
import {
  type GetSoftwareStatisticsV2CommandInput,
  type GetSoftwareStatisticsV2CommandOutput,
  GetSoftwareStatisticsV2Command,
} from "./commands/GetSoftwareStatisticsV2Command";
import {
  type GetSoftwareV2CommandInput,
  type GetSoftwareV2CommandOutput,
  GetSoftwareV2Command,
} from "./commands/GetSoftwareV2Command";
import {
  type InviteMembersCommandInput,
  type InviteMembersCommandOutput,
  InviteMembersCommand,
} from "./commands/InviteMembersCommand";
import {
  type ListAggregatorsV2CommandInput,
  type ListAggregatorsV2CommandOutput,
  ListAggregatorsV2Command,
} from "./commands/ListAggregatorsV2Command";
import {
  type ListAutomationRulesCommandInput,
  type ListAutomationRulesCommandOutput,
  ListAutomationRulesCommand,
} from "./commands/ListAutomationRulesCommand";
import {
  type ListAutomationRulesV2CommandInput,
  type ListAutomationRulesV2CommandOutput,
  ListAutomationRulesV2Command,
} from "./commands/ListAutomationRulesV2Command";
import {
  type ListConfigurationPoliciesCommandInput,
  type ListConfigurationPoliciesCommandOutput,
  ListConfigurationPoliciesCommand,
} from "./commands/ListConfigurationPoliciesCommand";
import {
  type ListConfigurationPolicyAssociationsCommandInput,
  type ListConfigurationPolicyAssociationsCommandOutput,
  ListConfigurationPolicyAssociationsCommand,
} from "./commands/ListConfigurationPolicyAssociationsCommand";
import {
  type ListConnectorsCommandInput,
  type ListConnectorsCommandOutput,
  ListConnectorsCommand,
} from "./commands/ListConnectorsCommand";
import {
  type ListConnectorsV2CommandInput,
  type ListConnectorsV2CommandOutput,
  ListConnectorsV2Command,
} from "./commands/ListConnectorsV2Command";
import {
  type ListEnabledProductsForImportCommandInput,
  type ListEnabledProductsForImportCommandOutput,
  ListEnabledProductsForImportCommand,
} from "./commands/ListEnabledProductsForImportCommand";
import {
  type ListExportJobsV2CommandInput,
  type ListExportJobsV2CommandOutput,
  ListExportJobsV2Command,
} from "./commands/ListExportJobsV2Command";
import {
  type ListExposuresByRemediationV2CommandInput,
  type ListExposuresByRemediationV2CommandOutput,
  ListExposuresByRemediationV2Command,
} from "./commands/ListExposuresByRemediationV2Command";
import {
  type ListFindingAggregatorsCommandInput,
  type ListFindingAggregatorsCommandOutput,
  ListFindingAggregatorsCommand,
} from "./commands/ListFindingAggregatorsCommand";
import {
  type ListFreeTrialStatusesV2CommandInput,
  type ListFreeTrialStatusesV2CommandOutput,
  ListFreeTrialStatusesV2Command,
} from "./commands/ListFreeTrialStatusesV2Command";
import {
  type ListInvitationsCommandInput,
  type ListInvitationsCommandOutput,
  ListInvitationsCommand,
} from "./commands/ListInvitationsCommand";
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
  type ListProviderDeploymentsCommandInput,
  type ListProviderDeploymentsCommandOutput,
  ListProviderDeploymentsCommand,
} from "./commands/ListProviderDeploymentsCommand";
import {
  type ListProviderTenantsCommandInput,
  type ListProviderTenantsCommandOutput,
  ListProviderTenantsCommand,
} from "./commands/ListProviderTenantsCommand";
import {
  type ListSecurityControlDefinitionsCommandInput,
  type ListSecurityControlDefinitionsCommandOutput,
  ListSecurityControlDefinitionsCommand,
} from "./commands/ListSecurityControlDefinitionsCommand";
import {
  type ListStandardsControlAssociationsCommandInput,
  type ListStandardsControlAssociationsCommandOutput,
  ListStandardsControlAssociationsCommand,
} from "./commands/ListStandardsControlAssociationsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutProviderParametersCommandInput,
  type PutProviderParametersCommandOutput,
  PutProviderParametersCommand,
} from "./commands/PutProviderParametersCommand";
import {
  type RegisterConnectorV2CommandInput,
  type RegisterConnectorV2CommandOutput,
  RegisterConnectorV2Command,
} from "./commands/RegisterConnectorV2Command";
import {
  type StartConfigurationPolicyAssociationCommandInput,
  type StartConfigurationPolicyAssociationCommandOutput,
  StartConfigurationPolicyAssociationCommand,
} from "./commands/StartConfigurationPolicyAssociationCommand";
import {
  type StartConfigurationPolicyDisassociationCommandInput,
  type StartConfigurationPolicyDisassociationCommandOutput,
  StartConfigurationPolicyDisassociationCommand,
} from "./commands/StartConfigurationPolicyDisassociationCommand";
import {
  type StartExportJobV2CommandInput,
  type StartExportJobV2CommandOutput,
  StartExportJobV2Command,
} from "./commands/StartExportJobV2Command";
import {
  type StartProviderDeploymentCommandInput,
  type StartProviderDeploymentCommandOutput,
  StartProviderDeploymentCommand,
} from "./commands/StartProviderDeploymentCommand";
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
  type UpdateActionTargetCommandInput,
  type UpdateActionTargetCommandOutput,
  UpdateActionTargetCommand,
} from "./commands/UpdateActionTargetCommand";
import {
  type UpdateAggregatorV2CommandInput,
  type UpdateAggregatorV2CommandOutput,
  UpdateAggregatorV2Command,
} from "./commands/UpdateAggregatorV2Command";
import {
  type UpdateAutomationRuleV2CommandInput,
  type UpdateAutomationRuleV2CommandOutput,
  UpdateAutomationRuleV2Command,
} from "./commands/UpdateAutomationRuleV2Command";
import {
  type UpdateConfigurationPolicyCommandInput,
  type UpdateConfigurationPolicyCommandOutput,
  UpdateConfigurationPolicyCommand,
} from "./commands/UpdateConfigurationPolicyCommand";
import {
  type UpdateConnectorCommandInput,
  type UpdateConnectorCommandOutput,
  UpdateConnectorCommand,
} from "./commands/UpdateConnectorCommand";
import {
  type UpdateConnectorV2CommandInput,
  type UpdateConnectorV2CommandOutput,
  UpdateConnectorV2Command,
} from "./commands/UpdateConnectorV2Command";
import {
  type UpdateFindingAggregatorCommandInput,
  type UpdateFindingAggregatorCommandOutput,
  UpdateFindingAggregatorCommand,
} from "./commands/UpdateFindingAggregatorCommand";
import {
  type UpdateFindingsCommandInput,
  type UpdateFindingsCommandOutput,
  UpdateFindingsCommand,
} from "./commands/UpdateFindingsCommand";
import {
  type UpdateInsightCommandInput,
  type UpdateInsightCommandOutput,
  UpdateInsightCommand,
} from "./commands/UpdateInsightCommand";
import {
  type UpdateOrganizationConfigurationCommandInput,
  type UpdateOrganizationConfigurationCommandOutput,
  UpdateOrganizationConfigurationCommand,
} from "./commands/UpdateOrganizationConfigurationCommand";
import {
  type UpdateProviderDeploymentCommandInput,
  type UpdateProviderDeploymentCommandOutput,
  UpdateProviderDeploymentCommand,
} from "./commands/UpdateProviderDeploymentCommand";
import {
  type UpdateProviderTenantCommandInput,
  type UpdateProviderTenantCommandOutput,
  UpdateProviderTenantCommand,
} from "./commands/UpdateProviderTenantCommand";
import {
  type UpdateSecurityControlCommandInput,
  type UpdateSecurityControlCommandOutput,
  UpdateSecurityControlCommand,
} from "./commands/UpdateSecurityControlCommand";
import {
  type UpdateSecurityHubConfigurationCommandInput,
  type UpdateSecurityHubConfigurationCommandOutput,
  UpdateSecurityHubConfigurationCommand,
} from "./commands/UpdateSecurityHubConfigurationCommand";
import {
  type UpdateSecurityHubV2CommandInput,
  type UpdateSecurityHubV2CommandOutput,
  UpdateSecurityHubV2Command,
} from "./commands/UpdateSecurityHubV2Command";
import {
  type UpdateStandardsControlCommandInput,
  type UpdateStandardsControlCommandOutput,
  UpdateStandardsControlCommand,
} from "./commands/UpdateStandardsControlCommand";
import { paginateDescribeActionTargets } from "./pagination/DescribeActionTargetsPaginator";
import { paginateDescribeProducts } from "./pagination/DescribeProductsPaginator";
import { paginateDescribeProductsV2 } from "./pagination/DescribeProductsV2Paginator";
import { paginateDescribeStandardsControls } from "./pagination/DescribeStandardsControlsPaginator";
import { paginateDescribeStandards } from "./pagination/DescribeStandardsPaginator";
import { paginateGetEnabledStandards } from "./pagination/GetEnabledStandardsPaginator";
import { paginateGetFindingHistory } from "./pagination/GetFindingHistoryPaginator";
import { paginateGetFindings } from "./pagination/GetFindingsPaginator";
import { paginateGetFindingsTrendsV2 } from "./pagination/GetFindingsTrendsV2Paginator";
import { paginateGetFindingsV2 } from "./pagination/GetFindingsV2Paginator";
import { paginateGetInsights } from "./pagination/GetInsightsPaginator";
import { paginateGetRecommendedPolicyV2 } from "./pagination/GetRecommendedPolicyV2Paginator";
import { paginateGetRemediationsV2 } from "./pagination/GetRemediationsV2Paginator";
import { paginateGetResourcesTrendsV2 } from "./pagination/GetResourcesTrendsV2Paginator";
import { paginateGetResourcesV2 } from "./pagination/GetResourcesV2Paginator";
import { paginateGetSoftwareResourcesV2 } from "./pagination/GetSoftwareResourcesV2Paginator";
import { paginateGetSoftwareV2 } from "./pagination/GetSoftwareV2Paginator";
import { paginateListAggregatorsV2 } from "./pagination/ListAggregatorsV2Paginator";
import { paginateListConfigurationPolicies } from "./pagination/ListConfigurationPoliciesPaginator";
import { paginateListConfigurationPolicyAssociations } from "./pagination/ListConfigurationPolicyAssociationsPaginator";
import { paginateListEnabledProductsForImport } from "./pagination/ListEnabledProductsForImportPaginator";
import { paginateListExportJobsV2 } from "./pagination/ListExportJobsV2Paginator";
import { paginateListExposuresByRemediationV2 } from "./pagination/ListExposuresByRemediationV2Paginator";
import { paginateListFindingAggregators } from "./pagination/ListFindingAggregatorsPaginator";
import { paginateListFreeTrialStatusesV2 } from "./pagination/ListFreeTrialStatusesV2Paginator";
import { paginateListInvitations } from "./pagination/ListInvitationsPaginator";
import { paginateListMembers } from "./pagination/ListMembersPaginator";
import { paginateListOrganizationAdminAccounts } from "./pagination/ListOrganizationAdminAccountsPaginator";
import { paginateListProviderDeployments } from "./pagination/ListProviderDeploymentsPaginator";
import { paginateListProviderTenants } from "./pagination/ListProviderTenantsPaginator";
import { paginateListSecurityControlDefinitions } from "./pagination/ListSecurityControlDefinitionsPaginator";
import { paginateListStandardsControlAssociations } from "./pagination/ListStandardsControlAssociationsPaginator";
import { SecurityHubClient } from "./SecurityHubClient";

const commands = {
  AcceptAdministratorInvitationCommand,
  AcceptInvitationCommand,
  BatchDeleteAutomationRulesCommand,
  BatchDisableStandardsCommand,
  BatchEnableStandardsCommand,
  BatchGetAutomationRulesCommand,
  BatchGetConfigurationPolicyAssociationsCommand,
  BatchGetSecurityControlsCommand,
  BatchGetStandardsControlAssociationsCommand,
  BatchImportFindingsCommand,
  BatchUpdateAutomationRulesCommand,
  BatchUpdateFindingsCommand,
  BatchUpdateFindingsV2Command,
  BatchUpdateStandardsControlAssociationsCommand,
  CancelExportJobV2Command,
  CreateActionTargetCommand,
  CreateAggregatorV2Command,
  CreateAutomationRuleCommand,
  CreateAutomationRuleV2Command,
  CreateConfigurationPolicyCommand,
  CreateConnectorCommand,
  CreateConnectorV2Command,
  CreateFindingAggregatorCommand,
  CreateInsightCommand,
  CreateMembersCommand,
  CreateProviderDeploymentCommand,
  CreateProviderTenantCommand,
  CreateTicketV2Command,
  DeclineInvitationsCommand,
  DeleteActionTargetCommand,
  DeleteAggregatorV2Command,
  DeleteAutomationRuleV2Command,
  DeleteConfigurationPolicyCommand,
  DeleteConnectorCommand,
  DeleteConnectorV2Command,
  DeleteFindingAggregatorCommand,
  DeleteInsightCommand,
  DeleteInvitationsCommand,
  DeleteMembersCommand,
  DeleteProviderDeploymentCommand,
  DeleteProviderTenantCommand,
  DescribeActionTargetsCommand,
  DescribeHubCommand,
  DescribeOrganizationConfigurationCommand,
  DescribeProductsCommand,
  DescribeProductsV2Command,
  DescribeSecurityHubV2Command,
  DescribeStandardsCommand,
  DescribeStandardsControlsCommand,
  DisableImportFindingsForProductCommand,
  DisableOrganizationAdminAccountCommand,
  DisableSecurityHubCommand,
  DisableSecurityHubFeatureV2Command,
  DisableSecurityHubV2Command,
  DisassociateFromAdministratorAccountCommand,
  DisassociateFromMasterAccountCommand,
  DisassociateMembersCommand,
  EnableImportFindingsForProductCommand,
  EnableOrganizationAdminAccountCommand,
  EnableSecurityHubCommand,
  EnableSecurityHubFeatureV2Command,
  EnableSecurityHubV2Command,
  GenerateRecommendedPolicyV2Command,
  GetAdministratorAccountCommand,
  GetAggregatorV2Command,
  GetAutomationRuleV2Command,
  GetConfigurationPolicyCommand,
  GetConfigurationPolicyAssociationCommand,
  GetConnectorCommand,
  GetConnectorV2Command,
  GetEnabledStandardsCommand,
  GetExportJobV2Command,
  GetFindingAggregatorCommand,
  GetFindingHistoryCommand,
  GetFindingsCommand,
  GetFindingStatisticsV2Command,
  GetFindingsTrendsV2Command,
  GetFindingsV2Command,
  GetInsightResultsCommand,
  GetInsightsCommand,
  GetInvitationsCountCommand,
  GetMasterAccountCommand,
  GetMembersCommand,
  GetProviderDeploymentCommand,
  GetProviderTenantCommand,
  GetRecommendedPolicyV2Command,
  GetRemediationsV2Command,
  GetResourcesStatisticsV2Command,
  GetResourcesTrendsV2Command,
  GetResourcesV2Command,
  GetSecurityControlDefinitionCommand,
  GetSoftwareResourcesV2Command,
  GetSoftwareStatisticsV2Command,
  GetSoftwareV2Command,
  InviteMembersCommand,
  ListAggregatorsV2Command,
  ListAutomationRulesCommand,
  ListAutomationRulesV2Command,
  ListConfigurationPoliciesCommand,
  ListConfigurationPolicyAssociationsCommand,
  ListConnectorsCommand,
  ListConnectorsV2Command,
  ListEnabledProductsForImportCommand,
  ListExportJobsV2Command,
  ListExposuresByRemediationV2Command,
  ListFindingAggregatorsCommand,
  ListFreeTrialStatusesV2Command,
  ListInvitationsCommand,
  ListMembersCommand,
  ListOrganizationAdminAccountsCommand,
  ListProviderDeploymentsCommand,
  ListProviderTenantsCommand,
  ListSecurityControlDefinitionsCommand,
  ListStandardsControlAssociationsCommand,
  ListTagsForResourceCommand,
  PutProviderParametersCommand,
  RegisterConnectorV2Command,
  StartConfigurationPolicyAssociationCommand,
  StartConfigurationPolicyDisassociationCommand,
  StartExportJobV2Command,
  StartProviderDeploymentCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateActionTargetCommand,
  UpdateAggregatorV2Command,
  UpdateAutomationRuleV2Command,
  UpdateConfigurationPolicyCommand,
  UpdateConnectorCommand,
  UpdateConnectorV2Command,
  UpdateFindingAggregatorCommand,
  UpdateFindingsCommand,
  UpdateInsightCommand,
  UpdateOrganizationConfigurationCommand,
  UpdateProviderDeploymentCommand,
  UpdateProviderTenantCommand,
  UpdateSecurityControlCommand,
  UpdateSecurityHubConfigurationCommand,
  UpdateSecurityHubV2Command,
  UpdateStandardsControlCommand,
};
const paginators = {
  paginateDescribeActionTargets,
  paginateDescribeProducts,
  paginateDescribeProductsV2,
  paginateDescribeStandards,
  paginateDescribeStandardsControls,
  paginateGetEnabledStandards,
  paginateGetFindingHistory,
  paginateGetFindings,
  paginateGetFindingsTrendsV2,
  paginateGetFindingsV2,
  paginateGetInsights,
  paginateGetRecommendedPolicyV2,
  paginateGetRemediationsV2,
  paginateGetResourcesTrendsV2,
  paginateGetResourcesV2,
  paginateGetSoftwareResourcesV2,
  paginateGetSoftwareV2,
  paginateListAggregatorsV2,
  paginateListConfigurationPolicies,
  paginateListConfigurationPolicyAssociations,
  paginateListEnabledProductsForImport,
  paginateListExportJobsV2,
  paginateListExposuresByRemediationV2,
  paginateListFindingAggregators,
  paginateListFreeTrialStatusesV2,
  paginateListInvitations,
  paginateListMembers,
  paginateListOrganizationAdminAccounts,
  paginateListProviderDeployments,
  paginateListProviderTenants,
  paginateListSecurityControlDefinitions,
  paginateListStandardsControlAssociations,
};

/**
 * @public
 */
export interface SecurityHubRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface SecurityHub {
  /**
   * @see {@link AcceptAdministratorInvitationCommand}
   */
  acceptAdministratorInvitation(
    args: AcceptAdministratorInvitationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<AcceptAdministratorInvitationCommandOutput>;
  acceptAdministratorInvitation(
    args: AcceptAdministratorInvitationCommandInput,
    cb: (err: any, data?: AcceptAdministratorInvitationCommandOutput) => void
  ): void;
  acceptAdministratorInvitation(
    args: AcceptAdministratorInvitationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: AcceptAdministratorInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptInvitationCommand}
   */
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<AcceptInvitationCommandOutput>;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeleteAutomationRulesCommand}
   */
  batchDeleteAutomationRules(
    args: BatchDeleteAutomationRulesCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchDeleteAutomationRulesCommandOutput>;
  batchDeleteAutomationRules(
    args: BatchDeleteAutomationRulesCommandInput,
    cb: (err: any, data?: BatchDeleteAutomationRulesCommandOutput) => void
  ): void;
  batchDeleteAutomationRules(
    args: BatchDeleteAutomationRulesCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchDeleteAutomationRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDisableStandardsCommand}
   */
  batchDisableStandards(
    args: BatchDisableStandardsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchDisableStandardsCommandOutput>;
  batchDisableStandards(
    args: BatchDisableStandardsCommandInput,
    cb: (err: any, data?: BatchDisableStandardsCommandOutput) => void
  ): void;
  batchDisableStandards(
    args: BatchDisableStandardsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchDisableStandardsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchEnableStandardsCommand}
   */
  batchEnableStandards(
    args: BatchEnableStandardsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchEnableStandardsCommandOutput>;
  batchEnableStandards(
    args: BatchEnableStandardsCommandInput,
    cb: (err: any, data?: BatchEnableStandardsCommandOutput) => void
  ): void;
  batchEnableStandards(
    args: BatchEnableStandardsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchEnableStandardsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAutomationRulesCommand}
   */
  batchGetAutomationRules(
    args: BatchGetAutomationRulesCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchGetAutomationRulesCommandOutput>;
  batchGetAutomationRules(
    args: BatchGetAutomationRulesCommandInput,
    cb: (err: any, data?: BatchGetAutomationRulesCommandOutput) => void
  ): void;
  batchGetAutomationRules(
    args: BatchGetAutomationRulesCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchGetAutomationRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetConfigurationPolicyAssociationsCommand}
   */
  batchGetConfigurationPolicyAssociations(
    args: BatchGetConfigurationPolicyAssociationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchGetConfigurationPolicyAssociationsCommandOutput>;
  batchGetConfigurationPolicyAssociations(
    args: BatchGetConfigurationPolicyAssociationsCommandInput,
    cb: (err: any, data?: BatchGetConfigurationPolicyAssociationsCommandOutput) => void
  ): void;
  batchGetConfigurationPolicyAssociations(
    args: BatchGetConfigurationPolicyAssociationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchGetConfigurationPolicyAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetSecurityControlsCommand}
   */
  batchGetSecurityControls(
    args: BatchGetSecurityControlsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchGetSecurityControlsCommandOutput>;
  batchGetSecurityControls(
    args: BatchGetSecurityControlsCommandInput,
    cb: (err: any, data?: BatchGetSecurityControlsCommandOutput) => void
  ): void;
  batchGetSecurityControls(
    args: BatchGetSecurityControlsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchGetSecurityControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetStandardsControlAssociationsCommand}
   */
  batchGetStandardsControlAssociations(
    args: BatchGetStandardsControlAssociationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchGetStandardsControlAssociationsCommandOutput>;
  batchGetStandardsControlAssociations(
    args: BatchGetStandardsControlAssociationsCommandInput,
    cb: (err: any, data?: BatchGetStandardsControlAssociationsCommandOutput) => void
  ): void;
  batchGetStandardsControlAssociations(
    args: BatchGetStandardsControlAssociationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchGetStandardsControlAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchImportFindingsCommand}
   */
  batchImportFindings(
    args: BatchImportFindingsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchImportFindingsCommandOutput>;
  batchImportFindings(
    args: BatchImportFindingsCommandInput,
    cb: (err: any, data?: BatchImportFindingsCommandOutput) => void
  ): void;
  batchImportFindings(
    args: BatchImportFindingsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchImportFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchUpdateAutomationRulesCommand}
   */
  batchUpdateAutomationRules(
    args: BatchUpdateAutomationRulesCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchUpdateAutomationRulesCommandOutput>;
  batchUpdateAutomationRules(
    args: BatchUpdateAutomationRulesCommandInput,
    cb: (err: any, data?: BatchUpdateAutomationRulesCommandOutput) => void
  ): void;
  batchUpdateAutomationRules(
    args: BatchUpdateAutomationRulesCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchUpdateAutomationRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchUpdateFindingsCommand}
   */
  batchUpdateFindings(
    args: BatchUpdateFindingsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchUpdateFindingsCommandOutput>;
  batchUpdateFindings(
    args: BatchUpdateFindingsCommandInput,
    cb: (err: any, data?: BatchUpdateFindingsCommandOutput) => void
  ): void;
  batchUpdateFindings(
    args: BatchUpdateFindingsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchUpdateFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchUpdateFindingsV2Command}
   */
  batchUpdateFindingsV2(): Promise<BatchUpdateFindingsV2CommandOutput>;
  batchUpdateFindingsV2(
    args: BatchUpdateFindingsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchUpdateFindingsV2CommandOutput>;
  batchUpdateFindingsV2(
    args: BatchUpdateFindingsV2CommandInput,
    cb: (err: any, data?: BatchUpdateFindingsV2CommandOutput) => void
  ): void;
  batchUpdateFindingsV2(
    args: BatchUpdateFindingsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchUpdateFindingsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link BatchUpdateStandardsControlAssociationsCommand}
   */
  batchUpdateStandardsControlAssociations(
    args: BatchUpdateStandardsControlAssociationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<BatchUpdateStandardsControlAssociationsCommandOutput>;
  batchUpdateStandardsControlAssociations(
    args: BatchUpdateStandardsControlAssociationsCommandInput,
    cb: (err: any, data?: BatchUpdateStandardsControlAssociationsCommandOutput) => void
  ): void;
  batchUpdateStandardsControlAssociations(
    args: BatchUpdateStandardsControlAssociationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: BatchUpdateStandardsControlAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelExportJobV2Command}
   */
  cancelExportJobV2(
    args: CancelExportJobV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CancelExportJobV2CommandOutput>;
  cancelExportJobV2(
    args: CancelExportJobV2CommandInput,
    cb: (err: any, data?: CancelExportJobV2CommandOutput) => void
  ): void;
  cancelExportJobV2(
    args: CancelExportJobV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CancelExportJobV2CommandOutput) => void
  ): void;

  /**
   * @see {@link CreateActionTargetCommand}
   */
  createActionTarget(
    args: CreateActionTargetCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateActionTargetCommandOutput>;
  createActionTarget(
    args: CreateActionTargetCommandInput,
    cb: (err: any, data?: CreateActionTargetCommandOutput) => void
  ): void;
  createActionTarget(
    args: CreateActionTargetCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateActionTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAggregatorV2Command}
   */
  createAggregatorV2(
    args: CreateAggregatorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateAggregatorV2CommandOutput>;
  createAggregatorV2(
    args: CreateAggregatorV2CommandInput,
    cb: (err: any, data?: CreateAggregatorV2CommandOutput) => void
  ): void;
  createAggregatorV2(
    args: CreateAggregatorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateAggregatorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAutomationRuleCommand}
   */
  createAutomationRule(
    args: CreateAutomationRuleCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateAutomationRuleCommandOutput>;
  createAutomationRule(
    args: CreateAutomationRuleCommandInput,
    cb: (err: any, data?: CreateAutomationRuleCommandOutput) => void
  ): void;
  createAutomationRule(
    args: CreateAutomationRuleCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateAutomationRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAutomationRuleV2Command}
   */
  createAutomationRuleV2(
    args: CreateAutomationRuleV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateAutomationRuleV2CommandOutput>;
  createAutomationRuleV2(
    args: CreateAutomationRuleV2CommandInput,
    cb: (err: any, data?: CreateAutomationRuleV2CommandOutput) => void
  ): void;
  createAutomationRuleV2(
    args: CreateAutomationRuleV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateAutomationRuleV2CommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConfigurationPolicyCommand}
   */
  createConfigurationPolicy(
    args: CreateConfigurationPolicyCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateConfigurationPolicyCommandOutput>;
  createConfigurationPolicy(
    args: CreateConfigurationPolicyCommandInput,
    cb: (err: any, data?: CreateConfigurationPolicyCommandOutput) => void
  ): void;
  createConfigurationPolicy(
    args: CreateConfigurationPolicyCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateConfigurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectorCommand}
   */
  createConnector(
    args: CreateConnectorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateConnectorCommandOutput>;
  createConnector(
    args: CreateConnectorCommandInput,
    cb: (err: any, data?: CreateConnectorCommandOutput) => void
  ): void;
  createConnector(
    args: CreateConnectorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectorV2Command}
   */
  createConnectorV2(
    args: CreateConnectorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateConnectorV2CommandOutput>;
  createConnectorV2(
    args: CreateConnectorV2CommandInput,
    cb: (err: any, data?: CreateConnectorV2CommandOutput) => void
  ): void;
  createConnectorV2(
    args: CreateConnectorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateConnectorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFindingAggregatorCommand}
   */
  createFindingAggregator(
    args: CreateFindingAggregatorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateFindingAggregatorCommandOutput>;
  createFindingAggregator(
    args: CreateFindingAggregatorCommandInput,
    cb: (err: any, data?: CreateFindingAggregatorCommandOutput) => void
  ): void;
  createFindingAggregator(
    args: CreateFindingAggregatorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateFindingAggregatorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInsightCommand}
   */
  createInsight(
    args: CreateInsightCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateInsightCommandOutput>;
  createInsight(
    args: CreateInsightCommandInput,
    cb: (err: any, data?: CreateInsightCommandOutput) => void
  ): void;
  createInsight(
    args: CreateInsightCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateInsightCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMembersCommand}
   */
  createMembers(
    args: CreateMembersCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateMembersCommandOutput>;
  createMembers(
    args: CreateMembersCommandInput,
    cb: (err: any, data?: CreateMembersCommandOutput) => void
  ): void;
  createMembers(
    args: CreateMembersCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProviderDeploymentCommand}
   */
  createProviderDeployment(
    args: CreateProviderDeploymentCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateProviderDeploymentCommandOutput>;
  createProviderDeployment(
    args: CreateProviderDeploymentCommandInput,
    cb: (err: any, data?: CreateProviderDeploymentCommandOutput) => void
  ): void;
  createProviderDeployment(
    args: CreateProviderDeploymentCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateProviderDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProviderTenantCommand}
   */
  createProviderTenant(
    args: CreateProviderTenantCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateProviderTenantCommandOutput>;
  createProviderTenant(
    args: CreateProviderTenantCommandInput,
    cb: (err: any, data?: CreateProviderTenantCommandOutput) => void
  ): void;
  createProviderTenant(
    args: CreateProviderTenantCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateProviderTenantCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTicketV2Command}
   */
  createTicketV2(
    args: CreateTicketV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<CreateTicketV2CommandOutput>;
  createTicketV2(
    args: CreateTicketV2CommandInput,
    cb: (err: any, data?: CreateTicketV2CommandOutput) => void
  ): void;
  createTicketV2(
    args: CreateTicketV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: CreateTicketV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DeclineInvitationsCommand}
   */
  declineInvitations(
    args: DeclineInvitationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeclineInvitationsCommandOutput>;
  declineInvitations(
    args: DeclineInvitationsCommandInput,
    cb: (err: any, data?: DeclineInvitationsCommandOutput) => void
  ): void;
  declineInvitations(
    args: DeclineInvitationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeclineInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteActionTargetCommand}
   */
  deleteActionTarget(
    args: DeleteActionTargetCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteActionTargetCommandOutput>;
  deleteActionTarget(
    args: DeleteActionTargetCommandInput,
    cb: (err: any, data?: DeleteActionTargetCommandOutput) => void
  ): void;
  deleteActionTarget(
    args: DeleteActionTargetCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteActionTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAggregatorV2Command}
   */
  deleteAggregatorV2(
    args: DeleteAggregatorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteAggregatorV2CommandOutput>;
  deleteAggregatorV2(
    args: DeleteAggregatorV2CommandInput,
    cb: (err: any, data?: DeleteAggregatorV2CommandOutput) => void
  ): void;
  deleteAggregatorV2(
    args: DeleteAggregatorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteAggregatorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAutomationRuleV2Command}
   */
  deleteAutomationRuleV2(
    args: DeleteAutomationRuleV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteAutomationRuleV2CommandOutput>;
  deleteAutomationRuleV2(
    args: DeleteAutomationRuleV2CommandInput,
    cb: (err: any, data?: DeleteAutomationRuleV2CommandOutput) => void
  ): void;
  deleteAutomationRuleV2(
    args: DeleteAutomationRuleV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteAutomationRuleV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConfigurationPolicyCommand}
   */
  deleteConfigurationPolicy(
    args: DeleteConfigurationPolicyCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteConfigurationPolicyCommandOutput>;
  deleteConfigurationPolicy(
    args: DeleteConfigurationPolicyCommandInput,
    cb: (err: any, data?: DeleteConfigurationPolicyCommandOutput) => void
  ): void;
  deleteConfigurationPolicy(
    args: DeleteConfigurationPolicyCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteConfigurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectorCommand}
   */
  deleteConnector(
    args: DeleteConnectorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteConnectorCommandOutput>;
  deleteConnector(
    args: DeleteConnectorCommandInput,
    cb: (err: any, data?: DeleteConnectorCommandOutput) => void
  ): void;
  deleteConnector(
    args: DeleteConnectorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectorV2Command}
   */
  deleteConnectorV2(
    args: DeleteConnectorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteConnectorV2CommandOutput>;
  deleteConnectorV2(
    args: DeleteConnectorV2CommandInput,
    cb: (err: any, data?: DeleteConnectorV2CommandOutput) => void
  ): void;
  deleteConnectorV2(
    args: DeleteConnectorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteConnectorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFindingAggregatorCommand}
   */
  deleteFindingAggregator(
    args: DeleteFindingAggregatorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteFindingAggregatorCommandOutput>;
  deleteFindingAggregator(
    args: DeleteFindingAggregatorCommandInput,
    cb: (err: any, data?: DeleteFindingAggregatorCommandOutput) => void
  ): void;
  deleteFindingAggregator(
    args: DeleteFindingAggregatorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteFindingAggregatorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInsightCommand}
   */
  deleteInsight(
    args: DeleteInsightCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteInsightCommandOutput>;
  deleteInsight(
    args: DeleteInsightCommandInput,
    cb: (err: any, data?: DeleteInsightCommandOutput) => void
  ): void;
  deleteInsight(
    args: DeleteInsightCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteInsightCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInvitationsCommand}
   */
  deleteInvitations(
    args: DeleteInvitationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteInvitationsCommandOutput>;
  deleteInvitations(
    args: DeleteInvitationsCommandInput,
    cb: (err: any, data?: DeleteInvitationsCommandOutput) => void
  ): void;
  deleteInvitations(
    args: DeleteInvitationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMembersCommand}
   */
  deleteMembers(
    args: DeleteMembersCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteMembersCommandOutput>;
  deleteMembers(
    args: DeleteMembersCommandInput,
    cb: (err: any, data?: DeleteMembersCommandOutput) => void
  ): void;
  deleteMembers(
    args: DeleteMembersCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProviderDeploymentCommand}
   */
  deleteProviderDeployment(
    args: DeleteProviderDeploymentCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteProviderDeploymentCommandOutput>;
  deleteProviderDeployment(
    args: DeleteProviderDeploymentCommandInput,
    cb: (err: any, data?: DeleteProviderDeploymentCommandOutput) => void
  ): void;
  deleteProviderDeployment(
    args: DeleteProviderDeploymentCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteProviderDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProviderTenantCommand}
   */
  deleteProviderTenant(
    args: DeleteProviderTenantCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DeleteProviderTenantCommandOutput>;
  deleteProviderTenant(
    args: DeleteProviderTenantCommandInput,
    cb: (err: any, data?: DeleteProviderTenantCommandOutput) => void
  ): void;
  deleteProviderTenant(
    args: DeleteProviderTenantCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DeleteProviderTenantCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeActionTargetsCommand}
   */
  describeActionTargets(): Promise<DescribeActionTargetsCommandOutput>;
  describeActionTargets(
    args: DescribeActionTargetsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeActionTargetsCommandOutput>;
  describeActionTargets(
    args: DescribeActionTargetsCommandInput,
    cb: (err: any, data?: DescribeActionTargetsCommandOutput) => void
  ): void;
  describeActionTargets(
    args: DescribeActionTargetsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeActionTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHubCommand}
   */
  describeHub(): Promise<DescribeHubCommandOutput>;
  describeHub(
    args: DescribeHubCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeHubCommandOutput>;
  describeHub(
    args: DescribeHubCommandInput,
    cb: (err: any, data?: DescribeHubCommandOutput) => void
  ): void;
  describeHub(
    args: DescribeHubCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeHubCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOrganizationConfigurationCommand}
   */
  describeOrganizationConfiguration(): Promise<DescribeOrganizationConfigurationCommandOutput>;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeOrganizationConfigurationCommandOutput>;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProductsCommand}
   */
  describeProducts(): Promise<DescribeProductsCommandOutput>;
  describeProducts(
    args: DescribeProductsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeProductsCommandOutput>;
  describeProducts(
    args: DescribeProductsCommandInput,
    cb: (err: any, data?: DescribeProductsCommandOutput) => void
  ): void;
  describeProducts(
    args: DescribeProductsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeProductsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProductsV2Command}
   */
  describeProductsV2(): Promise<DescribeProductsV2CommandOutput>;
  describeProductsV2(
    args: DescribeProductsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeProductsV2CommandOutput>;
  describeProductsV2(
    args: DescribeProductsV2CommandInput,
    cb: (err: any, data?: DescribeProductsV2CommandOutput) => void
  ): void;
  describeProductsV2(
    args: DescribeProductsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeProductsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecurityHubV2Command}
   */
  describeSecurityHubV2(): Promise<DescribeSecurityHubV2CommandOutput>;
  describeSecurityHubV2(
    args: DescribeSecurityHubV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeSecurityHubV2CommandOutput>;
  describeSecurityHubV2(
    args: DescribeSecurityHubV2CommandInput,
    cb: (err: any, data?: DescribeSecurityHubV2CommandOutput) => void
  ): void;
  describeSecurityHubV2(
    args: DescribeSecurityHubV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeSecurityHubV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStandardsCommand}
   */
  describeStandards(): Promise<DescribeStandardsCommandOutput>;
  describeStandards(
    args: DescribeStandardsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeStandardsCommandOutput>;
  describeStandards(
    args: DescribeStandardsCommandInput,
    cb: (err: any, data?: DescribeStandardsCommandOutput) => void
  ): void;
  describeStandards(
    args: DescribeStandardsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeStandardsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStandardsControlsCommand}
   */
  describeStandardsControls(
    args: DescribeStandardsControlsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DescribeStandardsControlsCommandOutput>;
  describeStandardsControls(
    args: DescribeStandardsControlsCommandInput,
    cb: (err: any, data?: DescribeStandardsControlsCommandOutput) => void
  ): void;
  describeStandardsControls(
    args: DescribeStandardsControlsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DescribeStandardsControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableImportFindingsForProductCommand}
   */
  disableImportFindingsForProduct(
    args: DisableImportFindingsForProductCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisableImportFindingsForProductCommandOutput>;
  disableImportFindingsForProduct(
    args: DisableImportFindingsForProductCommandInput,
    cb: (err: any, data?: DisableImportFindingsForProductCommandOutput) => void
  ): void;
  disableImportFindingsForProduct(
    args: DisableImportFindingsForProductCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisableImportFindingsForProductCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableOrganizationAdminAccountCommand}
   */
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisableOrganizationAdminAccountCommandOutput>;
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: DisableOrganizationAdminAccountCommandOutput) => void
  ): void;
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisableOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableSecurityHubCommand}
   */
  disableSecurityHub(): Promise<DisableSecurityHubCommandOutput>;
  disableSecurityHub(
    args: DisableSecurityHubCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisableSecurityHubCommandOutput>;
  disableSecurityHub(
    args: DisableSecurityHubCommandInput,
    cb: (err: any, data?: DisableSecurityHubCommandOutput) => void
  ): void;
  disableSecurityHub(
    args: DisableSecurityHubCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisableSecurityHubCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableSecurityHubFeatureV2Command}
   */
  disableSecurityHubFeatureV2(
    args: DisableSecurityHubFeatureV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisableSecurityHubFeatureV2CommandOutput>;
  disableSecurityHubFeatureV2(
    args: DisableSecurityHubFeatureV2CommandInput,
    cb: (err: any, data?: DisableSecurityHubFeatureV2CommandOutput) => void
  ): void;
  disableSecurityHubFeatureV2(
    args: DisableSecurityHubFeatureV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisableSecurityHubFeatureV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DisableSecurityHubV2Command}
   */
  disableSecurityHubV2(): Promise<DisableSecurityHubV2CommandOutput>;
  disableSecurityHubV2(
    args: DisableSecurityHubV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisableSecurityHubV2CommandOutput>;
  disableSecurityHubV2(
    args: DisableSecurityHubV2CommandInput,
    cb: (err: any, data?: DisableSecurityHubV2CommandOutput) => void
  ): void;
  disableSecurityHubV2(
    args: DisableSecurityHubV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisableSecurityHubV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFromAdministratorAccountCommand}
   */
  disassociateFromAdministratorAccount(): Promise<DisassociateFromAdministratorAccountCommandOutput>;
  disassociateFromAdministratorAccount(
    args: DisassociateFromAdministratorAccountCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisassociateFromAdministratorAccountCommandOutput>;
  disassociateFromAdministratorAccount(
    args: DisassociateFromAdministratorAccountCommandInput,
    cb: (err: any, data?: DisassociateFromAdministratorAccountCommandOutput) => void
  ): void;
  disassociateFromAdministratorAccount(
    args: DisassociateFromAdministratorAccountCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisassociateFromAdministratorAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFromMasterAccountCommand}
   */
  disassociateFromMasterAccount(): Promise<DisassociateFromMasterAccountCommandOutput>;
  disassociateFromMasterAccount(
    args: DisassociateFromMasterAccountCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisassociateFromMasterAccountCommandOutput>;
  disassociateFromMasterAccount(
    args: DisassociateFromMasterAccountCommandInput,
    cb: (err: any, data?: DisassociateFromMasterAccountCommandOutput) => void
  ): void;
  disassociateFromMasterAccount(
    args: DisassociateFromMasterAccountCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisassociateFromMasterAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateMembersCommand}
   */
  disassociateMembers(
    args: DisassociateMembersCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<DisassociateMembersCommandOutput>;
  disassociateMembers(
    args: DisassociateMembersCommandInput,
    cb: (err: any, data?: DisassociateMembersCommandOutput) => void
  ): void;
  disassociateMembers(
    args: DisassociateMembersCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: DisassociateMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableImportFindingsForProductCommand}
   */
  enableImportFindingsForProduct(
    args: EnableImportFindingsForProductCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<EnableImportFindingsForProductCommandOutput>;
  enableImportFindingsForProduct(
    args: EnableImportFindingsForProductCommandInput,
    cb: (err: any, data?: EnableImportFindingsForProductCommandOutput) => void
  ): void;
  enableImportFindingsForProduct(
    args: EnableImportFindingsForProductCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: EnableImportFindingsForProductCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableOrganizationAdminAccountCommand}
   */
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<EnableOrganizationAdminAccountCommandOutput>;
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: EnableOrganizationAdminAccountCommandOutput) => void
  ): void;
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: EnableOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableSecurityHubCommand}
   */
  enableSecurityHub(): Promise<EnableSecurityHubCommandOutput>;
  enableSecurityHub(
    args: EnableSecurityHubCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<EnableSecurityHubCommandOutput>;
  enableSecurityHub(
    args: EnableSecurityHubCommandInput,
    cb: (err: any, data?: EnableSecurityHubCommandOutput) => void
  ): void;
  enableSecurityHub(
    args: EnableSecurityHubCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: EnableSecurityHubCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableSecurityHubFeatureV2Command}
   */
  enableSecurityHubFeatureV2(
    args: EnableSecurityHubFeatureV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<EnableSecurityHubFeatureV2CommandOutput>;
  enableSecurityHubFeatureV2(
    args: EnableSecurityHubFeatureV2CommandInput,
    cb: (err: any, data?: EnableSecurityHubFeatureV2CommandOutput) => void
  ): void;
  enableSecurityHubFeatureV2(
    args: EnableSecurityHubFeatureV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: EnableSecurityHubFeatureV2CommandOutput) => void
  ): void;

  /**
   * @see {@link EnableSecurityHubV2Command}
   */
  enableSecurityHubV2(): Promise<EnableSecurityHubV2CommandOutput>;
  enableSecurityHubV2(
    args: EnableSecurityHubV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<EnableSecurityHubV2CommandOutput>;
  enableSecurityHubV2(
    args: EnableSecurityHubV2CommandInput,
    cb: (err: any, data?: EnableSecurityHubV2CommandOutput) => void
  ): void;
  enableSecurityHubV2(
    args: EnableSecurityHubV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: EnableSecurityHubV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GenerateRecommendedPolicyV2Command}
   */
  generateRecommendedPolicyV2(
    args: GenerateRecommendedPolicyV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GenerateRecommendedPolicyV2CommandOutput>;
  generateRecommendedPolicyV2(
    args: GenerateRecommendedPolicyV2CommandInput,
    cb: (err: any, data?: GenerateRecommendedPolicyV2CommandOutput) => void
  ): void;
  generateRecommendedPolicyV2(
    args: GenerateRecommendedPolicyV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GenerateRecommendedPolicyV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetAdministratorAccountCommand}
   */
  getAdministratorAccount(): Promise<GetAdministratorAccountCommandOutput>;
  getAdministratorAccount(
    args: GetAdministratorAccountCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetAdministratorAccountCommandOutput>;
  getAdministratorAccount(
    args: GetAdministratorAccountCommandInput,
    cb: (err: any, data?: GetAdministratorAccountCommandOutput) => void
  ): void;
  getAdministratorAccount(
    args: GetAdministratorAccountCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetAdministratorAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAggregatorV2Command}
   */
  getAggregatorV2(
    args: GetAggregatorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetAggregatorV2CommandOutput>;
  getAggregatorV2(
    args: GetAggregatorV2CommandInput,
    cb: (err: any, data?: GetAggregatorV2CommandOutput) => void
  ): void;
  getAggregatorV2(
    args: GetAggregatorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetAggregatorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetAutomationRuleV2Command}
   */
  getAutomationRuleV2(
    args: GetAutomationRuleV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetAutomationRuleV2CommandOutput>;
  getAutomationRuleV2(
    args: GetAutomationRuleV2CommandInput,
    cb: (err: any, data?: GetAutomationRuleV2CommandOutput) => void
  ): void;
  getAutomationRuleV2(
    args: GetAutomationRuleV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetAutomationRuleV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigurationPolicyCommand}
   */
  getConfigurationPolicy(
    args: GetConfigurationPolicyCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetConfigurationPolicyCommandOutput>;
  getConfigurationPolicy(
    args: GetConfigurationPolicyCommandInput,
    cb: (err: any, data?: GetConfigurationPolicyCommandOutput) => void
  ): void;
  getConfigurationPolicy(
    args: GetConfigurationPolicyCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetConfigurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigurationPolicyAssociationCommand}
   */
  getConfigurationPolicyAssociation(
    args: GetConfigurationPolicyAssociationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetConfigurationPolicyAssociationCommandOutput>;
  getConfigurationPolicyAssociation(
    args: GetConfigurationPolicyAssociationCommandInput,
    cb: (err: any, data?: GetConfigurationPolicyAssociationCommandOutput) => void
  ): void;
  getConfigurationPolicyAssociation(
    args: GetConfigurationPolicyAssociationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetConfigurationPolicyAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectorCommand}
   */
  getConnector(
    args: GetConnectorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetConnectorCommandOutput>;
  getConnector(
    args: GetConnectorCommandInput,
    cb: (err: any, data?: GetConnectorCommandOutput) => void
  ): void;
  getConnector(
    args: GetConnectorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectorV2Command}
   */
  getConnectorV2(
    args: GetConnectorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetConnectorV2CommandOutput>;
  getConnectorV2(
    args: GetConnectorV2CommandInput,
    cb: (err: any, data?: GetConnectorV2CommandOutput) => void
  ): void;
  getConnectorV2(
    args: GetConnectorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetConnectorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnabledStandardsCommand}
   */
  getEnabledStandards(): Promise<GetEnabledStandardsCommandOutput>;
  getEnabledStandards(
    args: GetEnabledStandardsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetEnabledStandardsCommandOutput>;
  getEnabledStandards(
    args: GetEnabledStandardsCommandInput,
    cb: (err: any, data?: GetEnabledStandardsCommandOutput) => void
  ): void;
  getEnabledStandards(
    args: GetEnabledStandardsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetEnabledStandardsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExportJobV2Command}
   */
  getExportJobV2(
    args: GetExportJobV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetExportJobV2CommandOutput>;
  getExportJobV2(
    args: GetExportJobV2CommandInput,
    cb: (err: any, data?: GetExportJobV2CommandOutput) => void
  ): void;
  getExportJobV2(
    args: GetExportJobV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetExportJobV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingAggregatorCommand}
   */
  getFindingAggregator(
    args: GetFindingAggregatorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetFindingAggregatorCommandOutput>;
  getFindingAggregator(
    args: GetFindingAggregatorCommandInput,
    cb: (err: any, data?: GetFindingAggregatorCommandOutput) => void
  ): void;
  getFindingAggregator(
    args: GetFindingAggregatorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetFindingAggregatorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingHistoryCommand}
   */
  getFindingHistory(
    args: GetFindingHistoryCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetFindingHistoryCommandOutput>;
  getFindingHistory(
    args: GetFindingHistoryCommandInput,
    cb: (err: any, data?: GetFindingHistoryCommandOutput) => void
  ): void;
  getFindingHistory(
    args: GetFindingHistoryCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetFindingHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsCommand}
   */
  getFindings(): Promise<GetFindingsCommandOutput>;
  getFindings(
    args: GetFindingsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetFindingsCommandOutput>;
  getFindings(
    args: GetFindingsCommandInput,
    cb: (err: any, data?: GetFindingsCommandOutput) => void
  ): void;
  getFindings(
    args: GetFindingsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingStatisticsV2Command}
   */
  getFindingStatisticsV2(
    args: GetFindingStatisticsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetFindingStatisticsV2CommandOutput>;
  getFindingStatisticsV2(
    args: GetFindingStatisticsV2CommandInput,
    cb: (err: any, data?: GetFindingStatisticsV2CommandOutput) => void
  ): void;
  getFindingStatisticsV2(
    args: GetFindingStatisticsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetFindingStatisticsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsTrendsV2Command}
   */
  getFindingsTrendsV2(
    args: GetFindingsTrendsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetFindingsTrendsV2CommandOutput>;
  getFindingsTrendsV2(
    args: GetFindingsTrendsV2CommandInput,
    cb: (err: any, data?: GetFindingsTrendsV2CommandOutput) => void
  ): void;
  getFindingsTrendsV2(
    args: GetFindingsTrendsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetFindingsTrendsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsV2Command}
   */
  getFindingsV2(): Promise<GetFindingsV2CommandOutput>;
  getFindingsV2(
    args: GetFindingsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetFindingsV2CommandOutput>;
  getFindingsV2(
    args: GetFindingsV2CommandInput,
    cb: (err: any, data?: GetFindingsV2CommandOutput) => void
  ): void;
  getFindingsV2(
    args: GetFindingsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetFindingsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetInsightResultsCommand}
   */
  getInsightResults(
    args: GetInsightResultsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetInsightResultsCommandOutput>;
  getInsightResults(
    args: GetInsightResultsCommandInput,
    cb: (err: any, data?: GetInsightResultsCommandOutput) => void
  ): void;
  getInsightResults(
    args: GetInsightResultsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetInsightResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInsightsCommand}
   */
  getInsights(): Promise<GetInsightsCommandOutput>;
  getInsights(
    args: GetInsightsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetInsightsCommandOutput>;
  getInsights(
    args: GetInsightsCommandInput,
    cb: (err: any, data?: GetInsightsCommandOutput) => void
  ): void;
  getInsights(
    args: GetInsightsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvitationsCountCommand}
   */
  getInvitationsCount(): Promise<GetInvitationsCountCommandOutput>;
  getInvitationsCount(
    args: GetInvitationsCountCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetInvitationsCountCommandOutput>;
  getInvitationsCount(
    args: GetInvitationsCountCommandInput,
    cb: (err: any, data?: GetInvitationsCountCommandOutput) => void
  ): void;
  getInvitationsCount(
    args: GetInvitationsCountCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetInvitationsCountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMasterAccountCommand}
   */
  getMasterAccount(): Promise<GetMasterAccountCommandOutput>;
  getMasterAccount(
    args: GetMasterAccountCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetMasterAccountCommandOutput>;
  getMasterAccount(
    args: GetMasterAccountCommandInput,
    cb: (err: any, data?: GetMasterAccountCommandOutput) => void
  ): void;
  getMasterAccount(
    args: GetMasterAccountCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetMasterAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMembersCommand}
   */
  getMembers(
    args: GetMembersCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetMembersCommandOutput>;
  getMembers(
    args: GetMembersCommandInput,
    cb: (err: any, data?: GetMembersCommandOutput) => void
  ): void;
  getMembers(
    args: GetMembersCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProviderDeploymentCommand}
   */
  getProviderDeployment(
    args: GetProviderDeploymentCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetProviderDeploymentCommandOutput>;
  getProviderDeployment(
    args: GetProviderDeploymentCommandInput,
    cb: (err: any, data?: GetProviderDeploymentCommandOutput) => void
  ): void;
  getProviderDeployment(
    args: GetProviderDeploymentCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetProviderDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProviderTenantCommand}
   */
  getProviderTenant(
    args: GetProviderTenantCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetProviderTenantCommandOutput>;
  getProviderTenant(
    args: GetProviderTenantCommandInput,
    cb: (err: any, data?: GetProviderTenantCommandOutput) => void
  ): void;
  getProviderTenant(
    args: GetProviderTenantCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetProviderTenantCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRecommendedPolicyV2Command}
   */
  getRecommendedPolicyV2(
    args: GetRecommendedPolicyV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetRecommendedPolicyV2CommandOutput>;
  getRecommendedPolicyV2(
    args: GetRecommendedPolicyV2CommandInput,
    cb: (err: any, data?: GetRecommendedPolicyV2CommandOutput) => void
  ): void;
  getRecommendedPolicyV2(
    args: GetRecommendedPolicyV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetRecommendedPolicyV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetRemediationsV2Command}
   */
  getRemediationsV2(): Promise<GetRemediationsV2CommandOutput>;
  getRemediationsV2(
    args: GetRemediationsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetRemediationsV2CommandOutput>;
  getRemediationsV2(
    args: GetRemediationsV2CommandInput,
    cb: (err: any, data?: GetRemediationsV2CommandOutput) => void
  ): void;
  getRemediationsV2(
    args: GetRemediationsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetRemediationsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcesStatisticsV2Command}
   */
  getResourcesStatisticsV2(
    args: GetResourcesStatisticsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetResourcesStatisticsV2CommandOutput>;
  getResourcesStatisticsV2(
    args: GetResourcesStatisticsV2CommandInput,
    cb: (err: any, data?: GetResourcesStatisticsV2CommandOutput) => void
  ): void;
  getResourcesStatisticsV2(
    args: GetResourcesStatisticsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetResourcesStatisticsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcesTrendsV2Command}
   */
  getResourcesTrendsV2(
    args: GetResourcesTrendsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetResourcesTrendsV2CommandOutput>;
  getResourcesTrendsV2(
    args: GetResourcesTrendsV2CommandInput,
    cb: (err: any, data?: GetResourcesTrendsV2CommandOutput) => void
  ): void;
  getResourcesTrendsV2(
    args: GetResourcesTrendsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetResourcesTrendsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcesV2Command}
   */
  getResourcesV2(): Promise<GetResourcesV2CommandOutput>;
  getResourcesV2(
    args: GetResourcesV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetResourcesV2CommandOutput>;
  getResourcesV2(
    args: GetResourcesV2CommandInput,
    cb: (err: any, data?: GetResourcesV2CommandOutput) => void
  ): void;
  getResourcesV2(
    args: GetResourcesV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetResourcesV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetSecurityControlDefinitionCommand}
   */
  getSecurityControlDefinition(
    args: GetSecurityControlDefinitionCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetSecurityControlDefinitionCommandOutput>;
  getSecurityControlDefinition(
    args: GetSecurityControlDefinitionCommandInput,
    cb: (err: any, data?: GetSecurityControlDefinitionCommandOutput) => void
  ): void;
  getSecurityControlDefinition(
    args: GetSecurityControlDefinitionCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetSecurityControlDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSoftwareResourcesV2Command}
   */
  getSoftwareResourcesV2(
    args: GetSoftwareResourcesV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetSoftwareResourcesV2CommandOutput>;
  getSoftwareResourcesV2(
    args: GetSoftwareResourcesV2CommandInput,
    cb: (err: any, data?: GetSoftwareResourcesV2CommandOutput) => void
  ): void;
  getSoftwareResourcesV2(
    args: GetSoftwareResourcesV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetSoftwareResourcesV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetSoftwareStatisticsV2Command}
   */
  getSoftwareStatisticsV2(
    args: GetSoftwareStatisticsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetSoftwareStatisticsV2CommandOutput>;
  getSoftwareStatisticsV2(
    args: GetSoftwareStatisticsV2CommandInput,
    cb: (err: any, data?: GetSoftwareStatisticsV2CommandOutput) => void
  ): void;
  getSoftwareStatisticsV2(
    args: GetSoftwareStatisticsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetSoftwareStatisticsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetSoftwareV2Command}
   */
  getSoftwareV2(): Promise<GetSoftwareV2CommandOutput>;
  getSoftwareV2(
    args: GetSoftwareV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<GetSoftwareV2CommandOutput>;
  getSoftwareV2(
    args: GetSoftwareV2CommandInput,
    cb: (err: any, data?: GetSoftwareV2CommandOutput) => void
  ): void;
  getSoftwareV2(
    args: GetSoftwareV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: GetSoftwareV2CommandOutput) => void
  ): void;

  /**
   * @see {@link InviteMembersCommand}
   */
  inviteMembers(
    args: InviteMembersCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<InviteMembersCommandOutput>;
  inviteMembers(
    args: InviteMembersCommandInput,
    cb: (err: any, data?: InviteMembersCommandOutput) => void
  ): void;
  inviteMembers(
    args: InviteMembersCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: InviteMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAggregatorsV2Command}
   */
  listAggregatorsV2(): Promise<ListAggregatorsV2CommandOutput>;
  listAggregatorsV2(
    args: ListAggregatorsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListAggregatorsV2CommandOutput>;
  listAggregatorsV2(
    args: ListAggregatorsV2CommandInput,
    cb: (err: any, data?: ListAggregatorsV2CommandOutput) => void
  ): void;
  listAggregatorsV2(
    args: ListAggregatorsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListAggregatorsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutomationRulesCommand}
   */
  listAutomationRules(): Promise<ListAutomationRulesCommandOutput>;
  listAutomationRules(
    args: ListAutomationRulesCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListAutomationRulesCommandOutput>;
  listAutomationRules(
    args: ListAutomationRulesCommandInput,
    cb: (err: any, data?: ListAutomationRulesCommandOutput) => void
  ): void;
  listAutomationRules(
    args: ListAutomationRulesCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListAutomationRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutomationRulesV2Command}
   */
  listAutomationRulesV2(): Promise<ListAutomationRulesV2CommandOutput>;
  listAutomationRulesV2(
    args: ListAutomationRulesV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListAutomationRulesV2CommandOutput>;
  listAutomationRulesV2(
    args: ListAutomationRulesV2CommandInput,
    cb: (err: any, data?: ListAutomationRulesV2CommandOutput) => void
  ): void;
  listAutomationRulesV2(
    args: ListAutomationRulesV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListAutomationRulesV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListConfigurationPoliciesCommand}
   */
  listConfigurationPolicies(): Promise<ListConfigurationPoliciesCommandOutput>;
  listConfigurationPolicies(
    args: ListConfigurationPoliciesCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListConfigurationPoliciesCommandOutput>;
  listConfigurationPolicies(
    args: ListConfigurationPoliciesCommandInput,
    cb: (err: any, data?: ListConfigurationPoliciesCommandOutput) => void
  ): void;
  listConfigurationPolicies(
    args: ListConfigurationPoliciesCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListConfigurationPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConfigurationPolicyAssociationsCommand}
   */
  listConfigurationPolicyAssociations(): Promise<ListConfigurationPolicyAssociationsCommandOutput>;
  listConfigurationPolicyAssociations(
    args: ListConfigurationPolicyAssociationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListConfigurationPolicyAssociationsCommandOutput>;
  listConfigurationPolicyAssociations(
    args: ListConfigurationPolicyAssociationsCommandInput,
    cb: (err: any, data?: ListConfigurationPolicyAssociationsCommandOutput) => void
  ): void;
  listConfigurationPolicyAssociations(
    args: ListConfigurationPolicyAssociationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListConfigurationPolicyAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectorsCommand}
   */
  listConnectors(): Promise<ListConnectorsCommandOutput>;
  listConnectors(
    args: ListConnectorsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListConnectorsCommandOutput>;
  listConnectors(
    args: ListConnectorsCommandInput,
    cb: (err: any, data?: ListConnectorsCommandOutput) => void
  ): void;
  listConnectors(
    args: ListConnectorsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectorsV2Command}
   */
  listConnectorsV2(): Promise<ListConnectorsV2CommandOutput>;
  listConnectorsV2(
    args: ListConnectorsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListConnectorsV2CommandOutput>;
  listConnectorsV2(
    args: ListConnectorsV2CommandInput,
    cb: (err: any, data?: ListConnectorsV2CommandOutput) => void
  ): void;
  listConnectorsV2(
    args: ListConnectorsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListConnectorsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnabledProductsForImportCommand}
   */
  listEnabledProductsForImport(): Promise<ListEnabledProductsForImportCommandOutput>;
  listEnabledProductsForImport(
    args: ListEnabledProductsForImportCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListEnabledProductsForImportCommandOutput>;
  listEnabledProductsForImport(
    args: ListEnabledProductsForImportCommandInput,
    cb: (err: any, data?: ListEnabledProductsForImportCommandOutput) => void
  ): void;
  listEnabledProductsForImport(
    args: ListEnabledProductsForImportCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListEnabledProductsForImportCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExportJobsV2Command}
   */
  listExportJobsV2(): Promise<ListExportJobsV2CommandOutput>;
  listExportJobsV2(
    args: ListExportJobsV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListExportJobsV2CommandOutput>;
  listExportJobsV2(
    args: ListExportJobsV2CommandInput,
    cb: (err: any, data?: ListExportJobsV2CommandOutput) => void
  ): void;
  listExportJobsV2(
    args: ListExportJobsV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListExportJobsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListExposuresByRemediationV2Command}
   */
  listExposuresByRemediationV2(
    args: ListExposuresByRemediationV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListExposuresByRemediationV2CommandOutput>;
  listExposuresByRemediationV2(
    args: ListExposuresByRemediationV2CommandInput,
    cb: (err: any, data?: ListExposuresByRemediationV2CommandOutput) => void
  ): void;
  listExposuresByRemediationV2(
    args: ListExposuresByRemediationV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListExposuresByRemediationV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListFindingAggregatorsCommand}
   */
  listFindingAggregators(): Promise<ListFindingAggregatorsCommandOutput>;
  listFindingAggregators(
    args: ListFindingAggregatorsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListFindingAggregatorsCommandOutput>;
  listFindingAggregators(
    args: ListFindingAggregatorsCommandInput,
    cb: (err: any, data?: ListFindingAggregatorsCommandOutput) => void
  ): void;
  listFindingAggregators(
    args: ListFindingAggregatorsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListFindingAggregatorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFreeTrialStatusesV2Command}
   */
  listFreeTrialStatusesV2(): Promise<ListFreeTrialStatusesV2CommandOutput>;
  listFreeTrialStatusesV2(
    args: ListFreeTrialStatusesV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListFreeTrialStatusesV2CommandOutput>;
  listFreeTrialStatusesV2(
    args: ListFreeTrialStatusesV2CommandInput,
    cb: (err: any, data?: ListFreeTrialStatusesV2CommandOutput) => void
  ): void;
  listFreeTrialStatusesV2(
    args: ListFreeTrialStatusesV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListFreeTrialStatusesV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvitationsCommand}
   */
  listInvitations(): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;
  listInvitations(
    args: ListInvitationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMembersCommand}
   */
  listMembers(): Promise<ListMembersCommandOutput>;
  listMembers(
    args: ListMembersCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListMembersCommandOutput>;
  listMembers(
    args: ListMembersCommandInput,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;
  listMembers(
    args: ListMembersCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationAdminAccountsCommand}
   */
  listOrganizationAdminAccounts(): Promise<ListOrganizationAdminAccountsCommandOutput>;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListOrganizationAdminAccountsCommandOutput>;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    cb: (err: any, data?: ListOrganizationAdminAccountsCommandOutput) => void
  ): void;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListOrganizationAdminAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProviderDeploymentsCommand}
   */
  listProviderDeployments(): Promise<ListProviderDeploymentsCommandOutput>;
  listProviderDeployments(
    args: ListProviderDeploymentsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListProviderDeploymentsCommandOutput>;
  listProviderDeployments(
    args: ListProviderDeploymentsCommandInput,
    cb: (err: any, data?: ListProviderDeploymentsCommandOutput) => void
  ): void;
  listProviderDeployments(
    args: ListProviderDeploymentsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListProviderDeploymentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProviderTenantsCommand}
   */
  listProviderTenants(): Promise<ListProviderTenantsCommandOutput>;
  listProviderTenants(
    args: ListProviderTenantsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListProviderTenantsCommandOutput>;
  listProviderTenants(
    args: ListProviderTenantsCommandInput,
    cb: (err: any, data?: ListProviderTenantsCommandOutput) => void
  ): void;
  listProviderTenants(
    args: ListProviderTenantsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListProviderTenantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSecurityControlDefinitionsCommand}
   */
  listSecurityControlDefinitions(): Promise<ListSecurityControlDefinitionsCommandOutput>;
  listSecurityControlDefinitions(
    args: ListSecurityControlDefinitionsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListSecurityControlDefinitionsCommandOutput>;
  listSecurityControlDefinitions(
    args: ListSecurityControlDefinitionsCommandInput,
    cb: (err: any, data?: ListSecurityControlDefinitionsCommandOutput) => void
  ): void;
  listSecurityControlDefinitions(
    args: ListSecurityControlDefinitionsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListSecurityControlDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStandardsControlAssociationsCommand}
   */
  listStandardsControlAssociations(
    args: ListStandardsControlAssociationsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListStandardsControlAssociationsCommandOutput>;
  listStandardsControlAssociations(
    args: ListStandardsControlAssociationsCommandInput,
    cb: (err: any, data?: ListStandardsControlAssociationsCommandOutput) => void
  ): void;
  listStandardsControlAssociations(
    args: ListStandardsControlAssociationsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListStandardsControlAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutProviderParametersCommand}
   */
  putProviderParameters(
    args: PutProviderParametersCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<PutProviderParametersCommandOutput>;
  putProviderParameters(
    args: PutProviderParametersCommandInput,
    cb: (err: any, data?: PutProviderParametersCommandOutput) => void
  ): void;
  putProviderParameters(
    args: PutProviderParametersCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: PutProviderParametersCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterConnectorV2Command}
   */
  registerConnectorV2(
    args: RegisterConnectorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<RegisterConnectorV2CommandOutput>;
  registerConnectorV2(
    args: RegisterConnectorV2CommandInput,
    cb: (err: any, data?: RegisterConnectorV2CommandOutput) => void
  ): void;
  registerConnectorV2(
    args: RegisterConnectorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: RegisterConnectorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link StartConfigurationPolicyAssociationCommand}
   */
  startConfigurationPolicyAssociation(
    args: StartConfigurationPolicyAssociationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<StartConfigurationPolicyAssociationCommandOutput>;
  startConfigurationPolicyAssociation(
    args: StartConfigurationPolicyAssociationCommandInput,
    cb: (err: any, data?: StartConfigurationPolicyAssociationCommandOutput) => void
  ): void;
  startConfigurationPolicyAssociation(
    args: StartConfigurationPolicyAssociationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: StartConfigurationPolicyAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartConfigurationPolicyDisassociationCommand}
   */
  startConfigurationPolicyDisassociation(
    args: StartConfigurationPolicyDisassociationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<StartConfigurationPolicyDisassociationCommandOutput>;
  startConfigurationPolicyDisassociation(
    args: StartConfigurationPolicyDisassociationCommandInput,
    cb: (err: any, data?: StartConfigurationPolicyDisassociationCommandOutput) => void
  ): void;
  startConfigurationPolicyDisassociation(
    args: StartConfigurationPolicyDisassociationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: StartConfigurationPolicyDisassociationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartExportJobV2Command}
   */
  startExportJobV2(
    args: StartExportJobV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<StartExportJobV2CommandOutput>;
  startExportJobV2(
    args: StartExportJobV2CommandInput,
    cb: (err: any, data?: StartExportJobV2CommandOutput) => void
  ): void;
  startExportJobV2(
    args: StartExportJobV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: StartExportJobV2CommandOutput) => void
  ): void;

  /**
   * @see {@link StartProviderDeploymentCommand}
   */
  startProviderDeployment(
    args: StartProviderDeploymentCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<StartProviderDeploymentCommandOutput>;
  startProviderDeployment(
    args: StartProviderDeploymentCommandInput,
    cb: (err: any, data?: StartProviderDeploymentCommandOutput) => void
  ): void;
  startProviderDeployment(
    args: StartProviderDeploymentCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: StartProviderDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateActionTargetCommand}
   */
  updateActionTarget(
    args: UpdateActionTargetCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateActionTargetCommandOutput>;
  updateActionTarget(
    args: UpdateActionTargetCommandInput,
    cb: (err: any, data?: UpdateActionTargetCommandOutput) => void
  ): void;
  updateActionTarget(
    args: UpdateActionTargetCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateActionTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAggregatorV2Command}
   */
  updateAggregatorV2(
    args: UpdateAggregatorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateAggregatorV2CommandOutput>;
  updateAggregatorV2(
    args: UpdateAggregatorV2CommandInput,
    cb: (err: any, data?: UpdateAggregatorV2CommandOutput) => void
  ): void;
  updateAggregatorV2(
    args: UpdateAggregatorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateAggregatorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAutomationRuleV2Command}
   */
  updateAutomationRuleV2(
    args: UpdateAutomationRuleV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateAutomationRuleV2CommandOutput>;
  updateAutomationRuleV2(
    args: UpdateAutomationRuleV2CommandInput,
    cb: (err: any, data?: UpdateAutomationRuleV2CommandOutput) => void
  ): void;
  updateAutomationRuleV2(
    args: UpdateAutomationRuleV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateAutomationRuleV2CommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConfigurationPolicyCommand}
   */
  updateConfigurationPolicy(
    args: UpdateConfigurationPolicyCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateConfigurationPolicyCommandOutput>;
  updateConfigurationPolicy(
    args: UpdateConfigurationPolicyCommandInput,
    cb: (err: any, data?: UpdateConfigurationPolicyCommandOutput) => void
  ): void;
  updateConfigurationPolicy(
    args: UpdateConfigurationPolicyCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateConfigurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectorCommand}
   */
  updateConnector(
    args: UpdateConnectorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateConnectorCommandOutput>;
  updateConnector(
    args: UpdateConnectorCommandInput,
    cb: (err: any, data?: UpdateConnectorCommandOutput) => void
  ): void;
  updateConnector(
    args: UpdateConnectorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectorV2Command}
   */
  updateConnectorV2(
    args: UpdateConnectorV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateConnectorV2CommandOutput>;
  updateConnectorV2(
    args: UpdateConnectorV2CommandInput,
    cb: (err: any, data?: UpdateConnectorV2CommandOutput) => void
  ): void;
  updateConnectorV2(
    args: UpdateConnectorV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateConnectorV2CommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFindingAggregatorCommand}
   */
  updateFindingAggregator(
    args: UpdateFindingAggregatorCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateFindingAggregatorCommandOutput>;
  updateFindingAggregator(
    args: UpdateFindingAggregatorCommandInput,
    cb: (err: any, data?: UpdateFindingAggregatorCommandOutput) => void
  ): void;
  updateFindingAggregator(
    args: UpdateFindingAggregatorCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateFindingAggregatorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFindingsCommand}
   */
  updateFindings(
    args: UpdateFindingsCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateFindingsCommandOutput>;
  updateFindings(
    args: UpdateFindingsCommandInput,
    cb: (err: any, data?: UpdateFindingsCommandOutput) => void
  ): void;
  updateFindings(
    args: UpdateFindingsCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInsightCommand}
   */
  updateInsight(
    args: UpdateInsightCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateInsightCommandOutput>;
  updateInsight(
    args: UpdateInsightCommandInput,
    cb: (err: any, data?: UpdateInsightCommandOutput) => void
  ): void;
  updateInsight(
    args: UpdateInsightCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateInsightCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOrganizationConfigurationCommand}
   */
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateOrganizationConfigurationCommandOutput>;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProviderDeploymentCommand}
   */
  updateProviderDeployment(
    args: UpdateProviderDeploymentCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateProviderDeploymentCommandOutput>;
  updateProviderDeployment(
    args: UpdateProviderDeploymentCommandInput,
    cb: (err: any, data?: UpdateProviderDeploymentCommandOutput) => void
  ): void;
  updateProviderDeployment(
    args: UpdateProviderDeploymentCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateProviderDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProviderTenantCommand}
   */
  updateProviderTenant(
    args: UpdateProviderTenantCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateProviderTenantCommandOutput>;
  updateProviderTenant(
    args: UpdateProviderTenantCommandInput,
    cb: (err: any, data?: UpdateProviderTenantCommandOutput) => void
  ): void;
  updateProviderTenant(
    args: UpdateProviderTenantCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateProviderTenantCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSecurityControlCommand}
   */
  updateSecurityControl(
    args: UpdateSecurityControlCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateSecurityControlCommandOutput>;
  updateSecurityControl(
    args: UpdateSecurityControlCommandInput,
    cb: (err: any, data?: UpdateSecurityControlCommandOutput) => void
  ): void;
  updateSecurityControl(
    args: UpdateSecurityControlCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateSecurityControlCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSecurityHubConfigurationCommand}
   */
  updateSecurityHubConfiguration(): Promise<UpdateSecurityHubConfigurationCommandOutput>;
  updateSecurityHubConfiguration(
    args: UpdateSecurityHubConfigurationCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateSecurityHubConfigurationCommandOutput>;
  updateSecurityHubConfiguration(
    args: UpdateSecurityHubConfigurationCommandInput,
    cb: (err: any, data?: UpdateSecurityHubConfigurationCommandOutput) => void
  ): void;
  updateSecurityHubConfiguration(
    args: UpdateSecurityHubConfigurationCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateSecurityHubConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSecurityHubV2Command}
   */
  updateSecurityHubV2(
    args: UpdateSecurityHubV2CommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateSecurityHubV2CommandOutput>;
  updateSecurityHubV2(
    args: UpdateSecurityHubV2CommandInput,
    cb: (err: any, data?: UpdateSecurityHubV2CommandOutput) => void
  ): void;
  updateSecurityHubV2(
    args: UpdateSecurityHubV2CommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateSecurityHubV2CommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateStandardsControlCommand}
   */
  updateStandardsControl(
    args: UpdateStandardsControlCommandInput,
    options?: SecurityHubRequestOptions
  ): Promise<UpdateStandardsControlCommandOutput>;
  updateStandardsControl(
    args: UpdateStandardsControlCommandInput,
    cb: (err: any, data?: UpdateStandardsControlCommandOutput) => void
  ): void;
  updateStandardsControl(
    args: UpdateStandardsControlCommandInput,
    options: SecurityHubRequestOptions,
    cb: (err: any, data?: UpdateStandardsControlCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeActionTargetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeActionTargetsCommandOutput}.
   */
  paginateDescribeActionTargets(
    args?: DescribeActionTargetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeActionTargetsCommandOutput, NonNullable<DescribeActionTargetsCommandOutput["ActionTargets"]>[number]>;

  /**
   * @see {@link DescribeProductsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeProductsCommandOutput}.
   */
  paginateDescribeProducts(
    args?: DescribeProductsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeProductsCommandOutput, NonNullable<DescribeProductsCommandOutput["Products"]>[number]>;

  /**
   * @see {@link DescribeProductsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeProductsV2CommandOutput}.
   */
  paginateDescribeProductsV2(
    args?: DescribeProductsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeProductsV2CommandOutput, NonNullable<DescribeProductsV2CommandOutput["ProductsV2"]>[number]>;

  /**
   * @see {@link DescribeStandardsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStandardsCommandOutput}.
   */
  paginateDescribeStandards(
    args?: DescribeStandardsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStandardsCommandOutput, NonNullable<DescribeStandardsCommandOutput["Standards"]>[number]>;

  /**
   * @see {@link DescribeStandardsControlsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStandardsControlsCommandOutput}.
   */
  paginateDescribeStandardsControls(
    args: DescribeStandardsControlsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStandardsControlsCommandOutput, NonNullable<DescribeStandardsControlsCommandOutput["Controls"]>[number]>;

  /**
   * @see {@link GetEnabledStandardsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetEnabledStandardsCommandOutput}.
   */
  paginateGetEnabledStandards(
    args?: GetEnabledStandardsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetEnabledStandardsCommandOutput, NonNullable<GetEnabledStandardsCommandOutput["StandardsSubscriptions"]>[number]>;

  /**
   * @see {@link GetFindingHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetFindingHistoryCommandOutput}.
   */
  paginateGetFindingHistory(
    args: GetFindingHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetFindingHistoryCommandOutput, NonNullable<GetFindingHistoryCommandOutput["Records"]>[number]>;

  /**
   * @see {@link GetFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetFindingsCommandOutput}.
   */
  paginateGetFindings(
    args?: GetFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetFindingsCommandOutput, NonNullable<GetFindingsCommandOutput["Findings"]>[number]>;

  /**
   * @see {@link GetFindingsTrendsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetFindingsTrendsV2CommandOutput}.
   */
  paginateGetFindingsTrendsV2(
    args: GetFindingsTrendsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetFindingsTrendsV2CommandOutput, NonNullable<GetFindingsTrendsV2CommandOutput["TrendsMetrics"]>[number]>;

  /**
   * @see {@link GetFindingsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetFindingsV2CommandOutput}.
   */
  paginateGetFindingsV2(
    args?: GetFindingsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetFindingsV2CommandOutput, NonNullable<GetFindingsV2CommandOutput["Findings"]>[number]>;

  /**
   * @see {@link GetInsightsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetInsightsCommandOutput}.
   */
  paginateGetInsights(
    args?: GetInsightsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetInsightsCommandOutput, NonNullable<GetInsightsCommandOutput["Insights"]>[number]>;

  /**
   * @see {@link GetRecommendedPolicyV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetRecommendedPolicyV2CommandOutput}.
   */
  paginateGetRecommendedPolicyV2(
    args: GetRecommendedPolicyV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetRecommendedPolicyV2CommandOutput, NonNullable<GetRecommendedPolicyV2CommandOutput["RecommendationSteps"]>[number]>;

  /**
   * @see {@link GetRemediationsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetRemediationsV2CommandOutput}.
   */
  paginateGetRemediationsV2(
    args?: GetRemediationsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetRemediationsV2CommandOutput, NonNullable<GetRemediationsV2CommandOutput["Items"]>[number]>;

  /**
   * @see {@link GetResourcesTrendsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetResourcesTrendsV2CommandOutput}.
   */
  paginateGetResourcesTrendsV2(
    args: GetResourcesTrendsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetResourcesTrendsV2CommandOutput, NonNullable<GetResourcesTrendsV2CommandOutput["TrendsMetrics"]>[number]>;

  /**
   * @see {@link GetResourcesV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetResourcesV2CommandOutput}.
   */
  paginateGetResourcesV2(
    args?: GetResourcesV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetResourcesV2CommandOutput, NonNullable<GetResourcesV2CommandOutput["Resources"]>[number]>;

  /**
   * @see {@link GetSoftwareResourcesV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSoftwareResourcesV2CommandOutput}.
   */
  paginateGetSoftwareResourcesV2(
    args: GetSoftwareResourcesV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSoftwareResourcesV2CommandOutput, NonNullable<GetSoftwareResourcesV2CommandOutput["SoftwareResources"]>[number]>;

  /**
   * @see {@link GetSoftwareV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSoftwareV2CommandOutput}.
   */
  paginateGetSoftwareV2(
    args?: GetSoftwareV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSoftwareV2CommandOutput, NonNullable<GetSoftwareV2CommandOutput["Software"]>[number]>;

  /**
   * @see {@link ListAggregatorsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAggregatorsV2CommandOutput}.
   */
  paginateListAggregatorsV2(
    args?: ListAggregatorsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAggregatorsV2CommandOutput, NonNullable<ListAggregatorsV2CommandOutput["AggregatorsV2"]>[number]>;

  /**
   * @see {@link ListConfigurationPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConfigurationPoliciesCommandOutput}.
   */
  paginateListConfigurationPolicies(
    args?: ListConfigurationPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConfigurationPoliciesCommandOutput, NonNullable<ListConfigurationPoliciesCommandOutput["ConfigurationPolicySummaries"]>[number]>;

  /**
   * @see {@link ListConfigurationPolicyAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConfigurationPolicyAssociationsCommandOutput}.
   */
  paginateListConfigurationPolicyAssociations(
    args?: ListConfigurationPolicyAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConfigurationPolicyAssociationsCommandOutput, NonNullable<ListConfigurationPolicyAssociationsCommandOutput["ConfigurationPolicyAssociationSummaries"]>[number]>;

  /**
   * @see {@link ListEnabledProductsForImportCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnabledProductsForImportCommandOutput}.
   */
  paginateListEnabledProductsForImport(
    args?: ListEnabledProductsForImportCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnabledProductsForImportCommandOutput, NonNullable<ListEnabledProductsForImportCommandOutput["ProductSubscriptions"]>[number]>;

  /**
   * @see {@link ListExportJobsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExportJobsV2CommandOutput}.
   */
  paginateListExportJobsV2(
    args?: ListExportJobsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExportJobsV2CommandOutput, NonNullable<ListExportJobsV2CommandOutput["Items"]>[number]>;

  /**
   * @see {@link ListExposuresByRemediationV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExposuresByRemediationV2CommandOutput}.
   */
  paginateListExposuresByRemediationV2(
    args: ListExposuresByRemediationV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExposuresByRemediationV2CommandOutput, NonNullable<ListExposuresByRemediationV2CommandOutput["Items"]>[number]>;

  /**
   * @see {@link ListFindingAggregatorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFindingAggregatorsCommandOutput}.
   */
  paginateListFindingAggregators(
    args?: ListFindingAggregatorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFindingAggregatorsCommandOutput, NonNullable<ListFindingAggregatorsCommandOutput["FindingAggregators"]>[number]>;

  /**
   * @see {@link ListFreeTrialStatusesV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFreeTrialStatusesV2CommandOutput}.
   */
  paginateListFreeTrialStatusesV2(
    args?: ListFreeTrialStatusesV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFreeTrialStatusesV2CommandOutput, NonNullable<ListFreeTrialStatusesV2CommandOutput["AccountFreeTrialStatuses"]>[number]>;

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
   * @see {@link ListMembersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMembersCommandOutput}.
   */
  paginateListMembers(
    args?: ListMembersCommandInput,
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
   * @see {@link ListProviderDeploymentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProviderDeploymentsCommandOutput}.
   */
  paginateListProviderDeployments(
    args?: ListProviderDeploymentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProviderDeploymentsCommandOutput, NonNullable<ListProviderDeploymentsCommandOutput["ProviderDeployments"]>[number]>;

  /**
   * @see {@link ListProviderTenantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProviderTenantsCommandOutput}.
   */
  paginateListProviderTenants(
    args?: ListProviderTenantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProviderTenantsCommandOutput, NonNullable<ListProviderTenantsCommandOutput["ProviderTenants"]>[number]>;

  /**
   * @see {@link ListSecurityControlDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSecurityControlDefinitionsCommandOutput}.
   */
  paginateListSecurityControlDefinitions(
    args?: ListSecurityControlDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSecurityControlDefinitionsCommandOutput, NonNullable<ListSecurityControlDefinitionsCommandOutput["SecurityControlDefinitions"]>[number]>;

  /**
   * @see {@link ListStandardsControlAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStandardsControlAssociationsCommandOutput}.
   */
  paginateListStandardsControlAssociations(
    args: ListStandardsControlAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStandardsControlAssociationsCommandOutput, NonNullable<ListStandardsControlAssociationsCommandOutput["StandardsControlAssociationSummaries"]>[number]>;
}

/**
 * Security Hub CSPM provides you with a comprehensive view of your security state in Amazon Web Services and helps you assess your Amazon
 * Web Services environment against security industry standards and best practices.
 *
 * Security Hub CSPM collects security data across Amazon Web Services accounts, Amazon Web Services services, and supported third-party
 * products and helps you analyze your security trends and identify the highest priority security issues.
 *
 * To help you manage the security state of your organization, Security Hub CSPM supports multiple security standards. These include the
 * Amazon Web Services Foundational Security Best Practices (FSBP) standard developed by Amazon Web Services, and external compliance
 * frameworks such as the Center for Internet Security (CIS), the Payment Card Industry Data Security Standard (PCI DSS), and the National
 * Institute of Standards and Technology (NIST). Each standard includes several security controls, each of which represents a security
 * best practice. Security Hub CSPM runs checks against security controls and generates control findings to help you assess your
 * compliance against security best practices.
 *
 * In addition to generating control findings, Security Hub CSPM also receives findings from other Amazon Web Services services, such as
 * Amazon GuardDuty and Amazon Inspector, and supported third-party products. This gives you a single pane of glass into a variety of
 * security-related issues. You can also send Security Hub CSPM findings to other Amazon Web Services services and supported third-party
 * products.
 *
 * Security Hub CSPM offers automation features that help you triage and remediate security issues. For example, you can use automation
 * rules to automatically update critical findings when a security check fails. You can also leverage the integration with Amazon
 * EventBridge to trigger automatic responses to specific findings.
 *
 * This guide, the *Security Hub CSPM API Reference*, provides information about the Security Hub CSPM API. This includes supported
 * resources, HTTP methods, parameters, and schemas. If you're new to Security Hub CSPM, you might find it helpful to also review the
 * [*Security Hub CSPM User Guide*](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html). The user guide
 * explains key concepts and provides procedures that demonstrate how to use Security Hub CSPM features. It also provides information
 * about topics such as integrating Security Hub CSPM with other Amazon Web Services services.
 *
 * In addition to interacting with Security Hub CSPM by making calls to the Security Hub CSPM API, you can use a current version of an
 * Amazon Web Services command line tool or SDK. Amazon Web Services provides tools and SDKs that consist of libraries and sample code for
 * various languages and platforms, such as PowerShell, Java, Go, Python, C++, and .NET. These tools and SDKs provide convenient,
 * programmatic access to Security Hub CSPM and other Amazon Web Services services . They also handle tasks such as signing requests,
 * managing errors, and retrying requests automatically. For information about installing and using the Amazon Web Services tools and
 * SDKs, see [Tools to Build on Amazon Web Services](http://aws.amazon.com/developer/tools/).
 *
 * With the exception of operations that are related to central configuration, Security Hub CSPM API requests are executed only in the
 * Amazon Web Services Region that is currently active or in the specific Amazon Web Services Region that you specify in your request. Any
 * configuration or settings change that results from the operation is applied only to that Region. To make the same change in other
 * Regions, call the same API operation in each Region in which you want to apply the change. When you use central configuration, API
 * requests for enabling Security Hub CSPM, standards, and controls are executed in the home Region and all linked Regions. For a list of
 * central configuration operations, see the [Central configuration terms and
 * concepts](https://docs.aws.amazon.com/securityhub/latest/userguide/central-configuration-intro.html#central-configuration-concepts)
 * section of the *Security Hub CSPM User Guide*.
 *
 * The following throttling limits apply to Security Hub CSPM API operations.
 *
 * - `BatchEnableStandards` - `RateLimit` of 1 request per second. `BurstLimit` of 1 request per second.
 * - `GetFindings` - `RateLimit` of 3 requests per second. `BurstLimit` of 6 requests per second.
 * - `BatchImportFindings` - `RateLimit` of 10 requests per second. `BurstLimit` of 30 requests per second.
 * - `BatchUpdateFindings` - `RateLimit` of 10 requests per second. `BurstLimit` of 30 requests per second.
 * - `UpdateStandardsControl` - `RateLimit` of 1 request per second. `BurstLimit` of 5 requests per second.
 * - All other operations - `RateLimit` of 10 requests per second. `BurstLimit` of 30 requests per second.
 *
 * @public
 */
export class SecurityHub extends SecurityHubClient implements SecurityHub {}
createAggregatedClient(commands, SecurityHub, { paginators });
