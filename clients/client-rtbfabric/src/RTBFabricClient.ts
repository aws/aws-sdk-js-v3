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
  defaultRTBFabricHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type { AcceptLinkCommandInput, AcceptLinkCommandOutput } from "./commands/AcceptLinkCommand";
import type {
  AssociateCertificateCommandInput,
  AssociateCertificateCommandOutput,
} from "./commands/AssociateCertificateCommand";
import type {
  CreateInboundExternalLinkCommandInput,
  CreateInboundExternalLinkCommandOutput,
} from "./commands/CreateInboundExternalLinkCommand";
import type { CreateLinkCommandInput, CreateLinkCommandOutput } from "./commands/CreateLinkCommand";
import type {
  CreateLinkRoutingRuleCommandInput,
  CreateLinkRoutingRuleCommandOutput,
} from "./commands/CreateLinkRoutingRuleCommand";
import type {
  CreateOutboundExternalLinkCommandInput,
  CreateOutboundExternalLinkCommandOutput,
} from "./commands/CreateOutboundExternalLinkCommand";
import type {
  CreateRequesterGatewayCommandInput,
  CreateRequesterGatewayCommandOutput,
} from "./commands/CreateRequesterGatewayCommand";
import type {
  CreateResponderGatewayCommandInput,
  CreateResponderGatewayCommandOutput,
} from "./commands/CreateResponderGatewayCommand";
import type {
  DeleteInboundExternalLinkCommandInput,
  DeleteInboundExternalLinkCommandOutput,
} from "./commands/DeleteInboundExternalLinkCommand";
import type { DeleteLinkCommandInput, DeleteLinkCommandOutput } from "./commands/DeleteLinkCommand";
import type {
  DeleteLinkRoutingRuleCommandInput,
  DeleteLinkRoutingRuleCommandOutput,
} from "./commands/DeleteLinkRoutingRuleCommand";
import type {
  DeleteOutboundExternalLinkCommandInput,
  DeleteOutboundExternalLinkCommandOutput,
} from "./commands/DeleteOutboundExternalLinkCommand";
import type {
  DeleteRequesterGatewayCommandInput,
  DeleteRequesterGatewayCommandOutput,
} from "./commands/DeleteRequesterGatewayCommand";
import type {
  DeleteResponderGatewayCommandInput,
  DeleteResponderGatewayCommandOutput,
} from "./commands/DeleteResponderGatewayCommand";
import type {
  DisassociateCertificateCommandInput,
  DisassociateCertificateCommandOutput,
} from "./commands/DisassociateCertificateCommand";
import type {
  GetAvailableModuleCommandInput,
  GetAvailableModuleCommandOutput,
} from "./commands/GetAvailableModuleCommand";
import type {
  GetAvailableModuleVersionCommandInput,
  GetAvailableModuleVersionCommandOutput,
} from "./commands/GetAvailableModuleVersionCommand";
import type {
  GetCertificateAssociationCommandInput,
  GetCertificateAssociationCommandOutput,
} from "./commands/GetCertificateAssociationCommand";
import type {
  GetInboundExternalLinkCommandInput,
  GetInboundExternalLinkCommandOutput,
} from "./commands/GetInboundExternalLinkCommand";
import type { GetLinkCommandInput, GetLinkCommandOutput } from "./commands/GetLinkCommand";
import type {
  GetLinkRoutingRuleCommandInput,
  GetLinkRoutingRuleCommandOutput,
} from "./commands/GetLinkRoutingRuleCommand";
import type {
  GetOutboundExternalLinkCommandInput,
  GetOutboundExternalLinkCommandOutput,
} from "./commands/GetOutboundExternalLinkCommand";
import type {
  GetRequesterGatewayCommandInput,
  GetRequesterGatewayCommandOutput,
} from "./commands/GetRequesterGatewayCommand";
import type {
  GetResponderGatewayCommandInput,
  GetResponderGatewayCommandOutput,
} from "./commands/GetResponderGatewayCommand";
import type { GetUpdateCommandInput, GetUpdateCommandOutput } from "./commands/GetUpdateCommand";
import type {
  ListAvailableModulesCommandInput,
  ListAvailableModulesCommandOutput,
} from "./commands/ListAvailableModulesCommand";
import type {
  ListAvailableModuleVersionsCommandInput,
  ListAvailableModuleVersionsCommandOutput,
} from "./commands/ListAvailableModuleVersionsCommand";
import type {
  ListCertificateAssociationsCommandInput,
  ListCertificateAssociationsCommandOutput,
} from "./commands/ListCertificateAssociationsCommand";
import type {
  ListLinkRoutingRulesCommandInput,
  ListLinkRoutingRulesCommandOutput,
} from "./commands/ListLinkRoutingRulesCommand";
import type { ListLinksCommandInput, ListLinksCommandOutput } from "./commands/ListLinksCommand";
import type {
  ListRequesterGatewaysCommandInput,
  ListRequesterGatewaysCommandOutput,
} from "./commands/ListRequesterGatewaysCommand";
import type {
  ListResponderGatewaysCommandInput,
  ListResponderGatewaysCommandOutput,
} from "./commands/ListResponderGatewaysCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type { ListUpdatesCommandInput, ListUpdatesCommandOutput } from "./commands/ListUpdatesCommand";
import type { PutLinkFlowsCommandInput, PutLinkFlowsCommandOutput } from "./commands/PutLinkFlowsCommand";
import type { RejectLinkCommandInput, RejectLinkCommandOutput } from "./commands/RejectLinkCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type { UpdateLinkCommandInput, UpdateLinkCommandOutput } from "./commands/UpdateLinkCommand";
import type {
  UpdateLinkModuleFlowCommandInput,
  UpdateLinkModuleFlowCommandOutput,
} from "./commands/UpdateLinkModuleFlowCommand";
import type {
  UpdateLinkRoutingRuleCommandInput,
  UpdateLinkRoutingRuleCommandOutput,
} from "./commands/UpdateLinkRoutingRuleCommand";
import type {
  UpdateRequesterGatewayCommandInput,
  UpdateRequesterGatewayCommandOutput,
} from "./commands/UpdateRequesterGatewayCommand";
import type {
  UpdateResponderGatewayCommandInput,
  UpdateResponderGatewayCommandOutput,
} from "./commands/UpdateResponderGatewayCommand";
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
  | AcceptLinkCommandInput
  | AssociateCertificateCommandInput
  | CreateInboundExternalLinkCommandInput
  | CreateLinkCommandInput
  | CreateLinkRoutingRuleCommandInput
  | CreateOutboundExternalLinkCommandInput
  | CreateRequesterGatewayCommandInput
  | CreateResponderGatewayCommandInput
  | DeleteInboundExternalLinkCommandInput
  | DeleteLinkCommandInput
  | DeleteLinkRoutingRuleCommandInput
  | DeleteOutboundExternalLinkCommandInput
  | DeleteRequesterGatewayCommandInput
  | DeleteResponderGatewayCommandInput
  | DisassociateCertificateCommandInput
  | GetAvailableModuleCommandInput
  | GetAvailableModuleVersionCommandInput
  | GetCertificateAssociationCommandInput
  | GetInboundExternalLinkCommandInput
  | GetLinkCommandInput
  | GetLinkRoutingRuleCommandInput
  | GetOutboundExternalLinkCommandInput
  | GetRequesterGatewayCommandInput
  | GetResponderGatewayCommandInput
  | GetUpdateCommandInput
  | ListAvailableModuleVersionsCommandInput
  | ListAvailableModulesCommandInput
  | ListCertificateAssociationsCommandInput
  | ListLinkRoutingRulesCommandInput
  | ListLinksCommandInput
  | ListRequesterGatewaysCommandInput
  | ListResponderGatewaysCommandInput
  | ListTagsForResourceCommandInput
  | ListUpdatesCommandInput
  | PutLinkFlowsCommandInput
  | RejectLinkCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateLinkCommandInput
  | UpdateLinkModuleFlowCommandInput
  | UpdateLinkRoutingRuleCommandInput
  | UpdateRequesterGatewayCommandInput
  | UpdateResponderGatewayCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptLinkCommandOutput
  | AssociateCertificateCommandOutput
  | CreateInboundExternalLinkCommandOutput
  | CreateLinkCommandOutput
  | CreateLinkRoutingRuleCommandOutput
  | CreateOutboundExternalLinkCommandOutput
  | CreateRequesterGatewayCommandOutput
  | CreateResponderGatewayCommandOutput
  | DeleteInboundExternalLinkCommandOutput
  | DeleteLinkCommandOutput
  | DeleteLinkRoutingRuleCommandOutput
  | DeleteOutboundExternalLinkCommandOutput
  | DeleteRequesterGatewayCommandOutput
  | DeleteResponderGatewayCommandOutput
  | DisassociateCertificateCommandOutput
  | GetAvailableModuleCommandOutput
  | GetAvailableModuleVersionCommandOutput
  | GetCertificateAssociationCommandOutput
  | GetInboundExternalLinkCommandOutput
  | GetLinkCommandOutput
  | GetLinkRoutingRuleCommandOutput
  | GetOutboundExternalLinkCommandOutput
  | GetRequesterGatewayCommandOutput
  | GetResponderGatewayCommandOutput
  | GetUpdateCommandOutput
  | ListAvailableModuleVersionsCommandOutput
  | ListAvailableModulesCommandOutput
  | ListCertificateAssociationsCommandOutput
  | ListLinkRoutingRulesCommandOutput
  | ListLinksCommandOutput
  | ListRequesterGatewaysCommandOutput
  | ListResponderGatewaysCommandOutput
  | ListTagsForResourceCommandOutput
  | ListUpdatesCommandOutput
  | PutLinkFlowsCommandOutput
  | RejectLinkCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateLinkCommandOutput
  | UpdateLinkModuleFlowCommandOutput
  | UpdateLinkRoutingRuleCommandOutput
  | UpdateRequesterGatewayCommandOutput
  | UpdateResponderGatewayCommandOutput;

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
export type RTBFabricClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of RTBFabricClient class constructor that set the region, credentials and other options.
 */
export interface RTBFabricClientConfig extends RTBFabricClientConfigType {}

/**
 * @public
 */
export type RTBFabricClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of RTBFabricClient class. This is resolved and normalized from the
 *  {@link RTBFabricClientConfig | constructor configuration interface}.
 */
export interface RTBFabricClientResolvedConfig extends RTBFabricClientResolvedConfigType {}

/**
 * Amazon Web Services RTB Fabric provides secure, low-latency infrastructure for connecting real-time bidding (RTB) applications. Rather
 * than hosting applications directly, RTB Fabric acts as the connecting fabric that enables your applications to communicate efficiently
 * over private networks instead of the public internet. You maintain complete control over your applications, data, and bidding
 * decisions, while RTB Fabric provides the underlying infrastructure for secure, reliable connectivity.
 *
 * You can use these APIs to complete RTB Fabric tasks, such as setting up audit log ingestions or viewing user access. For more
 * information about RTB Fabric, including the required permissions to use the service, see the [Amazon Web Services RTB Fabric User
 * Guide](https://docs.aws.amazon.com/rtb-fabric/latest/userguide/).
 *
 * @public
 */
export class RTBFabricClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  RTBFabricClientResolvedConfig
> {
  /**
   * The resolved configuration of RTBFabricClient class. This is resolved and normalized from the
   * {@link RTBFabricClientConfig | constructor configuration interface}.
   */
  readonly config: RTBFabricClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<RTBFabricClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultRTBFabricHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: RTBFabricClientResolvedConfig) =>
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
