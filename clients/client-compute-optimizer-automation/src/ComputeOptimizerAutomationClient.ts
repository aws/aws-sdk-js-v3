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
  defaultComputeOptimizerAutomationHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AssociateAccountsCommandInput,
  AssociateAccountsCommandOutput,
} from "./commands/AssociateAccountsCommand";
import type {
  CreateAutomationRuleCommandInput,
  CreateAutomationRuleCommandOutput,
} from "./commands/CreateAutomationRuleCommand";
import type {
  DeleteAutomationRuleCommandInput,
  DeleteAutomationRuleCommandOutput,
} from "./commands/DeleteAutomationRuleCommand";
import type {
  DeleteOrganizationEnrollmentConfigurationCommandInput,
  DeleteOrganizationEnrollmentConfigurationCommandOutput,
} from "./commands/DeleteOrganizationEnrollmentConfigurationCommand";
import type {
  DisassociateAccountsCommandInput,
  DisassociateAccountsCommandOutput,
} from "./commands/DisassociateAccountsCommand";
import type {
  GetAutomationEventCommandInput,
  GetAutomationEventCommandOutput,
} from "./commands/GetAutomationEventCommand";
import type {
  GetAutomationRuleCommandInput,
  GetAutomationRuleCommandOutput,
} from "./commands/GetAutomationRuleCommand";
import type {
  GetEnrollmentConfigurationCommandInput,
  GetEnrollmentConfigurationCommandOutput,
} from "./commands/GetEnrollmentConfigurationCommand";
import type { ListAccountsCommandInput, ListAccountsCommandOutput } from "./commands/ListAccountsCommand";
import type {
  ListAutomationEventsCommandInput,
  ListAutomationEventsCommandOutput,
} from "./commands/ListAutomationEventsCommand";
import type {
  ListAutomationEventStepsCommandInput,
  ListAutomationEventStepsCommandOutput,
} from "./commands/ListAutomationEventStepsCommand";
import type {
  ListAutomationEventSummariesCommandInput,
  ListAutomationEventSummariesCommandOutput,
} from "./commands/ListAutomationEventSummariesCommand";
import type {
  ListAutomationRulePreviewCommandInput,
  ListAutomationRulePreviewCommandOutput,
} from "./commands/ListAutomationRulePreviewCommand";
import type {
  ListAutomationRulePreviewSummariesCommandInput,
  ListAutomationRulePreviewSummariesCommandOutput,
} from "./commands/ListAutomationRulePreviewSummariesCommand";
import type {
  ListAutomationRulesCommandInput,
  ListAutomationRulesCommandOutput,
} from "./commands/ListAutomationRulesCommand";
import type {
  ListOrganizationalUnitsCommandInput,
  ListOrganizationalUnitsCommandOutput,
} from "./commands/ListOrganizationalUnitsCommand";
import type {
  ListOrganizationEnrollmentConfigurationsCommandInput,
  ListOrganizationEnrollmentConfigurationsCommandOutput,
} from "./commands/ListOrganizationEnrollmentConfigurationsCommand";
import type {
  ListRecommendedActionsCommandInput,
  ListRecommendedActionsCommandOutput,
} from "./commands/ListRecommendedActionsCommand";
import type {
  ListRecommendedActionSummariesCommandInput,
  ListRecommendedActionSummariesCommandOutput,
} from "./commands/ListRecommendedActionSummariesCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutOrganizationEnrollmentConfigurationCommandInput,
  PutOrganizationEnrollmentConfigurationCommandOutput,
} from "./commands/PutOrganizationEnrollmentConfigurationCommand";
import type {
  RollbackAutomationEventCommandInput,
  RollbackAutomationEventCommandOutput,
} from "./commands/RollbackAutomationEventCommand";
import type {
  StartAutomationEventCommandInput,
  StartAutomationEventCommandOutput,
} from "./commands/StartAutomationEventCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAutomationRuleCommandInput,
  UpdateAutomationRuleCommandOutput,
} from "./commands/UpdateAutomationRuleCommand";
import type {
  UpdateEnrollmentConfigurationCommandInput,
  UpdateEnrollmentConfigurationCommandOutput,
} from "./commands/UpdateEnrollmentConfigurationCommand";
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
  | AssociateAccountsCommandInput
  | CreateAutomationRuleCommandInput
  | DeleteAutomationRuleCommandInput
  | DeleteOrganizationEnrollmentConfigurationCommandInput
  | DisassociateAccountsCommandInput
  | GetAutomationEventCommandInput
  | GetAutomationRuleCommandInput
  | GetEnrollmentConfigurationCommandInput
  | ListAccountsCommandInput
  | ListAutomationEventStepsCommandInput
  | ListAutomationEventSummariesCommandInput
  | ListAutomationEventsCommandInput
  | ListAutomationRulePreviewCommandInput
  | ListAutomationRulePreviewSummariesCommandInput
  | ListAutomationRulesCommandInput
  | ListOrganizationEnrollmentConfigurationsCommandInput
  | ListOrganizationalUnitsCommandInput
  | ListRecommendedActionSummariesCommandInput
  | ListRecommendedActionsCommandInput
  | ListTagsForResourceCommandInput
  | PutOrganizationEnrollmentConfigurationCommandInput
  | RollbackAutomationEventCommandInput
  | StartAutomationEventCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAutomationRuleCommandInput
  | UpdateEnrollmentConfigurationCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AssociateAccountsCommandOutput
  | CreateAutomationRuleCommandOutput
  | DeleteAutomationRuleCommandOutput
  | DeleteOrganizationEnrollmentConfigurationCommandOutput
  | DisassociateAccountsCommandOutput
  | GetAutomationEventCommandOutput
  | GetAutomationRuleCommandOutput
  | GetEnrollmentConfigurationCommandOutput
  | ListAccountsCommandOutput
  | ListAutomationEventStepsCommandOutput
  | ListAutomationEventSummariesCommandOutput
  | ListAutomationEventsCommandOutput
  | ListAutomationRulePreviewCommandOutput
  | ListAutomationRulePreviewSummariesCommandOutput
  | ListAutomationRulesCommandOutput
  | ListOrganizationEnrollmentConfigurationsCommandOutput
  | ListOrganizationalUnitsCommandOutput
  | ListRecommendedActionSummariesCommandOutput
  | ListRecommendedActionsCommandOutput
  | ListTagsForResourceCommandOutput
  | PutOrganizationEnrollmentConfigurationCommandOutput
  | RollbackAutomationEventCommandOutput
  | StartAutomationEventCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAutomationRuleCommandOutput
  | UpdateEnrollmentConfigurationCommandOutput;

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
export type ComputeOptimizerAutomationClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of ComputeOptimizerAutomationClient class constructor that set the region, credentials and other options.
 */
export interface ComputeOptimizerAutomationClientConfig extends ComputeOptimizerAutomationClientConfigType {}

/**
 * @public
 */
export type ComputeOptimizerAutomationClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of ComputeOptimizerAutomationClient class. This is resolved and normalized from the
 *  {@link ComputeOptimizerAutomationClientConfig | constructor configuration interface}.
 */
export interface ComputeOptimizerAutomationClientResolvedConfig extends ComputeOptimizerAutomationClientResolvedConfigType {}

/**
 * Automation is a feature within Amazon Web Services Compute Optimizer that enables you to apply optimization recommendations to your
 * Amazon Web Services resources, reducing costs and improving performance. You can apply recommended actions directly or create
 * automation rules that implement recommendations on a recurring schedule when they match your specified criteria. With automation rules,
 * set criteria such as Amazon Web Services Region and Resource Tags to target specific geographies and workloads. Configure rules to run
 * daily, weekly, or monthly, and Compute Optimizer continuously evaluates new recommendations against your criteria. Track automation
 * events over time, examine detailed step history, estimate savings achieved, and reverse actions directly from Compute Optimizer when
 * needed.
 *
 * @public
 */
export class ComputeOptimizerAutomationClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  ComputeOptimizerAutomationClientResolvedConfig
> {
  /**
   * The resolved configuration of ComputeOptimizerAutomationClient class. This is resolved and normalized from the
   * {@link ComputeOptimizerAutomationClientConfig | constructor configuration interface}.
   */
  readonly config: ComputeOptimizerAutomationClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<ComputeOptimizerAutomationClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultComputeOptimizerAutomationHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: ComputeOptimizerAutomationClientResolvedConfig) =>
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
