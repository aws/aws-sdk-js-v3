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
  defaultContinuumHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AssociateCollectorCommandInput,
  AssociateCollectorCommandOutput,
} from "./commands/AssociateCollectorCommand";
import type {
  BatchDeletePentestsCommandInput,
  BatchDeletePentestsCommandOutput,
} from "./commands/BatchDeletePentestsCommand";
import type {
  BatchGetPentestFindingsCommandInput,
  BatchGetPentestFindingsCommandOutput,
} from "./commands/BatchGetPentestFindingsCommand";
import type {
  BatchGetPentestJobsCommandInput,
  BatchGetPentestJobsCommandOutput,
} from "./commands/BatchGetPentestJobsCommand";
import type {
  BatchGetPentestJobTasksCommandInput,
  BatchGetPentestJobTasksCommandOutput,
} from "./commands/BatchGetPentestJobTasksCommand";
import type { BatchGetPentestsCommandInput, BatchGetPentestsCommandOutput } from "./commands/BatchGetPentestsCommand";
import type {
  BatchGetPentestThreatModelRunsCommandInput,
  BatchGetPentestThreatModelRunsCommandOutput,
} from "./commands/BatchGetPentestThreatModelRunsCommand";
import type {
  BatchGetPentestThreatsCommandInput,
  BatchGetPentestThreatsCommandOutput,
} from "./commands/BatchGetPentestThreatsCommand";
import type {
  BatchGetTargetDomainsCommandInput,
  BatchGetTargetDomainsCommandOutput,
} from "./commands/BatchGetTargetDomainsCommand";
import type {
  CreateCodeFindingCommandInput,
  CreateCodeFindingCommandOutput,
} from "./commands/CreateCodeFindingCommand";
import type { CreateCodeScanCommandInput, CreateCodeScanCommandOutput } from "./commands/CreateCodeScanCommand";
import type { CreateCollectorCommandInput, CreateCollectorCommandOutput } from "./commands/CreateCollectorCommand";
import type {
  CreateEnvironmentCommandInput,
  CreateEnvironmentCommandOutput,
} from "./commands/CreateEnvironmentCommand";
import type {
  CreateIntegrationCommandInput,
  CreateIntegrationCommandOutput,
} from "./commands/CreateIntegrationCommand";
import type {
  CreatePackageDecisionCommandInput,
  CreatePackageDecisionCommandOutput,
} from "./commands/CreatePackageDecisionCommand";
import type { CreatePentestCommandInput, CreatePentestCommandOutput } from "./commands/CreatePentestCommand";
import type {
  CreateSupplyChainPolicyCommandInput,
  CreateSupplyChainPolicyCommandOutput,
} from "./commands/CreateSupplyChainPolicyCommand";
import type {
  CreateSupplyChainPolicyExceptionCommandInput,
  CreateSupplyChainPolicyExceptionCommandOutput,
} from "./commands/CreateSupplyChainPolicyExceptionCommand";
import type {
  CreateTargetDomainCommandInput,
  CreateTargetDomainCommandOutput,
} from "./commands/CreateTargetDomainCommand";
import type { DeleteCollectorCommandInput, DeleteCollectorCommandOutput } from "./commands/DeleteCollectorCommand";
import type {
  DeleteEnvironmentCommandInput,
  DeleteEnvironmentCommandOutput,
} from "./commands/DeleteEnvironmentCommand";
import type {
  DeleteIntegrationCommandInput,
  DeleteIntegrationCommandOutput,
} from "./commands/DeleteIntegrationCommand";
import type {
  DeleteSupplyChainPolicyCommandInput,
  DeleteSupplyChainPolicyCommandOutput,
} from "./commands/DeleteSupplyChainPolicyCommand";
import type {
  DeleteSupplyChainPolicyExceptionCommandInput,
  DeleteSupplyChainPolicyExceptionCommandOutput,
} from "./commands/DeleteSupplyChainPolicyExceptionCommand";
import type {
  DeleteTargetDomainCommandInput,
  DeleteTargetDomainCommandOutput,
} from "./commands/DeleteTargetDomainCommand";
import type {
  DisassociateCollectorCommandInput,
  DisassociateCollectorCommandOutput,
} from "./commands/DisassociateCollectorCommand";
import type { GetCodeFindingCommandInput, GetCodeFindingCommandOutput } from "./commands/GetCodeFindingCommand";
import type {
  GetCodeIssueArtifactCommandInput,
  GetCodeIssueArtifactCommandOutput,
} from "./commands/GetCodeIssueArtifactCommand";
import type { GetCodeIssueCommandInput, GetCodeIssueCommandOutput } from "./commands/GetCodeIssueCommand";
import type { GetCodeScanCommandInput, GetCodeScanCommandOutput } from "./commands/GetCodeScanCommand";
import type { GetCollectorCommandInput, GetCollectorCommandOutput } from "./commands/GetCollectorCommand";
import type {
  GetCollectorDataAccessAuthorizationCommandInput,
  GetCollectorDataAccessAuthorizationCommandOutput,
} from "./commands/GetCollectorDataAccessAuthorizationCommand";
import type { GetEnvironmentCommandInput, GetEnvironmentCommandOutput } from "./commands/GetEnvironmentCommand";
import type { GetIntegrationCommandInput, GetIntegrationCommandOutput } from "./commands/GetIntegrationCommand";
import type {
  GetPackageDecisionCommandInput,
  GetPackageDecisionCommandOutput,
} from "./commands/GetPackageDecisionCommand";
import type {
  GetResourcePolicyCommandInput,
  GetResourcePolicyCommandOutput,
} from "./commands/GetResourcePolicyCommand";
import type {
  GetSupplyChainManagedPolicyCommandInput,
  GetSupplyChainManagedPolicyCommandOutput,
} from "./commands/GetSupplyChainManagedPolicyCommand";
import type {
  GetSupplyChainPolicyCommandInput,
  GetSupplyChainPolicyCommandOutput,
} from "./commands/GetSupplyChainPolicyCommand";
import type {
  GetSupplyChainPolicyExceptionCommandInput,
  GetSupplyChainPolicyExceptionCommandOutput,
} from "./commands/GetSupplyChainPolicyExceptionCommand";
import type { GetVulnerabilityCommandInput, GetVulnerabilityCommandOutput } from "./commands/GetVulnerabilityCommand";
import type {
  ListAssociatedCollectorsCommandInput,
  ListAssociatedCollectorsCommandOutput,
} from "./commands/ListAssociatedCollectorsCommand";
import type {
  ListAssociatedEnvironmentsCommandInput,
  ListAssociatedEnvironmentsCommandOutput,
} from "./commands/ListAssociatedEnvironmentsCommand";
import type { ListCodeFindingsCommandInput, ListCodeFindingsCommandOutput } from "./commands/ListCodeFindingsCommand";
import type {
  ListCodeIssueArtifactsCommandInput,
  ListCodeIssueArtifactsCommandOutput,
} from "./commands/ListCodeIssueArtifactsCommand";
import type { ListCodeIssuesCommandInput, ListCodeIssuesCommandOutput } from "./commands/ListCodeIssuesCommand";
import type { ListCodeScansCommandInput, ListCodeScansCommandOutput } from "./commands/ListCodeScansCommand";
import type { ListCollectorsCommandInput, ListCollectorsCommandOutput } from "./commands/ListCollectorsCommand";
import type {
  ListDecisionEvidenceCommandInput,
  ListDecisionEvidenceCommandOutput,
} from "./commands/ListDecisionEvidenceCommand";
import type { ListEnvironmentsCommandInput, ListEnvironmentsCommandOutput } from "./commands/ListEnvironmentsCommand";
import type { ListIntegrationsCommandInput, ListIntegrationsCommandOutput } from "./commands/ListIntegrationsCommand";
import type {
  ListPackageDecisionsCommandInput,
  ListPackageDecisionsCommandOutput,
} from "./commands/ListPackageDecisionsCommand";
import type {
  ListPentestActorMessagesCommandInput,
  ListPentestActorMessagesCommandOutput,
} from "./commands/ListPentestActorMessagesCommand";
import type {
  ListPentestDiscoveredEndpointsCommandInput,
  ListPentestDiscoveredEndpointsCommandOutput,
} from "./commands/ListPentestDiscoveredEndpointsCommand";
import type {
  ListPentestFindingsCommandInput,
  ListPentestFindingsCommandOutput,
} from "./commands/ListPentestFindingsCommand";
import type {
  ListPentestIntegratedResourcesCommandInput,
  ListPentestIntegratedResourcesCommandOutput,
} from "./commands/ListPentestIntegratedResourcesCommand";
import type { ListPentestJobsCommandInput, ListPentestJobsCommandOutput } from "./commands/ListPentestJobsCommand";
import type {
  ListPentestJobTasksCommandInput,
  ListPentestJobTasksCommandOutput,
} from "./commands/ListPentestJobTasksCommand";
import type { ListPentestsCommandInput, ListPentestsCommandOutput } from "./commands/ListPentestsCommand";
import type {
  ListPentestThreatModelRunsCommandInput,
  ListPentestThreatModelRunsCommandOutput,
} from "./commands/ListPentestThreatModelRunsCommand";
import type {
  ListPentestThreatsCommandInput,
  ListPentestThreatsCommandOutput,
} from "./commands/ListPentestThreatsCommand";
import type {
  ListSupplyChainPoliciesCommandInput,
  ListSupplyChainPoliciesCommandOutput,
} from "./commands/ListSupplyChainPoliciesCommand";
import type {
  ListSupplyChainPolicyExceptionsCommandInput,
  ListSupplyChainPolicyExceptionsCommandOutput,
} from "./commands/ListSupplyChainPolicyExceptionsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  ListTargetDomainsCommandInput,
  ListTargetDomainsCommandOutput,
} from "./commands/ListTargetDomainsCommand";
import type {
  PutResourcePolicyCommandInput,
  PutResourcePolicyCommandOutput,
} from "./commands/PutResourcePolicyCommand";
import type {
  StartIntegrationAuthorizationCommandInput,
  StartIntegrationAuthorizationCommandOutput,
} from "./commands/StartIntegrationAuthorizationCommand";
import type {
  StartPentestCodeRemediationCommandInput,
  StartPentestCodeRemediationCommandOutput,
} from "./commands/StartPentestCodeRemediationCommand";
import type { StartPentestJobCommandInput, StartPentestJobCommandOutput } from "./commands/StartPentestJobCommand";
import type {
  StartPentestThreatModelRunCommandInput,
  StartPentestThreatModelRunCommandOutput,
} from "./commands/StartPentestThreatModelRunCommand";
import type { StopPentestJobCommandInput, StopPentestJobCommandOutput } from "./commands/StopPentestJobCommand";
import type {
  StopPentestThreatModelRunCommandInput,
  StopPentestThreatModelRunCommandOutput,
} from "./commands/StopPentestThreatModelRunCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type { UpdateCollectorCommandInput, UpdateCollectorCommandOutput } from "./commands/UpdateCollectorCommand";
import type {
  UpdateEnvironmentCommandInput,
  UpdateEnvironmentCommandOutput,
} from "./commands/UpdateEnvironmentCommand";
import type {
  UpdateIntegrationCommandInput,
  UpdateIntegrationCommandOutput,
} from "./commands/UpdateIntegrationCommand";
import type { UpdatePentestCommandInput, UpdatePentestCommandOutput } from "./commands/UpdatePentestCommand";
import type {
  UpdatePentestFindingCommandInput,
  UpdatePentestFindingCommandOutput,
} from "./commands/UpdatePentestFindingCommand";
import type {
  UpdatePentestIntegratedResourcesCommandInput,
  UpdatePentestIntegratedResourcesCommandOutput,
} from "./commands/UpdatePentestIntegratedResourcesCommand";
import type {
  UpdateSupplyChainPolicyCommandInput,
  UpdateSupplyChainPolicyCommandOutput,
} from "./commands/UpdateSupplyChainPolicyCommand";
import type {
  UpdateSupplyChainPolicyExceptionCommandInput,
  UpdateSupplyChainPolicyExceptionCommandOutput,
} from "./commands/UpdateSupplyChainPolicyExceptionCommand";
import type {
  UpdateTargetDomainCommandInput,
  UpdateTargetDomainCommandOutput,
} from "./commands/UpdateTargetDomainCommand";
import type {
  VerifyTargetDomainCommandInput,
  VerifyTargetDomainCommandOutput,
} from "./commands/VerifyTargetDomainCommand";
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
  | AssociateCollectorCommandInput
  | BatchDeletePentestsCommandInput
  | BatchGetPentestFindingsCommandInput
  | BatchGetPentestJobTasksCommandInput
  | BatchGetPentestJobsCommandInput
  | BatchGetPentestThreatModelRunsCommandInput
  | BatchGetPentestThreatsCommandInput
  | BatchGetPentestsCommandInput
  | BatchGetTargetDomainsCommandInput
  | CreateCodeFindingCommandInput
  | CreateCodeScanCommandInput
  | CreateCollectorCommandInput
  | CreateEnvironmentCommandInput
  | CreateIntegrationCommandInput
  | CreatePackageDecisionCommandInput
  | CreatePentestCommandInput
  | CreateSupplyChainPolicyCommandInput
  | CreateSupplyChainPolicyExceptionCommandInput
  | CreateTargetDomainCommandInput
  | DeleteCollectorCommandInput
  | DeleteEnvironmentCommandInput
  | DeleteIntegrationCommandInput
  | DeleteSupplyChainPolicyCommandInput
  | DeleteSupplyChainPolicyExceptionCommandInput
  | DeleteTargetDomainCommandInput
  | DisassociateCollectorCommandInput
  | GetCodeFindingCommandInput
  | GetCodeIssueArtifactCommandInput
  | GetCodeIssueCommandInput
  | GetCodeScanCommandInput
  | GetCollectorCommandInput
  | GetCollectorDataAccessAuthorizationCommandInput
  | GetEnvironmentCommandInput
  | GetIntegrationCommandInput
  | GetPackageDecisionCommandInput
  | GetResourcePolicyCommandInput
  | GetSupplyChainManagedPolicyCommandInput
  | GetSupplyChainPolicyCommandInput
  | GetSupplyChainPolicyExceptionCommandInput
  | GetVulnerabilityCommandInput
  | ListAssociatedCollectorsCommandInput
  | ListAssociatedEnvironmentsCommandInput
  | ListCodeFindingsCommandInput
  | ListCodeIssueArtifactsCommandInput
  | ListCodeIssuesCommandInput
  | ListCodeScansCommandInput
  | ListCollectorsCommandInput
  | ListDecisionEvidenceCommandInput
  | ListEnvironmentsCommandInput
  | ListIntegrationsCommandInput
  | ListPackageDecisionsCommandInput
  | ListPentestActorMessagesCommandInput
  | ListPentestDiscoveredEndpointsCommandInput
  | ListPentestFindingsCommandInput
  | ListPentestIntegratedResourcesCommandInput
  | ListPentestJobTasksCommandInput
  | ListPentestJobsCommandInput
  | ListPentestThreatModelRunsCommandInput
  | ListPentestThreatsCommandInput
  | ListPentestsCommandInput
  | ListSupplyChainPoliciesCommandInput
  | ListSupplyChainPolicyExceptionsCommandInput
  | ListTagsForResourceCommandInput
  | ListTargetDomainsCommandInput
  | PutResourcePolicyCommandInput
  | StartIntegrationAuthorizationCommandInput
  | StartPentestCodeRemediationCommandInput
  | StartPentestJobCommandInput
  | StartPentestThreatModelRunCommandInput
  | StopPentestJobCommandInput
  | StopPentestThreatModelRunCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateCollectorCommandInput
  | UpdateEnvironmentCommandInput
  | UpdateIntegrationCommandInput
  | UpdatePentestCommandInput
  | UpdatePentestFindingCommandInput
  | UpdatePentestIntegratedResourcesCommandInput
  | UpdateSupplyChainPolicyCommandInput
  | UpdateSupplyChainPolicyExceptionCommandInput
  | UpdateTargetDomainCommandInput
  | VerifyTargetDomainCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AssociateCollectorCommandOutput
  | BatchDeletePentestsCommandOutput
  | BatchGetPentestFindingsCommandOutput
  | BatchGetPentestJobTasksCommandOutput
  | BatchGetPentestJobsCommandOutput
  | BatchGetPentestThreatModelRunsCommandOutput
  | BatchGetPentestThreatsCommandOutput
  | BatchGetPentestsCommandOutput
  | BatchGetTargetDomainsCommandOutput
  | CreateCodeFindingCommandOutput
  | CreateCodeScanCommandOutput
  | CreateCollectorCommandOutput
  | CreateEnvironmentCommandOutput
  | CreateIntegrationCommandOutput
  | CreatePackageDecisionCommandOutput
  | CreatePentestCommandOutput
  | CreateSupplyChainPolicyCommandOutput
  | CreateSupplyChainPolicyExceptionCommandOutput
  | CreateTargetDomainCommandOutput
  | DeleteCollectorCommandOutput
  | DeleteEnvironmentCommandOutput
  | DeleteIntegrationCommandOutput
  | DeleteSupplyChainPolicyCommandOutput
  | DeleteSupplyChainPolicyExceptionCommandOutput
  | DeleteTargetDomainCommandOutput
  | DisassociateCollectorCommandOutput
  | GetCodeFindingCommandOutput
  | GetCodeIssueArtifactCommandOutput
  | GetCodeIssueCommandOutput
  | GetCodeScanCommandOutput
  | GetCollectorCommandOutput
  | GetCollectorDataAccessAuthorizationCommandOutput
  | GetEnvironmentCommandOutput
  | GetIntegrationCommandOutput
  | GetPackageDecisionCommandOutput
  | GetResourcePolicyCommandOutput
  | GetSupplyChainManagedPolicyCommandOutput
  | GetSupplyChainPolicyCommandOutput
  | GetSupplyChainPolicyExceptionCommandOutput
  | GetVulnerabilityCommandOutput
  | ListAssociatedCollectorsCommandOutput
  | ListAssociatedEnvironmentsCommandOutput
  | ListCodeFindingsCommandOutput
  | ListCodeIssueArtifactsCommandOutput
  | ListCodeIssuesCommandOutput
  | ListCodeScansCommandOutput
  | ListCollectorsCommandOutput
  | ListDecisionEvidenceCommandOutput
  | ListEnvironmentsCommandOutput
  | ListIntegrationsCommandOutput
  | ListPackageDecisionsCommandOutput
  | ListPentestActorMessagesCommandOutput
  | ListPentestDiscoveredEndpointsCommandOutput
  | ListPentestFindingsCommandOutput
  | ListPentestIntegratedResourcesCommandOutput
  | ListPentestJobTasksCommandOutput
  | ListPentestJobsCommandOutput
  | ListPentestThreatModelRunsCommandOutput
  | ListPentestThreatsCommandOutput
  | ListPentestsCommandOutput
  | ListSupplyChainPoliciesCommandOutput
  | ListSupplyChainPolicyExceptionsCommandOutput
  | ListTagsForResourceCommandOutput
  | ListTargetDomainsCommandOutput
  | PutResourcePolicyCommandOutput
  | StartIntegrationAuthorizationCommandOutput
  | StartPentestCodeRemediationCommandOutput
  | StartPentestJobCommandOutput
  | StartPentestThreatModelRunCommandOutput
  | StopPentestJobCommandOutput
  | StopPentestThreatModelRunCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateCollectorCommandOutput
  | UpdateEnvironmentCommandOutput
  | UpdateIntegrationCommandOutput
  | UpdatePentestCommandOutput
  | UpdatePentestFindingCommandOutput
  | UpdatePentestIntegratedResourcesCommandOutput
  | UpdateSupplyChainPolicyCommandOutput
  | UpdateSupplyChainPolicyExceptionCommandOutput
  | UpdateTargetDomainCommandOutput
  | VerifyTargetDomainCommandOutput;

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
export type ContinuumClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of ContinuumClient class constructor that set the region, credentials and other options.
 */
export interface ContinuumClientConfig extends ContinuumClientConfigType {}

/**
 * @public
 */
export type ContinuumClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of ContinuumClient class. This is resolved and normalized from the {@link ContinuumClientConfig | constructor configuration interface}.
 */
export interface ContinuumClientResolvedConfig extends ContinuumClientResolvedConfigType {}

/**
 * <p>AWS Continuum finds, validates, prioritizes, and remediates code vulnerabilities across the source repositories and AWS resources in your environments. Continuum ingests security findings, confirms which ones are genuinely exploitable, ranks them by risk, and produces patches you can review and apply.</p> <p>An <i>environment</i> is the unit of analysis in AWS Continuum. It brings together the code sources you select from your integrations, an operating policy that governs scanning and patch creation, and the state of the work Continuum performs. An <i>integration</i> connects an environment to an external source provider, such as GitHub or Amazon S3. A <i>collector</i> registers AWS Config in your account and forwards infrastructure state to the environments it is associated with.</p> <p>As Continuum processes an environment, it records <i>scans</i>, <i>findings</i>, and <i>issues</i>. A scan builds the selected source and analyzes it. A finding is a single reported vulnerability, which Continuum validates for exploitability. A confirmed finding is promoted into an issue, a remediation work item that carries severity, validation evidence, and the patches Continuum produces to resolve it.</p> <p>This API reference describes the operations and data types for AWS Continuum.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/continuum/latest/userguide/what-is-continuum.html">AWS Continuum User Guide</a>. For information about service quotas, see <a href="https://docs.aws.amazon.com/continuum/latest/userguide/quotas.html">Quotas</a>.</p>
 * @public
 */
export class ContinuumClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  ContinuumClientResolvedConfig
> {
  /**
   * The resolved configuration of ContinuumClient class. This is resolved and normalized from the {@link ContinuumClientConfig | constructor configuration interface}.
   */
  readonly config: ContinuumClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<ContinuumClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultContinuumHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: ContinuumClientResolvedConfig) =>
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
