// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AcceptCurationProposalCommandInput,
  type AcceptCurationProposalCommandOutput,
  AcceptCurationProposalCommand,
} from "./commands/AcceptCurationProposalCommand";
import {
  type AgenticRetrieveCommandInput,
  type AgenticRetrieveCommandOutput,
  AgenticRetrieveCommand,
} from "./commands/AgenticRetrieveCommand";
import {
  type AgenticRetrieveStreamCommandInput,
  type AgenticRetrieveStreamCommandOutput,
  AgenticRetrieveStreamCommand,
} from "./commands/AgenticRetrieveStreamCommand";
import {
  type AssociateCurationPolicyCommandInput,
  type AssociateCurationPolicyCommandOutput,
  AssociateCurationPolicyCommand,
} from "./commands/AssociateCurationPolicyCommand";
import {
  type CancelOntologyInductionCommandInput,
  type CancelOntologyInductionCommandOutput,
  CancelOntologyInductionCommand,
} from "./commands/CancelOntologyInductionCommand";
import {
  type CancelTaskCommandInput,
  type CancelTaskCommandOutput,
  CancelTaskCommand,
} from "./commands/CancelTaskCommand";
import {
  type CreateAgentContextCommandInput,
  type CreateAgentContextCommandOutput,
  CreateAgentContextCommand,
} from "./commands/CreateAgentContextCommand";
import {
  type CreateChangeSetCommandInput,
  type CreateChangeSetCommandOutput,
  CreateChangeSetCommand,
} from "./commands/CreateChangeSetCommand";
import {
  type CreateConnectionCommandInput,
  type CreateConnectionCommandOutput,
  CreateConnectionCommand,
} from "./commands/CreateConnectionCommand";
import {
  type CreateCurationPolicyCommandInput,
  type CreateCurationPolicyCommandOutput,
  CreateCurationPolicyCommand,
} from "./commands/CreateCurationPolicyCommand";
import {
  type CreateCurationPolicyVersionCommandInput,
  type CreateCurationPolicyVersionCommandOutput,
  CreateCurationPolicyVersionCommand,
} from "./commands/CreateCurationPolicyVersionCommand";
import {
  type CreateOntologyCommandInput,
  type CreateOntologyCommandOutput,
  CreateOntologyCommand,
} from "./commands/CreateOntologyCommand";
import {
  type DeleteAgentContextCommandInput,
  type DeleteAgentContextCommandOutput,
  DeleteAgentContextCommand,
} from "./commands/DeleteAgentContextCommand";
import {
  type DeleteConnectionCommandInput,
  type DeleteConnectionCommandOutput,
  DeleteConnectionCommand,
} from "./commands/DeleteConnectionCommand";
import {
  type DeleteCurationPolicyCommandInput,
  type DeleteCurationPolicyCommandOutput,
  DeleteCurationPolicyCommand,
} from "./commands/DeleteCurationPolicyCommand";
import {
  type DeleteOntologyCommandInput,
  type DeleteOntologyCommandOutput,
  DeleteOntologyCommand,
} from "./commands/DeleteOntologyCommand";
import {
  type DeleteOntologyInductionCommandInput,
  type DeleteOntologyInductionCommandOutput,
  DeleteOntologyInductionCommand,
} from "./commands/DeleteOntologyInductionCommand";
import {
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeleteResourcePolicyCommand,
} from "./commands/DeleteResourcePolicyCommand";
import {
  type DisassociateCurationPolicyCommandInput,
  type DisassociateCurationPolicyCommandOutput,
  DisassociateCurationPolicyCommand,
} from "./commands/DisassociateCurationPolicyCommand";
import {
  type ExecuteSqlCommandInput,
  type ExecuteSqlCommandOutput,
  ExecuteSqlCommand,
} from "./commands/ExecuteSqlCommand";
import {
  type GetAgentContextCommandInput,
  type GetAgentContextCommandOutput,
  GetAgentContextCommand,
} from "./commands/GetAgentContextCommand";
import {
  type GetChangeSetCommandInput,
  type GetChangeSetCommandOutput,
  GetChangeSetCommand,
} from "./commands/GetChangeSetCommand";
import {
  type GetConnectionCommandInput,
  type GetConnectionCommandOutput,
  GetConnectionCommand,
} from "./commands/GetConnectionCommand";
import {
  type GetCurationPolicyCommandInput,
  type GetCurationPolicyCommandOutput,
  GetCurationPolicyCommand,
} from "./commands/GetCurationPolicyCommand";
import {
  type GetCurationProposalCommandInput,
  type GetCurationProposalCommandOutput,
  GetCurationProposalCommand,
} from "./commands/GetCurationProposalCommand";
import {
  type GetOntologyCommandInput,
  type GetOntologyCommandOutput,
  GetOntologyCommand,
} from "./commands/GetOntologyCommand";
import {
  type GetOntologyInductionCommandInput,
  type GetOntologyInductionCommandOutput,
  GetOntologyInductionCommand,
} from "./commands/GetOntologyInductionCommand";
import {
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetResourcePolicyCommand,
} from "./commands/GetResourcePolicyCommand";
import { type GetTaskCommandInput, type GetTaskCommandOutput, GetTaskCommand } from "./commands/GetTaskCommand";
import {
  type ListAgentContextsCommandInput,
  type ListAgentContextsCommandOutput,
  ListAgentContextsCommand,
} from "./commands/ListAgentContextsCommand";
import {
  type ListChangeSetOperationsCommandInput,
  type ListChangeSetOperationsCommandOutput,
  ListChangeSetOperationsCommand,
} from "./commands/ListChangeSetOperationsCommand";
import {
  type ListChangeSetsCommandInput,
  type ListChangeSetsCommandOutput,
  ListChangeSetsCommand,
} from "./commands/ListChangeSetsCommand";
import {
  type ListConnectionsCommandInput,
  type ListConnectionsCommandOutput,
  ListConnectionsCommand,
} from "./commands/ListConnectionsCommand";
import {
  type ListCurationPoliciesCommandInput,
  type ListCurationPoliciesCommandOutput,
  ListCurationPoliciesCommand,
} from "./commands/ListCurationPoliciesCommand";
import {
  type ListCurationProposalsCommandInput,
  type ListCurationProposalsCommandOutput,
  ListCurationProposalsCommand,
} from "./commands/ListCurationProposalsCommand";
import {
  type ListOntologiesCommandInput,
  type ListOntologiesCommandOutput,
  ListOntologiesCommand,
} from "./commands/ListOntologiesCommand";
import {
  type ListOntologyInductionsCommandInput,
  type ListOntologyInductionsCommandOutput,
  ListOntologyInductionsCommand,
} from "./commands/ListOntologyInductionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import { type ListTasksCommandInput, type ListTasksCommandOutput, ListTasksCommand } from "./commands/ListTasksCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import { type PutTraceCommandInput, type PutTraceCommandOutput, PutTraceCommand } from "./commands/PutTraceCommand";
import {
  type RejectCurationProposalCommandInput,
  type RejectCurationProposalCommandOutput,
  RejectCurationProposalCommand,
} from "./commands/RejectCurationProposalCommand";
import {
  type SearchAgentContextCommandInput,
  type SearchAgentContextCommandOutput,
  SearchAgentContextCommand,
} from "./commands/SearchAgentContextCommand";
import {
  type StartOntologyInductionCommandInput,
  type StartOntologyInductionCommandOutput,
  StartOntologyInductionCommand,
} from "./commands/StartOntologyInductionCommand";
import { type StartTaskCommandInput, type StartTaskCommandOutput, StartTaskCommand } from "./commands/StartTaskCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TraverseAgentContextCommandInput,
  type TraverseAgentContextCommandOutput,
  TraverseAgentContextCommand,
} from "./commands/TraverseAgentContextCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateAgentContextCommandInput,
  type UpdateAgentContextCommandOutput,
  UpdateAgentContextCommand,
} from "./commands/UpdateAgentContextCommand";
import {
  type UpdateChangeSetCommandInput,
  type UpdateChangeSetCommandOutput,
  UpdateChangeSetCommand,
} from "./commands/UpdateChangeSetCommand";
import {
  type UpdateConnectionCommandInput,
  type UpdateConnectionCommandOutput,
  UpdateConnectionCommand,
} from "./commands/UpdateConnectionCommand";
import {
  type UpdateCurationPolicyCommandInput,
  type UpdateCurationPolicyCommandOutput,
  UpdateCurationPolicyCommand,
} from "./commands/UpdateCurationPolicyCommand";
import { ContextClient } from "./ContextClient";
import { paginateListAgentContexts } from "./pagination/ListAgentContextsPaginator";
import { paginateListChangeSetOperations } from "./pagination/ListChangeSetOperationsPaginator";
import { paginateListChangeSets } from "./pagination/ListChangeSetsPaginator";
import { paginateListConnections } from "./pagination/ListConnectionsPaginator";
import { paginateListCurationPolicies } from "./pagination/ListCurationPoliciesPaginator";
import { paginateListCurationProposals } from "./pagination/ListCurationProposalsPaginator";
import { paginateListOntologies } from "./pagination/ListOntologiesPaginator";
import { paginateListOntologyInductions } from "./pagination/ListOntologyInductionsPaginator";
import { paginateListTasks } from "./pagination/ListTasksPaginator";
import { paginateSearchAgentContext } from "./pagination/SearchAgentContextPaginator";
import { paginateTraverseAgentContext } from "./pagination/TraverseAgentContextPaginator";

const commands = {
  AcceptCurationProposalCommand,
  AgenticRetrieveCommand,
  AgenticRetrieveStreamCommand,
  AssociateCurationPolicyCommand,
  CancelOntologyInductionCommand,
  CancelTaskCommand,
  CreateAgentContextCommand,
  CreateChangeSetCommand,
  CreateConnectionCommand,
  CreateCurationPolicyCommand,
  CreateCurationPolicyVersionCommand,
  CreateOntologyCommand,
  DeleteAgentContextCommand,
  DeleteConnectionCommand,
  DeleteCurationPolicyCommand,
  DeleteOntologyCommand,
  DeleteOntologyInductionCommand,
  DeleteResourcePolicyCommand,
  DisassociateCurationPolicyCommand,
  ExecuteSqlCommand,
  GetAgentContextCommand,
  GetChangeSetCommand,
  GetConnectionCommand,
  GetCurationPolicyCommand,
  GetCurationProposalCommand,
  GetOntologyCommand,
  GetOntologyInductionCommand,
  GetResourcePolicyCommand,
  GetTaskCommand,
  ListAgentContextsCommand,
  ListChangeSetOperationsCommand,
  ListChangeSetsCommand,
  ListConnectionsCommand,
  ListCurationPoliciesCommand,
  ListCurationProposalsCommand,
  ListOntologiesCommand,
  ListOntologyInductionsCommand,
  ListTagsForResourceCommand,
  ListTasksCommand,
  PutResourcePolicyCommand,
  PutTraceCommand,
  RejectCurationProposalCommand,
  SearchAgentContextCommand,
  StartOntologyInductionCommand,
  StartTaskCommand,
  TagResourceCommand,
  TraverseAgentContextCommand,
  UntagResourceCommand,
  UpdateAgentContextCommand,
  UpdateChangeSetCommand,
  UpdateConnectionCommand,
  UpdateCurationPolicyCommand,
};
const paginators = {
  paginateListAgentContexts,
  paginateListChangeSetOperations,
  paginateListChangeSets,
  paginateListConnections,
  paginateListCurationPolicies,
  paginateListCurationProposals,
  paginateListOntologies,
  paginateListOntologyInductions,
  paginateListTasks,
  paginateSearchAgentContext,
  paginateTraverseAgentContext,
};

/**
 * @public
 */
export interface ContextRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Context {
  /**
   * @see {@link AcceptCurationProposalCommand}
   */
  acceptCurationProposal(
    args: AcceptCurationProposalCommandInput,
    options?: ContextRequestOptions
  ): Promise<AcceptCurationProposalCommandOutput>;
  acceptCurationProposal(
    args: AcceptCurationProposalCommandInput,
    cb: (err: any, data?: AcceptCurationProposalCommandOutput) => void
  ): void;
  acceptCurationProposal(
    args: AcceptCurationProposalCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: AcceptCurationProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link AgenticRetrieveCommand}
   */
  agenticRetrieve(
    args: AgenticRetrieveCommandInput,
    options?: ContextRequestOptions
  ): Promise<AgenticRetrieveCommandOutput>;
  agenticRetrieve(
    args: AgenticRetrieveCommandInput,
    cb: (err: any, data?: AgenticRetrieveCommandOutput) => void
  ): void;
  agenticRetrieve(
    args: AgenticRetrieveCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: AgenticRetrieveCommandOutput) => void
  ): void;

  /**
   * @see {@link AgenticRetrieveStreamCommand}
   */
  agenticRetrieveStream(
    args: AgenticRetrieveStreamCommandInput,
    options?: ContextRequestOptions
  ): Promise<AgenticRetrieveStreamCommandOutput>;
  agenticRetrieveStream(
    args: AgenticRetrieveStreamCommandInput,
    cb: (err: any, data?: AgenticRetrieveStreamCommandOutput) => void
  ): void;
  agenticRetrieveStream(
    args: AgenticRetrieveStreamCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: AgenticRetrieveStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateCurationPolicyCommand}
   */
  associateCurationPolicy(
    args: AssociateCurationPolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<AssociateCurationPolicyCommandOutput>;
  associateCurationPolicy(
    args: AssociateCurationPolicyCommandInput,
    cb: (err: any, data?: AssociateCurationPolicyCommandOutput) => void
  ): void;
  associateCurationPolicy(
    args: AssociateCurationPolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: AssociateCurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelOntologyInductionCommand}
   */
  cancelOntologyInduction(
    args: CancelOntologyInductionCommandInput,
    options?: ContextRequestOptions
  ): Promise<CancelOntologyInductionCommandOutput>;
  cancelOntologyInduction(
    args: CancelOntologyInductionCommandInput,
    cb: (err: any, data?: CancelOntologyInductionCommandOutput) => void
  ): void;
  cancelOntologyInduction(
    args: CancelOntologyInductionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CancelOntologyInductionCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelTaskCommand}
   */
  cancelTask(
    args: CancelTaskCommandInput,
    options?: ContextRequestOptions
  ): Promise<CancelTaskCommandOutput>;
  cancelTask(
    args: CancelTaskCommandInput,
    cb: (err: any, data?: CancelTaskCommandOutput) => void
  ): void;
  cancelTask(
    args: CancelTaskCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CancelTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAgentContextCommand}
   */
  createAgentContext(
    args: CreateAgentContextCommandInput,
    options?: ContextRequestOptions
  ): Promise<CreateAgentContextCommandOutput>;
  createAgentContext(
    args: CreateAgentContextCommandInput,
    cb: (err: any, data?: CreateAgentContextCommandOutput) => void
  ): void;
  createAgentContext(
    args: CreateAgentContextCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CreateAgentContextCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateChangeSetCommand}
   */
  createChangeSet(
    args: CreateChangeSetCommandInput,
    options?: ContextRequestOptions
  ): Promise<CreateChangeSetCommandOutput>;
  createChangeSet(
    args: CreateChangeSetCommandInput,
    cb: (err: any, data?: CreateChangeSetCommandOutput) => void
  ): void;
  createChangeSet(
    args: CreateChangeSetCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CreateChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectionCommand}
   */
  createConnection(
    args: CreateConnectionCommandInput,
    options?: ContextRequestOptions
  ): Promise<CreateConnectionCommandOutput>;
  createConnection(
    args: CreateConnectionCommandInput,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;
  createConnection(
    args: CreateConnectionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCurationPolicyCommand}
   */
  createCurationPolicy(
    args: CreateCurationPolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<CreateCurationPolicyCommandOutput>;
  createCurationPolicy(
    args: CreateCurationPolicyCommandInput,
    cb: (err: any, data?: CreateCurationPolicyCommandOutput) => void
  ): void;
  createCurationPolicy(
    args: CreateCurationPolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CreateCurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCurationPolicyVersionCommand}
   */
  createCurationPolicyVersion(
    args: CreateCurationPolicyVersionCommandInput,
    options?: ContextRequestOptions
  ): Promise<CreateCurationPolicyVersionCommandOutput>;
  createCurationPolicyVersion(
    args: CreateCurationPolicyVersionCommandInput,
    cb: (err: any, data?: CreateCurationPolicyVersionCommandOutput) => void
  ): void;
  createCurationPolicyVersion(
    args: CreateCurationPolicyVersionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CreateCurationPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOntologyCommand}
   */
  createOntology(
    args: CreateOntologyCommandInput,
    options?: ContextRequestOptions
  ): Promise<CreateOntologyCommandOutput>;
  createOntology(
    args: CreateOntologyCommandInput,
    cb: (err: any, data?: CreateOntologyCommandOutput) => void
  ): void;
  createOntology(
    args: CreateOntologyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: CreateOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAgentContextCommand}
   */
  deleteAgentContext(
    args: DeleteAgentContextCommandInput,
    options?: ContextRequestOptions
  ): Promise<DeleteAgentContextCommandOutput>;
  deleteAgentContext(
    args: DeleteAgentContextCommandInput,
    cb: (err: any, data?: DeleteAgentContextCommandOutput) => void
  ): void;
  deleteAgentContext(
    args: DeleteAgentContextCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: DeleteAgentContextCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectionCommand}
   */
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options?: ContextRequestOptions
  ): Promise<DeleteConnectionCommandOutput>;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCurationPolicyCommand}
   */
  deleteCurationPolicy(
    args: DeleteCurationPolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<DeleteCurationPolicyCommandOutput>;
  deleteCurationPolicy(
    args: DeleteCurationPolicyCommandInput,
    cb: (err: any, data?: DeleteCurationPolicyCommandOutput) => void
  ): void;
  deleteCurationPolicy(
    args: DeleteCurationPolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: DeleteCurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOntologyCommand}
   */
  deleteOntology(
    args: DeleteOntologyCommandInput,
    options?: ContextRequestOptions
  ): Promise<DeleteOntologyCommandOutput>;
  deleteOntology(
    args: DeleteOntologyCommandInput,
    cb: (err: any, data?: DeleteOntologyCommandOutput) => void
  ): void;
  deleteOntology(
    args: DeleteOntologyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: DeleteOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOntologyInductionCommand}
   */
  deleteOntologyInduction(
    args: DeleteOntologyInductionCommandInput,
    options?: ContextRequestOptions
  ): Promise<DeleteOntologyInductionCommandOutput>;
  deleteOntologyInduction(
    args: DeleteOntologyInductionCommandInput,
    cb: (err: any, data?: DeleteOntologyInductionCommandOutput) => void
  ): void;
  deleteOntologyInduction(
    args: DeleteOntologyInductionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: DeleteOntologyInductionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCurationPolicyCommand}
   */
  disassociateCurationPolicy(
    args: DisassociateCurationPolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<DisassociateCurationPolicyCommandOutput>;
  disassociateCurationPolicy(
    args: DisassociateCurationPolicyCommandInput,
    cb: (err: any, data?: DisassociateCurationPolicyCommandOutput) => void
  ): void;
  disassociateCurationPolicy(
    args: DisassociateCurationPolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: DisassociateCurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteSqlCommand}
   */
  executeSql(
    args: ExecuteSqlCommandInput,
    options?: ContextRequestOptions
  ): Promise<ExecuteSqlCommandOutput>;
  executeSql(
    args: ExecuteSqlCommandInput,
    cb: (err: any, data?: ExecuteSqlCommandOutput) => void
  ): void;
  executeSql(
    args: ExecuteSqlCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ExecuteSqlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentContextCommand}
   */
  getAgentContext(
    args: GetAgentContextCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetAgentContextCommandOutput>;
  getAgentContext(
    args: GetAgentContextCommandInput,
    cb: (err: any, data?: GetAgentContextCommandOutput) => void
  ): void;
  getAgentContext(
    args: GetAgentContextCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetAgentContextCommandOutput) => void
  ): void;

  /**
   * @see {@link GetChangeSetCommand}
   */
  getChangeSet(
    args: GetChangeSetCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetChangeSetCommandOutput>;
  getChangeSet(
    args: GetChangeSetCommandInput,
    cb: (err: any, data?: GetChangeSetCommandOutput) => void
  ): void;
  getChangeSet(
    args: GetChangeSetCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectionCommand}
   */
  getConnection(
    args: GetConnectionCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetConnectionCommandOutput>;
  getConnection(
    args: GetConnectionCommandInput,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;
  getConnection(
    args: GetConnectionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCurationPolicyCommand}
   */
  getCurationPolicy(
    args: GetCurationPolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetCurationPolicyCommandOutput>;
  getCurationPolicy(
    args: GetCurationPolicyCommandInput,
    cb: (err: any, data?: GetCurationPolicyCommandOutput) => void
  ): void;
  getCurationPolicy(
    args: GetCurationPolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetCurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCurationProposalCommand}
   */
  getCurationProposal(
    args: GetCurationProposalCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetCurationProposalCommandOutput>;
  getCurationProposal(
    args: GetCurationProposalCommandInput,
    cb: (err: any, data?: GetCurationProposalCommandOutput) => void
  ): void;
  getCurationProposal(
    args: GetCurationProposalCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetCurationProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOntologyCommand}
   */
  getOntology(
    args: GetOntologyCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetOntologyCommandOutput>;
  getOntology(
    args: GetOntologyCommandInput,
    cb: (err: any, data?: GetOntologyCommandOutput) => void
  ): void;
  getOntology(
    args: GetOntologyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetOntologyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOntologyInductionCommand}
   */
  getOntologyInduction(
    args: GetOntologyInductionCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetOntologyInductionCommandOutput>;
  getOntologyInduction(
    args: GetOntologyInductionCommandInput,
    cb: (err: any, data?: GetOntologyInductionCommandOutput) => void
  ): void;
  getOntologyInduction(
    args: GetOntologyInductionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetOntologyInductionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetResourcePolicyCommandOutput>;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTaskCommand}
   */
  getTask(
    args: GetTaskCommandInput,
    options?: ContextRequestOptions
  ): Promise<GetTaskCommandOutput>;
  getTask(
    args: GetTaskCommandInput,
    cb: (err: any, data?: GetTaskCommandOutput) => void
  ): void;
  getTask(
    args: GetTaskCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: GetTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentContextsCommand}
   */
  listAgentContexts(): Promise<ListAgentContextsCommandOutput>;
  listAgentContexts(
    args: ListAgentContextsCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListAgentContextsCommandOutput>;
  listAgentContexts(
    args: ListAgentContextsCommandInput,
    cb: (err: any, data?: ListAgentContextsCommandOutput) => void
  ): void;
  listAgentContexts(
    args: ListAgentContextsCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListAgentContextsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChangeSetOperationsCommand}
   */
  listChangeSetOperations(
    args: ListChangeSetOperationsCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListChangeSetOperationsCommandOutput>;
  listChangeSetOperations(
    args: ListChangeSetOperationsCommandInput,
    cb: (err: any, data?: ListChangeSetOperationsCommandOutput) => void
  ): void;
  listChangeSetOperations(
    args: ListChangeSetOperationsCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListChangeSetOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChangeSetsCommand}
   */
  listChangeSets(
    args: ListChangeSetsCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListChangeSetsCommandOutput>;
  listChangeSets(
    args: ListChangeSetsCommandInput,
    cb: (err: any, data?: ListChangeSetsCommandOutput) => void
  ): void;
  listChangeSets(
    args: ListChangeSetsCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListChangeSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectionsCommand}
   */
  listConnections(): Promise<ListConnectionsCommandOutput>;
  listConnections(
    args: ListConnectionsCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListConnectionsCommandOutput>;
  listConnections(
    args: ListConnectionsCommandInput,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;
  listConnections(
    args: ListConnectionsCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCurationPoliciesCommand}
   */
  listCurationPolicies(): Promise<ListCurationPoliciesCommandOutput>;
  listCurationPolicies(
    args: ListCurationPoliciesCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListCurationPoliciesCommandOutput>;
  listCurationPolicies(
    args: ListCurationPoliciesCommandInput,
    cb: (err: any, data?: ListCurationPoliciesCommandOutput) => void
  ): void;
  listCurationPolicies(
    args: ListCurationPoliciesCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListCurationPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCurationProposalsCommand}
   */
  listCurationProposals(
    args: ListCurationProposalsCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListCurationProposalsCommandOutput>;
  listCurationProposals(
    args: ListCurationProposalsCommandInput,
    cb: (err: any, data?: ListCurationProposalsCommandOutput) => void
  ): void;
  listCurationProposals(
    args: ListCurationProposalsCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListCurationProposalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOntologiesCommand}
   */
  listOntologies(): Promise<ListOntologiesCommandOutput>;
  listOntologies(
    args: ListOntologiesCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListOntologiesCommandOutput>;
  listOntologies(
    args: ListOntologiesCommandInput,
    cb: (err: any, data?: ListOntologiesCommandOutput) => void
  ): void;
  listOntologies(
    args: ListOntologiesCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListOntologiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOntologyInductionsCommand}
   */
  listOntologyInductions(): Promise<ListOntologyInductionsCommandOutput>;
  listOntologyInductions(
    args: ListOntologyInductionsCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListOntologyInductionsCommandOutput>;
  listOntologyInductions(
    args: ListOntologyInductionsCommandInput,
    cb: (err: any, data?: ListOntologyInductionsCommandOutput) => void
  ): void;
  listOntologyInductions(
    args: ListOntologyInductionsCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListOntologyInductionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTasksCommand}
   */
  listTasks(
    args: ListTasksCommandInput,
    options?: ContextRequestOptions
  ): Promise<ListTasksCommandOutput>;
  listTasks(
    args: ListTasksCommandInput,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;
  listTasks(
    args: ListTasksCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutTraceCommand}
   */
  putTrace(
    args: PutTraceCommandInput,
    options?: ContextRequestOptions
  ): Promise<PutTraceCommandOutput>;
  putTrace(
    args: PutTraceCommandInput,
    cb: (err: any, data?: PutTraceCommandOutput) => void
  ): void;
  putTrace(
    args: PutTraceCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: PutTraceCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectCurationProposalCommand}
   */
  rejectCurationProposal(
    args: RejectCurationProposalCommandInput,
    options?: ContextRequestOptions
  ): Promise<RejectCurationProposalCommandOutput>;
  rejectCurationProposal(
    args: RejectCurationProposalCommandInput,
    cb: (err: any, data?: RejectCurationProposalCommandOutput) => void
  ): void;
  rejectCurationProposal(
    args: RejectCurationProposalCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: RejectCurationProposalCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchAgentContextCommand}
   */
  searchAgentContext(
    args: SearchAgentContextCommandInput,
    options?: ContextRequestOptions
  ): Promise<SearchAgentContextCommandOutput>;
  searchAgentContext(
    args: SearchAgentContextCommandInput,
    cb: (err: any, data?: SearchAgentContextCommandOutput) => void
  ): void;
  searchAgentContext(
    args: SearchAgentContextCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: SearchAgentContextCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOntologyInductionCommand}
   */
  startOntologyInduction(
    args: StartOntologyInductionCommandInput,
    options?: ContextRequestOptions
  ): Promise<StartOntologyInductionCommandOutput>;
  startOntologyInduction(
    args: StartOntologyInductionCommandInput,
    cb: (err: any, data?: StartOntologyInductionCommandOutput) => void
  ): void;
  startOntologyInduction(
    args: StartOntologyInductionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: StartOntologyInductionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTaskCommand}
   */
  startTask(
    args: StartTaskCommandInput,
    options?: ContextRequestOptions
  ): Promise<StartTaskCommandOutput>;
  startTask(
    args: StartTaskCommandInput,
    cb: (err: any, data?: StartTaskCommandOutput) => void
  ): void;
  startTask(
    args: StartTaskCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: StartTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ContextRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TraverseAgentContextCommand}
   */
  traverseAgentContext(
    args: TraverseAgentContextCommandInput,
    options?: ContextRequestOptions
  ): Promise<TraverseAgentContextCommandOutput>;
  traverseAgentContext(
    args: TraverseAgentContextCommandInput,
    cb: (err: any, data?: TraverseAgentContextCommandOutput) => void
  ): void;
  traverseAgentContext(
    args: TraverseAgentContextCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: TraverseAgentContextCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ContextRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAgentContextCommand}
   */
  updateAgentContext(
    args: UpdateAgentContextCommandInput,
    options?: ContextRequestOptions
  ): Promise<UpdateAgentContextCommandOutput>;
  updateAgentContext(
    args: UpdateAgentContextCommandInput,
    cb: (err: any, data?: UpdateAgentContextCommandOutput) => void
  ): void;
  updateAgentContext(
    args: UpdateAgentContextCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: UpdateAgentContextCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateChangeSetCommand}
   */
  updateChangeSet(
    args: UpdateChangeSetCommandInput,
    options?: ContextRequestOptions
  ): Promise<UpdateChangeSetCommandOutput>;
  updateChangeSet(
    args: UpdateChangeSetCommandInput,
    cb: (err: any, data?: UpdateChangeSetCommandOutput) => void
  ): void;
  updateChangeSet(
    args: UpdateChangeSetCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: UpdateChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectionCommand}
   */
  updateConnection(
    args: UpdateConnectionCommandInput,
    options?: ContextRequestOptions
  ): Promise<UpdateConnectionCommandOutput>;
  updateConnection(
    args: UpdateConnectionCommandInput,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;
  updateConnection(
    args: UpdateConnectionCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCurationPolicyCommand}
   */
  updateCurationPolicy(
    args: UpdateCurationPolicyCommandInput,
    options?: ContextRequestOptions
  ): Promise<UpdateCurationPolicyCommandOutput>;
  updateCurationPolicy(
    args: UpdateCurationPolicyCommandInput,
    cb: (err: any, data?: UpdateCurationPolicyCommandOutput) => void
  ): void;
  updateCurationPolicy(
    args: UpdateCurationPolicyCommandInput,
    options: ContextRequestOptions,
    cb: (err: any, data?: UpdateCurationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAgentContextsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAgentContextsCommandOutput}.
   */
  paginateListAgentContexts(
    args?: ListAgentContextsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAgentContextsCommandOutput, NonNullable<ListAgentContextsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListChangeSetOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListChangeSetOperationsCommandOutput}.
   */
  paginateListChangeSetOperations(
    args: ListChangeSetOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListChangeSetOperationsCommandOutput, NonNullable<ListChangeSetOperationsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListChangeSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListChangeSetsCommandOutput}.
   */
  paginateListChangeSets(
    args: ListChangeSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListChangeSetsCommandOutput, NonNullable<ListChangeSetsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectionsCommandOutput}.
   */
  paginateListConnections(
    args?: ListConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListCurationPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCurationPoliciesCommandOutput}.
   */
  paginateListCurationPolicies(
    args?: ListCurationPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCurationPoliciesCommandOutput, NonNullable<ListCurationPoliciesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListCurationProposalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCurationProposalsCommandOutput}.
   */
  paginateListCurationProposals(
    args: ListCurationProposalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCurationProposalsCommandOutput, NonNullable<ListCurationProposalsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListOntologiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOntologiesCommandOutput}.
   */
  paginateListOntologies(
    args?: ListOntologiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOntologiesCommandOutput, NonNullable<ListOntologiesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListOntologyInductionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOntologyInductionsCommandOutput}.
   */
  paginateListOntologyInductions(
    args?: ListOntologyInductionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOntologyInductionsCommandOutput, NonNullable<ListOntologyInductionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTasksCommandOutput}.
   */
  paginateListTasks(
    args: ListTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["items"]>[number]>;

  /**
   * @see {@link SearchAgentContextCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchAgentContextCommandOutput}.
   */
  paginateSearchAgentContext(
    args: SearchAgentContextCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchAgentContextCommandOutput, NonNullable<SearchAgentContextCommandOutput["items"]>[number]>;

  /**
   * @see {@link TraverseAgentContextCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link TraverseAgentContextCommandOutput}.
   */
  paginateTraverseAgentContext(
    args: TraverseAgentContextCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<TraverseAgentContextCommandOutput, NonNullable<TraverseAgentContextCommandOutput["items"]>[number]>;
}

/**
 * AWS Context is a service that connects to your data where it already lives and builds an agent context that maps your business: what
 * your terms mean, how your numbers are calculated, and which rules apply. AI agents use an agent context to find and interpret the
 * information they need. This API reference describes the operations that you use to connect data sources, create agent contexts,
 * describe your data with ontologies, govern changes with curation policies and proposals, and search, traverse, query, or ask questions
 * of an agent context.
 *
 * @public
 */
export class Context extends ContextClient implements Context {}
createAggregatedClient(commands, Context, { paginators });
