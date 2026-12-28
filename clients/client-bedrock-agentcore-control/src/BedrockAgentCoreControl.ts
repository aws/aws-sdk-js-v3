// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import { BedrockAgentCoreControlClient } from "./BedrockAgentCoreControlClient";
import {
  type AddDatasetExamplesCommandInput,
  type AddDatasetExamplesCommandOutput,
  AddDatasetExamplesCommand,
} from "./commands/AddDatasetExamplesCommand";
import {
  type BatchPutGatewayRateLimitsCommandInput,
  type BatchPutGatewayRateLimitsCommandOutput,
  BatchPutGatewayRateLimitsCommand,
} from "./commands/BatchPutGatewayRateLimitsCommand";
import {
  type CreateAgentRuntimeCommandInput,
  type CreateAgentRuntimeCommandOutput,
  CreateAgentRuntimeCommand,
} from "./commands/CreateAgentRuntimeCommand";
import {
  type CreateAgentRuntimeEndpointCommandInput,
  type CreateAgentRuntimeEndpointCommandOutput,
  CreateAgentRuntimeEndpointCommand,
} from "./commands/CreateAgentRuntimeEndpointCommand";
import {
  type CreateApiKeyCredentialProviderCommandInput,
  type CreateApiKeyCredentialProviderCommandOutput,
  CreateApiKeyCredentialProviderCommand,
} from "./commands/CreateApiKeyCredentialProviderCommand";
import {
  type CreateBrowserCommandInput,
  type CreateBrowserCommandOutput,
  CreateBrowserCommand,
} from "./commands/CreateBrowserCommand";
import {
  type CreateBrowserProfileCommandInput,
  type CreateBrowserProfileCommandOutput,
  CreateBrowserProfileCommand,
} from "./commands/CreateBrowserProfileCommand";
import {
  type CreateCapacityProviderCommandInput,
  type CreateCapacityProviderCommandOutput,
  CreateCapacityProviderCommand,
} from "./commands/CreateCapacityProviderCommand";
import {
  type CreateCodeInterpreterCommandInput,
  type CreateCodeInterpreterCommandOutput,
  CreateCodeInterpreterCommand,
} from "./commands/CreateCodeInterpreterCommand";
import {
  type CreateConfigurationBundleCommandInput,
  type CreateConfigurationBundleCommandOutput,
  CreateConfigurationBundleCommand,
} from "./commands/CreateConfigurationBundleCommand";
import {
  type CreateConsentPortalCommandInput,
  type CreateConsentPortalCommandOutput,
  CreateConsentPortalCommand,
} from "./commands/CreateConsentPortalCommand";
import {
  type CreateDatasetCommandInput,
  type CreateDatasetCommandOutput,
  CreateDatasetCommand,
} from "./commands/CreateDatasetCommand";
import {
  type CreateDatasetVersionCommandInput,
  type CreateDatasetVersionCommandOutput,
  CreateDatasetVersionCommand,
} from "./commands/CreateDatasetVersionCommand";
import {
  type CreateEvaluatorCommandInput,
  type CreateEvaluatorCommandOutput,
  CreateEvaluatorCommand,
} from "./commands/CreateEvaluatorCommand";
import {
  type CreateGatewayCommandInput,
  type CreateGatewayCommandOutput,
  CreateGatewayCommand,
} from "./commands/CreateGatewayCommand";
import {
  type CreateGatewayRateLimitCommandInput,
  type CreateGatewayRateLimitCommandOutput,
  CreateGatewayRateLimitCommand,
} from "./commands/CreateGatewayRateLimitCommand";
import {
  type CreateGatewayRuleCommandInput,
  type CreateGatewayRuleCommandOutput,
  CreateGatewayRuleCommand,
} from "./commands/CreateGatewayRuleCommand";
import {
  type CreateGatewayTargetCommandInput,
  type CreateGatewayTargetCommandOutput,
  CreateGatewayTargetCommand,
} from "./commands/CreateGatewayTargetCommand";
import {
  type CreateHarnessCommandInput,
  type CreateHarnessCommandOutput,
  CreateHarnessCommand,
} from "./commands/CreateHarnessCommand";
import {
  type CreateHarnessEndpointCommandInput,
  type CreateHarnessEndpointCommandOutput,
  CreateHarnessEndpointCommand,
} from "./commands/CreateHarnessEndpointCommand";
import {
  type CreateMemoryCommandInput,
  type CreateMemoryCommandOutput,
  CreateMemoryCommand,
} from "./commands/CreateMemoryCommand";
import {
  type CreateOauth2CredentialProviderCommandInput,
  type CreateOauth2CredentialProviderCommandOutput,
  CreateOauth2CredentialProviderCommand,
} from "./commands/CreateOauth2CredentialProviderCommand";
import {
  type CreateOnlineEvaluationConfigCommandInput,
  type CreateOnlineEvaluationConfigCommandOutput,
  CreateOnlineEvaluationConfigCommand,
} from "./commands/CreateOnlineEvaluationConfigCommand";
import {
  type CreatePaymentConnectorCommandInput,
  type CreatePaymentConnectorCommandOutput,
  CreatePaymentConnectorCommand,
} from "./commands/CreatePaymentConnectorCommand";
import {
  type CreatePaymentCredentialProviderCommandInput,
  type CreatePaymentCredentialProviderCommandOutput,
  CreatePaymentCredentialProviderCommand,
} from "./commands/CreatePaymentCredentialProviderCommand";
import {
  type CreatePaymentManagerCommandInput,
  type CreatePaymentManagerCommandOutput,
  CreatePaymentManagerCommand,
} from "./commands/CreatePaymentManagerCommand";
import {
  type CreatePolicyCommandInput,
  type CreatePolicyCommandOutput,
  CreatePolicyCommand,
} from "./commands/CreatePolicyCommand";
import {
  type CreatePolicyEngineCommandInput,
  type CreatePolicyEngineCommandOutput,
  CreatePolicyEngineCommand,
} from "./commands/CreatePolicyEngineCommand";
import {
  type CreateRegistryCommandInput,
  type CreateRegistryCommandOutput,
  CreateRegistryCommand,
} from "./commands/CreateRegistryCommand";
import {
  type CreateRegistryRecordCommandInput,
  type CreateRegistryRecordCommandOutput,
  CreateRegistryRecordCommand,
} from "./commands/CreateRegistryRecordCommand";
import {
  type CreateWorkloadIdentityCommandInput,
  type CreateWorkloadIdentityCommandOutput,
  CreateWorkloadIdentityCommand,
} from "./commands/CreateWorkloadIdentityCommand";
import {
  type DeleteAgentRuntimeCommandInput,
  type DeleteAgentRuntimeCommandOutput,
  DeleteAgentRuntimeCommand,
} from "./commands/DeleteAgentRuntimeCommand";
import {
  type DeleteAgentRuntimeEndpointCommandInput,
  type DeleteAgentRuntimeEndpointCommandOutput,
  DeleteAgentRuntimeEndpointCommand,
} from "./commands/DeleteAgentRuntimeEndpointCommand";
import {
  type DeleteApiKeyCredentialProviderCommandInput,
  type DeleteApiKeyCredentialProviderCommandOutput,
  DeleteApiKeyCredentialProviderCommand,
} from "./commands/DeleteApiKeyCredentialProviderCommand";
import {
  type DeleteBrowserCommandInput,
  type DeleteBrowserCommandOutput,
  DeleteBrowserCommand,
} from "./commands/DeleteBrowserCommand";
import {
  type DeleteBrowserProfileCommandInput,
  type DeleteBrowserProfileCommandOutput,
  DeleteBrowserProfileCommand,
} from "./commands/DeleteBrowserProfileCommand";
import {
  type DeleteCapacityProviderCommandInput,
  type DeleteCapacityProviderCommandOutput,
  DeleteCapacityProviderCommand,
} from "./commands/DeleteCapacityProviderCommand";
import {
  type DeleteCodeInterpreterCommandInput,
  type DeleteCodeInterpreterCommandOutput,
  DeleteCodeInterpreterCommand,
} from "./commands/DeleteCodeInterpreterCommand";
import {
  type DeleteConfigurationBundleCommandInput,
  type DeleteConfigurationBundleCommandOutput,
  DeleteConfigurationBundleCommand,
} from "./commands/DeleteConfigurationBundleCommand";
import {
  type DeleteConsentPortalCommandInput,
  type DeleteConsentPortalCommandOutput,
  DeleteConsentPortalCommand,
} from "./commands/DeleteConsentPortalCommand";
import {
  type DeleteDatasetCommandInput,
  type DeleteDatasetCommandOutput,
  DeleteDatasetCommand,
} from "./commands/DeleteDatasetCommand";
import {
  type DeleteDatasetExamplesCommandInput,
  type DeleteDatasetExamplesCommandOutput,
  DeleteDatasetExamplesCommand,
} from "./commands/DeleteDatasetExamplesCommand";
import {
  type DeleteEvaluatorCommandInput,
  type DeleteEvaluatorCommandOutput,
  DeleteEvaluatorCommand,
} from "./commands/DeleteEvaluatorCommand";
import {
  type DeleteGatewayCommandInput,
  type DeleteGatewayCommandOutput,
  DeleteGatewayCommand,
} from "./commands/DeleteGatewayCommand";
import {
  type DeleteGatewayRateLimitCommandInput,
  type DeleteGatewayRateLimitCommandOutput,
  DeleteGatewayRateLimitCommand,
} from "./commands/DeleteGatewayRateLimitCommand";
import {
  type DeleteGatewayRuleCommandInput,
  type DeleteGatewayRuleCommandOutput,
  DeleteGatewayRuleCommand,
} from "./commands/DeleteGatewayRuleCommand";
import {
  type DeleteGatewayTargetCommandInput,
  type DeleteGatewayTargetCommandOutput,
  DeleteGatewayTargetCommand,
} from "./commands/DeleteGatewayTargetCommand";
import {
  type DeleteHarnessCommandInput,
  type DeleteHarnessCommandOutput,
  DeleteHarnessCommand,
} from "./commands/DeleteHarnessCommand";
import {
  type DeleteHarnessEndpointCommandInput,
  type DeleteHarnessEndpointCommandOutput,
  DeleteHarnessEndpointCommand,
} from "./commands/DeleteHarnessEndpointCommand";
import {
  type DeleteMemoryCommandInput,
  type DeleteMemoryCommandOutput,
  DeleteMemoryCommand,
} from "./commands/DeleteMemoryCommand";
import {
  type DeleteOauth2CredentialProviderCommandInput,
  type DeleteOauth2CredentialProviderCommandOutput,
  DeleteOauth2CredentialProviderCommand,
} from "./commands/DeleteOauth2CredentialProviderCommand";
import {
  type DeleteOnlineEvaluationConfigCommandInput,
  type DeleteOnlineEvaluationConfigCommandOutput,
  DeleteOnlineEvaluationConfigCommand,
} from "./commands/DeleteOnlineEvaluationConfigCommand";
import {
  type DeletePaymentConnectorCommandInput,
  type DeletePaymentConnectorCommandOutput,
  DeletePaymentConnectorCommand,
} from "./commands/DeletePaymentConnectorCommand";
import {
  type DeletePaymentCredentialProviderCommandInput,
  type DeletePaymentCredentialProviderCommandOutput,
  DeletePaymentCredentialProviderCommand,
} from "./commands/DeletePaymentCredentialProviderCommand";
import {
  type DeletePaymentManagerCommandInput,
  type DeletePaymentManagerCommandOutput,
  DeletePaymentManagerCommand,
} from "./commands/DeletePaymentManagerCommand";
import {
  type DeletePolicyCommandInput,
  type DeletePolicyCommandOutput,
  DeletePolicyCommand,
} from "./commands/DeletePolicyCommand";
import {
  type DeletePolicyEngineCommandInput,
  type DeletePolicyEngineCommandOutput,
  DeletePolicyEngineCommand,
} from "./commands/DeletePolicyEngineCommand";
import {
  type DeleteRegistryCommandInput,
  type DeleteRegistryCommandOutput,
  DeleteRegistryCommand,
} from "./commands/DeleteRegistryCommand";
import {
  type DeleteRegistryRecordCommandInput,
  type DeleteRegistryRecordCommandOutput,
  DeleteRegistryRecordCommand,
} from "./commands/DeleteRegistryRecordCommand";
import {
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeleteResourcePolicyCommand,
} from "./commands/DeleteResourcePolicyCommand";
import {
  type DeleteWorkloadIdentityCommandInput,
  type DeleteWorkloadIdentityCommandOutput,
  DeleteWorkloadIdentityCommand,
} from "./commands/DeleteWorkloadIdentityCommand";
import {
  type GetAgentInsightStoreCommandInput,
  type GetAgentInsightStoreCommandOutput,
  GetAgentInsightStoreCommand,
} from "./commands/GetAgentInsightStoreCommand";
import {
  type GetAgentRuntimeCommandInput,
  type GetAgentRuntimeCommandOutput,
  GetAgentRuntimeCommand,
} from "./commands/GetAgentRuntimeCommand";
import {
  type GetAgentRuntimeEndpointCommandInput,
  type GetAgentRuntimeEndpointCommandOutput,
  GetAgentRuntimeEndpointCommand,
} from "./commands/GetAgentRuntimeEndpointCommand";
import {
  type GetApiKeyCredentialProviderCommandInput,
  type GetApiKeyCredentialProviderCommandOutput,
  GetApiKeyCredentialProviderCommand,
} from "./commands/GetApiKeyCredentialProviderCommand";
import {
  type GetBrowserCommandInput,
  type GetBrowserCommandOutput,
  GetBrowserCommand,
} from "./commands/GetBrowserCommand";
import {
  type GetBrowserProfileCommandInput,
  type GetBrowserProfileCommandOutput,
  GetBrowserProfileCommand,
} from "./commands/GetBrowserProfileCommand";
import {
  type GetCapacityProviderCommandInput,
  type GetCapacityProviderCommandOutput,
  GetCapacityProviderCommand,
} from "./commands/GetCapacityProviderCommand";
import {
  type GetCodeInterpreterCommandInput,
  type GetCodeInterpreterCommandOutput,
  GetCodeInterpreterCommand,
} from "./commands/GetCodeInterpreterCommand";
import {
  type GetConfigurationBundleCommandInput,
  type GetConfigurationBundleCommandOutput,
  GetConfigurationBundleCommand,
} from "./commands/GetConfigurationBundleCommand";
import {
  type GetConfigurationBundleVersionCommandInput,
  type GetConfigurationBundleVersionCommandOutput,
  GetConfigurationBundleVersionCommand,
} from "./commands/GetConfigurationBundleVersionCommand";
import {
  type GetConsentPortalCommandInput,
  type GetConsentPortalCommandOutput,
  GetConsentPortalCommand,
} from "./commands/GetConsentPortalCommand";
import {
  type GetDatasetCommandInput,
  type GetDatasetCommandOutput,
  GetDatasetCommand,
} from "./commands/GetDatasetCommand";
import {
  type GetEvaluatorCommandInput,
  type GetEvaluatorCommandOutput,
  GetEvaluatorCommand,
} from "./commands/GetEvaluatorCommand";
import {
  type GetGatewayCommandInput,
  type GetGatewayCommandOutput,
  GetGatewayCommand,
} from "./commands/GetGatewayCommand";
import {
  type GetGatewayRateLimitCommandInput,
  type GetGatewayRateLimitCommandOutput,
  GetGatewayRateLimitCommand,
} from "./commands/GetGatewayRateLimitCommand";
import {
  type GetGatewayRuleCommandInput,
  type GetGatewayRuleCommandOutput,
  GetGatewayRuleCommand,
} from "./commands/GetGatewayRuleCommand";
import {
  type GetGatewayTargetCommandInput,
  type GetGatewayTargetCommandOutput,
  GetGatewayTargetCommand,
} from "./commands/GetGatewayTargetCommand";
import {
  type GetHarnessCommandInput,
  type GetHarnessCommandOutput,
  GetHarnessCommand,
} from "./commands/GetHarnessCommand";
import {
  type GetHarnessEndpointCommandInput,
  type GetHarnessEndpointCommandOutput,
  GetHarnessEndpointCommand,
} from "./commands/GetHarnessEndpointCommand";
import { type GetMemoryCommandInput, type GetMemoryCommandOutput, GetMemoryCommand } from "./commands/GetMemoryCommand";
import {
  type GetOauth2CredentialProviderCommandInput,
  type GetOauth2CredentialProviderCommandOutput,
  GetOauth2CredentialProviderCommand,
} from "./commands/GetOauth2CredentialProviderCommand";
import {
  type GetOnlineEvaluationConfigCommandInput,
  type GetOnlineEvaluationConfigCommandOutput,
  GetOnlineEvaluationConfigCommand,
} from "./commands/GetOnlineEvaluationConfigCommand";
import {
  type GetPaymentConnectorCommandInput,
  type GetPaymentConnectorCommandOutput,
  GetPaymentConnectorCommand,
} from "./commands/GetPaymentConnectorCommand";
import {
  type GetPaymentCredentialProviderCommandInput,
  type GetPaymentCredentialProviderCommandOutput,
  GetPaymentCredentialProviderCommand,
} from "./commands/GetPaymentCredentialProviderCommand";
import {
  type GetPaymentManagerCommandInput,
  type GetPaymentManagerCommandOutput,
  GetPaymentManagerCommand,
} from "./commands/GetPaymentManagerCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import {
  type GetPolicyEngineCommandInput,
  type GetPolicyEngineCommandOutput,
  GetPolicyEngineCommand,
} from "./commands/GetPolicyEngineCommand";
import {
  type GetPolicyEngineSummaryCommandInput,
  type GetPolicyEngineSummaryCommandOutput,
  GetPolicyEngineSummaryCommand,
} from "./commands/GetPolicyEngineSummaryCommand";
import {
  type GetPolicyGenerationCommandInput,
  type GetPolicyGenerationCommandOutput,
  GetPolicyGenerationCommand,
} from "./commands/GetPolicyGenerationCommand";
import {
  type GetPolicyGenerationSummaryCommandInput,
  type GetPolicyGenerationSummaryCommandOutput,
  GetPolicyGenerationSummaryCommand,
} from "./commands/GetPolicyGenerationSummaryCommand";
import {
  type GetPolicySummaryCommandInput,
  type GetPolicySummaryCommandOutput,
  GetPolicySummaryCommand,
} from "./commands/GetPolicySummaryCommand";
import {
  type GetRegistryCommandInput,
  type GetRegistryCommandOutput,
  GetRegistryCommand,
} from "./commands/GetRegistryCommand";
import {
  type GetRegistryRecordCommandInput,
  type GetRegistryRecordCommandOutput,
  GetRegistryRecordCommand,
} from "./commands/GetRegistryRecordCommand";
import {
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetResourcePolicyCommand,
} from "./commands/GetResourcePolicyCommand";
import {
  type GetTokenVaultCommandInput,
  type GetTokenVaultCommandOutput,
  GetTokenVaultCommand,
} from "./commands/GetTokenVaultCommand";
import {
  type GetWorkloadIdentityCommandInput,
  type GetWorkloadIdentityCommandOutput,
  GetWorkloadIdentityCommand,
} from "./commands/GetWorkloadIdentityCommand";
import {
  type ListAgentInsightStoresCommandInput,
  type ListAgentInsightStoresCommandOutput,
  ListAgentInsightStoresCommand,
} from "./commands/ListAgentInsightStoresCommand";
import {
  type ListAgentRuntimeEndpointsCommandInput,
  type ListAgentRuntimeEndpointsCommandOutput,
  ListAgentRuntimeEndpointsCommand,
} from "./commands/ListAgentRuntimeEndpointsCommand";
import {
  type ListAgentRuntimesCommandInput,
  type ListAgentRuntimesCommandOutput,
  ListAgentRuntimesCommand,
} from "./commands/ListAgentRuntimesCommand";
import {
  type ListAgentRuntimeVersionsByCapacityProviderCommandInput,
  type ListAgentRuntimeVersionsByCapacityProviderCommandOutput,
  ListAgentRuntimeVersionsByCapacityProviderCommand,
} from "./commands/ListAgentRuntimeVersionsByCapacityProviderCommand";
import {
  type ListAgentRuntimeVersionsCommandInput,
  type ListAgentRuntimeVersionsCommandOutput,
  ListAgentRuntimeVersionsCommand,
} from "./commands/ListAgentRuntimeVersionsCommand";
import {
  type ListApiKeyCredentialProvidersCommandInput,
  type ListApiKeyCredentialProvidersCommandOutput,
  ListApiKeyCredentialProvidersCommand,
} from "./commands/ListApiKeyCredentialProvidersCommand";
import {
  type ListBrowserProfilesCommandInput,
  type ListBrowserProfilesCommandOutput,
  ListBrowserProfilesCommand,
} from "./commands/ListBrowserProfilesCommand";
import {
  type ListBrowsersCommandInput,
  type ListBrowsersCommandOutput,
  ListBrowsersCommand,
} from "./commands/ListBrowsersCommand";
import {
  type ListCapacityProvidersCommandInput,
  type ListCapacityProvidersCommandOutput,
  ListCapacityProvidersCommand,
} from "./commands/ListCapacityProvidersCommand";
import {
  type ListCodeInterpretersCommandInput,
  type ListCodeInterpretersCommandOutput,
  ListCodeInterpretersCommand,
} from "./commands/ListCodeInterpretersCommand";
import {
  type ListConfigurationBundlesCommandInput,
  type ListConfigurationBundlesCommandOutput,
  ListConfigurationBundlesCommand,
} from "./commands/ListConfigurationBundlesCommand";
import {
  type ListConfigurationBundleVersionsCommandInput,
  type ListConfigurationBundleVersionsCommandOutput,
  ListConfigurationBundleVersionsCommand,
} from "./commands/ListConfigurationBundleVersionsCommand";
import {
  type ListConsentPortalsCommandInput,
  type ListConsentPortalsCommandOutput,
  ListConsentPortalsCommand,
} from "./commands/ListConsentPortalsCommand";
import {
  type ListDatasetExamplesCommandInput,
  type ListDatasetExamplesCommandOutput,
  ListDatasetExamplesCommand,
} from "./commands/ListDatasetExamplesCommand";
import {
  type ListDatasetsCommandInput,
  type ListDatasetsCommandOutput,
  ListDatasetsCommand,
} from "./commands/ListDatasetsCommand";
import {
  type ListDatasetVersionsCommandInput,
  type ListDatasetVersionsCommandOutput,
  ListDatasetVersionsCommand,
} from "./commands/ListDatasetVersionsCommand";
import {
  type ListEvaluatorsCommandInput,
  type ListEvaluatorsCommandOutput,
  ListEvaluatorsCommand,
} from "./commands/ListEvaluatorsCommand";
import {
  type ListGatewayRateLimitsCommandInput,
  type ListGatewayRateLimitsCommandOutput,
  ListGatewayRateLimitsCommand,
} from "./commands/ListGatewayRateLimitsCommand";
import {
  type ListGatewayRulesCommandInput,
  type ListGatewayRulesCommandOutput,
  ListGatewayRulesCommand,
} from "./commands/ListGatewayRulesCommand";
import {
  type ListGatewaysCommandInput,
  type ListGatewaysCommandOutput,
  ListGatewaysCommand,
} from "./commands/ListGatewaysCommand";
import {
  type ListGatewayTargetsCommandInput,
  type ListGatewayTargetsCommandOutput,
  ListGatewayTargetsCommand,
} from "./commands/ListGatewayTargetsCommand";
import {
  type ListHarnessEndpointsCommandInput,
  type ListHarnessEndpointsCommandOutput,
  ListHarnessEndpointsCommand,
} from "./commands/ListHarnessEndpointsCommand";
import {
  type ListHarnessesCommandInput,
  type ListHarnessesCommandOutput,
  ListHarnessesCommand,
} from "./commands/ListHarnessesCommand";
import {
  type ListHarnessVersionsCommandInput,
  type ListHarnessVersionsCommandOutput,
  ListHarnessVersionsCommand,
} from "./commands/ListHarnessVersionsCommand";
import {
  type ListMemoriesCommandInput,
  type ListMemoriesCommandOutput,
  ListMemoriesCommand,
} from "./commands/ListMemoriesCommand";
import {
  type ListOauth2CredentialProvidersCommandInput,
  type ListOauth2CredentialProvidersCommandOutput,
  ListOauth2CredentialProvidersCommand,
} from "./commands/ListOauth2CredentialProvidersCommand";
import {
  type ListOnlineEvaluationConfigsCommandInput,
  type ListOnlineEvaluationConfigsCommandOutput,
  ListOnlineEvaluationConfigsCommand,
} from "./commands/ListOnlineEvaluationConfigsCommand";
import {
  type ListPaymentConnectorsCommandInput,
  type ListPaymentConnectorsCommandOutput,
  ListPaymentConnectorsCommand,
} from "./commands/ListPaymentConnectorsCommand";
import {
  type ListPaymentCredentialProvidersCommandInput,
  type ListPaymentCredentialProvidersCommandOutput,
  ListPaymentCredentialProvidersCommand,
} from "./commands/ListPaymentCredentialProvidersCommand";
import {
  type ListPaymentManagersCommandInput,
  type ListPaymentManagersCommandOutput,
  ListPaymentManagersCommand,
} from "./commands/ListPaymentManagersCommand";
import {
  type ListPoliciesCommandInput,
  type ListPoliciesCommandOutput,
  ListPoliciesCommand,
} from "./commands/ListPoliciesCommand";
import {
  type ListPolicyEnginesCommandInput,
  type ListPolicyEnginesCommandOutput,
  ListPolicyEnginesCommand,
} from "./commands/ListPolicyEnginesCommand";
import {
  type ListPolicyEngineSummariesCommandInput,
  type ListPolicyEngineSummariesCommandOutput,
  ListPolicyEngineSummariesCommand,
} from "./commands/ListPolicyEngineSummariesCommand";
import {
  type ListPolicyGenerationAssetsCommandInput,
  type ListPolicyGenerationAssetsCommandOutput,
  ListPolicyGenerationAssetsCommand,
} from "./commands/ListPolicyGenerationAssetsCommand";
import {
  type ListPolicyGenerationsCommandInput,
  type ListPolicyGenerationsCommandOutput,
  ListPolicyGenerationsCommand,
} from "./commands/ListPolicyGenerationsCommand";
import {
  type ListPolicyGenerationSummariesCommandInput,
  type ListPolicyGenerationSummariesCommandOutput,
  ListPolicyGenerationSummariesCommand,
} from "./commands/ListPolicyGenerationSummariesCommand";
import {
  type ListPolicySummariesCommandInput,
  type ListPolicySummariesCommandOutput,
  ListPolicySummariesCommand,
} from "./commands/ListPolicySummariesCommand";
import {
  type ListRegistriesCommandInput,
  type ListRegistriesCommandOutput,
  ListRegistriesCommand,
} from "./commands/ListRegistriesCommand";
import {
  type ListRegistryRecordsCommandInput,
  type ListRegistryRecordsCommandOutput,
  ListRegistryRecordsCommand,
} from "./commands/ListRegistryRecordsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListWorkloadIdentitiesCommandInput,
  type ListWorkloadIdentitiesCommandOutput,
  ListWorkloadIdentitiesCommand,
} from "./commands/ListWorkloadIdentitiesCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import {
  type ResetTokenVaultKeyMaterialCommandInput,
  type ResetTokenVaultKeyMaterialCommandOutput,
  ResetTokenVaultKeyMaterialCommand,
} from "./commands/ResetTokenVaultKeyMaterialCommand";
import {
  type RotatePaymentConnectorCredentialsCommandInput,
  type RotatePaymentConnectorCredentialsCommandOutput,
  RotatePaymentConnectorCredentialsCommand,
} from "./commands/RotatePaymentConnectorCredentialsCommand";
import {
  type SetTokenVaultCMKCommandInput,
  type SetTokenVaultCMKCommandOutput,
  SetTokenVaultCMKCommand,
} from "./commands/SetTokenVaultCMKCommand";
import {
  type StartPolicyGenerationCommandInput,
  type StartPolicyGenerationCommandOutput,
  StartPolicyGenerationCommand,
} from "./commands/StartPolicyGenerationCommand";
import {
  type SubmitRegistryRecordForApprovalCommandInput,
  type SubmitRegistryRecordForApprovalCommandOutput,
  SubmitRegistryRecordForApprovalCommand,
} from "./commands/SubmitRegistryRecordForApprovalCommand";
import {
  type SynchronizeGatewayTargetsCommandInput,
  type SynchronizeGatewayTargetsCommandOutput,
  SynchronizeGatewayTargetsCommand,
} from "./commands/SynchronizeGatewayTargetsCommand";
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
  type UpdateAgentInsightStoreCommandInput,
  type UpdateAgentInsightStoreCommandOutput,
  UpdateAgentInsightStoreCommand,
} from "./commands/UpdateAgentInsightStoreCommand";
import {
  type UpdateAgentRuntimeCommandInput,
  type UpdateAgentRuntimeCommandOutput,
  UpdateAgentRuntimeCommand,
} from "./commands/UpdateAgentRuntimeCommand";
import {
  type UpdateAgentRuntimeEndpointCommandInput,
  type UpdateAgentRuntimeEndpointCommandOutput,
  UpdateAgentRuntimeEndpointCommand,
} from "./commands/UpdateAgentRuntimeEndpointCommand";
import {
  type UpdateApiKeyCredentialProviderCommandInput,
  type UpdateApiKeyCredentialProviderCommandOutput,
  UpdateApiKeyCredentialProviderCommand,
} from "./commands/UpdateApiKeyCredentialProviderCommand";
import {
  type UpdateCapacityProviderCommandInput,
  type UpdateCapacityProviderCommandOutput,
  UpdateCapacityProviderCommand,
} from "./commands/UpdateCapacityProviderCommand";
import {
  type UpdateConfigurationBundleCommandInput,
  type UpdateConfigurationBundleCommandOutput,
  UpdateConfigurationBundleCommand,
} from "./commands/UpdateConfigurationBundleCommand";
import {
  type UpdateConsentPortalCommandInput,
  type UpdateConsentPortalCommandOutput,
  UpdateConsentPortalCommand,
} from "./commands/UpdateConsentPortalCommand";
import {
  type UpdateDatasetCommandInput,
  type UpdateDatasetCommandOutput,
  UpdateDatasetCommand,
} from "./commands/UpdateDatasetCommand";
import {
  type UpdateDatasetExamplesCommandInput,
  type UpdateDatasetExamplesCommandOutput,
  UpdateDatasetExamplesCommand,
} from "./commands/UpdateDatasetExamplesCommand";
import {
  type UpdateEvaluatorCommandInput,
  type UpdateEvaluatorCommandOutput,
  UpdateEvaluatorCommand,
} from "./commands/UpdateEvaluatorCommand";
import {
  type UpdateGatewayCommandInput,
  type UpdateGatewayCommandOutput,
  UpdateGatewayCommand,
} from "./commands/UpdateGatewayCommand";
import {
  type UpdateGatewayRateLimitCommandInput,
  type UpdateGatewayRateLimitCommandOutput,
  UpdateGatewayRateLimitCommand,
} from "./commands/UpdateGatewayRateLimitCommand";
import {
  type UpdateGatewayRuleCommandInput,
  type UpdateGatewayRuleCommandOutput,
  UpdateGatewayRuleCommand,
} from "./commands/UpdateGatewayRuleCommand";
import {
  type UpdateGatewayTargetCommandInput,
  type UpdateGatewayTargetCommandOutput,
  UpdateGatewayTargetCommand,
} from "./commands/UpdateGatewayTargetCommand";
import {
  type UpdateHarnessCommandInput,
  type UpdateHarnessCommandOutput,
  UpdateHarnessCommand,
} from "./commands/UpdateHarnessCommand";
import {
  type UpdateHarnessEndpointCommandInput,
  type UpdateHarnessEndpointCommandOutput,
  UpdateHarnessEndpointCommand,
} from "./commands/UpdateHarnessEndpointCommand";
import {
  type UpdateMemoryCommandInput,
  type UpdateMemoryCommandOutput,
  UpdateMemoryCommand,
} from "./commands/UpdateMemoryCommand";
import {
  type UpdateOauth2CredentialProviderCommandInput,
  type UpdateOauth2CredentialProviderCommandOutput,
  UpdateOauth2CredentialProviderCommand,
} from "./commands/UpdateOauth2CredentialProviderCommand";
import {
  type UpdateOnlineEvaluationConfigCommandInput,
  type UpdateOnlineEvaluationConfigCommandOutput,
  UpdateOnlineEvaluationConfigCommand,
} from "./commands/UpdateOnlineEvaluationConfigCommand";
import {
  type UpdatePaymentConnectorCommandInput,
  type UpdatePaymentConnectorCommandOutput,
  UpdatePaymentConnectorCommand,
} from "./commands/UpdatePaymentConnectorCommand";
import {
  type UpdatePaymentCredentialProviderCommandInput,
  type UpdatePaymentCredentialProviderCommandOutput,
  UpdatePaymentCredentialProviderCommand,
} from "./commands/UpdatePaymentCredentialProviderCommand";
import {
  type UpdatePaymentManagerCommandInput,
  type UpdatePaymentManagerCommandOutput,
  UpdatePaymentManagerCommand,
} from "./commands/UpdatePaymentManagerCommand";
import {
  type UpdatePolicyCommandInput,
  type UpdatePolicyCommandOutput,
  UpdatePolicyCommand,
} from "./commands/UpdatePolicyCommand";
import {
  type UpdatePolicyEngineCommandInput,
  type UpdatePolicyEngineCommandOutput,
  UpdatePolicyEngineCommand,
} from "./commands/UpdatePolicyEngineCommand";
import {
  type UpdateRegistryCommandInput,
  type UpdateRegistryCommandOutput,
  UpdateRegistryCommand,
} from "./commands/UpdateRegistryCommand";
import {
  type UpdateRegistryRecordCommandInput,
  type UpdateRegistryRecordCommandOutput,
  UpdateRegistryRecordCommand,
} from "./commands/UpdateRegistryRecordCommand";
import {
  type UpdateRegistryRecordStatusCommandInput,
  type UpdateRegistryRecordStatusCommandOutput,
  UpdateRegistryRecordStatusCommand,
} from "./commands/UpdateRegistryRecordStatusCommand";
import {
  type UpdateWorkloadIdentityCommandInput,
  type UpdateWorkloadIdentityCommandOutput,
  UpdateWorkloadIdentityCommand,
} from "./commands/UpdateWorkloadIdentityCommand";
import type { BedrockAgentCoreControlServiceException } from "./models/BedrockAgentCoreControlServiceException";
import type { ResourceNotFoundException } from "./models/errors";
import { paginateListAgentInsightStores } from "./pagination/ListAgentInsightStoresPaginator";
import { paginateListAgentRuntimeEndpoints } from "./pagination/ListAgentRuntimeEndpointsPaginator";
import { paginateListAgentRuntimes } from "./pagination/ListAgentRuntimesPaginator";
import {
  paginateListAgentRuntimeVersionsByCapacityProvider,
} from "./pagination/ListAgentRuntimeVersionsByCapacityProviderPaginator";
import { paginateListAgentRuntimeVersions } from "./pagination/ListAgentRuntimeVersionsPaginator";
import { paginateListApiKeyCredentialProviders } from "./pagination/ListApiKeyCredentialProvidersPaginator";
import { paginateListBrowserProfiles } from "./pagination/ListBrowserProfilesPaginator";
import { paginateListBrowsers } from "./pagination/ListBrowsersPaginator";
import { paginateListCapacityProviders } from "./pagination/ListCapacityProvidersPaginator";
import { paginateListCodeInterpreters } from "./pagination/ListCodeInterpretersPaginator";
import { paginateListConfigurationBundles } from "./pagination/ListConfigurationBundlesPaginator";
import { paginateListConfigurationBundleVersions } from "./pagination/ListConfigurationBundleVersionsPaginator";
import { paginateListConsentPortals } from "./pagination/ListConsentPortalsPaginator";
import { paginateListDatasetExamples } from "./pagination/ListDatasetExamplesPaginator";
import { paginateListDatasets } from "./pagination/ListDatasetsPaginator";
import { paginateListDatasetVersions } from "./pagination/ListDatasetVersionsPaginator";
import { paginateListEvaluators } from "./pagination/ListEvaluatorsPaginator";
import { paginateListGatewayRateLimits } from "./pagination/ListGatewayRateLimitsPaginator";
import { paginateListGatewayRules } from "./pagination/ListGatewayRulesPaginator";
import { paginateListGateways } from "./pagination/ListGatewaysPaginator";
import { paginateListGatewayTargets } from "./pagination/ListGatewayTargetsPaginator";
import { paginateListHarnessEndpoints } from "./pagination/ListHarnessEndpointsPaginator";
import { paginateListHarnesses } from "./pagination/ListHarnessesPaginator";
import { paginateListHarnessVersions } from "./pagination/ListHarnessVersionsPaginator";
import { paginateListMemories } from "./pagination/ListMemoriesPaginator";
import { paginateListOauth2CredentialProviders } from "./pagination/ListOauth2CredentialProvidersPaginator";
import { paginateListOnlineEvaluationConfigs } from "./pagination/ListOnlineEvaluationConfigsPaginator";
import { paginateListPaymentConnectors } from "./pagination/ListPaymentConnectorsPaginator";
import { paginateListPaymentCredentialProviders } from "./pagination/ListPaymentCredentialProvidersPaginator";
import { paginateListPaymentManagers } from "./pagination/ListPaymentManagersPaginator";
import { paginateListPolicies } from "./pagination/ListPoliciesPaginator";
import { paginateListPolicyEngines } from "./pagination/ListPolicyEnginesPaginator";
import { paginateListPolicyEngineSummaries } from "./pagination/ListPolicyEngineSummariesPaginator";
import { paginateListPolicyGenerationAssets } from "./pagination/ListPolicyGenerationAssetsPaginator";
import { paginateListPolicyGenerations } from "./pagination/ListPolicyGenerationsPaginator";
import { paginateListPolicyGenerationSummaries } from "./pagination/ListPolicyGenerationSummariesPaginator";
import { paginateListPolicySummaries } from "./pagination/ListPolicySummariesPaginator";
import { paginateListRegistries } from "./pagination/ListRegistriesPaginator";
import { paginateListRegistryRecords } from "./pagination/ListRegistryRecordsPaginator";
import { paginateListWorkloadIdentities } from "./pagination/ListWorkloadIdentitiesPaginator";
import { waitUntilMemoryCreated } from "./waiters/waitForMemoryCreated";
import { waitUntilPolicyActive } from "./waiters/waitForPolicyActive";
import { waitUntilPolicyDeleted } from "./waiters/waitForPolicyDeleted";
import { waitUntilPolicyEngineActive } from "./waiters/waitForPolicyEngineActive";
import { waitUntilPolicyEngineDeleted } from "./waiters/waitForPolicyEngineDeleted";
import { waitUntilPolicyGenerationCompleted } from "./waiters/waitForPolicyGenerationCompleted";

const commands = {
  AddDatasetExamplesCommand,
  BatchPutGatewayRateLimitsCommand,
  CreateAgentRuntimeCommand,
  CreateAgentRuntimeEndpointCommand,
  CreateApiKeyCredentialProviderCommand,
  CreateBrowserCommand,
  CreateBrowserProfileCommand,
  CreateCapacityProviderCommand,
  CreateCodeInterpreterCommand,
  CreateConfigurationBundleCommand,
  CreateConsentPortalCommand,
  CreateDatasetCommand,
  CreateDatasetVersionCommand,
  CreateEvaluatorCommand,
  CreateGatewayCommand,
  CreateGatewayRateLimitCommand,
  CreateGatewayRuleCommand,
  CreateGatewayTargetCommand,
  CreateHarnessCommand,
  CreateHarnessEndpointCommand,
  CreateMemoryCommand,
  CreateOauth2CredentialProviderCommand,
  CreateOnlineEvaluationConfigCommand,
  CreatePaymentConnectorCommand,
  CreatePaymentCredentialProviderCommand,
  CreatePaymentManagerCommand,
  CreatePolicyCommand,
  CreatePolicyEngineCommand,
  CreateRegistryCommand,
  CreateRegistryRecordCommand,
  CreateWorkloadIdentityCommand,
  DeleteAgentRuntimeCommand,
  DeleteAgentRuntimeEndpointCommand,
  DeleteApiKeyCredentialProviderCommand,
  DeleteBrowserCommand,
  DeleteBrowserProfileCommand,
  DeleteCapacityProviderCommand,
  DeleteCodeInterpreterCommand,
  DeleteConfigurationBundleCommand,
  DeleteConsentPortalCommand,
  DeleteDatasetCommand,
  DeleteDatasetExamplesCommand,
  DeleteEvaluatorCommand,
  DeleteGatewayCommand,
  DeleteGatewayRateLimitCommand,
  DeleteGatewayRuleCommand,
  DeleteGatewayTargetCommand,
  DeleteHarnessCommand,
  DeleteHarnessEndpointCommand,
  DeleteMemoryCommand,
  DeleteOauth2CredentialProviderCommand,
  DeleteOnlineEvaluationConfigCommand,
  DeletePaymentConnectorCommand,
  DeletePaymentCredentialProviderCommand,
  DeletePaymentManagerCommand,
  DeletePolicyCommand,
  DeletePolicyEngineCommand,
  DeleteRegistryCommand,
  DeleteRegistryRecordCommand,
  DeleteResourcePolicyCommand,
  DeleteWorkloadIdentityCommand,
  GetAgentInsightStoreCommand,
  GetAgentRuntimeCommand,
  GetAgentRuntimeEndpointCommand,
  GetApiKeyCredentialProviderCommand,
  GetBrowserCommand,
  GetBrowserProfileCommand,
  GetCapacityProviderCommand,
  GetCodeInterpreterCommand,
  GetConfigurationBundleCommand,
  GetConfigurationBundleVersionCommand,
  GetConsentPortalCommand,
  GetDatasetCommand,
  GetEvaluatorCommand,
  GetGatewayCommand,
  GetGatewayRateLimitCommand,
  GetGatewayRuleCommand,
  GetGatewayTargetCommand,
  GetHarnessCommand,
  GetHarnessEndpointCommand,
  GetMemoryCommand,
  GetOauth2CredentialProviderCommand,
  GetOnlineEvaluationConfigCommand,
  GetPaymentConnectorCommand,
  GetPaymentCredentialProviderCommand,
  GetPaymentManagerCommand,
  GetPolicyCommand,
  GetPolicyEngineCommand,
  GetPolicyEngineSummaryCommand,
  GetPolicyGenerationCommand,
  GetPolicyGenerationSummaryCommand,
  GetPolicySummaryCommand,
  GetRegistryCommand,
  GetRegistryRecordCommand,
  GetResourcePolicyCommand,
  GetTokenVaultCommand,
  GetWorkloadIdentityCommand,
  ListAgentInsightStoresCommand,
  ListAgentRuntimeEndpointsCommand,
  ListAgentRuntimesCommand,
  ListAgentRuntimeVersionsCommand,
  ListAgentRuntimeVersionsByCapacityProviderCommand,
  ListApiKeyCredentialProvidersCommand,
  ListBrowserProfilesCommand,
  ListBrowsersCommand,
  ListCapacityProvidersCommand,
  ListCodeInterpretersCommand,
  ListConfigurationBundlesCommand,
  ListConfigurationBundleVersionsCommand,
  ListConsentPortalsCommand,
  ListDatasetExamplesCommand,
  ListDatasetsCommand,
  ListDatasetVersionsCommand,
  ListEvaluatorsCommand,
  ListGatewayRateLimitsCommand,
  ListGatewayRulesCommand,
  ListGatewaysCommand,
  ListGatewayTargetsCommand,
  ListHarnessEndpointsCommand,
  ListHarnessesCommand,
  ListHarnessVersionsCommand,
  ListMemoriesCommand,
  ListOauth2CredentialProvidersCommand,
  ListOnlineEvaluationConfigsCommand,
  ListPaymentConnectorsCommand,
  ListPaymentCredentialProvidersCommand,
  ListPaymentManagersCommand,
  ListPoliciesCommand,
  ListPolicyEnginesCommand,
  ListPolicyEngineSummariesCommand,
  ListPolicyGenerationAssetsCommand,
  ListPolicyGenerationsCommand,
  ListPolicyGenerationSummariesCommand,
  ListPolicySummariesCommand,
  ListRegistriesCommand,
  ListRegistryRecordsCommand,
  ListTagsForResourceCommand,
  ListWorkloadIdentitiesCommand,
  PutResourcePolicyCommand,
  ResetTokenVaultKeyMaterialCommand,
  RotatePaymentConnectorCredentialsCommand,
  SetTokenVaultCMKCommand,
  StartPolicyGenerationCommand,
  SubmitRegistryRecordForApprovalCommand,
  SynchronizeGatewayTargetsCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAgentInsightStoreCommand,
  UpdateAgentRuntimeCommand,
  UpdateAgentRuntimeEndpointCommand,
  UpdateApiKeyCredentialProviderCommand,
  UpdateCapacityProviderCommand,
  UpdateConfigurationBundleCommand,
  UpdateConsentPortalCommand,
  UpdateDatasetCommand,
  UpdateDatasetExamplesCommand,
  UpdateEvaluatorCommand,
  UpdateGatewayCommand,
  UpdateGatewayRateLimitCommand,
  UpdateGatewayRuleCommand,
  UpdateGatewayTargetCommand,
  UpdateHarnessCommand,
  UpdateHarnessEndpointCommand,
  UpdateMemoryCommand,
  UpdateOauth2CredentialProviderCommand,
  UpdateOnlineEvaluationConfigCommand,
  UpdatePaymentConnectorCommand,
  UpdatePaymentCredentialProviderCommand,
  UpdatePaymentManagerCommand,
  UpdatePolicyCommand,
  UpdatePolicyEngineCommand,
  UpdateRegistryCommand,
  UpdateRegistryRecordCommand,
  UpdateRegistryRecordStatusCommand,
  UpdateWorkloadIdentityCommand,
};
const paginators = {
  paginateListAgentInsightStores,
  paginateListAgentRuntimeEndpoints,
  paginateListAgentRuntimes,
  paginateListAgentRuntimeVersions,
  paginateListAgentRuntimeVersionsByCapacityProvider,
  paginateListApiKeyCredentialProviders,
  paginateListBrowserProfiles,
  paginateListBrowsers,
  paginateListCapacityProviders,
  paginateListCodeInterpreters,
  paginateListConfigurationBundles,
  paginateListConfigurationBundleVersions,
  paginateListConsentPortals,
  paginateListDatasetExamples,
  paginateListDatasets,
  paginateListDatasetVersions,
  paginateListEvaluators,
  paginateListGatewayRateLimits,
  paginateListGatewayRules,
  paginateListGateways,
  paginateListGatewayTargets,
  paginateListHarnessEndpoints,
  paginateListHarnesses,
  paginateListHarnessVersions,
  paginateListMemories,
  paginateListOauth2CredentialProviders,
  paginateListOnlineEvaluationConfigs,
  paginateListPaymentConnectors,
  paginateListPaymentCredentialProviders,
  paginateListPaymentManagers,
  paginateListPolicies,
  paginateListPolicyEngines,
  paginateListPolicyEngineSummaries,
  paginateListPolicyGenerationAssets,
  paginateListPolicyGenerations,
  paginateListPolicyGenerationSummaries,
  paginateListPolicySummaries,
  paginateListRegistries,
  paginateListRegistryRecords,
  paginateListWorkloadIdentities,
};
const waiters = {
  waitUntilMemoryCreated,
  waitUntilPolicyActive,
  waitUntilPolicyDeleted,
  waitUntilPolicyEngineActive,
  waitUntilPolicyEngineDeleted,
  waitUntilPolicyGenerationCompleted,
};

/**
 * @public
 */
export interface BedrockAgentCoreControlRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface BedrockAgentCoreControl {
  /**
   * @see {@link AddDatasetExamplesCommand}
   */
  addDatasetExamples(
    args: AddDatasetExamplesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<AddDatasetExamplesCommandOutput>;
  addDatasetExamples(
    args: AddDatasetExamplesCommandInput,
    cb: (err: any, data?: AddDatasetExamplesCommandOutput) => void
  ): void;
  addDatasetExamples(
    args: AddDatasetExamplesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: AddDatasetExamplesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchPutGatewayRateLimitsCommand}
   */
  batchPutGatewayRateLimits(
    args: BatchPutGatewayRateLimitsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<BatchPutGatewayRateLimitsCommandOutput>;
  batchPutGatewayRateLimits(
    args: BatchPutGatewayRateLimitsCommandInput,
    cb: (err: any, data?: BatchPutGatewayRateLimitsCommandOutput) => void
  ): void;
  batchPutGatewayRateLimits(
    args: BatchPutGatewayRateLimitsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: BatchPutGatewayRateLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAgentRuntimeCommand}
   */
  createAgentRuntime(
    args: CreateAgentRuntimeCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateAgentRuntimeCommandOutput>;
  createAgentRuntime(
    args: CreateAgentRuntimeCommandInput,
    cb: (err: any, data?: CreateAgentRuntimeCommandOutput) => void
  ): void;
  createAgentRuntime(
    args: CreateAgentRuntimeCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateAgentRuntimeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAgentRuntimeEndpointCommand}
   */
  createAgentRuntimeEndpoint(
    args: CreateAgentRuntimeEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateAgentRuntimeEndpointCommandOutput>;
  createAgentRuntimeEndpoint(
    args: CreateAgentRuntimeEndpointCommandInput,
    cb: (err: any, data?: CreateAgentRuntimeEndpointCommandOutput) => void
  ): void;
  createAgentRuntimeEndpoint(
    args: CreateAgentRuntimeEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateAgentRuntimeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApiKeyCredentialProviderCommand}
   */
  createApiKeyCredentialProvider(
    args: CreateApiKeyCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateApiKeyCredentialProviderCommandOutput>;
  createApiKeyCredentialProvider(
    args: CreateApiKeyCredentialProviderCommandInput,
    cb: (err: any, data?: CreateApiKeyCredentialProviderCommandOutput) => void
  ): void;
  createApiKeyCredentialProvider(
    args: CreateApiKeyCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateApiKeyCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBrowserCommand}
   */
  createBrowser(
    args: CreateBrowserCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateBrowserCommandOutput>;
  createBrowser(
    args: CreateBrowserCommandInput,
    cb: (err: any, data?: CreateBrowserCommandOutput) => void
  ): void;
  createBrowser(
    args: CreateBrowserCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateBrowserCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBrowserProfileCommand}
   */
  createBrowserProfile(
    args: CreateBrowserProfileCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateBrowserProfileCommandOutput>;
  createBrowserProfile(
    args: CreateBrowserProfileCommandInput,
    cb: (err: any, data?: CreateBrowserProfileCommandOutput) => void
  ): void;
  createBrowserProfile(
    args: CreateBrowserProfileCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateBrowserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityProviderCommand}
   */
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateCapacityProviderCommandOutput>;
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    cb: (err: any, data?: CreateCapacityProviderCommandOutput) => void
  ): void;
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCodeInterpreterCommand}
   */
  createCodeInterpreter(
    args: CreateCodeInterpreterCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateCodeInterpreterCommandOutput>;
  createCodeInterpreter(
    args: CreateCodeInterpreterCommandInput,
    cb: (err: any, data?: CreateCodeInterpreterCommandOutput) => void
  ): void;
  createCodeInterpreter(
    args: CreateCodeInterpreterCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateCodeInterpreterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConfigurationBundleCommand}
   */
  createConfigurationBundle(
    args: CreateConfigurationBundleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateConfigurationBundleCommandOutput>;
  createConfigurationBundle(
    args: CreateConfigurationBundleCommandInput,
    cb: (err: any, data?: CreateConfigurationBundleCommandOutput) => void
  ): void;
  createConfigurationBundle(
    args: CreateConfigurationBundleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateConfigurationBundleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConsentPortalCommand}
   */
  createConsentPortal(
    args: CreateConsentPortalCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateConsentPortalCommandOutput>;
  createConsentPortal(
    args: CreateConsentPortalCommandInput,
    cb: (err: any, data?: CreateConsentPortalCommandOutput) => void
  ): void;
  createConsentPortal(
    args: CreateConsentPortalCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateConsentPortalCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDatasetCommand}
   */
  createDataset(
    args: CreateDatasetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateDatasetCommandOutput>;
  createDataset(
    args: CreateDatasetCommandInput,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;
  createDataset(
    args: CreateDatasetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDatasetVersionCommand}
   */
  createDatasetVersion(
    args: CreateDatasetVersionCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateDatasetVersionCommandOutput>;
  createDatasetVersion(
    args: CreateDatasetVersionCommandInput,
    cb: (err: any, data?: CreateDatasetVersionCommandOutput) => void
  ): void;
  createDatasetVersion(
    args: CreateDatasetVersionCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateDatasetVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEvaluatorCommand}
   */
  createEvaluator(
    args: CreateEvaluatorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateEvaluatorCommandOutput>;
  createEvaluator(
    args: CreateEvaluatorCommandInput,
    cb: (err: any, data?: CreateEvaluatorCommandOutput) => void
  ): void;
  createEvaluator(
    args: CreateEvaluatorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateEvaluatorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGatewayCommand}
   */
  createGateway(
    args: CreateGatewayCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateGatewayCommandOutput>;
  createGateway(
    args: CreateGatewayCommandInput,
    cb: (err: any, data?: CreateGatewayCommandOutput) => void
  ): void;
  createGateway(
    args: CreateGatewayCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGatewayRateLimitCommand}
   */
  createGatewayRateLimit(
    args: CreateGatewayRateLimitCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateGatewayRateLimitCommandOutput>;
  createGatewayRateLimit(
    args: CreateGatewayRateLimitCommandInput,
    cb: (err: any, data?: CreateGatewayRateLimitCommandOutput) => void
  ): void;
  createGatewayRateLimit(
    args: CreateGatewayRateLimitCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateGatewayRateLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGatewayRuleCommand}
   */
  createGatewayRule(
    args: CreateGatewayRuleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateGatewayRuleCommandOutput>;
  createGatewayRule(
    args: CreateGatewayRuleCommandInput,
    cb: (err: any, data?: CreateGatewayRuleCommandOutput) => void
  ): void;
  createGatewayRule(
    args: CreateGatewayRuleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateGatewayRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGatewayTargetCommand}
   */
  createGatewayTarget(
    args: CreateGatewayTargetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateGatewayTargetCommandOutput>;
  createGatewayTarget(
    args: CreateGatewayTargetCommandInput,
    cb: (err: any, data?: CreateGatewayTargetCommandOutput) => void
  ): void;
  createGatewayTarget(
    args: CreateGatewayTargetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateGatewayTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHarnessCommand}
   */
  createHarness(
    args: CreateHarnessCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateHarnessCommandOutput>;
  createHarness(
    args: CreateHarnessCommandInput,
    cb: (err: any, data?: CreateHarnessCommandOutput) => void
  ): void;
  createHarness(
    args: CreateHarnessCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateHarnessCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHarnessEndpointCommand}
   */
  createHarnessEndpoint(
    args: CreateHarnessEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateHarnessEndpointCommandOutput>;
  createHarnessEndpoint(
    args: CreateHarnessEndpointCommandInput,
    cb: (err: any, data?: CreateHarnessEndpointCommandOutput) => void
  ): void;
  createHarnessEndpoint(
    args: CreateHarnessEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateHarnessEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMemoryCommand}
   */
  createMemory(
    args: CreateMemoryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateMemoryCommandOutput>;
  createMemory(
    args: CreateMemoryCommandInput,
    cb: (err: any, data?: CreateMemoryCommandOutput) => void
  ): void;
  createMemory(
    args: CreateMemoryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateMemoryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOauth2CredentialProviderCommand}
   */
  createOauth2CredentialProvider(
    args: CreateOauth2CredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateOauth2CredentialProviderCommandOutput>;
  createOauth2CredentialProvider(
    args: CreateOauth2CredentialProviderCommandInput,
    cb: (err: any, data?: CreateOauth2CredentialProviderCommandOutput) => void
  ): void;
  createOauth2CredentialProvider(
    args: CreateOauth2CredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateOauth2CredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOnlineEvaluationConfigCommand}
   */
  createOnlineEvaluationConfig(
    args: CreateOnlineEvaluationConfigCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateOnlineEvaluationConfigCommandOutput>;
  createOnlineEvaluationConfig(
    args: CreateOnlineEvaluationConfigCommandInput,
    cb: (err: any, data?: CreateOnlineEvaluationConfigCommandOutput) => void
  ): void;
  createOnlineEvaluationConfig(
    args: CreateOnlineEvaluationConfigCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateOnlineEvaluationConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePaymentConnectorCommand}
   */
  createPaymentConnector(
    args: CreatePaymentConnectorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreatePaymentConnectorCommandOutput>;
  createPaymentConnector(
    args: CreatePaymentConnectorCommandInput,
    cb: (err: any, data?: CreatePaymentConnectorCommandOutput) => void
  ): void;
  createPaymentConnector(
    args: CreatePaymentConnectorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreatePaymentConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePaymentCredentialProviderCommand}
   */
  createPaymentCredentialProvider(
    args: CreatePaymentCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreatePaymentCredentialProviderCommandOutput>;
  createPaymentCredentialProvider(
    args: CreatePaymentCredentialProviderCommandInput,
    cb: (err: any, data?: CreatePaymentCredentialProviderCommandOutput) => void
  ): void;
  createPaymentCredentialProvider(
    args: CreatePaymentCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreatePaymentCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePaymentManagerCommand}
   */
  createPaymentManager(
    args: CreatePaymentManagerCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreatePaymentManagerCommandOutput>;
  createPaymentManager(
    args: CreatePaymentManagerCommandInput,
    cb: (err: any, data?: CreatePaymentManagerCommandOutput) => void
  ): void;
  createPaymentManager(
    args: CreatePaymentManagerCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreatePaymentManagerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyCommand}
   */
  createPolicy(
    args: CreatePolicyCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreatePolicyCommandOutput>;
  createPolicy(
    args: CreatePolicyCommandInput,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;
  createPolicy(
    args: CreatePolicyCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyEngineCommand}
   */
  createPolicyEngine(
    args: CreatePolicyEngineCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreatePolicyEngineCommandOutput>;
  createPolicyEngine(
    args: CreatePolicyEngineCommandInput,
    cb: (err: any, data?: CreatePolicyEngineCommandOutput) => void
  ): void;
  createPolicyEngine(
    args: CreatePolicyEngineCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreatePolicyEngineCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRegistryCommand}
   */
  createRegistry(
    args: CreateRegistryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateRegistryCommandOutput>;
  createRegistry(
    args: CreateRegistryCommandInput,
    cb: (err: any, data?: CreateRegistryCommandOutput) => void
  ): void;
  createRegistry(
    args: CreateRegistryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateRegistryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRegistryRecordCommand}
   */
  createRegistryRecord(
    args: CreateRegistryRecordCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateRegistryRecordCommandOutput>;
  createRegistryRecord(
    args: CreateRegistryRecordCommandInput,
    cb: (err: any, data?: CreateRegistryRecordCommandOutput) => void
  ): void;
  createRegistryRecord(
    args: CreateRegistryRecordCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateRegistryRecordCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkloadIdentityCommand}
   */
  createWorkloadIdentity(
    args: CreateWorkloadIdentityCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<CreateWorkloadIdentityCommandOutput>;
  createWorkloadIdentity(
    args: CreateWorkloadIdentityCommandInput,
    cb: (err: any, data?: CreateWorkloadIdentityCommandOutput) => void
  ): void;
  createWorkloadIdentity(
    args: CreateWorkloadIdentityCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: CreateWorkloadIdentityCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAgentRuntimeCommand}
   */
  deleteAgentRuntime(
    args: DeleteAgentRuntimeCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteAgentRuntimeCommandOutput>;
  deleteAgentRuntime(
    args: DeleteAgentRuntimeCommandInput,
    cb: (err: any, data?: DeleteAgentRuntimeCommandOutput) => void
  ): void;
  deleteAgentRuntime(
    args: DeleteAgentRuntimeCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteAgentRuntimeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAgentRuntimeEndpointCommand}
   */
  deleteAgentRuntimeEndpoint(
    args: DeleteAgentRuntimeEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteAgentRuntimeEndpointCommandOutput>;
  deleteAgentRuntimeEndpoint(
    args: DeleteAgentRuntimeEndpointCommandInput,
    cb: (err: any, data?: DeleteAgentRuntimeEndpointCommandOutput) => void
  ): void;
  deleteAgentRuntimeEndpoint(
    args: DeleteAgentRuntimeEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteAgentRuntimeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApiKeyCredentialProviderCommand}
   */
  deleteApiKeyCredentialProvider(
    args: DeleteApiKeyCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteApiKeyCredentialProviderCommandOutput>;
  deleteApiKeyCredentialProvider(
    args: DeleteApiKeyCredentialProviderCommandInput,
    cb: (err: any, data?: DeleteApiKeyCredentialProviderCommandOutput) => void
  ): void;
  deleteApiKeyCredentialProvider(
    args: DeleteApiKeyCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteApiKeyCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBrowserCommand}
   */
  deleteBrowser(
    args: DeleteBrowserCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteBrowserCommandOutput>;
  deleteBrowser(
    args: DeleteBrowserCommandInput,
    cb: (err: any, data?: DeleteBrowserCommandOutput) => void
  ): void;
  deleteBrowser(
    args: DeleteBrowserCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteBrowserCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBrowserProfileCommand}
   */
  deleteBrowserProfile(
    args: DeleteBrowserProfileCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteBrowserProfileCommandOutput>;
  deleteBrowserProfile(
    args: DeleteBrowserProfileCommandInput,
    cb: (err: any, data?: DeleteBrowserProfileCommandOutput) => void
  ): void;
  deleteBrowserProfile(
    args: DeleteBrowserProfileCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteBrowserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCapacityProviderCommand}
   */
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteCapacityProviderCommandOutput>;
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    cb: (err: any, data?: DeleteCapacityProviderCommandOutput) => void
  ): void;
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCodeInterpreterCommand}
   */
  deleteCodeInterpreter(
    args: DeleteCodeInterpreterCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteCodeInterpreterCommandOutput>;
  deleteCodeInterpreter(
    args: DeleteCodeInterpreterCommandInput,
    cb: (err: any, data?: DeleteCodeInterpreterCommandOutput) => void
  ): void;
  deleteCodeInterpreter(
    args: DeleteCodeInterpreterCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteCodeInterpreterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConfigurationBundleCommand}
   */
  deleteConfigurationBundle(
    args: DeleteConfigurationBundleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteConfigurationBundleCommandOutput>;
  deleteConfigurationBundle(
    args: DeleteConfigurationBundleCommandInput,
    cb: (err: any, data?: DeleteConfigurationBundleCommandOutput) => void
  ): void;
  deleteConfigurationBundle(
    args: DeleteConfigurationBundleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteConfigurationBundleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConsentPortalCommand}
   */
  deleteConsentPortal(
    args: DeleteConsentPortalCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteConsentPortalCommandOutput>;
  deleteConsentPortal(
    args: DeleteConsentPortalCommandInput,
    cb: (err: any, data?: DeleteConsentPortalCommandOutput) => void
  ): void;
  deleteConsentPortal(
    args: DeleteConsentPortalCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteConsentPortalCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDatasetCommand}
   */
  deleteDataset(
    args: DeleteDatasetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteDatasetCommandOutput>;
  deleteDataset(
    args: DeleteDatasetCommandInput,
    cb: (err: any, data?: DeleteDatasetCommandOutput) => void
  ): void;
  deleteDataset(
    args: DeleteDatasetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDatasetExamplesCommand}
   */
  deleteDatasetExamples(
    args: DeleteDatasetExamplesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteDatasetExamplesCommandOutput>;
  deleteDatasetExamples(
    args: DeleteDatasetExamplesCommandInput,
    cb: (err: any, data?: DeleteDatasetExamplesCommandOutput) => void
  ): void;
  deleteDatasetExamples(
    args: DeleteDatasetExamplesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteDatasetExamplesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEvaluatorCommand}
   */
  deleteEvaluator(
    args: DeleteEvaluatorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteEvaluatorCommandOutput>;
  deleteEvaluator(
    args: DeleteEvaluatorCommandInput,
    cb: (err: any, data?: DeleteEvaluatorCommandOutput) => void
  ): void;
  deleteEvaluator(
    args: DeleteEvaluatorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteEvaluatorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGatewayCommand}
   */
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteGatewayCommandOutput>;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGatewayRateLimitCommand}
   */
  deleteGatewayRateLimit(
    args: DeleteGatewayRateLimitCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteGatewayRateLimitCommandOutput>;
  deleteGatewayRateLimit(
    args: DeleteGatewayRateLimitCommandInput,
    cb: (err: any, data?: DeleteGatewayRateLimitCommandOutput) => void
  ): void;
  deleteGatewayRateLimit(
    args: DeleteGatewayRateLimitCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteGatewayRateLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGatewayRuleCommand}
   */
  deleteGatewayRule(
    args: DeleteGatewayRuleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteGatewayRuleCommandOutput>;
  deleteGatewayRule(
    args: DeleteGatewayRuleCommandInput,
    cb: (err: any, data?: DeleteGatewayRuleCommandOutput) => void
  ): void;
  deleteGatewayRule(
    args: DeleteGatewayRuleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteGatewayRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGatewayTargetCommand}
   */
  deleteGatewayTarget(
    args: DeleteGatewayTargetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteGatewayTargetCommandOutput>;
  deleteGatewayTarget(
    args: DeleteGatewayTargetCommandInput,
    cb: (err: any, data?: DeleteGatewayTargetCommandOutput) => void
  ): void;
  deleteGatewayTarget(
    args: DeleteGatewayTargetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteGatewayTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHarnessCommand}
   */
  deleteHarness(
    args: DeleteHarnessCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteHarnessCommandOutput>;
  deleteHarness(
    args: DeleteHarnessCommandInput,
    cb: (err: any, data?: DeleteHarnessCommandOutput) => void
  ): void;
  deleteHarness(
    args: DeleteHarnessCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteHarnessCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHarnessEndpointCommand}
   */
  deleteHarnessEndpoint(
    args: DeleteHarnessEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteHarnessEndpointCommandOutput>;
  deleteHarnessEndpoint(
    args: DeleteHarnessEndpointCommandInput,
    cb: (err: any, data?: DeleteHarnessEndpointCommandOutput) => void
  ): void;
  deleteHarnessEndpoint(
    args: DeleteHarnessEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteHarnessEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMemoryCommand}
   */
  deleteMemory(
    args: DeleteMemoryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteMemoryCommandOutput>;
  deleteMemory(
    args: DeleteMemoryCommandInput,
    cb: (err: any, data?: DeleteMemoryCommandOutput) => void
  ): void;
  deleteMemory(
    args: DeleteMemoryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteMemoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOauth2CredentialProviderCommand}
   */
  deleteOauth2CredentialProvider(
    args: DeleteOauth2CredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteOauth2CredentialProviderCommandOutput>;
  deleteOauth2CredentialProvider(
    args: DeleteOauth2CredentialProviderCommandInput,
    cb: (err: any, data?: DeleteOauth2CredentialProviderCommandOutput) => void
  ): void;
  deleteOauth2CredentialProvider(
    args: DeleteOauth2CredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteOauth2CredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOnlineEvaluationConfigCommand}
   */
  deleteOnlineEvaluationConfig(
    args: DeleteOnlineEvaluationConfigCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteOnlineEvaluationConfigCommandOutput>;
  deleteOnlineEvaluationConfig(
    args: DeleteOnlineEvaluationConfigCommandInput,
    cb: (err: any, data?: DeleteOnlineEvaluationConfigCommandOutput) => void
  ): void;
  deleteOnlineEvaluationConfig(
    args: DeleteOnlineEvaluationConfigCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteOnlineEvaluationConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePaymentConnectorCommand}
   */
  deletePaymentConnector(
    args: DeletePaymentConnectorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeletePaymentConnectorCommandOutput>;
  deletePaymentConnector(
    args: DeletePaymentConnectorCommandInput,
    cb: (err: any, data?: DeletePaymentConnectorCommandOutput) => void
  ): void;
  deletePaymentConnector(
    args: DeletePaymentConnectorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeletePaymentConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePaymentCredentialProviderCommand}
   */
  deletePaymentCredentialProvider(
    args: DeletePaymentCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeletePaymentCredentialProviderCommandOutput>;
  deletePaymentCredentialProvider(
    args: DeletePaymentCredentialProviderCommandInput,
    cb: (err: any, data?: DeletePaymentCredentialProviderCommandOutput) => void
  ): void;
  deletePaymentCredentialProvider(
    args: DeletePaymentCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeletePaymentCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePaymentManagerCommand}
   */
  deletePaymentManager(
    args: DeletePaymentManagerCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeletePaymentManagerCommandOutput>;
  deletePaymentManager(
    args: DeletePaymentManagerCommandInput,
    cb: (err: any, data?: DeletePaymentManagerCommandOutput) => void
  ): void;
  deletePaymentManager(
    args: DeletePaymentManagerCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeletePaymentManagerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyEngineCommand}
   */
  deletePolicyEngine(
    args: DeletePolicyEngineCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeletePolicyEngineCommandOutput>;
  deletePolicyEngine(
    args: DeletePolicyEngineCommandInput,
    cb: (err: any, data?: DeletePolicyEngineCommandOutput) => void
  ): void;
  deletePolicyEngine(
    args: DeletePolicyEngineCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeletePolicyEngineCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRegistryCommand}
   */
  deleteRegistry(
    args: DeleteRegistryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteRegistryCommandOutput>;
  deleteRegistry(
    args: DeleteRegistryCommandInput,
    cb: (err: any, data?: DeleteRegistryCommandOutput) => void
  ): void;
  deleteRegistry(
    args: DeleteRegistryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteRegistryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRegistryRecordCommand}
   */
  deleteRegistryRecord(
    args: DeleteRegistryRecordCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteRegistryRecordCommandOutput>;
  deleteRegistryRecord(
    args: DeleteRegistryRecordCommandInput,
    cb: (err: any, data?: DeleteRegistryRecordCommandOutput) => void
  ): void;
  deleteRegistryRecord(
    args: DeleteRegistryRecordCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteRegistryRecordCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkloadIdentityCommand}
   */
  deleteWorkloadIdentity(
    args: DeleteWorkloadIdentityCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<DeleteWorkloadIdentityCommandOutput>;
  deleteWorkloadIdentity(
    args: DeleteWorkloadIdentityCommandInput,
    cb: (err: any, data?: DeleteWorkloadIdentityCommandOutput) => void
  ): void;
  deleteWorkloadIdentity(
    args: DeleteWorkloadIdentityCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: DeleteWorkloadIdentityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentInsightStoreCommand}
   */
  getAgentInsightStore(
    args: GetAgentInsightStoreCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetAgentInsightStoreCommandOutput>;
  getAgentInsightStore(
    args: GetAgentInsightStoreCommandInput,
    cb: (err: any, data?: GetAgentInsightStoreCommandOutput) => void
  ): void;
  getAgentInsightStore(
    args: GetAgentInsightStoreCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetAgentInsightStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentRuntimeCommand}
   */
  getAgentRuntime(
    args: GetAgentRuntimeCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetAgentRuntimeCommandOutput>;
  getAgentRuntime(
    args: GetAgentRuntimeCommandInput,
    cb: (err: any, data?: GetAgentRuntimeCommandOutput) => void
  ): void;
  getAgentRuntime(
    args: GetAgentRuntimeCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetAgentRuntimeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentRuntimeEndpointCommand}
   */
  getAgentRuntimeEndpoint(
    args: GetAgentRuntimeEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetAgentRuntimeEndpointCommandOutput>;
  getAgentRuntimeEndpoint(
    args: GetAgentRuntimeEndpointCommandInput,
    cb: (err: any, data?: GetAgentRuntimeEndpointCommandOutput) => void
  ): void;
  getAgentRuntimeEndpoint(
    args: GetAgentRuntimeEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetAgentRuntimeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApiKeyCredentialProviderCommand}
   */
  getApiKeyCredentialProvider(
    args: GetApiKeyCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetApiKeyCredentialProviderCommandOutput>;
  getApiKeyCredentialProvider(
    args: GetApiKeyCredentialProviderCommandInput,
    cb: (err: any, data?: GetApiKeyCredentialProviderCommandOutput) => void
  ): void;
  getApiKeyCredentialProvider(
    args: GetApiKeyCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetApiKeyCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBrowserCommand}
   */
  getBrowser(
    args: GetBrowserCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetBrowserCommandOutput>;
  getBrowser(
    args: GetBrowserCommandInput,
    cb: (err: any, data?: GetBrowserCommandOutput) => void
  ): void;
  getBrowser(
    args: GetBrowserCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetBrowserCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBrowserProfileCommand}
   */
  getBrowserProfile(
    args: GetBrowserProfileCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetBrowserProfileCommandOutput>;
  getBrowserProfile(
    args: GetBrowserProfileCommandInput,
    cb: (err: any, data?: GetBrowserProfileCommandOutput) => void
  ): void;
  getBrowserProfile(
    args: GetBrowserProfileCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetBrowserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityProviderCommand}
   */
  getCapacityProvider(
    args: GetCapacityProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetCapacityProviderCommandOutput>;
  getCapacityProvider(
    args: GetCapacityProviderCommandInput,
    cb: (err: any, data?: GetCapacityProviderCommandOutput) => void
  ): void;
  getCapacityProvider(
    args: GetCapacityProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeInterpreterCommand}
   */
  getCodeInterpreter(
    args: GetCodeInterpreterCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetCodeInterpreterCommandOutput>;
  getCodeInterpreter(
    args: GetCodeInterpreterCommandInput,
    cb: (err: any, data?: GetCodeInterpreterCommandOutput) => void
  ): void;
  getCodeInterpreter(
    args: GetCodeInterpreterCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetCodeInterpreterCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigurationBundleCommand}
   */
  getConfigurationBundle(
    args: GetConfigurationBundleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetConfigurationBundleCommandOutput>;
  getConfigurationBundle(
    args: GetConfigurationBundleCommandInput,
    cb: (err: any, data?: GetConfigurationBundleCommandOutput) => void
  ): void;
  getConfigurationBundle(
    args: GetConfigurationBundleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetConfigurationBundleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigurationBundleVersionCommand}
   */
  getConfigurationBundleVersion(
    args: GetConfigurationBundleVersionCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetConfigurationBundleVersionCommandOutput>;
  getConfigurationBundleVersion(
    args: GetConfigurationBundleVersionCommandInput,
    cb: (err: any, data?: GetConfigurationBundleVersionCommandOutput) => void
  ): void;
  getConfigurationBundleVersion(
    args: GetConfigurationBundleVersionCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetConfigurationBundleVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConsentPortalCommand}
   */
  getConsentPortal(
    args: GetConsentPortalCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetConsentPortalCommandOutput>;
  getConsentPortal(
    args: GetConsentPortalCommandInput,
    cb: (err: any, data?: GetConsentPortalCommandOutput) => void
  ): void;
  getConsentPortal(
    args: GetConsentPortalCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetConsentPortalCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDatasetCommand}
   */
  getDataset(
    args: GetDatasetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetDatasetCommandOutput>;
  getDataset(
    args: GetDatasetCommandInput,
    cb: (err: any, data?: GetDatasetCommandOutput) => void
  ): void;
  getDataset(
    args: GetDatasetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEvaluatorCommand}
   */
  getEvaluator(
    args: GetEvaluatorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetEvaluatorCommandOutput>;
  getEvaluator(
    args: GetEvaluatorCommandInput,
    cb: (err: any, data?: GetEvaluatorCommandOutput) => void
  ): void;
  getEvaluator(
    args: GetEvaluatorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetEvaluatorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGatewayCommand}
   */
  getGateway(
    args: GetGatewayCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetGatewayCommandOutput>;
  getGateway(
    args: GetGatewayCommandInput,
    cb: (err: any, data?: GetGatewayCommandOutput) => void
  ): void;
  getGateway(
    args: GetGatewayCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGatewayRateLimitCommand}
   */
  getGatewayRateLimit(
    args: GetGatewayRateLimitCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetGatewayRateLimitCommandOutput>;
  getGatewayRateLimit(
    args: GetGatewayRateLimitCommandInput,
    cb: (err: any, data?: GetGatewayRateLimitCommandOutput) => void
  ): void;
  getGatewayRateLimit(
    args: GetGatewayRateLimitCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetGatewayRateLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGatewayRuleCommand}
   */
  getGatewayRule(
    args: GetGatewayRuleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetGatewayRuleCommandOutput>;
  getGatewayRule(
    args: GetGatewayRuleCommandInput,
    cb: (err: any, data?: GetGatewayRuleCommandOutput) => void
  ): void;
  getGatewayRule(
    args: GetGatewayRuleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetGatewayRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGatewayTargetCommand}
   */
  getGatewayTarget(
    args: GetGatewayTargetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetGatewayTargetCommandOutput>;
  getGatewayTarget(
    args: GetGatewayTargetCommandInput,
    cb: (err: any, data?: GetGatewayTargetCommandOutput) => void
  ): void;
  getGatewayTarget(
    args: GetGatewayTargetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetGatewayTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetHarnessCommand}
   */
  getHarness(
    args: GetHarnessCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetHarnessCommandOutput>;
  getHarness(
    args: GetHarnessCommandInput,
    cb: (err: any, data?: GetHarnessCommandOutput) => void
  ): void;
  getHarness(
    args: GetHarnessCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetHarnessCommandOutput) => void
  ): void;

  /**
   * @see {@link GetHarnessEndpointCommand}
   */
  getHarnessEndpoint(
    args: GetHarnessEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetHarnessEndpointCommandOutput>;
  getHarnessEndpoint(
    args: GetHarnessEndpointCommandInput,
    cb: (err: any, data?: GetHarnessEndpointCommandOutput) => void
  ): void;
  getHarnessEndpoint(
    args: GetHarnessEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetHarnessEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMemoryCommand}
   */
  getMemory(
    args: GetMemoryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetMemoryCommandOutput>;
  getMemory(
    args: GetMemoryCommandInput,
    cb: (err: any, data?: GetMemoryCommandOutput) => void
  ): void;
  getMemory(
    args: GetMemoryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetMemoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOauth2CredentialProviderCommand}
   */
  getOauth2CredentialProvider(
    args: GetOauth2CredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetOauth2CredentialProviderCommandOutput>;
  getOauth2CredentialProvider(
    args: GetOauth2CredentialProviderCommandInput,
    cb: (err: any, data?: GetOauth2CredentialProviderCommandOutput) => void
  ): void;
  getOauth2CredentialProvider(
    args: GetOauth2CredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetOauth2CredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOnlineEvaluationConfigCommand}
   */
  getOnlineEvaluationConfig(
    args: GetOnlineEvaluationConfigCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetOnlineEvaluationConfigCommandOutput>;
  getOnlineEvaluationConfig(
    args: GetOnlineEvaluationConfigCommandInput,
    cb: (err: any, data?: GetOnlineEvaluationConfigCommandOutput) => void
  ): void;
  getOnlineEvaluationConfig(
    args: GetOnlineEvaluationConfigCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetOnlineEvaluationConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPaymentConnectorCommand}
   */
  getPaymentConnector(
    args: GetPaymentConnectorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPaymentConnectorCommandOutput>;
  getPaymentConnector(
    args: GetPaymentConnectorCommandInput,
    cb: (err: any, data?: GetPaymentConnectorCommandOutput) => void
  ): void;
  getPaymentConnector(
    args: GetPaymentConnectorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPaymentConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPaymentCredentialProviderCommand}
   */
  getPaymentCredentialProvider(
    args: GetPaymentCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPaymentCredentialProviderCommandOutput>;
  getPaymentCredentialProvider(
    args: GetPaymentCredentialProviderCommandInput,
    cb: (err: any, data?: GetPaymentCredentialProviderCommandOutput) => void
  ): void;
  getPaymentCredentialProvider(
    args: GetPaymentCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPaymentCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPaymentManagerCommand}
   */
  getPaymentManager(
    args: GetPaymentManagerCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPaymentManagerCommandOutput>;
  getPaymentManager(
    args: GetPaymentManagerCommandInput,
    cb: (err: any, data?: GetPaymentManagerCommandOutput) => void
  ): void;
  getPaymentManager(
    args: GetPaymentManagerCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPaymentManagerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(
    args: GetPolicyCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyEngineCommand}
   */
  getPolicyEngine(
    args: GetPolicyEngineCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPolicyEngineCommandOutput>;
  getPolicyEngine(
    args: GetPolicyEngineCommandInput,
    cb: (err: any, data?: GetPolicyEngineCommandOutput) => void
  ): void;
  getPolicyEngine(
    args: GetPolicyEngineCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPolicyEngineCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyEngineSummaryCommand}
   */
  getPolicyEngineSummary(
    args: GetPolicyEngineSummaryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPolicyEngineSummaryCommandOutput>;
  getPolicyEngineSummary(
    args: GetPolicyEngineSummaryCommandInput,
    cb: (err: any, data?: GetPolicyEngineSummaryCommandOutput) => void
  ): void;
  getPolicyEngineSummary(
    args: GetPolicyEngineSummaryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPolicyEngineSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyGenerationCommand}
   */
  getPolicyGeneration(
    args: GetPolicyGenerationCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPolicyGenerationCommandOutput>;
  getPolicyGeneration(
    args: GetPolicyGenerationCommandInput,
    cb: (err: any, data?: GetPolicyGenerationCommandOutput) => void
  ): void;
  getPolicyGeneration(
    args: GetPolicyGenerationCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPolicyGenerationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyGenerationSummaryCommand}
   */
  getPolicyGenerationSummary(
    args: GetPolicyGenerationSummaryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPolicyGenerationSummaryCommandOutput>;
  getPolicyGenerationSummary(
    args: GetPolicyGenerationSummaryCommandInput,
    cb: (err: any, data?: GetPolicyGenerationSummaryCommandOutput) => void
  ): void;
  getPolicyGenerationSummary(
    args: GetPolicyGenerationSummaryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPolicyGenerationSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicySummaryCommand}
   */
  getPolicySummary(
    args: GetPolicySummaryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetPolicySummaryCommandOutput>;
  getPolicySummary(
    args: GetPolicySummaryCommandInput,
    cb: (err: any, data?: GetPolicySummaryCommandOutput) => void
  ): void;
  getPolicySummary(
    args: GetPolicySummaryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetPolicySummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRegistryCommand}
   */
  getRegistry(
    args: GetRegistryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetRegistryCommandOutput>;
  getRegistry(
    args: GetRegistryCommandInput,
    cb: (err: any, data?: GetRegistryCommandOutput) => void
  ): void;
  getRegistry(
    args: GetRegistryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetRegistryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRegistryRecordCommand}
   */
  getRegistryRecord(
    args: GetRegistryRecordCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetRegistryRecordCommandOutput>;
  getRegistryRecord(
    args: GetRegistryRecordCommandInput,
    cb: (err: any, data?: GetRegistryRecordCommandOutput) => void
  ): void;
  getRegistryRecord(
    args: GetRegistryRecordCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetRegistryRecordCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetResourcePolicyCommandOutput>;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTokenVaultCommand}
   */
  getTokenVault(): Promise<GetTokenVaultCommandOutput>;
  getTokenVault(
    args: GetTokenVaultCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetTokenVaultCommandOutput>;
  getTokenVault(
    args: GetTokenVaultCommandInput,
    cb: (err: any, data?: GetTokenVaultCommandOutput) => void
  ): void;
  getTokenVault(
    args: GetTokenVaultCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetTokenVaultCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkloadIdentityCommand}
   */
  getWorkloadIdentity(
    args: GetWorkloadIdentityCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<GetWorkloadIdentityCommandOutput>;
  getWorkloadIdentity(
    args: GetWorkloadIdentityCommandInput,
    cb: (err: any, data?: GetWorkloadIdentityCommandOutput) => void
  ): void;
  getWorkloadIdentity(
    args: GetWorkloadIdentityCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: GetWorkloadIdentityCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentInsightStoresCommand}
   */
  listAgentInsightStores(): Promise<ListAgentInsightStoresCommandOutput>;
  listAgentInsightStores(
    args: ListAgentInsightStoresCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListAgentInsightStoresCommandOutput>;
  listAgentInsightStores(
    args: ListAgentInsightStoresCommandInput,
    cb: (err: any, data?: ListAgentInsightStoresCommandOutput) => void
  ): void;
  listAgentInsightStores(
    args: ListAgentInsightStoresCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListAgentInsightStoresCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentRuntimeEndpointsCommand}
   */
  listAgentRuntimeEndpoints(
    args: ListAgentRuntimeEndpointsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListAgentRuntimeEndpointsCommandOutput>;
  listAgentRuntimeEndpoints(
    args: ListAgentRuntimeEndpointsCommandInput,
    cb: (err: any, data?: ListAgentRuntimeEndpointsCommandOutput) => void
  ): void;
  listAgentRuntimeEndpoints(
    args: ListAgentRuntimeEndpointsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListAgentRuntimeEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentRuntimesCommand}
   */
  listAgentRuntimes(): Promise<ListAgentRuntimesCommandOutput>;
  listAgentRuntimes(
    args: ListAgentRuntimesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListAgentRuntimesCommandOutput>;
  listAgentRuntimes(
    args: ListAgentRuntimesCommandInput,
    cb: (err: any, data?: ListAgentRuntimesCommandOutput) => void
  ): void;
  listAgentRuntimes(
    args: ListAgentRuntimesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListAgentRuntimesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentRuntimeVersionsCommand}
   */
  listAgentRuntimeVersions(
    args: ListAgentRuntimeVersionsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListAgentRuntimeVersionsCommandOutput>;
  listAgentRuntimeVersions(
    args: ListAgentRuntimeVersionsCommandInput,
    cb: (err: any, data?: ListAgentRuntimeVersionsCommandOutput) => void
  ): void;
  listAgentRuntimeVersions(
    args: ListAgentRuntimeVersionsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListAgentRuntimeVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentRuntimeVersionsByCapacityProviderCommand}
   */
  listAgentRuntimeVersionsByCapacityProvider(
    args: ListAgentRuntimeVersionsByCapacityProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListAgentRuntimeVersionsByCapacityProviderCommandOutput>;
  listAgentRuntimeVersionsByCapacityProvider(
    args: ListAgentRuntimeVersionsByCapacityProviderCommandInput,
    cb: (err: any, data?: ListAgentRuntimeVersionsByCapacityProviderCommandOutput) => void
  ): void;
  listAgentRuntimeVersionsByCapacityProvider(
    args: ListAgentRuntimeVersionsByCapacityProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListAgentRuntimeVersionsByCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApiKeyCredentialProvidersCommand}
   */
  listApiKeyCredentialProviders(): Promise<ListApiKeyCredentialProvidersCommandOutput>;
  listApiKeyCredentialProviders(
    args: ListApiKeyCredentialProvidersCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListApiKeyCredentialProvidersCommandOutput>;
  listApiKeyCredentialProviders(
    args: ListApiKeyCredentialProvidersCommandInput,
    cb: (err: any, data?: ListApiKeyCredentialProvidersCommandOutput) => void
  ): void;
  listApiKeyCredentialProviders(
    args: ListApiKeyCredentialProvidersCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListApiKeyCredentialProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBrowserProfilesCommand}
   */
  listBrowserProfiles(): Promise<ListBrowserProfilesCommandOutput>;
  listBrowserProfiles(
    args: ListBrowserProfilesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListBrowserProfilesCommandOutput>;
  listBrowserProfiles(
    args: ListBrowserProfilesCommandInput,
    cb: (err: any, data?: ListBrowserProfilesCommandOutput) => void
  ): void;
  listBrowserProfiles(
    args: ListBrowserProfilesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListBrowserProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBrowsersCommand}
   */
  listBrowsers(): Promise<ListBrowsersCommandOutput>;
  listBrowsers(
    args: ListBrowsersCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListBrowsersCommandOutput>;
  listBrowsers(
    args: ListBrowsersCommandInput,
    cb: (err: any, data?: ListBrowsersCommandOutput) => void
  ): void;
  listBrowsers(
    args: ListBrowsersCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListBrowsersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCapacityProvidersCommand}
   */
  listCapacityProviders(): Promise<ListCapacityProvidersCommandOutput>;
  listCapacityProviders(
    args: ListCapacityProvidersCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListCapacityProvidersCommandOutput>;
  listCapacityProviders(
    args: ListCapacityProvidersCommandInput,
    cb: (err: any, data?: ListCapacityProvidersCommandOutput) => void
  ): void;
  listCapacityProviders(
    args: ListCapacityProvidersCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListCapacityProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeInterpretersCommand}
   */
  listCodeInterpreters(): Promise<ListCodeInterpretersCommandOutput>;
  listCodeInterpreters(
    args: ListCodeInterpretersCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListCodeInterpretersCommandOutput>;
  listCodeInterpreters(
    args: ListCodeInterpretersCommandInput,
    cb: (err: any, data?: ListCodeInterpretersCommandOutput) => void
  ): void;
  listCodeInterpreters(
    args: ListCodeInterpretersCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListCodeInterpretersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConfigurationBundlesCommand}
   */
  listConfigurationBundles(): Promise<ListConfigurationBundlesCommandOutput>;
  listConfigurationBundles(
    args: ListConfigurationBundlesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListConfigurationBundlesCommandOutput>;
  listConfigurationBundles(
    args: ListConfigurationBundlesCommandInput,
    cb: (err: any, data?: ListConfigurationBundlesCommandOutput) => void
  ): void;
  listConfigurationBundles(
    args: ListConfigurationBundlesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListConfigurationBundlesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConfigurationBundleVersionsCommand}
   */
  listConfigurationBundleVersions(
    args: ListConfigurationBundleVersionsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListConfigurationBundleVersionsCommandOutput>;
  listConfigurationBundleVersions(
    args: ListConfigurationBundleVersionsCommandInput,
    cb: (err: any, data?: ListConfigurationBundleVersionsCommandOutput) => void
  ): void;
  listConfigurationBundleVersions(
    args: ListConfigurationBundleVersionsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListConfigurationBundleVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConsentPortalsCommand}
   */
  listConsentPortals(): Promise<ListConsentPortalsCommandOutput>;
  listConsentPortals(
    args: ListConsentPortalsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListConsentPortalsCommandOutput>;
  listConsentPortals(
    args: ListConsentPortalsCommandInput,
    cb: (err: any, data?: ListConsentPortalsCommandOutput) => void
  ): void;
  listConsentPortals(
    args: ListConsentPortalsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListConsentPortalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetExamplesCommand}
   */
  listDatasetExamples(
    args: ListDatasetExamplesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListDatasetExamplesCommandOutput>;
  listDatasetExamples(
    args: ListDatasetExamplesCommandInput,
    cb: (err: any, data?: ListDatasetExamplesCommandOutput) => void
  ): void;
  listDatasetExamples(
    args: ListDatasetExamplesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListDatasetExamplesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetsCommand}
   */
  listDatasets(): Promise<ListDatasetsCommandOutput>;
  listDatasets(
    args: ListDatasetsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListDatasetsCommandOutput>;
  listDatasets(
    args: ListDatasetsCommandInput,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;
  listDatasets(
    args: ListDatasetsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListDatasetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasetVersionsCommand}
   */
  listDatasetVersions(
    args: ListDatasetVersionsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListDatasetVersionsCommandOutput>;
  listDatasetVersions(
    args: ListDatasetVersionsCommandInput,
    cb: (err: any, data?: ListDatasetVersionsCommandOutput) => void
  ): void;
  listDatasetVersions(
    args: ListDatasetVersionsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListDatasetVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEvaluatorsCommand}
   */
  listEvaluators(): Promise<ListEvaluatorsCommandOutput>;
  listEvaluators(
    args: ListEvaluatorsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListEvaluatorsCommandOutput>;
  listEvaluators(
    args: ListEvaluatorsCommandInput,
    cb: (err: any, data?: ListEvaluatorsCommandOutput) => void
  ): void;
  listEvaluators(
    args: ListEvaluatorsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListEvaluatorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewayRateLimitsCommand}
   */
  listGatewayRateLimits(
    args: ListGatewayRateLimitsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListGatewayRateLimitsCommandOutput>;
  listGatewayRateLimits(
    args: ListGatewayRateLimitsCommandInput,
    cb: (err: any, data?: ListGatewayRateLimitsCommandOutput) => void
  ): void;
  listGatewayRateLimits(
    args: ListGatewayRateLimitsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListGatewayRateLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewayRulesCommand}
   */
  listGatewayRules(
    args: ListGatewayRulesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListGatewayRulesCommandOutput>;
  listGatewayRules(
    args: ListGatewayRulesCommandInput,
    cb: (err: any, data?: ListGatewayRulesCommandOutput) => void
  ): void;
  listGatewayRules(
    args: ListGatewayRulesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListGatewayRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewaysCommand}
   */
  listGateways(): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;
  listGateways(
    args: ListGatewaysCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewayTargetsCommand}
   */
  listGatewayTargets(
    args: ListGatewayTargetsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListGatewayTargetsCommandOutput>;
  listGatewayTargets(
    args: ListGatewayTargetsCommandInput,
    cb: (err: any, data?: ListGatewayTargetsCommandOutput) => void
  ): void;
  listGatewayTargets(
    args: ListGatewayTargetsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListGatewayTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHarnessEndpointsCommand}
   */
  listHarnessEndpoints(
    args: ListHarnessEndpointsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListHarnessEndpointsCommandOutput>;
  listHarnessEndpoints(
    args: ListHarnessEndpointsCommandInput,
    cb: (err: any, data?: ListHarnessEndpointsCommandOutput) => void
  ): void;
  listHarnessEndpoints(
    args: ListHarnessEndpointsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListHarnessEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHarnessesCommand}
   */
  listHarnesses(): Promise<ListHarnessesCommandOutput>;
  listHarnesses(
    args: ListHarnessesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListHarnessesCommandOutput>;
  listHarnesses(
    args: ListHarnessesCommandInput,
    cb: (err: any, data?: ListHarnessesCommandOutput) => void
  ): void;
  listHarnesses(
    args: ListHarnessesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListHarnessesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHarnessVersionsCommand}
   */
  listHarnessVersions(
    args: ListHarnessVersionsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListHarnessVersionsCommandOutput>;
  listHarnessVersions(
    args: ListHarnessVersionsCommandInput,
    cb: (err: any, data?: ListHarnessVersionsCommandOutput) => void
  ): void;
  listHarnessVersions(
    args: ListHarnessVersionsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListHarnessVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMemoriesCommand}
   */
  listMemories(): Promise<ListMemoriesCommandOutput>;
  listMemories(
    args: ListMemoriesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListMemoriesCommandOutput>;
  listMemories(
    args: ListMemoriesCommandInput,
    cb: (err: any, data?: ListMemoriesCommandOutput) => void
  ): void;
  listMemories(
    args: ListMemoriesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListMemoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOauth2CredentialProvidersCommand}
   */
  listOauth2CredentialProviders(): Promise<ListOauth2CredentialProvidersCommandOutput>;
  listOauth2CredentialProviders(
    args: ListOauth2CredentialProvidersCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListOauth2CredentialProvidersCommandOutput>;
  listOauth2CredentialProviders(
    args: ListOauth2CredentialProvidersCommandInput,
    cb: (err: any, data?: ListOauth2CredentialProvidersCommandOutput) => void
  ): void;
  listOauth2CredentialProviders(
    args: ListOauth2CredentialProvidersCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListOauth2CredentialProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOnlineEvaluationConfigsCommand}
   */
  listOnlineEvaluationConfigs(): Promise<ListOnlineEvaluationConfigsCommandOutput>;
  listOnlineEvaluationConfigs(
    args: ListOnlineEvaluationConfigsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListOnlineEvaluationConfigsCommandOutput>;
  listOnlineEvaluationConfigs(
    args: ListOnlineEvaluationConfigsCommandInput,
    cb: (err: any, data?: ListOnlineEvaluationConfigsCommandOutput) => void
  ): void;
  listOnlineEvaluationConfigs(
    args: ListOnlineEvaluationConfigsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListOnlineEvaluationConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPaymentConnectorsCommand}
   */
  listPaymentConnectors(
    args: ListPaymentConnectorsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPaymentConnectorsCommandOutput>;
  listPaymentConnectors(
    args: ListPaymentConnectorsCommandInput,
    cb: (err: any, data?: ListPaymentConnectorsCommandOutput) => void
  ): void;
  listPaymentConnectors(
    args: ListPaymentConnectorsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPaymentConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPaymentCredentialProvidersCommand}
   */
  listPaymentCredentialProviders(): Promise<ListPaymentCredentialProvidersCommandOutput>;
  listPaymentCredentialProviders(
    args: ListPaymentCredentialProvidersCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPaymentCredentialProvidersCommandOutput>;
  listPaymentCredentialProviders(
    args: ListPaymentCredentialProvidersCommandInput,
    cb: (err: any, data?: ListPaymentCredentialProvidersCommandOutput) => void
  ): void;
  listPaymentCredentialProviders(
    args: ListPaymentCredentialProvidersCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPaymentCredentialProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPaymentManagersCommand}
   */
  listPaymentManagers(): Promise<ListPaymentManagersCommandOutput>;
  listPaymentManagers(
    args: ListPaymentManagersCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPaymentManagersCommandOutput>;
  listPaymentManagers(
    args: ListPaymentManagersCommandInput,
    cb: (err: any, data?: ListPaymentManagersCommandOutput) => void
  ): void;
  listPaymentManagers(
    args: ListPaymentManagersCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPaymentManagersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesCommand}
   */
  listPolicies(
    args: ListPoliciesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;
  listPolicies(
    args: ListPoliciesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyEnginesCommand}
   */
  listPolicyEngines(): Promise<ListPolicyEnginesCommandOutput>;
  listPolicyEngines(
    args: ListPolicyEnginesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPolicyEnginesCommandOutput>;
  listPolicyEngines(
    args: ListPolicyEnginesCommandInput,
    cb: (err: any, data?: ListPolicyEnginesCommandOutput) => void
  ): void;
  listPolicyEngines(
    args: ListPolicyEnginesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPolicyEnginesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyEngineSummariesCommand}
   */
  listPolicyEngineSummaries(): Promise<ListPolicyEngineSummariesCommandOutput>;
  listPolicyEngineSummaries(
    args: ListPolicyEngineSummariesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPolicyEngineSummariesCommandOutput>;
  listPolicyEngineSummaries(
    args: ListPolicyEngineSummariesCommandInput,
    cb: (err: any, data?: ListPolicyEngineSummariesCommandOutput) => void
  ): void;
  listPolicyEngineSummaries(
    args: ListPolicyEngineSummariesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPolicyEngineSummariesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyGenerationAssetsCommand}
   */
  listPolicyGenerationAssets(
    args: ListPolicyGenerationAssetsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPolicyGenerationAssetsCommandOutput>;
  listPolicyGenerationAssets(
    args: ListPolicyGenerationAssetsCommandInput,
    cb: (err: any, data?: ListPolicyGenerationAssetsCommandOutput) => void
  ): void;
  listPolicyGenerationAssets(
    args: ListPolicyGenerationAssetsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPolicyGenerationAssetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyGenerationsCommand}
   */
  listPolicyGenerations(
    args: ListPolicyGenerationsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPolicyGenerationsCommandOutput>;
  listPolicyGenerations(
    args: ListPolicyGenerationsCommandInput,
    cb: (err: any, data?: ListPolicyGenerationsCommandOutput) => void
  ): void;
  listPolicyGenerations(
    args: ListPolicyGenerationsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPolicyGenerationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyGenerationSummariesCommand}
   */
  listPolicyGenerationSummaries(
    args: ListPolicyGenerationSummariesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPolicyGenerationSummariesCommandOutput>;
  listPolicyGenerationSummaries(
    args: ListPolicyGenerationSummariesCommandInput,
    cb: (err: any, data?: ListPolicyGenerationSummariesCommandOutput) => void
  ): void;
  listPolicyGenerationSummaries(
    args: ListPolicyGenerationSummariesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPolicyGenerationSummariesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicySummariesCommand}
   */
  listPolicySummaries(
    args: ListPolicySummariesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListPolicySummariesCommandOutput>;
  listPolicySummaries(
    args: ListPolicySummariesCommandInput,
    cb: (err: any, data?: ListPolicySummariesCommandOutput) => void
  ): void;
  listPolicySummaries(
    args: ListPolicySummariesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListPolicySummariesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRegistriesCommand}
   */
  listRegistries(): Promise<ListRegistriesCommandOutput>;
  listRegistries(
    args: ListRegistriesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListRegistriesCommandOutput>;
  listRegistries(
    args: ListRegistriesCommandInput,
    cb: (err: any, data?: ListRegistriesCommandOutput) => void
  ): void;
  listRegistries(
    args: ListRegistriesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListRegistriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRegistryRecordsCommand}
   */
  listRegistryRecords(
    args: ListRegistryRecordsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListRegistryRecordsCommandOutput>;
  listRegistryRecords(
    args: ListRegistryRecordsCommandInput,
    cb: (err: any, data?: ListRegistryRecordsCommandOutput) => void
  ): void;
  listRegistryRecords(
    args: ListRegistryRecordsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListRegistryRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkloadIdentitiesCommand}
   */
  listWorkloadIdentities(): Promise<ListWorkloadIdentitiesCommandOutput>;
  listWorkloadIdentities(
    args: ListWorkloadIdentitiesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ListWorkloadIdentitiesCommandOutput>;
  listWorkloadIdentities(
    args: ListWorkloadIdentitiesCommandInput,
    cb: (err: any, data?: ListWorkloadIdentitiesCommandOutput) => void
  ): void;
  listWorkloadIdentities(
    args: ListWorkloadIdentitiesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ListWorkloadIdentitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetTokenVaultKeyMaterialCommand}
   */
  resetTokenVaultKeyMaterial(
    args: ResetTokenVaultKeyMaterialCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<ResetTokenVaultKeyMaterialCommandOutput>;
  resetTokenVaultKeyMaterial(
    args: ResetTokenVaultKeyMaterialCommandInput,
    cb: (err: any, data?: ResetTokenVaultKeyMaterialCommandOutput) => void
  ): void;
  resetTokenVaultKeyMaterial(
    args: ResetTokenVaultKeyMaterialCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: ResetTokenVaultKeyMaterialCommandOutput) => void
  ): void;

  /**
   * @see {@link RotatePaymentConnectorCredentialsCommand}
   */
  rotatePaymentConnectorCredentials(
    args: RotatePaymentConnectorCredentialsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<RotatePaymentConnectorCredentialsCommandOutput>;
  rotatePaymentConnectorCredentials(
    args: RotatePaymentConnectorCredentialsCommandInput,
    cb: (err: any, data?: RotatePaymentConnectorCredentialsCommandOutput) => void
  ): void;
  rotatePaymentConnectorCredentials(
    args: RotatePaymentConnectorCredentialsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: RotatePaymentConnectorCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link SetTokenVaultCMKCommand}
   */
  setTokenVaultCMK(
    args: SetTokenVaultCMKCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<SetTokenVaultCMKCommandOutput>;
  setTokenVaultCMK(
    args: SetTokenVaultCMKCommandInput,
    cb: (err: any, data?: SetTokenVaultCMKCommandOutput) => void
  ): void;
  setTokenVaultCMK(
    args: SetTokenVaultCMKCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: SetTokenVaultCMKCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPolicyGenerationCommand}
   */
  startPolicyGeneration(
    args: StartPolicyGenerationCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<StartPolicyGenerationCommandOutput>;
  startPolicyGeneration(
    args: StartPolicyGenerationCommandInput,
    cb: (err: any, data?: StartPolicyGenerationCommandOutput) => void
  ): void;
  startPolicyGeneration(
    args: StartPolicyGenerationCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: StartPolicyGenerationCommandOutput) => void
  ): void;

  /**
   * @see {@link SubmitRegistryRecordForApprovalCommand}
   */
  submitRegistryRecordForApproval(
    args: SubmitRegistryRecordForApprovalCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<SubmitRegistryRecordForApprovalCommandOutput>;
  submitRegistryRecordForApproval(
    args: SubmitRegistryRecordForApprovalCommandInput,
    cb: (err: any, data?: SubmitRegistryRecordForApprovalCommandOutput) => void
  ): void;
  submitRegistryRecordForApproval(
    args: SubmitRegistryRecordForApprovalCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: SubmitRegistryRecordForApprovalCommandOutput) => void
  ): void;

  /**
   * @see {@link SynchronizeGatewayTargetsCommand}
   */
  synchronizeGatewayTargets(
    args: SynchronizeGatewayTargetsCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<SynchronizeGatewayTargetsCommandOutput>;
  synchronizeGatewayTargets(
    args: SynchronizeGatewayTargetsCommandInput,
    cb: (err: any, data?: SynchronizeGatewayTargetsCommandOutput) => void
  ): void;
  synchronizeGatewayTargets(
    args: SynchronizeGatewayTargetsCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: SynchronizeGatewayTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAgentInsightStoreCommand}
   */
  updateAgentInsightStore(
    args: UpdateAgentInsightStoreCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateAgentInsightStoreCommandOutput>;
  updateAgentInsightStore(
    args: UpdateAgentInsightStoreCommandInput,
    cb: (err: any, data?: UpdateAgentInsightStoreCommandOutput) => void
  ): void;
  updateAgentInsightStore(
    args: UpdateAgentInsightStoreCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateAgentInsightStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAgentRuntimeCommand}
   */
  updateAgentRuntime(
    args: UpdateAgentRuntimeCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateAgentRuntimeCommandOutput>;
  updateAgentRuntime(
    args: UpdateAgentRuntimeCommandInput,
    cb: (err: any, data?: UpdateAgentRuntimeCommandOutput) => void
  ): void;
  updateAgentRuntime(
    args: UpdateAgentRuntimeCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateAgentRuntimeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAgentRuntimeEndpointCommand}
   */
  updateAgentRuntimeEndpoint(
    args: UpdateAgentRuntimeEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateAgentRuntimeEndpointCommandOutput>;
  updateAgentRuntimeEndpoint(
    args: UpdateAgentRuntimeEndpointCommandInput,
    cb: (err: any, data?: UpdateAgentRuntimeEndpointCommandOutput) => void
  ): void;
  updateAgentRuntimeEndpoint(
    args: UpdateAgentRuntimeEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateAgentRuntimeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateApiKeyCredentialProviderCommand}
   */
  updateApiKeyCredentialProvider(
    args: UpdateApiKeyCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateApiKeyCredentialProviderCommandOutput>;
  updateApiKeyCredentialProvider(
    args: UpdateApiKeyCredentialProviderCommandInput,
    cb: (err: any, data?: UpdateApiKeyCredentialProviderCommandOutput) => void
  ): void;
  updateApiKeyCredentialProvider(
    args: UpdateApiKeyCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateApiKeyCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCapacityProviderCommand}
   */
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateCapacityProviderCommandOutput>;
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    cb: (err: any, data?: UpdateCapacityProviderCommandOutput) => void
  ): void;
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConfigurationBundleCommand}
   */
  updateConfigurationBundle(
    args: UpdateConfigurationBundleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateConfigurationBundleCommandOutput>;
  updateConfigurationBundle(
    args: UpdateConfigurationBundleCommandInput,
    cb: (err: any, data?: UpdateConfigurationBundleCommandOutput) => void
  ): void;
  updateConfigurationBundle(
    args: UpdateConfigurationBundleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateConfigurationBundleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConsentPortalCommand}
   */
  updateConsentPortal(
    args: UpdateConsentPortalCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateConsentPortalCommandOutput>;
  updateConsentPortal(
    args: UpdateConsentPortalCommandInput,
    cb: (err: any, data?: UpdateConsentPortalCommandOutput) => void
  ): void;
  updateConsentPortal(
    args: UpdateConsentPortalCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateConsentPortalCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDatasetCommand}
   */
  updateDataset(
    args: UpdateDatasetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateDatasetCommandOutput>;
  updateDataset(
    args: UpdateDatasetCommandInput,
    cb: (err: any, data?: UpdateDatasetCommandOutput) => void
  ): void;
  updateDataset(
    args: UpdateDatasetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateDatasetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDatasetExamplesCommand}
   */
  updateDatasetExamples(
    args: UpdateDatasetExamplesCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateDatasetExamplesCommandOutput>;
  updateDatasetExamples(
    args: UpdateDatasetExamplesCommandInput,
    cb: (err: any, data?: UpdateDatasetExamplesCommandOutput) => void
  ): void;
  updateDatasetExamples(
    args: UpdateDatasetExamplesCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateDatasetExamplesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEvaluatorCommand}
   */
  updateEvaluator(
    args: UpdateEvaluatorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateEvaluatorCommandOutput>;
  updateEvaluator(
    args: UpdateEvaluatorCommandInput,
    cb: (err: any, data?: UpdateEvaluatorCommandOutput) => void
  ): void;
  updateEvaluator(
    args: UpdateEvaluatorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateEvaluatorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayCommand}
   */
  updateGateway(
    args: UpdateGatewayCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateGatewayCommandOutput>;
  updateGateway(
    args: UpdateGatewayCommandInput,
    cb: (err: any, data?: UpdateGatewayCommandOutput) => void
  ): void;
  updateGateway(
    args: UpdateGatewayCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayRateLimitCommand}
   */
  updateGatewayRateLimit(
    args: UpdateGatewayRateLimitCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateGatewayRateLimitCommandOutput>;
  updateGatewayRateLimit(
    args: UpdateGatewayRateLimitCommandInput,
    cb: (err: any, data?: UpdateGatewayRateLimitCommandOutput) => void
  ): void;
  updateGatewayRateLimit(
    args: UpdateGatewayRateLimitCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateGatewayRateLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayRuleCommand}
   */
  updateGatewayRule(
    args: UpdateGatewayRuleCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateGatewayRuleCommandOutput>;
  updateGatewayRule(
    args: UpdateGatewayRuleCommandInput,
    cb: (err: any, data?: UpdateGatewayRuleCommandOutput) => void
  ): void;
  updateGatewayRule(
    args: UpdateGatewayRuleCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateGatewayRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayTargetCommand}
   */
  updateGatewayTarget(
    args: UpdateGatewayTargetCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateGatewayTargetCommandOutput>;
  updateGatewayTarget(
    args: UpdateGatewayTargetCommandInput,
    cb: (err: any, data?: UpdateGatewayTargetCommandOutput) => void
  ): void;
  updateGatewayTarget(
    args: UpdateGatewayTargetCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateGatewayTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHarnessCommand}
   */
  updateHarness(
    args: UpdateHarnessCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateHarnessCommandOutput>;
  updateHarness(
    args: UpdateHarnessCommandInput,
    cb: (err: any, data?: UpdateHarnessCommandOutput) => void
  ): void;
  updateHarness(
    args: UpdateHarnessCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateHarnessCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHarnessEndpointCommand}
   */
  updateHarnessEndpoint(
    args: UpdateHarnessEndpointCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateHarnessEndpointCommandOutput>;
  updateHarnessEndpoint(
    args: UpdateHarnessEndpointCommandInput,
    cb: (err: any, data?: UpdateHarnessEndpointCommandOutput) => void
  ): void;
  updateHarnessEndpoint(
    args: UpdateHarnessEndpointCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateHarnessEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMemoryCommand}
   */
  updateMemory(
    args: UpdateMemoryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateMemoryCommandOutput>;
  updateMemory(
    args: UpdateMemoryCommandInput,
    cb: (err: any, data?: UpdateMemoryCommandOutput) => void
  ): void;
  updateMemory(
    args: UpdateMemoryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateMemoryCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOauth2CredentialProviderCommand}
   */
  updateOauth2CredentialProvider(
    args: UpdateOauth2CredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateOauth2CredentialProviderCommandOutput>;
  updateOauth2CredentialProvider(
    args: UpdateOauth2CredentialProviderCommandInput,
    cb: (err: any, data?: UpdateOauth2CredentialProviderCommandOutput) => void
  ): void;
  updateOauth2CredentialProvider(
    args: UpdateOauth2CredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateOauth2CredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOnlineEvaluationConfigCommand}
   */
  updateOnlineEvaluationConfig(
    args: UpdateOnlineEvaluationConfigCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateOnlineEvaluationConfigCommandOutput>;
  updateOnlineEvaluationConfig(
    args: UpdateOnlineEvaluationConfigCommandInput,
    cb: (err: any, data?: UpdateOnlineEvaluationConfigCommandOutput) => void
  ): void;
  updateOnlineEvaluationConfig(
    args: UpdateOnlineEvaluationConfigCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateOnlineEvaluationConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePaymentConnectorCommand}
   */
  updatePaymentConnector(
    args: UpdatePaymentConnectorCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdatePaymentConnectorCommandOutput>;
  updatePaymentConnector(
    args: UpdatePaymentConnectorCommandInput,
    cb: (err: any, data?: UpdatePaymentConnectorCommandOutput) => void
  ): void;
  updatePaymentConnector(
    args: UpdatePaymentConnectorCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdatePaymentConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePaymentCredentialProviderCommand}
   */
  updatePaymentCredentialProvider(
    args: UpdatePaymentCredentialProviderCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdatePaymentCredentialProviderCommandOutput>;
  updatePaymentCredentialProvider(
    args: UpdatePaymentCredentialProviderCommandInput,
    cb: (err: any, data?: UpdatePaymentCredentialProviderCommandOutput) => void
  ): void;
  updatePaymentCredentialProvider(
    args: UpdatePaymentCredentialProviderCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdatePaymentCredentialProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePaymentManagerCommand}
   */
  updatePaymentManager(
    args: UpdatePaymentManagerCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdatePaymentManagerCommandOutput>;
  updatePaymentManager(
    args: UpdatePaymentManagerCommandInput,
    cb: (err: any, data?: UpdatePaymentManagerCommandOutput) => void
  ): void;
  updatePaymentManager(
    args: UpdatePaymentManagerCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdatePaymentManagerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePolicyCommand}
   */
  updatePolicy(
    args: UpdatePolicyCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdatePolicyCommandOutput>;
  updatePolicy(
    args: UpdatePolicyCommandInput,
    cb: (err: any, data?: UpdatePolicyCommandOutput) => void
  ): void;
  updatePolicy(
    args: UpdatePolicyCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePolicyEngineCommand}
   */
  updatePolicyEngine(
    args: UpdatePolicyEngineCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdatePolicyEngineCommandOutput>;
  updatePolicyEngine(
    args: UpdatePolicyEngineCommandInput,
    cb: (err: any, data?: UpdatePolicyEngineCommandOutput) => void
  ): void;
  updatePolicyEngine(
    args: UpdatePolicyEngineCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdatePolicyEngineCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRegistryCommand}
   */
  updateRegistry(
    args: UpdateRegistryCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateRegistryCommandOutput>;
  updateRegistry(
    args: UpdateRegistryCommandInput,
    cb: (err: any, data?: UpdateRegistryCommandOutput) => void
  ): void;
  updateRegistry(
    args: UpdateRegistryCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateRegistryCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRegistryRecordCommand}
   */
  updateRegistryRecord(
    args: UpdateRegistryRecordCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateRegistryRecordCommandOutput>;
  updateRegistryRecord(
    args: UpdateRegistryRecordCommandInput,
    cb: (err: any, data?: UpdateRegistryRecordCommandOutput) => void
  ): void;
  updateRegistryRecord(
    args: UpdateRegistryRecordCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateRegistryRecordCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRegistryRecordStatusCommand}
   */
  updateRegistryRecordStatus(
    args: UpdateRegistryRecordStatusCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateRegistryRecordStatusCommandOutput>;
  updateRegistryRecordStatus(
    args: UpdateRegistryRecordStatusCommandInput,
    cb: (err: any, data?: UpdateRegistryRecordStatusCommandOutput) => void
  ): void;
  updateRegistryRecordStatus(
    args: UpdateRegistryRecordStatusCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateRegistryRecordStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkloadIdentityCommand}
   */
  updateWorkloadIdentity(
    args: UpdateWorkloadIdentityCommandInput,
    options?: BedrockAgentCoreControlRequestOptions
  ): Promise<UpdateWorkloadIdentityCommandOutput>;
  updateWorkloadIdentity(
    args: UpdateWorkloadIdentityCommandInput,
    cb: (err: any, data?: UpdateWorkloadIdentityCommandOutput) => void
  ): void;
  updateWorkloadIdentity(
    args: UpdateWorkloadIdentityCommandInput,
    options: BedrockAgentCoreControlRequestOptions,
    cb: (err: any, data?: UpdateWorkloadIdentityCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentInsightStoresCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentInsightStoresCommandOutput}.
   */
  paginateListAgentInsightStores(
    args?: ListAgentInsightStoresCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentInsightStoresCommandOutput, NonNullable<ListAgentInsightStoresCommandOutput["agentInsightStores"]>[number]>;

  /**
   * @see {@link ListAgentRuntimeEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentRuntimeEndpointsCommandOutput}.
   */
  paginateListAgentRuntimeEndpoints(
    args: ListAgentRuntimeEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentRuntimeEndpointsCommandOutput, NonNullable<ListAgentRuntimeEndpointsCommandOutput["runtimeEndpoints"]>[number]>;

  /**
   * @see {@link ListAgentRuntimesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentRuntimesCommandOutput}.
   */
  paginateListAgentRuntimes(
    args?: ListAgentRuntimesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentRuntimesCommandOutput, NonNullable<ListAgentRuntimesCommandOutput["agentRuntimes"]>[number]>;

  /**
   * @see {@link ListAgentRuntimeVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentRuntimeVersionsCommandOutput}.
   */
  paginateListAgentRuntimeVersions(
    args: ListAgentRuntimeVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentRuntimeVersionsCommandOutput, NonNullable<ListAgentRuntimeVersionsCommandOutput["agentRuntimes"]>[number]>;

  /**
   * @see {@link ListAgentRuntimeVersionsByCapacityProviderCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentRuntimeVersionsByCapacityProviderCommandOutput}.
   */
  paginateListAgentRuntimeVersionsByCapacityProvider(
    args: ListAgentRuntimeVersionsByCapacityProviderCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentRuntimeVersionsByCapacityProviderCommandOutput, NonNullable<ListAgentRuntimeVersionsByCapacityProviderCommandOutput["agentRuntimes"]>[number]>;

  /**
   * @see {@link ListApiKeyCredentialProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApiKeyCredentialProvidersCommandOutput}.
   */
  paginateListApiKeyCredentialProviders(
    args?: ListApiKeyCredentialProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApiKeyCredentialProvidersCommandOutput, NonNullable<ListApiKeyCredentialProvidersCommandOutput["credentialProviders"]>[number]>;

  /**
   * @see {@link ListBrowserProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBrowserProfilesCommandOutput}.
   */
  paginateListBrowserProfiles(
    args?: ListBrowserProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBrowserProfilesCommandOutput, NonNullable<ListBrowserProfilesCommandOutput["profileSummaries"]>[number]>;

  /**
   * @see {@link ListBrowsersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBrowsersCommandOutput}.
   */
  paginateListBrowsers(
    args?: ListBrowsersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBrowsersCommandOutput, NonNullable<ListBrowsersCommandOutput["browserSummaries"]>[number]>;

  /**
   * @see {@link ListCapacityProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCapacityProvidersCommandOutput}.
   */
  paginateListCapacityProviders(
    args?: ListCapacityProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCapacityProvidersCommandOutput, NonNullable<ListCapacityProvidersCommandOutput["capacityProviders"]>[number]>;

  /**
   * @see {@link ListCodeInterpretersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeInterpretersCommandOutput}.
   */
  paginateListCodeInterpreters(
    args?: ListCodeInterpretersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodeInterpretersCommandOutput, NonNullable<ListCodeInterpretersCommandOutput["codeInterpreterSummaries"]>[number]>;

  /**
   * @see {@link ListConfigurationBundlesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConfigurationBundlesCommandOutput}.
   */
  paginateListConfigurationBundles(
    args?: ListConfigurationBundlesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConfigurationBundlesCommandOutput, NonNullable<ListConfigurationBundlesCommandOutput["bundles"]>[number]>;

  /**
   * @see {@link ListConfigurationBundleVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConfigurationBundleVersionsCommandOutput}.
   */
  paginateListConfigurationBundleVersions(
    args: ListConfigurationBundleVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConfigurationBundleVersionsCommandOutput, NonNullable<ListConfigurationBundleVersionsCommandOutput["versions"]>[number]>;

  /**
   * @see {@link ListConsentPortalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConsentPortalsCommandOutput}.
   */
  paginateListConsentPortals(
    args?: ListConsentPortalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConsentPortalsCommandOutput, NonNullable<ListConsentPortalsCommandOutput["consentPortals"]>[number]>;

  /**
   * @see {@link ListDatasetExamplesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetExamplesCommandOutput}.
   */
  paginateListDatasetExamples(
    args: ListDatasetExamplesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetExamplesCommandOutput, NonNullable<ListDatasetExamplesCommandOutput["examples"]>[number]>;

  /**
   * @see {@link ListDatasetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetsCommandOutput}.
   */
  paginateListDatasets(
    args?: ListDatasetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["datasets"]>[number]>;

  /**
   * @see {@link ListDatasetVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasetVersionsCommandOutput}.
   */
  paginateListDatasetVersions(
    args: ListDatasetVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatasetVersionsCommandOutput, NonNullable<ListDatasetVersionsCommandOutput["versions"]>[number]>;

  /**
   * @see {@link ListEvaluatorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEvaluatorsCommandOutput}.
   */
  paginateListEvaluators(
    args?: ListEvaluatorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEvaluatorsCommandOutput, NonNullable<ListEvaluatorsCommandOutput["evaluators"]>[number]>;

  /**
   * @see {@link ListGatewayRateLimitsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewayRateLimitsCommandOutput}.
   */
  paginateListGatewayRateLimits(
    args: ListGatewayRateLimitsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewayRateLimitsCommandOutput, NonNullable<ListGatewayRateLimitsCommandOutput["rateLimits"]>[number]>;

  /**
   * @see {@link ListGatewayRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewayRulesCommandOutput}.
   */
  paginateListGatewayRules(
    args: ListGatewayRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewayRulesCommandOutput, NonNullable<ListGatewayRulesCommandOutput["gatewayRules"]>[number]>;

  /**
   * @see {@link ListGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewaysCommandOutput}.
   */
  paginateListGateways(
    args?: ListGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListGatewayTargetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewayTargetsCommandOutput}.
   */
  paginateListGatewayTargets(
    args: ListGatewayTargetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewayTargetsCommandOutput, NonNullable<ListGatewayTargetsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListHarnessEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHarnessEndpointsCommandOutput}.
   */
  paginateListHarnessEndpoints(
    args: ListHarnessEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHarnessEndpointsCommandOutput, NonNullable<ListHarnessEndpointsCommandOutput["endpoints"]>[number]>;

  /**
   * @see {@link ListHarnessesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHarnessesCommandOutput}.
   */
  paginateListHarnesses(
    args?: ListHarnessesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHarnessesCommandOutput, NonNullable<ListHarnessesCommandOutput["harnesses"]>[number]>;

  /**
   * @see {@link ListHarnessVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHarnessVersionsCommandOutput}.
   */
  paginateListHarnessVersions(
    args: ListHarnessVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHarnessVersionsCommandOutput, NonNullable<ListHarnessVersionsCommandOutput["harnessVersions"]>[number]>;

  /**
   * @see {@link ListMemoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMemoriesCommandOutput}.
   */
  paginateListMemories(
    args?: ListMemoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMemoriesCommandOutput, NonNullable<ListMemoriesCommandOutput["memories"]>[number]>;

  /**
   * @see {@link ListOauth2CredentialProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOauth2CredentialProvidersCommandOutput}.
   */
  paginateListOauth2CredentialProviders(
    args?: ListOauth2CredentialProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOauth2CredentialProvidersCommandOutput, NonNullable<ListOauth2CredentialProvidersCommandOutput["credentialProviders"]>[number]>;

  /**
   * @see {@link ListOnlineEvaluationConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOnlineEvaluationConfigsCommandOutput}.
   */
  paginateListOnlineEvaluationConfigs(
    args?: ListOnlineEvaluationConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOnlineEvaluationConfigsCommandOutput, NonNullable<ListOnlineEvaluationConfigsCommandOutput["onlineEvaluationConfigs"]>[number]>;

  /**
   * @see {@link ListPaymentConnectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPaymentConnectorsCommandOutput}.
   */
  paginateListPaymentConnectors(
    args: ListPaymentConnectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPaymentConnectorsCommandOutput, NonNullable<ListPaymentConnectorsCommandOutput["paymentConnectors"]>[number]>;

  /**
   * @see {@link ListPaymentCredentialProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPaymentCredentialProvidersCommandOutput}.
   */
  paginateListPaymentCredentialProviders(
    args?: ListPaymentCredentialProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPaymentCredentialProvidersCommandOutput, NonNullable<ListPaymentCredentialProvidersCommandOutput["credentialProviders"]>[number]>;

  /**
   * @see {@link ListPaymentManagersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPaymentManagersCommandOutput}.
   */
  paginateListPaymentManagers(
    args?: ListPaymentManagersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPaymentManagersCommandOutput, NonNullable<ListPaymentManagersCommandOutput["paymentManagers"]>[number]>;

  /**
   * @see {@link ListPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesCommandOutput}.
   */
  paginateListPolicies(
    args: ListPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["policies"]>[number]>;

  /**
   * @see {@link ListPolicyEnginesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyEnginesCommandOutput}.
   */
  paginateListPolicyEngines(
    args?: ListPolicyEnginesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyEnginesCommandOutput, NonNullable<ListPolicyEnginesCommandOutput["policyEngines"]>[number]>;

  /**
   * @see {@link ListPolicyEngineSummariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyEngineSummariesCommandOutput}.
   */
  paginateListPolicyEngineSummaries(
    args?: ListPolicyEngineSummariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyEngineSummariesCommandOutput, NonNullable<ListPolicyEngineSummariesCommandOutput["policyEngines"]>[number]>;

  /**
   * @see {@link ListPolicyGenerationAssetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyGenerationAssetsCommandOutput}.
   */
  paginateListPolicyGenerationAssets(
    args: ListPolicyGenerationAssetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyGenerationAssetsCommandOutput, NonNullable<ListPolicyGenerationAssetsCommandOutput["policyGenerationAssets"]>[number]>;

  /**
   * @see {@link ListPolicyGenerationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyGenerationsCommandOutput}.
   */
  paginateListPolicyGenerations(
    args: ListPolicyGenerationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyGenerationsCommandOutput, NonNullable<ListPolicyGenerationsCommandOutput["policyGenerations"]>[number]>;

  /**
   * @see {@link ListPolicyGenerationSummariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyGenerationSummariesCommandOutput}.
   */
  paginateListPolicyGenerationSummaries(
    args: ListPolicyGenerationSummariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyGenerationSummariesCommandOutput, NonNullable<ListPolicyGenerationSummariesCommandOutput["policyGenerations"]>[number]>;

  /**
   * @see {@link ListPolicySummariesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicySummariesCommandOutput}.
   */
  paginateListPolicySummaries(
    args: ListPolicySummariesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicySummariesCommandOutput, NonNullable<ListPolicySummariesCommandOutput["policies"]>[number]>;

  /**
   * @see {@link ListRegistriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRegistriesCommandOutput}.
   */
  paginateListRegistries(
    args?: ListRegistriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRegistriesCommandOutput, NonNullable<ListRegistriesCommandOutput["registries"]>[number]>;

  /**
   * @see {@link ListRegistryRecordsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRegistryRecordsCommandOutput}.
   */
  paginateListRegistryRecords(
    args: ListRegistryRecordsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRegistryRecordsCommandOutput, NonNullable<ListRegistryRecordsCommandOutput["registryRecords"]>[number]>;

  /**
   * @see {@link ListWorkloadIdentitiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkloadIdentitiesCommandOutput}.
   */
  paginateListWorkloadIdentities(
    args?: ListWorkloadIdentitiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkloadIdentitiesCommandOutput, NonNullable<ListWorkloadIdentitiesCommandOutput["workloadIdentities"]>[number]>;

  /**
   * @see {@link GetMemoryCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilMemoryCreated(
    args: GetMemoryCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<BedrockAgentCoreControl>, "client">
  ): Promise<WaiterResult<GetMemoryCommandOutput>>;

  /**
   * @see {@link GetPolicyCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPolicyActive(
    args: GetPolicyCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<BedrockAgentCoreControl>, "client">
  ): Promise<WaiterResult<GetPolicyCommandOutput>>;

  /**
   * @see {@link GetPolicyCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPolicyDeleted(
    args: GetPolicyCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<BedrockAgentCoreControl>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link GetPolicyEngineCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPolicyEngineActive(
    args: GetPolicyEngineCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<BedrockAgentCoreControl>, "client">
  ): Promise<WaiterResult<GetPolicyEngineCommandOutput>>;

  /**
   * @see {@link GetPolicyEngineCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPolicyEngineDeleted(
    args: GetPolicyEngineCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<BedrockAgentCoreControl>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link GetPolicyGenerationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPolicyGenerationCompleted(
    args: GetPolicyGenerationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<BedrockAgentCoreControl>, "client">
  ): Promise<WaiterResult<GetPolicyGenerationCommandOutput>>;
}

/**
 * Welcome to the Amazon Bedrock AgentCore Control plane API reference. Control plane actions configure, create, modify, and monitor
 * Amazon Web Services resources.
 *
 * @public
 */
export class BedrockAgentCoreControl extends BedrockAgentCoreControlClient implements BedrockAgentCoreControl {}
createAggregatedClient(commands, BedrockAgentCoreControl, { paginators, waiters });
