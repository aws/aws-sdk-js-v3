// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AcceptMarketplaceRegistrationCommandInput,
  type AcceptMarketplaceRegistrationCommandOutput,
  AcceptMarketplaceRegistrationCommand,
} from "./commands/AcceptMarketplaceRegistrationCommand";
import {
  type AssociateIamRoleToResourceCommandInput,
  type AssociateIamRoleToResourceCommandOutput,
  AssociateIamRoleToResourceCommand,
} from "./commands/AssociateIamRoleToResourceCommand";
import {
  type AssociateVirtualMachinesToCloudVmClusterCommandInput,
  type AssociateVirtualMachinesToCloudVmClusterCommandOutput,
  AssociateVirtualMachinesToCloudVmClusterCommand,
} from "./commands/AssociateVirtualMachinesToCloudVmClusterCommand";
import {
  type AssociateVirtualMachinesToExadbVmClusterCommandInput,
  type AssociateVirtualMachinesToExadbVmClusterCommandOutput,
  AssociateVirtualMachinesToExadbVmClusterCommand,
} from "./commands/AssociateVirtualMachinesToExadbVmClusterCommand";
import {
  type CreateAutonomousDatabaseBackupCommandInput,
  type CreateAutonomousDatabaseBackupCommandOutput,
  CreateAutonomousDatabaseBackupCommand,
} from "./commands/CreateAutonomousDatabaseBackupCommand";
import {
  type CreateAutonomousDatabaseCommandInput,
  type CreateAutonomousDatabaseCommandOutput,
  CreateAutonomousDatabaseCommand,
} from "./commands/CreateAutonomousDatabaseCommand";
import {
  type CreateAutonomousDatabaseWalletCommandInput,
  type CreateAutonomousDatabaseWalletCommandOutput,
  CreateAutonomousDatabaseWalletCommand,
} from "./commands/CreateAutonomousDatabaseWalletCommand";
import {
  type CreateCloudAutonomousVmClusterCommandInput,
  type CreateCloudAutonomousVmClusterCommandOutput,
  CreateCloudAutonomousVmClusterCommand,
} from "./commands/CreateCloudAutonomousVmClusterCommand";
import {
  type CreateCloudExadataInfrastructureCommandInput,
  type CreateCloudExadataInfrastructureCommandOutput,
  CreateCloudExadataInfrastructureCommand,
} from "./commands/CreateCloudExadataInfrastructureCommand";
import {
  type CreateCloudVmClusterCommandInput,
  type CreateCloudVmClusterCommandOutput,
  CreateCloudVmClusterCommand,
} from "./commands/CreateCloudVmClusterCommand";
import {
  type CreateExadbVmClusterCommandInput,
  type CreateExadbVmClusterCommandOutput,
  CreateExadbVmClusterCommand,
} from "./commands/CreateExadbVmClusterCommand";
import {
  type CreateExascaleDbStorageVaultCommandInput,
  type CreateExascaleDbStorageVaultCommandOutput,
  CreateExascaleDbStorageVaultCommand,
} from "./commands/CreateExascaleDbStorageVaultCommand";
import {
  type CreateOdbNetworkCommandInput,
  type CreateOdbNetworkCommandOutput,
  CreateOdbNetworkCommand,
} from "./commands/CreateOdbNetworkCommand";
import {
  type CreateOdbPeeringConnectionCommandInput,
  type CreateOdbPeeringConnectionCommandOutput,
  CreateOdbPeeringConnectionCommand,
} from "./commands/CreateOdbPeeringConnectionCommand";
import {
  type DeleteAutonomousDatabaseBackupCommandInput,
  type DeleteAutonomousDatabaseBackupCommandOutput,
  DeleteAutonomousDatabaseBackupCommand,
} from "./commands/DeleteAutonomousDatabaseBackupCommand";
import {
  type DeleteAutonomousDatabaseCommandInput,
  type DeleteAutonomousDatabaseCommandOutput,
  DeleteAutonomousDatabaseCommand,
} from "./commands/DeleteAutonomousDatabaseCommand";
import {
  type DeleteCloudAutonomousVmClusterCommandInput,
  type DeleteCloudAutonomousVmClusterCommandOutput,
  DeleteCloudAutonomousVmClusterCommand,
} from "./commands/DeleteCloudAutonomousVmClusterCommand";
import {
  type DeleteCloudExadataInfrastructureCommandInput,
  type DeleteCloudExadataInfrastructureCommandOutput,
  DeleteCloudExadataInfrastructureCommand,
} from "./commands/DeleteCloudExadataInfrastructureCommand";
import {
  type DeleteCloudVmClusterCommandInput,
  type DeleteCloudVmClusterCommandOutput,
  DeleteCloudVmClusterCommand,
} from "./commands/DeleteCloudVmClusterCommand";
import {
  type DeleteExadbVmClusterCommandInput,
  type DeleteExadbVmClusterCommandOutput,
  DeleteExadbVmClusterCommand,
} from "./commands/DeleteExadbVmClusterCommand";
import {
  type DeleteExascaleDbStorageVaultCommandInput,
  type DeleteExascaleDbStorageVaultCommandOutput,
  DeleteExascaleDbStorageVaultCommand,
} from "./commands/DeleteExascaleDbStorageVaultCommand";
import {
  type DeleteOdbNetworkCommandInput,
  type DeleteOdbNetworkCommandOutput,
  DeleteOdbNetworkCommand,
} from "./commands/DeleteOdbNetworkCommand";
import {
  type DeleteOdbPeeringConnectionCommandInput,
  type DeleteOdbPeeringConnectionCommandOutput,
  DeleteOdbPeeringConnectionCommand,
} from "./commands/DeleteOdbPeeringConnectionCommand";
import {
  type DisassociateIamRoleFromResourceCommandInput,
  type DisassociateIamRoleFromResourceCommandOutput,
  DisassociateIamRoleFromResourceCommand,
} from "./commands/DisassociateIamRoleFromResourceCommand";
import {
  type DisassociateVirtualMachinesFromCloudVmClusterCommandInput,
  type DisassociateVirtualMachinesFromCloudVmClusterCommandOutput,
  DisassociateVirtualMachinesFromCloudVmClusterCommand,
} from "./commands/DisassociateVirtualMachinesFromCloudVmClusterCommand";
import {
  type DisassociateVirtualMachinesFromExadbVmClusterCommandInput,
  type DisassociateVirtualMachinesFromExadbVmClusterCommandOutput,
  DisassociateVirtualMachinesFromExadbVmClusterCommand,
} from "./commands/DisassociateVirtualMachinesFromExadbVmClusterCommand";
import {
  type FailoverAutonomousDatabaseCommandInput,
  type FailoverAutonomousDatabaseCommandOutput,
  FailoverAutonomousDatabaseCommand,
} from "./commands/FailoverAutonomousDatabaseCommand";
import {
  type GetAutonomousDatabaseBackupCommandInput,
  type GetAutonomousDatabaseBackupCommandOutput,
  GetAutonomousDatabaseBackupCommand,
} from "./commands/GetAutonomousDatabaseBackupCommand";
import {
  type GetAutonomousDatabaseCommandInput,
  type GetAutonomousDatabaseCommandOutput,
  GetAutonomousDatabaseCommand,
} from "./commands/GetAutonomousDatabaseCommand";
import {
  type GetAutonomousDatabaseWalletDetailsCommandInput,
  type GetAutonomousDatabaseWalletDetailsCommandOutput,
  GetAutonomousDatabaseWalletDetailsCommand,
} from "./commands/GetAutonomousDatabaseWalletDetailsCommand";
import {
  type GetCloudAutonomousVmClusterCommandInput,
  type GetCloudAutonomousVmClusterCommandOutput,
  GetCloudAutonomousVmClusterCommand,
} from "./commands/GetCloudAutonomousVmClusterCommand";
import {
  type GetCloudExadataInfrastructureCommandInput,
  type GetCloudExadataInfrastructureCommandOutput,
  GetCloudExadataInfrastructureCommand,
} from "./commands/GetCloudExadataInfrastructureCommand";
import {
  type GetCloudExadataInfrastructureUnallocatedResourcesCommandInput,
  type GetCloudExadataInfrastructureUnallocatedResourcesCommandOutput,
  GetCloudExadataInfrastructureUnallocatedResourcesCommand,
} from "./commands/GetCloudExadataInfrastructureUnallocatedResourcesCommand";
import {
  type GetCloudVmClusterCommandInput,
  type GetCloudVmClusterCommandOutput,
  GetCloudVmClusterCommand,
} from "./commands/GetCloudVmClusterCommand";
import { type GetDbNodeCommandInput, type GetDbNodeCommandOutput, GetDbNodeCommand } from "./commands/GetDbNodeCommand";
import {
  type GetDbServerCommandInput,
  type GetDbServerCommandOutput,
  GetDbServerCommand,
} from "./commands/GetDbServerCommand";
import {
  type GetExadbVmClusterCommandInput,
  type GetExadbVmClusterCommandOutput,
  GetExadbVmClusterCommand,
} from "./commands/GetExadbVmClusterCommand";
import {
  type GetExascaleDbStorageVaultCommandInput,
  type GetExascaleDbStorageVaultCommandOutput,
  GetExascaleDbStorageVaultCommand,
} from "./commands/GetExascaleDbStorageVaultCommand";
import {
  type GetOciOnboardingStatusCommandInput,
  type GetOciOnboardingStatusCommandOutput,
  GetOciOnboardingStatusCommand,
} from "./commands/GetOciOnboardingStatusCommand";
import {
  type GetOdbNetworkCommandInput,
  type GetOdbNetworkCommandOutput,
  GetOdbNetworkCommand,
} from "./commands/GetOdbNetworkCommand";
import {
  type GetOdbPeeringConnectionCommandInput,
  type GetOdbPeeringConnectionCommandOutput,
  GetOdbPeeringConnectionCommand,
} from "./commands/GetOdbPeeringConnectionCommand";
import {
  type InitializeServiceCommandInput,
  type InitializeServiceCommandOutput,
  InitializeServiceCommand,
} from "./commands/InitializeServiceCommand";
import {
  type ListAutonomousDatabaseBackupsCommandInput,
  type ListAutonomousDatabaseBackupsCommandOutput,
  ListAutonomousDatabaseBackupsCommand,
} from "./commands/ListAutonomousDatabaseBackupsCommand";
import {
  type ListAutonomousDatabaseCharacterSetsCommandInput,
  type ListAutonomousDatabaseCharacterSetsCommandOutput,
  ListAutonomousDatabaseCharacterSetsCommand,
} from "./commands/ListAutonomousDatabaseCharacterSetsCommand";
import {
  type ListAutonomousDatabaseClonesCommandInput,
  type ListAutonomousDatabaseClonesCommandOutput,
  ListAutonomousDatabaseClonesCommand,
} from "./commands/ListAutonomousDatabaseClonesCommand";
import {
  type ListAutonomousDatabasePeersCommandInput,
  type ListAutonomousDatabasePeersCommandOutput,
  ListAutonomousDatabasePeersCommand,
} from "./commands/ListAutonomousDatabasePeersCommand";
import {
  type ListAutonomousDatabaseRefreshableClonesCommandInput,
  type ListAutonomousDatabaseRefreshableClonesCommandOutput,
  ListAutonomousDatabaseRefreshableClonesCommand,
} from "./commands/ListAutonomousDatabaseRefreshableClonesCommand";
import {
  type ListAutonomousDatabasesCommandInput,
  type ListAutonomousDatabasesCommandOutput,
  ListAutonomousDatabasesCommand,
} from "./commands/ListAutonomousDatabasesCommand";
import {
  type ListAutonomousDatabaseVersionsCommandInput,
  type ListAutonomousDatabaseVersionsCommandOutput,
  ListAutonomousDatabaseVersionsCommand,
} from "./commands/ListAutonomousDatabaseVersionsCommand";
import {
  type ListAutonomousVirtualMachinesCommandInput,
  type ListAutonomousVirtualMachinesCommandOutput,
  ListAutonomousVirtualMachinesCommand,
} from "./commands/ListAutonomousVirtualMachinesCommand";
import {
  type ListCloudAutonomousVmClustersCommandInput,
  type ListCloudAutonomousVmClustersCommandOutput,
  ListCloudAutonomousVmClustersCommand,
} from "./commands/ListCloudAutonomousVmClustersCommand";
import {
  type ListCloudExadataInfrastructuresCommandInput,
  type ListCloudExadataInfrastructuresCommandOutput,
  ListCloudExadataInfrastructuresCommand,
} from "./commands/ListCloudExadataInfrastructuresCommand";
import {
  type ListCloudVmClustersCommandInput,
  type ListCloudVmClustersCommandOutput,
  ListCloudVmClustersCommand,
} from "./commands/ListCloudVmClustersCommand";
import {
  type ListDbNodesCommandInput,
  type ListDbNodesCommandOutput,
  ListDbNodesCommand,
} from "./commands/ListDbNodesCommand";
import {
  type ListDbServersCommandInput,
  type ListDbServersCommandOutput,
  ListDbServersCommand,
} from "./commands/ListDbServersCommand";
import {
  type ListDbSystemShapesCommandInput,
  type ListDbSystemShapesCommandOutput,
  ListDbSystemShapesCommand,
} from "./commands/ListDbSystemShapesCommand";
import {
  type ListExadbVmClustersCommandInput,
  type ListExadbVmClustersCommandOutput,
  ListExadbVmClustersCommand,
} from "./commands/ListExadbVmClustersCommand";
import {
  type ListExascaleDbStorageVaultsCommandInput,
  type ListExascaleDbStorageVaultsCommandOutput,
  ListExascaleDbStorageVaultsCommand,
} from "./commands/ListExascaleDbStorageVaultsCommand";
import {
  type ListFlexComponentsCommandInput,
  type ListFlexComponentsCommandOutput,
  ListFlexComponentsCommand,
} from "./commands/ListFlexComponentsCommand";
import {
  type ListGiMinorVersionsCommandInput,
  type ListGiMinorVersionsCommandOutput,
  ListGiMinorVersionsCommand,
} from "./commands/ListGiMinorVersionsCommand";
import {
  type ListGiVersionsCommandInput,
  type ListGiVersionsCommandOutput,
  ListGiVersionsCommand,
} from "./commands/ListGiVersionsCommand";
import {
  type ListOdbNetworksCommandInput,
  type ListOdbNetworksCommandOutput,
  ListOdbNetworksCommand,
} from "./commands/ListOdbNetworksCommand";
import {
  type ListOdbPeeringConnectionsCommandInput,
  type ListOdbPeeringConnectionsCommandOutput,
  ListOdbPeeringConnectionsCommand,
} from "./commands/ListOdbPeeringConnectionsCommand";
import {
  type ListSystemVersionsCommandInput,
  type ListSystemVersionsCommandOutput,
  ListSystemVersionsCommand,
} from "./commands/ListSystemVersionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RebootAutonomousDatabaseCommandInput,
  type RebootAutonomousDatabaseCommandOutput,
  RebootAutonomousDatabaseCommand,
} from "./commands/RebootAutonomousDatabaseCommand";
import {
  type RebootDbNodeCommandInput,
  type RebootDbNodeCommandOutput,
  RebootDbNodeCommand,
} from "./commands/RebootDbNodeCommand";
import {
  type RestoreAutonomousDatabaseCommandInput,
  type RestoreAutonomousDatabaseCommandOutput,
  RestoreAutonomousDatabaseCommand,
} from "./commands/RestoreAutonomousDatabaseCommand";
import {
  type ShrinkAutonomousDatabaseCommandInput,
  type ShrinkAutonomousDatabaseCommandOutput,
  ShrinkAutonomousDatabaseCommand,
} from "./commands/ShrinkAutonomousDatabaseCommand";
import {
  type StartAutonomousDatabaseCommandInput,
  type StartAutonomousDatabaseCommandOutput,
  StartAutonomousDatabaseCommand,
} from "./commands/StartAutonomousDatabaseCommand";
import {
  type StartAutonomousDatabaseRefreshCommandInput,
  type StartAutonomousDatabaseRefreshCommandOutput,
  StartAutonomousDatabaseRefreshCommand,
} from "./commands/StartAutonomousDatabaseRefreshCommand";
import {
  type StartDbNodeCommandInput,
  type StartDbNodeCommandOutput,
  StartDbNodeCommand,
} from "./commands/StartDbNodeCommand";
import {
  type StopAutonomousDatabaseCommandInput,
  type StopAutonomousDatabaseCommandOutput,
  StopAutonomousDatabaseCommand,
} from "./commands/StopAutonomousDatabaseCommand";
import {
  type StopDbNodeCommandInput,
  type StopDbNodeCommandOutput,
  StopDbNodeCommand,
} from "./commands/StopDbNodeCommand";
import {
  type SwitchoverAutonomousDatabaseCommandInput,
  type SwitchoverAutonomousDatabaseCommandOutput,
  SwitchoverAutonomousDatabaseCommand,
} from "./commands/SwitchoverAutonomousDatabaseCommand";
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
  type UpdateAutonomousDatabaseBackupCommandInput,
  type UpdateAutonomousDatabaseBackupCommandOutput,
  UpdateAutonomousDatabaseBackupCommand,
} from "./commands/UpdateAutonomousDatabaseBackupCommand";
import {
  type UpdateAutonomousDatabaseCommandInput,
  type UpdateAutonomousDatabaseCommandOutput,
  UpdateAutonomousDatabaseCommand,
} from "./commands/UpdateAutonomousDatabaseCommand";
import {
  type UpdateCloudAutonomousVmClusterCommandInput,
  type UpdateCloudAutonomousVmClusterCommandOutput,
  UpdateCloudAutonomousVmClusterCommand,
} from "./commands/UpdateCloudAutonomousVmClusterCommand";
import {
  type UpdateCloudExadataInfrastructureCommandInput,
  type UpdateCloudExadataInfrastructureCommandOutput,
  UpdateCloudExadataInfrastructureCommand,
} from "./commands/UpdateCloudExadataInfrastructureCommand";
import {
  type UpdateCloudExadataInfrastructureStorageCapacityCommandInput,
  type UpdateCloudExadataInfrastructureStorageCapacityCommandOutput,
  UpdateCloudExadataInfrastructureStorageCapacityCommand,
} from "./commands/UpdateCloudExadataInfrastructureStorageCapacityCommand";
import {
  type UpdateCloudVmClusterCommandInput,
  type UpdateCloudVmClusterCommandOutput,
  UpdateCloudVmClusterCommand,
} from "./commands/UpdateCloudVmClusterCommand";
import {
  type UpdateExadbVmClusterCommandInput,
  type UpdateExadbVmClusterCommandOutput,
  UpdateExadbVmClusterCommand,
} from "./commands/UpdateExadbVmClusterCommand";
import {
  type UpdateExascaleCloudExadataInfrastructureCommandInput,
  type UpdateExascaleCloudExadataInfrastructureCommandOutput,
  UpdateExascaleCloudExadataInfrastructureCommand,
} from "./commands/UpdateExascaleCloudExadataInfrastructureCommand";
import {
  type UpdateExascaleDbStorageVaultCommandInput,
  type UpdateExascaleDbStorageVaultCommandOutput,
  UpdateExascaleDbStorageVaultCommand,
} from "./commands/UpdateExascaleDbStorageVaultCommand";
import {
  type UpdateOdbNetworkCommandInput,
  type UpdateOdbNetworkCommandOutput,
  UpdateOdbNetworkCommand,
} from "./commands/UpdateOdbNetworkCommand";
import {
  type UpdateOdbPeeringConnectionCommandInput,
  type UpdateOdbPeeringConnectionCommandOutput,
  UpdateOdbPeeringConnectionCommand,
} from "./commands/UpdateOdbPeeringConnectionCommand";
import { OdbClient } from "./OdbClient";
import { paginateListAutonomousDatabaseBackups } from "./pagination/ListAutonomousDatabaseBackupsPaginator";
import { paginateListAutonomousDatabaseCharacterSets } from "./pagination/ListAutonomousDatabaseCharacterSetsPaginator";
import { paginateListAutonomousDatabaseClones } from "./pagination/ListAutonomousDatabaseClonesPaginator";
import { paginateListAutonomousDatabasePeers } from "./pagination/ListAutonomousDatabasePeersPaginator";
import {
  paginateListAutonomousDatabaseRefreshableClones,
} from "./pagination/ListAutonomousDatabaseRefreshableClonesPaginator";
import { paginateListAutonomousDatabases } from "./pagination/ListAutonomousDatabasesPaginator";
import { paginateListAutonomousDatabaseVersions } from "./pagination/ListAutonomousDatabaseVersionsPaginator";
import { paginateListAutonomousVirtualMachines } from "./pagination/ListAutonomousVirtualMachinesPaginator";
import { paginateListCloudAutonomousVmClusters } from "./pagination/ListCloudAutonomousVmClustersPaginator";
import { paginateListCloudExadataInfrastructures } from "./pagination/ListCloudExadataInfrastructuresPaginator";
import { paginateListCloudVmClusters } from "./pagination/ListCloudVmClustersPaginator";
import { paginateListDbNodes } from "./pagination/ListDbNodesPaginator";
import { paginateListDbServers } from "./pagination/ListDbServersPaginator";
import { paginateListDbSystemShapes } from "./pagination/ListDbSystemShapesPaginator";
import { paginateListExadbVmClusters } from "./pagination/ListExadbVmClustersPaginator";
import { paginateListExascaleDbStorageVaults } from "./pagination/ListExascaleDbStorageVaultsPaginator";
import { paginateListFlexComponents } from "./pagination/ListFlexComponentsPaginator";
import { paginateListGiMinorVersions } from "./pagination/ListGiMinorVersionsPaginator";
import { paginateListGiVersions } from "./pagination/ListGiVersionsPaginator";
import { paginateListOdbNetworks } from "./pagination/ListOdbNetworksPaginator";
import { paginateListOdbPeeringConnections } from "./pagination/ListOdbPeeringConnectionsPaginator";
import { paginateListSystemVersions } from "./pagination/ListSystemVersionsPaginator";

const commands = {
  AcceptMarketplaceRegistrationCommand,
  AssociateIamRoleToResourceCommand,
  AssociateVirtualMachinesToCloudVmClusterCommand,
  AssociateVirtualMachinesToExadbVmClusterCommand,
  CreateAutonomousDatabaseCommand,
  CreateAutonomousDatabaseBackupCommand,
  CreateAutonomousDatabaseWalletCommand,
  CreateCloudAutonomousVmClusterCommand,
  CreateCloudExadataInfrastructureCommand,
  CreateCloudVmClusterCommand,
  CreateExadbVmClusterCommand,
  CreateExascaleDbStorageVaultCommand,
  CreateOdbNetworkCommand,
  CreateOdbPeeringConnectionCommand,
  DeleteAutonomousDatabaseCommand,
  DeleteAutonomousDatabaseBackupCommand,
  DeleteCloudAutonomousVmClusterCommand,
  DeleteCloudExadataInfrastructureCommand,
  DeleteCloudVmClusterCommand,
  DeleteExadbVmClusterCommand,
  DeleteExascaleDbStorageVaultCommand,
  DeleteOdbNetworkCommand,
  DeleteOdbPeeringConnectionCommand,
  DisassociateIamRoleFromResourceCommand,
  DisassociateVirtualMachinesFromCloudVmClusterCommand,
  DisassociateVirtualMachinesFromExadbVmClusterCommand,
  FailoverAutonomousDatabaseCommand,
  GetAutonomousDatabaseCommand,
  GetAutonomousDatabaseBackupCommand,
  GetAutonomousDatabaseWalletDetailsCommand,
  GetCloudAutonomousVmClusterCommand,
  GetCloudExadataInfrastructureCommand,
  GetCloudExadataInfrastructureUnallocatedResourcesCommand,
  GetCloudVmClusterCommand,
  GetDbNodeCommand,
  GetDbServerCommand,
  GetExadbVmClusterCommand,
  GetExascaleDbStorageVaultCommand,
  GetOciOnboardingStatusCommand,
  GetOdbNetworkCommand,
  GetOdbPeeringConnectionCommand,
  InitializeServiceCommand,
  ListAutonomousDatabaseBackupsCommand,
  ListAutonomousDatabaseCharacterSetsCommand,
  ListAutonomousDatabaseClonesCommand,
  ListAutonomousDatabasePeersCommand,
  ListAutonomousDatabaseRefreshableClonesCommand,
  ListAutonomousDatabasesCommand,
  ListAutonomousDatabaseVersionsCommand,
  ListAutonomousVirtualMachinesCommand,
  ListCloudAutonomousVmClustersCommand,
  ListCloudExadataInfrastructuresCommand,
  ListCloudVmClustersCommand,
  ListDbNodesCommand,
  ListDbServersCommand,
  ListDbSystemShapesCommand,
  ListExadbVmClustersCommand,
  ListExascaleDbStorageVaultsCommand,
  ListFlexComponentsCommand,
  ListGiMinorVersionsCommand,
  ListGiVersionsCommand,
  ListOdbNetworksCommand,
  ListOdbPeeringConnectionsCommand,
  ListSystemVersionsCommand,
  ListTagsForResourceCommand,
  RebootAutonomousDatabaseCommand,
  RebootDbNodeCommand,
  RestoreAutonomousDatabaseCommand,
  ShrinkAutonomousDatabaseCommand,
  StartAutonomousDatabaseCommand,
  StartAutonomousDatabaseRefreshCommand,
  StartDbNodeCommand,
  StopAutonomousDatabaseCommand,
  StopDbNodeCommand,
  SwitchoverAutonomousDatabaseCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAutonomousDatabaseCommand,
  UpdateAutonomousDatabaseBackupCommand,
  UpdateCloudAutonomousVmClusterCommand,
  UpdateCloudExadataInfrastructureCommand,
  UpdateCloudExadataInfrastructureStorageCapacityCommand,
  UpdateCloudVmClusterCommand,
  UpdateExadbVmClusterCommand,
  UpdateExascaleCloudExadataInfrastructureCommand,
  UpdateExascaleDbStorageVaultCommand,
  UpdateOdbNetworkCommand,
  UpdateOdbPeeringConnectionCommand,
};
const paginators = {
  paginateListAutonomousDatabaseBackups,
  paginateListAutonomousDatabaseCharacterSets,
  paginateListAutonomousDatabaseClones,
  paginateListAutonomousDatabasePeers,
  paginateListAutonomousDatabaseRefreshableClones,
  paginateListAutonomousDatabases,
  paginateListAutonomousDatabaseVersions,
  paginateListAutonomousVirtualMachines,
  paginateListCloudAutonomousVmClusters,
  paginateListCloudExadataInfrastructures,
  paginateListCloudVmClusters,
  paginateListDbNodes,
  paginateListDbServers,
  paginateListDbSystemShapes,
  paginateListExadbVmClusters,
  paginateListExascaleDbStorageVaults,
  paginateListFlexComponents,
  paginateListGiMinorVersions,
  paginateListGiVersions,
  paginateListOdbNetworks,
  paginateListOdbPeeringConnections,
  paginateListSystemVersions,
};

/**
 * @public
 */
export interface OdbRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Odb {
  /**
   * @see {@link AcceptMarketplaceRegistrationCommand}
   */
  acceptMarketplaceRegistration(
    args: AcceptMarketplaceRegistrationCommandInput,
    options?: OdbRequestOptions
  ): Promise<AcceptMarketplaceRegistrationCommandOutput>;
  acceptMarketplaceRegistration(
    args: AcceptMarketplaceRegistrationCommandInput,
    cb: (err: any, data?: AcceptMarketplaceRegistrationCommandOutput) => void
  ): void;
  acceptMarketplaceRegistration(
    args: AcceptMarketplaceRegistrationCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: AcceptMarketplaceRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateIamRoleToResourceCommand}
   */
  associateIamRoleToResource(
    args: AssociateIamRoleToResourceCommandInput,
    options?: OdbRequestOptions
  ): Promise<AssociateIamRoleToResourceCommandOutput>;
  associateIamRoleToResource(
    args: AssociateIamRoleToResourceCommandInput,
    cb: (err: any, data?: AssociateIamRoleToResourceCommandOutput) => void
  ): void;
  associateIamRoleToResource(
    args: AssociateIamRoleToResourceCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: AssociateIamRoleToResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateVirtualMachinesToCloudVmClusterCommand}
   */
  associateVirtualMachinesToCloudVmCluster(
    args: AssociateVirtualMachinesToCloudVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<AssociateVirtualMachinesToCloudVmClusterCommandOutput>;
  associateVirtualMachinesToCloudVmCluster(
    args: AssociateVirtualMachinesToCloudVmClusterCommandInput,
    cb: (err: any, data?: AssociateVirtualMachinesToCloudVmClusterCommandOutput) => void
  ): void;
  associateVirtualMachinesToCloudVmCluster(
    args: AssociateVirtualMachinesToCloudVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: AssociateVirtualMachinesToCloudVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateVirtualMachinesToExadbVmClusterCommand}
   */
  associateVirtualMachinesToExadbVmCluster(
    args: AssociateVirtualMachinesToExadbVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<AssociateVirtualMachinesToExadbVmClusterCommandOutput>;
  associateVirtualMachinesToExadbVmCluster(
    args: AssociateVirtualMachinesToExadbVmClusterCommandInput,
    cb: (err: any, data?: AssociateVirtualMachinesToExadbVmClusterCommandOutput) => void
  ): void;
  associateVirtualMachinesToExadbVmCluster(
    args: AssociateVirtualMachinesToExadbVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: AssociateVirtualMachinesToExadbVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAutonomousDatabaseCommand}
   */
  createAutonomousDatabase(): Promise<CreateAutonomousDatabaseCommandOutput>;
  createAutonomousDatabase(
    args: CreateAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateAutonomousDatabaseCommandOutput>;
  createAutonomousDatabase(
    args: CreateAutonomousDatabaseCommandInput,
    cb: (err: any, data?: CreateAutonomousDatabaseCommandOutput) => void
  ): void;
  createAutonomousDatabase(
    args: CreateAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAutonomousDatabaseBackupCommand}
   */
  createAutonomousDatabaseBackup(
    args: CreateAutonomousDatabaseBackupCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateAutonomousDatabaseBackupCommandOutput>;
  createAutonomousDatabaseBackup(
    args: CreateAutonomousDatabaseBackupCommandInput,
    cb: (err: any, data?: CreateAutonomousDatabaseBackupCommandOutput) => void
  ): void;
  createAutonomousDatabaseBackup(
    args: CreateAutonomousDatabaseBackupCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateAutonomousDatabaseBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAutonomousDatabaseWalletCommand}
   */
  createAutonomousDatabaseWallet(
    args: CreateAutonomousDatabaseWalletCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateAutonomousDatabaseWalletCommandOutput>;
  createAutonomousDatabaseWallet(
    args: CreateAutonomousDatabaseWalletCommandInput,
    cb: (err: any, data?: CreateAutonomousDatabaseWalletCommandOutput) => void
  ): void;
  createAutonomousDatabaseWallet(
    args: CreateAutonomousDatabaseWalletCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateAutonomousDatabaseWalletCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCloudAutonomousVmClusterCommand}
   */
  createCloudAutonomousVmCluster(
    args: CreateCloudAutonomousVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateCloudAutonomousVmClusterCommandOutput>;
  createCloudAutonomousVmCluster(
    args: CreateCloudAutonomousVmClusterCommandInput,
    cb: (err: any, data?: CreateCloudAutonomousVmClusterCommandOutput) => void
  ): void;
  createCloudAutonomousVmCluster(
    args: CreateCloudAutonomousVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateCloudAutonomousVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCloudExadataInfrastructureCommand}
   */
  createCloudExadataInfrastructure(
    args: CreateCloudExadataInfrastructureCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateCloudExadataInfrastructureCommandOutput>;
  createCloudExadataInfrastructure(
    args: CreateCloudExadataInfrastructureCommandInput,
    cb: (err: any, data?: CreateCloudExadataInfrastructureCommandOutput) => void
  ): void;
  createCloudExadataInfrastructure(
    args: CreateCloudExadataInfrastructureCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateCloudExadataInfrastructureCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCloudVmClusterCommand}
   */
  createCloudVmCluster(
    args: CreateCloudVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateCloudVmClusterCommandOutput>;
  createCloudVmCluster(
    args: CreateCloudVmClusterCommandInput,
    cb: (err: any, data?: CreateCloudVmClusterCommandOutput) => void
  ): void;
  createCloudVmCluster(
    args: CreateCloudVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateCloudVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateExadbVmClusterCommand}
   */
  createExadbVmCluster(
    args: CreateExadbVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateExadbVmClusterCommandOutput>;
  createExadbVmCluster(
    args: CreateExadbVmClusterCommandInput,
    cb: (err: any, data?: CreateExadbVmClusterCommandOutput) => void
  ): void;
  createExadbVmCluster(
    args: CreateExadbVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateExadbVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateExascaleDbStorageVaultCommand}
   */
  createExascaleDbStorageVault(
    args: CreateExascaleDbStorageVaultCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateExascaleDbStorageVaultCommandOutput>;
  createExascaleDbStorageVault(
    args: CreateExascaleDbStorageVaultCommandInput,
    cb: (err: any, data?: CreateExascaleDbStorageVaultCommandOutput) => void
  ): void;
  createExascaleDbStorageVault(
    args: CreateExascaleDbStorageVaultCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateExascaleDbStorageVaultCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOdbNetworkCommand}
   */
  createOdbNetwork(
    args: CreateOdbNetworkCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateOdbNetworkCommandOutput>;
  createOdbNetwork(
    args: CreateOdbNetworkCommandInput,
    cb: (err: any, data?: CreateOdbNetworkCommandOutput) => void
  ): void;
  createOdbNetwork(
    args: CreateOdbNetworkCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateOdbNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOdbPeeringConnectionCommand}
   */
  createOdbPeeringConnection(
    args: CreateOdbPeeringConnectionCommandInput,
    options?: OdbRequestOptions
  ): Promise<CreateOdbPeeringConnectionCommandOutput>;
  createOdbPeeringConnection(
    args: CreateOdbPeeringConnectionCommandInput,
    cb: (err: any, data?: CreateOdbPeeringConnectionCommandOutput) => void
  ): void;
  createOdbPeeringConnection(
    args: CreateOdbPeeringConnectionCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: CreateOdbPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAutonomousDatabaseCommand}
   */
  deleteAutonomousDatabase(
    args: DeleteAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteAutonomousDatabaseCommandOutput>;
  deleteAutonomousDatabase(
    args: DeleteAutonomousDatabaseCommandInput,
    cb: (err: any, data?: DeleteAutonomousDatabaseCommandOutput) => void
  ): void;
  deleteAutonomousDatabase(
    args: DeleteAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAutonomousDatabaseBackupCommand}
   */
  deleteAutonomousDatabaseBackup(
    args: DeleteAutonomousDatabaseBackupCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteAutonomousDatabaseBackupCommandOutput>;
  deleteAutonomousDatabaseBackup(
    args: DeleteAutonomousDatabaseBackupCommandInput,
    cb: (err: any, data?: DeleteAutonomousDatabaseBackupCommandOutput) => void
  ): void;
  deleteAutonomousDatabaseBackup(
    args: DeleteAutonomousDatabaseBackupCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteAutonomousDatabaseBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCloudAutonomousVmClusterCommand}
   */
  deleteCloudAutonomousVmCluster(
    args: DeleteCloudAutonomousVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteCloudAutonomousVmClusterCommandOutput>;
  deleteCloudAutonomousVmCluster(
    args: DeleteCloudAutonomousVmClusterCommandInput,
    cb: (err: any, data?: DeleteCloudAutonomousVmClusterCommandOutput) => void
  ): void;
  deleteCloudAutonomousVmCluster(
    args: DeleteCloudAutonomousVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteCloudAutonomousVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCloudExadataInfrastructureCommand}
   */
  deleteCloudExadataInfrastructure(
    args: DeleteCloudExadataInfrastructureCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteCloudExadataInfrastructureCommandOutput>;
  deleteCloudExadataInfrastructure(
    args: DeleteCloudExadataInfrastructureCommandInput,
    cb: (err: any, data?: DeleteCloudExadataInfrastructureCommandOutput) => void
  ): void;
  deleteCloudExadataInfrastructure(
    args: DeleteCloudExadataInfrastructureCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteCloudExadataInfrastructureCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCloudVmClusterCommand}
   */
  deleteCloudVmCluster(
    args: DeleteCloudVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteCloudVmClusterCommandOutput>;
  deleteCloudVmCluster(
    args: DeleteCloudVmClusterCommandInput,
    cb: (err: any, data?: DeleteCloudVmClusterCommandOutput) => void
  ): void;
  deleteCloudVmCluster(
    args: DeleteCloudVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteCloudVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteExadbVmClusterCommand}
   */
  deleteExadbVmCluster(
    args: DeleteExadbVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteExadbVmClusterCommandOutput>;
  deleteExadbVmCluster(
    args: DeleteExadbVmClusterCommandInput,
    cb: (err: any, data?: DeleteExadbVmClusterCommandOutput) => void
  ): void;
  deleteExadbVmCluster(
    args: DeleteExadbVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteExadbVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteExascaleDbStorageVaultCommand}
   */
  deleteExascaleDbStorageVault(
    args: DeleteExascaleDbStorageVaultCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteExascaleDbStorageVaultCommandOutput>;
  deleteExascaleDbStorageVault(
    args: DeleteExascaleDbStorageVaultCommandInput,
    cb: (err: any, data?: DeleteExascaleDbStorageVaultCommandOutput) => void
  ): void;
  deleteExascaleDbStorageVault(
    args: DeleteExascaleDbStorageVaultCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteExascaleDbStorageVaultCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOdbNetworkCommand}
   */
  deleteOdbNetwork(
    args: DeleteOdbNetworkCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteOdbNetworkCommandOutput>;
  deleteOdbNetwork(
    args: DeleteOdbNetworkCommandInput,
    cb: (err: any, data?: DeleteOdbNetworkCommandOutput) => void
  ): void;
  deleteOdbNetwork(
    args: DeleteOdbNetworkCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteOdbNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOdbPeeringConnectionCommand}
   */
  deleteOdbPeeringConnection(
    args: DeleteOdbPeeringConnectionCommandInput,
    options?: OdbRequestOptions
  ): Promise<DeleteOdbPeeringConnectionCommandOutput>;
  deleteOdbPeeringConnection(
    args: DeleteOdbPeeringConnectionCommandInput,
    cb: (err: any, data?: DeleteOdbPeeringConnectionCommandOutput) => void
  ): void;
  deleteOdbPeeringConnection(
    args: DeleteOdbPeeringConnectionCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DeleteOdbPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateIamRoleFromResourceCommand}
   */
  disassociateIamRoleFromResource(
    args: DisassociateIamRoleFromResourceCommandInput,
    options?: OdbRequestOptions
  ): Promise<DisassociateIamRoleFromResourceCommandOutput>;
  disassociateIamRoleFromResource(
    args: DisassociateIamRoleFromResourceCommandInput,
    cb: (err: any, data?: DisassociateIamRoleFromResourceCommandOutput) => void
  ): void;
  disassociateIamRoleFromResource(
    args: DisassociateIamRoleFromResourceCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DisassociateIamRoleFromResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateVirtualMachinesFromCloudVmClusterCommand}
   */
  disassociateVirtualMachinesFromCloudVmCluster(
    args: DisassociateVirtualMachinesFromCloudVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<DisassociateVirtualMachinesFromCloudVmClusterCommandOutput>;
  disassociateVirtualMachinesFromCloudVmCluster(
    args: DisassociateVirtualMachinesFromCloudVmClusterCommandInput,
    cb: (err: any, data?: DisassociateVirtualMachinesFromCloudVmClusterCommandOutput) => void
  ): void;
  disassociateVirtualMachinesFromCloudVmCluster(
    args: DisassociateVirtualMachinesFromCloudVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DisassociateVirtualMachinesFromCloudVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateVirtualMachinesFromExadbVmClusterCommand}
   */
  disassociateVirtualMachinesFromExadbVmCluster(
    args: DisassociateVirtualMachinesFromExadbVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<DisassociateVirtualMachinesFromExadbVmClusterCommandOutput>;
  disassociateVirtualMachinesFromExadbVmCluster(
    args: DisassociateVirtualMachinesFromExadbVmClusterCommandInput,
    cb: (err: any, data?: DisassociateVirtualMachinesFromExadbVmClusterCommandOutput) => void
  ): void;
  disassociateVirtualMachinesFromExadbVmCluster(
    args: DisassociateVirtualMachinesFromExadbVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: DisassociateVirtualMachinesFromExadbVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link FailoverAutonomousDatabaseCommand}
   */
  failoverAutonomousDatabase(
    args: FailoverAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<FailoverAutonomousDatabaseCommandOutput>;
  failoverAutonomousDatabase(
    args: FailoverAutonomousDatabaseCommandInput,
    cb: (err: any, data?: FailoverAutonomousDatabaseCommandOutput) => void
  ): void;
  failoverAutonomousDatabase(
    args: FailoverAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: FailoverAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAutonomousDatabaseCommand}
   */
  getAutonomousDatabase(
    args: GetAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetAutonomousDatabaseCommandOutput>;
  getAutonomousDatabase(
    args: GetAutonomousDatabaseCommandInput,
    cb: (err: any, data?: GetAutonomousDatabaseCommandOutput) => void
  ): void;
  getAutonomousDatabase(
    args: GetAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAutonomousDatabaseBackupCommand}
   */
  getAutonomousDatabaseBackup(
    args: GetAutonomousDatabaseBackupCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetAutonomousDatabaseBackupCommandOutput>;
  getAutonomousDatabaseBackup(
    args: GetAutonomousDatabaseBackupCommandInput,
    cb: (err: any, data?: GetAutonomousDatabaseBackupCommandOutput) => void
  ): void;
  getAutonomousDatabaseBackup(
    args: GetAutonomousDatabaseBackupCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetAutonomousDatabaseBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAutonomousDatabaseWalletDetailsCommand}
   */
  getAutonomousDatabaseWalletDetails(
    args: GetAutonomousDatabaseWalletDetailsCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetAutonomousDatabaseWalletDetailsCommandOutput>;
  getAutonomousDatabaseWalletDetails(
    args: GetAutonomousDatabaseWalletDetailsCommandInput,
    cb: (err: any, data?: GetAutonomousDatabaseWalletDetailsCommandOutput) => void
  ): void;
  getAutonomousDatabaseWalletDetails(
    args: GetAutonomousDatabaseWalletDetailsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetAutonomousDatabaseWalletDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCloudAutonomousVmClusterCommand}
   */
  getCloudAutonomousVmCluster(
    args: GetCloudAutonomousVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetCloudAutonomousVmClusterCommandOutput>;
  getCloudAutonomousVmCluster(
    args: GetCloudAutonomousVmClusterCommandInput,
    cb: (err: any, data?: GetCloudAutonomousVmClusterCommandOutput) => void
  ): void;
  getCloudAutonomousVmCluster(
    args: GetCloudAutonomousVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetCloudAutonomousVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCloudExadataInfrastructureCommand}
   */
  getCloudExadataInfrastructure(
    args: GetCloudExadataInfrastructureCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetCloudExadataInfrastructureCommandOutput>;
  getCloudExadataInfrastructure(
    args: GetCloudExadataInfrastructureCommandInput,
    cb: (err: any, data?: GetCloudExadataInfrastructureCommandOutput) => void
  ): void;
  getCloudExadataInfrastructure(
    args: GetCloudExadataInfrastructureCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetCloudExadataInfrastructureCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCloudExadataInfrastructureUnallocatedResourcesCommand}
   */
  getCloudExadataInfrastructureUnallocatedResources(
    args: GetCloudExadataInfrastructureUnallocatedResourcesCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetCloudExadataInfrastructureUnallocatedResourcesCommandOutput>;
  getCloudExadataInfrastructureUnallocatedResources(
    args: GetCloudExadataInfrastructureUnallocatedResourcesCommandInput,
    cb: (err: any, data?: GetCloudExadataInfrastructureUnallocatedResourcesCommandOutput) => void
  ): void;
  getCloudExadataInfrastructureUnallocatedResources(
    args: GetCloudExadataInfrastructureUnallocatedResourcesCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetCloudExadataInfrastructureUnallocatedResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCloudVmClusterCommand}
   */
  getCloudVmCluster(
    args: GetCloudVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetCloudVmClusterCommandOutput>;
  getCloudVmCluster(
    args: GetCloudVmClusterCommandInput,
    cb: (err: any, data?: GetCloudVmClusterCommandOutput) => void
  ): void;
  getCloudVmCluster(
    args: GetCloudVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetCloudVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDbNodeCommand}
   */
  getDbNode(
    args: GetDbNodeCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetDbNodeCommandOutput>;
  getDbNode(
    args: GetDbNodeCommandInput,
    cb: (err: any, data?: GetDbNodeCommandOutput) => void
  ): void;
  getDbNode(
    args: GetDbNodeCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetDbNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDbServerCommand}
   */
  getDbServer(
    args: GetDbServerCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetDbServerCommandOutput>;
  getDbServer(
    args: GetDbServerCommandInput,
    cb: (err: any, data?: GetDbServerCommandOutput) => void
  ): void;
  getDbServer(
    args: GetDbServerCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetDbServerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExadbVmClusterCommand}
   */
  getExadbVmCluster(
    args: GetExadbVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetExadbVmClusterCommandOutput>;
  getExadbVmCluster(
    args: GetExadbVmClusterCommandInput,
    cb: (err: any, data?: GetExadbVmClusterCommandOutput) => void
  ): void;
  getExadbVmCluster(
    args: GetExadbVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetExadbVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExascaleDbStorageVaultCommand}
   */
  getExascaleDbStorageVault(
    args: GetExascaleDbStorageVaultCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetExascaleDbStorageVaultCommandOutput>;
  getExascaleDbStorageVault(
    args: GetExascaleDbStorageVaultCommandInput,
    cb: (err: any, data?: GetExascaleDbStorageVaultCommandOutput) => void
  ): void;
  getExascaleDbStorageVault(
    args: GetExascaleDbStorageVaultCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetExascaleDbStorageVaultCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOciOnboardingStatusCommand}
   */
  getOciOnboardingStatus(): Promise<GetOciOnboardingStatusCommandOutput>;
  getOciOnboardingStatus(
    args: GetOciOnboardingStatusCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetOciOnboardingStatusCommandOutput>;
  getOciOnboardingStatus(
    args: GetOciOnboardingStatusCommandInput,
    cb: (err: any, data?: GetOciOnboardingStatusCommandOutput) => void
  ): void;
  getOciOnboardingStatus(
    args: GetOciOnboardingStatusCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetOciOnboardingStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOdbNetworkCommand}
   */
  getOdbNetwork(
    args: GetOdbNetworkCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetOdbNetworkCommandOutput>;
  getOdbNetwork(
    args: GetOdbNetworkCommandInput,
    cb: (err: any, data?: GetOdbNetworkCommandOutput) => void
  ): void;
  getOdbNetwork(
    args: GetOdbNetworkCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetOdbNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOdbPeeringConnectionCommand}
   */
  getOdbPeeringConnection(
    args: GetOdbPeeringConnectionCommandInput,
    options?: OdbRequestOptions
  ): Promise<GetOdbPeeringConnectionCommandOutput>;
  getOdbPeeringConnection(
    args: GetOdbPeeringConnectionCommandInput,
    cb: (err: any, data?: GetOdbPeeringConnectionCommandOutput) => void
  ): void;
  getOdbPeeringConnection(
    args: GetOdbPeeringConnectionCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: GetOdbPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link InitializeServiceCommand}
   */
  initializeService(): Promise<InitializeServiceCommandOutput>;
  initializeService(
    args: InitializeServiceCommandInput,
    options?: OdbRequestOptions
  ): Promise<InitializeServiceCommandOutput>;
  initializeService(
    args: InitializeServiceCommandInput,
    cb: (err: any, data?: InitializeServiceCommandOutput) => void
  ): void;
  initializeService(
    args: InitializeServiceCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: InitializeServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabaseBackupsCommand}
   */
  listAutonomousDatabaseBackups(
    args: ListAutonomousDatabaseBackupsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousDatabaseBackupsCommandOutput>;
  listAutonomousDatabaseBackups(
    args: ListAutonomousDatabaseBackupsCommandInput,
    cb: (err: any, data?: ListAutonomousDatabaseBackupsCommandOutput) => void
  ): void;
  listAutonomousDatabaseBackups(
    args: ListAutonomousDatabaseBackupsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousDatabaseBackupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabaseCharacterSetsCommand}
   */
  listAutonomousDatabaseCharacterSets(): Promise<ListAutonomousDatabaseCharacterSetsCommandOutput>;
  listAutonomousDatabaseCharacterSets(
    args: ListAutonomousDatabaseCharacterSetsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousDatabaseCharacterSetsCommandOutput>;
  listAutonomousDatabaseCharacterSets(
    args: ListAutonomousDatabaseCharacterSetsCommandInput,
    cb: (err: any, data?: ListAutonomousDatabaseCharacterSetsCommandOutput) => void
  ): void;
  listAutonomousDatabaseCharacterSets(
    args: ListAutonomousDatabaseCharacterSetsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousDatabaseCharacterSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabaseClonesCommand}
   */
  listAutonomousDatabaseClones(
    args: ListAutonomousDatabaseClonesCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousDatabaseClonesCommandOutput>;
  listAutonomousDatabaseClones(
    args: ListAutonomousDatabaseClonesCommandInput,
    cb: (err: any, data?: ListAutonomousDatabaseClonesCommandOutput) => void
  ): void;
  listAutonomousDatabaseClones(
    args: ListAutonomousDatabaseClonesCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousDatabaseClonesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabasePeersCommand}
   */
  listAutonomousDatabasePeers(
    args: ListAutonomousDatabasePeersCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousDatabasePeersCommandOutput>;
  listAutonomousDatabasePeers(
    args: ListAutonomousDatabasePeersCommandInput,
    cb: (err: any, data?: ListAutonomousDatabasePeersCommandOutput) => void
  ): void;
  listAutonomousDatabasePeers(
    args: ListAutonomousDatabasePeersCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousDatabasePeersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabaseRefreshableClonesCommand}
   */
  listAutonomousDatabaseRefreshableClones(
    args: ListAutonomousDatabaseRefreshableClonesCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousDatabaseRefreshableClonesCommandOutput>;
  listAutonomousDatabaseRefreshableClones(
    args: ListAutonomousDatabaseRefreshableClonesCommandInput,
    cb: (err: any, data?: ListAutonomousDatabaseRefreshableClonesCommandOutput) => void
  ): void;
  listAutonomousDatabaseRefreshableClones(
    args: ListAutonomousDatabaseRefreshableClonesCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousDatabaseRefreshableClonesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabasesCommand}
   */
  listAutonomousDatabases(): Promise<ListAutonomousDatabasesCommandOutput>;
  listAutonomousDatabases(
    args: ListAutonomousDatabasesCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousDatabasesCommandOutput>;
  listAutonomousDatabases(
    args: ListAutonomousDatabasesCommandInput,
    cb: (err: any, data?: ListAutonomousDatabasesCommandOutput) => void
  ): void;
  listAutonomousDatabases(
    args: ListAutonomousDatabasesCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousDatabasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabaseVersionsCommand}
   */
  listAutonomousDatabaseVersions(): Promise<ListAutonomousDatabaseVersionsCommandOutput>;
  listAutonomousDatabaseVersions(
    args: ListAutonomousDatabaseVersionsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousDatabaseVersionsCommandOutput>;
  listAutonomousDatabaseVersions(
    args: ListAutonomousDatabaseVersionsCommandInput,
    cb: (err: any, data?: ListAutonomousDatabaseVersionsCommandOutput) => void
  ): void;
  listAutonomousDatabaseVersions(
    args: ListAutonomousDatabaseVersionsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousDatabaseVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousVirtualMachinesCommand}
   */
  listAutonomousVirtualMachines(
    args: ListAutonomousVirtualMachinesCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListAutonomousVirtualMachinesCommandOutput>;
  listAutonomousVirtualMachines(
    args: ListAutonomousVirtualMachinesCommandInput,
    cb: (err: any, data?: ListAutonomousVirtualMachinesCommandOutput) => void
  ): void;
  listAutonomousVirtualMachines(
    args: ListAutonomousVirtualMachinesCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListAutonomousVirtualMachinesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCloudAutonomousVmClustersCommand}
   */
  listCloudAutonomousVmClusters(): Promise<ListCloudAutonomousVmClustersCommandOutput>;
  listCloudAutonomousVmClusters(
    args: ListCloudAutonomousVmClustersCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListCloudAutonomousVmClustersCommandOutput>;
  listCloudAutonomousVmClusters(
    args: ListCloudAutonomousVmClustersCommandInput,
    cb: (err: any, data?: ListCloudAutonomousVmClustersCommandOutput) => void
  ): void;
  listCloudAutonomousVmClusters(
    args: ListCloudAutonomousVmClustersCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListCloudAutonomousVmClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCloudExadataInfrastructuresCommand}
   */
  listCloudExadataInfrastructures(): Promise<ListCloudExadataInfrastructuresCommandOutput>;
  listCloudExadataInfrastructures(
    args: ListCloudExadataInfrastructuresCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListCloudExadataInfrastructuresCommandOutput>;
  listCloudExadataInfrastructures(
    args: ListCloudExadataInfrastructuresCommandInput,
    cb: (err: any, data?: ListCloudExadataInfrastructuresCommandOutput) => void
  ): void;
  listCloudExadataInfrastructures(
    args: ListCloudExadataInfrastructuresCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListCloudExadataInfrastructuresCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCloudVmClustersCommand}
   */
  listCloudVmClusters(): Promise<ListCloudVmClustersCommandOutput>;
  listCloudVmClusters(
    args: ListCloudVmClustersCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListCloudVmClustersCommandOutput>;
  listCloudVmClusters(
    args: ListCloudVmClustersCommandInput,
    cb: (err: any, data?: ListCloudVmClustersCommandOutput) => void
  ): void;
  listCloudVmClusters(
    args: ListCloudVmClustersCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListCloudVmClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDbNodesCommand}
   */
  listDbNodes(): Promise<ListDbNodesCommandOutput>;
  listDbNodes(
    args: ListDbNodesCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListDbNodesCommandOutput>;
  listDbNodes(
    args: ListDbNodesCommandInput,
    cb: (err: any, data?: ListDbNodesCommandOutput) => void
  ): void;
  listDbNodes(
    args: ListDbNodesCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListDbNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDbServersCommand}
   */
  listDbServers(
    args: ListDbServersCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListDbServersCommandOutput>;
  listDbServers(
    args: ListDbServersCommandInput,
    cb: (err: any, data?: ListDbServersCommandOutput) => void
  ): void;
  listDbServers(
    args: ListDbServersCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListDbServersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDbSystemShapesCommand}
   */
  listDbSystemShapes(): Promise<ListDbSystemShapesCommandOutput>;
  listDbSystemShapes(
    args: ListDbSystemShapesCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListDbSystemShapesCommandOutput>;
  listDbSystemShapes(
    args: ListDbSystemShapesCommandInput,
    cb: (err: any, data?: ListDbSystemShapesCommandOutput) => void
  ): void;
  listDbSystemShapes(
    args: ListDbSystemShapesCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListDbSystemShapesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExadbVmClustersCommand}
   */
  listExadbVmClusters(): Promise<ListExadbVmClustersCommandOutput>;
  listExadbVmClusters(
    args: ListExadbVmClustersCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListExadbVmClustersCommandOutput>;
  listExadbVmClusters(
    args: ListExadbVmClustersCommandInput,
    cb: (err: any, data?: ListExadbVmClustersCommandOutput) => void
  ): void;
  listExadbVmClusters(
    args: ListExadbVmClustersCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListExadbVmClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExascaleDbStorageVaultsCommand}
   */
  listExascaleDbStorageVaults(): Promise<ListExascaleDbStorageVaultsCommandOutput>;
  listExascaleDbStorageVaults(
    args: ListExascaleDbStorageVaultsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListExascaleDbStorageVaultsCommandOutput>;
  listExascaleDbStorageVaults(
    args: ListExascaleDbStorageVaultsCommandInput,
    cb: (err: any, data?: ListExascaleDbStorageVaultsCommandOutput) => void
  ): void;
  listExascaleDbStorageVaults(
    args: ListExascaleDbStorageVaultsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListExascaleDbStorageVaultsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFlexComponentsCommand}
   */
  listFlexComponents(): Promise<ListFlexComponentsCommandOutput>;
  listFlexComponents(
    args: ListFlexComponentsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListFlexComponentsCommandOutput>;
  listFlexComponents(
    args: ListFlexComponentsCommandInput,
    cb: (err: any, data?: ListFlexComponentsCommandOutput) => void
  ): void;
  listFlexComponents(
    args: ListFlexComponentsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListFlexComponentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGiMinorVersionsCommand}
   */
  listGiMinorVersions(
    args: ListGiMinorVersionsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListGiMinorVersionsCommandOutput>;
  listGiMinorVersions(
    args: ListGiMinorVersionsCommandInput,
    cb: (err: any, data?: ListGiMinorVersionsCommandOutput) => void
  ): void;
  listGiMinorVersions(
    args: ListGiMinorVersionsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListGiMinorVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGiVersionsCommand}
   */
  listGiVersions(): Promise<ListGiVersionsCommandOutput>;
  listGiVersions(
    args: ListGiVersionsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListGiVersionsCommandOutput>;
  listGiVersions(
    args: ListGiVersionsCommandInput,
    cb: (err: any, data?: ListGiVersionsCommandOutput) => void
  ): void;
  listGiVersions(
    args: ListGiVersionsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListGiVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOdbNetworksCommand}
   */
  listOdbNetworks(): Promise<ListOdbNetworksCommandOutput>;
  listOdbNetworks(
    args: ListOdbNetworksCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListOdbNetworksCommandOutput>;
  listOdbNetworks(
    args: ListOdbNetworksCommandInput,
    cb: (err: any, data?: ListOdbNetworksCommandOutput) => void
  ): void;
  listOdbNetworks(
    args: ListOdbNetworksCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListOdbNetworksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOdbPeeringConnectionsCommand}
   */
  listOdbPeeringConnections(): Promise<ListOdbPeeringConnectionsCommandOutput>;
  listOdbPeeringConnections(
    args: ListOdbPeeringConnectionsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListOdbPeeringConnectionsCommandOutput>;
  listOdbPeeringConnections(
    args: ListOdbPeeringConnectionsCommandInput,
    cb: (err: any, data?: ListOdbPeeringConnectionsCommandOutput) => void
  ): void;
  listOdbPeeringConnections(
    args: ListOdbPeeringConnectionsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListOdbPeeringConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSystemVersionsCommand}
   */
  listSystemVersions(
    args: ListSystemVersionsCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListSystemVersionsCommandOutput>;
  listSystemVersions(
    args: ListSystemVersionsCommandInput,
    cb: (err: any, data?: ListSystemVersionsCommandOutput) => void
  ): void;
  listSystemVersions(
    args: ListSystemVersionsCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListSystemVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: OdbRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RebootAutonomousDatabaseCommand}
   */
  rebootAutonomousDatabase(
    args: RebootAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<RebootAutonomousDatabaseCommandOutput>;
  rebootAutonomousDatabase(
    args: RebootAutonomousDatabaseCommandInput,
    cb: (err: any, data?: RebootAutonomousDatabaseCommandOutput) => void
  ): void;
  rebootAutonomousDatabase(
    args: RebootAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: RebootAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link RebootDbNodeCommand}
   */
  rebootDbNode(
    args: RebootDbNodeCommandInput,
    options?: OdbRequestOptions
  ): Promise<RebootDbNodeCommandOutput>;
  rebootDbNode(
    args: RebootDbNodeCommandInput,
    cb: (err: any, data?: RebootDbNodeCommandOutput) => void
  ): void;
  rebootDbNode(
    args: RebootDbNodeCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: RebootDbNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreAutonomousDatabaseCommand}
   */
  restoreAutonomousDatabase(
    args: RestoreAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<RestoreAutonomousDatabaseCommandOutput>;
  restoreAutonomousDatabase(
    args: RestoreAutonomousDatabaseCommandInput,
    cb: (err: any, data?: RestoreAutonomousDatabaseCommandOutput) => void
  ): void;
  restoreAutonomousDatabase(
    args: RestoreAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: RestoreAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link ShrinkAutonomousDatabaseCommand}
   */
  shrinkAutonomousDatabase(
    args: ShrinkAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<ShrinkAutonomousDatabaseCommandOutput>;
  shrinkAutonomousDatabase(
    args: ShrinkAutonomousDatabaseCommandInput,
    cb: (err: any, data?: ShrinkAutonomousDatabaseCommandOutput) => void
  ): void;
  shrinkAutonomousDatabase(
    args: ShrinkAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: ShrinkAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAutonomousDatabaseCommand}
   */
  startAutonomousDatabase(
    args: StartAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<StartAutonomousDatabaseCommandOutput>;
  startAutonomousDatabase(
    args: StartAutonomousDatabaseCommandInput,
    cb: (err: any, data?: StartAutonomousDatabaseCommandOutput) => void
  ): void;
  startAutonomousDatabase(
    args: StartAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: StartAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAutonomousDatabaseRefreshCommand}
   */
  startAutonomousDatabaseRefresh(
    args: StartAutonomousDatabaseRefreshCommandInput,
    options?: OdbRequestOptions
  ): Promise<StartAutonomousDatabaseRefreshCommandOutput>;
  startAutonomousDatabaseRefresh(
    args: StartAutonomousDatabaseRefreshCommandInput,
    cb: (err: any, data?: StartAutonomousDatabaseRefreshCommandOutput) => void
  ): void;
  startAutonomousDatabaseRefresh(
    args: StartAutonomousDatabaseRefreshCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: StartAutonomousDatabaseRefreshCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDbNodeCommand}
   */
  startDbNode(
    args: StartDbNodeCommandInput,
    options?: OdbRequestOptions
  ): Promise<StartDbNodeCommandOutput>;
  startDbNode(
    args: StartDbNodeCommandInput,
    cb: (err: any, data?: StartDbNodeCommandOutput) => void
  ): void;
  startDbNode(
    args: StartDbNodeCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: StartDbNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link StopAutonomousDatabaseCommand}
   */
  stopAutonomousDatabase(
    args: StopAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<StopAutonomousDatabaseCommandOutput>;
  stopAutonomousDatabase(
    args: StopAutonomousDatabaseCommandInput,
    cb: (err: any, data?: StopAutonomousDatabaseCommandOutput) => void
  ): void;
  stopAutonomousDatabase(
    args: StopAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: StopAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link StopDbNodeCommand}
   */
  stopDbNode(
    args: StopDbNodeCommandInput,
    options?: OdbRequestOptions
  ): Promise<StopDbNodeCommandOutput>;
  stopDbNode(
    args: StopDbNodeCommandInput,
    cb: (err: any, data?: StopDbNodeCommandOutput) => void
  ): void;
  stopDbNode(
    args: StopDbNodeCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: StopDbNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link SwitchoverAutonomousDatabaseCommand}
   */
  switchoverAutonomousDatabase(
    args: SwitchoverAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<SwitchoverAutonomousDatabaseCommandOutput>;
  switchoverAutonomousDatabase(
    args: SwitchoverAutonomousDatabaseCommandInput,
    cb: (err: any, data?: SwitchoverAutonomousDatabaseCommandOutput) => void
  ): void;
  switchoverAutonomousDatabase(
    args: SwitchoverAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: SwitchoverAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: OdbRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: OdbRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAutonomousDatabaseCommand}
   */
  updateAutonomousDatabase(
    args: UpdateAutonomousDatabaseCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateAutonomousDatabaseCommandOutput>;
  updateAutonomousDatabase(
    args: UpdateAutonomousDatabaseCommandInput,
    cb: (err: any, data?: UpdateAutonomousDatabaseCommandOutput) => void
  ): void;
  updateAutonomousDatabase(
    args: UpdateAutonomousDatabaseCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateAutonomousDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAutonomousDatabaseBackupCommand}
   */
  updateAutonomousDatabaseBackup(
    args: UpdateAutonomousDatabaseBackupCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateAutonomousDatabaseBackupCommandOutput>;
  updateAutonomousDatabaseBackup(
    args: UpdateAutonomousDatabaseBackupCommandInput,
    cb: (err: any, data?: UpdateAutonomousDatabaseBackupCommandOutput) => void
  ): void;
  updateAutonomousDatabaseBackup(
    args: UpdateAutonomousDatabaseBackupCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateAutonomousDatabaseBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCloudAutonomousVmClusterCommand}
   */
  updateCloudAutonomousVmCluster(
    args: UpdateCloudAutonomousVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateCloudAutonomousVmClusterCommandOutput>;
  updateCloudAutonomousVmCluster(
    args: UpdateCloudAutonomousVmClusterCommandInput,
    cb: (err: any, data?: UpdateCloudAutonomousVmClusterCommandOutput) => void
  ): void;
  updateCloudAutonomousVmCluster(
    args: UpdateCloudAutonomousVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateCloudAutonomousVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCloudExadataInfrastructureCommand}
   */
  updateCloudExadataInfrastructure(
    args: UpdateCloudExadataInfrastructureCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateCloudExadataInfrastructureCommandOutput>;
  updateCloudExadataInfrastructure(
    args: UpdateCloudExadataInfrastructureCommandInput,
    cb: (err: any, data?: UpdateCloudExadataInfrastructureCommandOutput) => void
  ): void;
  updateCloudExadataInfrastructure(
    args: UpdateCloudExadataInfrastructureCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateCloudExadataInfrastructureCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCloudExadataInfrastructureStorageCapacityCommand}
   */
  updateCloudExadataInfrastructureStorageCapacity(
    args: UpdateCloudExadataInfrastructureStorageCapacityCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateCloudExadataInfrastructureStorageCapacityCommandOutput>;
  updateCloudExadataInfrastructureStorageCapacity(
    args: UpdateCloudExadataInfrastructureStorageCapacityCommandInput,
    cb: (err: any, data?: UpdateCloudExadataInfrastructureStorageCapacityCommandOutput) => void
  ): void;
  updateCloudExadataInfrastructureStorageCapacity(
    args: UpdateCloudExadataInfrastructureStorageCapacityCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateCloudExadataInfrastructureStorageCapacityCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCloudVmClusterCommand}
   */
  updateCloudVmCluster(
    args: UpdateCloudVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateCloudVmClusterCommandOutput>;
  updateCloudVmCluster(
    args: UpdateCloudVmClusterCommandInput,
    cb: (err: any, data?: UpdateCloudVmClusterCommandOutput) => void
  ): void;
  updateCloudVmCluster(
    args: UpdateCloudVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateCloudVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateExadbVmClusterCommand}
   */
  updateExadbVmCluster(
    args: UpdateExadbVmClusterCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateExadbVmClusterCommandOutput>;
  updateExadbVmCluster(
    args: UpdateExadbVmClusterCommandInput,
    cb: (err: any, data?: UpdateExadbVmClusterCommandOutput) => void
  ): void;
  updateExadbVmCluster(
    args: UpdateExadbVmClusterCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateExadbVmClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateExascaleCloudExadataInfrastructureCommand}
   */
  updateExascaleCloudExadataInfrastructure(
    args: UpdateExascaleCloudExadataInfrastructureCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateExascaleCloudExadataInfrastructureCommandOutput>;
  updateExascaleCloudExadataInfrastructure(
    args: UpdateExascaleCloudExadataInfrastructureCommandInput,
    cb: (err: any, data?: UpdateExascaleCloudExadataInfrastructureCommandOutput) => void
  ): void;
  updateExascaleCloudExadataInfrastructure(
    args: UpdateExascaleCloudExadataInfrastructureCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateExascaleCloudExadataInfrastructureCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateExascaleDbStorageVaultCommand}
   */
  updateExascaleDbStorageVault(
    args: UpdateExascaleDbStorageVaultCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateExascaleDbStorageVaultCommandOutput>;
  updateExascaleDbStorageVault(
    args: UpdateExascaleDbStorageVaultCommandInput,
    cb: (err: any, data?: UpdateExascaleDbStorageVaultCommandOutput) => void
  ): void;
  updateExascaleDbStorageVault(
    args: UpdateExascaleDbStorageVaultCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateExascaleDbStorageVaultCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOdbNetworkCommand}
   */
  updateOdbNetwork(
    args: UpdateOdbNetworkCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateOdbNetworkCommandOutput>;
  updateOdbNetwork(
    args: UpdateOdbNetworkCommandInput,
    cb: (err: any, data?: UpdateOdbNetworkCommandOutput) => void
  ): void;
  updateOdbNetwork(
    args: UpdateOdbNetworkCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateOdbNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOdbPeeringConnectionCommand}
   */
  updateOdbPeeringConnection(
    args: UpdateOdbPeeringConnectionCommandInput,
    options?: OdbRequestOptions
  ): Promise<UpdateOdbPeeringConnectionCommandOutput>;
  updateOdbPeeringConnection(
    args: UpdateOdbPeeringConnectionCommandInput,
    cb: (err: any, data?: UpdateOdbPeeringConnectionCommandOutput) => void
  ): void;
  updateOdbPeeringConnection(
    args: UpdateOdbPeeringConnectionCommandInput,
    options: OdbRequestOptions,
    cb: (err: any, data?: UpdateOdbPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutonomousDatabaseBackupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousDatabaseBackupsCommandOutput}.
   */
  paginateListAutonomousDatabaseBackups(
    args: ListAutonomousDatabaseBackupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousDatabaseBackupsCommandOutput, NonNullable<ListAutonomousDatabaseBackupsCommandOutput["autonomousDatabaseBackups"]>[number]>;

  /**
   * @see {@link ListAutonomousDatabaseCharacterSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousDatabaseCharacterSetsCommandOutput}.
   */
  paginateListAutonomousDatabaseCharacterSets(
    args?: ListAutonomousDatabaseCharacterSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousDatabaseCharacterSetsCommandOutput, NonNullable<ListAutonomousDatabaseCharacterSetsCommandOutput["autonomousDatabaseCharacterSets"]>[number]>;

  /**
   * @see {@link ListAutonomousDatabaseClonesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousDatabaseClonesCommandOutput}.
   */
  paginateListAutonomousDatabaseClones(
    args: ListAutonomousDatabaseClonesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousDatabaseClonesCommandOutput, NonNullable<ListAutonomousDatabaseClonesCommandOutput["autonomousDatabaseClones"]>[number]>;

  /**
   * @see {@link ListAutonomousDatabasePeersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousDatabasePeersCommandOutput}.
   */
  paginateListAutonomousDatabasePeers(
    args: ListAutonomousDatabasePeersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousDatabasePeersCommandOutput, NonNullable<ListAutonomousDatabasePeersCommandOutput["autonomousDatabasePeers"]>[number]>;

  /**
   * @see {@link ListAutonomousDatabaseRefreshableClonesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousDatabaseRefreshableClonesCommandOutput}.
   */
  paginateListAutonomousDatabaseRefreshableClones(
    args: ListAutonomousDatabaseRefreshableClonesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousDatabaseRefreshableClonesCommandOutput, NonNullable<ListAutonomousDatabaseRefreshableClonesCommandOutput["autonomousDatabaseRefreshableClones"]>[number]>;

  /**
   * @see {@link ListAutonomousDatabasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousDatabasesCommandOutput}.
   */
  paginateListAutonomousDatabases(
    args?: ListAutonomousDatabasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousDatabasesCommandOutput, NonNullable<ListAutonomousDatabasesCommandOutput["autonomousDatabases"]>[number]>;

  /**
   * @see {@link ListAutonomousDatabaseVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousDatabaseVersionsCommandOutput}.
   */
  paginateListAutonomousDatabaseVersions(
    args?: ListAutonomousDatabaseVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousDatabaseVersionsCommandOutput, NonNullable<ListAutonomousDatabaseVersionsCommandOutput["autonomousDatabaseVersions"]>[number]>;

  /**
   * @see {@link ListAutonomousVirtualMachinesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutonomousVirtualMachinesCommandOutput}.
   */
  paginateListAutonomousVirtualMachines(
    args: ListAutonomousVirtualMachinesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutonomousVirtualMachinesCommandOutput, NonNullable<ListAutonomousVirtualMachinesCommandOutput["autonomousVirtualMachines"]>[number]>;

  /**
   * @see {@link ListCloudAutonomousVmClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCloudAutonomousVmClustersCommandOutput}.
   */
  paginateListCloudAutonomousVmClusters(
    args?: ListCloudAutonomousVmClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCloudAutonomousVmClustersCommandOutput, NonNullable<ListCloudAutonomousVmClustersCommandOutput["cloudAutonomousVmClusters"]>[number]>;

  /**
   * @see {@link ListCloudExadataInfrastructuresCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCloudExadataInfrastructuresCommandOutput}.
   */
  paginateListCloudExadataInfrastructures(
    args?: ListCloudExadataInfrastructuresCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCloudExadataInfrastructuresCommandOutput, NonNullable<ListCloudExadataInfrastructuresCommandOutput["cloudExadataInfrastructures"]>[number]>;

  /**
   * @see {@link ListCloudVmClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCloudVmClustersCommandOutput}.
   */
  paginateListCloudVmClusters(
    args?: ListCloudVmClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCloudVmClustersCommandOutput, NonNullable<ListCloudVmClustersCommandOutput["cloudVmClusters"]>[number]>;

  /**
   * @see {@link ListDbNodesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDbNodesCommandOutput}.
   */
  paginateListDbNodes(
    args?: ListDbNodesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDbNodesCommandOutput, NonNullable<ListDbNodesCommandOutput["dbNodes"]>[number]>;

  /**
   * @see {@link ListDbServersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDbServersCommandOutput}.
   */
  paginateListDbServers(
    args: ListDbServersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDbServersCommandOutput, NonNullable<ListDbServersCommandOutput["dbServers"]>[number]>;

  /**
   * @see {@link ListDbSystemShapesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDbSystemShapesCommandOutput}.
   */
  paginateListDbSystemShapes(
    args?: ListDbSystemShapesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDbSystemShapesCommandOutput, NonNullable<ListDbSystemShapesCommandOutput["dbSystemShapes"]>[number]>;

  /**
   * @see {@link ListExadbVmClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExadbVmClustersCommandOutput}.
   */
  paginateListExadbVmClusters(
    args?: ListExadbVmClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExadbVmClustersCommandOutput, NonNullable<ListExadbVmClustersCommandOutput["exadbVmClusters"]>[number]>;

  /**
   * @see {@link ListExascaleDbStorageVaultsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExascaleDbStorageVaultsCommandOutput}.
   */
  paginateListExascaleDbStorageVaults(
    args?: ListExascaleDbStorageVaultsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExascaleDbStorageVaultsCommandOutput, NonNullable<ListExascaleDbStorageVaultsCommandOutput["exascaleDbStorageVaults"]>[number]>;

  /**
   * @see {@link ListFlexComponentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFlexComponentsCommandOutput}.
   */
  paginateListFlexComponents(
    args?: ListFlexComponentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFlexComponentsCommandOutput, NonNullable<ListFlexComponentsCommandOutput["flexComponents"]>[number]>;

  /**
   * @see {@link ListGiMinorVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGiMinorVersionsCommandOutput}.
   */
  paginateListGiMinorVersions(
    args: ListGiMinorVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGiMinorVersionsCommandOutput, NonNullable<ListGiMinorVersionsCommandOutput["giMinorVersions"]>[number]>;

  /**
   * @see {@link ListGiVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGiVersionsCommandOutput}.
   */
  paginateListGiVersions(
    args?: ListGiVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGiVersionsCommandOutput, NonNullable<ListGiVersionsCommandOutput["giVersions"]>[number]>;

  /**
   * @see {@link ListOdbNetworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOdbNetworksCommandOutput}.
   */
  paginateListOdbNetworks(
    args?: ListOdbNetworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOdbNetworksCommandOutput, NonNullable<ListOdbNetworksCommandOutput["odbNetworks"]>[number]>;

  /**
   * @see {@link ListOdbPeeringConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOdbPeeringConnectionsCommandOutput}.
   */
  paginateListOdbPeeringConnections(
    args?: ListOdbPeeringConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOdbPeeringConnectionsCommandOutput, NonNullable<ListOdbPeeringConnectionsCommandOutput["odbPeeringConnections"]>[number]>;

  /**
   * @see {@link ListSystemVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSystemVersionsCommandOutput}.
   */
  paginateListSystemVersions(
    args: ListSystemVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSystemVersionsCommandOutput, NonNullable<ListSystemVersionsCommandOutput["systemVersions"]>[number]>;
}

/**
 * Oracle Database@Amazon Web Services is an offering that enables you to access Oracle Exadata infrastructure managed by Oracle Cloud
 * Infrastructure (OCI) inside Amazon Web Services data centers. You can migrate your Oracle Exadata workloads, establish low-latency
 * connectivity with applications running on Amazon Web Services, and integrate with Amazon Web Services services. For example, you can
 * run application servers in a Virtual Private Cloud (VPC) and access an Oracle Exadata system running in Oracle Database@Amazon Web
 * Services. You can get started with Oracle Database@Amazon Web Services by using the familiar Amazon Web Services Management Console,
 * APIs, or CLI.
 *
 * This interface reference for Oracle Database@Amazon Web Services contains documentation for a programming or command line interface
 * that you can use to manage Oracle Database@Amazon Web Services. Oracle Database@Amazon Web Services is asynchronous, which means that
 * some interfaces might require techniques such as polling or callback functions to determine when a command has been applied. The
 * reference structure is as follows.
 *
 * **Oracle Database@Amazon Web Services API Reference**
 *
 * - For the alphabetical list of API actions, see [API Actions](https://docs.aws.amazon.com/odb/latest/APIReference/API_Operations.html).
 * - For the alphabetical list of data types, see [Data Types](https://docs.aws.amazon.com/odb/latest/APIReference/API_Types.html).
 * - For a list of common query parameters, see [Common
 *   Parameters](https://docs.aws.amazon.com/odb/latest/APIReference/CommonParameters.html).
 * - For descriptions of the error codes, see [Common Errors](https://docs.aws.amazon.com/odb/latest/APIReference/CommonErrors.html).
 *
 * @public
 */
export class Odb extends OdbClient implements Odb {}
createAggregatedClient(commands, Odb, { paginators });
