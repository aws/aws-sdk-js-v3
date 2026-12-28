// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CancelSessionCommandInput,
  type CancelSessionCommandOutput,
  CancelSessionCommand,
} from "./commands/CancelSessionCommand";
import {
  type CreateApprovalTeamCommandInput,
  type CreateApprovalTeamCommandOutput,
  CreateApprovalTeamCommand,
} from "./commands/CreateApprovalTeamCommand";
import {
  type CreateIdentitySourceCommandInput,
  type CreateIdentitySourceCommandOutput,
  CreateIdentitySourceCommand,
} from "./commands/CreateIdentitySourceCommand";
import {
  type DeleteIdentitySourceCommandInput,
  type DeleteIdentitySourceCommandOutput,
  DeleteIdentitySourceCommand,
} from "./commands/DeleteIdentitySourceCommand";
import {
  type DeleteInactiveApprovalTeamVersionCommandInput,
  type DeleteInactiveApprovalTeamVersionCommandOutput,
  DeleteInactiveApprovalTeamVersionCommand,
} from "./commands/DeleteInactiveApprovalTeamVersionCommand";
import {
  type GetApprovalTeamCommandInput,
  type GetApprovalTeamCommandOutput,
  GetApprovalTeamCommand,
} from "./commands/GetApprovalTeamCommand";
import {
  type GetIdentitySourceCommandInput,
  type GetIdentitySourceCommandOutput,
  GetIdentitySourceCommand,
} from "./commands/GetIdentitySourceCommand";
import {
  type GetPolicyVersionCommandInput,
  type GetPolicyVersionCommandOutput,
  GetPolicyVersionCommand,
} from "./commands/GetPolicyVersionCommand";
import {
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetResourcePolicyCommand,
} from "./commands/GetResourcePolicyCommand";
import {
  type GetSessionCommandInput,
  type GetSessionCommandOutput,
  GetSessionCommand,
} from "./commands/GetSessionCommand";
import {
  type ListApprovalTeamsCommandInput,
  type ListApprovalTeamsCommandOutput,
  ListApprovalTeamsCommand,
} from "./commands/ListApprovalTeamsCommand";
import {
  type ListIdentitySourcesCommandInput,
  type ListIdentitySourcesCommandOutput,
  ListIdentitySourcesCommand,
} from "./commands/ListIdentitySourcesCommand";
import {
  type ListPoliciesCommandInput,
  type ListPoliciesCommandOutput,
  ListPoliciesCommand,
} from "./commands/ListPoliciesCommand";
import {
  type ListPolicyVersionsCommandInput,
  type ListPolicyVersionsCommandOutput,
  ListPolicyVersionsCommand,
} from "./commands/ListPolicyVersionsCommand";
import {
  type ListResourcePoliciesCommandInput,
  type ListResourcePoliciesCommandOutput,
  ListResourcePoliciesCommand,
} from "./commands/ListResourcePoliciesCommand";
import {
  type ListSessionsCommandInput,
  type ListSessionsCommandOutput,
  ListSessionsCommand,
} from "./commands/ListSessionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type StartActiveApprovalTeamDeletionCommandInput,
  type StartActiveApprovalTeamDeletionCommandOutput,
  StartActiveApprovalTeamDeletionCommand,
} from "./commands/StartActiveApprovalTeamDeletionCommand";
import {
  type StartApprovalTeamBaselineCommandInput,
  type StartApprovalTeamBaselineCommandOutput,
  StartApprovalTeamBaselineCommand,
} from "./commands/StartApprovalTeamBaselineCommand";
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
  type UpdateApprovalTeamCommandInput,
  type UpdateApprovalTeamCommandOutput,
  UpdateApprovalTeamCommand,
} from "./commands/UpdateApprovalTeamCommand";
import { MPAClient } from "./MPAClient";
import { paginateListApprovalTeams } from "./pagination/ListApprovalTeamsPaginator";
import { paginateListIdentitySources } from "./pagination/ListIdentitySourcesPaginator";
import { paginateListPolicies } from "./pagination/ListPoliciesPaginator";
import { paginateListPolicyVersions } from "./pagination/ListPolicyVersionsPaginator";
import { paginateListResourcePolicies } from "./pagination/ListResourcePoliciesPaginator";
import { paginateListSessions } from "./pagination/ListSessionsPaginator";

const commands = {
  CancelSessionCommand,
  CreateApprovalTeamCommand,
  CreateIdentitySourceCommand,
  DeleteIdentitySourceCommand,
  DeleteInactiveApprovalTeamVersionCommand,
  GetApprovalTeamCommand,
  GetIdentitySourceCommand,
  GetPolicyVersionCommand,
  GetResourcePolicyCommand,
  GetSessionCommand,
  ListApprovalTeamsCommand,
  ListIdentitySourcesCommand,
  ListPoliciesCommand,
  ListPolicyVersionsCommand,
  ListResourcePoliciesCommand,
  ListSessionsCommand,
  ListTagsForResourceCommand,
  StartActiveApprovalTeamDeletionCommand,
  StartApprovalTeamBaselineCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateApprovalTeamCommand,
};
const paginators = {
  paginateListApprovalTeams,
  paginateListIdentitySources,
  paginateListPolicies,
  paginateListPolicyVersions,
  paginateListResourcePolicies,
  paginateListSessions,
};

/**
 * @public
 */
export interface MPARequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface MPA {
  /**
   * @see {@link CancelSessionCommand}
   */
  cancelSession(
    args: CancelSessionCommandInput,
    options?: MPARequestOptions
  ): Promise<CancelSessionCommandOutput>;
  cancelSession(
    args: CancelSessionCommandInput,
    cb: (err: any, data?: CancelSessionCommandOutput) => void
  ): void;
  cancelSession(
    args: CancelSessionCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: CancelSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApprovalTeamCommand}
   */
  createApprovalTeam(
    args: CreateApprovalTeamCommandInput,
    options?: MPARequestOptions
  ): Promise<CreateApprovalTeamCommandOutput>;
  createApprovalTeam(
    args: CreateApprovalTeamCommandInput,
    cb: (err: any, data?: CreateApprovalTeamCommandOutput) => void
  ): void;
  createApprovalTeam(
    args: CreateApprovalTeamCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: CreateApprovalTeamCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIdentitySourceCommand}
   */
  createIdentitySource(
    args: CreateIdentitySourceCommandInput,
    options?: MPARequestOptions
  ): Promise<CreateIdentitySourceCommandOutput>;
  createIdentitySource(
    args: CreateIdentitySourceCommandInput,
    cb: (err: any, data?: CreateIdentitySourceCommandOutput) => void
  ): void;
  createIdentitySource(
    args: CreateIdentitySourceCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: CreateIdentitySourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIdentitySourceCommand}
   */
  deleteIdentitySource(
    args: DeleteIdentitySourceCommandInput,
    options?: MPARequestOptions
  ): Promise<DeleteIdentitySourceCommandOutput>;
  deleteIdentitySource(
    args: DeleteIdentitySourceCommandInput,
    cb: (err: any, data?: DeleteIdentitySourceCommandOutput) => void
  ): void;
  deleteIdentitySource(
    args: DeleteIdentitySourceCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: DeleteIdentitySourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInactiveApprovalTeamVersionCommand}
   */
  deleteInactiveApprovalTeamVersion(
    args: DeleteInactiveApprovalTeamVersionCommandInput,
    options?: MPARequestOptions
  ): Promise<DeleteInactiveApprovalTeamVersionCommandOutput>;
  deleteInactiveApprovalTeamVersion(
    args: DeleteInactiveApprovalTeamVersionCommandInput,
    cb: (err: any, data?: DeleteInactiveApprovalTeamVersionCommandOutput) => void
  ): void;
  deleteInactiveApprovalTeamVersion(
    args: DeleteInactiveApprovalTeamVersionCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: DeleteInactiveApprovalTeamVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApprovalTeamCommand}
   */
  getApprovalTeam(
    args: GetApprovalTeamCommandInput,
    options?: MPARequestOptions
  ): Promise<GetApprovalTeamCommandOutput>;
  getApprovalTeam(
    args: GetApprovalTeamCommandInput,
    cb: (err: any, data?: GetApprovalTeamCommandOutput) => void
  ): void;
  getApprovalTeam(
    args: GetApprovalTeamCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: GetApprovalTeamCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIdentitySourceCommand}
   */
  getIdentitySource(
    args: GetIdentitySourceCommandInput,
    options?: MPARequestOptions
  ): Promise<GetIdentitySourceCommandOutput>;
  getIdentitySource(
    args: GetIdentitySourceCommandInput,
    cb: (err: any, data?: GetIdentitySourceCommandOutput) => void
  ): void;
  getIdentitySource(
    args: GetIdentitySourceCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: GetIdentitySourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyVersionCommand}
   */
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    options?: MPARequestOptions
  ): Promise<GetPolicyVersionCommandOutput>;
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    cb: (err: any, data?: GetPolicyVersionCommandOutput) => void
  ): void;
  getPolicyVersion(
    args: GetPolicyVersionCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: GetPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: MPARequestOptions
  ): Promise<GetResourcePolicyCommandOutput>;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSessionCommand}
   */
  getSession(
    args: GetSessionCommandInput,
    options?: MPARequestOptions
  ): Promise<GetSessionCommandOutput>;
  getSession(
    args: GetSessionCommandInput,
    cb: (err: any, data?: GetSessionCommandOutput) => void
  ): void;
  getSession(
    args: GetSessionCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: GetSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApprovalTeamsCommand}
   */
  listApprovalTeams(): Promise<ListApprovalTeamsCommandOutput>;
  listApprovalTeams(
    args: ListApprovalTeamsCommandInput,
    options?: MPARequestOptions
  ): Promise<ListApprovalTeamsCommandOutput>;
  listApprovalTeams(
    args: ListApprovalTeamsCommandInput,
    cb: (err: any, data?: ListApprovalTeamsCommandOutput) => void
  ): void;
  listApprovalTeams(
    args: ListApprovalTeamsCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: ListApprovalTeamsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIdentitySourcesCommand}
   */
  listIdentitySources(): Promise<ListIdentitySourcesCommandOutput>;
  listIdentitySources(
    args: ListIdentitySourcesCommandInput,
    options?: MPARequestOptions
  ): Promise<ListIdentitySourcesCommandOutput>;
  listIdentitySources(
    args: ListIdentitySourcesCommandInput,
    cb: (err: any, data?: ListIdentitySourcesCommandOutput) => void
  ): void;
  listIdentitySources(
    args: ListIdentitySourcesCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: ListIdentitySourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesCommand}
   */
  listPolicies(): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    options?: MPARequestOptions
  ): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;
  listPolicies(
    args: ListPoliciesCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyVersionsCommand}
   */
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    options?: MPARequestOptions
  ): Promise<ListPolicyVersionsCommandOutput>;
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    cb: (err: any, data?: ListPolicyVersionsCommandOutput) => void
  ): void;
  listPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: ListPolicyVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourcePoliciesCommand}
   */
  listResourcePolicies(
    args: ListResourcePoliciesCommandInput,
    options?: MPARequestOptions
  ): Promise<ListResourcePoliciesCommandOutput>;
  listResourcePolicies(
    args: ListResourcePoliciesCommandInput,
    cb: (err: any, data?: ListResourcePoliciesCommandOutput) => void
  ): void;
  listResourcePolicies(
    args: ListResourcePoliciesCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: ListResourcePoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSessionsCommand}
   */
  listSessions(
    args: ListSessionsCommandInput,
    options?: MPARequestOptions
  ): Promise<ListSessionsCommandOutput>;
  listSessions(
    args: ListSessionsCommandInput,
    cb: (err: any, data?: ListSessionsCommandOutput) => void
  ): void;
  listSessions(
    args: ListSessionsCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: ListSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: MPARequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link StartActiveApprovalTeamDeletionCommand}
   */
  startActiveApprovalTeamDeletion(
    args: StartActiveApprovalTeamDeletionCommandInput,
    options?: MPARequestOptions
  ): Promise<StartActiveApprovalTeamDeletionCommandOutput>;
  startActiveApprovalTeamDeletion(
    args: StartActiveApprovalTeamDeletionCommandInput,
    cb: (err: any, data?: StartActiveApprovalTeamDeletionCommandOutput) => void
  ): void;
  startActiveApprovalTeamDeletion(
    args: StartActiveApprovalTeamDeletionCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: StartActiveApprovalTeamDeletionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartApprovalTeamBaselineCommand}
   */
  startApprovalTeamBaseline(
    args: StartApprovalTeamBaselineCommandInput,
    options?: MPARequestOptions
  ): Promise<StartApprovalTeamBaselineCommandOutput>;
  startApprovalTeamBaseline(
    args: StartApprovalTeamBaselineCommandInput,
    cb: (err: any, data?: StartApprovalTeamBaselineCommandOutput) => void
  ): void;
  startApprovalTeamBaseline(
    args: StartApprovalTeamBaselineCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: StartApprovalTeamBaselineCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: MPARequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: MPARequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateApprovalTeamCommand}
   */
  updateApprovalTeam(
    args: UpdateApprovalTeamCommandInput,
    options?: MPARequestOptions
  ): Promise<UpdateApprovalTeamCommandOutput>;
  updateApprovalTeam(
    args: UpdateApprovalTeamCommandInput,
    cb: (err: any, data?: UpdateApprovalTeamCommandOutput) => void
  ): void;
  updateApprovalTeam(
    args: UpdateApprovalTeamCommandInput,
    options: MPARequestOptions,
    cb: (err: any, data?: UpdateApprovalTeamCommandOutput) => void
  ): void;

  /**
   * @see {@link ListApprovalTeamsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListApprovalTeamsCommandOutput}.
   */
  paginateListApprovalTeams(
    args?: ListApprovalTeamsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListApprovalTeamsCommandOutput, NonNullable<ListApprovalTeamsCommandOutput["ApprovalTeams"]>[number]>;

  /**
   * @see {@link ListIdentitySourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIdentitySourcesCommandOutput}.
   */
  paginateListIdentitySources(
    args?: ListIdentitySourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIdentitySourcesCommandOutput, NonNullable<ListIdentitySourcesCommandOutput["IdentitySources"]>[number]>;

  /**
   * @see {@link ListPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesCommandOutput}.
   */
  paginateListPolicies(
    args?: ListPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["Policies"]>[number]>;

  /**
   * @see {@link ListPolicyVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyVersionsCommandOutput}.
   */
  paginateListPolicyVersions(
    args: ListPolicyVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyVersionsCommandOutput, NonNullable<ListPolicyVersionsCommandOutput["PolicyVersions"]>[number]>;

  /**
   * @see {@link ListResourcePoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourcePoliciesCommandOutput}.
   */
  paginateListResourcePolicies(
    args: ListResourcePoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourcePoliciesCommandOutput, NonNullable<ListResourcePoliciesCommandOutput["ResourcePolicies"]>[number]>;

  /**
   * @see {@link ListSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSessionsCommandOutput}.
   */
  paginateListSessions(
    args: ListSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSessionsCommandOutput, NonNullable<ListSessionsCommandOutput["Sessions"]>[number]>;
}

/**
 * Multi-party approval is a capability of [Organizations](http://aws.amazon.com/organizations) that allows you to protect a predefined
 * list of operations through a distributed approval process. Use Multi-party approval to establish approval workflows and transform
 * security processes into team-based decisions.
 *
 * **When to use Multi-party approval**:
 *
 * - You need to align with the Zero Trust principle of "never trust, always verify"
 * - You need to make sure that the right humans have access to the right things in the right way
 * - You need distributed decision-making for sensitive or critical operations
 * - You need to protect against unintended operations on sensitive or critical resources
 * - You need formal reviews and approvals for auditing or compliance reasons
 *
 * For more information, see [What is Multi-party approval](https://docs.aws.amazon.com/mpa/latest/userguide/what-is.html) in
 * the *Multi-party approval User Guide*.
 *
 * @public
 */
export class MPA extends MPAClient implements MPA {}
createAggregatedClient(commands, MPA, { paginators });
