// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AcceptConnectionInvitationCommandInput,
  type AcceptConnectionInvitationCommandOutput,
  AcceptConnectionInvitationCommand,
} from "./commands/AcceptConnectionInvitationCommand";
import {
  type AssociateAwsTrainingCertificationEmailDomainCommandInput,
  type AssociateAwsTrainingCertificationEmailDomainCommandOutput,
  AssociateAwsTrainingCertificationEmailDomainCommand,
} from "./commands/AssociateAwsTrainingCertificationEmailDomainCommand";
import {
  type AssociateBusinessPlanCommandInput,
  type AssociateBusinessPlanCommandOutput,
  AssociateBusinessPlanCommand,
} from "./commands/AssociateBusinessPlanCommand";
import {
  type CancelBusinessPlanCommandInput,
  type CancelBusinessPlanCommandOutput,
  CancelBusinessPlanCommand,
} from "./commands/CancelBusinessPlanCommand";
import {
  type CancelBusinessPlanSubmissionTaskCommandInput,
  type CancelBusinessPlanSubmissionTaskCommandOutput,
  CancelBusinessPlanSubmissionTaskCommand,
} from "./commands/CancelBusinessPlanSubmissionTaskCommand";
import {
  type CancelConnectionCommandInput,
  type CancelConnectionCommandOutput,
  CancelConnectionCommand,
} from "./commands/CancelConnectionCommand";
import {
  type CancelConnectionInvitationCommandInput,
  type CancelConnectionInvitationCommandOutput,
  CancelConnectionInvitationCommand,
} from "./commands/CancelConnectionInvitationCommand";
import {
  type CancelProfileUpdateTaskCommandInput,
  type CancelProfileUpdateTaskCommandOutput,
  CancelProfileUpdateTaskCommand,
} from "./commands/CancelProfileUpdateTaskCommand";
import {
  type CreateBusinessPlanCommandInput,
  type CreateBusinessPlanCommandOutput,
  CreateBusinessPlanCommand,
} from "./commands/CreateBusinessPlanCommand";
import {
  type CreateBusinessPlanItemCommandInput,
  type CreateBusinessPlanItemCommandOutput,
  CreateBusinessPlanItemCommand,
} from "./commands/CreateBusinessPlanItemCommand";
import {
  type CreateConnectionInvitationCommandInput,
  type CreateConnectionInvitationCommandOutput,
  CreateConnectionInvitationCommand,
} from "./commands/CreateConnectionInvitationCommand";
import {
  type CreatePartnerCommandInput,
  type CreatePartnerCommandOutput,
  CreatePartnerCommand,
} from "./commands/CreatePartnerCommand";
import {
  type DeleteBusinessPlanAttachmentCommandInput,
  type DeleteBusinessPlanAttachmentCommandOutput,
  DeleteBusinessPlanAttachmentCommand,
} from "./commands/DeleteBusinessPlanAttachmentCommand";
import {
  type DeleteBusinessPlanItemCommandInput,
  type DeleteBusinessPlanItemCommandOutput,
  DeleteBusinessPlanItemCommand,
} from "./commands/DeleteBusinessPlanItemCommand";
import {
  type DisassociateAwsTrainingCertificationEmailDomainCommandInput,
  type DisassociateAwsTrainingCertificationEmailDomainCommandOutput,
  DisassociateAwsTrainingCertificationEmailDomainCommand,
} from "./commands/DisassociateAwsTrainingCertificationEmailDomainCommand";
import {
  type DisassociateBusinessPlanCommandInput,
  type DisassociateBusinessPlanCommandOutput,
  DisassociateBusinessPlanCommand,
} from "./commands/DisassociateBusinessPlanCommand";
import {
  type GetAllianceLeadContactCommandInput,
  type GetAllianceLeadContactCommandOutput,
  GetAllianceLeadContactCommand,
} from "./commands/GetAllianceLeadContactCommand";
import {
  type GetBusinessPlanAttachmentCommandInput,
  type GetBusinessPlanAttachmentCommandOutput,
  GetBusinessPlanAttachmentCommand,
} from "./commands/GetBusinessPlanAttachmentCommand";
import {
  type GetBusinessPlanAttachmentImportTaskCommandInput,
  type GetBusinessPlanAttachmentImportTaskCommandOutput,
  GetBusinessPlanAttachmentImportTaskCommand,
} from "./commands/GetBusinessPlanAttachmentImportTaskCommand";
import {
  type GetBusinessPlanCommandInput,
  type GetBusinessPlanCommandOutput,
  GetBusinessPlanCommand,
} from "./commands/GetBusinessPlanCommand";
import {
  type GetBusinessPlanItemCommandInput,
  type GetBusinessPlanItemCommandOutput,
  GetBusinessPlanItemCommand,
} from "./commands/GetBusinessPlanItemCommand";
import {
  type GetBusinessPlanItemSchemaCommandInput,
  type GetBusinessPlanItemSchemaCommandOutput,
  GetBusinessPlanItemSchemaCommand,
} from "./commands/GetBusinessPlanItemSchemaCommand";
import {
  type GetBusinessPlanSettingsCommandInput,
  type GetBusinessPlanSettingsCommandOutput,
  GetBusinessPlanSettingsCommand,
} from "./commands/GetBusinessPlanSettingsCommand";
import {
  type GetBusinessPlanSubmissionTaskCommandInput,
  type GetBusinessPlanSubmissionTaskCommandOutput,
  GetBusinessPlanSubmissionTaskCommand,
} from "./commands/GetBusinessPlanSubmissionTaskCommand";
import {
  type GetConnectionCommandInput,
  type GetConnectionCommandOutput,
  GetConnectionCommand,
} from "./commands/GetConnectionCommand";
import {
  type GetConnectionInvitationCommandInput,
  type GetConnectionInvitationCommandOutput,
  GetConnectionInvitationCommand,
} from "./commands/GetConnectionInvitationCommand";
import {
  type GetConnectionPreferencesCommandInput,
  type GetConnectionPreferencesCommandOutput,
  GetConnectionPreferencesCommand,
} from "./commands/GetConnectionPreferencesCommand";
import {
  type GetPartnerCommandInput,
  type GetPartnerCommandOutput,
  GetPartnerCommand,
} from "./commands/GetPartnerCommand";
import {
  type GetProfileUpdateTaskCommandInput,
  type GetProfileUpdateTaskCommandOutput,
  GetProfileUpdateTaskCommand,
} from "./commands/GetProfileUpdateTaskCommand";
import {
  type GetProfileVisibilityCommandInput,
  type GetProfileVisibilityCommandOutput,
  GetProfileVisibilityCommand,
} from "./commands/GetProfileVisibilityCommand";
import {
  type GetQualificationsAssociationDetailsCommandInput,
  type GetQualificationsAssociationDetailsCommandOutput,
  GetQualificationsAssociationDetailsCommand,
} from "./commands/GetQualificationsAssociationDetailsCommand";
import {
  type GetQualificationsAssociationTaskCommandInput,
  type GetQualificationsAssociationTaskCommandOutput,
  GetQualificationsAssociationTaskCommand,
} from "./commands/GetQualificationsAssociationTaskCommand";
import {
  type GetQualificationsDisassociationTaskCommandInput,
  type GetQualificationsDisassociationTaskCommandOutput,
  GetQualificationsDisassociationTaskCommand,
} from "./commands/GetQualificationsDisassociationTaskCommand";
import {
  type GetVerificationCommandInput,
  type GetVerificationCommandOutput,
  GetVerificationCommand,
} from "./commands/GetVerificationCommand";
import {
  type ListBusinessPlanAssociationsCommandInput,
  type ListBusinessPlanAssociationsCommandOutput,
  ListBusinessPlanAssociationsCommand,
} from "./commands/ListBusinessPlanAssociationsCommand";
import {
  type ListBusinessPlanAttachmentImportTasksCommandInput,
  type ListBusinessPlanAttachmentImportTasksCommandOutput,
  ListBusinessPlanAttachmentImportTasksCommand,
} from "./commands/ListBusinessPlanAttachmentImportTasksCommand";
import {
  type ListBusinessPlanAttachmentsCommandInput,
  type ListBusinessPlanAttachmentsCommandOutput,
  ListBusinessPlanAttachmentsCommand,
} from "./commands/ListBusinessPlanAttachmentsCommand";
import {
  type ListBusinessPlanHistoryCommandInput,
  type ListBusinessPlanHistoryCommandOutput,
  ListBusinessPlanHistoryCommand,
} from "./commands/ListBusinessPlanHistoryCommand";
import {
  type ListBusinessPlanItemsCommandInput,
  type ListBusinessPlanItemsCommandOutput,
  ListBusinessPlanItemsCommand,
} from "./commands/ListBusinessPlanItemsCommand";
import {
  type ListBusinessPlansCommandInput,
  type ListBusinessPlansCommandOutput,
  ListBusinessPlansCommand,
} from "./commands/ListBusinessPlansCommand";
import {
  type ListBusinessPlanSubmissionTasksCommandInput,
  type ListBusinessPlanSubmissionTasksCommandOutput,
  ListBusinessPlanSubmissionTasksCommand,
} from "./commands/ListBusinessPlanSubmissionTasksCommand";
import {
  type ListConnectionInvitationsCommandInput,
  type ListConnectionInvitationsCommandOutput,
  ListConnectionInvitationsCommand,
} from "./commands/ListConnectionInvitationsCommand";
import {
  type ListConnectionsCommandInput,
  type ListConnectionsCommandOutput,
  ListConnectionsCommand,
} from "./commands/ListConnectionsCommand";
import {
  type ListPartnersCommandInput,
  type ListPartnersCommandOutput,
  ListPartnersCommand,
} from "./commands/ListPartnersCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutAllianceLeadContactCommandInput,
  type PutAllianceLeadContactCommandOutput,
  PutAllianceLeadContactCommand,
} from "./commands/PutAllianceLeadContactCommand";
import {
  type PutBusinessPlanSettingsCommandInput,
  type PutBusinessPlanSettingsCommandOutput,
  PutBusinessPlanSettingsCommand,
} from "./commands/PutBusinessPlanSettingsCommand";
import {
  type PutProfileVisibilityCommandInput,
  type PutProfileVisibilityCommandOutput,
  PutProfileVisibilityCommand,
} from "./commands/PutProfileVisibilityCommand";
import {
  type RejectConnectionInvitationCommandInput,
  type RejectConnectionInvitationCommandOutput,
  RejectConnectionInvitationCommand,
} from "./commands/RejectConnectionInvitationCommand";
import {
  type SendEmailVerificationCodeCommandInput,
  type SendEmailVerificationCodeCommandOutput,
  SendEmailVerificationCodeCommand,
} from "./commands/SendEmailVerificationCodeCommand";
import {
  type StartBusinessPlanAttachmentImportTaskCommandInput,
  type StartBusinessPlanAttachmentImportTaskCommandOutput,
  StartBusinessPlanAttachmentImportTaskCommand,
} from "./commands/StartBusinessPlanAttachmentImportTaskCommand";
import {
  type StartBusinessPlanSubmissionTaskCommandInput,
  type StartBusinessPlanSubmissionTaskCommandOutput,
  StartBusinessPlanSubmissionTaskCommand,
} from "./commands/StartBusinessPlanSubmissionTaskCommand";
import {
  type StartProfileUpdateTaskCommandInput,
  type StartProfileUpdateTaskCommandOutput,
  StartProfileUpdateTaskCommand,
} from "./commands/StartProfileUpdateTaskCommand";
import {
  type StartQualificationsAssociationTaskCommandInput,
  type StartQualificationsAssociationTaskCommandOutput,
  StartQualificationsAssociationTaskCommand,
} from "./commands/StartQualificationsAssociationTaskCommand";
import {
  type StartQualificationsDisassociationTaskCommandInput,
  type StartQualificationsDisassociationTaskCommandOutput,
  StartQualificationsDisassociationTaskCommand,
} from "./commands/StartQualificationsDisassociationTaskCommand";
import {
  type StartVerificationCommandInput,
  type StartVerificationCommandOutput,
  StartVerificationCommand,
} from "./commands/StartVerificationCommand";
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
  type UpdateBusinessPlanCommandInput,
  type UpdateBusinessPlanCommandOutput,
  UpdateBusinessPlanCommand,
} from "./commands/UpdateBusinessPlanCommand";
import {
  type UpdateBusinessPlanItemCommandInput,
  type UpdateBusinessPlanItemCommandOutput,
  UpdateBusinessPlanItemCommand,
} from "./commands/UpdateBusinessPlanItemCommand";
import {
  type UpdateConnectionPreferencesCommandInput,
  type UpdateConnectionPreferencesCommandOutput,
  UpdateConnectionPreferencesCommand,
} from "./commands/UpdateConnectionPreferencesCommand";
import { paginateListBusinessPlanAssociations } from "./pagination/ListBusinessPlanAssociationsPaginator";
import {
  paginateListBusinessPlanAttachmentImportTasks,
} from "./pagination/ListBusinessPlanAttachmentImportTasksPaginator";
import { paginateListBusinessPlanAttachments } from "./pagination/ListBusinessPlanAttachmentsPaginator";
import { paginateListBusinessPlanHistory } from "./pagination/ListBusinessPlanHistoryPaginator";
import { paginateListBusinessPlanItems } from "./pagination/ListBusinessPlanItemsPaginator";
import { paginateListBusinessPlans } from "./pagination/ListBusinessPlansPaginator";
import { paginateListBusinessPlanSubmissionTasks } from "./pagination/ListBusinessPlanSubmissionTasksPaginator";
import { paginateListConnectionInvitations } from "./pagination/ListConnectionInvitationsPaginator";
import { paginateListConnections } from "./pagination/ListConnectionsPaginator";
import { paginateListPartners } from "./pagination/ListPartnersPaginator";
import { PartnerCentralAccountClient } from "./PartnerCentralAccountClient";

const commands = {
  AcceptConnectionInvitationCommand,
  AssociateAwsTrainingCertificationEmailDomainCommand,
  AssociateBusinessPlanCommand,
  CancelBusinessPlanCommand,
  CancelBusinessPlanSubmissionTaskCommand,
  CancelConnectionCommand,
  CancelConnectionInvitationCommand,
  CancelProfileUpdateTaskCommand,
  CreateBusinessPlanCommand,
  CreateBusinessPlanItemCommand,
  CreateConnectionInvitationCommand,
  CreatePartnerCommand,
  DeleteBusinessPlanAttachmentCommand,
  DeleteBusinessPlanItemCommand,
  DisassociateAwsTrainingCertificationEmailDomainCommand,
  DisassociateBusinessPlanCommand,
  GetAllianceLeadContactCommand,
  GetBusinessPlanCommand,
  GetBusinessPlanAttachmentCommand,
  GetBusinessPlanAttachmentImportTaskCommand,
  GetBusinessPlanItemCommand,
  GetBusinessPlanItemSchemaCommand,
  GetBusinessPlanSettingsCommand,
  GetBusinessPlanSubmissionTaskCommand,
  GetConnectionCommand,
  GetConnectionInvitationCommand,
  GetConnectionPreferencesCommand,
  GetPartnerCommand,
  GetProfileUpdateTaskCommand,
  GetProfileVisibilityCommand,
  GetQualificationsAssociationDetailsCommand,
  GetQualificationsAssociationTaskCommand,
  GetQualificationsDisassociationTaskCommand,
  GetVerificationCommand,
  ListBusinessPlanAssociationsCommand,
  ListBusinessPlanAttachmentImportTasksCommand,
  ListBusinessPlanAttachmentsCommand,
  ListBusinessPlanHistoryCommand,
  ListBusinessPlanItemsCommand,
  ListBusinessPlansCommand,
  ListBusinessPlanSubmissionTasksCommand,
  ListConnectionInvitationsCommand,
  ListConnectionsCommand,
  ListPartnersCommand,
  ListTagsForResourceCommand,
  PutAllianceLeadContactCommand,
  PutBusinessPlanSettingsCommand,
  PutProfileVisibilityCommand,
  RejectConnectionInvitationCommand,
  SendEmailVerificationCodeCommand,
  StartBusinessPlanAttachmentImportTaskCommand,
  StartBusinessPlanSubmissionTaskCommand,
  StartProfileUpdateTaskCommand,
  StartQualificationsAssociationTaskCommand,
  StartQualificationsDisassociationTaskCommand,
  StartVerificationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateBusinessPlanCommand,
  UpdateBusinessPlanItemCommand,
  UpdateConnectionPreferencesCommand,
};
const paginators = {
  paginateListBusinessPlanAssociations,
  paginateListBusinessPlanAttachmentImportTasks,
  paginateListBusinessPlanAttachments,
  paginateListBusinessPlanHistory,
  paginateListBusinessPlanItems,
  paginateListBusinessPlans,
  paginateListBusinessPlanSubmissionTasks,
  paginateListConnectionInvitations,
  paginateListConnections,
  paginateListPartners,
};

/**
 * @public
 */
export interface PartnerCentralAccountRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface PartnerCentralAccount {
  /**
   * @see {@link AcceptConnectionInvitationCommand}
   */
  acceptConnectionInvitation(
    args: AcceptConnectionInvitationCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<AcceptConnectionInvitationCommandOutput>;
  acceptConnectionInvitation(
    args: AcceptConnectionInvitationCommandInput,
    cb: (err: any, data?: AcceptConnectionInvitationCommandOutput) => void
  ): void;
  acceptConnectionInvitation(
    args: AcceptConnectionInvitationCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: AcceptConnectionInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateAwsTrainingCertificationEmailDomainCommand}
   */
  associateAwsTrainingCertificationEmailDomain(
    args: AssociateAwsTrainingCertificationEmailDomainCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<AssociateAwsTrainingCertificationEmailDomainCommandOutput>;
  associateAwsTrainingCertificationEmailDomain(
    args: AssociateAwsTrainingCertificationEmailDomainCommandInput,
    cb: (err: any, data?: AssociateAwsTrainingCertificationEmailDomainCommandOutput) => void
  ): void;
  associateAwsTrainingCertificationEmailDomain(
    args: AssociateAwsTrainingCertificationEmailDomainCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: AssociateAwsTrainingCertificationEmailDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateBusinessPlanCommand}
   */
  associateBusinessPlan(
    args: AssociateBusinessPlanCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<AssociateBusinessPlanCommandOutput>;
  associateBusinessPlan(
    args: AssociateBusinessPlanCommandInput,
    cb: (err: any, data?: AssociateBusinessPlanCommandOutput) => void
  ): void;
  associateBusinessPlan(
    args: AssociateBusinessPlanCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: AssociateBusinessPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelBusinessPlanCommand}
   */
  cancelBusinessPlan(
    args: CancelBusinessPlanCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CancelBusinessPlanCommandOutput>;
  cancelBusinessPlan(
    args: CancelBusinessPlanCommandInput,
    cb: (err: any, data?: CancelBusinessPlanCommandOutput) => void
  ): void;
  cancelBusinessPlan(
    args: CancelBusinessPlanCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CancelBusinessPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelBusinessPlanSubmissionTaskCommand}
   */
  cancelBusinessPlanSubmissionTask(
    args: CancelBusinessPlanSubmissionTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CancelBusinessPlanSubmissionTaskCommandOutput>;
  cancelBusinessPlanSubmissionTask(
    args: CancelBusinessPlanSubmissionTaskCommandInput,
    cb: (err: any, data?: CancelBusinessPlanSubmissionTaskCommandOutput) => void
  ): void;
  cancelBusinessPlanSubmissionTask(
    args: CancelBusinessPlanSubmissionTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CancelBusinessPlanSubmissionTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelConnectionCommand}
   */
  cancelConnection(
    args: CancelConnectionCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CancelConnectionCommandOutput>;
  cancelConnection(
    args: CancelConnectionCommandInput,
    cb: (err: any, data?: CancelConnectionCommandOutput) => void
  ): void;
  cancelConnection(
    args: CancelConnectionCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CancelConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelConnectionInvitationCommand}
   */
  cancelConnectionInvitation(
    args: CancelConnectionInvitationCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CancelConnectionInvitationCommandOutput>;
  cancelConnectionInvitation(
    args: CancelConnectionInvitationCommandInput,
    cb: (err: any, data?: CancelConnectionInvitationCommandOutput) => void
  ): void;
  cancelConnectionInvitation(
    args: CancelConnectionInvitationCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CancelConnectionInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelProfileUpdateTaskCommand}
   */
  cancelProfileUpdateTask(
    args: CancelProfileUpdateTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CancelProfileUpdateTaskCommandOutput>;
  cancelProfileUpdateTask(
    args: CancelProfileUpdateTaskCommandInput,
    cb: (err: any, data?: CancelProfileUpdateTaskCommandOutput) => void
  ): void;
  cancelProfileUpdateTask(
    args: CancelProfileUpdateTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CancelProfileUpdateTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBusinessPlanCommand}
   */
  createBusinessPlan(
    args: CreateBusinessPlanCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CreateBusinessPlanCommandOutput>;
  createBusinessPlan(
    args: CreateBusinessPlanCommandInput,
    cb: (err: any, data?: CreateBusinessPlanCommandOutput) => void
  ): void;
  createBusinessPlan(
    args: CreateBusinessPlanCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CreateBusinessPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateBusinessPlanItemCommand}
   */
  createBusinessPlanItem(
    args: CreateBusinessPlanItemCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CreateBusinessPlanItemCommandOutput>;
  createBusinessPlanItem(
    args: CreateBusinessPlanItemCommandInput,
    cb: (err: any, data?: CreateBusinessPlanItemCommandOutput) => void
  ): void;
  createBusinessPlanItem(
    args: CreateBusinessPlanItemCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CreateBusinessPlanItemCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectionInvitationCommand}
   */
  createConnectionInvitation(
    args: CreateConnectionInvitationCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CreateConnectionInvitationCommandOutput>;
  createConnectionInvitation(
    args: CreateConnectionInvitationCommandInput,
    cb: (err: any, data?: CreateConnectionInvitationCommandOutput) => void
  ): void;
  createConnectionInvitation(
    args: CreateConnectionInvitationCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CreateConnectionInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePartnerCommand}
   */
  createPartner(
    args: CreatePartnerCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<CreatePartnerCommandOutput>;
  createPartner(
    args: CreatePartnerCommandInput,
    cb: (err: any, data?: CreatePartnerCommandOutput) => void
  ): void;
  createPartner(
    args: CreatePartnerCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: CreatePartnerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBusinessPlanAttachmentCommand}
   */
  deleteBusinessPlanAttachment(
    args: DeleteBusinessPlanAttachmentCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<DeleteBusinessPlanAttachmentCommandOutput>;
  deleteBusinessPlanAttachment(
    args: DeleteBusinessPlanAttachmentCommandInput,
    cb: (err: any, data?: DeleteBusinessPlanAttachmentCommandOutput) => void
  ): void;
  deleteBusinessPlanAttachment(
    args: DeleteBusinessPlanAttachmentCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: DeleteBusinessPlanAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteBusinessPlanItemCommand}
   */
  deleteBusinessPlanItem(
    args: DeleteBusinessPlanItemCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<DeleteBusinessPlanItemCommandOutput>;
  deleteBusinessPlanItem(
    args: DeleteBusinessPlanItemCommandInput,
    cb: (err: any, data?: DeleteBusinessPlanItemCommandOutput) => void
  ): void;
  deleteBusinessPlanItem(
    args: DeleteBusinessPlanItemCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: DeleteBusinessPlanItemCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateAwsTrainingCertificationEmailDomainCommand}
   */
  disassociateAwsTrainingCertificationEmailDomain(
    args: DisassociateAwsTrainingCertificationEmailDomainCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<DisassociateAwsTrainingCertificationEmailDomainCommandOutput>;
  disassociateAwsTrainingCertificationEmailDomain(
    args: DisassociateAwsTrainingCertificationEmailDomainCommandInput,
    cb: (err: any, data?: DisassociateAwsTrainingCertificationEmailDomainCommandOutput) => void
  ): void;
  disassociateAwsTrainingCertificationEmailDomain(
    args: DisassociateAwsTrainingCertificationEmailDomainCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: DisassociateAwsTrainingCertificationEmailDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateBusinessPlanCommand}
   */
  disassociateBusinessPlan(
    args: DisassociateBusinessPlanCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<DisassociateBusinessPlanCommandOutput>;
  disassociateBusinessPlan(
    args: DisassociateBusinessPlanCommandInput,
    cb: (err: any, data?: DisassociateBusinessPlanCommandOutput) => void
  ): void;
  disassociateBusinessPlan(
    args: DisassociateBusinessPlanCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: DisassociateBusinessPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAllianceLeadContactCommand}
   */
  getAllianceLeadContact(
    args: GetAllianceLeadContactCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetAllianceLeadContactCommandOutput>;
  getAllianceLeadContact(
    args: GetAllianceLeadContactCommandInput,
    cb: (err: any, data?: GetAllianceLeadContactCommandOutput) => void
  ): void;
  getAllianceLeadContact(
    args: GetAllianceLeadContactCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetAllianceLeadContactCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBusinessPlanCommand}
   */
  getBusinessPlan(
    args: GetBusinessPlanCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetBusinessPlanCommandOutput>;
  getBusinessPlan(
    args: GetBusinessPlanCommandInput,
    cb: (err: any, data?: GetBusinessPlanCommandOutput) => void
  ): void;
  getBusinessPlan(
    args: GetBusinessPlanCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetBusinessPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBusinessPlanAttachmentCommand}
   */
  getBusinessPlanAttachment(
    args: GetBusinessPlanAttachmentCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetBusinessPlanAttachmentCommandOutput>;
  getBusinessPlanAttachment(
    args: GetBusinessPlanAttachmentCommandInput,
    cb: (err: any, data?: GetBusinessPlanAttachmentCommandOutput) => void
  ): void;
  getBusinessPlanAttachment(
    args: GetBusinessPlanAttachmentCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetBusinessPlanAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBusinessPlanAttachmentImportTaskCommand}
   */
  getBusinessPlanAttachmentImportTask(
    args: GetBusinessPlanAttachmentImportTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetBusinessPlanAttachmentImportTaskCommandOutput>;
  getBusinessPlanAttachmentImportTask(
    args: GetBusinessPlanAttachmentImportTaskCommandInput,
    cb: (err: any, data?: GetBusinessPlanAttachmentImportTaskCommandOutput) => void
  ): void;
  getBusinessPlanAttachmentImportTask(
    args: GetBusinessPlanAttachmentImportTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetBusinessPlanAttachmentImportTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBusinessPlanItemCommand}
   */
  getBusinessPlanItem(
    args: GetBusinessPlanItemCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetBusinessPlanItemCommandOutput>;
  getBusinessPlanItem(
    args: GetBusinessPlanItemCommandInput,
    cb: (err: any, data?: GetBusinessPlanItemCommandOutput) => void
  ): void;
  getBusinessPlanItem(
    args: GetBusinessPlanItemCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetBusinessPlanItemCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBusinessPlanItemSchemaCommand}
   */
  getBusinessPlanItemSchema(
    args: GetBusinessPlanItemSchemaCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetBusinessPlanItemSchemaCommandOutput>;
  getBusinessPlanItemSchema(
    args: GetBusinessPlanItemSchemaCommandInput,
    cb: (err: any, data?: GetBusinessPlanItemSchemaCommandOutput) => void
  ): void;
  getBusinessPlanItemSchema(
    args: GetBusinessPlanItemSchemaCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetBusinessPlanItemSchemaCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBusinessPlanSettingsCommand}
   */
  getBusinessPlanSettings(
    args: GetBusinessPlanSettingsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetBusinessPlanSettingsCommandOutput>;
  getBusinessPlanSettings(
    args: GetBusinessPlanSettingsCommandInput,
    cb: (err: any, data?: GetBusinessPlanSettingsCommandOutput) => void
  ): void;
  getBusinessPlanSettings(
    args: GetBusinessPlanSettingsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetBusinessPlanSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBusinessPlanSubmissionTaskCommand}
   */
  getBusinessPlanSubmissionTask(
    args: GetBusinessPlanSubmissionTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetBusinessPlanSubmissionTaskCommandOutput>;
  getBusinessPlanSubmissionTask(
    args: GetBusinessPlanSubmissionTaskCommandInput,
    cb: (err: any, data?: GetBusinessPlanSubmissionTaskCommandOutput) => void
  ): void;
  getBusinessPlanSubmissionTask(
    args: GetBusinessPlanSubmissionTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetBusinessPlanSubmissionTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectionCommand}
   */
  getConnection(
    args: GetConnectionCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetConnectionCommandOutput>;
  getConnection(
    args: GetConnectionCommandInput,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;
  getConnection(
    args: GetConnectionCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectionInvitationCommand}
   */
  getConnectionInvitation(
    args: GetConnectionInvitationCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetConnectionInvitationCommandOutput>;
  getConnectionInvitation(
    args: GetConnectionInvitationCommandInput,
    cb: (err: any, data?: GetConnectionInvitationCommandOutput) => void
  ): void;
  getConnectionInvitation(
    args: GetConnectionInvitationCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetConnectionInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectionPreferencesCommand}
   */
  getConnectionPreferences(
    args: GetConnectionPreferencesCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetConnectionPreferencesCommandOutput>;
  getConnectionPreferences(
    args: GetConnectionPreferencesCommandInput,
    cb: (err: any, data?: GetConnectionPreferencesCommandOutput) => void
  ): void;
  getConnectionPreferences(
    args: GetConnectionPreferencesCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetConnectionPreferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPartnerCommand}
   */
  getPartner(
    args: GetPartnerCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetPartnerCommandOutput>;
  getPartner(
    args: GetPartnerCommandInput,
    cb: (err: any, data?: GetPartnerCommandOutput) => void
  ): void;
  getPartner(
    args: GetPartnerCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetPartnerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProfileUpdateTaskCommand}
   */
  getProfileUpdateTask(
    args: GetProfileUpdateTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetProfileUpdateTaskCommandOutput>;
  getProfileUpdateTask(
    args: GetProfileUpdateTaskCommandInput,
    cb: (err: any, data?: GetProfileUpdateTaskCommandOutput) => void
  ): void;
  getProfileUpdateTask(
    args: GetProfileUpdateTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetProfileUpdateTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProfileVisibilityCommand}
   */
  getProfileVisibility(
    args: GetProfileVisibilityCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetProfileVisibilityCommandOutput>;
  getProfileVisibility(
    args: GetProfileVisibilityCommandInput,
    cb: (err: any, data?: GetProfileVisibilityCommandOutput) => void
  ): void;
  getProfileVisibility(
    args: GetProfileVisibilityCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetProfileVisibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQualificationsAssociationDetailsCommand}
   */
  getQualificationsAssociationDetails(
    args: GetQualificationsAssociationDetailsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetQualificationsAssociationDetailsCommandOutput>;
  getQualificationsAssociationDetails(
    args: GetQualificationsAssociationDetailsCommandInput,
    cb: (err: any, data?: GetQualificationsAssociationDetailsCommandOutput) => void
  ): void;
  getQualificationsAssociationDetails(
    args: GetQualificationsAssociationDetailsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetQualificationsAssociationDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQualificationsAssociationTaskCommand}
   */
  getQualificationsAssociationTask(
    args: GetQualificationsAssociationTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetQualificationsAssociationTaskCommandOutput>;
  getQualificationsAssociationTask(
    args: GetQualificationsAssociationTaskCommandInput,
    cb: (err: any, data?: GetQualificationsAssociationTaskCommandOutput) => void
  ): void;
  getQualificationsAssociationTask(
    args: GetQualificationsAssociationTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetQualificationsAssociationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQualificationsDisassociationTaskCommand}
   */
  getQualificationsDisassociationTask(
    args: GetQualificationsDisassociationTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetQualificationsDisassociationTaskCommandOutput>;
  getQualificationsDisassociationTask(
    args: GetQualificationsDisassociationTaskCommandInput,
    cb: (err: any, data?: GetQualificationsDisassociationTaskCommandOutput) => void
  ): void;
  getQualificationsDisassociationTask(
    args: GetQualificationsDisassociationTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetQualificationsDisassociationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVerificationCommand}
   */
  getVerification(
    args: GetVerificationCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<GetVerificationCommandOutput>;
  getVerification(
    args: GetVerificationCommandInput,
    cb: (err: any, data?: GetVerificationCommandOutput) => void
  ): void;
  getVerification(
    args: GetVerificationCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: GetVerificationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlanAssociationsCommand}
   */
  listBusinessPlanAssociations(
    args: ListBusinessPlanAssociationsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListBusinessPlanAssociationsCommandOutput>;
  listBusinessPlanAssociations(
    args: ListBusinessPlanAssociationsCommandInput,
    cb: (err: any, data?: ListBusinessPlanAssociationsCommandOutput) => void
  ): void;
  listBusinessPlanAssociations(
    args: ListBusinessPlanAssociationsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListBusinessPlanAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlanAttachmentImportTasksCommand}
   */
  listBusinessPlanAttachmentImportTasks(
    args: ListBusinessPlanAttachmentImportTasksCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListBusinessPlanAttachmentImportTasksCommandOutput>;
  listBusinessPlanAttachmentImportTasks(
    args: ListBusinessPlanAttachmentImportTasksCommandInput,
    cb: (err: any, data?: ListBusinessPlanAttachmentImportTasksCommandOutput) => void
  ): void;
  listBusinessPlanAttachmentImportTasks(
    args: ListBusinessPlanAttachmentImportTasksCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListBusinessPlanAttachmentImportTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlanAttachmentsCommand}
   */
  listBusinessPlanAttachments(
    args: ListBusinessPlanAttachmentsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListBusinessPlanAttachmentsCommandOutput>;
  listBusinessPlanAttachments(
    args: ListBusinessPlanAttachmentsCommandInput,
    cb: (err: any, data?: ListBusinessPlanAttachmentsCommandOutput) => void
  ): void;
  listBusinessPlanAttachments(
    args: ListBusinessPlanAttachmentsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListBusinessPlanAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlanHistoryCommand}
   */
  listBusinessPlanHistory(
    args: ListBusinessPlanHistoryCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListBusinessPlanHistoryCommandOutput>;
  listBusinessPlanHistory(
    args: ListBusinessPlanHistoryCommandInput,
    cb: (err: any, data?: ListBusinessPlanHistoryCommandOutput) => void
  ): void;
  listBusinessPlanHistory(
    args: ListBusinessPlanHistoryCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListBusinessPlanHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlanItemsCommand}
   */
  listBusinessPlanItems(
    args: ListBusinessPlanItemsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListBusinessPlanItemsCommandOutput>;
  listBusinessPlanItems(
    args: ListBusinessPlanItemsCommandInput,
    cb: (err: any, data?: ListBusinessPlanItemsCommandOutput) => void
  ): void;
  listBusinessPlanItems(
    args: ListBusinessPlanItemsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListBusinessPlanItemsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlansCommand}
   */
  listBusinessPlans(
    args: ListBusinessPlansCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListBusinessPlansCommandOutput>;
  listBusinessPlans(
    args: ListBusinessPlansCommandInput,
    cb: (err: any, data?: ListBusinessPlansCommandOutput) => void
  ): void;
  listBusinessPlans(
    args: ListBusinessPlansCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListBusinessPlansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlanSubmissionTasksCommand}
   */
  listBusinessPlanSubmissionTasks(
    args: ListBusinessPlanSubmissionTasksCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListBusinessPlanSubmissionTasksCommandOutput>;
  listBusinessPlanSubmissionTasks(
    args: ListBusinessPlanSubmissionTasksCommandInput,
    cb: (err: any, data?: ListBusinessPlanSubmissionTasksCommandOutput) => void
  ): void;
  listBusinessPlanSubmissionTasks(
    args: ListBusinessPlanSubmissionTasksCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListBusinessPlanSubmissionTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectionInvitationsCommand}
   */
  listConnectionInvitations(
    args: ListConnectionInvitationsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListConnectionInvitationsCommandOutput>;
  listConnectionInvitations(
    args: ListConnectionInvitationsCommandInput,
    cb: (err: any, data?: ListConnectionInvitationsCommandOutput) => void
  ): void;
  listConnectionInvitations(
    args: ListConnectionInvitationsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListConnectionInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectionsCommand}
   */
  listConnections(
    args: ListConnectionsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListConnectionsCommandOutput>;
  listConnections(
    args: ListConnectionsCommandInput,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;
  listConnections(
    args: ListConnectionsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPartnersCommand}
   */
  listPartners(
    args: ListPartnersCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListPartnersCommandOutput>;
  listPartners(
    args: ListPartnersCommandInput,
    cb: (err: any, data?: ListPartnersCommandOutput) => void
  ): void;
  listPartners(
    args: ListPartnersCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListPartnersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAllianceLeadContactCommand}
   */
  putAllianceLeadContact(
    args: PutAllianceLeadContactCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<PutAllianceLeadContactCommandOutput>;
  putAllianceLeadContact(
    args: PutAllianceLeadContactCommandInput,
    cb: (err: any, data?: PutAllianceLeadContactCommandOutput) => void
  ): void;
  putAllianceLeadContact(
    args: PutAllianceLeadContactCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: PutAllianceLeadContactCommandOutput) => void
  ): void;

  /**
   * @see {@link PutBusinessPlanSettingsCommand}
   */
  putBusinessPlanSettings(
    args: PutBusinessPlanSettingsCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<PutBusinessPlanSettingsCommandOutput>;
  putBusinessPlanSettings(
    args: PutBusinessPlanSettingsCommandInput,
    cb: (err: any, data?: PutBusinessPlanSettingsCommandOutput) => void
  ): void;
  putBusinessPlanSettings(
    args: PutBusinessPlanSettingsCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: PutBusinessPlanSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutProfileVisibilityCommand}
   */
  putProfileVisibility(
    args: PutProfileVisibilityCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<PutProfileVisibilityCommandOutput>;
  putProfileVisibility(
    args: PutProfileVisibilityCommandInput,
    cb: (err: any, data?: PutProfileVisibilityCommandOutput) => void
  ): void;
  putProfileVisibility(
    args: PutProfileVisibilityCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: PutProfileVisibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectConnectionInvitationCommand}
   */
  rejectConnectionInvitation(
    args: RejectConnectionInvitationCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<RejectConnectionInvitationCommandOutput>;
  rejectConnectionInvitation(
    args: RejectConnectionInvitationCommandInput,
    cb: (err: any, data?: RejectConnectionInvitationCommandOutput) => void
  ): void;
  rejectConnectionInvitation(
    args: RejectConnectionInvitationCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: RejectConnectionInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link SendEmailVerificationCodeCommand}
   */
  sendEmailVerificationCode(
    args: SendEmailVerificationCodeCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<SendEmailVerificationCodeCommandOutput>;
  sendEmailVerificationCode(
    args: SendEmailVerificationCodeCommandInput,
    cb: (err: any, data?: SendEmailVerificationCodeCommandOutput) => void
  ): void;
  sendEmailVerificationCode(
    args: SendEmailVerificationCodeCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: SendEmailVerificationCodeCommandOutput) => void
  ): void;

  /**
   * @see {@link StartBusinessPlanAttachmentImportTaskCommand}
   */
  startBusinessPlanAttachmentImportTask(
    args: StartBusinessPlanAttachmentImportTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<StartBusinessPlanAttachmentImportTaskCommandOutput>;
  startBusinessPlanAttachmentImportTask(
    args: StartBusinessPlanAttachmentImportTaskCommandInput,
    cb: (err: any, data?: StartBusinessPlanAttachmentImportTaskCommandOutput) => void
  ): void;
  startBusinessPlanAttachmentImportTask(
    args: StartBusinessPlanAttachmentImportTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: StartBusinessPlanAttachmentImportTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartBusinessPlanSubmissionTaskCommand}
   */
  startBusinessPlanSubmissionTask(
    args: StartBusinessPlanSubmissionTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<StartBusinessPlanSubmissionTaskCommandOutput>;
  startBusinessPlanSubmissionTask(
    args: StartBusinessPlanSubmissionTaskCommandInput,
    cb: (err: any, data?: StartBusinessPlanSubmissionTaskCommandOutput) => void
  ): void;
  startBusinessPlanSubmissionTask(
    args: StartBusinessPlanSubmissionTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: StartBusinessPlanSubmissionTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartProfileUpdateTaskCommand}
   */
  startProfileUpdateTask(
    args: StartProfileUpdateTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<StartProfileUpdateTaskCommandOutput>;
  startProfileUpdateTask(
    args: StartProfileUpdateTaskCommandInput,
    cb: (err: any, data?: StartProfileUpdateTaskCommandOutput) => void
  ): void;
  startProfileUpdateTask(
    args: StartProfileUpdateTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: StartProfileUpdateTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartQualificationsAssociationTaskCommand}
   */
  startQualificationsAssociationTask(
    args: StartQualificationsAssociationTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<StartQualificationsAssociationTaskCommandOutput>;
  startQualificationsAssociationTask(
    args: StartQualificationsAssociationTaskCommandInput,
    cb: (err: any, data?: StartQualificationsAssociationTaskCommandOutput) => void
  ): void;
  startQualificationsAssociationTask(
    args: StartQualificationsAssociationTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: StartQualificationsAssociationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartQualificationsDisassociationTaskCommand}
   */
  startQualificationsDisassociationTask(
    args: StartQualificationsDisassociationTaskCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<StartQualificationsDisassociationTaskCommandOutput>;
  startQualificationsDisassociationTask(
    args: StartQualificationsDisassociationTaskCommandInput,
    cb: (err: any, data?: StartQualificationsDisassociationTaskCommandOutput) => void
  ): void;
  startQualificationsDisassociationTask(
    args: StartQualificationsDisassociationTaskCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: StartQualificationsDisassociationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartVerificationCommand}
   */
  startVerification(): Promise<StartVerificationCommandOutput>;
  startVerification(
    args: StartVerificationCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<StartVerificationCommandOutput>;
  startVerification(
    args: StartVerificationCommandInput,
    cb: (err: any, data?: StartVerificationCommandOutput) => void
  ): void;
  startVerification(
    args: StartVerificationCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: StartVerificationCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBusinessPlanCommand}
   */
  updateBusinessPlan(
    args: UpdateBusinessPlanCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<UpdateBusinessPlanCommandOutput>;
  updateBusinessPlan(
    args: UpdateBusinessPlanCommandInput,
    cb: (err: any, data?: UpdateBusinessPlanCommandOutput) => void
  ): void;
  updateBusinessPlan(
    args: UpdateBusinessPlanCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: UpdateBusinessPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateBusinessPlanItemCommand}
   */
  updateBusinessPlanItem(
    args: UpdateBusinessPlanItemCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<UpdateBusinessPlanItemCommandOutput>;
  updateBusinessPlanItem(
    args: UpdateBusinessPlanItemCommandInput,
    cb: (err: any, data?: UpdateBusinessPlanItemCommandOutput) => void
  ): void;
  updateBusinessPlanItem(
    args: UpdateBusinessPlanItemCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: UpdateBusinessPlanItemCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectionPreferencesCommand}
   */
  updateConnectionPreferences(
    args: UpdateConnectionPreferencesCommandInput,
    options?: PartnerCentralAccountRequestOptions
  ): Promise<UpdateConnectionPreferencesCommandOutput>;
  updateConnectionPreferences(
    args: UpdateConnectionPreferencesCommandInput,
    cb: (err: any, data?: UpdateConnectionPreferencesCommandOutput) => void
  ): void;
  updateConnectionPreferences(
    args: UpdateConnectionPreferencesCommandInput,
    options: PartnerCentralAccountRequestOptions,
    cb: (err: any, data?: UpdateConnectionPreferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListBusinessPlanAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBusinessPlanAssociationsCommandOutput}.
   */
  paginateListBusinessPlanAssociations(
    args: ListBusinessPlanAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBusinessPlanAssociationsCommandOutput, NonNullable<ListBusinessPlanAssociationsCommandOutput["Associations"]>[number]>;

  /**
   * @see {@link ListBusinessPlanAttachmentImportTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBusinessPlanAttachmentImportTasksCommandOutput}.
   */
  paginateListBusinessPlanAttachmentImportTasks(
    args: ListBusinessPlanAttachmentImportTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBusinessPlanAttachmentImportTasksCommandOutput, NonNullable<ListBusinessPlanAttachmentImportTasksCommandOutput["Tasks"]>[number]>;

  /**
   * @see {@link ListBusinessPlanAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBusinessPlanAttachmentsCommandOutput}.
   */
  paginateListBusinessPlanAttachments(
    args: ListBusinessPlanAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBusinessPlanAttachmentsCommandOutput, NonNullable<ListBusinessPlanAttachmentsCommandOutput["AttachmentSummaryList"]>[number]>;

  /**
   * @see {@link ListBusinessPlanHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBusinessPlanHistoryCommandOutput}.
   */
  paginateListBusinessPlanHistory(
    args: ListBusinessPlanHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBusinessPlanHistoryCommandOutput, NonNullable<ListBusinessPlanHistoryCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link ListBusinessPlanItemsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBusinessPlanItemsCommandOutput}.
   */
  paginateListBusinessPlanItems(
    args: ListBusinessPlanItemsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBusinessPlanItemsCommandOutput, NonNullable<ListBusinessPlanItemsCommandOutput["BusinessPlanItemSummaryList"]>[number]>;

  /**
   * @see {@link ListBusinessPlansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBusinessPlansCommandOutput}.
   */
  paginateListBusinessPlans(
    args: ListBusinessPlansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBusinessPlansCommandOutput, NonNullable<ListBusinessPlansCommandOutput["BusinessPlanSummaryList"]>[number]>;

  /**
   * @see {@link ListBusinessPlanSubmissionTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListBusinessPlanSubmissionTasksCommandOutput}.
   */
  paginateListBusinessPlanSubmissionTasks(
    args: ListBusinessPlanSubmissionTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListBusinessPlanSubmissionTasksCommandOutput, NonNullable<ListBusinessPlanSubmissionTasksCommandOutput["Tasks"]>[number]>;

  /**
   * @see {@link ListConnectionInvitationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectionInvitationsCommandOutput}.
   */
  paginateListConnectionInvitations(
    args: ListConnectionInvitationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectionInvitationsCommandOutput, NonNullable<ListConnectionInvitationsCommandOutput["ConnectionInvitationSummaries"]>[number]>;

  /**
   * @see {@link ListConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectionsCommandOutput}.
   */
  paginateListConnections(
    args: ListConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["ConnectionSummaries"]>[number]>;

  /**
   * @see {@link ListPartnersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPartnersCommandOutput}.
   */
  paginateListPartners(
    args: ListPartnersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPartnersCommandOutput, NonNullable<ListPartnersCommandOutput["PartnerSummaryList"]>[number]>;
}

/**
 * AWS Partner Central Account service provides APIs for managing partner accounts, connections, and profiles within the AWS Partner
 * Network. This service enables partners to create and manage their partner profiles, establish connections with other partners, and
 * maintain their account information.
 *
 * @public
 */
export class PartnerCentralAccount extends PartnerCentralAccountClient implements PartnerCentralAccount {}
createAggregatedClient(commands, PartnerCentralAccount, { paginators });
