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
  defaultNeptunedataHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  CancelGremlinQueryCommandInput,
  CancelGremlinQueryCommandOutput,
} from "./commands/CancelGremlinQueryCommand";
import type {
  CancelIndexRebuildCommandInput,
  CancelIndexRebuildCommandOutput,
} from "./commands/CancelIndexRebuildCommand";
import type { CancelLoaderJobCommandInput, CancelLoaderJobCommandOutput } from "./commands/CancelLoaderJobCommand";
import type {
  CancelMLDataProcessingJobCommandInput,
  CancelMLDataProcessingJobCommandOutput,
} from "./commands/CancelMLDataProcessingJobCommand";
import type {
  CancelMLModelTrainingJobCommandInput,
  CancelMLModelTrainingJobCommandOutput,
} from "./commands/CancelMLModelTrainingJobCommand";
import type {
  CancelMLModelTransformJobCommandInput,
  CancelMLModelTransformJobCommandOutput,
} from "./commands/CancelMLModelTransformJobCommand";
import type {
  CancelOpenCypherQueryCommandInput,
  CancelOpenCypherQueryCommandOutput,
} from "./commands/CancelOpenCypherQueryCommand";
import type { CreateMLEndpointCommandInput, CreateMLEndpointCommandOutput } from "./commands/CreateMLEndpointCommand";
import type { DeleteMLEndpointCommandInput, DeleteMLEndpointCommandOutput } from "./commands/DeleteMLEndpointCommand";
import type {
  DeletePropertygraphStatisticsCommandInput,
  DeletePropertygraphStatisticsCommandOutput,
} from "./commands/DeletePropertygraphStatisticsCommand";
import type {
  DeleteSparqlStatisticsCommandInput,
  DeleteSparqlStatisticsCommandOutput,
} from "./commands/DeleteSparqlStatisticsCommand";
import type { ExecuteFastResetCommandInput, ExecuteFastResetCommandOutput } from "./commands/ExecuteFastResetCommand";
import type {
  ExecuteGremlinExplainQueryCommandInput,
  ExecuteGremlinExplainQueryCommandOutput,
} from "./commands/ExecuteGremlinExplainQueryCommand";
import type {
  ExecuteGremlinProfileQueryCommandInput,
  ExecuteGremlinProfileQueryCommandOutput,
} from "./commands/ExecuteGremlinProfileQueryCommand";
import type {
  ExecuteGremlinQueryCommandInput,
  ExecuteGremlinQueryCommandOutput,
} from "./commands/ExecuteGremlinQueryCommand";
import type {
  ExecuteOpenCypherExplainQueryCommandInput,
  ExecuteOpenCypherExplainQueryCommandOutput,
} from "./commands/ExecuteOpenCypherExplainQueryCommand";
import type {
  ExecuteOpenCypherQueryCommandInput,
  ExecuteOpenCypherQueryCommandOutput,
} from "./commands/ExecuteOpenCypherQueryCommand";
import type { GetEngineStatusCommandInput, GetEngineStatusCommandOutput } from "./commands/GetEngineStatusCommand";
import type {
  GetGremlinQueryStatusCommandInput,
  GetGremlinQueryStatusCommandOutput,
} from "./commands/GetGremlinQueryStatusCommand";
import type {
  GetIndexRebuildStatusCommandInput,
  GetIndexRebuildStatusCommandOutput,
} from "./commands/GetIndexRebuildStatusCommand";
import type {
  GetLoaderJobStatusCommandInput,
  GetLoaderJobStatusCommandOutput,
} from "./commands/GetLoaderJobStatusCommand";
import type {
  GetMLDataProcessingJobCommandInput,
  GetMLDataProcessingJobCommandOutput,
} from "./commands/GetMLDataProcessingJobCommand";
import type { GetMLEndpointCommandInput, GetMLEndpointCommandOutput } from "./commands/GetMLEndpointCommand";
import type {
  GetMLModelTrainingJobCommandInput,
  GetMLModelTrainingJobCommandOutput,
} from "./commands/GetMLModelTrainingJobCommand";
import type {
  GetMLModelTransformJobCommandInput,
  GetMLModelTransformJobCommandOutput,
} from "./commands/GetMLModelTransformJobCommand";
import type {
  GetOpenCypherQueryStatusCommandInput,
  GetOpenCypherQueryStatusCommandOutput,
} from "./commands/GetOpenCypherQueryStatusCommand";
import type {
  GetPropertygraphStatisticsCommandInput,
  GetPropertygraphStatisticsCommandOutput,
} from "./commands/GetPropertygraphStatisticsCommand";
import type {
  GetPropertygraphStreamCommandInput,
  GetPropertygraphStreamCommandOutput,
} from "./commands/GetPropertygraphStreamCommand";
import type {
  GetPropertygraphSummaryCommandInput,
  GetPropertygraphSummaryCommandOutput,
} from "./commands/GetPropertygraphSummaryCommand";
import type {
  GetRDFGraphSummaryCommandInput,
  GetRDFGraphSummaryCommandOutput,
} from "./commands/GetRDFGraphSummaryCommand";
import type {
  GetSparqlStatisticsCommandInput,
  GetSparqlStatisticsCommandOutput,
} from "./commands/GetSparqlStatisticsCommand";
import type { GetSparqlStreamCommandInput, GetSparqlStreamCommandOutput } from "./commands/GetSparqlStreamCommand";
import type { GetStorageInfoCommandInput, GetStorageInfoCommandOutput } from "./commands/GetStorageInfoCommand";
import type {
  ListGremlinQueriesCommandInput,
  ListGremlinQueriesCommandOutput,
} from "./commands/ListGremlinQueriesCommand";
import type {
  ListIndexRebuildsCommandInput,
  ListIndexRebuildsCommandOutput,
} from "./commands/ListIndexRebuildsCommand";
import type { ListLoaderJobsCommandInput, ListLoaderJobsCommandOutput } from "./commands/ListLoaderJobsCommand";
import type {
  ListMLDataProcessingJobsCommandInput,
  ListMLDataProcessingJobsCommandOutput,
} from "./commands/ListMLDataProcessingJobsCommand";
import type { ListMLEndpointsCommandInput, ListMLEndpointsCommandOutput } from "./commands/ListMLEndpointsCommand";
import type {
  ListMLModelTrainingJobsCommandInput,
  ListMLModelTrainingJobsCommandOutput,
} from "./commands/ListMLModelTrainingJobsCommand";
import type {
  ListMLModelTransformJobsCommandInput,
  ListMLModelTransformJobsCommandOutput,
} from "./commands/ListMLModelTransformJobsCommand";
import type {
  ListOpenCypherQueriesCommandInput,
  ListOpenCypherQueriesCommandOutput,
} from "./commands/ListOpenCypherQueriesCommand";
import type {
  ManagePropertygraphStatisticsCommandInput,
  ManagePropertygraphStatisticsCommandOutput,
} from "./commands/ManagePropertygraphStatisticsCommand";
import type {
  ManageSparqlStatisticsCommandInput,
  ManageSparqlStatisticsCommandOutput,
} from "./commands/ManageSparqlStatisticsCommand";
import type {
  StartIndexRebuildCommandInput,
  StartIndexRebuildCommandOutput,
} from "./commands/StartIndexRebuildCommand";
import type { StartLoaderJobCommandInput, StartLoaderJobCommandOutput } from "./commands/StartLoaderJobCommand";
import type {
  StartMLDataProcessingJobCommandInput,
  StartMLDataProcessingJobCommandOutput,
} from "./commands/StartMLDataProcessingJobCommand";
import type {
  StartMLModelTrainingJobCommandInput,
  StartMLModelTrainingJobCommandOutput,
} from "./commands/StartMLModelTrainingJobCommand";
import type {
  StartMLModelTransformJobCommandInput,
  StartMLModelTransformJobCommandOutput,
} from "./commands/StartMLModelTransformJobCommand";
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
  | CancelGremlinQueryCommandInput
  | CancelIndexRebuildCommandInput
  | CancelLoaderJobCommandInput
  | CancelMLDataProcessingJobCommandInput
  | CancelMLModelTrainingJobCommandInput
  | CancelMLModelTransformJobCommandInput
  | CancelOpenCypherQueryCommandInput
  | CreateMLEndpointCommandInput
  | DeleteMLEndpointCommandInput
  | DeletePropertygraphStatisticsCommandInput
  | DeleteSparqlStatisticsCommandInput
  | ExecuteFastResetCommandInput
  | ExecuteGremlinExplainQueryCommandInput
  | ExecuteGremlinProfileQueryCommandInput
  | ExecuteGremlinQueryCommandInput
  | ExecuteOpenCypherExplainQueryCommandInput
  | ExecuteOpenCypherQueryCommandInput
  | GetEngineStatusCommandInput
  | GetGremlinQueryStatusCommandInput
  | GetIndexRebuildStatusCommandInput
  | GetLoaderJobStatusCommandInput
  | GetMLDataProcessingJobCommandInput
  | GetMLEndpointCommandInput
  | GetMLModelTrainingJobCommandInput
  | GetMLModelTransformJobCommandInput
  | GetOpenCypherQueryStatusCommandInput
  | GetPropertygraphStatisticsCommandInput
  | GetPropertygraphStreamCommandInput
  | GetPropertygraphSummaryCommandInput
  | GetRDFGraphSummaryCommandInput
  | GetSparqlStatisticsCommandInput
  | GetSparqlStreamCommandInput
  | GetStorageInfoCommandInput
  | ListGremlinQueriesCommandInput
  | ListIndexRebuildsCommandInput
  | ListLoaderJobsCommandInput
  | ListMLDataProcessingJobsCommandInput
  | ListMLEndpointsCommandInput
  | ListMLModelTrainingJobsCommandInput
  | ListMLModelTransformJobsCommandInput
  | ListOpenCypherQueriesCommandInput
  | ManagePropertygraphStatisticsCommandInput
  | ManageSparqlStatisticsCommandInput
  | StartIndexRebuildCommandInput
  | StartLoaderJobCommandInput
  | StartMLDataProcessingJobCommandInput
  | StartMLModelTrainingJobCommandInput
  | StartMLModelTransformJobCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | CancelGremlinQueryCommandOutput
  | CancelIndexRebuildCommandOutput
  | CancelLoaderJobCommandOutput
  | CancelMLDataProcessingJobCommandOutput
  | CancelMLModelTrainingJobCommandOutput
  | CancelMLModelTransformJobCommandOutput
  | CancelOpenCypherQueryCommandOutput
  | CreateMLEndpointCommandOutput
  | DeleteMLEndpointCommandOutput
  | DeletePropertygraphStatisticsCommandOutput
  | DeleteSparqlStatisticsCommandOutput
  | ExecuteFastResetCommandOutput
  | ExecuteGremlinExplainQueryCommandOutput
  | ExecuteGremlinProfileQueryCommandOutput
  | ExecuteGremlinQueryCommandOutput
  | ExecuteOpenCypherExplainQueryCommandOutput
  | ExecuteOpenCypherQueryCommandOutput
  | GetEngineStatusCommandOutput
  | GetGremlinQueryStatusCommandOutput
  | GetIndexRebuildStatusCommandOutput
  | GetLoaderJobStatusCommandOutput
  | GetMLDataProcessingJobCommandOutput
  | GetMLEndpointCommandOutput
  | GetMLModelTrainingJobCommandOutput
  | GetMLModelTransformJobCommandOutput
  | GetOpenCypherQueryStatusCommandOutput
  | GetPropertygraphStatisticsCommandOutput
  | GetPropertygraphStreamCommandOutput
  | GetPropertygraphSummaryCommandOutput
  | GetRDFGraphSummaryCommandOutput
  | GetSparqlStatisticsCommandOutput
  | GetSparqlStreamCommandOutput
  | GetStorageInfoCommandOutput
  | ListGremlinQueriesCommandOutput
  | ListIndexRebuildsCommandOutput
  | ListLoaderJobsCommandOutput
  | ListMLDataProcessingJobsCommandOutput
  | ListMLEndpointsCommandOutput
  | ListMLModelTrainingJobsCommandOutput
  | ListMLModelTransformJobsCommandOutput
  | ListOpenCypherQueriesCommandOutput
  | ManagePropertygraphStatisticsCommandOutput
  | ManageSparqlStatisticsCommandOutput
  | StartIndexRebuildCommandOutput
  | StartLoaderJobCommandOutput
  | StartMLDataProcessingJobCommandOutput
  | StartMLModelTrainingJobCommandOutput
  | StartMLModelTransformJobCommandOutput;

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
export type NeptunedataClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of NeptunedataClient class constructor that set the region, credentials and other options.
 */
export interface NeptunedataClientConfig extends NeptunedataClientConfigType {}

/**
 * @public
 */
export type NeptunedataClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of NeptunedataClient class. This is resolved and normalized from the
 *  {@link NeptunedataClientConfig | constructor configuration interface}.
 */
export interface NeptunedataClientResolvedConfig extends NeptunedataClientResolvedConfigType {}

/**
 * Neptune Data API
 *
 * The Amazon Neptune data API provides SDK support for more than 40 of Neptune's data operations, including data loading, query
 * execution, data inquiry, and machine learning. It supports the Gremlin and openCypher query languages, and is available in all SDK
 * languages. It automatically signs API requests and greatly simplifies integrating Neptune into your applications.
 *
 * @public
 */
export class NeptunedataClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  NeptunedataClientResolvedConfig
> {
  /**
   * The resolved configuration of NeptunedataClient class. This is resolved and normalized from the
   * {@link NeptunedataClientConfig | constructor configuration interface}.
   */
  readonly config: NeptunedataClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<NeptunedataClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultNeptunedataHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: NeptunedataClientResolvedConfig) =>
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
