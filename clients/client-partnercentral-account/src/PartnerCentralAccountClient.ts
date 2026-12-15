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
  defaultPartnerCentralAccountHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptConnectionInvitationCommandInput,
  AcceptConnectionInvitationCommandOutput,
} from "./commands/AcceptConnectionInvitationCommand";
import type {
  AssociateAwsTrainingCertificationEmailDomainCommandInput,
  AssociateAwsTrainingCertificationEmailDomainCommandOutput,
} from "./commands/AssociateAwsTrainingCertificationEmailDomainCommand";
import type {
  AssociateBusinessPlanCommandInput,
  AssociateBusinessPlanCommandOutput,
} from "./commands/AssociateBusinessPlanCommand";
import type {
  CancelBusinessPlanCommandInput,
  CancelBusinessPlanCommandOutput,
} from "./commands/CancelBusinessPlanCommand";
import type {
  CancelBusinessPlanSubmissionTaskCommandInput,
  CancelBusinessPlanSubmissionTaskCommandOutput,
} from "./commands/CancelBusinessPlanSubmissionTaskCommand";
import type { CancelConnectionCommandInput, CancelConnectionCommandOutput } from "./commands/CancelConnectionCommand";
import type {
  CancelConnectionInvitationCommandInput,
  CancelConnectionInvitationCommandOutput,
} from "./commands/CancelConnectionInvitationCommand";
import type {
  CancelProfileUpdateTaskCommandInput,
  CancelProfileUpdateTaskCommandOutput,
} from "./commands/CancelProfileUpdateTaskCommand";
import type {
  CreateBusinessPlanCommandInput,
  CreateBusinessPlanCommandOutput,
} from "./commands/CreateBusinessPlanCommand";
import type {
  CreateBusinessPlanItemCommandInput,
  CreateBusinessPlanItemCommandOutput,
} from "./commands/CreateBusinessPlanItemCommand";
import type {
  CreateConnectionInvitationCommandInput,
  CreateConnectionInvitationCommandOutput,
} from "./commands/CreateConnectionInvitationCommand";
import type { CreatePartnerCommandInput, CreatePartnerCommandOutput } from "./commands/CreatePartnerCommand";
import type {
  DeleteBusinessPlanAttachmentCommandInput,
  DeleteBusinessPlanAttachmentCommandOutput,
} from "./commands/DeleteBusinessPlanAttachmentCommand";
import type {
  DeleteBusinessPlanItemCommandInput,
  DeleteBusinessPlanItemCommandOutput,
} from "./commands/DeleteBusinessPlanItemCommand";
import type {
  DisassociateAwsTrainingCertificationEmailDomainCommandInput,
  DisassociateAwsTrainingCertificationEmailDomainCommandOutput,
} from "./commands/DisassociateAwsTrainingCertificationEmailDomainCommand";
import type {
  DisassociateBusinessPlanCommandInput,
  DisassociateBusinessPlanCommandOutput,
} from "./commands/DisassociateBusinessPlanCommand";
import type {
  GetAllianceLeadContactCommandInput,
  GetAllianceLeadContactCommandOutput,
} from "./commands/GetAllianceLeadContactCommand";
import type {
  GetBusinessPlanAttachmentCommandInput,
  GetBusinessPlanAttachmentCommandOutput,
} from "./commands/GetBusinessPlanAttachmentCommand";
import type {
  GetBusinessPlanAttachmentImportTaskCommandInput,
  GetBusinessPlanAttachmentImportTaskCommandOutput,
} from "./commands/GetBusinessPlanAttachmentImportTaskCommand";
import type { GetBusinessPlanCommandInput, GetBusinessPlanCommandOutput } from "./commands/GetBusinessPlanCommand";
import type {
  GetBusinessPlanItemCommandInput,
  GetBusinessPlanItemCommandOutput,
} from "./commands/GetBusinessPlanItemCommand";
import type {
  GetBusinessPlanItemSchemaCommandInput,
  GetBusinessPlanItemSchemaCommandOutput,
} from "./commands/GetBusinessPlanItemSchemaCommand";
import type {
  GetBusinessPlanSettingsCommandInput,
  GetBusinessPlanSettingsCommandOutput,
} from "./commands/GetBusinessPlanSettingsCommand";
import type {
  GetBusinessPlanSubmissionTaskCommandInput,
  GetBusinessPlanSubmissionTaskCommandOutput,
} from "./commands/GetBusinessPlanSubmissionTaskCommand";
import type { GetConnectionCommandInput, GetConnectionCommandOutput } from "./commands/GetConnectionCommand";
import type {
  GetConnectionInvitationCommandInput,
  GetConnectionInvitationCommandOutput,
} from "./commands/GetConnectionInvitationCommand";
import type {
  GetConnectionPreferencesCommandInput,
  GetConnectionPreferencesCommandOutput,
} from "./commands/GetConnectionPreferencesCommand";
import type { GetPartnerCommandInput, GetPartnerCommandOutput } from "./commands/GetPartnerCommand";
import type {
  GetProfileUpdateTaskCommandInput,
  GetProfileUpdateTaskCommandOutput,
} from "./commands/GetProfileUpdateTaskCommand";
import type {
  GetProfileVisibilityCommandInput,
  GetProfileVisibilityCommandOutput,
} from "./commands/GetProfileVisibilityCommand";
import type {
  GetQualificationsAssociationDetailsCommandInput,
  GetQualificationsAssociationDetailsCommandOutput,
} from "./commands/GetQualificationsAssociationDetailsCommand";
import type {
  GetQualificationsAssociationTaskCommandInput,
  GetQualificationsAssociationTaskCommandOutput,
} from "./commands/GetQualificationsAssociationTaskCommand";
import type {
  GetQualificationsDisassociationTaskCommandInput,
  GetQualificationsDisassociationTaskCommandOutput,
} from "./commands/GetQualificationsDisassociationTaskCommand";
import type { GetVerificationCommandInput, GetVerificationCommandOutput } from "./commands/GetVerificationCommand";
import type {
  ListBusinessPlanAssociationsCommandInput,
  ListBusinessPlanAssociationsCommandOutput,
} from "./commands/ListBusinessPlanAssociationsCommand";
import type {
  ListBusinessPlanAttachmentImportTasksCommandInput,
  ListBusinessPlanAttachmentImportTasksCommandOutput,
} from "./commands/ListBusinessPlanAttachmentImportTasksCommand";
import type {
  ListBusinessPlanAttachmentsCommandInput,
  ListBusinessPlanAttachmentsCommandOutput,
} from "./commands/ListBusinessPlanAttachmentsCommand";
import type {
  ListBusinessPlanHistoryCommandInput,
  ListBusinessPlanHistoryCommandOutput,
} from "./commands/ListBusinessPlanHistoryCommand";
import type {
  ListBusinessPlanItemsCommandInput,
  ListBusinessPlanItemsCommandOutput,
} from "./commands/ListBusinessPlanItemsCommand";
import type {
  ListBusinessPlansCommandInput,
  ListBusinessPlansCommandOutput,
} from "./commands/ListBusinessPlansCommand";
import type {
  ListBusinessPlanSubmissionTasksCommandInput,
  ListBusinessPlanSubmissionTasksCommandOutput,
} from "./commands/ListBusinessPlanSubmissionTasksCommand";
import type {
  ListConnectionInvitationsCommandInput,
  ListConnectionInvitationsCommandOutput,
} from "./commands/ListConnectionInvitationsCommand";
import type { ListConnectionsCommandInput, ListConnectionsCommandOutput } from "./commands/ListConnectionsCommand";
import type { ListPartnersCommandInput, ListPartnersCommandOutput } from "./commands/ListPartnersCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutAllianceLeadContactCommandInput,
  PutAllianceLeadContactCommandOutput,
} from "./commands/PutAllianceLeadContactCommand";
import type {
  PutBusinessPlanSettingsCommandInput,
  PutBusinessPlanSettingsCommandOutput,
} from "./commands/PutBusinessPlanSettingsCommand";
import type {
  PutProfileVisibilityCommandInput,
  PutProfileVisibilityCommandOutput,
} from "./commands/PutProfileVisibilityCommand";
import type {
  RejectConnectionInvitationCommandInput,
  RejectConnectionInvitationCommandOutput,
} from "./commands/RejectConnectionInvitationCommand";
import type {
  SendEmailVerificationCodeCommandInput,
  SendEmailVerificationCodeCommandOutput,
} from "./commands/SendEmailVerificationCodeCommand";
import type {
  StartBusinessPlanAttachmentImportTaskCommandInput,
  StartBusinessPlanAttachmentImportTaskCommandOutput,
} from "./commands/StartBusinessPlanAttachmentImportTaskCommand";
import type {
  StartBusinessPlanSubmissionTaskCommandInput,
  StartBusinessPlanSubmissionTaskCommandOutput,
} from "./commands/StartBusinessPlanSubmissionTaskCommand";
import type {
  StartProfileUpdateTaskCommandInput,
  StartProfileUpdateTaskCommandOutput,
} from "./commands/StartProfileUpdateTaskCommand";
import type {
  StartQualificationsAssociationTaskCommandInput,
  StartQualificationsAssociationTaskCommandOutput,
} from "./commands/StartQualificationsAssociationTaskCommand";
import type {
  StartQualificationsDisassociationTaskCommandInput,
  StartQualificationsDisassociationTaskCommandOutput,
} from "./commands/StartQualificationsDisassociationTaskCommand";
import type {
  StartVerificationCommandInput,
  StartVerificationCommandOutput,
} from "./commands/StartVerificationCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateBusinessPlanCommandInput,
  UpdateBusinessPlanCommandOutput,
} from "./commands/UpdateBusinessPlanCommand";
import type {
  UpdateBusinessPlanItemCommandInput,
  UpdateBusinessPlanItemCommandOutput,
} from "./commands/UpdateBusinessPlanItemCommand";
import type {
  UpdateConnectionPreferencesCommandInput,
  UpdateConnectionPreferencesCommandOutput,
} from "./commands/UpdateConnectionPreferencesCommand";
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
  | AcceptConnectionInvitationCommandInput
  | AssociateAwsTrainingCertificationEmailDomainCommandInput
  | AssociateBusinessPlanCommandInput
  | CancelBusinessPlanCommandInput
  | CancelBusinessPlanSubmissionTaskCommandInput
  | CancelConnectionCommandInput
  | CancelConnectionInvitationCommandInput
  | CancelProfileUpdateTaskCommandInput
  | CreateBusinessPlanCommandInput
  | CreateBusinessPlanItemCommandInput
  | CreateConnectionInvitationCommandInput
  | CreatePartnerCommandInput
  | DeleteBusinessPlanAttachmentCommandInput
  | DeleteBusinessPlanItemCommandInput
  | DisassociateAwsTrainingCertificationEmailDomainCommandInput
  | DisassociateBusinessPlanCommandInput
  | GetAllianceLeadContactCommandInput
  | GetBusinessPlanAttachmentCommandInput
  | GetBusinessPlanAttachmentImportTaskCommandInput
  | GetBusinessPlanCommandInput
  | GetBusinessPlanItemCommandInput
  | GetBusinessPlanItemSchemaCommandInput
  | GetBusinessPlanSettingsCommandInput
  | GetBusinessPlanSubmissionTaskCommandInput
  | GetConnectionCommandInput
  | GetConnectionInvitationCommandInput
  | GetConnectionPreferencesCommandInput
  | GetPartnerCommandInput
  | GetProfileUpdateTaskCommandInput
  | GetProfileVisibilityCommandInput
  | GetQualificationsAssociationDetailsCommandInput
  | GetQualificationsAssociationTaskCommandInput
  | GetQualificationsDisassociationTaskCommandInput
  | GetVerificationCommandInput
  | ListBusinessPlanAssociationsCommandInput
  | ListBusinessPlanAttachmentImportTasksCommandInput
  | ListBusinessPlanAttachmentsCommandInput
  | ListBusinessPlanHistoryCommandInput
  | ListBusinessPlanItemsCommandInput
  | ListBusinessPlanSubmissionTasksCommandInput
  | ListBusinessPlansCommandInput
  | ListConnectionInvitationsCommandInput
  | ListConnectionsCommandInput
  | ListPartnersCommandInput
  | ListTagsForResourceCommandInput
  | PutAllianceLeadContactCommandInput
  | PutBusinessPlanSettingsCommandInput
  | PutProfileVisibilityCommandInput
  | RejectConnectionInvitationCommandInput
  | SendEmailVerificationCodeCommandInput
  | StartBusinessPlanAttachmentImportTaskCommandInput
  | StartBusinessPlanSubmissionTaskCommandInput
  | StartProfileUpdateTaskCommandInput
  | StartQualificationsAssociationTaskCommandInput
  | StartQualificationsDisassociationTaskCommandInput
  | StartVerificationCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateBusinessPlanCommandInput
  | UpdateBusinessPlanItemCommandInput
  | UpdateConnectionPreferencesCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptConnectionInvitationCommandOutput
  | AssociateAwsTrainingCertificationEmailDomainCommandOutput
  | AssociateBusinessPlanCommandOutput
  | CancelBusinessPlanCommandOutput
  | CancelBusinessPlanSubmissionTaskCommandOutput
  | CancelConnectionCommandOutput
  | CancelConnectionInvitationCommandOutput
  | CancelProfileUpdateTaskCommandOutput
  | CreateBusinessPlanCommandOutput
  | CreateBusinessPlanItemCommandOutput
  | CreateConnectionInvitationCommandOutput
  | CreatePartnerCommandOutput
  | DeleteBusinessPlanAttachmentCommandOutput
  | DeleteBusinessPlanItemCommandOutput
  | DisassociateAwsTrainingCertificationEmailDomainCommandOutput
  | DisassociateBusinessPlanCommandOutput
  | GetAllianceLeadContactCommandOutput
  | GetBusinessPlanAttachmentCommandOutput
  | GetBusinessPlanAttachmentImportTaskCommandOutput
  | GetBusinessPlanCommandOutput
  | GetBusinessPlanItemCommandOutput
  | GetBusinessPlanItemSchemaCommandOutput
  | GetBusinessPlanSettingsCommandOutput
  | GetBusinessPlanSubmissionTaskCommandOutput
  | GetConnectionCommandOutput
  | GetConnectionInvitationCommandOutput
  | GetConnectionPreferencesCommandOutput
  | GetPartnerCommandOutput
  | GetProfileUpdateTaskCommandOutput
  | GetProfileVisibilityCommandOutput
  | GetQualificationsAssociationDetailsCommandOutput
  | GetQualificationsAssociationTaskCommandOutput
  | GetQualificationsDisassociationTaskCommandOutput
  | GetVerificationCommandOutput
  | ListBusinessPlanAssociationsCommandOutput
  | ListBusinessPlanAttachmentImportTasksCommandOutput
  | ListBusinessPlanAttachmentsCommandOutput
  | ListBusinessPlanHistoryCommandOutput
  | ListBusinessPlanItemsCommandOutput
  | ListBusinessPlanSubmissionTasksCommandOutput
  | ListBusinessPlansCommandOutput
  | ListConnectionInvitationsCommandOutput
  | ListConnectionsCommandOutput
  | ListPartnersCommandOutput
  | ListTagsForResourceCommandOutput
  | PutAllianceLeadContactCommandOutput
  | PutBusinessPlanSettingsCommandOutput
  | PutProfileVisibilityCommandOutput
  | RejectConnectionInvitationCommandOutput
  | SendEmailVerificationCodeCommandOutput
  | StartBusinessPlanAttachmentImportTaskCommandOutput
  | StartBusinessPlanSubmissionTaskCommandOutput
  | StartProfileUpdateTaskCommandOutput
  | StartQualificationsAssociationTaskCommandOutput
  | StartQualificationsDisassociationTaskCommandOutput
  | StartVerificationCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateBusinessPlanCommandOutput
  | UpdateBusinessPlanItemCommandOutput
  | UpdateConnectionPreferencesCommandOutput;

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
export type PartnerCentralAccountClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of PartnerCentralAccountClient class constructor that set the region, credentials and other options.
 */
export interface PartnerCentralAccountClientConfig extends PartnerCentralAccountClientConfigType {}

/**
 * @public
 */
export type PartnerCentralAccountClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of PartnerCentralAccountClient class. This is resolved and normalized from the
 *  {@link PartnerCentralAccountClientConfig | constructor configuration interface}.
 */
export interface PartnerCentralAccountClientResolvedConfig extends PartnerCentralAccountClientResolvedConfigType {}

/**
 * AWS Partner Central Account service provides APIs for managing partner accounts, connections, and profiles within the AWS Partner
 * Network. This service enables partners to create and manage their partner profiles, establish connections with other partners, and
 * maintain their account information.
 *
 * @public
 */
export class PartnerCentralAccountClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  PartnerCentralAccountClientResolvedConfig
> {
  /**
   * The resolved configuration of PartnerCentralAccountClient class. This is resolved and normalized from the
   * {@link PartnerCentralAccountClientConfig | constructor configuration interface}.
   */
  readonly config: PartnerCentralAccountClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<PartnerCentralAccountClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultPartnerCentralAccountHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: PartnerCentralAccountClientResolvedConfig) =>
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
