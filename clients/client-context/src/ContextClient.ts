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
import {
  type EventStreamSerdeInputConfig,
  type EventStreamSerdeResolvedConfig,
  resolveEventStreamSerdeConfig,
} from "@smithy/core/event-streams";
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
  EventStreamSerdeProvider as __EventStreamSerdeProvider,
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
  defaultContextHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptCurationProposalCommandInput,
  AcceptCurationProposalCommandOutput,
} from "./commands/AcceptCurationProposalCommand";
import type { AgenticRetrieveCommandInput, AgenticRetrieveCommandOutput } from "./commands/AgenticRetrieveCommand";
import type {
  AgenticRetrieveStreamCommandInput,
  AgenticRetrieveStreamCommandOutput,
} from "./commands/AgenticRetrieveStreamCommand";
import type {
  AssociateCurationPolicyCommandInput,
  AssociateCurationPolicyCommandOutput,
} from "./commands/AssociateCurationPolicyCommand";
import type {
  CancelOntologyInductionCommandInput,
  CancelOntologyInductionCommandOutput,
} from "./commands/CancelOntologyInductionCommand";
import type { CancelTaskCommandInput, CancelTaskCommandOutput } from "./commands/CancelTaskCommand";
import type {
  CreateAgentContextCommandInput,
  CreateAgentContextCommandOutput,
} from "./commands/CreateAgentContextCommand";
import type { CreateChangeSetCommandInput, CreateChangeSetCommandOutput } from "./commands/CreateChangeSetCommand";
import type { CreateConnectionCommandInput, CreateConnectionCommandOutput } from "./commands/CreateConnectionCommand";
import type {
  CreateCurationPolicyCommandInput,
  CreateCurationPolicyCommandOutput,
} from "./commands/CreateCurationPolicyCommand";
import type {
  CreateCurationPolicyVersionCommandInput,
  CreateCurationPolicyVersionCommandOutput,
} from "./commands/CreateCurationPolicyVersionCommand";
import type { CreateOntologyCommandInput, CreateOntologyCommandOutput } from "./commands/CreateOntologyCommand";
import type {
  DeleteAgentContextCommandInput,
  DeleteAgentContextCommandOutput,
} from "./commands/DeleteAgentContextCommand";
import type { DeleteConnectionCommandInput, DeleteConnectionCommandOutput } from "./commands/DeleteConnectionCommand";
import type {
  DeleteCurationPolicyCommandInput,
  DeleteCurationPolicyCommandOutput,
} from "./commands/DeleteCurationPolicyCommand";
import type { DeleteOntologyCommandInput, DeleteOntologyCommandOutput } from "./commands/DeleteOntologyCommand";
import type {
  DeleteOntologyInductionCommandInput,
  DeleteOntologyInductionCommandOutput,
} from "./commands/DeleteOntologyInductionCommand";
import type {
  DeleteResourcePolicyCommandInput,
  DeleteResourcePolicyCommandOutput,
} from "./commands/DeleteResourcePolicyCommand";
import type {
  DisassociateCurationPolicyCommandInput,
  DisassociateCurationPolicyCommandOutput,
} from "./commands/DisassociateCurationPolicyCommand";
import type { ExecuteSqlCommandInput, ExecuteSqlCommandOutput } from "./commands/ExecuteSqlCommand";
import type { GetAgentContextCommandInput, GetAgentContextCommandOutput } from "./commands/GetAgentContextCommand";
import type { GetChangeSetCommandInput, GetChangeSetCommandOutput } from "./commands/GetChangeSetCommand";
import type { GetConnectionCommandInput, GetConnectionCommandOutput } from "./commands/GetConnectionCommand";
import type {
  GetCurationPolicyCommandInput,
  GetCurationPolicyCommandOutput,
} from "./commands/GetCurationPolicyCommand";
import type {
  GetCurationProposalCommandInput,
  GetCurationProposalCommandOutput,
} from "./commands/GetCurationProposalCommand";
import type { GetOntologyCommandInput, GetOntologyCommandOutput } from "./commands/GetOntologyCommand";
import type {
  GetOntologyInductionCommandInput,
  GetOntologyInductionCommandOutput,
} from "./commands/GetOntologyInductionCommand";
import type {
  GetResourcePolicyCommandInput,
  GetResourcePolicyCommandOutput,
} from "./commands/GetResourcePolicyCommand";
import type { GetTaskCommandInput, GetTaskCommandOutput } from "./commands/GetTaskCommand";
import type {
  ListAgentContextsCommandInput,
  ListAgentContextsCommandOutput,
} from "./commands/ListAgentContextsCommand";
import type {
  ListChangeSetOperationsCommandInput,
  ListChangeSetOperationsCommandOutput,
} from "./commands/ListChangeSetOperationsCommand";
import type { ListChangeSetsCommandInput, ListChangeSetsCommandOutput } from "./commands/ListChangeSetsCommand";
import type { ListConnectionsCommandInput, ListConnectionsCommandOutput } from "./commands/ListConnectionsCommand";
import type {
  ListCurationPoliciesCommandInput,
  ListCurationPoliciesCommandOutput,
} from "./commands/ListCurationPoliciesCommand";
import type {
  ListCurationProposalsCommandInput,
  ListCurationProposalsCommandOutput,
} from "./commands/ListCurationProposalsCommand";
import type { ListOntologiesCommandInput, ListOntologiesCommandOutput } from "./commands/ListOntologiesCommand";
import type {
  ListOntologyInductionsCommandInput,
  ListOntologyInductionsCommandOutput,
} from "./commands/ListOntologyInductionsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type { ListTasksCommandInput, ListTasksCommandOutput } from "./commands/ListTasksCommand";
import type {
  PutResourcePolicyCommandInput,
  PutResourcePolicyCommandOutput,
} from "./commands/PutResourcePolicyCommand";
import type { PutTraceCommandInput, PutTraceCommandOutput } from "./commands/PutTraceCommand";
import type {
  RejectCurationProposalCommandInput,
  RejectCurationProposalCommandOutput,
} from "./commands/RejectCurationProposalCommand";
import type {
  SearchAgentContextCommandInput,
  SearchAgentContextCommandOutput,
} from "./commands/SearchAgentContextCommand";
import type {
  StartOntologyInductionCommandInput,
  StartOntologyInductionCommandOutput,
} from "./commands/StartOntologyInductionCommand";
import type { StartTaskCommandInput, StartTaskCommandOutput } from "./commands/StartTaskCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type {
  TraverseAgentContextCommandInput,
  TraverseAgentContextCommandOutput,
} from "./commands/TraverseAgentContextCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAgentContextCommandInput,
  UpdateAgentContextCommandOutput,
} from "./commands/UpdateAgentContextCommand";
import type { UpdateChangeSetCommandInput, UpdateChangeSetCommandOutput } from "./commands/UpdateChangeSetCommand";
import type { UpdateConnectionCommandInput, UpdateConnectionCommandOutput } from "./commands/UpdateConnectionCommand";
import type {
  UpdateCurationPolicyCommandInput,
  UpdateCurationPolicyCommandOutput,
} from "./commands/UpdateCurationPolicyCommand";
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
  | AcceptCurationProposalCommandInput
  | AgenticRetrieveCommandInput
  | AgenticRetrieveStreamCommandInput
  | AssociateCurationPolicyCommandInput
  | CancelOntologyInductionCommandInput
  | CancelTaskCommandInput
  | CreateAgentContextCommandInput
  | CreateChangeSetCommandInput
  | CreateConnectionCommandInput
  | CreateCurationPolicyCommandInput
  | CreateCurationPolicyVersionCommandInput
  | CreateOntologyCommandInput
  | DeleteAgentContextCommandInput
  | DeleteConnectionCommandInput
  | DeleteCurationPolicyCommandInput
  | DeleteOntologyCommandInput
  | DeleteOntologyInductionCommandInput
  | DeleteResourcePolicyCommandInput
  | DisassociateCurationPolicyCommandInput
  | ExecuteSqlCommandInput
  | GetAgentContextCommandInput
  | GetChangeSetCommandInput
  | GetConnectionCommandInput
  | GetCurationPolicyCommandInput
  | GetCurationProposalCommandInput
  | GetOntologyCommandInput
  | GetOntologyInductionCommandInput
  | GetResourcePolicyCommandInput
  | GetTaskCommandInput
  | ListAgentContextsCommandInput
  | ListChangeSetOperationsCommandInput
  | ListChangeSetsCommandInput
  | ListConnectionsCommandInput
  | ListCurationPoliciesCommandInput
  | ListCurationProposalsCommandInput
  | ListOntologiesCommandInput
  | ListOntologyInductionsCommandInput
  | ListTagsForResourceCommandInput
  | ListTasksCommandInput
  | PutResourcePolicyCommandInput
  | PutTraceCommandInput
  | RejectCurationProposalCommandInput
  | SearchAgentContextCommandInput
  | StartOntologyInductionCommandInput
  | StartTaskCommandInput
  | TagResourceCommandInput
  | TraverseAgentContextCommandInput
  | UntagResourceCommandInput
  | UpdateAgentContextCommandInput
  | UpdateChangeSetCommandInput
  | UpdateConnectionCommandInput
  | UpdateCurationPolicyCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptCurationProposalCommandOutput
  | AgenticRetrieveCommandOutput
  | AgenticRetrieveStreamCommandOutput
  | AssociateCurationPolicyCommandOutput
  | CancelOntologyInductionCommandOutput
  | CancelTaskCommandOutput
  | CreateAgentContextCommandOutput
  | CreateChangeSetCommandOutput
  | CreateConnectionCommandOutput
  | CreateCurationPolicyCommandOutput
  | CreateCurationPolicyVersionCommandOutput
  | CreateOntologyCommandOutput
  | DeleteAgentContextCommandOutput
  | DeleteConnectionCommandOutput
  | DeleteCurationPolicyCommandOutput
  | DeleteOntologyCommandOutput
  | DeleteOntologyInductionCommandOutput
  | DeleteResourcePolicyCommandOutput
  | DisassociateCurationPolicyCommandOutput
  | ExecuteSqlCommandOutput
  | GetAgentContextCommandOutput
  | GetChangeSetCommandOutput
  | GetConnectionCommandOutput
  | GetCurationPolicyCommandOutput
  | GetCurationProposalCommandOutput
  | GetOntologyCommandOutput
  | GetOntologyInductionCommandOutput
  | GetResourcePolicyCommandOutput
  | GetTaskCommandOutput
  | ListAgentContextsCommandOutput
  | ListChangeSetOperationsCommandOutput
  | ListChangeSetsCommandOutput
  | ListConnectionsCommandOutput
  | ListCurationPoliciesCommandOutput
  | ListCurationProposalsCommandOutput
  | ListOntologiesCommandOutput
  | ListOntologyInductionsCommandOutput
  | ListTagsForResourceCommandOutput
  | ListTasksCommandOutput
  | PutResourcePolicyCommandOutput
  | PutTraceCommandOutput
  | RejectCurationProposalCommandOutput
  | SearchAgentContextCommandOutput
  | StartOntologyInductionCommandOutput
  | StartTaskCommandOutput
  | TagResourceCommandOutput
  | TraverseAgentContextCommandOutput
  | UntagResourceCommandOutput
  | UpdateAgentContextCommandOutput
  | UpdateChangeSetCommandOutput
  | UpdateConnectionCommandOutput
  | UpdateCurationPolicyCommandOutput;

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
   * The function that provides necessary utilities for generating and parsing event stream
   */
  eventStreamSerdeProvider?: __EventStreamSerdeProvider;

  /**
   * The {@link @smithy/smithy-client#DefaultsMode} that will be used to determine how certain default configuration options are resolved in
   * the SDK.
   */
  defaultsMode?: __DefaultsMode | __Provider<__DefaultsMode>;
}

/**
 * @public
 */
export type ContextClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
  ClientDefaults &
  UserAgentInputConfig &
  RetryInputConfig &
  RegionInputConfig &
  HostHeaderInputConfig &
  EndpointInputConfig<EndpointParameters> &
  EventStreamSerdeInputConfig &
  HttpAuthSchemeInputConfig &
  ClientInputEndpointParameters;
/**
 * @public
 *
 *  The configuration interface of ContextClient class constructor that set the region, credentials and other options.
 */
export interface ContextClientConfig extends ContextClientConfigType {}

/**
 * @public
 */
export type ContextClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
  Required<ClientDefaults> &
  RuntimeExtensionsConfig &
  UserAgentResolvedConfig &
  RetryResolvedConfig &
  RegionResolvedConfig &
  HostHeaderResolvedConfig &
  EndpointResolvedConfig<EndpointParameters> &
  EventStreamSerdeResolvedConfig &
  HttpAuthSchemeResolvedConfig &
  ClientResolvedEndpointParameters;
/**
 * @public
 *
 *  The resolved configuration interface of ContextClient class. This is resolved and normalized from the
 *  {@link ContextClientConfig | constructor configuration interface}.
 */
export interface ContextClientResolvedConfig extends ContextClientResolvedConfigType {}

/**
 * AWS Context is a service that connects to your data where it already lives and builds an agent context that maps your business: what
 * your terms mean, how your numbers are calculated, and which rules apply. AI agents use an agent context to find and interpret the
 * information they need. This API reference describes the operations that you use to connect data sources, create agent contexts,
 * describe your data with ontologies, govern changes with curation policies and proposals, and search, traverse, query, or ask questions
 * of an agent context.
 *
 * @public
 */
export class ContextClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  ContextClientResolvedConfig
> {
  /**
   * The resolved configuration of ContextClient class. This is resolved and normalized from the
   * {@link ContextClientConfig | constructor configuration interface}.
   */
  readonly config: ContextClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<ContextClientConfig>) {
    const _config_0 = __getRuntimeConfig(configuration || {});
    super(_config_0 as any);
    this.initConfig = _config_0;
    const _config_1 = resolveClientEndpointParameters(_config_0);
    const _config_2 = resolveUserAgentConfig(_config_1);
    const _config_3 = resolveRetryConfig(_config_2);
    const _config_4 = resolveRegionConfig(_config_3);
    const _config_5 = resolveHostHeaderConfig(_config_4);
    const _config_6 = resolveEndpointConfig(_config_5);
    const _config_7 = resolveEventStreamSerdeConfig(_config_6);
    const _config_8 = resolveHttpAuthSchemeConfig(_config_7);
    const _config_9 = resolveRuntimeExtensions(_config_8, configuration?.extensions || []);
    this.config = _config_9;
    this.middlewareStack.use(getSchemaSerdePlugin(this.config));
    this.middlewareStack.use(getUserAgentPlugin(this.config));
    this.middlewareStack.use(getRetryPlugin(this.config));
    this.middlewareStack.use(getContentLengthPlugin(this.config));
    this.middlewareStack.use(getHostHeaderPlugin(this.config));
    this.middlewareStack.use(getLoggerPlugin(this.config));
    this.middlewareStack.use(getRecursionDetectionPlugin(this.config));
    this.middlewareStack.use(
      getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: defaultContextHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: ContextClientResolvedConfig) =>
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
