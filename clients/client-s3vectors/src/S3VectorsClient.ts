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
  defaultS3VectorsHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type { CreateIndexCommandInput, CreateIndexCommandOutput } from "./commands/CreateIndexCommand";
import type {
  CreateVectorBucketCommandInput,
  CreateVectorBucketCommandOutput,
} from "./commands/CreateVectorBucketCommand";
import type { DeleteIndexCommandInput, DeleteIndexCommandOutput } from "./commands/DeleteIndexCommand";
import type {
  DeleteVectorBucketCommandInput,
  DeleteVectorBucketCommandOutput,
} from "./commands/DeleteVectorBucketCommand";
import type {
  DeleteVectorBucketPolicyCommandInput,
  DeleteVectorBucketPolicyCommandOutput,
} from "./commands/DeleteVectorBucketPolicyCommand";
import type { DeleteVectorsCommandInput, DeleteVectorsCommandOutput } from "./commands/DeleteVectorsCommand";
import type { GetIndexCommandInput, GetIndexCommandOutput } from "./commands/GetIndexCommand";
import type { GetVectorBucketCommandInput, GetVectorBucketCommandOutput } from "./commands/GetVectorBucketCommand";
import type {
  GetVectorBucketLoggingCommandInput,
  GetVectorBucketLoggingCommandOutput,
} from "./commands/GetVectorBucketLoggingCommand";
import type {
  GetVectorBucketPolicyCommandInput,
  GetVectorBucketPolicyCommandOutput,
} from "./commands/GetVectorBucketPolicyCommand";
import type { GetVectorsCommandInput, GetVectorsCommandOutput } from "./commands/GetVectorsCommand";
import type { ListIndexesCommandInput, ListIndexesCommandOutput } from "./commands/ListIndexesCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  ListVectorBucketsCommandInput,
  ListVectorBucketsCommandOutput,
} from "./commands/ListVectorBucketsCommand";
import type { ListVectorsCommandInput, ListVectorsCommandOutput } from "./commands/ListVectorsCommand";
import type {
  PutVectorBucketDefaultIndexModeCommandInput,
  PutVectorBucketDefaultIndexModeCommandOutput,
} from "./commands/PutVectorBucketDefaultIndexModeCommand";
import type {
  PutVectorBucketLoggingCommandInput,
  PutVectorBucketLoggingCommandOutput,
} from "./commands/PutVectorBucketLoggingCommand";
import type {
  PutVectorBucketPolicyCommandInput,
  PutVectorBucketPolicyCommandOutput,
} from "./commands/PutVectorBucketPolicyCommand";
import type { PutVectorsCommandInput, PutVectorsCommandOutput } from "./commands/PutVectorsCommand";
import type { QueryVectorsCommandInput, QueryVectorsCommandOutput } from "./commands/QueryVectorsCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type { UpdateIndexModeCommandInput, UpdateIndexModeCommandOutput } from "./commands/UpdateIndexModeCommand";
import type {
  UpdateMetadataConfigurationCommandInput,
  UpdateMetadataConfigurationCommandOutput,
} from "./commands/UpdateMetadataConfigurationCommand";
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
  | CreateIndexCommandInput
  | CreateVectorBucketCommandInput
  | DeleteIndexCommandInput
  | DeleteVectorBucketCommandInput
  | DeleteVectorBucketPolicyCommandInput
  | DeleteVectorsCommandInput
  | GetIndexCommandInput
  | GetVectorBucketCommandInput
  | GetVectorBucketLoggingCommandInput
  | GetVectorBucketPolicyCommandInput
  | GetVectorsCommandInput
  | ListIndexesCommandInput
  | ListTagsForResourceCommandInput
  | ListVectorBucketsCommandInput
  | ListVectorsCommandInput
  | PutVectorBucketDefaultIndexModeCommandInput
  | PutVectorBucketLoggingCommandInput
  | PutVectorBucketPolicyCommandInput
  | PutVectorsCommandInput
  | QueryVectorsCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateIndexModeCommandInput
  | UpdateMetadataConfigurationCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | CreateIndexCommandOutput
  | CreateVectorBucketCommandOutput
  | DeleteIndexCommandOutput
  | DeleteVectorBucketCommandOutput
  | DeleteVectorBucketPolicyCommandOutput
  | DeleteVectorsCommandOutput
  | GetIndexCommandOutput
  | GetVectorBucketCommandOutput
  | GetVectorBucketLoggingCommandOutput
  | GetVectorBucketPolicyCommandOutput
  | GetVectorsCommandOutput
  | ListIndexesCommandOutput
  | ListTagsForResourceCommandOutput
  | ListVectorBucketsCommandOutput
  | ListVectorsCommandOutput
  | PutVectorBucketDefaultIndexModeCommandOutput
  | PutVectorBucketLoggingCommandOutput
  | PutVectorBucketPolicyCommandOutput
  | PutVectorsCommandOutput
  | QueryVectorsCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateIndexModeCommandOutput
  | UpdateMetadataConfigurationCommandOutput;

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
export type S3VectorsClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of S3VectorsClient class constructor that set the region, credentials and other options.
 */
export interface S3VectorsClientConfig extends S3VectorsClientConfigType {}

/**
 * @public
 */
export type S3VectorsClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of S3VectorsClient class. This is resolved and normalized from the
 *  {@link S3VectorsClientConfig | constructor configuration interface}.
 */
export interface S3VectorsClientResolvedConfig extends S3VectorsClientResolvedConfigType {}

/**
 * Amazon S3 vector buckets are a bucket type to store and search vectors with sub-second search times. They are designed to provide
 * dedicated API operations for you to interact with vectors to do similarity search. Within a vector bucket, you use a vector index to
 * organize and logically group your vector data. When you make a write or read request, you direct it to a single vector index. You store
 * your vector data as vectors. A vector contains a key (a name that you assign), a multi-dimensional vector, and, optionally, metadata
 * that describes a vector. The key uniquely identifies the vector in a vector index.
 *
 * @public
 */
export class S3VectorsClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  S3VectorsClientResolvedConfig
> {
  /**
   * The resolved configuration of S3VectorsClient class. This is resolved and normalized from the
   * {@link S3VectorsClientConfig | constructor configuration interface}.
   */
  readonly config: S3VectorsClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<S3VectorsClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultS3VectorsHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: S3VectorsClientResolvedConfig) =>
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
