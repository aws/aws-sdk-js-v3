// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { AssuranceClient } from "./AssuranceClient";
import {
  type AcceptInvitationCommandInput,
  type AcceptInvitationCommandOutput,
  AcceptInvitationCommand,
} from "./commands/AcceptInvitationCommand";
import {
  type AssignPermissionSetCommandInput,
  type AssignPermissionSetCommandOutput,
  AssignPermissionSetCommand,
} from "./commands/AssignPermissionSetCommand";
import {
  type BatchGetCommentCommandInput,
  type BatchGetCommentCommandOutput,
  BatchGetCommentCommand,
} from "./commands/BatchGetCommentCommand";
import {
  type BatchGetControlCommandInput,
  type BatchGetControlCommandOutput,
  BatchGetControlCommand,
} from "./commands/BatchGetControlCommand";
import {
  type BatchGetTaskCommandInput,
  type BatchGetTaskCommandOutput,
  BatchGetTaskCommand,
} from "./commands/BatchGetTaskCommand";
import { type ChatCommandInput, type ChatCommandOutput, ChatCommand } from "./commands/ChatCommand";
import {
  type CreateCommentCommandInput,
  type CreateCommentCommandOutput,
  CreateCommentCommand,
} from "./commands/CreateCommentCommand";
import {
  type CreateControlCommandInput,
  type CreateControlCommandOutput,
  CreateControlCommand,
} from "./commands/CreateControlCommand";
import {
  type CreateControlGroupCommandInput,
  type CreateControlGroupCommandOutput,
  CreateControlGroupCommand,
} from "./commands/CreateControlGroupCommand";
import {
  type CreateEnvironmentCommandInput,
  type CreateEnvironmentCommandOutput,
  CreateEnvironmentCommand,
} from "./commands/CreateEnvironmentCommand";
import {
  type CreateEnvironmentConnectionCommandInput,
  type CreateEnvironmentConnectionCommandOutput,
  CreateEnvironmentConnectionCommand,
} from "./commands/CreateEnvironmentConnectionCommand";
import {
  type CreateFrameworkCommandInput,
  type CreateFrameworkCommandOutput,
  CreateFrameworkCommand,
} from "./commands/CreateFrameworkCommand";
import {
  type CreateInvitationCommandInput,
  type CreateInvitationCommandOutput,
  CreateInvitationCommand,
} from "./commands/CreateInvitationCommand";
import {
  type CreatePermissionSetCommandInput,
  type CreatePermissionSetCommandOutput,
  CreatePermissionSetCommand,
} from "./commands/CreatePermissionSetCommand";
import {
  type CreateProjectCommandInput,
  type CreateProjectCommandOutput,
  CreateProjectCommand,
} from "./commands/CreateProjectCommand";
import {
  type DeleteCommentCommandInput,
  type DeleteCommentCommandOutput,
  DeleteCommentCommand,
} from "./commands/DeleteCommentCommand";
import {
  type DeleteControlCommandInput,
  type DeleteControlCommandOutput,
  DeleteControlCommand,
} from "./commands/DeleteControlCommand";
import {
  type DeleteControlGroupCommandInput,
  type DeleteControlGroupCommandOutput,
  DeleteControlGroupCommand,
} from "./commands/DeleteControlGroupCommand";
import {
  type DeleteEnvironmentCommandInput,
  type DeleteEnvironmentCommandOutput,
  DeleteEnvironmentCommand,
} from "./commands/DeleteEnvironmentCommand";
import {
  type DeleteEnvironmentConnectionCommandInput,
  type DeleteEnvironmentConnectionCommandOutput,
  DeleteEnvironmentConnectionCommand,
} from "./commands/DeleteEnvironmentConnectionCommand";
import {
  type DeleteEvidenceCommandInput,
  type DeleteEvidenceCommandOutput,
  DeleteEvidenceCommand,
} from "./commands/DeleteEvidenceCommand";
import {
  type DeleteFrameworkCommandInput,
  type DeleteFrameworkCommandOutput,
  DeleteFrameworkCommand,
} from "./commands/DeleteFrameworkCommand";
import {
  type DeleteInvitationCommandInput,
  type DeleteInvitationCommandOutput,
  DeleteInvitationCommand,
} from "./commands/DeleteInvitationCommand";
import {
  type DeletePermissionSetCommandInput,
  type DeletePermissionSetCommandOutput,
  DeletePermissionSetCommand,
} from "./commands/DeletePermissionSetCommand";
import {
  type DeleteProjectCommandInput,
  type DeleteProjectCommandOutput,
  DeleteProjectCommand,
} from "./commands/DeleteProjectCommand";
import {
  type DeregisterOrganizationDelegatedAdminCommandInput,
  type DeregisterOrganizationDelegatedAdminCommandOutput,
  DeregisterOrganizationDelegatedAdminCommand,
} from "./commands/DeregisterOrganizationDelegatedAdminCommand";
import {
  type DisableFrameworkCommandInput,
  type DisableFrameworkCommandOutput,
  DisableFrameworkCommand,
} from "./commands/DisableFrameworkCommand";
import {
  type EnableFrameworkCommandInput,
  type EnableFrameworkCommandOutput,
  EnableFrameworkCommand,
} from "./commands/EnableFrameworkCommand";
import {
  type GetAnnotationCommandInput,
  type GetAnnotationCommandOutput,
  GetAnnotationCommand,
} from "./commands/GetAnnotationCommand";
import {
  type GetAssessmentCommandInput,
  type GetAssessmentCommandOutput,
  GetAssessmentCommand,
} from "./commands/GetAssessmentCommand";
import {
  type GetAssessmentReportContentCommandInput,
  type GetAssessmentReportContentCommandOutput,
  GetAssessmentReportContentCommand,
} from "./commands/GetAssessmentReportContentCommand";
import {
  type GetAssessmentReportExportCommandInput,
  type GetAssessmentReportExportCommandOutput,
  GetAssessmentReportExportCommand,
} from "./commands/GetAssessmentReportExportCommand";
import {
  type GetChatMessagesCommandInput,
  type GetChatMessagesCommandOutput,
  GetChatMessagesCommand,
} from "./commands/GetChatMessagesCommand";
import {
  type GetCommentCommandInput,
  type GetCommentCommandOutput,
  GetCommentCommand,
} from "./commands/GetCommentCommand";
import {
  type GetControlCommandInput,
  type GetControlCommandOutput,
  GetControlCommand,
} from "./commands/GetControlCommand";
import {
  type GetControlGroupCommandInput,
  type GetControlGroupCommandOutput,
  GetControlGroupCommand,
} from "./commands/GetControlGroupCommand";
import {
  type GetControlStatusCommandInput,
  type GetControlStatusCommandOutput,
  GetControlStatusCommand,
} from "./commands/GetControlStatusCommand";
import {
  type GetEnvironmentCommandInput,
  type GetEnvironmentCommandOutput,
  GetEnvironmentCommand,
} from "./commands/GetEnvironmentCommand";
import {
  type GetEvidenceCommandInput,
  type GetEvidenceCommandOutput,
  GetEvidenceCommand,
} from "./commands/GetEvidenceCommand";
import {
  type GetEvidenceContentCommandInput,
  type GetEvidenceContentCommandOutput,
  GetEvidenceContentCommand,
} from "./commands/GetEvidenceContentCommand";
import {
  type GetFrameworkCommandInput,
  type GetFrameworkCommandOutput,
  GetFrameworkCommand,
} from "./commands/GetFrameworkCommand";
import {
  type GetInvitationCommandInput,
  type GetInvitationCommandOutput,
  GetInvitationCommand,
} from "./commands/GetInvitationCommand";
import {
  type GetPermissionSetCommandInput,
  type GetPermissionSetCommandOutput,
  GetPermissionSetCommand,
} from "./commands/GetPermissionSetCommand";
import {
  type GetProjectCommandInput,
  type GetProjectCommandOutput,
  GetProjectCommand,
} from "./commands/GetProjectCommand";
import {
  type GetResourceActivitiesQueryResultsCommandInput,
  type GetResourceActivitiesQueryResultsCommandOutput,
  GetResourceActivitiesQueryResultsCommand,
} from "./commands/GetResourceActivitiesQueryResultsCommand";
import { type GetTaskCommandInput, type GetTaskCommandOutput, GetTaskCommand } from "./commands/GetTaskCommand";
import {
  type ListAssessmentAnnotationsCommandInput,
  type ListAssessmentAnnotationsCommandOutput,
  ListAssessmentAnnotationsCommand,
} from "./commands/ListAssessmentAnnotationsCommand";
import {
  type ListAssessmentJournalRecordsCommandInput,
  type ListAssessmentJournalRecordsCommandOutput,
  ListAssessmentJournalRecordsCommand,
} from "./commands/ListAssessmentJournalRecordsCommand";
import {
  type ListAssessmentOutcomesCommandInput,
  type ListAssessmentOutcomesCommandOutput,
  ListAssessmentOutcomesCommand,
} from "./commands/ListAssessmentOutcomesCommand";
import {
  type ListAssessmentsCommandInput,
  type ListAssessmentsCommandOutput,
  ListAssessmentsCommand,
} from "./commands/ListAssessmentsCommand";
import {
  type ListChatSessionsCommandInput,
  type ListChatSessionsCommandOutput,
  ListChatSessionsCommand,
} from "./commands/ListChatSessionsCommand";
import {
  type ListCommentsCommandInput,
  type ListCommentsCommandOutput,
  ListCommentsCommand,
} from "./commands/ListCommentsCommand";
import {
  type ListConnectionItemsCommandInput,
  type ListConnectionItemsCommandOutput,
  ListConnectionItemsCommand,
} from "./commands/ListConnectionItemsCommand";
import {
  type ListControlGroupsCommandInput,
  type ListControlGroupsCommandOutput,
  ListControlGroupsCommand,
} from "./commands/ListControlGroupsCommand";
import {
  type ListControlResourcesCommandInput,
  type ListControlResourcesCommandOutput,
  ListControlResourcesCommand,
} from "./commands/ListControlResourcesCommand";
import {
  type ListControlsCommandInput,
  type ListControlsCommandOutput,
  ListControlsCommand,
} from "./commands/ListControlsCommand";
import {
  type ListDiscoveredResourcesCommandInput,
  type ListDiscoveredResourcesCommandOutput,
  ListDiscoveredResourcesCommand,
} from "./commands/ListDiscoveredResourcesCommand";
import {
  type ListEnabledFrameworksCommandInput,
  type ListEnabledFrameworksCommandOutput,
  ListEnabledFrameworksCommand,
} from "./commands/ListEnabledFrameworksCommand";
import {
  type ListEnvironmentConnectionsCommandInput,
  type ListEnvironmentConnectionsCommandOutput,
  ListEnvironmentConnectionsCommand,
} from "./commands/ListEnvironmentConnectionsCommand";
import {
  type ListEnvironmentsCommandInput,
  type ListEnvironmentsCommandOutput,
  ListEnvironmentsCommand,
} from "./commands/ListEnvironmentsCommand";
import {
  type ListEvidenceAnnotationsCommandInput,
  type ListEvidenceAnnotationsCommandOutput,
  ListEvidenceAnnotationsCommand,
} from "./commands/ListEvidenceAnnotationsCommand";
import {
  type ListEvidenceCommandInput,
  type ListEvidenceCommandOutput,
  ListEvidenceCommand,
} from "./commands/ListEvidenceCommand";
import {
  type ListFrameworksCommandInput,
  type ListFrameworksCommandOutput,
  ListFrameworksCommand,
} from "./commands/ListFrameworksCommand";
import {
  type ListInboundInvitationsCommandInput,
  type ListInboundInvitationsCommandOutput,
  ListInboundInvitationsCommand,
} from "./commands/ListInboundInvitationsCommand";
import {
  type ListOutboundInvitationsCommandInput,
  type ListOutboundInvitationsCommandOutput,
  ListOutboundInvitationsCommand,
} from "./commands/ListOutboundInvitationsCommand";
import {
  type ListPermissionSetAssignmentsCommandInput,
  type ListPermissionSetAssignmentsCommandOutput,
  ListPermissionSetAssignmentsCommand,
} from "./commands/ListPermissionSetAssignmentsCommand";
import {
  type ListPermissionSetsCommandInput,
  type ListPermissionSetsCommandOutput,
  ListPermissionSetsCommand,
} from "./commands/ListPermissionSetsCommand";
import {
  type ListProjectsCommandInput,
  type ListProjectsCommandOutput,
  ListProjectsCommand,
} from "./commands/ListProjectsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTaskHistoryCommandInput,
  type ListTaskHistoryCommandOutput,
  ListTaskHistoryCommand,
} from "./commands/ListTaskHistoryCommand";
import { type ListTasksCommandInput, type ListTasksCommandOutput, ListTasksCommand } from "./commands/ListTasksCommand";
import {
  type PublishFrameworkCommandInput,
  type PublishFrameworkCommandOutput,
  PublishFrameworkCommand,
} from "./commands/PublishFrameworkCommand";
import {
  type PutControlStatusOverrideCommandInput,
  type PutControlStatusOverrideCommandOutput,
  PutControlStatusOverrideCommand,
} from "./commands/PutControlStatusOverrideCommand";
import {
  type PutEvidenceCommandInput,
  type PutEvidenceCommandOutput,
  PutEvidenceCommand,
} from "./commands/PutEvidenceCommand";
import {
  type RegisterOrganizationDelegatedAdminCommandInput,
  type RegisterOrganizationDelegatedAdminCommandOutput,
  RegisterOrganizationDelegatedAdminCommand,
} from "./commands/RegisterOrganizationDelegatedAdminCommand";
import {
  type RejectInvitationCommandInput,
  type RejectInvitationCommandOutput,
  RejectInvitationCommand,
} from "./commands/RejectInvitationCommand";
import {
  type RevokePermissionSetCommandInput,
  type RevokePermissionSetCommandOutput,
  RevokePermissionSetCommand,
} from "./commands/RevokePermissionSetCommand";
import {
  type StartAssessmentCommandInput,
  type StartAssessmentCommandOutput,
  StartAssessmentCommand,
} from "./commands/StartAssessmentCommand";
import {
  type StartAssessmentReportExportCommandInput,
  type StartAssessmentReportExportCommandOutput,
  StartAssessmentReportExportCommand,
} from "./commands/StartAssessmentReportExportCommand";
import {
  type StartResourceActivitiesQueryCommandInput,
  type StartResourceActivitiesQueryCommandOutput,
  StartResourceActivitiesQueryCommand,
} from "./commands/StartResourceActivitiesQueryCommand";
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
  type UpdateCommentCommandInput,
  type UpdateCommentCommandOutput,
  UpdateCommentCommand,
} from "./commands/UpdateCommentCommand";
import {
  type UpdateControlCommandInput,
  type UpdateControlCommandOutput,
  UpdateControlCommand,
} from "./commands/UpdateControlCommand";
import {
  type UpdateControlGroupCommandInput,
  type UpdateControlGroupCommandOutput,
  UpdateControlGroupCommand,
} from "./commands/UpdateControlGroupCommand";
import {
  type UpdateEnvironmentCommandInput,
  type UpdateEnvironmentCommandOutput,
  UpdateEnvironmentCommand,
} from "./commands/UpdateEnvironmentCommand";
import {
  type UpdateEvidenceCommandInput,
  type UpdateEvidenceCommandOutput,
  UpdateEvidenceCommand,
} from "./commands/UpdateEvidenceCommand";
import {
  type UpdateFrameworkCommandInput,
  type UpdateFrameworkCommandOutput,
  UpdateFrameworkCommand,
} from "./commands/UpdateFrameworkCommand";
import {
  type UpdatePermissionSetCommandInput,
  type UpdatePermissionSetCommandOutput,
  UpdatePermissionSetCommand,
} from "./commands/UpdatePermissionSetCommand";
import {
  type UpdateProjectCommandInput,
  type UpdateProjectCommandOutput,
  UpdateProjectCommand,
} from "./commands/UpdateProjectCommand";
import {
  type UpdateTaskCommandInput,
  type UpdateTaskCommandOutput,
  UpdateTaskCommand,
} from "./commands/UpdateTaskCommand";
import { paginateGetChatMessages } from "./pagination/GetChatMessagesPaginator";
import { paginateGetResourceActivitiesQueryResults } from "./pagination/GetResourceActivitiesQueryResultsPaginator";
import { paginateListAssessmentAnnotations } from "./pagination/ListAssessmentAnnotationsPaginator";
import { paginateListAssessmentJournalRecords } from "./pagination/ListAssessmentJournalRecordsPaginator";
import { paginateListAssessmentOutcomes } from "./pagination/ListAssessmentOutcomesPaginator";
import { paginateListAssessments } from "./pagination/ListAssessmentsPaginator";
import { paginateListChatSessions } from "./pagination/ListChatSessionsPaginator";
import { paginateListComments } from "./pagination/ListCommentsPaginator";
import { paginateListConnectionItems } from "./pagination/ListConnectionItemsPaginator";
import { paginateListControlGroups } from "./pagination/ListControlGroupsPaginator";
import { paginateListControlResources } from "./pagination/ListControlResourcesPaginator";
import { paginateListControls } from "./pagination/ListControlsPaginator";
import { paginateListDiscoveredResources } from "./pagination/ListDiscoveredResourcesPaginator";
import { paginateListEnabledFrameworks } from "./pagination/ListEnabledFrameworksPaginator";
import { paginateListEnvironmentConnections } from "./pagination/ListEnvironmentConnectionsPaginator";
import { paginateListEnvironments } from "./pagination/ListEnvironmentsPaginator";
import { paginateListEvidenceAnnotations } from "./pagination/ListEvidenceAnnotationsPaginator";
import { paginateListEvidence } from "./pagination/ListEvidencePaginator";
import { paginateListFrameworks } from "./pagination/ListFrameworksPaginator";
import { paginateListInboundInvitations } from "./pagination/ListInboundInvitationsPaginator";
import { paginateListOutboundInvitations } from "./pagination/ListOutboundInvitationsPaginator";
import { paginateListPermissionSetAssignments } from "./pagination/ListPermissionSetAssignmentsPaginator";
import { paginateListPermissionSets } from "./pagination/ListPermissionSetsPaginator";
import { paginateListProjects } from "./pagination/ListProjectsPaginator";
import { paginateListTaskHistory } from "./pagination/ListTaskHistoryPaginator";
import { paginateListTasks } from "./pagination/ListTasksPaginator";

const commands = {
  AcceptInvitationCommand,
  AssignPermissionSetCommand,
  BatchGetCommentCommand,
  BatchGetControlCommand,
  BatchGetTaskCommand,
  ChatCommand,
  CreateCommentCommand,
  CreateControlCommand,
  CreateControlGroupCommand,
  CreateEnvironmentCommand,
  CreateEnvironmentConnectionCommand,
  CreateFrameworkCommand,
  CreateInvitationCommand,
  CreatePermissionSetCommand,
  CreateProjectCommand,
  DeleteCommentCommand,
  DeleteControlCommand,
  DeleteControlGroupCommand,
  DeleteEnvironmentCommand,
  DeleteEnvironmentConnectionCommand,
  DeleteEvidenceCommand,
  DeleteFrameworkCommand,
  DeleteInvitationCommand,
  DeletePermissionSetCommand,
  DeleteProjectCommand,
  DeregisterOrganizationDelegatedAdminCommand,
  DisableFrameworkCommand,
  EnableFrameworkCommand,
  GetAnnotationCommand,
  GetAssessmentCommand,
  GetAssessmentReportContentCommand,
  GetAssessmentReportExportCommand,
  GetChatMessagesCommand,
  GetCommentCommand,
  GetControlCommand,
  GetControlGroupCommand,
  GetControlStatusCommand,
  GetEnvironmentCommand,
  GetEvidenceCommand,
  GetEvidenceContentCommand,
  GetFrameworkCommand,
  GetInvitationCommand,
  GetPermissionSetCommand,
  GetProjectCommand,
  GetResourceActivitiesQueryResultsCommand,
  GetTaskCommand,
  ListAssessmentAnnotationsCommand,
  ListAssessmentJournalRecordsCommand,
  ListAssessmentOutcomesCommand,
  ListAssessmentsCommand,
  ListChatSessionsCommand,
  ListCommentsCommand,
  ListConnectionItemsCommand,
  ListControlGroupsCommand,
  ListControlResourcesCommand,
  ListControlsCommand,
  ListDiscoveredResourcesCommand,
  ListEnabledFrameworksCommand,
  ListEnvironmentConnectionsCommand,
  ListEnvironmentsCommand,
  ListEvidenceCommand,
  ListEvidenceAnnotationsCommand,
  ListFrameworksCommand,
  ListInboundInvitationsCommand,
  ListOutboundInvitationsCommand,
  ListPermissionSetAssignmentsCommand,
  ListPermissionSetsCommand,
  ListProjectsCommand,
  ListTagsForResourceCommand,
  ListTaskHistoryCommand,
  ListTasksCommand,
  PublishFrameworkCommand,
  PutControlStatusOverrideCommand,
  PutEvidenceCommand,
  RegisterOrganizationDelegatedAdminCommand,
  RejectInvitationCommand,
  RevokePermissionSetCommand,
  StartAssessmentCommand,
  StartAssessmentReportExportCommand,
  StartResourceActivitiesQueryCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateCommentCommand,
  UpdateControlCommand,
  UpdateControlGroupCommand,
  UpdateEnvironmentCommand,
  UpdateEvidenceCommand,
  UpdateFrameworkCommand,
  UpdatePermissionSetCommand,
  UpdateProjectCommand,
  UpdateTaskCommand,
};
const paginators = {
  paginateGetChatMessages,
  paginateGetResourceActivitiesQueryResults,
  paginateListAssessmentAnnotations,
  paginateListAssessmentJournalRecords,
  paginateListAssessmentOutcomes,
  paginateListAssessments,
  paginateListChatSessions,
  paginateListComments,
  paginateListConnectionItems,
  paginateListControlGroups,
  paginateListControlResources,
  paginateListControls,
  paginateListDiscoveredResources,
  paginateListEnabledFrameworks,
  paginateListEnvironmentConnections,
  paginateListEnvironments,
  paginateListEvidence,
  paginateListEvidenceAnnotations,
  paginateListFrameworks,
  paginateListInboundInvitations,
  paginateListOutboundInvitations,
  paginateListPermissionSetAssignments,
  paginateListPermissionSets,
  paginateListProjects,
  paginateListTaskHistory,
  paginateListTasks,
};

/**
 * @public
 */
export interface AssuranceRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Assurance {
  /**
   * @see {@link AcceptInvitationCommand}
   */
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<AcceptInvitationCommandOutput>;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link AssignPermissionSetCommand}
   */
  assignPermissionSet(
    args: AssignPermissionSetCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<AssignPermissionSetCommandOutput>;
  assignPermissionSet(
    args: AssignPermissionSetCommandInput,
    cb: (err: any, data?: AssignPermissionSetCommandOutput) => void
  ): void;
  assignPermissionSet(
    args: AssignPermissionSetCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: AssignPermissionSetCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetCommentCommand}
   */
  batchGetComment(
    args: BatchGetCommentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<BatchGetCommentCommandOutput>;
  batchGetComment(
    args: BatchGetCommentCommandInput,
    cb: (err: any, data?: BatchGetCommentCommandOutput) => void
  ): void;
  batchGetComment(
    args: BatchGetCommentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: BatchGetCommentCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetControlCommand}
   */
  batchGetControl(
    args: BatchGetControlCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<BatchGetControlCommandOutput>;
  batchGetControl(
    args: BatchGetControlCommandInput,
    cb: (err: any, data?: BatchGetControlCommandOutput) => void
  ): void;
  batchGetControl(
    args: BatchGetControlCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: BatchGetControlCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetTaskCommand}
   */
  batchGetTask(
    args: BatchGetTaskCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<BatchGetTaskCommandOutput>;
  batchGetTask(
    args: BatchGetTaskCommandInput,
    cb: (err: any, data?: BatchGetTaskCommandOutput) => void
  ): void;
  batchGetTask(
    args: BatchGetTaskCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: BatchGetTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link ChatCommand}
   */
  chat(
    args: ChatCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ChatCommandOutput>;
  chat(
    args: ChatCommandInput,
    cb: (err: any, data?: ChatCommandOutput) => void
  ): void;
  chat(
    args: ChatCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ChatCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCommentCommand}
   */
  createComment(
    args: CreateCommentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateCommentCommandOutput>;
  createComment(
    args: CreateCommentCommandInput,
    cb: (err: any, data?: CreateCommentCommandOutput) => void
  ): void;
  createComment(
    args: CreateCommentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateCommentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateControlCommand}
   */
  createControl(
    args: CreateControlCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateControlCommandOutput>;
  createControl(
    args: CreateControlCommandInput,
    cb: (err: any, data?: CreateControlCommandOutput) => void
  ): void;
  createControl(
    args: CreateControlCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateControlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateControlGroupCommand}
   */
  createControlGroup(
    args: CreateControlGroupCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateControlGroupCommandOutput>;
  createControlGroup(
    args: CreateControlGroupCommandInput,
    cb: (err: any, data?: CreateControlGroupCommandOutput) => void
  ): void;
  createControlGroup(
    args: CreateControlGroupCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateControlGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentCommand}
   */
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateEnvironmentCommandOutput>;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentConnectionCommand}
   */
  createEnvironmentConnection(
    args: CreateEnvironmentConnectionCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateEnvironmentConnectionCommandOutput>;
  createEnvironmentConnection(
    args: CreateEnvironmentConnectionCommandInput,
    cb: (err: any, data?: CreateEnvironmentConnectionCommandOutput) => void
  ): void;
  createEnvironmentConnection(
    args: CreateEnvironmentConnectionCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateEnvironmentConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFrameworkCommand}
   */
  createFramework(
    args: CreateFrameworkCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateFrameworkCommandOutput>;
  createFramework(
    args: CreateFrameworkCommandInput,
    cb: (err: any, data?: CreateFrameworkCommandOutput) => void
  ): void;
  createFramework(
    args: CreateFrameworkCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateFrameworkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInvitationCommand}
   */
  createInvitation(
    args: CreateInvitationCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateInvitationCommandOutput>;
  createInvitation(
    args: CreateInvitationCommandInput,
    cb: (err: any, data?: CreateInvitationCommandOutput) => void
  ): void;
  createInvitation(
    args: CreateInvitationCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePermissionSetCommand}
   */
  createPermissionSet(
    args: CreatePermissionSetCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreatePermissionSetCommandOutput>;
  createPermissionSet(
    args: CreatePermissionSetCommandInput,
    cb: (err: any, data?: CreatePermissionSetCommandOutput) => void
  ): void;
  createPermissionSet(
    args: CreatePermissionSetCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreatePermissionSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProjectCommand}
   */
  createProject(
    args: CreateProjectCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<CreateProjectCommandOutput>;
  createProject(
    args: CreateProjectCommandInput,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;
  createProject(
    args: CreateProjectCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCommentCommand}
   */
  deleteComment(
    args: DeleteCommentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteCommentCommandOutput>;
  deleteComment(
    args: DeleteCommentCommandInput,
    cb: (err: any, data?: DeleteCommentCommandOutput) => void
  ): void;
  deleteComment(
    args: DeleteCommentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteCommentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteControlCommand}
   */
  deleteControl(
    args: DeleteControlCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteControlCommandOutput>;
  deleteControl(
    args: DeleteControlCommandInput,
    cb: (err: any, data?: DeleteControlCommandOutput) => void
  ): void;
  deleteControl(
    args: DeleteControlCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteControlCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteControlGroupCommand}
   */
  deleteControlGroup(
    args: DeleteControlGroupCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteControlGroupCommandOutput>;
  deleteControlGroup(
    args: DeleteControlGroupCommandInput,
    cb: (err: any, data?: DeleteControlGroupCommandOutput) => void
  ): void;
  deleteControlGroup(
    args: DeleteControlGroupCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteControlGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentCommand}
   */
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteEnvironmentCommandOutput>;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentConnectionCommand}
   */
  deleteEnvironmentConnection(
    args: DeleteEnvironmentConnectionCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteEnvironmentConnectionCommandOutput>;
  deleteEnvironmentConnection(
    args: DeleteEnvironmentConnectionCommandInput,
    cb: (err: any, data?: DeleteEnvironmentConnectionCommandOutput) => void
  ): void;
  deleteEnvironmentConnection(
    args: DeleteEnvironmentConnectionCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEvidenceCommand}
   */
  deleteEvidence(
    args: DeleteEvidenceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteEvidenceCommandOutput>;
  deleteEvidence(
    args: DeleteEvidenceCommandInput,
    cb: (err: any, data?: DeleteEvidenceCommandOutput) => void
  ): void;
  deleteEvidence(
    args: DeleteEvidenceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteEvidenceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFrameworkCommand}
   */
  deleteFramework(
    args: DeleteFrameworkCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteFrameworkCommandOutput>;
  deleteFramework(
    args: DeleteFrameworkCommandInput,
    cb: (err: any, data?: DeleteFrameworkCommandOutput) => void
  ): void;
  deleteFramework(
    args: DeleteFrameworkCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteFrameworkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInvitationCommand}
   */
  deleteInvitation(
    args: DeleteInvitationCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteInvitationCommandOutput>;
  deleteInvitation(
    args: DeleteInvitationCommandInput,
    cb: (err: any, data?: DeleteInvitationCommandOutput) => void
  ): void;
  deleteInvitation(
    args: DeleteInvitationCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePermissionSetCommand}
   */
  deletePermissionSet(
    args: DeletePermissionSetCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeletePermissionSetCommandOutput>;
  deletePermissionSet(
    args: DeletePermissionSetCommandInput,
    cb: (err: any, data?: DeletePermissionSetCommandOutput) => void
  ): void;
  deletePermissionSet(
    args: DeletePermissionSetCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeletePermissionSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProjectCommand}
   */
  deleteProject(
    args: DeleteProjectCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeleteProjectCommandOutput>;
  deleteProject(
    args: DeleteProjectCommandInput,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;
  deleteProject(
    args: DeleteProjectCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterOrganizationDelegatedAdminCommand}
   */
  deregisterOrganizationDelegatedAdmin(
    args: DeregisterOrganizationDelegatedAdminCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DeregisterOrganizationDelegatedAdminCommandOutput>;
  deregisterOrganizationDelegatedAdmin(
    args: DeregisterOrganizationDelegatedAdminCommandInput,
    cb: (err: any, data?: DeregisterOrganizationDelegatedAdminCommandOutput) => void
  ): void;
  deregisterOrganizationDelegatedAdmin(
    args: DeregisterOrganizationDelegatedAdminCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DeregisterOrganizationDelegatedAdminCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableFrameworkCommand}
   */
  disableFramework(
    args: DisableFrameworkCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<DisableFrameworkCommandOutput>;
  disableFramework(
    args: DisableFrameworkCommandInput,
    cb: (err: any, data?: DisableFrameworkCommandOutput) => void
  ): void;
  disableFramework(
    args: DisableFrameworkCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: DisableFrameworkCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableFrameworkCommand}
   */
  enableFramework(
    args: EnableFrameworkCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<EnableFrameworkCommandOutput>;
  enableFramework(
    args: EnableFrameworkCommandInput,
    cb: (err: any, data?: EnableFrameworkCommandOutput) => void
  ): void;
  enableFramework(
    args: EnableFrameworkCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: EnableFrameworkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAnnotationCommand}
   */
  getAnnotation(
    args: GetAnnotationCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetAnnotationCommandOutput>;
  getAnnotation(
    args: GetAnnotationCommandInput,
    cb: (err: any, data?: GetAnnotationCommandOutput) => void
  ): void;
  getAnnotation(
    args: GetAnnotationCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetAnnotationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssessmentCommand}
   */
  getAssessment(
    args: GetAssessmentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetAssessmentCommandOutput>;
  getAssessment(
    args: GetAssessmentCommandInput,
    cb: (err: any, data?: GetAssessmentCommandOutput) => void
  ): void;
  getAssessment(
    args: GetAssessmentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetAssessmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssessmentReportContentCommand}
   */
  getAssessmentReportContent(
    args: GetAssessmentReportContentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetAssessmentReportContentCommandOutput>;
  getAssessmentReportContent(
    args: GetAssessmentReportContentCommandInput,
    cb: (err: any, data?: GetAssessmentReportContentCommandOutput) => void
  ): void;
  getAssessmentReportContent(
    args: GetAssessmentReportContentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetAssessmentReportContentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssessmentReportExportCommand}
   */
  getAssessmentReportExport(
    args: GetAssessmentReportExportCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetAssessmentReportExportCommandOutput>;
  getAssessmentReportExport(
    args: GetAssessmentReportExportCommandInput,
    cb: (err: any, data?: GetAssessmentReportExportCommandOutput) => void
  ): void;
  getAssessmentReportExport(
    args: GetAssessmentReportExportCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetAssessmentReportExportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetChatMessagesCommand}
   */
  getChatMessages(
    args: GetChatMessagesCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetChatMessagesCommandOutput>;
  getChatMessages(
    args: GetChatMessagesCommandInput,
    cb: (err: any, data?: GetChatMessagesCommandOutput) => void
  ): void;
  getChatMessages(
    args: GetChatMessagesCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetChatMessagesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCommentCommand}
   */
  getComment(
    args: GetCommentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetCommentCommandOutput>;
  getComment(
    args: GetCommentCommandInput,
    cb: (err: any, data?: GetCommentCommandOutput) => void
  ): void;
  getComment(
    args: GetCommentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetCommentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetControlCommand}
   */
  getControl(
    args: GetControlCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetControlCommandOutput>;
  getControl(
    args: GetControlCommandInput,
    cb: (err: any, data?: GetControlCommandOutput) => void
  ): void;
  getControl(
    args: GetControlCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetControlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetControlGroupCommand}
   */
  getControlGroup(
    args: GetControlGroupCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetControlGroupCommandOutput>;
  getControlGroup(
    args: GetControlGroupCommandInput,
    cb: (err: any, data?: GetControlGroupCommandOutput) => void
  ): void;
  getControlGroup(
    args: GetControlGroupCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetControlGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetControlStatusCommand}
   */
  getControlStatus(
    args: GetControlStatusCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetControlStatusCommandOutput>;
  getControlStatus(
    args: GetControlStatusCommandInput,
    cb: (err: any, data?: GetControlStatusCommandOutput) => void
  ): void;
  getControlStatus(
    args: GetControlStatusCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetControlStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentCommand}
   */
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetEnvironmentCommandOutput>;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEvidenceCommand}
   */
  getEvidence(
    args: GetEvidenceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetEvidenceCommandOutput>;
  getEvidence(
    args: GetEvidenceCommandInput,
    cb: (err: any, data?: GetEvidenceCommandOutput) => void
  ): void;
  getEvidence(
    args: GetEvidenceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetEvidenceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEvidenceContentCommand}
   */
  getEvidenceContent(
    args: GetEvidenceContentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetEvidenceContentCommandOutput>;
  getEvidenceContent(
    args: GetEvidenceContentCommandInput,
    cb: (err: any, data?: GetEvidenceContentCommandOutput) => void
  ): void;
  getEvidenceContent(
    args: GetEvidenceContentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetEvidenceContentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFrameworkCommand}
   */
  getFramework(
    args: GetFrameworkCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetFrameworkCommandOutput>;
  getFramework(
    args: GetFrameworkCommandInput,
    cb: (err: any, data?: GetFrameworkCommandOutput) => void
  ): void;
  getFramework(
    args: GetFrameworkCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetFrameworkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvitationCommand}
   */
  getInvitation(
    args: GetInvitationCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetInvitationCommandOutput>;
  getInvitation(
    args: GetInvitationCommandInput,
    cb: (err: any, data?: GetInvitationCommandOutput) => void
  ): void;
  getInvitation(
    args: GetInvitationCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPermissionSetCommand}
   */
  getPermissionSet(
    args: GetPermissionSetCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetPermissionSetCommandOutput>;
  getPermissionSet(
    args: GetPermissionSetCommandInput,
    cb: (err: any, data?: GetPermissionSetCommandOutput) => void
  ): void;
  getPermissionSet(
    args: GetPermissionSetCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetPermissionSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProjectCommand}
   */
  getProject(
    args: GetProjectCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetProjectCommandOutput>;
  getProject(
    args: GetProjectCommandInput,
    cb: (err: any, data?: GetProjectCommandOutput) => void
  ): void;
  getProject(
    args: GetProjectCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceActivitiesQueryResultsCommand}
   */
  getResourceActivitiesQueryResults(
    args: GetResourceActivitiesQueryResultsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetResourceActivitiesQueryResultsCommandOutput>;
  getResourceActivitiesQueryResults(
    args: GetResourceActivitiesQueryResultsCommandInput,
    cb: (err: any, data?: GetResourceActivitiesQueryResultsCommandOutput) => void
  ): void;
  getResourceActivitiesQueryResults(
    args: GetResourceActivitiesQueryResultsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetResourceActivitiesQueryResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTaskCommand}
   */
  getTask(
    args: GetTaskCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<GetTaskCommandOutput>;
  getTask(
    args: GetTaskCommandInput,
    cb: (err: any, data?: GetTaskCommandOutput) => void
  ): void;
  getTask(
    args: GetTaskCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: GetTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssessmentAnnotationsCommand}
   */
  listAssessmentAnnotations(
    args: ListAssessmentAnnotationsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListAssessmentAnnotationsCommandOutput>;
  listAssessmentAnnotations(
    args: ListAssessmentAnnotationsCommandInput,
    cb: (err: any, data?: ListAssessmentAnnotationsCommandOutput) => void
  ): void;
  listAssessmentAnnotations(
    args: ListAssessmentAnnotationsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListAssessmentAnnotationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssessmentJournalRecordsCommand}
   */
  listAssessmentJournalRecords(
    args: ListAssessmentJournalRecordsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListAssessmentJournalRecordsCommandOutput>;
  listAssessmentJournalRecords(
    args: ListAssessmentJournalRecordsCommandInput,
    cb: (err: any, data?: ListAssessmentJournalRecordsCommandOutput) => void
  ): void;
  listAssessmentJournalRecords(
    args: ListAssessmentJournalRecordsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListAssessmentJournalRecordsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssessmentOutcomesCommand}
   */
  listAssessmentOutcomes(
    args: ListAssessmentOutcomesCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListAssessmentOutcomesCommandOutput>;
  listAssessmentOutcomes(
    args: ListAssessmentOutcomesCommandInput,
    cb: (err: any, data?: ListAssessmentOutcomesCommandOutput) => void
  ): void;
  listAssessmentOutcomes(
    args: ListAssessmentOutcomesCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListAssessmentOutcomesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssessmentsCommand}
   */
  listAssessments(
    args: ListAssessmentsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListAssessmentsCommandOutput>;
  listAssessments(
    args: ListAssessmentsCommandInput,
    cb: (err: any, data?: ListAssessmentsCommandOutput) => void
  ): void;
  listAssessments(
    args: ListAssessmentsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListAssessmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChatSessionsCommand}
   */
  listChatSessions(
    args: ListChatSessionsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListChatSessionsCommandOutput>;
  listChatSessions(
    args: ListChatSessionsCommandInput,
    cb: (err: any, data?: ListChatSessionsCommandOutput) => void
  ): void;
  listChatSessions(
    args: ListChatSessionsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListChatSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCommentsCommand}
   */
  listComments(
    args: ListCommentsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListCommentsCommandOutput>;
  listComments(
    args: ListCommentsCommandInput,
    cb: (err: any, data?: ListCommentsCommandOutput) => void
  ): void;
  listComments(
    args: ListCommentsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListCommentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectionItemsCommand}
   */
  listConnectionItems(
    args: ListConnectionItemsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListConnectionItemsCommandOutput>;
  listConnectionItems(
    args: ListConnectionItemsCommandInput,
    cb: (err: any, data?: ListConnectionItemsCommandOutput) => void
  ): void;
  listConnectionItems(
    args: ListConnectionItemsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListConnectionItemsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListControlGroupsCommand}
   */
  listControlGroups(
    args: ListControlGroupsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListControlGroupsCommandOutput>;
  listControlGroups(
    args: ListControlGroupsCommandInput,
    cb: (err: any, data?: ListControlGroupsCommandOutput) => void
  ): void;
  listControlGroups(
    args: ListControlGroupsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListControlGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListControlResourcesCommand}
   */
  listControlResources(
    args: ListControlResourcesCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListControlResourcesCommandOutput>;
  listControlResources(
    args: ListControlResourcesCommandInput,
    cb: (err: any, data?: ListControlResourcesCommandOutput) => void
  ): void;
  listControlResources(
    args: ListControlResourcesCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListControlResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListControlsCommand}
   */
  listControls(
    args: ListControlsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListControlsCommandOutput>;
  listControls(
    args: ListControlsCommandInput,
    cb: (err: any, data?: ListControlsCommandOutput) => void
  ): void;
  listControls(
    args: ListControlsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDiscoveredResourcesCommand}
   */
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListDiscoveredResourcesCommandOutput>;
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    cb: (err: any, data?: ListDiscoveredResourcesCommandOutput) => void
  ): void;
  listDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListDiscoveredResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnabledFrameworksCommand}
   */
  listEnabledFrameworks(
    args: ListEnabledFrameworksCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListEnabledFrameworksCommandOutput>;
  listEnabledFrameworks(
    args: ListEnabledFrameworksCommandInput,
    cb: (err: any, data?: ListEnabledFrameworksCommandOutput) => void
  ): void;
  listEnabledFrameworks(
    args: ListEnabledFrameworksCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListEnabledFrameworksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentConnectionsCommand}
   */
  listEnvironmentConnections(
    args: ListEnvironmentConnectionsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListEnvironmentConnectionsCommandOutput>;
  listEnvironmentConnections(
    args: ListEnvironmentConnectionsCommandInput,
    cb: (err: any, data?: ListEnvironmentConnectionsCommandOutput) => void
  ): void;
  listEnvironmentConnections(
    args: ListEnvironmentConnectionsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListEnvironmentConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentsCommand}
   */
  listEnvironments(): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEvidenceCommand}
   */
  listEvidence(
    args: ListEvidenceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListEvidenceCommandOutput>;
  listEvidence(
    args: ListEvidenceCommandInput,
    cb: (err: any, data?: ListEvidenceCommandOutput) => void
  ): void;
  listEvidence(
    args: ListEvidenceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListEvidenceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEvidenceAnnotationsCommand}
   */
  listEvidenceAnnotations(
    args: ListEvidenceAnnotationsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListEvidenceAnnotationsCommandOutput>;
  listEvidenceAnnotations(
    args: ListEvidenceAnnotationsCommandInput,
    cb: (err: any, data?: ListEvidenceAnnotationsCommandOutput) => void
  ): void;
  listEvidenceAnnotations(
    args: ListEvidenceAnnotationsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListEvidenceAnnotationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFrameworksCommand}
   */
  listFrameworks(
    args: ListFrameworksCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListFrameworksCommandOutput>;
  listFrameworks(
    args: ListFrameworksCommandInput,
    cb: (err: any, data?: ListFrameworksCommandOutput) => void
  ): void;
  listFrameworks(
    args: ListFrameworksCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListFrameworksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInboundInvitationsCommand}
   */
  listInboundInvitations(): Promise<ListInboundInvitationsCommandOutput>;
  listInboundInvitations(
    args: ListInboundInvitationsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListInboundInvitationsCommandOutput>;
  listInboundInvitations(
    args: ListInboundInvitationsCommandInput,
    cb: (err: any, data?: ListInboundInvitationsCommandOutput) => void
  ): void;
  listInboundInvitations(
    args: ListInboundInvitationsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListInboundInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOutboundInvitationsCommand}
   */
  listOutboundInvitations(
    args: ListOutboundInvitationsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListOutboundInvitationsCommandOutput>;
  listOutboundInvitations(
    args: ListOutboundInvitationsCommandInput,
    cb: (err: any, data?: ListOutboundInvitationsCommandOutput) => void
  ): void;
  listOutboundInvitations(
    args: ListOutboundInvitationsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListOutboundInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPermissionSetAssignmentsCommand}
   */
  listPermissionSetAssignments(
    args: ListPermissionSetAssignmentsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListPermissionSetAssignmentsCommandOutput>;
  listPermissionSetAssignments(
    args: ListPermissionSetAssignmentsCommandInput,
    cb: (err: any, data?: ListPermissionSetAssignmentsCommandOutput) => void
  ): void;
  listPermissionSetAssignments(
    args: ListPermissionSetAssignmentsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListPermissionSetAssignmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPermissionSetsCommand}
   */
  listPermissionSets(
    args: ListPermissionSetsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListPermissionSetsCommandOutput>;
  listPermissionSets(
    args: ListPermissionSetsCommandInput,
    cb: (err: any, data?: ListPermissionSetsCommandOutput) => void
  ): void;
  listPermissionSets(
    args: ListPermissionSetsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListPermissionSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectsCommand}
   */
  listProjects(
    args: ListProjectsCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListProjectsCommandOutput>;
  listProjects(
    args: ListProjectsCommandInput,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;
  listProjects(
    args: ListProjectsCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTaskHistoryCommand}
   */
  listTaskHistory(
    args: ListTaskHistoryCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListTaskHistoryCommandOutput>;
  listTaskHistory(
    args: ListTaskHistoryCommandInput,
    cb: (err: any, data?: ListTaskHistoryCommandOutput) => void
  ): void;
  listTaskHistory(
    args: ListTaskHistoryCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListTaskHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTasksCommand}
   */
  listTasks(
    args: ListTasksCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<ListTasksCommandOutput>;
  listTasks(
    args: ListTasksCommandInput,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;
  listTasks(
    args: ListTasksCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishFrameworkCommand}
   */
  publishFramework(
    args: PublishFrameworkCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<PublishFrameworkCommandOutput>;
  publishFramework(
    args: PublishFrameworkCommandInput,
    cb: (err: any, data?: PublishFrameworkCommandOutput) => void
  ): void;
  publishFramework(
    args: PublishFrameworkCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: PublishFrameworkCommandOutput) => void
  ): void;

  /**
   * @see {@link PutControlStatusOverrideCommand}
   */
  putControlStatusOverride(
    args: PutControlStatusOverrideCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<PutControlStatusOverrideCommandOutput>;
  putControlStatusOverride(
    args: PutControlStatusOverrideCommandInput,
    cb: (err: any, data?: PutControlStatusOverrideCommandOutput) => void
  ): void;
  putControlStatusOverride(
    args: PutControlStatusOverrideCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: PutControlStatusOverrideCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEvidenceCommand}
   */
  putEvidence(
    args: PutEvidenceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<PutEvidenceCommandOutput>;
  putEvidence(
    args: PutEvidenceCommandInput,
    cb: (err: any, data?: PutEvidenceCommandOutput) => void
  ): void;
  putEvidence(
    args: PutEvidenceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: PutEvidenceCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterOrganizationDelegatedAdminCommand}
   */
  registerOrganizationDelegatedAdmin(
    args: RegisterOrganizationDelegatedAdminCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<RegisterOrganizationDelegatedAdminCommandOutput>;
  registerOrganizationDelegatedAdmin(
    args: RegisterOrganizationDelegatedAdminCommandInput,
    cb: (err: any, data?: RegisterOrganizationDelegatedAdminCommandOutput) => void
  ): void;
  registerOrganizationDelegatedAdmin(
    args: RegisterOrganizationDelegatedAdminCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: RegisterOrganizationDelegatedAdminCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectInvitationCommand}
   */
  rejectInvitation(
    args: RejectInvitationCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<RejectInvitationCommandOutput>;
  rejectInvitation(
    args: RejectInvitationCommandInput,
    cb: (err: any, data?: RejectInvitationCommandOutput) => void
  ): void;
  rejectInvitation(
    args: RejectInvitationCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: RejectInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokePermissionSetCommand}
   */
  revokePermissionSet(
    args: RevokePermissionSetCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<RevokePermissionSetCommandOutput>;
  revokePermissionSet(
    args: RevokePermissionSetCommandInput,
    cb: (err: any, data?: RevokePermissionSetCommandOutput) => void
  ): void;
  revokePermissionSet(
    args: RevokePermissionSetCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: RevokePermissionSetCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAssessmentCommand}
   */
  startAssessment(
    args: StartAssessmentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<StartAssessmentCommandOutput>;
  startAssessment(
    args: StartAssessmentCommandInput,
    cb: (err: any, data?: StartAssessmentCommandOutput) => void
  ): void;
  startAssessment(
    args: StartAssessmentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: StartAssessmentCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAssessmentReportExportCommand}
   */
  startAssessmentReportExport(
    args: StartAssessmentReportExportCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<StartAssessmentReportExportCommandOutput>;
  startAssessmentReportExport(
    args: StartAssessmentReportExportCommandInput,
    cb: (err: any, data?: StartAssessmentReportExportCommandOutput) => void
  ): void;
  startAssessmentReportExport(
    args: StartAssessmentReportExportCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: StartAssessmentReportExportCommandOutput) => void
  ): void;

  /**
   * @see {@link StartResourceActivitiesQueryCommand}
   */
  startResourceActivitiesQuery(
    args: StartResourceActivitiesQueryCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<StartResourceActivitiesQueryCommandOutput>;
  startResourceActivitiesQuery(
    args: StartResourceActivitiesQueryCommandInput,
    cb: (err: any, data?: StartResourceActivitiesQueryCommandOutput) => void
  ): void;
  startResourceActivitiesQuery(
    args: StartResourceActivitiesQueryCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: StartResourceActivitiesQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCommentCommand}
   */
  updateComment(
    args: UpdateCommentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateCommentCommandOutput>;
  updateComment(
    args: UpdateCommentCommandInput,
    cb: (err: any, data?: UpdateCommentCommandOutput) => void
  ): void;
  updateComment(
    args: UpdateCommentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateCommentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateControlCommand}
   */
  updateControl(
    args: UpdateControlCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateControlCommandOutput>;
  updateControl(
    args: UpdateControlCommandInput,
    cb: (err: any, data?: UpdateControlCommandOutput) => void
  ): void;
  updateControl(
    args: UpdateControlCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateControlCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateControlGroupCommand}
   */
  updateControlGroup(
    args: UpdateControlGroupCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateControlGroupCommandOutput>;
  updateControlGroup(
    args: UpdateControlGroupCommandInput,
    cb: (err: any, data?: UpdateControlGroupCommandOutput) => void
  ): void;
  updateControlGroup(
    args: UpdateControlGroupCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateControlGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentCommand}
   */
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateEnvironmentCommandOutput>;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEvidenceCommand}
   */
  updateEvidence(
    args: UpdateEvidenceCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateEvidenceCommandOutput>;
  updateEvidence(
    args: UpdateEvidenceCommandInput,
    cb: (err: any, data?: UpdateEvidenceCommandOutput) => void
  ): void;
  updateEvidence(
    args: UpdateEvidenceCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateEvidenceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFrameworkCommand}
   */
  updateFramework(
    args: UpdateFrameworkCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateFrameworkCommandOutput>;
  updateFramework(
    args: UpdateFrameworkCommandInput,
    cb: (err: any, data?: UpdateFrameworkCommandOutput) => void
  ): void;
  updateFramework(
    args: UpdateFrameworkCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateFrameworkCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePermissionSetCommand}
   */
  updatePermissionSet(
    args: UpdatePermissionSetCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdatePermissionSetCommandOutput>;
  updatePermissionSet(
    args: UpdatePermissionSetCommandInput,
    cb: (err: any, data?: UpdatePermissionSetCommandOutput) => void
  ): void;
  updatePermissionSet(
    args: UpdatePermissionSetCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdatePermissionSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProjectCommand}
   */
  updateProject(
    args: UpdateProjectCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateProjectCommandOutput>;
  updateProject(
    args: UpdateProjectCommandInput,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;
  updateProject(
    args: UpdateProjectCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTaskCommand}
   */
  updateTask(
    args: UpdateTaskCommandInput,
    options?: AssuranceRequestOptions
  ): Promise<UpdateTaskCommandOutput>;
  updateTask(
    args: UpdateTaskCommandInput,
    cb: (err: any, data?: UpdateTaskCommandOutput) => void
  ): void;
  updateTask(
    args: UpdateTaskCommandInput,
    options: AssuranceRequestOptions,
    cb: (err: any, data?: UpdateTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link GetChatMessagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetChatMessagesCommandOutput}.
   */
  paginateGetChatMessages(
    args: GetChatMessagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetChatMessagesCommandOutput, NonNullable<GetChatMessagesCommandOutput["messages"]>[number]>;

  /**
   * @see {@link GetResourceActivitiesQueryResultsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetResourceActivitiesQueryResultsCommandOutput}.
   */
  paginateGetResourceActivitiesQueryResults(
    args: GetResourceActivitiesQueryResultsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetResourceActivitiesQueryResultsCommandOutput, NonNullable<GetResourceActivitiesQueryResultsCommandOutput["entries"]>[number]>;

  /**
   * @see {@link ListAssessmentAnnotationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssessmentAnnotationsCommandOutput}.
   */
  paginateListAssessmentAnnotations(
    args: ListAssessmentAnnotationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssessmentAnnotationsCommandOutput, NonNullable<ListAssessmentAnnotationsCommandOutput["annotations"]>[number]>;

  /**
   * @see {@link ListAssessmentJournalRecordsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssessmentJournalRecordsCommandOutput}.
   */
  paginateListAssessmentJournalRecords(
    args: ListAssessmentJournalRecordsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssessmentJournalRecordsCommandOutput, NonNullable<ListAssessmentJournalRecordsCommandOutput["records"]>[number]>;

  /**
   * @see {@link ListAssessmentOutcomesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssessmentOutcomesCommandOutput}.
   */
  paginateListAssessmentOutcomes(
    args: ListAssessmentOutcomesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssessmentOutcomesCommandOutput, NonNullable<ListAssessmentOutcomesCommandOutput["assessmentOutcomes"]>[number]>;

  /**
   * @see {@link ListAssessmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssessmentsCommandOutput}.
   */
  paginateListAssessments(
    args: ListAssessmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssessmentsCommandOutput, NonNullable<ListAssessmentsCommandOutput["assessments"]>[number]>;

  /**
   * @see {@link ListChatSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListChatSessionsCommandOutput}.
   */
  paginateListChatSessions(
    args: ListChatSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListChatSessionsCommandOutput, NonNullable<ListChatSessionsCommandOutput["sessions"]>[number]>;

  /**
   * @see {@link ListCommentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCommentsCommandOutput}.
   */
  paginateListComments(
    args: ListCommentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCommentsCommandOutput, NonNullable<ListCommentsCommandOutput["comments"]>[number]>;

  /**
   * @see {@link ListConnectionItemsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectionItemsCommandOutput}.
   */
  paginateListConnectionItems(
    args: ListConnectionItemsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectionItemsCommandOutput, NonNullable<ListConnectionItemsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListControlGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListControlGroupsCommandOutput}.
   */
  paginateListControlGroups(
    args: ListControlGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListControlGroupsCommandOutput, NonNullable<ListControlGroupsCommandOutput["controlGroups"]>[number]>;

  /**
   * @see {@link ListControlResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListControlResourcesCommandOutput}.
   */
  paginateListControlResources(
    args: ListControlResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListControlResourcesCommandOutput, NonNullable<ListControlResourcesCommandOutput["resources"]>[number]>;

  /**
   * @see {@link ListControlsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListControlsCommandOutput}.
   */
  paginateListControls(
    args: ListControlsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListControlsCommandOutput, NonNullable<ListControlsCommandOutput["controls"]>[number]>;

  /**
   * @see {@link ListDiscoveredResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDiscoveredResourcesCommandOutput}.
   */
  paginateListDiscoveredResources(
    args: ListDiscoveredResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDiscoveredResourcesCommandOutput, NonNullable<ListDiscoveredResourcesCommandOutput["resourceIdentifiers"]>[number]>;

  /**
   * @see {@link ListEnabledFrameworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnabledFrameworksCommandOutput}.
   */
  paginateListEnabledFrameworks(
    args: ListEnabledFrameworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnabledFrameworksCommandOutput, NonNullable<ListEnabledFrameworksCommandOutput["enabledFrameworks"]>[number]>;

  /**
   * @see {@link ListEnvironmentConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentConnectionsCommandOutput}.
   */
  paginateListEnvironmentConnections(
    args: ListEnvironmentConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentConnectionsCommandOutput, NonNullable<ListEnvironmentConnectionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentsCommandOutput}.
   */
  paginateListEnvironments(
    args?: ListEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["environments"]>[number]>;

  /**
   * @see {@link ListEvidenceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEvidenceCommandOutput}.
   */
  paginateListEvidence(
    args: ListEvidenceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEvidenceCommandOutput, NonNullable<ListEvidenceCommandOutput["evidence"]>[number]>;

  /**
   * @see {@link ListEvidenceAnnotationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEvidenceAnnotationsCommandOutput}.
   */
  paginateListEvidenceAnnotations(
    args: ListEvidenceAnnotationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEvidenceAnnotationsCommandOutput, NonNullable<ListEvidenceAnnotationsCommandOutput["annotations"]>[number]>;

  /**
   * @see {@link ListFrameworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFrameworksCommandOutput}.
   */
  paginateListFrameworks(
    args: ListFrameworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFrameworksCommandOutput, NonNullable<ListFrameworksCommandOutput["frameworks"]>[number]>;

  /**
   * @see {@link ListInboundInvitationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInboundInvitationsCommandOutput}.
   */
  paginateListInboundInvitations(
    args?: ListInboundInvitationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInboundInvitationsCommandOutput, NonNullable<ListInboundInvitationsCommandOutput["invitationSummaries"]>[number]>;

  /**
   * @see {@link ListOutboundInvitationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOutboundInvitationsCommandOutput}.
   */
  paginateListOutboundInvitations(
    args: ListOutboundInvitationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOutboundInvitationsCommandOutput, NonNullable<ListOutboundInvitationsCommandOutput["invitationSummaries"]>[number]>;

  /**
   * @see {@link ListPermissionSetAssignmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPermissionSetAssignmentsCommandOutput}.
   */
  paginateListPermissionSetAssignments(
    args: ListPermissionSetAssignmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPermissionSetAssignmentsCommandOutput, NonNullable<ListPermissionSetAssignmentsCommandOutput["assignments"]>[number]>;

  /**
   * @see {@link ListPermissionSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPermissionSetsCommandOutput}.
   */
  paginateListPermissionSets(
    args: ListPermissionSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPermissionSetsCommandOutput, NonNullable<ListPermissionSetsCommandOutput["permissionSets"]>[number]>;

  /**
   * @see {@link ListProjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectsCommandOutput}.
   */
  paginateListProjects(
    args: ListProjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["projects"]>[number]>;

  /**
   * @see {@link ListTaskHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTaskHistoryCommandOutput}.
   */
  paginateListTaskHistory(
    args: ListTaskHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTaskHistoryCommandOutput, NonNullable<ListTaskHistoryCommandOutput["history"]>[number]>;

  /**
   * @see {@link ListTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTasksCommandOutput}.
   */
  paginateListTasks(
    args: ListTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["tasks"]>[number]>;
}

/**
 * AWS Assurance is a compliance service that helps you achieve and maintain compliance with security and governance frameworks by
 * discovering in-scope resources, running assessments against framework controls, capturing evidence, and tracking remediation tasks.
 *
 * @public
 */
export class Assurance extends AssuranceClient implements Assurance {}
createAggregatedClient(commands, Assurance, { paginators });
