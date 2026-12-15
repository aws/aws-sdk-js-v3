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
  defaultAmplifyGen3HttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptForkPullRequestDeploymentCommandInput,
  AcceptForkPullRequestDeploymentCommandOutput,
} from "./commands/AcceptForkPullRequestDeploymentCommand";
import type {
  CancelGradualRolloutCommandInput,
  CancelGradualRolloutCommandOutput,
} from "./commands/CancelGradualRolloutCommand";
import type { CreateAppCommandInput, CreateAppCommandOutput } from "./commands/CreateAppCommand";
import type { CreateDeploymentCommandInput, CreateDeploymentCommandOutput } from "./commands/CreateDeploymentCommand";
import type {
  CreateDomainAssociationCommandInput,
  CreateDomainAssociationCommandOutput,
} from "./commands/CreateDomainAssociationCommand";
import type {
  CreateEnvironmentCommandInput,
  CreateEnvironmentCommandOutput,
} from "./commands/CreateEnvironmentCommand";
import type {
  CreateIntegrationConfigurationCommandInput,
  CreateIntegrationConfigurationCommandOutput,
} from "./commands/CreateIntegrationConfigurationCommand";
import type {
  CreateIntegrationConnectionCommandInput,
  CreateIntegrationConnectionCommandOutput,
} from "./commands/CreateIntegrationConnectionCommand";
import type {
  CreateNetworkConnectorCommandInput,
  CreateNetworkConnectorCommandOutput,
} from "./commands/CreateNetworkConnectorCommand";
import type {
  CreateSourceUploadCommandInput,
  CreateSourceUploadCommandOutput,
} from "./commands/CreateSourceUploadCommand";
import type { DeleteAliasCommandInput, DeleteAliasCommandOutput } from "./commands/DeleteAliasCommand";
import type { DeleteAppCommandInput, DeleteAppCommandOutput } from "./commands/DeleteAppCommand";
import type {
  DeleteBackendFromAppCommandInput,
  DeleteBackendFromAppCommandOutput,
} from "./commands/DeleteBackendFromAppCommand";
import type { DeleteBranchCommandInput, DeleteBranchCommandOutput } from "./commands/DeleteBranchCommand";
import type { DeleteDeploymentCommandInput, DeleteDeploymentCommandOutput } from "./commands/DeleteDeploymentCommand";
import type {
  DeleteDomainAssociationCommandInput,
  DeleteDomainAssociationCommandOutput,
} from "./commands/DeleteDomainAssociationCommand";
import type {
  DeleteEnvironmentCommandInput,
  DeleteEnvironmentCommandOutput,
} from "./commands/DeleteEnvironmentCommand";
import type {
  DeleteEnvironmentVariablesCommandInput,
  DeleteEnvironmentVariablesCommandOutput,
} from "./commands/DeleteEnvironmentVariablesCommand";
import type {
  DeleteGitConnectionCommandInput,
  DeleteGitConnectionCommandOutput,
} from "./commands/DeleteGitConnectionCommand";
import type {
  DeleteIdentityProviderConfigCommandInput,
  DeleteIdentityProviderConfigCommandOutput,
} from "./commands/DeleteIdentityProviderConfigCommand";
import type {
  DeleteIntegrationConfigurationCommandInput,
  DeleteIntegrationConfigurationCommandOutput,
} from "./commands/DeleteIntegrationConfigurationCommand";
import type {
  DeleteIntegrationConnectionCommandInput,
  DeleteIntegrationConnectionCommandOutput,
} from "./commands/DeleteIntegrationConnectionCommand";
import type {
  DeleteNetworkConnectorCommandInput,
  DeleteNetworkConnectorCommandOutput,
} from "./commands/DeleteNetworkConnectorCommand";
import type {
  DeleteSourceUploadCommandInput,
  DeleteSourceUploadCommandOutput,
} from "./commands/DeleteSourceUploadCommand";
import type {
  DisableAccessControlCommandInput,
  DisableAccessControlCommandOutput,
} from "./commands/DisableAccessControlCommand";
import type {
  EnableAccessControlCommandInput,
  EnableAccessControlCommandOutput,
} from "./commands/EnableAccessControlCommand";
import type { GetAccessControlCommandInput, GetAccessControlCommandOutput } from "./commands/GetAccessControlCommand";
import type { GetAliasCommandInput, GetAliasCommandOutput } from "./commands/GetAliasCommand";
import type { GetApiKeyCommandInput, GetApiKeyCommandOutput } from "./commands/GetApiKeyCommand";
import type { GetAppCommandInput, GetAppCommandOutput } from "./commands/GetAppCommand";
import type { GetBranchCommandInput, GetBranchCommandOutput } from "./commands/GetBranchCommand";
import type { GetDeploymentCommandInput, GetDeploymentCommandOutput } from "./commands/GetDeploymentCommand";
import type {
  GetDomainAssociationCommandInput,
  GetDomainAssociationCommandOutput,
} from "./commands/GetDomainAssociationCommand";
import type {
  GetDomainConnectUrlCommandInput,
  GetDomainConnectUrlCommandOutput,
} from "./commands/GetDomainConnectUrlCommand";
import type { GetEnvironmentCommandInput, GetEnvironmentCommandOutput } from "./commands/GetEnvironmentCommand";
import type {
  GetEnvironmentsForNetworkConnectorCommandInput,
  GetEnvironmentsForNetworkConnectorCommandOutput,
} from "./commands/GetEnvironmentsForNetworkConnectorCommand";
import type { GetFileCommandInput, GetFileCommandOutput } from "./commands/GetFileCommand";
import type { GetFolderCommandInput, GetFolderCommandOutput } from "./commands/GetFolderCommand";
import type {
  GetIdentityProviderConfigCommandInput,
  GetIdentityProviderConfigCommandOutput,
} from "./commands/GetIdentityProviderConfigCommand";
import type {
  GetIntegrationConfigurationCommandInput,
  GetIntegrationConfigurationCommandOutput,
} from "./commands/GetIntegrationConfigurationCommand";
import type {
  GetIntegrationConnectionCommandInput,
  GetIntegrationConnectionCommandOutput,
} from "./commands/GetIntegrationConnectionCommand";
import type {
  GetNetworkConnectorCommandInput,
  GetNetworkConnectorCommandOutput,
} from "./commands/GetNetworkConnectorCommand";
import type { GetRestoreWindowCommandInput, GetRestoreWindowCommandOutput } from "./commands/GetRestoreWindowCommand";
import type { GetSourceUploadCommandInput, GetSourceUploadCommandOutput } from "./commands/GetSourceUploadCommand";
import type {
  ListAccessControlsCommandInput,
  ListAccessControlsCommandOutput,
} from "./commands/ListAccessControlsCommand";
import type { ListAliasesCommandInput, ListAliasesCommandOutput } from "./commands/ListAliasesCommand";
import type { ListApiKeysCommandInput, ListApiKeysCommandOutput } from "./commands/ListApiKeysCommand";
import type { ListAppsCommandInput, ListAppsCommandOutput } from "./commands/ListAppsCommand";
import type { ListBranchesCommandInput, ListBranchesCommandOutput } from "./commands/ListBranchesCommand";
import type {
  ListDeploymentsForAppCommandInput,
  ListDeploymentsForAppCommandOutput,
} from "./commands/ListDeploymentsForAppCommand";
import type {
  ListDeploymentsForEnvironmentCommandInput,
  ListDeploymentsForEnvironmentCommandOutput,
} from "./commands/ListDeploymentsForEnvironmentCommand";
import type {
  ListDomainAssociationsForAccountCommandInput,
  ListDomainAssociationsForAccountCommandOutput,
} from "./commands/ListDomainAssociationsForAccountCommand";
import type {
  ListDomainAssociationsForAppCommandInput,
  ListDomainAssociationsForAppCommandOutput,
} from "./commands/ListDomainAssociationsForAppCommand";
import type { ListEnvironmentsCommandInput, ListEnvironmentsCommandOutput } from "./commands/ListEnvironmentsCommand";
import type {
  ListEnvironmentVariablesCommandInput,
  ListEnvironmentVariablesCommandOutput,
} from "./commands/ListEnvironmentVariablesCommand";
import type { ListGitBranchesCommandInput, ListGitBranchesCommandOutput } from "./commands/ListGitBranchesCommand";
import type {
  ListGitConnectionsCommandInput,
  ListGitConnectionsCommandOutput,
} from "./commands/ListGitConnectionsCommand";
import type {
  ListIntegrationConfigurationsCommandInput,
  ListIntegrationConfigurationsCommandOutput,
} from "./commands/ListIntegrationConfigurationsCommand";
import type {
  ListIntegrationConnectionsCommandInput,
  ListIntegrationConnectionsCommandOutput,
} from "./commands/ListIntegrationConnectionsCommand";
import type {
  ListIntegrationTypesCommandInput,
  ListIntegrationTypesCommandOutput,
} from "./commands/ListIntegrationTypesCommand";
import type {
  ListNetworkConnectorsCommandInput,
  ListNetworkConnectorsCommandOutput,
} from "./commands/ListNetworkConnectorsCommand";
import type {
  ListPlanViolationsCommandInput,
  ListPlanViolationsCommandOutput,
} from "./commands/ListPlanViolationsCommand";
import type { ListRepositoriesCommandInput, ListRepositoriesCommandOutput } from "./commands/ListRepositoriesCommand";
import type {
  ListSourceUploadsCommandInput,
  ListSourceUploadsCommandOutput,
} from "./commands/ListSourceUploadsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutEnvironmentVariablesCommandInput,
  PutEnvironmentVariablesCommandOutput,
} from "./commands/PutEnvironmentVariablesCommand";
import type {
  PutIdentityProviderConfigCommandInput,
  PutIdentityProviderConfigCommandOutput,
} from "./commands/PutIdentityProviderConfigCommand";
import type { ResetCacheCommandInput, ResetCacheCommandOutput } from "./commands/ResetCacheCommand";
import type { RestoreBranchCommandInput, RestoreBranchCommandOutput } from "./commands/RestoreBranchCommand";
import type { ResumeBackendCommandInput, ResumeBackendCommandOutput } from "./commands/ResumeBackendCommand";
import type { RevokeApiKeyCommandInput, RevokeApiKeyCommandOutput } from "./commands/RevokeApiKeyCommand";
import type {
  RotateIdentityProviderSecretCommandInput,
  RotateIdentityProviderSecretCommandOutput,
} from "./commands/RotateIdentityProviderSecretCommand";
import type {
  StartAuthorizationFlowCommandInput,
  StartAuthorizationFlowCommandOutput,
} from "./commands/StartAuthorizationFlowCommand";
import type {
  StartCacheRevalidationCommandInput,
  StartCacheRevalidationCommandOutput,
} from "./commands/StartCacheRevalidationCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAccessControlCommandInput,
  UpdateAccessControlCommandOutput,
} from "./commands/UpdateAccessControlCommand";
import type {
  UpdateAliasRoutingCommandInput,
  UpdateAliasRoutingCommandOutput,
} from "./commands/UpdateAliasRoutingCommand";
import type { UpdateAppCommandInput, UpdateAppCommandOutput } from "./commands/UpdateAppCommand";
import type {
  UpdateDomainAssociationCommandInput,
  UpdateDomainAssociationCommandOutput,
} from "./commands/UpdateDomainAssociationCommand";
import type {
  UpdateEnvironmentCommandInput,
  UpdateEnvironmentCommandOutput,
} from "./commands/UpdateEnvironmentCommand";
import type {
  UpdateIntegrationConfigurationCommandInput,
  UpdateIntegrationConfigurationCommandOutput,
} from "./commands/UpdateIntegrationConfigurationCommand";
import type {
  UpdateNetworkConnectorCommandInput,
  UpdateNetworkConnectorCommandOutput,
} from "./commands/UpdateNetworkConnectorCommand";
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
  | AcceptForkPullRequestDeploymentCommandInput
  | CancelGradualRolloutCommandInput
  | CreateAppCommandInput
  | CreateDeploymentCommandInput
  | CreateDomainAssociationCommandInput
  | CreateEnvironmentCommandInput
  | CreateIntegrationConfigurationCommandInput
  | CreateIntegrationConnectionCommandInput
  | CreateNetworkConnectorCommandInput
  | CreateSourceUploadCommandInput
  | DeleteAliasCommandInput
  | DeleteAppCommandInput
  | DeleteBackendFromAppCommandInput
  | DeleteBranchCommandInput
  | DeleteDeploymentCommandInput
  | DeleteDomainAssociationCommandInput
  | DeleteEnvironmentCommandInput
  | DeleteEnvironmentVariablesCommandInput
  | DeleteGitConnectionCommandInput
  | DeleteIdentityProviderConfigCommandInput
  | DeleteIntegrationConfigurationCommandInput
  | DeleteIntegrationConnectionCommandInput
  | DeleteNetworkConnectorCommandInput
  | DeleteSourceUploadCommandInput
  | DisableAccessControlCommandInput
  | EnableAccessControlCommandInput
  | GetAccessControlCommandInput
  | GetAliasCommandInput
  | GetApiKeyCommandInput
  | GetAppCommandInput
  | GetBranchCommandInput
  | GetDeploymentCommandInput
  | GetDomainAssociationCommandInput
  | GetDomainConnectUrlCommandInput
  | GetEnvironmentCommandInput
  | GetEnvironmentsForNetworkConnectorCommandInput
  | GetFileCommandInput
  | GetFolderCommandInput
  | GetIdentityProviderConfigCommandInput
  | GetIntegrationConfigurationCommandInput
  | GetIntegrationConnectionCommandInput
  | GetNetworkConnectorCommandInput
  | GetRestoreWindowCommandInput
  | GetSourceUploadCommandInput
  | ListAccessControlsCommandInput
  | ListAliasesCommandInput
  | ListApiKeysCommandInput
  | ListAppsCommandInput
  | ListBranchesCommandInput
  | ListDeploymentsForAppCommandInput
  | ListDeploymentsForEnvironmentCommandInput
  | ListDomainAssociationsForAccountCommandInput
  | ListDomainAssociationsForAppCommandInput
  | ListEnvironmentVariablesCommandInput
  | ListEnvironmentsCommandInput
  | ListGitBranchesCommandInput
  | ListGitConnectionsCommandInput
  | ListIntegrationConfigurationsCommandInput
  | ListIntegrationConnectionsCommandInput
  | ListIntegrationTypesCommandInput
  | ListNetworkConnectorsCommandInput
  | ListPlanViolationsCommandInput
  | ListRepositoriesCommandInput
  | ListSourceUploadsCommandInput
  | ListTagsForResourceCommandInput
  | PutEnvironmentVariablesCommandInput
  | PutIdentityProviderConfigCommandInput
  | ResetCacheCommandInput
  | RestoreBranchCommandInput
  | ResumeBackendCommandInput
  | RevokeApiKeyCommandInput
  | RotateIdentityProviderSecretCommandInput
  | StartAuthorizationFlowCommandInput
  | StartCacheRevalidationCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAccessControlCommandInput
  | UpdateAliasRoutingCommandInput
  | UpdateAppCommandInput
  | UpdateDomainAssociationCommandInput
  | UpdateEnvironmentCommandInput
  | UpdateIntegrationConfigurationCommandInput
  | UpdateNetworkConnectorCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptForkPullRequestDeploymentCommandOutput
  | CancelGradualRolloutCommandOutput
  | CreateAppCommandOutput
  | CreateDeploymentCommandOutput
  | CreateDomainAssociationCommandOutput
  | CreateEnvironmentCommandOutput
  | CreateIntegrationConfigurationCommandOutput
  | CreateIntegrationConnectionCommandOutput
  | CreateNetworkConnectorCommandOutput
  | CreateSourceUploadCommandOutput
  | DeleteAliasCommandOutput
  | DeleteAppCommandOutput
  | DeleteBackendFromAppCommandOutput
  | DeleteBranchCommandOutput
  | DeleteDeploymentCommandOutput
  | DeleteDomainAssociationCommandOutput
  | DeleteEnvironmentCommandOutput
  | DeleteEnvironmentVariablesCommandOutput
  | DeleteGitConnectionCommandOutput
  | DeleteIdentityProviderConfigCommandOutput
  | DeleteIntegrationConfigurationCommandOutput
  | DeleteIntegrationConnectionCommandOutput
  | DeleteNetworkConnectorCommandOutput
  | DeleteSourceUploadCommandOutput
  | DisableAccessControlCommandOutput
  | EnableAccessControlCommandOutput
  | GetAccessControlCommandOutput
  | GetAliasCommandOutput
  | GetApiKeyCommandOutput
  | GetAppCommandOutput
  | GetBranchCommandOutput
  | GetDeploymentCommandOutput
  | GetDomainAssociationCommandOutput
  | GetDomainConnectUrlCommandOutput
  | GetEnvironmentCommandOutput
  | GetEnvironmentsForNetworkConnectorCommandOutput
  | GetFileCommandOutput
  | GetFolderCommandOutput
  | GetIdentityProviderConfigCommandOutput
  | GetIntegrationConfigurationCommandOutput
  | GetIntegrationConnectionCommandOutput
  | GetNetworkConnectorCommandOutput
  | GetRestoreWindowCommandOutput
  | GetSourceUploadCommandOutput
  | ListAccessControlsCommandOutput
  | ListAliasesCommandOutput
  | ListApiKeysCommandOutput
  | ListAppsCommandOutput
  | ListBranchesCommandOutput
  | ListDeploymentsForAppCommandOutput
  | ListDeploymentsForEnvironmentCommandOutput
  | ListDomainAssociationsForAccountCommandOutput
  | ListDomainAssociationsForAppCommandOutput
  | ListEnvironmentVariablesCommandOutput
  | ListEnvironmentsCommandOutput
  | ListGitBranchesCommandOutput
  | ListGitConnectionsCommandOutput
  | ListIntegrationConfigurationsCommandOutput
  | ListIntegrationConnectionsCommandOutput
  | ListIntegrationTypesCommandOutput
  | ListNetworkConnectorsCommandOutput
  | ListPlanViolationsCommandOutput
  | ListRepositoriesCommandOutput
  | ListSourceUploadsCommandOutput
  | ListTagsForResourceCommandOutput
  | PutEnvironmentVariablesCommandOutput
  | PutIdentityProviderConfigCommandOutput
  | ResetCacheCommandOutput
  | RestoreBranchCommandOutput
  | ResumeBackendCommandOutput
  | RevokeApiKeyCommandOutput
  | RotateIdentityProviderSecretCommandOutput
  | StartAuthorizationFlowCommandOutput
  | StartCacheRevalidationCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAccessControlCommandOutput
  | UpdateAliasRoutingCommandOutput
  | UpdateAppCommandOutput
  | UpdateDomainAssociationCommandOutput
  | UpdateEnvironmentCommandOutput
  | UpdateIntegrationConfigurationCommandOutput
  | UpdateNetworkConnectorCommandOutput;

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
export type AmplifyGen3ClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of AmplifyGen3Client class constructor that set the region, credentials and other options.
 */
export interface AmplifyGen3ClientConfig extends AmplifyGen3ClientConfigType {}

/**
 * @public
 */
export type AmplifyGen3ClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of AmplifyGen3Client class. This is resolved and normalized from the
 *  {@link AmplifyGen3ClientConfig | constructor configuration interface}.
 */
export interface AmplifyGen3ClientResolvedConfig extends AmplifyGen3ClientResolvedConfigType {}

/**
 * Provides API operations to create and manage Amplify Gen 3 apps, environments, deployments, custom domains, integrations, and related
 * resources.
 *
 * @public
 */
export class AmplifyGen3Client extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  AmplifyGen3ClientResolvedConfig
> {
  /**
   * The resolved configuration of AmplifyGen3Client class. This is resolved and normalized from the
   * {@link AmplifyGen3ClientConfig | constructor configuration interface}.
   */
  readonly config: AmplifyGen3ClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<AmplifyGen3ClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultAmplifyGen3HttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: AmplifyGen3ClientResolvedConfig) =>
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
