// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type AcceptInboundConnectionCommandInput,
  type AcceptInboundConnectionCommandOutput,
  AcceptInboundConnectionCommand,
} from "./commands/AcceptInboundConnectionCommand";
import {
  type AddDataSourceCommandInput,
  type AddDataSourceCommandOutput,
  AddDataSourceCommand,
} from "./commands/AddDataSourceCommand";
import {
  type AddDirectQueryDataSourceCommandInput,
  type AddDirectQueryDataSourceCommandOutput,
  AddDirectQueryDataSourceCommand,
} from "./commands/AddDirectQueryDataSourceCommand";
import {
  type AddReplicationPeerCommandInput,
  type AddReplicationPeerCommandOutput,
  AddReplicationPeerCommand,
} from "./commands/AddReplicationPeerCommand";
import { type AddTagsCommandInput, type AddTagsCommandOutput, AddTagsCommand } from "./commands/AddTagsCommand";
import {
  type AssociatePackageCommandInput,
  type AssociatePackageCommandOutput,
  AssociatePackageCommand,
} from "./commands/AssociatePackageCommand";
import {
  type AssociatePackagesCommandInput,
  type AssociatePackagesCommandOutput,
  AssociatePackagesCommand,
} from "./commands/AssociatePackagesCommand";
import {
  type AttachDataSourceCommandInput,
  type AttachDataSourceCommandOutput,
  AttachDataSourceCommand,
} from "./commands/AttachDataSourceCommand";
import {
  type AuthorizeVpcEndpointAccessCommandInput,
  type AuthorizeVpcEndpointAccessCommandOutput,
  AuthorizeVpcEndpointAccessCommand,
} from "./commands/AuthorizeVpcEndpointAccessCommand";
import {
  type CancelDomainConfigChangeCommandInput,
  type CancelDomainConfigChangeCommandOutput,
  CancelDomainConfigChangeCommand,
} from "./commands/CancelDomainConfigChangeCommand";
import {
  type CancelIngestionJobCommandInput,
  type CancelIngestionJobCommandOutput,
  CancelIngestionJobCommand,
} from "./commands/CancelIngestionJobCommand";
import {
  type CancelServiceSoftwareUpdateCommandInput,
  type CancelServiceSoftwareUpdateCommandOutput,
  CancelServiceSoftwareUpdateCommand,
} from "./commands/CancelServiceSoftwareUpdateCommand";
import {
  type CompareDomainConfigurationCommandInput,
  type CompareDomainConfigurationCommandOutput,
  CompareDomainConfigurationCommand,
} from "./commands/CompareDomainConfigurationCommand";
import {
  type CreateApplicationCommandInput,
  type CreateApplicationCommandOutput,
  CreateApplicationCommand,
} from "./commands/CreateApplicationCommand";
import {
  type CreateDomainCommandInput,
  type CreateDomainCommandOutput,
  CreateDomainCommand,
} from "./commands/CreateDomainCommand";
import {
  type CreateIndexCommandInput,
  type CreateIndexCommandOutput,
  CreateIndexCommand,
} from "./commands/CreateIndexCommand";
import {
  type CreateIngestionJobCommandInput,
  type CreateIngestionJobCommandOutput,
  CreateIngestionJobCommand,
} from "./commands/CreateIngestionJobCommand";
import {
  type CreateIngestionStreamCommandInput,
  type CreateIngestionStreamCommandOutput,
  CreateIngestionStreamCommand,
} from "./commands/CreateIngestionStreamCommand";
import {
  type CreateOutboundConnectionCommandInput,
  type CreateOutboundConnectionCommandOutput,
  CreateOutboundConnectionCommand,
} from "./commands/CreateOutboundConnectionCommand";
import {
  type CreatePackageCommandInput,
  type CreatePackageCommandOutput,
  CreatePackageCommand,
} from "./commands/CreatePackageCommand";
import {
  type CreateVpcEndpointCommandInput,
  type CreateVpcEndpointCommandOutput,
  CreateVpcEndpointCommand,
} from "./commands/CreateVpcEndpointCommand";
import {
  type DeleteApplicationCommandInput,
  type DeleteApplicationCommandOutput,
  DeleteApplicationCommand,
} from "./commands/DeleteApplicationCommand";
import {
  type DeleteDataSourceCommandInput,
  type DeleteDataSourceCommandOutput,
  DeleteDataSourceCommand,
} from "./commands/DeleteDataSourceCommand";
import {
  type DeleteDirectQueryDataSourceCommandInput,
  type DeleteDirectQueryDataSourceCommandOutput,
  DeleteDirectQueryDataSourceCommand,
} from "./commands/DeleteDirectQueryDataSourceCommand";
import {
  type DeleteDomainCommandInput,
  type DeleteDomainCommandOutput,
  DeleteDomainCommand,
} from "./commands/DeleteDomainCommand";
import {
  type DeleteInboundConnectionCommandInput,
  type DeleteInboundConnectionCommandOutput,
  DeleteInboundConnectionCommand,
} from "./commands/DeleteInboundConnectionCommand";
import {
  type DeleteIndexCommandInput,
  type DeleteIndexCommandOutput,
  DeleteIndexCommand,
} from "./commands/DeleteIndexCommand";
import {
  type DeleteIngestionStreamCommandInput,
  type DeleteIngestionStreamCommandOutput,
  DeleteIngestionStreamCommand,
} from "./commands/DeleteIngestionStreamCommand";
import {
  type DeleteOutboundConnectionCommandInput,
  type DeleteOutboundConnectionCommandOutput,
  DeleteOutboundConnectionCommand,
} from "./commands/DeleteOutboundConnectionCommand";
import {
  type DeletePackageCommandInput,
  type DeletePackageCommandOutput,
  DeletePackageCommand,
} from "./commands/DeletePackageCommand";
import {
  type DeleteVpcEndpointCommandInput,
  type DeleteVpcEndpointCommandOutput,
  DeleteVpcEndpointCommand,
} from "./commands/DeleteVpcEndpointCommand";
import {
  type DeregisterCapabilityCommandInput,
  type DeregisterCapabilityCommandOutput,
  DeregisterCapabilityCommand,
} from "./commands/DeregisterCapabilityCommand";
import {
  type DescribeDataSourceAttachmentCommandInput,
  type DescribeDataSourceAttachmentCommandOutput,
  DescribeDataSourceAttachmentCommand,
} from "./commands/DescribeDataSourceAttachmentCommand";
import {
  type DescribeDomainAutoTunesCommandInput,
  type DescribeDomainAutoTunesCommandOutput,
  DescribeDomainAutoTunesCommand,
} from "./commands/DescribeDomainAutoTunesCommand";
import {
  type DescribeDomainChangeProgressCommandInput,
  type DescribeDomainChangeProgressCommandOutput,
  DescribeDomainChangeProgressCommand,
} from "./commands/DescribeDomainChangeProgressCommand";
import {
  type DescribeDomainCommandInput,
  type DescribeDomainCommandOutput,
  DescribeDomainCommand,
} from "./commands/DescribeDomainCommand";
import {
  type DescribeDomainConfigCommandInput,
  type DescribeDomainConfigCommandOutput,
  DescribeDomainConfigCommand,
} from "./commands/DescribeDomainConfigCommand";
import {
  type DescribeDomainHealthCommandInput,
  type DescribeDomainHealthCommandOutput,
  DescribeDomainHealthCommand,
} from "./commands/DescribeDomainHealthCommand";
import {
  type DescribeDomainNodesCommandInput,
  type DescribeDomainNodesCommandOutput,
  DescribeDomainNodesCommand,
} from "./commands/DescribeDomainNodesCommand";
import {
  type DescribeDomainReplicationCommandInput,
  type DescribeDomainReplicationCommandOutput,
  DescribeDomainReplicationCommand,
} from "./commands/DescribeDomainReplicationCommand";
import {
  type DescribeDomainsCommandInput,
  type DescribeDomainsCommandOutput,
  DescribeDomainsCommand,
} from "./commands/DescribeDomainsCommand";
import {
  type DescribeDryRunProgressCommandInput,
  type DescribeDryRunProgressCommandOutput,
  DescribeDryRunProgressCommand,
} from "./commands/DescribeDryRunProgressCommand";
import {
  type DescribeInboundConnectionsCommandInput,
  type DescribeInboundConnectionsCommandOutput,
  DescribeInboundConnectionsCommand,
} from "./commands/DescribeInboundConnectionsCommand";
import {
  type DescribeInsightDetailsCommandInput,
  type DescribeInsightDetailsCommandOutput,
  DescribeInsightDetailsCommand,
} from "./commands/DescribeInsightDetailsCommand";
import {
  type DescribeInstanceTypeLimitsCommandInput,
  type DescribeInstanceTypeLimitsCommandOutput,
  DescribeInstanceTypeLimitsCommand,
} from "./commands/DescribeInstanceTypeLimitsCommand";
import {
  type DescribeOutboundConnectionsCommandInput,
  type DescribeOutboundConnectionsCommandOutput,
  DescribeOutboundConnectionsCommand,
} from "./commands/DescribeOutboundConnectionsCommand";
import {
  type DescribePackagesCommandInput,
  type DescribePackagesCommandOutput,
  DescribePackagesCommand,
} from "./commands/DescribePackagesCommand";
import {
  type DescribeReservedInstanceOfferingsCommandInput,
  type DescribeReservedInstanceOfferingsCommandOutput,
  DescribeReservedInstanceOfferingsCommand,
} from "./commands/DescribeReservedInstanceOfferingsCommand";
import {
  type DescribeReservedInstancesCommandInput,
  type DescribeReservedInstancesCommandOutput,
  DescribeReservedInstancesCommand,
} from "./commands/DescribeReservedInstancesCommand";
import {
  type DescribeVpcEndpointsCommandInput,
  type DescribeVpcEndpointsCommandOutput,
  DescribeVpcEndpointsCommand,
} from "./commands/DescribeVpcEndpointsCommand";
import {
  type DetachDataSourceCommandInput,
  type DetachDataSourceCommandOutput,
  DetachDataSourceCommand,
} from "./commands/DetachDataSourceCommand";
import {
  type DissociatePackageCommandInput,
  type DissociatePackageCommandOutput,
  DissociatePackageCommand,
} from "./commands/DissociatePackageCommand";
import {
  type DissociatePackagesCommandInput,
  type DissociatePackagesCommandOutput,
  DissociatePackagesCommand,
} from "./commands/DissociatePackagesCommand";
import {
  type FailoverReplicationCommandInput,
  type FailoverReplicationCommandOutput,
  FailoverReplicationCommand,
} from "./commands/FailoverReplicationCommand";
import {
  type GetApplicationCommandInput,
  type GetApplicationCommandOutput,
  GetApplicationCommand,
} from "./commands/GetApplicationCommand";
import {
  type GetCapabilityCommandInput,
  type GetCapabilityCommandOutput,
  GetCapabilityCommand,
} from "./commands/GetCapabilityCommand";
import {
  type GetCompatibleVersionsCommandInput,
  type GetCompatibleVersionsCommandOutput,
  GetCompatibleVersionsCommand,
} from "./commands/GetCompatibleVersionsCommand";
import {
  type GetDataSourceCommandInput,
  type GetDataSourceCommandOutput,
  GetDataSourceCommand,
} from "./commands/GetDataSourceCommand";
import {
  type GetDefaultApplicationSettingCommandInput,
  type GetDefaultApplicationSettingCommandOutput,
  GetDefaultApplicationSettingCommand,
} from "./commands/GetDefaultApplicationSettingCommand";
import {
  type GetDirectQueryDataSourceCommandInput,
  type GetDirectQueryDataSourceCommandOutput,
  GetDirectQueryDataSourceCommand,
} from "./commands/GetDirectQueryDataSourceCommand";
import {
  type GetDomainMaintenanceStatusCommandInput,
  type GetDomainMaintenanceStatusCommandOutput,
  GetDomainMaintenanceStatusCommand,
} from "./commands/GetDomainMaintenanceStatusCommand";
import { type GetIndexCommandInput, type GetIndexCommandOutput, GetIndexCommand } from "./commands/GetIndexCommand";
import {
  type GetIngestionJobCommandInput,
  type GetIngestionJobCommandOutput,
  GetIngestionJobCommand,
} from "./commands/GetIngestionJobCommand";
import {
  type GetIngestionStreamCommandInput,
  type GetIngestionStreamCommandOutput,
  GetIngestionStreamCommand,
} from "./commands/GetIngestionStreamCommand";
import {
  type GetMigrationCommandInput,
  type GetMigrationCommandOutput,
  GetMigrationCommand,
} from "./commands/GetMigrationCommand";
import {
  type GetPackageVersionHistoryCommandInput,
  type GetPackageVersionHistoryCommandOutput,
  GetPackageVersionHistoryCommand,
} from "./commands/GetPackageVersionHistoryCommand";
import {
  type GetUpgradeHistoryCommandInput,
  type GetUpgradeHistoryCommandOutput,
  GetUpgradeHistoryCommand,
} from "./commands/GetUpgradeHistoryCommand";
import {
  type GetUpgradeStatusCommandInput,
  type GetUpgradeStatusCommandOutput,
  GetUpgradeStatusCommand,
} from "./commands/GetUpgradeStatusCommand";
import {
  type InsightFeedbackCommandInput,
  type InsightFeedbackCommandOutput,
  InsightFeedbackCommand,
} from "./commands/InsightFeedbackCommand";
import {
  type ListApplicationsCommandInput,
  type ListApplicationsCommandOutput,
  ListApplicationsCommand,
} from "./commands/ListApplicationsCommand";
import {
  type ListDataSourceAttachmentsCommandInput,
  type ListDataSourceAttachmentsCommandOutput,
  ListDataSourceAttachmentsCommand,
} from "./commands/ListDataSourceAttachmentsCommand";
import {
  type ListDataSourcesCommandInput,
  type ListDataSourcesCommandOutput,
  ListDataSourcesCommand,
} from "./commands/ListDataSourcesCommand";
import {
  type ListDirectQueryDataSourcesCommandInput,
  type ListDirectQueryDataSourcesCommandOutput,
  ListDirectQueryDataSourcesCommand,
} from "./commands/ListDirectQueryDataSourcesCommand";
import {
  type ListDomainMaintenancesCommandInput,
  type ListDomainMaintenancesCommandOutput,
  ListDomainMaintenancesCommand,
} from "./commands/ListDomainMaintenancesCommand";
import {
  type ListDomainNamesCommandInput,
  type ListDomainNamesCommandOutput,
  ListDomainNamesCommand,
} from "./commands/ListDomainNamesCommand";
import {
  type ListDomainsForPackageCommandInput,
  type ListDomainsForPackageCommandOutput,
  ListDomainsForPackageCommand,
} from "./commands/ListDomainsForPackageCommand";
import {
  type ListIngestionJobsCommandInput,
  type ListIngestionJobsCommandOutput,
  ListIngestionJobsCommand,
} from "./commands/ListIngestionJobsCommand";
import {
  type ListIngestionStreamsCommandInput,
  type ListIngestionStreamsCommandOutput,
  ListIngestionStreamsCommand,
} from "./commands/ListIngestionStreamsCommand";
import {
  type ListInsightsCommandInput,
  type ListInsightsCommandOutput,
  ListInsightsCommand,
} from "./commands/ListInsightsCommand";
import {
  type ListInstanceTypeDetailsCommandInput,
  type ListInstanceTypeDetailsCommandOutput,
  ListInstanceTypeDetailsCommand,
} from "./commands/ListInstanceTypeDetailsCommand";
import {
  type ListMigrationsCommandInput,
  type ListMigrationsCommandOutput,
  ListMigrationsCommand,
} from "./commands/ListMigrationsCommand";
import {
  type ListPackagesForDomainCommandInput,
  type ListPackagesForDomainCommandOutput,
  ListPackagesForDomainCommand,
} from "./commands/ListPackagesForDomainCommand";
import {
  type ListScheduledActionsCommandInput,
  type ListScheduledActionsCommandOutput,
  ListScheduledActionsCommand,
} from "./commands/ListScheduledActionsCommand";
import { type ListTagsCommandInput, type ListTagsCommandOutput, ListTagsCommand } from "./commands/ListTagsCommand";
import {
  type ListVersionsCommandInput,
  type ListVersionsCommandOutput,
  ListVersionsCommand,
} from "./commands/ListVersionsCommand";
import {
  type ListVpcEndpointAccessCommandInput,
  type ListVpcEndpointAccessCommandOutput,
  ListVpcEndpointAccessCommand,
} from "./commands/ListVpcEndpointAccessCommand";
import {
  type ListVpcEndpointsCommandInput,
  type ListVpcEndpointsCommandOutput,
  ListVpcEndpointsCommand,
} from "./commands/ListVpcEndpointsCommand";
import {
  type ListVpcEndpointsForDomainCommandInput,
  type ListVpcEndpointsForDomainCommandOutput,
  ListVpcEndpointsForDomainCommand,
} from "./commands/ListVpcEndpointsForDomainCommand";
import {
  type PurchaseReservedInstanceOfferingCommandInput,
  type PurchaseReservedInstanceOfferingCommandOutput,
  PurchaseReservedInstanceOfferingCommand,
} from "./commands/PurchaseReservedInstanceOfferingCommand";
import {
  type PutDefaultApplicationSettingCommandInput,
  type PutDefaultApplicationSettingCommandOutput,
  PutDefaultApplicationSettingCommand,
} from "./commands/PutDefaultApplicationSettingCommand";
import {
  type RegisterCapabilityCommandInput,
  type RegisterCapabilityCommandOutput,
  RegisterCapabilityCommand,
} from "./commands/RegisterCapabilityCommand";
import {
  type RejectInboundConnectionCommandInput,
  type RejectInboundConnectionCommandOutput,
  RejectInboundConnectionCommand,
} from "./commands/RejectInboundConnectionCommand";
import {
  type RemoveReplicationPeerCommandInput,
  type RemoveReplicationPeerCommandOutput,
  RemoveReplicationPeerCommand,
} from "./commands/RemoveReplicationPeerCommand";
import {
  type RemoveTagsCommandInput,
  type RemoveTagsCommandOutput,
  RemoveTagsCommand,
} from "./commands/RemoveTagsCommand";
import {
  type RevokeVpcEndpointAccessCommandInput,
  type RevokeVpcEndpointAccessCommandOutput,
  RevokeVpcEndpointAccessCommand,
} from "./commands/RevokeVpcEndpointAccessCommand";
import {
  type RollbackServiceSoftwareUpdateCommandInput,
  type RollbackServiceSoftwareUpdateCommandOutput,
  RollbackServiceSoftwareUpdateCommand,
} from "./commands/RollbackServiceSoftwareUpdateCommand";
import {
  type StartDomainMaintenanceCommandInput,
  type StartDomainMaintenanceCommandOutput,
  StartDomainMaintenanceCommand,
} from "./commands/StartDomainMaintenanceCommand";
import {
  type StartMigrationCommandInput,
  type StartMigrationCommandOutput,
  StartMigrationCommand,
} from "./commands/StartMigrationCommand";
import {
  type StartServiceSoftwareUpdateCommandInput,
  type StartServiceSoftwareUpdateCommandOutput,
  StartServiceSoftwareUpdateCommand,
} from "./commands/StartServiceSoftwareUpdateCommand";
import {
  type SwitchoverReplicationCommandInput,
  type SwitchoverReplicationCommandOutput,
  SwitchoverReplicationCommand,
} from "./commands/SwitchoverReplicationCommand";
import {
  type UpdateApplicationCommandInput,
  type UpdateApplicationCommandOutput,
  UpdateApplicationCommand,
} from "./commands/UpdateApplicationCommand";
import {
  type UpdateCloneCommandInput,
  type UpdateCloneCommandOutput,
  UpdateCloneCommand,
} from "./commands/UpdateCloneCommand";
import {
  type UpdateDataSourceCommandInput,
  type UpdateDataSourceCommandOutput,
  UpdateDataSourceCommand,
} from "./commands/UpdateDataSourceCommand";
import {
  type UpdateDirectQueryDataSourceCommandInput,
  type UpdateDirectQueryDataSourceCommandOutput,
  UpdateDirectQueryDataSourceCommand,
} from "./commands/UpdateDirectQueryDataSourceCommand";
import {
  type UpdateDomainConfigCommandInput,
  type UpdateDomainConfigCommandOutput,
  UpdateDomainConfigCommand,
} from "./commands/UpdateDomainConfigCommand";
import {
  type UpdateIndexCommandInput,
  type UpdateIndexCommandOutput,
  UpdateIndexCommand,
} from "./commands/UpdateIndexCommand";
import {
  type UpdatePackageCommandInput,
  type UpdatePackageCommandOutput,
  UpdatePackageCommand,
} from "./commands/UpdatePackageCommand";
import {
  type UpdatePackageScopeCommandInput,
  type UpdatePackageScopeCommandOutput,
  UpdatePackageScopeCommand,
} from "./commands/UpdatePackageScopeCommand";
import {
  type UpdateScheduledActionCommandInput,
  type UpdateScheduledActionCommandOutput,
  UpdateScheduledActionCommand,
} from "./commands/UpdateScheduledActionCommand";
import {
  type UpdateVpcEndpointCommandInput,
  type UpdateVpcEndpointCommandOutput,
  UpdateVpcEndpointCommand,
} from "./commands/UpdateVpcEndpointCommand";
import {
  type UpgradeDomainCommandInput,
  type UpgradeDomainCommandOutput,
  UpgradeDomainCommand,
} from "./commands/UpgradeDomainCommand";
import { OpenSearchClient } from "./OpenSearchClient";
import { paginateDescribeDomainAutoTunes } from "./pagination/DescribeDomainAutoTunesPaginator";
import { paginateDescribeInboundConnections } from "./pagination/DescribeInboundConnectionsPaginator";
import { paginateDescribeOutboundConnections } from "./pagination/DescribeOutboundConnectionsPaginator";
import { paginateDescribePackages } from "./pagination/DescribePackagesPaginator";
import { paginateDescribeReservedInstanceOfferings } from "./pagination/DescribeReservedInstanceOfferingsPaginator";
import { paginateDescribeReservedInstances } from "./pagination/DescribeReservedInstancesPaginator";
import { paginateGetPackageVersionHistory } from "./pagination/GetPackageVersionHistoryPaginator";
import { paginateGetUpgradeHistory } from "./pagination/GetUpgradeHistoryPaginator";
import { paginateListApplications } from "./pagination/ListApplicationsPaginator";
import { paginateListDomainMaintenances } from "./pagination/ListDomainMaintenancesPaginator";
import { paginateListDomainsForPackage } from "./pagination/ListDomainsForPackagePaginator";
import { paginateListIngestionJobs } from "./pagination/ListIngestionJobsPaginator";
import { paginateListIngestionStreams } from "./pagination/ListIngestionStreamsPaginator";
import { paginateListInstanceTypeDetails } from "./pagination/ListInstanceTypeDetailsPaginator";
import { paginateListPackagesForDomain } from "./pagination/ListPackagesForDomainPaginator";
import { paginateListScheduledActions } from "./pagination/ListScheduledActionsPaginator";
import { paginateListVersions } from "./pagination/ListVersionsPaginator";

const commands = {
  AcceptInboundConnectionCommand,
  AddDataSourceCommand,
  AddDirectQueryDataSourceCommand,
  AddReplicationPeerCommand,
  AddTagsCommand,
  AssociatePackageCommand,
  AssociatePackagesCommand,
  AttachDataSourceCommand,
  AuthorizeVpcEndpointAccessCommand,
  CancelDomainConfigChangeCommand,
  CancelIngestionJobCommand,
  CancelServiceSoftwareUpdateCommand,
  CompareDomainConfigurationCommand,
  CreateApplicationCommand,
  CreateDomainCommand,
  CreateIndexCommand,
  CreateIngestionJobCommand,
  CreateIngestionStreamCommand,
  CreateOutboundConnectionCommand,
  CreatePackageCommand,
  CreateVpcEndpointCommand,
  DeleteApplicationCommand,
  DeleteDataSourceCommand,
  DeleteDirectQueryDataSourceCommand,
  DeleteDomainCommand,
  DeleteInboundConnectionCommand,
  DeleteIndexCommand,
  DeleteIngestionStreamCommand,
  DeleteOutboundConnectionCommand,
  DeletePackageCommand,
  DeleteVpcEndpointCommand,
  DeregisterCapabilityCommand,
  DescribeDataSourceAttachmentCommand,
  DescribeDomainCommand,
  DescribeDomainAutoTunesCommand,
  DescribeDomainChangeProgressCommand,
  DescribeDomainConfigCommand,
  DescribeDomainHealthCommand,
  DescribeDomainNodesCommand,
  DescribeDomainReplicationCommand,
  DescribeDomainsCommand,
  DescribeDryRunProgressCommand,
  DescribeInboundConnectionsCommand,
  DescribeInsightDetailsCommand,
  DescribeInstanceTypeLimitsCommand,
  DescribeOutboundConnectionsCommand,
  DescribePackagesCommand,
  DescribeReservedInstanceOfferingsCommand,
  DescribeReservedInstancesCommand,
  DescribeVpcEndpointsCommand,
  DetachDataSourceCommand,
  DissociatePackageCommand,
  DissociatePackagesCommand,
  FailoverReplicationCommand,
  GetApplicationCommand,
  GetCapabilityCommand,
  GetCompatibleVersionsCommand,
  GetDataSourceCommand,
  GetDefaultApplicationSettingCommand,
  GetDirectQueryDataSourceCommand,
  GetDomainMaintenanceStatusCommand,
  GetIndexCommand,
  GetIngestionJobCommand,
  GetIngestionStreamCommand,
  GetMigrationCommand,
  GetPackageVersionHistoryCommand,
  GetUpgradeHistoryCommand,
  GetUpgradeStatusCommand,
  InsightFeedbackCommand,
  ListApplicationsCommand,
  ListDataSourceAttachmentsCommand,
  ListDataSourcesCommand,
  ListDirectQueryDataSourcesCommand,
  ListDomainMaintenancesCommand,
  ListDomainNamesCommand,
  ListDomainsForPackageCommand,
  ListIngestionJobsCommand,
  ListIngestionStreamsCommand,
  ListInsightsCommand,
  ListInstanceTypeDetailsCommand,
  ListMigrationsCommand,
  ListPackagesForDomainCommand,
  ListScheduledActionsCommand,
  ListTagsCommand,
  ListVersionsCommand,
  ListVpcEndpointAccessCommand,
  ListVpcEndpointsCommand,
  ListVpcEndpointsForDomainCommand,
  PurchaseReservedInstanceOfferingCommand,
  PutDefaultApplicationSettingCommand,
  RegisterCapabilityCommand,
  RejectInboundConnectionCommand,
  RemoveReplicationPeerCommand,
  RemoveTagsCommand,
  RevokeVpcEndpointAccessCommand,
  RollbackServiceSoftwareUpdateCommand,
  StartDomainMaintenanceCommand,
  StartMigrationCommand,
  StartServiceSoftwareUpdateCommand,
  SwitchoverReplicationCommand,
  UpdateApplicationCommand,
  UpdateCloneCommand,
  UpdateDataSourceCommand,
  UpdateDirectQueryDataSourceCommand,
  UpdateDomainConfigCommand,
  UpdateIndexCommand,
  UpdatePackageCommand,
  UpdatePackageScopeCommand,
  UpdateScheduledActionCommand,
  UpdateVpcEndpointCommand,
  UpgradeDomainCommand,
};
const paginators = {
  paginateDescribeDomainAutoTunes,
  paginateDescribeInboundConnections,
  paginateDescribeOutboundConnections,
  paginateDescribePackages,
  paginateDescribeReservedInstanceOfferings,
  paginateDescribeReservedInstances,
  paginateGetPackageVersionHistory,
  paginateGetUpgradeHistory,
  paginateListApplications,
  paginateListDomainMaintenances,
  paginateListDomainsForPackage,
  paginateListIngestionJobs,
  paginateListIngestionStreams,
  paginateListInstanceTypeDetails,
  paginateListPackagesForDomain,
  paginateListScheduledActions,
  paginateListVersions,
};

/**
 * @public
 */
export interface OpenSearchRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface OpenSearch {
  /**
   * @see {@link AcceptInboundConnectionCommand}
   */
  acceptInboundConnection(
    args: AcceptInboundConnectionCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AcceptInboundConnectionCommandOutput>;
  acceptInboundConnection(
    args: AcceptInboundConnectionCommandInput,
    cb: (err: any, data?: AcceptInboundConnectionCommandOutput) => void
  ): void;
  acceptInboundConnection(
    args: AcceptInboundConnectionCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AcceptInboundConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link AddDataSourceCommand}
   */
  addDataSource(
    args: AddDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AddDataSourceCommandOutput>;
  addDataSource(
    args: AddDataSourceCommandInput,
    cb: (err: any, data?: AddDataSourceCommandOutput) => void
  ): void;
  addDataSource(
    args: AddDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AddDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AddDirectQueryDataSourceCommand}
   */
  addDirectQueryDataSource(
    args: AddDirectQueryDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AddDirectQueryDataSourceCommandOutput>;
  addDirectQueryDataSource(
    args: AddDirectQueryDataSourceCommandInput,
    cb: (err: any, data?: AddDirectQueryDataSourceCommandOutput) => void
  ): void;
  addDirectQueryDataSource(
    args: AddDirectQueryDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AddDirectQueryDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AddReplicationPeerCommand}
   */
  addReplicationPeer(
    args: AddReplicationPeerCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AddReplicationPeerCommandOutput>;
  addReplicationPeer(
    args: AddReplicationPeerCommandInput,
    cb: (err: any, data?: AddReplicationPeerCommandOutput) => void
  ): void;
  addReplicationPeer(
    args: AddReplicationPeerCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AddReplicationPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link AddTagsCommand}
   */
  addTags(
    args: AddTagsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AddTagsCommandOutput>;
  addTags(
    args: AddTagsCommandInput,
    cb: (err: any, data?: AddTagsCommandOutput) => void
  ): void;
  addTags(
    args: AddTagsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AddTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociatePackageCommand}
   */
  associatePackage(
    args: AssociatePackageCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AssociatePackageCommandOutput>;
  associatePackage(
    args: AssociatePackageCommandInput,
    cb: (err: any, data?: AssociatePackageCommandOutput) => void
  ): void;
  associatePackage(
    args: AssociatePackageCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AssociatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociatePackagesCommand}
   */
  associatePackages(
    args: AssociatePackagesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AssociatePackagesCommandOutput>;
  associatePackages(
    args: AssociatePackagesCommandInput,
    cb: (err: any, data?: AssociatePackagesCommandOutput) => void
  ): void;
  associatePackages(
    args: AssociatePackagesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AssociatePackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachDataSourceCommand}
   */
  attachDataSource(
    args: AttachDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AttachDataSourceCommandOutput>;
  attachDataSource(
    args: AttachDataSourceCommandInput,
    cb: (err: any, data?: AttachDataSourceCommandOutput) => void
  ): void;
  attachDataSource(
    args: AttachDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AttachDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AuthorizeVpcEndpointAccessCommand}
   */
  authorizeVpcEndpointAccess(
    args: AuthorizeVpcEndpointAccessCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<AuthorizeVpcEndpointAccessCommandOutput>;
  authorizeVpcEndpointAccess(
    args: AuthorizeVpcEndpointAccessCommandInput,
    cb: (err: any, data?: AuthorizeVpcEndpointAccessCommandOutput) => void
  ): void;
  authorizeVpcEndpointAccess(
    args: AuthorizeVpcEndpointAccessCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: AuthorizeVpcEndpointAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelDomainConfigChangeCommand}
   */
  cancelDomainConfigChange(
    args: CancelDomainConfigChangeCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CancelDomainConfigChangeCommandOutput>;
  cancelDomainConfigChange(
    args: CancelDomainConfigChangeCommandInput,
    cb: (err: any, data?: CancelDomainConfigChangeCommandOutput) => void
  ): void;
  cancelDomainConfigChange(
    args: CancelDomainConfigChangeCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CancelDomainConfigChangeCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelIngestionJobCommand}
   */
  cancelIngestionJob(
    args: CancelIngestionJobCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CancelIngestionJobCommandOutput>;
  cancelIngestionJob(
    args: CancelIngestionJobCommandInput,
    cb: (err: any, data?: CancelIngestionJobCommandOutput) => void
  ): void;
  cancelIngestionJob(
    args: CancelIngestionJobCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CancelIngestionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelServiceSoftwareUpdateCommand}
   */
  cancelServiceSoftwareUpdate(
    args: CancelServiceSoftwareUpdateCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CancelServiceSoftwareUpdateCommandOutput>;
  cancelServiceSoftwareUpdate(
    args: CancelServiceSoftwareUpdateCommandInput,
    cb: (err: any, data?: CancelServiceSoftwareUpdateCommandOutput) => void
  ): void;
  cancelServiceSoftwareUpdate(
    args: CancelServiceSoftwareUpdateCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CancelServiceSoftwareUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link CompareDomainConfigurationCommand}
   */
  compareDomainConfiguration(
    args: CompareDomainConfigurationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CompareDomainConfigurationCommandOutput>;
  compareDomainConfiguration(
    args: CompareDomainConfigurationCommandInput,
    cb: (err: any, data?: CompareDomainConfigurationCommandOutput) => void
  ): void;
  compareDomainConfiguration(
    args: CompareDomainConfigurationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CompareDomainConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApplicationCommand}
   */
  createApplication(
    args: CreateApplicationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreateApplicationCommandOutput>;
  createApplication(
    args: CreateApplicationCommandInput,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;
  createApplication(
    args: CreateApplicationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDomainCommand}
   */
  createDomain(
    args: CreateDomainCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreateDomainCommandOutput>;
  createDomain(
    args: CreateDomainCommandInput,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;
  createDomain(
    args: CreateDomainCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIndexCommand}
   */
  createIndex(
    args: CreateIndexCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreateIndexCommandOutput>;
  createIndex(
    args: CreateIndexCommandInput,
    cb: (err: any, data?: CreateIndexCommandOutput) => void
  ): void;
  createIndex(
    args: CreateIndexCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreateIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIngestionJobCommand}
   */
  createIngestionJob(
    args: CreateIngestionJobCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreateIngestionJobCommandOutput>;
  createIngestionJob(
    args: CreateIngestionJobCommandInput,
    cb: (err: any, data?: CreateIngestionJobCommandOutput) => void
  ): void;
  createIngestionJob(
    args: CreateIngestionJobCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreateIngestionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIngestionStreamCommand}
   */
  createIngestionStream(
    args: CreateIngestionStreamCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreateIngestionStreamCommandOutput>;
  createIngestionStream(
    args: CreateIngestionStreamCommandInput,
    cb: (err: any, data?: CreateIngestionStreamCommandOutput) => void
  ): void;
  createIngestionStream(
    args: CreateIngestionStreamCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreateIngestionStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOutboundConnectionCommand}
   */
  createOutboundConnection(
    args: CreateOutboundConnectionCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreateOutboundConnectionCommandOutput>;
  createOutboundConnection(
    args: CreateOutboundConnectionCommandInput,
    cb: (err: any, data?: CreateOutboundConnectionCommandOutput) => void
  ): void;
  createOutboundConnection(
    args: CreateOutboundConnectionCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreateOutboundConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePackageCommand}
   */
  createPackage(
    args: CreatePackageCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreatePackageCommandOutput>;
  createPackage(
    args: CreatePackageCommandInput,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;
  createPackage(
    args: CreatePackageCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcEndpointCommand}
   */
  createVpcEndpoint(
    args: CreateVpcEndpointCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<CreateVpcEndpointCommandOutput>;
  createVpcEndpoint(
    args: CreateVpcEndpointCommandInput,
    cb: (err: any, data?: CreateVpcEndpointCommandOutput) => void
  ): void;
  createVpcEndpoint(
    args: CreateVpcEndpointCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: CreateVpcEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationCommand}
   */
  deleteApplication(
    args: DeleteApplicationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteApplicationCommandOutput>;
  deleteApplication(
    args: DeleteApplicationCommandInput,
    cb: (err: any, data?: DeleteApplicationCommandOutput) => void
  ): void;
  deleteApplication(
    args: DeleteApplicationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataSourceCommand}
   */
  deleteDataSource(
    args: DeleteDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteDataSourceCommandOutput>;
  deleteDataSource(
    args: DeleteDataSourceCommandInput,
    cb: (err: any, data?: DeleteDataSourceCommandOutput) => void
  ): void;
  deleteDataSource(
    args: DeleteDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDirectQueryDataSourceCommand}
   */
  deleteDirectQueryDataSource(
    args: DeleteDirectQueryDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteDirectQueryDataSourceCommandOutput>;
  deleteDirectQueryDataSource(
    args: DeleteDirectQueryDataSourceCommandInput,
    cb: (err: any, data?: DeleteDirectQueryDataSourceCommandOutput) => void
  ): void;
  deleteDirectQueryDataSource(
    args: DeleteDirectQueryDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteDirectQueryDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDomainCommand}
   */
  deleteDomain(
    args: DeleteDomainCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteDomainCommandOutput>;
  deleteDomain(
    args: DeleteDomainCommandInput,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;
  deleteDomain(
    args: DeleteDomainCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInboundConnectionCommand}
   */
  deleteInboundConnection(
    args: DeleteInboundConnectionCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteInboundConnectionCommandOutput>;
  deleteInboundConnection(
    args: DeleteInboundConnectionCommandInput,
    cb: (err: any, data?: DeleteInboundConnectionCommandOutput) => void
  ): void;
  deleteInboundConnection(
    args: DeleteInboundConnectionCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteInboundConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIndexCommand}
   */
  deleteIndex(
    args: DeleteIndexCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteIndexCommandOutput>;
  deleteIndex(
    args: DeleteIndexCommandInput,
    cb: (err: any, data?: DeleteIndexCommandOutput) => void
  ): void;
  deleteIndex(
    args: DeleteIndexCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIngestionStreamCommand}
   */
  deleteIngestionStream(
    args: DeleteIngestionStreamCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteIngestionStreamCommandOutput>;
  deleteIngestionStream(
    args: DeleteIngestionStreamCommandInput,
    cb: (err: any, data?: DeleteIngestionStreamCommandOutput) => void
  ): void;
  deleteIngestionStream(
    args: DeleteIngestionStreamCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteIngestionStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOutboundConnectionCommand}
   */
  deleteOutboundConnection(
    args: DeleteOutboundConnectionCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteOutboundConnectionCommandOutput>;
  deleteOutboundConnection(
    args: DeleteOutboundConnectionCommandInput,
    cb: (err: any, data?: DeleteOutboundConnectionCommandOutput) => void
  ): void;
  deleteOutboundConnection(
    args: DeleteOutboundConnectionCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteOutboundConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePackageCommand}
   */
  deletePackage(
    args: DeletePackageCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeletePackageCommandOutput>;
  deletePackage(
    args: DeletePackageCommandInput,
    cb: (err: any, data?: DeletePackageCommandOutput) => void
  ): void;
  deletePackage(
    args: DeletePackageCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeletePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcEndpointCommand}
   */
  deleteVpcEndpoint(
    args: DeleteVpcEndpointCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeleteVpcEndpointCommandOutput>;
  deleteVpcEndpoint(
    args: DeleteVpcEndpointCommandInput,
    cb: (err: any, data?: DeleteVpcEndpointCommandOutput) => void
  ): void;
  deleteVpcEndpoint(
    args: DeleteVpcEndpointCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeleteVpcEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterCapabilityCommand}
   */
  deregisterCapability(
    args: DeregisterCapabilityCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DeregisterCapabilityCommandOutput>;
  deregisterCapability(
    args: DeregisterCapabilityCommandInput,
    cb: (err: any, data?: DeregisterCapabilityCommandOutput) => void
  ): void;
  deregisterCapability(
    args: DeregisterCapabilityCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DeregisterCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDataSourceAttachmentCommand}
   */
  describeDataSourceAttachment(
    args: DescribeDataSourceAttachmentCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDataSourceAttachmentCommandOutput>;
  describeDataSourceAttachment(
    args: DescribeDataSourceAttachmentCommandInput,
    cb: (err: any, data?: DescribeDataSourceAttachmentCommandOutput) => void
  ): void;
  describeDataSourceAttachment(
    args: DescribeDataSourceAttachmentCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDataSourceAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainCommand}
   */
  describeDomain(
    args: DescribeDomainCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainCommandOutput>;
  describeDomain(
    args: DescribeDomainCommandInput,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;
  describeDomain(
    args: DescribeDomainCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainAutoTunesCommand}
   */
  describeDomainAutoTunes(
    args: DescribeDomainAutoTunesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainAutoTunesCommandOutput>;
  describeDomainAutoTunes(
    args: DescribeDomainAutoTunesCommandInput,
    cb: (err: any, data?: DescribeDomainAutoTunesCommandOutput) => void
  ): void;
  describeDomainAutoTunes(
    args: DescribeDomainAutoTunesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainAutoTunesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainChangeProgressCommand}
   */
  describeDomainChangeProgress(
    args: DescribeDomainChangeProgressCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainChangeProgressCommandOutput>;
  describeDomainChangeProgress(
    args: DescribeDomainChangeProgressCommandInput,
    cb: (err: any, data?: DescribeDomainChangeProgressCommandOutput) => void
  ): void;
  describeDomainChangeProgress(
    args: DescribeDomainChangeProgressCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainChangeProgressCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainConfigCommand}
   */
  describeDomainConfig(
    args: DescribeDomainConfigCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainConfigCommandOutput>;
  describeDomainConfig(
    args: DescribeDomainConfigCommandInput,
    cb: (err: any, data?: DescribeDomainConfigCommandOutput) => void
  ): void;
  describeDomainConfig(
    args: DescribeDomainConfigCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainHealthCommand}
   */
  describeDomainHealth(
    args: DescribeDomainHealthCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainHealthCommandOutput>;
  describeDomainHealth(
    args: DescribeDomainHealthCommandInput,
    cb: (err: any, data?: DescribeDomainHealthCommandOutput) => void
  ): void;
  describeDomainHealth(
    args: DescribeDomainHealthCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainHealthCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainNodesCommand}
   */
  describeDomainNodes(
    args: DescribeDomainNodesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainNodesCommandOutput>;
  describeDomainNodes(
    args: DescribeDomainNodesCommandInput,
    cb: (err: any, data?: DescribeDomainNodesCommandOutput) => void
  ): void;
  describeDomainNodes(
    args: DescribeDomainNodesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainReplicationCommand}
   */
  describeDomainReplication(
    args: DescribeDomainReplicationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainReplicationCommandOutput>;
  describeDomainReplication(
    args: DescribeDomainReplicationCommandInput,
    cb: (err: any, data?: DescribeDomainReplicationCommandOutput) => void
  ): void;
  describeDomainReplication(
    args: DescribeDomainReplicationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainReplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainsCommand}
   */
  describeDomains(
    args: DescribeDomainsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDomainsCommandOutput>;
  describeDomains(
    args: DescribeDomainsCommandInput,
    cb: (err: any, data?: DescribeDomainsCommandOutput) => void
  ): void;
  describeDomains(
    args: DescribeDomainsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDryRunProgressCommand}
   */
  describeDryRunProgress(
    args: DescribeDryRunProgressCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeDryRunProgressCommandOutput>;
  describeDryRunProgress(
    args: DescribeDryRunProgressCommandInput,
    cb: (err: any, data?: DescribeDryRunProgressCommandOutput) => void
  ): void;
  describeDryRunProgress(
    args: DescribeDryRunProgressCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeDryRunProgressCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInboundConnectionsCommand}
   */
  describeInboundConnections(): Promise<DescribeInboundConnectionsCommandOutput>;
  describeInboundConnections(
    args: DescribeInboundConnectionsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeInboundConnectionsCommandOutput>;
  describeInboundConnections(
    args: DescribeInboundConnectionsCommandInput,
    cb: (err: any, data?: DescribeInboundConnectionsCommandOutput) => void
  ): void;
  describeInboundConnections(
    args: DescribeInboundConnectionsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeInboundConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInsightDetailsCommand}
   */
  describeInsightDetails(
    args: DescribeInsightDetailsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeInsightDetailsCommandOutput>;
  describeInsightDetails(
    args: DescribeInsightDetailsCommandInput,
    cb: (err: any, data?: DescribeInsightDetailsCommandOutput) => void
  ): void;
  describeInsightDetails(
    args: DescribeInsightDetailsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeInsightDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceTypeLimitsCommand}
   */
  describeInstanceTypeLimits(
    args: DescribeInstanceTypeLimitsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeInstanceTypeLimitsCommandOutput>;
  describeInstanceTypeLimits(
    args: DescribeInstanceTypeLimitsCommandInput,
    cb: (err: any, data?: DescribeInstanceTypeLimitsCommandOutput) => void
  ): void;
  describeInstanceTypeLimits(
    args: DescribeInstanceTypeLimitsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeInstanceTypeLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOutboundConnectionsCommand}
   */
  describeOutboundConnections(): Promise<DescribeOutboundConnectionsCommandOutput>;
  describeOutboundConnections(
    args: DescribeOutboundConnectionsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeOutboundConnectionsCommandOutput>;
  describeOutboundConnections(
    args: DescribeOutboundConnectionsCommandInput,
    cb: (err: any, data?: DescribeOutboundConnectionsCommandOutput) => void
  ): void;
  describeOutboundConnections(
    args: DescribeOutboundConnectionsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeOutboundConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePackagesCommand}
   */
  describePackages(): Promise<DescribePackagesCommandOutput>;
  describePackages(
    args: DescribePackagesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribePackagesCommandOutput>;
  describePackages(
    args: DescribePackagesCommandInput,
    cb: (err: any, data?: DescribePackagesCommandOutput) => void
  ): void;
  describePackages(
    args: DescribePackagesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribePackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedInstanceOfferingsCommand}
   */
  describeReservedInstanceOfferings(): Promise<DescribeReservedInstanceOfferingsCommandOutput>;
  describeReservedInstanceOfferings(
    args: DescribeReservedInstanceOfferingsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeReservedInstanceOfferingsCommandOutput>;
  describeReservedInstanceOfferings(
    args: DescribeReservedInstanceOfferingsCommandInput,
    cb: (err: any, data?: DescribeReservedInstanceOfferingsCommandOutput) => void
  ): void;
  describeReservedInstanceOfferings(
    args: DescribeReservedInstanceOfferingsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeReservedInstanceOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedInstancesCommand}
   */
  describeReservedInstances(): Promise<DescribeReservedInstancesCommandOutput>;
  describeReservedInstances(
    args: DescribeReservedInstancesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeReservedInstancesCommandOutput>;
  describeReservedInstances(
    args: DescribeReservedInstancesCommandInput,
    cb: (err: any, data?: DescribeReservedInstancesCommandOutput) => void
  ): void;
  describeReservedInstances(
    args: DescribeReservedInstancesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeReservedInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointsCommand}
   */
  describeVpcEndpoints(
    args: DescribeVpcEndpointsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DescribeVpcEndpointsCommandOutput>;
  describeVpcEndpoints(
    args: DescribeVpcEndpointsCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointsCommandOutput) => void
  ): void;
  describeVpcEndpoints(
    args: DescribeVpcEndpointsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachDataSourceCommand}
   */
  detachDataSource(
    args: DetachDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DetachDataSourceCommandOutput>;
  detachDataSource(
    args: DetachDataSourceCommandInput,
    cb: (err: any, data?: DetachDataSourceCommandOutput) => void
  ): void;
  detachDataSource(
    args: DetachDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DetachDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DissociatePackageCommand}
   */
  dissociatePackage(
    args: DissociatePackageCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DissociatePackageCommandOutput>;
  dissociatePackage(
    args: DissociatePackageCommandInput,
    cb: (err: any, data?: DissociatePackageCommandOutput) => void
  ): void;
  dissociatePackage(
    args: DissociatePackageCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DissociatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link DissociatePackagesCommand}
   */
  dissociatePackages(
    args: DissociatePackagesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<DissociatePackagesCommandOutput>;
  dissociatePackages(
    args: DissociatePackagesCommandInput,
    cb: (err: any, data?: DissociatePackagesCommandOutput) => void
  ): void;
  dissociatePackages(
    args: DissociatePackagesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: DissociatePackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link FailoverReplicationCommand}
   */
  failoverReplication(
    args: FailoverReplicationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<FailoverReplicationCommandOutput>;
  failoverReplication(
    args: FailoverReplicationCommandInput,
    cb: (err: any, data?: FailoverReplicationCommandOutput) => void
  ): void;
  failoverReplication(
    args: FailoverReplicationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: FailoverReplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApplicationCommand}
   */
  getApplication(
    args: GetApplicationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetApplicationCommandOutput>;
  getApplication(
    args: GetApplicationCommandInput,
    cb: (err: any, data?: GetApplicationCommandOutput) => void
  ): void;
  getApplication(
    args: GetApplicationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapabilityCommand}
   */
  getCapability(
    args: GetCapabilityCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetCapabilityCommandOutput>;
  getCapability(
    args: GetCapabilityCommandInput,
    cb: (err: any, data?: GetCapabilityCommandOutput) => void
  ): void;
  getCapability(
    args: GetCapabilityCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCompatibleVersionsCommand}
   */
  getCompatibleVersions(): Promise<GetCompatibleVersionsCommandOutput>;
  getCompatibleVersions(
    args: GetCompatibleVersionsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetCompatibleVersionsCommandOutput>;
  getCompatibleVersions(
    args: GetCompatibleVersionsCommandInput,
    cb: (err: any, data?: GetCompatibleVersionsCommandOutput) => void
  ): void;
  getCompatibleVersions(
    args: GetCompatibleVersionsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetCompatibleVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataSourceCommand}
   */
  getDataSource(
    args: GetDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetDataSourceCommandOutput>;
  getDataSource(
    args: GetDataSourceCommandInput,
    cb: (err: any, data?: GetDataSourceCommandOutput) => void
  ): void;
  getDataSource(
    args: GetDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDefaultApplicationSettingCommand}
   */
  getDefaultApplicationSetting(): Promise<GetDefaultApplicationSettingCommandOutput>;
  getDefaultApplicationSetting(
    args: GetDefaultApplicationSettingCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetDefaultApplicationSettingCommandOutput>;
  getDefaultApplicationSetting(
    args: GetDefaultApplicationSettingCommandInput,
    cb: (err: any, data?: GetDefaultApplicationSettingCommandOutput) => void
  ): void;
  getDefaultApplicationSetting(
    args: GetDefaultApplicationSettingCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetDefaultApplicationSettingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDirectQueryDataSourceCommand}
   */
  getDirectQueryDataSource(
    args: GetDirectQueryDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetDirectQueryDataSourceCommandOutput>;
  getDirectQueryDataSource(
    args: GetDirectQueryDataSourceCommandInput,
    cb: (err: any, data?: GetDirectQueryDataSourceCommandOutput) => void
  ): void;
  getDirectQueryDataSource(
    args: GetDirectQueryDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetDirectQueryDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDomainMaintenanceStatusCommand}
   */
  getDomainMaintenanceStatus(
    args: GetDomainMaintenanceStatusCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetDomainMaintenanceStatusCommandOutput>;
  getDomainMaintenanceStatus(
    args: GetDomainMaintenanceStatusCommandInput,
    cb: (err: any, data?: GetDomainMaintenanceStatusCommandOutput) => void
  ): void;
  getDomainMaintenanceStatus(
    args: GetDomainMaintenanceStatusCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetDomainMaintenanceStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIndexCommand}
   */
  getIndex(
    args: GetIndexCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetIndexCommandOutput>;
  getIndex(
    args: GetIndexCommandInput,
    cb: (err: any, data?: GetIndexCommandOutput) => void
  ): void;
  getIndex(
    args: GetIndexCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIngestionJobCommand}
   */
  getIngestionJob(
    args: GetIngestionJobCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetIngestionJobCommandOutput>;
  getIngestionJob(
    args: GetIngestionJobCommandInput,
    cb: (err: any, data?: GetIngestionJobCommandOutput) => void
  ): void;
  getIngestionJob(
    args: GetIngestionJobCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetIngestionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIngestionStreamCommand}
   */
  getIngestionStream(
    args: GetIngestionStreamCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetIngestionStreamCommandOutput>;
  getIngestionStream(
    args: GetIngestionStreamCommandInput,
    cb: (err: any, data?: GetIngestionStreamCommandOutput) => void
  ): void;
  getIngestionStream(
    args: GetIngestionStreamCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetIngestionStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMigrationCommand}
   */
  getMigration(
    args: GetMigrationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetMigrationCommandOutput>;
  getMigration(
    args: GetMigrationCommandInput,
    cb: (err: any, data?: GetMigrationCommandOutput) => void
  ): void;
  getMigration(
    args: GetMigrationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPackageVersionHistoryCommand}
   */
  getPackageVersionHistory(
    args: GetPackageVersionHistoryCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetPackageVersionHistoryCommandOutput>;
  getPackageVersionHistory(
    args: GetPackageVersionHistoryCommandInput,
    cb: (err: any, data?: GetPackageVersionHistoryCommandOutput) => void
  ): void;
  getPackageVersionHistory(
    args: GetPackageVersionHistoryCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetPackageVersionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUpgradeHistoryCommand}
   */
  getUpgradeHistory(
    args: GetUpgradeHistoryCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetUpgradeHistoryCommandOutput>;
  getUpgradeHistory(
    args: GetUpgradeHistoryCommandInput,
    cb: (err: any, data?: GetUpgradeHistoryCommandOutput) => void
  ): void;
  getUpgradeHistory(
    args: GetUpgradeHistoryCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetUpgradeHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUpgradeStatusCommand}
   */
  getUpgradeStatus(
    args: GetUpgradeStatusCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<GetUpgradeStatusCommandOutput>;
  getUpgradeStatus(
    args: GetUpgradeStatusCommandInput,
    cb: (err: any, data?: GetUpgradeStatusCommandOutput) => void
  ): void;
  getUpgradeStatus(
    args: GetUpgradeStatusCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: GetUpgradeStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link InsightFeedbackCommand}
   */
  insightFeedback(
    args: InsightFeedbackCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<InsightFeedbackCommandOutput>;
  insightFeedback(
    args: InsightFeedbackCommandInput,
    cb: (err: any, data?: InsightFeedbackCommandOutput) => void
  ): void;
  insightFeedback(
    args: InsightFeedbackCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: InsightFeedbackCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApplicationsCommand}
   */
  listApplications(): Promise<ListApplicationsCommandOutput>;
  listApplications(
    args: ListApplicationsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListApplicationsCommandOutput>;
  listApplications(
    args: ListApplicationsCommandInput,
    cb: (err: any, data?: ListApplicationsCommandOutput) => void
  ): void;
  listApplications(
    args: ListApplicationsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListApplicationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSourceAttachmentsCommand}
   */
  listDataSourceAttachments(
    args: ListDataSourceAttachmentsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListDataSourceAttachmentsCommandOutput>;
  listDataSourceAttachments(
    args: ListDataSourceAttachmentsCommandInput,
    cb: (err: any, data?: ListDataSourceAttachmentsCommandOutput) => void
  ): void;
  listDataSourceAttachments(
    args: ListDataSourceAttachmentsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListDataSourceAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataSourcesCommand}
   */
  listDataSources(
    args: ListDataSourcesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListDataSourcesCommandOutput>;
  listDataSources(
    args: ListDataSourcesCommandInput,
    cb: (err: any, data?: ListDataSourcesCommandOutput) => void
  ): void;
  listDataSources(
    args: ListDataSourcesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListDataSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDirectQueryDataSourcesCommand}
   */
  listDirectQueryDataSources(): Promise<ListDirectQueryDataSourcesCommandOutput>;
  listDirectQueryDataSources(
    args: ListDirectQueryDataSourcesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListDirectQueryDataSourcesCommandOutput>;
  listDirectQueryDataSources(
    args: ListDirectQueryDataSourcesCommandInput,
    cb: (err: any, data?: ListDirectQueryDataSourcesCommandOutput) => void
  ): void;
  listDirectQueryDataSources(
    args: ListDirectQueryDataSourcesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListDirectQueryDataSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainMaintenancesCommand}
   */
  listDomainMaintenances(
    args: ListDomainMaintenancesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListDomainMaintenancesCommandOutput>;
  listDomainMaintenances(
    args: ListDomainMaintenancesCommandInput,
    cb: (err: any, data?: ListDomainMaintenancesCommandOutput) => void
  ): void;
  listDomainMaintenances(
    args: ListDomainMaintenancesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListDomainMaintenancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainNamesCommand}
   */
  listDomainNames(): Promise<ListDomainNamesCommandOutput>;
  listDomainNames(
    args: ListDomainNamesCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListDomainNamesCommandOutput>;
  listDomainNames(
    args: ListDomainNamesCommandInput,
    cb: (err: any, data?: ListDomainNamesCommandOutput) => void
  ): void;
  listDomainNames(
    args: ListDomainNamesCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListDomainNamesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainsForPackageCommand}
   */
  listDomainsForPackage(
    args: ListDomainsForPackageCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListDomainsForPackageCommandOutput>;
  listDomainsForPackage(
    args: ListDomainsForPackageCommandInput,
    cb: (err: any, data?: ListDomainsForPackageCommandOutput) => void
  ): void;
  listDomainsForPackage(
    args: ListDomainsForPackageCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListDomainsForPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIngestionJobsCommand}
   */
  listIngestionJobs(
    args: ListIngestionJobsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListIngestionJobsCommandOutput>;
  listIngestionJobs(
    args: ListIngestionJobsCommandInput,
    cb: (err: any, data?: ListIngestionJobsCommandOutput) => void
  ): void;
  listIngestionJobs(
    args: ListIngestionJobsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListIngestionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIngestionStreamsCommand}
   */
  listIngestionStreams(
    args: ListIngestionStreamsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListIngestionStreamsCommandOutput>;
  listIngestionStreams(
    args: ListIngestionStreamsCommandInput,
    cb: (err: any, data?: ListIngestionStreamsCommandOutput) => void
  ): void;
  listIngestionStreams(
    args: ListIngestionStreamsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListIngestionStreamsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInsightsCommand}
   */
  listInsights(
    args: ListInsightsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListInsightsCommandOutput>;
  listInsights(
    args: ListInsightsCommandInput,
    cb: (err: any, data?: ListInsightsCommandOutput) => void
  ): void;
  listInsights(
    args: ListInsightsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInstanceTypeDetailsCommand}
   */
  listInstanceTypeDetails(
    args: ListInstanceTypeDetailsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListInstanceTypeDetailsCommandOutput>;
  listInstanceTypeDetails(
    args: ListInstanceTypeDetailsCommandInput,
    cb: (err: any, data?: ListInstanceTypeDetailsCommandOutput) => void
  ): void;
  listInstanceTypeDetails(
    args: ListInstanceTypeDetailsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListInstanceTypeDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMigrationsCommand}
   */
  listMigrations(
    args: ListMigrationsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListMigrationsCommandOutput>;
  listMigrations(
    args: ListMigrationsCommandInput,
    cb: (err: any, data?: ListMigrationsCommandOutput) => void
  ): void;
  listMigrations(
    args: ListMigrationsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListMigrationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPackagesForDomainCommand}
   */
  listPackagesForDomain(
    args: ListPackagesForDomainCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListPackagesForDomainCommandOutput>;
  listPackagesForDomain(
    args: ListPackagesForDomainCommandInput,
    cb: (err: any, data?: ListPackagesForDomainCommandOutput) => void
  ): void;
  listPackagesForDomain(
    args: ListPackagesForDomainCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListPackagesForDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link ListScheduledActionsCommand}
   */
  listScheduledActions(
    args: ListScheduledActionsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListScheduledActionsCommandOutput>;
  listScheduledActions(
    args: ListScheduledActionsCommandInput,
    cb: (err: any, data?: ListScheduledActionsCommandOutput) => void
  ): void;
  listScheduledActions(
    args: ListScheduledActionsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListScheduledActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsCommand}
   */
  listTags(
    args: ListTagsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListTagsCommandOutput>;
  listTags(
    args: ListTagsCommandInput,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;
  listTags(
    args: ListTagsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVersionsCommand}
   */
  listVersions(): Promise<ListVersionsCommandOutput>;
  listVersions(
    args: ListVersionsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListVersionsCommandOutput>;
  listVersions(
    args: ListVersionsCommandInput,
    cb: (err: any, data?: ListVersionsCommandOutput) => void
  ): void;
  listVersions(
    args: ListVersionsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVpcEndpointAccessCommand}
   */
  listVpcEndpointAccess(
    args: ListVpcEndpointAccessCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListVpcEndpointAccessCommandOutput>;
  listVpcEndpointAccess(
    args: ListVpcEndpointAccessCommandInput,
    cb: (err: any, data?: ListVpcEndpointAccessCommandOutput) => void
  ): void;
  listVpcEndpointAccess(
    args: ListVpcEndpointAccessCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListVpcEndpointAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVpcEndpointsCommand}
   */
  listVpcEndpoints(): Promise<ListVpcEndpointsCommandOutput>;
  listVpcEndpoints(
    args: ListVpcEndpointsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListVpcEndpointsCommandOutput>;
  listVpcEndpoints(
    args: ListVpcEndpointsCommandInput,
    cb: (err: any, data?: ListVpcEndpointsCommandOutput) => void
  ): void;
  listVpcEndpoints(
    args: ListVpcEndpointsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListVpcEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVpcEndpointsForDomainCommand}
   */
  listVpcEndpointsForDomain(
    args: ListVpcEndpointsForDomainCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<ListVpcEndpointsForDomainCommandOutput>;
  listVpcEndpointsForDomain(
    args: ListVpcEndpointsForDomainCommandInput,
    cb: (err: any, data?: ListVpcEndpointsForDomainCommandOutput) => void
  ): void;
  listVpcEndpointsForDomain(
    args: ListVpcEndpointsForDomainCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: ListVpcEndpointsForDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link PurchaseReservedInstanceOfferingCommand}
   */
  purchaseReservedInstanceOffering(
    args: PurchaseReservedInstanceOfferingCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<PurchaseReservedInstanceOfferingCommandOutput>;
  purchaseReservedInstanceOffering(
    args: PurchaseReservedInstanceOfferingCommandInput,
    cb: (err: any, data?: PurchaseReservedInstanceOfferingCommandOutput) => void
  ): void;
  purchaseReservedInstanceOffering(
    args: PurchaseReservedInstanceOfferingCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: PurchaseReservedInstanceOfferingCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDefaultApplicationSettingCommand}
   */
  putDefaultApplicationSetting(
    args: PutDefaultApplicationSettingCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<PutDefaultApplicationSettingCommandOutput>;
  putDefaultApplicationSetting(
    args: PutDefaultApplicationSettingCommandInput,
    cb: (err: any, data?: PutDefaultApplicationSettingCommandOutput) => void
  ): void;
  putDefaultApplicationSetting(
    args: PutDefaultApplicationSettingCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: PutDefaultApplicationSettingCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterCapabilityCommand}
   */
  registerCapability(
    args: RegisterCapabilityCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<RegisterCapabilityCommandOutput>;
  registerCapability(
    args: RegisterCapabilityCommandInput,
    cb: (err: any, data?: RegisterCapabilityCommandOutput) => void
  ): void;
  registerCapability(
    args: RegisterCapabilityCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: RegisterCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectInboundConnectionCommand}
   */
  rejectInboundConnection(
    args: RejectInboundConnectionCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<RejectInboundConnectionCommandOutput>;
  rejectInboundConnection(
    args: RejectInboundConnectionCommandInput,
    cb: (err: any, data?: RejectInboundConnectionCommandOutput) => void
  ): void;
  rejectInboundConnection(
    args: RejectInboundConnectionCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: RejectInboundConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveReplicationPeerCommand}
   */
  removeReplicationPeer(
    args: RemoveReplicationPeerCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<RemoveReplicationPeerCommandOutput>;
  removeReplicationPeer(
    args: RemoveReplicationPeerCommandInput,
    cb: (err: any, data?: RemoveReplicationPeerCommandOutput) => void
  ): void;
  removeReplicationPeer(
    args: RemoveReplicationPeerCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: RemoveReplicationPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveTagsCommand}
   */
  removeTags(
    args: RemoveTagsCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<RemoveTagsCommandOutput>;
  removeTags(
    args: RemoveTagsCommandInput,
    cb: (err: any, data?: RemoveTagsCommandOutput) => void
  ): void;
  removeTags(
    args: RemoveTagsCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: RemoveTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeVpcEndpointAccessCommand}
   */
  revokeVpcEndpointAccess(
    args: RevokeVpcEndpointAccessCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<RevokeVpcEndpointAccessCommandOutput>;
  revokeVpcEndpointAccess(
    args: RevokeVpcEndpointAccessCommandInput,
    cb: (err: any, data?: RevokeVpcEndpointAccessCommandOutput) => void
  ): void;
  revokeVpcEndpointAccess(
    args: RevokeVpcEndpointAccessCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: RevokeVpcEndpointAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link RollbackServiceSoftwareUpdateCommand}
   */
  rollbackServiceSoftwareUpdate(
    args: RollbackServiceSoftwareUpdateCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<RollbackServiceSoftwareUpdateCommandOutput>;
  rollbackServiceSoftwareUpdate(
    args: RollbackServiceSoftwareUpdateCommandInput,
    cb: (err: any, data?: RollbackServiceSoftwareUpdateCommandOutput) => void
  ): void;
  rollbackServiceSoftwareUpdate(
    args: RollbackServiceSoftwareUpdateCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: RollbackServiceSoftwareUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDomainMaintenanceCommand}
   */
  startDomainMaintenance(
    args: StartDomainMaintenanceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<StartDomainMaintenanceCommandOutput>;
  startDomainMaintenance(
    args: StartDomainMaintenanceCommandInput,
    cb: (err: any, data?: StartDomainMaintenanceCommandOutput) => void
  ): void;
  startDomainMaintenance(
    args: StartDomainMaintenanceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: StartDomainMaintenanceCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMigrationCommand}
   */
  startMigration(
    args: StartMigrationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<StartMigrationCommandOutput>;
  startMigration(
    args: StartMigrationCommandInput,
    cb: (err: any, data?: StartMigrationCommandOutput) => void
  ): void;
  startMigration(
    args: StartMigrationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: StartMigrationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartServiceSoftwareUpdateCommand}
   */
  startServiceSoftwareUpdate(
    args: StartServiceSoftwareUpdateCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<StartServiceSoftwareUpdateCommandOutput>;
  startServiceSoftwareUpdate(
    args: StartServiceSoftwareUpdateCommandInput,
    cb: (err: any, data?: StartServiceSoftwareUpdateCommandOutput) => void
  ): void;
  startServiceSoftwareUpdate(
    args: StartServiceSoftwareUpdateCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: StartServiceSoftwareUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link SwitchoverReplicationCommand}
   */
  switchoverReplication(
    args: SwitchoverReplicationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<SwitchoverReplicationCommandOutput>;
  switchoverReplication(
    args: SwitchoverReplicationCommandInput,
    cb: (err: any, data?: SwitchoverReplicationCommandOutput) => void
  ): void;
  switchoverReplication(
    args: SwitchoverReplicationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: SwitchoverReplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateApplicationCommand}
   */
  updateApplication(
    args: UpdateApplicationCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateApplicationCommandOutput>;
  updateApplication(
    args: UpdateApplicationCommandInput,
    cb: (err: any, data?: UpdateApplicationCommandOutput) => void
  ): void;
  updateApplication(
    args: UpdateApplicationCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCloneCommand}
   */
  updateClone(
    args: UpdateCloneCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateCloneCommandOutput>;
  updateClone(
    args: UpdateCloneCommandInput,
    cb: (err: any, data?: UpdateCloneCommandOutput) => void
  ): void;
  updateClone(
    args: UpdateCloneCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateCloneCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataSourceCommand}
   */
  updateDataSource(
    args: UpdateDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateDataSourceCommandOutput>;
  updateDataSource(
    args: UpdateDataSourceCommandInput,
    cb: (err: any, data?: UpdateDataSourceCommandOutput) => void
  ): void;
  updateDataSource(
    args: UpdateDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDirectQueryDataSourceCommand}
   */
  updateDirectQueryDataSource(
    args: UpdateDirectQueryDataSourceCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateDirectQueryDataSourceCommandOutput>;
  updateDirectQueryDataSource(
    args: UpdateDirectQueryDataSourceCommandInput,
    cb: (err: any, data?: UpdateDirectQueryDataSourceCommandOutput) => void
  ): void;
  updateDirectQueryDataSource(
    args: UpdateDirectQueryDataSourceCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateDirectQueryDataSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDomainConfigCommand}
   */
  updateDomainConfig(
    args: UpdateDomainConfigCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateDomainConfigCommandOutput>;
  updateDomainConfig(
    args: UpdateDomainConfigCommandInput,
    cb: (err: any, data?: UpdateDomainConfigCommandOutput) => void
  ): void;
  updateDomainConfig(
    args: UpdateDomainConfigCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateDomainConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateIndexCommand}
   */
  updateIndex(
    args: UpdateIndexCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateIndexCommandOutput>;
  updateIndex(
    args: UpdateIndexCommandInput,
    cb: (err: any, data?: UpdateIndexCommandOutput) => void
  ): void;
  updateIndex(
    args: UpdateIndexCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateIndexCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePackageCommand}
   */
  updatePackage(
    args: UpdatePackageCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdatePackageCommandOutput>;
  updatePackage(
    args: UpdatePackageCommandInput,
    cb: (err: any, data?: UpdatePackageCommandOutput) => void
  ): void;
  updatePackage(
    args: UpdatePackageCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePackageScopeCommand}
   */
  updatePackageScope(
    args: UpdatePackageScopeCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdatePackageScopeCommandOutput>;
  updatePackageScope(
    args: UpdatePackageScopeCommandInput,
    cb: (err: any, data?: UpdatePackageScopeCommandOutput) => void
  ): void;
  updatePackageScope(
    args: UpdatePackageScopeCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdatePackageScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateScheduledActionCommand}
   */
  updateScheduledAction(
    args: UpdateScheduledActionCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateScheduledActionCommandOutput>;
  updateScheduledAction(
    args: UpdateScheduledActionCommandInput,
    cb: (err: any, data?: UpdateScheduledActionCommandOutput) => void
  ): void;
  updateScheduledAction(
    args: UpdateScheduledActionCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateScheduledActionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateVpcEndpointCommand}
   */
  updateVpcEndpoint(
    args: UpdateVpcEndpointCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpdateVpcEndpointCommandOutput>;
  updateVpcEndpoint(
    args: UpdateVpcEndpointCommandInput,
    cb: (err: any, data?: UpdateVpcEndpointCommandOutput) => void
  ): void;
  updateVpcEndpoint(
    args: UpdateVpcEndpointCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpdateVpcEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link UpgradeDomainCommand}
   */
  upgradeDomain(
    args: UpgradeDomainCommandInput,
    options?: OpenSearchRequestOptions
  ): Promise<UpgradeDomainCommandOutput>;
  upgradeDomain(
    args: UpgradeDomainCommandInput,
    cb: (err: any, data?: UpgradeDomainCommandOutput) => void
  ): void;
  upgradeDomain(
    args: UpgradeDomainCommandInput,
    options: OpenSearchRequestOptions,
    cb: (err: any, data?: UpgradeDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainAutoTunesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeDomainAutoTunesCommandOutput}.
   */
  paginateDescribeDomainAutoTunes(
    args: DescribeDomainAutoTunesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeDomainAutoTunesCommandOutput>;

  /**
   * @see {@link DescribeInboundConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInboundConnectionsCommandOutput}.
   */
  paginateDescribeInboundConnections(
    args?: DescribeInboundConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeInboundConnectionsCommandOutput>;

  /**
   * @see {@link DescribeOutboundConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeOutboundConnectionsCommandOutput}.
   */
  paginateDescribeOutboundConnections(
    args?: DescribeOutboundConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeOutboundConnectionsCommandOutput>;

  /**
   * @see {@link DescribePackagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribePackagesCommandOutput}.
   */
  paginateDescribePackages(
    args?: DescribePackagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribePackagesCommandOutput>;

  /**
   * @see {@link DescribeReservedInstanceOfferingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReservedInstanceOfferingsCommandOutput}.
   */
  paginateDescribeReservedInstanceOfferings(
    args?: DescribeReservedInstanceOfferingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeReservedInstanceOfferingsCommandOutput>;

  /**
   * @see {@link DescribeReservedInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReservedInstancesCommandOutput}.
   */
  paginateDescribeReservedInstances(
    args?: DescribeReservedInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeReservedInstancesCommandOutput>;

  /**
   * @see {@link GetPackageVersionHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetPackageVersionHistoryCommandOutput}.
   */
  paginateGetPackageVersionHistory(
    args: GetPackageVersionHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetPackageVersionHistoryCommandOutput>;

  /**
   * @see {@link GetUpgradeHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetUpgradeHistoryCommandOutput}.
   */
  paginateGetUpgradeHistory(
    args: GetUpgradeHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetUpgradeHistoryCommandOutput>;

  /**
   * @see {@link ListApplicationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApplicationsCommandOutput}.
   */
  paginateListApplications(
    args?: ListApplicationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["ApplicationSummaries"]>[number]>;

  /**
   * @see {@link ListDomainMaintenancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainMaintenancesCommandOutput}.
   */
  paginateListDomainMaintenances(
    args: ListDomainMaintenancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDomainMaintenancesCommandOutput>;

  /**
   * @see {@link ListDomainsForPackageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainsForPackageCommandOutput}.
   */
  paginateListDomainsForPackage(
    args: ListDomainsForPackageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDomainsForPackageCommandOutput>;

  /**
   * @see {@link ListIngestionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIngestionJobsCommandOutput}.
   */
  paginateListIngestionJobs(
    args: ListIngestionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIngestionJobsCommandOutput, NonNullable<ListIngestionJobsCommandOutput["IngestionJobSummaries"]>[number]>;

  /**
   * @see {@link ListIngestionStreamsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIngestionStreamsCommandOutput}.
   */
  paginateListIngestionStreams(
    args: ListIngestionStreamsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIngestionStreamsCommandOutput, NonNullable<ListIngestionStreamsCommandOutput["IngestionStreamSummaries"]>[number]>;

  /**
   * @see {@link ListInstanceTypeDetailsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInstanceTypeDetailsCommandOutput}.
   */
  paginateListInstanceTypeDetails(
    args: ListInstanceTypeDetailsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListInstanceTypeDetailsCommandOutput>;

  /**
   * @see {@link ListPackagesForDomainCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPackagesForDomainCommandOutput}.
   */
  paginateListPackagesForDomain(
    args: ListPackagesForDomainCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPackagesForDomainCommandOutput>;

  /**
   * @see {@link ListScheduledActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListScheduledActionsCommandOutput}.
   */
  paginateListScheduledActions(
    args: ListScheduledActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListScheduledActionsCommandOutput>;

  /**
   * @see {@link ListVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListVersionsCommandOutput}.
   */
  paginateListVersions(
    args?: ListVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListVersionsCommandOutput>;
}

/**
 * Use the Amazon OpenSearch Service configuration API to create, configure, and manage OpenSearch Service domains. The endpoint for
 * configuration service requests is Region specific: es.*region*.amazonaws.com. For example, es.us-east-1.amazonaws.com. For a current
 * list of supported Regions and endpoints, see [Amazon Web Services service
 * endpoints](https://docs.aws.amazon.com/general/latest/gr/rande.html#service-regions).
 *
 * @public
 */
export class OpenSearch extends OpenSearchClient implements OpenSearch {}
createAggregatedClient(commands, OpenSearch, { paginators });
