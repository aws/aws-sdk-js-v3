// smithy-typescript generated code
import {
  type HostHeaderInputConfig,
  type HostHeaderResolvedConfig,
  type UserAgentInputConfig,
  type UserAgentResolvedConfig,
  getHostHeaderPlugin,
  getLoggerPlugin,
  getRecursionDetectionPlugin,
  getUserAgentPlugin,
  resolveHostHeaderConfig,
  resolveUserAgentConfig,
} from "@aws-sdk/core/client";
import {
  DefaultIdentityProviderConfig,
  getHttpAuthSchemeEndpointRuleSetPlugin,
  getHttpSigningPlugin,
} from "@smithy/core";
import {
  type DefaultsMode as __DefaultsMode,
  type SmithyConfiguration as __SmithyConfiguration,
  type SmithyResolvedConfiguration as __SmithyResolvedConfiguration,
  Client as __Client,
} from "@smithy/core/client";
import { type RegionInputConfig, type RegionResolvedConfig, resolveRegionConfig } from "@smithy/core/config";
import { type EndpointInputConfig, type EndpointResolvedConfig, resolveEndpointConfig } from "@smithy/core/endpoints";
import { type HttpHandlerUserInput as __HttpHandlerUserInput, getContentLengthPlugin } from "@smithy/core/protocols";
import {
  type RetryInputConfig,
  type RetryResolvedConfig,
  getRetryPlugin,
  resolveRetryConfig,
} from "@smithy/core/retry";
import { getSchemaSerdePlugin } from "@smithy/core/schema";
import type {
  AwsCredentialIdentityProvider,
  BodyLengthCalculator as __BodyLengthCalculator,
  CheckOptionalClientConfig as __CheckOptionalClientConfig,
  ChecksumConstructor as __ChecksumConstructor,
  Decoder as __Decoder,
  Encoder as __Encoder,
  HashConstructor as __HashConstructor,
  HttpHandlerOptions as __HttpHandlerOptions,
  Logger as __Logger,
  Provider as __Provider,
  StreamCollector as __StreamCollector,
  UrlParser as __UrlParser,
  UserAgent as __UserAgent,
} from "@smithy/types";

import {
  type HttpAuthSchemeInputConfig,
  type HttpAuthSchemeResolvedConfig,
  defaultSecurityHubHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptAdministratorInvitationCommandInput,
  AcceptAdministratorInvitationCommandOutput,
} from "./commands/AcceptAdministratorInvitationCommand";
import type { AcceptInvitationCommandInput, AcceptInvitationCommandOutput } from "./commands/AcceptInvitationCommand";
import type {
  BatchDeleteAutomationRulesCommandInput,
  BatchDeleteAutomationRulesCommandOutput,
} from "./commands/BatchDeleteAutomationRulesCommand";
import type {
  BatchDisableStandardsCommandInput,
  BatchDisableStandardsCommandOutput,
} from "./commands/BatchDisableStandardsCommand";
import type {
  BatchEnableStandardsCommandInput,
  BatchEnableStandardsCommandOutput,
} from "./commands/BatchEnableStandardsCommand";
import type {
  BatchGetAutomationRulesCommandInput,
  BatchGetAutomationRulesCommandOutput,
} from "./commands/BatchGetAutomationRulesCommand";
import type {
  BatchGetConfigurationPolicyAssociationsCommandInput,
  BatchGetConfigurationPolicyAssociationsCommandOutput,
} from "./commands/BatchGetConfigurationPolicyAssociationsCommand";
import type {
  BatchGetSecurityControlsCommandInput,
  BatchGetSecurityControlsCommandOutput,
} from "./commands/BatchGetSecurityControlsCommand";
import type {
  BatchGetStandardsControlAssociationsCommandInput,
  BatchGetStandardsControlAssociationsCommandOutput,
} from "./commands/BatchGetStandardsControlAssociationsCommand";
import type {
  BatchImportFindingsCommandInput,
  BatchImportFindingsCommandOutput,
} from "./commands/BatchImportFindingsCommand";
import type {
  BatchUpdateAutomationRulesCommandInput,
  BatchUpdateAutomationRulesCommandOutput,
} from "./commands/BatchUpdateAutomationRulesCommand";
import type {
  BatchUpdateFindingsCommandInput,
  BatchUpdateFindingsCommandOutput,
} from "./commands/BatchUpdateFindingsCommand";
import type {
  BatchUpdateFindingsV2CommandInput,
  BatchUpdateFindingsV2CommandOutput,
} from "./commands/BatchUpdateFindingsV2Command";
import type {
  BatchUpdateStandardsControlAssociationsCommandInput,
  BatchUpdateStandardsControlAssociationsCommandOutput,
} from "./commands/BatchUpdateStandardsControlAssociationsCommand";
import type {
  CancelExportJobV2CommandInput,
  CancelExportJobV2CommandOutput,
} from "./commands/CancelExportJobV2Command";
import type {
  CreateActionTargetCommandInput,
  CreateActionTargetCommandOutput,
} from "./commands/CreateActionTargetCommand";
import type {
  CreateAggregatorV2CommandInput,
  CreateAggregatorV2CommandOutput,
} from "./commands/CreateAggregatorV2Command";
import type {
  CreateAutomationRuleCommandInput,
  CreateAutomationRuleCommandOutput,
} from "./commands/CreateAutomationRuleCommand";
import type {
  CreateAutomationRuleV2CommandInput,
  CreateAutomationRuleV2CommandOutput,
} from "./commands/CreateAutomationRuleV2Command";
import type {
  CreateConfigurationPolicyCommandInput,
  CreateConfigurationPolicyCommandOutput,
} from "./commands/CreateConfigurationPolicyCommand";
import type { CreateConnectorCommandInput, CreateConnectorCommandOutput } from "./commands/CreateConnectorCommand";
import type {
  CreateConnectorV2CommandInput,
  CreateConnectorV2CommandOutput,
} from "./commands/CreateConnectorV2Command";
import type {
  CreateFindingAggregatorCommandInput,
  CreateFindingAggregatorCommandOutput,
} from "./commands/CreateFindingAggregatorCommand";
import type { CreateInsightCommandInput, CreateInsightCommandOutput } from "./commands/CreateInsightCommand";
import type { CreateMembersCommandInput, CreateMembersCommandOutput } from "./commands/CreateMembersCommand";
import type {
  CreateProviderDeploymentCommandInput,
  CreateProviderDeploymentCommandOutput,
} from "./commands/CreateProviderDeploymentCommand";
import type {
  CreateProviderTenantCommandInput,
  CreateProviderTenantCommandOutput,
} from "./commands/CreateProviderTenantCommand";
import type { CreateTicketV2CommandInput, CreateTicketV2CommandOutput } from "./commands/CreateTicketV2Command";
import type {
  DeclineInvitationsCommandInput,
  DeclineInvitationsCommandOutput,
} from "./commands/DeclineInvitationsCommand";
import type {
  DeleteActionTargetCommandInput,
  DeleteActionTargetCommandOutput,
} from "./commands/DeleteActionTargetCommand";
import type {
  DeleteAggregatorV2CommandInput,
  DeleteAggregatorV2CommandOutput,
} from "./commands/DeleteAggregatorV2Command";
import type {
  DeleteAutomationRuleV2CommandInput,
  DeleteAutomationRuleV2CommandOutput,
} from "./commands/DeleteAutomationRuleV2Command";
import type {
  DeleteConfigurationPolicyCommandInput,
  DeleteConfigurationPolicyCommandOutput,
} from "./commands/DeleteConfigurationPolicyCommand";
import type { DeleteConnectorCommandInput, DeleteConnectorCommandOutput } from "./commands/DeleteConnectorCommand";
import type {
  DeleteConnectorV2CommandInput,
  DeleteConnectorV2CommandOutput,
} from "./commands/DeleteConnectorV2Command";
import type {
  DeleteFindingAggregatorCommandInput,
  DeleteFindingAggregatorCommandOutput,
} from "./commands/DeleteFindingAggregatorCommand";
import type { DeleteInsightCommandInput, DeleteInsightCommandOutput } from "./commands/DeleteInsightCommand";
import type {
  DeleteInvitationsCommandInput,
  DeleteInvitationsCommandOutput,
} from "./commands/DeleteInvitationsCommand";
import type { DeleteMembersCommandInput, DeleteMembersCommandOutput } from "./commands/DeleteMembersCommand";
import type {
  DeleteProviderDeploymentCommandInput,
  DeleteProviderDeploymentCommandOutput,
} from "./commands/DeleteProviderDeploymentCommand";
import type {
  DeleteProviderTenantCommandInput,
  DeleteProviderTenantCommandOutput,
} from "./commands/DeleteProviderTenantCommand";
import type {
  DescribeActionTargetsCommandInput,
  DescribeActionTargetsCommandOutput,
} from "./commands/DescribeActionTargetsCommand";
import type { DescribeHubCommandInput, DescribeHubCommandOutput } from "./commands/DescribeHubCommand";
import type {
  DescribeOrganizationConfigurationCommandInput,
  DescribeOrganizationConfigurationCommandOutput,
} from "./commands/DescribeOrganizationConfigurationCommand";
import type { DescribeProductsCommandInput, DescribeProductsCommandOutput } from "./commands/DescribeProductsCommand";
import type {
  DescribeProductsV2CommandInput,
  DescribeProductsV2CommandOutput,
} from "./commands/DescribeProductsV2Command";
import type {
  DescribeSecurityHubV2CommandInput,
  DescribeSecurityHubV2CommandOutput,
} from "./commands/DescribeSecurityHubV2Command";
import type {
  DescribeStandardsCommandInput,
  DescribeStandardsCommandOutput,
} from "./commands/DescribeStandardsCommand";
import type {
  DescribeStandardsControlsCommandInput,
  DescribeStandardsControlsCommandOutput,
} from "./commands/DescribeStandardsControlsCommand";
import type {
  DisableImportFindingsForProductCommandInput,
  DisableImportFindingsForProductCommandOutput,
} from "./commands/DisableImportFindingsForProductCommand";
import type {
  DisableOrganizationAdminAccountCommandInput,
  DisableOrganizationAdminAccountCommandOutput,
} from "./commands/DisableOrganizationAdminAccountCommand";
import type {
  DisableSecurityHubCommandInput,
  DisableSecurityHubCommandOutput,
} from "./commands/DisableSecurityHubCommand";
import type {
  DisableSecurityHubFeatureV2CommandInput,
  DisableSecurityHubFeatureV2CommandOutput,
} from "./commands/DisableSecurityHubFeatureV2Command";
import type {
  DisableSecurityHubV2CommandInput,
  DisableSecurityHubV2CommandOutput,
} from "./commands/DisableSecurityHubV2Command";
import type {
  DisassociateFromAdministratorAccountCommandInput,
  DisassociateFromAdministratorAccountCommandOutput,
} from "./commands/DisassociateFromAdministratorAccountCommand";
import type {
  DisassociateFromMasterAccountCommandInput,
  DisassociateFromMasterAccountCommandOutput,
} from "./commands/DisassociateFromMasterAccountCommand";
import type {
  DisassociateMembersCommandInput,
  DisassociateMembersCommandOutput,
} from "./commands/DisassociateMembersCommand";
import type {
  EnableImportFindingsForProductCommandInput,
  EnableImportFindingsForProductCommandOutput,
} from "./commands/EnableImportFindingsForProductCommand";
import type {
  EnableOrganizationAdminAccountCommandInput,
  EnableOrganizationAdminAccountCommandOutput,
} from "./commands/EnableOrganizationAdminAccountCommand";
import type {
  EnableSecurityHubCommandInput,
  EnableSecurityHubCommandOutput,
} from "./commands/EnableSecurityHubCommand";
import type {
  EnableSecurityHubFeatureV2CommandInput,
  EnableSecurityHubFeatureV2CommandOutput,
} from "./commands/EnableSecurityHubFeatureV2Command";
import type {
  EnableSecurityHubV2CommandInput,
  EnableSecurityHubV2CommandOutput,
} from "./commands/EnableSecurityHubV2Command";
import type {
  GenerateRecommendedPolicyV2CommandInput,
  GenerateRecommendedPolicyV2CommandOutput,
} from "./commands/GenerateRecommendedPolicyV2Command";
import type {
  GetAdministratorAccountCommandInput,
  GetAdministratorAccountCommandOutput,
} from "./commands/GetAdministratorAccountCommand";
import type { GetAggregatorV2CommandInput, GetAggregatorV2CommandOutput } from "./commands/GetAggregatorV2Command";
import type {
  GetAutomationRuleV2CommandInput,
  GetAutomationRuleV2CommandOutput,
} from "./commands/GetAutomationRuleV2Command";
import type {
  GetConfigurationPolicyAssociationCommandInput,
  GetConfigurationPolicyAssociationCommandOutput,
} from "./commands/GetConfigurationPolicyAssociationCommand";
import type {
  GetConfigurationPolicyCommandInput,
  GetConfigurationPolicyCommandOutput,
} from "./commands/GetConfigurationPolicyCommand";
import type { GetConnectorCommandInput, GetConnectorCommandOutput } from "./commands/GetConnectorCommand";
import type { GetConnectorV2CommandInput, GetConnectorV2CommandOutput } from "./commands/GetConnectorV2Command";
import type {
  GetEnabledStandardsCommandInput,
  GetEnabledStandardsCommandOutput,
} from "./commands/GetEnabledStandardsCommand";
import type { GetExportJobV2CommandInput, GetExportJobV2CommandOutput } from "./commands/GetExportJobV2Command";
import type {
  GetFindingAggregatorCommandInput,
  GetFindingAggregatorCommandOutput,
} from "./commands/GetFindingAggregatorCommand";
import type {
  GetFindingHistoryCommandInput,
  GetFindingHistoryCommandOutput,
} from "./commands/GetFindingHistoryCommand";
import type { GetFindingsCommandInput, GetFindingsCommandOutput } from "./commands/GetFindingsCommand";
import type {
  GetFindingStatisticsV2CommandInput,
  GetFindingStatisticsV2CommandOutput,
} from "./commands/GetFindingStatisticsV2Command";
import type {
  GetFindingsTrendsV2CommandInput,
  GetFindingsTrendsV2CommandOutput,
} from "./commands/GetFindingsTrendsV2Command";
import type { GetFindingsV2CommandInput, GetFindingsV2CommandOutput } from "./commands/GetFindingsV2Command";
import type {
  GetInsightResultsCommandInput,
  GetInsightResultsCommandOutput,
} from "./commands/GetInsightResultsCommand";
import type { GetInsightsCommandInput, GetInsightsCommandOutput } from "./commands/GetInsightsCommand";
import type {
  GetInvitationsCountCommandInput,
  GetInvitationsCountCommandOutput,
} from "./commands/GetInvitationsCountCommand";
import type { GetMasterAccountCommandInput, GetMasterAccountCommandOutput } from "./commands/GetMasterAccountCommand";
import type { GetMembersCommandInput, GetMembersCommandOutput } from "./commands/GetMembersCommand";
import type {
  GetProviderDeploymentCommandInput,
  GetProviderDeploymentCommandOutput,
} from "./commands/GetProviderDeploymentCommand";
import type {
  GetProviderTenantCommandInput,
  GetProviderTenantCommandOutput,
} from "./commands/GetProviderTenantCommand";
import type {
  GetRecommendedPolicyV2CommandInput,
  GetRecommendedPolicyV2CommandOutput,
} from "./commands/GetRecommendedPolicyV2Command";
import type {
  GetRemediationsV2CommandInput,
  GetRemediationsV2CommandOutput,
} from "./commands/GetRemediationsV2Command";
import type {
  GetResourcesStatisticsV2CommandInput,
  GetResourcesStatisticsV2CommandOutput,
} from "./commands/GetResourcesStatisticsV2Command";
import type {
  GetResourcesTrendsV2CommandInput,
  GetResourcesTrendsV2CommandOutput,
} from "./commands/GetResourcesTrendsV2Command";
import type { GetResourcesV2CommandInput, GetResourcesV2CommandOutput } from "./commands/GetResourcesV2Command";
import type {
  GetSecurityControlDefinitionCommandInput,
  GetSecurityControlDefinitionCommandOutput,
} from "./commands/GetSecurityControlDefinitionCommand";
import type {
  GetSoftwareResourcesV2CommandInput,
  GetSoftwareResourcesV2CommandOutput,
} from "./commands/GetSoftwareResourcesV2Command";
import type {
  GetSoftwareStatisticsV2CommandInput,
  GetSoftwareStatisticsV2CommandOutput,
} from "./commands/GetSoftwareStatisticsV2Command";
import type { GetSoftwareV2CommandInput, GetSoftwareV2CommandOutput } from "./commands/GetSoftwareV2Command";
import type { InviteMembersCommandInput, InviteMembersCommandOutput } from "./commands/InviteMembersCommand";
import type {
  ListAggregatorsV2CommandInput,
  ListAggregatorsV2CommandOutput,
} from "./commands/ListAggregatorsV2Command";
import type {
  ListAutomationRulesCommandInput,
  ListAutomationRulesCommandOutput,
} from "./commands/ListAutomationRulesCommand";
import type {
  ListAutomationRulesV2CommandInput,
  ListAutomationRulesV2CommandOutput,
} from "./commands/ListAutomationRulesV2Command";
import type {
  ListConfigurationPoliciesCommandInput,
  ListConfigurationPoliciesCommandOutput,
} from "./commands/ListConfigurationPoliciesCommand";
import type {
  ListConfigurationPolicyAssociationsCommandInput,
  ListConfigurationPolicyAssociationsCommandOutput,
} from "./commands/ListConfigurationPolicyAssociationsCommand";
import type { ListConnectorsCommandInput, ListConnectorsCommandOutput } from "./commands/ListConnectorsCommand";
import type { ListConnectorsV2CommandInput, ListConnectorsV2CommandOutput } from "./commands/ListConnectorsV2Command";
import type {
  ListEnabledProductsForImportCommandInput,
  ListEnabledProductsForImportCommandOutput,
} from "./commands/ListEnabledProductsForImportCommand";
import type { ListExportJobsV2CommandInput, ListExportJobsV2CommandOutput } from "./commands/ListExportJobsV2Command";
import type {
  ListExposuresByRemediationV2CommandInput,
  ListExposuresByRemediationV2CommandOutput,
} from "./commands/ListExposuresByRemediationV2Command";
import type {
  ListFindingAggregatorsCommandInput,
  ListFindingAggregatorsCommandOutput,
} from "./commands/ListFindingAggregatorsCommand";
import type {
  ListFreeTrialStatusesV2CommandInput,
  ListFreeTrialStatusesV2CommandOutput,
} from "./commands/ListFreeTrialStatusesV2Command";
import type { ListInvitationsCommandInput, ListInvitationsCommandOutput } from "./commands/ListInvitationsCommand";
import type { ListMembersCommandInput, ListMembersCommandOutput } from "./commands/ListMembersCommand";
import type {
  ListOrganizationAdminAccountsCommandInput,
  ListOrganizationAdminAccountsCommandOutput,
} from "./commands/ListOrganizationAdminAccountsCommand";
import type {
  ListProviderDeploymentsCommandInput,
  ListProviderDeploymentsCommandOutput,
} from "./commands/ListProviderDeploymentsCommand";
import type {
  ListProviderTenantsCommandInput,
  ListProviderTenantsCommandOutput,
} from "./commands/ListProviderTenantsCommand";
import type {
  ListSecurityControlDefinitionsCommandInput,
  ListSecurityControlDefinitionsCommandOutput,
} from "./commands/ListSecurityControlDefinitionsCommand";
import type {
  ListStandardsControlAssociationsCommandInput,
  ListStandardsControlAssociationsCommandOutput,
} from "./commands/ListStandardsControlAssociationsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutProviderParametersCommandInput,
  PutProviderParametersCommandOutput,
} from "./commands/PutProviderParametersCommand";
import type {
  RegisterConnectorV2CommandInput,
  RegisterConnectorV2CommandOutput,
} from "./commands/RegisterConnectorV2Command";
import type {
  StartConfigurationPolicyAssociationCommandInput,
  StartConfigurationPolicyAssociationCommandOutput,
} from "./commands/StartConfigurationPolicyAssociationCommand";
import type {
  StartConfigurationPolicyDisassociationCommandInput,
  StartConfigurationPolicyDisassociationCommandOutput,
} from "./commands/StartConfigurationPolicyDisassociationCommand";
import type { StartExportJobV2CommandInput, StartExportJobV2CommandOutput } from "./commands/StartExportJobV2Command";
import type {
  StartProviderDeploymentCommandInput,
  StartProviderDeploymentCommandOutput,
} from "./commands/StartProviderDeploymentCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateActionTargetCommandInput,
  UpdateActionTargetCommandOutput,
} from "./commands/UpdateActionTargetCommand";
import type {
  UpdateAggregatorV2CommandInput,
  UpdateAggregatorV2CommandOutput,
} from "./commands/UpdateAggregatorV2Command";
import type {
  UpdateAutomationRuleV2CommandInput,
  UpdateAutomationRuleV2CommandOutput,
} from "./commands/UpdateAutomationRuleV2Command";
import type {
  UpdateConfigurationPolicyCommandInput,
  UpdateConfigurationPolicyCommandOutput,
} from "./commands/UpdateConfigurationPolicyCommand";
import type { UpdateConnectorCommandInput, UpdateConnectorCommandOutput } from "./commands/UpdateConnectorCommand";
import type {
  UpdateConnectorV2CommandInput,
  UpdateConnectorV2CommandOutput,
} from "./commands/UpdateConnectorV2Command";
import type {
  UpdateFindingAggregatorCommandInput,
  UpdateFindingAggregatorCommandOutput,
} from "./commands/UpdateFindingAggregatorCommand";
import type { UpdateFindingsCommandInput, UpdateFindingsCommandOutput } from "./commands/UpdateFindingsCommand";
import type { UpdateInsightCommandInput, UpdateInsightCommandOutput } from "./commands/UpdateInsightCommand";
import type {
  UpdateOrganizationConfigurationCommandInput,
  UpdateOrganizationConfigurationCommandOutput,
} from "./commands/UpdateOrganizationConfigurationCommand";
import type {
  UpdateProviderDeploymentCommandInput,
  UpdateProviderDeploymentCommandOutput,
} from "./commands/UpdateProviderDeploymentCommand";
import type {
  UpdateProviderTenantCommandInput,
  UpdateProviderTenantCommandOutput,
} from "./commands/UpdateProviderTenantCommand";
import type {
  UpdateSecurityControlCommandInput,
  UpdateSecurityControlCommandOutput,
} from "./commands/UpdateSecurityControlCommand";
import type {
  UpdateSecurityHubConfigurationCommandInput,
  UpdateSecurityHubConfigurationCommandOutput,
} from "./commands/UpdateSecurityHubConfigurationCommand";
import type {
  UpdateSecurityHubV2CommandInput,
  UpdateSecurityHubV2CommandOutput,
} from "./commands/UpdateSecurityHubV2Command";
import type {
  UpdateStandardsControlCommandInput,
  UpdateStandardsControlCommandOutput,
} from "./commands/UpdateStandardsControlCommand";
import {
  type ClientInputEndpointParameters,
  type ClientResolvedEndpointParameters,
  type EndpointParameters,
  resolveClientEndpointParameters,
} from "./endpoint/EndpointParameters";
import { getRuntimeConfig as __getRuntimeConfig } from "./runtimeConfig";
import { type RuntimeExtension, type RuntimeExtensionsConfig, resolveRuntimeExtensions } from "./runtimeExtensions";

export { __Client };

/**
 * @public
 */
export type ServiceInputTypes =
  | AcceptAdministratorInvitationCommandInput
  | AcceptInvitationCommandInput
  | BatchDeleteAutomationRulesCommandInput
  | BatchDisableStandardsCommandInput
  | BatchEnableStandardsCommandInput
  | BatchGetAutomationRulesCommandInput
  | BatchGetConfigurationPolicyAssociationsCommandInput
  | BatchGetSecurityControlsCommandInput
  | BatchGetStandardsControlAssociationsCommandInput
  | BatchImportFindingsCommandInput
  | BatchUpdateAutomationRulesCommandInput
  | BatchUpdateFindingsCommandInput
  | BatchUpdateFindingsV2CommandInput
  | BatchUpdateStandardsControlAssociationsCommandInput
  | CancelExportJobV2CommandInput
  | CreateActionTargetCommandInput
  | CreateAggregatorV2CommandInput
  | CreateAutomationRuleCommandInput
  | CreateAutomationRuleV2CommandInput
  | CreateConfigurationPolicyCommandInput
  | CreateConnectorCommandInput
  | CreateConnectorV2CommandInput
  | CreateFindingAggregatorCommandInput
  | CreateInsightCommandInput
  | CreateMembersCommandInput
  | CreateProviderDeploymentCommandInput
  | CreateProviderTenantCommandInput
  | CreateTicketV2CommandInput
  | DeclineInvitationsCommandInput
  | DeleteActionTargetCommandInput
  | DeleteAggregatorV2CommandInput
  | DeleteAutomationRuleV2CommandInput
  | DeleteConfigurationPolicyCommandInput
  | DeleteConnectorCommandInput
  | DeleteConnectorV2CommandInput
  | DeleteFindingAggregatorCommandInput
  | DeleteInsightCommandInput
  | DeleteInvitationsCommandInput
  | DeleteMembersCommandInput
  | DeleteProviderDeploymentCommandInput
  | DeleteProviderTenantCommandInput
  | DescribeActionTargetsCommandInput
  | DescribeHubCommandInput
  | DescribeOrganizationConfigurationCommandInput
  | DescribeProductsCommandInput
  | DescribeProductsV2CommandInput
  | DescribeSecurityHubV2CommandInput
  | DescribeStandardsCommandInput
  | DescribeStandardsControlsCommandInput
  | DisableImportFindingsForProductCommandInput
  | DisableOrganizationAdminAccountCommandInput
  | DisableSecurityHubCommandInput
  | DisableSecurityHubFeatureV2CommandInput
  | DisableSecurityHubV2CommandInput
  | DisassociateFromAdministratorAccountCommandInput
  | DisassociateFromMasterAccountCommandInput
  | DisassociateMembersCommandInput
  | EnableImportFindingsForProductCommandInput
  | EnableOrganizationAdminAccountCommandInput
  | EnableSecurityHubCommandInput
  | EnableSecurityHubFeatureV2CommandInput
  | EnableSecurityHubV2CommandInput
  | GenerateRecommendedPolicyV2CommandInput
  | GetAdministratorAccountCommandInput
  | GetAggregatorV2CommandInput
  | GetAutomationRuleV2CommandInput
  | GetConfigurationPolicyAssociationCommandInput
  | GetConfigurationPolicyCommandInput
  | GetConnectorCommandInput
  | GetConnectorV2CommandInput
  | GetEnabledStandardsCommandInput
  | GetExportJobV2CommandInput
  | GetFindingAggregatorCommandInput
  | GetFindingHistoryCommandInput
  | GetFindingStatisticsV2CommandInput
  | GetFindingsCommandInput
  | GetFindingsTrendsV2CommandInput
  | GetFindingsV2CommandInput
  | GetInsightResultsCommandInput
  | GetInsightsCommandInput
  | GetInvitationsCountCommandInput
  | GetMasterAccountCommandInput
  | GetMembersCommandInput
  | GetProviderDeploymentCommandInput
  | GetProviderTenantCommandInput
  | GetRecommendedPolicyV2CommandInput
  | GetRemediationsV2CommandInput
  | GetResourcesStatisticsV2CommandInput
  | GetResourcesTrendsV2CommandInput
  | GetResourcesV2CommandInput
  | GetSecurityControlDefinitionCommandInput
  | GetSoftwareResourcesV2CommandInput
  | GetSoftwareStatisticsV2CommandInput
  | GetSoftwareV2CommandInput
  | InviteMembersCommandInput
  | ListAggregatorsV2CommandInput
  | ListAutomationRulesCommandInput
  | ListAutomationRulesV2CommandInput
  | ListConfigurationPoliciesCommandInput
  | ListConfigurationPolicyAssociationsCommandInput
  | ListConnectorsCommandInput
  | ListConnectorsV2CommandInput
  | ListEnabledProductsForImportCommandInput
  | ListExportJobsV2CommandInput
  | ListExposuresByRemediationV2CommandInput
  | ListFindingAggregatorsCommandInput
  | ListFreeTrialStatusesV2CommandInput
  | ListInvitationsCommandInput
  | ListMembersCommandInput
  | ListOrganizationAdminAccountsCommandInput
  | ListProviderDeploymentsCommandInput
  | ListProviderTenantsCommandInput
  | ListSecurityControlDefinitionsCommandInput
  | ListStandardsControlAssociationsCommandInput
  | ListTagsForResourceCommandInput
  | PutProviderParametersCommandInput
  | RegisterConnectorV2CommandInput
  | StartConfigurationPolicyAssociationCommandInput
  | StartConfigurationPolicyDisassociationCommandInput
  | StartExportJobV2CommandInput
  | StartProviderDeploymentCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateActionTargetCommandInput
  | UpdateAggregatorV2CommandInput
  | UpdateAutomationRuleV2CommandInput
  | UpdateConfigurationPolicyCommandInput
  | UpdateConnectorCommandInput
  | UpdateConnectorV2CommandInput
  | UpdateFindingAggregatorCommandInput
  | UpdateFindingsCommandInput
  | UpdateInsightCommandInput
  | UpdateOrganizationConfigurationCommandInput
  | UpdateProviderDeploymentCommandInput
  | UpdateProviderTenantCommandInput
  | UpdateSecurityControlCommandInput
  | UpdateSecurityHubConfigurationCommandInput
  | UpdateSecurityHubV2CommandInput
  | UpdateStandardsControlCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptAdministratorInvitationCommandOutput
  | AcceptInvitationCommandOutput
  | BatchDeleteAutomationRulesCommandOutput
  | BatchDisableStandardsCommandOutput
  | BatchEnableStandardsCommandOutput
  | BatchGetAutomationRulesCommandOutput
  | BatchGetConfigurationPolicyAssociationsCommandOutput
  | BatchGetSecurityControlsCommandOutput
  | BatchGetStandardsControlAssociationsCommandOutput
  | BatchImportFindingsCommandOutput
  | BatchUpdateAutomationRulesCommandOutput
  | BatchUpdateFindingsCommandOutput
  | BatchUpdateFindingsV2CommandOutput
  | BatchUpdateStandardsControlAssociationsCommandOutput
  | CancelExportJobV2CommandOutput
  | CreateActionTargetCommandOutput
  | CreateAggregatorV2CommandOutput
  | CreateAutomationRuleCommandOutput
  | CreateAutomationRuleV2CommandOutput
  | CreateConfigurationPolicyCommandOutput
  | CreateConnectorCommandOutput
  | CreateConnectorV2CommandOutput
  | CreateFindingAggregatorCommandOutput
  | CreateInsightCommandOutput
  | CreateMembersCommandOutput
  | CreateProviderDeploymentCommandOutput
  | CreateProviderTenantCommandOutput
  | CreateTicketV2CommandOutput
  | DeclineInvitationsCommandOutput
  | DeleteActionTargetCommandOutput
  | DeleteAggregatorV2CommandOutput
  | DeleteAutomationRuleV2CommandOutput
  | DeleteConfigurationPolicyCommandOutput
  | DeleteConnectorCommandOutput
  | DeleteConnectorV2CommandOutput
  | DeleteFindingAggregatorCommandOutput
  | DeleteInsightCommandOutput
  | DeleteInvitationsCommandOutput
  | DeleteMembersCommandOutput
  | DeleteProviderDeploymentCommandOutput
  | DeleteProviderTenantCommandOutput
  | DescribeActionTargetsCommandOutput
  | DescribeHubCommandOutput
  | DescribeOrganizationConfigurationCommandOutput
  | DescribeProductsCommandOutput
  | DescribeProductsV2CommandOutput
  | DescribeSecurityHubV2CommandOutput
  | DescribeStandardsCommandOutput
  | DescribeStandardsControlsCommandOutput
  | DisableImportFindingsForProductCommandOutput
  | DisableOrganizationAdminAccountCommandOutput
  | DisableSecurityHubCommandOutput
  | DisableSecurityHubFeatureV2CommandOutput
  | DisableSecurityHubV2CommandOutput
  | DisassociateFromAdministratorAccountCommandOutput
  | DisassociateFromMasterAccountCommandOutput
  | DisassociateMembersCommandOutput
  | EnableImportFindingsForProductCommandOutput
  | EnableOrganizationAdminAccountCommandOutput
  | EnableSecurityHubCommandOutput
  | EnableSecurityHubFeatureV2CommandOutput
  | EnableSecurityHubV2CommandOutput
  | GenerateRecommendedPolicyV2CommandOutput
  | GetAdministratorAccountCommandOutput
  | GetAggregatorV2CommandOutput
  | GetAutomationRuleV2CommandOutput
  | GetConfigurationPolicyAssociationCommandOutput
  | GetConfigurationPolicyCommandOutput
  | GetConnectorCommandOutput
  | GetConnectorV2CommandOutput
  | GetEnabledStandardsCommandOutput
  | GetExportJobV2CommandOutput
  | GetFindingAggregatorCommandOutput
  | GetFindingHistoryCommandOutput
  | GetFindingStatisticsV2CommandOutput
  | GetFindingsCommandOutput
  | GetFindingsTrendsV2CommandOutput
  | GetFindingsV2CommandOutput
  | GetInsightResultsCommandOutput
  | GetInsightsCommandOutput
  | GetInvitationsCountCommandOutput
  | GetMasterAccountCommandOutput
  | GetMembersCommandOutput
  | GetProviderDeploymentCommandOutput
  | GetProviderTenantCommandOutput
  | GetRecommendedPolicyV2CommandOutput
  | GetRemediationsV2CommandOutput
  | GetResourcesStatisticsV2CommandOutput
  | GetResourcesTrendsV2CommandOutput
  | GetResourcesV2CommandOutput
  | GetSecurityControlDefinitionCommandOutput
  | GetSoftwareResourcesV2CommandOutput
  | GetSoftwareStatisticsV2CommandOutput
  | GetSoftwareV2CommandOutput
  | InviteMembersCommandOutput
  | ListAggregatorsV2CommandOutput
  | ListAutomationRulesCommandOutput
  | ListAutomationRulesV2CommandOutput
  | ListConfigurationPoliciesCommandOutput
  | ListConfigurationPolicyAssociationsCommandOutput
  | ListConnectorsCommandOutput
  | ListConnectorsV2CommandOutput
  | ListEnabledProductsForImportCommandOutput
  | ListExportJobsV2CommandOutput
  | ListExposuresByRemediationV2CommandOutput
  | ListFindingAggregatorsCommandOutput
  | ListFreeTrialStatusesV2CommandOutput
  | ListInvitationsCommandOutput
  | ListMembersCommandOutput
  | ListOrganizationAdminAccountsCommandOutput
  | ListProviderDeploymentsCommandOutput
  | ListProviderTenantsCommandOutput
  | ListSecurityControlDefinitionsCommandOutput
  | ListStandardsControlAssociationsCommandOutput
  | ListTagsForResourceCommandOutput
  | PutProviderParametersCommandOutput
  | RegisterConnectorV2CommandOutput
  | StartConfigurationPolicyAssociationCommandOutput
  | StartConfigurationPolicyDisassociationCommandOutput
  | StartExportJobV2CommandOutput
  | StartProviderDeploymentCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateActionTargetCommandOutput
  | UpdateAggregatorV2CommandOutput
  | UpdateAutomationRuleV2CommandOutput
  | UpdateConfigurationPolicyCommandOutput
  | UpdateConnectorCommandOutput
  | UpdateConnectorV2CommandOutput
  | UpdateFindingAggregatorCommandOutput
  | UpdateFindingsCommandOutput
  | UpdateInsightCommandOutput
  | UpdateOrganizationConfigurationCommandOutput
  | UpdateProviderDeploymentCommandOutput
  | UpdateProviderTenantCommandOutput
  | UpdateSecurityControlCommandOutput
  | UpdateSecurityHubConfigurationCommandOutput
  | UpdateSecurityHubV2CommandOutput
  | UpdateStandardsControlCommandOutput;

/**
 * @public
 */
export interface ClientDefaults extends Partial<__SmithyConfiguration<__HttpHandlerOptions>> {
  /**
   * The HTTP handler to use or its constructor options. Fetch in browser and Https in Nodejs.
   */
  requestHandler?: __HttpHandlerUserInput;

  /**
   * A constructor for a class implementing the {@link @smithy/types#ChecksumConstructor} interface
   * that computes the SHA-256 HMAC or checksum of a string or binary buffer.
   * @internal
   */
  sha256?: __ChecksumConstructor | __HashConstructor;

  /**
   * The function that will be used to convert strings into HTTP endpoints.
   * @internal
   */
  urlParser?: __UrlParser;

  /**
   * A function that can calculate the length of a request body.
   * @internal
   */
  bodyLengthChecker?: __BodyLengthCalculator;

  /**
   * A function that converts a stream into an array of bytes.
   * @internal
   */
  streamCollector?: __StreamCollector;

  /**
   * The function that will be used to convert a base64-encoded string to a byte array.
   * @internal
   */
  base64Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a base64-encoded string.
   * @internal
   */
  base64Encoder?: __Encoder;

  /**
   * The function that will be used to convert a UTF8-encoded string to a byte array.
   * @internal
   */
  utf8Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a UTF-8 encoded string.
   * @internal
   */
  utf8Encoder?: __Encoder;

  /**
   * The runtime environment.
   * @internal
   */
  runtime?: string;

  /**
   * Disable dynamically changing the endpoint of the client based on the hostPrefix
   * trait of an operation.
   */
  disableHostPrefix?: boolean;

  /**
   * Unique service identifier.
   * @internal
   */
  serviceId?: string;

  /**
   * Enables IPv6/IPv4 dualstack endpoint.
   */
  useDualstackEndpoint?: boolean | __Provider<boolean>;

  /**
   * Enables FIPS compatible endpoints.
   */
  useFipsEndpoint?: boolean | __Provider<boolean>;

  /**
   * The AWS region to which this client will send requests
   */
  region?: string | __Provider<string>;

  /**
   * Setting a client profile is similar to setting a value for the
   * AWS_PROFILE environment variable. Setting a profile on a client
   * in code only affects the single client instance, unlike AWS_PROFILE.
   *
   * When set, and only for environments where an AWS configuration
   * file exists, fields configurable by this file will be retrieved
   * from the specified profile within that file.
   * Conflicting code configuration and environment variables will
   * still have higher priority.
   *
   * For client credential resolution that involves checking the AWS
   * configuration file, the client's profile (this value) will be
   * used unless a different profile is set in the credential
   * provider options.
   *
   */
  profile?: string;

  /**
   * The provider populating default tracking information to be sent with `user-agent`, `x-amz-user-agent` header
   * @internal
   */
  defaultUserAgentProvider?: __Provider<__UserAgent>;

  /**
   * Default credentials provider; Not available in browser runtime.
   * @deprecated
   * @internal
   */
  credentialDefaultProvider?: (input: any) => AwsCredentialIdentityProvider;

  /**
   * Value for how many times a request will be made at most in case of retry.
   */
  maxAttempts?: number | __Provider<number>;

  /**
   * Specifies which retry algorithm to use.
   * Accepted values are "standard" and "adaptive".
   * @see https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
   *
   */
  retryMode?: string | __Provider<string>;

  /**
   * Optional logger for logging debug/info/warn/error.
   */
  logger?: __Logger;

  /**
   * Optional extensions
   */
  extensions?: RuntimeExtension[];

  /**
   * The {@link @smithy/smithy-client#DefaultsMode} that will be used to determine how certain default configuration options are resolved in
   * the SDK.
   */
  defaultsMode?: __DefaultsMode | __Provider<__DefaultsMode>;
}

/**
 * @public
 */
export type SecurityHubClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
  ClientDefaults &
  UserAgentInputConfig &
  RetryInputConfig &
  RegionInputConfig &
  HostHeaderInputConfig &
  EndpointInputConfig<EndpointParameters> &
  HttpAuthSchemeInputConfig &
  ClientInputEndpointParameters;
/**
 * @public
 *
 *  The configuration interface of SecurityHubClient class constructor that set the region, credentials and other options.
 */
export interface SecurityHubClientConfig extends SecurityHubClientConfigType {}

/**
 * @public
 */
export type SecurityHubClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
  Required<ClientDefaults> &
  RuntimeExtensionsConfig &
  UserAgentResolvedConfig &
  RetryResolvedConfig &
  RegionResolvedConfig &
  HostHeaderResolvedConfig &
  EndpointResolvedConfig<EndpointParameters> &
  HttpAuthSchemeResolvedConfig &
  ClientResolvedEndpointParameters;
/**
 * @public
 *
 *  The resolved configuration interface of SecurityHubClient class. This is resolved and normalized from the
 *  {@link SecurityHubClientConfig | constructor configuration interface}.
 */
export interface SecurityHubClientResolvedConfig extends SecurityHubClientResolvedConfigType {}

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
export class SecurityHubClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  SecurityHubClientResolvedConfig
> {
  /**
   * The resolved configuration of SecurityHubClient class. This is resolved and normalized from the
   * {@link SecurityHubClientConfig | constructor configuration interface}.
   */
  readonly config: SecurityHubClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<SecurityHubClientConfig>) {
    const _config_0 = __getRuntimeConfig(configuration || {});
    super(_config_0 as any);
    this.initConfig = _config_0;
    const _config_1 = resolveClientEndpointParameters(_config_0);
    const _config_2 = resolveUserAgentConfig(_config_1);
    const _config_3 = resolveRetryConfig(_config_2);
    const _config_4 = resolveRegionConfig(_config_3);
    const _config_5 = resolveHostHeaderConfig(_config_4);
    const _config_6 = resolveEndpointConfig(_config_5);
    const _config_7 = resolveHttpAuthSchemeConfig(_config_6);
    const _config_8 = resolveRuntimeExtensions(_config_7, configuration?.extensions || []);
    this.config = _config_8;
    this.middlewareStack.use(getSchemaSerdePlugin(this.config));
    this.middlewareStack.use(getUserAgentPlugin(this.config));
    this.middlewareStack.use(getRetryPlugin(this.config));
    this.middlewareStack.use(getContentLengthPlugin(this.config));
    this.middlewareStack.use(getHostHeaderPlugin(this.config));
    this.middlewareStack.use(getLoggerPlugin(this.config));
    this.middlewareStack.use(getRecursionDetectionPlugin(this.config));
    this.middlewareStack.use(
      getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: defaultSecurityHubHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: SecurityHubClientResolvedConfig) =>
          new DefaultIdentityProviderConfig({
            "aws.auth#sigv4": config.credentials,
          }),
      })
    );
    this.middlewareStack.use(getHttpSigningPlugin(this.config));
  }

  /**
   * Destroy underlying resources, like sockets. It's usually not necessary to do this.
   * However in Node.js, it's best to explicitly shut down the client's agent when it is no longer needed.
   * Otherwise, sockets might stay open for quite a long time before the server terminates them.
   */
  destroy(): void {
    super.destroy();
  }
}
