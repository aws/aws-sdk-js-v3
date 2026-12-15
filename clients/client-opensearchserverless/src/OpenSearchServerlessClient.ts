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
  defaultOpenSearchServerlessHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  BatchGetCollectionCommandInput,
  BatchGetCollectionCommandOutput,
} from "./commands/BatchGetCollectionCommand";
import type {
  BatchGetCollectionGroupCommandInput,
  BatchGetCollectionGroupCommandOutput,
} from "./commands/BatchGetCollectionGroupCommand";
import type {
  BatchGetEffectiveLifecyclePolicyCommandInput,
  BatchGetEffectiveLifecyclePolicyCommandOutput,
} from "./commands/BatchGetEffectiveLifecyclePolicyCommand";
import type {
  BatchGetLifecyclePolicyCommandInput,
  BatchGetLifecyclePolicyCommandOutput,
} from "./commands/BatchGetLifecyclePolicyCommand";
import type {
  BatchGetVpcEndpointCommandInput,
  BatchGetVpcEndpointCommandOutput,
} from "./commands/BatchGetVpcEndpointCommand";
import type {
  CancelIngestionJobCommandInput,
  CancelIngestionJobCommandOutput,
} from "./commands/CancelIngestionJobCommand";
import type {
  CreateAccessPolicyCommandInput,
  CreateAccessPolicyCommandOutput,
} from "./commands/CreateAccessPolicyCommand";
import type { CreateCollectionCommandInput, CreateCollectionCommandOutput } from "./commands/CreateCollectionCommand";
import type {
  CreateCollectionGroupCommandInput,
  CreateCollectionGroupCommandOutput,
} from "./commands/CreateCollectionGroupCommand";
import type { CreateIndexCommandInput, CreateIndexCommandOutput } from "./commands/CreateIndexCommand";
import type {
  CreateIngestionJobCommandInput,
  CreateIngestionJobCommandOutput,
} from "./commands/CreateIngestionJobCommand";
import type {
  CreateIngestionStreamCommandInput,
  CreateIngestionStreamCommandOutput,
} from "./commands/CreateIngestionStreamCommand";
import type {
  CreateLifecyclePolicyCommandInput,
  CreateLifecyclePolicyCommandOutput,
} from "./commands/CreateLifecyclePolicyCommand";
import type {
  CreateSecurityConfigCommandInput,
  CreateSecurityConfigCommandOutput,
} from "./commands/CreateSecurityConfigCommand";
import type {
  CreateSecurityPolicyCommandInput,
  CreateSecurityPolicyCommandOutput,
} from "./commands/CreateSecurityPolicyCommand";
import type {
  CreateVpcEndpointCommandInput,
  CreateVpcEndpointCommandOutput,
} from "./commands/CreateVpcEndpointCommand";
import type {
  DeleteAccessPolicyCommandInput,
  DeleteAccessPolicyCommandOutput,
} from "./commands/DeleteAccessPolicyCommand";
import type { DeleteCollectionCommandInput, DeleteCollectionCommandOutput } from "./commands/DeleteCollectionCommand";
import type {
  DeleteCollectionGroupCommandInput,
  DeleteCollectionGroupCommandOutput,
} from "./commands/DeleteCollectionGroupCommand";
import type { DeleteIndexCommandInput, DeleteIndexCommandOutput } from "./commands/DeleteIndexCommand";
import type {
  DeleteIngestionStreamCommandInput,
  DeleteIngestionStreamCommandOutput,
} from "./commands/DeleteIngestionStreamCommand";
import type {
  DeleteLifecyclePolicyCommandInput,
  DeleteLifecyclePolicyCommandOutput,
} from "./commands/DeleteLifecyclePolicyCommand";
import type {
  DeleteSecurityConfigCommandInput,
  DeleteSecurityConfigCommandOutput,
} from "./commands/DeleteSecurityConfigCommand";
import type {
  DeleteSecurityPolicyCommandInput,
  DeleteSecurityPolicyCommandOutput,
} from "./commands/DeleteSecurityPolicyCommand";
import type {
  DeleteVpcEndpointCommandInput,
  DeleteVpcEndpointCommandOutput,
} from "./commands/DeleteVpcEndpointCommand";
import type { GetAccessPolicyCommandInput, GetAccessPolicyCommandOutput } from "./commands/GetAccessPolicyCommand";
import type {
  GetAccountSettingsCommandInput,
  GetAccountSettingsCommandOutput,
} from "./commands/GetAccountSettingsCommand";
import type { GetIndexCommandInput, GetIndexCommandOutput } from "./commands/GetIndexCommand";
import type { GetIngestionJobCommandInput, GetIngestionJobCommandOutput } from "./commands/GetIngestionJobCommand";
import type {
  GetIngestionStreamCommandInput,
  GetIngestionStreamCommandOutput,
} from "./commands/GetIngestionStreamCommand";
import type { GetPoliciesStatsCommandInput, GetPoliciesStatsCommandOutput } from "./commands/GetPoliciesStatsCommand";
import type {
  GetSecurityConfigCommandInput,
  GetSecurityConfigCommandOutput,
} from "./commands/GetSecurityConfigCommand";
import type {
  GetSecurityPolicyCommandInput,
  GetSecurityPolicyCommandOutput,
} from "./commands/GetSecurityPolicyCommand";
import type {
  ListAccessPoliciesCommandInput,
  ListAccessPoliciesCommandOutput,
} from "./commands/ListAccessPoliciesCommand";
import type {
  ListCollectionGroupsCommandInput,
  ListCollectionGroupsCommandOutput,
} from "./commands/ListCollectionGroupsCommand";
import type { ListCollectionsCommandInput, ListCollectionsCommandOutput } from "./commands/ListCollectionsCommand";
import type {
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
} from "./commands/ListIngestionJobsCommand";
import type {
  ListIngestionStreamsCommandInput,
  ListIngestionStreamsCommandOutput,
} from "./commands/ListIngestionStreamsCommand";
import type {
  ListLifecyclePoliciesCommandInput,
  ListLifecyclePoliciesCommandOutput,
} from "./commands/ListLifecyclePoliciesCommand";
import type {
  ListSecurityConfigsCommandInput,
  ListSecurityConfigsCommandOutput,
} from "./commands/ListSecurityConfigsCommand";
import type {
  ListSecurityPoliciesCommandInput,
  ListSecurityPoliciesCommandOutput,
} from "./commands/ListSecurityPoliciesCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type { ListVpcEndpointsCommandInput, ListVpcEndpointsCommandOutput } from "./commands/ListVpcEndpointsCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAccessPolicyCommandInput,
  UpdateAccessPolicyCommandOutput,
} from "./commands/UpdateAccessPolicyCommand";
import type {
  UpdateAccountSettingsCommandInput,
  UpdateAccountSettingsCommandOutput,
} from "./commands/UpdateAccountSettingsCommand";
import type { UpdateCollectionCommandInput, UpdateCollectionCommandOutput } from "./commands/UpdateCollectionCommand";
import type {
  UpdateCollectionGroupCommandInput,
  UpdateCollectionGroupCommandOutput,
} from "./commands/UpdateCollectionGroupCommand";
import type { UpdateIndexCommandInput, UpdateIndexCommandOutput } from "./commands/UpdateIndexCommand";
import type {
  UpdateLifecyclePolicyCommandInput,
  UpdateLifecyclePolicyCommandOutput,
} from "./commands/UpdateLifecyclePolicyCommand";
import type {
  UpdateSecurityConfigCommandInput,
  UpdateSecurityConfigCommandOutput,
} from "./commands/UpdateSecurityConfigCommand";
import type {
  UpdateSecurityPolicyCommandInput,
  UpdateSecurityPolicyCommandOutput,
} from "./commands/UpdateSecurityPolicyCommand";
import type {
  UpdateVpcEndpointCommandInput,
  UpdateVpcEndpointCommandOutput,
} from "./commands/UpdateVpcEndpointCommand";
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
  | BatchGetCollectionCommandInput
  | BatchGetCollectionGroupCommandInput
  | BatchGetEffectiveLifecyclePolicyCommandInput
  | BatchGetLifecyclePolicyCommandInput
  | BatchGetVpcEndpointCommandInput
  | CancelIngestionJobCommandInput
  | CreateAccessPolicyCommandInput
  | CreateCollectionCommandInput
  | CreateCollectionGroupCommandInput
  | CreateIndexCommandInput
  | CreateIngestionJobCommandInput
  | CreateIngestionStreamCommandInput
  | CreateLifecyclePolicyCommandInput
  | CreateSecurityConfigCommandInput
  | CreateSecurityPolicyCommandInput
  | CreateVpcEndpointCommandInput
  | DeleteAccessPolicyCommandInput
  | DeleteCollectionCommandInput
  | DeleteCollectionGroupCommandInput
  | DeleteIndexCommandInput
  | DeleteIngestionStreamCommandInput
  | DeleteLifecyclePolicyCommandInput
  | DeleteSecurityConfigCommandInput
  | DeleteSecurityPolicyCommandInput
  | DeleteVpcEndpointCommandInput
  | GetAccessPolicyCommandInput
  | GetAccountSettingsCommandInput
  | GetIndexCommandInput
  | GetIngestionJobCommandInput
  | GetIngestionStreamCommandInput
  | GetPoliciesStatsCommandInput
  | GetSecurityConfigCommandInput
  | GetSecurityPolicyCommandInput
  | ListAccessPoliciesCommandInput
  | ListCollectionGroupsCommandInput
  | ListCollectionsCommandInput
  | ListIngestionJobsCommandInput
  | ListIngestionStreamsCommandInput
  | ListLifecyclePoliciesCommandInput
  | ListSecurityConfigsCommandInput
  | ListSecurityPoliciesCommandInput
  | ListTagsForResourceCommandInput
  | ListVpcEndpointsCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAccessPolicyCommandInput
  | UpdateAccountSettingsCommandInput
  | UpdateCollectionCommandInput
  | UpdateCollectionGroupCommandInput
  | UpdateIndexCommandInput
  | UpdateLifecyclePolicyCommandInput
  | UpdateSecurityConfigCommandInput
  | UpdateSecurityPolicyCommandInput
  | UpdateVpcEndpointCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | BatchGetCollectionCommandOutput
  | BatchGetCollectionGroupCommandOutput
  | BatchGetEffectiveLifecyclePolicyCommandOutput
  | BatchGetLifecyclePolicyCommandOutput
  | BatchGetVpcEndpointCommandOutput
  | CancelIngestionJobCommandOutput
  | CreateAccessPolicyCommandOutput
  | CreateCollectionCommandOutput
  | CreateCollectionGroupCommandOutput
  | CreateIndexCommandOutput
  | CreateIngestionJobCommandOutput
  | CreateIngestionStreamCommandOutput
  | CreateLifecyclePolicyCommandOutput
  | CreateSecurityConfigCommandOutput
  | CreateSecurityPolicyCommandOutput
  | CreateVpcEndpointCommandOutput
  | DeleteAccessPolicyCommandOutput
  | DeleteCollectionCommandOutput
  | DeleteCollectionGroupCommandOutput
  | DeleteIndexCommandOutput
  | DeleteIngestionStreamCommandOutput
  | DeleteLifecyclePolicyCommandOutput
  | DeleteSecurityConfigCommandOutput
  | DeleteSecurityPolicyCommandOutput
  | DeleteVpcEndpointCommandOutput
  | GetAccessPolicyCommandOutput
  | GetAccountSettingsCommandOutput
  | GetIndexCommandOutput
  | GetIngestionJobCommandOutput
  | GetIngestionStreamCommandOutput
  | GetPoliciesStatsCommandOutput
  | GetSecurityConfigCommandOutput
  | GetSecurityPolicyCommandOutput
  | ListAccessPoliciesCommandOutput
  | ListCollectionGroupsCommandOutput
  | ListCollectionsCommandOutput
  | ListIngestionJobsCommandOutput
  | ListIngestionStreamsCommandOutput
  | ListLifecyclePoliciesCommandOutput
  | ListSecurityConfigsCommandOutput
  | ListSecurityPoliciesCommandOutput
  | ListTagsForResourceCommandOutput
  | ListVpcEndpointsCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAccessPolicyCommandOutput
  | UpdateAccountSettingsCommandOutput
  | UpdateCollectionCommandOutput
  | UpdateCollectionGroupCommandOutput
  | UpdateIndexCommandOutput
  | UpdateLifecyclePolicyCommandOutput
  | UpdateSecurityConfigCommandOutput
  | UpdateSecurityPolicyCommandOutput
  | UpdateVpcEndpointCommandOutput;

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
export type OpenSearchServerlessClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of OpenSearchServerlessClient class constructor that set the region, credentials and other options.
 */
export interface OpenSearchServerlessClientConfig extends OpenSearchServerlessClientConfigType {}

/**
 * @public
 */
export type OpenSearchServerlessClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of OpenSearchServerlessClient class. This is resolved and normalized from the
 *  {@link OpenSearchServerlessClientConfig | constructor configuration interface}.
 */
export interface OpenSearchServerlessClientResolvedConfig extends OpenSearchServerlessClientResolvedConfigType {}

/**
 * Use the Amazon OpenSearch Serverless API to create, configure, and manage OpenSearch Serverless collections and security policies.
 *
 * OpenSearch Serverless is an on-demand, pre-provisioned serverless configuration for Amazon OpenSearch Service. OpenSearch Serverless
 * removes the operational complexities of provisioning, configuring, and tuning your OpenSearch clusters. It enables you to easily search
 * and analyze petabytes of data without having to worry about the underlying infrastructure and data management.
 *
 * To learn more about OpenSearch Serverless, see [What is Amazon OpenSearch
 * Serverless?](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-overview.html)
 *
 * @public
 */
export class OpenSearchServerlessClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  OpenSearchServerlessClientResolvedConfig
> {
  /**
   * The resolved configuration of OpenSearchServerlessClient class. This is resolved and normalized from the
   * {@link OpenSearchServerlessClientConfig | constructor configuration interface}.
   */
  readonly config: OpenSearchServerlessClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<OpenSearchServerlessClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultOpenSearchServerlessHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: OpenSearchServerlessClientResolvedConfig) =>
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
