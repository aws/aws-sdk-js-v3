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
  type AcceptAccountLinkInvitationCommandInput,
  type AcceptAccountLinkInvitationCommandOutput,
  AcceptAccountLinkInvitationCommand,
} from "./commands/AcceptAccountLinkInvitationCommand";
import {
  type AssociateAccountModelsCommandInput,
  type AssociateAccountModelsCommandOutput,
  AssociateAccountModelsCommand,
} from "./commands/AssociateAccountModelsCommand";
import {
  type AssociateAgentEnforcedPolicyCommandInput,
  type AssociateAgentEnforcedPolicyCommandOutput,
  AssociateAgentEnforcedPolicyCommand,
} from "./commands/AssociateAgentEnforcedPolicyCommand";
import {
  type AssociateConnectionAliasCommandInput,
  type AssociateConnectionAliasCommandOutput,
  AssociateConnectionAliasCommand,
} from "./commands/AssociateConnectionAliasCommand";
import {
  type AssociateIpGroupsCommandInput,
  type AssociateIpGroupsCommandOutput,
  AssociateIpGroupsCommand,
} from "./commands/AssociateIpGroupsCommand";
import {
  type AssociateWorkspaceAgenticConnectorsCommandInput,
  type AssociateWorkspaceAgenticConnectorsCommandOutput,
  AssociateWorkspaceAgenticConnectorsCommand,
} from "./commands/AssociateWorkspaceAgenticConnectorsCommand";
import {
  type AssociateWorkspaceAgenticContextsCommandInput,
  type AssociateWorkspaceAgenticContextsCommandOutput,
  AssociateWorkspaceAgenticContextsCommand,
} from "./commands/AssociateWorkspaceAgenticContextsCommand";
import {
  type AssociateWorkspaceApplicationCommandInput,
  type AssociateWorkspaceApplicationCommandOutput,
  AssociateWorkspaceApplicationCommand,
} from "./commands/AssociateWorkspaceApplicationCommand";
import {
  type AssociateWorkspaceEnforcedPolicyCommandInput,
  type AssociateWorkspaceEnforcedPolicyCommandOutput,
  AssociateWorkspaceEnforcedPolicyCommand,
} from "./commands/AssociateWorkspaceEnforcedPolicyCommand";
import {
  type AssociateWorkspaceModelsCommandInput,
  type AssociateWorkspaceModelsCommandOutput,
  AssociateWorkspaceModelsCommand,
} from "./commands/AssociateWorkspaceModelsCommand";
import {
  type AuthorizeIpRulesCommandInput,
  type AuthorizeIpRulesCommandOutput,
  AuthorizeIpRulesCommand,
} from "./commands/AuthorizeIpRulesCommand";
import {
  type BatchGetAgentEnforcedPolicyCommandInput,
  type BatchGetAgentEnforcedPolicyCommandOutput,
  BatchGetAgentEnforcedPolicyCommand,
} from "./commands/BatchGetAgentEnforcedPolicyCommand";
import {
  type BatchGetAgenticConnectorCommandInput,
  type BatchGetAgenticConnectorCommandOutput,
  BatchGetAgenticConnectorCommand,
} from "./commands/BatchGetAgenticConnectorCommand";
import {
  type BatchGetAgenticContextMetadataCommandInput,
  type BatchGetAgenticContextMetadataCommandOutput,
  BatchGetAgenticContextMetadataCommand,
} from "./commands/BatchGetAgenticContextMetadataCommand";
import {
  type BatchGetAgenticPersonaConfigurationCommandInput,
  type BatchGetAgenticPersonaConfigurationCommandOutput,
  BatchGetAgenticPersonaConfigurationCommand,
} from "./commands/BatchGetAgenticPersonaConfigurationCommand";
import {
  type BatchGetAgentRuntimeCommandInput,
  type BatchGetAgentRuntimeCommandOutput,
  BatchGetAgentRuntimeCommand,
} from "./commands/BatchGetAgentRuntimeCommand";
import {
  type BatchGetModelCommandInput,
  type BatchGetModelCommandOutput,
  BatchGetModelCommand,
} from "./commands/BatchGetModelCommand";
import {
  type BatchGetWorkspaceEnforcedPolicyCommandInput,
  type BatchGetWorkspaceEnforcedPolicyCommandOutput,
  BatchGetWorkspaceEnforcedPolicyCommand,
} from "./commands/BatchGetWorkspaceEnforcedPolicyCommand";
import {
  type CopyWorkspaceImageCommandInput,
  type CopyWorkspaceImageCommandOutput,
  CopyWorkspaceImageCommand,
} from "./commands/CopyWorkspaceImageCommand";
import {
  type CreateAccountLinkInvitationCommandInput,
  type CreateAccountLinkInvitationCommandOutput,
  CreateAccountLinkInvitationCommand,
} from "./commands/CreateAccountLinkInvitationCommand";
import {
  type CreateAgentEnforcedPolicyCommandInput,
  type CreateAgentEnforcedPolicyCommandOutput,
  CreateAgentEnforcedPolicyCommand,
} from "./commands/CreateAgentEnforcedPolicyCommand";
import {
  type CreateAgenticContextCommandInput,
  type CreateAgenticContextCommandOutput,
  CreateAgenticContextCommand,
} from "./commands/CreateAgenticContextCommand";
import {
  type CreateAgenticPersonaConfigurationCommandInput,
  type CreateAgenticPersonaConfigurationCommandOutput,
  CreateAgenticPersonaConfigurationCommand,
} from "./commands/CreateAgenticPersonaConfigurationCommand";
import {
  type CreateConnectClientAddInCommandInput,
  type CreateConnectClientAddInCommandOutput,
  CreateConnectClientAddInCommand,
} from "./commands/CreateConnectClientAddInCommand";
import {
  type CreateConnectionAliasCommandInput,
  type CreateConnectionAliasCommandOutput,
  CreateConnectionAliasCommand,
} from "./commands/CreateConnectionAliasCommand";
import {
  type CreateIpGroupCommandInput,
  type CreateIpGroupCommandOutput,
  CreateIpGroupCommand,
} from "./commands/CreateIpGroupCommand";
import {
  type CreateStandbyWorkspacesCommandInput,
  type CreateStandbyWorkspacesCommandOutput,
  CreateStandbyWorkspacesCommand,
} from "./commands/CreateStandbyWorkspacesCommand";
import {
  type CreateTagsCommandInput,
  type CreateTagsCommandOutput,
  CreateTagsCommand,
} from "./commands/CreateTagsCommand";
import {
  type CreateUpdatedWorkspaceImageCommandInput,
  type CreateUpdatedWorkspaceImageCommandOutput,
  CreateUpdatedWorkspaceImageCommand,
} from "./commands/CreateUpdatedWorkspaceImageCommand";
import {
  type CreateWorkspaceBundleCommandInput,
  type CreateWorkspaceBundleCommandOutput,
  CreateWorkspaceBundleCommand,
} from "./commands/CreateWorkspaceBundleCommand";
import {
  type CreateWorkspaceEnforcedPolicyCommandInput,
  type CreateWorkspaceEnforcedPolicyCommandOutput,
  CreateWorkspaceEnforcedPolicyCommand,
} from "./commands/CreateWorkspaceEnforcedPolicyCommand";
import {
  type CreateWorkspaceImageCommandInput,
  type CreateWorkspaceImageCommandOutput,
  CreateWorkspaceImageCommand,
} from "./commands/CreateWorkspaceImageCommand";
import {
  type CreateWorkspacesCommandInput,
  type CreateWorkspacesCommandOutput,
  CreateWorkspacesCommand,
} from "./commands/CreateWorkspacesCommand";
import {
  type CreateWorkspacesPoolCommandInput,
  type CreateWorkspacesPoolCommandOutput,
  CreateWorkspacesPoolCommand,
} from "./commands/CreateWorkspacesPoolCommand";
import {
  type DeleteAccountLinkInvitationCommandInput,
  type DeleteAccountLinkInvitationCommandOutput,
  DeleteAccountLinkInvitationCommand,
} from "./commands/DeleteAccountLinkInvitationCommand";
import {
  type DeleteAgentEnforcedPolicyCommandInput,
  type DeleteAgentEnforcedPolicyCommandOutput,
  DeleteAgentEnforcedPolicyCommand,
} from "./commands/DeleteAgentEnforcedPolicyCommand";
import {
  type DeleteAgenticContextCommandInput,
  type DeleteAgenticContextCommandOutput,
  DeleteAgenticContextCommand,
} from "./commands/DeleteAgenticContextCommand";
import {
  type DeleteAgenticPersonaConfigurationCommandInput,
  type DeleteAgenticPersonaConfigurationCommandOutput,
  DeleteAgenticPersonaConfigurationCommand,
} from "./commands/DeleteAgenticPersonaConfigurationCommand";
import {
  type DeleteClientBrandingCommandInput,
  type DeleteClientBrandingCommandOutput,
  DeleteClientBrandingCommand,
} from "./commands/DeleteClientBrandingCommand";
import {
  type DeleteConnectClientAddInCommandInput,
  type DeleteConnectClientAddInCommandOutput,
  DeleteConnectClientAddInCommand,
} from "./commands/DeleteConnectClientAddInCommand";
import {
  type DeleteConnectionAliasCommandInput,
  type DeleteConnectionAliasCommandOutput,
  DeleteConnectionAliasCommand,
} from "./commands/DeleteConnectionAliasCommand";
import {
  type DeleteIpGroupCommandInput,
  type DeleteIpGroupCommandOutput,
  DeleteIpGroupCommand,
} from "./commands/DeleteIpGroupCommand";
import {
  type DeleteTagsCommandInput,
  type DeleteTagsCommandOutput,
  DeleteTagsCommand,
} from "./commands/DeleteTagsCommand";
import {
  type DeleteWorkspaceBundleCommandInput,
  type DeleteWorkspaceBundleCommandOutput,
  DeleteWorkspaceBundleCommand,
} from "./commands/DeleteWorkspaceBundleCommand";
import {
  type DeleteWorkspaceEnforcedPolicyCommandInput,
  type DeleteWorkspaceEnforcedPolicyCommandOutput,
  DeleteWorkspaceEnforcedPolicyCommand,
} from "./commands/DeleteWorkspaceEnforcedPolicyCommand";
import {
  type DeleteWorkspaceImageCommandInput,
  type DeleteWorkspaceImageCommandOutput,
  DeleteWorkspaceImageCommand,
} from "./commands/DeleteWorkspaceImageCommand";
import {
  type DeployWorkspaceApplicationsCommandInput,
  type DeployWorkspaceApplicationsCommandOutput,
  DeployWorkspaceApplicationsCommand,
} from "./commands/DeployWorkspaceApplicationsCommand";
import {
  type DeregisterWorkspaceDirectoryCommandInput,
  type DeregisterWorkspaceDirectoryCommandOutput,
  DeregisterWorkspaceDirectoryCommand,
} from "./commands/DeregisterWorkspaceDirectoryCommand";
import {
  type DescribeAccountCommandInput,
  type DescribeAccountCommandOutput,
  DescribeAccountCommand,
} from "./commands/DescribeAccountCommand";
import {
  type DescribeAccountModificationsCommandInput,
  type DescribeAccountModificationsCommandOutput,
  DescribeAccountModificationsCommand,
} from "./commands/DescribeAccountModificationsCommand";
import {
  type DescribeApplicationAssociationsCommandInput,
  type DescribeApplicationAssociationsCommandOutput,
  DescribeApplicationAssociationsCommand,
} from "./commands/DescribeApplicationAssociationsCommand";
import {
  type DescribeApplicationsCommandInput,
  type DescribeApplicationsCommandOutput,
  DescribeApplicationsCommand,
} from "./commands/DescribeApplicationsCommand";
import {
  type DescribeBundleAssociationsCommandInput,
  type DescribeBundleAssociationsCommandOutput,
  DescribeBundleAssociationsCommand,
} from "./commands/DescribeBundleAssociationsCommand";
import {
  type DescribeClientBrandingCommandInput,
  type DescribeClientBrandingCommandOutput,
  DescribeClientBrandingCommand,
} from "./commands/DescribeClientBrandingCommand";
import {
  type DescribeClientPropertiesCommandInput,
  type DescribeClientPropertiesCommandOutput,
  DescribeClientPropertiesCommand,
} from "./commands/DescribeClientPropertiesCommand";
import {
  type DescribeConnectClientAddInsCommandInput,
  type DescribeConnectClientAddInsCommandOutput,
  DescribeConnectClientAddInsCommand,
} from "./commands/DescribeConnectClientAddInsCommand";
import {
  type DescribeConnectionAliasesCommandInput,
  type DescribeConnectionAliasesCommandOutput,
  DescribeConnectionAliasesCommand,
} from "./commands/DescribeConnectionAliasesCommand";
import {
  type DescribeConnectionAliasPermissionsCommandInput,
  type DescribeConnectionAliasPermissionsCommandOutput,
  DescribeConnectionAliasPermissionsCommand,
} from "./commands/DescribeConnectionAliasPermissionsCommand";
import {
  type DescribeCustomWorkspaceImageImportCommandInput,
  type DescribeCustomWorkspaceImageImportCommandOutput,
  DescribeCustomWorkspaceImageImportCommand,
} from "./commands/DescribeCustomWorkspaceImageImportCommand";
import {
  type DescribeImageAssociationsCommandInput,
  type DescribeImageAssociationsCommandOutput,
  DescribeImageAssociationsCommand,
} from "./commands/DescribeImageAssociationsCommand";
import {
  type DescribeIpGroupsCommandInput,
  type DescribeIpGroupsCommandOutput,
  DescribeIpGroupsCommand,
} from "./commands/DescribeIpGroupsCommand";
import {
  type DescribeTagsCommandInput,
  type DescribeTagsCommandOutput,
  DescribeTagsCommand,
} from "./commands/DescribeTagsCommand";
import {
  type DescribeWorkspaceAssociationsCommandInput,
  type DescribeWorkspaceAssociationsCommandOutput,
  DescribeWorkspaceAssociationsCommand,
} from "./commands/DescribeWorkspaceAssociationsCommand";
import {
  type DescribeWorkspaceBundlesCommandInput,
  type DescribeWorkspaceBundlesCommandOutput,
  DescribeWorkspaceBundlesCommand,
} from "./commands/DescribeWorkspaceBundlesCommand";
import {
  type DescribeWorkspaceDirectoriesCommandInput,
  type DescribeWorkspaceDirectoriesCommandOutput,
  DescribeWorkspaceDirectoriesCommand,
} from "./commands/DescribeWorkspaceDirectoriesCommand";
import {
  type DescribeWorkspaceImagePermissionsCommandInput,
  type DescribeWorkspaceImagePermissionsCommandOutput,
  DescribeWorkspaceImagePermissionsCommand,
} from "./commands/DescribeWorkspaceImagePermissionsCommand";
import {
  type DescribeWorkspaceImagesCommandInput,
  type DescribeWorkspaceImagesCommandOutput,
  DescribeWorkspaceImagesCommand,
} from "./commands/DescribeWorkspaceImagesCommand";
import {
  type DescribeWorkspacesCommandInput,
  type DescribeWorkspacesCommandOutput,
  DescribeWorkspacesCommand,
} from "./commands/DescribeWorkspacesCommand";
import {
  type DescribeWorkspacesConnectionStatusCommandInput,
  type DescribeWorkspacesConnectionStatusCommandOutput,
  DescribeWorkspacesConnectionStatusCommand,
} from "./commands/DescribeWorkspacesConnectionStatusCommand";
import {
  type DescribeWorkspaceSnapshotsCommandInput,
  type DescribeWorkspaceSnapshotsCommandOutput,
  DescribeWorkspaceSnapshotsCommand,
} from "./commands/DescribeWorkspaceSnapshotsCommand";
import {
  type DescribeWorkspacesPoolsCommandInput,
  type DescribeWorkspacesPoolsCommandOutput,
  DescribeWorkspacesPoolsCommand,
} from "./commands/DescribeWorkspacesPoolsCommand";
import {
  type DescribeWorkspacesPoolSessionsCommandInput,
  type DescribeWorkspacesPoolSessionsCommandOutput,
  DescribeWorkspacesPoolSessionsCommand,
} from "./commands/DescribeWorkspacesPoolSessionsCommand";
import {
  type DisassociateAccountModelsCommandInput,
  type DisassociateAccountModelsCommandOutput,
  DisassociateAccountModelsCommand,
} from "./commands/DisassociateAccountModelsCommand";
import {
  type DisassociateConnectionAliasCommandInput,
  type DisassociateConnectionAliasCommandOutput,
  DisassociateConnectionAliasCommand,
} from "./commands/DisassociateConnectionAliasCommand";
import {
  type DisassociateIpGroupsCommandInput,
  type DisassociateIpGroupsCommandOutput,
  DisassociateIpGroupsCommand,
} from "./commands/DisassociateIpGroupsCommand";
import {
  type DisassociateWorkspaceAgenticConnectorsCommandInput,
  type DisassociateWorkspaceAgenticConnectorsCommandOutput,
  DisassociateWorkspaceAgenticConnectorsCommand,
} from "./commands/DisassociateWorkspaceAgenticConnectorsCommand";
import {
  type DisassociateWorkspaceAgenticContextsCommandInput,
  type DisassociateWorkspaceAgenticContextsCommandOutput,
  DisassociateWorkspaceAgenticContextsCommand,
} from "./commands/DisassociateWorkspaceAgenticContextsCommand";
import {
  type DisassociateWorkspaceApplicationCommandInput,
  type DisassociateWorkspaceApplicationCommandOutput,
  DisassociateWorkspaceApplicationCommand,
} from "./commands/DisassociateWorkspaceApplicationCommand";
import {
  type DisassociateWorkspaceModelsCommandInput,
  type DisassociateWorkspaceModelsCommandOutput,
  DisassociateWorkspaceModelsCommand,
} from "./commands/DisassociateWorkspaceModelsCommand";
import {
  type GetAccountLinkCommandInput,
  type GetAccountLinkCommandOutput,
  GetAccountLinkCommand,
} from "./commands/GetAccountLinkCommand";
import {
  type GetAgenticAccountSetupCommandInput,
  type GetAgenticAccountSetupCommandOutput,
  GetAgenticAccountSetupCommand,
} from "./commands/GetAgenticAccountSetupCommand";
import {
  type GetAgenticContextCommandInput,
  type GetAgenticContextCommandOutput,
  GetAgenticContextCommand,
} from "./commands/GetAgenticContextCommand";
import {
  type GetAgenticWorkspaceConfigurationCommandInput,
  type GetAgenticWorkspaceConfigurationCommandOutput,
  GetAgenticWorkspaceConfigurationCommand,
} from "./commands/GetAgenticWorkspaceConfigurationCommand";
import {
  type ImportClientBrandingCommandInput,
  type ImportClientBrandingCommandOutput,
  ImportClientBrandingCommand,
} from "./commands/ImportClientBrandingCommand";
import {
  type ImportCustomWorkspaceImageCommandInput,
  type ImportCustomWorkspaceImageCommandOutput,
  ImportCustomWorkspaceImageCommand,
} from "./commands/ImportCustomWorkspaceImageCommand";
import {
  type ImportWorkspaceImageCommandInput,
  type ImportWorkspaceImageCommandOutput,
  ImportWorkspaceImageCommand,
} from "./commands/ImportWorkspaceImageCommand";
import {
  type ListAccountLinksCommandInput,
  type ListAccountLinksCommandOutput,
  ListAccountLinksCommand,
} from "./commands/ListAccountLinksCommand";
import {
  type ListAccountModelsCommandInput,
  type ListAccountModelsCommandOutput,
  ListAccountModelsCommand,
} from "./commands/ListAccountModelsCommand";
import {
  type ListAgentEnforcedPoliciesCommandInput,
  type ListAgentEnforcedPoliciesCommandOutput,
  ListAgentEnforcedPoliciesCommand,
} from "./commands/ListAgentEnforcedPoliciesCommand";
import {
  type ListAgenticConnectorsCommandInput,
  type ListAgenticConnectorsCommandOutput,
  ListAgenticConnectorsCommand,
} from "./commands/ListAgenticConnectorsCommand";
import {
  type ListAgenticContextsCommandInput,
  type ListAgenticContextsCommandOutput,
  ListAgenticContextsCommand,
} from "./commands/ListAgenticContextsCommand";
import {
  type ListAgenticPersonaConfigurationsCommandInput,
  type ListAgenticPersonaConfigurationsCommandOutput,
  ListAgenticPersonaConfigurationsCommand,
} from "./commands/ListAgenticPersonaConfigurationsCommand";
import {
  type ListAvailableManagementCidrRangesCommandInput,
  type ListAvailableManagementCidrRangesCommandOutput,
  ListAvailableManagementCidrRangesCommand,
} from "./commands/ListAvailableManagementCidrRangesCommand";
import {
  type ListSupportedModelsCommandInput,
  type ListSupportedModelsCommandOutput,
  ListSupportedModelsCommand,
} from "./commands/ListSupportedModelsCommand";
import {
  type ListWorkspaceEnforcedPoliciesCommandInput,
  type ListWorkspaceEnforcedPoliciesCommandOutput,
  ListWorkspaceEnforcedPoliciesCommand,
} from "./commands/ListWorkspaceEnforcedPoliciesCommand";
import {
  type MigrateWorkspaceCommandInput,
  type MigrateWorkspaceCommandOutput,
  MigrateWorkspaceCommand,
} from "./commands/MigrateWorkspaceCommand";
import {
  type ModifyAccountCommandInput,
  type ModifyAccountCommandOutput,
  ModifyAccountCommand,
} from "./commands/ModifyAccountCommand";
import {
  type ModifyCertificateBasedAuthPropertiesCommandInput,
  type ModifyCertificateBasedAuthPropertiesCommandOutput,
  ModifyCertificateBasedAuthPropertiesCommand,
} from "./commands/ModifyCertificateBasedAuthPropertiesCommand";
import {
  type ModifyClientPropertiesCommandInput,
  type ModifyClientPropertiesCommandOutput,
  ModifyClientPropertiesCommand,
} from "./commands/ModifyClientPropertiesCommand";
import {
  type ModifyEndpointEncryptionModeCommandInput,
  type ModifyEndpointEncryptionModeCommandOutput,
  ModifyEndpointEncryptionModeCommand,
} from "./commands/ModifyEndpointEncryptionModeCommand";
import {
  type ModifySamlPropertiesCommandInput,
  type ModifySamlPropertiesCommandOutput,
  ModifySamlPropertiesCommand,
} from "./commands/ModifySamlPropertiesCommand";
import {
  type ModifySelfservicePermissionsCommandInput,
  type ModifySelfservicePermissionsCommandOutput,
  ModifySelfservicePermissionsCommand,
} from "./commands/ModifySelfservicePermissionsCommand";
import {
  type ModifyStreamingPropertiesCommandInput,
  type ModifyStreamingPropertiesCommandOutput,
  ModifyStreamingPropertiesCommand,
} from "./commands/ModifyStreamingPropertiesCommand";
import {
  type ModifyWorkspaceAccessPropertiesCommandInput,
  type ModifyWorkspaceAccessPropertiesCommandOutput,
  ModifyWorkspaceAccessPropertiesCommand,
} from "./commands/ModifyWorkspaceAccessPropertiesCommand";
import {
  type ModifyWorkspaceCreationPropertiesCommandInput,
  type ModifyWorkspaceCreationPropertiesCommandOutput,
  ModifyWorkspaceCreationPropertiesCommand,
} from "./commands/ModifyWorkspaceCreationPropertiesCommand";
import {
  type ModifyWorkspaceIamPropertiesCommandInput,
  type ModifyWorkspaceIamPropertiesCommandOutput,
  ModifyWorkspaceIamPropertiesCommand,
} from "./commands/ModifyWorkspaceIamPropertiesCommand";
import {
  type ModifyWorkspacePropertiesCommandInput,
  type ModifyWorkspacePropertiesCommandOutput,
  ModifyWorkspacePropertiesCommand,
} from "./commands/ModifyWorkspacePropertiesCommand";
import {
  type ModifyWorkspaceStateCommandInput,
  type ModifyWorkspaceStateCommandOutput,
  ModifyWorkspaceStateCommand,
} from "./commands/ModifyWorkspaceStateCommand";
import {
  type RebootWorkspacesCommandInput,
  type RebootWorkspacesCommandOutput,
  RebootWorkspacesCommand,
} from "./commands/RebootWorkspacesCommand";
import {
  type RebuildWorkspacesCommandInput,
  type RebuildWorkspacesCommandOutput,
  RebuildWorkspacesCommand,
} from "./commands/RebuildWorkspacesCommand";
import {
  type RegisterWorkspaceDirectoryCommandInput,
  type RegisterWorkspaceDirectoryCommandOutput,
  RegisterWorkspaceDirectoryCommand,
} from "./commands/RegisterWorkspaceDirectoryCommand";
import {
  type RejectAccountLinkInvitationCommandInput,
  type RejectAccountLinkInvitationCommandOutput,
  RejectAccountLinkInvitationCommand,
} from "./commands/RejectAccountLinkInvitationCommand";
import {
  type RestoreWorkspaceCommandInput,
  type RestoreWorkspaceCommandOutput,
  RestoreWorkspaceCommand,
} from "./commands/RestoreWorkspaceCommand";
import {
  type RevokeIpRulesCommandInput,
  type RevokeIpRulesCommandOutput,
  RevokeIpRulesCommand,
} from "./commands/RevokeIpRulesCommand";
import {
  type StartAgenticAccountSetupCommandInput,
  type StartAgenticAccountSetupCommandOutput,
  StartAgenticAccountSetupCommand,
} from "./commands/StartAgenticAccountSetupCommand";
import {
  type StartWorkspacesCommandInput,
  type StartWorkspacesCommandOutput,
  StartWorkspacesCommand,
} from "./commands/StartWorkspacesCommand";
import {
  type StartWorkspacesPoolCommandInput,
  type StartWorkspacesPoolCommandOutput,
  StartWorkspacesPoolCommand,
} from "./commands/StartWorkspacesPoolCommand";
import {
  type StopWorkspacesCommandInput,
  type StopWorkspacesCommandOutput,
  StopWorkspacesCommand,
} from "./commands/StopWorkspacesCommand";
import {
  type StopWorkspacesPoolCommandInput,
  type StopWorkspacesPoolCommandOutput,
  StopWorkspacesPoolCommand,
} from "./commands/StopWorkspacesPoolCommand";
import {
  type TerminateWorkspacesCommandInput,
  type TerminateWorkspacesCommandOutput,
  TerminateWorkspacesCommand,
} from "./commands/TerminateWorkspacesCommand";
import {
  type TerminateWorkspacesPoolCommandInput,
  type TerminateWorkspacesPoolCommandOutput,
  TerminateWorkspacesPoolCommand,
} from "./commands/TerminateWorkspacesPoolCommand";
import {
  type TerminateWorkspacesPoolSessionCommandInput,
  type TerminateWorkspacesPoolSessionCommandOutput,
  TerminateWorkspacesPoolSessionCommand,
} from "./commands/TerminateWorkspacesPoolSessionCommand";
import {
  type UpdateAgenticConnectorActivationStatusCommandInput,
  type UpdateAgenticConnectorActivationStatusCommandOutput,
  UpdateAgenticConnectorActivationStatusCommand,
} from "./commands/UpdateAgenticConnectorActivationStatusCommand";
import {
  type UpdateConnectClientAddInCommandInput,
  type UpdateConnectClientAddInCommandOutput,
  UpdateConnectClientAddInCommand,
} from "./commands/UpdateConnectClientAddInCommand";
import {
  type UpdateConnectionAliasPermissionCommandInput,
  type UpdateConnectionAliasPermissionCommandOutput,
  UpdateConnectionAliasPermissionCommand,
} from "./commands/UpdateConnectionAliasPermissionCommand";
import {
  type UpdateRulesOfIpGroupCommandInput,
  type UpdateRulesOfIpGroupCommandOutput,
  UpdateRulesOfIpGroupCommand,
} from "./commands/UpdateRulesOfIpGroupCommand";
import {
  type UpdateWorkspaceBundleCommandInput,
  type UpdateWorkspaceBundleCommandOutput,
  UpdateWorkspaceBundleCommand,
} from "./commands/UpdateWorkspaceBundleCommand";
import {
  type UpdateWorkspaceImagePermissionCommandInput,
  type UpdateWorkspaceImagePermissionCommandOutput,
  UpdateWorkspaceImagePermissionCommand,
} from "./commands/UpdateWorkspaceImagePermissionCommand";
import {
  type UpdateWorkspacesPoolCommandInput,
  type UpdateWorkspacesPoolCommandOutput,
  UpdateWorkspacesPoolCommand,
} from "./commands/UpdateWorkspacesPoolCommand";
import { paginateDescribeApplicationAssociations } from "./pagination/DescribeApplicationAssociationsPaginator";
import { paginateDescribeApplications } from "./pagination/DescribeApplicationsPaginator";
import { paginateDescribeWorkspaceBundles } from "./pagination/DescribeWorkspaceBundlesPaginator";
import { paginateDescribeWorkspaceDirectories } from "./pagination/DescribeWorkspaceDirectoriesPaginator";
import { paginateDescribeWorkspaces } from "./pagination/DescribeWorkspacesPaginator";
import { paginateListAccountLinks } from "./pagination/ListAccountLinksPaginator";
import { paginateListAccountModels } from "./pagination/ListAccountModelsPaginator";
import { paginateListAgentEnforcedPolicies } from "./pagination/ListAgentEnforcedPoliciesPaginator";
import { paginateListAgenticConnectors } from "./pagination/ListAgenticConnectorsPaginator";
import { paginateListAgenticContexts } from "./pagination/ListAgenticContextsPaginator";
import { paginateListAgenticPersonaConfigurations } from "./pagination/ListAgenticPersonaConfigurationsPaginator";
import { paginateListSupportedModels } from "./pagination/ListSupportedModelsPaginator";
import { paginateListWorkspaceEnforcedPolicies } from "./pagination/ListWorkspaceEnforcedPoliciesPaginator";
import { WorkSpacesClient } from "./WorkSpacesClient";

const commands = {
  AcceptAccountLinkInvitationCommand,
  AssociateAccountModelsCommand,
  AssociateAgentEnforcedPolicyCommand,
  AssociateConnectionAliasCommand,
  AssociateIpGroupsCommand,
  AssociateWorkspaceAgenticConnectorsCommand,
  AssociateWorkspaceAgenticContextsCommand,
  AssociateWorkspaceApplicationCommand,
  AssociateWorkspaceEnforcedPolicyCommand,
  AssociateWorkspaceModelsCommand,
  AuthorizeIpRulesCommand,
  BatchGetAgentEnforcedPolicyCommand,
  BatchGetAgenticConnectorCommand,
  BatchGetAgenticContextMetadataCommand,
  BatchGetAgenticPersonaConfigurationCommand,
  BatchGetAgentRuntimeCommand,
  BatchGetModelCommand,
  BatchGetWorkspaceEnforcedPolicyCommand,
  CopyWorkspaceImageCommand,
  CreateAccountLinkInvitationCommand,
  CreateAgentEnforcedPolicyCommand,
  CreateAgenticContextCommand,
  CreateAgenticPersonaConfigurationCommand,
  CreateConnectClientAddInCommand,
  CreateConnectionAliasCommand,
  CreateIpGroupCommand,
  CreateStandbyWorkspacesCommand,
  CreateTagsCommand,
  CreateUpdatedWorkspaceImageCommand,
  CreateWorkspaceBundleCommand,
  CreateWorkspaceEnforcedPolicyCommand,
  CreateWorkspaceImageCommand,
  CreateWorkspacesCommand,
  CreateWorkspacesPoolCommand,
  DeleteAccountLinkInvitationCommand,
  DeleteAgentEnforcedPolicyCommand,
  DeleteAgenticContextCommand,
  DeleteAgenticPersonaConfigurationCommand,
  DeleteClientBrandingCommand,
  DeleteConnectClientAddInCommand,
  DeleteConnectionAliasCommand,
  DeleteIpGroupCommand,
  DeleteTagsCommand,
  DeleteWorkspaceBundleCommand,
  DeleteWorkspaceEnforcedPolicyCommand,
  DeleteWorkspaceImageCommand,
  DeployWorkspaceApplicationsCommand,
  DeregisterWorkspaceDirectoryCommand,
  DescribeAccountCommand,
  DescribeAccountModificationsCommand,
  DescribeApplicationAssociationsCommand,
  DescribeApplicationsCommand,
  DescribeBundleAssociationsCommand,
  DescribeClientBrandingCommand,
  DescribeClientPropertiesCommand,
  DescribeConnectClientAddInsCommand,
  DescribeConnectionAliasesCommand,
  DescribeConnectionAliasPermissionsCommand,
  DescribeCustomWorkspaceImageImportCommand,
  DescribeImageAssociationsCommand,
  DescribeIpGroupsCommand,
  DescribeTagsCommand,
  DescribeWorkspaceAssociationsCommand,
  DescribeWorkspaceBundlesCommand,
  DescribeWorkspaceDirectoriesCommand,
  DescribeWorkspaceImagePermissionsCommand,
  DescribeWorkspaceImagesCommand,
  DescribeWorkspacesCommand,
  DescribeWorkspacesConnectionStatusCommand,
  DescribeWorkspaceSnapshotsCommand,
  DescribeWorkspacesPoolsCommand,
  DescribeWorkspacesPoolSessionsCommand,
  DisassociateAccountModelsCommand,
  DisassociateConnectionAliasCommand,
  DisassociateIpGroupsCommand,
  DisassociateWorkspaceAgenticConnectorsCommand,
  DisassociateWorkspaceAgenticContextsCommand,
  DisassociateWorkspaceApplicationCommand,
  DisassociateWorkspaceModelsCommand,
  GetAccountLinkCommand,
  GetAgenticAccountSetupCommand,
  GetAgenticContextCommand,
  GetAgenticWorkspaceConfigurationCommand,
  ImportClientBrandingCommand,
  ImportCustomWorkspaceImageCommand,
  ImportWorkspaceImageCommand,
  ListAccountLinksCommand,
  ListAccountModelsCommand,
  ListAgentEnforcedPoliciesCommand,
  ListAgenticConnectorsCommand,
  ListAgenticContextsCommand,
  ListAgenticPersonaConfigurationsCommand,
  ListAvailableManagementCidrRangesCommand,
  ListSupportedModelsCommand,
  ListWorkspaceEnforcedPoliciesCommand,
  MigrateWorkspaceCommand,
  ModifyAccountCommand,
  ModifyCertificateBasedAuthPropertiesCommand,
  ModifyClientPropertiesCommand,
  ModifyEndpointEncryptionModeCommand,
  ModifySamlPropertiesCommand,
  ModifySelfservicePermissionsCommand,
  ModifyStreamingPropertiesCommand,
  ModifyWorkspaceAccessPropertiesCommand,
  ModifyWorkspaceCreationPropertiesCommand,
  ModifyWorkspaceIamPropertiesCommand,
  ModifyWorkspacePropertiesCommand,
  ModifyWorkspaceStateCommand,
  RebootWorkspacesCommand,
  RebuildWorkspacesCommand,
  RegisterWorkspaceDirectoryCommand,
  RejectAccountLinkInvitationCommand,
  RestoreWorkspaceCommand,
  RevokeIpRulesCommand,
  StartAgenticAccountSetupCommand,
  StartWorkspacesCommand,
  StartWorkspacesPoolCommand,
  StopWorkspacesCommand,
  StopWorkspacesPoolCommand,
  TerminateWorkspacesCommand,
  TerminateWorkspacesPoolCommand,
  TerminateWorkspacesPoolSessionCommand,
  UpdateAgenticConnectorActivationStatusCommand,
  UpdateConnectClientAddInCommand,
  UpdateConnectionAliasPermissionCommand,
  UpdateRulesOfIpGroupCommand,
  UpdateWorkspaceBundleCommand,
  UpdateWorkspaceImagePermissionCommand,
  UpdateWorkspacesPoolCommand,
};
const paginators = {
  paginateDescribeApplicationAssociations,
  paginateDescribeApplications,
  paginateDescribeWorkspaceBundles,
  paginateDescribeWorkspaceDirectories,
  paginateDescribeWorkspaces,
  paginateListAccountLinks,
  paginateListAccountModels,
  paginateListAgentEnforcedPolicies,
  paginateListAgenticConnectors,
  paginateListAgenticContexts,
  paginateListAgenticPersonaConfigurations,
  paginateListSupportedModels,
  paginateListWorkspaceEnforcedPolicies,
};

/**
 * @public
 */
export interface WorkSpacesRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface WorkSpaces {
  /**
   * @see {@link AcceptAccountLinkInvitationCommand}
   */
  acceptAccountLinkInvitation(
    args: AcceptAccountLinkInvitationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AcceptAccountLinkInvitationCommandOutput>;
  acceptAccountLinkInvitation(
    args: AcceptAccountLinkInvitationCommandInput,
    cb: (err: any, data?: AcceptAccountLinkInvitationCommandOutput) => void
  ): void;
  acceptAccountLinkInvitation(
    args: AcceptAccountLinkInvitationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AcceptAccountLinkInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateAccountModelsCommand}
   */
  associateAccountModels(
    args: AssociateAccountModelsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateAccountModelsCommandOutput>;
  associateAccountModels(
    args: AssociateAccountModelsCommandInput,
    cb: (err: any, data?: AssociateAccountModelsCommandOutput) => void
  ): void;
  associateAccountModels(
    args: AssociateAccountModelsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateAccountModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateAgentEnforcedPolicyCommand}
   */
  associateAgentEnforcedPolicy(
    args: AssociateAgentEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateAgentEnforcedPolicyCommandOutput>;
  associateAgentEnforcedPolicy(
    args: AssociateAgentEnforcedPolicyCommandInput,
    cb: (err: any, data?: AssociateAgentEnforcedPolicyCommandOutput) => void
  ): void;
  associateAgentEnforcedPolicy(
    args: AssociateAgentEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateAgentEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateConnectionAliasCommand}
   */
  associateConnectionAlias(
    args: AssociateConnectionAliasCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateConnectionAliasCommandOutput>;
  associateConnectionAlias(
    args: AssociateConnectionAliasCommandInput,
    cb: (err: any, data?: AssociateConnectionAliasCommandOutput) => void
  ): void;
  associateConnectionAlias(
    args: AssociateConnectionAliasCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateConnectionAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateIpGroupsCommand}
   */
  associateIpGroups(
    args: AssociateIpGroupsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateIpGroupsCommandOutput>;
  associateIpGroups(
    args: AssociateIpGroupsCommandInput,
    cb: (err: any, data?: AssociateIpGroupsCommandOutput) => void
  ): void;
  associateIpGroups(
    args: AssociateIpGroupsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateIpGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateWorkspaceAgenticConnectorsCommand}
   */
  associateWorkspaceAgenticConnectors(
    args: AssociateWorkspaceAgenticConnectorsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateWorkspaceAgenticConnectorsCommandOutput>;
  associateWorkspaceAgenticConnectors(
    args: AssociateWorkspaceAgenticConnectorsCommandInput,
    cb: (err: any, data?: AssociateWorkspaceAgenticConnectorsCommandOutput) => void
  ): void;
  associateWorkspaceAgenticConnectors(
    args: AssociateWorkspaceAgenticConnectorsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateWorkspaceAgenticConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateWorkspaceAgenticContextsCommand}
   */
  associateWorkspaceAgenticContexts(
    args: AssociateWorkspaceAgenticContextsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateWorkspaceAgenticContextsCommandOutput>;
  associateWorkspaceAgenticContexts(
    args: AssociateWorkspaceAgenticContextsCommandInput,
    cb: (err: any, data?: AssociateWorkspaceAgenticContextsCommandOutput) => void
  ): void;
  associateWorkspaceAgenticContexts(
    args: AssociateWorkspaceAgenticContextsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateWorkspaceAgenticContextsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateWorkspaceApplicationCommand}
   */
  associateWorkspaceApplication(
    args: AssociateWorkspaceApplicationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateWorkspaceApplicationCommandOutput>;
  associateWorkspaceApplication(
    args: AssociateWorkspaceApplicationCommandInput,
    cb: (err: any, data?: AssociateWorkspaceApplicationCommandOutput) => void
  ): void;
  associateWorkspaceApplication(
    args: AssociateWorkspaceApplicationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateWorkspaceApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateWorkspaceEnforcedPolicyCommand}
   */
  associateWorkspaceEnforcedPolicy(
    args: AssociateWorkspaceEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateWorkspaceEnforcedPolicyCommandOutput>;
  associateWorkspaceEnforcedPolicy(
    args: AssociateWorkspaceEnforcedPolicyCommandInput,
    cb: (err: any, data?: AssociateWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;
  associateWorkspaceEnforcedPolicy(
    args: AssociateWorkspaceEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateWorkspaceModelsCommand}
   */
  associateWorkspaceModels(
    args: AssociateWorkspaceModelsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AssociateWorkspaceModelsCommandOutput>;
  associateWorkspaceModels(
    args: AssociateWorkspaceModelsCommandInput,
    cb: (err: any, data?: AssociateWorkspaceModelsCommandOutput) => void
  ): void;
  associateWorkspaceModels(
    args: AssociateWorkspaceModelsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AssociateWorkspaceModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link AuthorizeIpRulesCommand}
   */
  authorizeIpRules(
    args: AuthorizeIpRulesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<AuthorizeIpRulesCommandOutput>;
  authorizeIpRules(
    args: AuthorizeIpRulesCommandInput,
    cb: (err: any, data?: AuthorizeIpRulesCommandOutput) => void
  ): void;
  authorizeIpRules(
    args: AuthorizeIpRulesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: AuthorizeIpRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAgentEnforcedPolicyCommand}
   */
  batchGetAgentEnforcedPolicy(
    args: BatchGetAgentEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<BatchGetAgentEnforcedPolicyCommandOutput>;
  batchGetAgentEnforcedPolicy(
    args: BatchGetAgentEnforcedPolicyCommandInput,
    cb: (err: any, data?: BatchGetAgentEnforcedPolicyCommandOutput) => void
  ): void;
  batchGetAgentEnforcedPolicy(
    args: BatchGetAgentEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: BatchGetAgentEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAgenticConnectorCommand}
   */
  batchGetAgenticConnector(
    args: BatchGetAgenticConnectorCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<BatchGetAgenticConnectorCommandOutput>;
  batchGetAgenticConnector(
    args: BatchGetAgenticConnectorCommandInput,
    cb: (err: any, data?: BatchGetAgenticConnectorCommandOutput) => void
  ): void;
  batchGetAgenticConnector(
    args: BatchGetAgenticConnectorCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: BatchGetAgenticConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAgenticContextMetadataCommand}
   */
  batchGetAgenticContextMetadata(
    args: BatchGetAgenticContextMetadataCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<BatchGetAgenticContextMetadataCommandOutput>;
  batchGetAgenticContextMetadata(
    args: BatchGetAgenticContextMetadataCommandInput,
    cb: (err: any, data?: BatchGetAgenticContextMetadataCommandOutput) => void
  ): void;
  batchGetAgenticContextMetadata(
    args: BatchGetAgenticContextMetadataCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: BatchGetAgenticContextMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAgenticPersonaConfigurationCommand}
   */
  batchGetAgenticPersonaConfiguration(
    args: BatchGetAgenticPersonaConfigurationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<BatchGetAgenticPersonaConfigurationCommandOutput>;
  batchGetAgenticPersonaConfiguration(
    args: BatchGetAgenticPersonaConfigurationCommandInput,
    cb: (err: any, data?: BatchGetAgenticPersonaConfigurationCommandOutput) => void
  ): void;
  batchGetAgenticPersonaConfiguration(
    args: BatchGetAgenticPersonaConfigurationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: BatchGetAgenticPersonaConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetAgentRuntimeCommand}
   */
  batchGetAgentRuntime(
    args: BatchGetAgentRuntimeCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<BatchGetAgentRuntimeCommandOutput>;
  batchGetAgentRuntime(
    args: BatchGetAgentRuntimeCommandInput,
    cb: (err: any, data?: BatchGetAgentRuntimeCommandOutput) => void
  ): void;
  batchGetAgentRuntime(
    args: BatchGetAgentRuntimeCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: BatchGetAgentRuntimeCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetModelCommand}
   */
  batchGetModel(
    args: BatchGetModelCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<BatchGetModelCommandOutput>;
  batchGetModel(
    args: BatchGetModelCommandInput,
    cb: (err: any, data?: BatchGetModelCommandOutput) => void
  ): void;
  batchGetModel(
    args: BatchGetModelCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: BatchGetModelCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetWorkspaceEnforcedPolicyCommand}
   */
  batchGetWorkspaceEnforcedPolicy(
    args: BatchGetWorkspaceEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<BatchGetWorkspaceEnforcedPolicyCommandOutput>;
  batchGetWorkspaceEnforcedPolicy(
    args: BatchGetWorkspaceEnforcedPolicyCommandInput,
    cb: (err: any, data?: BatchGetWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;
  batchGetWorkspaceEnforcedPolicy(
    args: BatchGetWorkspaceEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: BatchGetWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CopyWorkspaceImageCommand}
   */
  copyWorkspaceImage(
    args: CopyWorkspaceImageCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CopyWorkspaceImageCommandOutput>;
  copyWorkspaceImage(
    args: CopyWorkspaceImageCommandInput,
    cb: (err: any, data?: CopyWorkspaceImageCommandOutput) => void
  ): void;
  copyWorkspaceImage(
    args: CopyWorkspaceImageCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CopyWorkspaceImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccountLinkInvitationCommand}
   */
  createAccountLinkInvitation(
    args: CreateAccountLinkInvitationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateAccountLinkInvitationCommandOutput>;
  createAccountLinkInvitation(
    args: CreateAccountLinkInvitationCommandInput,
    cb: (err: any, data?: CreateAccountLinkInvitationCommandOutput) => void
  ): void;
  createAccountLinkInvitation(
    args: CreateAccountLinkInvitationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateAccountLinkInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAgentEnforcedPolicyCommand}
   */
  createAgentEnforcedPolicy(
    args: CreateAgentEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateAgentEnforcedPolicyCommandOutput>;
  createAgentEnforcedPolicy(
    args: CreateAgentEnforcedPolicyCommandInput,
    cb: (err: any, data?: CreateAgentEnforcedPolicyCommandOutput) => void
  ): void;
  createAgentEnforcedPolicy(
    args: CreateAgentEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateAgentEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAgenticContextCommand}
   */
  createAgenticContext(
    args: CreateAgenticContextCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateAgenticContextCommandOutput>;
  createAgenticContext(
    args: CreateAgenticContextCommandInput,
    cb: (err: any, data?: CreateAgenticContextCommandOutput) => void
  ): void;
  createAgenticContext(
    args: CreateAgenticContextCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateAgenticContextCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAgenticPersonaConfigurationCommand}
   */
  createAgenticPersonaConfiguration(
    args: CreateAgenticPersonaConfigurationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateAgenticPersonaConfigurationCommandOutput>;
  createAgenticPersonaConfiguration(
    args: CreateAgenticPersonaConfigurationCommandInput,
    cb: (err: any, data?: CreateAgenticPersonaConfigurationCommandOutput) => void
  ): void;
  createAgenticPersonaConfiguration(
    args: CreateAgenticPersonaConfigurationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateAgenticPersonaConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectClientAddInCommand}
   */
  createConnectClientAddIn(
    args: CreateConnectClientAddInCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateConnectClientAddInCommandOutput>;
  createConnectClientAddIn(
    args: CreateConnectClientAddInCommandInput,
    cb: (err: any, data?: CreateConnectClientAddInCommandOutput) => void
  ): void;
  createConnectClientAddIn(
    args: CreateConnectClientAddInCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateConnectClientAddInCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectionAliasCommand}
   */
  createConnectionAlias(
    args: CreateConnectionAliasCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateConnectionAliasCommandOutput>;
  createConnectionAlias(
    args: CreateConnectionAliasCommandInput,
    cb: (err: any, data?: CreateConnectionAliasCommandOutput) => void
  ): void;
  createConnectionAlias(
    args: CreateConnectionAliasCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateConnectionAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpGroupCommand}
   */
  createIpGroup(
    args: CreateIpGroupCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateIpGroupCommandOutput>;
  createIpGroup(
    args: CreateIpGroupCommandInput,
    cb: (err: any, data?: CreateIpGroupCommandOutput) => void
  ): void;
  createIpGroup(
    args: CreateIpGroupCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateIpGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStandbyWorkspacesCommand}
   */
  createStandbyWorkspaces(
    args: CreateStandbyWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateStandbyWorkspacesCommandOutput>;
  createStandbyWorkspaces(
    args: CreateStandbyWorkspacesCommandInput,
    cb: (err: any, data?: CreateStandbyWorkspacesCommandOutput) => void
  ): void;
  createStandbyWorkspaces(
    args: CreateStandbyWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateStandbyWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTagsCommand}
   */
  createTags(
    args: CreateTagsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateTagsCommandOutput>;
  createTags(
    args: CreateTagsCommandInput,
    cb: (err: any, data?: CreateTagsCommandOutput) => void
  ): void;
  createTags(
    args: CreateTagsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUpdatedWorkspaceImageCommand}
   */
  createUpdatedWorkspaceImage(
    args: CreateUpdatedWorkspaceImageCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateUpdatedWorkspaceImageCommandOutput>;
  createUpdatedWorkspaceImage(
    args: CreateUpdatedWorkspaceImageCommandInput,
    cb: (err: any, data?: CreateUpdatedWorkspaceImageCommandOutput) => void
  ): void;
  createUpdatedWorkspaceImage(
    args: CreateUpdatedWorkspaceImageCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateUpdatedWorkspaceImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceBundleCommand}
   */
  createWorkspaceBundle(
    args: CreateWorkspaceBundleCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateWorkspaceBundleCommandOutput>;
  createWorkspaceBundle(
    args: CreateWorkspaceBundleCommandInput,
    cb: (err: any, data?: CreateWorkspaceBundleCommandOutput) => void
  ): void;
  createWorkspaceBundle(
    args: CreateWorkspaceBundleCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateWorkspaceBundleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceEnforcedPolicyCommand}
   */
  createWorkspaceEnforcedPolicy(
    args: CreateWorkspaceEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateWorkspaceEnforcedPolicyCommandOutput>;
  createWorkspaceEnforcedPolicy(
    args: CreateWorkspaceEnforcedPolicyCommandInput,
    cb: (err: any, data?: CreateWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;
  createWorkspaceEnforcedPolicy(
    args: CreateWorkspaceEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceImageCommand}
   */
  createWorkspaceImage(
    args: CreateWorkspaceImageCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateWorkspaceImageCommandOutput>;
  createWorkspaceImage(
    args: CreateWorkspaceImageCommandInput,
    cb: (err: any, data?: CreateWorkspaceImageCommandOutput) => void
  ): void;
  createWorkspaceImage(
    args: CreateWorkspaceImageCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateWorkspaceImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspacesCommand}
   */
  createWorkspaces(
    args: CreateWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateWorkspacesCommandOutput>;
  createWorkspaces(
    args: CreateWorkspacesCommandInput,
    cb: (err: any, data?: CreateWorkspacesCommandOutput) => void
  ): void;
  createWorkspaces(
    args: CreateWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspacesPoolCommand}
   */
  createWorkspacesPool(
    args: CreateWorkspacesPoolCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<CreateWorkspacesPoolCommandOutput>;
  createWorkspacesPool(
    args: CreateWorkspacesPoolCommandInput,
    cb: (err: any, data?: CreateWorkspacesPoolCommandOutput) => void
  ): void;
  createWorkspacesPool(
    args: CreateWorkspacesPoolCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: CreateWorkspacesPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccountLinkInvitationCommand}
   */
  deleteAccountLinkInvitation(
    args: DeleteAccountLinkInvitationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteAccountLinkInvitationCommandOutput>;
  deleteAccountLinkInvitation(
    args: DeleteAccountLinkInvitationCommandInput,
    cb: (err: any, data?: DeleteAccountLinkInvitationCommandOutput) => void
  ): void;
  deleteAccountLinkInvitation(
    args: DeleteAccountLinkInvitationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteAccountLinkInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAgentEnforcedPolicyCommand}
   */
  deleteAgentEnforcedPolicy(
    args: DeleteAgentEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteAgentEnforcedPolicyCommandOutput>;
  deleteAgentEnforcedPolicy(
    args: DeleteAgentEnforcedPolicyCommandInput,
    cb: (err: any, data?: DeleteAgentEnforcedPolicyCommandOutput) => void
  ): void;
  deleteAgentEnforcedPolicy(
    args: DeleteAgentEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteAgentEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAgenticContextCommand}
   */
  deleteAgenticContext(
    args: DeleteAgenticContextCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteAgenticContextCommandOutput>;
  deleteAgenticContext(
    args: DeleteAgenticContextCommandInput,
    cb: (err: any, data?: DeleteAgenticContextCommandOutput) => void
  ): void;
  deleteAgenticContext(
    args: DeleteAgenticContextCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteAgenticContextCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAgenticPersonaConfigurationCommand}
   */
  deleteAgenticPersonaConfiguration(
    args: DeleteAgenticPersonaConfigurationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteAgenticPersonaConfigurationCommandOutput>;
  deleteAgenticPersonaConfiguration(
    args: DeleteAgenticPersonaConfigurationCommandInput,
    cb: (err: any, data?: DeleteAgenticPersonaConfigurationCommandOutput) => void
  ): void;
  deleteAgenticPersonaConfiguration(
    args: DeleteAgenticPersonaConfigurationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteAgenticPersonaConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClientBrandingCommand}
   */
  deleteClientBranding(
    args: DeleteClientBrandingCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteClientBrandingCommandOutput>;
  deleteClientBranding(
    args: DeleteClientBrandingCommandInput,
    cb: (err: any, data?: DeleteClientBrandingCommandOutput) => void
  ): void;
  deleteClientBranding(
    args: DeleteClientBrandingCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteClientBrandingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectClientAddInCommand}
   */
  deleteConnectClientAddIn(
    args: DeleteConnectClientAddInCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteConnectClientAddInCommandOutput>;
  deleteConnectClientAddIn(
    args: DeleteConnectClientAddInCommandInput,
    cb: (err: any, data?: DeleteConnectClientAddInCommandOutput) => void
  ): void;
  deleteConnectClientAddIn(
    args: DeleteConnectClientAddInCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteConnectClientAddInCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectionAliasCommand}
   */
  deleteConnectionAlias(
    args: DeleteConnectionAliasCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteConnectionAliasCommandOutput>;
  deleteConnectionAlias(
    args: DeleteConnectionAliasCommandInput,
    cb: (err: any, data?: DeleteConnectionAliasCommandOutput) => void
  ): void;
  deleteConnectionAlias(
    args: DeleteConnectionAliasCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteConnectionAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpGroupCommand}
   */
  deleteIpGroup(
    args: DeleteIpGroupCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteIpGroupCommandOutput>;
  deleteIpGroup(
    args: DeleteIpGroupCommandInput,
    cb: (err: any, data?: DeleteIpGroupCommandOutput) => void
  ): void;
  deleteIpGroup(
    args: DeleteIpGroupCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteIpGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTagsCommand}
   */
  deleteTags(
    args: DeleteTagsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteTagsCommandOutput>;
  deleteTags(
    args: DeleteTagsCommandInput,
    cb: (err: any, data?: DeleteTagsCommandOutput) => void
  ): void;
  deleteTags(
    args: DeleteTagsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceBundleCommand}
   */
  deleteWorkspaceBundle(): Promise<DeleteWorkspaceBundleCommandOutput>;
  deleteWorkspaceBundle(
    args: DeleteWorkspaceBundleCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteWorkspaceBundleCommandOutput>;
  deleteWorkspaceBundle(
    args: DeleteWorkspaceBundleCommandInput,
    cb: (err: any, data?: DeleteWorkspaceBundleCommandOutput) => void
  ): void;
  deleteWorkspaceBundle(
    args: DeleteWorkspaceBundleCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceBundleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceEnforcedPolicyCommand}
   */
  deleteWorkspaceEnforcedPolicy(
    args: DeleteWorkspaceEnforcedPolicyCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteWorkspaceEnforcedPolicyCommandOutput>;
  deleteWorkspaceEnforcedPolicy(
    args: DeleteWorkspaceEnforcedPolicyCommandInput,
    cb: (err: any, data?: DeleteWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;
  deleteWorkspaceEnforcedPolicy(
    args: DeleteWorkspaceEnforcedPolicyCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceEnforcedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceImageCommand}
   */
  deleteWorkspaceImage(
    args: DeleteWorkspaceImageCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeleteWorkspaceImageCommandOutput>;
  deleteWorkspaceImage(
    args: DeleteWorkspaceImageCommandInput,
    cb: (err: any, data?: DeleteWorkspaceImageCommandOutput) => void
  ): void;
  deleteWorkspaceImage(
    args: DeleteWorkspaceImageCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceImageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeployWorkspaceApplicationsCommand}
   */
  deployWorkspaceApplications(
    args: DeployWorkspaceApplicationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeployWorkspaceApplicationsCommandOutput>;
  deployWorkspaceApplications(
    args: DeployWorkspaceApplicationsCommandInput,
    cb: (err: any, data?: DeployWorkspaceApplicationsCommandOutput) => void
  ): void;
  deployWorkspaceApplications(
    args: DeployWorkspaceApplicationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeployWorkspaceApplicationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterWorkspaceDirectoryCommand}
   */
  deregisterWorkspaceDirectory(
    args: DeregisterWorkspaceDirectoryCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DeregisterWorkspaceDirectoryCommandOutput>;
  deregisterWorkspaceDirectory(
    args: DeregisterWorkspaceDirectoryCommandInput,
    cb: (err: any, data?: DeregisterWorkspaceDirectoryCommandOutput) => void
  ): void;
  deregisterWorkspaceDirectory(
    args: DeregisterWorkspaceDirectoryCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DeregisterWorkspaceDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountCommand}
   */
  describeAccount(): Promise<DescribeAccountCommandOutput>;
  describeAccount(
    args: DescribeAccountCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeAccountCommandOutput>;
  describeAccount(
    args: DescribeAccountCommandInput,
    cb: (err: any, data?: DescribeAccountCommandOutput) => void
  ): void;
  describeAccount(
    args: DescribeAccountCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountModificationsCommand}
   */
  describeAccountModifications(): Promise<DescribeAccountModificationsCommandOutput>;
  describeAccountModifications(
    args: DescribeAccountModificationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeAccountModificationsCommandOutput>;
  describeAccountModifications(
    args: DescribeAccountModificationsCommandInput,
    cb: (err: any, data?: DescribeAccountModificationsCommandOutput) => void
  ): void;
  describeAccountModifications(
    args: DescribeAccountModificationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeAccountModificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationAssociationsCommand}
   */
  describeApplicationAssociations(
    args: DescribeApplicationAssociationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeApplicationAssociationsCommandOutput>;
  describeApplicationAssociations(
    args: DescribeApplicationAssociationsCommandInput,
    cb: (err: any, data?: DescribeApplicationAssociationsCommandOutput) => void
  ): void;
  describeApplicationAssociations(
    args: DescribeApplicationAssociationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeApplicationAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationsCommand}
   */
  describeApplications(): Promise<DescribeApplicationsCommandOutput>;
  describeApplications(
    args: DescribeApplicationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeApplicationsCommandOutput>;
  describeApplications(
    args: DescribeApplicationsCommandInput,
    cb: (err: any, data?: DescribeApplicationsCommandOutput) => void
  ): void;
  describeApplications(
    args: DescribeApplicationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeApplicationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBundleAssociationsCommand}
   */
  describeBundleAssociations(
    args: DescribeBundleAssociationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeBundleAssociationsCommandOutput>;
  describeBundleAssociations(
    args: DescribeBundleAssociationsCommandInput,
    cb: (err: any, data?: DescribeBundleAssociationsCommandOutput) => void
  ): void;
  describeBundleAssociations(
    args: DescribeBundleAssociationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeBundleAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientBrandingCommand}
   */
  describeClientBranding(
    args: DescribeClientBrandingCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeClientBrandingCommandOutput>;
  describeClientBranding(
    args: DescribeClientBrandingCommandInput,
    cb: (err: any, data?: DescribeClientBrandingCommandOutput) => void
  ): void;
  describeClientBranding(
    args: DescribeClientBrandingCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeClientBrandingCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientPropertiesCommand}
   */
  describeClientProperties(
    args: DescribeClientPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeClientPropertiesCommandOutput>;
  describeClientProperties(
    args: DescribeClientPropertiesCommandInput,
    cb: (err: any, data?: DescribeClientPropertiesCommandOutput) => void
  ): void;
  describeClientProperties(
    args: DescribeClientPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeClientPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConnectClientAddInsCommand}
   */
  describeConnectClientAddIns(
    args: DescribeConnectClientAddInsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeConnectClientAddInsCommandOutput>;
  describeConnectClientAddIns(
    args: DescribeConnectClientAddInsCommandInput,
    cb: (err: any, data?: DescribeConnectClientAddInsCommandOutput) => void
  ): void;
  describeConnectClientAddIns(
    args: DescribeConnectClientAddInsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeConnectClientAddInsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConnectionAliasesCommand}
   */
  describeConnectionAliases(): Promise<DescribeConnectionAliasesCommandOutput>;
  describeConnectionAliases(
    args: DescribeConnectionAliasesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeConnectionAliasesCommandOutput>;
  describeConnectionAliases(
    args: DescribeConnectionAliasesCommandInput,
    cb: (err: any, data?: DescribeConnectionAliasesCommandOutput) => void
  ): void;
  describeConnectionAliases(
    args: DescribeConnectionAliasesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeConnectionAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConnectionAliasPermissionsCommand}
   */
  describeConnectionAliasPermissions(
    args: DescribeConnectionAliasPermissionsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeConnectionAliasPermissionsCommandOutput>;
  describeConnectionAliasPermissions(
    args: DescribeConnectionAliasPermissionsCommandInput,
    cb: (err: any, data?: DescribeConnectionAliasPermissionsCommandOutput) => void
  ): void;
  describeConnectionAliasPermissions(
    args: DescribeConnectionAliasPermissionsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeConnectionAliasPermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomWorkspaceImageImportCommand}
   */
  describeCustomWorkspaceImageImport(
    args: DescribeCustomWorkspaceImageImportCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeCustomWorkspaceImageImportCommandOutput>;
  describeCustomWorkspaceImageImport(
    args: DescribeCustomWorkspaceImageImportCommandInput,
    cb: (err: any, data?: DescribeCustomWorkspaceImageImportCommandOutput) => void
  ): void;
  describeCustomWorkspaceImageImport(
    args: DescribeCustomWorkspaceImageImportCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeCustomWorkspaceImageImportCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageAssociationsCommand}
   */
  describeImageAssociations(
    args: DescribeImageAssociationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeImageAssociationsCommandOutput>;
  describeImageAssociations(
    args: DescribeImageAssociationsCommandInput,
    cb: (err: any, data?: DescribeImageAssociationsCommandOutput) => void
  ): void;
  describeImageAssociations(
    args: DescribeImageAssociationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeImageAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpGroupsCommand}
   */
  describeIpGroups(): Promise<DescribeIpGroupsCommandOutput>;
  describeIpGroups(
    args: DescribeIpGroupsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeIpGroupsCommandOutput>;
  describeIpGroups(
    args: DescribeIpGroupsCommandInput,
    cb: (err: any, data?: DescribeIpGroupsCommandOutput) => void
  ): void;
  describeIpGroups(
    args: DescribeIpGroupsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeIpGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTagsCommand}
   */
  describeTags(
    args: DescribeTagsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeTagsCommandOutput>;
  describeTags(
    args: DescribeTagsCommandInput,
    cb: (err: any, data?: DescribeTagsCommandOutput) => void
  ): void;
  describeTags(
    args: DescribeTagsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceAssociationsCommand}
   */
  describeWorkspaceAssociations(
    args: DescribeWorkspaceAssociationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspaceAssociationsCommandOutput>;
  describeWorkspaceAssociations(
    args: DescribeWorkspaceAssociationsCommandInput,
    cb: (err: any, data?: DescribeWorkspaceAssociationsCommandOutput) => void
  ): void;
  describeWorkspaceAssociations(
    args: DescribeWorkspaceAssociationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceBundlesCommand}
   */
  describeWorkspaceBundles(): Promise<DescribeWorkspaceBundlesCommandOutput>;
  describeWorkspaceBundles(
    args: DescribeWorkspaceBundlesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspaceBundlesCommandOutput>;
  describeWorkspaceBundles(
    args: DescribeWorkspaceBundlesCommandInput,
    cb: (err: any, data?: DescribeWorkspaceBundlesCommandOutput) => void
  ): void;
  describeWorkspaceBundles(
    args: DescribeWorkspaceBundlesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceBundlesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceDirectoriesCommand}
   */
  describeWorkspaceDirectories(): Promise<DescribeWorkspaceDirectoriesCommandOutput>;
  describeWorkspaceDirectories(
    args: DescribeWorkspaceDirectoriesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspaceDirectoriesCommandOutput>;
  describeWorkspaceDirectories(
    args: DescribeWorkspaceDirectoriesCommandInput,
    cb: (err: any, data?: DescribeWorkspaceDirectoriesCommandOutput) => void
  ): void;
  describeWorkspaceDirectories(
    args: DescribeWorkspaceDirectoriesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceDirectoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceImagePermissionsCommand}
   */
  describeWorkspaceImagePermissions(
    args: DescribeWorkspaceImagePermissionsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspaceImagePermissionsCommandOutput>;
  describeWorkspaceImagePermissions(
    args: DescribeWorkspaceImagePermissionsCommandInput,
    cb: (err: any, data?: DescribeWorkspaceImagePermissionsCommandOutput) => void
  ): void;
  describeWorkspaceImagePermissions(
    args: DescribeWorkspaceImagePermissionsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceImagePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceImagesCommand}
   */
  describeWorkspaceImages(): Promise<DescribeWorkspaceImagesCommandOutput>;
  describeWorkspaceImages(
    args: DescribeWorkspaceImagesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspaceImagesCommandOutput>;
  describeWorkspaceImages(
    args: DescribeWorkspaceImagesCommandInput,
    cb: (err: any, data?: DescribeWorkspaceImagesCommandOutput) => void
  ): void;
  describeWorkspaceImages(
    args: DescribeWorkspaceImagesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspacesCommand}
   */
  describeWorkspaces(): Promise<DescribeWorkspacesCommandOutput>;
  describeWorkspaces(
    args: DescribeWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspacesCommandOutput>;
  describeWorkspaces(
    args: DescribeWorkspacesCommandInput,
    cb: (err: any, data?: DescribeWorkspacesCommandOutput) => void
  ): void;
  describeWorkspaces(
    args: DescribeWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspacesConnectionStatusCommand}
   */
  describeWorkspacesConnectionStatus(): Promise<DescribeWorkspacesConnectionStatusCommandOutput>;
  describeWorkspacesConnectionStatus(
    args: DescribeWorkspacesConnectionStatusCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspacesConnectionStatusCommandOutput>;
  describeWorkspacesConnectionStatus(
    args: DescribeWorkspacesConnectionStatusCommandInput,
    cb: (err: any, data?: DescribeWorkspacesConnectionStatusCommandOutput) => void
  ): void;
  describeWorkspacesConnectionStatus(
    args: DescribeWorkspacesConnectionStatusCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspacesConnectionStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceSnapshotsCommand}
   */
  describeWorkspaceSnapshots(
    args: DescribeWorkspaceSnapshotsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspaceSnapshotsCommandOutput>;
  describeWorkspaceSnapshots(
    args: DescribeWorkspaceSnapshotsCommandInput,
    cb: (err: any, data?: DescribeWorkspaceSnapshotsCommandOutput) => void
  ): void;
  describeWorkspaceSnapshots(
    args: DescribeWorkspaceSnapshotsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspacesPoolsCommand}
   */
  describeWorkspacesPools(): Promise<DescribeWorkspacesPoolsCommandOutput>;
  describeWorkspacesPools(
    args: DescribeWorkspacesPoolsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspacesPoolsCommandOutput>;
  describeWorkspacesPools(
    args: DescribeWorkspacesPoolsCommandInput,
    cb: (err: any, data?: DescribeWorkspacesPoolsCommandOutput) => void
  ): void;
  describeWorkspacesPools(
    args: DescribeWorkspacesPoolsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspacesPoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspacesPoolSessionsCommand}
   */
  describeWorkspacesPoolSessions(
    args: DescribeWorkspacesPoolSessionsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DescribeWorkspacesPoolSessionsCommandOutput>;
  describeWorkspacesPoolSessions(
    args: DescribeWorkspacesPoolSessionsCommandInput,
    cb: (err: any, data?: DescribeWorkspacesPoolSessionsCommandOutput) => void
  ): void;
  describeWorkspacesPoolSessions(
    args: DescribeWorkspacesPoolSessionsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DescribeWorkspacesPoolSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateAccountModelsCommand}
   */
  disassociateAccountModels(
    args: DisassociateAccountModelsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DisassociateAccountModelsCommandOutput>;
  disassociateAccountModels(
    args: DisassociateAccountModelsCommandInput,
    cb: (err: any, data?: DisassociateAccountModelsCommandOutput) => void
  ): void;
  disassociateAccountModels(
    args: DisassociateAccountModelsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DisassociateAccountModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateConnectionAliasCommand}
   */
  disassociateConnectionAlias(
    args: DisassociateConnectionAliasCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DisassociateConnectionAliasCommandOutput>;
  disassociateConnectionAlias(
    args: DisassociateConnectionAliasCommandInput,
    cb: (err: any, data?: DisassociateConnectionAliasCommandOutput) => void
  ): void;
  disassociateConnectionAlias(
    args: DisassociateConnectionAliasCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DisassociateConnectionAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateIpGroupsCommand}
   */
  disassociateIpGroups(
    args: DisassociateIpGroupsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DisassociateIpGroupsCommandOutput>;
  disassociateIpGroups(
    args: DisassociateIpGroupsCommandInput,
    cb: (err: any, data?: DisassociateIpGroupsCommandOutput) => void
  ): void;
  disassociateIpGroups(
    args: DisassociateIpGroupsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DisassociateIpGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateWorkspaceAgenticConnectorsCommand}
   */
  disassociateWorkspaceAgenticConnectors(
    args: DisassociateWorkspaceAgenticConnectorsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DisassociateWorkspaceAgenticConnectorsCommandOutput>;
  disassociateWorkspaceAgenticConnectors(
    args: DisassociateWorkspaceAgenticConnectorsCommandInput,
    cb: (err: any, data?: DisassociateWorkspaceAgenticConnectorsCommandOutput) => void
  ): void;
  disassociateWorkspaceAgenticConnectors(
    args: DisassociateWorkspaceAgenticConnectorsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DisassociateWorkspaceAgenticConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateWorkspaceAgenticContextsCommand}
   */
  disassociateWorkspaceAgenticContexts(
    args: DisassociateWorkspaceAgenticContextsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DisassociateWorkspaceAgenticContextsCommandOutput>;
  disassociateWorkspaceAgenticContexts(
    args: DisassociateWorkspaceAgenticContextsCommandInput,
    cb: (err: any, data?: DisassociateWorkspaceAgenticContextsCommandOutput) => void
  ): void;
  disassociateWorkspaceAgenticContexts(
    args: DisassociateWorkspaceAgenticContextsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DisassociateWorkspaceAgenticContextsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateWorkspaceApplicationCommand}
   */
  disassociateWorkspaceApplication(
    args: DisassociateWorkspaceApplicationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DisassociateWorkspaceApplicationCommandOutput>;
  disassociateWorkspaceApplication(
    args: DisassociateWorkspaceApplicationCommandInput,
    cb: (err: any, data?: DisassociateWorkspaceApplicationCommandOutput) => void
  ): void;
  disassociateWorkspaceApplication(
    args: DisassociateWorkspaceApplicationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DisassociateWorkspaceApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateWorkspaceModelsCommand}
   */
  disassociateWorkspaceModels(
    args: DisassociateWorkspaceModelsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<DisassociateWorkspaceModelsCommandOutput>;
  disassociateWorkspaceModels(
    args: DisassociateWorkspaceModelsCommandInput,
    cb: (err: any, data?: DisassociateWorkspaceModelsCommandOutput) => void
  ): void;
  disassociateWorkspaceModels(
    args: DisassociateWorkspaceModelsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: DisassociateWorkspaceModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountLinkCommand}
   */
  getAccountLink(): Promise<GetAccountLinkCommandOutput>;
  getAccountLink(
    args: GetAccountLinkCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<GetAccountLinkCommandOutput>;
  getAccountLink(
    args: GetAccountLinkCommandInput,
    cb: (err: any, data?: GetAccountLinkCommandOutput) => void
  ): void;
  getAccountLink(
    args: GetAccountLinkCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: GetAccountLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgenticAccountSetupCommand}
   */
  getAgenticAccountSetup(): Promise<GetAgenticAccountSetupCommandOutput>;
  getAgenticAccountSetup(
    args: GetAgenticAccountSetupCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<GetAgenticAccountSetupCommandOutput>;
  getAgenticAccountSetup(
    args: GetAgenticAccountSetupCommandInput,
    cb: (err: any, data?: GetAgenticAccountSetupCommandOutput) => void
  ): void;
  getAgenticAccountSetup(
    args: GetAgenticAccountSetupCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: GetAgenticAccountSetupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgenticContextCommand}
   */
  getAgenticContext(
    args: GetAgenticContextCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<GetAgenticContextCommandOutput>;
  getAgenticContext(
    args: GetAgenticContextCommandInput,
    cb: (err: any, data?: GetAgenticContextCommandOutput) => void
  ): void;
  getAgenticContext(
    args: GetAgenticContextCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: GetAgenticContextCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgenticWorkspaceConfigurationCommand}
   */
  getAgenticWorkspaceConfiguration(
    args: GetAgenticWorkspaceConfigurationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<GetAgenticWorkspaceConfigurationCommandOutput>;
  getAgenticWorkspaceConfiguration(
    args: GetAgenticWorkspaceConfigurationCommandInput,
    cb: (err: any, data?: GetAgenticWorkspaceConfigurationCommandOutput) => void
  ): void;
  getAgenticWorkspaceConfiguration(
    args: GetAgenticWorkspaceConfigurationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: GetAgenticWorkspaceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportClientBrandingCommand}
   */
  importClientBranding(
    args: ImportClientBrandingCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ImportClientBrandingCommandOutput>;
  importClientBranding(
    args: ImportClientBrandingCommandInput,
    cb: (err: any, data?: ImportClientBrandingCommandOutput) => void
  ): void;
  importClientBranding(
    args: ImportClientBrandingCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ImportClientBrandingCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportCustomWorkspaceImageCommand}
   */
  importCustomWorkspaceImage(
    args: ImportCustomWorkspaceImageCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ImportCustomWorkspaceImageCommandOutput>;
  importCustomWorkspaceImage(
    args: ImportCustomWorkspaceImageCommandInput,
    cb: (err: any, data?: ImportCustomWorkspaceImageCommandOutput) => void
  ): void;
  importCustomWorkspaceImage(
    args: ImportCustomWorkspaceImageCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ImportCustomWorkspaceImageCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportWorkspaceImageCommand}
   */
  importWorkspaceImage(
    args: ImportWorkspaceImageCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ImportWorkspaceImageCommandOutput>;
  importWorkspaceImage(
    args: ImportWorkspaceImageCommandInput,
    cb: (err: any, data?: ImportWorkspaceImageCommandOutput) => void
  ): void;
  importWorkspaceImage(
    args: ImportWorkspaceImageCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ImportWorkspaceImageCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountLinksCommand}
   */
  listAccountLinks(): Promise<ListAccountLinksCommandOutput>;
  listAccountLinks(
    args: ListAccountLinksCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListAccountLinksCommandOutput>;
  listAccountLinks(
    args: ListAccountLinksCommandInput,
    cb: (err: any, data?: ListAccountLinksCommandOutput) => void
  ): void;
  listAccountLinks(
    args: ListAccountLinksCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListAccountLinksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountModelsCommand}
   */
  listAccountModels(): Promise<ListAccountModelsCommandOutput>;
  listAccountModels(
    args: ListAccountModelsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListAccountModelsCommandOutput>;
  listAccountModels(
    args: ListAccountModelsCommandInput,
    cb: (err: any, data?: ListAccountModelsCommandOutput) => void
  ): void;
  listAccountModels(
    args: ListAccountModelsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListAccountModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentEnforcedPoliciesCommand}
   */
  listAgentEnforcedPolicies(): Promise<ListAgentEnforcedPoliciesCommandOutput>;
  listAgentEnforcedPolicies(
    args: ListAgentEnforcedPoliciesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListAgentEnforcedPoliciesCommandOutput>;
  listAgentEnforcedPolicies(
    args: ListAgentEnforcedPoliciesCommandInput,
    cb: (err: any, data?: ListAgentEnforcedPoliciesCommandOutput) => void
  ): void;
  listAgentEnforcedPolicies(
    args: ListAgentEnforcedPoliciesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListAgentEnforcedPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgenticConnectorsCommand}
   */
  listAgenticConnectors(): Promise<ListAgenticConnectorsCommandOutput>;
  listAgenticConnectors(
    args: ListAgenticConnectorsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListAgenticConnectorsCommandOutput>;
  listAgenticConnectors(
    args: ListAgenticConnectorsCommandInput,
    cb: (err: any, data?: ListAgenticConnectorsCommandOutput) => void
  ): void;
  listAgenticConnectors(
    args: ListAgenticConnectorsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListAgenticConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgenticContextsCommand}
   */
  listAgenticContexts(): Promise<ListAgenticContextsCommandOutput>;
  listAgenticContexts(
    args: ListAgenticContextsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListAgenticContextsCommandOutput>;
  listAgenticContexts(
    args: ListAgenticContextsCommandInput,
    cb: (err: any, data?: ListAgenticContextsCommandOutput) => void
  ): void;
  listAgenticContexts(
    args: ListAgenticContextsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListAgenticContextsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgenticPersonaConfigurationsCommand}
   */
  listAgenticPersonaConfigurations(): Promise<ListAgenticPersonaConfigurationsCommandOutput>;
  listAgenticPersonaConfigurations(
    args: ListAgenticPersonaConfigurationsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListAgenticPersonaConfigurationsCommandOutput>;
  listAgenticPersonaConfigurations(
    args: ListAgenticPersonaConfigurationsCommandInput,
    cb: (err: any, data?: ListAgenticPersonaConfigurationsCommandOutput) => void
  ): void;
  listAgenticPersonaConfigurations(
    args: ListAgenticPersonaConfigurationsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListAgenticPersonaConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAvailableManagementCidrRangesCommand}
   */
  listAvailableManagementCidrRanges(
    args: ListAvailableManagementCidrRangesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListAvailableManagementCidrRangesCommandOutput>;
  listAvailableManagementCidrRanges(
    args: ListAvailableManagementCidrRangesCommandInput,
    cb: (err: any, data?: ListAvailableManagementCidrRangesCommandOutput) => void
  ): void;
  listAvailableManagementCidrRanges(
    args: ListAvailableManagementCidrRangesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListAvailableManagementCidrRangesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSupportedModelsCommand}
   */
  listSupportedModels(): Promise<ListSupportedModelsCommandOutput>;
  listSupportedModels(
    args: ListSupportedModelsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListSupportedModelsCommandOutput>;
  listSupportedModels(
    args: ListSupportedModelsCommandInput,
    cb: (err: any, data?: ListSupportedModelsCommandOutput) => void
  ): void;
  listSupportedModels(
    args: ListSupportedModelsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListSupportedModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspaceEnforcedPoliciesCommand}
   */
  listWorkspaceEnforcedPolicies(): Promise<ListWorkspaceEnforcedPoliciesCommandOutput>;
  listWorkspaceEnforcedPolicies(
    args: ListWorkspaceEnforcedPoliciesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ListWorkspaceEnforcedPoliciesCommandOutput>;
  listWorkspaceEnforcedPolicies(
    args: ListWorkspaceEnforcedPoliciesCommandInput,
    cb: (err: any, data?: ListWorkspaceEnforcedPoliciesCommandOutput) => void
  ): void;
  listWorkspaceEnforcedPolicies(
    args: ListWorkspaceEnforcedPoliciesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ListWorkspaceEnforcedPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link MigrateWorkspaceCommand}
   */
  migrateWorkspace(
    args: MigrateWorkspaceCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<MigrateWorkspaceCommandOutput>;
  migrateWorkspace(
    args: MigrateWorkspaceCommandInput,
    cb: (err: any, data?: MigrateWorkspaceCommandOutput) => void
  ): void;
  migrateWorkspace(
    args: MigrateWorkspaceCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: MigrateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyAccountCommand}
   */
  modifyAccount(): Promise<ModifyAccountCommandOutput>;
  modifyAccount(
    args: ModifyAccountCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyAccountCommandOutput>;
  modifyAccount(
    args: ModifyAccountCommandInput,
    cb: (err: any, data?: ModifyAccountCommandOutput) => void
  ): void;
  modifyAccount(
    args: ModifyAccountCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyCertificateBasedAuthPropertiesCommand}
   */
  modifyCertificateBasedAuthProperties(
    args: ModifyCertificateBasedAuthPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyCertificateBasedAuthPropertiesCommandOutput>;
  modifyCertificateBasedAuthProperties(
    args: ModifyCertificateBasedAuthPropertiesCommandInput,
    cb: (err: any, data?: ModifyCertificateBasedAuthPropertiesCommandOutput) => void
  ): void;
  modifyCertificateBasedAuthProperties(
    args: ModifyCertificateBasedAuthPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyCertificateBasedAuthPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyClientPropertiesCommand}
   */
  modifyClientProperties(
    args: ModifyClientPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyClientPropertiesCommandOutput>;
  modifyClientProperties(
    args: ModifyClientPropertiesCommandInput,
    cb: (err: any, data?: ModifyClientPropertiesCommandOutput) => void
  ): void;
  modifyClientProperties(
    args: ModifyClientPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyClientPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyEndpointEncryptionModeCommand}
   */
  modifyEndpointEncryptionMode(
    args: ModifyEndpointEncryptionModeCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyEndpointEncryptionModeCommandOutput>;
  modifyEndpointEncryptionMode(
    args: ModifyEndpointEncryptionModeCommandInput,
    cb: (err: any, data?: ModifyEndpointEncryptionModeCommandOutput) => void
  ): void;
  modifyEndpointEncryptionMode(
    args: ModifyEndpointEncryptionModeCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyEndpointEncryptionModeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySamlPropertiesCommand}
   */
  modifySamlProperties(
    args: ModifySamlPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifySamlPropertiesCommandOutput>;
  modifySamlProperties(
    args: ModifySamlPropertiesCommandInput,
    cb: (err: any, data?: ModifySamlPropertiesCommandOutput) => void
  ): void;
  modifySamlProperties(
    args: ModifySamlPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifySamlPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySelfservicePermissionsCommand}
   */
  modifySelfservicePermissions(
    args: ModifySelfservicePermissionsCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifySelfservicePermissionsCommandOutput>;
  modifySelfservicePermissions(
    args: ModifySelfservicePermissionsCommandInput,
    cb: (err: any, data?: ModifySelfservicePermissionsCommandOutput) => void
  ): void;
  modifySelfservicePermissions(
    args: ModifySelfservicePermissionsCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifySelfservicePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyStreamingPropertiesCommand}
   */
  modifyStreamingProperties(
    args: ModifyStreamingPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyStreamingPropertiesCommandOutput>;
  modifyStreamingProperties(
    args: ModifyStreamingPropertiesCommandInput,
    cb: (err: any, data?: ModifyStreamingPropertiesCommandOutput) => void
  ): void;
  modifyStreamingProperties(
    args: ModifyStreamingPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyStreamingPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyWorkspaceAccessPropertiesCommand}
   */
  modifyWorkspaceAccessProperties(
    args: ModifyWorkspaceAccessPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyWorkspaceAccessPropertiesCommandOutput>;
  modifyWorkspaceAccessProperties(
    args: ModifyWorkspaceAccessPropertiesCommandInput,
    cb: (err: any, data?: ModifyWorkspaceAccessPropertiesCommandOutput) => void
  ): void;
  modifyWorkspaceAccessProperties(
    args: ModifyWorkspaceAccessPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyWorkspaceAccessPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyWorkspaceCreationPropertiesCommand}
   */
  modifyWorkspaceCreationProperties(
    args: ModifyWorkspaceCreationPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyWorkspaceCreationPropertiesCommandOutput>;
  modifyWorkspaceCreationProperties(
    args: ModifyWorkspaceCreationPropertiesCommandInput,
    cb: (err: any, data?: ModifyWorkspaceCreationPropertiesCommandOutput) => void
  ): void;
  modifyWorkspaceCreationProperties(
    args: ModifyWorkspaceCreationPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyWorkspaceCreationPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyWorkspaceIamPropertiesCommand}
   */
  modifyWorkspaceIamProperties(
    args: ModifyWorkspaceIamPropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyWorkspaceIamPropertiesCommandOutput>;
  modifyWorkspaceIamProperties(
    args: ModifyWorkspaceIamPropertiesCommandInput,
    cb: (err: any, data?: ModifyWorkspaceIamPropertiesCommandOutput) => void
  ): void;
  modifyWorkspaceIamProperties(
    args: ModifyWorkspaceIamPropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyWorkspaceIamPropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyWorkspacePropertiesCommand}
   */
  modifyWorkspaceProperties(
    args: ModifyWorkspacePropertiesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyWorkspacePropertiesCommandOutput>;
  modifyWorkspaceProperties(
    args: ModifyWorkspacePropertiesCommandInput,
    cb: (err: any, data?: ModifyWorkspacePropertiesCommandOutput) => void
  ): void;
  modifyWorkspaceProperties(
    args: ModifyWorkspacePropertiesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyWorkspacePropertiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyWorkspaceStateCommand}
   */
  modifyWorkspaceState(
    args: ModifyWorkspaceStateCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<ModifyWorkspaceStateCommandOutput>;
  modifyWorkspaceState(
    args: ModifyWorkspaceStateCommandInput,
    cb: (err: any, data?: ModifyWorkspaceStateCommandOutput) => void
  ): void;
  modifyWorkspaceState(
    args: ModifyWorkspaceStateCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: ModifyWorkspaceStateCommandOutput) => void
  ): void;

  /**
   * @see {@link RebootWorkspacesCommand}
   */
  rebootWorkspaces(
    args: RebootWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<RebootWorkspacesCommandOutput>;
  rebootWorkspaces(
    args: RebootWorkspacesCommandInput,
    cb: (err: any, data?: RebootWorkspacesCommandOutput) => void
  ): void;
  rebootWorkspaces(
    args: RebootWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: RebootWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link RebuildWorkspacesCommand}
   */
  rebuildWorkspaces(
    args: RebuildWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<RebuildWorkspacesCommandOutput>;
  rebuildWorkspaces(
    args: RebuildWorkspacesCommandInput,
    cb: (err: any, data?: RebuildWorkspacesCommandOutput) => void
  ): void;
  rebuildWorkspaces(
    args: RebuildWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: RebuildWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterWorkspaceDirectoryCommand}
   */
  registerWorkspaceDirectory(): Promise<RegisterWorkspaceDirectoryCommandOutput>;
  registerWorkspaceDirectory(
    args: RegisterWorkspaceDirectoryCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<RegisterWorkspaceDirectoryCommandOutput>;
  registerWorkspaceDirectory(
    args: RegisterWorkspaceDirectoryCommandInput,
    cb: (err: any, data?: RegisterWorkspaceDirectoryCommandOutput) => void
  ): void;
  registerWorkspaceDirectory(
    args: RegisterWorkspaceDirectoryCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: RegisterWorkspaceDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectAccountLinkInvitationCommand}
   */
  rejectAccountLinkInvitation(
    args: RejectAccountLinkInvitationCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<RejectAccountLinkInvitationCommandOutput>;
  rejectAccountLinkInvitation(
    args: RejectAccountLinkInvitationCommandInput,
    cb: (err: any, data?: RejectAccountLinkInvitationCommandOutput) => void
  ): void;
  rejectAccountLinkInvitation(
    args: RejectAccountLinkInvitationCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: RejectAccountLinkInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreWorkspaceCommand}
   */
  restoreWorkspace(
    args: RestoreWorkspaceCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<RestoreWorkspaceCommandOutput>;
  restoreWorkspace(
    args: RestoreWorkspaceCommandInput,
    cb: (err: any, data?: RestoreWorkspaceCommandOutput) => void
  ): void;
  restoreWorkspace(
    args: RestoreWorkspaceCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: RestoreWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeIpRulesCommand}
   */
  revokeIpRules(
    args: RevokeIpRulesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<RevokeIpRulesCommandOutput>;
  revokeIpRules(
    args: RevokeIpRulesCommandInput,
    cb: (err: any, data?: RevokeIpRulesCommandOutput) => void
  ): void;
  revokeIpRules(
    args: RevokeIpRulesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: RevokeIpRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAgenticAccountSetupCommand}
   */
  startAgenticAccountSetup(): Promise<StartAgenticAccountSetupCommandOutput>;
  startAgenticAccountSetup(
    args: StartAgenticAccountSetupCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<StartAgenticAccountSetupCommandOutput>;
  startAgenticAccountSetup(
    args: StartAgenticAccountSetupCommandInput,
    cb: (err: any, data?: StartAgenticAccountSetupCommandOutput) => void
  ): void;
  startAgenticAccountSetup(
    args: StartAgenticAccountSetupCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: StartAgenticAccountSetupCommandOutput) => void
  ): void;

  /**
   * @see {@link StartWorkspacesCommand}
   */
  startWorkspaces(
    args: StartWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<StartWorkspacesCommandOutput>;
  startWorkspaces(
    args: StartWorkspacesCommandInput,
    cb: (err: any, data?: StartWorkspacesCommandOutput) => void
  ): void;
  startWorkspaces(
    args: StartWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: StartWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartWorkspacesPoolCommand}
   */
  startWorkspacesPool(
    args: StartWorkspacesPoolCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<StartWorkspacesPoolCommandOutput>;
  startWorkspacesPool(
    args: StartWorkspacesPoolCommandInput,
    cb: (err: any, data?: StartWorkspacesPoolCommandOutput) => void
  ): void;
  startWorkspacesPool(
    args: StartWorkspacesPoolCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: StartWorkspacesPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link StopWorkspacesCommand}
   */
  stopWorkspaces(
    args: StopWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<StopWorkspacesCommandOutput>;
  stopWorkspaces(
    args: StopWorkspacesCommandInput,
    cb: (err: any, data?: StopWorkspacesCommandOutput) => void
  ): void;
  stopWorkspaces(
    args: StopWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: StopWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link StopWorkspacesPoolCommand}
   */
  stopWorkspacesPool(
    args: StopWorkspacesPoolCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<StopWorkspacesPoolCommandOutput>;
  stopWorkspacesPool(
    args: StopWorkspacesPoolCommandInput,
    cb: (err: any, data?: StopWorkspacesPoolCommandOutput) => void
  ): void;
  stopWorkspacesPool(
    args: StopWorkspacesPoolCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: StopWorkspacesPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateWorkspacesCommand}
   */
  terminateWorkspaces(
    args: TerminateWorkspacesCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<TerminateWorkspacesCommandOutput>;
  terminateWorkspaces(
    args: TerminateWorkspacesCommandInput,
    cb: (err: any, data?: TerminateWorkspacesCommandOutput) => void
  ): void;
  terminateWorkspaces(
    args: TerminateWorkspacesCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: TerminateWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateWorkspacesPoolCommand}
   */
  terminateWorkspacesPool(
    args: TerminateWorkspacesPoolCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<TerminateWorkspacesPoolCommandOutput>;
  terminateWorkspacesPool(
    args: TerminateWorkspacesPoolCommandInput,
    cb: (err: any, data?: TerminateWorkspacesPoolCommandOutput) => void
  ): void;
  terminateWorkspacesPool(
    args: TerminateWorkspacesPoolCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: TerminateWorkspacesPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateWorkspacesPoolSessionCommand}
   */
  terminateWorkspacesPoolSession(
    args: TerminateWorkspacesPoolSessionCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<TerminateWorkspacesPoolSessionCommandOutput>;
  terminateWorkspacesPoolSession(
    args: TerminateWorkspacesPoolSessionCommandInput,
    cb: (err: any, data?: TerminateWorkspacesPoolSessionCommandOutput) => void
  ): void;
  terminateWorkspacesPoolSession(
    args: TerminateWorkspacesPoolSessionCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: TerminateWorkspacesPoolSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAgenticConnectorActivationStatusCommand}
   */
  updateAgenticConnectorActivationStatus(
    args: UpdateAgenticConnectorActivationStatusCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<UpdateAgenticConnectorActivationStatusCommandOutput>;
  updateAgenticConnectorActivationStatus(
    args: UpdateAgenticConnectorActivationStatusCommandInput,
    cb: (err: any, data?: UpdateAgenticConnectorActivationStatusCommandOutput) => void
  ): void;
  updateAgenticConnectorActivationStatus(
    args: UpdateAgenticConnectorActivationStatusCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: UpdateAgenticConnectorActivationStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectClientAddInCommand}
   */
  updateConnectClientAddIn(
    args: UpdateConnectClientAddInCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<UpdateConnectClientAddInCommandOutput>;
  updateConnectClientAddIn(
    args: UpdateConnectClientAddInCommandInput,
    cb: (err: any, data?: UpdateConnectClientAddInCommandOutput) => void
  ): void;
  updateConnectClientAddIn(
    args: UpdateConnectClientAddInCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: UpdateConnectClientAddInCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectionAliasPermissionCommand}
   */
  updateConnectionAliasPermission(
    args: UpdateConnectionAliasPermissionCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<UpdateConnectionAliasPermissionCommandOutput>;
  updateConnectionAliasPermission(
    args: UpdateConnectionAliasPermissionCommandInput,
    cb: (err: any, data?: UpdateConnectionAliasPermissionCommandOutput) => void
  ): void;
  updateConnectionAliasPermission(
    args: UpdateConnectionAliasPermissionCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: UpdateConnectionAliasPermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRulesOfIpGroupCommand}
   */
  updateRulesOfIpGroup(
    args: UpdateRulesOfIpGroupCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<UpdateRulesOfIpGroupCommandOutput>;
  updateRulesOfIpGroup(
    args: UpdateRulesOfIpGroupCommandInput,
    cb: (err: any, data?: UpdateRulesOfIpGroupCommandOutput) => void
  ): void;
  updateRulesOfIpGroup(
    args: UpdateRulesOfIpGroupCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: UpdateRulesOfIpGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceBundleCommand}
   */
  updateWorkspaceBundle(): Promise<UpdateWorkspaceBundleCommandOutput>;
  updateWorkspaceBundle(
    args: UpdateWorkspaceBundleCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<UpdateWorkspaceBundleCommandOutput>;
  updateWorkspaceBundle(
    args: UpdateWorkspaceBundleCommandInput,
    cb: (err: any, data?: UpdateWorkspaceBundleCommandOutput) => void
  ): void;
  updateWorkspaceBundle(
    args: UpdateWorkspaceBundleCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceBundleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceImagePermissionCommand}
   */
  updateWorkspaceImagePermission(
    args: UpdateWorkspaceImagePermissionCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<UpdateWorkspaceImagePermissionCommandOutput>;
  updateWorkspaceImagePermission(
    args: UpdateWorkspaceImagePermissionCommandInput,
    cb: (err: any, data?: UpdateWorkspaceImagePermissionCommandOutput) => void
  ): void;
  updateWorkspaceImagePermission(
    args: UpdateWorkspaceImagePermissionCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceImagePermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspacesPoolCommand}
   */
  updateWorkspacesPool(
    args: UpdateWorkspacesPoolCommandInput,
    options?: WorkSpacesRequestOptions
  ): Promise<UpdateWorkspacesPoolCommandOutput>;
  updateWorkspacesPool(
    args: UpdateWorkspacesPoolCommandInput,
    cb: (err: any, data?: UpdateWorkspacesPoolCommandOutput) => void
  ): void;
  updateWorkspacesPool(
    args: UpdateWorkspacesPoolCommandInput,
    options: WorkSpacesRequestOptions,
    cb: (err: any, data?: UpdateWorkspacesPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeApplicationAssociationsCommandOutput}.
   */
  paginateDescribeApplicationAssociations(
    args: DescribeApplicationAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeApplicationAssociationsCommandOutput>;

  /**
   * @see {@link DescribeApplicationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeApplicationsCommandOutput}.
   */
  paginateDescribeApplications(
    args?: DescribeApplicationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeApplicationsCommandOutput>;

  /**
   * @see {@link DescribeWorkspaceBundlesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeWorkspaceBundlesCommandOutput}.
   */
  paginateDescribeWorkspaceBundles(
    args?: DescribeWorkspaceBundlesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeWorkspaceBundlesCommandOutput, NonNullable<DescribeWorkspaceBundlesCommandOutput["Bundles"]>[number]>;

  /**
   * @see {@link DescribeWorkspaceDirectoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeWorkspaceDirectoriesCommandOutput}.
   */
  paginateDescribeWorkspaceDirectories(
    args?: DescribeWorkspaceDirectoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeWorkspaceDirectoriesCommandOutput, NonNullable<DescribeWorkspaceDirectoriesCommandOutput["Directories"]>[number]>;

  /**
   * @see {@link DescribeWorkspacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeWorkspacesCommandOutput}.
   */
  paginateDescribeWorkspaces(
    args?: DescribeWorkspacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeWorkspacesCommandOutput, NonNullable<DescribeWorkspacesCommandOutput["Workspaces"]>[number]>;

  /**
   * @see {@link ListAccountLinksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountLinksCommandOutput}.
   */
  paginateListAccountLinks(
    args?: ListAccountLinksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccountLinksCommandOutput, NonNullable<ListAccountLinksCommandOutput["AccountLinks"]>[number]>;

  /**
   * @see {@link ListAccountModelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountModelsCommandOutput}.
   */
  paginateListAccountModels(
    args?: ListAccountModelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccountModelsCommandOutput, NonNullable<ListAccountModelsCommandOutput["Models"]>[number]>;

  /**
   * @see {@link ListAgentEnforcedPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentEnforcedPoliciesCommandOutput}.
   */
  paginateListAgentEnforcedPolicies(
    args?: ListAgentEnforcedPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentEnforcedPoliciesCommandOutput, NonNullable<ListAgentEnforcedPoliciesCommandOutput["PolicySummaries"]>[number]>;

  /**
   * @see {@link ListAgenticConnectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgenticConnectorsCommandOutput}.
   */
  paginateListAgenticConnectors(
    args?: ListAgenticConnectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgenticConnectorsCommandOutput, NonNullable<ListAgenticConnectorsCommandOutput["AgenticConnectorSummaries"]>[number]>;

  /**
   * @see {@link ListAgenticContextsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgenticContextsCommandOutput}.
   */
  paginateListAgenticContexts(
    args?: ListAgenticContextsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgenticContextsCommandOutput, NonNullable<ListAgenticContextsCommandOutput["AgenticContextSummaries"]>[number]>;

  /**
   * @see {@link ListAgenticPersonaConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgenticPersonaConfigurationsCommandOutput}.
   */
  paginateListAgenticPersonaConfigurations(
    args?: ListAgenticPersonaConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgenticPersonaConfigurationsCommandOutput, NonNullable<ListAgenticPersonaConfigurationsCommandOutput["AgenticPersonaConfigurationSummaries"]>[number]>;

  /**
   * @see {@link ListSupportedModelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSupportedModelsCommandOutput}.
   */
  paginateListSupportedModels(
    args?: ListSupportedModelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSupportedModelsCommandOutput, NonNullable<ListSupportedModelsCommandOutput["ModelSummaries"]>[number]>;

  /**
   * @see {@link ListWorkspaceEnforcedPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspaceEnforcedPoliciesCommandOutput}.
   */
  paginateListWorkspaceEnforcedPolicies(
    args?: ListWorkspaceEnforcedPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspaceEnforcedPoliciesCommandOutput, NonNullable<ListWorkspaceEnforcedPoliciesCommandOutput["PolicySummaries"]>[number]>;
}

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
export class WorkSpaces extends WorkSpacesClient implements WorkSpaces {}
createAggregatedClient(commands, WorkSpaces, { paginators });
