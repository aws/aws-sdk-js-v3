// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type ActivateGatewayCommandInput,
  type ActivateGatewayCommandOutput,
  ActivateGatewayCommand,
} from "./commands/ActivateGatewayCommand";
import { type AddCacheCommandInput, type AddCacheCommandOutput, AddCacheCommand } from "./commands/AddCacheCommand";
import {
  type AddTagsToResourceCommandInput,
  type AddTagsToResourceCommandOutput,
  AddTagsToResourceCommand,
} from "./commands/AddTagsToResourceCommand";
import {
  type AddUploadBufferCommandInput,
  type AddUploadBufferCommandOutput,
  AddUploadBufferCommand,
} from "./commands/AddUploadBufferCommand";
import {
  type AddWorkingStorageCommandInput,
  type AddWorkingStorageCommandOutput,
  AddWorkingStorageCommand,
} from "./commands/AddWorkingStorageCommand";
import {
  type AssignTapePoolCommandInput,
  type AssignTapePoolCommandOutput,
  AssignTapePoolCommand,
} from "./commands/AssignTapePoolCommand";
import {
  type AssociateFileSystemCommandInput,
  type AssociateFileSystemCommandOutput,
  AssociateFileSystemCommand,
} from "./commands/AssociateFileSystemCommand";
import {
  type AttachVolumeCommandInput,
  type AttachVolumeCommandOutput,
  AttachVolumeCommand,
} from "./commands/AttachVolumeCommand";
import {
  type CancelArchivalCommandInput,
  type CancelArchivalCommandOutput,
  CancelArchivalCommand,
} from "./commands/CancelArchivalCommand";
import {
  type CancelCacheReportCommandInput,
  type CancelCacheReportCommandOutput,
  CancelCacheReportCommand,
} from "./commands/CancelCacheReportCommand";
import {
  type CancelRetrievalCommandInput,
  type CancelRetrievalCommandOutput,
  CancelRetrievalCommand,
} from "./commands/CancelRetrievalCommand";
import {
  type CreateCachediSCSIVolumeCommandInput,
  type CreateCachediSCSIVolumeCommandOutput,
  CreateCachediSCSIVolumeCommand,
} from "./commands/CreateCachediSCSIVolumeCommand";
import {
  type CreateNFSFileShareCommandInput,
  type CreateNFSFileShareCommandOutput,
  CreateNFSFileShareCommand,
} from "./commands/CreateNFSFileShareCommand";
import {
  type CreateSMBFileShareCommandInput,
  type CreateSMBFileShareCommandOutput,
  CreateSMBFileShareCommand,
} from "./commands/CreateSMBFileShareCommand";
import {
  type CreateSnapshotCommandInput,
  type CreateSnapshotCommandOutput,
  CreateSnapshotCommand,
} from "./commands/CreateSnapshotCommand";
import {
  type CreateSnapshotFromVolumeRecoveryPointCommandInput,
  type CreateSnapshotFromVolumeRecoveryPointCommandOutput,
  CreateSnapshotFromVolumeRecoveryPointCommand,
} from "./commands/CreateSnapshotFromVolumeRecoveryPointCommand";
import {
  type CreateStorediSCSIVolumeCommandInput,
  type CreateStorediSCSIVolumeCommandOutput,
  CreateStorediSCSIVolumeCommand,
} from "./commands/CreateStorediSCSIVolumeCommand";
import {
  type CreateTapePoolCommandInput,
  type CreateTapePoolCommandOutput,
  CreateTapePoolCommand,
} from "./commands/CreateTapePoolCommand";
import {
  type CreateTapesCommandInput,
  type CreateTapesCommandOutput,
  CreateTapesCommand,
} from "./commands/CreateTapesCommand";
import {
  type CreateTapeWithBarcodeCommandInput,
  type CreateTapeWithBarcodeCommandOutput,
  CreateTapeWithBarcodeCommand,
} from "./commands/CreateTapeWithBarcodeCommand";
import {
  type DeleteAutomaticTapeCreationPolicyCommandInput,
  type DeleteAutomaticTapeCreationPolicyCommandOutput,
  DeleteAutomaticTapeCreationPolicyCommand,
} from "./commands/DeleteAutomaticTapeCreationPolicyCommand";
import {
  type DeleteBandwidthRateLimitCommandInput,
  type DeleteBandwidthRateLimitCommandOutput,
  DeleteBandwidthRateLimitCommand,
} from "./commands/DeleteBandwidthRateLimitCommand";
import {
  type DeleteCacheReportCommandInput,
  type DeleteCacheReportCommandOutput,
  DeleteCacheReportCommand,
} from "./commands/DeleteCacheReportCommand";
import {
  type DeleteChapCredentialsCommandInput,
  type DeleteChapCredentialsCommandOutput,
  DeleteChapCredentialsCommand,
} from "./commands/DeleteChapCredentialsCommand";
import {
  type DeleteFileShareCommandInput,
  type DeleteFileShareCommandOutput,
  DeleteFileShareCommand,
} from "./commands/DeleteFileShareCommand";
import {
  type DeleteGatewayCommandInput,
  type DeleteGatewayCommandOutput,
  DeleteGatewayCommand,
} from "./commands/DeleteGatewayCommand";
import {
  type DeleteSnapshotScheduleCommandInput,
  type DeleteSnapshotScheduleCommandOutput,
  DeleteSnapshotScheduleCommand,
} from "./commands/DeleteSnapshotScheduleCommand";
import {
  type DeleteTapeArchiveCommandInput,
  type DeleteTapeArchiveCommandOutput,
  DeleteTapeArchiveCommand,
} from "./commands/DeleteTapeArchiveCommand";
import {
  type DeleteTapeCommandInput,
  type DeleteTapeCommandOutput,
  DeleteTapeCommand,
} from "./commands/DeleteTapeCommand";
import {
  type DeleteTapePoolCommandInput,
  type DeleteTapePoolCommandOutput,
  DeleteTapePoolCommand,
} from "./commands/DeleteTapePoolCommand";
import {
  type DeleteVolumeCommandInput,
  type DeleteVolumeCommandOutput,
  DeleteVolumeCommand,
} from "./commands/DeleteVolumeCommand";
import {
  type DescribeAvailabilityMonitorTestCommandInput,
  type DescribeAvailabilityMonitorTestCommandOutput,
  DescribeAvailabilityMonitorTestCommand,
} from "./commands/DescribeAvailabilityMonitorTestCommand";
import {
  type DescribeBandwidthRateLimitCommandInput,
  type DescribeBandwidthRateLimitCommandOutput,
  DescribeBandwidthRateLimitCommand,
} from "./commands/DescribeBandwidthRateLimitCommand";
import {
  type DescribeBandwidthRateLimitScheduleCommandInput,
  type DescribeBandwidthRateLimitScheduleCommandOutput,
  DescribeBandwidthRateLimitScheduleCommand,
} from "./commands/DescribeBandwidthRateLimitScheduleCommand";
import {
  type DescribeCacheCommandInput,
  type DescribeCacheCommandOutput,
  DescribeCacheCommand,
} from "./commands/DescribeCacheCommand";
import {
  type DescribeCachediSCSIVolumesCommandInput,
  type DescribeCachediSCSIVolumesCommandOutput,
  DescribeCachediSCSIVolumesCommand,
} from "./commands/DescribeCachediSCSIVolumesCommand";
import {
  type DescribeCacheReportCommandInput,
  type DescribeCacheReportCommandOutput,
  DescribeCacheReportCommand,
} from "./commands/DescribeCacheReportCommand";
import {
  type DescribeChapCredentialsCommandInput,
  type DescribeChapCredentialsCommandOutput,
  DescribeChapCredentialsCommand,
} from "./commands/DescribeChapCredentialsCommand";
import {
  type DescribeFileSystemAssociationsCommandInput,
  type DescribeFileSystemAssociationsCommandOutput,
  DescribeFileSystemAssociationsCommand,
} from "./commands/DescribeFileSystemAssociationsCommand";
import {
  type DescribeGatewayInformationCommandInput,
  type DescribeGatewayInformationCommandOutput,
  DescribeGatewayInformationCommand,
} from "./commands/DescribeGatewayInformationCommand";
import {
  type DescribeMaintenanceStartTimeCommandInput,
  type DescribeMaintenanceStartTimeCommandOutput,
  DescribeMaintenanceStartTimeCommand,
} from "./commands/DescribeMaintenanceStartTimeCommand";
import {
  type DescribeNFSFileSharesCommandInput,
  type DescribeNFSFileSharesCommandOutput,
  DescribeNFSFileSharesCommand,
} from "./commands/DescribeNFSFileSharesCommand";
import {
  type DescribeSMBFileSharesCommandInput,
  type DescribeSMBFileSharesCommandOutput,
  DescribeSMBFileSharesCommand,
} from "./commands/DescribeSMBFileSharesCommand";
import {
  type DescribeSMBSettingsCommandInput,
  type DescribeSMBSettingsCommandOutput,
  DescribeSMBSettingsCommand,
} from "./commands/DescribeSMBSettingsCommand";
import {
  type DescribeSnapshotScheduleCommandInput,
  type DescribeSnapshotScheduleCommandOutput,
  DescribeSnapshotScheduleCommand,
} from "./commands/DescribeSnapshotScheduleCommand";
import {
  type DescribeStorediSCSIVolumesCommandInput,
  type DescribeStorediSCSIVolumesCommandOutput,
  DescribeStorediSCSIVolumesCommand,
} from "./commands/DescribeStorediSCSIVolumesCommand";
import {
  type DescribeTapeArchivesCommandInput,
  type DescribeTapeArchivesCommandOutput,
  DescribeTapeArchivesCommand,
} from "./commands/DescribeTapeArchivesCommand";
import {
  type DescribeTapeRecoveryPointsCommandInput,
  type DescribeTapeRecoveryPointsCommandOutput,
  DescribeTapeRecoveryPointsCommand,
} from "./commands/DescribeTapeRecoveryPointsCommand";
import {
  type DescribeTapesCommandInput,
  type DescribeTapesCommandOutput,
  DescribeTapesCommand,
} from "./commands/DescribeTapesCommand";
import {
  type DescribeUploadBufferCommandInput,
  type DescribeUploadBufferCommandOutput,
  DescribeUploadBufferCommand,
} from "./commands/DescribeUploadBufferCommand";
import {
  type DescribeVTLDevicesCommandInput,
  type DescribeVTLDevicesCommandOutput,
  DescribeVTLDevicesCommand,
} from "./commands/DescribeVTLDevicesCommand";
import {
  type DescribeWorkingStorageCommandInput,
  type DescribeWorkingStorageCommandOutput,
  DescribeWorkingStorageCommand,
} from "./commands/DescribeWorkingStorageCommand";
import {
  type DetachVolumeCommandInput,
  type DetachVolumeCommandOutput,
  DetachVolumeCommand,
} from "./commands/DetachVolumeCommand";
import {
  type DisableGatewayCommandInput,
  type DisableGatewayCommandOutput,
  DisableGatewayCommand,
} from "./commands/DisableGatewayCommand";
import {
  type DisassociateFileSystemCommandInput,
  type DisassociateFileSystemCommandOutput,
  DisassociateFileSystemCommand,
} from "./commands/DisassociateFileSystemCommand";
import {
  type EvictFilesFailingUploadCommandInput,
  type EvictFilesFailingUploadCommandOutput,
  EvictFilesFailingUploadCommand,
} from "./commands/EvictFilesFailingUploadCommand";
import {
  type JoinDomainCommandInput,
  type JoinDomainCommandOutput,
  JoinDomainCommand,
} from "./commands/JoinDomainCommand";
import {
  type ListAutomaticTapeCreationPoliciesCommandInput,
  type ListAutomaticTapeCreationPoliciesCommandOutput,
  ListAutomaticTapeCreationPoliciesCommand,
} from "./commands/ListAutomaticTapeCreationPoliciesCommand";
import {
  type ListCacheReportsCommandInput,
  type ListCacheReportsCommandOutput,
  ListCacheReportsCommand,
} from "./commands/ListCacheReportsCommand";
import {
  type ListFileSharesCommandInput,
  type ListFileSharesCommandOutput,
  ListFileSharesCommand,
} from "./commands/ListFileSharesCommand";
import {
  type ListFileSystemAssociationsCommandInput,
  type ListFileSystemAssociationsCommandOutput,
  ListFileSystemAssociationsCommand,
} from "./commands/ListFileSystemAssociationsCommand";
import {
  type ListGatewaysCommandInput,
  type ListGatewaysCommandOutput,
  ListGatewaysCommand,
} from "./commands/ListGatewaysCommand";
import {
  type ListLocalDisksCommandInput,
  type ListLocalDisksCommandOutput,
  ListLocalDisksCommand,
} from "./commands/ListLocalDisksCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTapePoolsCommandInput,
  type ListTapePoolsCommandOutput,
  ListTapePoolsCommand,
} from "./commands/ListTapePoolsCommand";
import { type ListTapesCommandInput, type ListTapesCommandOutput, ListTapesCommand } from "./commands/ListTapesCommand";
import {
  type ListVolumeInitiatorsCommandInput,
  type ListVolumeInitiatorsCommandOutput,
  ListVolumeInitiatorsCommand,
} from "./commands/ListVolumeInitiatorsCommand";
import {
  type ListVolumeRecoveryPointsCommandInput,
  type ListVolumeRecoveryPointsCommandOutput,
  ListVolumeRecoveryPointsCommand,
} from "./commands/ListVolumeRecoveryPointsCommand";
import {
  type ListVolumesCommandInput,
  type ListVolumesCommandOutput,
  ListVolumesCommand,
} from "./commands/ListVolumesCommand";
import {
  type NotifyWhenUploadedCommandInput,
  type NotifyWhenUploadedCommandOutput,
  NotifyWhenUploadedCommand,
} from "./commands/NotifyWhenUploadedCommand";
import {
  type RefreshCacheCommandInput,
  type RefreshCacheCommandOutput,
  RefreshCacheCommand,
} from "./commands/RefreshCacheCommand";
import {
  type RemoveTagsFromResourceCommandInput,
  type RemoveTagsFromResourceCommandOutput,
  RemoveTagsFromResourceCommand,
} from "./commands/RemoveTagsFromResourceCommand";
import {
  type ResetCacheCommandInput,
  type ResetCacheCommandOutput,
  ResetCacheCommand,
} from "./commands/ResetCacheCommand";
import {
  type RetrieveTapeArchiveCommandInput,
  type RetrieveTapeArchiveCommandOutput,
  RetrieveTapeArchiveCommand,
} from "./commands/RetrieveTapeArchiveCommand";
import {
  type RetrieveTapeRecoveryPointCommandInput,
  type RetrieveTapeRecoveryPointCommandOutput,
  RetrieveTapeRecoveryPointCommand,
} from "./commands/RetrieveTapeRecoveryPointCommand";
import {
  type SetLocalConsolePasswordCommandInput,
  type SetLocalConsolePasswordCommandOutput,
  SetLocalConsolePasswordCommand,
} from "./commands/SetLocalConsolePasswordCommand";
import {
  type SetSMBGuestPasswordCommandInput,
  type SetSMBGuestPasswordCommandOutput,
  SetSMBGuestPasswordCommand,
} from "./commands/SetSMBGuestPasswordCommand";
import {
  type ShutdownGatewayCommandInput,
  type ShutdownGatewayCommandOutput,
  ShutdownGatewayCommand,
} from "./commands/ShutdownGatewayCommand";
import {
  type StartAvailabilityMonitorTestCommandInput,
  type StartAvailabilityMonitorTestCommandOutput,
  StartAvailabilityMonitorTestCommand,
} from "./commands/StartAvailabilityMonitorTestCommand";
import {
  type StartCacheReportCommandInput,
  type StartCacheReportCommandOutput,
  StartCacheReportCommand,
} from "./commands/StartCacheReportCommand";
import {
  type StartGatewayCommandInput,
  type StartGatewayCommandOutput,
  StartGatewayCommand,
} from "./commands/StartGatewayCommand";
import {
  type UpdateAutomaticTapeCreationPolicyCommandInput,
  type UpdateAutomaticTapeCreationPolicyCommandOutput,
  UpdateAutomaticTapeCreationPolicyCommand,
} from "./commands/UpdateAutomaticTapeCreationPolicyCommand";
import {
  type UpdateBandwidthRateLimitCommandInput,
  type UpdateBandwidthRateLimitCommandOutput,
  UpdateBandwidthRateLimitCommand,
} from "./commands/UpdateBandwidthRateLimitCommand";
import {
  type UpdateBandwidthRateLimitScheduleCommandInput,
  type UpdateBandwidthRateLimitScheduleCommandOutput,
  UpdateBandwidthRateLimitScheduleCommand,
} from "./commands/UpdateBandwidthRateLimitScheduleCommand";
import {
  type UpdateChapCredentialsCommandInput,
  type UpdateChapCredentialsCommandOutput,
  UpdateChapCredentialsCommand,
} from "./commands/UpdateChapCredentialsCommand";
import {
  type UpdateFileSystemAssociationCommandInput,
  type UpdateFileSystemAssociationCommandOutput,
  UpdateFileSystemAssociationCommand,
} from "./commands/UpdateFileSystemAssociationCommand";
import {
  type UpdateGatewayInformationCommandInput,
  type UpdateGatewayInformationCommandOutput,
  UpdateGatewayInformationCommand,
} from "./commands/UpdateGatewayInformationCommand";
import {
  type UpdateGatewaySoftwareNowCommandInput,
  type UpdateGatewaySoftwareNowCommandOutput,
  UpdateGatewaySoftwareNowCommand,
} from "./commands/UpdateGatewaySoftwareNowCommand";
import {
  type UpdateMaintenanceStartTimeCommandInput,
  type UpdateMaintenanceStartTimeCommandOutput,
  UpdateMaintenanceStartTimeCommand,
} from "./commands/UpdateMaintenanceStartTimeCommand";
import {
  type UpdateNFSFileShareCommandInput,
  type UpdateNFSFileShareCommandOutput,
  UpdateNFSFileShareCommand,
} from "./commands/UpdateNFSFileShareCommand";
import {
  type UpdateSMBFileShareCommandInput,
  type UpdateSMBFileShareCommandOutput,
  UpdateSMBFileShareCommand,
} from "./commands/UpdateSMBFileShareCommand";
import {
  type UpdateSMBFileShareVisibilityCommandInput,
  type UpdateSMBFileShareVisibilityCommandOutput,
  UpdateSMBFileShareVisibilityCommand,
} from "./commands/UpdateSMBFileShareVisibilityCommand";
import {
  type UpdateSMBLdapsSettingsCommandInput,
  type UpdateSMBLdapsSettingsCommandOutput,
  UpdateSMBLdapsSettingsCommand,
} from "./commands/UpdateSMBLdapsSettingsCommand";
import {
  type UpdateSMBLocalGroupsCommandInput,
  type UpdateSMBLocalGroupsCommandOutput,
  UpdateSMBLocalGroupsCommand,
} from "./commands/UpdateSMBLocalGroupsCommand";
import {
  type UpdateSMBSecurityStrategyCommandInput,
  type UpdateSMBSecurityStrategyCommandOutput,
  UpdateSMBSecurityStrategyCommand,
} from "./commands/UpdateSMBSecurityStrategyCommand";
import {
  type UpdateSnapshotScheduleCommandInput,
  type UpdateSnapshotScheduleCommandOutput,
  UpdateSnapshotScheduleCommand,
} from "./commands/UpdateSnapshotScheduleCommand";
import {
  type UpdateVTLDeviceTypeCommandInput,
  type UpdateVTLDeviceTypeCommandOutput,
  UpdateVTLDeviceTypeCommand,
} from "./commands/UpdateVTLDeviceTypeCommand";
import { paginateDescribeTapeArchives } from "./pagination/DescribeTapeArchivesPaginator";
import { paginateDescribeTapeRecoveryPoints } from "./pagination/DescribeTapeRecoveryPointsPaginator";
import { paginateDescribeTapes } from "./pagination/DescribeTapesPaginator";
import { paginateDescribeVTLDevices } from "./pagination/DescribeVTLDevicesPaginator";
import { paginateListCacheReports } from "./pagination/ListCacheReportsPaginator";
import { paginateListFileShares } from "./pagination/ListFileSharesPaginator";
import { paginateListFileSystemAssociations } from "./pagination/ListFileSystemAssociationsPaginator";
import { paginateListGateways } from "./pagination/ListGatewaysPaginator";
import { paginateListTagsForResource } from "./pagination/ListTagsForResourcePaginator";
import { paginateListTapePools } from "./pagination/ListTapePoolsPaginator";
import { paginateListTapes } from "./pagination/ListTapesPaginator";
import { paginateListVolumes } from "./pagination/ListVolumesPaginator";
import { StorageGatewayClient } from "./StorageGatewayClient";

const commands = {
  ActivateGatewayCommand,
  AddCacheCommand,
  AddTagsToResourceCommand,
  AddUploadBufferCommand,
  AddWorkingStorageCommand,
  AssignTapePoolCommand,
  AssociateFileSystemCommand,
  AttachVolumeCommand,
  CancelArchivalCommand,
  CancelCacheReportCommand,
  CancelRetrievalCommand,
  CreateCachediSCSIVolumeCommand,
  CreateNFSFileShareCommand,
  CreateSMBFileShareCommand,
  CreateSnapshotCommand,
  CreateSnapshotFromVolumeRecoveryPointCommand,
  CreateStorediSCSIVolumeCommand,
  CreateTapePoolCommand,
  CreateTapesCommand,
  CreateTapeWithBarcodeCommand,
  DeleteAutomaticTapeCreationPolicyCommand,
  DeleteBandwidthRateLimitCommand,
  DeleteCacheReportCommand,
  DeleteChapCredentialsCommand,
  DeleteFileShareCommand,
  DeleteGatewayCommand,
  DeleteSnapshotScheduleCommand,
  DeleteTapeCommand,
  DeleteTapeArchiveCommand,
  DeleteTapePoolCommand,
  DeleteVolumeCommand,
  DescribeAvailabilityMonitorTestCommand,
  DescribeBandwidthRateLimitCommand,
  DescribeBandwidthRateLimitScheduleCommand,
  DescribeCacheCommand,
  DescribeCachediSCSIVolumesCommand,
  DescribeCacheReportCommand,
  DescribeChapCredentialsCommand,
  DescribeFileSystemAssociationsCommand,
  DescribeGatewayInformationCommand,
  DescribeMaintenanceStartTimeCommand,
  DescribeNFSFileSharesCommand,
  DescribeSMBFileSharesCommand,
  DescribeSMBSettingsCommand,
  DescribeSnapshotScheduleCommand,
  DescribeStorediSCSIVolumesCommand,
  DescribeTapeArchivesCommand,
  DescribeTapeRecoveryPointsCommand,
  DescribeTapesCommand,
  DescribeUploadBufferCommand,
  DescribeVTLDevicesCommand,
  DescribeWorkingStorageCommand,
  DetachVolumeCommand,
  DisableGatewayCommand,
  DisassociateFileSystemCommand,
  EvictFilesFailingUploadCommand,
  JoinDomainCommand,
  ListAutomaticTapeCreationPoliciesCommand,
  ListCacheReportsCommand,
  ListFileSharesCommand,
  ListFileSystemAssociationsCommand,
  ListGatewaysCommand,
  ListLocalDisksCommand,
  ListTagsForResourceCommand,
  ListTapePoolsCommand,
  ListTapesCommand,
  ListVolumeInitiatorsCommand,
  ListVolumeRecoveryPointsCommand,
  ListVolumesCommand,
  NotifyWhenUploadedCommand,
  RefreshCacheCommand,
  RemoveTagsFromResourceCommand,
  ResetCacheCommand,
  RetrieveTapeArchiveCommand,
  RetrieveTapeRecoveryPointCommand,
  SetLocalConsolePasswordCommand,
  SetSMBGuestPasswordCommand,
  ShutdownGatewayCommand,
  StartAvailabilityMonitorTestCommand,
  StartCacheReportCommand,
  StartGatewayCommand,
  UpdateAutomaticTapeCreationPolicyCommand,
  UpdateBandwidthRateLimitCommand,
  UpdateBandwidthRateLimitScheduleCommand,
  UpdateChapCredentialsCommand,
  UpdateFileSystemAssociationCommand,
  UpdateGatewayInformationCommand,
  UpdateGatewaySoftwareNowCommand,
  UpdateMaintenanceStartTimeCommand,
  UpdateNFSFileShareCommand,
  UpdateSMBFileShareCommand,
  UpdateSMBFileShareVisibilityCommand,
  UpdateSMBLdapsSettingsCommand,
  UpdateSMBLocalGroupsCommand,
  UpdateSMBSecurityStrategyCommand,
  UpdateSnapshotScheduleCommand,
  UpdateVTLDeviceTypeCommand,
};
const paginators = {
  paginateDescribeTapeArchives,
  paginateDescribeTapeRecoveryPoints,
  paginateDescribeTapes,
  paginateDescribeVTLDevices,
  paginateListCacheReports,
  paginateListFileShares,
  paginateListFileSystemAssociations,
  paginateListGateways,
  paginateListTagsForResource,
  paginateListTapePools,
  paginateListTapes,
  paginateListVolumes,
};

/**
 * @public
 */
export interface StorageGatewayRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface StorageGateway {
  /**
   * @see {@link ActivateGatewayCommand}
   */
  activateGateway(
    args: ActivateGatewayCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ActivateGatewayCommandOutput>;
  activateGateway(
    args: ActivateGatewayCommandInput,
    cb: (err: any, data?: ActivateGatewayCommandOutput) => void
  ): void;
  activateGateway(
    args: ActivateGatewayCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ActivateGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link AddCacheCommand}
   */
  addCache(
    args: AddCacheCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<AddCacheCommandOutput>;
  addCache(
    args: AddCacheCommandInput,
    cb: (err: any, data?: AddCacheCommandOutput) => void
  ): void;
  addCache(
    args: AddCacheCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: AddCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link AddTagsToResourceCommand}
   */
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<AddTagsToResourceCommandOutput>;
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    cb: (err: any, data?: AddTagsToResourceCommandOutput) => void
  ): void;
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: AddTagsToResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link AddUploadBufferCommand}
   */
  addUploadBuffer(
    args: AddUploadBufferCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<AddUploadBufferCommandOutput>;
  addUploadBuffer(
    args: AddUploadBufferCommandInput,
    cb: (err: any, data?: AddUploadBufferCommandOutput) => void
  ): void;
  addUploadBuffer(
    args: AddUploadBufferCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: AddUploadBufferCommandOutput) => void
  ): void;

  /**
   * @see {@link AddWorkingStorageCommand}
   */
  addWorkingStorage(
    args: AddWorkingStorageCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<AddWorkingStorageCommandOutput>;
  addWorkingStorage(
    args: AddWorkingStorageCommandInput,
    cb: (err: any, data?: AddWorkingStorageCommandOutput) => void
  ): void;
  addWorkingStorage(
    args: AddWorkingStorageCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: AddWorkingStorageCommandOutput) => void
  ): void;

  /**
   * @see {@link AssignTapePoolCommand}
   */
  assignTapePool(
    args: AssignTapePoolCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<AssignTapePoolCommandOutput>;
  assignTapePool(
    args: AssignTapePoolCommandInput,
    cb: (err: any, data?: AssignTapePoolCommandOutput) => void
  ): void;
  assignTapePool(
    args: AssignTapePoolCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: AssignTapePoolCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateFileSystemCommand}
   */
  associateFileSystem(
    args: AssociateFileSystemCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<AssociateFileSystemCommandOutput>;
  associateFileSystem(
    args: AssociateFileSystemCommandInput,
    cb: (err: any, data?: AssociateFileSystemCommandOutput) => void
  ): void;
  associateFileSystem(
    args: AssociateFileSystemCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: AssociateFileSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachVolumeCommand}
   */
  attachVolume(
    args: AttachVolumeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<AttachVolumeCommandOutput>;
  attachVolume(
    args: AttachVolumeCommandInput,
    cb: (err: any, data?: AttachVolumeCommandOutput) => void
  ): void;
  attachVolume(
    args: AttachVolumeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: AttachVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelArchivalCommand}
   */
  cancelArchival(
    args: CancelArchivalCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CancelArchivalCommandOutput>;
  cancelArchival(
    args: CancelArchivalCommandInput,
    cb: (err: any, data?: CancelArchivalCommandOutput) => void
  ): void;
  cancelArchival(
    args: CancelArchivalCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CancelArchivalCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelCacheReportCommand}
   */
  cancelCacheReport(
    args: CancelCacheReportCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CancelCacheReportCommandOutput>;
  cancelCacheReport(
    args: CancelCacheReportCommandInput,
    cb: (err: any, data?: CancelCacheReportCommandOutput) => void
  ): void;
  cancelCacheReport(
    args: CancelCacheReportCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CancelCacheReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelRetrievalCommand}
   */
  cancelRetrieval(
    args: CancelRetrievalCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CancelRetrievalCommandOutput>;
  cancelRetrieval(
    args: CancelRetrievalCommandInput,
    cb: (err: any, data?: CancelRetrievalCommandOutput) => void
  ): void;
  cancelRetrieval(
    args: CancelRetrievalCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CancelRetrievalCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCachediSCSIVolumeCommand}
   */
  createCachediSCSIVolume(
    args: CreateCachediSCSIVolumeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateCachediSCSIVolumeCommandOutput>;
  createCachediSCSIVolume(
    args: CreateCachediSCSIVolumeCommandInput,
    cb: (err: any, data?: CreateCachediSCSIVolumeCommandOutput) => void
  ): void;
  createCachediSCSIVolume(
    args: CreateCachediSCSIVolumeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateCachediSCSIVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNFSFileShareCommand}
   */
  createNFSFileShare(
    args: CreateNFSFileShareCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateNFSFileShareCommandOutput>;
  createNFSFileShare(
    args: CreateNFSFileShareCommandInput,
    cb: (err: any, data?: CreateNFSFileShareCommandOutput) => void
  ): void;
  createNFSFileShare(
    args: CreateNFSFileShareCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateNFSFileShareCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSMBFileShareCommand}
   */
  createSMBFileShare(
    args: CreateSMBFileShareCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateSMBFileShareCommandOutput>;
  createSMBFileShare(
    args: CreateSMBFileShareCommandInput,
    cb: (err: any, data?: CreateSMBFileShareCommandOutput) => void
  ): void;
  createSMBFileShare(
    args: CreateSMBFileShareCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateSMBFileShareCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotCommand}
   */
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateSnapshotCommandOutput>;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotFromVolumeRecoveryPointCommand}
   */
  createSnapshotFromVolumeRecoveryPoint(
    args: CreateSnapshotFromVolumeRecoveryPointCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateSnapshotFromVolumeRecoveryPointCommandOutput>;
  createSnapshotFromVolumeRecoveryPoint(
    args: CreateSnapshotFromVolumeRecoveryPointCommandInput,
    cb: (err: any, data?: CreateSnapshotFromVolumeRecoveryPointCommandOutput) => void
  ): void;
  createSnapshotFromVolumeRecoveryPoint(
    args: CreateSnapshotFromVolumeRecoveryPointCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateSnapshotFromVolumeRecoveryPointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStorediSCSIVolumeCommand}
   */
  createStorediSCSIVolume(
    args: CreateStorediSCSIVolumeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateStorediSCSIVolumeCommandOutput>;
  createStorediSCSIVolume(
    args: CreateStorediSCSIVolumeCommandInput,
    cb: (err: any, data?: CreateStorediSCSIVolumeCommandOutput) => void
  ): void;
  createStorediSCSIVolume(
    args: CreateStorediSCSIVolumeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateStorediSCSIVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTapePoolCommand}
   */
  createTapePool(
    args: CreateTapePoolCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateTapePoolCommandOutput>;
  createTapePool(
    args: CreateTapePoolCommandInput,
    cb: (err: any, data?: CreateTapePoolCommandOutput) => void
  ): void;
  createTapePool(
    args: CreateTapePoolCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateTapePoolCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTapesCommand}
   */
  createTapes(
    args: CreateTapesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateTapesCommandOutput>;
  createTapes(
    args: CreateTapesCommandInput,
    cb: (err: any, data?: CreateTapesCommandOutput) => void
  ): void;
  createTapes(
    args: CreateTapesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateTapesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTapeWithBarcodeCommand}
   */
  createTapeWithBarcode(
    args: CreateTapeWithBarcodeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<CreateTapeWithBarcodeCommandOutput>;
  createTapeWithBarcode(
    args: CreateTapeWithBarcodeCommandInput,
    cb: (err: any, data?: CreateTapeWithBarcodeCommandOutput) => void
  ): void;
  createTapeWithBarcode(
    args: CreateTapeWithBarcodeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: CreateTapeWithBarcodeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAutomaticTapeCreationPolicyCommand}
   */
  deleteAutomaticTapeCreationPolicy(
    args: DeleteAutomaticTapeCreationPolicyCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteAutomaticTapeCreationPolicyCommandOutput>;
  deleteAutomaticTapeCreationPolicy(
    args: DeleteAutomaticTapeCreationPolicyCommandInput,
    cb: (err: any, data?: DeleteAutomaticTapeCreationPolicyCommandOutput) => void
  ): void;
  deleteAutomaticTapeCreationPolicy(
    args: DeleteAutomaticTapeCreationPolicyCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteAutomaticTapeCreationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBandwidthRateLimitCommand}
   */
  deleteBandwidthRateLimit(
    args: DeleteBandwidthRateLimitCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteBandwidthRateLimitCommandOutput>;
  deleteBandwidthRateLimit(
    args: DeleteBandwidthRateLimitCommandInput,
    cb: (err: any, data?: DeleteBandwidthRateLimitCommandOutput) => void
  ): void;
  deleteBandwidthRateLimit(
    args: DeleteBandwidthRateLimitCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteBandwidthRateLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCacheReportCommand}
   */
  deleteCacheReport(
    args: DeleteCacheReportCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteCacheReportCommandOutput>;
  deleteCacheReport(
    args: DeleteCacheReportCommandInput,
    cb: (err: any, data?: DeleteCacheReportCommandOutput) => void
  ): void;
  deleteCacheReport(
    args: DeleteCacheReportCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteCacheReportCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteChapCredentialsCommand}
   */
  deleteChapCredentials(
    args: DeleteChapCredentialsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteChapCredentialsCommandOutput>;
  deleteChapCredentials(
    args: DeleteChapCredentialsCommandInput,
    cb: (err: any, data?: DeleteChapCredentialsCommandOutput) => void
  ): void;
  deleteChapCredentials(
    args: DeleteChapCredentialsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteChapCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFileShareCommand}
   */
  deleteFileShare(
    args: DeleteFileShareCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteFileShareCommandOutput>;
  deleteFileShare(
    args: DeleteFileShareCommandInput,
    cb: (err: any, data?: DeleteFileShareCommandOutput) => void
  ): void;
  deleteFileShare(
    args: DeleteFileShareCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteFileShareCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGatewayCommand}
   */
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteGatewayCommandOutput>;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapshotScheduleCommand}
   */
  deleteSnapshotSchedule(
    args: DeleteSnapshotScheduleCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteSnapshotScheduleCommandOutput>;
  deleteSnapshotSchedule(
    args: DeleteSnapshotScheduleCommandInput,
    cb: (err: any, data?: DeleteSnapshotScheduleCommandOutput) => void
  ): void;
  deleteSnapshotSchedule(
    args: DeleteSnapshotScheduleCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteSnapshotScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTapeCommand}
   */
  deleteTape(
    args: DeleteTapeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteTapeCommandOutput>;
  deleteTape(
    args: DeleteTapeCommandInput,
    cb: (err: any, data?: DeleteTapeCommandOutput) => void
  ): void;
  deleteTape(
    args: DeleteTapeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteTapeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTapeArchiveCommand}
   */
  deleteTapeArchive(
    args: DeleteTapeArchiveCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteTapeArchiveCommandOutput>;
  deleteTapeArchive(
    args: DeleteTapeArchiveCommandInput,
    cb: (err: any, data?: DeleteTapeArchiveCommandOutput) => void
  ): void;
  deleteTapeArchive(
    args: DeleteTapeArchiveCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteTapeArchiveCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTapePoolCommand}
   */
  deleteTapePool(
    args: DeleteTapePoolCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteTapePoolCommandOutput>;
  deleteTapePool(
    args: DeleteTapePoolCommandInput,
    cb: (err: any, data?: DeleteTapePoolCommandOutput) => void
  ): void;
  deleteTapePool(
    args: DeleteTapePoolCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteTapePoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVolumeCommand}
   */
  deleteVolume(
    args: DeleteVolumeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DeleteVolumeCommandOutput>;
  deleteVolume(
    args: DeleteVolumeCommandInput,
    cb: (err: any, data?: DeleteVolumeCommandOutput) => void
  ): void;
  deleteVolume(
    args: DeleteVolumeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DeleteVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAvailabilityMonitorTestCommand}
   */
  describeAvailabilityMonitorTest(
    args: DescribeAvailabilityMonitorTestCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeAvailabilityMonitorTestCommandOutput>;
  describeAvailabilityMonitorTest(
    args: DescribeAvailabilityMonitorTestCommandInput,
    cb: (err: any, data?: DescribeAvailabilityMonitorTestCommandOutput) => void
  ): void;
  describeAvailabilityMonitorTest(
    args: DescribeAvailabilityMonitorTestCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeAvailabilityMonitorTestCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBandwidthRateLimitCommand}
   */
  describeBandwidthRateLimit(
    args: DescribeBandwidthRateLimitCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeBandwidthRateLimitCommandOutput>;
  describeBandwidthRateLimit(
    args: DescribeBandwidthRateLimitCommandInput,
    cb: (err: any, data?: DescribeBandwidthRateLimitCommandOutput) => void
  ): void;
  describeBandwidthRateLimit(
    args: DescribeBandwidthRateLimitCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeBandwidthRateLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBandwidthRateLimitScheduleCommand}
   */
  describeBandwidthRateLimitSchedule(
    args: DescribeBandwidthRateLimitScheduleCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeBandwidthRateLimitScheduleCommandOutput>;
  describeBandwidthRateLimitSchedule(
    args: DescribeBandwidthRateLimitScheduleCommandInput,
    cb: (err: any, data?: DescribeBandwidthRateLimitScheduleCommandOutput) => void
  ): void;
  describeBandwidthRateLimitSchedule(
    args: DescribeBandwidthRateLimitScheduleCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeBandwidthRateLimitScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheCommand}
   */
  describeCache(
    args: DescribeCacheCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeCacheCommandOutput>;
  describeCache(
    args: DescribeCacheCommandInput,
    cb: (err: any, data?: DescribeCacheCommandOutput) => void
  ): void;
  describeCache(
    args: DescribeCacheCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCachediSCSIVolumesCommand}
   */
  describeCachediSCSIVolumes(
    args: DescribeCachediSCSIVolumesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeCachediSCSIVolumesCommandOutput>;
  describeCachediSCSIVolumes(
    args: DescribeCachediSCSIVolumesCommandInput,
    cb: (err: any, data?: DescribeCachediSCSIVolumesCommandOutput) => void
  ): void;
  describeCachediSCSIVolumes(
    args: DescribeCachediSCSIVolumesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeCachediSCSIVolumesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCacheReportCommand}
   */
  describeCacheReport(
    args: DescribeCacheReportCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeCacheReportCommandOutput>;
  describeCacheReport(
    args: DescribeCacheReportCommandInput,
    cb: (err: any, data?: DescribeCacheReportCommandOutput) => void
  ): void;
  describeCacheReport(
    args: DescribeCacheReportCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeCacheReportCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeChapCredentialsCommand}
   */
  describeChapCredentials(
    args: DescribeChapCredentialsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeChapCredentialsCommandOutput>;
  describeChapCredentials(
    args: DescribeChapCredentialsCommandInput,
    cb: (err: any, data?: DescribeChapCredentialsCommandOutput) => void
  ): void;
  describeChapCredentials(
    args: DescribeChapCredentialsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeChapCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFileSystemAssociationsCommand}
   */
  describeFileSystemAssociations(
    args: DescribeFileSystemAssociationsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeFileSystemAssociationsCommandOutput>;
  describeFileSystemAssociations(
    args: DescribeFileSystemAssociationsCommandInput,
    cb: (err: any, data?: DescribeFileSystemAssociationsCommandOutput) => void
  ): void;
  describeFileSystemAssociations(
    args: DescribeFileSystemAssociationsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeFileSystemAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGatewayInformationCommand}
   */
  describeGatewayInformation(
    args: DescribeGatewayInformationCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeGatewayInformationCommandOutput>;
  describeGatewayInformation(
    args: DescribeGatewayInformationCommandInput,
    cb: (err: any, data?: DescribeGatewayInformationCommandOutput) => void
  ): void;
  describeGatewayInformation(
    args: DescribeGatewayInformationCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeGatewayInformationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMaintenanceStartTimeCommand}
   */
  describeMaintenanceStartTime(
    args: DescribeMaintenanceStartTimeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeMaintenanceStartTimeCommandOutput>;
  describeMaintenanceStartTime(
    args: DescribeMaintenanceStartTimeCommandInput,
    cb: (err: any, data?: DescribeMaintenanceStartTimeCommandOutput) => void
  ): void;
  describeMaintenanceStartTime(
    args: DescribeMaintenanceStartTimeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeMaintenanceStartTimeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNFSFileSharesCommand}
   */
  describeNFSFileShares(
    args: DescribeNFSFileSharesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeNFSFileSharesCommandOutput>;
  describeNFSFileShares(
    args: DescribeNFSFileSharesCommandInput,
    cb: (err: any, data?: DescribeNFSFileSharesCommandOutput) => void
  ): void;
  describeNFSFileShares(
    args: DescribeNFSFileSharesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeNFSFileSharesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSMBFileSharesCommand}
   */
  describeSMBFileShares(
    args: DescribeSMBFileSharesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeSMBFileSharesCommandOutput>;
  describeSMBFileShares(
    args: DescribeSMBFileSharesCommandInput,
    cb: (err: any, data?: DescribeSMBFileSharesCommandOutput) => void
  ): void;
  describeSMBFileShares(
    args: DescribeSMBFileSharesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeSMBFileSharesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSMBSettingsCommand}
   */
  describeSMBSettings(
    args: DescribeSMBSettingsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeSMBSettingsCommandOutput>;
  describeSMBSettings(
    args: DescribeSMBSettingsCommandInput,
    cb: (err: any, data?: DescribeSMBSettingsCommandOutput) => void
  ): void;
  describeSMBSettings(
    args: DescribeSMBSettingsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeSMBSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotScheduleCommand}
   */
  describeSnapshotSchedule(
    args: DescribeSnapshotScheduleCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeSnapshotScheduleCommandOutput>;
  describeSnapshotSchedule(
    args: DescribeSnapshotScheduleCommandInput,
    cb: (err: any, data?: DescribeSnapshotScheduleCommandOutput) => void
  ): void;
  describeSnapshotSchedule(
    args: DescribeSnapshotScheduleCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeSnapshotScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStorediSCSIVolumesCommand}
   */
  describeStorediSCSIVolumes(
    args: DescribeStorediSCSIVolumesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeStorediSCSIVolumesCommandOutput>;
  describeStorediSCSIVolumes(
    args: DescribeStorediSCSIVolumesCommandInput,
    cb: (err: any, data?: DescribeStorediSCSIVolumesCommandOutput) => void
  ): void;
  describeStorediSCSIVolumes(
    args: DescribeStorediSCSIVolumesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeStorediSCSIVolumesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTapeArchivesCommand}
   */
  describeTapeArchives(): Promise<DescribeTapeArchivesCommandOutput>;
  describeTapeArchives(
    args: DescribeTapeArchivesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeTapeArchivesCommandOutput>;
  describeTapeArchives(
    args: DescribeTapeArchivesCommandInput,
    cb: (err: any, data?: DescribeTapeArchivesCommandOutput) => void
  ): void;
  describeTapeArchives(
    args: DescribeTapeArchivesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeTapeArchivesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTapeRecoveryPointsCommand}
   */
  describeTapeRecoveryPoints(
    args: DescribeTapeRecoveryPointsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeTapeRecoveryPointsCommandOutput>;
  describeTapeRecoveryPoints(
    args: DescribeTapeRecoveryPointsCommandInput,
    cb: (err: any, data?: DescribeTapeRecoveryPointsCommandOutput) => void
  ): void;
  describeTapeRecoveryPoints(
    args: DescribeTapeRecoveryPointsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeTapeRecoveryPointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTapesCommand}
   */
  describeTapes(
    args: DescribeTapesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeTapesCommandOutput>;
  describeTapes(
    args: DescribeTapesCommandInput,
    cb: (err: any, data?: DescribeTapesCommandOutput) => void
  ): void;
  describeTapes(
    args: DescribeTapesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeTapesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUploadBufferCommand}
   */
  describeUploadBuffer(
    args: DescribeUploadBufferCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeUploadBufferCommandOutput>;
  describeUploadBuffer(
    args: DescribeUploadBufferCommandInput,
    cb: (err: any, data?: DescribeUploadBufferCommandOutput) => void
  ): void;
  describeUploadBuffer(
    args: DescribeUploadBufferCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeUploadBufferCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVTLDevicesCommand}
   */
  describeVTLDevices(
    args: DescribeVTLDevicesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeVTLDevicesCommandOutput>;
  describeVTLDevices(
    args: DescribeVTLDevicesCommandInput,
    cb: (err: any, data?: DescribeVTLDevicesCommandOutput) => void
  ): void;
  describeVTLDevices(
    args: DescribeVTLDevicesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeVTLDevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkingStorageCommand}
   */
  describeWorkingStorage(
    args: DescribeWorkingStorageCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DescribeWorkingStorageCommandOutput>;
  describeWorkingStorage(
    args: DescribeWorkingStorageCommandInput,
    cb: (err: any, data?: DescribeWorkingStorageCommandOutput) => void
  ): void;
  describeWorkingStorage(
    args: DescribeWorkingStorageCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DescribeWorkingStorageCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachVolumeCommand}
   */
  detachVolume(
    args: DetachVolumeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DetachVolumeCommandOutput>;
  detachVolume(
    args: DetachVolumeCommandInput,
    cb: (err: any, data?: DetachVolumeCommandOutput) => void
  ): void;
  detachVolume(
    args: DetachVolumeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DetachVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableGatewayCommand}
   */
  disableGateway(
    args: DisableGatewayCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DisableGatewayCommandOutput>;
  disableGateway(
    args: DisableGatewayCommandInput,
    cb: (err: any, data?: DisableGatewayCommandOutput) => void
  ): void;
  disableGateway(
    args: DisableGatewayCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DisableGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFileSystemCommand}
   */
  disassociateFileSystem(
    args: DisassociateFileSystemCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<DisassociateFileSystemCommandOutput>;
  disassociateFileSystem(
    args: DisassociateFileSystemCommandInput,
    cb: (err: any, data?: DisassociateFileSystemCommandOutput) => void
  ): void;
  disassociateFileSystem(
    args: DisassociateFileSystemCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: DisassociateFileSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link EvictFilesFailingUploadCommand}
   */
  evictFilesFailingUpload(
    args: EvictFilesFailingUploadCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<EvictFilesFailingUploadCommandOutput>;
  evictFilesFailingUpload(
    args: EvictFilesFailingUploadCommandInput,
    cb: (err: any, data?: EvictFilesFailingUploadCommandOutput) => void
  ): void;
  evictFilesFailingUpload(
    args: EvictFilesFailingUploadCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: EvictFilesFailingUploadCommandOutput) => void
  ): void;

  /**
   * @see {@link JoinDomainCommand}
   */
  joinDomain(
    args: JoinDomainCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<JoinDomainCommandOutput>;
  joinDomain(
    args: JoinDomainCommandInput,
    cb: (err: any, data?: JoinDomainCommandOutput) => void
  ): void;
  joinDomain(
    args: JoinDomainCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: JoinDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutomaticTapeCreationPoliciesCommand}
   */
  listAutomaticTapeCreationPolicies(): Promise<ListAutomaticTapeCreationPoliciesCommandOutput>;
  listAutomaticTapeCreationPolicies(
    args: ListAutomaticTapeCreationPoliciesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListAutomaticTapeCreationPoliciesCommandOutput>;
  listAutomaticTapeCreationPolicies(
    args: ListAutomaticTapeCreationPoliciesCommandInput,
    cb: (err: any, data?: ListAutomaticTapeCreationPoliciesCommandOutput) => void
  ): void;
  listAutomaticTapeCreationPolicies(
    args: ListAutomaticTapeCreationPoliciesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListAutomaticTapeCreationPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCacheReportsCommand}
   */
  listCacheReports(): Promise<ListCacheReportsCommandOutput>;
  listCacheReports(
    args: ListCacheReportsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListCacheReportsCommandOutput>;
  listCacheReports(
    args: ListCacheReportsCommandInput,
    cb: (err: any, data?: ListCacheReportsCommandOutput) => void
  ): void;
  listCacheReports(
    args: ListCacheReportsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListCacheReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFileSharesCommand}
   */
  listFileShares(): Promise<ListFileSharesCommandOutput>;
  listFileShares(
    args: ListFileSharesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListFileSharesCommandOutput>;
  listFileShares(
    args: ListFileSharesCommandInput,
    cb: (err: any, data?: ListFileSharesCommandOutput) => void
  ): void;
  listFileShares(
    args: ListFileSharesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListFileSharesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFileSystemAssociationsCommand}
   */
  listFileSystemAssociations(): Promise<ListFileSystemAssociationsCommandOutput>;
  listFileSystemAssociations(
    args: ListFileSystemAssociationsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListFileSystemAssociationsCommandOutput>;
  listFileSystemAssociations(
    args: ListFileSystemAssociationsCommandInput,
    cb: (err: any, data?: ListFileSystemAssociationsCommandOutput) => void
  ): void;
  listFileSystemAssociations(
    args: ListFileSystemAssociationsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListFileSystemAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewaysCommand}
   */
  listGateways(): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;
  listGateways(
    args: ListGatewaysCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLocalDisksCommand}
   */
  listLocalDisks(
    args: ListLocalDisksCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListLocalDisksCommandOutput>;
  listLocalDisks(
    args: ListLocalDisksCommandInput,
    cb: (err: any, data?: ListLocalDisksCommandOutput) => void
  ): void;
  listLocalDisks(
    args: ListLocalDisksCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListLocalDisksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTapePoolsCommand}
   */
  listTapePools(): Promise<ListTapePoolsCommandOutput>;
  listTapePools(
    args: ListTapePoolsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListTapePoolsCommandOutput>;
  listTapePools(
    args: ListTapePoolsCommandInput,
    cb: (err: any, data?: ListTapePoolsCommandOutput) => void
  ): void;
  listTapePools(
    args: ListTapePoolsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListTapePoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTapesCommand}
   */
  listTapes(): Promise<ListTapesCommandOutput>;
  listTapes(
    args: ListTapesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListTapesCommandOutput>;
  listTapes(
    args: ListTapesCommandInput,
    cb: (err: any, data?: ListTapesCommandOutput) => void
  ): void;
  listTapes(
    args: ListTapesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListTapesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVolumeInitiatorsCommand}
   */
  listVolumeInitiators(
    args: ListVolumeInitiatorsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListVolumeInitiatorsCommandOutput>;
  listVolumeInitiators(
    args: ListVolumeInitiatorsCommandInput,
    cb: (err: any, data?: ListVolumeInitiatorsCommandOutput) => void
  ): void;
  listVolumeInitiators(
    args: ListVolumeInitiatorsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListVolumeInitiatorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVolumeRecoveryPointsCommand}
   */
  listVolumeRecoveryPoints(
    args: ListVolumeRecoveryPointsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListVolumeRecoveryPointsCommandOutput>;
  listVolumeRecoveryPoints(
    args: ListVolumeRecoveryPointsCommandInput,
    cb: (err: any, data?: ListVolumeRecoveryPointsCommandOutput) => void
  ): void;
  listVolumeRecoveryPoints(
    args: ListVolumeRecoveryPointsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListVolumeRecoveryPointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVolumesCommand}
   */
  listVolumes(): Promise<ListVolumesCommandOutput>;
  listVolumes(
    args: ListVolumesCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ListVolumesCommandOutput>;
  listVolumes(
    args: ListVolumesCommandInput,
    cb: (err: any, data?: ListVolumesCommandOutput) => void
  ): void;
  listVolumes(
    args: ListVolumesCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ListVolumesCommandOutput) => void
  ): void;

  /**
   * @see {@link NotifyWhenUploadedCommand}
   */
  notifyWhenUploaded(
    args: NotifyWhenUploadedCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<NotifyWhenUploadedCommandOutput>;
  notifyWhenUploaded(
    args: NotifyWhenUploadedCommandInput,
    cb: (err: any, data?: NotifyWhenUploadedCommandOutput) => void
  ): void;
  notifyWhenUploaded(
    args: NotifyWhenUploadedCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: NotifyWhenUploadedCommandOutput) => void
  ): void;

  /**
   * @see {@link RefreshCacheCommand}
   */
  refreshCache(
    args: RefreshCacheCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<RefreshCacheCommandOutput>;
  refreshCache(
    args: RefreshCacheCommandInput,
    cb: (err: any, data?: RefreshCacheCommandOutput) => void
  ): void;
  refreshCache(
    args: RefreshCacheCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: RefreshCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveTagsFromResourceCommand}
   */
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<RemoveTagsFromResourceCommandOutput>;
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    cb: (err: any, data?: RemoveTagsFromResourceCommandOutput) => void
  ): void;
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: RemoveTagsFromResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetCacheCommand}
   */
  resetCache(
    args: ResetCacheCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ResetCacheCommandOutput>;
  resetCache(
    args: ResetCacheCommandInput,
    cb: (err: any, data?: ResetCacheCommandOutput) => void
  ): void;
  resetCache(
    args: ResetCacheCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ResetCacheCommandOutput) => void
  ): void;

  /**
   * @see {@link RetrieveTapeArchiveCommand}
   */
  retrieveTapeArchive(
    args: RetrieveTapeArchiveCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<RetrieveTapeArchiveCommandOutput>;
  retrieveTapeArchive(
    args: RetrieveTapeArchiveCommandInput,
    cb: (err: any, data?: RetrieveTapeArchiveCommandOutput) => void
  ): void;
  retrieveTapeArchive(
    args: RetrieveTapeArchiveCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: RetrieveTapeArchiveCommandOutput) => void
  ): void;

  /**
   * @see {@link RetrieveTapeRecoveryPointCommand}
   */
  retrieveTapeRecoveryPoint(
    args: RetrieveTapeRecoveryPointCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<RetrieveTapeRecoveryPointCommandOutput>;
  retrieveTapeRecoveryPoint(
    args: RetrieveTapeRecoveryPointCommandInput,
    cb: (err: any, data?: RetrieveTapeRecoveryPointCommandOutput) => void
  ): void;
  retrieveTapeRecoveryPoint(
    args: RetrieveTapeRecoveryPointCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: RetrieveTapeRecoveryPointCommandOutput) => void
  ): void;

  /**
   * @see {@link SetLocalConsolePasswordCommand}
   */
  setLocalConsolePassword(
    args: SetLocalConsolePasswordCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<SetLocalConsolePasswordCommandOutput>;
  setLocalConsolePassword(
    args: SetLocalConsolePasswordCommandInput,
    cb: (err: any, data?: SetLocalConsolePasswordCommandOutput) => void
  ): void;
  setLocalConsolePassword(
    args: SetLocalConsolePasswordCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: SetLocalConsolePasswordCommandOutput) => void
  ): void;

  /**
   * @see {@link SetSMBGuestPasswordCommand}
   */
  setSMBGuestPassword(
    args: SetSMBGuestPasswordCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<SetSMBGuestPasswordCommandOutput>;
  setSMBGuestPassword(
    args: SetSMBGuestPasswordCommandInput,
    cb: (err: any, data?: SetSMBGuestPasswordCommandOutput) => void
  ): void;
  setSMBGuestPassword(
    args: SetSMBGuestPasswordCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: SetSMBGuestPasswordCommandOutput) => void
  ): void;

  /**
   * @see {@link ShutdownGatewayCommand}
   */
  shutdownGateway(
    args: ShutdownGatewayCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<ShutdownGatewayCommandOutput>;
  shutdownGateway(
    args: ShutdownGatewayCommandInput,
    cb: (err: any, data?: ShutdownGatewayCommandOutput) => void
  ): void;
  shutdownGateway(
    args: ShutdownGatewayCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: ShutdownGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAvailabilityMonitorTestCommand}
   */
  startAvailabilityMonitorTest(
    args: StartAvailabilityMonitorTestCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<StartAvailabilityMonitorTestCommandOutput>;
  startAvailabilityMonitorTest(
    args: StartAvailabilityMonitorTestCommandInput,
    cb: (err: any, data?: StartAvailabilityMonitorTestCommandOutput) => void
  ): void;
  startAvailabilityMonitorTest(
    args: StartAvailabilityMonitorTestCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: StartAvailabilityMonitorTestCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCacheReportCommand}
   */
  startCacheReport(
    args: StartCacheReportCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<StartCacheReportCommandOutput>;
  startCacheReport(
    args: StartCacheReportCommandInput,
    cb: (err: any, data?: StartCacheReportCommandOutput) => void
  ): void;
  startCacheReport(
    args: StartCacheReportCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: StartCacheReportCommandOutput) => void
  ): void;

  /**
   * @see {@link StartGatewayCommand}
   */
  startGateway(
    args: StartGatewayCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<StartGatewayCommandOutput>;
  startGateway(
    args: StartGatewayCommandInput,
    cb: (err: any, data?: StartGatewayCommandOutput) => void
  ): void;
  startGateway(
    args: StartGatewayCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: StartGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAutomaticTapeCreationPolicyCommand}
   */
  updateAutomaticTapeCreationPolicy(
    args: UpdateAutomaticTapeCreationPolicyCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateAutomaticTapeCreationPolicyCommandOutput>;
  updateAutomaticTapeCreationPolicy(
    args: UpdateAutomaticTapeCreationPolicyCommandInput,
    cb: (err: any, data?: UpdateAutomaticTapeCreationPolicyCommandOutput) => void
  ): void;
  updateAutomaticTapeCreationPolicy(
    args: UpdateAutomaticTapeCreationPolicyCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateAutomaticTapeCreationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBandwidthRateLimitCommand}
   */
  updateBandwidthRateLimit(
    args: UpdateBandwidthRateLimitCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateBandwidthRateLimitCommandOutput>;
  updateBandwidthRateLimit(
    args: UpdateBandwidthRateLimitCommandInput,
    cb: (err: any, data?: UpdateBandwidthRateLimitCommandOutput) => void
  ): void;
  updateBandwidthRateLimit(
    args: UpdateBandwidthRateLimitCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateBandwidthRateLimitCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBandwidthRateLimitScheduleCommand}
   */
  updateBandwidthRateLimitSchedule(
    args: UpdateBandwidthRateLimitScheduleCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateBandwidthRateLimitScheduleCommandOutput>;
  updateBandwidthRateLimitSchedule(
    args: UpdateBandwidthRateLimitScheduleCommandInput,
    cb: (err: any, data?: UpdateBandwidthRateLimitScheduleCommandOutput) => void
  ): void;
  updateBandwidthRateLimitSchedule(
    args: UpdateBandwidthRateLimitScheduleCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateBandwidthRateLimitScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateChapCredentialsCommand}
   */
  updateChapCredentials(
    args: UpdateChapCredentialsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateChapCredentialsCommandOutput>;
  updateChapCredentials(
    args: UpdateChapCredentialsCommandInput,
    cb: (err: any, data?: UpdateChapCredentialsCommandOutput) => void
  ): void;
  updateChapCredentials(
    args: UpdateChapCredentialsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateChapCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFileSystemAssociationCommand}
   */
  updateFileSystemAssociation(
    args: UpdateFileSystemAssociationCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateFileSystemAssociationCommandOutput>;
  updateFileSystemAssociation(
    args: UpdateFileSystemAssociationCommandInput,
    cb: (err: any, data?: UpdateFileSystemAssociationCommandOutput) => void
  ): void;
  updateFileSystemAssociation(
    args: UpdateFileSystemAssociationCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateFileSystemAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayInformationCommand}
   */
  updateGatewayInformation(
    args: UpdateGatewayInformationCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateGatewayInformationCommandOutput>;
  updateGatewayInformation(
    args: UpdateGatewayInformationCommandInput,
    cb: (err: any, data?: UpdateGatewayInformationCommandOutput) => void
  ): void;
  updateGatewayInformation(
    args: UpdateGatewayInformationCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateGatewayInformationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewaySoftwareNowCommand}
   */
  updateGatewaySoftwareNow(
    args: UpdateGatewaySoftwareNowCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateGatewaySoftwareNowCommandOutput>;
  updateGatewaySoftwareNow(
    args: UpdateGatewaySoftwareNowCommandInput,
    cb: (err: any, data?: UpdateGatewaySoftwareNowCommandOutput) => void
  ): void;
  updateGatewaySoftwareNow(
    args: UpdateGatewaySoftwareNowCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateGatewaySoftwareNowCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMaintenanceStartTimeCommand}
   */
  updateMaintenanceStartTime(
    args: UpdateMaintenanceStartTimeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateMaintenanceStartTimeCommandOutput>;
  updateMaintenanceStartTime(
    args: UpdateMaintenanceStartTimeCommandInput,
    cb: (err: any, data?: UpdateMaintenanceStartTimeCommandOutput) => void
  ): void;
  updateMaintenanceStartTime(
    args: UpdateMaintenanceStartTimeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateMaintenanceStartTimeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNFSFileShareCommand}
   */
  updateNFSFileShare(
    args: UpdateNFSFileShareCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateNFSFileShareCommandOutput>;
  updateNFSFileShare(
    args: UpdateNFSFileShareCommandInput,
    cb: (err: any, data?: UpdateNFSFileShareCommandOutput) => void
  ): void;
  updateNFSFileShare(
    args: UpdateNFSFileShareCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateNFSFileShareCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSMBFileShareCommand}
   */
  updateSMBFileShare(
    args: UpdateSMBFileShareCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateSMBFileShareCommandOutput>;
  updateSMBFileShare(
    args: UpdateSMBFileShareCommandInput,
    cb: (err: any, data?: UpdateSMBFileShareCommandOutput) => void
  ): void;
  updateSMBFileShare(
    args: UpdateSMBFileShareCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateSMBFileShareCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSMBFileShareVisibilityCommand}
   */
  updateSMBFileShareVisibility(
    args: UpdateSMBFileShareVisibilityCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateSMBFileShareVisibilityCommandOutput>;
  updateSMBFileShareVisibility(
    args: UpdateSMBFileShareVisibilityCommandInput,
    cb: (err: any, data?: UpdateSMBFileShareVisibilityCommandOutput) => void
  ): void;
  updateSMBFileShareVisibility(
    args: UpdateSMBFileShareVisibilityCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateSMBFileShareVisibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSMBLdapsSettingsCommand}
   */
  updateSMBLdapsSettings(
    args: UpdateSMBLdapsSettingsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateSMBLdapsSettingsCommandOutput>;
  updateSMBLdapsSettings(
    args: UpdateSMBLdapsSettingsCommandInput,
    cb: (err: any, data?: UpdateSMBLdapsSettingsCommandOutput) => void
  ): void;
  updateSMBLdapsSettings(
    args: UpdateSMBLdapsSettingsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateSMBLdapsSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSMBLocalGroupsCommand}
   */
  updateSMBLocalGroups(
    args: UpdateSMBLocalGroupsCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateSMBLocalGroupsCommandOutput>;
  updateSMBLocalGroups(
    args: UpdateSMBLocalGroupsCommandInput,
    cb: (err: any, data?: UpdateSMBLocalGroupsCommandOutput) => void
  ): void;
  updateSMBLocalGroups(
    args: UpdateSMBLocalGroupsCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateSMBLocalGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSMBSecurityStrategyCommand}
   */
  updateSMBSecurityStrategy(
    args: UpdateSMBSecurityStrategyCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateSMBSecurityStrategyCommandOutput>;
  updateSMBSecurityStrategy(
    args: UpdateSMBSecurityStrategyCommandInput,
    cb: (err: any, data?: UpdateSMBSecurityStrategyCommandOutput) => void
  ): void;
  updateSMBSecurityStrategy(
    args: UpdateSMBSecurityStrategyCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateSMBSecurityStrategyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSnapshotScheduleCommand}
   */
  updateSnapshotSchedule(
    args: UpdateSnapshotScheduleCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateSnapshotScheduleCommandOutput>;
  updateSnapshotSchedule(
    args: UpdateSnapshotScheduleCommandInput,
    cb: (err: any, data?: UpdateSnapshotScheduleCommandOutput) => void
  ): void;
  updateSnapshotSchedule(
    args: UpdateSnapshotScheduleCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateSnapshotScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateVTLDeviceTypeCommand}
   */
  updateVTLDeviceType(
    args: UpdateVTLDeviceTypeCommandInput,
    options?: StorageGatewayRequestOptions
  ): Promise<UpdateVTLDeviceTypeCommandOutput>;
  updateVTLDeviceType(
    args: UpdateVTLDeviceTypeCommandInput,
    cb: (err: any, data?: UpdateVTLDeviceTypeCommandOutput) => void
  ): void;
  updateVTLDeviceType(
    args: UpdateVTLDeviceTypeCommandInput,
    options: StorageGatewayRequestOptions,
    cb: (err: any, data?: UpdateVTLDeviceTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTapeArchivesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTapeArchivesCommandOutput}.
   */
  paginateDescribeTapeArchives(
    args?: DescribeTapeArchivesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeTapeArchivesCommandOutput>;

  /**
   * @see {@link DescribeTapeRecoveryPointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTapeRecoveryPointsCommandOutput}.
   */
  paginateDescribeTapeRecoveryPoints(
    args: DescribeTapeRecoveryPointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeTapeRecoveryPointsCommandOutput>;

  /**
   * @see {@link DescribeTapesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTapesCommandOutput}.
   */
  paginateDescribeTapes(
    args: DescribeTapesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeTapesCommandOutput>;

  /**
   * @see {@link DescribeVTLDevicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVTLDevicesCommandOutput}.
   */
  paginateDescribeVTLDevices(
    args: DescribeVTLDevicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeVTLDevicesCommandOutput>;

  /**
   * @see {@link ListCacheReportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCacheReportsCommandOutput}.
   */
  paginateListCacheReports(
    args?: ListCacheReportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListCacheReportsCommandOutput>;

  /**
   * @see {@link ListFileSharesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFileSharesCommandOutput}.
   */
  paginateListFileShares(
    args?: ListFileSharesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListFileSharesCommandOutput>;

  /**
   * @see {@link ListFileSystemAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFileSystemAssociationsCommandOutput}.
   */
  paginateListFileSystemAssociations(
    args?: ListFileSystemAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListFileSystemAssociationsCommandOutput>;

  /**
   * @see {@link ListGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewaysCommandOutput}.
   */
  paginateListGateways(
    args?: ListGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListGatewaysCommandOutput>;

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

  /**
   * @see {@link ListTapePoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTapePoolsCommandOutput}.
   */
  paginateListTapePools(
    args?: ListTapePoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTapePoolsCommandOutput>;

  /**
   * @see {@link ListTapesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTapesCommandOutput}.
   */
  paginateListTapes(
    args?: ListTapesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTapesCommandOutput>;

  /**
   * @see {@link ListVolumesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListVolumesCommandOutput}.
   */
  paginateListVolumes(
    args?: ListVolumesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListVolumesCommandOutput>;
}

/**
 * <fullname>Storage Gateway Service</fullname>
 *          <important>
 *             <p>Amazon FSx File Gateway is no longer available to new customers. Existing
 *             customers of FSx File Gateway can continue to use the service normally. For
 *             capabilities similar to FSx File Gateway, visit <a href="https://aws.amazon.com/blogs/storage/switch-your-file-share-access-from-amazon-fsx-file-gateway-to-amazon-fsx-for-windows-file-server/">this blog post</a>.</p>
 *          </important>
 *          <p>Storage Gateway is the service that connects an on-premises software appliance
 *          with cloud-based storage to provide seamless and secure integration between an
 *          organization's on-premises IT environment and the Amazon Web Services storage
 *          infrastructure. The service enables you to securely upload data to the Amazon Web Services Cloud for cost effective backup and rapid disaster recovery.</p>
 *          <p>Use the following links to get started using the <i>Storage Gateway
 *             Service API Reference</i>:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/AWSStorageGatewayAPI.html#AWSStorageGatewayHTTPRequestsHeaders">Storage Gateway required request headers</a>: Describes the required
 *                headers that you must send with every POST request to Storage Gateway.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/AWSStorageGatewayAPI.html#AWSStorageGatewaySigningRequests">Signing requests</a>: Storage Gateway requires that you authenticate
 *                every request you send; this topic describes how sign such a request.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/AWSStorageGatewayAPI.html#APIErrorResponses">Error responses</a>: Provides reference information about Storage Gateway errors.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/storagegateway/latest/APIReference/API_Operations.html">Operations in Storage Gateway</a>: Contains detailed descriptions of all Storage Gateway operations, their request parameters, response elements, possible errors, and
 *                examples of requests and responses.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html">Storage Gateway
 *                   endpoints and quotas</a>: Provides a list of each Amazon Web Services Region
 *                and the endpoints available for use with Storage Gateway.</p>
 *             </li>
 *          </ul>
 *          <note>
 *             <p>Storage Gateway resource IDs are in uppercase. When you use these resource IDs
 *             with the Amazon EC2 API, EC2 expects resource IDs in lowercase. You must change
 *             your resource ID to lowercase to use it with the EC2 API. For example, in Storage
 *             Gateway the ID for a volume might be <code>vol-AA22BB012345DAF670</code>. When you use
 *             this ID with the EC2 API, you must change it to <code>vol-aa22bb012345daf670</code>.
 *             Otherwise, the EC2 API might not behave as expected.</p>
 *          </note>
 *          <important>
 *             <p>IDs for Storage Gateway volumes and Amazon EBS snapshots created from gateway
 *             volumes are changing to a longer format. Starting in December 2016, all new volumes and
 *             snapshots will be created with a 17-character string. Starting in April 2016, you will
 *             be able to use these longer IDs so you can test your systems with the new format. For
 *             more information, see <a href="http://aws.amazon.com/ec2/faqs/#longer-ids">Longer EC2 and
 *                EBS resource IDs</a>.</p>
 *             <p>For example, a volume Amazon Resource Name (ARN) with the longer volume ID format
 *             looks like the following:</p>
 *             <p>
 *                <code>arn:aws:storagegateway:us-west-2:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABBCCDDEEFFG</code>.</p>
 *             <p>A snapshot ID with the longer ID format looks like the following:
 *                <code>snap-78e226633445566ee</code>.</p>
 *             <p>For more information, see <a href="http://forums.aws.amazon.com/ann.jspa?annID=3557">Announcement:
 *                Heads-up – Longer Storage Gateway volume and snapshot IDs coming in
 *             2016</a>.</p>
 *          </important>
 * @public
 */
export class StorageGateway extends StorageGatewayClient implements StorageGateway {}
createAggregatedClient(commands, StorageGateway, { paginators });
