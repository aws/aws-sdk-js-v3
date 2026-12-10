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
  defaultOpenSearchHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptInboundConnectionCommandInput,
  AcceptInboundConnectionCommandOutput,
} from "./commands/AcceptInboundConnectionCommand";
import type { AddDataSourceCommandInput, AddDataSourceCommandOutput } from "./commands/AddDataSourceCommand";
import type {
  AddDirectQueryDataSourceCommandInput,
  AddDirectQueryDataSourceCommandOutput,
} from "./commands/AddDirectQueryDataSourceCommand";
import type {
  AddReplicationPeerCommandInput,
  AddReplicationPeerCommandOutput,
} from "./commands/AddReplicationPeerCommand";
import type { AddTagsCommandInput, AddTagsCommandOutput } from "./commands/AddTagsCommand";
import type { AssociatePackageCommandInput, AssociatePackageCommandOutput } from "./commands/AssociatePackageCommand";
import type {
  AssociatePackagesCommandInput,
  AssociatePackagesCommandOutput,
} from "./commands/AssociatePackagesCommand";
import type { AttachDataSourceCommandInput, AttachDataSourceCommandOutput } from "./commands/AttachDataSourceCommand";
import type {
  AuthorizeVpcEndpointAccessCommandInput,
  AuthorizeVpcEndpointAccessCommandOutput,
} from "./commands/AuthorizeVpcEndpointAccessCommand";
import type {
  CancelDomainConfigChangeCommandInput,
  CancelDomainConfigChangeCommandOutput,
} from "./commands/CancelDomainConfigChangeCommand";
import type {
  CancelIngestionJobCommandInput,
  CancelIngestionJobCommandOutput,
} from "./commands/CancelIngestionJobCommand";
import type {
  CancelServiceSoftwareUpdateCommandInput,
  CancelServiceSoftwareUpdateCommandOutput,
} from "./commands/CancelServiceSoftwareUpdateCommand";
import type {
  CompareDomainConfigurationCommandInput,
  CompareDomainConfigurationCommandOutput,
} from "./commands/CompareDomainConfigurationCommand";
import type {
  CreateApplicationCommandInput,
  CreateApplicationCommandOutput,
} from "./commands/CreateApplicationCommand";
import type { CreateDomainCommandInput, CreateDomainCommandOutput } from "./commands/CreateDomainCommand";
import type { CreateIndexCommandInput, CreateIndexCommandOutput } from "./commands/CreateIndexCommand";
import type {
  CreateIngestionJobCommandInput,
  CreateIngestionJobCommandOutput,
} from "./commands/CreateIngestionJobCommand";
import type {
  CreateIngestionStreamCommandInput,
  CreateIngestionStreamCommandOutput,
} from "./commands/CreateIngestionStreamCommand";
import type {
  CreateOutboundConnectionCommandInput,
  CreateOutboundConnectionCommandOutput,
} from "./commands/CreateOutboundConnectionCommand";
import type { CreatePackageCommandInput, CreatePackageCommandOutput } from "./commands/CreatePackageCommand";
import type {
  CreateVpcEndpointCommandInput,
  CreateVpcEndpointCommandOutput,
} from "./commands/CreateVpcEndpointCommand";
import type {
  DeleteApplicationCommandInput,
  DeleteApplicationCommandOutput,
} from "./commands/DeleteApplicationCommand";
import type { DeleteDataSourceCommandInput, DeleteDataSourceCommandOutput } from "./commands/DeleteDataSourceCommand";
import type {
  DeleteDirectQueryDataSourceCommandInput,
  DeleteDirectQueryDataSourceCommandOutput,
} from "./commands/DeleteDirectQueryDataSourceCommand";
import type { DeleteDomainCommandInput, DeleteDomainCommandOutput } from "./commands/DeleteDomainCommand";
import type {
  DeleteInboundConnectionCommandInput,
  DeleteInboundConnectionCommandOutput,
} from "./commands/DeleteInboundConnectionCommand";
import type { DeleteIndexCommandInput, DeleteIndexCommandOutput } from "./commands/DeleteIndexCommand";
import type {
  DeleteIngestionStreamCommandInput,
  DeleteIngestionStreamCommandOutput,
} from "./commands/DeleteIngestionStreamCommand";
import type {
  DeleteOutboundConnectionCommandInput,
  DeleteOutboundConnectionCommandOutput,
} from "./commands/DeleteOutboundConnectionCommand";
import type { DeletePackageCommandInput, DeletePackageCommandOutput } from "./commands/DeletePackageCommand";
import type {
  DeleteVpcEndpointCommandInput,
  DeleteVpcEndpointCommandOutput,
} from "./commands/DeleteVpcEndpointCommand";
import type {
  DeregisterCapabilityCommandInput,
  DeregisterCapabilityCommandOutput,
} from "./commands/DeregisterCapabilityCommand";
import type {
  DescribeDataSourceAttachmentCommandInput,
  DescribeDataSourceAttachmentCommandOutput,
} from "./commands/DescribeDataSourceAttachmentCommand";
import type {
  DescribeDomainAutoTunesCommandInput,
  DescribeDomainAutoTunesCommandOutput,
} from "./commands/DescribeDomainAutoTunesCommand";
import type {
  DescribeDomainChangeProgressCommandInput,
  DescribeDomainChangeProgressCommandOutput,
} from "./commands/DescribeDomainChangeProgressCommand";
import type { DescribeDomainCommandInput, DescribeDomainCommandOutput } from "./commands/DescribeDomainCommand";
import type {
  DescribeDomainConfigCommandInput,
  DescribeDomainConfigCommandOutput,
} from "./commands/DescribeDomainConfigCommand";
import type {
  DescribeDomainHealthCommandInput,
  DescribeDomainHealthCommandOutput,
} from "./commands/DescribeDomainHealthCommand";
import type {
  DescribeDomainNodesCommandInput,
  DescribeDomainNodesCommandOutput,
} from "./commands/DescribeDomainNodesCommand";
import type {
  DescribeDomainReplicationCommandInput,
  DescribeDomainReplicationCommandOutput,
} from "./commands/DescribeDomainReplicationCommand";
import type { DescribeDomainsCommandInput, DescribeDomainsCommandOutput } from "./commands/DescribeDomainsCommand";
import type {
  DescribeDryRunProgressCommandInput,
  DescribeDryRunProgressCommandOutput,
} from "./commands/DescribeDryRunProgressCommand";
import type {
  DescribeInboundConnectionsCommandInput,
  DescribeInboundConnectionsCommandOutput,
} from "./commands/DescribeInboundConnectionsCommand";
import type {
  DescribeInsightDetailsCommandInput,
  DescribeInsightDetailsCommandOutput,
} from "./commands/DescribeInsightDetailsCommand";
import type {
  DescribeInstanceTypeLimitsCommandInput,
  DescribeInstanceTypeLimitsCommandOutput,
} from "./commands/DescribeInstanceTypeLimitsCommand";
import type {
  DescribeOutboundConnectionsCommandInput,
  DescribeOutboundConnectionsCommandOutput,
} from "./commands/DescribeOutboundConnectionsCommand";
import type { DescribePackagesCommandInput, DescribePackagesCommandOutput } from "./commands/DescribePackagesCommand";
import type {
  DescribeReservedInstanceOfferingsCommandInput,
  DescribeReservedInstanceOfferingsCommandOutput,
} from "./commands/DescribeReservedInstanceOfferingsCommand";
import type {
  DescribeReservedInstancesCommandInput,
  DescribeReservedInstancesCommandOutput,
} from "./commands/DescribeReservedInstancesCommand";
import type {
  DescribeVpcEndpointsCommandInput,
  DescribeVpcEndpointsCommandOutput,
} from "./commands/DescribeVpcEndpointsCommand";
import type { DetachDataSourceCommandInput, DetachDataSourceCommandOutput } from "./commands/DetachDataSourceCommand";
import type {
  DissociatePackageCommandInput,
  DissociatePackageCommandOutput,
} from "./commands/DissociatePackageCommand";
import type {
  DissociatePackagesCommandInput,
  DissociatePackagesCommandOutput,
} from "./commands/DissociatePackagesCommand";
import type {
  FailoverReplicationCommandInput,
  FailoverReplicationCommandOutput,
} from "./commands/FailoverReplicationCommand";
import type { GetApplicationCommandInput, GetApplicationCommandOutput } from "./commands/GetApplicationCommand";
import type { GetCapabilityCommandInput, GetCapabilityCommandOutput } from "./commands/GetCapabilityCommand";
import type {
  GetCompatibleVersionsCommandInput,
  GetCompatibleVersionsCommandOutput,
} from "./commands/GetCompatibleVersionsCommand";
import type { GetDataSourceCommandInput, GetDataSourceCommandOutput } from "./commands/GetDataSourceCommand";
import type {
  GetDefaultApplicationSettingCommandInput,
  GetDefaultApplicationSettingCommandOutput,
} from "./commands/GetDefaultApplicationSettingCommand";
import type {
  GetDirectQueryDataSourceCommandInput,
  GetDirectQueryDataSourceCommandOutput,
} from "./commands/GetDirectQueryDataSourceCommand";
import type {
  GetDomainMaintenanceStatusCommandInput,
  GetDomainMaintenanceStatusCommandOutput,
} from "./commands/GetDomainMaintenanceStatusCommand";
import type { GetIndexCommandInput, GetIndexCommandOutput } from "./commands/GetIndexCommand";
import type { GetIngestionJobCommandInput, GetIngestionJobCommandOutput } from "./commands/GetIngestionJobCommand";
import type {
  GetIngestionStreamCommandInput,
  GetIngestionStreamCommandOutput,
} from "./commands/GetIngestionStreamCommand";
import type { GetMigrationCommandInput, GetMigrationCommandOutput } from "./commands/GetMigrationCommand";
import type {
  GetPackageVersionHistoryCommandInput,
  GetPackageVersionHistoryCommandOutput,
} from "./commands/GetPackageVersionHistoryCommand";
import type {
  GetUpgradeHistoryCommandInput,
  GetUpgradeHistoryCommandOutput,
} from "./commands/GetUpgradeHistoryCommand";
import type { GetUpgradeStatusCommandInput, GetUpgradeStatusCommandOutput } from "./commands/GetUpgradeStatusCommand";
import type { InsightFeedbackCommandInput, InsightFeedbackCommandOutput } from "./commands/InsightFeedbackCommand";
import type { ListApplicationsCommandInput, ListApplicationsCommandOutput } from "./commands/ListApplicationsCommand";
import type {
  ListDataSourceAttachmentsCommandInput,
  ListDataSourceAttachmentsCommandOutput,
} from "./commands/ListDataSourceAttachmentsCommand";
import type { ListDataSourcesCommandInput, ListDataSourcesCommandOutput } from "./commands/ListDataSourcesCommand";
import type {
  ListDirectQueryDataSourcesCommandInput,
  ListDirectQueryDataSourcesCommandOutput,
} from "./commands/ListDirectQueryDataSourcesCommand";
import type {
  ListDomainMaintenancesCommandInput,
  ListDomainMaintenancesCommandOutput,
} from "./commands/ListDomainMaintenancesCommand";
import type { ListDomainNamesCommandInput, ListDomainNamesCommandOutput } from "./commands/ListDomainNamesCommand";
import type {
  ListDomainsForPackageCommandInput,
  ListDomainsForPackageCommandOutput,
} from "./commands/ListDomainsForPackageCommand";
import type {
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
} from "./commands/ListIngestionJobsCommand";
import type {
  ListIngestionStreamsCommandInput,
  ListIngestionStreamsCommandOutput,
} from "./commands/ListIngestionStreamsCommand";
import type { ListInsightsCommandInput, ListInsightsCommandOutput } from "./commands/ListInsightsCommand";
import type {
  ListInstanceTypeDetailsCommandInput,
  ListInstanceTypeDetailsCommandOutput,
} from "./commands/ListInstanceTypeDetailsCommand";
import type { ListMigrationsCommandInput, ListMigrationsCommandOutput } from "./commands/ListMigrationsCommand";
import type {
  ListPackagesForDomainCommandInput,
  ListPackagesForDomainCommandOutput,
} from "./commands/ListPackagesForDomainCommand";
import type {
  ListScheduledActionsCommandInput,
  ListScheduledActionsCommandOutput,
} from "./commands/ListScheduledActionsCommand";
import type { ListTagsCommandInput, ListTagsCommandOutput } from "./commands/ListTagsCommand";
import type { ListVersionsCommandInput, ListVersionsCommandOutput } from "./commands/ListVersionsCommand";
import type {
  ListVpcEndpointAccessCommandInput,
  ListVpcEndpointAccessCommandOutput,
} from "./commands/ListVpcEndpointAccessCommand";
import type { ListVpcEndpointsCommandInput, ListVpcEndpointsCommandOutput } from "./commands/ListVpcEndpointsCommand";
import type {
  ListVpcEndpointsForDomainCommandInput,
  ListVpcEndpointsForDomainCommandOutput,
} from "./commands/ListVpcEndpointsForDomainCommand";
import type {
  PurchaseReservedInstanceOfferingCommandInput,
  PurchaseReservedInstanceOfferingCommandOutput,
} from "./commands/PurchaseReservedInstanceOfferingCommand";
import type {
  PutDefaultApplicationSettingCommandInput,
  PutDefaultApplicationSettingCommandOutput,
} from "./commands/PutDefaultApplicationSettingCommand";
import type {
  RegisterCapabilityCommandInput,
  RegisterCapabilityCommandOutput,
} from "./commands/RegisterCapabilityCommand";
import type {
  RejectInboundConnectionCommandInput,
  RejectInboundConnectionCommandOutput,
} from "./commands/RejectInboundConnectionCommand";
import type {
  RemoveReplicationPeerCommandInput,
  RemoveReplicationPeerCommandOutput,
} from "./commands/RemoveReplicationPeerCommand";
import type { RemoveTagsCommandInput, RemoveTagsCommandOutput } from "./commands/RemoveTagsCommand";
import type {
  RevokeVpcEndpointAccessCommandInput,
  RevokeVpcEndpointAccessCommandOutput,
} from "./commands/RevokeVpcEndpointAccessCommand";
import type {
  RollbackServiceSoftwareUpdateCommandInput,
  RollbackServiceSoftwareUpdateCommandOutput,
} from "./commands/RollbackServiceSoftwareUpdateCommand";
import type {
  StartDomainMaintenanceCommandInput,
  StartDomainMaintenanceCommandOutput,
} from "./commands/StartDomainMaintenanceCommand";
import type { StartMigrationCommandInput, StartMigrationCommandOutput } from "./commands/StartMigrationCommand";
import type {
  StartServiceSoftwareUpdateCommandInput,
  StartServiceSoftwareUpdateCommandOutput,
} from "./commands/StartServiceSoftwareUpdateCommand";
import type {
  SwitchoverReplicationCommandInput,
  SwitchoverReplicationCommandOutput,
} from "./commands/SwitchoverReplicationCommand";
import type {
  UpdateApplicationCommandInput,
  UpdateApplicationCommandOutput,
} from "./commands/UpdateApplicationCommand";
import type { UpdateCloneCommandInput, UpdateCloneCommandOutput } from "./commands/UpdateCloneCommand";
import type { UpdateDataSourceCommandInput, UpdateDataSourceCommandOutput } from "./commands/UpdateDataSourceCommand";
import type {
  UpdateDirectQueryDataSourceCommandInput,
  UpdateDirectQueryDataSourceCommandOutput,
} from "./commands/UpdateDirectQueryDataSourceCommand";
import type {
  UpdateDomainConfigCommandInput,
  UpdateDomainConfigCommandOutput,
} from "./commands/UpdateDomainConfigCommand";
import type { UpdateIndexCommandInput, UpdateIndexCommandOutput } from "./commands/UpdateIndexCommand";
import type { UpdatePackageCommandInput, UpdatePackageCommandOutput } from "./commands/UpdatePackageCommand";
import type {
  UpdatePackageScopeCommandInput,
  UpdatePackageScopeCommandOutput,
} from "./commands/UpdatePackageScopeCommand";
import type {
  UpdateScheduledActionCommandInput,
  UpdateScheduledActionCommandOutput,
} from "./commands/UpdateScheduledActionCommand";
import type {
  UpdateVpcEndpointCommandInput,
  UpdateVpcEndpointCommandOutput,
} from "./commands/UpdateVpcEndpointCommand";
import type { UpgradeDomainCommandInput, UpgradeDomainCommandOutput } from "./commands/UpgradeDomainCommand";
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
  | AcceptInboundConnectionCommandInput
  | AddDataSourceCommandInput
  | AddDirectQueryDataSourceCommandInput
  | AddReplicationPeerCommandInput
  | AddTagsCommandInput
  | AssociatePackageCommandInput
  | AssociatePackagesCommandInput
  | AttachDataSourceCommandInput
  | AuthorizeVpcEndpointAccessCommandInput
  | CancelDomainConfigChangeCommandInput
  | CancelIngestionJobCommandInput
  | CancelServiceSoftwareUpdateCommandInput
  | CompareDomainConfigurationCommandInput
  | CreateApplicationCommandInput
  | CreateDomainCommandInput
  | CreateIndexCommandInput
  | CreateIngestionJobCommandInput
  | CreateIngestionStreamCommandInput
  | CreateOutboundConnectionCommandInput
  | CreatePackageCommandInput
  | CreateVpcEndpointCommandInput
  | DeleteApplicationCommandInput
  | DeleteDataSourceCommandInput
  | DeleteDirectQueryDataSourceCommandInput
  | DeleteDomainCommandInput
  | DeleteInboundConnectionCommandInput
  | DeleteIndexCommandInput
  | DeleteIngestionStreamCommandInput
  | DeleteOutboundConnectionCommandInput
  | DeletePackageCommandInput
  | DeleteVpcEndpointCommandInput
  | DeregisterCapabilityCommandInput
  | DescribeDataSourceAttachmentCommandInput
  | DescribeDomainAutoTunesCommandInput
  | DescribeDomainChangeProgressCommandInput
  | DescribeDomainCommandInput
  | DescribeDomainConfigCommandInput
  | DescribeDomainHealthCommandInput
  | DescribeDomainNodesCommandInput
  | DescribeDomainReplicationCommandInput
  | DescribeDomainsCommandInput
  | DescribeDryRunProgressCommandInput
  | DescribeInboundConnectionsCommandInput
  | DescribeInsightDetailsCommandInput
  | DescribeInstanceTypeLimitsCommandInput
  | DescribeOutboundConnectionsCommandInput
  | DescribePackagesCommandInput
  | DescribeReservedInstanceOfferingsCommandInput
  | DescribeReservedInstancesCommandInput
  | DescribeVpcEndpointsCommandInput
  | DetachDataSourceCommandInput
  | DissociatePackageCommandInput
  | DissociatePackagesCommandInput
  | FailoverReplicationCommandInput
  | GetApplicationCommandInput
  | GetCapabilityCommandInput
  | GetCompatibleVersionsCommandInput
  | GetDataSourceCommandInput
  | GetDefaultApplicationSettingCommandInput
  | GetDirectQueryDataSourceCommandInput
  | GetDomainMaintenanceStatusCommandInput
  | GetIndexCommandInput
  | GetIngestionJobCommandInput
  | GetIngestionStreamCommandInput
  | GetMigrationCommandInput
  | GetPackageVersionHistoryCommandInput
  | GetUpgradeHistoryCommandInput
  | GetUpgradeStatusCommandInput
  | InsightFeedbackCommandInput
  | ListApplicationsCommandInput
  | ListDataSourceAttachmentsCommandInput
  | ListDataSourcesCommandInput
  | ListDirectQueryDataSourcesCommandInput
  | ListDomainMaintenancesCommandInput
  | ListDomainNamesCommandInput
  | ListDomainsForPackageCommandInput
  | ListIngestionJobsCommandInput
  | ListIngestionStreamsCommandInput
  | ListInsightsCommandInput
  | ListInstanceTypeDetailsCommandInput
  | ListMigrationsCommandInput
  | ListPackagesForDomainCommandInput
  | ListScheduledActionsCommandInput
  | ListTagsCommandInput
  | ListVersionsCommandInput
  | ListVpcEndpointAccessCommandInput
  | ListVpcEndpointsCommandInput
  | ListVpcEndpointsForDomainCommandInput
  | PurchaseReservedInstanceOfferingCommandInput
  | PutDefaultApplicationSettingCommandInput
  | RegisterCapabilityCommandInput
  | RejectInboundConnectionCommandInput
  | RemoveReplicationPeerCommandInput
  | RemoveTagsCommandInput
  | RevokeVpcEndpointAccessCommandInput
  | RollbackServiceSoftwareUpdateCommandInput
  | StartDomainMaintenanceCommandInput
  | StartMigrationCommandInput
  | StartServiceSoftwareUpdateCommandInput
  | SwitchoverReplicationCommandInput
  | UpdateApplicationCommandInput
  | UpdateCloneCommandInput
  | UpdateDataSourceCommandInput
  | UpdateDirectQueryDataSourceCommandInput
  | UpdateDomainConfigCommandInput
  | UpdateIndexCommandInput
  | UpdatePackageCommandInput
  | UpdatePackageScopeCommandInput
  | UpdateScheduledActionCommandInput
  | UpdateVpcEndpointCommandInput
  | UpgradeDomainCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptInboundConnectionCommandOutput
  | AddDataSourceCommandOutput
  | AddDirectQueryDataSourceCommandOutput
  | AddReplicationPeerCommandOutput
  | AddTagsCommandOutput
  | AssociatePackageCommandOutput
  | AssociatePackagesCommandOutput
  | AttachDataSourceCommandOutput
  | AuthorizeVpcEndpointAccessCommandOutput
  | CancelDomainConfigChangeCommandOutput
  | CancelIngestionJobCommandOutput
  | CancelServiceSoftwareUpdateCommandOutput
  | CompareDomainConfigurationCommandOutput
  | CreateApplicationCommandOutput
  | CreateDomainCommandOutput
  | CreateIndexCommandOutput
  | CreateIngestionJobCommandOutput
  | CreateIngestionStreamCommandOutput
  | CreateOutboundConnectionCommandOutput
  | CreatePackageCommandOutput
  | CreateVpcEndpointCommandOutput
  | DeleteApplicationCommandOutput
  | DeleteDataSourceCommandOutput
  | DeleteDirectQueryDataSourceCommandOutput
  | DeleteDomainCommandOutput
  | DeleteInboundConnectionCommandOutput
  | DeleteIndexCommandOutput
  | DeleteIngestionStreamCommandOutput
  | DeleteOutboundConnectionCommandOutput
  | DeletePackageCommandOutput
  | DeleteVpcEndpointCommandOutput
  | DeregisterCapabilityCommandOutput
  | DescribeDataSourceAttachmentCommandOutput
  | DescribeDomainAutoTunesCommandOutput
  | DescribeDomainChangeProgressCommandOutput
  | DescribeDomainCommandOutput
  | DescribeDomainConfigCommandOutput
  | DescribeDomainHealthCommandOutput
  | DescribeDomainNodesCommandOutput
  | DescribeDomainReplicationCommandOutput
  | DescribeDomainsCommandOutput
  | DescribeDryRunProgressCommandOutput
  | DescribeInboundConnectionsCommandOutput
  | DescribeInsightDetailsCommandOutput
  | DescribeInstanceTypeLimitsCommandOutput
  | DescribeOutboundConnectionsCommandOutput
  | DescribePackagesCommandOutput
  | DescribeReservedInstanceOfferingsCommandOutput
  | DescribeReservedInstancesCommandOutput
  | DescribeVpcEndpointsCommandOutput
  | DetachDataSourceCommandOutput
  | DissociatePackageCommandOutput
  | DissociatePackagesCommandOutput
  | FailoverReplicationCommandOutput
  | GetApplicationCommandOutput
  | GetCapabilityCommandOutput
  | GetCompatibleVersionsCommandOutput
  | GetDataSourceCommandOutput
  | GetDefaultApplicationSettingCommandOutput
  | GetDirectQueryDataSourceCommandOutput
  | GetDomainMaintenanceStatusCommandOutput
  | GetIndexCommandOutput
  | GetIngestionJobCommandOutput
  | GetIngestionStreamCommandOutput
  | GetMigrationCommandOutput
  | GetPackageVersionHistoryCommandOutput
  | GetUpgradeHistoryCommandOutput
  | GetUpgradeStatusCommandOutput
  | InsightFeedbackCommandOutput
  | ListApplicationsCommandOutput
  | ListDataSourceAttachmentsCommandOutput
  | ListDataSourcesCommandOutput
  | ListDirectQueryDataSourcesCommandOutput
  | ListDomainMaintenancesCommandOutput
  | ListDomainNamesCommandOutput
  | ListDomainsForPackageCommandOutput
  | ListIngestionJobsCommandOutput
  | ListIngestionStreamsCommandOutput
  | ListInsightsCommandOutput
  | ListInstanceTypeDetailsCommandOutput
  | ListMigrationsCommandOutput
  | ListPackagesForDomainCommandOutput
  | ListScheduledActionsCommandOutput
  | ListTagsCommandOutput
  | ListVersionsCommandOutput
  | ListVpcEndpointAccessCommandOutput
  | ListVpcEndpointsCommandOutput
  | ListVpcEndpointsForDomainCommandOutput
  | PurchaseReservedInstanceOfferingCommandOutput
  | PutDefaultApplicationSettingCommandOutput
  | RegisterCapabilityCommandOutput
  | RejectInboundConnectionCommandOutput
  | RemoveReplicationPeerCommandOutput
  | RemoveTagsCommandOutput
  | RevokeVpcEndpointAccessCommandOutput
  | RollbackServiceSoftwareUpdateCommandOutput
  | StartDomainMaintenanceCommandOutput
  | StartMigrationCommandOutput
  | StartServiceSoftwareUpdateCommandOutput
  | SwitchoverReplicationCommandOutput
  | UpdateApplicationCommandOutput
  | UpdateCloneCommandOutput
  | UpdateDataSourceCommandOutput
  | UpdateDirectQueryDataSourceCommandOutput
  | UpdateDomainConfigCommandOutput
  | UpdateIndexCommandOutput
  | UpdatePackageCommandOutput
  | UpdatePackageScopeCommandOutput
  | UpdateScheduledActionCommandOutput
  | UpdateVpcEndpointCommandOutput
  | UpgradeDomainCommandOutput;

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
export type OpenSearchClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of OpenSearchClient class constructor that set the region, credentials and other options.
 */
export interface OpenSearchClientConfig extends OpenSearchClientConfigType {}

/**
 * @public
 */
export type OpenSearchClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of OpenSearchClient class. This is resolved and normalized from the {@link OpenSearchClientConfig | constructor configuration interface}.
 */
export interface OpenSearchClientResolvedConfig extends OpenSearchClientResolvedConfigType {}

/**
 * <p>Use the Amazon OpenSearch Service configuration API to create, configure, and manage
 *             OpenSearch Service domains. The endpoint for configuration service requests is Region
 *             specific: es.<i>region</i>.amazonaws.com. For example,
 *             es.us-east-1.amazonaws.com. For a current list of supported Regions and endpoints, see
 *                 <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#service-regions">Amazon Web Services service endpoints</a>.</p>
 * @public
 */
export class OpenSearchClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  OpenSearchClientResolvedConfig
> {
  /**
   * The resolved configuration of OpenSearchClient class. This is resolved and normalized from the {@link OpenSearchClientConfig | constructor configuration interface}.
   */
  readonly config: OpenSearchClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<OpenSearchClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultOpenSearchHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: OpenSearchClientResolvedConfig) =>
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
