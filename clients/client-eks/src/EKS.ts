// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type ActivateCertificateAuthorityCommandInput,
  type ActivateCertificateAuthorityCommandOutput,
  ActivateCertificateAuthorityCommand,
} from "./commands/ActivateCertificateAuthorityCommand";
import {
  type AssociateAccessPolicyCommandInput,
  type AssociateAccessPolicyCommandOutput,
  AssociateAccessPolicyCommand,
} from "./commands/AssociateAccessPolicyCommand";
import {
  type AssociateEncryptionConfigCommandInput,
  type AssociateEncryptionConfigCommandOutput,
  AssociateEncryptionConfigCommand,
} from "./commands/AssociateEncryptionConfigCommand";
import {
  type AssociateIdentityProviderConfigCommandInput,
  type AssociateIdentityProviderConfigCommandOutput,
  AssociateIdentityProviderConfigCommand,
} from "./commands/AssociateIdentityProviderConfigCommand";
import {
  type CancelUpdateCommandInput,
  type CancelUpdateCommandOutput,
  CancelUpdateCommand,
} from "./commands/CancelUpdateCommand";
import {
  type CreateAccessEntryCommandInput,
  type CreateAccessEntryCommandOutput,
  CreateAccessEntryCommand,
} from "./commands/CreateAccessEntryCommand";
import {
  type CreateAddonCommandInput,
  type CreateAddonCommandOutput,
  CreateAddonCommand,
} from "./commands/CreateAddonCommand";
import {
  type CreateCapabilityCommandInput,
  type CreateCapabilityCommandOutput,
  CreateCapabilityCommand,
} from "./commands/CreateCapabilityCommand";
import {
  type CreateCertificateAuthorityCommandInput,
  type CreateCertificateAuthorityCommandOutput,
  CreateCertificateAuthorityCommand,
} from "./commands/CreateCertificateAuthorityCommand";
import {
  type CreateClusterCommandInput,
  type CreateClusterCommandOutput,
  CreateClusterCommand,
} from "./commands/CreateClusterCommand";
import {
  type CreateEksAnywhereSubscriptionCommandInput,
  type CreateEksAnywhereSubscriptionCommandOutput,
  CreateEksAnywhereSubscriptionCommand,
} from "./commands/CreateEksAnywhereSubscriptionCommand";
import {
  type CreateFargateProfileCommandInput,
  type CreateFargateProfileCommandOutput,
  CreateFargateProfileCommand,
} from "./commands/CreateFargateProfileCommand";
import {
  type CreateNodegroupCommandInput,
  type CreateNodegroupCommandOutput,
  CreateNodegroupCommand,
} from "./commands/CreateNodegroupCommand";
import {
  type CreatePodIdentityAssociationCommandInput,
  type CreatePodIdentityAssociationCommandOutput,
  CreatePodIdentityAssociationCommand,
} from "./commands/CreatePodIdentityAssociationCommand";
import {
  type DeleteAccessEntryCommandInput,
  type DeleteAccessEntryCommandOutput,
  DeleteAccessEntryCommand,
} from "./commands/DeleteAccessEntryCommand";
import {
  type DeleteAddonCommandInput,
  type DeleteAddonCommandOutput,
  DeleteAddonCommand,
} from "./commands/DeleteAddonCommand";
import {
  type DeleteCapabilityCommandInput,
  type DeleteCapabilityCommandOutput,
  DeleteCapabilityCommand,
} from "./commands/DeleteCapabilityCommand";
import {
  type DeleteCertificateAuthorityCommandInput,
  type DeleteCertificateAuthorityCommandOutput,
  DeleteCertificateAuthorityCommand,
} from "./commands/DeleteCertificateAuthorityCommand";
import {
  type DeleteClusterCommandInput,
  type DeleteClusterCommandOutput,
  DeleteClusterCommand,
} from "./commands/DeleteClusterCommand";
import {
  type DeleteEksAnywhereSubscriptionCommandInput,
  type DeleteEksAnywhereSubscriptionCommandOutput,
  DeleteEksAnywhereSubscriptionCommand,
} from "./commands/DeleteEksAnywhereSubscriptionCommand";
import {
  type DeleteFargateProfileCommandInput,
  type DeleteFargateProfileCommandOutput,
  DeleteFargateProfileCommand,
} from "./commands/DeleteFargateProfileCommand";
import {
  type DeleteNodegroupCommandInput,
  type DeleteNodegroupCommandOutput,
  DeleteNodegroupCommand,
} from "./commands/DeleteNodegroupCommand";
import {
  type DeletePodIdentityAssociationCommandInput,
  type DeletePodIdentityAssociationCommandOutput,
  DeletePodIdentityAssociationCommand,
} from "./commands/DeletePodIdentityAssociationCommand";
import {
  type DeregisterClusterCommandInput,
  type DeregisterClusterCommandOutput,
  DeregisterClusterCommand,
} from "./commands/DeregisterClusterCommand";
import {
  type DescribeAccessEntryCommandInput,
  type DescribeAccessEntryCommandOutput,
  DescribeAccessEntryCommand,
} from "./commands/DescribeAccessEntryCommand";
import {
  type DescribeAddonCommandInput,
  type DescribeAddonCommandOutput,
  DescribeAddonCommand,
} from "./commands/DescribeAddonCommand";
import {
  type DescribeAddonConfigurationCommandInput,
  type DescribeAddonConfigurationCommandOutput,
  DescribeAddonConfigurationCommand,
} from "./commands/DescribeAddonConfigurationCommand";
import {
  type DescribeAddonVersionsCommandInput,
  type DescribeAddonVersionsCommandOutput,
  DescribeAddonVersionsCommand,
} from "./commands/DescribeAddonVersionsCommand";
import {
  type DescribeCapabilityCommandInput,
  type DescribeCapabilityCommandOutput,
  DescribeCapabilityCommand,
} from "./commands/DescribeCapabilityCommand";
import {
  type DescribeCertificateAuthorityCommandInput,
  type DescribeCertificateAuthorityCommandOutput,
  DescribeCertificateAuthorityCommand,
} from "./commands/DescribeCertificateAuthorityCommand";
import {
  type DescribeClusterCommandInput,
  type DescribeClusterCommandOutput,
  DescribeClusterCommand,
} from "./commands/DescribeClusterCommand";
import {
  type DescribeClusterVersionsCommandInput,
  type DescribeClusterVersionsCommandOutput,
  DescribeClusterVersionsCommand,
} from "./commands/DescribeClusterVersionsCommand";
import {
  type DescribeEksAnywhereSubscriptionCommandInput,
  type DescribeEksAnywhereSubscriptionCommandOutput,
  DescribeEksAnywhereSubscriptionCommand,
} from "./commands/DescribeEksAnywhereSubscriptionCommand";
import {
  type DescribeFargateProfileCommandInput,
  type DescribeFargateProfileCommandOutput,
  DescribeFargateProfileCommand,
} from "./commands/DescribeFargateProfileCommand";
import {
  type DescribeIdentityProviderConfigCommandInput,
  type DescribeIdentityProviderConfigCommandOutput,
  DescribeIdentityProviderConfigCommand,
} from "./commands/DescribeIdentityProviderConfigCommand";
import {
  type DescribeInsightCommandInput,
  type DescribeInsightCommandOutput,
  DescribeInsightCommand,
} from "./commands/DescribeInsightCommand";
import {
  type DescribeInsightsRefreshCommandInput,
  type DescribeInsightsRefreshCommandOutput,
  DescribeInsightsRefreshCommand,
} from "./commands/DescribeInsightsRefreshCommand";
import {
  type DescribeNodegroupCommandInput,
  type DescribeNodegroupCommandOutput,
  DescribeNodegroupCommand,
} from "./commands/DescribeNodegroupCommand";
import {
  type DescribePodIdentityAssociationCommandInput,
  type DescribePodIdentityAssociationCommandOutput,
  DescribePodIdentityAssociationCommand,
} from "./commands/DescribePodIdentityAssociationCommand";
import {
  type DescribeUpdateCommandInput,
  type DescribeUpdateCommandOutput,
  DescribeUpdateCommand,
} from "./commands/DescribeUpdateCommand";
import {
  type DisassociateAccessPolicyCommandInput,
  type DisassociateAccessPolicyCommandOutput,
  DisassociateAccessPolicyCommand,
} from "./commands/DisassociateAccessPolicyCommand";
import {
  type DisassociateIdentityProviderConfigCommandInput,
  type DisassociateIdentityProviderConfigCommandOutput,
  DisassociateIdentityProviderConfigCommand,
} from "./commands/DisassociateIdentityProviderConfigCommand";
import {
  type ListAccessEntriesCommandInput,
  type ListAccessEntriesCommandOutput,
  ListAccessEntriesCommand,
} from "./commands/ListAccessEntriesCommand";
import {
  type ListAccessPoliciesCommandInput,
  type ListAccessPoliciesCommandOutput,
  ListAccessPoliciesCommand,
} from "./commands/ListAccessPoliciesCommand";
import {
  type ListAddonsCommandInput,
  type ListAddonsCommandOutput,
  ListAddonsCommand,
} from "./commands/ListAddonsCommand";
import {
  type ListAssociatedAccessPoliciesCommandInput,
  type ListAssociatedAccessPoliciesCommandOutput,
  ListAssociatedAccessPoliciesCommand,
} from "./commands/ListAssociatedAccessPoliciesCommand";
import {
  type ListCapabilitiesCommandInput,
  type ListCapabilitiesCommandOutput,
  ListCapabilitiesCommand,
} from "./commands/ListCapabilitiesCommand";
import {
  type ListCertificateAuthoritiesCommandInput,
  type ListCertificateAuthoritiesCommandOutput,
  ListCertificateAuthoritiesCommand,
} from "./commands/ListCertificateAuthoritiesCommand";
import {
  type ListClustersCommandInput,
  type ListClustersCommandOutput,
  ListClustersCommand,
} from "./commands/ListClustersCommand";
import {
  type ListEksAnywhereSubscriptionsCommandInput,
  type ListEksAnywhereSubscriptionsCommandOutput,
  ListEksAnywhereSubscriptionsCommand,
} from "./commands/ListEksAnywhereSubscriptionsCommand";
import {
  type ListFargateProfilesCommandInput,
  type ListFargateProfilesCommandOutput,
  ListFargateProfilesCommand,
} from "./commands/ListFargateProfilesCommand";
import {
  type ListIdentityProviderConfigsCommandInput,
  type ListIdentityProviderConfigsCommandOutput,
  ListIdentityProviderConfigsCommand,
} from "./commands/ListIdentityProviderConfigsCommand";
import {
  type ListInsightsCommandInput,
  type ListInsightsCommandOutput,
  ListInsightsCommand,
} from "./commands/ListInsightsCommand";
import {
  type ListNodegroupsCommandInput,
  type ListNodegroupsCommandOutput,
  ListNodegroupsCommand,
} from "./commands/ListNodegroupsCommand";
import {
  type ListPodIdentityAssociationsCommandInput,
  type ListPodIdentityAssociationsCommandOutput,
  ListPodIdentityAssociationsCommand,
} from "./commands/ListPodIdentityAssociationsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListUpdatesCommandInput,
  type ListUpdatesCommandOutput,
  ListUpdatesCommand,
} from "./commands/ListUpdatesCommand";
import {
  type RegisterClusterCommandInput,
  type RegisterClusterCommandOutput,
  RegisterClusterCommand,
} from "./commands/RegisterClusterCommand";
import {
  type StartInsightsRefreshCommandInput,
  type StartInsightsRefreshCommandOutput,
  StartInsightsRefreshCommand,
} from "./commands/StartInsightsRefreshCommand";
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
  type UpdateAccessEntryCommandInput,
  type UpdateAccessEntryCommandOutput,
  UpdateAccessEntryCommand,
} from "./commands/UpdateAccessEntryCommand";
import {
  type UpdateAddonCommandInput,
  type UpdateAddonCommandOutput,
  UpdateAddonCommand,
} from "./commands/UpdateAddonCommand";
import {
  type UpdateCapabilityCommandInput,
  type UpdateCapabilityCommandOutput,
  UpdateCapabilityCommand,
} from "./commands/UpdateCapabilityCommand";
import {
  type UpdateClusterConfigCommandInput,
  type UpdateClusterConfigCommandOutput,
  UpdateClusterConfigCommand,
} from "./commands/UpdateClusterConfigCommand";
import {
  type UpdateClusterVersionCommandInput,
  type UpdateClusterVersionCommandOutput,
  UpdateClusterVersionCommand,
} from "./commands/UpdateClusterVersionCommand";
import {
  type UpdateEksAnywhereSubscriptionCommandInput,
  type UpdateEksAnywhereSubscriptionCommandOutput,
  UpdateEksAnywhereSubscriptionCommand,
} from "./commands/UpdateEksAnywhereSubscriptionCommand";
import {
  type UpdateNodegroupConfigCommandInput,
  type UpdateNodegroupConfigCommandOutput,
  UpdateNodegroupConfigCommand,
} from "./commands/UpdateNodegroupConfigCommand";
import {
  type UpdateNodegroupVersionCommandInput,
  type UpdateNodegroupVersionCommandOutput,
  UpdateNodegroupVersionCommand,
} from "./commands/UpdateNodegroupVersionCommand";
import {
  type UpdatePodIdentityAssociationCommandInput,
  type UpdatePodIdentityAssociationCommandOutput,
  UpdatePodIdentityAssociationCommand,
} from "./commands/UpdatePodIdentityAssociationCommand";
import { EKSClient } from "./EKSClient";
import type { EKSServiceException } from "./models/EKSServiceException";
import type { ResourceNotFoundException } from "./models/errors";
import { paginateDescribeAddonVersions } from "./pagination/DescribeAddonVersionsPaginator";
import { paginateDescribeClusterVersions } from "./pagination/DescribeClusterVersionsPaginator";
import { paginateListAccessEntries } from "./pagination/ListAccessEntriesPaginator";
import { paginateListAccessPolicies } from "./pagination/ListAccessPoliciesPaginator";
import { paginateListAddons } from "./pagination/ListAddonsPaginator";
import { paginateListAssociatedAccessPolicies } from "./pagination/ListAssociatedAccessPoliciesPaginator";
import { paginateListCapabilities } from "./pagination/ListCapabilitiesPaginator";
import { paginateListCertificateAuthorities } from "./pagination/ListCertificateAuthoritiesPaginator";
import { paginateListClusters } from "./pagination/ListClustersPaginator";
import { paginateListEksAnywhereSubscriptions } from "./pagination/ListEksAnywhereSubscriptionsPaginator";
import { paginateListFargateProfiles } from "./pagination/ListFargateProfilesPaginator";
import { paginateListIdentityProviderConfigs } from "./pagination/ListIdentityProviderConfigsPaginator";
import { paginateListInsights } from "./pagination/ListInsightsPaginator";
import { paginateListNodegroups } from "./pagination/ListNodegroupsPaginator";
import { paginateListPodIdentityAssociations } from "./pagination/ListPodIdentityAssociationsPaginator";
import { paginateListUpdates } from "./pagination/ListUpdatesPaginator";
import { waitUntilAddonActive } from "./waiters/waitForAddonActive";
import { waitUntilAddonDeleted } from "./waiters/waitForAddonDeleted";
import { waitUntilCertificateAuthorityUpdateComplete } from "./waiters/waitForCertificateAuthorityUpdateComplete";
import { waitUntilClusterActive } from "./waiters/waitForClusterActive";
import { waitUntilClusterDeleted } from "./waiters/waitForClusterDeleted";
import { waitUntilFargateProfileActive } from "./waiters/waitForFargateProfileActive";
import { waitUntilFargateProfileDeleted } from "./waiters/waitForFargateProfileDeleted";
import { waitUntilNodegroupActive } from "./waiters/waitForNodegroupActive";
import { waitUntilNodegroupDeleted } from "./waiters/waitForNodegroupDeleted";

const commands = {
  ActivateCertificateAuthorityCommand,
  AssociateAccessPolicyCommand,
  AssociateEncryptionConfigCommand,
  AssociateIdentityProviderConfigCommand,
  CancelUpdateCommand,
  CreateAccessEntryCommand,
  CreateAddonCommand,
  CreateCapabilityCommand,
  CreateCertificateAuthorityCommand,
  CreateClusterCommand,
  CreateEksAnywhereSubscriptionCommand,
  CreateFargateProfileCommand,
  CreateNodegroupCommand,
  CreatePodIdentityAssociationCommand,
  DeleteAccessEntryCommand,
  DeleteAddonCommand,
  DeleteCapabilityCommand,
  DeleteCertificateAuthorityCommand,
  DeleteClusterCommand,
  DeleteEksAnywhereSubscriptionCommand,
  DeleteFargateProfileCommand,
  DeleteNodegroupCommand,
  DeletePodIdentityAssociationCommand,
  DeregisterClusterCommand,
  DescribeAccessEntryCommand,
  DescribeAddonCommand,
  DescribeAddonConfigurationCommand,
  DescribeAddonVersionsCommand,
  DescribeCapabilityCommand,
  DescribeCertificateAuthorityCommand,
  DescribeClusterCommand,
  DescribeClusterVersionsCommand,
  DescribeEksAnywhereSubscriptionCommand,
  DescribeFargateProfileCommand,
  DescribeIdentityProviderConfigCommand,
  DescribeInsightCommand,
  DescribeInsightsRefreshCommand,
  DescribeNodegroupCommand,
  DescribePodIdentityAssociationCommand,
  DescribeUpdateCommand,
  DisassociateAccessPolicyCommand,
  DisassociateIdentityProviderConfigCommand,
  ListAccessEntriesCommand,
  ListAccessPoliciesCommand,
  ListAddonsCommand,
  ListAssociatedAccessPoliciesCommand,
  ListCapabilitiesCommand,
  ListCertificateAuthoritiesCommand,
  ListClustersCommand,
  ListEksAnywhereSubscriptionsCommand,
  ListFargateProfilesCommand,
  ListIdentityProviderConfigsCommand,
  ListInsightsCommand,
  ListNodegroupsCommand,
  ListPodIdentityAssociationsCommand,
  ListTagsForResourceCommand,
  ListUpdatesCommand,
  RegisterClusterCommand,
  StartInsightsRefreshCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAccessEntryCommand,
  UpdateAddonCommand,
  UpdateCapabilityCommand,
  UpdateClusterConfigCommand,
  UpdateClusterVersionCommand,
  UpdateEksAnywhereSubscriptionCommand,
  UpdateNodegroupConfigCommand,
  UpdateNodegroupVersionCommand,
  UpdatePodIdentityAssociationCommand,
};
const paginators = {
  paginateDescribeAddonVersions,
  paginateDescribeClusterVersions,
  paginateListAccessEntries,
  paginateListAccessPolicies,
  paginateListAddons,
  paginateListAssociatedAccessPolicies,
  paginateListCapabilities,
  paginateListCertificateAuthorities,
  paginateListClusters,
  paginateListEksAnywhereSubscriptions,
  paginateListFargateProfiles,
  paginateListIdentityProviderConfigs,
  paginateListInsights,
  paginateListNodegroups,
  paginateListPodIdentityAssociations,
  paginateListUpdates,
};
const waiters = {
  waitUntilAddonActive,
  waitUntilAddonDeleted,
  waitUntilClusterActive,
  waitUntilClusterDeleted,
  waitUntilFargateProfileActive,
  waitUntilFargateProfileDeleted,
  waitUntilNodegroupActive,
  waitUntilNodegroupDeleted,
  waitUntilCertificateAuthorityUpdateComplete,
};

/**
 * @public
 */
export interface EKSRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface EKS {
  /**
   * @see {@link ActivateCertificateAuthorityCommand}
   */
  activateCertificateAuthority(
    args: ActivateCertificateAuthorityCommandInput,
    options?: EKSRequestOptions
  ): Promise<ActivateCertificateAuthorityCommandOutput>;
  activateCertificateAuthority(
    args: ActivateCertificateAuthorityCommandInput,
    cb: (err: any, data?: ActivateCertificateAuthorityCommandOutput) => void
  ): void;
  activateCertificateAuthority(
    args: ActivateCertificateAuthorityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ActivateCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateAccessPolicyCommand}
   */
  associateAccessPolicy(
    args: AssociateAccessPolicyCommandInput,
    options?: EKSRequestOptions
  ): Promise<AssociateAccessPolicyCommandOutput>;
  associateAccessPolicy(
    args: AssociateAccessPolicyCommandInput,
    cb: (err: any, data?: AssociateAccessPolicyCommandOutput) => void
  ): void;
  associateAccessPolicy(
    args: AssociateAccessPolicyCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: AssociateAccessPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateEncryptionConfigCommand}
   */
  associateEncryptionConfig(
    args: AssociateEncryptionConfigCommandInput,
    options?: EKSRequestOptions
  ): Promise<AssociateEncryptionConfigCommandOutput>;
  associateEncryptionConfig(
    args: AssociateEncryptionConfigCommandInput,
    cb: (err: any, data?: AssociateEncryptionConfigCommandOutput) => void
  ): void;
  associateEncryptionConfig(
    args: AssociateEncryptionConfigCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: AssociateEncryptionConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateIdentityProviderConfigCommand}
   */
  associateIdentityProviderConfig(
    args: AssociateIdentityProviderConfigCommandInput,
    options?: EKSRequestOptions
  ): Promise<AssociateIdentityProviderConfigCommandOutput>;
  associateIdentityProviderConfig(
    args: AssociateIdentityProviderConfigCommandInput,
    cb: (err: any, data?: AssociateIdentityProviderConfigCommandOutput) => void
  ): void;
  associateIdentityProviderConfig(
    args: AssociateIdentityProviderConfigCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: AssociateIdentityProviderConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelUpdateCommand}
   */
  cancelUpdate(
    args: CancelUpdateCommandInput,
    options?: EKSRequestOptions
  ): Promise<CancelUpdateCommandOutput>;
  cancelUpdate(
    args: CancelUpdateCommandInput,
    cb: (err: any, data?: CancelUpdateCommandOutput) => void
  ): void;
  cancelUpdate(
    args: CancelUpdateCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CancelUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccessEntryCommand}
   */
  createAccessEntry(
    args: CreateAccessEntryCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateAccessEntryCommandOutput>;
  createAccessEntry(
    args: CreateAccessEntryCommandInput,
    cb: (err: any, data?: CreateAccessEntryCommandOutput) => void
  ): void;
  createAccessEntry(
    args: CreateAccessEntryCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateAccessEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAddonCommand}
   */
  createAddon(
    args: CreateAddonCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateAddonCommandOutput>;
  createAddon(
    args: CreateAddonCommandInput,
    cb: (err: any, data?: CreateAddonCommandOutput) => void
  ): void;
  createAddon(
    args: CreateAddonCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateAddonCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapabilityCommand}
   */
  createCapability(
    args: CreateCapabilityCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateCapabilityCommandOutput>;
  createCapability(
    args: CreateCapabilityCommandInput,
    cb: (err: any, data?: CreateCapabilityCommandOutput) => void
  ): void;
  createCapability(
    args: CreateCapabilityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCertificateAuthorityCommand}
   */
  createCertificateAuthority(
    args: CreateCertificateAuthorityCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateCertificateAuthorityCommandOutput>;
  createCertificateAuthority(
    args: CreateCertificateAuthorityCommandInput,
    cb: (err: any, data?: CreateCertificateAuthorityCommandOutput) => void
  ): void;
  createCertificateAuthority(
    args: CreateCertificateAuthorityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClusterCommand}
   */
  createCluster(
    args: CreateClusterCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateClusterCommandOutput>;
  createCluster(
    args: CreateClusterCommandInput,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;
  createCluster(
    args: CreateClusterCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEksAnywhereSubscriptionCommand}
   */
  createEksAnywhereSubscription(
    args: CreateEksAnywhereSubscriptionCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateEksAnywhereSubscriptionCommandOutput>;
  createEksAnywhereSubscription(
    args: CreateEksAnywhereSubscriptionCommandInput,
    cb: (err: any, data?: CreateEksAnywhereSubscriptionCommandOutput) => void
  ): void;
  createEksAnywhereSubscription(
    args: CreateEksAnywhereSubscriptionCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateEksAnywhereSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFargateProfileCommand}
   */
  createFargateProfile(
    args: CreateFargateProfileCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateFargateProfileCommandOutput>;
  createFargateProfile(
    args: CreateFargateProfileCommandInput,
    cb: (err: any, data?: CreateFargateProfileCommandOutput) => void
  ): void;
  createFargateProfile(
    args: CreateFargateProfileCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateFargateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNodegroupCommand}
   */
  createNodegroup(
    args: CreateNodegroupCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreateNodegroupCommandOutput>;
  createNodegroup(
    args: CreateNodegroupCommandInput,
    cb: (err: any, data?: CreateNodegroupCommandOutput) => void
  ): void;
  createNodegroup(
    args: CreateNodegroupCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreateNodegroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePodIdentityAssociationCommand}
   */
  createPodIdentityAssociation(
    args: CreatePodIdentityAssociationCommandInput,
    options?: EKSRequestOptions
  ): Promise<CreatePodIdentityAssociationCommandOutput>;
  createPodIdentityAssociation(
    args: CreatePodIdentityAssociationCommandInput,
    cb: (err: any, data?: CreatePodIdentityAssociationCommandOutput) => void
  ): void;
  createPodIdentityAssociation(
    args: CreatePodIdentityAssociationCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: CreatePodIdentityAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccessEntryCommand}
   */
  deleteAccessEntry(
    args: DeleteAccessEntryCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteAccessEntryCommandOutput>;
  deleteAccessEntry(
    args: DeleteAccessEntryCommandInput,
    cb: (err: any, data?: DeleteAccessEntryCommandOutput) => void
  ): void;
  deleteAccessEntry(
    args: DeleteAccessEntryCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteAccessEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAddonCommand}
   */
  deleteAddon(
    args: DeleteAddonCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteAddonCommandOutput>;
  deleteAddon(
    args: DeleteAddonCommandInput,
    cb: (err: any, data?: DeleteAddonCommandOutput) => void
  ): void;
  deleteAddon(
    args: DeleteAddonCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteAddonCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCapabilityCommand}
   */
  deleteCapability(
    args: DeleteCapabilityCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteCapabilityCommandOutput>;
  deleteCapability(
    args: DeleteCapabilityCommandInput,
    cb: (err: any, data?: DeleteCapabilityCommandOutput) => void
  ): void;
  deleteCapability(
    args: DeleteCapabilityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCertificateAuthorityCommand}
   */
  deleteCertificateAuthority(
    args: DeleteCertificateAuthorityCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteCertificateAuthorityCommandOutput>;
  deleteCertificateAuthority(
    args: DeleteCertificateAuthorityCommandInput,
    cb: (err: any, data?: DeleteCertificateAuthorityCommandOutput) => void
  ): void;
  deleteCertificateAuthority(
    args: DeleteCertificateAuthorityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClusterCommand}
   */
  deleteCluster(
    args: DeleteClusterCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteClusterCommandOutput>;
  deleteCluster(
    args: DeleteClusterCommandInput,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;
  deleteCluster(
    args: DeleteClusterCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEksAnywhereSubscriptionCommand}
   */
  deleteEksAnywhereSubscription(
    args: DeleteEksAnywhereSubscriptionCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteEksAnywhereSubscriptionCommandOutput>;
  deleteEksAnywhereSubscription(
    args: DeleteEksAnywhereSubscriptionCommandInput,
    cb: (err: any, data?: DeleteEksAnywhereSubscriptionCommandOutput) => void
  ): void;
  deleteEksAnywhereSubscription(
    args: DeleteEksAnywhereSubscriptionCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteEksAnywhereSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFargateProfileCommand}
   */
  deleteFargateProfile(
    args: DeleteFargateProfileCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteFargateProfileCommandOutput>;
  deleteFargateProfile(
    args: DeleteFargateProfileCommandInput,
    cb: (err: any, data?: DeleteFargateProfileCommandOutput) => void
  ): void;
  deleteFargateProfile(
    args: DeleteFargateProfileCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteFargateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNodegroupCommand}
   */
  deleteNodegroup(
    args: DeleteNodegroupCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeleteNodegroupCommandOutput>;
  deleteNodegroup(
    args: DeleteNodegroupCommandInput,
    cb: (err: any, data?: DeleteNodegroupCommandOutput) => void
  ): void;
  deleteNodegroup(
    args: DeleteNodegroupCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeleteNodegroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePodIdentityAssociationCommand}
   */
  deletePodIdentityAssociation(
    args: DeletePodIdentityAssociationCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeletePodIdentityAssociationCommandOutput>;
  deletePodIdentityAssociation(
    args: DeletePodIdentityAssociationCommandInput,
    cb: (err: any, data?: DeletePodIdentityAssociationCommandOutput) => void
  ): void;
  deletePodIdentityAssociation(
    args: DeletePodIdentityAssociationCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeletePodIdentityAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterClusterCommand}
   */
  deregisterCluster(
    args: DeregisterClusterCommandInput,
    options?: EKSRequestOptions
  ): Promise<DeregisterClusterCommandOutput>;
  deregisterCluster(
    args: DeregisterClusterCommandInput,
    cb: (err: any, data?: DeregisterClusterCommandOutput) => void
  ): void;
  deregisterCluster(
    args: DeregisterClusterCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DeregisterClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccessEntryCommand}
   */
  describeAccessEntry(
    args: DescribeAccessEntryCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeAccessEntryCommandOutput>;
  describeAccessEntry(
    args: DescribeAccessEntryCommandInput,
    cb: (err: any, data?: DescribeAccessEntryCommandOutput) => void
  ): void;
  describeAccessEntry(
    args: DescribeAccessEntryCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeAccessEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddonCommand}
   */
  describeAddon(
    args: DescribeAddonCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeAddonCommandOutput>;
  describeAddon(
    args: DescribeAddonCommandInput,
    cb: (err: any, data?: DescribeAddonCommandOutput) => void
  ): void;
  describeAddon(
    args: DescribeAddonCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeAddonCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddonConfigurationCommand}
   */
  describeAddonConfiguration(
    args: DescribeAddonConfigurationCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeAddonConfigurationCommandOutput>;
  describeAddonConfiguration(
    args: DescribeAddonConfigurationCommandInput,
    cb: (err: any, data?: DescribeAddonConfigurationCommandOutput) => void
  ): void;
  describeAddonConfiguration(
    args: DescribeAddonConfigurationCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeAddonConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddonVersionsCommand}
   */
  describeAddonVersions(): Promise<DescribeAddonVersionsCommandOutput>;
  describeAddonVersions(
    args: DescribeAddonVersionsCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeAddonVersionsCommandOutput>;
  describeAddonVersions(
    args: DescribeAddonVersionsCommandInput,
    cb: (err: any, data?: DescribeAddonVersionsCommandOutput) => void
  ): void;
  describeAddonVersions(
    args: DescribeAddonVersionsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeAddonVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapabilityCommand}
   */
  describeCapability(
    args: DescribeCapabilityCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeCapabilityCommandOutput>;
  describeCapability(
    args: DescribeCapabilityCommandInput,
    cb: (err: any, data?: DescribeCapabilityCommandOutput) => void
  ): void;
  describeCapability(
    args: DescribeCapabilityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCertificateAuthorityCommand}
   */
  describeCertificateAuthority(
    args: DescribeCertificateAuthorityCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeCertificateAuthorityCommandOutput>;
  describeCertificateAuthority(
    args: DescribeCertificateAuthorityCommandInput,
    cb: (err: any, data?: DescribeCertificateAuthorityCommandOutput) => void
  ): void;
  describeCertificateAuthority(
    args: DescribeCertificateAuthorityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterCommand}
   */
  describeCluster(
    args: DescribeClusterCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeClusterCommandOutput>;
  describeCluster(
    args: DescribeClusterCommandInput,
    cb: (err: any, data?: DescribeClusterCommandOutput) => void
  ): void;
  describeCluster(
    args: DescribeClusterCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterVersionsCommand}
   */
  describeClusterVersions(): Promise<DescribeClusterVersionsCommandOutput>;
  describeClusterVersions(
    args: DescribeClusterVersionsCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeClusterVersionsCommandOutput>;
  describeClusterVersions(
    args: DescribeClusterVersionsCommandInput,
    cb: (err: any, data?: DescribeClusterVersionsCommandOutput) => void
  ): void;
  describeClusterVersions(
    args: DescribeClusterVersionsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeClusterVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEksAnywhereSubscriptionCommand}
   */
  describeEksAnywhereSubscription(
    args: DescribeEksAnywhereSubscriptionCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeEksAnywhereSubscriptionCommandOutput>;
  describeEksAnywhereSubscription(
    args: DescribeEksAnywhereSubscriptionCommandInput,
    cb: (err: any, data?: DescribeEksAnywhereSubscriptionCommandOutput) => void
  ): void;
  describeEksAnywhereSubscription(
    args: DescribeEksAnywhereSubscriptionCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeEksAnywhereSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFargateProfileCommand}
   */
  describeFargateProfile(
    args: DescribeFargateProfileCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeFargateProfileCommandOutput>;
  describeFargateProfile(
    args: DescribeFargateProfileCommandInput,
    cb: (err: any, data?: DescribeFargateProfileCommandOutput) => void
  ): void;
  describeFargateProfile(
    args: DescribeFargateProfileCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeFargateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIdentityProviderConfigCommand}
   */
  describeIdentityProviderConfig(
    args: DescribeIdentityProviderConfigCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeIdentityProviderConfigCommandOutput>;
  describeIdentityProviderConfig(
    args: DescribeIdentityProviderConfigCommandInput,
    cb: (err: any, data?: DescribeIdentityProviderConfigCommandOutput) => void
  ): void;
  describeIdentityProviderConfig(
    args: DescribeIdentityProviderConfigCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeIdentityProviderConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInsightCommand}
   */
  describeInsight(
    args: DescribeInsightCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeInsightCommandOutput>;
  describeInsight(
    args: DescribeInsightCommandInput,
    cb: (err: any, data?: DescribeInsightCommandOutput) => void
  ): void;
  describeInsight(
    args: DescribeInsightCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeInsightCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInsightsRefreshCommand}
   */
  describeInsightsRefresh(
    args: DescribeInsightsRefreshCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeInsightsRefreshCommandOutput>;
  describeInsightsRefresh(
    args: DescribeInsightsRefreshCommandInput,
    cb: (err: any, data?: DescribeInsightsRefreshCommandOutput) => void
  ): void;
  describeInsightsRefresh(
    args: DescribeInsightsRefreshCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeInsightsRefreshCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNodegroupCommand}
   */
  describeNodegroup(
    args: DescribeNodegroupCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeNodegroupCommandOutput>;
  describeNodegroup(
    args: DescribeNodegroupCommandInput,
    cb: (err: any, data?: DescribeNodegroupCommandOutput) => void
  ): void;
  describeNodegroup(
    args: DescribeNodegroupCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeNodegroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePodIdentityAssociationCommand}
   */
  describePodIdentityAssociation(
    args: DescribePodIdentityAssociationCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribePodIdentityAssociationCommandOutput>;
  describePodIdentityAssociation(
    args: DescribePodIdentityAssociationCommandInput,
    cb: (err: any, data?: DescribePodIdentityAssociationCommandOutput) => void
  ): void;
  describePodIdentityAssociation(
    args: DescribePodIdentityAssociationCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribePodIdentityAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUpdateCommand}
   */
  describeUpdate(
    args: DescribeUpdateCommandInput,
    options?: EKSRequestOptions
  ): Promise<DescribeUpdateCommandOutput>;
  describeUpdate(
    args: DescribeUpdateCommandInput,
    cb: (err: any, data?: DescribeUpdateCommandOutput) => void
  ): void;
  describeUpdate(
    args: DescribeUpdateCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DescribeUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateAccessPolicyCommand}
   */
  disassociateAccessPolicy(
    args: DisassociateAccessPolicyCommandInput,
    options?: EKSRequestOptions
  ): Promise<DisassociateAccessPolicyCommandOutput>;
  disassociateAccessPolicy(
    args: DisassociateAccessPolicyCommandInput,
    cb: (err: any, data?: DisassociateAccessPolicyCommandOutput) => void
  ): void;
  disassociateAccessPolicy(
    args: DisassociateAccessPolicyCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DisassociateAccessPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateIdentityProviderConfigCommand}
   */
  disassociateIdentityProviderConfig(
    args: DisassociateIdentityProviderConfigCommandInput,
    options?: EKSRequestOptions
  ): Promise<DisassociateIdentityProviderConfigCommandOutput>;
  disassociateIdentityProviderConfig(
    args: DisassociateIdentityProviderConfigCommandInput,
    cb: (err: any, data?: DisassociateIdentityProviderConfigCommandOutput) => void
  ): void;
  disassociateIdentityProviderConfig(
    args: DisassociateIdentityProviderConfigCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: DisassociateIdentityProviderConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessEntriesCommand}
   */
  listAccessEntries(
    args: ListAccessEntriesCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListAccessEntriesCommandOutput>;
  listAccessEntries(
    args: ListAccessEntriesCommandInput,
    cb: (err: any, data?: ListAccessEntriesCommandOutput) => void
  ): void;
  listAccessEntries(
    args: ListAccessEntriesCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListAccessEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessPoliciesCommand}
   */
  listAccessPolicies(): Promise<ListAccessPoliciesCommandOutput>;
  listAccessPolicies(
    args: ListAccessPoliciesCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListAccessPoliciesCommandOutput>;
  listAccessPolicies(
    args: ListAccessPoliciesCommandInput,
    cb: (err: any, data?: ListAccessPoliciesCommandOutput) => void
  ): void;
  listAccessPolicies(
    args: ListAccessPoliciesCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListAccessPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAddonsCommand}
   */
  listAddons(
    args: ListAddonsCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListAddonsCommandOutput>;
  listAddons(
    args: ListAddonsCommandInput,
    cb: (err: any, data?: ListAddonsCommandOutput) => void
  ): void;
  listAddons(
    args: ListAddonsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListAddonsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedAccessPoliciesCommand}
   */
  listAssociatedAccessPolicies(
    args: ListAssociatedAccessPoliciesCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListAssociatedAccessPoliciesCommandOutput>;
  listAssociatedAccessPolicies(
    args: ListAssociatedAccessPoliciesCommandInput,
    cb: (err: any, data?: ListAssociatedAccessPoliciesCommandOutput) => void
  ): void;
  listAssociatedAccessPolicies(
    args: ListAssociatedAccessPoliciesCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListAssociatedAccessPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCapabilitiesCommand}
   */
  listCapabilities(
    args: ListCapabilitiesCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListCapabilitiesCommandOutput>;
  listCapabilities(
    args: ListCapabilitiesCommandInput,
    cb: (err: any, data?: ListCapabilitiesCommandOutput) => void
  ): void;
  listCapabilities(
    args: ListCapabilitiesCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListCapabilitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateAuthoritiesCommand}
   */
  listCertificateAuthorities(
    args: ListCertificateAuthoritiesCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListCertificateAuthoritiesCommandOutput>;
  listCertificateAuthorities(
    args: ListCertificateAuthoritiesCommandInput,
    cb: (err: any, data?: ListCertificateAuthoritiesCommandOutput) => void
  ): void;
  listCertificateAuthorities(
    args: ListCertificateAuthoritiesCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListCertificateAuthoritiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClustersCommand}
   */
  listClusters(): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;
  listClusters(
    args: ListClustersCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEksAnywhereSubscriptionsCommand}
   */
  listEksAnywhereSubscriptions(): Promise<ListEksAnywhereSubscriptionsCommandOutput>;
  listEksAnywhereSubscriptions(
    args: ListEksAnywhereSubscriptionsCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListEksAnywhereSubscriptionsCommandOutput>;
  listEksAnywhereSubscriptions(
    args: ListEksAnywhereSubscriptionsCommandInput,
    cb: (err: any, data?: ListEksAnywhereSubscriptionsCommandOutput) => void
  ): void;
  listEksAnywhereSubscriptions(
    args: ListEksAnywhereSubscriptionsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListEksAnywhereSubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFargateProfilesCommand}
   */
  listFargateProfiles(
    args: ListFargateProfilesCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListFargateProfilesCommandOutput>;
  listFargateProfiles(
    args: ListFargateProfilesCommandInput,
    cb: (err: any, data?: ListFargateProfilesCommandOutput) => void
  ): void;
  listFargateProfiles(
    args: ListFargateProfilesCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListFargateProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIdentityProviderConfigsCommand}
   */
  listIdentityProviderConfigs(
    args: ListIdentityProviderConfigsCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListIdentityProviderConfigsCommandOutput>;
  listIdentityProviderConfigs(
    args: ListIdentityProviderConfigsCommandInput,
    cb: (err: any, data?: ListIdentityProviderConfigsCommandOutput) => void
  ): void;
  listIdentityProviderConfigs(
    args: ListIdentityProviderConfigsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListIdentityProviderConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInsightsCommand}
   */
  listInsights(
    args: ListInsightsCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListInsightsCommandOutput>;
  listInsights(
    args: ListInsightsCommandInput,
    cb: (err: any, data?: ListInsightsCommandOutput) => void
  ): void;
  listInsights(
    args: ListInsightsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNodegroupsCommand}
   */
  listNodegroups(
    args: ListNodegroupsCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListNodegroupsCommandOutput>;
  listNodegroups(
    args: ListNodegroupsCommandInput,
    cb: (err: any, data?: ListNodegroupsCommandOutput) => void
  ): void;
  listNodegroups(
    args: ListNodegroupsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListNodegroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPodIdentityAssociationsCommand}
   */
  listPodIdentityAssociations(
    args: ListPodIdentityAssociationsCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListPodIdentityAssociationsCommandOutput>;
  listPodIdentityAssociations(
    args: ListPodIdentityAssociationsCommandInput,
    cb: (err: any, data?: ListPodIdentityAssociationsCommandOutput) => void
  ): void;
  listPodIdentityAssociations(
    args: ListPodIdentityAssociationsCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListPodIdentityAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUpdatesCommand}
   */
  listUpdates(
    args: ListUpdatesCommandInput,
    options?: EKSRequestOptions
  ): Promise<ListUpdatesCommandOutput>;
  listUpdates(
    args: ListUpdatesCommandInput,
    cb: (err: any, data?: ListUpdatesCommandOutput) => void
  ): void;
  listUpdates(
    args: ListUpdatesCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: ListUpdatesCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterClusterCommand}
   */
  registerCluster(
    args: RegisterClusterCommandInput,
    options?: EKSRequestOptions
  ): Promise<RegisterClusterCommandOutput>;
  registerCluster(
    args: RegisterClusterCommandInput,
    cb: (err: any, data?: RegisterClusterCommandOutput) => void
  ): void;
  registerCluster(
    args: RegisterClusterCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: RegisterClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link StartInsightsRefreshCommand}
   */
  startInsightsRefresh(
    args: StartInsightsRefreshCommandInput,
    options?: EKSRequestOptions
  ): Promise<StartInsightsRefreshCommandOutput>;
  startInsightsRefresh(
    args: StartInsightsRefreshCommandInput,
    cb: (err: any, data?: StartInsightsRefreshCommandOutput) => void
  ): void;
  startInsightsRefresh(
    args: StartInsightsRefreshCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: StartInsightsRefreshCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: EKSRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: EKSRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAccessEntryCommand}
   */
  updateAccessEntry(
    args: UpdateAccessEntryCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateAccessEntryCommandOutput>;
  updateAccessEntry(
    args: UpdateAccessEntryCommandInput,
    cb: (err: any, data?: UpdateAccessEntryCommandOutput) => void
  ): void;
  updateAccessEntry(
    args: UpdateAccessEntryCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateAccessEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAddonCommand}
   */
  updateAddon(
    args: UpdateAddonCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateAddonCommandOutput>;
  updateAddon(
    args: UpdateAddonCommandInput,
    cb: (err: any, data?: UpdateAddonCommandOutput) => void
  ): void;
  updateAddon(
    args: UpdateAddonCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateAddonCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCapabilityCommand}
   */
  updateCapability(
    args: UpdateCapabilityCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateCapabilityCommandOutput>;
  updateCapability(
    args: UpdateCapabilityCommandInput,
    cb: (err: any, data?: UpdateCapabilityCommandOutput) => void
  ): void;
  updateCapability(
    args: UpdateCapabilityCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateCapabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterConfigCommand}
   */
  updateClusterConfig(
    args: UpdateClusterConfigCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateClusterConfigCommandOutput>;
  updateClusterConfig(
    args: UpdateClusterConfigCommandInput,
    cb: (err: any, data?: UpdateClusterConfigCommandOutput) => void
  ): void;
  updateClusterConfig(
    args: UpdateClusterConfigCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateClusterConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterVersionCommand}
   */
  updateClusterVersion(
    args: UpdateClusterVersionCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateClusterVersionCommandOutput>;
  updateClusterVersion(
    args: UpdateClusterVersionCommandInput,
    cb: (err: any, data?: UpdateClusterVersionCommandOutput) => void
  ): void;
  updateClusterVersion(
    args: UpdateClusterVersionCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateClusterVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEksAnywhereSubscriptionCommand}
   */
  updateEksAnywhereSubscription(
    args: UpdateEksAnywhereSubscriptionCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateEksAnywhereSubscriptionCommandOutput>;
  updateEksAnywhereSubscription(
    args: UpdateEksAnywhereSubscriptionCommandInput,
    cb: (err: any, data?: UpdateEksAnywhereSubscriptionCommandOutput) => void
  ): void;
  updateEksAnywhereSubscription(
    args: UpdateEksAnywhereSubscriptionCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateEksAnywhereSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNodegroupConfigCommand}
   */
  updateNodegroupConfig(
    args: UpdateNodegroupConfigCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateNodegroupConfigCommandOutput>;
  updateNodegroupConfig(
    args: UpdateNodegroupConfigCommandInput,
    cb: (err: any, data?: UpdateNodegroupConfigCommandOutput) => void
  ): void;
  updateNodegroupConfig(
    args: UpdateNodegroupConfigCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateNodegroupConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNodegroupVersionCommand}
   */
  updateNodegroupVersion(
    args: UpdateNodegroupVersionCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdateNodegroupVersionCommandOutput>;
  updateNodegroupVersion(
    args: UpdateNodegroupVersionCommandInput,
    cb: (err: any, data?: UpdateNodegroupVersionCommandOutput) => void
  ): void;
  updateNodegroupVersion(
    args: UpdateNodegroupVersionCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdateNodegroupVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePodIdentityAssociationCommand}
   */
  updatePodIdentityAssociation(
    args: UpdatePodIdentityAssociationCommandInput,
    options?: EKSRequestOptions
  ): Promise<UpdatePodIdentityAssociationCommandOutput>;
  updatePodIdentityAssociation(
    args: UpdatePodIdentityAssociationCommandInput,
    cb: (err: any, data?: UpdatePodIdentityAssociationCommandOutput) => void
  ): void;
  updatePodIdentityAssociation(
    args: UpdatePodIdentityAssociationCommandInput,
    options: EKSRequestOptions,
    cb: (err: any, data?: UpdatePodIdentityAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddonVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeAddonVersionsCommandOutput}.
   */
  paginateDescribeAddonVersions(
    args?: DescribeAddonVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeAddonVersionsCommandOutput, NonNullable<DescribeAddonVersionsCommandOutput["addons"]>[number]>;

  /**
   * @see {@link DescribeClusterVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClusterVersionsCommandOutput}.
   */
  paginateDescribeClusterVersions(
    args?: DescribeClusterVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClusterVersionsCommandOutput, NonNullable<DescribeClusterVersionsCommandOutput["clusterVersions"]>[number]>;

  /**
   * @see {@link ListAccessEntriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessEntriesCommandOutput}.
   */
  paginateListAccessEntries(
    args: ListAccessEntriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessEntriesCommandOutput, NonNullable<ListAccessEntriesCommandOutput["accessEntries"]>[number]>;

  /**
   * @see {@link ListAccessPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessPoliciesCommandOutput}.
   */
  paginateListAccessPolicies(
    args?: ListAccessPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessPoliciesCommandOutput, NonNullable<ListAccessPoliciesCommandOutput["accessPolicies"]>[number]>;

  /**
   * @see {@link ListAddonsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAddonsCommandOutput}.
   */
  paginateListAddons(
    args: ListAddonsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAddonsCommandOutput, NonNullable<ListAddonsCommandOutput["addons"]>[number]>;

  /**
   * @see {@link ListAssociatedAccessPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociatedAccessPoliciesCommandOutput}.
   */
  paginateListAssociatedAccessPolicies(
    args: ListAssociatedAccessPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssociatedAccessPoliciesCommandOutput, NonNullable<ListAssociatedAccessPoliciesCommandOutput["associatedAccessPolicies"]>[number]>;

  /**
   * @see {@link ListCapabilitiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCapabilitiesCommandOutput}.
   */
  paginateListCapabilities(
    args: ListCapabilitiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCapabilitiesCommandOutput, NonNullable<ListCapabilitiesCommandOutput["capabilities"]>[number]>;

  /**
   * @see {@link ListCertificateAuthoritiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificateAuthoritiesCommandOutput}.
   */
  paginateListCertificateAuthorities(
    args: ListCertificateAuthoritiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificateAuthoritiesCommandOutput, NonNullable<ListCertificateAuthoritiesCommandOutput["certificateAuthorities"]>[number]>;

  /**
   * @see {@link ListClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClustersCommandOutput}.
   */
  paginateListClusters(
    args?: ListClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["clusters"]>[number]>;

  /**
   * @see {@link ListEksAnywhereSubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEksAnywhereSubscriptionsCommandOutput}.
   */
  paginateListEksAnywhereSubscriptions(
    args?: ListEksAnywhereSubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEksAnywhereSubscriptionsCommandOutput, NonNullable<ListEksAnywhereSubscriptionsCommandOutput["subscriptions"]>[number]>;

  /**
   * @see {@link ListFargateProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFargateProfilesCommandOutput}.
   */
  paginateListFargateProfiles(
    args: ListFargateProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFargateProfilesCommandOutput, NonNullable<ListFargateProfilesCommandOutput["fargateProfileNames"]>[number]>;

  /**
   * @see {@link ListIdentityProviderConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIdentityProviderConfigsCommandOutput}.
   */
  paginateListIdentityProviderConfigs(
    args: ListIdentityProviderConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIdentityProviderConfigsCommandOutput, NonNullable<ListIdentityProviderConfigsCommandOutput["identityProviderConfigs"]>[number]>;

  /**
   * @see {@link ListInsightsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInsightsCommandOutput}.
   */
  paginateListInsights(
    args: ListInsightsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInsightsCommandOutput, NonNullable<ListInsightsCommandOutput["insights"]>[number]>;

  /**
   * @see {@link ListNodegroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNodegroupsCommandOutput}.
   */
  paginateListNodegroups(
    args: ListNodegroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNodegroupsCommandOutput, NonNullable<ListNodegroupsCommandOutput["nodegroups"]>[number]>;

  /**
   * @see {@link ListPodIdentityAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPodIdentityAssociationsCommandOutput}.
   */
  paginateListPodIdentityAssociations(
    args: ListPodIdentityAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPodIdentityAssociationsCommandOutput, NonNullable<ListPodIdentityAssociationsCommandOutput["associations"]>[number]>;

  /**
   * @see {@link ListUpdatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUpdatesCommandOutput}.
   */
  paginateListUpdates(
    args: ListUpdatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUpdatesCommandOutput, NonNullable<ListUpdatesCommandOutput["updateIds"]>[number]>;

  /**
   * @see {@link DescribeAddonCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAddonActive(
    args: DescribeAddonCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<DescribeAddonCommandOutput>>;

  /**
   * @see {@link DescribeAddonCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAddonDeleted(
    args: DescribeAddonCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeClusterCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilClusterActive(
    args: DescribeClusterCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<DescribeClusterCommandOutput>>;

  /**
   * @see {@link DescribeClusterCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilClusterDeleted(
    args: DescribeClusterCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeFargateProfileCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFargateProfileActive(
    args: DescribeFargateProfileCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<DescribeFargateProfileCommandOutput>>;

  /**
   * @see {@link DescribeFargateProfileCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFargateProfileDeleted(
    args: DescribeFargateProfileCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeNodegroupCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNodegroupActive(
    args: DescribeNodegroupCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<DescribeNodegroupCommandOutput>>;

  /**
   * @see {@link DescribeNodegroupCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNodegroupDeleted(
    args: DescribeNodegroupCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeUpdateCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCertificateAuthorityUpdateComplete(
    args: DescribeUpdateCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EKS>, "client">
  ): Promise<WaiterResult<DescribeUpdateCommandOutput>>;
}

/**
 * Amazon Elastic Kubernetes Service (Amazon EKS) is a managed service that makes it easy for you to run Kubernetes on Amazon Web Services
 * without needing to setup or maintain your own Kubernetes control plane. Kubernetes is an open-source system for automating the
 * deployment, scaling, and management of containerized applications.
 *
 * Amazon EKS runs up-to-date versions of the open-source Kubernetes software, so you can use all the existing plugins and tooling from
 * the Kubernetes community. Applications running on Amazon EKS are fully compatible with applications running on any standard Kubernetes
 * environment, whether running in on-premises data centers or public clouds. This means that you can easily migrate any standard
 * Kubernetes application to Amazon EKS without any code modification required.
 *
 * @public
 */
export class EKS extends EKSClient implements EKS {}
createAggregatedClient(commands, EKS, { paginators, waiters });
