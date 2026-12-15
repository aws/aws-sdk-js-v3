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
  defaultNetworkFlowMonitorHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type { CreateMonitorCommandInput, CreateMonitorCommandOutput } from "./commands/CreateMonitorCommand";
import type {
  CreatePerformanceMonitorCommandInput,
  CreatePerformanceMonitorCommandOutput,
} from "./commands/CreatePerformanceMonitorCommand";
import type { CreateScopeCommandInput, CreateScopeCommandOutput } from "./commands/CreateScopeCommand";
import type { DeleteMonitorCommandInput, DeleteMonitorCommandOutput } from "./commands/DeleteMonitorCommand";
import type {
  DeletePerformanceMonitorCommandInput,
  DeletePerformanceMonitorCommandOutput,
} from "./commands/DeletePerformanceMonitorCommand";
import type { DeleteScopeCommandInput, DeleteScopeCommandOutput } from "./commands/DeleteScopeCommand";
import type { GetMonitorCommandInput, GetMonitorCommandOutput } from "./commands/GetMonitorCommand";
import type {
  GetMonitorScopeSuggestionsCommandInput,
  GetMonitorScopeSuggestionsCommandOutput,
} from "./commands/GetMonitorScopeSuggestionsCommand";
import type {
  GetPerformanceMonitorCommandInput,
  GetPerformanceMonitorCommandOutput,
} from "./commands/GetPerformanceMonitorCommand";
import type {
  GetQueryResultsMonitorTopContributorsCommandInput,
  GetQueryResultsMonitorTopContributorsCommandOutput,
} from "./commands/GetQueryResultsMonitorTopContributorsCommand";
import type {
  GetQueryResultsPerformanceMonitorCommandInput,
  GetQueryResultsPerformanceMonitorCommandOutput,
} from "./commands/GetQueryResultsPerformanceMonitorCommand";
import type {
  GetQueryResultsWorkloadInsightsTopContributorsCommandInput,
  GetQueryResultsWorkloadInsightsTopContributorsCommandOutput,
} from "./commands/GetQueryResultsWorkloadInsightsTopContributorsCommand";
import type {
  GetQueryResultsWorkloadInsightsTopContributorsDataCommandInput,
  GetQueryResultsWorkloadInsightsTopContributorsDataCommandOutput,
} from "./commands/GetQueryResultsWorkloadInsightsTopContributorsDataCommand";
import type {
  GetQueryStatusMonitorTopContributorsCommandInput,
  GetQueryStatusMonitorTopContributorsCommandOutput,
} from "./commands/GetQueryStatusMonitorTopContributorsCommand";
import type {
  GetQueryStatusPerformanceMonitorCommandInput,
  GetQueryStatusPerformanceMonitorCommandOutput,
} from "./commands/GetQueryStatusPerformanceMonitorCommand";
import type {
  GetQueryStatusWorkloadInsightsTopContributorsCommandInput,
  GetQueryStatusWorkloadInsightsTopContributorsCommandOutput,
} from "./commands/GetQueryStatusWorkloadInsightsTopContributorsCommand";
import type {
  GetQueryStatusWorkloadInsightsTopContributorsDataCommandInput,
  GetQueryStatusWorkloadInsightsTopContributorsDataCommandOutput,
} from "./commands/GetQueryStatusWorkloadInsightsTopContributorsDataCommand";
import type { GetScopeCommandInput, GetScopeCommandOutput } from "./commands/GetScopeCommand";
import type { ListMonitorsCommandInput, ListMonitorsCommandOutput } from "./commands/ListMonitorsCommand";
import type {
  ListPerformanceMonitorsCommandInput,
  ListPerformanceMonitorsCommandOutput,
} from "./commands/ListPerformanceMonitorsCommand";
import type { ListScopesCommandInput, ListScopesCommandOutput } from "./commands/ListScopesCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  StartQueryMonitorTopContributorsCommandInput,
  StartQueryMonitorTopContributorsCommandOutput,
} from "./commands/StartQueryMonitorTopContributorsCommand";
import type {
  StartQueryPerformanceMonitorCommandInput,
  StartQueryPerformanceMonitorCommandOutput,
} from "./commands/StartQueryPerformanceMonitorCommand";
import type {
  StartQueryWorkloadInsightsTopContributorsCommandInput,
  StartQueryWorkloadInsightsTopContributorsCommandOutput,
} from "./commands/StartQueryWorkloadInsightsTopContributorsCommand";
import type {
  StartQueryWorkloadInsightsTopContributorsDataCommandInput,
  StartQueryWorkloadInsightsTopContributorsDataCommandOutput,
} from "./commands/StartQueryWorkloadInsightsTopContributorsDataCommand";
import type {
  StopQueryMonitorTopContributorsCommandInput,
  StopQueryMonitorTopContributorsCommandOutput,
} from "./commands/StopQueryMonitorTopContributorsCommand";
import type {
  StopQueryPerformanceMonitorCommandInput,
  StopQueryPerformanceMonitorCommandOutput,
} from "./commands/StopQueryPerformanceMonitorCommand";
import type {
  StopQueryWorkloadInsightsTopContributorsCommandInput,
  StopQueryWorkloadInsightsTopContributorsCommandOutput,
} from "./commands/StopQueryWorkloadInsightsTopContributorsCommand";
import type {
  StopQueryWorkloadInsightsTopContributorsDataCommandInput,
  StopQueryWorkloadInsightsTopContributorsDataCommandOutput,
} from "./commands/StopQueryWorkloadInsightsTopContributorsDataCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type { UpdateMonitorCommandInput, UpdateMonitorCommandOutput } from "./commands/UpdateMonitorCommand";
import type {
  UpdatePerformanceMonitorCommandInput,
  UpdatePerformanceMonitorCommandOutput,
} from "./commands/UpdatePerformanceMonitorCommand";
import type { UpdateScopeCommandInput, UpdateScopeCommandOutput } from "./commands/UpdateScopeCommand";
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
  | CreateMonitorCommandInput
  | CreatePerformanceMonitorCommandInput
  | CreateScopeCommandInput
  | DeleteMonitorCommandInput
  | DeletePerformanceMonitorCommandInput
  | DeleteScopeCommandInput
  | GetMonitorCommandInput
  | GetMonitorScopeSuggestionsCommandInput
  | GetPerformanceMonitorCommandInput
  | GetQueryResultsMonitorTopContributorsCommandInput
  | GetQueryResultsPerformanceMonitorCommandInput
  | GetQueryResultsWorkloadInsightsTopContributorsCommandInput
  | GetQueryResultsWorkloadInsightsTopContributorsDataCommandInput
  | GetQueryStatusMonitorTopContributorsCommandInput
  | GetQueryStatusPerformanceMonitorCommandInput
  | GetQueryStatusWorkloadInsightsTopContributorsCommandInput
  | GetQueryStatusWorkloadInsightsTopContributorsDataCommandInput
  | GetScopeCommandInput
  | ListMonitorsCommandInput
  | ListPerformanceMonitorsCommandInput
  | ListScopesCommandInput
  | ListTagsForResourceCommandInput
  | StartQueryMonitorTopContributorsCommandInput
  | StartQueryPerformanceMonitorCommandInput
  | StartQueryWorkloadInsightsTopContributorsCommandInput
  | StartQueryWorkloadInsightsTopContributorsDataCommandInput
  | StopQueryMonitorTopContributorsCommandInput
  | StopQueryPerformanceMonitorCommandInput
  | StopQueryWorkloadInsightsTopContributorsCommandInput
  | StopQueryWorkloadInsightsTopContributorsDataCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateMonitorCommandInput
  | UpdatePerformanceMonitorCommandInput
  | UpdateScopeCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | CreateMonitorCommandOutput
  | CreatePerformanceMonitorCommandOutput
  | CreateScopeCommandOutput
  | DeleteMonitorCommandOutput
  | DeletePerformanceMonitorCommandOutput
  | DeleteScopeCommandOutput
  | GetMonitorCommandOutput
  | GetMonitorScopeSuggestionsCommandOutput
  | GetPerformanceMonitorCommandOutput
  | GetQueryResultsMonitorTopContributorsCommandOutput
  | GetQueryResultsPerformanceMonitorCommandOutput
  | GetQueryResultsWorkloadInsightsTopContributorsCommandOutput
  | GetQueryResultsWorkloadInsightsTopContributorsDataCommandOutput
  | GetQueryStatusMonitorTopContributorsCommandOutput
  | GetQueryStatusPerformanceMonitorCommandOutput
  | GetQueryStatusWorkloadInsightsTopContributorsCommandOutput
  | GetQueryStatusWorkloadInsightsTopContributorsDataCommandOutput
  | GetScopeCommandOutput
  | ListMonitorsCommandOutput
  | ListPerformanceMonitorsCommandOutput
  | ListScopesCommandOutput
  | ListTagsForResourceCommandOutput
  | StartQueryMonitorTopContributorsCommandOutput
  | StartQueryPerformanceMonitorCommandOutput
  | StartQueryWorkloadInsightsTopContributorsCommandOutput
  | StartQueryWorkloadInsightsTopContributorsDataCommandOutput
  | StopQueryMonitorTopContributorsCommandOutput
  | StopQueryPerformanceMonitorCommandOutput
  | StopQueryWorkloadInsightsTopContributorsCommandOutput
  | StopQueryWorkloadInsightsTopContributorsDataCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateMonitorCommandOutput
  | UpdatePerformanceMonitorCommandOutput
  | UpdateScopeCommandOutput;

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
export type NetworkFlowMonitorClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of NetworkFlowMonitorClient class constructor that set the region, credentials and other options.
 */
export interface NetworkFlowMonitorClientConfig extends NetworkFlowMonitorClientConfigType {}

/**
 * @public
 */
export type NetworkFlowMonitorClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of NetworkFlowMonitorClient class. This is resolved and normalized from the
 *  {@link NetworkFlowMonitorClientConfig | constructor configuration interface}.
 */
export interface NetworkFlowMonitorClientResolvedConfig extends NetworkFlowMonitorClientResolvedConfigType {}

/**
 * Network Flow Monitor is a feature of Amazon CloudWatch Network Monitoring that provides visibility into the performance of network
 * flows for your Amazon Web Services workloads, between instances in subnets, as well as to and from Amazon Web Services. Lightweight
 * agents that you install on the instances capture performance metrics for your network flows, such as packet loss and latency, and send
 * them to the Network Flow Monitor backend. Then, you can view and analyze metrics from the top contributors for each metric type, to
 * help troubleshoot issues.
 *
 * In addition, when you create a monitor, Network Flow Monitor provides a network health indicator (NHI) that informs you whether there
 * were Amazon Web Services network issues for one or more of the network flows tracked by a monitor, during a time period that you
 * choose. By using this value, you can independently determine if the Amazon Web Services network is impacting your workload during a
 * specific time frame, to help you focus troubleshooting efforts.
 *
 * To learn more about Network Flow Monitor, see the [Network Flow Monitor User
 * Guide](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor.html) in the Amazon CloudWatch User
 * Guide.
 *
 * @public
 */
export class NetworkFlowMonitorClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  NetworkFlowMonitorClientResolvedConfig
> {
  /**
   * The resolved configuration of NetworkFlowMonitorClient class. This is resolved and normalized from the
   * {@link NetworkFlowMonitorClientConfig | constructor configuration interface}.
   */
  readonly config: NetworkFlowMonitorClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<NetworkFlowMonitorClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultNetworkFlowMonitorHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: NetworkFlowMonitorClientResolvedConfig) =>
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
