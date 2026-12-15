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
  defaultAssuranceHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type { AcceptInvitationCommandInput, AcceptInvitationCommandOutput } from "./commands/AcceptInvitationCommand";
import type {
  AssignPermissionSetCommandInput,
  AssignPermissionSetCommandOutput,
} from "./commands/AssignPermissionSetCommand";
import type { BatchGetCommentCommandInput, BatchGetCommentCommandOutput } from "./commands/BatchGetCommentCommand";
import type { BatchGetControlCommandInput, BatchGetControlCommandOutput } from "./commands/BatchGetControlCommand";
import type { BatchGetTaskCommandInput, BatchGetTaskCommandOutput } from "./commands/BatchGetTaskCommand";
import type { ChatCommandInput, ChatCommandOutput } from "./commands/ChatCommand";
import type { CreateCommentCommandInput, CreateCommentCommandOutput } from "./commands/CreateCommentCommand";
import type { CreateControlCommandInput, CreateControlCommandOutput } from "./commands/CreateControlCommand";
import type {
  CreateControlGroupCommandInput,
  CreateControlGroupCommandOutput,
} from "./commands/CreateControlGroupCommand";
import type {
  CreateEnvironmentCommandInput,
  CreateEnvironmentCommandOutput,
} from "./commands/CreateEnvironmentCommand";
import type {
  CreateEnvironmentConnectionCommandInput,
  CreateEnvironmentConnectionCommandOutput,
} from "./commands/CreateEnvironmentConnectionCommand";
import type { CreateFrameworkCommandInput, CreateFrameworkCommandOutput } from "./commands/CreateFrameworkCommand";
import type { CreateInvitationCommandInput, CreateInvitationCommandOutput } from "./commands/CreateInvitationCommand";
import type {
  CreatePermissionSetCommandInput,
  CreatePermissionSetCommandOutput,
} from "./commands/CreatePermissionSetCommand";
import type { CreateProjectCommandInput, CreateProjectCommandOutput } from "./commands/CreateProjectCommand";
import type { DeleteCommentCommandInput, DeleteCommentCommandOutput } from "./commands/DeleteCommentCommand";
import type { DeleteControlCommandInput, DeleteControlCommandOutput } from "./commands/DeleteControlCommand";
import type {
  DeleteControlGroupCommandInput,
  DeleteControlGroupCommandOutput,
} from "./commands/DeleteControlGroupCommand";
import type {
  DeleteEnvironmentCommandInput,
  DeleteEnvironmentCommandOutput,
} from "./commands/DeleteEnvironmentCommand";
import type {
  DeleteEnvironmentConnectionCommandInput,
  DeleteEnvironmentConnectionCommandOutput,
} from "./commands/DeleteEnvironmentConnectionCommand";
import type { DeleteEvidenceCommandInput, DeleteEvidenceCommandOutput } from "./commands/DeleteEvidenceCommand";
import type { DeleteFrameworkCommandInput, DeleteFrameworkCommandOutput } from "./commands/DeleteFrameworkCommand";
import type { DeleteInvitationCommandInput, DeleteInvitationCommandOutput } from "./commands/DeleteInvitationCommand";
import type {
  DeletePermissionSetCommandInput,
  DeletePermissionSetCommandOutput,
} from "./commands/DeletePermissionSetCommand";
import type { DeleteProjectCommandInput, DeleteProjectCommandOutput } from "./commands/DeleteProjectCommand";
import type {
  DeregisterOrganizationDelegatedAdminCommandInput,
  DeregisterOrganizationDelegatedAdminCommandOutput,
} from "./commands/DeregisterOrganizationDelegatedAdminCommand";
import type { DisableFrameworkCommandInput, DisableFrameworkCommandOutput } from "./commands/DisableFrameworkCommand";
import type { EnableFrameworkCommandInput, EnableFrameworkCommandOutput } from "./commands/EnableFrameworkCommand";
import type { GetAnnotationCommandInput, GetAnnotationCommandOutput } from "./commands/GetAnnotationCommand";
import type { GetAssessmentCommandInput, GetAssessmentCommandOutput } from "./commands/GetAssessmentCommand";
import type {
  GetAssessmentReportContentCommandInput,
  GetAssessmentReportContentCommandOutput,
} from "./commands/GetAssessmentReportContentCommand";
import type {
  GetAssessmentReportExportCommandInput,
  GetAssessmentReportExportCommandOutput,
} from "./commands/GetAssessmentReportExportCommand";
import type { GetChatMessagesCommandInput, GetChatMessagesCommandOutput } from "./commands/GetChatMessagesCommand";
import type { GetCommentCommandInput, GetCommentCommandOutput } from "./commands/GetCommentCommand";
import type { GetControlCommandInput, GetControlCommandOutput } from "./commands/GetControlCommand";
import type { GetControlGroupCommandInput, GetControlGroupCommandOutput } from "./commands/GetControlGroupCommand";
import type { GetControlStatusCommandInput, GetControlStatusCommandOutput } from "./commands/GetControlStatusCommand";
import type { GetEnvironmentCommandInput, GetEnvironmentCommandOutput } from "./commands/GetEnvironmentCommand";
import type { GetEvidenceCommandInput, GetEvidenceCommandOutput } from "./commands/GetEvidenceCommand";
import type {
  GetEvidenceContentCommandInput,
  GetEvidenceContentCommandOutput,
} from "./commands/GetEvidenceContentCommand";
import type { GetFrameworkCommandInput, GetFrameworkCommandOutput } from "./commands/GetFrameworkCommand";
import type { GetInvitationCommandInput, GetInvitationCommandOutput } from "./commands/GetInvitationCommand";
import type { GetPermissionSetCommandInput, GetPermissionSetCommandOutput } from "./commands/GetPermissionSetCommand";
import type { GetProjectCommandInput, GetProjectCommandOutput } from "./commands/GetProjectCommand";
import type {
  GetResourceActivitiesQueryResultsCommandInput,
  GetResourceActivitiesQueryResultsCommandOutput,
} from "./commands/GetResourceActivitiesQueryResultsCommand";
import type { GetTaskCommandInput, GetTaskCommandOutput } from "./commands/GetTaskCommand";
import type {
  ListAssessmentAnnotationsCommandInput,
  ListAssessmentAnnotationsCommandOutput,
} from "./commands/ListAssessmentAnnotationsCommand";
import type {
  ListAssessmentJournalRecordsCommandInput,
  ListAssessmentJournalRecordsCommandOutput,
} from "./commands/ListAssessmentJournalRecordsCommand";
import type {
  ListAssessmentOutcomesCommandInput,
  ListAssessmentOutcomesCommandOutput,
} from "./commands/ListAssessmentOutcomesCommand";
import type { ListAssessmentsCommandInput, ListAssessmentsCommandOutput } from "./commands/ListAssessmentsCommand";
import type { ListChatSessionsCommandInput, ListChatSessionsCommandOutput } from "./commands/ListChatSessionsCommand";
import type { ListCommentsCommandInput, ListCommentsCommandOutput } from "./commands/ListCommentsCommand";
import type {
  ListConnectionItemsCommandInput,
  ListConnectionItemsCommandOutput,
} from "./commands/ListConnectionItemsCommand";
import type {
  ListControlGroupsCommandInput,
  ListControlGroupsCommandOutput,
} from "./commands/ListControlGroupsCommand";
import type {
  ListControlResourcesCommandInput,
  ListControlResourcesCommandOutput,
} from "./commands/ListControlResourcesCommand";
import type { ListControlsCommandInput, ListControlsCommandOutput } from "./commands/ListControlsCommand";
import type {
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
} from "./commands/ListDiscoveredResourcesCommand";
import type {
  ListEnabledFrameworksCommandInput,
  ListEnabledFrameworksCommandOutput,
} from "./commands/ListEnabledFrameworksCommand";
import type {
  ListEnvironmentConnectionsCommandInput,
  ListEnvironmentConnectionsCommandOutput,
} from "./commands/ListEnvironmentConnectionsCommand";
import type { ListEnvironmentsCommandInput, ListEnvironmentsCommandOutput } from "./commands/ListEnvironmentsCommand";
import type {
  ListEvidenceAnnotationsCommandInput,
  ListEvidenceAnnotationsCommandOutput,
} from "./commands/ListEvidenceAnnotationsCommand";
import type { ListEvidenceCommandInput, ListEvidenceCommandOutput } from "./commands/ListEvidenceCommand";
import type { ListFrameworksCommandInput, ListFrameworksCommandOutput } from "./commands/ListFrameworksCommand";
import type {
  ListInboundInvitationsCommandInput,
  ListInboundInvitationsCommandOutput,
} from "./commands/ListInboundInvitationsCommand";
import type {
  ListOutboundInvitationsCommandInput,
  ListOutboundInvitationsCommandOutput,
} from "./commands/ListOutboundInvitationsCommand";
import type {
  ListPermissionSetAssignmentsCommandInput,
  ListPermissionSetAssignmentsCommandOutput,
} from "./commands/ListPermissionSetAssignmentsCommand";
import type {
  ListPermissionSetsCommandInput,
  ListPermissionSetsCommandOutput,
} from "./commands/ListPermissionSetsCommand";
import type { ListProjectsCommandInput, ListProjectsCommandOutput } from "./commands/ListProjectsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type { ListTaskHistoryCommandInput, ListTaskHistoryCommandOutput } from "./commands/ListTaskHistoryCommand";
import type { ListTasksCommandInput, ListTasksCommandOutput } from "./commands/ListTasksCommand";
import type { PublishFrameworkCommandInput, PublishFrameworkCommandOutput } from "./commands/PublishFrameworkCommand";
import type {
  PutControlStatusOverrideCommandInput,
  PutControlStatusOverrideCommandOutput,
} from "./commands/PutControlStatusOverrideCommand";
import type { PutEvidenceCommandInput, PutEvidenceCommandOutput } from "./commands/PutEvidenceCommand";
import type {
  RegisterOrganizationDelegatedAdminCommandInput,
  RegisterOrganizationDelegatedAdminCommandOutput,
} from "./commands/RegisterOrganizationDelegatedAdminCommand";
import type { RejectInvitationCommandInput, RejectInvitationCommandOutput } from "./commands/RejectInvitationCommand";
import type {
  RevokePermissionSetCommandInput,
  RevokePermissionSetCommandOutput,
} from "./commands/RevokePermissionSetCommand";
import type { StartAssessmentCommandInput, StartAssessmentCommandOutput } from "./commands/StartAssessmentCommand";
import type {
  StartAssessmentReportExportCommandInput,
  StartAssessmentReportExportCommandOutput,
} from "./commands/StartAssessmentReportExportCommand";
import type {
  StartResourceActivitiesQueryCommandInput,
  StartResourceActivitiesQueryCommandOutput,
} from "./commands/StartResourceActivitiesQueryCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type { UpdateCommentCommandInput, UpdateCommentCommandOutput } from "./commands/UpdateCommentCommand";
import type { UpdateControlCommandInput, UpdateControlCommandOutput } from "./commands/UpdateControlCommand";
import type {
  UpdateControlGroupCommandInput,
  UpdateControlGroupCommandOutput,
} from "./commands/UpdateControlGroupCommand";
import type {
  UpdateEnvironmentCommandInput,
  UpdateEnvironmentCommandOutput,
} from "./commands/UpdateEnvironmentCommand";
import type { UpdateEvidenceCommandInput, UpdateEvidenceCommandOutput } from "./commands/UpdateEvidenceCommand";
import type { UpdateFrameworkCommandInput, UpdateFrameworkCommandOutput } from "./commands/UpdateFrameworkCommand";
import type {
  UpdatePermissionSetCommandInput,
  UpdatePermissionSetCommandOutput,
} from "./commands/UpdatePermissionSetCommand";
import type { UpdateProjectCommandInput, UpdateProjectCommandOutput } from "./commands/UpdateProjectCommand";
import type { UpdateTaskCommandInput, UpdateTaskCommandOutput } from "./commands/UpdateTaskCommand";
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
  | AcceptInvitationCommandInput
  | AssignPermissionSetCommandInput
  | BatchGetCommentCommandInput
  | BatchGetControlCommandInput
  | BatchGetTaskCommandInput
  | ChatCommandInput
  | CreateCommentCommandInput
  | CreateControlCommandInput
  | CreateControlGroupCommandInput
  | CreateEnvironmentCommandInput
  | CreateEnvironmentConnectionCommandInput
  | CreateFrameworkCommandInput
  | CreateInvitationCommandInput
  | CreatePermissionSetCommandInput
  | CreateProjectCommandInput
  | DeleteCommentCommandInput
  | DeleteControlCommandInput
  | DeleteControlGroupCommandInput
  | DeleteEnvironmentCommandInput
  | DeleteEnvironmentConnectionCommandInput
  | DeleteEvidenceCommandInput
  | DeleteFrameworkCommandInput
  | DeleteInvitationCommandInput
  | DeletePermissionSetCommandInput
  | DeleteProjectCommandInput
  | DeregisterOrganizationDelegatedAdminCommandInput
  | DisableFrameworkCommandInput
  | EnableFrameworkCommandInput
  | GetAnnotationCommandInput
  | GetAssessmentCommandInput
  | GetAssessmentReportContentCommandInput
  | GetAssessmentReportExportCommandInput
  | GetChatMessagesCommandInput
  | GetCommentCommandInput
  | GetControlCommandInput
  | GetControlGroupCommandInput
  | GetControlStatusCommandInput
  | GetEnvironmentCommandInput
  | GetEvidenceCommandInput
  | GetEvidenceContentCommandInput
  | GetFrameworkCommandInput
  | GetInvitationCommandInput
  | GetPermissionSetCommandInput
  | GetProjectCommandInput
  | GetResourceActivitiesQueryResultsCommandInput
  | GetTaskCommandInput
  | ListAssessmentAnnotationsCommandInput
  | ListAssessmentJournalRecordsCommandInput
  | ListAssessmentOutcomesCommandInput
  | ListAssessmentsCommandInput
  | ListChatSessionsCommandInput
  | ListCommentsCommandInput
  | ListConnectionItemsCommandInput
  | ListControlGroupsCommandInput
  | ListControlResourcesCommandInput
  | ListControlsCommandInput
  | ListDiscoveredResourcesCommandInput
  | ListEnabledFrameworksCommandInput
  | ListEnvironmentConnectionsCommandInput
  | ListEnvironmentsCommandInput
  | ListEvidenceAnnotationsCommandInput
  | ListEvidenceCommandInput
  | ListFrameworksCommandInput
  | ListInboundInvitationsCommandInput
  | ListOutboundInvitationsCommandInput
  | ListPermissionSetAssignmentsCommandInput
  | ListPermissionSetsCommandInput
  | ListProjectsCommandInput
  | ListTagsForResourceCommandInput
  | ListTaskHistoryCommandInput
  | ListTasksCommandInput
  | PublishFrameworkCommandInput
  | PutControlStatusOverrideCommandInput
  | PutEvidenceCommandInput
  | RegisterOrganizationDelegatedAdminCommandInput
  | RejectInvitationCommandInput
  | RevokePermissionSetCommandInput
  | StartAssessmentCommandInput
  | StartAssessmentReportExportCommandInput
  | StartResourceActivitiesQueryCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateCommentCommandInput
  | UpdateControlCommandInput
  | UpdateControlGroupCommandInput
  | UpdateEnvironmentCommandInput
  | UpdateEvidenceCommandInput
  | UpdateFrameworkCommandInput
  | UpdatePermissionSetCommandInput
  | UpdateProjectCommandInput
  | UpdateTaskCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptInvitationCommandOutput
  | AssignPermissionSetCommandOutput
  | BatchGetCommentCommandOutput
  | BatchGetControlCommandOutput
  | BatchGetTaskCommandOutput
  | ChatCommandOutput
  | CreateCommentCommandOutput
  | CreateControlCommandOutput
  | CreateControlGroupCommandOutput
  | CreateEnvironmentCommandOutput
  | CreateEnvironmentConnectionCommandOutput
  | CreateFrameworkCommandOutput
  | CreateInvitationCommandOutput
  | CreatePermissionSetCommandOutput
  | CreateProjectCommandOutput
  | DeleteCommentCommandOutput
  | DeleteControlCommandOutput
  | DeleteControlGroupCommandOutput
  | DeleteEnvironmentCommandOutput
  | DeleteEnvironmentConnectionCommandOutput
  | DeleteEvidenceCommandOutput
  | DeleteFrameworkCommandOutput
  | DeleteInvitationCommandOutput
  | DeletePermissionSetCommandOutput
  | DeleteProjectCommandOutput
  | DeregisterOrganizationDelegatedAdminCommandOutput
  | DisableFrameworkCommandOutput
  | EnableFrameworkCommandOutput
  | GetAnnotationCommandOutput
  | GetAssessmentCommandOutput
  | GetAssessmentReportContentCommandOutput
  | GetAssessmentReportExportCommandOutput
  | GetChatMessagesCommandOutput
  | GetCommentCommandOutput
  | GetControlCommandOutput
  | GetControlGroupCommandOutput
  | GetControlStatusCommandOutput
  | GetEnvironmentCommandOutput
  | GetEvidenceCommandOutput
  | GetEvidenceContentCommandOutput
  | GetFrameworkCommandOutput
  | GetInvitationCommandOutput
  | GetPermissionSetCommandOutput
  | GetProjectCommandOutput
  | GetResourceActivitiesQueryResultsCommandOutput
  | GetTaskCommandOutput
  | ListAssessmentAnnotationsCommandOutput
  | ListAssessmentJournalRecordsCommandOutput
  | ListAssessmentOutcomesCommandOutput
  | ListAssessmentsCommandOutput
  | ListChatSessionsCommandOutput
  | ListCommentsCommandOutput
  | ListConnectionItemsCommandOutput
  | ListControlGroupsCommandOutput
  | ListControlResourcesCommandOutput
  | ListControlsCommandOutput
  | ListDiscoveredResourcesCommandOutput
  | ListEnabledFrameworksCommandOutput
  | ListEnvironmentConnectionsCommandOutput
  | ListEnvironmentsCommandOutput
  | ListEvidenceAnnotationsCommandOutput
  | ListEvidenceCommandOutput
  | ListFrameworksCommandOutput
  | ListInboundInvitationsCommandOutput
  | ListOutboundInvitationsCommandOutput
  | ListPermissionSetAssignmentsCommandOutput
  | ListPermissionSetsCommandOutput
  | ListProjectsCommandOutput
  | ListTagsForResourceCommandOutput
  | ListTaskHistoryCommandOutput
  | ListTasksCommandOutput
  | PublishFrameworkCommandOutput
  | PutControlStatusOverrideCommandOutput
  | PutEvidenceCommandOutput
  | RegisterOrganizationDelegatedAdminCommandOutput
  | RejectInvitationCommandOutput
  | RevokePermissionSetCommandOutput
  | StartAssessmentCommandOutput
  | StartAssessmentReportExportCommandOutput
  | StartResourceActivitiesQueryCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateCommentCommandOutput
  | UpdateControlCommandOutput
  | UpdateControlGroupCommandOutput
  | UpdateEnvironmentCommandOutput
  | UpdateEvidenceCommandOutput
  | UpdateFrameworkCommandOutput
  | UpdatePermissionSetCommandOutput
  | UpdateProjectCommandOutput
  | UpdateTaskCommandOutput;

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
export type AssuranceClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of AssuranceClient class constructor that set the region, credentials and other options.
 */
export interface AssuranceClientConfig extends AssuranceClientConfigType {}

/**
 * @public
 */
export type AssuranceClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of AssuranceClient class. This is resolved and normalized from the
 *  {@link AssuranceClientConfig | constructor configuration interface}.
 */
export interface AssuranceClientResolvedConfig extends AssuranceClientResolvedConfigType {}

/**
 * AWS Assurance is a compliance service that helps you achieve and maintain compliance with security and governance frameworks by
 * discovering in-scope resources, running assessments against framework controls, capturing evidence, and tracking remediation tasks.
 *
 * @public
 */
export class AssuranceClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  AssuranceClientResolvedConfig
> {
  /**
   * The resolved configuration of AssuranceClient class. This is resolved and normalized from the
   * {@link AssuranceClientConfig | constructor configuration interface}.
   */
  readonly config: AssuranceClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<AssuranceClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultAssuranceHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: AssuranceClientResolvedConfig) =>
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
