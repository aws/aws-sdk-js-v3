// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type AcceptInvitationCommandInput,
  type AcceptInvitationCommandOutput,
  AcceptInvitationCommand,
} from "./commands/AcceptInvitationCommand";
import {
  type BatchGetGraphMemberDatasourcesCommandInput,
  type BatchGetGraphMemberDatasourcesCommandOutput,
  BatchGetGraphMemberDatasourcesCommand,
} from "./commands/BatchGetGraphMemberDatasourcesCommand";
import {
  type BatchGetMembershipDatasourcesCommandInput,
  type BatchGetMembershipDatasourcesCommandOutput,
  BatchGetMembershipDatasourcesCommand,
} from "./commands/BatchGetMembershipDatasourcesCommand";
import {
  type CreateGraphCommandInput,
  type CreateGraphCommandOutput,
  CreateGraphCommand,
} from "./commands/CreateGraphCommand";
import {
  type CreateMembersCommandInput,
  type CreateMembersCommandOutput,
  CreateMembersCommand,
} from "./commands/CreateMembersCommand";
import {
  type DeleteGraphCommandInput,
  type DeleteGraphCommandOutput,
  DeleteGraphCommand,
} from "./commands/DeleteGraphCommand";
import {
  type DeleteMembersCommandInput,
  type DeleteMembersCommandOutput,
  DeleteMembersCommand,
} from "./commands/DeleteMembersCommand";
import {
  type DescribeOrganizationConfigurationCommandInput,
  type DescribeOrganizationConfigurationCommandOutput,
  DescribeOrganizationConfigurationCommand,
} from "./commands/DescribeOrganizationConfigurationCommand";
import {
  type DisableOrganizationAdminAccountCommandInput,
  type DisableOrganizationAdminAccountCommandOutput,
  DisableOrganizationAdminAccountCommand,
} from "./commands/DisableOrganizationAdminAccountCommand";
import {
  type DisassociateMembershipCommandInput,
  type DisassociateMembershipCommandOutput,
  DisassociateMembershipCommand,
} from "./commands/DisassociateMembershipCommand";
import {
  type EnableOrganizationAdminAccountCommandInput,
  type EnableOrganizationAdminAccountCommandOutput,
  EnableOrganizationAdminAccountCommand,
} from "./commands/EnableOrganizationAdminAccountCommand";
import {
  type GetInvestigationCommandInput,
  type GetInvestigationCommandOutput,
  GetInvestigationCommand,
} from "./commands/GetInvestigationCommand";
import {
  type GetMembersCommandInput,
  type GetMembersCommandOutput,
  GetMembersCommand,
} from "./commands/GetMembersCommand";
import {
  type ListDatasourcePackagesCommandInput,
  type ListDatasourcePackagesCommandOutput,
  ListDatasourcePackagesCommand,
} from "./commands/ListDatasourcePackagesCommand";
import {
  type ListGraphsCommandInput,
  type ListGraphsCommandOutput,
  ListGraphsCommand,
} from "./commands/ListGraphsCommand";
import {
  type ListIndicatorsCommandInput,
  type ListIndicatorsCommandOutput,
  ListIndicatorsCommand,
} from "./commands/ListIndicatorsCommand";
import {
  type ListInvestigationsCommandInput,
  type ListInvestigationsCommandOutput,
  ListInvestigationsCommand,
} from "./commands/ListInvestigationsCommand";
import {
  type ListInvitationsCommandInput,
  type ListInvitationsCommandOutput,
  ListInvitationsCommand,
} from "./commands/ListInvitationsCommand";
import {
  type ListMembersCommandInput,
  type ListMembersCommandOutput,
  ListMembersCommand,
} from "./commands/ListMembersCommand";
import {
  type ListOrganizationAdminAccountsCommandInput,
  type ListOrganizationAdminAccountsCommandOutput,
  ListOrganizationAdminAccountsCommand,
} from "./commands/ListOrganizationAdminAccountsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RejectInvitationCommandInput,
  type RejectInvitationCommandOutput,
  RejectInvitationCommand,
} from "./commands/RejectInvitationCommand";
import {
  type StartInvestigationCommandInput,
  type StartInvestigationCommandOutput,
  StartInvestigationCommand,
} from "./commands/StartInvestigationCommand";
import {
  type StartMonitoringMemberCommandInput,
  type StartMonitoringMemberCommandOutput,
  StartMonitoringMemberCommand,
} from "./commands/StartMonitoringMemberCommand";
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
  type UpdateDatasourcePackagesCommandInput,
  type UpdateDatasourcePackagesCommandOutput,
  UpdateDatasourcePackagesCommand,
} from "./commands/UpdateDatasourcePackagesCommand";
import {
  type UpdateInvestigationStateCommandInput,
  type UpdateInvestigationStateCommandOutput,
  UpdateInvestigationStateCommand,
} from "./commands/UpdateInvestigationStateCommand";
import {
  type UpdateOrganizationConfigurationCommandInput,
  type UpdateOrganizationConfigurationCommandOutput,
  UpdateOrganizationConfigurationCommand,
} from "./commands/UpdateOrganizationConfigurationCommand";
import { DetectiveClient } from "./DetectiveClient";
import { paginateListDatasourcePackages } from "./pagination/ListDatasourcePackagesPaginator";
import { paginateListGraphs } from "./pagination/ListGraphsPaginator";
import { paginateListInvitations } from "./pagination/ListInvitationsPaginator";
import { paginateListMembers } from "./pagination/ListMembersPaginator";
import { paginateListOrganizationAdminAccounts } from "./pagination/ListOrganizationAdminAccountsPaginator";

const commands = {
  AcceptInvitationCommand,
  BatchGetGraphMemberDatasourcesCommand,
  BatchGetMembershipDatasourcesCommand,
  CreateGraphCommand,
  CreateMembersCommand,
  DeleteGraphCommand,
  DeleteMembersCommand,
  DescribeOrganizationConfigurationCommand,
  DisableOrganizationAdminAccountCommand,
  DisassociateMembershipCommand,
  EnableOrganizationAdminAccountCommand,
  GetInvestigationCommand,
  GetMembersCommand,
  ListDatasourcePackagesCommand,
  ListGraphsCommand,
  ListIndicatorsCommand,
  ListInvestigationsCommand,
  ListInvitationsCommand,
  ListMembersCommand,
  ListOrganizationAdminAccountsCommand,
  ListTagsForResourceCommand,
  RejectInvitationCommand,
  StartInvestigationCommand,
  StartMonitoringMemberCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateDatasourcePackagesCommand,
  UpdateInvestigationStateCommand,
  UpdateOrganizationConfigurationCommand,
};
const paginators = {
  paginateListDatasourcePackages,
  paginateListGraphs,
  paginateListInvitations,
  paginateListMembers,
  paginateListOrganizationAdminAccounts,
};

/**
 * @public
 */
export interface DetectiveRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Detective {
  /**
   * @see {@link AcceptInvitationCommand}
   */
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<AcceptInvitationCommandOutput>;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;
  acceptInvitation(
    args: AcceptInvitationCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: AcceptInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetGraphMemberDatasourcesCommand}
   */
  batchGetGraphMemberDatasources(
    args: BatchGetGraphMemberDatasourcesCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<BatchGetGraphMemberDatasourcesCommandOutput>;
  batchGetGraphMemberDatasources(
    args: BatchGetGraphMemberDatasourcesCommandInput,
    cb: (err: any, data?: BatchGetGraphMemberDatasourcesCommandOutput) => void
  ): void;
  batchGetGraphMemberDatasources(
    args: BatchGetGraphMemberDatasourcesCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: BatchGetGraphMemberDatasourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetMembershipDatasourcesCommand}
   */
  batchGetMembershipDatasources(
    args: BatchGetMembershipDatasourcesCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<BatchGetMembershipDatasourcesCommandOutput>;
  batchGetMembershipDatasources(
    args: BatchGetMembershipDatasourcesCommandInput,
    cb: (err: any, data?: BatchGetMembershipDatasourcesCommandOutput) => void
  ): void;
  batchGetMembershipDatasources(
    args: BatchGetMembershipDatasourcesCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: BatchGetMembershipDatasourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGraphCommand}
   */
  createGraph(): Promise<CreateGraphCommandOutput>;
  createGraph(
    args: CreateGraphCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<CreateGraphCommandOutput>;
  createGraph(
    args: CreateGraphCommandInput,
    cb: (err: any, data?: CreateGraphCommandOutput) => void
  ): void;
  createGraph(
    args: CreateGraphCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: CreateGraphCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMembersCommand}
   */
  createMembers(
    args: CreateMembersCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<CreateMembersCommandOutput>;
  createMembers(
    args: CreateMembersCommandInput,
    cb: (err: any, data?: CreateMembersCommandOutput) => void
  ): void;
  createMembers(
    args: CreateMembersCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: CreateMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGraphCommand}
   */
  deleteGraph(
    args: DeleteGraphCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<DeleteGraphCommandOutput>;
  deleteGraph(
    args: DeleteGraphCommandInput,
    cb: (err: any, data?: DeleteGraphCommandOutput) => void
  ): void;
  deleteGraph(
    args: DeleteGraphCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: DeleteGraphCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMembersCommand}
   */
  deleteMembers(
    args: DeleteMembersCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<DeleteMembersCommandOutput>;
  deleteMembers(
    args: DeleteMembersCommandInput,
    cb: (err: any, data?: DeleteMembersCommandOutput) => void
  ): void;
  deleteMembers(
    args: DeleteMembersCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: DeleteMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOrganizationConfigurationCommand}
   */
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<DescribeOrganizationConfigurationCommandOutput>;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;
  describeOrganizationConfiguration(
    args: DescribeOrganizationConfigurationCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: DescribeOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableOrganizationAdminAccountCommand}
   */
  disableOrganizationAdminAccount(): Promise<DisableOrganizationAdminAccountCommandOutput>;
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<DisableOrganizationAdminAccountCommandOutput>;
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: DisableOrganizationAdminAccountCommandOutput) => void
  ): void;
  disableOrganizationAdminAccount(
    args: DisableOrganizationAdminAccountCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: DisableOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateMembershipCommand}
   */
  disassociateMembership(
    args: DisassociateMembershipCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<DisassociateMembershipCommandOutput>;
  disassociateMembership(
    args: DisassociateMembershipCommandInput,
    cb: (err: any, data?: DisassociateMembershipCommandOutput) => void
  ): void;
  disassociateMembership(
    args: DisassociateMembershipCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: DisassociateMembershipCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableOrganizationAdminAccountCommand}
   */
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<EnableOrganizationAdminAccountCommandOutput>;
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: EnableOrganizationAdminAccountCommandOutput) => void
  ): void;
  enableOrganizationAdminAccount(
    args: EnableOrganizationAdminAccountCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: EnableOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvestigationCommand}
   */
  getInvestigation(
    args: GetInvestigationCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<GetInvestigationCommandOutput>;
  getInvestigation(
    args: GetInvestigationCommandInput,
    cb: (err: any, data?: GetInvestigationCommandOutput) => void
  ): void;
  getInvestigation(
    args: GetInvestigationCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: GetInvestigationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMembersCommand}
   */
  getMembers(
    args: GetMembersCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<GetMembersCommandOutput>;
  getMembers(
    args: GetMembersCommandInput,
    cb: (err: any, data?: GetMembersCommandOutput) => void
  ): void;
  getMembers(
    args: GetMembersCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: GetMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasourcePackagesCommand}
   */
  listDatasourcePackages(
    args: ListDatasourcePackagesCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListDatasourcePackagesCommandOutput>;
  listDatasourcePackages(
    args: ListDatasourcePackagesCommandInput,
    cb: (err: any, data?: ListDatasourcePackagesCommandOutput) => void
  ): void;
  listDatasourcePackages(
    args: ListDatasourcePackagesCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListDatasourcePackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGraphsCommand}
   */
  listGraphs(): Promise<ListGraphsCommandOutput>;
  listGraphs(
    args: ListGraphsCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListGraphsCommandOutput>;
  listGraphs(
    args: ListGraphsCommandInput,
    cb: (err: any, data?: ListGraphsCommandOutput) => void
  ): void;
  listGraphs(
    args: ListGraphsCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListGraphsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIndicatorsCommand}
   */
  listIndicators(
    args: ListIndicatorsCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListIndicatorsCommandOutput>;
  listIndicators(
    args: ListIndicatorsCommandInput,
    cb: (err: any, data?: ListIndicatorsCommandOutput) => void
  ): void;
  listIndicators(
    args: ListIndicatorsCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListIndicatorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvestigationsCommand}
   */
  listInvestigations(
    args: ListInvestigationsCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListInvestigationsCommandOutput>;
  listInvestigations(
    args: ListInvestigationsCommandInput,
    cb: (err: any, data?: ListInvestigationsCommandOutput) => void
  ): void;
  listInvestigations(
    args: ListInvestigationsCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListInvestigationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvitationsCommand}
   */
  listInvitations(): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListInvitationsCommandOutput>;
  listInvitations(
    args: ListInvitationsCommandInput,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;
  listInvitations(
    args: ListInvitationsCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListInvitationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMembersCommand}
   */
  listMembers(
    args: ListMembersCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListMembersCommandOutput>;
  listMembers(
    args: ListMembersCommandInput,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;
  listMembers(
    args: ListMembersCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationAdminAccountsCommand}
   */
  listOrganizationAdminAccounts(): Promise<ListOrganizationAdminAccountsCommandOutput>;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListOrganizationAdminAccountsCommandOutput>;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    cb: (err: any, data?: ListOrganizationAdminAccountsCommandOutput) => void
  ): void;
  listOrganizationAdminAccounts(
    args: ListOrganizationAdminAccountsCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListOrganizationAdminAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectInvitationCommand}
   */
  rejectInvitation(
    args: RejectInvitationCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<RejectInvitationCommandOutput>;
  rejectInvitation(
    args: RejectInvitationCommandInput,
    cb: (err: any, data?: RejectInvitationCommandOutput) => void
  ): void;
  rejectInvitation(
    args: RejectInvitationCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: RejectInvitationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartInvestigationCommand}
   */
  startInvestigation(
    args: StartInvestigationCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<StartInvestigationCommandOutput>;
  startInvestigation(
    args: StartInvestigationCommandInput,
    cb: (err: any, data?: StartInvestigationCommandOutput) => void
  ): void;
  startInvestigation(
    args: StartInvestigationCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: StartInvestigationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMonitoringMemberCommand}
   */
  startMonitoringMember(
    args: StartMonitoringMemberCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<StartMonitoringMemberCommandOutput>;
  startMonitoringMember(
    args: StartMonitoringMemberCommandInput,
    cb: (err: any, data?: StartMonitoringMemberCommandOutput) => void
  ): void;
  startMonitoringMember(
    args: StartMonitoringMemberCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: StartMonitoringMemberCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDatasourcePackagesCommand}
   */
  updateDatasourcePackages(
    args: UpdateDatasourcePackagesCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<UpdateDatasourcePackagesCommandOutput>;
  updateDatasourcePackages(
    args: UpdateDatasourcePackagesCommandInput,
    cb: (err: any, data?: UpdateDatasourcePackagesCommandOutput) => void
  ): void;
  updateDatasourcePackages(
    args: UpdateDatasourcePackagesCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: UpdateDatasourcePackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInvestigationStateCommand}
   */
  updateInvestigationState(
    args: UpdateInvestigationStateCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<UpdateInvestigationStateCommandOutput>;
  updateInvestigationState(
    args: UpdateInvestigationStateCommandInput,
    cb: (err: any, data?: UpdateInvestigationStateCommandOutput) => void
  ): void;
  updateInvestigationState(
    args: UpdateInvestigationStateCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: UpdateInvestigationStateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateOrganizationConfigurationCommand}
   */
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options?: DetectiveRequestOptions
  ): Promise<UpdateOrganizationConfigurationCommandOutput>;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;
  updateOrganizationConfiguration(
    args: UpdateOrganizationConfigurationCommandInput,
    options: DetectiveRequestOptions,
    cb: (err: any, data?: UpdateOrganizationConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatasourcePackagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatasourcePackagesCommandOutput}.
   */
  paginateListDatasourcePackages(
    args: ListDatasourcePackagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDatasourcePackagesCommandOutput>;

  /**
   * @see {@link ListGraphsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGraphsCommandOutput}.
   */
  paginateListGraphs(
    args?: ListGraphsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListGraphsCommandOutput>;

  /**
   * @see {@link ListInvitationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvitationsCommandOutput}.
   */
  paginateListInvitations(
    args?: ListInvitationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListInvitationsCommandOutput>;

  /**
   * @see {@link ListMembersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMembersCommandOutput}.
   */
  paginateListMembers(
    args: ListMembersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListMembersCommandOutput>;

  /**
   * @see {@link ListOrganizationAdminAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOrganizationAdminAccountsCommandOutput}.
   */
  paginateListOrganizationAdminAccounts(
    args?: ListOrganizationAdminAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListOrganizationAdminAccountsCommandOutput>;
}

/**
 * <p>
 *             Detective uses machine learning and purpose-built visualizations to help you to
 *          analyze and investigate security issues across your Amazon Web Services (Amazon Web Services) workloads. Detective automatically extracts time-based events such
 *          as login attempts, API calls, and network traffic from CloudTrail and Amazon Virtual Private Cloud (Amazon VPC) flow logs. It also extracts findings detected by
 *             Amazon GuardDuty.</p>
 *          <p>The Detective API primarily supports the creation and management of behavior
 *          graphs. A behavior graph contains the extracted data from a set of member accounts, and is
 *          created and managed by an administrator account.</p>
 *          <p>To add a member account to the behavior graph, the administrator account sends an
 *          invitation to the account. When the account accepts the invitation, it becomes a member
 *          account in the behavior graph.</p>
 *          <p>
 *             Detective is also integrated with Organizations. The organization
 *          management account designates the Detective administrator account for the
 *          organization. That account becomes the administrator account for the organization behavior
 *          graph. The Detective administrator account is also the delegated administrator
 *          account for Detective in Organizations.</p>
 *          <p>The Detective administrator account can enable any organization account as a
 *          member account in the organization behavior graph. The organization accounts do not receive
 *          invitations. The Detective administrator account can also invite other accounts to
 *          the organization behavior graph.</p>
 *          <p>Every behavior graph is specific to a Region. You can only use the API to manage
 *          behavior graphs that belong to the Region that is associated with the currently selected
 *          endpoint.</p>
 *          <p>The administrator account for a behavior graph can use the Detective API to do
 *          the following:</p>
 *          <ul>
 *             <li>
 *                <p>Enable and disable Detective. Enabling Detective creates a new
 *                behavior graph.</p>
 *             </li>
 *             <li>
 *                <p>View the list of member accounts in a behavior graph.</p>
 *             </li>
 *             <li>
 *                <p>Add member accounts to a behavior graph.</p>
 *             </li>
 *             <li>
 *                <p>Remove member accounts from a behavior graph.</p>
 *             </li>
 *             <li>
 *                <p>Apply tags to a behavior graph.</p>
 *             </li>
 *          </ul>
 *          <p>The organization management account can use the Detective API to select the
 *          delegated administrator for Detective.</p>
 *          <p>The Detective administrator account for an organization can use the Detective API to do the following:</p>
 *          <ul>
 *             <li>
 *                <p>Perform all of the functions of an administrator account.</p>
 *             </li>
 *             <li>
 *                <p>Determine whether to automatically enable new organization accounts as member
 *                accounts in the organization behavior graph.</p>
 *             </li>
 *          </ul>
 *          <p>An invited member account can use the Detective API to do the following:</p>
 *          <ul>
 *             <li>
 *                <p>View the list of behavior graphs that they are invited to.</p>
 *             </li>
 *             <li>
 *                <p>Accept an invitation to contribute to a behavior graph.</p>
 *             </li>
 *             <li>
 *                <p>Decline an invitation to contribute to a behavior graph.</p>
 *             </li>
 *             <li>
 *                <p>Remove their account from a behavior graph.</p>
 *             </li>
 *          </ul>
 *          <p>All API actions are logged as CloudTrail events. See <a href="https://docs.aws.amazon.com/detective/latest/userguide/logging-using-cloudtrail.html">Logging Detective API Calls with CloudTrail
 *             </a>.</p>
 *          <note>
 *             <p>We replaced the term "master account" with the term "administrator account". An
 *             administrator account is used to centrally manage multiple accounts. In the case of
 *                Detective, the administrator account manages the accounts in their behavior
 *             graph.</p>
 *          </note>
 * @public
 */
export class Detective extends DetectiveClient implements Detective {}
createAggregatedClient(commands, Detective, { paginators });
