// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AssociateCertificateCommandInput,
  type AssociateCertificateCommandOutput,
  AssociateCertificateCommand,
} from "./commands/AssociateCertificateCommand";
import { type CancelJobCommandInput, type CancelJobCommandOutput, CancelJobCommand } from "./commands/CancelJobCommand";
import { type CreateJobCommandInput, type CreateJobCommandOutput, CreateJobCommand } from "./commands/CreateJobCommand";
import {
  type CreateJobTemplateCommandInput,
  type CreateJobTemplateCommandOutput,
  CreateJobTemplateCommand,
} from "./commands/CreateJobTemplateCommand";
import {
  type CreatePresetCommandInput,
  type CreatePresetCommandOutput,
  CreatePresetCommand,
} from "./commands/CreatePresetCommand";
import {
  type CreateQueueCommandInput,
  type CreateQueueCommandOutput,
  CreateQueueCommand,
} from "./commands/CreateQueueCommand";
import {
  type CreateResourceShareCommandInput,
  type CreateResourceShareCommandOutput,
  CreateResourceShareCommand,
} from "./commands/CreateResourceShareCommand";
import {
  type DeleteJobTemplateCommandInput,
  type DeleteJobTemplateCommandOutput,
  DeleteJobTemplateCommand,
} from "./commands/DeleteJobTemplateCommand";
import {
  type DeletePolicyCommandInput,
  type DeletePolicyCommandOutput,
  DeletePolicyCommand,
} from "./commands/DeletePolicyCommand";
import {
  type DeletePresetCommandInput,
  type DeletePresetCommandOutput,
  DeletePresetCommand,
} from "./commands/DeletePresetCommand";
import {
  type DeleteQueueCommandInput,
  type DeleteQueueCommandOutput,
  DeleteQueueCommand,
} from "./commands/DeleteQueueCommand";
import {
  type DescribeEndpointsCommandInput,
  type DescribeEndpointsCommandOutput,
  DescribeEndpointsCommand,
} from "./commands/DescribeEndpointsCommand";
import {
  type DisassociateCertificateCommandInput,
  type DisassociateCertificateCommandOutput,
  DisassociateCertificateCommand,
} from "./commands/DisassociateCertificateCommand";
import { type GetJobCommandInput, type GetJobCommandOutput, GetJobCommand } from "./commands/GetJobCommand";
import {
  type GetJobsQueryResultsCommandInput,
  type GetJobsQueryResultsCommandOutput,
  GetJobsQueryResultsCommand,
} from "./commands/GetJobsQueryResultsCommand";
import {
  type GetJobTemplateCommandInput,
  type GetJobTemplateCommandOutput,
  GetJobTemplateCommand,
} from "./commands/GetJobTemplateCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import { type GetPresetCommandInput, type GetPresetCommandOutput, GetPresetCommand } from "./commands/GetPresetCommand";
import { type GetQueueCommandInput, type GetQueueCommandOutput, GetQueueCommand } from "./commands/GetQueueCommand";
import { type ListJobsCommandInput, type ListJobsCommandOutput, ListJobsCommand } from "./commands/ListJobsCommand";
import {
  type ListJobTemplatesCommandInput,
  type ListJobTemplatesCommandOutput,
  ListJobTemplatesCommand,
} from "./commands/ListJobTemplatesCommand";
import {
  type ListPresetsCommandInput,
  type ListPresetsCommandOutput,
  ListPresetsCommand,
} from "./commands/ListPresetsCommand";
import {
  type ListQueuesCommandInput,
  type ListQueuesCommandOutput,
  ListQueuesCommand,
} from "./commands/ListQueuesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListVersionsCommandInput,
  type ListVersionsCommandOutput,
  ListVersionsCommand,
} from "./commands/ListVersionsCommand";
import { type ProbeCommandInput, type ProbeCommandOutput, ProbeCommand } from "./commands/ProbeCommand";
import { type PutPolicyCommandInput, type PutPolicyCommandOutput, PutPolicyCommand } from "./commands/PutPolicyCommand";
import {
  type SearchJobsCommandInput,
  type SearchJobsCommandOutput,
  SearchJobsCommand,
} from "./commands/SearchJobsCommand";
import {
  type StartJobsQueryCommandInput,
  type StartJobsQueryCommandOutput,
  StartJobsQueryCommand,
} from "./commands/StartJobsQueryCommand";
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
  type UpdateJobTemplateCommandInput,
  type UpdateJobTemplateCommandOutput,
  UpdateJobTemplateCommand,
} from "./commands/UpdateJobTemplateCommand";
import {
  type UpdatePresetCommandInput,
  type UpdatePresetCommandOutput,
  UpdatePresetCommand,
} from "./commands/UpdatePresetCommand";
import {
  type UpdateQueueCommandInput,
  type UpdateQueueCommandOutput,
  UpdateQueueCommand,
} from "./commands/UpdateQueueCommand";
import { MediaConvertClient } from "./MediaConvertClient";
import { paginateDescribeEndpoints } from "./pagination/DescribeEndpointsPaginator";
import { paginateListJobs } from "./pagination/ListJobsPaginator";
import { paginateListJobTemplates } from "./pagination/ListJobTemplatesPaginator";
import { paginateListPresets } from "./pagination/ListPresetsPaginator";
import { paginateListQueues } from "./pagination/ListQueuesPaginator";
import { paginateListVersions } from "./pagination/ListVersionsPaginator";
import { paginateSearchJobs } from "./pagination/SearchJobsPaginator";

const commands = {
  AssociateCertificateCommand,
  CancelJobCommand,
  CreateJobCommand,
  CreateJobTemplateCommand,
  CreatePresetCommand,
  CreateQueueCommand,
  CreateResourceShareCommand,
  DeleteJobTemplateCommand,
  DeletePolicyCommand,
  DeletePresetCommand,
  DeleteQueueCommand,
  DescribeEndpointsCommand,
  DisassociateCertificateCommand,
  GetJobCommand,
  GetJobsQueryResultsCommand,
  GetJobTemplateCommand,
  GetPolicyCommand,
  GetPresetCommand,
  GetQueueCommand,
  ListJobsCommand,
  ListJobTemplatesCommand,
  ListPresetsCommand,
  ListQueuesCommand,
  ListTagsForResourceCommand,
  ListVersionsCommand,
  ProbeCommand,
  PutPolicyCommand,
  SearchJobsCommand,
  StartJobsQueryCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateJobTemplateCommand,
  UpdatePresetCommand,
  UpdateQueueCommand,
};
const paginators = {
  paginateDescribeEndpoints,
  paginateListJobs,
  paginateListJobTemplates,
  paginateListPresets,
  paginateListQueues,
  paginateListVersions,
  paginateSearchJobs,
};

/**
 * @public
 */
export interface MediaConvertRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface MediaConvert {
  /**
   * @see {@link AssociateCertificateCommand}
   */
  associateCertificate(
    args: AssociateCertificateCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<AssociateCertificateCommandOutput>;
  associateCertificate(
    args: AssociateCertificateCommandInput,
    cb: (err: any, data?: AssociateCertificateCommandOutput) => void
  ): void;
  associateCertificate(
    args: AssociateCertificateCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: AssociateCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelJobCommand}
   */
  cancelJob(
    args: CancelJobCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<CancelJobCommandOutput>;
  cancelJob(
    args: CancelJobCommandInput,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;
  cancelJob(
    args: CancelJobCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: CancelJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateJobCommand}
   */
  createJob(
    args: CreateJobCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<CreateJobCommandOutput>;
  createJob(
    args: CreateJobCommandInput,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;
  createJob(
    args: CreateJobCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateJobTemplateCommand}
   */
  createJobTemplate(
    args: CreateJobTemplateCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<CreateJobTemplateCommandOutput>;
  createJobTemplate(
    args: CreateJobTemplateCommandInput,
    cb: (err: any, data?: CreateJobTemplateCommandOutput) => void
  ): void;
  createJobTemplate(
    args: CreateJobTemplateCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: CreateJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePresetCommand}
   */
  createPreset(
    args: CreatePresetCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<CreatePresetCommandOutput>;
  createPreset(
    args: CreatePresetCommandInput,
    cb: (err: any, data?: CreatePresetCommandOutput) => void
  ): void;
  createPreset(
    args: CreatePresetCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: CreatePresetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateQueueCommand}
   */
  createQueue(
    args: CreateQueueCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<CreateQueueCommandOutput>;
  createQueue(
    args: CreateQueueCommandInput,
    cb: (err: any, data?: CreateQueueCommandOutput) => void
  ): void;
  createQueue(
    args: CreateQueueCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: CreateQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateResourceShareCommand}
   */
  createResourceShare(
    args: CreateResourceShareCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<CreateResourceShareCommandOutput>;
  createResourceShare(
    args: CreateResourceShareCommandInput,
    cb: (err: any, data?: CreateResourceShareCommandOutput) => void
  ): void;
  createResourceShare(
    args: CreateResourceShareCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: CreateResourceShareCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteJobTemplateCommand}
   */
  deleteJobTemplate(
    args: DeleteJobTemplateCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<DeleteJobTemplateCommandOutput>;
  deleteJobTemplate(
    args: DeleteJobTemplateCommandInput,
    cb: (err: any, data?: DeleteJobTemplateCommandOutput) => void
  ): void;
  deleteJobTemplate(
    args: DeleteJobTemplateCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: DeleteJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePresetCommand}
   */
  deletePreset(
    args: DeletePresetCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<DeletePresetCommandOutput>;
  deletePreset(
    args: DeletePresetCommandInput,
    cb: (err: any, data?: DeletePresetCommandOutput) => void
  ): void;
  deletePreset(
    args: DeletePresetCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: DeletePresetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteQueueCommand}
   */
  deleteQueue(
    args: DeleteQueueCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<DeleteQueueCommandOutput>;
  deleteQueue(
    args: DeleteQueueCommandInput,
    cb: (err: any, data?: DeleteQueueCommandOutput) => void
  ): void;
  deleteQueue(
    args: DeleteQueueCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: DeleteQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEndpointsCommand}
   */
  describeEndpoints(): Promise<DescribeEndpointsCommandOutput>;
  describeEndpoints(
    args: DescribeEndpointsCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<DescribeEndpointsCommandOutput>;
  describeEndpoints(
    args: DescribeEndpointsCommandInput,
    cb: (err: any, data?: DescribeEndpointsCommandOutput) => void
  ): void;
  describeEndpoints(
    args: DescribeEndpointsCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: DescribeEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCertificateCommand}
   */
  disassociateCertificate(
    args: DisassociateCertificateCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<DisassociateCertificateCommandOutput>;
  disassociateCertificate(
    args: DisassociateCertificateCommandInput,
    cb: (err: any, data?: DisassociateCertificateCommandOutput) => void
  ): void;
  disassociateCertificate(
    args: DisassociateCertificateCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: DisassociateCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobCommand}
   */
  getJob(
    args: GetJobCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<GetJobCommandOutput>;
  getJob(
    args: GetJobCommandInput,
    cb: (err: any, data?: GetJobCommandOutput) => void
  ): void;
  getJob(
    args: GetJobCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: GetJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobsQueryResultsCommand}
   */
  getJobsQueryResults(
    args: GetJobsQueryResultsCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<GetJobsQueryResultsCommandOutput>;
  getJobsQueryResults(
    args: GetJobsQueryResultsCommandInput,
    cb: (err: any, data?: GetJobsQueryResultsCommandOutput) => void
  ): void;
  getJobsQueryResults(
    args: GetJobsQueryResultsCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: GetJobsQueryResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetJobTemplateCommand}
   */
  getJobTemplate(
    args: GetJobTemplateCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<GetJobTemplateCommandOutput>;
  getJobTemplate(
    args: GetJobTemplateCommandInput,
    cb: (err: any, data?: GetJobTemplateCommandOutput) => void
  ): void;
  getJobTemplate(
    args: GetJobTemplateCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: GetJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPresetCommand}
   */
  getPreset(
    args: GetPresetCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<GetPresetCommandOutput>;
  getPreset(
    args: GetPresetCommandInput,
    cb: (err: any, data?: GetPresetCommandOutput) => void
  ): void;
  getPreset(
    args: GetPresetCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: GetPresetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQueueCommand}
   */
  getQueue(
    args: GetQueueCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<GetQueueCommandOutput>;
  getQueue(
    args: GetQueueCommandInput,
    cb: (err: any, data?: GetQueueCommandOutput) => void
  ): void;
  getQueue(
    args: GetQueueCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: GetQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsCommand}
   */
  listJobs(): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;
  listJobs(
    args: ListJobsCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobTemplatesCommand}
   */
  listJobTemplates(): Promise<ListJobTemplatesCommandOutput>;
  listJobTemplates(
    args: ListJobTemplatesCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<ListJobTemplatesCommandOutput>;
  listJobTemplates(
    args: ListJobTemplatesCommandInput,
    cb: (err: any, data?: ListJobTemplatesCommandOutput) => void
  ): void;
  listJobTemplates(
    args: ListJobTemplatesCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: ListJobTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPresetsCommand}
   */
  listPresets(): Promise<ListPresetsCommandOutput>;
  listPresets(
    args: ListPresetsCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<ListPresetsCommandOutput>;
  listPresets(
    args: ListPresetsCommandInput,
    cb: (err: any, data?: ListPresetsCommandOutput) => void
  ): void;
  listPresets(
    args: ListPresetsCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: ListPresetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListQueuesCommand}
   */
  listQueues(): Promise<ListQueuesCommandOutput>;
  listQueues(
    args: ListQueuesCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<ListQueuesCommandOutput>;
  listQueues(
    args: ListQueuesCommandInput,
    cb: (err: any, data?: ListQueuesCommandOutput) => void
  ): void;
  listQueues(
    args: ListQueuesCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: ListQueuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVersionsCommand}
   */
  listVersions(): Promise<ListVersionsCommandOutput>;
  listVersions(
    args: ListVersionsCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<ListVersionsCommandOutput>;
  listVersions(
    args: ListVersionsCommandInput,
    cb: (err: any, data?: ListVersionsCommandOutput) => void
  ): void;
  listVersions(
    args: ListVersionsCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: ListVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ProbeCommand}
   */
  probe(): Promise<ProbeCommandOutput>;
  probe(
    args: ProbeCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<ProbeCommandOutput>;
  probe(
    args: ProbeCommandInput,
    cb: (err: any, data?: ProbeCommandOutput) => void
  ): void;
  probe(
    args: ProbeCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: ProbeCommandOutput) => void
  ): void;

  /**
   * @see {@link PutPolicyCommand}
   */
  putPolicy(
    args: PutPolicyCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<PutPolicyCommandOutput>;
  putPolicy(
    args: PutPolicyCommandInput,
    cb: (err: any, data?: PutPolicyCommandOutput) => void
  ): void;
  putPolicy(
    args: PutPolicyCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: PutPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchJobsCommand}
   */
  searchJobs(): Promise<SearchJobsCommandOutput>;
  searchJobs(
    args: SearchJobsCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<SearchJobsCommandOutput>;
  searchJobs(
    args: SearchJobsCommandInput,
    cb: (err: any, data?: SearchJobsCommandOutput) => void
  ): void;
  searchJobs(
    args: SearchJobsCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: SearchJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartJobsQueryCommand}
   */
  startJobsQuery(): Promise<StartJobsQueryCommandOutput>;
  startJobsQuery(
    args: StartJobsQueryCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<StartJobsQueryCommandOutput>;
  startJobsQuery(
    args: StartJobsQueryCommandInput,
    cb: (err: any, data?: StartJobsQueryCommandOutput) => void
  ): void;
  startJobsQuery(
    args: StartJobsQueryCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: StartJobsQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateJobTemplateCommand}
   */
  updateJobTemplate(
    args: UpdateJobTemplateCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<UpdateJobTemplateCommandOutput>;
  updateJobTemplate(
    args: UpdateJobTemplateCommandInput,
    cb: (err: any, data?: UpdateJobTemplateCommandOutput) => void
  ): void;
  updateJobTemplate(
    args: UpdateJobTemplateCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: UpdateJobTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePresetCommand}
   */
  updatePreset(
    args: UpdatePresetCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<UpdatePresetCommandOutput>;
  updatePreset(
    args: UpdatePresetCommandInput,
    cb: (err: any, data?: UpdatePresetCommandOutput) => void
  ): void;
  updatePreset(
    args: UpdatePresetCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: UpdatePresetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateQueueCommand}
   */
  updateQueue(
    args: UpdateQueueCommandInput,
    options?: MediaConvertRequestOptions
  ): Promise<UpdateQueueCommandOutput>;
  updateQueue(
    args: UpdateQueueCommandInput,
    cb: (err: any, data?: UpdateQueueCommandOutput) => void
  ): void;
  updateQueue(
    args: UpdateQueueCommandInput,
    options: MediaConvertRequestOptions,
    cb: (err: any, data?: UpdateQueueCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEndpointsCommandOutput}.
   */
  paginateDescribeEndpoints(
    args?: DescribeEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEndpointsCommandOutput, NonNullable<DescribeEndpointsCommandOutput["Endpoints"]>[number]>;

  /**
   * @see {@link ListJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobsCommandOutput}.
   */
  paginateListJobs(
    args?: ListJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["Jobs"]>[number]>;

  /**
   * @see {@link ListJobTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobTemplatesCommandOutput}.
   */
  paginateListJobTemplates(
    args?: ListJobTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobTemplatesCommandOutput, NonNullable<ListJobTemplatesCommandOutput["JobTemplates"]>[number]>;

  /**
   * @see {@link ListPresetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPresetsCommandOutput}.
   */
  paginateListPresets(
    args?: ListPresetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPresetsCommandOutput, NonNullable<ListPresetsCommandOutput["Presets"]>[number]>;

  /**
   * @see {@link ListQueuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListQueuesCommandOutput}.
   */
  paginateListQueues(
    args?: ListQueuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListQueuesCommandOutput, NonNullable<ListQueuesCommandOutput["Queues"]>[number]>;

  /**
   * @see {@link ListVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListVersionsCommandOutput}.
   */
  paginateListVersions(
    args?: ListVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListVersionsCommandOutput, NonNullable<ListVersionsCommandOutput["Versions"]>[number]>;

  /**
   * @see {@link SearchJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchJobsCommandOutput}.
   */
  paginateSearchJobs(
    args?: SearchJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchJobsCommandOutput, NonNullable<SearchJobsCommandOutput["Jobs"]>[number]>;
}

/**
 * AWS Elemental MediaConvert
 * @public
 */
export class MediaConvert extends MediaConvertClient implements MediaConvert {}
createAggregatedClient(commands, MediaConvert, { paginators });
