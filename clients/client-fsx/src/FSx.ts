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
  type AssociateFileSystemAliasesCommandInput,
  type AssociateFileSystemAliasesCommandOutput,
  AssociateFileSystemAliasesCommand,
} from "./commands/AssociateFileSystemAliasesCommand";
import {
  type CancelDataRepositoryTaskCommandInput,
  type CancelDataRepositoryTaskCommandOutput,
  CancelDataRepositoryTaskCommand,
} from "./commands/CancelDataRepositoryTaskCommand";
import {
  type CopyBackupCommandInput,
  type CopyBackupCommandOutput,
  CopyBackupCommand,
} from "./commands/CopyBackupCommand";
import {
  type CopySnapshotAndUpdateVolumeCommandInput,
  type CopySnapshotAndUpdateVolumeCommandOutput,
  CopySnapshotAndUpdateVolumeCommand,
} from "./commands/CopySnapshotAndUpdateVolumeCommand";
import {
  type CreateAndAttachS3AccessPointCommandInput,
  type CreateAndAttachS3AccessPointCommandOutput,
  CreateAndAttachS3AccessPointCommand,
} from "./commands/CreateAndAttachS3AccessPointCommand";
import {
  type CreateBackupCommandInput,
  type CreateBackupCommandOutput,
  CreateBackupCommand,
} from "./commands/CreateBackupCommand";
import {
  type CreateClusterPeerCommandInput,
  type CreateClusterPeerCommandOutput,
  CreateClusterPeerCommand,
} from "./commands/CreateClusterPeerCommand";
import {
  type CreateDataRepositoryAssociationCommandInput,
  type CreateDataRepositoryAssociationCommandOutput,
  CreateDataRepositoryAssociationCommand,
} from "./commands/CreateDataRepositoryAssociationCommand";
import {
  type CreateDataRepositoryTaskCommandInput,
  type CreateDataRepositoryTaskCommandOutput,
  CreateDataRepositoryTaskCommand,
} from "./commands/CreateDataRepositoryTaskCommand";
import {
  type CreateFileCacheCommandInput,
  type CreateFileCacheCommandOutput,
  CreateFileCacheCommand,
} from "./commands/CreateFileCacheCommand";
import {
  type CreateFileSystemCommandInput,
  type CreateFileSystemCommandOutput,
  CreateFileSystemCommand,
} from "./commands/CreateFileSystemCommand";
import {
  type CreateFileSystemFromBackupCommandInput,
  type CreateFileSystemFromBackupCommandOutput,
  CreateFileSystemFromBackupCommand,
} from "./commands/CreateFileSystemFromBackupCommand";
import {
  type CreateSnapmirrorPolicyCommandInput,
  type CreateSnapmirrorPolicyCommandOutput,
  CreateSnapmirrorPolicyCommand,
} from "./commands/CreateSnapmirrorPolicyCommand";
import {
  type CreateSnapmirrorRelationshipCommandInput,
  type CreateSnapmirrorRelationshipCommandOutput,
  CreateSnapmirrorRelationshipCommand,
} from "./commands/CreateSnapmirrorRelationshipCommand";
import {
  type CreateSnapshotCommandInput,
  type CreateSnapshotCommandOutput,
  CreateSnapshotCommand,
} from "./commands/CreateSnapshotCommand";
import {
  type CreateSnapshotPolicyCommandInput,
  type CreateSnapshotPolicyCommandOutput,
  CreateSnapshotPolicyCommand,
} from "./commands/CreateSnapshotPolicyCommand";
import {
  type CreateStorageVirtualMachineCommandInput,
  type CreateStorageVirtualMachineCommandOutput,
  CreateStorageVirtualMachineCommand,
} from "./commands/CreateStorageVirtualMachineCommand";
import {
  type CreateStorageVirtualMachinePeerCommandInput,
  type CreateStorageVirtualMachinePeerCommandOutput,
  CreateStorageVirtualMachinePeerCommand,
} from "./commands/CreateStorageVirtualMachinePeerCommand";
import {
  type CreateVolumeCommandInput,
  type CreateVolumeCommandOutput,
  CreateVolumeCommand,
} from "./commands/CreateVolumeCommand";
import {
  type CreateVolumeFromBackupCommandInput,
  type CreateVolumeFromBackupCommandOutput,
  CreateVolumeFromBackupCommand,
} from "./commands/CreateVolumeFromBackupCommand";
import {
  type DeleteBackupCommandInput,
  type DeleteBackupCommandOutput,
  DeleteBackupCommand,
} from "./commands/DeleteBackupCommand";
import {
  type DeleteClusterPeerCommandInput,
  type DeleteClusterPeerCommandOutput,
  DeleteClusterPeerCommand,
} from "./commands/DeleteClusterPeerCommand";
import {
  type DeleteDataRepositoryAssociationCommandInput,
  type DeleteDataRepositoryAssociationCommandOutput,
  DeleteDataRepositoryAssociationCommand,
} from "./commands/DeleteDataRepositoryAssociationCommand";
import {
  type DeleteFileCacheCommandInput,
  type DeleteFileCacheCommandOutput,
  DeleteFileCacheCommand,
} from "./commands/DeleteFileCacheCommand";
import {
  type DeleteFileSystemCommandInput,
  type DeleteFileSystemCommandOutput,
  DeleteFileSystemCommand,
} from "./commands/DeleteFileSystemCommand";
import {
  type DeleteSnapmirrorPolicyCommandInput,
  type DeleteSnapmirrorPolicyCommandOutput,
  DeleteSnapmirrorPolicyCommand,
} from "./commands/DeleteSnapmirrorPolicyCommand";
import {
  type DeleteSnapmirrorRelationshipCommandInput,
  type DeleteSnapmirrorRelationshipCommandOutput,
  DeleteSnapmirrorRelationshipCommand,
} from "./commands/DeleteSnapmirrorRelationshipCommand";
import {
  type DeleteSnapshotCommandInput,
  type DeleteSnapshotCommandOutput,
  DeleteSnapshotCommand,
} from "./commands/DeleteSnapshotCommand";
import {
  type DeleteSnapshotPolicyCommandInput,
  type DeleteSnapshotPolicyCommandOutput,
  DeleteSnapshotPolicyCommand,
} from "./commands/DeleteSnapshotPolicyCommand";
import {
  type DeleteStorageVirtualMachineCommandInput,
  type DeleteStorageVirtualMachineCommandOutput,
  DeleteStorageVirtualMachineCommand,
} from "./commands/DeleteStorageVirtualMachineCommand";
import {
  type DeleteStorageVirtualMachinePeerCommandInput,
  type DeleteStorageVirtualMachinePeerCommandOutput,
  DeleteStorageVirtualMachinePeerCommand,
} from "./commands/DeleteStorageVirtualMachinePeerCommand";
import {
  type DeleteVolumeCommandInput,
  type DeleteVolumeCommandOutput,
  DeleteVolumeCommand,
} from "./commands/DeleteVolumeCommand";
import {
  type DescribeBackupsCommandInput,
  type DescribeBackupsCommandOutput,
  DescribeBackupsCommand,
} from "./commands/DescribeBackupsCommand";
import {
  type DescribeClusterPeersCommandInput,
  type DescribeClusterPeersCommandOutput,
  DescribeClusterPeersCommand,
} from "./commands/DescribeClusterPeersCommand";
import {
  type DescribeDataRepositoryAssociationsCommandInput,
  type DescribeDataRepositoryAssociationsCommandOutput,
  DescribeDataRepositoryAssociationsCommand,
} from "./commands/DescribeDataRepositoryAssociationsCommand";
import {
  type DescribeDataRepositoryTasksCommandInput,
  type DescribeDataRepositoryTasksCommandOutput,
  DescribeDataRepositoryTasksCommand,
} from "./commands/DescribeDataRepositoryTasksCommand";
import {
  type DescribeFileCachesCommandInput,
  type DescribeFileCachesCommandOutput,
  DescribeFileCachesCommand,
} from "./commands/DescribeFileCachesCommand";
import {
  type DescribeFileSystemAliasesCommandInput,
  type DescribeFileSystemAliasesCommandOutput,
  DescribeFileSystemAliasesCommand,
} from "./commands/DescribeFileSystemAliasesCommand";
import {
  type DescribeFileSystemsCommandInput,
  type DescribeFileSystemsCommandOutput,
  DescribeFileSystemsCommand,
} from "./commands/DescribeFileSystemsCommand";
import {
  type DescribeS3AccessPointAttachmentsCommandInput,
  type DescribeS3AccessPointAttachmentsCommandOutput,
  DescribeS3AccessPointAttachmentsCommand,
} from "./commands/DescribeS3AccessPointAttachmentsCommand";
import {
  type DescribeSharedVpcConfigurationCommandInput,
  type DescribeSharedVpcConfigurationCommandOutput,
  DescribeSharedVpcConfigurationCommand,
} from "./commands/DescribeSharedVpcConfigurationCommand";
import {
  type DescribeSnapmirrorPoliciesCommandInput,
  type DescribeSnapmirrorPoliciesCommandOutput,
  DescribeSnapmirrorPoliciesCommand,
} from "./commands/DescribeSnapmirrorPoliciesCommand";
import {
  type DescribeSnapmirrorRelationshipsCommandInput,
  type DescribeSnapmirrorRelationshipsCommandOutput,
  DescribeSnapmirrorRelationshipsCommand,
} from "./commands/DescribeSnapmirrorRelationshipsCommand";
import {
  type DescribeSnapshotPoliciesCommandInput,
  type DescribeSnapshotPoliciesCommandOutput,
  DescribeSnapshotPoliciesCommand,
} from "./commands/DescribeSnapshotPoliciesCommand";
import {
  type DescribeSnapshotsCommandInput,
  type DescribeSnapshotsCommandOutput,
  DescribeSnapshotsCommand,
} from "./commands/DescribeSnapshotsCommand";
import {
  type DescribeStorageVirtualMachinePeersCommandInput,
  type DescribeStorageVirtualMachinePeersCommandOutput,
  DescribeStorageVirtualMachinePeersCommand,
} from "./commands/DescribeStorageVirtualMachinePeersCommand";
import {
  type DescribeStorageVirtualMachinesCommandInput,
  type DescribeStorageVirtualMachinesCommandOutput,
  DescribeStorageVirtualMachinesCommand,
} from "./commands/DescribeStorageVirtualMachinesCommand";
import {
  type DescribeVolumesCommandInput,
  type DescribeVolumesCommandOutput,
  DescribeVolumesCommand,
} from "./commands/DescribeVolumesCommand";
import {
  type DetachAndDeleteS3AccessPointCommandInput,
  type DetachAndDeleteS3AccessPointCommandOutput,
  DetachAndDeleteS3AccessPointCommand,
} from "./commands/DetachAndDeleteS3AccessPointCommand";
import {
  type DisassociateFileSystemAliasesCommandInput,
  type DisassociateFileSystemAliasesCommandOutput,
  DisassociateFileSystemAliasesCommand,
} from "./commands/DisassociateFileSystemAliasesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ReleaseFileSystemNfsV3LocksCommandInput,
  type ReleaseFileSystemNfsV3LocksCommandOutput,
  ReleaseFileSystemNfsV3LocksCommand,
} from "./commands/ReleaseFileSystemNfsV3LocksCommand";
import {
  type RestoreVolumeFromSnapshotCommandInput,
  type RestoreVolumeFromSnapshotCommandOutput,
  RestoreVolumeFromSnapshotCommand,
} from "./commands/RestoreVolumeFromSnapshotCommand";
import {
  type StartMisconfiguredStateRecoveryCommandInput,
  type StartMisconfiguredStateRecoveryCommandOutput,
  StartMisconfiguredStateRecoveryCommand,
} from "./commands/StartMisconfiguredStateRecoveryCommand";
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
  type UpdateClusterPeerCommandInput,
  type UpdateClusterPeerCommandOutput,
  UpdateClusterPeerCommand,
} from "./commands/UpdateClusterPeerCommand";
import {
  type UpdateDataRepositoryAssociationCommandInput,
  type UpdateDataRepositoryAssociationCommandOutput,
  UpdateDataRepositoryAssociationCommand,
} from "./commands/UpdateDataRepositoryAssociationCommand";
import {
  type UpdateFileCacheCommandInput,
  type UpdateFileCacheCommandOutput,
  UpdateFileCacheCommand,
} from "./commands/UpdateFileCacheCommand";
import {
  type UpdateFileSystemCommandInput,
  type UpdateFileSystemCommandOutput,
  UpdateFileSystemCommand,
} from "./commands/UpdateFileSystemCommand";
import {
  type UpdateSharedVpcConfigurationCommandInput,
  type UpdateSharedVpcConfigurationCommandOutput,
  UpdateSharedVpcConfigurationCommand,
} from "./commands/UpdateSharedVpcConfigurationCommand";
import {
  type UpdateSnapmirrorPolicyCommandInput,
  type UpdateSnapmirrorPolicyCommandOutput,
  UpdateSnapmirrorPolicyCommand,
} from "./commands/UpdateSnapmirrorPolicyCommand";
import {
  type UpdateSnapmirrorRelationshipCommandInput,
  type UpdateSnapmirrorRelationshipCommandOutput,
  UpdateSnapmirrorRelationshipCommand,
} from "./commands/UpdateSnapmirrorRelationshipCommand";
import {
  type UpdateSnapshotCommandInput,
  type UpdateSnapshotCommandOutput,
  UpdateSnapshotCommand,
} from "./commands/UpdateSnapshotCommand";
import {
  type UpdateSnapshotPolicyCommandInput,
  type UpdateSnapshotPolicyCommandOutput,
  UpdateSnapshotPolicyCommand,
} from "./commands/UpdateSnapshotPolicyCommand";
import {
  type UpdateStorageVirtualMachineCommandInput,
  type UpdateStorageVirtualMachineCommandOutput,
  UpdateStorageVirtualMachineCommand,
} from "./commands/UpdateStorageVirtualMachineCommand";
import {
  type UpdateStorageVirtualMachinePeerCommandInput,
  type UpdateStorageVirtualMachinePeerCommandOutput,
  UpdateStorageVirtualMachinePeerCommand,
} from "./commands/UpdateStorageVirtualMachinePeerCommand";
import {
  type UpdateVolumeCommandInput,
  type UpdateVolumeCommandOutput,
  UpdateVolumeCommand,
} from "./commands/UpdateVolumeCommand";
import { FSxClient } from "./FSxClient";
import { paginateDescribeBackups } from "./pagination/DescribeBackupsPaginator";
import { paginateDescribeClusterPeers } from "./pagination/DescribeClusterPeersPaginator";
import { paginateDescribeDataRepositoryAssociations } from "./pagination/DescribeDataRepositoryAssociationsPaginator";
import { paginateDescribeDataRepositoryTasks } from "./pagination/DescribeDataRepositoryTasksPaginator";
import { paginateDescribeFileCaches } from "./pagination/DescribeFileCachesPaginator";
import { paginateDescribeFileSystemAliases } from "./pagination/DescribeFileSystemAliasesPaginator";
import { paginateDescribeFileSystems } from "./pagination/DescribeFileSystemsPaginator";
import { paginateDescribeS3AccessPointAttachments } from "./pagination/DescribeS3AccessPointAttachmentsPaginator";
import { paginateDescribeSnapmirrorPolicies } from "./pagination/DescribeSnapmirrorPoliciesPaginator";
import { paginateDescribeSnapmirrorRelationships } from "./pagination/DescribeSnapmirrorRelationshipsPaginator";
import { paginateDescribeSnapshotPolicies } from "./pagination/DescribeSnapshotPoliciesPaginator";
import { paginateDescribeSnapshots } from "./pagination/DescribeSnapshotsPaginator";
import { paginateDescribeStorageVirtualMachinePeers } from "./pagination/DescribeStorageVirtualMachinePeersPaginator";
import { paginateDescribeStorageVirtualMachines } from "./pagination/DescribeStorageVirtualMachinesPaginator";
import { paginateDescribeVolumes } from "./pagination/DescribeVolumesPaginator";
import { paginateListTagsForResource } from "./pagination/ListTagsForResourcePaginator";

const commands = {
  AssociateFileSystemAliasesCommand,
  CancelDataRepositoryTaskCommand,
  CopyBackupCommand,
  CopySnapshotAndUpdateVolumeCommand,
  CreateAndAttachS3AccessPointCommand,
  CreateBackupCommand,
  CreateClusterPeerCommand,
  CreateDataRepositoryAssociationCommand,
  CreateDataRepositoryTaskCommand,
  CreateFileCacheCommand,
  CreateFileSystemCommand,
  CreateFileSystemFromBackupCommand,
  CreateSnapmirrorPolicyCommand,
  CreateSnapmirrorRelationshipCommand,
  CreateSnapshotCommand,
  CreateSnapshotPolicyCommand,
  CreateStorageVirtualMachineCommand,
  CreateStorageVirtualMachinePeerCommand,
  CreateVolumeCommand,
  CreateVolumeFromBackupCommand,
  DeleteBackupCommand,
  DeleteClusterPeerCommand,
  DeleteDataRepositoryAssociationCommand,
  DeleteFileCacheCommand,
  DeleteFileSystemCommand,
  DeleteSnapmirrorPolicyCommand,
  DeleteSnapmirrorRelationshipCommand,
  DeleteSnapshotCommand,
  DeleteSnapshotPolicyCommand,
  DeleteStorageVirtualMachineCommand,
  DeleteStorageVirtualMachinePeerCommand,
  DeleteVolumeCommand,
  DescribeBackupsCommand,
  DescribeClusterPeersCommand,
  DescribeDataRepositoryAssociationsCommand,
  DescribeDataRepositoryTasksCommand,
  DescribeFileCachesCommand,
  DescribeFileSystemAliasesCommand,
  DescribeFileSystemsCommand,
  DescribeS3AccessPointAttachmentsCommand,
  DescribeSharedVpcConfigurationCommand,
  DescribeSnapmirrorPoliciesCommand,
  DescribeSnapmirrorRelationshipsCommand,
  DescribeSnapshotPoliciesCommand,
  DescribeSnapshotsCommand,
  DescribeStorageVirtualMachinePeersCommand,
  DescribeStorageVirtualMachinesCommand,
  DescribeVolumesCommand,
  DetachAndDeleteS3AccessPointCommand,
  DisassociateFileSystemAliasesCommand,
  ListTagsForResourceCommand,
  ReleaseFileSystemNfsV3LocksCommand,
  RestoreVolumeFromSnapshotCommand,
  StartMisconfiguredStateRecoveryCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateClusterPeerCommand,
  UpdateDataRepositoryAssociationCommand,
  UpdateFileCacheCommand,
  UpdateFileSystemCommand,
  UpdateSharedVpcConfigurationCommand,
  UpdateSnapmirrorPolicyCommand,
  UpdateSnapmirrorRelationshipCommand,
  UpdateSnapshotCommand,
  UpdateSnapshotPolicyCommand,
  UpdateStorageVirtualMachineCommand,
  UpdateStorageVirtualMachinePeerCommand,
  UpdateVolumeCommand,
};
const paginators = {
  paginateDescribeBackups,
  paginateDescribeClusterPeers,
  paginateDescribeDataRepositoryAssociations,
  paginateDescribeDataRepositoryTasks,
  paginateDescribeFileCaches,
  paginateDescribeFileSystemAliases,
  paginateDescribeFileSystems,
  paginateDescribeS3AccessPointAttachments,
  paginateDescribeSnapmirrorPolicies,
  paginateDescribeSnapmirrorRelationships,
  paginateDescribeSnapshotPolicies,
  paginateDescribeSnapshots,
  paginateDescribeStorageVirtualMachinePeers,
  paginateDescribeStorageVirtualMachines,
  paginateDescribeVolumes,
  paginateListTagsForResource,
};

/**
 * @public
 */
export interface FSxRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface FSx {
  /**
   * @see {@link AssociateFileSystemAliasesCommand}
   */
  associateFileSystemAliases(
    args: AssociateFileSystemAliasesCommandInput,
    options?: FSxRequestOptions
  ): Promise<AssociateFileSystemAliasesCommandOutput>;
  associateFileSystemAliases(
    args: AssociateFileSystemAliasesCommandInput,
    cb: (err: any, data?: AssociateFileSystemAliasesCommandOutput) => void
  ): void;
  associateFileSystemAliases(
    args: AssociateFileSystemAliasesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: AssociateFileSystemAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelDataRepositoryTaskCommand}
   */
  cancelDataRepositoryTask(
    args: CancelDataRepositoryTaskCommandInput,
    options?: FSxRequestOptions
  ): Promise<CancelDataRepositoryTaskCommandOutput>;
  cancelDataRepositoryTask(
    args: CancelDataRepositoryTaskCommandInput,
    cb: (err: any, data?: CancelDataRepositoryTaskCommandOutput) => void
  ): void;
  cancelDataRepositoryTask(
    args: CancelDataRepositoryTaskCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CancelDataRepositoryTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CopyBackupCommand}
   */
  copyBackup(
    args: CopyBackupCommandInput,
    options?: FSxRequestOptions
  ): Promise<CopyBackupCommandOutput>;
  copyBackup(
    args: CopyBackupCommandInput,
    cb: (err: any, data?: CopyBackupCommandOutput) => void
  ): void;
  copyBackup(
    args: CopyBackupCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CopyBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link CopySnapshotAndUpdateVolumeCommand}
   */
  copySnapshotAndUpdateVolume(
    args: CopySnapshotAndUpdateVolumeCommandInput,
    options?: FSxRequestOptions
  ): Promise<CopySnapshotAndUpdateVolumeCommandOutput>;
  copySnapshotAndUpdateVolume(
    args: CopySnapshotAndUpdateVolumeCommandInput,
    cb: (err: any, data?: CopySnapshotAndUpdateVolumeCommandOutput) => void
  ): void;
  copySnapshotAndUpdateVolume(
    args: CopySnapshotAndUpdateVolumeCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CopySnapshotAndUpdateVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAndAttachS3AccessPointCommand}
   */
  createAndAttachS3AccessPoint(
    args: CreateAndAttachS3AccessPointCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateAndAttachS3AccessPointCommandOutput>;
  createAndAttachS3AccessPoint(
    args: CreateAndAttachS3AccessPointCommandInput,
    cb: (err: any, data?: CreateAndAttachS3AccessPointCommandOutput) => void
  ): void;
  createAndAttachS3AccessPoint(
    args: CreateAndAttachS3AccessPointCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateAndAttachS3AccessPointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBackupCommand}
   */
  createBackup(): Promise<CreateBackupCommandOutput>;
  createBackup(
    args: CreateBackupCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateBackupCommandOutput>;
  createBackup(
    args: CreateBackupCommandInput,
    cb: (err: any, data?: CreateBackupCommandOutput) => void
  ): void;
  createBackup(
    args: CreateBackupCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClusterPeerCommand}
   */
  createClusterPeer(
    args: CreateClusterPeerCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateClusterPeerCommandOutput>;
  createClusterPeer(
    args: CreateClusterPeerCommandInput,
    cb: (err: any, data?: CreateClusterPeerCommandOutput) => void
  ): void;
  createClusterPeer(
    args: CreateClusterPeerCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateClusterPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataRepositoryAssociationCommand}
   */
  createDataRepositoryAssociation(
    args: CreateDataRepositoryAssociationCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateDataRepositoryAssociationCommandOutput>;
  createDataRepositoryAssociation(
    args: CreateDataRepositoryAssociationCommandInput,
    cb: (err: any, data?: CreateDataRepositoryAssociationCommandOutput) => void
  ): void;
  createDataRepositoryAssociation(
    args: CreateDataRepositoryAssociationCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateDataRepositoryAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataRepositoryTaskCommand}
   */
  createDataRepositoryTask(
    args: CreateDataRepositoryTaskCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateDataRepositoryTaskCommandOutput>;
  createDataRepositoryTask(
    args: CreateDataRepositoryTaskCommandInput,
    cb: (err: any, data?: CreateDataRepositoryTaskCommandOutput) => void
  ): void;
  createDataRepositoryTask(
    args: CreateDataRepositoryTaskCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateDataRepositoryTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFileCacheCommand}
   */
  createFileCache(
    args: CreateFileCacheCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateFileCacheCommandOutput>;
  createFileCache(
    args: CreateFileCacheCommandInput,
    cb: (err: any, data?: CreateFileCacheCommandOutput) => void
  ): void;
  createFileCache(
    args: CreateFileCacheCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateFileCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFileSystemCommand}
   */
  createFileSystem(
    args: CreateFileSystemCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateFileSystemCommandOutput>;
  createFileSystem(
    args: CreateFileSystemCommandInput,
    cb: (err: any, data?: CreateFileSystemCommandOutput) => void
  ): void;
  createFileSystem(
    args: CreateFileSystemCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateFileSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFileSystemFromBackupCommand}
   */
  createFileSystemFromBackup(
    args: CreateFileSystemFromBackupCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateFileSystemFromBackupCommandOutput>;
  createFileSystemFromBackup(
    args: CreateFileSystemFromBackupCommandInput,
    cb: (err: any, data?: CreateFileSystemFromBackupCommandOutput) => void
  ): void;
  createFileSystemFromBackup(
    args: CreateFileSystemFromBackupCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateFileSystemFromBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapmirrorPolicyCommand}
   */
  createSnapmirrorPolicy(
    args: CreateSnapmirrorPolicyCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateSnapmirrorPolicyCommandOutput>;
  createSnapmirrorPolicy(
    args: CreateSnapmirrorPolicyCommandInput,
    cb: (err: any, data?: CreateSnapmirrorPolicyCommandOutput) => void
  ): void;
  createSnapmirrorPolicy(
    args: CreateSnapmirrorPolicyCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateSnapmirrorPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapmirrorRelationshipCommand}
   */
  createSnapmirrorRelationship(
    args: CreateSnapmirrorRelationshipCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateSnapmirrorRelationshipCommandOutput>;
  createSnapmirrorRelationship(
    args: CreateSnapmirrorRelationshipCommandInput,
    cb: (err: any, data?: CreateSnapmirrorRelationshipCommandOutput) => void
  ): void;
  createSnapmirrorRelationship(
    args: CreateSnapmirrorRelationshipCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateSnapmirrorRelationshipCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotCommand}
   */
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateSnapshotCommandOutput>;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotPolicyCommand}
   */
  createSnapshotPolicy(
    args: CreateSnapshotPolicyCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateSnapshotPolicyCommandOutput>;
  createSnapshotPolicy(
    args: CreateSnapshotPolicyCommandInput,
    cb: (err: any, data?: CreateSnapshotPolicyCommandOutput) => void
  ): void;
  createSnapshotPolicy(
    args: CreateSnapshotPolicyCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateSnapshotPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStorageVirtualMachineCommand}
   */
  createStorageVirtualMachine(
    args: CreateStorageVirtualMachineCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateStorageVirtualMachineCommandOutput>;
  createStorageVirtualMachine(
    args: CreateStorageVirtualMachineCommandInput,
    cb: (err: any, data?: CreateStorageVirtualMachineCommandOutput) => void
  ): void;
  createStorageVirtualMachine(
    args: CreateStorageVirtualMachineCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateStorageVirtualMachineCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStorageVirtualMachinePeerCommand}
   */
  createStorageVirtualMachinePeer(
    args: CreateStorageVirtualMachinePeerCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateStorageVirtualMachinePeerCommandOutput>;
  createStorageVirtualMachinePeer(
    args: CreateStorageVirtualMachinePeerCommandInput,
    cb: (err: any, data?: CreateStorageVirtualMachinePeerCommandOutput) => void
  ): void;
  createStorageVirtualMachinePeer(
    args: CreateStorageVirtualMachinePeerCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateStorageVirtualMachinePeerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVolumeCommand}
   */
  createVolume(
    args: CreateVolumeCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateVolumeCommandOutput>;
  createVolume(
    args: CreateVolumeCommandInput,
    cb: (err: any, data?: CreateVolumeCommandOutput) => void
  ): void;
  createVolume(
    args: CreateVolumeCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVolumeFromBackupCommand}
   */
  createVolumeFromBackup(
    args: CreateVolumeFromBackupCommandInput,
    options?: FSxRequestOptions
  ): Promise<CreateVolumeFromBackupCommandOutput>;
  createVolumeFromBackup(
    args: CreateVolumeFromBackupCommandInput,
    cb: (err: any, data?: CreateVolumeFromBackupCommandOutput) => void
  ): void;
  createVolumeFromBackup(
    args: CreateVolumeFromBackupCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: CreateVolumeFromBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBackupCommand}
   */
  deleteBackup(
    args: DeleteBackupCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteBackupCommandOutput>;
  deleteBackup(
    args: DeleteBackupCommandInput,
    cb: (err: any, data?: DeleteBackupCommandOutput) => void
  ): void;
  deleteBackup(
    args: DeleteBackupCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteBackupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClusterPeerCommand}
   */
  deleteClusterPeer(
    args: DeleteClusterPeerCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteClusterPeerCommandOutput>;
  deleteClusterPeer(
    args: DeleteClusterPeerCommandInput,
    cb: (err: any, data?: DeleteClusterPeerCommandOutput) => void
  ): void;
  deleteClusterPeer(
    args: DeleteClusterPeerCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteClusterPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataRepositoryAssociationCommand}
   */
  deleteDataRepositoryAssociation(
    args: DeleteDataRepositoryAssociationCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteDataRepositoryAssociationCommandOutput>;
  deleteDataRepositoryAssociation(
    args: DeleteDataRepositoryAssociationCommandInput,
    cb: (err: any, data?: DeleteDataRepositoryAssociationCommandOutput) => void
  ): void;
  deleteDataRepositoryAssociation(
    args: DeleteDataRepositoryAssociationCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteDataRepositoryAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFileCacheCommand}
   */
  deleteFileCache(
    args: DeleteFileCacheCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteFileCacheCommandOutput>;
  deleteFileCache(
    args: DeleteFileCacheCommandInput,
    cb: (err: any, data?: DeleteFileCacheCommandOutput) => void
  ): void;
  deleteFileCache(
    args: DeleteFileCacheCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteFileCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFileSystemCommand}
   */
  deleteFileSystem(
    args: DeleteFileSystemCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteFileSystemCommandOutput>;
  deleteFileSystem(
    args: DeleteFileSystemCommandInput,
    cb: (err: any, data?: DeleteFileSystemCommandOutput) => void
  ): void;
  deleteFileSystem(
    args: DeleteFileSystemCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteFileSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapmirrorPolicyCommand}
   */
  deleteSnapmirrorPolicy(
    args: DeleteSnapmirrorPolicyCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteSnapmirrorPolicyCommandOutput>;
  deleteSnapmirrorPolicy(
    args: DeleteSnapmirrorPolicyCommandInput,
    cb: (err: any, data?: DeleteSnapmirrorPolicyCommandOutput) => void
  ): void;
  deleteSnapmirrorPolicy(
    args: DeleteSnapmirrorPolicyCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteSnapmirrorPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapmirrorRelationshipCommand}
   */
  deleteSnapmirrorRelationship(
    args: DeleteSnapmirrorRelationshipCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteSnapmirrorRelationshipCommandOutput>;
  deleteSnapmirrorRelationship(
    args: DeleteSnapmirrorRelationshipCommandInput,
    cb: (err: any, data?: DeleteSnapmirrorRelationshipCommandOutput) => void
  ): void;
  deleteSnapmirrorRelationship(
    args: DeleteSnapmirrorRelationshipCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteSnapmirrorRelationshipCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapshotCommand}
   */
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteSnapshotCommandOutput>;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapshotPolicyCommand}
   */
  deleteSnapshotPolicy(
    args: DeleteSnapshotPolicyCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteSnapshotPolicyCommandOutput>;
  deleteSnapshotPolicy(
    args: DeleteSnapshotPolicyCommandInput,
    cb: (err: any, data?: DeleteSnapshotPolicyCommandOutput) => void
  ): void;
  deleteSnapshotPolicy(
    args: DeleteSnapshotPolicyCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteSnapshotPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStorageVirtualMachineCommand}
   */
  deleteStorageVirtualMachine(
    args: DeleteStorageVirtualMachineCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteStorageVirtualMachineCommandOutput>;
  deleteStorageVirtualMachine(
    args: DeleteStorageVirtualMachineCommandInput,
    cb: (err: any, data?: DeleteStorageVirtualMachineCommandOutput) => void
  ): void;
  deleteStorageVirtualMachine(
    args: DeleteStorageVirtualMachineCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteStorageVirtualMachineCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStorageVirtualMachinePeerCommand}
   */
  deleteStorageVirtualMachinePeer(
    args: DeleteStorageVirtualMachinePeerCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteStorageVirtualMachinePeerCommandOutput>;
  deleteStorageVirtualMachinePeer(
    args: DeleteStorageVirtualMachinePeerCommandInput,
    cb: (err: any, data?: DeleteStorageVirtualMachinePeerCommandOutput) => void
  ): void;
  deleteStorageVirtualMachinePeer(
    args: DeleteStorageVirtualMachinePeerCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteStorageVirtualMachinePeerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVolumeCommand}
   */
  deleteVolume(
    args: DeleteVolumeCommandInput,
    options?: FSxRequestOptions
  ): Promise<DeleteVolumeCommandOutput>;
  deleteVolume(
    args: DeleteVolumeCommandInput,
    cb: (err: any, data?: DeleteVolumeCommandOutput) => void
  ): void;
  deleteVolume(
    args: DeleteVolumeCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DeleteVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBackupsCommand}
   */
  describeBackups(): Promise<DescribeBackupsCommandOutput>;
  describeBackups(
    args: DescribeBackupsCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeBackupsCommandOutput>;
  describeBackups(
    args: DescribeBackupsCommandInput,
    cb: (err: any, data?: DescribeBackupsCommandOutput) => void
  ): void;
  describeBackups(
    args: DescribeBackupsCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeBackupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterPeersCommand}
   */
  describeClusterPeers(): Promise<DescribeClusterPeersCommandOutput>;
  describeClusterPeers(
    args: DescribeClusterPeersCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeClusterPeersCommandOutput>;
  describeClusterPeers(
    args: DescribeClusterPeersCommandInput,
    cb: (err: any, data?: DescribeClusterPeersCommandOutput) => void
  ): void;
  describeClusterPeers(
    args: DescribeClusterPeersCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeClusterPeersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDataRepositoryAssociationsCommand}
   */
  describeDataRepositoryAssociations(): Promise<DescribeDataRepositoryAssociationsCommandOutput>;
  describeDataRepositoryAssociations(
    args: DescribeDataRepositoryAssociationsCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeDataRepositoryAssociationsCommandOutput>;
  describeDataRepositoryAssociations(
    args: DescribeDataRepositoryAssociationsCommandInput,
    cb: (err: any, data?: DescribeDataRepositoryAssociationsCommandOutput) => void
  ): void;
  describeDataRepositoryAssociations(
    args: DescribeDataRepositoryAssociationsCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeDataRepositoryAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDataRepositoryTasksCommand}
   */
  describeDataRepositoryTasks(): Promise<DescribeDataRepositoryTasksCommandOutput>;
  describeDataRepositoryTasks(
    args: DescribeDataRepositoryTasksCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeDataRepositoryTasksCommandOutput>;
  describeDataRepositoryTasks(
    args: DescribeDataRepositoryTasksCommandInput,
    cb: (err: any, data?: DescribeDataRepositoryTasksCommandOutput) => void
  ): void;
  describeDataRepositoryTasks(
    args: DescribeDataRepositoryTasksCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeDataRepositoryTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFileCachesCommand}
   */
  describeFileCaches(): Promise<DescribeFileCachesCommandOutput>;
  describeFileCaches(
    args: DescribeFileCachesCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeFileCachesCommandOutput>;
  describeFileCaches(
    args: DescribeFileCachesCommandInput,
    cb: (err: any, data?: DescribeFileCachesCommandOutput) => void
  ): void;
  describeFileCaches(
    args: DescribeFileCachesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeFileCachesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFileSystemAliasesCommand}
   */
  describeFileSystemAliases(
    args: DescribeFileSystemAliasesCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeFileSystemAliasesCommandOutput>;
  describeFileSystemAliases(
    args: DescribeFileSystemAliasesCommandInput,
    cb: (err: any, data?: DescribeFileSystemAliasesCommandOutput) => void
  ): void;
  describeFileSystemAliases(
    args: DescribeFileSystemAliasesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeFileSystemAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFileSystemsCommand}
   */
  describeFileSystems(): Promise<DescribeFileSystemsCommandOutput>;
  describeFileSystems(
    args: DescribeFileSystemsCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeFileSystemsCommandOutput>;
  describeFileSystems(
    args: DescribeFileSystemsCommandInput,
    cb: (err: any, data?: DescribeFileSystemsCommandOutput) => void
  ): void;
  describeFileSystems(
    args: DescribeFileSystemsCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeFileSystemsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeS3AccessPointAttachmentsCommand}
   */
  describeS3AccessPointAttachments(): Promise<DescribeS3AccessPointAttachmentsCommandOutput>;
  describeS3AccessPointAttachments(
    args: DescribeS3AccessPointAttachmentsCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeS3AccessPointAttachmentsCommandOutput>;
  describeS3AccessPointAttachments(
    args: DescribeS3AccessPointAttachmentsCommandInput,
    cb: (err: any, data?: DescribeS3AccessPointAttachmentsCommandOutput) => void
  ): void;
  describeS3AccessPointAttachments(
    args: DescribeS3AccessPointAttachmentsCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeS3AccessPointAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSharedVpcConfigurationCommand}
   */
  describeSharedVpcConfiguration(): Promise<DescribeSharedVpcConfigurationCommandOutput>;
  describeSharedVpcConfiguration(
    args: DescribeSharedVpcConfigurationCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeSharedVpcConfigurationCommandOutput>;
  describeSharedVpcConfiguration(
    args: DescribeSharedVpcConfigurationCommandInput,
    cb: (err: any, data?: DescribeSharedVpcConfigurationCommandOutput) => void
  ): void;
  describeSharedVpcConfiguration(
    args: DescribeSharedVpcConfigurationCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeSharedVpcConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapmirrorPoliciesCommand}
   */
  describeSnapmirrorPolicies(): Promise<DescribeSnapmirrorPoliciesCommandOutput>;
  describeSnapmirrorPolicies(
    args: DescribeSnapmirrorPoliciesCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeSnapmirrorPoliciesCommandOutput>;
  describeSnapmirrorPolicies(
    args: DescribeSnapmirrorPoliciesCommandInput,
    cb: (err: any, data?: DescribeSnapmirrorPoliciesCommandOutput) => void
  ): void;
  describeSnapmirrorPolicies(
    args: DescribeSnapmirrorPoliciesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeSnapmirrorPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapmirrorRelationshipsCommand}
   */
  describeSnapmirrorRelationships(): Promise<DescribeSnapmirrorRelationshipsCommandOutput>;
  describeSnapmirrorRelationships(
    args: DescribeSnapmirrorRelationshipsCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeSnapmirrorRelationshipsCommandOutput>;
  describeSnapmirrorRelationships(
    args: DescribeSnapmirrorRelationshipsCommandInput,
    cb: (err: any, data?: DescribeSnapmirrorRelationshipsCommandOutput) => void
  ): void;
  describeSnapmirrorRelationships(
    args: DescribeSnapmirrorRelationshipsCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeSnapmirrorRelationshipsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotPoliciesCommand}
   */
  describeSnapshotPolicies(): Promise<DescribeSnapshotPoliciesCommandOutput>;
  describeSnapshotPolicies(
    args: DescribeSnapshotPoliciesCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeSnapshotPoliciesCommandOutput>;
  describeSnapshotPolicies(
    args: DescribeSnapshotPoliciesCommandInput,
    cb: (err: any, data?: DescribeSnapshotPoliciesCommandOutput) => void
  ): void;
  describeSnapshotPolicies(
    args: DescribeSnapshotPoliciesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeSnapshotPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotsCommand}
   */
  describeSnapshots(): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStorageVirtualMachinePeersCommand}
   */
  describeStorageVirtualMachinePeers(): Promise<DescribeStorageVirtualMachinePeersCommandOutput>;
  describeStorageVirtualMachinePeers(
    args: DescribeStorageVirtualMachinePeersCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeStorageVirtualMachinePeersCommandOutput>;
  describeStorageVirtualMachinePeers(
    args: DescribeStorageVirtualMachinePeersCommandInput,
    cb: (err: any, data?: DescribeStorageVirtualMachinePeersCommandOutput) => void
  ): void;
  describeStorageVirtualMachinePeers(
    args: DescribeStorageVirtualMachinePeersCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeStorageVirtualMachinePeersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStorageVirtualMachinesCommand}
   */
  describeStorageVirtualMachines(): Promise<DescribeStorageVirtualMachinesCommandOutput>;
  describeStorageVirtualMachines(
    args: DescribeStorageVirtualMachinesCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeStorageVirtualMachinesCommandOutput>;
  describeStorageVirtualMachines(
    args: DescribeStorageVirtualMachinesCommandInput,
    cb: (err: any, data?: DescribeStorageVirtualMachinesCommandOutput) => void
  ): void;
  describeStorageVirtualMachines(
    args: DescribeStorageVirtualMachinesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeStorageVirtualMachinesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVolumesCommand}
   */
  describeVolumes(): Promise<DescribeVolumesCommandOutput>;
  describeVolumes(
    args: DescribeVolumesCommandInput,
    options?: FSxRequestOptions
  ): Promise<DescribeVolumesCommandOutput>;
  describeVolumes(
    args: DescribeVolumesCommandInput,
    cb: (err: any, data?: DescribeVolumesCommandOutput) => void
  ): void;
  describeVolumes(
    args: DescribeVolumesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DescribeVolumesCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachAndDeleteS3AccessPointCommand}
   */
  detachAndDeleteS3AccessPoint(
    args: DetachAndDeleteS3AccessPointCommandInput,
    options?: FSxRequestOptions
  ): Promise<DetachAndDeleteS3AccessPointCommandOutput>;
  detachAndDeleteS3AccessPoint(
    args: DetachAndDeleteS3AccessPointCommandInput,
    cb: (err: any, data?: DetachAndDeleteS3AccessPointCommandOutput) => void
  ): void;
  detachAndDeleteS3AccessPoint(
    args: DetachAndDeleteS3AccessPointCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DetachAndDeleteS3AccessPointCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFileSystemAliasesCommand}
   */
  disassociateFileSystemAliases(
    args: DisassociateFileSystemAliasesCommandInput,
    options?: FSxRequestOptions
  ): Promise<DisassociateFileSystemAliasesCommandOutput>;
  disassociateFileSystemAliases(
    args: DisassociateFileSystemAliasesCommandInput,
    cb: (err: any, data?: DisassociateFileSystemAliasesCommandOutput) => void
  ): void;
  disassociateFileSystemAliases(
    args: DisassociateFileSystemAliasesCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: DisassociateFileSystemAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: FSxRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ReleaseFileSystemNfsV3LocksCommand}
   */
  releaseFileSystemNfsV3Locks(
    args: ReleaseFileSystemNfsV3LocksCommandInput,
    options?: FSxRequestOptions
  ): Promise<ReleaseFileSystemNfsV3LocksCommandOutput>;
  releaseFileSystemNfsV3Locks(
    args: ReleaseFileSystemNfsV3LocksCommandInput,
    cb: (err: any, data?: ReleaseFileSystemNfsV3LocksCommandOutput) => void
  ): void;
  releaseFileSystemNfsV3Locks(
    args: ReleaseFileSystemNfsV3LocksCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: ReleaseFileSystemNfsV3LocksCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreVolumeFromSnapshotCommand}
   */
  restoreVolumeFromSnapshot(
    args: RestoreVolumeFromSnapshotCommandInput,
    options?: FSxRequestOptions
  ): Promise<RestoreVolumeFromSnapshotCommandOutput>;
  restoreVolumeFromSnapshot(
    args: RestoreVolumeFromSnapshotCommandInput,
    cb: (err: any, data?: RestoreVolumeFromSnapshotCommandOutput) => void
  ): void;
  restoreVolumeFromSnapshot(
    args: RestoreVolumeFromSnapshotCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: RestoreVolumeFromSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMisconfiguredStateRecoveryCommand}
   */
  startMisconfiguredStateRecovery(
    args: StartMisconfiguredStateRecoveryCommandInput,
    options?: FSxRequestOptions
  ): Promise<StartMisconfiguredStateRecoveryCommandOutput>;
  startMisconfiguredStateRecovery(
    args: StartMisconfiguredStateRecoveryCommandInput,
    cb: (err: any, data?: StartMisconfiguredStateRecoveryCommandOutput) => void
  ): void;
  startMisconfiguredStateRecovery(
    args: StartMisconfiguredStateRecoveryCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: StartMisconfiguredStateRecoveryCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: FSxRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: FSxRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterPeerCommand}
   */
  updateClusterPeer(
    args: UpdateClusterPeerCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateClusterPeerCommandOutput>;
  updateClusterPeer(
    args: UpdateClusterPeerCommandInput,
    cb: (err: any, data?: UpdateClusterPeerCommandOutput) => void
  ): void;
  updateClusterPeer(
    args: UpdateClusterPeerCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateClusterPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDataRepositoryAssociationCommand}
   */
  updateDataRepositoryAssociation(
    args: UpdateDataRepositoryAssociationCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateDataRepositoryAssociationCommandOutput>;
  updateDataRepositoryAssociation(
    args: UpdateDataRepositoryAssociationCommandInput,
    cb: (err: any, data?: UpdateDataRepositoryAssociationCommandOutput) => void
  ): void;
  updateDataRepositoryAssociation(
    args: UpdateDataRepositoryAssociationCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateDataRepositoryAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFileCacheCommand}
   */
  updateFileCache(
    args: UpdateFileCacheCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateFileCacheCommandOutput>;
  updateFileCache(
    args: UpdateFileCacheCommandInput,
    cb: (err: any, data?: UpdateFileCacheCommandOutput) => void
  ): void;
  updateFileCache(
    args: UpdateFileCacheCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateFileCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFileSystemCommand}
   */
  updateFileSystem(
    args: UpdateFileSystemCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateFileSystemCommandOutput>;
  updateFileSystem(
    args: UpdateFileSystemCommandInput,
    cb: (err: any, data?: UpdateFileSystemCommandOutput) => void
  ): void;
  updateFileSystem(
    args: UpdateFileSystemCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateFileSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSharedVpcConfigurationCommand}
   */
  updateSharedVpcConfiguration(): Promise<UpdateSharedVpcConfigurationCommandOutput>;
  updateSharedVpcConfiguration(
    args: UpdateSharedVpcConfigurationCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateSharedVpcConfigurationCommandOutput>;
  updateSharedVpcConfiguration(
    args: UpdateSharedVpcConfigurationCommandInput,
    cb: (err: any, data?: UpdateSharedVpcConfigurationCommandOutput) => void
  ): void;
  updateSharedVpcConfiguration(
    args: UpdateSharedVpcConfigurationCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateSharedVpcConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSnapmirrorPolicyCommand}
   */
  updateSnapmirrorPolicy(
    args: UpdateSnapmirrorPolicyCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateSnapmirrorPolicyCommandOutput>;
  updateSnapmirrorPolicy(
    args: UpdateSnapmirrorPolicyCommandInput,
    cb: (err: any, data?: UpdateSnapmirrorPolicyCommandOutput) => void
  ): void;
  updateSnapmirrorPolicy(
    args: UpdateSnapmirrorPolicyCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateSnapmirrorPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSnapmirrorRelationshipCommand}
   */
  updateSnapmirrorRelationship(
    args: UpdateSnapmirrorRelationshipCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateSnapmirrorRelationshipCommandOutput>;
  updateSnapmirrorRelationship(
    args: UpdateSnapmirrorRelationshipCommandInput,
    cb: (err: any, data?: UpdateSnapmirrorRelationshipCommandOutput) => void
  ): void;
  updateSnapmirrorRelationship(
    args: UpdateSnapmirrorRelationshipCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateSnapmirrorRelationshipCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSnapshotCommand}
   */
  updateSnapshot(
    args: UpdateSnapshotCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateSnapshotCommandOutput>;
  updateSnapshot(
    args: UpdateSnapshotCommandInput,
    cb: (err: any, data?: UpdateSnapshotCommandOutput) => void
  ): void;
  updateSnapshot(
    args: UpdateSnapshotCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSnapshotPolicyCommand}
   */
  updateSnapshotPolicy(
    args: UpdateSnapshotPolicyCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateSnapshotPolicyCommandOutput>;
  updateSnapshotPolicy(
    args: UpdateSnapshotPolicyCommandInput,
    cb: (err: any, data?: UpdateSnapshotPolicyCommandOutput) => void
  ): void;
  updateSnapshotPolicy(
    args: UpdateSnapshotPolicyCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateSnapshotPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateStorageVirtualMachineCommand}
   */
  updateStorageVirtualMachine(
    args: UpdateStorageVirtualMachineCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateStorageVirtualMachineCommandOutput>;
  updateStorageVirtualMachine(
    args: UpdateStorageVirtualMachineCommandInput,
    cb: (err: any, data?: UpdateStorageVirtualMachineCommandOutput) => void
  ): void;
  updateStorageVirtualMachine(
    args: UpdateStorageVirtualMachineCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateStorageVirtualMachineCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateStorageVirtualMachinePeerCommand}
   */
  updateStorageVirtualMachinePeer(
    args: UpdateStorageVirtualMachinePeerCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateStorageVirtualMachinePeerCommandOutput>;
  updateStorageVirtualMachinePeer(
    args: UpdateStorageVirtualMachinePeerCommandInput,
    cb: (err: any, data?: UpdateStorageVirtualMachinePeerCommandOutput) => void
  ): void;
  updateStorageVirtualMachinePeer(
    args: UpdateStorageVirtualMachinePeerCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateStorageVirtualMachinePeerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateVolumeCommand}
   */
  updateVolume(
    args: UpdateVolumeCommandInput,
    options?: FSxRequestOptions
  ): Promise<UpdateVolumeCommandOutput>;
  updateVolume(
    args: UpdateVolumeCommandInput,
    cb: (err: any, data?: UpdateVolumeCommandOutput) => void
  ): void;
  updateVolume(
    args: UpdateVolumeCommandInput,
    options: FSxRequestOptions,
    cb: (err: any, data?: UpdateVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBackupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeBackupsCommandOutput}.
   */
  paginateDescribeBackups(
    args?: DescribeBackupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeBackupsCommandOutput>;

  /**
   * @see {@link DescribeClusterPeersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClusterPeersCommandOutput}.
   */
  paginateDescribeClusterPeers(
    args?: DescribeClusterPeersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClusterPeersCommandOutput, NonNullable<DescribeClusterPeersCommandOutput["ClusterPeers"]>[number]>;

  /**
   * @see {@link DescribeDataRepositoryAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeDataRepositoryAssociationsCommandOutput}.
   */
  paginateDescribeDataRepositoryAssociations(
    args?: DescribeDataRepositoryAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeDataRepositoryAssociationsCommandOutput>;

  /**
   * @see {@link DescribeDataRepositoryTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeDataRepositoryTasksCommandOutput}.
   */
  paginateDescribeDataRepositoryTasks(
    args?: DescribeDataRepositoryTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeDataRepositoryTasksCommandOutput>;

  /**
   * @see {@link DescribeFileCachesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFileCachesCommandOutput}.
   */
  paginateDescribeFileCaches(
    args?: DescribeFileCachesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeFileCachesCommandOutput>;

  /**
   * @see {@link DescribeFileSystemAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFileSystemAliasesCommandOutput}.
   */
  paginateDescribeFileSystemAliases(
    args: DescribeFileSystemAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeFileSystemAliasesCommandOutput>;

  /**
   * @see {@link DescribeFileSystemsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFileSystemsCommandOutput}.
   */
  paginateDescribeFileSystems(
    args?: DescribeFileSystemsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeFileSystemsCommandOutput>;

  /**
   * @see {@link DescribeS3AccessPointAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeS3AccessPointAttachmentsCommandOutput}.
   */
  paginateDescribeS3AccessPointAttachments(
    args?: DescribeS3AccessPointAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeS3AccessPointAttachmentsCommandOutput, NonNullable<DescribeS3AccessPointAttachmentsCommandOutput["S3AccessPointAttachments"]>[number]>;

  /**
   * @see {@link DescribeSnapmirrorPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSnapmirrorPoliciesCommandOutput}.
   */
  paginateDescribeSnapmirrorPolicies(
    args?: DescribeSnapmirrorPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSnapmirrorPoliciesCommandOutput, NonNullable<DescribeSnapmirrorPoliciesCommandOutput["SnapmirrorPolicies"]>[number]>;

  /**
   * @see {@link DescribeSnapmirrorRelationshipsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSnapmirrorRelationshipsCommandOutput}.
   */
  paginateDescribeSnapmirrorRelationships(
    args?: DescribeSnapmirrorRelationshipsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSnapmirrorRelationshipsCommandOutput, NonNullable<DescribeSnapmirrorRelationshipsCommandOutput["SnapmirrorRelationships"]>[number]>;

  /**
   * @see {@link DescribeSnapshotPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSnapshotPoliciesCommandOutput}.
   */
  paginateDescribeSnapshotPolicies(
    args?: DescribeSnapshotPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSnapshotPoliciesCommandOutput, NonNullable<DescribeSnapshotPoliciesCommandOutput["SnapshotPolicies"]>[number]>;

  /**
   * @see {@link DescribeSnapshotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSnapshotsCommandOutput}.
   */
  paginateDescribeSnapshots(
    args?: DescribeSnapshotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]>;

  /**
   * @see {@link DescribeStorageVirtualMachinePeersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStorageVirtualMachinePeersCommandOutput}.
   */
  paginateDescribeStorageVirtualMachinePeers(
    args?: DescribeStorageVirtualMachinePeersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStorageVirtualMachinePeersCommandOutput, NonNullable<DescribeStorageVirtualMachinePeersCommandOutput["StorageVirtualMachinePeers"]>[number]>;

  /**
   * @see {@link DescribeStorageVirtualMachinesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStorageVirtualMachinesCommandOutput}.
   */
  paginateDescribeStorageVirtualMachines(
    args?: DescribeStorageVirtualMachinesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStorageVirtualMachinesCommandOutput, NonNullable<DescribeStorageVirtualMachinesCommandOutput["StorageVirtualMachines"]>[number]>;

  /**
   * @see {@link DescribeVolumesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVolumesCommandOutput}.
   */
  paginateDescribeVolumes(
    args?: DescribeVolumesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVolumesCommandOutput, NonNullable<DescribeVolumesCommandOutput["Volumes"]>[number]>;

  /**
   * @see {@link ListTagsForResourceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTagsForResourceCommandOutput}.
   */
  paginateListTagsForResource(
    args: ListTagsForResourceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTagsForResourceCommandOutput>;
}

/**
 * Amazon FSx is a fully managed service that makes it easy for storage and application administrators to launch and use shared file
 * storage.
 *
 * @public
 */
export class FSx extends FSxClient implements FSx {}
createAggregatedClient(commands, FSx, { paginators });
