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
  defaultAgentRegistryControlHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AssociatePublisherCommandInput,
  AssociatePublisherCommandOutput,
} from "./commands/AssociatePublisherCommand";
import type { CreatePublisherCommandInput, CreatePublisherCommandOutput } from "./commands/CreatePublisherCommand";
import type { CreateRegistryCommandInput, CreateRegistryCommandOutput } from "./commands/CreateRegistryCommand";
import type {
  CreateRegistryRecordCommandInput,
  CreateRegistryRecordCommandOutput,
} from "./commands/CreateRegistryRecordCommand";
import type { DeletePublisherCommandInput, DeletePublisherCommandOutput } from "./commands/DeletePublisherCommand";
import type { DeleteRegistryCommandInput, DeleteRegistryCommandOutput } from "./commands/DeleteRegistryCommand";
import type {
  DeleteRegistryRecordCommandInput,
  DeleteRegistryRecordCommandOutput,
} from "./commands/DeleteRegistryRecordCommand";
import type {
  DisassociatePublisherCommandInput,
  DisassociatePublisherCommandOutput,
} from "./commands/DisassociatePublisherCommand";
import type { GetPublisherCommandInput, GetPublisherCommandOutput } from "./commands/GetPublisherCommand";
import type { GetRegistryCommandInput, GetRegistryCommandOutput } from "./commands/GetRegistryCommand";
import type {
  GetRegistryRecordCommandInput,
  GetRegistryRecordCommandOutput,
} from "./commands/GetRegistryRecordCommand";
import type {
  ListPublisherAssociationsCommandInput,
  ListPublisherAssociationsCommandOutput,
} from "./commands/ListPublisherAssociationsCommand";
import type { ListPublishersCommandInput, ListPublishersCommandOutput } from "./commands/ListPublishersCommand";
import type { ListRegistriesCommandInput, ListRegistriesCommandOutput } from "./commands/ListRegistriesCommand";
import type {
  ListRegistryRecordsCommandInput,
  ListRegistryRecordsCommandOutput,
} from "./commands/ListRegistryRecordsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  QuarantineRegisteredWorkloadCommandInput,
  QuarantineRegisteredWorkloadCommandOutput,
} from "./commands/QuarantineRegisteredWorkloadCommand";
import type {
  SubmitRegistryRecordForApprovalCommandInput,
  SubmitRegistryRecordForApprovalCommandOutput,
} from "./commands/SubmitRegistryRecordForApprovalCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type {
  UnquarantineRegisteredWorkloadCommandInput,
  UnquarantineRegisteredWorkloadCommandOutput,
} from "./commands/UnquarantineRegisteredWorkloadCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdatePublisherAssociationApprovalStatusCommandInput,
  UpdatePublisherAssociationApprovalStatusCommandOutput,
} from "./commands/UpdatePublisherAssociationApprovalStatusCommand";
import type { UpdateRegistryCommandInput, UpdateRegistryCommandOutput } from "./commands/UpdateRegistryCommand";
import type {
  UpdateRegistryRecordCommandInput,
  UpdateRegistryRecordCommandOutput,
} from "./commands/UpdateRegistryRecordCommand";
import type {
  UpdateRegistryRecordStatusCommandInput,
  UpdateRegistryRecordStatusCommandOutput,
} from "./commands/UpdateRegistryRecordStatusCommand";
import type {
  ValidatePublisherCommandInput,
  ValidatePublisherCommandOutput,
} from "./commands/ValidatePublisherCommand";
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
  | AssociatePublisherCommandInput
  | CreatePublisherCommandInput
  | CreateRegistryCommandInput
  | CreateRegistryRecordCommandInput
  | DeletePublisherCommandInput
  | DeleteRegistryCommandInput
  | DeleteRegistryRecordCommandInput
  | DisassociatePublisherCommandInput
  | GetPublisherCommandInput
  | GetRegistryCommandInput
  | GetRegistryRecordCommandInput
  | ListPublisherAssociationsCommandInput
  | ListPublishersCommandInput
  | ListRegistriesCommandInput
  | ListRegistryRecordsCommandInput
  | ListTagsForResourceCommandInput
  | QuarantineRegisteredWorkloadCommandInput
  | SubmitRegistryRecordForApprovalCommandInput
  | TagResourceCommandInput
  | UnquarantineRegisteredWorkloadCommandInput
  | UntagResourceCommandInput
  | UpdatePublisherAssociationApprovalStatusCommandInput
  | UpdateRegistryCommandInput
  | UpdateRegistryRecordCommandInput
  | UpdateRegistryRecordStatusCommandInput
  | ValidatePublisherCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AssociatePublisherCommandOutput
  | CreatePublisherCommandOutput
  | CreateRegistryCommandOutput
  | CreateRegistryRecordCommandOutput
  | DeletePublisherCommandOutput
  | DeleteRegistryCommandOutput
  | DeleteRegistryRecordCommandOutput
  | DisassociatePublisherCommandOutput
  | GetPublisherCommandOutput
  | GetRegistryCommandOutput
  | GetRegistryRecordCommandOutput
  | ListPublisherAssociationsCommandOutput
  | ListPublishersCommandOutput
  | ListRegistriesCommandOutput
  | ListRegistryRecordsCommandOutput
  | ListTagsForResourceCommandOutput
  | QuarantineRegisteredWorkloadCommandOutput
  | SubmitRegistryRecordForApprovalCommandOutput
  | TagResourceCommandOutput
  | UnquarantineRegisteredWorkloadCommandOutput
  | UntagResourceCommandOutput
  | UpdatePublisherAssociationApprovalStatusCommandOutput
  | UpdateRegistryCommandOutput
  | UpdateRegistryRecordCommandOutput
  | UpdateRegistryRecordStatusCommandOutput
  | ValidatePublisherCommandOutput;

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
export type AgentRegistryControlClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of AgentRegistryControlClient class constructor that set the region, credentials and other options.
 */
export interface AgentRegistryControlClientConfig extends AgentRegistryControlClientConfigType {}

/**
 * @public
 */
export type AgentRegistryControlClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of AgentRegistryControlClient class. This is resolved and normalized from the
 *  {@link AgentRegistryControlClientConfig | constructor configuration interface}.
 */
export interface AgentRegistryControlClientResolvedConfig extends AgentRegistryControlClientResolvedConfigType {}

/**
 * Amazon Web Services Agent Registry is a managed catalog for publishing and discovering resources such as MCP servers, agents, and agent
 * skills. Agent Registry Control is its control-plane API: use it to create and manage registries and the records they contain, configure
 * discovery and authorization, govern record approval and curation workflows, and manage automatic detection of resources. Data-plane
 * search and MCP invocation operations are provided by the companion Agent Registry API.
 *
 * @public
 */
export class AgentRegistryControlClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  AgentRegistryControlClientResolvedConfig
> {
  /**
   * The resolved configuration of AgentRegistryControlClient class. This is resolved and normalized from the
   * {@link AgentRegistryControlClientConfig | constructor configuration interface}.
   */
  readonly config: AgentRegistryControlClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<AgentRegistryControlClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultAgentRegistryControlHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: AgentRegistryControlClientResolvedConfig) =>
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
