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
  defaultMarketplaceAgreementHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptAgreementApprovalCommandInput,
  AcceptAgreementApprovalCommandOutput,
} from "./commands/AcceptAgreementApprovalCommand";
import type {
  AcceptAgreementCancellationRequestCommandInput,
  AcceptAgreementCancellationRequestCommandOutput,
} from "./commands/AcceptAgreementCancellationRequestCommand";
import type {
  AcceptAgreementPaymentRequestCommandInput,
  AcceptAgreementPaymentRequestCommandOutput,
} from "./commands/AcceptAgreementPaymentRequestCommand";
import type {
  AcceptAgreementRequestCommandInput,
  AcceptAgreementRequestCommandOutput,
} from "./commands/AcceptAgreementRequestCommand";
import type {
  BatchCreateBillingAdjustmentRequestCommandInput,
  BatchCreateBillingAdjustmentRequestCommandOutput,
} from "./commands/BatchCreateBillingAdjustmentRequestCommand";
import type {
  CancelAgreementCancellationRequestCommandInput,
  CancelAgreementCancellationRequestCommandOutput,
} from "./commands/CancelAgreementCancellationRequestCommand";
import type { CancelAgreementCommandInput, CancelAgreementCommandOutput } from "./commands/CancelAgreementCommand";
import type {
  CancelAgreementPaymentRequestCommandInput,
  CancelAgreementPaymentRequestCommandOutput,
} from "./commands/CancelAgreementPaymentRequestCommand";
import type {
  CancelAgreementRequestCommandInput,
  CancelAgreementRequestCommandOutput,
} from "./commands/CancelAgreementRequestCommand";
import type {
  CreateAgreementRequestCommandInput,
  CreateAgreementRequestCommandOutput,
} from "./commands/CreateAgreementRequestCommand";
import type {
  DescribeAgreementCommandInput,
  DescribeAgreementCommandOutput,
} from "./commands/DescribeAgreementCommand";
import type {
  GetAgreementApprovalCommandInput,
  GetAgreementApprovalCommandOutput,
} from "./commands/GetAgreementApprovalCommand";
import type {
  GetAgreementCancellationRequestCommandInput,
  GetAgreementCancellationRequestCommandOutput,
} from "./commands/GetAgreementCancellationRequestCommand";
import type {
  GetAgreementContactsCommandInput,
  GetAgreementContactsCommandOutput,
} from "./commands/GetAgreementContactsCommand";
import type {
  GetAgreementEntitlementsCommandInput,
  GetAgreementEntitlementsCommandOutput,
} from "./commands/GetAgreementEntitlementsCommand";
import type {
  GetAgreementPaymentRequestCommandInput,
  GetAgreementPaymentRequestCommandOutput,
} from "./commands/GetAgreementPaymentRequestCommand";
import type {
  GetAgreementRequestApprovalPlansCommandInput,
  GetAgreementRequestApprovalPlansCommandOutput,
} from "./commands/GetAgreementRequestApprovalPlansCommand";
import type {
  GetAgreementRequestCommandInput,
  GetAgreementRequestCommandOutput,
} from "./commands/GetAgreementRequestCommand";
import type {
  GetAgreementRequestTermsCommandInput,
  GetAgreementRequestTermsCommandOutput,
} from "./commands/GetAgreementRequestTermsCommand";
import type {
  GetAgreementTermsCommandInput,
  GetAgreementTermsCommandOutput,
} from "./commands/GetAgreementTermsCommand";
import type {
  GetBillingAdjustmentRequestCommandInput,
  GetBillingAdjustmentRequestCommandOutput,
} from "./commands/GetBillingAdjustmentRequestCommand";
import type {
  ListAgreementApprovalsCommandInput,
  ListAgreementApprovalsCommandOutput,
} from "./commands/ListAgreementApprovalsCommand";
import type {
  ListAgreementCancellationRequestsCommandInput,
  ListAgreementCancellationRequestsCommandOutput,
} from "./commands/ListAgreementCancellationRequestsCommand";
import type {
  ListAgreementChargesCommandInput,
  ListAgreementChargesCommandOutput,
} from "./commands/ListAgreementChargesCommand";
import type {
  ListAgreementInvoiceLineItemsCommandInput,
  ListAgreementInvoiceLineItemsCommandOutput,
} from "./commands/ListAgreementInvoiceLineItemsCommand";
import type {
  ListAgreementPaymentRequestsCommandInput,
  ListAgreementPaymentRequestsCommandOutput,
} from "./commands/ListAgreementPaymentRequestsCommand";
import type {
  ListAgreementRequestsCommandInput,
  ListAgreementRequestsCommandOutput,
} from "./commands/ListAgreementRequestsCommand";
import type {
  ListBillingAdjustmentRequestsCommandInput,
  ListBillingAdjustmentRequestsCommandOutput,
} from "./commands/ListBillingAdjustmentRequestsCommand";
import type {
  RejectAgreementApprovalCommandInput,
  RejectAgreementApprovalCommandOutput,
} from "./commands/RejectAgreementApprovalCommand";
import type {
  RejectAgreementCancellationRequestCommandInput,
  RejectAgreementCancellationRequestCommandOutput,
} from "./commands/RejectAgreementCancellationRequestCommand";
import type {
  RejectAgreementPaymentRequestCommandInput,
  RejectAgreementPaymentRequestCommandOutput,
} from "./commands/RejectAgreementPaymentRequestCommand";
import type { SearchAgreementsCommandInput, SearchAgreementsCommandOutput } from "./commands/SearchAgreementsCommand";
import type {
  SendAgreementCancellationRequestCommandInput,
  SendAgreementCancellationRequestCommandOutput,
} from "./commands/SendAgreementCancellationRequestCommand";
import type {
  SendAgreementPaymentRequestCommandInput,
  SendAgreementPaymentRequestCommandOutput,
} from "./commands/SendAgreementPaymentRequestCommand";
import type {
  StartAgreementApprovalsCommandInput,
  StartAgreementApprovalsCommandOutput,
} from "./commands/StartAgreementApprovalsCommand";
import type {
  UpdatePurchaseOrdersCommandInput,
  UpdatePurchaseOrdersCommandOutput,
} from "./commands/UpdatePurchaseOrdersCommand";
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
  | AcceptAgreementApprovalCommandInput
  | AcceptAgreementCancellationRequestCommandInput
  | AcceptAgreementPaymentRequestCommandInput
  | AcceptAgreementRequestCommandInput
  | BatchCreateBillingAdjustmentRequestCommandInput
  | CancelAgreementCancellationRequestCommandInput
  | CancelAgreementCommandInput
  | CancelAgreementPaymentRequestCommandInput
  | CancelAgreementRequestCommandInput
  | CreateAgreementRequestCommandInput
  | DescribeAgreementCommandInput
  | GetAgreementApprovalCommandInput
  | GetAgreementCancellationRequestCommandInput
  | GetAgreementContactsCommandInput
  | GetAgreementEntitlementsCommandInput
  | GetAgreementPaymentRequestCommandInput
  | GetAgreementRequestApprovalPlansCommandInput
  | GetAgreementRequestCommandInput
  | GetAgreementRequestTermsCommandInput
  | GetAgreementTermsCommandInput
  | GetBillingAdjustmentRequestCommandInput
  | ListAgreementApprovalsCommandInput
  | ListAgreementCancellationRequestsCommandInput
  | ListAgreementChargesCommandInput
  | ListAgreementInvoiceLineItemsCommandInput
  | ListAgreementPaymentRequestsCommandInput
  | ListAgreementRequestsCommandInput
  | ListBillingAdjustmentRequestsCommandInput
  | RejectAgreementApprovalCommandInput
  | RejectAgreementCancellationRequestCommandInput
  | RejectAgreementPaymentRequestCommandInput
  | SearchAgreementsCommandInput
  | SendAgreementCancellationRequestCommandInput
  | SendAgreementPaymentRequestCommandInput
  | StartAgreementApprovalsCommandInput
  | UpdatePurchaseOrdersCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptAgreementApprovalCommandOutput
  | AcceptAgreementCancellationRequestCommandOutput
  | AcceptAgreementPaymentRequestCommandOutput
  | AcceptAgreementRequestCommandOutput
  | BatchCreateBillingAdjustmentRequestCommandOutput
  | CancelAgreementCancellationRequestCommandOutput
  | CancelAgreementCommandOutput
  | CancelAgreementPaymentRequestCommandOutput
  | CancelAgreementRequestCommandOutput
  | CreateAgreementRequestCommandOutput
  | DescribeAgreementCommandOutput
  | GetAgreementApprovalCommandOutput
  | GetAgreementCancellationRequestCommandOutput
  | GetAgreementContactsCommandOutput
  | GetAgreementEntitlementsCommandOutput
  | GetAgreementPaymentRequestCommandOutput
  | GetAgreementRequestApprovalPlansCommandOutput
  | GetAgreementRequestCommandOutput
  | GetAgreementRequestTermsCommandOutput
  | GetAgreementTermsCommandOutput
  | GetBillingAdjustmentRequestCommandOutput
  | ListAgreementApprovalsCommandOutput
  | ListAgreementCancellationRequestsCommandOutput
  | ListAgreementChargesCommandOutput
  | ListAgreementInvoiceLineItemsCommandOutput
  | ListAgreementPaymentRequestsCommandOutput
  | ListAgreementRequestsCommandOutput
  | ListBillingAdjustmentRequestsCommandOutput
  | RejectAgreementApprovalCommandOutput
  | RejectAgreementCancellationRequestCommandOutput
  | RejectAgreementPaymentRequestCommandOutput
  | SearchAgreementsCommandOutput
  | SendAgreementCancellationRequestCommandOutput
  | SendAgreementPaymentRequestCommandOutput
  | StartAgreementApprovalsCommandOutput
  | UpdatePurchaseOrdersCommandOutput;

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
export type MarketplaceAgreementClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of MarketplaceAgreementClient class constructor that set the region, credentials and other options.
 */
export interface MarketplaceAgreementClientConfig extends MarketplaceAgreementClientConfigType {}

/**
 * @public
 */
export type MarketplaceAgreementClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of MarketplaceAgreementClient class. This is resolved and normalized from the
 *  {@link MarketplaceAgreementClientConfig | constructor configuration interface}.
 */
export interface MarketplaceAgreementClientResolvedConfig extends MarketplaceAgreementClientResolvedConfigType {}

/**
 * AWS Marketplace is a curated digital catalog that customers can use to find, buy, deploy, and manage third-party software, data, and
 * services to build solutions and run their businesses. The AWS Marketplace Agreement Service provides an API interface that helps AWS
 * Marketplace sellers and buyers manage their product-related agreements, including listing, searching, creating, and filtering
 * agreements.
 *
 * @public
 */
export class MarketplaceAgreementClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  MarketplaceAgreementClientResolvedConfig
> {
  /**
   * The resolved configuration of MarketplaceAgreementClient class. This is resolved and normalized from the
   * {@link MarketplaceAgreementClientConfig | constructor configuration interface}.
   */
  readonly config: MarketplaceAgreementClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<MarketplaceAgreementClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultMarketplaceAgreementHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: MarketplaceAgreementClientResolvedConfig) =>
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
