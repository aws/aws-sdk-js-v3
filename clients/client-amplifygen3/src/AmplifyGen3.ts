// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { AmplifyGen3Client } from "./AmplifyGen3Client";
import {
  type AcceptForkPullRequestDeploymentCommandInput,
  type AcceptForkPullRequestDeploymentCommandOutput,
  AcceptForkPullRequestDeploymentCommand,
} from "./commands/AcceptForkPullRequestDeploymentCommand";
import {
  type CancelGradualRolloutCommandInput,
  type CancelGradualRolloutCommandOutput,
  CancelGradualRolloutCommand,
} from "./commands/CancelGradualRolloutCommand";
import { type CreateAppCommandInput, type CreateAppCommandOutput, CreateAppCommand } from "./commands/CreateAppCommand";
import {
  type CreateDeploymentCommandInput,
  type CreateDeploymentCommandOutput,
  CreateDeploymentCommand,
} from "./commands/CreateDeploymentCommand";
import {
  type CreateDomainAssociationCommandInput,
  type CreateDomainAssociationCommandOutput,
  CreateDomainAssociationCommand,
} from "./commands/CreateDomainAssociationCommand";
import {
  type CreateEnvironmentCommandInput,
  type CreateEnvironmentCommandOutput,
  CreateEnvironmentCommand,
} from "./commands/CreateEnvironmentCommand";
import {
  type CreateIntegrationConfigurationCommandInput,
  type CreateIntegrationConfigurationCommandOutput,
  CreateIntegrationConfigurationCommand,
} from "./commands/CreateIntegrationConfigurationCommand";
import {
  type CreateIntegrationConnectionCommandInput,
  type CreateIntegrationConnectionCommandOutput,
  CreateIntegrationConnectionCommand,
} from "./commands/CreateIntegrationConnectionCommand";
import {
  type CreateNetworkConnectorCommandInput,
  type CreateNetworkConnectorCommandOutput,
  CreateNetworkConnectorCommand,
} from "./commands/CreateNetworkConnectorCommand";
import {
  type CreateSourceUploadCommandInput,
  type CreateSourceUploadCommandOutput,
  CreateSourceUploadCommand,
} from "./commands/CreateSourceUploadCommand";
import {
  type DeleteAliasCommandInput,
  type DeleteAliasCommandOutput,
  DeleteAliasCommand,
} from "./commands/DeleteAliasCommand";
import { type DeleteAppCommandInput, type DeleteAppCommandOutput, DeleteAppCommand } from "./commands/DeleteAppCommand";
import {
  type DeleteBackendFromAppCommandInput,
  type DeleteBackendFromAppCommandOutput,
  DeleteBackendFromAppCommand,
} from "./commands/DeleteBackendFromAppCommand";
import {
  type DeleteBranchCommandInput,
  type DeleteBranchCommandOutput,
  DeleteBranchCommand,
} from "./commands/DeleteBranchCommand";
import {
  type DeleteDeploymentCommandInput,
  type DeleteDeploymentCommandOutput,
  DeleteDeploymentCommand,
} from "./commands/DeleteDeploymentCommand";
import {
  type DeleteDomainAssociationCommandInput,
  type DeleteDomainAssociationCommandOutput,
  DeleteDomainAssociationCommand,
} from "./commands/DeleteDomainAssociationCommand";
import {
  type DeleteEnvironmentCommandInput,
  type DeleteEnvironmentCommandOutput,
  DeleteEnvironmentCommand,
} from "./commands/DeleteEnvironmentCommand";
import {
  type DeleteEnvironmentVariablesCommandInput,
  type DeleteEnvironmentVariablesCommandOutput,
  DeleteEnvironmentVariablesCommand,
} from "./commands/DeleteEnvironmentVariablesCommand";
import {
  type DeleteGitConnectionCommandInput,
  type DeleteGitConnectionCommandOutput,
  DeleteGitConnectionCommand,
} from "./commands/DeleteGitConnectionCommand";
import {
  type DeleteIdentityProviderConfigCommandInput,
  type DeleteIdentityProviderConfigCommandOutput,
  DeleteIdentityProviderConfigCommand,
} from "./commands/DeleteIdentityProviderConfigCommand";
import {
  type DeleteIntegrationConfigurationCommandInput,
  type DeleteIntegrationConfigurationCommandOutput,
  DeleteIntegrationConfigurationCommand,
} from "./commands/DeleteIntegrationConfigurationCommand";
import {
  type DeleteIntegrationConnectionCommandInput,
  type DeleteIntegrationConnectionCommandOutput,
  DeleteIntegrationConnectionCommand,
} from "./commands/DeleteIntegrationConnectionCommand";
import {
  type DeleteNetworkConnectorCommandInput,
  type DeleteNetworkConnectorCommandOutput,
  DeleteNetworkConnectorCommand,
} from "./commands/DeleteNetworkConnectorCommand";
import {
  type DeleteSourceUploadCommandInput,
  type DeleteSourceUploadCommandOutput,
  DeleteSourceUploadCommand,
} from "./commands/DeleteSourceUploadCommand";
import {
  type DisableAccessControlCommandInput,
  type DisableAccessControlCommandOutput,
  DisableAccessControlCommand,
} from "./commands/DisableAccessControlCommand";
import {
  type EnableAccessControlCommandInput,
  type EnableAccessControlCommandOutput,
  EnableAccessControlCommand,
} from "./commands/EnableAccessControlCommand";
import {
  type GetAccessControlCommandInput,
  type GetAccessControlCommandOutput,
  GetAccessControlCommand,
} from "./commands/GetAccessControlCommand";
import { type GetAliasCommandInput, type GetAliasCommandOutput, GetAliasCommand } from "./commands/GetAliasCommand";
import { type GetApiKeyCommandInput, type GetApiKeyCommandOutput, GetApiKeyCommand } from "./commands/GetApiKeyCommand";
import { type GetAppCommandInput, type GetAppCommandOutput, GetAppCommand } from "./commands/GetAppCommand";
import { type GetBranchCommandInput, type GetBranchCommandOutput, GetBranchCommand } from "./commands/GetBranchCommand";
import {
  type GetDeploymentCommandInput,
  type GetDeploymentCommandOutput,
  GetDeploymentCommand,
} from "./commands/GetDeploymentCommand";
import {
  type GetDomainAssociationCommandInput,
  type GetDomainAssociationCommandOutput,
  GetDomainAssociationCommand,
} from "./commands/GetDomainAssociationCommand";
import {
  type GetDomainConnectUrlCommandInput,
  type GetDomainConnectUrlCommandOutput,
  GetDomainConnectUrlCommand,
} from "./commands/GetDomainConnectUrlCommand";
import {
  type GetEnvironmentCommandInput,
  type GetEnvironmentCommandOutput,
  GetEnvironmentCommand,
} from "./commands/GetEnvironmentCommand";
import {
  type GetEnvironmentsForNetworkConnectorCommandInput,
  type GetEnvironmentsForNetworkConnectorCommandOutput,
  GetEnvironmentsForNetworkConnectorCommand,
} from "./commands/GetEnvironmentsForNetworkConnectorCommand";
import { type GetFileCommandInput, type GetFileCommandOutput, GetFileCommand } from "./commands/GetFileCommand";
import { type GetFolderCommandInput, type GetFolderCommandOutput, GetFolderCommand } from "./commands/GetFolderCommand";
import {
  type GetIdentityProviderConfigCommandInput,
  type GetIdentityProviderConfigCommandOutput,
  GetIdentityProviderConfigCommand,
} from "./commands/GetIdentityProviderConfigCommand";
import {
  type GetIntegrationConfigurationCommandInput,
  type GetIntegrationConfigurationCommandOutput,
  GetIntegrationConfigurationCommand,
} from "./commands/GetIntegrationConfigurationCommand";
import {
  type GetIntegrationConnectionCommandInput,
  type GetIntegrationConnectionCommandOutput,
  GetIntegrationConnectionCommand,
} from "./commands/GetIntegrationConnectionCommand";
import {
  type GetNetworkConnectorCommandInput,
  type GetNetworkConnectorCommandOutput,
  GetNetworkConnectorCommand,
} from "./commands/GetNetworkConnectorCommand";
import {
  type GetRestoreWindowCommandInput,
  type GetRestoreWindowCommandOutput,
  GetRestoreWindowCommand,
} from "./commands/GetRestoreWindowCommand";
import {
  type GetSourceUploadCommandInput,
  type GetSourceUploadCommandOutput,
  GetSourceUploadCommand,
} from "./commands/GetSourceUploadCommand";
import {
  type ListAccessControlsCommandInput,
  type ListAccessControlsCommandOutput,
  ListAccessControlsCommand,
} from "./commands/ListAccessControlsCommand";
import {
  type ListAliasesCommandInput,
  type ListAliasesCommandOutput,
  ListAliasesCommand,
} from "./commands/ListAliasesCommand";
import {
  type ListApiKeysCommandInput,
  type ListApiKeysCommandOutput,
  ListApiKeysCommand,
} from "./commands/ListApiKeysCommand";
import { type ListAppsCommandInput, type ListAppsCommandOutput, ListAppsCommand } from "./commands/ListAppsCommand";
import {
  type ListBranchesCommandInput,
  type ListBranchesCommandOutput,
  ListBranchesCommand,
} from "./commands/ListBranchesCommand";
import {
  type ListDeploymentsForAppCommandInput,
  type ListDeploymentsForAppCommandOutput,
  ListDeploymentsForAppCommand,
} from "./commands/ListDeploymentsForAppCommand";
import {
  type ListDeploymentsForEnvironmentCommandInput,
  type ListDeploymentsForEnvironmentCommandOutput,
  ListDeploymentsForEnvironmentCommand,
} from "./commands/ListDeploymentsForEnvironmentCommand";
import {
  type ListDomainAssociationsForAccountCommandInput,
  type ListDomainAssociationsForAccountCommandOutput,
  ListDomainAssociationsForAccountCommand,
} from "./commands/ListDomainAssociationsForAccountCommand";
import {
  type ListDomainAssociationsForAppCommandInput,
  type ListDomainAssociationsForAppCommandOutput,
  ListDomainAssociationsForAppCommand,
} from "./commands/ListDomainAssociationsForAppCommand";
import {
  type ListEnvironmentsCommandInput,
  type ListEnvironmentsCommandOutput,
  ListEnvironmentsCommand,
} from "./commands/ListEnvironmentsCommand";
import {
  type ListEnvironmentVariablesCommandInput,
  type ListEnvironmentVariablesCommandOutput,
  ListEnvironmentVariablesCommand,
} from "./commands/ListEnvironmentVariablesCommand";
import {
  type ListGitBranchesCommandInput,
  type ListGitBranchesCommandOutput,
  ListGitBranchesCommand,
} from "./commands/ListGitBranchesCommand";
import {
  type ListGitConnectionsCommandInput,
  type ListGitConnectionsCommandOutput,
  ListGitConnectionsCommand,
} from "./commands/ListGitConnectionsCommand";
import {
  type ListIntegrationConfigurationsCommandInput,
  type ListIntegrationConfigurationsCommandOutput,
  ListIntegrationConfigurationsCommand,
} from "./commands/ListIntegrationConfigurationsCommand";
import {
  type ListIntegrationConnectionsCommandInput,
  type ListIntegrationConnectionsCommandOutput,
  ListIntegrationConnectionsCommand,
} from "./commands/ListIntegrationConnectionsCommand";
import {
  type ListIntegrationTypesCommandInput,
  type ListIntegrationTypesCommandOutput,
  ListIntegrationTypesCommand,
} from "./commands/ListIntegrationTypesCommand";
import {
  type ListNetworkConnectorsCommandInput,
  type ListNetworkConnectorsCommandOutput,
  ListNetworkConnectorsCommand,
} from "./commands/ListNetworkConnectorsCommand";
import {
  type ListPlanViolationsCommandInput,
  type ListPlanViolationsCommandOutput,
  ListPlanViolationsCommand,
} from "./commands/ListPlanViolationsCommand";
import {
  type ListRepositoriesCommandInput,
  type ListRepositoriesCommandOutput,
  ListRepositoriesCommand,
} from "./commands/ListRepositoriesCommand";
import {
  type ListSourceUploadsCommandInput,
  type ListSourceUploadsCommandOutput,
  ListSourceUploadsCommand,
} from "./commands/ListSourceUploadsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutEnvironmentVariablesCommandInput,
  type PutEnvironmentVariablesCommandOutput,
  PutEnvironmentVariablesCommand,
} from "./commands/PutEnvironmentVariablesCommand";
import {
  type PutIdentityProviderConfigCommandInput,
  type PutIdentityProviderConfigCommandOutput,
  PutIdentityProviderConfigCommand,
} from "./commands/PutIdentityProviderConfigCommand";
import {
  type ResetCacheCommandInput,
  type ResetCacheCommandOutput,
  ResetCacheCommand,
} from "./commands/ResetCacheCommand";
import {
  type RestoreBranchCommandInput,
  type RestoreBranchCommandOutput,
  RestoreBranchCommand,
} from "./commands/RestoreBranchCommand";
import {
  type ResumeBackendCommandInput,
  type ResumeBackendCommandOutput,
  ResumeBackendCommand,
} from "./commands/ResumeBackendCommand";
import {
  type RevokeApiKeyCommandInput,
  type RevokeApiKeyCommandOutput,
  RevokeApiKeyCommand,
} from "./commands/RevokeApiKeyCommand";
import {
  type RotateIdentityProviderSecretCommandInput,
  type RotateIdentityProviderSecretCommandOutput,
  RotateIdentityProviderSecretCommand,
} from "./commands/RotateIdentityProviderSecretCommand";
import {
  type StartAuthorizationFlowCommandInput,
  type StartAuthorizationFlowCommandOutput,
  StartAuthorizationFlowCommand,
} from "./commands/StartAuthorizationFlowCommand";
import {
  type StartCacheRevalidationCommandInput,
  type StartCacheRevalidationCommandOutput,
  StartCacheRevalidationCommand,
} from "./commands/StartCacheRevalidationCommand";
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
  type UpdateAccessControlCommandInput,
  type UpdateAccessControlCommandOutput,
  UpdateAccessControlCommand,
} from "./commands/UpdateAccessControlCommand";
import {
  type UpdateAliasRoutingCommandInput,
  type UpdateAliasRoutingCommandOutput,
  UpdateAliasRoutingCommand,
} from "./commands/UpdateAliasRoutingCommand";
import { type UpdateAppCommandInput, type UpdateAppCommandOutput, UpdateAppCommand } from "./commands/UpdateAppCommand";
import {
  type UpdateDomainAssociationCommandInput,
  type UpdateDomainAssociationCommandOutput,
  UpdateDomainAssociationCommand,
} from "./commands/UpdateDomainAssociationCommand";
import {
  type UpdateEnvironmentCommandInput,
  type UpdateEnvironmentCommandOutput,
  UpdateEnvironmentCommand,
} from "./commands/UpdateEnvironmentCommand";
import {
  type UpdateIntegrationConfigurationCommandInput,
  type UpdateIntegrationConfigurationCommandOutput,
  UpdateIntegrationConfigurationCommand,
} from "./commands/UpdateIntegrationConfigurationCommand";
import {
  type UpdateNetworkConnectorCommandInput,
  type UpdateNetworkConnectorCommandOutput,
  UpdateNetworkConnectorCommand,
} from "./commands/UpdateNetworkConnectorCommand";
import { paginateGetEnvironmentsForNetworkConnector } from "./pagination/GetEnvironmentsForNetworkConnectorPaginator";
import { paginateListAccessControls } from "./pagination/ListAccessControlsPaginator";
import { paginateListAliases } from "./pagination/ListAliasesPaginator";
import { paginateListApiKeys } from "./pagination/ListApiKeysPaginator";
import { paginateListApps } from "./pagination/ListAppsPaginator";
import { paginateListBranches } from "./pagination/ListBranchesPaginator";
import { paginateListDeploymentsForApp } from "./pagination/ListDeploymentsForAppPaginator";
import { paginateListDeploymentsForEnvironment } from "./pagination/ListDeploymentsForEnvironmentPaginator";
import { paginateListDomainAssociationsForAccount } from "./pagination/ListDomainAssociationsForAccountPaginator";
import { paginateListDomainAssociationsForApp } from "./pagination/ListDomainAssociationsForAppPaginator";
import { paginateListEnvironments } from "./pagination/ListEnvironmentsPaginator";
import { paginateListEnvironmentVariables } from "./pagination/ListEnvironmentVariablesPaginator";
import { paginateListGitBranches } from "./pagination/ListGitBranchesPaginator";
import { paginateListGitConnections } from "./pagination/ListGitConnectionsPaginator";
import { paginateListIntegrationConfigurations } from "./pagination/ListIntegrationConfigurationsPaginator";
import { paginateListIntegrationConnections } from "./pagination/ListIntegrationConnectionsPaginator";
import { paginateListIntegrationTypes } from "./pagination/ListIntegrationTypesPaginator";
import { paginateListNetworkConnectors } from "./pagination/ListNetworkConnectorsPaginator";
import { paginateListPlanViolations } from "./pagination/ListPlanViolationsPaginator";
import { paginateListRepositories } from "./pagination/ListRepositoriesPaginator";
import { paginateListSourceUploads } from "./pagination/ListSourceUploadsPaginator";

const commands = {
  AcceptForkPullRequestDeploymentCommand,
  CancelGradualRolloutCommand,
  CreateAppCommand,
  CreateDeploymentCommand,
  CreateDomainAssociationCommand,
  CreateEnvironmentCommand,
  CreateIntegrationConfigurationCommand,
  CreateIntegrationConnectionCommand,
  CreateNetworkConnectorCommand,
  CreateSourceUploadCommand,
  DeleteAliasCommand,
  DeleteAppCommand,
  DeleteBackendFromAppCommand,
  DeleteBranchCommand,
  DeleteDeploymentCommand,
  DeleteDomainAssociationCommand,
  DeleteEnvironmentCommand,
  DeleteEnvironmentVariablesCommand,
  DeleteGitConnectionCommand,
  DeleteIdentityProviderConfigCommand,
  DeleteIntegrationConfigurationCommand,
  DeleteIntegrationConnectionCommand,
  DeleteNetworkConnectorCommand,
  DeleteSourceUploadCommand,
  DisableAccessControlCommand,
  EnableAccessControlCommand,
  GetAccessControlCommand,
  GetAliasCommand,
  GetApiKeyCommand,
  GetAppCommand,
  GetBranchCommand,
  GetDeploymentCommand,
  GetDomainAssociationCommand,
  GetDomainConnectUrlCommand,
  GetEnvironmentCommand,
  GetEnvironmentsForNetworkConnectorCommand,
  GetFileCommand,
  GetFolderCommand,
  GetIdentityProviderConfigCommand,
  GetIntegrationConfigurationCommand,
  GetIntegrationConnectionCommand,
  GetNetworkConnectorCommand,
  GetRestoreWindowCommand,
  GetSourceUploadCommand,
  ListAccessControlsCommand,
  ListAliasesCommand,
  ListApiKeysCommand,
  ListAppsCommand,
  ListBranchesCommand,
  ListDeploymentsForAppCommand,
  ListDeploymentsForEnvironmentCommand,
  ListDomainAssociationsForAccountCommand,
  ListDomainAssociationsForAppCommand,
  ListEnvironmentsCommand,
  ListEnvironmentVariablesCommand,
  ListGitBranchesCommand,
  ListGitConnectionsCommand,
  ListIntegrationConfigurationsCommand,
  ListIntegrationConnectionsCommand,
  ListIntegrationTypesCommand,
  ListNetworkConnectorsCommand,
  ListPlanViolationsCommand,
  ListRepositoriesCommand,
  ListSourceUploadsCommand,
  ListTagsForResourceCommand,
  PutEnvironmentVariablesCommand,
  PutIdentityProviderConfigCommand,
  ResetCacheCommand,
  RestoreBranchCommand,
  ResumeBackendCommand,
  RevokeApiKeyCommand,
  RotateIdentityProviderSecretCommand,
  StartAuthorizationFlowCommand,
  StartCacheRevalidationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAccessControlCommand,
  UpdateAliasRoutingCommand,
  UpdateAppCommand,
  UpdateDomainAssociationCommand,
  UpdateEnvironmentCommand,
  UpdateIntegrationConfigurationCommand,
  UpdateNetworkConnectorCommand,
};
const paginators = {
  paginateGetEnvironmentsForNetworkConnector,
  paginateListAccessControls,
  paginateListAliases,
  paginateListApiKeys,
  paginateListApps,
  paginateListBranches,
  paginateListDeploymentsForApp,
  paginateListDeploymentsForEnvironment,
  paginateListDomainAssociationsForAccount,
  paginateListDomainAssociationsForApp,
  paginateListEnvironments,
  paginateListEnvironmentVariables,
  paginateListGitBranches,
  paginateListGitConnections,
  paginateListIntegrationConfigurations,
  paginateListIntegrationConnections,
  paginateListIntegrationTypes,
  paginateListNetworkConnectors,
  paginateListPlanViolations,
  paginateListRepositories,
  paginateListSourceUploads,
};

/**
 * @public
 */
export interface AmplifyGen3RequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AmplifyGen3 {
  /**
   * @see {@link AcceptForkPullRequestDeploymentCommand}
   */
  acceptForkPullRequestDeployment(
    args: AcceptForkPullRequestDeploymentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<AcceptForkPullRequestDeploymentCommandOutput>;
  acceptForkPullRequestDeployment(
    args: AcceptForkPullRequestDeploymentCommandInput,
    cb: (err: any, data?: AcceptForkPullRequestDeploymentCommandOutput) => void
  ): void;
  acceptForkPullRequestDeployment(
    args: AcceptForkPullRequestDeploymentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: AcceptForkPullRequestDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelGradualRolloutCommand}
   */
  cancelGradualRollout(
    args: CancelGradualRolloutCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CancelGradualRolloutCommandOutput>;
  cancelGradualRollout(
    args: CancelGradualRolloutCommandInput,
    cb: (err: any, data?: CancelGradualRolloutCommandOutput) => void
  ): void;
  cancelGradualRollout(
    args: CancelGradualRolloutCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CancelGradualRolloutCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAppCommand}
   */
  createApp(
    args: CreateAppCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateAppCommandOutput>;
  createApp(
    args: CreateAppCommandInput,
    cb: (err: any, data?: CreateAppCommandOutput) => void
  ): void;
  createApp(
    args: CreateAppCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateAppCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDeploymentCommand}
   */
  createDeployment(
    args: CreateDeploymentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateDeploymentCommandOutput>;
  createDeployment(
    args: CreateDeploymentCommandInput,
    cb: (err: any, data?: CreateDeploymentCommandOutput) => void
  ): void;
  createDeployment(
    args: CreateDeploymentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDomainAssociationCommand}
   */
  createDomainAssociation(
    args: CreateDomainAssociationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateDomainAssociationCommandOutput>;
  createDomainAssociation(
    args: CreateDomainAssociationCommandInput,
    cb: (err: any, data?: CreateDomainAssociationCommandOutput) => void
  ): void;
  createDomainAssociation(
    args: CreateDomainAssociationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateDomainAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentCommand}
   */
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateEnvironmentCommandOutput>;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIntegrationConfigurationCommand}
   */
  createIntegrationConfiguration(
    args: CreateIntegrationConfigurationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateIntegrationConfigurationCommandOutput>;
  createIntegrationConfiguration(
    args: CreateIntegrationConfigurationCommandInput,
    cb: (err: any, data?: CreateIntegrationConfigurationCommandOutput) => void
  ): void;
  createIntegrationConfiguration(
    args: CreateIntegrationConfigurationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateIntegrationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIntegrationConnectionCommand}
   */
  createIntegrationConnection(
    args: CreateIntegrationConnectionCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateIntegrationConnectionCommandOutput>;
  createIntegrationConnection(
    args: CreateIntegrationConnectionCommandInput,
    cb: (err: any, data?: CreateIntegrationConnectionCommandOutput) => void
  ): void;
  createIntegrationConnection(
    args: CreateIntegrationConnectionCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateIntegrationConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkConnectorCommand}
   */
  createNetworkConnector(
    args: CreateNetworkConnectorCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateNetworkConnectorCommandOutput>;
  createNetworkConnector(
    args: CreateNetworkConnectorCommandInput,
    cb: (err: any, data?: CreateNetworkConnectorCommandOutput) => void
  ): void;
  createNetworkConnector(
    args: CreateNetworkConnectorCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateNetworkConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSourceUploadCommand}
   */
  createSourceUpload(
    args: CreateSourceUploadCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<CreateSourceUploadCommandOutput>;
  createSourceUpload(
    args: CreateSourceUploadCommandInput,
    cb: (err: any, data?: CreateSourceUploadCommandOutput) => void
  ): void;
  createSourceUpload(
    args: CreateSourceUploadCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: CreateSourceUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAliasCommand}
   */
  deleteAlias(
    args: DeleteAliasCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteAliasCommandOutput>;
  deleteAlias(
    args: DeleteAliasCommandInput,
    cb: (err: any, data?: DeleteAliasCommandOutput) => void
  ): void;
  deleteAlias(
    args: DeleteAliasCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAppCommand}
   */
  deleteApp(
    args: DeleteAppCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteAppCommandOutput>;
  deleteApp(
    args: DeleteAppCommandInput,
    cb: (err: any, data?: DeleteAppCommandOutput) => void
  ): void;
  deleteApp(
    args: DeleteAppCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBackendFromAppCommand}
   */
  deleteBackendFromApp(
    args: DeleteBackendFromAppCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteBackendFromAppCommandOutput>;
  deleteBackendFromApp(
    args: DeleteBackendFromAppCommandInput,
    cb: (err: any, data?: DeleteBackendFromAppCommandOutput) => void
  ): void;
  deleteBackendFromApp(
    args: DeleteBackendFromAppCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteBackendFromAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBranchCommand}
   */
  deleteBranch(
    args: DeleteBranchCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteBranchCommandOutput>;
  deleteBranch(
    args: DeleteBranchCommandInput,
    cb: (err: any, data?: DeleteBranchCommandOutput) => void
  ): void;
  deleteBranch(
    args: DeleteBranchCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteBranchCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDeploymentCommand}
   */
  deleteDeployment(
    args: DeleteDeploymentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteDeploymentCommandOutput>;
  deleteDeployment(
    args: DeleteDeploymentCommandInput,
    cb: (err: any, data?: DeleteDeploymentCommandOutput) => void
  ): void;
  deleteDeployment(
    args: DeleteDeploymentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDomainAssociationCommand}
   */
  deleteDomainAssociation(
    args: DeleteDomainAssociationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteDomainAssociationCommandOutput>;
  deleteDomainAssociation(
    args: DeleteDomainAssociationCommandInput,
    cb: (err: any, data?: DeleteDomainAssociationCommandOutput) => void
  ): void;
  deleteDomainAssociation(
    args: DeleteDomainAssociationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteDomainAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentCommand}
   */
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteEnvironmentCommandOutput>;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentVariablesCommand}
   */
  deleteEnvironmentVariables(
    args: DeleteEnvironmentVariablesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteEnvironmentVariablesCommandOutput>;
  deleteEnvironmentVariables(
    args: DeleteEnvironmentVariablesCommandInput,
    cb: (err: any, data?: DeleteEnvironmentVariablesCommandOutput) => void
  ): void;
  deleteEnvironmentVariables(
    args: DeleteEnvironmentVariablesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteEnvironmentVariablesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGitConnectionCommand}
   */
  deleteGitConnection(
    args: DeleteGitConnectionCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteGitConnectionCommandOutput>;
  deleteGitConnection(
    args: DeleteGitConnectionCommandInput,
    cb: (err: any, data?: DeleteGitConnectionCommandOutput) => void
  ): void;
  deleteGitConnection(
    args: DeleteGitConnectionCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteGitConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIdentityProviderConfigCommand}
   */
  deleteIdentityProviderConfig(
    args: DeleteIdentityProviderConfigCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteIdentityProviderConfigCommandOutput>;
  deleteIdentityProviderConfig(
    args: DeleteIdentityProviderConfigCommandInput,
    cb: (err: any, data?: DeleteIdentityProviderConfigCommandOutput) => void
  ): void;
  deleteIdentityProviderConfig(
    args: DeleteIdentityProviderConfigCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteIdentityProviderConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIntegrationConfigurationCommand}
   */
  deleteIntegrationConfiguration(
    args: DeleteIntegrationConfigurationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteIntegrationConfigurationCommandOutput>;
  deleteIntegrationConfiguration(
    args: DeleteIntegrationConfigurationCommandInput,
    cb: (err: any, data?: DeleteIntegrationConfigurationCommandOutput) => void
  ): void;
  deleteIntegrationConfiguration(
    args: DeleteIntegrationConfigurationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteIntegrationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIntegrationConnectionCommand}
   */
  deleteIntegrationConnection(
    args: DeleteIntegrationConnectionCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteIntegrationConnectionCommandOutput>;
  deleteIntegrationConnection(
    args: DeleteIntegrationConnectionCommandInput,
    cb: (err: any, data?: DeleteIntegrationConnectionCommandOutput) => void
  ): void;
  deleteIntegrationConnection(
    args: DeleteIntegrationConnectionCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteIntegrationConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkConnectorCommand}
   */
  deleteNetworkConnector(
    args: DeleteNetworkConnectorCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteNetworkConnectorCommandOutput>;
  deleteNetworkConnector(
    args: DeleteNetworkConnectorCommandInput,
    cb: (err: any, data?: DeleteNetworkConnectorCommandOutput) => void
  ): void;
  deleteNetworkConnector(
    args: DeleteNetworkConnectorCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteNetworkConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSourceUploadCommand}
   */
  deleteSourceUpload(
    args: DeleteSourceUploadCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DeleteSourceUploadCommandOutput>;
  deleteSourceUpload(
    args: DeleteSourceUploadCommandInput,
    cb: (err: any, data?: DeleteSourceUploadCommandOutput) => void
  ): void;
  deleteSourceUpload(
    args: DeleteSourceUploadCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DeleteSourceUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableAccessControlCommand}
   */
  disableAccessControl(
    args: DisableAccessControlCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<DisableAccessControlCommandOutput>;
  disableAccessControl(
    args: DisableAccessControlCommandInput,
    cb: (err: any, data?: DisableAccessControlCommandOutput) => void
  ): void;
  disableAccessControl(
    args: DisableAccessControlCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: DisableAccessControlCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAccessControlCommand}
   */
  enableAccessControl(
    args: EnableAccessControlCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<EnableAccessControlCommandOutput>;
  enableAccessControl(
    args: EnableAccessControlCommandInput,
    cb: (err: any, data?: EnableAccessControlCommandOutput) => void
  ): void;
  enableAccessControl(
    args: EnableAccessControlCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: EnableAccessControlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccessControlCommand}
   */
  getAccessControl(
    args: GetAccessControlCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetAccessControlCommandOutput>;
  getAccessControl(
    args: GetAccessControlCommandInput,
    cb: (err: any, data?: GetAccessControlCommandOutput) => void
  ): void;
  getAccessControl(
    args: GetAccessControlCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetAccessControlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAliasCommand}
   */
  getAlias(
    args: GetAliasCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetAliasCommandOutput>;
  getAlias(
    args: GetAliasCommandInput,
    cb: (err: any, data?: GetAliasCommandOutput) => void
  ): void;
  getAlias(
    args: GetAliasCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApiKeyCommand}
   */
  getApiKey(
    args: GetApiKeyCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetApiKeyCommandOutput>;
  getApiKey(
    args: GetApiKeyCommandInput,
    cb: (err: any, data?: GetApiKeyCommandOutput) => void
  ): void;
  getApiKey(
    args: GetApiKeyCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetApiKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppCommand}
   */
  getApp(
    args: GetAppCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetAppCommandOutput>;
  getApp(
    args: GetAppCommandInput,
    cb: (err: any, data?: GetAppCommandOutput) => void
  ): void;
  getApp(
    args: GetAppCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetAppCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBranchCommand}
   */
  getBranch(
    args: GetBranchCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetBranchCommandOutput>;
  getBranch(
    args: GetBranchCommandInput,
    cb: (err: any, data?: GetBranchCommandOutput) => void
  ): void;
  getBranch(
    args: GetBranchCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetBranchCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDeploymentCommand}
   */
  getDeployment(
    args: GetDeploymentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetDeploymentCommandOutput>;
  getDeployment(
    args: GetDeploymentCommandInput,
    cb: (err: any, data?: GetDeploymentCommandOutput) => void
  ): void;
  getDeployment(
    args: GetDeploymentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDomainAssociationCommand}
   */
  getDomainAssociation(
    args: GetDomainAssociationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetDomainAssociationCommandOutput>;
  getDomainAssociation(
    args: GetDomainAssociationCommandInput,
    cb: (err: any, data?: GetDomainAssociationCommandOutput) => void
  ): void;
  getDomainAssociation(
    args: GetDomainAssociationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetDomainAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDomainConnectUrlCommand}
   */
  getDomainConnectUrl(
    args: GetDomainConnectUrlCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetDomainConnectUrlCommandOutput>;
  getDomainConnectUrl(
    args: GetDomainConnectUrlCommandInput,
    cb: (err: any, data?: GetDomainConnectUrlCommandOutput) => void
  ): void;
  getDomainConnectUrl(
    args: GetDomainConnectUrlCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetDomainConnectUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentCommand}
   */
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetEnvironmentCommandOutput>;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentsForNetworkConnectorCommand}
   */
  getEnvironmentsForNetworkConnector(
    args: GetEnvironmentsForNetworkConnectorCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetEnvironmentsForNetworkConnectorCommandOutput>;
  getEnvironmentsForNetworkConnector(
    args: GetEnvironmentsForNetworkConnectorCommandInput,
    cb: (err: any, data?: GetEnvironmentsForNetworkConnectorCommandOutput) => void
  ): void;
  getEnvironmentsForNetworkConnector(
    args: GetEnvironmentsForNetworkConnectorCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetEnvironmentsForNetworkConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFileCommand}
   */
  getFile(
    args: GetFileCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetFileCommandOutput>;
  getFile(
    args: GetFileCommandInput,
    cb: (err: any, data?: GetFileCommandOutput) => void
  ): void;
  getFile(
    args: GetFileCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetFileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFolderCommand}
   */
  getFolder(
    args: GetFolderCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetFolderCommandOutput>;
  getFolder(
    args: GetFolderCommandInput,
    cb: (err: any, data?: GetFolderCommandOutput) => void
  ): void;
  getFolder(
    args: GetFolderCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetFolderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIdentityProviderConfigCommand}
   */
  getIdentityProviderConfig(
    args: GetIdentityProviderConfigCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetIdentityProviderConfigCommandOutput>;
  getIdentityProviderConfig(
    args: GetIdentityProviderConfigCommandInput,
    cb: (err: any, data?: GetIdentityProviderConfigCommandOutput) => void
  ): void;
  getIdentityProviderConfig(
    args: GetIdentityProviderConfigCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetIdentityProviderConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIntegrationConfigurationCommand}
   */
  getIntegrationConfiguration(
    args: GetIntegrationConfigurationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetIntegrationConfigurationCommandOutput>;
  getIntegrationConfiguration(
    args: GetIntegrationConfigurationCommandInput,
    cb: (err: any, data?: GetIntegrationConfigurationCommandOutput) => void
  ): void;
  getIntegrationConfiguration(
    args: GetIntegrationConfigurationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetIntegrationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIntegrationConnectionCommand}
   */
  getIntegrationConnection(
    args: GetIntegrationConnectionCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetIntegrationConnectionCommandOutput>;
  getIntegrationConnection(
    args: GetIntegrationConnectionCommandInput,
    cb: (err: any, data?: GetIntegrationConnectionCommandOutput) => void
  ): void;
  getIntegrationConnection(
    args: GetIntegrationConnectionCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetIntegrationConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkConnectorCommand}
   */
  getNetworkConnector(
    args: GetNetworkConnectorCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetNetworkConnectorCommandOutput>;
  getNetworkConnector(
    args: GetNetworkConnectorCommandInput,
    cb: (err: any, data?: GetNetworkConnectorCommandOutput) => void
  ): void;
  getNetworkConnector(
    args: GetNetworkConnectorCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetNetworkConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRestoreWindowCommand}
   */
  getRestoreWindow(
    args: GetRestoreWindowCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetRestoreWindowCommandOutput>;
  getRestoreWindow(
    args: GetRestoreWindowCommandInput,
    cb: (err: any, data?: GetRestoreWindowCommandOutput) => void
  ): void;
  getRestoreWindow(
    args: GetRestoreWindowCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetRestoreWindowCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSourceUploadCommand}
   */
  getSourceUpload(
    args: GetSourceUploadCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<GetSourceUploadCommandOutput>;
  getSourceUpload(
    args: GetSourceUploadCommandInput,
    cb: (err: any, data?: GetSourceUploadCommandOutput) => void
  ): void;
  getSourceUpload(
    args: GetSourceUploadCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: GetSourceUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessControlsCommand}
   */
  listAccessControls(
    args: ListAccessControlsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListAccessControlsCommandOutput>;
  listAccessControls(
    args: ListAccessControlsCommandInput,
    cb: (err: any, data?: ListAccessControlsCommandOutput) => void
  ): void;
  listAccessControls(
    args: ListAccessControlsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListAccessControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAliasesCommand}
   */
  listAliases(
    args: ListAliasesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListAliasesCommandOutput>;
  listAliases(
    args: ListAliasesCommandInput,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;
  listAliases(
    args: ListAliasesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApiKeysCommand}
   */
  listApiKeys(
    args: ListApiKeysCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListApiKeysCommandOutput>;
  listApiKeys(
    args: ListApiKeysCommandInput,
    cb: (err: any, data?: ListApiKeysCommandOutput) => void
  ): void;
  listApiKeys(
    args: ListApiKeysCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListApiKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAppsCommand}
   */
  listApps(): Promise<ListAppsCommandOutput>;
  listApps(
    args: ListAppsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListAppsCommandOutput>;
  listApps(
    args: ListAppsCommandInput,
    cb: (err: any, data?: ListAppsCommandOutput) => void
  ): void;
  listApps(
    args: ListAppsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListAppsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBranchesCommand}
   */
  listBranches(
    args: ListBranchesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListBranchesCommandOutput>;
  listBranches(
    args: ListBranchesCommandInput,
    cb: (err: any, data?: ListBranchesCommandOutput) => void
  ): void;
  listBranches(
    args: ListBranchesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListBranchesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDeploymentsForAppCommand}
   */
  listDeploymentsForApp(
    args: ListDeploymentsForAppCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListDeploymentsForAppCommandOutput>;
  listDeploymentsForApp(
    args: ListDeploymentsForAppCommandInput,
    cb: (err: any, data?: ListDeploymentsForAppCommandOutput) => void
  ): void;
  listDeploymentsForApp(
    args: ListDeploymentsForAppCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListDeploymentsForAppCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDeploymentsForEnvironmentCommand}
   */
  listDeploymentsForEnvironment(
    args: ListDeploymentsForEnvironmentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListDeploymentsForEnvironmentCommandOutput>;
  listDeploymentsForEnvironment(
    args: ListDeploymentsForEnvironmentCommandInput,
    cb: (err: any, data?: ListDeploymentsForEnvironmentCommandOutput) => void
  ): void;
  listDeploymentsForEnvironment(
    args: ListDeploymentsForEnvironmentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListDeploymentsForEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainAssociationsForAccountCommand}
   */
  listDomainAssociationsForAccount(): Promise<ListDomainAssociationsForAccountCommandOutput>;
  listDomainAssociationsForAccount(
    args: ListDomainAssociationsForAccountCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListDomainAssociationsForAccountCommandOutput>;
  listDomainAssociationsForAccount(
    args: ListDomainAssociationsForAccountCommandInput,
    cb: (err: any, data?: ListDomainAssociationsForAccountCommandOutput) => void
  ): void;
  listDomainAssociationsForAccount(
    args: ListDomainAssociationsForAccountCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListDomainAssociationsForAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainAssociationsForAppCommand}
   */
  listDomainAssociationsForApp(
    args: ListDomainAssociationsForAppCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListDomainAssociationsForAppCommandOutput>;
  listDomainAssociationsForApp(
    args: ListDomainAssociationsForAppCommandInput,
    cb: (err: any, data?: ListDomainAssociationsForAppCommandOutput) => void
  ): void;
  listDomainAssociationsForApp(
    args: ListDomainAssociationsForAppCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListDomainAssociationsForAppCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentsCommand}
   */
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentVariablesCommand}
   */
  listEnvironmentVariables(
    args: ListEnvironmentVariablesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListEnvironmentVariablesCommandOutput>;
  listEnvironmentVariables(
    args: ListEnvironmentVariablesCommandInput,
    cb: (err: any, data?: ListEnvironmentVariablesCommandOutput) => void
  ): void;
  listEnvironmentVariables(
    args: ListEnvironmentVariablesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListEnvironmentVariablesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGitBranchesCommand}
   */
  listGitBranches(
    args: ListGitBranchesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListGitBranchesCommandOutput>;
  listGitBranches(
    args: ListGitBranchesCommandInput,
    cb: (err: any, data?: ListGitBranchesCommandOutput) => void
  ): void;
  listGitBranches(
    args: ListGitBranchesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListGitBranchesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGitConnectionsCommand}
   */
  listGitConnections(): Promise<ListGitConnectionsCommandOutput>;
  listGitConnections(
    args: ListGitConnectionsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListGitConnectionsCommandOutput>;
  listGitConnections(
    args: ListGitConnectionsCommandInput,
    cb: (err: any, data?: ListGitConnectionsCommandOutput) => void
  ): void;
  listGitConnections(
    args: ListGitConnectionsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListGitConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIntegrationConfigurationsCommand}
   */
  listIntegrationConfigurations(): Promise<ListIntegrationConfigurationsCommandOutput>;
  listIntegrationConfigurations(
    args: ListIntegrationConfigurationsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListIntegrationConfigurationsCommandOutput>;
  listIntegrationConfigurations(
    args: ListIntegrationConfigurationsCommandInput,
    cb: (err: any, data?: ListIntegrationConfigurationsCommandOutput) => void
  ): void;
  listIntegrationConfigurations(
    args: ListIntegrationConfigurationsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListIntegrationConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIntegrationConnectionsCommand}
   */
  listIntegrationConnections(): Promise<ListIntegrationConnectionsCommandOutput>;
  listIntegrationConnections(
    args: ListIntegrationConnectionsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListIntegrationConnectionsCommandOutput>;
  listIntegrationConnections(
    args: ListIntegrationConnectionsCommandInput,
    cb: (err: any, data?: ListIntegrationConnectionsCommandOutput) => void
  ): void;
  listIntegrationConnections(
    args: ListIntegrationConnectionsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListIntegrationConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIntegrationTypesCommand}
   */
  listIntegrationTypes(): Promise<ListIntegrationTypesCommandOutput>;
  listIntegrationTypes(
    args: ListIntegrationTypesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListIntegrationTypesCommandOutput>;
  listIntegrationTypes(
    args: ListIntegrationTypesCommandInput,
    cb: (err: any, data?: ListIntegrationTypesCommandOutput) => void
  ): void;
  listIntegrationTypes(
    args: ListIntegrationTypesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListIntegrationTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNetworkConnectorsCommand}
   */
  listNetworkConnectors(): Promise<ListNetworkConnectorsCommandOutput>;
  listNetworkConnectors(
    args: ListNetworkConnectorsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListNetworkConnectorsCommandOutput>;
  listNetworkConnectors(
    args: ListNetworkConnectorsCommandInput,
    cb: (err: any, data?: ListNetworkConnectorsCommandOutput) => void
  ): void;
  listNetworkConnectors(
    args: ListNetworkConnectorsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListNetworkConnectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPlanViolationsCommand}
   */
  listPlanViolations(
    args: ListPlanViolationsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListPlanViolationsCommandOutput>;
  listPlanViolations(
    args: ListPlanViolationsCommandInput,
    cb: (err: any, data?: ListPlanViolationsCommandOutput) => void
  ): void;
  listPlanViolations(
    args: ListPlanViolationsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListPlanViolationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRepositoriesCommand}
   */
  listRepositories(
    args: ListRepositoriesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListRepositoriesCommandOutput>;
  listRepositories(
    args: ListRepositoriesCommandInput,
    cb: (err: any, data?: ListRepositoriesCommandOutput) => void
  ): void;
  listRepositories(
    args: ListRepositoriesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListRepositoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSourceUploadsCommand}
   */
  listSourceUploads(): Promise<ListSourceUploadsCommandOutput>;
  listSourceUploads(
    args: ListSourceUploadsCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListSourceUploadsCommandOutput>;
  listSourceUploads(
    args: ListSourceUploadsCommandInput,
    cb: (err: any, data?: ListSourceUploadsCommandOutput) => void
  ): void;
  listSourceUploads(
    args: ListSourceUploadsCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListSourceUploadsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEnvironmentVariablesCommand}
   */
  putEnvironmentVariables(
    args: PutEnvironmentVariablesCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<PutEnvironmentVariablesCommandOutput>;
  putEnvironmentVariables(
    args: PutEnvironmentVariablesCommandInput,
    cb: (err: any, data?: PutEnvironmentVariablesCommandOutput) => void
  ): void;
  putEnvironmentVariables(
    args: PutEnvironmentVariablesCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: PutEnvironmentVariablesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutIdentityProviderConfigCommand}
   */
  putIdentityProviderConfig(
    args: PutIdentityProviderConfigCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<PutIdentityProviderConfigCommandOutput>;
  putIdentityProviderConfig(
    args: PutIdentityProviderConfigCommandInput,
    cb: (err: any, data?: PutIdentityProviderConfigCommandOutput) => void
  ): void;
  putIdentityProviderConfig(
    args: PutIdentityProviderConfigCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: PutIdentityProviderConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetCacheCommand}
   */
  resetCache(
    args: ResetCacheCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ResetCacheCommandOutput>;
  resetCache(
    args: ResetCacheCommandInput,
    cb: (err: any, data?: ResetCacheCommandOutput) => void
  ): void;
  resetCache(
    args: ResetCacheCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ResetCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreBranchCommand}
   */
  restoreBranch(
    args: RestoreBranchCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<RestoreBranchCommandOutput>;
  restoreBranch(
    args: RestoreBranchCommandInput,
    cb: (err: any, data?: RestoreBranchCommandOutput) => void
  ): void;
  restoreBranch(
    args: RestoreBranchCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: RestoreBranchCommandOutput) => void
  ): void;

  /**
   * @see {@link ResumeBackendCommand}
   */
  resumeBackend(
    args: ResumeBackendCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<ResumeBackendCommandOutput>;
  resumeBackend(
    args: ResumeBackendCommandInput,
    cb: (err: any, data?: ResumeBackendCommandOutput) => void
  ): void;
  resumeBackend(
    args: ResumeBackendCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: ResumeBackendCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeApiKeyCommand}
   */
  revokeApiKey(
    args: RevokeApiKeyCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<RevokeApiKeyCommandOutput>;
  revokeApiKey(
    args: RevokeApiKeyCommandInput,
    cb: (err: any, data?: RevokeApiKeyCommandOutput) => void
  ): void;
  revokeApiKey(
    args: RevokeApiKeyCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: RevokeApiKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link RotateIdentityProviderSecretCommand}
   */
  rotateIdentityProviderSecret(
    args: RotateIdentityProviderSecretCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<RotateIdentityProviderSecretCommandOutput>;
  rotateIdentityProviderSecret(
    args: RotateIdentityProviderSecretCommandInput,
    cb: (err: any, data?: RotateIdentityProviderSecretCommandOutput) => void
  ): void;
  rotateIdentityProviderSecret(
    args: RotateIdentityProviderSecretCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: RotateIdentityProviderSecretCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAuthorizationFlowCommand}
   */
  startAuthorizationFlow(
    args: StartAuthorizationFlowCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<StartAuthorizationFlowCommandOutput>;
  startAuthorizationFlow(
    args: StartAuthorizationFlowCommandInput,
    cb: (err: any, data?: StartAuthorizationFlowCommandOutput) => void
  ): void;
  startAuthorizationFlow(
    args: StartAuthorizationFlowCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: StartAuthorizationFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCacheRevalidationCommand}
   */
  startCacheRevalidation(
    args: StartCacheRevalidationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<StartCacheRevalidationCommandOutput>;
  startCacheRevalidation(
    args: StartCacheRevalidationCommandInput,
    cb: (err: any, data?: StartCacheRevalidationCommandOutput) => void
  ): void;
  startCacheRevalidation(
    args: StartCacheRevalidationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: StartCacheRevalidationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccessControlCommand}
   */
  updateAccessControl(
    args: UpdateAccessControlCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UpdateAccessControlCommandOutput>;
  updateAccessControl(
    args: UpdateAccessControlCommandInput,
    cb: (err: any, data?: UpdateAccessControlCommandOutput) => void
  ): void;
  updateAccessControl(
    args: UpdateAccessControlCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UpdateAccessControlCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAliasRoutingCommand}
   */
  updateAliasRouting(
    args: UpdateAliasRoutingCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UpdateAliasRoutingCommandOutput>;
  updateAliasRouting(
    args: UpdateAliasRoutingCommandInput,
    cb: (err: any, data?: UpdateAliasRoutingCommandOutput) => void
  ): void;
  updateAliasRouting(
    args: UpdateAliasRoutingCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UpdateAliasRoutingCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAppCommand}
   */
  updateApp(
    args: UpdateAppCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UpdateAppCommandOutput>;
  updateApp(
    args: UpdateAppCommandInput,
    cb: (err: any, data?: UpdateAppCommandOutput) => void
  ): void;
  updateApp(
    args: UpdateAppCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UpdateAppCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDomainAssociationCommand}
   */
  updateDomainAssociation(
    args: UpdateDomainAssociationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UpdateDomainAssociationCommandOutput>;
  updateDomainAssociation(
    args: UpdateDomainAssociationCommandInput,
    cb: (err: any, data?: UpdateDomainAssociationCommandOutput) => void
  ): void;
  updateDomainAssociation(
    args: UpdateDomainAssociationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UpdateDomainAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentCommand}
   */
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UpdateEnvironmentCommandOutput>;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateIntegrationConfigurationCommand}
   */
  updateIntegrationConfiguration(
    args: UpdateIntegrationConfigurationCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UpdateIntegrationConfigurationCommandOutput>;
  updateIntegrationConfiguration(
    args: UpdateIntegrationConfigurationCommandInput,
    cb: (err: any, data?: UpdateIntegrationConfigurationCommandOutput) => void
  ): void;
  updateIntegrationConfiguration(
    args: UpdateIntegrationConfigurationCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UpdateIntegrationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNetworkConnectorCommand}
   */
  updateNetworkConnector(
    args: UpdateNetworkConnectorCommandInput,
    options?: AmplifyGen3RequestOptions
  ): Promise<UpdateNetworkConnectorCommandOutput>;
  updateNetworkConnector(
    args: UpdateNetworkConnectorCommandInput,
    cb: (err: any, data?: UpdateNetworkConnectorCommandOutput) => void
  ): void;
  updateNetworkConnector(
    args: UpdateNetworkConnectorCommandInput,
    options: AmplifyGen3RequestOptions,
    cb: (err: any, data?: UpdateNetworkConnectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentsForNetworkConnectorCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetEnvironmentsForNetworkConnectorCommandOutput}.
   */
  paginateGetEnvironmentsForNetworkConnector(
    args: GetEnvironmentsForNetworkConnectorCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetEnvironmentsForNetworkConnectorCommandOutput, NonNullable<GetEnvironmentsForNetworkConnectorCommandOutput["ConnectorReferences"]>[number]>;

  /**
   * @see {@link ListAccessControlsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessControlsCommandOutput}.
   */
  paginateListAccessControls(
    args: ListAccessControlsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessControlsCommandOutput, NonNullable<ListAccessControlsCommandOutput["AccessControls"]>[number]>;

  /**
   * @see {@link ListAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAliasesCommandOutput}.
   */
  paginateListAliases(
    args: ListAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["Aliases"]>[number]>;

  /**
   * @see {@link ListApiKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApiKeysCommandOutput}.
   */
  paginateListApiKeys(
    args: ListApiKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApiKeysCommandOutput, NonNullable<ListApiKeysCommandOutput["ApiKeys"]>[number]>;

  /**
   * @see {@link ListAppsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAppsCommandOutput}.
   */
  paginateListApps(
    args?: ListAppsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["Apps"]>[number]>;

  /**
   * @see {@link ListBranchesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBranchesCommandOutput}.
   */
  paginateListBranches(
    args: ListBranchesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBranchesCommandOutput, NonNullable<ListBranchesCommandOutput["Branches"]>[number]>;

  /**
   * @see {@link ListDeploymentsForAppCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDeploymentsForAppCommandOutput}.
   */
  paginateListDeploymentsForApp(
    args: ListDeploymentsForAppCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDeploymentsForAppCommandOutput, NonNullable<ListDeploymentsForAppCommandOutput["Deployments"]>[number]>;

  /**
   * @see {@link ListDeploymentsForEnvironmentCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDeploymentsForEnvironmentCommandOutput}.
   */
  paginateListDeploymentsForEnvironment(
    args: ListDeploymentsForEnvironmentCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDeploymentsForEnvironmentCommandOutput, NonNullable<ListDeploymentsForEnvironmentCommandOutput["Deployments"]>[number]>;

  /**
   * @see {@link ListDomainAssociationsForAccountCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainAssociationsForAccountCommandOutput}.
   */
  paginateListDomainAssociationsForAccount(
    args?: ListDomainAssociationsForAccountCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainAssociationsForAccountCommandOutput, NonNullable<ListDomainAssociationsForAccountCommandOutput["DomainAssociations"]>[number]>;

  /**
   * @see {@link ListDomainAssociationsForAppCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainAssociationsForAppCommandOutput}.
   */
  paginateListDomainAssociationsForApp(
    args: ListDomainAssociationsForAppCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainAssociationsForAppCommandOutput, NonNullable<ListDomainAssociationsForAppCommandOutput["DomainAssociations"]>[number]>;

  /**
   * @see {@link ListEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentsCommandOutput}.
   */
  paginateListEnvironments(
    args: ListEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["Environments"]>[number]>;

  /**
   * @see {@link ListEnvironmentVariablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentVariablesCommandOutput}.
   */
  paginateListEnvironmentVariables(
    args: ListEnvironmentVariablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentVariablesCommandOutput, NonNullable<ListEnvironmentVariablesCommandOutput["EnvironmentVariables"]>[number]>;

  /**
   * @see {@link ListGitBranchesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGitBranchesCommandOutput}.
   */
  paginateListGitBranches(
    args: ListGitBranchesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGitBranchesCommandOutput, NonNullable<ListGitBranchesCommandOutput["Branches"]>[number]>;

  /**
   * @see {@link ListGitConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGitConnectionsCommandOutput}.
   */
  paginateListGitConnections(
    args?: ListGitConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGitConnectionsCommandOutput, NonNullable<ListGitConnectionsCommandOutput["GitConnections"]>[number]>;

  /**
   * @see {@link ListIntegrationConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIntegrationConfigurationsCommandOutput}.
   */
  paginateListIntegrationConfigurations(
    args?: ListIntegrationConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIntegrationConfigurationsCommandOutput, NonNullable<ListIntegrationConfigurationsCommandOutput["IntegrationConfigurations"]>[number]>;

  /**
   * @see {@link ListIntegrationConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIntegrationConnectionsCommandOutput}.
   */
  paginateListIntegrationConnections(
    args?: ListIntegrationConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIntegrationConnectionsCommandOutput, NonNullable<ListIntegrationConnectionsCommandOutput["IntegrationConnections"]>[number]>;

  /**
   * @see {@link ListIntegrationTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIntegrationTypesCommandOutput}.
   */
  paginateListIntegrationTypes(
    args?: ListIntegrationTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIntegrationTypesCommandOutput, NonNullable<ListIntegrationTypesCommandOutput["IntegrationTypes"]>[number]>;

  /**
   * @see {@link ListNetworkConnectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNetworkConnectorsCommandOutput}.
   */
  paginateListNetworkConnectors(
    args?: ListNetworkConnectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNetworkConnectorsCommandOutput, NonNullable<ListNetworkConnectorsCommandOutput["NetworkConnectors"]>[number]>;

  /**
   * @see {@link ListPlanViolationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPlanViolationsCommandOutput}.
   */
  paginateListPlanViolations(
    args: ListPlanViolationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPlanViolationsCommandOutput, NonNullable<ListPlanViolationsCommandOutput["Violations"]>[number]>;

  /**
   * @see {@link ListRepositoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRepositoriesCommandOutput}.
   */
  paginateListRepositories(
    args: ListRepositoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRepositoriesCommandOutput, NonNullable<ListRepositoriesCommandOutput["Repositories"]>[number]>;

  /**
   * @see {@link ListSourceUploadsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSourceUploadsCommandOutput}.
   */
  paginateListSourceUploads(
    args?: ListSourceUploadsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSourceUploadsCommandOutput, NonNullable<ListSourceUploadsCommandOutput["SourceUploads"]>[number]>;
}

/**
 * Provides API operations to create and manage Amplify Gen 3 apps, environments, deployments, custom domains, integrations, and related
 * resources.
 *
 * @public
 */
export class AmplifyGen3 extends AmplifyGen3Client implements AmplifyGen3 {}
createAggregatedClient(commands, AmplifyGen3, { paginators });
