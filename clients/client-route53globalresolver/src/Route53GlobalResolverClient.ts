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
  defaultRoute53GlobalResolverHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AssociateHostedZoneCommandInput,
  AssociateHostedZoneCommandOutput,
} from "./commands/AssociateHostedZoneCommand";
import type {
  BatchCreateFirewallRuleCommandInput,
  BatchCreateFirewallRuleCommandOutput,
} from "./commands/BatchCreateFirewallRuleCommand";
import type {
  BatchDeleteFirewallRuleCommandInput,
  BatchDeleteFirewallRuleCommandOutput,
} from "./commands/BatchDeleteFirewallRuleCommand";
import type {
  BatchUpdateFirewallRuleCommandInput,
  BatchUpdateFirewallRuleCommandOutput,
} from "./commands/BatchUpdateFirewallRuleCommand";
import type {
  CreateAccessSourceCommandInput,
  CreateAccessSourceCommandOutput,
} from "./commands/CreateAccessSourceCommand";
import type {
  CreateAccessTokenCommandInput,
  CreateAccessTokenCommandOutput,
} from "./commands/CreateAccessTokenCommand";
import type {
  CreateCoreNetworkEndpointCommandInput,
  CreateCoreNetworkEndpointCommandOutput,
} from "./commands/CreateCoreNetworkEndpointCommand";
import type { CreateDNSViewCommandInput, CreateDNSViewCommandOutput } from "./commands/CreateDNSViewCommand";
import type {
  CreateFirewallDomainListCommandInput,
  CreateFirewallDomainListCommandOutput,
} from "./commands/CreateFirewallDomainListCommand";
import type {
  CreateFirewallRuleCommandInput,
  CreateFirewallRuleCommandOutput,
} from "./commands/CreateFirewallRuleCommand";
import type {
  CreateGlobalResolverCommandInput,
  CreateGlobalResolverCommandOutput,
} from "./commands/CreateGlobalResolverCommand";
import type {
  DeleteAccessSourceCommandInput,
  DeleteAccessSourceCommandOutput,
} from "./commands/DeleteAccessSourceCommand";
import type {
  DeleteAccessTokenCommandInput,
  DeleteAccessTokenCommandOutput,
} from "./commands/DeleteAccessTokenCommand";
import type {
  DeleteCoreNetworkEndpointCommandInput,
  DeleteCoreNetworkEndpointCommandOutput,
} from "./commands/DeleteCoreNetworkEndpointCommand";
import type { DeleteDNSViewCommandInput, DeleteDNSViewCommandOutput } from "./commands/DeleteDNSViewCommand";
import type {
  DeleteFirewallDomainListCommandInput,
  DeleteFirewallDomainListCommandOutput,
} from "./commands/DeleteFirewallDomainListCommand";
import type {
  DeleteFirewallRuleCommandInput,
  DeleteFirewallRuleCommandOutput,
} from "./commands/DeleteFirewallRuleCommand";
import type {
  DeleteGlobalResolverCommandInput,
  DeleteGlobalResolverCommandOutput,
} from "./commands/DeleteGlobalResolverCommand";
import type { DisableDNSViewCommandInput, DisableDNSViewCommandOutput } from "./commands/DisableDNSViewCommand";
import type {
  DisassociateHostedZoneCommandInput,
  DisassociateHostedZoneCommandOutput,
} from "./commands/DisassociateHostedZoneCommand";
import type { EnableDNSViewCommandInput, EnableDNSViewCommandOutput } from "./commands/EnableDNSViewCommand";
import type { GetAccessSourceCommandInput, GetAccessSourceCommandOutput } from "./commands/GetAccessSourceCommand";
import type { GetAccessTokenCommandInput, GetAccessTokenCommandOutput } from "./commands/GetAccessTokenCommand";
import type {
  GetCoreNetworkEndpointCommandInput,
  GetCoreNetworkEndpointCommandOutput,
} from "./commands/GetCoreNetworkEndpointCommand";
import type { GetDNSViewCommandInput, GetDNSViewCommandOutput } from "./commands/GetDNSViewCommand";
import type {
  GetFirewallDomainListCommandInput,
  GetFirewallDomainListCommandOutput,
} from "./commands/GetFirewallDomainListCommand";
import type { GetFirewallRuleCommandInput, GetFirewallRuleCommandOutput } from "./commands/GetFirewallRuleCommand";
import type {
  GetGlobalResolverCommandInput,
  GetGlobalResolverCommandOutput,
} from "./commands/GetGlobalResolverCommand";
import type {
  GetHostedZoneAssociationCommandInput,
  GetHostedZoneAssociationCommandOutput,
} from "./commands/GetHostedZoneAssociationCommand";
import type {
  GetManagedFirewallDomainListCommandInput,
  GetManagedFirewallDomainListCommandOutput,
} from "./commands/GetManagedFirewallDomainListCommand";
import type {
  ImportFirewallDomainsCommandInput,
  ImportFirewallDomainsCommandOutput,
} from "./commands/ImportFirewallDomainsCommand";
import type {
  ListAccessSourcesCommandInput,
  ListAccessSourcesCommandOutput,
} from "./commands/ListAccessSourcesCommand";
import type { ListAccessTokensCommandInput, ListAccessTokensCommandOutput } from "./commands/ListAccessTokensCommand";
import type {
  ListCoreNetworkEndpointsCommandInput,
  ListCoreNetworkEndpointsCommandOutput,
} from "./commands/ListCoreNetworkEndpointsCommand";
import type { ListDNSViewsCommandInput, ListDNSViewsCommandOutput } from "./commands/ListDNSViewsCommand";
import type {
  ListFirewallDomainListsCommandInput,
  ListFirewallDomainListsCommandOutput,
} from "./commands/ListFirewallDomainListsCommand";
import type {
  ListFirewallDomainsCommandInput,
  ListFirewallDomainsCommandOutput,
} from "./commands/ListFirewallDomainsCommand";
import type {
  ListFirewallRulesCommandInput,
  ListFirewallRulesCommandOutput,
} from "./commands/ListFirewallRulesCommand";
import type {
  ListGlobalResolversCommandInput,
  ListGlobalResolversCommandOutput,
} from "./commands/ListGlobalResolversCommand";
import type {
  ListHostedZoneAssociationsCommandInput,
  ListHostedZoneAssociationsCommandOutput,
} from "./commands/ListHostedZoneAssociationsCommand";
import type {
  ListManagedFirewallDomainListsCommandInput,
  ListManagedFirewallDomainListsCommandOutput,
} from "./commands/ListManagedFirewallDomainListsCommand";
import type {
  ListSharedDNSViewsCommandInput,
  ListSharedDNSViewsCommandOutput,
} from "./commands/ListSharedDNSViewsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAccessSourceCommandInput,
  UpdateAccessSourceCommandOutput,
} from "./commands/UpdateAccessSourceCommand";
import type {
  UpdateAccessTokenCommandInput,
  UpdateAccessTokenCommandOutput,
} from "./commands/UpdateAccessTokenCommand";
import type {
  UpdateCoreNetworkEndpointCommandInput,
  UpdateCoreNetworkEndpointCommandOutput,
} from "./commands/UpdateCoreNetworkEndpointCommand";
import type { UpdateDNSViewCommandInput, UpdateDNSViewCommandOutput } from "./commands/UpdateDNSViewCommand";
import type {
  UpdateFirewallDomainsCommandInput,
  UpdateFirewallDomainsCommandOutput,
} from "./commands/UpdateFirewallDomainsCommand";
import type {
  UpdateFirewallRuleCommandInput,
  UpdateFirewallRuleCommandOutput,
} from "./commands/UpdateFirewallRuleCommand";
import type {
  UpdateGlobalResolverCommandInput,
  UpdateGlobalResolverCommandOutput,
} from "./commands/UpdateGlobalResolverCommand";
import type {
  UpdateHostedZoneAssociationCommandInput,
  UpdateHostedZoneAssociationCommandOutput,
} from "./commands/UpdateHostedZoneAssociationCommand";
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
  | AssociateHostedZoneCommandInput
  | BatchCreateFirewallRuleCommandInput
  | BatchDeleteFirewallRuleCommandInput
  | BatchUpdateFirewallRuleCommandInput
  | CreateAccessSourceCommandInput
  | CreateAccessTokenCommandInput
  | CreateCoreNetworkEndpointCommandInput
  | CreateDNSViewCommandInput
  | CreateFirewallDomainListCommandInput
  | CreateFirewallRuleCommandInput
  | CreateGlobalResolverCommandInput
  | DeleteAccessSourceCommandInput
  | DeleteAccessTokenCommandInput
  | DeleteCoreNetworkEndpointCommandInput
  | DeleteDNSViewCommandInput
  | DeleteFirewallDomainListCommandInput
  | DeleteFirewallRuleCommandInput
  | DeleteGlobalResolverCommandInput
  | DisableDNSViewCommandInput
  | DisassociateHostedZoneCommandInput
  | EnableDNSViewCommandInput
  | GetAccessSourceCommandInput
  | GetAccessTokenCommandInput
  | GetCoreNetworkEndpointCommandInput
  | GetDNSViewCommandInput
  | GetFirewallDomainListCommandInput
  | GetFirewallRuleCommandInput
  | GetGlobalResolverCommandInput
  | GetHostedZoneAssociationCommandInput
  | GetManagedFirewallDomainListCommandInput
  | ImportFirewallDomainsCommandInput
  | ListAccessSourcesCommandInput
  | ListAccessTokensCommandInput
  | ListCoreNetworkEndpointsCommandInput
  | ListDNSViewsCommandInput
  | ListFirewallDomainListsCommandInput
  | ListFirewallDomainsCommandInput
  | ListFirewallRulesCommandInput
  | ListGlobalResolversCommandInput
  | ListHostedZoneAssociationsCommandInput
  | ListManagedFirewallDomainListsCommandInput
  | ListSharedDNSViewsCommandInput
  | ListTagsForResourceCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAccessSourceCommandInput
  | UpdateAccessTokenCommandInput
  | UpdateCoreNetworkEndpointCommandInput
  | UpdateDNSViewCommandInput
  | UpdateFirewallDomainsCommandInput
  | UpdateFirewallRuleCommandInput
  | UpdateGlobalResolverCommandInput
  | UpdateHostedZoneAssociationCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AssociateHostedZoneCommandOutput
  | BatchCreateFirewallRuleCommandOutput
  | BatchDeleteFirewallRuleCommandOutput
  | BatchUpdateFirewallRuleCommandOutput
  | CreateAccessSourceCommandOutput
  | CreateAccessTokenCommandOutput
  | CreateCoreNetworkEndpointCommandOutput
  | CreateDNSViewCommandOutput
  | CreateFirewallDomainListCommandOutput
  | CreateFirewallRuleCommandOutput
  | CreateGlobalResolverCommandOutput
  | DeleteAccessSourceCommandOutput
  | DeleteAccessTokenCommandOutput
  | DeleteCoreNetworkEndpointCommandOutput
  | DeleteDNSViewCommandOutput
  | DeleteFirewallDomainListCommandOutput
  | DeleteFirewallRuleCommandOutput
  | DeleteGlobalResolverCommandOutput
  | DisableDNSViewCommandOutput
  | DisassociateHostedZoneCommandOutput
  | EnableDNSViewCommandOutput
  | GetAccessSourceCommandOutput
  | GetAccessTokenCommandOutput
  | GetCoreNetworkEndpointCommandOutput
  | GetDNSViewCommandOutput
  | GetFirewallDomainListCommandOutput
  | GetFirewallRuleCommandOutput
  | GetGlobalResolverCommandOutput
  | GetHostedZoneAssociationCommandOutput
  | GetManagedFirewallDomainListCommandOutput
  | ImportFirewallDomainsCommandOutput
  | ListAccessSourcesCommandOutput
  | ListAccessTokensCommandOutput
  | ListCoreNetworkEndpointsCommandOutput
  | ListDNSViewsCommandOutput
  | ListFirewallDomainListsCommandOutput
  | ListFirewallDomainsCommandOutput
  | ListFirewallRulesCommandOutput
  | ListGlobalResolversCommandOutput
  | ListHostedZoneAssociationsCommandOutput
  | ListManagedFirewallDomainListsCommandOutput
  | ListSharedDNSViewsCommandOutput
  | ListTagsForResourceCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAccessSourceCommandOutput
  | UpdateAccessTokenCommandOutput
  | UpdateCoreNetworkEndpointCommandOutput
  | UpdateDNSViewCommandOutput
  | UpdateFirewallDomainsCommandOutput
  | UpdateFirewallRuleCommandOutput
  | UpdateGlobalResolverCommandOutput
  | UpdateHostedZoneAssociationCommandOutput;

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
export type Route53GlobalResolverClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of Route53GlobalResolverClient class constructor that set the region, credentials and other options.
 */
export interface Route53GlobalResolverClientConfig extends Route53GlobalResolverClientConfigType {}

/**
 * @public
 */
export type Route53GlobalResolverClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of Route53GlobalResolverClient class. This is resolved and normalized from the
 *  {@link Route53GlobalResolverClientConfig | constructor configuration interface}.
 */
export interface Route53GlobalResolverClientResolvedConfig extends Route53GlobalResolverClientResolvedConfigType {}

/**
 * Amazon Route 53 Global Resolver is a global, internet-accessible DNS resolver that enables customers to resolve and forward traffic for
 * both public and private domains while ensuring security and authenticity of queries over the internet. Route 53 Global Resolver
 * supports DNS-over-port 53 (Do53), DNS-over-TLS (DoT), and DNS-over-HTTPS (DoH) protocols through global anycast IP addresses.
 *
 * > **Important:** Route 53 Global Resolver is a global service that supports resolvers in multiple Amazon Web Services Regions but you
 * > must specify the US East (Ohio) Region to create, update, or otherwise work with Route 53 Global Resolver resources. That is, for
 * > example, specify `--region us-east-2` on Amazon Web Services CLI commands.
 *
 * @public
 */
export class Route53GlobalResolverClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  Route53GlobalResolverClientResolvedConfig
> {
  /**
   * The resolved configuration of Route53GlobalResolverClient class. This is resolved and normalized from the
   * {@link Route53GlobalResolverClientConfig | constructor configuration interface}.
   */
  readonly config: Route53GlobalResolverClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<Route53GlobalResolverClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultRoute53GlobalResolverHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: Route53GlobalResolverClientResolvedConfig) =>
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
