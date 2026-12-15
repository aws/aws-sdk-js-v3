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
  defaultInvoicingHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  BatchGetInvoiceProfileCommandInput,
  BatchGetInvoiceProfileCommandOutput,
} from "./commands/BatchGetInvoiceProfileCommand";
import type {
  CreateInvoiceUnitCommandInput,
  CreateInvoiceUnitCommandOutput,
} from "./commands/CreateInvoiceUnitCommand";
import type {
  CreateProcurementPortalPreferenceCommandInput,
  CreateProcurementPortalPreferenceCommandOutput,
} from "./commands/CreateProcurementPortalPreferenceCommand";
import type {
  DeleteInvoiceUnitCommandInput,
  DeleteInvoiceUnitCommandOutput,
} from "./commands/DeleteInvoiceUnitCommand";
import type {
  DeleteProcurementPortalPreferenceCommandInput,
  DeleteProcurementPortalPreferenceCommandOutput,
} from "./commands/DeleteProcurementPortalPreferenceCommand";
import type {
  GetEinvoiceDocumentCommandInput,
  GetEinvoiceDocumentCommandOutput,
} from "./commands/GetEinvoiceDocumentCommand";
import type { GetInvoicePDFCommandInput, GetInvoicePDFCommandOutput } from "./commands/GetInvoicePDFCommand";
import type { GetInvoiceUnitCommandInput, GetInvoiceUnitCommandOutput } from "./commands/GetInvoiceUnitCommand";
import type {
  GetProcurementPortalPreferenceCommandInput,
  GetProcurementPortalPreferenceCommandOutput,
} from "./commands/GetProcurementPortalPreferenceCommand";
import type {
  ListInvoiceSummariesCommandInput,
  ListInvoiceSummariesCommandOutput,
} from "./commands/ListInvoiceSummariesCommand";
import type { ListInvoiceUnitsCommandInput, ListInvoiceUnitsCommandOutput } from "./commands/ListInvoiceUnitsCommand";
import type {
  ListProcurementPortalPreferencesCommandInput,
  ListProcurementPortalPreferencesCommandOutput,
} from "./commands/ListProcurementPortalPreferencesCommand";
import type {
  ListProcurementPortalsCommandInput,
  ListProcurementPortalsCommandOutput,
} from "./commands/ListProcurementPortalsCommand";
import type {
  ListProcurementPortalSuppliersCommandInput,
  ListProcurementPortalSuppliersCommandOutput,
} from "./commands/ListProcurementPortalSuppliersCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutProcurementPortalPreferenceCommandInput,
  PutProcurementPortalPreferenceCommandOutput,
} from "./commands/PutProcurementPortalPreferenceCommand";
import type {
  SendProcurementPortalValidationCommandInput,
  SendProcurementPortalValidationCommandOutput,
} from "./commands/SendProcurementPortalValidationCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateInvoiceUnitCommandInput,
  UpdateInvoiceUnitCommandOutput,
} from "./commands/UpdateInvoiceUnitCommand";
import type {
  UpdateProcurementPortalPreferenceStatusCommandInput,
  UpdateProcurementPortalPreferenceStatusCommandOutput,
} from "./commands/UpdateProcurementPortalPreferenceStatusCommand";
import type {
  VerifyProcurementPortalValidationCommandInput,
  VerifyProcurementPortalValidationCommandOutput,
} from "./commands/VerifyProcurementPortalValidationCommand";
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
  | BatchGetInvoiceProfileCommandInput
  | CreateInvoiceUnitCommandInput
  | CreateProcurementPortalPreferenceCommandInput
  | DeleteInvoiceUnitCommandInput
  | DeleteProcurementPortalPreferenceCommandInput
  | GetEinvoiceDocumentCommandInput
  | GetInvoicePDFCommandInput
  | GetInvoiceUnitCommandInput
  | GetProcurementPortalPreferenceCommandInput
  | ListInvoiceSummariesCommandInput
  | ListInvoiceUnitsCommandInput
  | ListProcurementPortalPreferencesCommandInput
  | ListProcurementPortalSuppliersCommandInput
  | ListProcurementPortalsCommandInput
  | ListTagsForResourceCommandInput
  | PutProcurementPortalPreferenceCommandInput
  | SendProcurementPortalValidationCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateInvoiceUnitCommandInput
  | UpdateProcurementPortalPreferenceStatusCommandInput
  | VerifyProcurementPortalValidationCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | BatchGetInvoiceProfileCommandOutput
  | CreateInvoiceUnitCommandOutput
  | CreateProcurementPortalPreferenceCommandOutput
  | DeleteInvoiceUnitCommandOutput
  | DeleteProcurementPortalPreferenceCommandOutput
  | GetEinvoiceDocumentCommandOutput
  | GetInvoicePDFCommandOutput
  | GetInvoiceUnitCommandOutput
  | GetProcurementPortalPreferenceCommandOutput
  | ListInvoiceSummariesCommandOutput
  | ListInvoiceUnitsCommandOutput
  | ListProcurementPortalPreferencesCommandOutput
  | ListProcurementPortalSuppliersCommandOutput
  | ListProcurementPortalsCommandOutput
  | ListTagsForResourceCommandOutput
  | PutProcurementPortalPreferenceCommandOutput
  | SendProcurementPortalValidationCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateInvoiceUnitCommandOutput
  | UpdateProcurementPortalPreferenceStatusCommandOutput
  | VerifyProcurementPortalValidationCommandOutput;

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
export type InvoicingClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of InvoicingClient class constructor that set the region, credentials and other options.
 */
export interface InvoicingClientConfig extends InvoicingClientConfigType {}

/**
 * @public
 */
export type InvoicingClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of InvoicingClient class. This is resolved and normalized from the
 *  {@link InvoicingClientConfig | constructor configuration interface}.
 */
export interface InvoicingClientResolvedConfig extends InvoicingClientResolvedConfigType {}

/**
 * **Amazon Web Services Invoice Configuration**
 *
 * You can use Amazon Web Services Invoice Configuration APIs to programmatically create, update, delete, get, and list invoice units. You
 * can also programmatically fetch the information of the invoice receiver. For example, business legal name, address, and invoicing
 * contacts.
 *
 * You can use Amazon Web Services Invoice Configuration to receive separate Amazon Web Services invoices based your organizational needs.
 * By using Amazon Web Services Invoice Configuration, you can configure invoice units that are groups of Amazon Web Services accounts
 * that represent your business entities, and receive separate invoices for each business entity. You can also assign a unique member or
 * payer account as the invoice receiver for each invoice unit. As you create new accounts within your Organizations using Amazon Web
 * Services Invoice Configuration APIs, you can automate the creation of new invoice units and subsequently automate the addition of new
 * accounts to your invoice units.
 *
 * **Amazon Web Services Procurement Portal Preferences**
 *
 * You can use Amazon Web Services Procurement Portal Preferences APIs to programmatically create, update, delete, get, and list
 * procurement portal connections and e-invoice delivery settings. You can also programmatically fetch and modify the status of
 * procurement portal configurations. For example, SAP Business Network or Coupa connections, configure e-invoice delivery and purchase
 * order retrieval features.
 *
 * You can use Amazon Web Services Procurement Portal Preferences to connect e-invoice delivery to your procurement portals based on your
 * organizational needs. By using Amazon Web Services Procurement Portal Preferences, you can configure connections to SAP Business
 * Network and Coupa procurement portals that retrieve purchase orders and deliver Amazon Web Services invoices on the same day they are
 * generated. You can also set up testing environments to validate invoice delivery without affecting live transactions, and manage
 * contact information for portal setup and support.
 *
 * If you don't use a supported procurement portal, you can create a `CUSTOM` procurement portal preference. Amazon Web Services then
 * sends an Amazon EventBridge event to your account each time it issues a matching e-invoice, so you can build your own e-invoice
 * integration.
 *
 * Administrative users should understand that billing read-only policies will show all procurement portal connection details. Review your
 * IAM policies to ensure appropriate access controls are in place for procurement portal preferences.
 *
 * **Amazon Web Services Invoice Management**
 *
 * You can use Amazon Web Services Invoice Management APIs to programmatically list invoice summaries and get invoice documents. You can
 * also programmatically fetch invoice documents with S3 pre-signed URLs.
 *
 * You can use Amazon Web Services Invoice Management to access invoice information based on your organizational needs. By using Amazon
 * Web Services Invoice Management, you can retrieve paginated lists of invoice summaries that include invoice metadata such as invoice
 * IDs, amounts, and currencies without downloading documents. You can also download invoice documents in PDF format using S3 pre-signed
 * URLs with built-in expiration. As you manage invoices across your organization using Amazon Web Services Invoice Management APIs, you
 * can create invoice retrieval processes and integrate invoice data into your financial systems.
 *
 * Service endpoint
 *
 * You can use the following endpoints for Amazon Web Services Invoice Configuration, Amazon Web Services Procurement Portal Preferences,
 * and Amazon Web Services Invoice Management:
 *
 * - `https://invoicing.us-east-1.api.aws`
 *
 * @public
 */
export class InvoicingClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  InvoicingClientResolvedConfig
> {
  /**
   * The resolved configuration of InvoicingClient class. This is resolved and normalized from the
   * {@link InvoicingClientConfig | constructor configuration interface}.
   */
  readonly config: InvoicingClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<InvoicingClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultInvoicingHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: InvoicingClientResolvedConfig) =>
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
