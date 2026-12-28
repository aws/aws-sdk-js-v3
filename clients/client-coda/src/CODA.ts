// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { CODAClient } from "./CODAClient";
import {
  type AcceptDelegationCommandInput,
  type AcceptDelegationCommandOutput,
  AcceptDelegationCommand,
} from "./commands/AcceptDelegationCommand";
import {
  type AcceptDelegationRenewalCommandInput,
  type AcceptDelegationRenewalCommandOutput,
  AcceptDelegationRenewalCommand,
} from "./commands/AcceptDelegationRenewalCommand";
import {
  type AssociateCapabilityGrantCommandInput,
  type AssociateCapabilityGrantCommandOutput,
  AssociateCapabilityGrantCommand,
} from "./commands/AssociateCapabilityGrantCommand";
import {
  type CancelDelegationCommandInput,
  type CancelDelegationCommandOutput,
  CancelDelegationCommand,
} from "./commands/CancelDelegationCommand";
import {
  type CreateAccessGroupCommandInput,
  type CreateAccessGroupCommandOutput,
  CreateAccessGroupCommand,
} from "./commands/CreateAccessGroupCommand";
import {
  type CreateCapabilityCommandInput,
  type CreateCapabilityCommandOutput,
  CreateCapabilityCommand,
} from "./commands/CreateCapabilityCommand";
import {
  type CreateDelegationCommandInput,
  type CreateDelegationCommandOutput,
  CreateDelegationCommand,
} from "./commands/CreateDelegationCommand";
import {
  type CreateDelegationRenewalCommandInput,
  type CreateDelegationRenewalCommandOutput,
  CreateDelegationRenewalCommand,
} from "./commands/CreateDelegationRenewalCommand";
import {
  type CreatePackageCommandInput,
  type CreatePackageCommandOutput,
  CreatePackageCommand,
} from "./commands/CreatePackageCommand";
import {
  type DeleteAccessGroupCommandInput,
  type DeleteAccessGroupCommandOutput,
  DeleteAccessGroupCommand,
} from "./commands/DeleteAccessGroupCommand";
import {
  type DeleteCapabilityCommandInput,
  type DeleteCapabilityCommandOutput,
  DeleteCapabilityCommand,
} from "./commands/DeleteCapabilityCommand";
import {
  type DeletePackageCommandInput,
  type DeletePackageCommandOutput,
  DeletePackageCommand,
} from "./commands/DeletePackageCommand";
import {
  type DisassociateCapabilityGrantCommandInput,
  type DisassociateCapabilityGrantCommandOutput,
  DisassociateCapabilityGrantCommand,
} from "./commands/DisassociateCapabilityGrantCommand";
import {
  type GetAccessGroupCommandInput,
  type GetAccessGroupCommandOutput,
  GetAccessGroupCommand,
} from "./commands/GetAccessGroupCommand";
import {
  type GetAccessGroupPolicyCommandInput,
  type GetAccessGroupPolicyCommandOutput,
  GetAccessGroupPolicyCommand,
} from "./commands/GetAccessGroupPolicyCommand";
import {
  type GetCapabilityCommandInput,
  type GetCapabilityCommandOutput,
  GetCapabilityCommand,
} from "./commands/GetCapabilityCommand";
import {
  type GetCapabilityGrantCommandInput,
  type GetCapabilityGrantCommandOutput,
  GetCapabilityGrantCommand,
} from "./commands/GetCapabilityGrantCommand";
import {
  type GetDelegationCommandInput,
  type GetDelegationCommandOutput,
  GetDelegationCommand,
} from "./commands/GetDelegationCommand";
import {
  type GetLinkedAccountCommandInput,
  type GetLinkedAccountCommandOutput,
  GetLinkedAccountCommand,
} from "./commands/GetLinkedAccountCommand";
import {
  type GetPackageCommandInput,
  type GetPackageCommandOutput,
  GetPackageCommand,
} from "./commands/GetPackageCommand";
import {
  type GetSettingsCommandInput,
  type GetSettingsCommandOutput,
  GetSettingsCommand,
} from "./commands/GetSettingsCommand";
import {
  type ListAccessGroupsCommandInput,
  type ListAccessGroupsCommandOutput,
  ListAccessGroupsCommand,
} from "./commands/ListAccessGroupsCommand";
import {
  type ListCapabilitiesCommandInput,
  type ListCapabilitiesCommandOutput,
  ListCapabilitiesCommand,
} from "./commands/ListCapabilitiesCommand";
import {
  type ListCapabilityGrantsCommandInput,
  type ListCapabilityGrantsCommandOutput,
  ListCapabilityGrantsCommand,
} from "./commands/ListCapabilityGrantsCommand";
import {
  type ListDelegationsCommandInput,
  type ListDelegationsCommandOutput,
  ListDelegationsCommand,
} from "./commands/ListDelegationsCommand";
import {
  type ListLinkedAccountsCommandInput,
  type ListLinkedAccountsCommandOutput,
  ListLinkedAccountsCommand,
} from "./commands/ListLinkedAccountsCommand";
import {
  type ListPackagesCommandInput,
  type ListPackagesCommandOutput,
  ListPackagesCommand,
} from "./commands/ListPackagesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutAccessGroupPolicyCommandInput,
  type PutAccessGroupPolicyCommandOutput,
  PutAccessGroupPolicyCommand,
} from "./commands/PutAccessGroupPolicyCommand";
import {
  type RejectDelegationCommandInput,
  type RejectDelegationCommandOutput,
  RejectDelegationCommand,
} from "./commands/RejectDelegationCommand";
import {
  type RejectDelegationRenewalCommandInput,
  type RejectDelegationRenewalCommandOutput,
  RejectDelegationRenewalCommand,
} from "./commands/RejectDelegationRenewalCommand";
import {
  type RevokeDelegationCommandInput,
  type RevokeDelegationCommandOutput,
  RevokeDelegationCommand,
} from "./commands/RevokeDelegationCommand";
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
import {
  type UpdateAccessGroupCommandInput,
  type UpdateAccessGroupCommandOutput,
  UpdateAccessGroupCommand,
} from "./commands/UpdateAccessGroupCommand";
import {
  type UpdateLinkedAccountCommandInput,
  type UpdateLinkedAccountCommandOutput,
  UpdateLinkedAccountCommand,
} from "./commands/UpdateLinkedAccountCommand";
import {
  type UpdateSettingsCommandInput,
  type UpdateSettingsCommandOutput,
  UpdateSettingsCommand,
} from "./commands/UpdateSettingsCommand";
import { paginateListAccessGroups } from "./pagination/ListAccessGroupsPaginator";
import { paginateListCapabilities } from "./pagination/ListCapabilitiesPaginator";
import { paginateListCapabilityGrants } from "./pagination/ListCapabilityGrantsPaginator";
import { paginateListDelegations } from "./pagination/ListDelegationsPaginator";
import { paginateListLinkedAccounts } from "./pagination/ListLinkedAccountsPaginator";
import { paginateListPackages } from "./pagination/ListPackagesPaginator";

const commands = {
  AcceptDelegationCommand,
  AcceptDelegationRenewalCommand,
  AssociateCapabilityGrantCommand,
  CancelDelegationCommand,
  CreateAccessGroupCommand,
  CreateCapabilityCommand,
  CreateDelegationCommand,
  CreateDelegationRenewalCommand,
  CreatePackageCommand,
  DeleteAccessGroupCommand,
  DeleteCapabilityCommand,
  DeletePackageCommand,
  DisassociateCapabilityGrantCommand,
  GetAccessGroupCommand,
  GetAccessGroupPolicyCommand,
  GetCapabilityCommand,
  GetCapabilityGrantCommand,
  GetDelegationCommand,
  GetLinkedAccountCommand,
  GetPackageCommand,
  GetSettingsCommand,
  ListAccessGroupsCommand,
  ListCapabilitiesCommand,
  ListCapabilityGrantsCommand,
  ListDelegationsCommand,
  ListLinkedAccountsCommand,
  ListPackagesCommand,
  ListTagsForResourceCommand,
  PutAccessGroupPolicyCommand,
  RejectDelegationCommand,
  RejectDelegationRenewalCommand,
  RevokeDelegationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAccessGroupCommand,
  UpdateLinkedAccountCommand,
  UpdateSettingsCommand,
};
const paginators = {
  paginateListAccessGroups,
  paginateListCapabilities,
  paginateListCapabilityGrants,
  paginateListDelegations,
  paginateListLinkedAccounts,
  paginateListPackages,
};

/**
 * @public
 */
export interface CODARequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CODA {
  /**
   * @see {@link AcceptDelegationCommand}
   */
  acceptDelegation(
    args: AcceptDelegationCommandInput,
    options?: CODARequestOptions
  ): Promise<AcceptDelegationCommandOutput>;
  acceptDelegation(
    args: AcceptDelegationCommandInput,
    cb: (err: any, data?: AcceptDelegationCommandOutput) => void
  ): void;
  acceptDelegation(
    args: AcceptDelegationCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: AcceptDelegationCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptDelegationRenewalCommand}
   */
  acceptDelegationRenewal(
    args: AcceptDelegationRenewalCommandInput,
    options?: CODARequestOptions
  ): Promise<AcceptDelegationRenewalCommandOutput>;
  acceptDelegationRenewal(
    args: AcceptDelegationRenewalCommandInput,
    cb: (err: any, data?: AcceptDelegationRenewalCommandOutput) => void
  ): void;
  acceptDelegationRenewal(
    args: AcceptDelegationRenewalCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: AcceptDelegationRenewalCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateCapabilityGrantCommand}
   */
  associateCapabilityGrant(
    args: AssociateCapabilityGrantCommandInput,
    options?: CODARequestOptions
  ): Promise<AssociateCapabilityGrantCommandOutput>;
  associateCapabilityGrant(
    args: AssociateCapabilityGrantCommandInput,
    cb: (err: any, data?: AssociateCapabilityGrantCommandOutput) => void
  ): void;
  associateCapabilityGrant(
    args: AssociateCapabilityGrantCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: AssociateCapabilityGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelDelegationCommand}
   */
  cancelDelegation(
    args: CancelDelegationCommandInput,
    options?: CODARequestOptions
  ): Promise<CancelDelegationCommandOutput>;
  cancelDelegation(
    args: CancelDelegationCommandInput,
    cb: (err: any, data?: CancelDelegationCommandOutput) => void
  ): void;
  cancelDelegation(
    args: CancelDelegationCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: CancelDelegationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccessGroupCommand}
   */
  createAccessGroup(
    args: CreateAccessGroupCommandInput,
    options?: CODARequestOptions
  ): Promise<CreateAccessGroupCommandOutput>;
  createAccessGroup(
    args: CreateAccessGroupCommandInput,
    cb: (err: any, data?: CreateAccessGroupCommandOutput) => void
  ): void;
  createAccessGroup(
    args: CreateAccessGroupCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: CreateAccessGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapabilityCommand}
   */
  createCapability(
    args: CreateCapabilityCommandInput,
    options?: CODARequestOptions
  ): Promise<CreateCapabilityCommandOutput>;
  createCapability(
    args: CreateCapabilityCommandInput,
    cb: (err: any, data?: CreateCapabilityCommandOutput) => void
  ): void;
  createCapability(
    args: CreateCapabilityCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: CreateCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDelegationCommand}
   */
  createDelegation(
    args: CreateDelegationCommandInput,
    options?: CODARequestOptions
  ): Promise<CreateDelegationCommandOutput>;
  createDelegation(
    args: CreateDelegationCommandInput,
    cb: (err: any, data?: CreateDelegationCommandOutput) => void
  ): void;
  createDelegation(
    args: CreateDelegationCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: CreateDelegationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDelegationRenewalCommand}
   */
  createDelegationRenewal(
    args: CreateDelegationRenewalCommandInput,
    options?: CODARequestOptions
  ): Promise<CreateDelegationRenewalCommandOutput>;
  createDelegationRenewal(
    args: CreateDelegationRenewalCommandInput,
    cb: (err: any, data?: CreateDelegationRenewalCommandOutput) => void
  ): void;
  createDelegationRenewal(
    args: CreateDelegationRenewalCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: CreateDelegationRenewalCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePackageCommand}
   */
  createPackage(
    args: CreatePackageCommandInput,
    options?: CODARequestOptions
  ): Promise<CreatePackageCommandOutput>;
  createPackage(
    args: CreatePackageCommandInput,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;
  createPackage(
    args: CreatePackageCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccessGroupCommand}
   */
  deleteAccessGroup(
    args: DeleteAccessGroupCommandInput,
    options?: CODARequestOptions
  ): Promise<DeleteAccessGroupCommandOutput>;
  deleteAccessGroup(
    args: DeleteAccessGroupCommandInput,
    cb: (err: any, data?: DeleteAccessGroupCommandOutput) => void
  ): void;
  deleteAccessGroup(
    args: DeleteAccessGroupCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: DeleteAccessGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCapabilityCommand}
   */
  deleteCapability(
    args: DeleteCapabilityCommandInput,
    options?: CODARequestOptions
  ): Promise<DeleteCapabilityCommandOutput>;
  deleteCapability(
    args: DeleteCapabilityCommandInput,
    cb: (err: any, data?: DeleteCapabilityCommandOutput) => void
  ): void;
  deleteCapability(
    args: DeleteCapabilityCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: DeleteCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePackageCommand}
   */
  deletePackage(
    args: DeletePackageCommandInput,
    options?: CODARequestOptions
  ): Promise<DeletePackageCommandOutput>;
  deletePackage(
    args: DeletePackageCommandInput,
    cb: (err: any, data?: DeletePackageCommandOutput) => void
  ): void;
  deletePackage(
    args: DeletePackageCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: DeletePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCapabilityGrantCommand}
   */
  disassociateCapabilityGrant(
    args: DisassociateCapabilityGrantCommandInput,
    options?: CODARequestOptions
  ): Promise<DisassociateCapabilityGrantCommandOutput>;
  disassociateCapabilityGrant(
    args: DisassociateCapabilityGrantCommandInput,
    cb: (err: any, data?: DisassociateCapabilityGrantCommandOutput) => void
  ): void;
  disassociateCapabilityGrant(
    args: DisassociateCapabilityGrantCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: DisassociateCapabilityGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccessGroupCommand}
   */
  getAccessGroup(
    args: GetAccessGroupCommandInput,
    options?: CODARequestOptions
  ): Promise<GetAccessGroupCommandOutput>;
  getAccessGroup(
    args: GetAccessGroupCommandInput,
    cb: (err: any, data?: GetAccessGroupCommandOutput) => void
  ): void;
  getAccessGroup(
    args: GetAccessGroupCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetAccessGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccessGroupPolicyCommand}
   */
  getAccessGroupPolicy(
    args: GetAccessGroupPolicyCommandInput,
    options?: CODARequestOptions
  ): Promise<GetAccessGroupPolicyCommandOutput>;
  getAccessGroupPolicy(
    args: GetAccessGroupPolicyCommandInput,
    cb: (err: any, data?: GetAccessGroupPolicyCommandOutput) => void
  ): void;
  getAccessGroupPolicy(
    args: GetAccessGroupPolicyCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetAccessGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapabilityCommand}
   */
  getCapability(
    args: GetCapabilityCommandInput,
    options?: CODARequestOptions
  ): Promise<GetCapabilityCommandOutput>;
  getCapability(
    args: GetCapabilityCommandInput,
    cb: (err: any, data?: GetCapabilityCommandOutput) => void
  ): void;
  getCapability(
    args: GetCapabilityCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapabilityGrantCommand}
   */
  getCapabilityGrant(
    args: GetCapabilityGrantCommandInput,
    options?: CODARequestOptions
  ): Promise<GetCapabilityGrantCommandOutput>;
  getCapabilityGrant(
    args: GetCapabilityGrantCommandInput,
    cb: (err: any, data?: GetCapabilityGrantCommandOutput) => void
  ): void;
  getCapabilityGrant(
    args: GetCapabilityGrantCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetCapabilityGrantCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDelegationCommand}
   */
  getDelegation(
    args: GetDelegationCommandInput,
    options?: CODARequestOptions
  ): Promise<GetDelegationCommandOutput>;
  getDelegation(
    args: GetDelegationCommandInput,
    cb: (err: any, data?: GetDelegationCommandOutput) => void
  ): void;
  getDelegation(
    args: GetDelegationCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetDelegationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLinkedAccountCommand}
   */
  getLinkedAccount(
    args: GetLinkedAccountCommandInput,
    options?: CODARequestOptions
  ): Promise<GetLinkedAccountCommandOutput>;
  getLinkedAccount(
    args: GetLinkedAccountCommandInput,
    cb: (err: any, data?: GetLinkedAccountCommandOutput) => void
  ): void;
  getLinkedAccount(
    args: GetLinkedAccountCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetLinkedAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPackageCommand}
   */
  getPackage(
    args: GetPackageCommandInput,
    options?: CODARequestOptions
  ): Promise<GetPackageCommandOutput>;
  getPackage(
    args: GetPackageCommandInput,
    cb: (err: any, data?: GetPackageCommandOutput) => void
  ): void;
  getPackage(
    args: GetPackageCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSettingsCommand}
   */
  getSettings(): Promise<GetSettingsCommandOutput>;
  getSettings(
    args: GetSettingsCommandInput,
    options?: CODARequestOptions
  ): Promise<GetSettingsCommandOutput>;
  getSettings(
    args: GetSettingsCommandInput,
    cb: (err: any, data?: GetSettingsCommandOutput) => void
  ): void;
  getSettings(
    args: GetSettingsCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: GetSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessGroupsCommand}
   */
  listAccessGroups(): Promise<ListAccessGroupsCommandOutput>;
  listAccessGroups(
    args: ListAccessGroupsCommandInput,
    options?: CODARequestOptions
  ): Promise<ListAccessGroupsCommandOutput>;
  listAccessGroups(
    args: ListAccessGroupsCommandInput,
    cb: (err: any, data?: ListAccessGroupsCommandOutput) => void
  ): void;
  listAccessGroups(
    args: ListAccessGroupsCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: ListAccessGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCapabilitiesCommand}
   */
  listCapabilities(
    args: ListCapabilitiesCommandInput,
    options?: CODARequestOptions
  ): Promise<ListCapabilitiesCommandOutput>;
  listCapabilities(
    args: ListCapabilitiesCommandInput,
    cb: (err: any, data?: ListCapabilitiesCommandOutput) => void
  ): void;
  listCapabilities(
    args: ListCapabilitiesCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: ListCapabilitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCapabilityGrantsCommand}
   */
  listCapabilityGrants(): Promise<ListCapabilityGrantsCommandOutput>;
  listCapabilityGrants(
    args: ListCapabilityGrantsCommandInput,
    options?: CODARequestOptions
  ): Promise<ListCapabilityGrantsCommandOutput>;
  listCapabilityGrants(
    args: ListCapabilityGrantsCommandInput,
    cb: (err: any, data?: ListCapabilityGrantsCommandOutput) => void
  ): void;
  listCapabilityGrants(
    args: ListCapabilityGrantsCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: ListCapabilityGrantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDelegationsCommand}
   */
  listDelegations(): Promise<ListDelegationsCommandOutput>;
  listDelegations(
    args: ListDelegationsCommandInput,
    options?: CODARequestOptions
  ): Promise<ListDelegationsCommandOutput>;
  listDelegations(
    args: ListDelegationsCommandInput,
    cb: (err: any, data?: ListDelegationsCommandOutput) => void
  ): void;
  listDelegations(
    args: ListDelegationsCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: ListDelegationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLinkedAccountsCommand}
   */
  listLinkedAccounts(): Promise<ListLinkedAccountsCommandOutput>;
  listLinkedAccounts(
    args: ListLinkedAccountsCommandInput,
    options?: CODARequestOptions
  ): Promise<ListLinkedAccountsCommandOutput>;
  listLinkedAccounts(
    args: ListLinkedAccountsCommandInput,
    cb: (err: any, data?: ListLinkedAccountsCommandOutput) => void
  ): void;
  listLinkedAccounts(
    args: ListLinkedAccountsCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: ListLinkedAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPackagesCommand}
   */
  listPackages(): Promise<ListPackagesCommandOutput>;
  listPackages(
    args: ListPackagesCommandInput,
    options?: CODARequestOptions
  ): Promise<ListPackagesCommandOutput>;
  listPackages(
    args: ListPackagesCommandInput,
    cb: (err: any, data?: ListPackagesCommandOutput) => void
  ): void;
  listPackages(
    args: ListPackagesCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: ListPackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: CODARequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccessGroupPolicyCommand}
   */
  putAccessGroupPolicy(
    args: PutAccessGroupPolicyCommandInput,
    options?: CODARequestOptions
  ): Promise<PutAccessGroupPolicyCommandOutput>;
  putAccessGroupPolicy(
    args: PutAccessGroupPolicyCommandInput,
    cb: (err: any, data?: PutAccessGroupPolicyCommandOutput) => void
  ): void;
  putAccessGroupPolicy(
    args: PutAccessGroupPolicyCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: PutAccessGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectDelegationCommand}
   */
  rejectDelegation(
    args: RejectDelegationCommandInput,
    options?: CODARequestOptions
  ): Promise<RejectDelegationCommandOutput>;
  rejectDelegation(
    args: RejectDelegationCommandInput,
    cb: (err: any, data?: RejectDelegationCommandOutput) => void
  ): void;
  rejectDelegation(
    args: RejectDelegationCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: RejectDelegationCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectDelegationRenewalCommand}
   */
  rejectDelegationRenewal(
    args: RejectDelegationRenewalCommandInput,
    options?: CODARequestOptions
  ): Promise<RejectDelegationRenewalCommandOutput>;
  rejectDelegationRenewal(
    args: RejectDelegationRenewalCommandInput,
    cb: (err: any, data?: RejectDelegationRenewalCommandOutput) => void
  ): void;
  rejectDelegationRenewal(
    args: RejectDelegationRenewalCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: RejectDelegationRenewalCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeDelegationCommand}
   */
  revokeDelegation(
    args: RevokeDelegationCommandInput,
    options?: CODARequestOptions
  ): Promise<RevokeDelegationCommandOutput>;
  revokeDelegation(
    args: RevokeDelegationCommandInput,
    cb: (err: any, data?: RevokeDelegationCommandOutput) => void
  ): void;
  revokeDelegation(
    args: RevokeDelegationCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: RevokeDelegationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: CODARequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: CODARequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccessGroupCommand}
   */
  updateAccessGroup(
    args: UpdateAccessGroupCommandInput,
    options?: CODARequestOptions
  ): Promise<UpdateAccessGroupCommandOutput>;
  updateAccessGroup(
    args: UpdateAccessGroupCommandInput,
    cb: (err: any, data?: UpdateAccessGroupCommandOutput) => void
  ): void;
  updateAccessGroup(
    args: UpdateAccessGroupCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: UpdateAccessGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLinkedAccountCommand}
   */
  updateLinkedAccount(
    args: UpdateLinkedAccountCommandInput,
    options?: CODARequestOptions
  ): Promise<UpdateLinkedAccountCommandOutput>;
  updateLinkedAccount(
    args: UpdateLinkedAccountCommandInput,
    cb: (err: any, data?: UpdateLinkedAccountCommandOutput) => void
  ): void;
  updateLinkedAccount(
    args: UpdateLinkedAccountCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: UpdateLinkedAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSettingsCommand}
   */
  updateSettings(
    args: UpdateSettingsCommandInput,
    options?: CODARequestOptions
  ): Promise<UpdateSettingsCommandOutput>;
  updateSettings(
    args: UpdateSettingsCommandInput,
    cb: (err: any, data?: UpdateSettingsCommandOutput) => void
  ): void;
  updateSettings(
    args: UpdateSettingsCommandInput,
    options: CODARequestOptions,
    cb: (err: any, data?: UpdateSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessGroupsCommandOutput}.
   */
  paginateListAccessGroups(
    args?: ListAccessGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessGroupsCommandOutput, NonNullable<ListAccessGroupsCommandOutput["AccessGroups"]>[number]>;

  /**
   * @see {@link ListCapabilitiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCapabilitiesCommandOutput}.
   */
  paginateListCapabilities(
    args: ListCapabilitiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCapabilitiesCommandOutput, NonNullable<ListCapabilitiesCommandOutput["Capabilities"]>[number]>;

  /**
   * @see {@link ListCapabilityGrantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCapabilityGrantsCommandOutput}.
   */
  paginateListCapabilityGrants(
    args?: ListCapabilityGrantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCapabilityGrantsCommandOutput, NonNullable<ListCapabilityGrantsCommandOutput["CapabilityGrants"]>[number]>;

  /**
   * @see {@link ListDelegationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDelegationsCommandOutput}.
   */
  paginateListDelegations(
    args?: ListDelegationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDelegationsCommandOutput, NonNullable<ListDelegationsCommandOutput["Delegations"]>[number]>;

  /**
   * @see {@link ListLinkedAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLinkedAccountsCommandOutput}.
   */
  paginateListLinkedAccounts(
    args?: ListLinkedAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLinkedAccountsCommandOutput, NonNullable<ListLinkedAccountsCommandOutput["LinkedAccounts"]>[number]>;

  /**
   * @see {@link ListPackagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPackagesCommandOutput}.
   */
  paginateListPackages(
    args?: ListPackagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPackagesCommandOutput, NonNullable<ListPackagesCommandOutput["Packages"]>[number]>;
}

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
export class CODA extends CODAClient implements CODA {}
createAggregatedClient(commands, CODA, { paginators });
