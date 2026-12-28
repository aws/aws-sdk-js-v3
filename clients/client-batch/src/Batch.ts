// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { BatchClient } from "./BatchClient";
import { type CancelJobCommandInput, type CancelJobCommandOutput, CancelJobCommand } from "./commands/CancelJobCommand";
import {
  type CancelJobsCommandInput,
  type CancelJobsCommandOutput,
  CancelJobsCommand,
} from "./commands/CancelJobsCommand";
import {
  type CreateComputeEnvironmentCommandInput,
  type CreateComputeEnvironmentCommandOutput,
  CreateComputeEnvironmentCommand,
} from "./commands/CreateComputeEnvironmentCommand";
import {
  type CreateConsumableResourceCommandInput,
  type CreateConsumableResourceCommandOutput,
  CreateConsumableResourceCommand,
} from "./commands/CreateConsumableResourceCommand";
import {
  type CreateJobQueueCommandInput,
  type CreateJobQueueCommandOutput,
  CreateJobQueueCommand,
} from "./commands/CreateJobQueueCommand";
import {
  type CreateQuotaShareCommandInput,
  type CreateQuotaShareCommandOutput,
  CreateQuotaShareCommand,
} from "./commands/CreateQuotaShareCommand";
import {
  type CreateSchedulingPolicyCommandInput,
  type CreateSchedulingPolicyCommandOutput,
  CreateSchedulingPolicyCommand,
} from "./commands/CreateSchedulingPolicyCommand";
import {
  type CreateServiceEnvironmentCommandInput,
  type CreateServiceEnvironmentCommandOutput,
  CreateServiceEnvironmentCommand,
} from "./commands/CreateServiceEnvironmentCommand";
import {
  type DeleteComputeEnvironmentCommandInput,
  type DeleteComputeEnvironmentCommandOutput,
  DeleteComputeEnvironmentCommand,
} from "./commands/DeleteComputeEnvironmentCommand";
import {
  type DeleteConsumableResourceCommandInput,
  type DeleteConsumableResourceCommandOutput,
  DeleteConsumableResourceCommand,
} from "./commands/DeleteConsumableResourceCommand";
import {
  type DeleteJobQueueCommandInput,
  type DeleteJobQueueCommandOutput,
  DeleteJobQueueCommand,
} from "./commands/DeleteJobQueueCommand";
import {
  type DeleteQuotaShareCommandInput,
  type DeleteQuotaShareCommandOutput,
  DeleteQuotaShareCommand,
} from "./commands/DeleteQuotaShareCommand";
import {
  type DeleteSchedulingPolicyCommandInput,
  type DeleteSchedulingPolicyCommandOutput,
  DeleteSchedulingPolicyCommand,
} from "./commands/DeleteSchedulingPolicyCommand";
import {
  type DeleteServiceEnvironmentCommandInput,
  type DeleteServiceEnvironmentCommandOutput,
  DeleteServiceEnvironmentCommand,
} from "./commands/DeleteServiceEnvironmentCommand";
import {
  type DeregisterJobDefinitionCommandInput,
  type DeregisterJobDefinitionCommandOutput,
  DeregisterJobDefinitionCommand,
} from "./commands/DeregisterJobDefinitionCommand";
import {
  type DescribeComputeEnvironmentsCommandInput,
  type DescribeComputeEnvironmentsCommandOutput,
  DescribeComputeEnvironmentsCommand,
} from "./commands/DescribeComputeEnvironmentsCommand";
import {
  type DescribeConsumableResourceCommandInput,
  type DescribeConsumableResourceCommandOutput,
  DescribeConsumableResourceCommand,
} from "./commands/DescribeConsumableResourceCommand";
import {
  type DescribeJobDefinitionsCommandInput,
  type DescribeJobDefinitionsCommandOutput,
  DescribeJobDefinitionsCommand,
} from "./commands/DescribeJobDefinitionsCommand";
import {
  type DescribeJobQueuesCommandInput,
  type DescribeJobQueuesCommandOutput,
  DescribeJobQueuesCommand,
} from "./commands/DescribeJobQueuesCommand";
import {
  type DescribeJobsCommandInput,
  type DescribeJobsCommandOutput,
  DescribeJobsCommand,
} from "./commands/DescribeJobsCommand";
import {
  type DescribeQuotaShareCommandInput,
  type DescribeQuotaShareCommandOutput,
  DescribeQuotaShareCommand,
} from "./commands/DescribeQuotaShareCommand";
import {
  type DescribeSchedulingPoliciesCommandInput,
  type DescribeSchedulingPoliciesCommandOutput,
  DescribeSchedulingPoliciesCommand,
} from "./commands/DescribeSchedulingPoliciesCommand";
import {
  type DescribeServiceEnvironmentsCommandInput,
  type DescribeServiceEnvironmentsCommandOutput,
  DescribeServiceEnvironmentsCommand,
} from "./commands/DescribeServiceEnvironmentsCommand";
import {
  type DescribeServiceJobCommandInput,
  type DescribeServiceJobCommandOutput,
  DescribeServiceJobCommand,
} from "./commands/DescribeServiceJobCommand";
import {
  type GetJobQueueSnapshotCommandInput,
  type GetJobQueueSnapshotCommandOutput,
  GetJobQueueSnapshotCommand,
} from "./commands/GetJobQueueSnapshotCommand";
import {
  type ListConsumableResourcesCommandInput,
  type ListConsumableResourcesCommandOutput,
  ListConsumableResourcesCommand,
} from "./commands/ListConsumableResourcesCommand";
import {
  type ListJobsByConsumableResourceCommandInput,
  type ListJobsByConsumableResourceCommandOutput,
  ListJobsByConsumableResourceCommand,
} from "./commands/ListJobsByConsumableResourceCommand";
import { type ListJobsCommandInput, type ListJobsCommandOutput, ListJobsCommand } from "./commands/ListJobsCommand";
import {
  type ListQuotaSharesCommandInput,
  type ListQuotaSharesCommandOutput,
  ListQuotaSharesCommand,
} from "./commands/ListQuotaSharesCommand";
import {
  type ListSchedulingPoliciesCommandInput,
  type ListSchedulingPoliciesCommandOutput,
  ListSchedulingPoliciesCommand,
} from "./commands/ListSchedulingPoliciesCommand";
import {
  type ListServiceJobsCommandInput,
  type ListServiceJobsCommandOutput,
  ListServiceJobsCommand,
} from "./commands/ListServiceJobsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RegisterJobDefinitionCommandInput,
  type RegisterJobDefinitionCommandOutput,
  RegisterJobDefinitionCommand,
} from "./commands/RegisterJobDefinitionCommand";
import { type SubmitJobCommandInput, type SubmitJobCommandOutput, SubmitJobCommand } from "./commands/SubmitJobCommand";
import {
  type SubmitServiceJobCommandInput,
  type SubmitServiceJobCommandOutput,
  SubmitServiceJobCommand,
} from "./commands/SubmitServiceJobCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TerminateJobCommandInput,
  type TerminateJobCommandOutput,
  TerminateJobCommand,
} from "./commands/TerminateJobCommand";
import {
  type TerminateJobsCommandInput,
  type TerminateJobsCommandOutput,
  TerminateJobsCommand,
} from "./commands/TerminateJobsCommand";
import {
  type TerminateServiceJobCommandInput,
  type TerminateServiceJobCommandOutput,
  TerminateServiceJobCommand,
} from "./commands/TerminateServiceJobCommand";
import {
  type TerminateServiceJobsCommandInput,
  type TerminateServiceJobsCommandOutput,
  TerminateServiceJobsCommand,
} from "./commands/TerminateServiceJobsCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateComputeEnvironmentCommandInput,
  type UpdateComputeEnvironmentCommandOutput,
  UpdateComputeEnvironmentCommand,
} from "./commands/UpdateComputeEnvironmentCommand";
import {
  type UpdateConsumableResourceCommandInput,
  type UpdateConsumableResourceCommandOutput,
  UpdateConsumableResourceCommand,
} from "./commands/UpdateConsumableResourceCommand";
import {
  type UpdateJobQueueCommandInput,
  type UpdateJobQueueCommandOutput,
  UpdateJobQueueCommand,
} from "./commands/UpdateJobQueueCommand";
import {
  type UpdateQuotaShareCommandInput,
  type UpdateQuotaShareCommandOutput,
  UpdateQuotaShareCommand,
} from "./commands/UpdateQuotaShareCommand";
import {
  type UpdateSchedulingPolicyCommandInput,
  type UpdateSchedulingPolicyCommandOutput,
  UpdateSchedulingPolicyCommand,
} from "./commands/UpdateSchedulingPolicyCommand";
import {
  type UpdateServiceEnvironmentCommandInput,
  type UpdateServiceEnvironmentCommandOutput,
  UpdateServiceEnvironmentCommand,
} from "./commands/UpdateServiceEnvironmentCommand";
import {
  type UpdateServiceJobCommandInput,
  type UpdateServiceJobCommandOutput,
  UpdateServiceJobCommand,
} from "./commands/UpdateServiceJobCommand";
import { paginateDescribeComputeEnvironments } from "./pagination/DescribeComputeEnvironmentsPaginator";
import { paginateDescribeJobDefinitions } from "./pagination/DescribeJobDefinitionsPaginator";
import { paginateDescribeJobQueues } from "./pagination/DescribeJobQueuesPaginator";
import { paginateDescribeServiceEnvironments } from "./pagination/DescribeServiceEnvironmentsPaginator";
import { paginateListConsumableResources } from "./pagination/ListConsumableResourcesPaginator";
import { paginateListJobsByConsumableResource } from "./pagination/ListJobsByConsumableResourcePaginator";
import { paginateListJobs } from "./pagination/ListJobsPaginator";
import { paginateListQuotaShares } from "./pagination/ListQuotaSharesPaginator";
import { paginateListSchedulingPolicies } from "./pagination/ListSchedulingPoliciesPaginator";
import { paginateListServiceJobs } from "./pagination/ListServiceJobsPaginator";

const commands = {
  CancelJobCommand,
  CancelJobsCommand,
  CreateComputeEnvironmentCommand,
  CreateConsumableResourceCommand,
  CreateJobQueueCommand,
  CreateQuotaShareCommand,
  CreateSchedulingPolicyCommand,
  CreateServiceEnvironmentCommand,
  DeleteComputeEnvironmentCommand,
  DeleteConsumableResourceCommand,
  DeleteJobQueueCommand,
  DeleteQuotaShareCommand,
  DeleteSchedulingPolicyCommand,
  DeleteServiceEnvironmentCommand,
  DeregisterJobDefinitionCommand,
  DescribeComputeEnvironmentsCommand,
  DescribeConsumableResourceCommand,
  DescribeJobDefinitionsCommand,
  DescribeJobQueuesCommand,
  DescribeJobsCommand,
  DescribeQuotaShareCommand,
  DescribeSchedulingPoliciesCommand,
  DescribeServiceEnvironmentsCommand,
  DescribeServiceJobCommand,
  GetJobQueueSnapshotCommand,
  ListConsumableResourcesCommand,
  ListJobsCommand,
  ListJobsByConsumableResourceCommand,
  ListQuotaSharesCommand,
  ListSchedulingPoliciesCommand,
  ListServiceJobsCommand,
  ListTagsForResourceCommand,
  RegisterJobDefinitionCommand,
  SubmitJobCommand,
  SubmitServiceJobCommand,
  TagResourceCommand,
  TerminateJobCommand,
  TerminateJobsCommand,
  TerminateServiceJobCommand,
  TerminateServiceJobsCommand,
  UntagResourceCommand,
  UpdateComputeEnvironmentCommand,
  UpdateConsumableResourceCommand,
  UpdateJobQueueCommand,
  UpdateQuotaShareCommand,
  UpdateSchedulingPolicyCommand,
  UpdateServiceEnvironmentCommand,
  UpdateServiceJobCommand,
};
const paginators = {
  paginateDescribeComputeEnvironments,
  paginateDescribeJobDefinitions,
  paginateDescribeJobQueues,
  paginateDescribeServiceEnvironments,
  paginateListConsumableResources,
  paginateListJobs,
  paginateListJobsByConsumableResource,
  paginateListQuotaShares,
  paginateListSchedulingPolicies,
  paginateListServiceJobs,
};

/**
 * @public
 */
export interface BatchRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Batch {
  /**
   * @see {@link CancelJobCommand}
   */
  cancelJob(
    args: CancelJobCommandInput,
    options?: BatchRequestOptions
  ): Promise<CancelJobCommandOutput>;
  cancelJob(
    args: CancelJobCommandInput,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;
  cancelJob(
    args: CancelJobCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelJobsCommand}
   */
  cancelJobs(
    args: CancelJobsCommandInput,
    options?: BatchRequestOptions
  ): Promise<CancelJobsCommandOutput>;
  cancelJobs(
    args: CancelJobsCommandInput,
    cb: (err: any, data?: CancelJobsCommandOutput) => void
  ): void;
  cancelJobs(
    args: CancelJobsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CancelJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateComputeEnvironmentCommand}
   */
  createComputeEnvironment(
    args: CreateComputeEnvironmentCommandInput,
    options?: BatchRequestOptions
  ): Promise<CreateComputeEnvironmentCommandOutput>;
  createComputeEnvironment(
    args: CreateComputeEnvironmentCommandInput,
    cb: (err: any, data?: CreateComputeEnvironmentCommandOutput) => void
  ): void;
  createComputeEnvironment(
    args: CreateComputeEnvironmentCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CreateComputeEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConsumableResourceCommand}
   */
  createConsumableResource(
    args: CreateConsumableResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<CreateConsumableResourceCommandOutput>;
  createConsumableResource(
    args: CreateConsumableResourceCommandInput,
    cb: (err: any, data?: CreateConsumableResourceCommandOutput) => void
  ): void;
  createConsumableResource(
    args: CreateConsumableResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CreateConsumableResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateJobQueueCommand}
   */
  createJobQueue(
    args: CreateJobQueueCommandInput,
    options?: BatchRequestOptions
  ): Promise<CreateJobQueueCommandOutput>;
  createJobQueue(
    args: CreateJobQueueCommandInput,
    cb: (err: any, data?: CreateJobQueueCommandOutput) => void
  ): void;
  createJobQueue(
    args: CreateJobQueueCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CreateJobQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateQuotaShareCommand}
   */
  createQuotaShare(
    args: CreateQuotaShareCommandInput,
    options?: BatchRequestOptions
  ): Promise<CreateQuotaShareCommandOutput>;
  createQuotaShare(
    args: CreateQuotaShareCommandInput,
    cb: (err: any, data?: CreateQuotaShareCommandOutput) => void
  ): void;
  createQuotaShare(
    args: CreateQuotaShareCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CreateQuotaShareCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSchedulingPolicyCommand}
   */
  createSchedulingPolicy(
    args: CreateSchedulingPolicyCommandInput,
    options?: BatchRequestOptions
  ): Promise<CreateSchedulingPolicyCommandOutput>;
  createSchedulingPolicy(
    args: CreateSchedulingPolicyCommandInput,
    cb: (err: any, data?: CreateSchedulingPolicyCommandOutput) => void
  ): void;
  createSchedulingPolicy(
    args: CreateSchedulingPolicyCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CreateSchedulingPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceEnvironmentCommand}
   */
  createServiceEnvironment(
    args: CreateServiceEnvironmentCommandInput,
    options?: BatchRequestOptions
  ): Promise<CreateServiceEnvironmentCommandOutput>;
  createServiceEnvironment(
    args: CreateServiceEnvironmentCommandInput,
    cb: (err: any, data?: CreateServiceEnvironmentCommandOutput) => void
  ): void;
  createServiceEnvironment(
    args: CreateServiceEnvironmentCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: CreateServiceEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteComputeEnvironmentCommand}
   */
  deleteComputeEnvironment(
    args: DeleteComputeEnvironmentCommandInput,
    options?: BatchRequestOptions
  ): Promise<DeleteComputeEnvironmentCommandOutput>;
  deleteComputeEnvironment(
    args: DeleteComputeEnvironmentCommandInput,
    cb: (err: any, data?: DeleteComputeEnvironmentCommandOutput) => void
  ): void;
  deleteComputeEnvironment(
    args: DeleteComputeEnvironmentCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DeleteComputeEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConsumableResourceCommand}
   */
  deleteConsumableResource(
    args: DeleteConsumableResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<DeleteConsumableResourceCommandOutput>;
  deleteConsumableResource(
    args: DeleteConsumableResourceCommandInput,
    cb: (err: any, data?: DeleteConsumableResourceCommandOutput) => void
  ): void;
  deleteConsumableResource(
    args: DeleteConsumableResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DeleteConsumableResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteJobQueueCommand}
   */
  deleteJobQueue(
    args: DeleteJobQueueCommandInput,
    options?: BatchRequestOptions
  ): Promise<DeleteJobQueueCommandOutput>;
  deleteJobQueue(
    args: DeleteJobQueueCommandInput,
    cb: (err: any, data?: DeleteJobQueueCommandOutput) => void
  ): void;
  deleteJobQueue(
    args: DeleteJobQueueCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DeleteJobQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteQuotaShareCommand}
   */
  deleteQuotaShare(
    args: DeleteQuotaShareCommandInput,
    options?: BatchRequestOptions
  ): Promise<DeleteQuotaShareCommandOutput>;
  deleteQuotaShare(
    args: DeleteQuotaShareCommandInput,
    cb: (err: any, data?: DeleteQuotaShareCommandOutput) => void
  ): void;
  deleteQuotaShare(
    args: DeleteQuotaShareCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DeleteQuotaShareCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSchedulingPolicyCommand}
   */
  deleteSchedulingPolicy(
    args: DeleteSchedulingPolicyCommandInput,
    options?: BatchRequestOptions
  ): Promise<DeleteSchedulingPolicyCommandOutput>;
  deleteSchedulingPolicy(
    args: DeleteSchedulingPolicyCommandInput,
    cb: (err: any, data?: DeleteSchedulingPolicyCommandOutput) => void
  ): void;
  deleteSchedulingPolicy(
    args: DeleteSchedulingPolicyCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DeleteSchedulingPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceEnvironmentCommand}
   */
  deleteServiceEnvironment(
    args: DeleteServiceEnvironmentCommandInput,
    options?: BatchRequestOptions
  ): Promise<DeleteServiceEnvironmentCommandOutput>;
  deleteServiceEnvironment(
    args: DeleteServiceEnvironmentCommandInput,
    cb: (err: any, data?: DeleteServiceEnvironmentCommandOutput) => void
  ): void;
  deleteServiceEnvironment(
    args: DeleteServiceEnvironmentCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DeleteServiceEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterJobDefinitionCommand}
   */
  deregisterJobDefinition(
    args: DeregisterJobDefinitionCommandInput,
    options?: BatchRequestOptions
  ): Promise<DeregisterJobDefinitionCommandOutput>;
  deregisterJobDefinition(
    args: DeregisterJobDefinitionCommandInput,
    cb: (err: any, data?: DeregisterJobDefinitionCommandOutput) => void
  ): void;
  deregisterJobDefinition(
    args: DeregisterJobDefinitionCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DeregisterJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeComputeEnvironmentsCommand}
   */
  describeComputeEnvironments(): Promise<DescribeComputeEnvironmentsCommandOutput>;
  describeComputeEnvironments(
    args: DescribeComputeEnvironmentsCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeComputeEnvironmentsCommandOutput>;
  describeComputeEnvironments(
    args: DescribeComputeEnvironmentsCommandInput,
    cb: (err: any, data?: DescribeComputeEnvironmentsCommandOutput) => void
  ): void;
  describeComputeEnvironments(
    args: DescribeComputeEnvironmentsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeComputeEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConsumableResourceCommand}
   */
  describeConsumableResource(
    args: DescribeConsumableResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeConsumableResourceCommandOutput>;
  describeConsumableResource(
    args: DescribeConsumableResourceCommandInput,
    cb: (err: any, data?: DescribeConsumableResourceCommandOutput) => void
  ): void;
  describeConsumableResource(
    args: DescribeConsumableResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeConsumableResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobDefinitionsCommand}
   */
  describeJobDefinitions(): Promise<DescribeJobDefinitionsCommandOutput>;
  describeJobDefinitions(
    args: DescribeJobDefinitionsCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeJobDefinitionsCommandOutput>;
  describeJobDefinitions(
    args: DescribeJobDefinitionsCommandInput,
    cb: (err: any, data?: DescribeJobDefinitionsCommandOutput) => void
  ): void;
  describeJobDefinitions(
    args: DescribeJobDefinitionsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeJobDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobQueuesCommand}
   */
  describeJobQueues(): Promise<DescribeJobQueuesCommandOutput>;
  describeJobQueues(
    args: DescribeJobQueuesCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeJobQueuesCommandOutput>;
  describeJobQueues(
    args: DescribeJobQueuesCommandInput,
    cb: (err: any, data?: DescribeJobQueuesCommandOutput) => void
  ): void;
  describeJobQueues(
    args: DescribeJobQueuesCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeJobQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobsCommand}
   */
  describeJobs(
    args: DescribeJobsCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeJobsCommandOutput>;
  describeJobs(
    args: DescribeJobsCommandInput,
    cb: (err: any, data?: DescribeJobsCommandOutput) => void
  ): void;
  describeJobs(
    args: DescribeJobsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeQuotaShareCommand}
   */
  describeQuotaShare(
    args: DescribeQuotaShareCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeQuotaShareCommandOutput>;
  describeQuotaShare(
    args: DescribeQuotaShareCommandInput,
    cb: (err: any, data?: DescribeQuotaShareCommandOutput) => void
  ): void;
  describeQuotaShare(
    args: DescribeQuotaShareCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeQuotaShareCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSchedulingPoliciesCommand}
   */
  describeSchedulingPolicies(
    args: DescribeSchedulingPoliciesCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeSchedulingPoliciesCommandOutput>;
  describeSchedulingPolicies(
    args: DescribeSchedulingPoliciesCommandInput,
    cb: (err: any, data?: DescribeSchedulingPoliciesCommandOutput) => void
  ): void;
  describeSchedulingPolicies(
    args: DescribeSchedulingPoliciesCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeSchedulingPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServiceEnvironmentsCommand}
   */
  describeServiceEnvironments(): Promise<DescribeServiceEnvironmentsCommandOutput>;
  describeServiceEnvironments(
    args: DescribeServiceEnvironmentsCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeServiceEnvironmentsCommandOutput>;
  describeServiceEnvironments(
    args: DescribeServiceEnvironmentsCommandInput,
    cb: (err: any, data?: DescribeServiceEnvironmentsCommandOutput) => void
  ): void;
  describeServiceEnvironments(
    args: DescribeServiceEnvironmentsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeServiceEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServiceJobCommand}
   */
  describeServiceJob(
    args: DescribeServiceJobCommandInput,
    options?: BatchRequestOptions
  ): Promise<DescribeServiceJobCommandOutput>;
  describeServiceJob(
    args: DescribeServiceJobCommandInput,
    cb: (err: any, data?: DescribeServiceJobCommandOutput) => void
  ): void;
  describeServiceJob(
    args: DescribeServiceJobCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: DescribeServiceJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobQueueSnapshotCommand}
   */
  getJobQueueSnapshot(
    args: GetJobQueueSnapshotCommandInput,
    options?: BatchRequestOptions
  ): Promise<GetJobQueueSnapshotCommandOutput>;
  getJobQueueSnapshot(
    args: GetJobQueueSnapshotCommandInput,
    cb: (err: any, data?: GetJobQueueSnapshotCommandOutput) => void
  ): void;
  getJobQueueSnapshot(
    args: GetJobQueueSnapshotCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: GetJobQueueSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConsumableResourcesCommand}
   */
  listConsumableResources(): Promise<ListConsumableResourcesCommandOutput>;
  listConsumableResources(
    args: ListConsumableResourcesCommandInput,
    options?: BatchRequestOptions
  ): Promise<ListConsumableResourcesCommandOutput>;
  listConsumableResources(
    args: ListConsumableResourcesCommandInput,
    cb: (err: any, data?: ListConsumableResourcesCommandOutput) => void
  ): void;
  listConsumableResources(
    args: ListConsumableResourcesCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: ListConsumableResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsCommand}
   */
  listJobs(): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    options?: BatchRequestOptions
  ): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;
  listJobs(
    args: ListJobsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsByConsumableResourceCommand}
   */
  listJobsByConsumableResource(
    args: ListJobsByConsumableResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<ListJobsByConsumableResourceCommandOutput>;
  listJobsByConsumableResource(
    args: ListJobsByConsumableResourceCommandInput,
    cb: (err: any, data?: ListJobsByConsumableResourceCommandOutput) => void
  ): void;
  listJobsByConsumableResource(
    args: ListJobsByConsumableResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: ListJobsByConsumableResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListQuotaSharesCommand}
   */
  listQuotaShares(
    args: ListQuotaSharesCommandInput,
    options?: BatchRequestOptions
  ): Promise<ListQuotaSharesCommandOutput>;
  listQuotaShares(
    args: ListQuotaSharesCommandInput,
    cb: (err: any, data?: ListQuotaSharesCommandOutput) => void
  ): void;
  listQuotaShares(
    args: ListQuotaSharesCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: ListQuotaSharesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSchedulingPoliciesCommand}
   */
  listSchedulingPolicies(): Promise<ListSchedulingPoliciesCommandOutput>;
  listSchedulingPolicies(
    args: ListSchedulingPoliciesCommandInput,
    options?: BatchRequestOptions
  ): Promise<ListSchedulingPoliciesCommandOutput>;
  listSchedulingPolicies(
    args: ListSchedulingPoliciesCommandInput,
    cb: (err: any, data?: ListSchedulingPoliciesCommandOutput) => void
  ): void;
  listSchedulingPolicies(
    args: ListSchedulingPoliciesCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: ListSchedulingPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServiceJobsCommand}
   */
  listServiceJobs(): Promise<ListServiceJobsCommandOutput>;
  listServiceJobs(
    args: ListServiceJobsCommandInput,
    options?: BatchRequestOptions
  ): Promise<ListServiceJobsCommandOutput>;
  listServiceJobs(
    args: ListServiceJobsCommandInput,
    cb: (err: any, data?: ListServiceJobsCommandOutput) => void
  ): void;
  listServiceJobs(
    args: ListServiceJobsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: ListServiceJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterJobDefinitionCommand}
   */
  registerJobDefinition(
    args: RegisterJobDefinitionCommandInput,
    options?: BatchRequestOptions
  ): Promise<RegisterJobDefinitionCommandOutput>;
  registerJobDefinition(
    args: RegisterJobDefinitionCommandInput,
    cb: (err: any, data?: RegisterJobDefinitionCommandOutput) => void
  ): void;
  registerJobDefinition(
    args: RegisterJobDefinitionCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: RegisterJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link SubmitJobCommand}
   */
  submitJob(
    args: SubmitJobCommandInput,
    options?: BatchRequestOptions
  ): Promise<SubmitJobCommandOutput>;
  submitJob(
    args: SubmitJobCommandInput,
    cb: (err: any, data?: SubmitJobCommandOutput) => void
  ): void;
  submitJob(
    args: SubmitJobCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: SubmitJobCommandOutput) => void
  ): void;

  /**
   * @see {@link SubmitServiceJobCommand}
   */
  submitServiceJob(
    args: SubmitServiceJobCommandInput,
    options?: BatchRequestOptions
  ): Promise<SubmitServiceJobCommandOutput>;
  submitServiceJob(
    args: SubmitServiceJobCommandInput,
    cb: (err: any, data?: SubmitServiceJobCommandOutput) => void
  ): void;
  submitServiceJob(
    args: SubmitServiceJobCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: SubmitServiceJobCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateJobCommand}
   */
  terminateJob(
    args: TerminateJobCommandInput,
    options?: BatchRequestOptions
  ): Promise<TerminateJobCommandOutput>;
  terminateJob(
    args: TerminateJobCommandInput,
    cb: (err: any, data?: TerminateJobCommandOutput) => void
  ): void;
  terminateJob(
    args: TerminateJobCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: TerminateJobCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateJobsCommand}
   */
  terminateJobs(
    args: TerminateJobsCommandInput,
    options?: BatchRequestOptions
  ): Promise<TerminateJobsCommandOutput>;
  terminateJobs(
    args: TerminateJobsCommandInput,
    cb: (err: any, data?: TerminateJobsCommandOutput) => void
  ): void;
  terminateJobs(
    args: TerminateJobsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: TerminateJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateServiceJobCommand}
   */
  terminateServiceJob(
    args: TerminateServiceJobCommandInput,
    options?: BatchRequestOptions
  ): Promise<TerminateServiceJobCommandOutput>;
  terminateServiceJob(
    args: TerminateServiceJobCommandInput,
    cb: (err: any, data?: TerminateServiceJobCommandOutput) => void
  ): void;
  terminateServiceJob(
    args: TerminateServiceJobCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: TerminateServiceJobCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateServiceJobsCommand}
   */
  terminateServiceJobs(
    args: TerminateServiceJobsCommandInput,
    options?: BatchRequestOptions
  ): Promise<TerminateServiceJobsCommandOutput>;
  terminateServiceJobs(
    args: TerminateServiceJobsCommandInput,
    cb: (err: any, data?: TerminateServiceJobsCommandOutput) => void
  ): void;
  terminateServiceJobs(
    args: TerminateServiceJobsCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: TerminateServiceJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateComputeEnvironmentCommand}
   */
  updateComputeEnvironment(
    args: UpdateComputeEnvironmentCommandInput,
    options?: BatchRequestOptions
  ): Promise<UpdateComputeEnvironmentCommandOutput>;
  updateComputeEnvironment(
    args: UpdateComputeEnvironmentCommandInput,
    cb: (err: any, data?: UpdateComputeEnvironmentCommandOutput) => void
  ): void;
  updateComputeEnvironment(
    args: UpdateComputeEnvironmentCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UpdateComputeEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConsumableResourceCommand}
   */
  updateConsumableResource(
    args: UpdateConsumableResourceCommandInput,
    options?: BatchRequestOptions
  ): Promise<UpdateConsumableResourceCommandOutput>;
  updateConsumableResource(
    args: UpdateConsumableResourceCommandInput,
    cb: (err: any, data?: UpdateConsumableResourceCommandOutput) => void
  ): void;
  updateConsumableResource(
    args: UpdateConsumableResourceCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UpdateConsumableResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateJobQueueCommand}
   */
  updateJobQueue(
    args: UpdateJobQueueCommandInput,
    options?: BatchRequestOptions
  ): Promise<UpdateJobQueueCommandOutput>;
  updateJobQueue(
    args: UpdateJobQueueCommandInput,
    cb: (err: any, data?: UpdateJobQueueCommandOutput) => void
  ): void;
  updateJobQueue(
    args: UpdateJobQueueCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UpdateJobQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQuotaShareCommand}
   */
  updateQuotaShare(
    args: UpdateQuotaShareCommandInput,
    options?: BatchRequestOptions
  ): Promise<UpdateQuotaShareCommandOutput>;
  updateQuotaShare(
    args: UpdateQuotaShareCommandInput,
    cb: (err: any, data?: UpdateQuotaShareCommandOutput) => void
  ): void;
  updateQuotaShare(
    args: UpdateQuotaShareCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UpdateQuotaShareCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSchedulingPolicyCommand}
   */
  updateSchedulingPolicy(
    args: UpdateSchedulingPolicyCommandInput,
    options?: BatchRequestOptions
  ): Promise<UpdateSchedulingPolicyCommandOutput>;
  updateSchedulingPolicy(
    args: UpdateSchedulingPolicyCommandInput,
    cb: (err: any, data?: UpdateSchedulingPolicyCommandOutput) => void
  ): void;
  updateSchedulingPolicy(
    args: UpdateSchedulingPolicyCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UpdateSchedulingPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServiceEnvironmentCommand}
   */
  updateServiceEnvironment(
    args: UpdateServiceEnvironmentCommandInput,
    options?: BatchRequestOptions
  ): Promise<UpdateServiceEnvironmentCommandOutput>;
  updateServiceEnvironment(
    args: UpdateServiceEnvironmentCommandInput,
    cb: (err: any, data?: UpdateServiceEnvironmentCommandOutput) => void
  ): void;
  updateServiceEnvironment(
    args: UpdateServiceEnvironmentCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UpdateServiceEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServiceJobCommand}
   */
  updateServiceJob(
    args: UpdateServiceJobCommandInput,
    options?: BatchRequestOptions
  ): Promise<UpdateServiceJobCommandOutput>;
  updateServiceJob(
    args: UpdateServiceJobCommandInput,
    cb: (err: any, data?: UpdateServiceJobCommandOutput) => void
  ): void;
  updateServiceJob(
    args: UpdateServiceJobCommandInput,
    options: BatchRequestOptions,
    cb: (err: any, data?: UpdateServiceJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeComputeEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeComputeEnvironmentsCommandOutput}.
   */
  paginateDescribeComputeEnvironments(
    args?: DescribeComputeEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeComputeEnvironmentsCommandOutput, NonNullable<DescribeComputeEnvironmentsCommandOutput["computeEnvironments"]>[number]>;

  /**
   * @see {@link DescribeJobDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeJobDefinitionsCommandOutput}.
   */
  paginateDescribeJobDefinitions(
    args?: DescribeJobDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeJobDefinitionsCommandOutput, NonNullable<DescribeJobDefinitionsCommandOutput["jobDefinitions"]>[number]>;

  /**
   * @see {@link DescribeJobQueuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeJobQueuesCommandOutput}.
   */
  paginateDescribeJobQueues(
    args?: DescribeJobQueuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeJobQueuesCommandOutput, NonNullable<DescribeJobQueuesCommandOutput["jobQueues"]>[number]>;

  /**
   * @see {@link DescribeServiceEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeServiceEnvironmentsCommandOutput}.
   */
  paginateDescribeServiceEnvironments(
    args?: DescribeServiceEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeServiceEnvironmentsCommandOutput, NonNullable<DescribeServiceEnvironmentsCommandOutput["serviceEnvironments"]>[number]>;

  /**
   * @see {@link ListConsumableResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConsumableResourcesCommandOutput}.
   */
  paginateListConsumableResources(
    args?: ListConsumableResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConsumableResourcesCommandOutput, NonNullable<ListConsumableResourcesCommandOutput["consumableResources"]>[number]>;

  /**
   * @see {@link ListJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobsCommandOutput}.
   */
  paginateListJobs(
    args?: ListJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["jobSummaryList"]>[number]>;

  /**
   * @see {@link ListJobsByConsumableResourceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobsByConsumableResourceCommandOutput}.
   */
  paginateListJobsByConsumableResource(
    args: ListJobsByConsumableResourceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobsByConsumableResourceCommandOutput, NonNullable<ListJobsByConsumableResourceCommandOutput["jobs"]>[number]>;

  /**
   * @see {@link ListQuotaSharesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListQuotaSharesCommandOutput}.
   */
  paginateListQuotaShares(
    args: ListQuotaSharesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListQuotaSharesCommandOutput, NonNullable<ListQuotaSharesCommandOutput["quotaShares"]>[number]>;

  /**
   * @see {@link ListSchedulingPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSchedulingPoliciesCommandOutput}.
   */
  paginateListSchedulingPolicies(
    args?: ListSchedulingPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSchedulingPoliciesCommandOutput, NonNullable<ListSchedulingPoliciesCommandOutput["schedulingPolicies"]>[number]>;

  /**
   * @see {@link ListServiceJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServiceJobsCommandOutput}.
   */
  paginateListServiceJobs(
    args?: ListServiceJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServiceJobsCommandOutput, NonNullable<ListServiceJobsCommandOutput["jobSummaryList"]>[number]>;
}

/**
 * Batch
 *
 * Using Batch, you can run batch computing workloads on the Amazon Web Services Cloud. Batch computing is a common means for developers,
 * scientists, and engineers to access large amounts of compute resources. Batch uses the advantages of the batch computing to remove the
 * undifferentiated heavy lifting of configuring and managing required infrastructure. At the same time, it also adopts a familiar batch
 * computing software approach. You can use Batch to efficiently provision resources, and work toward eliminating capacity constraints,
 * reducing your overall compute costs, and delivering results more quickly.
 *
 * As a fully managed service, Batch can run batch computing workloads of any scale. Batch automatically provisions compute resources and
 * optimizes workload distribution based on the quantity and scale of your specific workloads. With Batch, there's no need to install or
 * manage batch computing software. This means that you can focus on analyzing results and solving your specific problems instead.
 *
 * @public
 */
export class Batch extends BatchClient implements Batch {}
createAggregatedClient(commands, Batch, { paginators });
