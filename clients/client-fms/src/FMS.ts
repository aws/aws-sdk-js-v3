// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AssociateAdminAccountCommandInput,
  type AssociateAdminAccountCommandOutput,
  AssociateAdminAccountCommand,
} from "./commands/AssociateAdminAccountCommand";
import {
  type AssociateThirdPartyFirewallCommandInput,
  type AssociateThirdPartyFirewallCommandOutput,
  AssociateThirdPartyFirewallCommand,
} from "./commands/AssociateThirdPartyFirewallCommand";
import {
  type BatchAssociateResourceCommandInput,
  type BatchAssociateResourceCommandOutput,
  BatchAssociateResourceCommand,
} from "./commands/BatchAssociateResourceCommand";
import {
  type BatchDisassociateResourceCommandInput,
  type BatchDisassociateResourceCommandOutput,
  BatchDisassociateResourceCommand,
} from "./commands/BatchDisassociateResourceCommand";
import {
  type DeleteAppsListCommandInput,
  type DeleteAppsListCommandOutput,
  DeleteAppsListCommand,
} from "./commands/DeleteAppsListCommand";
import {
  type DeleteNotificationChannelCommandInput,
  type DeleteNotificationChannelCommandOutput,
  DeleteNotificationChannelCommand,
} from "./commands/DeleteNotificationChannelCommand";
import {
  type DeletePolicyCommandInput,
  type DeletePolicyCommandOutput,
  DeletePolicyCommand,
} from "./commands/DeletePolicyCommand";
import {
  type DeleteProtocolsListCommandInput,
  type DeleteProtocolsListCommandOutput,
  DeleteProtocolsListCommand,
} from "./commands/DeleteProtocolsListCommand";
import {
  type DeleteResourceSetCommandInput,
  type DeleteResourceSetCommandOutput,
  DeleteResourceSetCommand,
} from "./commands/DeleteResourceSetCommand";
import {
  type DisassociateAdminAccountCommandInput,
  type DisassociateAdminAccountCommandOutput,
  DisassociateAdminAccountCommand,
} from "./commands/DisassociateAdminAccountCommand";
import {
  type DisassociateThirdPartyFirewallCommandInput,
  type DisassociateThirdPartyFirewallCommandOutput,
  DisassociateThirdPartyFirewallCommand,
} from "./commands/DisassociateThirdPartyFirewallCommand";
import {
  type GetAdminAccountCommandInput,
  type GetAdminAccountCommandOutput,
  GetAdminAccountCommand,
} from "./commands/GetAdminAccountCommand";
import {
  type GetAdminScopeCommandInput,
  type GetAdminScopeCommandOutput,
  GetAdminScopeCommand,
} from "./commands/GetAdminScopeCommand";
import {
  type GetAppsListCommandInput,
  type GetAppsListCommandOutput,
  GetAppsListCommand,
} from "./commands/GetAppsListCommand";
import {
  type GetComplianceDetailCommandInput,
  type GetComplianceDetailCommandOutput,
  GetComplianceDetailCommand,
} from "./commands/GetComplianceDetailCommand";
import {
  type GetNotificationChannelCommandInput,
  type GetNotificationChannelCommandOutput,
  GetNotificationChannelCommand,
} from "./commands/GetNotificationChannelCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import {
  type GetProtectionStatusCommandInput,
  type GetProtectionStatusCommandOutput,
  GetProtectionStatusCommand,
} from "./commands/GetProtectionStatusCommand";
import {
  type GetProtocolsListCommandInput,
  type GetProtocolsListCommandOutput,
  GetProtocolsListCommand,
} from "./commands/GetProtocolsListCommand";
import {
  type GetResourceSetCommandInput,
  type GetResourceSetCommandOutput,
  GetResourceSetCommand,
} from "./commands/GetResourceSetCommand";
import {
  type GetThirdPartyFirewallAssociationStatusCommandInput,
  type GetThirdPartyFirewallAssociationStatusCommandOutput,
  GetThirdPartyFirewallAssociationStatusCommand,
} from "./commands/GetThirdPartyFirewallAssociationStatusCommand";
import {
  type GetViolationDetailsCommandInput,
  type GetViolationDetailsCommandOutput,
  GetViolationDetailsCommand,
} from "./commands/GetViolationDetailsCommand";
import {
  type ListAdminAccountsForOrganizationCommandInput,
  type ListAdminAccountsForOrganizationCommandOutput,
  ListAdminAccountsForOrganizationCommand,
} from "./commands/ListAdminAccountsForOrganizationCommand";
import {
  type ListAdminsManagingAccountCommandInput,
  type ListAdminsManagingAccountCommandOutput,
  ListAdminsManagingAccountCommand,
} from "./commands/ListAdminsManagingAccountCommand";
import {
  type ListAppsListsCommandInput,
  type ListAppsListsCommandOutput,
  ListAppsListsCommand,
} from "./commands/ListAppsListsCommand";
import {
  type ListComplianceStatusCommandInput,
  type ListComplianceStatusCommandOutput,
  ListComplianceStatusCommand,
} from "./commands/ListComplianceStatusCommand";
import {
  type ListDiscoveredResourcesCommandInput,
  type ListDiscoveredResourcesCommandOutput,
  ListDiscoveredResourcesCommand,
} from "./commands/ListDiscoveredResourcesCommand";
import {
  type ListMemberAccountsCommandInput,
  type ListMemberAccountsCommandOutput,
  ListMemberAccountsCommand,
} from "./commands/ListMemberAccountsCommand";
import {
  type ListPoliciesCommandInput,
  type ListPoliciesCommandOutput,
  ListPoliciesCommand,
} from "./commands/ListPoliciesCommand";
import {
  type ListProtocolsListsCommandInput,
  type ListProtocolsListsCommandOutput,
  ListProtocolsListsCommand,
} from "./commands/ListProtocolsListsCommand";
import {
  type ListResourceSetResourcesCommandInput,
  type ListResourceSetResourcesCommandOutput,
  ListResourceSetResourcesCommand,
} from "./commands/ListResourceSetResourcesCommand";
import {
  type ListResourceSetsCommandInput,
  type ListResourceSetsCommandOutput,
  ListResourceSetsCommand,
} from "./commands/ListResourceSetsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListThirdPartyFirewallFirewallPoliciesCommandInput,
  type ListThirdPartyFirewallFirewallPoliciesCommandOutput,
  ListThirdPartyFirewallFirewallPoliciesCommand,
} from "./commands/ListThirdPartyFirewallFirewallPoliciesCommand";
import {
  type PutAdminAccountCommandInput,
  type PutAdminAccountCommandOutput,
  PutAdminAccountCommand,
} from "./commands/PutAdminAccountCommand";
import {
  type PutAppsListCommandInput,
  type PutAppsListCommandOutput,
  PutAppsListCommand,
} from "./commands/PutAppsListCommand";
import {
  type PutNotificationChannelCommandInput,
  type PutNotificationChannelCommandOutput,
  PutNotificationChannelCommand,
} from "./commands/PutNotificationChannelCommand";
import { type PutPolicyCommandInput, type PutPolicyCommandOutput, PutPolicyCommand } from "./commands/PutPolicyCommand";
import {
  type PutProtocolsListCommandInput,
  type PutProtocolsListCommandOutput,
  PutProtocolsListCommand,
} from "./commands/PutProtocolsListCommand";
import {
  type PutResourceSetCommandInput,
  type PutResourceSetCommandOutput,
  PutResourceSetCommand,
} from "./commands/PutResourceSetCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import { FMSClient } from "./FMSClient";
import { paginateListAdminAccountsForOrganization } from "./pagination/ListAdminAccountsForOrganizationPaginator";
import { paginateListAdminsManagingAccount } from "./pagination/ListAdminsManagingAccountPaginator";
import { paginateListAppsLists } from "./pagination/ListAppsListsPaginator";
import { paginateListComplianceStatus } from "./pagination/ListComplianceStatusPaginator";
import { paginateListMemberAccounts } from "./pagination/ListMemberAccountsPaginator";
import { paginateListPolicies } from "./pagination/ListPoliciesPaginator";
import { paginateListProtocolsLists } from "./pagination/ListProtocolsListsPaginator";
import {
  paginateListThirdPartyFirewallFirewallPolicies,
} from "./pagination/ListThirdPartyFirewallFirewallPoliciesPaginator";

const commands = {
  AssociateAdminAccountCommand,
  AssociateThirdPartyFirewallCommand,
  BatchAssociateResourceCommand,
  BatchDisassociateResourceCommand,
  DeleteAppsListCommand,
  DeleteNotificationChannelCommand,
  DeletePolicyCommand,
  DeleteProtocolsListCommand,
  DeleteResourceSetCommand,
  DisassociateAdminAccountCommand,
  DisassociateThirdPartyFirewallCommand,
  GetAdminAccountCommand,
  GetAdminScopeCommand,
  GetAppsListCommand,
  GetComplianceDetailCommand,
  GetNotificationChannelCommand,
  GetPolicyCommand,
  GetProtectionStatusCommand,
  GetProtocolsListCommand,
  GetResourceSetCommand,
  GetThirdPartyFirewallAssociationStatusCommand,
  GetViolationDetailsCommand,
  ListAdminAccountsForOrganizationCommand,
  ListAdminsManagingAccountCommand,
  ListAppsListsCommand,
  ListComplianceStatusCommand,
  ListDiscoveredResourcesCommand,
  ListMemberAccountsCommand,
  ListPoliciesCommand,
  ListProtocolsListsCommand,
  ListResourceSetResourcesCommand,
  ListResourceSetsCommand,
  ListTagsForResourceCommand,
  ListThirdPartyFirewallFirewallPoliciesCommand,
  PutAdminAccountCommand,
  PutAppsListCommand,
  PutNotificationChannelCommand,
  PutPolicyCommand,
  PutProtocolsListCommand,
  PutResourceSetCommand,
  TagResourceCommand,
  UntagResourceCommand,
};
const paginators = {
  paginateListAdminAccountsForOrganization,
  paginateListAdminsManagingAccount,
  paginateListAppsLists,
  paginateListComplianceStatus,
  paginateListMemberAccounts,
  paginateListPolicies,
  paginateListProtocolsLists,
  paginateListThirdPartyFirewallFirewallPolicies,
};

/**
 * @public
 */
export interface FMSRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface FMS {
  /**
   * @see {@link AssociateAdminAccountCommand}
   */
  associateAdminAccount(
    args: AssociateAdminAccountCommandInput,
    options?: FMSRequestOptions
  ): Promise<AssociateAdminAccountCommandOutput>;
  associateAdminAccount(
    args: AssociateAdminAccountCommandInput,
    cb: (err: any, data?: AssociateAdminAccountCommandOutput) => void
  ): void;
  associateAdminAccount(
    args: AssociateAdminAccountCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: AssociateAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateThirdPartyFirewallCommand}
   */
  associateThirdPartyFirewall(
    args: AssociateThirdPartyFirewallCommandInput,
    options?: FMSRequestOptions
  ): Promise<AssociateThirdPartyFirewallCommandOutput>;
  associateThirdPartyFirewall(
    args: AssociateThirdPartyFirewallCommandInput,
    cb: (err: any, data?: AssociateThirdPartyFirewallCommandOutput) => void
  ): void;
  associateThirdPartyFirewall(
    args: AssociateThirdPartyFirewallCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: AssociateThirdPartyFirewallCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchAssociateResourceCommand}
   */
  batchAssociateResource(
    args: BatchAssociateResourceCommandInput,
    options?: FMSRequestOptions
  ): Promise<BatchAssociateResourceCommandOutput>;
  batchAssociateResource(
    args: BatchAssociateResourceCommandInput,
    cb: (err: any, data?: BatchAssociateResourceCommandOutput) => void
  ): void;
  batchAssociateResource(
    args: BatchAssociateResourceCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: BatchAssociateResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDisassociateResourceCommand}
   */
  batchDisassociateResource(
    args: BatchDisassociateResourceCommandInput,
    options?: FMSRequestOptions
  ): Promise<BatchDisassociateResourceCommandOutput>;
  batchDisassociateResource(
    args: BatchDisassociateResourceCommandInput,
    cb: (err: any, data?: BatchDisassociateResourceCommandOutput) => void
  ): void;
  batchDisassociateResource(
    args: BatchDisassociateResourceCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: BatchDisassociateResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAppsListCommand}
   */
  deleteAppsList(
    args: DeleteAppsListCommandInput,
    options?: FMSRequestOptions
  ): Promise<DeleteAppsListCommandOutput>;
  deleteAppsList(
    args: DeleteAppsListCommandInput,
    cb: (err: any, data?: DeleteAppsListCommandOutput) => void
  ): void;
  deleteAppsList(
    args: DeleteAppsListCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: DeleteAppsListCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNotificationChannelCommand}
   */
  deleteNotificationChannel(): Promise<DeleteNotificationChannelCommandOutput>;
  deleteNotificationChannel(
    args: DeleteNotificationChannelCommandInput,
    options?: FMSRequestOptions
  ): Promise<DeleteNotificationChannelCommandOutput>;
  deleteNotificationChannel(
    args: DeleteNotificationChannelCommandInput,
    cb: (err: any, data?: DeleteNotificationChannelCommandOutput) => void
  ): void;
  deleteNotificationChannel(
    args: DeleteNotificationChannelCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: DeleteNotificationChannelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: FMSRequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProtocolsListCommand}
   */
  deleteProtocolsList(
    args: DeleteProtocolsListCommandInput,
    options?: FMSRequestOptions
  ): Promise<DeleteProtocolsListCommandOutput>;
  deleteProtocolsList(
    args: DeleteProtocolsListCommandInput,
    cb: (err: any, data?: DeleteProtocolsListCommandOutput) => void
  ): void;
  deleteProtocolsList(
    args: DeleteProtocolsListCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: DeleteProtocolsListCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourceSetCommand}
   */
  deleteResourceSet(
    args: DeleteResourceSetCommandInput,
    options?: FMSRequestOptions
  ): Promise<DeleteResourceSetCommandOutput>;
  deleteResourceSet(
    args: DeleteResourceSetCommandInput,
    cb: (err: any, data?: DeleteResourceSetCommandOutput) => void
  ): void;
  deleteResourceSet(
    args: DeleteResourceSetCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: DeleteResourceSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateAdminAccountCommand}
   */
  disassociateAdminAccount(): Promise<DisassociateAdminAccountCommandOutput>;
  disassociateAdminAccount(
    args: DisassociateAdminAccountCommandInput,
    options?: FMSRequestOptions
  ): Promise<DisassociateAdminAccountCommandOutput>;
  disassociateAdminAccount(
    args: DisassociateAdminAccountCommandInput,
    cb: (err: any, data?: DisassociateAdminAccountCommandOutput) => void
  ): void;
  disassociateAdminAccount(
    args: DisassociateAdminAccountCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: DisassociateAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateThirdPartyFirewallCommand}
   */
  disassociateThirdPartyFirewall(
    args: DisassociateThirdPartyFirewallCommandInput,
    options?: FMSRequestOptions
  ): Promise<DisassociateThirdPartyFirewallCommandOutput>;
  disassociateThirdPartyFirewall(
    args: DisassociateThirdPartyFirewallCommandInput,
    cb: (err: any, data?: DisassociateThirdPartyFirewallCommandOutput) => void
  ): void;
  disassociateThirdPartyFirewall(
    args: DisassociateThirdPartyFirewallCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: DisassociateThirdPartyFirewallCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAdminAccountCommand}
   */
  getAdminAccount(): Promise<GetAdminAccountCommandOutput>;
  getAdminAccount(
    args: GetAdminAccountCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetAdminAccountCommandOutput>;
  getAdminAccount(
    args: GetAdminAccountCommandInput,
    cb: (err: any, data?: GetAdminAccountCommandOutput) => void
  ): void;
  getAdminAccount(
    args: GetAdminAccountCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAdminScopeCommand}
   */
  getAdminScope(
    args: GetAdminScopeCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetAdminScopeCommandOutput>;
  getAdminScope(
    args: GetAdminScopeCommandInput,
    cb: (err: any, data?: GetAdminScopeCommandOutput) => void
  ): void;
  getAdminScope(
    args: GetAdminScopeCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetAdminScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAppsListCommand}
   */
  getAppsList(
    args: GetAppsListCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetAppsListCommandOutput>;
  getAppsList(
    args: GetAppsListCommandInput,
    cb: (err: any, data?: GetAppsListCommandOutput) => void
  ): void;
  getAppsList(
    args: GetAppsListCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetAppsListCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComplianceDetailCommand}
   */
  getComplianceDetail(
    args: GetComplianceDetailCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetComplianceDetailCommandOutput>;
  getComplianceDetail(
    args: GetComplianceDetailCommandInput,
    cb: (err: any, data?: GetComplianceDetailCommandOutput) => void
  ): void;
  getComplianceDetail(
    args: GetComplianceDetailCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetComplianceDetailCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNotificationChannelCommand}
   */
  getNotificationChannel(): Promise<GetNotificationChannelCommandOutput>;
  getNotificationChannel(
    args: GetNotificationChannelCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetNotificationChannelCommandOutput>;
  getNotificationChannel(
    args: GetNotificationChannelCommandInput,
    cb: (err: any, data?: GetNotificationChannelCommandOutput) => void
  ): void;
  getNotificationChannel(
    args: GetNotificationChannelCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetNotificationChannelCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(
    args: GetPolicyCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProtectionStatusCommand}
   */
  getProtectionStatus(
    args: GetProtectionStatusCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetProtectionStatusCommandOutput>;
  getProtectionStatus(
    args: GetProtectionStatusCommandInput,
    cb: (err: any, data?: GetProtectionStatusCommandOutput) => void
  ): void;
  getProtectionStatus(
    args: GetProtectionStatusCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetProtectionStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProtocolsListCommand}
   */
  getProtocolsList(
    args: GetProtocolsListCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetProtocolsListCommandOutput>;
  getProtocolsList(
    args: GetProtocolsListCommandInput,
    cb: (err: any, data?: GetProtocolsListCommandOutput) => void
  ): void;
  getProtocolsList(
    args: GetProtocolsListCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetProtocolsListCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceSetCommand}
   */
  getResourceSet(
    args: GetResourceSetCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetResourceSetCommandOutput>;
  getResourceSet(
    args: GetResourceSetCommandInput,
    cb: (err: any, data?: GetResourceSetCommandOutput) => void
  ): void;
  getResourceSet(
    args: GetResourceSetCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetResourceSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetThirdPartyFirewallAssociationStatusCommand}
   */
  getThirdPartyFirewallAssociationStatus(
    args: GetThirdPartyFirewallAssociationStatusCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetThirdPartyFirewallAssociationStatusCommandOutput>;
  getThirdPartyFirewallAssociationStatus(
    args: GetThirdPartyFirewallAssociationStatusCommandInput,
    cb: (err: any, data?: GetThirdPartyFirewallAssociationStatusCommandOutput) => void
  ): void;
  getThirdPartyFirewallAssociationStatus(
    args: GetThirdPartyFirewallAssociationStatusCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetThirdPartyFirewallAssociationStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetViolationDetailsCommand}
   */
  getViolationDetails(
    args: GetViolationDetailsCommandInput,
    options?: FMSRequestOptions
  ): Promise<GetViolationDetailsCommandOutput>;
  getViolationDetails(
    args: GetViolationDetailsCommandInput,
    cb: (err: any, data?: GetViolationDetailsCommandOutput) => void
  ): void;
  getViolationDetails(
    args: GetViolationDetailsCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: GetViolationDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAdminAccountsForOrganizationCommand}
   */
  listAdminAccountsForOrganization(): Promise<ListAdminAccountsForOrganizationCommandOutput>;
  listAdminAccountsForOrganization(
    args: ListAdminAccountsForOrganizationCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListAdminAccountsForOrganizationCommandOutput>;
  listAdminAccountsForOrganization(
    args: ListAdminAccountsForOrganizationCommandInput,
    cb: (err: any, data?: ListAdminAccountsForOrganizationCommandOutput) => void
  ): void;
  listAdminAccountsForOrganization(
    args: ListAdminAccountsForOrganizationCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListAdminAccountsForOrganizationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAdminsManagingAccountCommand}
   */
  listAdminsManagingAccount(): Promise<ListAdminsManagingAccountCommandOutput>;
  listAdminsManagingAccount(
    args: ListAdminsManagingAccountCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListAdminsManagingAccountCommandOutput>;
  listAdminsManagingAccount(
    args: ListAdminsManagingAccountCommandInput,
    cb: (err: any, data?: ListAdminsManagingAccountCommandOutput) => void
  ): void;
  listAdminsManagingAccount(
    args: ListAdminsManagingAccountCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListAdminsManagingAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAppsListsCommand}
   */
  listAppsLists(
    args: ListAppsListsCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListAppsListsCommandOutput>;
  listAppsLists(
    args: ListAppsListsCommandInput,
    cb: (err: any, data?: ListAppsListsCommandOutput) => void
  ): void;
  listAppsLists(
    args: ListAppsListsCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListAppsListsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComplianceStatusCommand}
   */
  listComplianceStatus(
    args: ListComplianceStatusCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListComplianceStatusCommandOutput>;
  listComplianceStatus(
    args: ListComplianceStatusCommandInput,
    cb: (err: any, data?: ListComplianceStatusCommandOutput) => void
  ): void;
  listComplianceStatus(
    args: ListComplianceStatusCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListComplianceStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDiscoveredResourcesCommand}
   */
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListDiscoveredResourcesCommandOutput>;
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    cb: (err: any, data?: ListDiscoveredResourcesCommandOutput) => void
  ): void;
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListDiscoveredResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMemberAccountsCommand}
   */
  listMemberAccounts(): Promise<ListMemberAccountsCommandOutput>;
  listMemberAccounts(
    args: ListMemberAccountsCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListMemberAccountsCommandOutput>;
  listMemberAccounts(
    args: ListMemberAccountsCommandInput,
    cb: (err: any, data?: ListMemberAccountsCommandOutput) => void
  ): void;
  listMemberAccounts(
    args: ListMemberAccountsCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListMemberAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesCommand}
   */
  listPolicies(): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;
  listPolicies(
    args: ListPoliciesCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProtocolsListsCommand}
   */
  listProtocolsLists(
    args: ListProtocolsListsCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListProtocolsListsCommandOutput>;
  listProtocolsLists(
    args: ListProtocolsListsCommandInput,
    cb: (err: any, data?: ListProtocolsListsCommandOutput) => void
  ): void;
  listProtocolsLists(
    args: ListProtocolsListsCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListProtocolsListsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceSetResourcesCommand}
   */
  listResourceSetResources(
    args: ListResourceSetResourcesCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListResourceSetResourcesCommandOutput>;
  listResourceSetResources(
    args: ListResourceSetResourcesCommandInput,
    cb: (err: any, data?: ListResourceSetResourcesCommandOutput) => void
  ): void;
  listResourceSetResources(
    args: ListResourceSetResourcesCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListResourceSetResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceSetsCommand}
   */
  listResourceSets(): Promise<ListResourceSetsCommandOutput>;
  listResourceSets(
    args: ListResourceSetsCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListResourceSetsCommandOutput>;
  listResourceSets(
    args: ListResourceSetsCommandInput,
    cb: (err: any, data?: ListResourceSetsCommandOutput) => void
  ): void;
  listResourceSets(
    args: ListResourceSetsCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListResourceSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThirdPartyFirewallFirewallPoliciesCommand}
   */
  listThirdPartyFirewallFirewallPolicies(
    args: ListThirdPartyFirewallFirewallPoliciesCommandInput,
    options?: FMSRequestOptions
  ): Promise<ListThirdPartyFirewallFirewallPoliciesCommandOutput>;
  listThirdPartyFirewallFirewallPolicies(
    args: ListThirdPartyFirewallFirewallPoliciesCommandInput,
    cb: (err: any, data?: ListThirdPartyFirewallFirewallPoliciesCommandOutput) => void
  ): void;
  listThirdPartyFirewallFirewallPolicies(
    args: ListThirdPartyFirewallFirewallPoliciesCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: ListThirdPartyFirewallFirewallPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAdminAccountCommand}
   */
  putAdminAccount(
    args: PutAdminAccountCommandInput,
    options?: FMSRequestOptions
  ): Promise<PutAdminAccountCommandOutput>;
  putAdminAccount(
    args: PutAdminAccountCommandInput,
    cb: (err: any, data?: PutAdminAccountCommandOutput) => void
  ): void;
  putAdminAccount(
    args: PutAdminAccountCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: PutAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAppsListCommand}
   */
  putAppsList(
    args: PutAppsListCommandInput,
    options?: FMSRequestOptions
  ): Promise<PutAppsListCommandOutput>;
  putAppsList(
    args: PutAppsListCommandInput,
    cb: (err: any, data?: PutAppsListCommandOutput) => void
  ): void;
  putAppsList(
    args: PutAppsListCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: PutAppsListCommandOutput) => void
  ): void;

  /**
   * @see {@link PutNotificationChannelCommand}
   */
  putNotificationChannel(
    args: PutNotificationChannelCommandInput,
    options?: FMSRequestOptions
  ): Promise<PutNotificationChannelCommandOutput>;
  putNotificationChannel(
    args: PutNotificationChannelCommandInput,
    cb: (err: any, data?: PutNotificationChannelCommandOutput) => void
  ): void;
  putNotificationChannel(
    args: PutNotificationChannelCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: PutNotificationChannelCommandOutput) => void
  ): void;

  /**
   * @see {@link PutPolicyCommand}
   */
  putPolicy(
    args: PutPolicyCommandInput,
    options?: FMSRequestOptions
  ): Promise<PutPolicyCommandOutput>;
  putPolicy(
    args: PutPolicyCommandInput,
    cb: (err: any, data?: PutPolicyCommandOutput) => void
  ): void;
  putPolicy(
    args: PutPolicyCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: PutPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutProtocolsListCommand}
   */
  putProtocolsList(
    args: PutProtocolsListCommandInput,
    options?: FMSRequestOptions
  ): Promise<PutProtocolsListCommandOutput>;
  putProtocolsList(
    args: PutProtocolsListCommandInput,
    cb: (err: any, data?: PutProtocolsListCommandOutput) => void
  ): void;
  putProtocolsList(
    args: PutProtocolsListCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: PutProtocolsListCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourceSetCommand}
   */
  putResourceSet(
    args: PutResourceSetCommandInput,
    options?: FMSRequestOptions
  ): Promise<PutResourceSetCommandOutput>;
  putResourceSet(
    args: PutResourceSetCommandInput,
    cb: (err: any, data?: PutResourceSetCommandOutput) => void
  ): void;
  putResourceSet(
    args: PutResourceSetCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: PutResourceSetCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: FMSRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: FMSRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: FMSRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAdminAccountsForOrganizationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAdminAccountsForOrganizationCommandOutput}.
   */
  paginateListAdminAccountsForOrganization(
    args?: ListAdminAccountsForOrganizationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAdminAccountsForOrganizationCommandOutput, NonNullable<ListAdminAccountsForOrganizationCommandOutput["AdminAccounts"]>[number]>;

  /**
   * @see {@link ListAdminsManagingAccountCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAdminsManagingAccountCommandOutput}.
   */
  paginateListAdminsManagingAccount(
    args?: ListAdminsManagingAccountCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAdminsManagingAccountCommandOutput, NonNullable<ListAdminsManagingAccountCommandOutput["AdminAccounts"]>[number]>;

  /**
   * @see {@link ListAppsListsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAppsListsCommandOutput}.
   */
  paginateListAppsLists(
    args: ListAppsListsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAppsListsCommandOutput, NonNullable<ListAppsListsCommandOutput["AppsLists"]>[number]>;

  /**
   * @see {@link ListComplianceStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComplianceStatusCommandOutput}.
   */
  paginateListComplianceStatus(
    args: ListComplianceStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComplianceStatusCommandOutput, NonNullable<ListComplianceStatusCommandOutput["PolicyComplianceStatusList"]>[number]>;

  /**
   * @see {@link ListMemberAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMemberAccountsCommandOutput}.
   */
  paginateListMemberAccounts(
    args?: ListMemberAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMemberAccountsCommandOutput, NonNullable<ListMemberAccountsCommandOutput["MemberAccounts"]>[number]>;

  /**
   * @see {@link ListPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesCommandOutput}.
   */
  paginateListPolicies(
    args?: ListPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["PolicyList"]>[number]>;

  /**
   * @see {@link ListProtocolsListsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProtocolsListsCommandOutput}.
   */
  paginateListProtocolsLists(
    args: ListProtocolsListsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProtocolsListsCommandOutput, NonNullable<ListProtocolsListsCommandOutput["ProtocolsLists"]>[number]>;

  /**
   * @see {@link ListThirdPartyFirewallFirewallPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThirdPartyFirewallFirewallPoliciesCommandOutput}.
   */
  paginateListThirdPartyFirewallFirewallPolicies(
    args: ListThirdPartyFirewallFirewallPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThirdPartyFirewallFirewallPoliciesCommandOutput, NonNullable<ListThirdPartyFirewallFirewallPoliciesCommandOutput["ThirdPartyFirewallFirewallPolicies"]>[number]>;
}

/**
 * This is the *Firewall Manager API Reference*. This guide is for developers who need detailed information about the Firewall Manager API
 * actions, data types, and errors. For detailed information about Firewall Manager features, see the [Firewall Manager Developer
 * Guide](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html).
 *
 * Some API actions require explicit resource permissions. For information, see the developer guide topic [Service roles for Firewall
 * Manager](https://docs.aws.amazon.com/waf/latest/developerguide/fms-security_iam_service-with-iam.html#fms-security_iam_service-with-iam-roles-service).
 *
 * @public
 */
export class FMS extends FMSClient implements FMS {}
createAggregatedClient(commands, FMS, { paginators });
