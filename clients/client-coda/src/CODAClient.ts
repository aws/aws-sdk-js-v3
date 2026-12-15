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
  defaultCODAHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type { AcceptDelegationCommandInput, AcceptDelegationCommandOutput } from "./commands/AcceptDelegationCommand";
import type {
  AcceptDelegationRenewalCommandInput,
  AcceptDelegationRenewalCommandOutput,
} from "./commands/AcceptDelegationRenewalCommand";
import type {
  AssociateCapabilityGrantCommandInput,
  AssociateCapabilityGrantCommandOutput,
} from "./commands/AssociateCapabilityGrantCommand";
import type { CancelDelegationCommandInput, CancelDelegationCommandOutput } from "./commands/CancelDelegationCommand";
import type {
  CreateAccessGroupCommandInput,
  CreateAccessGroupCommandOutput,
} from "./commands/CreateAccessGroupCommand";
import type { CreateCapabilityCommandInput, CreateCapabilityCommandOutput } from "./commands/CreateCapabilityCommand";
import type { CreateDelegationCommandInput, CreateDelegationCommandOutput } from "./commands/CreateDelegationCommand";
import type {
  CreateDelegationRenewalCommandInput,
  CreateDelegationRenewalCommandOutput,
} from "./commands/CreateDelegationRenewalCommand";
import type { CreatePackageCommandInput, CreatePackageCommandOutput } from "./commands/CreatePackageCommand";
import type {
  DeleteAccessGroupCommandInput,
  DeleteAccessGroupCommandOutput,
} from "./commands/DeleteAccessGroupCommand";
import type { DeleteCapabilityCommandInput, DeleteCapabilityCommandOutput } from "./commands/DeleteCapabilityCommand";
import type { DeletePackageCommandInput, DeletePackageCommandOutput } from "./commands/DeletePackageCommand";
import type {
  DisassociateCapabilityGrantCommandInput,
  DisassociateCapabilityGrantCommandOutput,
} from "./commands/DisassociateCapabilityGrantCommand";
import type { GetAccessGroupCommandInput, GetAccessGroupCommandOutput } from "./commands/GetAccessGroupCommand";
import type {
  GetAccessGroupPolicyCommandInput,
  GetAccessGroupPolicyCommandOutput,
} from "./commands/GetAccessGroupPolicyCommand";
import type { GetCapabilityCommandInput, GetCapabilityCommandOutput } from "./commands/GetCapabilityCommand";
import type {
  GetCapabilityGrantCommandInput,
  GetCapabilityGrantCommandOutput,
} from "./commands/GetCapabilityGrantCommand";
import type { GetDelegationCommandInput, GetDelegationCommandOutput } from "./commands/GetDelegationCommand";
import type { GetLinkedAccountCommandInput, GetLinkedAccountCommandOutput } from "./commands/GetLinkedAccountCommand";
import type { GetPackageCommandInput, GetPackageCommandOutput } from "./commands/GetPackageCommand";
import type { GetSettingsCommandInput, GetSettingsCommandOutput } from "./commands/GetSettingsCommand";
import type { ListAccessGroupsCommandInput, ListAccessGroupsCommandOutput } from "./commands/ListAccessGroupsCommand";
import type { ListCapabilitiesCommandInput, ListCapabilitiesCommandOutput } from "./commands/ListCapabilitiesCommand";
import type {
  ListCapabilityGrantsCommandInput,
  ListCapabilityGrantsCommandOutput,
} from "./commands/ListCapabilityGrantsCommand";
import type { ListDelegationsCommandInput, ListDelegationsCommandOutput } from "./commands/ListDelegationsCommand";
import type {
  ListLinkedAccountsCommandInput,
  ListLinkedAccountsCommandOutput,
} from "./commands/ListLinkedAccountsCommand";
import type { ListPackagesCommandInput, ListPackagesCommandOutput } from "./commands/ListPackagesCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutAccessGroupPolicyCommandInput,
  PutAccessGroupPolicyCommandOutput,
} from "./commands/PutAccessGroupPolicyCommand";
import type { RejectDelegationCommandInput, RejectDelegationCommandOutput } from "./commands/RejectDelegationCommand";
import type {
  RejectDelegationRenewalCommandInput,
  RejectDelegationRenewalCommandOutput,
} from "./commands/RejectDelegationRenewalCommand";
import type { RevokeDelegationCommandInput, RevokeDelegationCommandOutput } from "./commands/RevokeDelegationCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAccessGroupCommandInput,
  UpdateAccessGroupCommandOutput,
} from "./commands/UpdateAccessGroupCommand";
import type {
  UpdateLinkedAccountCommandInput,
  UpdateLinkedAccountCommandOutput,
} from "./commands/UpdateLinkedAccountCommand";
import type { UpdateSettingsCommandInput, UpdateSettingsCommandOutput } from "./commands/UpdateSettingsCommand";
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
  | AcceptDelegationCommandInput
  | AcceptDelegationRenewalCommandInput
  | AssociateCapabilityGrantCommandInput
  | CancelDelegationCommandInput
  | CreateAccessGroupCommandInput
  | CreateCapabilityCommandInput
  | CreateDelegationCommandInput
  | CreateDelegationRenewalCommandInput
  | CreatePackageCommandInput
  | DeleteAccessGroupCommandInput
  | DeleteCapabilityCommandInput
  | DeletePackageCommandInput
  | DisassociateCapabilityGrantCommandInput
  | GetAccessGroupCommandInput
  | GetAccessGroupPolicyCommandInput
  | GetCapabilityCommandInput
  | GetCapabilityGrantCommandInput
  | GetDelegationCommandInput
  | GetLinkedAccountCommandInput
  | GetPackageCommandInput
  | GetSettingsCommandInput
  | ListAccessGroupsCommandInput
  | ListCapabilitiesCommandInput
  | ListCapabilityGrantsCommandInput
  | ListDelegationsCommandInput
  | ListLinkedAccountsCommandInput
  | ListPackagesCommandInput
  | ListTagsForResourceCommandInput
  | PutAccessGroupPolicyCommandInput
  | RejectDelegationCommandInput
  | RejectDelegationRenewalCommandInput
  | RevokeDelegationCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAccessGroupCommandInput
  | UpdateLinkedAccountCommandInput
  | UpdateSettingsCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptDelegationCommandOutput
  | AcceptDelegationRenewalCommandOutput
  | AssociateCapabilityGrantCommandOutput
  | CancelDelegationCommandOutput
  | CreateAccessGroupCommandOutput
  | CreateCapabilityCommandOutput
  | CreateDelegationCommandOutput
  | CreateDelegationRenewalCommandOutput
  | CreatePackageCommandOutput
  | DeleteAccessGroupCommandOutput
  | DeleteCapabilityCommandOutput
  | DeletePackageCommandOutput
  | DisassociateCapabilityGrantCommandOutput
  | GetAccessGroupCommandOutput
  | GetAccessGroupPolicyCommandOutput
  | GetCapabilityCommandOutput
  | GetCapabilityGrantCommandOutput
  | GetDelegationCommandOutput
  | GetLinkedAccountCommandOutput
  | GetPackageCommandOutput
  | GetSettingsCommandOutput
  | ListAccessGroupsCommandOutput
  | ListCapabilitiesCommandOutput
  | ListCapabilityGrantsCommandOutput
  | ListDelegationsCommandOutput
  | ListLinkedAccountsCommandOutput
  | ListPackagesCommandOutput
  | ListTagsForResourceCommandOutput
  | PutAccessGroupPolicyCommandOutput
  | RejectDelegationCommandOutput
  | RejectDelegationRenewalCommandOutput
  | RevokeDelegationCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAccessGroupCommandOutput
  | UpdateLinkedAccountCommandOutput
  | UpdateSettingsCommandOutput;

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
export type CODAClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of CODAClient class constructor that set the region, credentials and other options.
 */
export interface CODAClientConfig extends CODAClientConfigType {}

/**
 * @public
 */
export type CODAClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of CODAClient class. This is resolved and normalized from the
 *  {@link CODAClientConfig | constructor configuration interface}.
 */
export interface CODAClientResolvedConfig extends CODAClientResolvedConfigType {}

/**
 * Amazon Web Services IAM CODA lets a service provider obtain scoped access to a customer's Amazon Web Services accounts with the
 * customer's approval. A service provider uses this API to define capabilities (permission templates, or entitlements that provision no
 * IAM role), bundle them into packages, and offer a package as a delegation to a customer account, or to an organization or
 * organizational units (OUs) in Organizations. The customer uses the same API to accept or reject the delegation. After acceptance, IAM
 * CODA creates a capability grant for each capability in the package in each account that the delegation covers (a linked account), and
 * associates the grants with an access group. An operator is a principal that the access group's resource policy allows to use the
 * grants. To use a grant, an operator calls the IssueGrantContext operation of IAM CODA Access and presents the returned grant context to
 * the STS AssumeRole operation. IAM CODA does not issue credentials.
 *
 * @public
 */
export class CODAClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  CODAClientResolvedConfig
> {
  /**
   * The resolved configuration of CODAClient class. This is resolved and normalized from the
   * {@link CODAClientConfig | constructor configuration interface}.
   */
  readonly config: CODAClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<CODAClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultCODAHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: CODAClientResolvedConfig) =>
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
