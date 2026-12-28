// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AcceptSharedDirectoryCommandInput,
  type AcceptSharedDirectoryCommandOutput,
  AcceptSharedDirectoryCommand,
} from "./commands/AcceptSharedDirectoryCommand";
import {
  type AddIpRoutesCommandInput,
  type AddIpRoutesCommandOutput,
  AddIpRoutesCommand,
} from "./commands/AddIpRoutesCommand";
import { type AddRegionCommandInput, type AddRegionCommandOutput, AddRegionCommand } from "./commands/AddRegionCommand";
import {
  type AddTagsToResourceCommandInput,
  type AddTagsToResourceCommandOutput,
  AddTagsToResourceCommand,
} from "./commands/AddTagsToResourceCommand";
import {
  type CancelSchemaExtensionCommandInput,
  type CancelSchemaExtensionCommandOutput,
  CancelSchemaExtensionCommand,
} from "./commands/CancelSchemaExtensionCommand";
import {
  type ConnectDirectoryCommandInput,
  type ConnectDirectoryCommandOutput,
  ConnectDirectoryCommand,
} from "./commands/ConnectDirectoryCommand";
import {
  type CreateAliasCommandInput,
  type CreateAliasCommandOutput,
  CreateAliasCommand,
} from "./commands/CreateAliasCommand";
import {
  type CreateComputerCommandInput,
  type CreateComputerCommandOutput,
  CreateComputerCommand,
} from "./commands/CreateComputerCommand";
import {
  type CreateConditionalForwarderCommandInput,
  type CreateConditionalForwarderCommandOutput,
  CreateConditionalForwarderCommand,
} from "./commands/CreateConditionalForwarderCommand";
import {
  type CreateDirectoryCommandInput,
  type CreateDirectoryCommandOutput,
  CreateDirectoryCommand,
} from "./commands/CreateDirectoryCommand";
import {
  type CreateHybridADCommandInput,
  type CreateHybridADCommandOutput,
  CreateHybridADCommand,
} from "./commands/CreateHybridADCommand";
import {
  type CreateLogSubscriptionCommandInput,
  type CreateLogSubscriptionCommandOutput,
  CreateLogSubscriptionCommand,
} from "./commands/CreateLogSubscriptionCommand";
import {
  type CreateMicrosoftADCommandInput,
  type CreateMicrosoftADCommandOutput,
  CreateMicrosoftADCommand,
} from "./commands/CreateMicrosoftADCommand";
import {
  type CreateSnapshotCommandInput,
  type CreateSnapshotCommandOutput,
  CreateSnapshotCommand,
} from "./commands/CreateSnapshotCommand";
import {
  type CreateTrustCommandInput,
  type CreateTrustCommandOutput,
  CreateTrustCommand,
} from "./commands/CreateTrustCommand";
import {
  type DeleteADAssessmentCommandInput,
  type DeleteADAssessmentCommandOutput,
  DeleteADAssessmentCommand,
} from "./commands/DeleteADAssessmentCommand";
import {
  type DeleteConditionalForwarderCommandInput,
  type DeleteConditionalForwarderCommandOutput,
  DeleteConditionalForwarderCommand,
} from "./commands/DeleteConditionalForwarderCommand";
import {
  type DeleteDirectoryCommandInput,
  type DeleteDirectoryCommandOutput,
  DeleteDirectoryCommand,
} from "./commands/DeleteDirectoryCommand";
import {
  type DeleteLogSubscriptionCommandInput,
  type DeleteLogSubscriptionCommandOutput,
  DeleteLogSubscriptionCommand,
} from "./commands/DeleteLogSubscriptionCommand";
import {
  type DeleteSnapshotCommandInput,
  type DeleteSnapshotCommandOutput,
  DeleteSnapshotCommand,
} from "./commands/DeleteSnapshotCommand";
import {
  type DeleteTrustCommandInput,
  type DeleteTrustCommandOutput,
  DeleteTrustCommand,
} from "./commands/DeleteTrustCommand";
import {
  type DeregisterCertificateCommandInput,
  type DeregisterCertificateCommandOutput,
  DeregisterCertificateCommand,
} from "./commands/DeregisterCertificateCommand";
import {
  type DeregisterEventTopicCommandInput,
  type DeregisterEventTopicCommandOutput,
  DeregisterEventTopicCommand,
} from "./commands/DeregisterEventTopicCommand";
import {
  type DescribeADAssessmentCommandInput,
  type DescribeADAssessmentCommandOutput,
  DescribeADAssessmentCommand,
} from "./commands/DescribeADAssessmentCommand";
import {
  type DescribeCAEnrollmentPolicyCommandInput,
  type DescribeCAEnrollmentPolicyCommandOutput,
  DescribeCAEnrollmentPolicyCommand,
} from "./commands/DescribeCAEnrollmentPolicyCommand";
import {
  type DescribeCertificateCommandInput,
  type DescribeCertificateCommandOutput,
  DescribeCertificateCommand,
} from "./commands/DescribeCertificateCommand";
import {
  type DescribeClientAuthenticationSettingsCommandInput,
  type DescribeClientAuthenticationSettingsCommandOutput,
  DescribeClientAuthenticationSettingsCommand,
} from "./commands/DescribeClientAuthenticationSettingsCommand";
import {
  type DescribeConditionalForwardersCommandInput,
  type DescribeConditionalForwardersCommandOutput,
  DescribeConditionalForwardersCommand,
} from "./commands/DescribeConditionalForwardersCommand";
import {
  type DescribeDirectoriesCommandInput,
  type DescribeDirectoriesCommandOutput,
  DescribeDirectoriesCommand,
} from "./commands/DescribeDirectoriesCommand";
import {
  type DescribeDirectoryDataAccessCommandInput,
  type DescribeDirectoryDataAccessCommandOutput,
  DescribeDirectoryDataAccessCommand,
} from "./commands/DescribeDirectoryDataAccessCommand";
import {
  type DescribeDomainControllersCommandInput,
  type DescribeDomainControllersCommandOutput,
  DescribeDomainControllersCommand,
} from "./commands/DescribeDomainControllersCommand";
import {
  type DescribeEventTopicsCommandInput,
  type DescribeEventTopicsCommandOutput,
  DescribeEventTopicsCommand,
} from "./commands/DescribeEventTopicsCommand";
import {
  type DescribeHybridADUpdateCommandInput,
  type DescribeHybridADUpdateCommandOutput,
  DescribeHybridADUpdateCommand,
} from "./commands/DescribeHybridADUpdateCommand";
import {
  type DescribeLDAPSSettingsCommandInput,
  type DescribeLDAPSSettingsCommandOutput,
  DescribeLDAPSSettingsCommand,
} from "./commands/DescribeLDAPSSettingsCommand";
import {
  type DescribeRegionsCommandInput,
  type DescribeRegionsCommandOutput,
  DescribeRegionsCommand,
} from "./commands/DescribeRegionsCommand";
import {
  type DescribeSettingsCommandInput,
  type DescribeSettingsCommandOutput,
  DescribeSettingsCommand,
} from "./commands/DescribeSettingsCommand";
import {
  type DescribeSharedDirectoriesCommandInput,
  type DescribeSharedDirectoriesCommandOutput,
  DescribeSharedDirectoriesCommand,
} from "./commands/DescribeSharedDirectoriesCommand";
import {
  type DescribeSnapshotsCommandInput,
  type DescribeSnapshotsCommandOutput,
  DescribeSnapshotsCommand,
} from "./commands/DescribeSnapshotsCommand";
import {
  type DescribeTrustsCommandInput,
  type DescribeTrustsCommandOutput,
  DescribeTrustsCommand,
} from "./commands/DescribeTrustsCommand";
import {
  type DescribeUpdateDirectoryCommandInput,
  type DescribeUpdateDirectoryCommandOutput,
  DescribeUpdateDirectoryCommand,
} from "./commands/DescribeUpdateDirectoryCommand";
import {
  type DisableCAEnrollmentPolicyCommandInput,
  type DisableCAEnrollmentPolicyCommandOutput,
  DisableCAEnrollmentPolicyCommand,
} from "./commands/DisableCAEnrollmentPolicyCommand";
import {
  type DisableClientAuthenticationCommandInput,
  type DisableClientAuthenticationCommandOutput,
  DisableClientAuthenticationCommand,
} from "./commands/DisableClientAuthenticationCommand";
import {
  type DisableDirectoryDataAccessCommandInput,
  type DisableDirectoryDataAccessCommandOutput,
  DisableDirectoryDataAccessCommand,
} from "./commands/DisableDirectoryDataAccessCommand";
import {
  type DisableLDAPSCommandInput,
  type DisableLDAPSCommandOutput,
  DisableLDAPSCommand,
} from "./commands/DisableLDAPSCommand";
import {
  type DisableRadiusCommandInput,
  type DisableRadiusCommandOutput,
  DisableRadiusCommand,
} from "./commands/DisableRadiusCommand";
import {
  type DisableSsoCommandInput,
  type DisableSsoCommandOutput,
  DisableSsoCommand,
} from "./commands/DisableSsoCommand";
import {
  type EnableCAEnrollmentPolicyCommandInput,
  type EnableCAEnrollmentPolicyCommandOutput,
  EnableCAEnrollmentPolicyCommand,
} from "./commands/EnableCAEnrollmentPolicyCommand";
import {
  type EnableClientAuthenticationCommandInput,
  type EnableClientAuthenticationCommandOutput,
  EnableClientAuthenticationCommand,
} from "./commands/EnableClientAuthenticationCommand";
import {
  type EnableDirectoryDataAccessCommandInput,
  type EnableDirectoryDataAccessCommandOutput,
  EnableDirectoryDataAccessCommand,
} from "./commands/EnableDirectoryDataAccessCommand";
import {
  type EnableLDAPSCommandInput,
  type EnableLDAPSCommandOutput,
  EnableLDAPSCommand,
} from "./commands/EnableLDAPSCommand";
import {
  type EnableRadiusCommandInput,
  type EnableRadiusCommandOutput,
  EnableRadiusCommand,
} from "./commands/EnableRadiusCommand";
import { type EnableSsoCommandInput, type EnableSsoCommandOutput, EnableSsoCommand } from "./commands/EnableSsoCommand";
import {
  type GetDirectoryLimitsCommandInput,
  type GetDirectoryLimitsCommandOutput,
  GetDirectoryLimitsCommand,
} from "./commands/GetDirectoryLimitsCommand";
import {
  type GetSnapshotLimitsCommandInput,
  type GetSnapshotLimitsCommandOutput,
  GetSnapshotLimitsCommand,
} from "./commands/GetSnapshotLimitsCommand";
import {
  type ListADAssessmentsCommandInput,
  type ListADAssessmentsCommandOutput,
  ListADAssessmentsCommand,
} from "./commands/ListADAssessmentsCommand";
import {
  type ListCertificatesCommandInput,
  type ListCertificatesCommandOutput,
  ListCertificatesCommand,
} from "./commands/ListCertificatesCommand";
import {
  type ListIpRoutesCommandInput,
  type ListIpRoutesCommandOutput,
  ListIpRoutesCommand,
} from "./commands/ListIpRoutesCommand";
import {
  type ListLogSubscriptionsCommandInput,
  type ListLogSubscriptionsCommandOutput,
  ListLogSubscriptionsCommand,
} from "./commands/ListLogSubscriptionsCommand";
import {
  type ListSchemaExtensionsCommandInput,
  type ListSchemaExtensionsCommandOutput,
  ListSchemaExtensionsCommand,
} from "./commands/ListSchemaExtensionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RegisterCertificateCommandInput,
  type RegisterCertificateCommandOutput,
  RegisterCertificateCommand,
} from "./commands/RegisterCertificateCommand";
import {
  type RegisterEventTopicCommandInput,
  type RegisterEventTopicCommandOutput,
  RegisterEventTopicCommand,
} from "./commands/RegisterEventTopicCommand";
import {
  type RejectSharedDirectoryCommandInput,
  type RejectSharedDirectoryCommandOutput,
  RejectSharedDirectoryCommand,
} from "./commands/RejectSharedDirectoryCommand";
import {
  type RemoveIpRoutesCommandInput,
  type RemoveIpRoutesCommandOutput,
  RemoveIpRoutesCommand,
} from "./commands/RemoveIpRoutesCommand";
import {
  type RemoveRegionCommandInput,
  type RemoveRegionCommandOutput,
  RemoveRegionCommand,
} from "./commands/RemoveRegionCommand";
import {
  type RemoveTagsFromResourceCommandInput,
  type RemoveTagsFromResourceCommandOutput,
  RemoveTagsFromResourceCommand,
} from "./commands/RemoveTagsFromResourceCommand";
import {
  type ResetUserPasswordCommandInput,
  type ResetUserPasswordCommandOutput,
  ResetUserPasswordCommand,
} from "./commands/ResetUserPasswordCommand";
import {
  type RestoreFromSnapshotCommandInput,
  type RestoreFromSnapshotCommandOutput,
  RestoreFromSnapshotCommand,
} from "./commands/RestoreFromSnapshotCommand";
import {
  type ShareDirectoryCommandInput,
  type ShareDirectoryCommandOutput,
  ShareDirectoryCommand,
} from "./commands/ShareDirectoryCommand";
import {
  type StartADAssessmentCommandInput,
  type StartADAssessmentCommandOutput,
  StartADAssessmentCommand,
} from "./commands/StartADAssessmentCommand";
import {
  type StartSchemaExtensionCommandInput,
  type StartSchemaExtensionCommandOutput,
  StartSchemaExtensionCommand,
} from "./commands/StartSchemaExtensionCommand";
import {
  type UnshareDirectoryCommandInput,
  type UnshareDirectoryCommandOutput,
  UnshareDirectoryCommand,
} from "./commands/UnshareDirectoryCommand";
import {
  type UpdateConditionalForwarderCommandInput,
  type UpdateConditionalForwarderCommandOutput,
  UpdateConditionalForwarderCommand,
} from "./commands/UpdateConditionalForwarderCommand";
import {
  type UpdateDirectorySetupCommandInput,
  type UpdateDirectorySetupCommandOutput,
  UpdateDirectorySetupCommand,
} from "./commands/UpdateDirectorySetupCommand";
import {
  type UpdateHybridADCommandInput,
  type UpdateHybridADCommandOutput,
  UpdateHybridADCommand,
} from "./commands/UpdateHybridADCommand";
import {
  type UpdateNumberOfDomainControllersCommandInput,
  type UpdateNumberOfDomainControllersCommandOutput,
  UpdateNumberOfDomainControllersCommand,
} from "./commands/UpdateNumberOfDomainControllersCommand";
import {
  type UpdateRadiusCommandInput,
  type UpdateRadiusCommandOutput,
  UpdateRadiusCommand,
} from "./commands/UpdateRadiusCommand";
import {
  type UpdateSettingsCommandInput,
  type UpdateSettingsCommandOutput,
  UpdateSettingsCommand,
} from "./commands/UpdateSettingsCommand";
import {
  type UpdateTrustCommandInput,
  type UpdateTrustCommandOutput,
  UpdateTrustCommand,
} from "./commands/UpdateTrustCommand";
import {
  type VerifyTrustCommandInput,
  type VerifyTrustCommandOutput,
  VerifyTrustCommand,
} from "./commands/VerifyTrustCommand";
import { DirectoryServiceClient } from "./DirectoryServiceClient";
import type { DirectoryServiceServiceException } from "./models/DirectoryServiceServiceException";
import {
  paginateDescribeClientAuthenticationSettings,
} from "./pagination/DescribeClientAuthenticationSettingsPaginator";
import { paginateDescribeDirectories } from "./pagination/DescribeDirectoriesPaginator";
import { paginateDescribeDomainControllers } from "./pagination/DescribeDomainControllersPaginator";
import { paginateDescribeLDAPSSettings } from "./pagination/DescribeLDAPSSettingsPaginator";
import { paginateDescribeRegions } from "./pagination/DescribeRegionsPaginator";
import { paginateDescribeSharedDirectories } from "./pagination/DescribeSharedDirectoriesPaginator";
import { paginateDescribeSnapshots } from "./pagination/DescribeSnapshotsPaginator";
import { paginateDescribeTrusts } from "./pagination/DescribeTrustsPaginator";
import { paginateDescribeUpdateDirectory } from "./pagination/DescribeUpdateDirectoryPaginator";
import { paginateListADAssessments } from "./pagination/ListADAssessmentsPaginator";
import { paginateListCertificates } from "./pagination/ListCertificatesPaginator";
import { paginateListIpRoutes } from "./pagination/ListIpRoutesPaginator";
import { paginateListLogSubscriptions } from "./pagination/ListLogSubscriptionsPaginator";
import { paginateListSchemaExtensions } from "./pagination/ListSchemaExtensionsPaginator";
import { paginateListTagsForResource } from "./pagination/ListTagsForResourcePaginator";
import { waitUntilHybridADUpdated } from "./waiters/waitForHybridADUpdated";

const commands = {
  AcceptSharedDirectoryCommand,
  AddIpRoutesCommand,
  AddRegionCommand,
  AddTagsToResourceCommand,
  CancelSchemaExtensionCommand,
  ConnectDirectoryCommand,
  CreateAliasCommand,
  CreateComputerCommand,
  CreateConditionalForwarderCommand,
  CreateDirectoryCommand,
  CreateHybridADCommand,
  CreateLogSubscriptionCommand,
  CreateMicrosoftADCommand,
  CreateSnapshotCommand,
  CreateTrustCommand,
  DeleteADAssessmentCommand,
  DeleteConditionalForwarderCommand,
  DeleteDirectoryCommand,
  DeleteLogSubscriptionCommand,
  DeleteSnapshotCommand,
  DeleteTrustCommand,
  DeregisterCertificateCommand,
  DeregisterEventTopicCommand,
  DescribeADAssessmentCommand,
  DescribeCAEnrollmentPolicyCommand,
  DescribeCertificateCommand,
  DescribeClientAuthenticationSettingsCommand,
  DescribeConditionalForwardersCommand,
  DescribeDirectoriesCommand,
  DescribeDirectoryDataAccessCommand,
  DescribeDomainControllersCommand,
  DescribeEventTopicsCommand,
  DescribeHybridADUpdateCommand,
  DescribeLDAPSSettingsCommand,
  DescribeRegionsCommand,
  DescribeSettingsCommand,
  DescribeSharedDirectoriesCommand,
  DescribeSnapshotsCommand,
  DescribeTrustsCommand,
  DescribeUpdateDirectoryCommand,
  DisableCAEnrollmentPolicyCommand,
  DisableClientAuthenticationCommand,
  DisableDirectoryDataAccessCommand,
  DisableLDAPSCommand,
  DisableRadiusCommand,
  DisableSsoCommand,
  EnableCAEnrollmentPolicyCommand,
  EnableClientAuthenticationCommand,
  EnableDirectoryDataAccessCommand,
  EnableLDAPSCommand,
  EnableRadiusCommand,
  EnableSsoCommand,
  GetDirectoryLimitsCommand,
  GetSnapshotLimitsCommand,
  ListADAssessmentsCommand,
  ListCertificatesCommand,
  ListIpRoutesCommand,
  ListLogSubscriptionsCommand,
  ListSchemaExtensionsCommand,
  ListTagsForResourceCommand,
  RegisterCertificateCommand,
  RegisterEventTopicCommand,
  RejectSharedDirectoryCommand,
  RemoveIpRoutesCommand,
  RemoveRegionCommand,
  RemoveTagsFromResourceCommand,
  ResetUserPasswordCommand,
  RestoreFromSnapshotCommand,
  ShareDirectoryCommand,
  StartADAssessmentCommand,
  StartSchemaExtensionCommand,
  UnshareDirectoryCommand,
  UpdateConditionalForwarderCommand,
  UpdateDirectorySetupCommand,
  UpdateHybridADCommand,
  UpdateNumberOfDomainControllersCommand,
  UpdateRadiusCommand,
  UpdateSettingsCommand,
  UpdateTrustCommand,
  VerifyTrustCommand,
};
const paginators = {
  paginateDescribeClientAuthenticationSettings,
  paginateDescribeDirectories,
  paginateDescribeDomainControllers,
  paginateDescribeLDAPSSettings,
  paginateDescribeRegions,
  paginateDescribeSharedDirectories,
  paginateDescribeSnapshots,
  paginateDescribeTrusts,
  paginateDescribeUpdateDirectory,
  paginateListADAssessments,
  paginateListCertificates,
  paginateListIpRoutes,
  paginateListLogSubscriptions,
  paginateListSchemaExtensions,
  paginateListTagsForResource,
};
const waiters = {
  waitUntilHybridADUpdated,
};

/**
 * @public
 */
export interface DirectoryServiceRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface DirectoryService {
  /**
   * @see {@link AcceptSharedDirectoryCommand}
   */
  acceptSharedDirectory(
    args: AcceptSharedDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<AcceptSharedDirectoryCommandOutput>;
  acceptSharedDirectory(
    args: AcceptSharedDirectoryCommandInput,
    cb: (err: any, data?: AcceptSharedDirectoryCommandOutput) => void
  ): void;
  acceptSharedDirectory(
    args: AcceptSharedDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: AcceptSharedDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link AddIpRoutesCommand}
   */
  addIpRoutes(
    args: AddIpRoutesCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<AddIpRoutesCommandOutput>;
  addIpRoutes(
    args: AddIpRoutesCommandInput,
    cb: (err: any, data?: AddIpRoutesCommandOutput) => void
  ): void;
  addIpRoutes(
    args: AddIpRoutesCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: AddIpRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link AddRegionCommand}
   */
  addRegion(
    args: AddRegionCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<AddRegionCommandOutput>;
  addRegion(
    args: AddRegionCommandInput,
    cb: (err: any, data?: AddRegionCommandOutput) => void
  ): void;
  addRegion(
    args: AddRegionCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: AddRegionCommandOutput) => void
  ): void;

  /**
   * @see {@link AddTagsToResourceCommand}
   */
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<AddTagsToResourceCommandOutput>;
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    cb: (err: any, data?: AddTagsToResourceCommandOutput) => void
  ): void;
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: AddTagsToResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelSchemaExtensionCommand}
   */
  cancelSchemaExtension(
    args: CancelSchemaExtensionCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CancelSchemaExtensionCommandOutput>;
  cancelSchemaExtension(
    args: CancelSchemaExtensionCommandInput,
    cb: (err: any, data?: CancelSchemaExtensionCommandOutput) => void
  ): void;
  cancelSchemaExtension(
    args: CancelSchemaExtensionCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CancelSchemaExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link ConnectDirectoryCommand}
   */
  connectDirectory(
    args: ConnectDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ConnectDirectoryCommandOutput>;
  connectDirectory(
    args: ConnectDirectoryCommandInput,
    cb: (err: any, data?: ConnectDirectoryCommandOutput) => void
  ): void;
  connectDirectory(
    args: ConnectDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ConnectDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAliasCommand}
   */
  createAlias(
    args: CreateAliasCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateAliasCommandOutput>;
  createAlias(
    args: CreateAliasCommandInput,
    cb: (err: any, data?: CreateAliasCommandOutput) => void
  ): void;
  createAlias(
    args: CreateAliasCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateComputerCommand}
   */
  createComputer(
    args: CreateComputerCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateComputerCommandOutput>;
  createComputer(
    args: CreateComputerCommandInput,
    cb: (err: any, data?: CreateComputerCommandOutput) => void
  ): void;
  createComputer(
    args: CreateComputerCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateComputerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConditionalForwarderCommand}
   */
  createConditionalForwarder(
    args: CreateConditionalForwarderCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateConditionalForwarderCommandOutput>;
  createConditionalForwarder(
    args: CreateConditionalForwarderCommandInput,
    cb: (err: any, data?: CreateConditionalForwarderCommandOutput) => void
  ): void;
  createConditionalForwarder(
    args: CreateConditionalForwarderCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateConditionalForwarderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDirectoryCommand}
   */
  createDirectory(
    args: CreateDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateDirectoryCommandOutput>;
  createDirectory(
    args: CreateDirectoryCommandInput,
    cb: (err: any, data?: CreateDirectoryCommandOutput) => void
  ): void;
  createDirectory(
    args: CreateDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHybridADCommand}
   */
  createHybridAD(
    args: CreateHybridADCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateHybridADCommandOutput>;
  createHybridAD(
    args: CreateHybridADCommandInput,
    cb: (err: any, data?: CreateHybridADCommandOutput) => void
  ): void;
  createHybridAD(
    args: CreateHybridADCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateHybridADCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLogSubscriptionCommand}
   */
  createLogSubscription(
    args: CreateLogSubscriptionCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateLogSubscriptionCommandOutput>;
  createLogSubscription(
    args: CreateLogSubscriptionCommandInput,
    cb: (err: any, data?: CreateLogSubscriptionCommandOutput) => void
  ): void;
  createLogSubscription(
    args: CreateLogSubscriptionCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateLogSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMicrosoftADCommand}
   */
  createMicrosoftAD(
    args: CreateMicrosoftADCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateMicrosoftADCommandOutput>;
  createMicrosoftAD(
    args: CreateMicrosoftADCommandInput,
    cb: (err: any, data?: CreateMicrosoftADCommandOutput) => void
  ): void;
  createMicrosoftAD(
    args: CreateMicrosoftADCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateMicrosoftADCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotCommand}
   */
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateSnapshotCommandOutput>;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrustCommand}
   */
  createTrust(
    args: CreateTrustCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<CreateTrustCommandOutput>;
  createTrust(
    args: CreateTrustCommandInput,
    cb: (err: any, data?: CreateTrustCommandOutput) => void
  ): void;
  createTrust(
    args: CreateTrustCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: CreateTrustCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteADAssessmentCommand}
   */
  deleteADAssessment(
    args: DeleteADAssessmentCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeleteADAssessmentCommandOutput>;
  deleteADAssessment(
    args: DeleteADAssessmentCommandInput,
    cb: (err: any, data?: DeleteADAssessmentCommandOutput) => void
  ): void;
  deleteADAssessment(
    args: DeleteADAssessmentCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeleteADAssessmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConditionalForwarderCommand}
   */
  deleteConditionalForwarder(
    args: DeleteConditionalForwarderCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeleteConditionalForwarderCommandOutput>;
  deleteConditionalForwarder(
    args: DeleteConditionalForwarderCommandInput,
    cb: (err: any, data?: DeleteConditionalForwarderCommandOutput) => void
  ): void;
  deleteConditionalForwarder(
    args: DeleteConditionalForwarderCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeleteConditionalForwarderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDirectoryCommand}
   */
  deleteDirectory(
    args: DeleteDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeleteDirectoryCommandOutput>;
  deleteDirectory(
    args: DeleteDirectoryCommandInput,
    cb: (err: any, data?: DeleteDirectoryCommandOutput) => void
  ): void;
  deleteDirectory(
    args: DeleteDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeleteDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLogSubscriptionCommand}
   */
  deleteLogSubscription(
    args: DeleteLogSubscriptionCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeleteLogSubscriptionCommandOutput>;
  deleteLogSubscription(
    args: DeleteLogSubscriptionCommandInput,
    cb: (err: any, data?: DeleteLogSubscriptionCommandOutput) => void
  ): void;
  deleteLogSubscription(
    args: DeleteLogSubscriptionCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeleteLogSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapshotCommand}
   */
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeleteSnapshotCommandOutput>;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrustCommand}
   */
  deleteTrust(
    args: DeleteTrustCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeleteTrustCommandOutput>;
  deleteTrust(
    args: DeleteTrustCommandInput,
    cb: (err: any, data?: DeleteTrustCommandOutput) => void
  ): void;
  deleteTrust(
    args: DeleteTrustCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeleteTrustCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterCertificateCommand}
   */
  deregisterCertificate(
    args: DeregisterCertificateCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeregisterCertificateCommandOutput>;
  deregisterCertificate(
    args: DeregisterCertificateCommandInput,
    cb: (err: any, data?: DeregisterCertificateCommandOutput) => void
  ): void;
  deregisterCertificate(
    args: DeregisterCertificateCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeregisterCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterEventTopicCommand}
   */
  deregisterEventTopic(
    args: DeregisterEventTopicCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DeregisterEventTopicCommandOutput>;
  deregisterEventTopic(
    args: DeregisterEventTopicCommandInput,
    cb: (err: any, data?: DeregisterEventTopicCommandOutput) => void
  ): void;
  deregisterEventTopic(
    args: DeregisterEventTopicCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DeregisterEventTopicCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeADAssessmentCommand}
   */
  describeADAssessment(
    args: DescribeADAssessmentCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeADAssessmentCommandOutput>;
  describeADAssessment(
    args: DescribeADAssessmentCommandInput,
    cb: (err: any, data?: DescribeADAssessmentCommandOutput) => void
  ): void;
  describeADAssessment(
    args: DescribeADAssessmentCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeADAssessmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCAEnrollmentPolicyCommand}
   */
  describeCAEnrollmentPolicy(
    args: DescribeCAEnrollmentPolicyCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeCAEnrollmentPolicyCommandOutput>;
  describeCAEnrollmentPolicy(
    args: DescribeCAEnrollmentPolicyCommandInput,
    cb: (err: any, data?: DescribeCAEnrollmentPolicyCommandOutput) => void
  ): void;
  describeCAEnrollmentPolicy(
    args: DescribeCAEnrollmentPolicyCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeCAEnrollmentPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCertificateCommand}
   */
  describeCertificate(
    args: DescribeCertificateCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeCertificateCommandOutput>;
  describeCertificate(
    args: DescribeCertificateCommandInput,
    cb: (err: any, data?: DescribeCertificateCommandOutput) => void
  ): void;
  describeCertificate(
    args: DescribeCertificateCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientAuthenticationSettingsCommand}
   */
  describeClientAuthenticationSettings(
    args: DescribeClientAuthenticationSettingsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeClientAuthenticationSettingsCommandOutput>;
  describeClientAuthenticationSettings(
    args: DescribeClientAuthenticationSettingsCommandInput,
    cb: (err: any, data?: DescribeClientAuthenticationSettingsCommandOutput) => void
  ): void;
  describeClientAuthenticationSettings(
    args: DescribeClientAuthenticationSettingsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeClientAuthenticationSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConditionalForwardersCommand}
   */
  describeConditionalForwarders(
    args: DescribeConditionalForwardersCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeConditionalForwardersCommandOutput>;
  describeConditionalForwarders(
    args: DescribeConditionalForwardersCommandInput,
    cb: (err: any, data?: DescribeConditionalForwardersCommandOutput) => void
  ): void;
  describeConditionalForwarders(
    args: DescribeConditionalForwardersCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeConditionalForwardersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDirectoriesCommand}
   */
  describeDirectories(): Promise<DescribeDirectoriesCommandOutput>;
  describeDirectories(
    args: DescribeDirectoriesCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeDirectoriesCommandOutput>;
  describeDirectories(
    args: DescribeDirectoriesCommandInput,
    cb: (err: any, data?: DescribeDirectoriesCommandOutput) => void
  ): void;
  describeDirectories(
    args: DescribeDirectoriesCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeDirectoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDirectoryDataAccessCommand}
   */
  describeDirectoryDataAccess(
    args: DescribeDirectoryDataAccessCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeDirectoryDataAccessCommandOutput>;
  describeDirectoryDataAccess(
    args: DescribeDirectoryDataAccessCommandInput,
    cb: (err: any, data?: DescribeDirectoryDataAccessCommandOutput) => void
  ): void;
  describeDirectoryDataAccess(
    args: DescribeDirectoryDataAccessCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeDirectoryDataAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainControllersCommand}
   */
  describeDomainControllers(
    args: DescribeDomainControllersCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeDomainControllersCommandOutput>;
  describeDomainControllers(
    args: DescribeDomainControllersCommandInput,
    cb: (err: any, data?: DescribeDomainControllersCommandOutput) => void
  ): void;
  describeDomainControllers(
    args: DescribeDomainControllersCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeDomainControllersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEventTopicsCommand}
   */
  describeEventTopics(): Promise<DescribeEventTopicsCommandOutput>;
  describeEventTopics(
    args: DescribeEventTopicsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeEventTopicsCommandOutput>;
  describeEventTopics(
    args: DescribeEventTopicsCommandInput,
    cb: (err: any, data?: DescribeEventTopicsCommandOutput) => void
  ): void;
  describeEventTopics(
    args: DescribeEventTopicsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeEventTopicsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHybridADUpdateCommand}
   */
  describeHybridADUpdate(
    args: DescribeHybridADUpdateCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeHybridADUpdateCommandOutput>;
  describeHybridADUpdate(
    args: DescribeHybridADUpdateCommandInput,
    cb: (err: any, data?: DescribeHybridADUpdateCommandOutput) => void
  ): void;
  describeHybridADUpdate(
    args: DescribeHybridADUpdateCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeHybridADUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLDAPSSettingsCommand}
   */
  describeLDAPSSettings(
    args: DescribeLDAPSSettingsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeLDAPSSettingsCommandOutput>;
  describeLDAPSSettings(
    args: DescribeLDAPSSettingsCommandInput,
    cb: (err: any, data?: DescribeLDAPSSettingsCommandOutput) => void
  ): void;
  describeLDAPSSettings(
    args: DescribeLDAPSSettingsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeLDAPSSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRegionsCommand}
   */
  describeRegions(
    args: DescribeRegionsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeRegionsCommandOutput>;
  describeRegions(
    args: DescribeRegionsCommandInput,
    cb: (err: any, data?: DescribeRegionsCommandOutput) => void
  ): void;
  describeRegions(
    args: DescribeRegionsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeRegionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSettingsCommand}
   */
  describeSettings(
    args: DescribeSettingsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeSettingsCommandOutput>;
  describeSettings(
    args: DescribeSettingsCommandInput,
    cb: (err: any, data?: DescribeSettingsCommandOutput) => void
  ): void;
  describeSettings(
    args: DescribeSettingsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSharedDirectoriesCommand}
   */
  describeSharedDirectories(
    args: DescribeSharedDirectoriesCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeSharedDirectoriesCommandOutput>;
  describeSharedDirectories(
    args: DescribeSharedDirectoriesCommandInput,
    cb: (err: any, data?: DescribeSharedDirectoriesCommandOutput) => void
  ): void;
  describeSharedDirectories(
    args: DescribeSharedDirectoriesCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeSharedDirectoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotsCommand}
   */
  describeSnapshots(): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrustsCommand}
   */
  describeTrusts(): Promise<DescribeTrustsCommandOutput>;
  describeTrusts(
    args: DescribeTrustsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeTrustsCommandOutput>;
  describeTrusts(
    args: DescribeTrustsCommandInput,
    cb: (err: any, data?: DescribeTrustsCommandOutput) => void
  ): void;
  describeTrusts(
    args: DescribeTrustsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeTrustsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUpdateDirectoryCommand}
   */
  describeUpdateDirectory(
    args: DescribeUpdateDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DescribeUpdateDirectoryCommandOutput>;
  describeUpdateDirectory(
    args: DescribeUpdateDirectoryCommandInput,
    cb: (err: any, data?: DescribeUpdateDirectoryCommandOutput) => void
  ): void;
  describeUpdateDirectory(
    args: DescribeUpdateDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DescribeUpdateDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableCAEnrollmentPolicyCommand}
   */
  disableCAEnrollmentPolicy(
    args: DisableCAEnrollmentPolicyCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DisableCAEnrollmentPolicyCommandOutput>;
  disableCAEnrollmentPolicy(
    args: DisableCAEnrollmentPolicyCommandInput,
    cb: (err: any, data?: DisableCAEnrollmentPolicyCommandOutput) => void
  ): void;
  disableCAEnrollmentPolicy(
    args: DisableCAEnrollmentPolicyCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DisableCAEnrollmentPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableClientAuthenticationCommand}
   */
  disableClientAuthentication(
    args: DisableClientAuthenticationCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DisableClientAuthenticationCommandOutput>;
  disableClientAuthentication(
    args: DisableClientAuthenticationCommandInput,
    cb: (err: any, data?: DisableClientAuthenticationCommandOutput) => void
  ): void;
  disableClientAuthentication(
    args: DisableClientAuthenticationCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DisableClientAuthenticationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableDirectoryDataAccessCommand}
   */
  disableDirectoryDataAccess(
    args: DisableDirectoryDataAccessCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DisableDirectoryDataAccessCommandOutput>;
  disableDirectoryDataAccess(
    args: DisableDirectoryDataAccessCommandInput,
    cb: (err: any, data?: DisableDirectoryDataAccessCommandOutput) => void
  ): void;
  disableDirectoryDataAccess(
    args: DisableDirectoryDataAccessCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DisableDirectoryDataAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableLDAPSCommand}
   */
  disableLDAPS(
    args: DisableLDAPSCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DisableLDAPSCommandOutput>;
  disableLDAPS(
    args: DisableLDAPSCommandInput,
    cb: (err: any, data?: DisableLDAPSCommandOutput) => void
  ): void;
  disableLDAPS(
    args: DisableLDAPSCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DisableLDAPSCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableRadiusCommand}
   */
  disableRadius(
    args: DisableRadiusCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DisableRadiusCommandOutput>;
  disableRadius(
    args: DisableRadiusCommandInput,
    cb: (err: any, data?: DisableRadiusCommandOutput) => void
  ): void;
  disableRadius(
    args: DisableRadiusCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DisableRadiusCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableSsoCommand}
   */
  disableSso(
    args: DisableSsoCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<DisableSsoCommandOutput>;
  disableSso(
    args: DisableSsoCommandInput,
    cb: (err: any, data?: DisableSsoCommandOutput) => void
  ): void;
  disableSso(
    args: DisableSsoCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: DisableSsoCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableCAEnrollmentPolicyCommand}
   */
  enableCAEnrollmentPolicy(
    args: EnableCAEnrollmentPolicyCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<EnableCAEnrollmentPolicyCommandOutput>;
  enableCAEnrollmentPolicy(
    args: EnableCAEnrollmentPolicyCommandInput,
    cb: (err: any, data?: EnableCAEnrollmentPolicyCommandOutput) => void
  ): void;
  enableCAEnrollmentPolicy(
    args: EnableCAEnrollmentPolicyCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: EnableCAEnrollmentPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableClientAuthenticationCommand}
   */
  enableClientAuthentication(
    args: EnableClientAuthenticationCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<EnableClientAuthenticationCommandOutput>;
  enableClientAuthentication(
    args: EnableClientAuthenticationCommandInput,
    cb: (err: any, data?: EnableClientAuthenticationCommandOutput) => void
  ): void;
  enableClientAuthentication(
    args: EnableClientAuthenticationCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: EnableClientAuthenticationCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableDirectoryDataAccessCommand}
   */
  enableDirectoryDataAccess(
    args: EnableDirectoryDataAccessCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<EnableDirectoryDataAccessCommandOutput>;
  enableDirectoryDataAccess(
    args: EnableDirectoryDataAccessCommandInput,
    cb: (err: any, data?: EnableDirectoryDataAccessCommandOutput) => void
  ): void;
  enableDirectoryDataAccess(
    args: EnableDirectoryDataAccessCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: EnableDirectoryDataAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableLDAPSCommand}
   */
  enableLDAPS(
    args: EnableLDAPSCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<EnableLDAPSCommandOutput>;
  enableLDAPS(
    args: EnableLDAPSCommandInput,
    cb: (err: any, data?: EnableLDAPSCommandOutput) => void
  ): void;
  enableLDAPS(
    args: EnableLDAPSCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: EnableLDAPSCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableRadiusCommand}
   */
  enableRadius(
    args: EnableRadiusCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<EnableRadiusCommandOutput>;
  enableRadius(
    args: EnableRadiusCommandInput,
    cb: (err: any, data?: EnableRadiusCommandOutput) => void
  ): void;
  enableRadius(
    args: EnableRadiusCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: EnableRadiusCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableSsoCommand}
   */
  enableSso(
    args: EnableSsoCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<EnableSsoCommandOutput>;
  enableSso(
    args: EnableSsoCommandInput,
    cb: (err: any, data?: EnableSsoCommandOutput) => void
  ): void;
  enableSso(
    args: EnableSsoCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: EnableSsoCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDirectoryLimitsCommand}
   */
  getDirectoryLimits(): Promise<GetDirectoryLimitsCommandOutput>;
  getDirectoryLimits(
    args: GetDirectoryLimitsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<GetDirectoryLimitsCommandOutput>;
  getDirectoryLimits(
    args: GetDirectoryLimitsCommandInput,
    cb: (err: any, data?: GetDirectoryLimitsCommandOutput) => void
  ): void;
  getDirectoryLimits(
    args: GetDirectoryLimitsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: GetDirectoryLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSnapshotLimitsCommand}
   */
  getSnapshotLimits(
    args: GetSnapshotLimitsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<GetSnapshotLimitsCommandOutput>;
  getSnapshotLimits(
    args: GetSnapshotLimitsCommandInput,
    cb: (err: any, data?: GetSnapshotLimitsCommandOutput) => void
  ): void;
  getSnapshotLimits(
    args: GetSnapshotLimitsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: GetSnapshotLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListADAssessmentsCommand}
   */
  listADAssessments(): Promise<ListADAssessmentsCommandOutput>;
  listADAssessments(
    args: ListADAssessmentsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ListADAssessmentsCommandOutput>;
  listADAssessments(
    args: ListADAssessmentsCommandInput,
    cb: (err: any, data?: ListADAssessmentsCommandOutput) => void
  ): void;
  listADAssessments(
    args: ListADAssessmentsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ListADAssessmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificatesCommand}
   */
  listCertificates(
    args: ListCertificatesCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ListCertificatesCommandOutput>;
  listCertificates(
    args: ListCertificatesCommandInput,
    cb: (err: any, data?: ListCertificatesCommandOutput) => void
  ): void;
  listCertificates(
    args: ListCertificatesCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ListCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIpRoutesCommand}
   */
  listIpRoutes(
    args: ListIpRoutesCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ListIpRoutesCommandOutput>;
  listIpRoutes(
    args: ListIpRoutesCommandInput,
    cb: (err: any, data?: ListIpRoutesCommandOutput) => void
  ): void;
  listIpRoutes(
    args: ListIpRoutesCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ListIpRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLogSubscriptionsCommand}
   */
  listLogSubscriptions(): Promise<ListLogSubscriptionsCommandOutput>;
  listLogSubscriptions(
    args: ListLogSubscriptionsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ListLogSubscriptionsCommandOutput>;
  listLogSubscriptions(
    args: ListLogSubscriptionsCommandInput,
    cb: (err: any, data?: ListLogSubscriptionsCommandOutput) => void
  ): void;
  listLogSubscriptions(
    args: ListLogSubscriptionsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ListLogSubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSchemaExtensionsCommand}
   */
  listSchemaExtensions(
    args: ListSchemaExtensionsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ListSchemaExtensionsCommandOutput>;
  listSchemaExtensions(
    args: ListSchemaExtensionsCommandInput,
    cb: (err: any, data?: ListSchemaExtensionsCommandOutput) => void
  ): void;
  listSchemaExtensions(
    args: ListSchemaExtensionsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ListSchemaExtensionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterCertificateCommand}
   */
  registerCertificate(
    args: RegisterCertificateCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<RegisterCertificateCommandOutput>;
  registerCertificate(
    args: RegisterCertificateCommandInput,
    cb: (err: any, data?: RegisterCertificateCommandOutput) => void
  ): void;
  registerCertificate(
    args: RegisterCertificateCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: RegisterCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterEventTopicCommand}
   */
  registerEventTopic(
    args: RegisterEventTopicCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<RegisterEventTopicCommandOutput>;
  registerEventTopic(
    args: RegisterEventTopicCommandInput,
    cb: (err: any, data?: RegisterEventTopicCommandOutput) => void
  ): void;
  registerEventTopic(
    args: RegisterEventTopicCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: RegisterEventTopicCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectSharedDirectoryCommand}
   */
  rejectSharedDirectory(
    args: RejectSharedDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<RejectSharedDirectoryCommandOutput>;
  rejectSharedDirectory(
    args: RejectSharedDirectoryCommandInput,
    cb: (err: any, data?: RejectSharedDirectoryCommandOutput) => void
  ): void;
  rejectSharedDirectory(
    args: RejectSharedDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: RejectSharedDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveIpRoutesCommand}
   */
  removeIpRoutes(
    args: RemoveIpRoutesCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<RemoveIpRoutesCommandOutput>;
  removeIpRoutes(
    args: RemoveIpRoutesCommandInput,
    cb: (err: any, data?: RemoveIpRoutesCommandOutput) => void
  ): void;
  removeIpRoutes(
    args: RemoveIpRoutesCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: RemoveIpRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveRegionCommand}
   */
  removeRegion(
    args: RemoveRegionCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<RemoveRegionCommandOutput>;
  removeRegion(
    args: RemoveRegionCommandInput,
    cb: (err: any, data?: RemoveRegionCommandOutput) => void
  ): void;
  removeRegion(
    args: RemoveRegionCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: RemoveRegionCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveTagsFromResourceCommand}
   */
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<RemoveTagsFromResourceCommandOutput>;
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    cb: (err: any, data?: RemoveTagsFromResourceCommandOutput) => void
  ): void;
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: RemoveTagsFromResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetUserPasswordCommand}
   */
  resetUserPassword(
    args: ResetUserPasswordCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ResetUserPasswordCommandOutput>;
  resetUserPassword(
    args: ResetUserPasswordCommandInput,
    cb: (err: any, data?: ResetUserPasswordCommandOutput) => void
  ): void;
  resetUserPassword(
    args: ResetUserPasswordCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ResetUserPasswordCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreFromSnapshotCommand}
   */
  restoreFromSnapshot(
    args: RestoreFromSnapshotCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<RestoreFromSnapshotCommandOutput>;
  restoreFromSnapshot(
    args: RestoreFromSnapshotCommandInput,
    cb: (err: any, data?: RestoreFromSnapshotCommandOutput) => void
  ): void;
  restoreFromSnapshot(
    args: RestoreFromSnapshotCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: RestoreFromSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link ShareDirectoryCommand}
   */
  shareDirectory(
    args: ShareDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<ShareDirectoryCommandOutput>;
  shareDirectory(
    args: ShareDirectoryCommandInput,
    cb: (err: any, data?: ShareDirectoryCommandOutput) => void
  ): void;
  shareDirectory(
    args: ShareDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: ShareDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link StartADAssessmentCommand}
   */
  startADAssessment(): Promise<StartADAssessmentCommandOutput>;
  startADAssessment(
    args: StartADAssessmentCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<StartADAssessmentCommandOutput>;
  startADAssessment(
    args: StartADAssessmentCommandInput,
    cb: (err: any, data?: StartADAssessmentCommandOutput) => void
  ): void;
  startADAssessment(
    args: StartADAssessmentCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: StartADAssessmentCommandOutput) => void
  ): void;

  /**
   * @see {@link StartSchemaExtensionCommand}
   */
  startSchemaExtension(
    args: StartSchemaExtensionCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<StartSchemaExtensionCommandOutput>;
  startSchemaExtension(
    args: StartSchemaExtensionCommandInput,
    cb: (err: any, data?: StartSchemaExtensionCommandOutput) => void
  ): void;
  startSchemaExtension(
    args: StartSchemaExtensionCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: StartSchemaExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link UnshareDirectoryCommand}
   */
  unshareDirectory(
    args: UnshareDirectoryCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UnshareDirectoryCommandOutput>;
  unshareDirectory(
    args: UnshareDirectoryCommandInput,
    cb: (err: any, data?: UnshareDirectoryCommandOutput) => void
  ): void;
  unshareDirectory(
    args: UnshareDirectoryCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UnshareDirectoryCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConditionalForwarderCommand}
   */
  updateConditionalForwarder(
    args: UpdateConditionalForwarderCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UpdateConditionalForwarderCommandOutput>;
  updateConditionalForwarder(
    args: UpdateConditionalForwarderCommandInput,
    cb: (err: any, data?: UpdateConditionalForwarderCommandOutput) => void
  ): void;
  updateConditionalForwarder(
    args: UpdateConditionalForwarderCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UpdateConditionalForwarderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDirectorySetupCommand}
   */
  updateDirectorySetup(
    args: UpdateDirectorySetupCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UpdateDirectorySetupCommandOutput>;
  updateDirectorySetup(
    args: UpdateDirectorySetupCommandInput,
    cb: (err: any, data?: UpdateDirectorySetupCommandOutput) => void
  ): void;
  updateDirectorySetup(
    args: UpdateDirectorySetupCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UpdateDirectorySetupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHybridADCommand}
   */
  updateHybridAD(
    args: UpdateHybridADCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UpdateHybridADCommandOutput>;
  updateHybridAD(
    args: UpdateHybridADCommandInput,
    cb: (err: any, data?: UpdateHybridADCommandOutput) => void
  ): void;
  updateHybridAD(
    args: UpdateHybridADCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UpdateHybridADCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNumberOfDomainControllersCommand}
   */
  updateNumberOfDomainControllers(
    args: UpdateNumberOfDomainControllersCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UpdateNumberOfDomainControllersCommandOutput>;
  updateNumberOfDomainControllers(
    args: UpdateNumberOfDomainControllersCommandInput,
    cb: (err: any, data?: UpdateNumberOfDomainControllersCommandOutput) => void
  ): void;
  updateNumberOfDomainControllers(
    args: UpdateNumberOfDomainControllersCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UpdateNumberOfDomainControllersCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRadiusCommand}
   */
  updateRadius(
    args: UpdateRadiusCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UpdateRadiusCommandOutput>;
  updateRadius(
    args: UpdateRadiusCommandInput,
    cb: (err: any, data?: UpdateRadiusCommandOutput) => void
  ): void;
  updateRadius(
    args: UpdateRadiusCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UpdateRadiusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSettingsCommand}
   */
  updateSettings(
    args: UpdateSettingsCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UpdateSettingsCommandOutput>;
  updateSettings(
    args: UpdateSettingsCommandInput,
    cb: (err: any, data?: UpdateSettingsCommandOutput) => void
  ): void;
  updateSettings(
    args: UpdateSettingsCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UpdateSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrustCommand}
   */
  updateTrust(
    args: UpdateTrustCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<UpdateTrustCommandOutput>;
  updateTrust(
    args: UpdateTrustCommandInput,
    cb: (err: any, data?: UpdateTrustCommandOutput) => void
  ): void;
  updateTrust(
    args: UpdateTrustCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: UpdateTrustCommandOutput) => void
  ): void;

  /**
   * @see {@link VerifyTrustCommand}
   */
  verifyTrust(
    args: VerifyTrustCommandInput,
    options?: DirectoryServiceRequestOptions
  ): Promise<VerifyTrustCommandOutput>;
  verifyTrust(
    args: VerifyTrustCommandInput,
    cb: (err: any, data?: VerifyTrustCommandOutput) => void
  ): void;
  verifyTrust(
    args: VerifyTrustCommandInput,
    options: DirectoryServiceRequestOptions,
    cb: (err: any, data?: VerifyTrustCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientAuthenticationSettingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClientAuthenticationSettingsCommandOutput}.
   */
  paginateDescribeClientAuthenticationSettings(
    args: DescribeClientAuthenticationSettingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClientAuthenticationSettingsCommandOutput, NonNullable<DescribeClientAuthenticationSettingsCommandOutput["ClientAuthenticationSettingsInfo"]>[number]>;

  /**
   * @see {@link DescribeDirectoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeDirectoriesCommandOutput}.
   */
  paginateDescribeDirectories(
    args?: DescribeDirectoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeDirectoriesCommandOutput, NonNullable<DescribeDirectoriesCommandOutput["DirectoryDescriptions"]>[number]>;

  /**
   * @see {@link DescribeDomainControllersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeDomainControllersCommandOutput}.
   */
  paginateDescribeDomainControllers(
    args: DescribeDomainControllersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeDomainControllersCommandOutput>;

  /**
   * @see {@link DescribeLDAPSSettingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLDAPSSettingsCommandOutput}.
   */
  paginateDescribeLDAPSSettings(
    args: DescribeLDAPSSettingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLDAPSSettingsCommandOutput, NonNullable<DescribeLDAPSSettingsCommandOutput["LDAPSSettingsInfo"]>[number]>;

  /**
   * @see {@link DescribeRegionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeRegionsCommandOutput}.
   */
  paginateDescribeRegions(
    args: DescribeRegionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeRegionsCommandOutput, NonNullable<DescribeRegionsCommandOutput["RegionsDescription"]>[number]>;

  /**
   * @see {@link DescribeSharedDirectoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSharedDirectoriesCommandOutput}.
   */
  paginateDescribeSharedDirectories(
    args: DescribeSharedDirectoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSharedDirectoriesCommandOutput, NonNullable<DescribeSharedDirectoriesCommandOutput["SharedDirectories"]>[number]>;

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
   * @see {@link DescribeTrustsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTrustsCommandOutput}.
   */
  paginateDescribeTrusts(
    args?: DescribeTrustsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTrustsCommandOutput, NonNullable<DescribeTrustsCommandOutput["Trusts"]>[number]>;

  /**
   * @see {@link DescribeUpdateDirectoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeUpdateDirectoryCommandOutput}.
   */
  paginateDescribeUpdateDirectory(
    args: DescribeUpdateDirectoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeUpdateDirectoryCommandOutput, NonNullable<DescribeUpdateDirectoryCommandOutput["UpdateActivities"]>[number]>;

  /**
   * @see {@link ListADAssessmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListADAssessmentsCommandOutput}.
   */
  paginateListADAssessments(
    args?: ListADAssessmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListADAssessmentsCommandOutput, NonNullable<ListADAssessmentsCommandOutput["Assessments"]>[number]>;

  /**
   * @see {@link ListCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificatesCommandOutput}.
   */
  paginateListCertificates(
    args: ListCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificatesCommandOutput, NonNullable<ListCertificatesCommandOutput["CertificatesInfo"]>[number]>;

  /**
   * @see {@link ListIpRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIpRoutesCommandOutput}.
   */
  paginateListIpRoutes(
    args: ListIpRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIpRoutesCommandOutput, NonNullable<ListIpRoutesCommandOutput["IpRoutesInfo"]>[number]>;

  /**
   * @see {@link ListLogSubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLogSubscriptionsCommandOutput}.
   */
  paginateListLogSubscriptions(
    args?: ListLogSubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLogSubscriptionsCommandOutput, NonNullable<ListLogSubscriptionsCommandOutput["LogSubscriptions"]>[number]>;

  /**
   * @see {@link ListSchemaExtensionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSchemaExtensionsCommandOutput}.
   */
  paginateListSchemaExtensions(
    args: ListSchemaExtensionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSchemaExtensionsCommandOutput, NonNullable<ListSchemaExtensionsCommandOutput["SchemaExtensionsInfo"]>[number]>;

  /**
   * @see {@link ListTagsForResourceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTagsForResourceCommandOutput}.
   */
  paginateListTagsForResource(
    args: ListTagsForResourceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTagsForResourceCommandOutput, NonNullable<ListTagsForResourceCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link DescribeHybridADUpdateCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilHybridADUpdated(
    args: DescribeHybridADUpdateCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<DirectoryService>, "client">
  ): Promise<WaiterResult<DescribeHybridADUpdateCommandOutput>>;
}

/**
 * Directory Service
 *
 * Directory Service is a web service that makes it easy for you to setup and run directories in the Amazon Web Services cloud, or connect
 * your Amazon Web Services resources with an existing self-managed Microsoft Active Directory. This guide provides detailed information
 * about Directory Service operations, data types, parameters, and errors. For information about Directory Services features, see
 * [Directory Service](https://aws.amazon.com/directoryservice/) and the [Directory Service Administration
 * Guide](http://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html).
 *
 * > **Note:** Amazon Web Services provides SDKs that consist of libraries and sample code for various programming languages and platforms
 * > (Java, Ruby, .Net, iOS, Android, etc.). The SDKs provide a convenient way to create programmatic access to Directory Service and
 * > other Amazon Web Services services. For more information about the Amazon Web Services SDKs, including how to download and install
 * > them, see [Tools for Amazon Web Services](http://aws.amazon.com/tools/).
 *
 * @public
 */
export class DirectoryService extends DirectoryServiceClient implements DirectoryService {}
createAggregatedClient(commands, DirectoryService, { paginators, waiters });
