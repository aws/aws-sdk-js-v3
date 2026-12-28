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
  defaultWorkSpacesHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptAccountLinkInvitationCommandInput,
  AcceptAccountLinkInvitationCommandOutput,
} from "./commands/AcceptAccountLinkInvitationCommand";
import type {
  AssociateAccountModelsCommandInput,
  AssociateAccountModelsCommandOutput,
} from "./commands/AssociateAccountModelsCommand";
import type {
  AssociateAgentEnforcedPolicyCommandInput,
  AssociateAgentEnforcedPolicyCommandOutput,
} from "./commands/AssociateAgentEnforcedPolicyCommand";
import type {
  AssociateConnectionAliasCommandInput,
  AssociateConnectionAliasCommandOutput,
} from "./commands/AssociateConnectionAliasCommand";
import type {
  AssociateIpGroupsCommandInput,
  AssociateIpGroupsCommandOutput,
} from "./commands/AssociateIpGroupsCommand";
import type {
  AssociateWorkspaceAgenticConnectorsCommandInput,
  AssociateWorkspaceAgenticConnectorsCommandOutput,
} from "./commands/AssociateWorkspaceAgenticConnectorsCommand";
import type {
  AssociateWorkspaceAgenticContextsCommandInput,
  AssociateWorkspaceAgenticContextsCommandOutput,
} from "./commands/AssociateWorkspaceAgenticContextsCommand";
import type {
  AssociateWorkspaceApplicationCommandInput,
  AssociateWorkspaceApplicationCommandOutput,
} from "./commands/AssociateWorkspaceApplicationCommand";
import type {
  AssociateWorkspaceEnforcedPolicyCommandInput,
  AssociateWorkspaceEnforcedPolicyCommandOutput,
} from "./commands/AssociateWorkspaceEnforcedPolicyCommand";
import type {
  AssociateWorkspaceModelsCommandInput,
  AssociateWorkspaceModelsCommandOutput,
} from "./commands/AssociateWorkspaceModelsCommand";
import type { AuthorizeIpRulesCommandInput, AuthorizeIpRulesCommandOutput } from "./commands/AuthorizeIpRulesCommand";
import type {
  BatchGetAgentEnforcedPolicyCommandInput,
  BatchGetAgentEnforcedPolicyCommandOutput,
} from "./commands/BatchGetAgentEnforcedPolicyCommand";
import type {
  BatchGetAgenticConnectorCommandInput,
  BatchGetAgenticConnectorCommandOutput,
} from "./commands/BatchGetAgenticConnectorCommand";
import type {
  BatchGetAgenticContextMetadataCommandInput,
  BatchGetAgenticContextMetadataCommandOutput,
} from "./commands/BatchGetAgenticContextMetadataCommand";
import type {
  BatchGetAgenticPersonaConfigurationCommandInput,
  BatchGetAgenticPersonaConfigurationCommandOutput,
} from "./commands/BatchGetAgenticPersonaConfigurationCommand";
import type {
  BatchGetAgentRuntimeCommandInput,
  BatchGetAgentRuntimeCommandOutput,
} from "./commands/BatchGetAgentRuntimeCommand";
import type { BatchGetModelCommandInput, BatchGetModelCommandOutput } from "./commands/BatchGetModelCommand";
import type {
  BatchGetWorkspaceEnforcedPolicyCommandInput,
  BatchGetWorkspaceEnforcedPolicyCommandOutput,
} from "./commands/BatchGetWorkspaceEnforcedPolicyCommand";
import type {
  CopyWorkspaceImageCommandInput,
  CopyWorkspaceImageCommandOutput,
} from "./commands/CopyWorkspaceImageCommand";
import type {
  CreateAccountLinkInvitationCommandInput,
  CreateAccountLinkInvitationCommandOutput,
} from "./commands/CreateAccountLinkInvitationCommand";
import type {
  CreateAgentEnforcedPolicyCommandInput,
  CreateAgentEnforcedPolicyCommandOutput,
} from "./commands/CreateAgentEnforcedPolicyCommand";
import type {
  CreateAgenticContextCommandInput,
  CreateAgenticContextCommandOutput,
} from "./commands/CreateAgenticContextCommand";
import type {
  CreateAgenticPersonaConfigurationCommandInput,
  CreateAgenticPersonaConfigurationCommandOutput,
} from "./commands/CreateAgenticPersonaConfigurationCommand";
import type {
  CreateConnectClientAddInCommandInput,
  CreateConnectClientAddInCommandOutput,
} from "./commands/CreateConnectClientAddInCommand";
import type {
  CreateConnectionAliasCommandInput,
  CreateConnectionAliasCommandOutput,
} from "./commands/CreateConnectionAliasCommand";
import type { CreateIpGroupCommandInput, CreateIpGroupCommandOutput } from "./commands/CreateIpGroupCommand";
import type {
  CreateStandbyWorkspacesCommandInput,
  CreateStandbyWorkspacesCommandOutput,
} from "./commands/CreateStandbyWorkspacesCommand";
import type { CreateTagsCommandInput, CreateTagsCommandOutput } from "./commands/CreateTagsCommand";
import type {
  CreateUpdatedWorkspaceImageCommandInput,
  CreateUpdatedWorkspaceImageCommandOutput,
} from "./commands/CreateUpdatedWorkspaceImageCommand";
import type {
  CreateWorkspaceBundleCommandInput,
  CreateWorkspaceBundleCommandOutput,
} from "./commands/CreateWorkspaceBundleCommand";
import type {
  CreateWorkspaceEnforcedPolicyCommandInput,
  CreateWorkspaceEnforcedPolicyCommandOutput,
} from "./commands/CreateWorkspaceEnforcedPolicyCommand";
import type {
  CreateWorkspaceImageCommandInput,
  CreateWorkspaceImageCommandOutput,
} from "./commands/CreateWorkspaceImageCommand";
import type { CreateWorkspacesCommandInput, CreateWorkspacesCommandOutput } from "./commands/CreateWorkspacesCommand";
import type {
  CreateWorkspacesPoolCommandInput,
  CreateWorkspacesPoolCommandOutput,
} from "./commands/CreateWorkspacesPoolCommand";
import type {
  DeleteAccountLinkInvitationCommandInput,
  DeleteAccountLinkInvitationCommandOutput,
} from "./commands/DeleteAccountLinkInvitationCommand";
import type {
  DeleteAgentEnforcedPolicyCommandInput,
  DeleteAgentEnforcedPolicyCommandOutput,
} from "./commands/DeleteAgentEnforcedPolicyCommand";
import type {
  DeleteAgenticContextCommandInput,
  DeleteAgenticContextCommandOutput,
} from "./commands/DeleteAgenticContextCommand";
import type {
  DeleteAgenticPersonaConfigurationCommandInput,
  DeleteAgenticPersonaConfigurationCommandOutput,
} from "./commands/DeleteAgenticPersonaConfigurationCommand";
import type {
  DeleteClientBrandingCommandInput,
  DeleteClientBrandingCommandOutput,
} from "./commands/DeleteClientBrandingCommand";
import type {
  DeleteConnectClientAddInCommandInput,
  DeleteConnectClientAddInCommandOutput,
} from "./commands/DeleteConnectClientAddInCommand";
import type {
  DeleteConnectionAliasCommandInput,
  DeleteConnectionAliasCommandOutput,
} from "./commands/DeleteConnectionAliasCommand";
import type { DeleteIpGroupCommandInput, DeleteIpGroupCommandOutput } from "./commands/DeleteIpGroupCommand";
import type { DeleteTagsCommandInput, DeleteTagsCommandOutput } from "./commands/DeleteTagsCommand";
import type {
  DeleteWorkspaceBundleCommandInput,
  DeleteWorkspaceBundleCommandOutput,
} from "./commands/DeleteWorkspaceBundleCommand";
import type {
  DeleteWorkspaceEnforcedPolicyCommandInput,
  DeleteWorkspaceEnforcedPolicyCommandOutput,
} from "./commands/DeleteWorkspaceEnforcedPolicyCommand";
import type {
  DeleteWorkspaceImageCommandInput,
  DeleteWorkspaceImageCommandOutput,
} from "./commands/DeleteWorkspaceImageCommand";
import type {
  DeployWorkspaceApplicationsCommandInput,
  DeployWorkspaceApplicationsCommandOutput,
} from "./commands/DeployWorkspaceApplicationsCommand";
import type {
  DeregisterWorkspaceDirectoryCommandInput,
  DeregisterWorkspaceDirectoryCommandOutput,
} from "./commands/DeregisterWorkspaceDirectoryCommand";
import type { DescribeAccountCommandInput, DescribeAccountCommandOutput } from "./commands/DescribeAccountCommand";
import type {
  DescribeAccountModificationsCommandInput,
  DescribeAccountModificationsCommandOutput,
} from "./commands/DescribeAccountModificationsCommand";
import type {
  DescribeApplicationAssociationsCommandInput,
  DescribeApplicationAssociationsCommandOutput,
} from "./commands/DescribeApplicationAssociationsCommand";
import type {
  DescribeApplicationsCommandInput,
  DescribeApplicationsCommandOutput,
} from "./commands/DescribeApplicationsCommand";
import type {
  DescribeBundleAssociationsCommandInput,
  DescribeBundleAssociationsCommandOutput,
} from "./commands/DescribeBundleAssociationsCommand";
import type {
  DescribeClientBrandingCommandInput,
  DescribeClientBrandingCommandOutput,
} from "./commands/DescribeClientBrandingCommand";
import type {
  DescribeClientPropertiesCommandInput,
  DescribeClientPropertiesCommandOutput,
} from "./commands/DescribeClientPropertiesCommand";
import type {
  DescribeConnectClientAddInsCommandInput,
  DescribeConnectClientAddInsCommandOutput,
} from "./commands/DescribeConnectClientAddInsCommand";
import type {
  DescribeConnectionAliasesCommandInput,
  DescribeConnectionAliasesCommandOutput,
} from "./commands/DescribeConnectionAliasesCommand";
import type {
  DescribeConnectionAliasPermissionsCommandInput,
  DescribeConnectionAliasPermissionsCommandOutput,
} from "./commands/DescribeConnectionAliasPermissionsCommand";
import type {
  DescribeCustomWorkspaceImageImportCommandInput,
  DescribeCustomWorkspaceImageImportCommandOutput,
} from "./commands/DescribeCustomWorkspaceImageImportCommand";
import type {
  DescribeImageAssociationsCommandInput,
  DescribeImageAssociationsCommandOutput,
} from "./commands/DescribeImageAssociationsCommand";
import type { DescribeIpGroupsCommandInput, DescribeIpGroupsCommandOutput } from "./commands/DescribeIpGroupsCommand";
import type { DescribeTagsCommandInput, DescribeTagsCommandOutput } from "./commands/DescribeTagsCommand";
import type {
  DescribeWorkspaceAssociationsCommandInput,
  DescribeWorkspaceAssociationsCommandOutput,
} from "./commands/DescribeWorkspaceAssociationsCommand";
import type {
  DescribeWorkspaceBundlesCommandInput,
  DescribeWorkspaceBundlesCommandOutput,
} from "./commands/DescribeWorkspaceBundlesCommand";
import type {
  DescribeWorkspaceDirectoriesCommandInput,
  DescribeWorkspaceDirectoriesCommandOutput,
} from "./commands/DescribeWorkspaceDirectoriesCommand";
import type {
  DescribeWorkspaceImagePermissionsCommandInput,
  DescribeWorkspaceImagePermissionsCommandOutput,
} from "./commands/DescribeWorkspaceImagePermissionsCommand";
import type {
  DescribeWorkspaceImagesCommandInput,
  DescribeWorkspaceImagesCommandOutput,
} from "./commands/DescribeWorkspaceImagesCommand";
import type {
  DescribeWorkspacesCommandInput,
  DescribeWorkspacesCommandOutput,
} from "./commands/DescribeWorkspacesCommand";
import type {
  DescribeWorkspacesConnectionStatusCommandInput,
  DescribeWorkspacesConnectionStatusCommandOutput,
} from "./commands/DescribeWorkspacesConnectionStatusCommand";
import type {
  DescribeWorkspaceSnapshotsCommandInput,
  DescribeWorkspaceSnapshotsCommandOutput,
} from "./commands/DescribeWorkspaceSnapshotsCommand";
import type {
  DescribeWorkspacesPoolsCommandInput,
  DescribeWorkspacesPoolsCommandOutput,
} from "./commands/DescribeWorkspacesPoolsCommand";
import type {
  DescribeWorkspacesPoolSessionsCommandInput,
  DescribeWorkspacesPoolSessionsCommandOutput,
} from "./commands/DescribeWorkspacesPoolSessionsCommand";
import type {
  DisassociateAccountModelsCommandInput,
  DisassociateAccountModelsCommandOutput,
} from "./commands/DisassociateAccountModelsCommand";
import type {
  DisassociateConnectionAliasCommandInput,
  DisassociateConnectionAliasCommandOutput,
} from "./commands/DisassociateConnectionAliasCommand";
import type {
  DisassociateIpGroupsCommandInput,
  DisassociateIpGroupsCommandOutput,
} from "./commands/DisassociateIpGroupsCommand";
import type {
  DisassociateWorkspaceAgenticConnectorsCommandInput,
  DisassociateWorkspaceAgenticConnectorsCommandOutput,
} from "./commands/DisassociateWorkspaceAgenticConnectorsCommand";
import type {
  DisassociateWorkspaceAgenticContextsCommandInput,
  DisassociateWorkspaceAgenticContextsCommandOutput,
} from "./commands/DisassociateWorkspaceAgenticContextsCommand";
import type {
  DisassociateWorkspaceApplicationCommandInput,
  DisassociateWorkspaceApplicationCommandOutput,
} from "./commands/DisassociateWorkspaceApplicationCommand";
import type {
  DisassociateWorkspaceModelsCommandInput,
  DisassociateWorkspaceModelsCommandOutput,
} from "./commands/DisassociateWorkspaceModelsCommand";
import type { GetAccountLinkCommandInput, GetAccountLinkCommandOutput } from "./commands/GetAccountLinkCommand";
import type {
  GetAgenticAccountSetupCommandInput,
  GetAgenticAccountSetupCommandOutput,
} from "./commands/GetAgenticAccountSetupCommand";
import type {
  GetAgenticContextCommandInput,
  GetAgenticContextCommandOutput,
} from "./commands/GetAgenticContextCommand";
import type {
  GetAgenticWorkspaceConfigurationCommandInput,
  GetAgenticWorkspaceConfigurationCommandOutput,
} from "./commands/GetAgenticWorkspaceConfigurationCommand";
import type {
  ImportClientBrandingCommandInput,
  ImportClientBrandingCommandOutput,
} from "./commands/ImportClientBrandingCommand";
import type {
  ImportCustomWorkspaceImageCommandInput,
  ImportCustomWorkspaceImageCommandOutput,
} from "./commands/ImportCustomWorkspaceImageCommand";
import type {
  ImportWorkspaceImageCommandInput,
  ImportWorkspaceImageCommandOutput,
} from "./commands/ImportWorkspaceImageCommand";
import type { ListAccountLinksCommandInput, ListAccountLinksCommandOutput } from "./commands/ListAccountLinksCommand";
import type {
  ListAccountModelsCommandInput,
  ListAccountModelsCommandOutput,
} from "./commands/ListAccountModelsCommand";
import type {
  ListAgentEnforcedPoliciesCommandInput,
  ListAgentEnforcedPoliciesCommandOutput,
} from "./commands/ListAgentEnforcedPoliciesCommand";
import type {
  ListAgenticConnectorsCommandInput,
  ListAgenticConnectorsCommandOutput,
} from "./commands/ListAgenticConnectorsCommand";
import type {
  ListAgenticContextsCommandInput,
  ListAgenticContextsCommandOutput,
} from "./commands/ListAgenticContextsCommand";
import type {
  ListAgenticPersonaConfigurationsCommandInput,
  ListAgenticPersonaConfigurationsCommandOutput,
} from "./commands/ListAgenticPersonaConfigurationsCommand";
import type {
  ListAvailableManagementCidrRangesCommandInput,
  ListAvailableManagementCidrRangesCommandOutput,
} from "./commands/ListAvailableManagementCidrRangesCommand";
import type {
  ListSupportedModelsCommandInput,
  ListSupportedModelsCommandOutput,
} from "./commands/ListSupportedModelsCommand";
import type {
  ListWorkspaceEnforcedPoliciesCommandInput,
  ListWorkspaceEnforcedPoliciesCommandOutput,
} from "./commands/ListWorkspaceEnforcedPoliciesCommand";
import type { MigrateWorkspaceCommandInput, MigrateWorkspaceCommandOutput } from "./commands/MigrateWorkspaceCommand";
import type { ModifyAccountCommandInput, ModifyAccountCommandOutput } from "./commands/ModifyAccountCommand";
import type {
  ModifyCertificateBasedAuthPropertiesCommandInput,
  ModifyCertificateBasedAuthPropertiesCommandOutput,
} from "./commands/ModifyCertificateBasedAuthPropertiesCommand";
import type {
  ModifyClientPropertiesCommandInput,
  ModifyClientPropertiesCommandOutput,
} from "./commands/ModifyClientPropertiesCommand";
import type {
  ModifyEndpointEncryptionModeCommandInput,
  ModifyEndpointEncryptionModeCommandOutput,
} from "./commands/ModifyEndpointEncryptionModeCommand";
import type {
  ModifySamlPropertiesCommandInput,
  ModifySamlPropertiesCommandOutput,
} from "./commands/ModifySamlPropertiesCommand";
import type {
  ModifySelfservicePermissionsCommandInput,
  ModifySelfservicePermissionsCommandOutput,
} from "./commands/ModifySelfservicePermissionsCommand";
import type {
  ModifyStreamingPropertiesCommandInput,
  ModifyStreamingPropertiesCommandOutput,
} from "./commands/ModifyStreamingPropertiesCommand";
import type {
  ModifyWorkspaceAccessPropertiesCommandInput,
  ModifyWorkspaceAccessPropertiesCommandOutput,
} from "./commands/ModifyWorkspaceAccessPropertiesCommand";
import type {
  ModifyWorkspaceCreationPropertiesCommandInput,
  ModifyWorkspaceCreationPropertiesCommandOutput,
} from "./commands/ModifyWorkspaceCreationPropertiesCommand";
import type {
  ModifyWorkspaceIamPropertiesCommandInput,
  ModifyWorkspaceIamPropertiesCommandOutput,
} from "./commands/ModifyWorkspaceIamPropertiesCommand";
import type {
  ModifyWorkspacePropertiesCommandInput,
  ModifyWorkspacePropertiesCommandOutput,
} from "./commands/ModifyWorkspacePropertiesCommand";
import type {
  ModifyWorkspaceStateCommandInput,
  ModifyWorkspaceStateCommandOutput,
} from "./commands/ModifyWorkspaceStateCommand";
import type { RebootWorkspacesCommandInput, RebootWorkspacesCommandOutput } from "./commands/RebootWorkspacesCommand";
import type {
  RebuildWorkspacesCommandInput,
  RebuildWorkspacesCommandOutput,
} from "./commands/RebuildWorkspacesCommand";
import type {
  RegisterWorkspaceDirectoryCommandInput,
  RegisterWorkspaceDirectoryCommandOutput,
} from "./commands/RegisterWorkspaceDirectoryCommand";
import type {
  RejectAccountLinkInvitationCommandInput,
  RejectAccountLinkInvitationCommandOutput,
} from "./commands/RejectAccountLinkInvitationCommand";
import type { RestoreWorkspaceCommandInput, RestoreWorkspaceCommandOutput } from "./commands/RestoreWorkspaceCommand";
import type { RevokeIpRulesCommandInput, RevokeIpRulesCommandOutput } from "./commands/RevokeIpRulesCommand";
import type {
  StartAgenticAccountSetupCommandInput,
  StartAgenticAccountSetupCommandOutput,
} from "./commands/StartAgenticAccountSetupCommand";
import type { StartWorkspacesCommandInput, StartWorkspacesCommandOutput } from "./commands/StartWorkspacesCommand";
import type {
  StartWorkspacesPoolCommandInput,
  StartWorkspacesPoolCommandOutput,
} from "./commands/StartWorkspacesPoolCommand";
import type { StopWorkspacesCommandInput, StopWorkspacesCommandOutput } from "./commands/StopWorkspacesCommand";
import type {
  StopWorkspacesPoolCommandInput,
  StopWorkspacesPoolCommandOutput,
} from "./commands/StopWorkspacesPoolCommand";
import type {
  TerminateWorkspacesCommandInput,
  TerminateWorkspacesCommandOutput,
} from "./commands/TerminateWorkspacesCommand";
import type {
  TerminateWorkspacesPoolCommandInput,
  TerminateWorkspacesPoolCommandOutput,
} from "./commands/TerminateWorkspacesPoolCommand";
import type {
  TerminateWorkspacesPoolSessionCommandInput,
  TerminateWorkspacesPoolSessionCommandOutput,
} from "./commands/TerminateWorkspacesPoolSessionCommand";
import type {
  UpdateAgenticConnectorActivationStatusCommandInput,
  UpdateAgenticConnectorActivationStatusCommandOutput,
} from "./commands/UpdateAgenticConnectorActivationStatusCommand";
import type {
  UpdateConnectClientAddInCommandInput,
  UpdateConnectClientAddInCommandOutput,
} from "./commands/UpdateConnectClientAddInCommand";
import type {
  UpdateConnectionAliasPermissionCommandInput,
  UpdateConnectionAliasPermissionCommandOutput,
} from "./commands/UpdateConnectionAliasPermissionCommand";
import type {
  UpdateRulesOfIpGroupCommandInput,
  UpdateRulesOfIpGroupCommandOutput,
} from "./commands/UpdateRulesOfIpGroupCommand";
import type {
  UpdateWorkspaceBundleCommandInput,
  UpdateWorkspaceBundleCommandOutput,
} from "./commands/UpdateWorkspaceBundleCommand";
import type {
  UpdateWorkspaceImagePermissionCommandInput,
  UpdateWorkspaceImagePermissionCommandOutput,
} from "./commands/UpdateWorkspaceImagePermissionCommand";
import type {
  UpdateWorkspacesPoolCommandInput,
  UpdateWorkspacesPoolCommandOutput,
} from "./commands/UpdateWorkspacesPoolCommand";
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
  | AcceptAccountLinkInvitationCommandInput
  | AssociateAccountModelsCommandInput
  | AssociateAgentEnforcedPolicyCommandInput
  | AssociateConnectionAliasCommandInput
  | AssociateIpGroupsCommandInput
  | AssociateWorkspaceAgenticConnectorsCommandInput
  | AssociateWorkspaceAgenticContextsCommandInput
  | AssociateWorkspaceApplicationCommandInput
  | AssociateWorkspaceEnforcedPolicyCommandInput
  | AssociateWorkspaceModelsCommandInput
  | AuthorizeIpRulesCommandInput
  | BatchGetAgentEnforcedPolicyCommandInput
  | BatchGetAgentRuntimeCommandInput
  | BatchGetAgenticConnectorCommandInput
  | BatchGetAgenticContextMetadataCommandInput
  | BatchGetAgenticPersonaConfigurationCommandInput
  | BatchGetModelCommandInput
  | BatchGetWorkspaceEnforcedPolicyCommandInput
  | CopyWorkspaceImageCommandInput
  | CreateAccountLinkInvitationCommandInput
  | CreateAgentEnforcedPolicyCommandInput
  | CreateAgenticContextCommandInput
  | CreateAgenticPersonaConfigurationCommandInput
  | CreateConnectClientAddInCommandInput
  | CreateConnectionAliasCommandInput
  | CreateIpGroupCommandInput
  | CreateStandbyWorkspacesCommandInput
  | CreateTagsCommandInput
  | CreateUpdatedWorkspaceImageCommandInput
  | CreateWorkspaceBundleCommandInput
  | CreateWorkspaceEnforcedPolicyCommandInput
  | CreateWorkspaceImageCommandInput
  | CreateWorkspacesCommandInput
  | CreateWorkspacesPoolCommandInput
  | DeleteAccountLinkInvitationCommandInput
  | DeleteAgentEnforcedPolicyCommandInput
  | DeleteAgenticContextCommandInput
  | DeleteAgenticPersonaConfigurationCommandInput
  | DeleteClientBrandingCommandInput
  | DeleteConnectClientAddInCommandInput
  | DeleteConnectionAliasCommandInput
  | DeleteIpGroupCommandInput
  | DeleteTagsCommandInput
  | DeleteWorkspaceBundleCommandInput
  | DeleteWorkspaceEnforcedPolicyCommandInput
  | DeleteWorkspaceImageCommandInput
  | DeployWorkspaceApplicationsCommandInput
  | DeregisterWorkspaceDirectoryCommandInput
  | DescribeAccountCommandInput
  | DescribeAccountModificationsCommandInput
  | DescribeApplicationAssociationsCommandInput
  | DescribeApplicationsCommandInput
  | DescribeBundleAssociationsCommandInput
  | DescribeClientBrandingCommandInput
  | DescribeClientPropertiesCommandInput
  | DescribeConnectClientAddInsCommandInput
  | DescribeConnectionAliasPermissionsCommandInput
  | DescribeConnectionAliasesCommandInput
  | DescribeCustomWorkspaceImageImportCommandInput
  | DescribeImageAssociationsCommandInput
  | DescribeIpGroupsCommandInput
  | DescribeTagsCommandInput
  | DescribeWorkspaceAssociationsCommandInput
  | DescribeWorkspaceBundlesCommandInput
  | DescribeWorkspaceDirectoriesCommandInput
  | DescribeWorkspaceImagePermissionsCommandInput
  | DescribeWorkspaceImagesCommandInput
  | DescribeWorkspaceSnapshotsCommandInput
  | DescribeWorkspacesCommandInput
  | DescribeWorkspacesConnectionStatusCommandInput
  | DescribeWorkspacesPoolSessionsCommandInput
  | DescribeWorkspacesPoolsCommandInput
  | DisassociateAccountModelsCommandInput
  | DisassociateConnectionAliasCommandInput
  | DisassociateIpGroupsCommandInput
  | DisassociateWorkspaceAgenticConnectorsCommandInput
  | DisassociateWorkspaceAgenticContextsCommandInput
  | DisassociateWorkspaceApplicationCommandInput
  | DisassociateWorkspaceModelsCommandInput
  | GetAccountLinkCommandInput
  | GetAgenticAccountSetupCommandInput
  | GetAgenticContextCommandInput
  | GetAgenticWorkspaceConfigurationCommandInput
  | ImportClientBrandingCommandInput
  | ImportCustomWorkspaceImageCommandInput
  | ImportWorkspaceImageCommandInput
  | ListAccountLinksCommandInput
  | ListAccountModelsCommandInput
  | ListAgentEnforcedPoliciesCommandInput
  | ListAgenticConnectorsCommandInput
  | ListAgenticContextsCommandInput
  | ListAgenticPersonaConfigurationsCommandInput
  | ListAvailableManagementCidrRangesCommandInput
  | ListSupportedModelsCommandInput
  | ListWorkspaceEnforcedPoliciesCommandInput
  | MigrateWorkspaceCommandInput
  | ModifyAccountCommandInput
  | ModifyCertificateBasedAuthPropertiesCommandInput
  | ModifyClientPropertiesCommandInput
  | ModifyEndpointEncryptionModeCommandInput
  | ModifySamlPropertiesCommandInput
  | ModifySelfservicePermissionsCommandInput
  | ModifyStreamingPropertiesCommandInput
  | ModifyWorkspaceAccessPropertiesCommandInput
  | ModifyWorkspaceCreationPropertiesCommandInput
  | ModifyWorkspaceIamPropertiesCommandInput
  | ModifyWorkspacePropertiesCommandInput
  | ModifyWorkspaceStateCommandInput
  | RebootWorkspacesCommandInput
  | RebuildWorkspacesCommandInput
  | RegisterWorkspaceDirectoryCommandInput
  | RejectAccountLinkInvitationCommandInput
  | RestoreWorkspaceCommandInput
  | RevokeIpRulesCommandInput
  | StartAgenticAccountSetupCommandInput
  | StartWorkspacesCommandInput
  | StartWorkspacesPoolCommandInput
  | StopWorkspacesCommandInput
  | StopWorkspacesPoolCommandInput
  | TerminateWorkspacesCommandInput
  | TerminateWorkspacesPoolCommandInput
  | TerminateWorkspacesPoolSessionCommandInput
  | UpdateAgenticConnectorActivationStatusCommandInput
  | UpdateConnectClientAddInCommandInput
  | UpdateConnectionAliasPermissionCommandInput
  | UpdateRulesOfIpGroupCommandInput
  | UpdateWorkspaceBundleCommandInput
  | UpdateWorkspaceImagePermissionCommandInput
  | UpdateWorkspacesPoolCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptAccountLinkInvitationCommandOutput
  | AssociateAccountModelsCommandOutput
  | AssociateAgentEnforcedPolicyCommandOutput
  | AssociateConnectionAliasCommandOutput
  | AssociateIpGroupsCommandOutput
  | AssociateWorkspaceAgenticConnectorsCommandOutput
  | AssociateWorkspaceAgenticContextsCommandOutput
  | AssociateWorkspaceApplicationCommandOutput
  | AssociateWorkspaceEnforcedPolicyCommandOutput
  | AssociateWorkspaceModelsCommandOutput
  | AuthorizeIpRulesCommandOutput
  | BatchGetAgentEnforcedPolicyCommandOutput
  | BatchGetAgentRuntimeCommandOutput
  | BatchGetAgenticConnectorCommandOutput
  | BatchGetAgenticContextMetadataCommandOutput
  | BatchGetAgenticPersonaConfigurationCommandOutput
  | BatchGetModelCommandOutput
  | BatchGetWorkspaceEnforcedPolicyCommandOutput
  | CopyWorkspaceImageCommandOutput
  | CreateAccountLinkInvitationCommandOutput
  | CreateAgentEnforcedPolicyCommandOutput
  | CreateAgenticContextCommandOutput
  | CreateAgenticPersonaConfigurationCommandOutput
  | CreateConnectClientAddInCommandOutput
  | CreateConnectionAliasCommandOutput
  | CreateIpGroupCommandOutput
  | CreateStandbyWorkspacesCommandOutput
  | CreateTagsCommandOutput
  | CreateUpdatedWorkspaceImageCommandOutput
  | CreateWorkspaceBundleCommandOutput
  | CreateWorkspaceEnforcedPolicyCommandOutput
  | CreateWorkspaceImageCommandOutput
  | CreateWorkspacesCommandOutput
  | CreateWorkspacesPoolCommandOutput
  | DeleteAccountLinkInvitationCommandOutput
  | DeleteAgentEnforcedPolicyCommandOutput
  | DeleteAgenticContextCommandOutput
  | DeleteAgenticPersonaConfigurationCommandOutput
  | DeleteClientBrandingCommandOutput
  | DeleteConnectClientAddInCommandOutput
  | DeleteConnectionAliasCommandOutput
  | DeleteIpGroupCommandOutput
  | DeleteTagsCommandOutput
  | DeleteWorkspaceBundleCommandOutput
  | DeleteWorkspaceEnforcedPolicyCommandOutput
  | DeleteWorkspaceImageCommandOutput
  | DeployWorkspaceApplicationsCommandOutput
  | DeregisterWorkspaceDirectoryCommandOutput
  | DescribeAccountCommandOutput
  | DescribeAccountModificationsCommandOutput
  | DescribeApplicationAssociationsCommandOutput
  | DescribeApplicationsCommandOutput
  | DescribeBundleAssociationsCommandOutput
  | DescribeClientBrandingCommandOutput
  | DescribeClientPropertiesCommandOutput
  | DescribeConnectClientAddInsCommandOutput
  | DescribeConnectionAliasPermissionsCommandOutput
  | DescribeConnectionAliasesCommandOutput
  | DescribeCustomWorkspaceImageImportCommandOutput
  | DescribeImageAssociationsCommandOutput
  | DescribeIpGroupsCommandOutput
  | DescribeTagsCommandOutput
  | DescribeWorkspaceAssociationsCommandOutput
  | DescribeWorkspaceBundlesCommandOutput
  | DescribeWorkspaceDirectoriesCommandOutput
  | DescribeWorkspaceImagePermissionsCommandOutput
  | DescribeWorkspaceImagesCommandOutput
  | DescribeWorkspaceSnapshotsCommandOutput
  | DescribeWorkspacesCommandOutput
  | DescribeWorkspacesConnectionStatusCommandOutput
  | DescribeWorkspacesPoolSessionsCommandOutput
  | DescribeWorkspacesPoolsCommandOutput
  | DisassociateAccountModelsCommandOutput
  | DisassociateConnectionAliasCommandOutput
  | DisassociateIpGroupsCommandOutput
  | DisassociateWorkspaceAgenticConnectorsCommandOutput
  | DisassociateWorkspaceAgenticContextsCommandOutput
  | DisassociateWorkspaceApplicationCommandOutput
  | DisassociateWorkspaceModelsCommandOutput
  | GetAccountLinkCommandOutput
  | GetAgenticAccountSetupCommandOutput
  | GetAgenticContextCommandOutput
  | GetAgenticWorkspaceConfigurationCommandOutput
  | ImportClientBrandingCommandOutput
  | ImportCustomWorkspaceImageCommandOutput
  | ImportWorkspaceImageCommandOutput
  | ListAccountLinksCommandOutput
  | ListAccountModelsCommandOutput
  | ListAgentEnforcedPoliciesCommandOutput
  | ListAgenticConnectorsCommandOutput
  | ListAgenticContextsCommandOutput
  | ListAgenticPersonaConfigurationsCommandOutput
  | ListAvailableManagementCidrRangesCommandOutput
  | ListSupportedModelsCommandOutput
  | ListWorkspaceEnforcedPoliciesCommandOutput
  | MigrateWorkspaceCommandOutput
  | ModifyAccountCommandOutput
  | ModifyCertificateBasedAuthPropertiesCommandOutput
  | ModifyClientPropertiesCommandOutput
  | ModifyEndpointEncryptionModeCommandOutput
  | ModifySamlPropertiesCommandOutput
  | ModifySelfservicePermissionsCommandOutput
  | ModifyStreamingPropertiesCommandOutput
  | ModifyWorkspaceAccessPropertiesCommandOutput
  | ModifyWorkspaceCreationPropertiesCommandOutput
  | ModifyWorkspaceIamPropertiesCommandOutput
  | ModifyWorkspacePropertiesCommandOutput
  | ModifyWorkspaceStateCommandOutput
  | RebootWorkspacesCommandOutput
  | RebuildWorkspacesCommandOutput
  | RegisterWorkspaceDirectoryCommandOutput
  | RejectAccountLinkInvitationCommandOutput
  | RestoreWorkspaceCommandOutput
  | RevokeIpRulesCommandOutput
  | StartAgenticAccountSetupCommandOutput
  | StartWorkspacesCommandOutput
  | StartWorkspacesPoolCommandOutput
  | StopWorkspacesCommandOutput
  | StopWorkspacesPoolCommandOutput
  | TerminateWorkspacesCommandOutput
  | TerminateWorkspacesPoolCommandOutput
  | TerminateWorkspacesPoolSessionCommandOutput
  | UpdateAgenticConnectorActivationStatusCommandOutput
  | UpdateConnectClientAddInCommandOutput
  | UpdateConnectionAliasPermissionCommandOutput
  | UpdateRulesOfIpGroupCommandOutput
  | UpdateWorkspaceBundleCommandOutput
  | UpdateWorkspaceImagePermissionCommandOutput
  | UpdateWorkspacesPoolCommandOutput;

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
export type WorkSpacesClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of WorkSpacesClient class constructor that set the region, credentials and other options.
 */
export interface WorkSpacesClientConfig extends WorkSpacesClientConfigType {}

/**
 * @public
 */
export type WorkSpacesClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of WorkSpacesClient class. This is resolved and normalized from the
 *  {@link WorkSpacesClientConfig | constructor configuration interface}.
 */
export interface WorkSpacesClientResolvedConfig extends WorkSpacesClientResolvedConfigType {}

/**
 * Amazon WorkSpaces Service
 *
 * Amazon WorkSpaces enables you to provision virtual, cloud-based Microsoft Windows or Amazon Linux desktops for your users, known
 * as *WorkSpaces*. WorkSpaces eliminates the need to procure and deploy hardware or install complex software. You can quickly add or
 * remove users as your needs change. Users can access their virtual desktops from multiple devices or web browsers.
 *
 * This API Reference provides detailed information about the actions, data types, parameters, and errors of the WorkSpaces service. For
 * more information about the supported Amazon Web Services Regions, endpoints, and service quotas of the Amazon WorkSpaces service, see
 * [WorkSpaces endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/wsp.html) in the *Amazon Web Services General
 * Reference*.
 *
 * You can also manage your WorkSpaces resources using the WorkSpaces console, Command Line Interface (CLI), and SDKs. For more
 * information about administering WorkSpaces, see the [Amazon WorkSpaces Administration
 * Guide](https://docs.aws.amazon.com/workspaces/latest/adminguide/). For more information about using the Amazon WorkSpaces client
 * application or web browser to access provisioned WorkSpaces, see the [Amazon WorkSpaces User
 * Guide](https://docs.aws.amazon.com/workspaces/latest/userguide/). For more information about using the CLI to manage your WorkSpaces
 * resources, see the [WorkSpaces section of the CLI Reference](https://docs.aws.amazon.com/cli/latest/reference/workspaces/index.html).
 *
 * @public
 */
export class WorkSpacesClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  WorkSpacesClientResolvedConfig
> {
  /**
   * The resolved configuration of WorkSpacesClient class. This is resolved and normalized from the
   * {@link WorkSpacesClientConfig | constructor configuration interface}.
   */
  readonly config: WorkSpacesClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<WorkSpacesClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultWorkSpacesHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: WorkSpacesClientResolvedConfig) =>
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
