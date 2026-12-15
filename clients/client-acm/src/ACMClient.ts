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
  defaultACMHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AddTagsToCertificateCommandInput,
  AddTagsToCertificateCommandOutput,
} from "./commands/AddTagsToCertificateCommand";
import type {
  CreateAcmeDomainValidationCommandInput,
  CreateAcmeDomainValidationCommandOutput,
} from "./commands/CreateAcmeDomainValidationCommand";
import type {
  CreateAcmeEndpointCommandInput,
  CreateAcmeEndpointCommandOutput,
} from "./commands/CreateAcmeEndpointCommand";
import type {
  CreateAcmeExternalAccountBindingCommandInput,
  CreateAcmeExternalAccountBindingCommandOutput,
} from "./commands/CreateAcmeExternalAccountBindingCommand";
import type {
  DeleteAcmeDomainValidationCommandInput,
  DeleteAcmeDomainValidationCommandOutput,
} from "./commands/DeleteAcmeDomainValidationCommand";
import type {
  DeleteAcmeEndpointCommandInput,
  DeleteAcmeEndpointCommandOutput,
} from "./commands/DeleteAcmeEndpointCommand";
import type {
  DeleteAcmeExternalAccountBindingCommandInput,
  DeleteAcmeExternalAccountBindingCommandOutput,
} from "./commands/DeleteAcmeExternalAccountBindingCommand";
import type {
  DeleteCertificateCommandInput,
  DeleteCertificateCommandOutput,
} from "./commands/DeleteCertificateCommand";
import type {
  DeleteMemberCertificateAuthorityCommandInput,
  DeleteMemberCertificateAuthorityCommandOutput,
} from "./commands/DeleteMemberCertificateAuthorityCommand";
import type {
  DeleteMemberCertificateCommandInput,
  DeleteMemberCertificateCommandOutput,
} from "./commands/DeleteMemberCertificateCommand";
import type {
  DescribeAcmeAccountCommandInput,
  DescribeAcmeAccountCommandOutput,
} from "./commands/DescribeAcmeAccountCommand";
import type {
  DescribeAcmeDomainValidationCommandInput,
  DescribeAcmeDomainValidationCommandOutput,
} from "./commands/DescribeAcmeDomainValidationCommand";
import type {
  DescribeAcmeEndpointCommandInput,
  DescribeAcmeEndpointCommandOutput,
} from "./commands/DescribeAcmeEndpointCommand";
import type {
  DescribeAcmeExternalAccountBindingCommandInput,
  DescribeAcmeExternalAccountBindingCommandOutput,
} from "./commands/DescribeAcmeExternalAccountBindingCommand";
import type {
  DescribeCertificateCommandInput,
  DescribeCertificateCommandOutput,
} from "./commands/DescribeCertificateCommand";
import type {
  ExportCertificateCommandInput,
  ExportCertificateCommandOutput,
} from "./commands/ExportCertificateCommand";
import type {
  GetAccountConfigurationCommandInput,
  GetAccountConfigurationCommandOutput,
} from "./commands/GetAccountConfigurationCommand";
import type {
  GetAcmeExternalAccountBindingCredentialsCommandInput,
  GetAcmeExternalAccountBindingCredentialsCommandOutput,
} from "./commands/GetAcmeExternalAccountBindingCredentialsCommand";
import type { GetCertificateCommandInput, GetCertificateCommandOutput } from "./commands/GetCertificateCommand";
import type {
  GetInventoryConfigurationCommandInput,
  GetInventoryConfigurationCommandOutput,
} from "./commands/GetInventoryConfigurationCommand";
import type {
  GetInventoryInsightsCommandInput,
  GetInventoryInsightsCommandOutput,
} from "./commands/GetInventoryInsightsCommand";
import type {
  ImportCertificateCommandInput,
  ImportCertificateCommandOutput,
} from "./commands/ImportCertificateCommand";
import type { ListAcmeAccountsCommandInput, ListAcmeAccountsCommandOutput } from "./commands/ListAcmeAccountsCommand";
import type {
  ListAcmeDomainValidationsCommandInput,
  ListAcmeDomainValidationsCommandOutput,
} from "./commands/ListAcmeDomainValidationsCommand";
import type {
  ListAcmeEndpointsCommandInput,
  ListAcmeEndpointsCommandOutput,
} from "./commands/ListAcmeEndpointsCommand";
import type {
  ListAcmeExternalAccountBindingsCommandInput,
  ListAcmeExternalAccountBindingsCommandOutput,
} from "./commands/ListAcmeExternalAccountBindingsCommand";
import type {
  ListCertificateDomainValidationsCommandInput,
  ListCertificateDomainValidationsCommandOutput,
} from "./commands/ListCertificateDomainValidationsCommand";
import type { ListCertificatesCommandInput, ListCertificatesCommandOutput } from "./commands/ListCertificatesCommand";
import type {
  ListInventoryFindingsCommandInput,
  ListInventoryFindingsCommandOutput,
} from "./commands/ListInventoryFindingsCommand";
import type {
  ListInventoryRelatedResourcesCommandInput,
  ListInventoryRelatedResourcesCommandOutput,
} from "./commands/ListInventoryRelatedResourcesCommand";
import type {
  ListInventoryUsagesCommandInput,
  ListInventoryUsagesCommandOutput,
} from "./commands/ListInventoryUsagesCommand";
import type {
  ListTagsForCertificateCommandInput,
  ListTagsForCertificateCommandOutput,
} from "./commands/ListTagsForCertificateCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutAccountConfigurationCommandInput,
  PutAccountConfigurationCommandOutput,
} from "./commands/PutAccountConfigurationCommand";
import type {
  PutInventoryConfigurationCommandInput,
  PutInventoryConfigurationCommandOutput,
} from "./commands/PutInventoryConfigurationCommand";
import type {
  RemoveTagsFromCertificateCommandInput,
  RemoveTagsFromCertificateCommandOutput,
} from "./commands/RemoveTagsFromCertificateCommand";
import type { RenewCertificateCommandInput, RenewCertificateCommandOutput } from "./commands/RenewCertificateCommand";
import type {
  RenewMemberCertificateCommandInput,
  RenewMemberCertificateCommandOutput,
} from "./commands/RenewMemberCertificateCommand";
import type {
  RequestCertificateCommandInput,
  RequestCertificateCommandOutput,
} from "./commands/RequestCertificateCommand";
import type {
  ResendValidationEmailCommandInput,
  ResendValidationEmailCommandOutput,
} from "./commands/ResendValidationEmailCommand";
import type {
  RestoreMemberCertificateAuthorityCommandInput,
  RestoreMemberCertificateAuthorityCommandOutput,
} from "./commands/RestoreMemberCertificateAuthorityCommand";
import type {
  RevokeAcmeAccountCommandInput,
  RevokeAcmeAccountCommandOutput,
} from "./commands/RevokeAcmeAccountCommand";
import type {
  RevokeAcmeExternalAccountBindingCommandInput,
  RevokeAcmeExternalAccountBindingCommandOutput,
} from "./commands/RevokeAcmeExternalAccountBindingCommand";
import type {
  RevokeCertificateCommandInput,
  RevokeCertificateCommandOutput,
} from "./commands/RevokeCertificateCommand";
import type {
  RevokeMemberCertificateCommandInput,
  RevokeMemberCertificateCommandOutput,
} from "./commands/RevokeMemberCertificateCommand";
import type {
  RevokeMemberIssuedCertificateCommandInput,
  RevokeMemberIssuedCertificateCommandOutput,
} from "./commands/RevokeMemberIssuedCertificateCommand";
import type {
  SearchCertificatesCommandInput,
  SearchCertificatesCommandOutput,
} from "./commands/SearchCertificatesCommand";
import type { SearchInventoryCommandInput, SearchInventoryCommandOutput } from "./commands/SearchInventoryCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAcmeDomainValidationCommandInput,
  UpdateAcmeDomainValidationCommandOutput,
} from "./commands/UpdateAcmeDomainValidationCommand";
import type {
  UpdateAcmeEndpointCommandInput,
  UpdateAcmeEndpointCommandOutput,
} from "./commands/UpdateAcmeEndpointCommand";
import type {
  UpdateCertificateOptionsCommandInput,
  UpdateCertificateOptionsCommandOutput,
} from "./commands/UpdateCertificateOptionsCommand";
import type {
  UpdateMemberCertificateAuthorityCommandInput,
  UpdateMemberCertificateAuthorityCommandOutput,
} from "./commands/UpdateMemberCertificateAuthorityCommand";
import type {
  UpdateMemberCertificateOptionsCommandInput,
  UpdateMemberCertificateOptionsCommandOutput,
} from "./commands/UpdateMemberCertificateOptionsCommand";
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
  | AddTagsToCertificateCommandInput
  | CreateAcmeDomainValidationCommandInput
  | CreateAcmeEndpointCommandInput
  | CreateAcmeExternalAccountBindingCommandInput
  | DeleteAcmeDomainValidationCommandInput
  | DeleteAcmeEndpointCommandInput
  | DeleteAcmeExternalAccountBindingCommandInput
  | DeleteCertificateCommandInput
  | DeleteMemberCertificateAuthorityCommandInput
  | DeleteMemberCertificateCommandInput
  | DescribeAcmeAccountCommandInput
  | DescribeAcmeDomainValidationCommandInput
  | DescribeAcmeEndpointCommandInput
  | DescribeAcmeExternalAccountBindingCommandInput
  | DescribeCertificateCommandInput
  | ExportCertificateCommandInput
  | GetAccountConfigurationCommandInput
  | GetAcmeExternalAccountBindingCredentialsCommandInput
  | GetCertificateCommandInput
  | GetInventoryConfigurationCommandInput
  | GetInventoryInsightsCommandInput
  | ImportCertificateCommandInput
  | ListAcmeAccountsCommandInput
  | ListAcmeDomainValidationsCommandInput
  | ListAcmeEndpointsCommandInput
  | ListAcmeExternalAccountBindingsCommandInput
  | ListCertificateDomainValidationsCommandInput
  | ListCertificatesCommandInput
  | ListInventoryFindingsCommandInput
  | ListInventoryRelatedResourcesCommandInput
  | ListInventoryUsagesCommandInput
  | ListTagsForCertificateCommandInput
  | ListTagsForResourceCommandInput
  | PutAccountConfigurationCommandInput
  | PutInventoryConfigurationCommandInput
  | RemoveTagsFromCertificateCommandInput
  | RenewCertificateCommandInput
  | RenewMemberCertificateCommandInput
  | RequestCertificateCommandInput
  | ResendValidationEmailCommandInput
  | RestoreMemberCertificateAuthorityCommandInput
  | RevokeAcmeAccountCommandInput
  | RevokeAcmeExternalAccountBindingCommandInput
  | RevokeCertificateCommandInput
  | RevokeMemberCertificateCommandInput
  | RevokeMemberIssuedCertificateCommandInput
  | SearchCertificatesCommandInput
  | SearchInventoryCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAcmeDomainValidationCommandInput
  | UpdateAcmeEndpointCommandInput
  | UpdateCertificateOptionsCommandInput
  | UpdateMemberCertificateAuthorityCommandInput
  | UpdateMemberCertificateOptionsCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AddTagsToCertificateCommandOutput
  | CreateAcmeDomainValidationCommandOutput
  | CreateAcmeEndpointCommandOutput
  | CreateAcmeExternalAccountBindingCommandOutput
  | DeleteAcmeDomainValidationCommandOutput
  | DeleteAcmeEndpointCommandOutput
  | DeleteAcmeExternalAccountBindingCommandOutput
  | DeleteCertificateCommandOutput
  | DeleteMemberCertificateAuthorityCommandOutput
  | DeleteMemberCertificateCommandOutput
  | DescribeAcmeAccountCommandOutput
  | DescribeAcmeDomainValidationCommandOutput
  | DescribeAcmeEndpointCommandOutput
  | DescribeAcmeExternalAccountBindingCommandOutput
  | DescribeCertificateCommandOutput
  | ExportCertificateCommandOutput
  | GetAccountConfigurationCommandOutput
  | GetAcmeExternalAccountBindingCredentialsCommandOutput
  | GetCertificateCommandOutput
  | GetInventoryConfigurationCommandOutput
  | GetInventoryInsightsCommandOutput
  | ImportCertificateCommandOutput
  | ListAcmeAccountsCommandOutput
  | ListAcmeDomainValidationsCommandOutput
  | ListAcmeEndpointsCommandOutput
  | ListAcmeExternalAccountBindingsCommandOutput
  | ListCertificateDomainValidationsCommandOutput
  | ListCertificatesCommandOutput
  | ListInventoryFindingsCommandOutput
  | ListInventoryRelatedResourcesCommandOutput
  | ListInventoryUsagesCommandOutput
  | ListTagsForCertificateCommandOutput
  | ListTagsForResourceCommandOutput
  | PutAccountConfigurationCommandOutput
  | PutInventoryConfigurationCommandOutput
  | RemoveTagsFromCertificateCommandOutput
  | RenewCertificateCommandOutput
  | RenewMemberCertificateCommandOutput
  | RequestCertificateCommandOutput
  | ResendValidationEmailCommandOutput
  | RestoreMemberCertificateAuthorityCommandOutput
  | RevokeAcmeAccountCommandOutput
  | RevokeAcmeExternalAccountBindingCommandOutput
  | RevokeCertificateCommandOutput
  | RevokeMemberCertificateCommandOutput
  | RevokeMemberIssuedCertificateCommandOutput
  | SearchCertificatesCommandOutput
  | SearchInventoryCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAcmeDomainValidationCommandOutput
  | UpdateAcmeEndpointCommandOutput
  | UpdateCertificateOptionsCommandOutput
  | UpdateMemberCertificateAuthorityCommandOutput
  | UpdateMemberCertificateOptionsCommandOutput;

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
   * The {@link @smithy/smithy-client#DefaultsMode} that will be used to determine how certain default configuration options are resolved in the SDK.
   */
  defaultsMode?: __DefaultsMode | __Provider<__DefaultsMode>;
}

/**
 * @public
 */
export type ACMClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of ACMClient class constructor that set the region, credentials and other options.
 */
export interface ACMClientConfig extends ACMClientConfigType {}

/**
 * @public
 */
export type ACMClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of ACMClient class. This is resolved and normalized from the {@link ACMClientConfig | constructor configuration interface}.
 */
export interface ACMClientResolvedConfig extends ACMClientResolvedConfigType {}

/**
 * <fullname>Certificate Manager</fullname> <p>You can use Certificate Manager (ACM) to manage SSL/TLS certificates for your Amazon Web Services-based websites and applications. For more information about using ACM, see the <a href="https://docs.aws.amazon.com/acm/latest/userguide/">Certificate Manager User Guide</a>.</p>
 * @public
 */
export class ACMClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  ACMClientResolvedConfig
> {
  /**
   * The resolved configuration of ACMClient class. This is resolved and normalized from the {@link ACMClientConfig | constructor configuration interface}.
   */
  readonly config: ACMClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<ACMClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultACMHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: ACMClientResolvedConfig) =>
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
