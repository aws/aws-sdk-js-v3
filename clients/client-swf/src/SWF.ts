// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CountClosedWorkflowExecutionsCommandInput,
  type CountClosedWorkflowExecutionsCommandOutput,
  CountClosedWorkflowExecutionsCommand,
} from "./commands/CountClosedWorkflowExecutionsCommand";
import {
  type CountOpenWorkflowExecutionsCommandInput,
  type CountOpenWorkflowExecutionsCommandOutput,
  CountOpenWorkflowExecutionsCommand,
} from "./commands/CountOpenWorkflowExecutionsCommand";
import {
  type CountPendingActivityTasksCommandInput,
  type CountPendingActivityTasksCommandOutput,
  CountPendingActivityTasksCommand,
} from "./commands/CountPendingActivityTasksCommand";
import {
  type CountPendingDecisionTasksCommandInput,
  type CountPendingDecisionTasksCommandOutput,
  CountPendingDecisionTasksCommand,
} from "./commands/CountPendingDecisionTasksCommand";
import {
  type DeleteActivityTypeCommandInput,
  type DeleteActivityTypeCommandOutput,
  DeleteActivityTypeCommand,
} from "./commands/DeleteActivityTypeCommand";
import {
  type DeleteWorkflowTypeCommandInput,
  type DeleteWorkflowTypeCommandOutput,
  DeleteWorkflowTypeCommand,
} from "./commands/DeleteWorkflowTypeCommand";
import {
  type DeprecateActivityTypeCommandInput,
  type DeprecateActivityTypeCommandOutput,
  DeprecateActivityTypeCommand,
} from "./commands/DeprecateActivityTypeCommand";
import {
  type DeprecateDomainCommandInput,
  type DeprecateDomainCommandOutput,
  DeprecateDomainCommand,
} from "./commands/DeprecateDomainCommand";
import {
  type DeprecateWorkflowTypeCommandInput,
  type DeprecateWorkflowTypeCommandOutput,
  DeprecateWorkflowTypeCommand,
} from "./commands/DeprecateWorkflowTypeCommand";
import {
  type DescribeActivityTypeCommandInput,
  type DescribeActivityTypeCommandOutput,
  DescribeActivityTypeCommand,
} from "./commands/DescribeActivityTypeCommand";
import {
  type DescribeDomainCommandInput,
  type DescribeDomainCommandOutput,
  DescribeDomainCommand,
} from "./commands/DescribeDomainCommand";
import {
  type DescribeWorkflowExecutionCommandInput,
  type DescribeWorkflowExecutionCommandOutput,
  DescribeWorkflowExecutionCommand,
} from "./commands/DescribeWorkflowExecutionCommand";
import {
  type DescribeWorkflowTypeCommandInput,
  type DescribeWorkflowTypeCommandOutput,
  DescribeWorkflowTypeCommand,
} from "./commands/DescribeWorkflowTypeCommand";
import {
  type GetWorkflowExecutionHistoryCommandInput,
  type GetWorkflowExecutionHistoryCommandOutput,
  GetWorkflowExecutionHistoryCommand,
} from "./commands/GetWorkflowExecutionHistoryCommand";
import {
  type ListActivityTypesCommandInput,
  type ListActivityTypesCommandOutput,
  ListActivityTypesCommand,
} from "./commands/ListActivityTypesCommand";
import {
  type ListClosedWorkflowExecutionsCommandInput,
  type ListClosedWorkflowExecutionsCommandOutput,
  ListClosedWorkflowExecutionsCommand,
} from "./commands/ListClosedWorkflowExecutionsCommand";
import {
  type ListDomainsCommandInput,
  type ListDomainsCommandOutput,
  ListDomainsCommand,
} from "./commands/ListDomainsCommand";
import {
  type ListOpenWorkflowExecutionsCommandInput,
  type ListOpenWorkflowExecutionsCommandOutput,
  ListOpenWorkflowExecutionsCommand,
} from "./commands/ListOpenWorkflowExecutionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListWorkflowTypesCommandInput,
  type ListWorkflowTypesCommandOutput,
  ListWorkflowTypesCommand,
} from "./commands/ListWorkflowTypesCommand";
import {
  type PollForActivityTaskCommandInput,
  type PollForActivityTaskCommandOutput,
  PollForActivityTaskCommand,
} from "./commands/PollForActivityTaskCommand";
import {
  type PollForDecisionTaskCommandInput,
  type PollForDecisionTaskCommandOutput,
  PollForDecisionTaskCommand,
} from "./commands/PollForDecisionTaskCommand";
import {
  type RecordActivityTaskHeartbeatCommandInput,
  type RecordActivityTaskHeartbeatCommandOutput,
  RecordActivityTaskHeartbeatCommand,
} from "./commands/RecordActivityTaskHeartbeatCommand";
import {
  type RegisterActivityTypeCommandInput,
  type RegisterActivityTypeCommandOutput,
  RegisterActivityTypeCommand,
} from "./commands/RegisterActivityTypeCommand";
import {
  type RegisterDomainCommandInput,
  type RegisterDomainCommandOutput,
  RegisterDomainCommand,
} from "./commands/RegisterDomainCommand";
import {
  type RegisterWorkflowTypeCommandInput,
  type RegisterWorkflowTypeCommandOutput,
  RegisterWorkflowTypeCommand,
} from "./commands/RegisterWorkflowTypeCommand";
import {
  type RequestCancelWorkflowExecutionCommandInput,
  type RequestCancelWorkflowExecutionCommandOutput,
  RequestCancelWorkflowExecutionCommand,
} from "./commands/RequestCancelWorkflowExecutionCommand";
import {
  type RespondActivityTaskCanceledCommandInput,
  type RespondActivityTaskCanceledCommandOutput,
  RespondActivityTaskCanceledCommand,
} from "./commands/RespondActivityTaskCanceledCommand";
import {
  type RespondActivityTaskCompletedCommandInput,
  type RespondActivityTaskCompletedCommandOutput,
  RespondActivityTaskCompletedCommand,
} from "./commands/RespondActivityTaskCompletedCommand";
import {
  type RespondActivityTaskFailedCommandInput,
  type RespondActivityTaskFailedCommandOutput,
  RespondActivityTaskFailedCommand,
} from "./commands/RespondActivityTaskFailedCommand";
import {
  type RespondDecisionTaskCompletedCommandInput,
  type RespondDecisionTaskCompletedCommandOutput,
  RespondDecisionTaskCompletedCommand,
} from "./commands/RespondDecisionTaskCompletedCommand";
import {
  type SignalWorkflowExecutionCommandInput,
  type SignalWorkflowExecutionCommandOutput,
  SignalWorkflowExecutionCommand,
} from "./commands/SignalWorkflowExecutionCommand";
import {
  type StartWorkflowExecutionCommandInput,
  type StartWorkflowExecutionCommandOutput,
  StartWorkflowExecutionCommand,
} from "./commands/StartWorkflowExecutionCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TerminateWorkflowExecutionCommandInput,
  type TerminateWorkflowExecutionCommandOutput,
  TerminateWorkflowExecutionCommand,
} from "./commands/TerminateWorkflowExecutionCommand";
import {
  type UndeprecateActivityTypeCommandInput,
  type UndeprecateActivityTypeCommandOutput,
  UndeprecateActivityTypeCommand,
} from "./commands/UndeprecateActivityTypeCommand";
import {
  type UndeprecateDomainCommandInput,
  type UndeprecateDomainCommandOutput,
  UndeprecateDomainCommand,
} from "./commands/UndeprecateDomainCommand";
import {
  type UndeprecateWorkflowTypeCommandInput,
  type UndeprecateWorkflowTypeCommandOutput,
  UndeprecateWorkflowTypeCommand,
} from "./commands/UndeprecateWorkflowTypeCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import { paginateGetWorkflowExecutionHistory } from "./pagination/GetWorkflowExecutionHistoryPaginator";
import { paginateListActivityTypes } from "./pagination/ListActivityTypesPaginator";
import { paginateListClosedWorkflowExecutions } from "./pagination/ListClosedWorkflowExecutionsPaginator";
import { paginateListDomains } from "./pagination/ListDomainsPaginator";
import { paginateListOpenWorkflowExecutions } from "./pagination/ListOpenWorkflowExecutionsPaginator";
import { paginateListWorkflowTypes } from "./pagination/ListWorkflowTypesPaginator";
import { paginatePollForDecisionTask } from "./pagination/PollForDecisionTaskPaginator";
import { SWFClient } from "./SWFClient";

const commands = {
  CountClosedWorkflowExecutionsCommand,
  CountOpenWorkflowExecutionsCommand,
  CountPendingActivityTasksCommand,
  CountPendingDecisionTasksCommand,
  DeleteActivityTypeCommand,
  DeleteWorkflowTypeCommand,
  DeprecateActivityTypeCommand,
  DeprecateDomainCommand,
  DeprecateWorkflowTypeCommand,
  DescribeActivityTypeCommand,
  DescribeDomainCommand,
  DescribeWorkflowExecutionCommand,
  DescribeWorkflowTypeCommand,
  GetWorkflowExecutionHistoryCommand,
  ListActivityTypesCommand,
  ListClosedWorkflowExecutionsCommand,
  ListDomainsCommand,
  ListOpenWorkflowExecutionsCommand,
  ListTagsForResourceCommand,
  ListWorkflowTypesCommand,
  PollForActivityTaskCommand,
  PollForDecisionTaskCommand,
  RecordActivityTaskHeartbeatCommand,
  RegisterActivityTypeCommand,
  RegisterDomainCommand,
  RegisterWorkflowTypeCommand,
  RequestCancelWorkflowExecutionCommand,
  RespondActivityTaskCanceledCommand,
  RespondActivityTaskCompletedCommand,
  RespondActivityTaskFailedCommand,
  RespondDecisionTaskCompletedCommand,
  SignalWorkflowExecutionCommand,
  StartWorkflowExecutionCommand,
  TagResourceCommand,
  TerminateWorkflowExecutionCommand,
  UndeprecateActivityTypeCommand,
  UndeprecateDomainCommand,
  UndeprecateWorkflowTypeCommand,
  UntagResourceCommand,
};
const paginators = {
  paginateGetWorkflowExecutionHistory,
  paginateListActivityTypes,
  paginateListClosedWorkflowExecutions,
  paginateListDomains,
  paginateListOpenWorkflowExecutions,
  paginateListWorkflowTypes,
  paginatePollForDecisionTask,
};

/**
 * @public
 */
export interface SWFRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface SWF {
  /**
   * @see {@link CountClosedWorkflowExecutionsCommand}
   */
  countClosedWorkflowExecutions(
    args: CountClosedWorkflowExecutionsCommandInput,
    options?: SWFRequestOptions
  ): Promise<CountClosedWorkflowExecutionsCommandOutput>;
  countClosedWorkflowExecutions(
    args: CountClosedWorkflowExecutionsCommandInput,
    cb: (err: any, data?: CountClosedWorkflowExecutionsCommandOutput) => void
  ): void;
  countClosedWorkflowExecutions(
    args: CountClosedWorkflowExecutionsCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: CountClosedWorkflowExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link CountOpenWorkflowExecutionsCommand}
   */
  countOpenWorkflowExecutions(
    args: CountOpenWorkflowExecutionsCommandInput,
    options?: SWFRequestOptions
  ): Promise<CountOpenWorkflowExecutionsCommandOutput>;
  countOpenWorkflowExecutions(
    args: CountOpenWorkflowExecutionsCommandInput,
    cb: (err: any, data?: CountOpenWorkflowExecutionsCommandOutput) => void
  ): void;
  countOpenWorkflowExecutions(
    args: CountOpenWorkflowExecutionsCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: CountOpenWorkflowExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link CountPendingActivityTasksCommand}
   */
  countPendingActivityTasks(
    args: CountPendingActivityTasksCommandInput,
    options?: SWFRequestOptions
  ): Promise<CountPendingActivityTasksCommandOutput>;
  countPendingActivityTasks(
    args: CountPendingActivityTasksCommandInput,
    cb: (err: any, data?: CountPendingActivityTasksCommandOutput) => void
  ): void;
  countPendingActivityTasks(
    args: CountPendingActivityTasksCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: CountPendingActivityTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link CountPendingDecisionTasksCommand}
   */
  countPendingDecisionTasks(
    args: CountPendingDecisionTasksCommandInput,
    options?: SWFRequestOptions
  ): Promise<CountPendingDecisionTasksCommandOutput>;
  countPendingDecisionTasks(
    args: CountPendingDecisionTasksCommandInput,
    cb: (err: any, data?: CountPendingDecisionTasksCommandOutput) => void
  ): void;
  countPendingDecisionTasks(
    args: CountPendingDecisionTasksCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: CountPendingDecisionTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteActivityTypeCommand}
   */
  deleteActivityType(
    args: DeleteActivityTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<DeleteActivityTypeCommandOutput>;
  deleteActivityType(
    args: DeleteActivityTypeCommandInput,
    cb: (err: any, data?: DeleteActivityTypeCommandOutput) => void
  ): void;
  deleteActivityType(
    args: DeleteActivityTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DeleteActivityTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkflowTypeCommand}
   */
  deleteWorkflowType(
    args: DeleteWorkflowTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<DeleteWorkflowTypeCommandOutput>;
  deleteWorkflowType(
    args: DeleteWorkflowTypeCommandInput,
    cb: (err: any, data?: DeleteWorkflowTypeCommandOutput) => void
  ): void;
  deleteWorkflowType(
    args: DeleteWorkflowTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DeleteWorkflowTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprecateActivityTypeCommand}
   */
  deprecateActivityType(
    args: DeprecateActivityTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<DeprecateActivityTypeCommandOutput>;
  deprecateActivityType(
    args: DeprecateActivityTypeCommandInput,
    cb: (err: any, data?: DeprecateActivityTypeCommandOutput) => void
  ): void;
  deprecateActivityType(
    args: DeprecateActivityTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DeprecateActivityTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprecateDomainCommand}
   */
  deprecateDomain(
    args: DeprecateDomainCommandInput,
    options?: SWFRequestOptions
  ): Promise<DeprecateDomainCommandOutput>;
  deprecateDomain(
    args: DeprecateDomainCommandInput,
    cb: (err: any, data?: DeprecateDomainCommandOutput) => void
  ): void;
  deprecateDomain(
    args: DeprecateDomainCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DeprecateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprecateWorkflowTypeCommand}
   */
  deprecateWorkflowType(
    args: DeprecateWorkflowTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<DeprecateWorkflowTypeCommandOutput>;
  deprecateWorkflowType(
    args: DeprecateWorkflowTypeCommandInput,
    cb: (err: any, data?: DeprecateWorkflowTypeCommandOutput) => void
  ): void;
  deprecateWorkflowType(
    args: DeprecateWorkflowTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DeprecateWorkflowTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeActivityTypeCommand}
   */
  describeActivityType(
    args: DescribeActivityTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<DescribeActivityTypeCommandOutput>;
  describeActivityType(
    args: DescribeActivityTypeCommandInput,
    cb: (err: any, data?: DescribeActivityTypeCommandOutput) => void
  ): void;
  describeActivityType(
    args: DescribeActivityTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DescribeActivityTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainCommand}
   */
  describeDomain(
    args: DescribeDomainCommandInput,
    options?: SWFRequestOptions
  ): Promise<DescribeDomainCommandOutput>;
  describeDomain(
    args: DescribeDomainCommandInput,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;
  describeDomain(
    args: DescribeDomainCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkflowExecutionCommand}
   */
  describeWorkflowExecution(
    args: DescribeWorkflowExecutionCommandInput,
    options?: SWFRequestOptions
  ): Promise<DescribeWorkflowExecutionCommandOutput>;
  describeWorkflowExecution(
    args: DescribeWorkflowExecutionCommandInput,
    cb: (err: any, data?: DescribeWorkflowExecutionCommandOutput) => void
  ): void;
  describeWorkflowExecution(
    args: DescribeWorkflowExecutionCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DescribeWorkflowExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkflowTypeCommand}
   */
  describeWorkflowType(
    args: DescribeWorkflowTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<DescribeWorkflowTypeCommandOutput>;
  describeWorkflowType(
    args: DescribeWorkflowTypeCommandInput,
    cb: (err: any, data?: DescribeWorkflowTypeCommandOutput) => void
  ): void;
  describeWorkflowType(
    args: DescribeWorkflowTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: DescribeWorkflowTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkflowExecutionHistoryCommand}
   */
  getWorkflowExecutionHistory(
    args: GetWorkflowExecutionHistoryCommandInput,
    options?: SWFRequestOptions
  ): Promise<GetWorkflowExecutionHistoryCommandOutput>;
  getWorkflowExecutionHistory(
    args: GetWorkflowExecutionHistoryCommandInput,
    cb: (err: any, data?: GetWorkflowExecutionHistoryCommandOutput) => void
  ): void;
  getWorkflowExecutionHistory(
    args: GetWorkflowExecutionHistoryCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: GetWorkflowExecutionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListActivityTypesCommand}
   */
  listActivityTypes(
    args: ListActivityTypesCommandInput,
    options?: SWFRequestOptions
  ): Promise<ListActivityTypesCommandOutput>;
  listActivityTypes(
    args: ListActivityTypesCommandInput,
    cb: (err: any, data?: ListActivityTypesCommandOutput) => void
  ): void;
  listActivityTypes(
    args: ListActivityTypesCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: ListActivityTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClosedWorkflowExecutionsCommand}
   */
  listClosedWorkflowExecutions(
    args: ListClosedWorkflowExecutionsCommandInput,
    options?: SWFRequestOptions
  ): Promise<ListClosedWorkflowExecutionsCommandOutput>;
  listClosedWorkflowExecutions(
    args: ListClosedWorkflowExecutionsCommandInput,
    cb: (err: any, data?: ListClosedWorkflowExecutionsCommandOutput) => void
  ): void;
  listClosedWorkflowExecutions(
    args: ListClosedWorkflowExecutionsCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: ListClosedWorkflowExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainsCommand}
   */
  listDomains(
    args: ListDomainsCommandInput,
    options?: SWFRequestOptions
  ): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;
  listDomains(
    args: ListDomainsCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOpenWorkflowExecutionsCommand}
   */
  listOpenWorkflowExecutions(
    args: ListOpenWorkflowExecutionsCommandInput,
    options?: SWFRequestOptions
  ): Promise<ListOpenWorkflowExecutionsCommandOutput>;
  listOpenWorkflowExecutions(
    args: ListOpenWorkflowExecutionsCommandInput,
    cb: (err: any, data?: ListOpenWorkflowExecutionsCommandOutput) => void
  ): void;
  listOpenWorkflowExecutions(
    args: ListOpenWorkflowExecutionsCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: ListOpenWorkflowExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: SWFRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkflowTypesCommand}
   */
  listWorkflowTypes(
    args: ListWorkflowTypesCommandInput,
    options?: SWFRequestOptions
  ): Promise<ListWorkflowTypesCommandOutput>;
  listWorkflowTypes(
    args: ListWorkflowTypesCommandInput,
    cb: (err: any, data?: ListWorkflowTypesCommandOutput) => void
  ): void;
  listWorkflowTypes(
    args: ListWorkflowTypesCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: ListWorkflowTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link PollForActivityTaskCommand}
   */
  pollForActivityTask(
    args: PollForActivityTaskCommandInput,
    options?: SWFRequestOptions
  ): Promise<PollForActivityTaskCommandOutput>;
  pollForActivityTask(
    args: PollForActivityTaskCommandInput,
    cb: (err: any, data?: PollForActivityTaskCommandOutput) => void
  ): void;
  pollForActivityTask(
    args: PollForActivityTaskCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: PollForActivityTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link PollForDecisionTaskCommand}
   */
  pollForDecisionTask(
    args: PollForDecisionTaskCommandInput,
    options?: SWFRequestOptions
  ): Promise<PollForDecisionTaskCommandOutput>;
  pollForDecisionTask(
    args: PollForDecisionTaskCommandInput,
    cb: (err: any, data?: PollForDecisionTaskCommandOutput) => void
  ): void;
  pollForDecisionTask(
    args: PollForDecisionTaskCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: PollForDecisionTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link RecordActivityTaskHeartbeatCommand}
   */
  recordActivityTaskHeartbeat(
    args: RecordActivityTaskHeartbeatCommandInput,
    options?: SWFRequestOptions
  ): Promise<RecordActivityTaskHeartbeatCommandOutput>;
  recordActivityTaskHeartbeat(
    args: RecordActivityTaskHeartbeatCommandInput,
    cb: (err: any, data?: RecordActivityTaskHeartbeatCommandOutput) => void
  ): void;
  recordActivityTaskHeartbeat(
    args: RecordActivityTaskHeartbeatCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RecordActivityTaskHeartbeatCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterActivityTypeCommand}
   */
  registerActivityType(
    args: RegisterActivityTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<RegisterActivityTypeCommandOutput>;
  registerActivityType(
    args: RegisterActivityTypeCommandInput,
    cb: (err: any, data?: RegisterActivityTypeCommandOutput) => void
  ): void;
  registerActivityType(
    args: RegisterActivityTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RegisterActivityTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterDomainCommand}
   */
  registerDomain(
    args: RegisterDomainCommandInput,
    options?: SWFRequestOptions
  ): Promise<RegisterDomainCommandOutput>;
  registerDomain(
    args: RegisterDomainCommandInput,
    cb: (err: any, data?: RegisterDomainCommandOutput) => void
  ): void;
  registerDomain(
    args: RegisterDomainCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RegisterDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterWorkflowTypeCommand}
   */
  registerWorkflowType(
    args: RegisterWorkflowTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<RegisterWorkflowTypeCommandOutput>;
  registerWorkflowType(
    args: RegisterWorkflowTypeCommandInput,
    cb: (err: any, data?: RegisterWorkflowTypeCommandOutput) => void
  ): void;
  registerWorkflowType(
    args: RegisterWorkflowTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RegisterWorkflowTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link RequestCancelWorkflowExecutionCommand}
   */
  requestCancelWorkflowExecution(
    args: RequestCancelWorkflowExecutionCommandInput,
    options?: SWFRequestOptions
  ): Promise<RequestCancelWorkflowExecutionCommandOutput>;
  requestCancelWorkflowExecution(
    args: RequestCancelWorkflowExecutionCommandInput,
    cb: (err: any, data?: RequestCancelWorkflowExecutionCommandOutput) => void
  ): void;
  requestCancelWorkflowExecution(
    args: RequestCancelWorkflowExecutionCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RequestCancelWorkflowExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link RespondActivityTaskCanceledCommand}
   */
  respondActivityTaskCanceled(
    args: RespondActivityTaskCanceledCommandInput,
    options?: SWFRequestOptions
  ): Promise<RespondActivityTaskCanceledCommandOutput>;
  respondActivityTaskCanceled(
    args: RespondActivityTaskCanceledCommandInput,
    cb: (err: any, data?: RespondActivityTaskCanceledCommandOutput) => void
  ): void;
  respondActivityTaskCanceled(
    args: RespondActivityTaskCanceledCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RespondActivityTaskCanceledCommandOutput) => void
  ): void;

  /**
   * @see {@link RespondActivityTaskCompletedCommand}
   */
  respondActivityTaskCompleted(
    args: RespondActivityTaskCompletedCommandInput,
    options?: SWFRequestOptions
  ): Promise<RespondActivityTaskCompletedCommandOutput>;
  respondActivityTaskCompleted(
    args: RespondActivityTaskCompletedCommandInput,
    cb: (err: any, data?: RespondActivityTaskCompletedCommandOutput) => void
  ): void;
  respondActivityTaskCompleted(
    args: RespondActivityTaskCompletedCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RespondActivityTaskCompletedCommandOutput) => void
  ): void;

  /**
   * @see {@link RespondActivityTaskFailedCommand}
   */
  respondActivityTaskFailed(
    args: RespondActivityTaskFailedCommandInput,
    options?: SWFRequestOptions
  ): Promise<RespondActivityTaskFailedCommandOutput>;
  respondActivityTaskFailed(
    args: RespondActivityTaskFailedCommandInput,
    cb: (err: any, data?: RespondActivityTaskFailedCommandOutput) => void
  ): void;
  respondActivityTaskFailed(
    args: RespondActivityTaskFailedCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RespondActivityTaskFailedCommandOutput) => void
  ): void;

  /**
   * @see {@link RespondDecisionTaskCompletedCommand}
   */
  respondDecisionTaskCompleted(
    args: RespondDecisionTaskCompletedCommandInput,
    options?: SWFRequestOptions
  ): Promise<RespondDecisionTaskCompletedCommandOutput>;
  respondDecisionTaskCompleted(
    args: RespondDecisionTaskCompletedCommandInput,
    cb: (err: any, data?: RespondDecisionTaskCompletedCommandOutput) => void
  ): void;
  respondDecisionTaskCompleted(
    args: RespondDecisionTaskCompletedCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: RespondDecisionTaskCompletedCommandOutput) => void
  ): void;

  /**
   * @see {@link SignalWorkflowExecutionCommand}
   */
  signalWorkflowExecution(
    args: SignalWorkflowExecutionCommandInput,
    options?: SWFRequestOptions
  ): Promise<SignalWorkflowExecutionCommandOutput>;
  signalWorkflowExecution(
    args: SignalWorkflowExecutionCommandInput,
    cb: (err: any, data?: SignalWorkflowExecutionCommandOutput) => void
  ): void;
  signalWorkflowExecution(
    args: SignalWorkflowExecutionCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: SignalWorkflowExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartWorkflowExecutionCommand}
   */
  startWorkflowExecution(
    args: StartWorkflowExecutionCommandInput,
    options?: SWFRequestOptions
  ): Promise<StartWorkflowExecutionCommandOutput>;
  startWorkflowExecution(
    args: StartWorkflowExecutionCommandInput,
    cb: (err: any, data?: StartWorkflowExecutionCommandOutput) => void
  ): void;
  startWorkflowExecution(
    args: StartWorkflowExecutionCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: StartWorkflowExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: SWFRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateWorkflowExecutionCommand}
   */
  terminateWorkflowExecution(
    args: TerminateWorkflowExecutionCommandInput,
    options?: SWFRequestOptions
  ): Promise<TerminateWorkflowExecutionCommandOutput>;
  terminateWorkflowExecution(
    args: TerminateWorkflowExecutionCommandInput,
    cb: (err: any, data?: TerminateWorkflowExecutionCommandOutput) => void
  ): void;
  terminateWorkflowExecution(
    args: TerminateWorkflowExecutionCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: TerminateWorkflowExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link UndeprecateActivityTypeCommand}
   */
  undeprecateActivityType(
    args: UndeprecateActivityTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<UndeprecateActivityTypeCommandOutput>;
  undeprecateActivityType(
    args: UndeprecateActivityTypeCommandInput,
    cb: (err: any, data?: UndeprecateActivityTypeCommandOutput) => void
  ): void;
  undeprecateActivityType(
    args: UndeprecateActivityTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: UndeprecateActivityTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link UndeprecateDomainCommand}
   */
  undeprecateDomain(
    args: UndeprecateDomainCommandInput,
    options?: SWFRequestOptions
  ): Promise<UndeprecateDomainCommandOutput>;
  undeprecateDomain(
    args: UndeprecateDomainCommandInput,
    cb: (err: any, data?: UndeprecateDomainCommandOutput) => void
  ): void;
  undeprecateDomain(
    args: UndeprecateDomainCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: UndeprecateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link UndeprecateWorkflowTypeCommand}
   */
  undeprecateWorkflowType(
    args: UndeprecateWorkflowTypeCommandInput,
    options?: SWFRequestOptions
  ): Promise<UndeprecateWorkflowTypeCommandOutput>;
  undeprecateWorkflowType(
    args: UndeprecateWorkflowTypeCommandInput,
    cb: (err: any, data?: UndeprecateWorkflowTypeCommandOutput) => void
  ): void;
  undeprecateWorkflowType(
    args: UndeprecateWorkflowTypeCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: UndeprecateWorkflowTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: SWFRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: SWFRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkflowExecutionHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetWorkflowExecutionHistoryCommandOutput}.
   */
  paginateGetWorkflowExecutionHistory(
    args: GetWorkflowExecutionHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetWorkflowExecutionHistoryCommandOutput, NonNullable<GetWorkflowExecutionHistoryCommandOutput["events"]>[number]>;

  /**
   * @see {@link ListActivityTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListActivityTypesCommandOutput}.
   */
  paginateListActivityTypes(
    args: ListActivityTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListActivityTypesCommandOutput, NonNullable<ListActivityTypesCommandOutput["typeInfos"]>[number]>;

  /**
   * @see {@link ListClosedWorkflowExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClosedWorkflowExecutionsCommandOutput}.
   */
  paginateListClosedWorkflowExecutions(
    args: ListClosedWorkflowExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClosedWorkflowExecutionsCommandOutput, NonNullable<ListClosedWorkflowExecutionsCommandOutput["executionInfos"]>[number]>;

  /**
   * @see {@link ListDomainsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainsCommandOutput}.
   */
  paginateListDomains(
    args: ListDomainsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["domainInfos"]>[number]>;

  /**
   * @see {@link ListOpenWorkflowExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOpenWorkflowExecutionsCommandOutput}.
   */
  paginateListOpenWorkflowExecutions(
    args: ListOpenWorkflowExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOpenWorkflowExecutionsCommandOutput, NonNullable<ListOpenWorkflowExecutionsCommandOutput["executionInfos"]>[number]>;

  /**
   * @see {@link ListWorkflowTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkflowTypesCommandOutput}.
   */
  paginateListWorkflowTypes(
    args: ListWorkflowTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkflowTypesCommandOutput, NonNullable<ListWorkflowTypesCommandOutput["typeInfos"]>[number]>;

  /**
   * @see {@link PollForDecisionTaskCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link PollForDecisionTaskCommandOutput}.
   */
  paginatePollForDecisionTask(
    args: PollForDecisionTaskCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<PollForDecisionTaskCommandOutput, NonNullable<PollForDecisionTaskCommandOutput["events"]>[number]>;
}

/**
 * Amazon Simple Workflow Service
 *
 * The Amazon Simple Workflow Service (Amazon SWF) makes it easy to build applications that use Amazon's cloud to coordinate work across
 * distributed components. In Amazon SWF, a *task* represents a logical unit of work that is performed by a component of your workflow.
 * Coordinating tasks in a workflow involves managing intertask dependencies, scheduling, and concurrency in accordance with the logical
 * flow of the application.
 *
 * Amazon SWF gives you full control over implementing tasks and coordinating them without worrying about underlying complexities such as
 * tracking their progress and maintaining their state.
 *
 * This documentation serves as reference only. For a broader overview of the Amazon SWF programming model, see the *[Amazon SWF Developer
 * Guide](https://docs.aws.amazon.com/amazonswf/latest/developerguide/)* .
 *
 * @public
 */
export class SWF extends SWFClient implements SWF {}
createAggregatedClient(commands, SWF, { paginators });
