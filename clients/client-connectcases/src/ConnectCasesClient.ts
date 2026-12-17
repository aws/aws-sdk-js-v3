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
  defaultConnectCasesHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  BatchCreateRelatedItemCommandInput,
  BatchCreateRelatedItemCommandOutput,
} from "./commands/BatchCreateRelatedItemCommand";
import type { BatchGetCaseRuleCommandInput, BatchGetCaseRuleCommandOutput } from "./commands/BatchGetCaseRuleCommand";
import type { BatchGetFieldCommandInput, BatchGetFieldCommandOutput } from "./commands/BatchGetFieldCommand";
import type {
  BatchPutFieldOptionsCommandInput,
  BatchPutFieldOptionsCommandOutput,
} from "./commands/BatchPutFieldOptionsCommand";
import type { BatchUpdateCaseCommandInput, BatchUpdateCaseCommandOutput } from "./commands/BatchUpdateCaseCommand";
import type { CreateCaseCommandInput, CreateCaseCommandOutput } from "./commands/CreateCaseCommand";
import type { CreateCaseRuleCommandInput, CreateCaseRuleCommandOutput } from "./commands/CreateCaseRuleCommand";
import type { CreateDomainCommandInput, CreateDomainCommandOutput } from "./commands/CreateDomainCommand";
import type { CreateFieldCommandInput, CreateFieldCommandOutput } from "./commands/CreateFieldCommand";
import type { CreateLayoutCommandInput, CreateLayoutCommandOutput } from "./commands/CreateLayoutCommand";
import type {
  CreateRelatedItemCommandInput,
  CreateRelatedItemCommandOutput,
} from "./commands/CreateRelatedItemCommand";
import type { CreateTemplateCommandInput, CreateTemplateCommandOutput } from "./commands/CreateTemplateCommand";
import type { DeleteCaseCommandInput, DeleteCaseCommandOutput } from "./commands/DeleteCaseCommand";
import type { DeleteCaseRuleCommandInput, DeleteCaseRuleCommandOutput } from "./commands/DeleteCaseRuleCommand";
import type { DeleteDomainCommandInput, DeleteDomainCommandOutput } from "./commands/DeleteDomainCommand";
import type { DeleteFieldCommandInput, DeleteFieldCommandOutput } from "./commands/DeleteFieldCommand";
import type { DeleteLayoutCommandInput, DeleteLayoutCommandOutput } from "./commands/DeleteLayoutCommand";
import type {
  DeleteRelatedItemCommandInput,
  DeleteRelatedItemCommandOutput,
} from "./commands/DeleteRelatedItemCommand";
import type { DeleteTemplateCommandInput, DeleteTemplateCommandOutput } from "./commands/DeleteTemplateCommand";
import type {
  GetCaseAuditEventsCommandInput,
  GetCaseAuditEventsCommandOutput,
} from "./commands/GetCaseAuditEventsCommand";
import type { GetCaseCommandInput, GetCaseCommandOutput } from "./commands/GetCaseCommand";
import type {
  GetCaseEventConfigurationCommandInput,
  GetCaseEventConfigurationCommandOutput,
} from "./commands/GetCaseEventConfigurationCommand";
import type { GetDomainCommandInput, GetDomainCommandOutput } from "./commands/GetDomainCommand";
import type { GetLayoutCommandInput, GetLayoutCommandOutput } from "./commands/GetLayoutCommand";
import type {
  GetMergeCasesStatusCommandInput,
  GetMergeCasesStatusCommandOutput,
} from "./commands/GetMergeCasesStatusCommand";
import type { GetTemplateCommandInput, GetTemplateCommandOutput } from "./commands/GetTemplateCommand";
import type { ListCaseRulesCommandInput, ListCaseRulesCommandOutput } from "./commands/ListCaseRulesCommand";
import type {
  ListCasesForContactCommandInput,
  ListCasesForContactCommandOutput,
} from "./commands/ListCasesForContactCommand";
import type { ListDomainsCommandInput, ListDomainsCommandOutput } from "./commands/ListDomainsCommand";
import type { ListFieldOptionsCommandInput, ListFieldOptionsCommandOutput } from "./commands/ListFieldOptionsCommand";
import type { ListFieldsCommandInput, ListFieldsCommandOutput } from "./commands/ListFieldsCommand";
import type { ListLayoutsCommandInput, ListLayoutsCommandOutput } from "./commands/ListLayoutsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type { ListTemplatesCommandInput, ListTemplatesCommandOutput } from "./commands/ListTemplatesCommand";
import type {
  PutCaseEventConfigurationCommandInput,
  PutCaseEventConfigurationCommandOutput,
} from "./commands/PutCaseEventConfigurationCommand";
import type {
  SearchAllRelatedItemsCommandInput,
  SearchAllRelatedItemsCommandOutput,
} from "./commands/SearchAllRelatedItemsCommand";
import type { SearchCasesCommandInput, SearchCasesCommandOutput } from "./commands/SearchCasesCommand";
import type {
  SearchRelatedItemsCommandInput,
  SearchRelatedItemsCommandOutput,
} from "./commands/SearchRelatedItemsCommand";
import type { StartMergeCasesCommandInput, StartMergeCasesCommandOutput } from "./commands/StartMergeCasesCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type { UpdateCaseCommandInput, UpdateCaseCommandOutput } from "./commands/UpdateCaseCommand";
import type { UpdateCaseRuleCommandInput, UpdateCaseRuleCommandOutput } from "./commands/UpdateCaseRuleCommand";
import type { UpdateFieldCommandInput, UpdateFieldCommandOutput } from "./commands/UpdateFieldCommand";
import type { UpdateLayoutCommandInput, UpdateLayoutCommandOutput } from "./commands/UpdateLayoutCommand";
import type {
  UpdateRelatedItemCommandInput,
  UpdateRelatedItemCommandOutput,
} from "./commands/UpdateRelatedItemCommand";
import type { UpdateTemplateCommandInput, UpdateTemplateCommandOutput } from "./commands/UpdateTemplateCommand";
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
  | BatchCreateRelatedItemCommandInput
  | BatchGetCaseRuleCommandInput
  | BatchGetFieldCommandInput
  | BatchPutFieldOptionsCommandInput
  | BatchUpdateCaseCommandInput
  | CreateCaseCommandInput
  | CreateCaseRuleCommandInput
  | CreateDomainCommandInput
  | CreateFieldCommandInput
  | CreateLayoutCommandInput
  | CreateRelatedItemCommandInput
  | CreateTemplateCommandInput
  | DeleteCaseCommandInput
  | DeleteCaseRuleCommandInput
  | DeleteDomainCommandInput
  | DeleteFieldCommandInput
  | DeleteLayoutCommandInput
  | DeleteRelatedItemCommandInput
  | DeleteTemplateCommandInput
  | GetCaseAuditEventsCommandInput
  | GetCaseCommandInput
  | GetCaseEventConfigurationCommandInput
  | GetDomainCommandInput
  | GetLayoutCommandInput
  | GetMergeCasesStatusCommandInput
  | GetTemplateCommandInput
  | ListCaseRulesCommandInput
  | ListCasesForContactCommandInput
  | ListDomainsCommandInput
  | ListFieldOptionsCommandInput
  | ListFieldsCommandInput
  | ListLayoutsCommandInput
  | ListTagsForResourceCommandInput
  | ListTemplatesCommandInput
  | PutCaseEventConfigurationCommandInput
  | SearchAllRelatedItemsCommandInput
  | SearchCasesCommandInput
  | SearchRelatedItemsCommandInput
  | StartMergeCasesCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateCaseCommandInput
  | UpdateCaseRuleCommandInput
  | UpdateFieldCommandInput
  | UpdateLayoutCommandInput
  | UpdateRelatedItemCommandInput
  | UpdateTemplateCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | BatchCreateRelatedItemCommandOutput
  | BatchGetCaseRuleCommandOutput
  | BatchGetFieldCommandOutput
  | BatchPutFieldOptionsCommandOutput
  | BatchUpdateCaseCommandOutput
  | CreateCaseCommandOutput
  | CreateCaseRuleCommandOutput
  | CreateDomainCommandOutput
  | CreateFieldCommandOutput
  | CreateLayoutCommandOutput
  | CreateRelatedItemCommandOutput
  | CreateTemplateCommandOutput
  | DeleteCaseCommandOutput
  | DeleteCaseRuleCommandOutput
  | DeleteDomainCommandOutput
  | DeleteFieldCommandOutput
  | DeleteLayoutCommandOutput
  | DeleteRelatedItemCommandOutput
  | DeleteTemplateCommandOutput
  | GetCaseAuditEventsCommandOutput
  | GetCaseCommandOutput
  | GetCaseEventConfigurationCommandOutput
  | GetDomainCommandOutput
  | GetLayoutCommandOutput
  | GetMergeCasesStatusCommandOutput
  | GetTemplateCommandOutput
  | ListCaseRulesCommandOutput
  | ListCasesForContactCommandOutput
  | ListDomainsCommandOutput
  | ListFieldOptionsCommandOutput
  | ListFieldsCommandOutput
  | ListLayoutsCommandOutput
  | ListTagsForResourceCommandOutput
  | ListTemplatesCommandOutput
  | PutCaseEventConfigurationCommandOutput
  | SearchAllRelatedItemsCommandOutput
  | SearchCasesCommandOutput
  | SearchRelatedItemsCommandOutput
  | StartMergeCasesCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateCaseCommandOutput
  | UpdateCaseRuleCommandOutput
  | UpdateFieldCommandOutput
  | UpdateLayoutCommandOutput
  | UpdateRelatedItemCommandOutput
  | UpdateTemplateCommandOutput;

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
export type ConnectCasesClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of ConnectCasesClient class constructor that set the region, credentials and other options.
 */
export interface ConnectCasesClientConfig extends ConnectCasesClientConfigType {}

/**
 * @public
 */
export type ConnectCasesClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of ConnectCasesClient class. This is resolved and normalized from the
 *  {@link ConnectCasesClientConfig | constructor configuration interface}.
 */
export interface ConnectCasesClientResolvedConfig extends ConnectCasesClientResolvedConfigType {}

/**
 * - [Cases actions](https://docs.aws.amazon.com/connect/latest/APIReference/API_Operations_Amazon_Connect_Cases.html)
 * - [Cases data types](https://docs.aws.amazon.com/connect/latest/APIReference/API_Types_Amazon_Connect_Cases.html)
 *
 * With Connect Customer Cases, your agents can track and manage customer issues that require multiple interactions, follow-up tasks, and
 * teams in your contact center. A case represents a customer issue. It records the issue, the steps and interactions taken to resolve the
 * issue, and the outcome. For more information, see [Connect Customer
 * Cases](https://docs.aws.amazon.com/connect/latest/adminguide/cases.html) in the *Connect Customer Administrator Guide*.
 *
 * Some operations accept a name in place of an ID. You can use the name of a field, template, layout, or case rule, or the reference ID
 * of a case. Cases finds the ID for the name before it checks permissions.
 *
 * Cases checks permissions on the resource ID, not on the name. Your IAM policies and tag conditions apply the same way as when you send
 * the ID. For example, to use a field by its name, you need permission on that field's ID.
 *
 * @public
 */
export class ConnectCasesClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  ConnectCasesClientResolvedConfig
> {
  /**
   * The resolved configuration of ConnectCasesClient class. This is resolved and normalized from the
   * {@link ConnectCasesClientConfig | constructor configuration interface}.
   */
  readonly config: ConnectCasesClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<ConnectCasesClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultConnectCasesHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: ConnectCasesClientResolvedConfig) =>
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
