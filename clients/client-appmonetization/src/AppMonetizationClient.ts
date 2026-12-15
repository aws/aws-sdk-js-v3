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
  defaultAppMonetizationHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type { ArchiveMetricCommandInput, ArchiveMetricCommandOutput } from "./commands/ArchiveMetricCommand";
import type { ArchivePlanCommandInput, ArchivePlanCommandOutput } from "./commands/ArchivePlanCommand";
import type {
  CancelSubscriptionCommandInput,
  CancelSubscriptionCommandOutput,
} from "./commands/CancelSubscriptionCommand";
import type { CreateAppCommandInput, CreateAppCommandOutput } from "./commands/CreateAppCommand";
import type {
  CreateAppPaymentRegistrationCommandInput,
  CreateAppPaymentRegistrationCommandOutput,
} from "./commands/CreateAppPaymentRegistrationCommand";
import type {
  CreateBillingPortalSessionCommandInput,
  CreateBillingPortalSessionCommandOutput,
} from "./commands/CreateBillingPortalSessionCommand";
import type { CreateMetricCommandInput, CreateMetricCommandOutput } from "./commands/CreateMetricCommand";
import type {
  CreateOneTimeCheckoutSessionCommandInput,
  CreateOneTimeCheckoutSessionCommandOutput,
} from "./commands/CreateOneTimeCheckoutSessionCommand";
import type {
  CreateOneTimePriceCommandInput,
  CreateOneTimePriceCommandOutput,
} from "./commands/CreateOneTimePriceCommand";
import type { CreatePlanCommandInput, CreatePlanCommandOutput } from "./commands/CreatePlanCommand";
import type {
  CreateSubscriptionCheckoutSessionCommandInput,
  CreateSubscriptionCheckoutSessionCommandOutput,
} from "./commands/CreateSubscriptionCheckoutSessionCommand";
import type { DeleteAppCommandInput, DeleteAppCommandOutput } from "./commands/DeleteAppCommand";
import type {
  DeleteOneTimePriceCommandInput,
  DeleteOneTimePriceCommandOutput,
} from "./commands/DeleteOneTimePriceCommand";
import type {
  DeleteThirdPartyCostCommandInput,
  DeleteThirdPartyCostCommandOutput,
} from "./commands/DeleteThirdPartyCostCommand";
import type { GetAppCommandInput, GetAppCommandOutput } from "./commands/GetAppCommand";
import type {
  GetAppInfraCostSummaryCommandInput,
  GetAppInfraCostSummaryCommandOutput,
} from "./commands/GetAppInfraCostSummaryCommand";
import type {
  GetAppPaymentRegistrationCommandInput,
  GetAppPaymentRegistrationCommandOutput,
} from "./commands/GetAppPaymentRegistrationCommand";
import type {
  GetAppRevenueSummaryCommandInput,
  GetAppRevenueSummaryCommandOutput,
} from "./commands/GetAppRevenueSummaryCommand";
import type {
  GetAppSubscriptionSummaryCommandInput,
  GetAppSubscriptionSummaryCommandOutput,
} from "./commands/GetAppSubscriptionSummaryCommand";
import type {
  GetAppUsageSummaryCommandInput,
  GetAppUsageSummaryCommandOutput,
} from "./commands/GetAppUsageSummaryCommand";
import type {
  GetEntitlementDecisionCommandInput,
  GetEntitlementDecisionCommandOutput,
} from "./commands/GetEntitlementDecisionCommand";
import type { GetMetricCommandInput, GetMetricCommandOutput } from "./commands/GetMetricCommand";
import type { GetMetricUsageCommandInput, GetMetricUsageCommandOutput } from "./commands/GetMetricUsageCommand";
import type { GetOneTimePriceCommandInput, GetOneTimePriceCommandOutput } from "./commands/GetOneTimePriceCommand";
import type { GetPlanCommandInput, GetPlanCommandOutput } from "./commands/GetPlanCommand";
import type {
  GetPlanRecommendationCommandInput,
  GetPlanRecommendationCommandOutput,
} from "./commands/GetPlanRecommendationCommand";
import type { GetSubscriptionCommandInput, GetSubscriptionCommandOutput } from "./commands/GetSubscriptionCommand";
import type {
  GetSubscriptionHistoryCommandInput,
  GetSubscriptionHistoryCommandOutput,
} from "./commands/GetSubscriptionHistoryCommand";
import type {
  GetThirdPartyCostCommandInput,
  GetThirdPartyCostCommandOutput,
} from "./commands/GetThirdPartyCostCommand";
import type { ListAppsCommandInput, ListAppsCommandOutput } from "./commands/ListAppsCommand";
import type { ListMetricsCommandInput, ListMetricsCommandOutput } from "./commands/ListMetricsCommand";
import type {
  ListOneTimePricesCommandInput,
  ListOneTimePricesCommandOutput,
} from "./commands/ListOneTimePricesCommand";
import type { ListPlansCommandInput, ListPlansCommandOutput } from "./commands/ListPlansCommand";
import type {
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
} from "./commands/ListSubscriptionsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  ListThirdPartyCostsCommandInput,
  ListThirdPartyCostsCommandOutput,
} from "./commands/ListThirdPartyCostsCommand";
import type { PublishDraftCommandInput, PublishDraftCommandOutput } from "./commands/PublishDraftCommand";
import type {
  PutAwsServiceEventCommandInput,
  PutAwsServiceEventCommandOutput,
} from "./commands/PutAwsServiceEventCommand";
import type { PutCustomChargesCommandInput, PutCustomChargesCommandOutput } from "./commands/PutCustomChargesCommand";
import type { PutEventCommandInput, PutEventCommandOutput } from "./commands/PutEventCommand";
import type {
  PutThirdPartyCostCommandInput,
  PutThirdPartyCostCommandOutput,
} from "./commands/PutThirdPartyCostCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type { UpdateAppCommandInput, UpdateAppCommandOutput } from "./commands/UpdateAppCommand";
import type {
  UpdateAppPaymentRegistrationCommandInput,
  UpdateAppPaymentRegistrationCommandOutput,
} from "./commands/UpdateAppPaymentRegistrationCommand";
import type { UpdateMetricCommandInput, UpdateMetricCommandOutput } from "./commands/UpdateMetricCommand";
import type {
  UpdateOneTimePriceCommandInput,
  UpdateOneTimePriceCommandOutput,
} from "./commands/UpdateOneTimePriceCommand";
import type { UpdatePlanCommandInput, UpdatePlanCommandOutput } from "./commands/UpdatePlanCommand";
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
  | ArchiveMetricCommandInput
  | ArchivePlanCommandInput
  | CancelSubscriptionCommandInput
  | CreateAppCommandInput
  | CreateAppPaymentRegistrationCommandInput
  | CreateBillingPortalSessionCommandInput
  | CreateMetricCommandInput
  | CreateOneTimeCheckoutSessionCommandInput
  | CreateOneTimePriceCommandInput
  | CreatePlanCommandInput
  | CreateSubscriptionCheckoutSessionCommandInput
  | DeleteAppCommandInput
  | DeleteOneTimePriceCommandInput
  | DeleteThirdPartyCostCommandInput
  | GetAppCommandInput
  | GetAppInfraCostSummaryCommandInput
  | GetAppPaymentRegistrationCommandInput
  | GetAppRevenueSummaryCommandInput
  | GetAppSubscriptionSummaryCommandInput
  | GetAppUsageSummaryCommandInput
  | GetEntitlementDecisionCommandInput
  | GetMetricCommandInput
  | GetMetricUsageCommandInput
  | GetOneTimePriceCommandInput
  | GetPlanCommandInput
  | GetPlanRecommendationCommandInput
  | GetSubscriptionCommandInput
  | GetSubscriptionHistoryCommandInput
  | GetThirdPartyCostCommandInput
  | ListAppsCommandInput
  | ListMetricsCommandInput
  | ListOneTimePricesCommandInput
  | ListPlansCommandInput
  | ListSubscriptionsCommandInput
  | ListTagsForResourceCommandInput
  | ListThirdPartyCostsCommandInput
  | PublishDraftCommandInput
  | PutAwsServiceEventCommandInput
  | PutCustomChargesCommandInput
  | PutEventCommandInput
  | PutThirdPartyCostCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAppCommandInput
  | UpdateAppPaymentRegistrationCommandInput
  | UpdateMetricCommandInput
  | UpdateOneTimePriceCommandInput
  | UpdatePlanCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | ArchiveMetricCommandOutput
  | ArchivePlanCommandOutput
  | CancelSubscriptionCommandOutput
  | CreateAppCommandOutput
  | CreateAppPaymentRegistrationCommandOutput
  | CreateBillingPortalSessionCommandOutput
  | CreateMetricCommandOutput
  | CreateOneTimeCheckoutSessionCommandOutput
  | CreateOneTimePriceCommandOutput
  | CreatePlanCommandOutput
  | CreateSubscriptionCheckoutSessionCommandOutput
  | DeleteAppCommandOutput
  | DeleteOneTimePriceCommandOutput
  | DeleteThirdPartyCostCommandOutput
  | GetAppCommandOutput
  | GetAppInfraCostSummaryCommandOutput
  | GetAppPaymentRegistrationCommandOutput
  | GetAppRevenueSummaryCommandOutput
  | GetAppSubscriptionSummaryCommandOutput
  | GetAppUsageSummaryCommandOutput
  | GetEntitlementDecisionCommandOutput
  | GetMetricCommandOutput
  | GetMetricUsageCommandOutput
  | GetOneTimePriceCommandOutput
  | GetPlanCommandOutput
  | GetPlanRecommendationCommandOutput
  | GetSubscriptionCommandOutput
  | GetSubscriptionHistoryCommandOutput
  | GetThirdPartyCostCommandOutput
  | ListAppsCommandOutput
  | ListMetricsCommandOutput
  | ListOneTimePricesCommandOutput
  | ListPlansCommandOutput
  | ListSubscriptionsCommandOutput
  | ListTagsForResourceCommandOutput
  | ListThirdPartyCostsCommandOutput
  | PublishDraftCommandOutput
  | PutAwsServiceEventCommandOutput
  | PutCustomChargesCommandOutput
  | PutEventCommandOutput
  | PutThirdPartyCostCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAppCommandOutput
  | UpdateAppPaymentRegistrationCommandOutput
  | UpdateMetricCommandOutput
  | UpdateOneTimePriceCommandOutput
  | UpdatePlanCommandOutput;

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
export type AppMonetizationClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of AppMonetizationClient class constructor that set the region, credentials and other options.
 */
export interface AppMonetizationClientConfig extends AppMonetizationClientConfigType {}

/**
 * @public
 */
export type AppMonetizationClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of AppMonetizationClient class. This is resolved and normalized from the
 *  {@link AppMonetizationClientConfig | constructor configuration interface}.
 */
export interface AppMonetizationClientResolvedConfig extends AppMonetizationClientResolvedConfigType {}

/**
 * AWS App Monetization is a billing and entitlement service for applications that you build on
 * AWS. You define pricing plans and usage metrics for an app, record usage as it occurs, and check
 * whether a user is entitled to a feature. Your users subscribe, pay, and manage their billing
 * through hosted pages that AWS App Monetization provides. The service also reports subscription,
 * usage, revenue, and AWS infrastructure cost analytics for each app.
 * @public
 */
export class AppMonetizationClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  AppMonetizationClientResolvedConfig
> {
  /**
   * The resolved configuration of AppMonetizationClient class. This is resolved and normalized from the
   * {@link AppMonetizationClientConfig | constructor configuration interface}.
   */
  readonly config: AppMonetizationClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<AppMonetizationClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultAppMonetizationHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: AppMonetizationClientResolvedConfig) =>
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
