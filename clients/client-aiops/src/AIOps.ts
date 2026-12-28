// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { AIOpsClient } from "./AIOpsClient";
import {
  type CreateInvestigationGroupCommandInput,
  type CreateInvestigationGroupCommandOutput,
  CreateInvestigationGroupCommand,
} from "./commands/CreateInvestigationGroupCommand";
import {
  type DeleteInvestigationGroupCommandInput,
  type DeleteInvestigationGroupCommandOutput,
  DeleteInvestigationGroupCommand,
} from "./commands/DeleteInvestigationGroupCommand";
import {
  type DeleteInvestigationGroupPolicyCommandInput,
  type DeleteInvestigationGroupPolicyCommandOutput,
  DeleteInvestigationGroupPolicyCommand,
} from "./commands/DeleteInvestigationGroupPolicyCommand";
import {
  type GetInvestigationGroupCommandInput,
  type GetInvestigationGroupCommandOutput,
  GetInvestigationGroupCommand,
} from "./commands/GetInvestigationGroupCommand";
import {
  type GetInvestigationGroupPolicyCommandInput,
  type GetInvestigationGroupPolicyCommandOutput,
  GetInvestigationGroupPolicyCommand,
} from "./commands/GetInvestigationGroupPolicyCommand";
import {
  type ListInvestigationGroupsCommandInput,
  type ListInvestigationGroupsCommandOutput,
  ListInvestigationGroupsCommand,
} from "./commands/ListInvestigationGroupsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutInvestigationGroupPolicyCommandInput,
  type PutInvestigationGroupPolicyCommandOutput,
  PutInvestigationGroupPolicyCommand,
} from "./commands/PutInvestigationGroupPolicyCommand";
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
  type UpdateInvestigationGroupCommandInput,
  type UpdateInvestigationGroupCommandOutput,
  UpdateInvestigationGroupCommand,
} from "./commands/UpdateInvestigationGroupCommand";
import { paginateListInvestigationGroups } from "./pagination/ListInvestigationGroupsPaginator";

const commands = {
  CreateInvestigationGroupCommand,
  DeleteInvestigationGroupCommand,
  DeleteInvestigationGroupPolicyCommand,
  GetInvestigationGroupCommand,
  GetInvestigationGroupPolicyCommand,
  ListInvestigationGroupsCommand,
  ListTagsForResourceCommand,
  PutInvestigationGroupPolicyCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateInvestigationGroupCommand,
};
const paginators = {
  paginateListInvestigationGroups,
};

/**
 * @public
 */
export interface AIOpsRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AIOps {
  /**
   * @see {@link CreateInvestigationGroupCommand}
   */
  createInvestigationGroup(
    args: CreateInvestigationGroupCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<CreateInvestigationGroupCommandOutput>;
  createInvestigationGroup(
    args: CreateInvestigationGroupCommandInput,
    cb: (err: any, data?: CreateInvestigationGroupCommandOutput) => void
  ): void;
  createInvestigationGroup(
    args: CreateInvestigationGroupCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: CreateInvestigationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInvestigationGroupCommand}
   */
  deleteInvestigationGroup(
    args: DeleteInvestigationGroupCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<DeleteInvestigationGroupCommandOutput>;
  deleteInvestigationGroup(
    args: DeleteInvestigationGroupCommandInput,
    cb: (err: any, data?: DeleteInvestigationGroupCommandOutput) => void
  ): void;
  deleteInvestigationGroup(
    args: DeleteInvestigationGroupCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: DeleteInvestigationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInvestigationGroupPolicyCommand}
   */
  deleteInvestigationGroupPolicy(
    args: DeleteInvestigationGroupPolicyCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<DeleteInvestigationGroupPolicyCommandOutput>;
  deleteInvestigationGroupPolicy(
    args: DeleteInvestigationGroupPolicyCommandInput,
    cb: (err: any, data?: DeleteInvestigationGroupPolicyCommandOutput) => void
  ): void;
  deleteInvestigationGroupPolicy(
    args: DeleteInvestigationGroupPolicyCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: DeleteInvestigationGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvestigationGroupCommand}
   */
  getInvestigationGroup(
    args: GetInvestigationGroupCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<GetInvestigationGroupCommandOutput>;
  getInvestigationGroup(
    args: GetInvestigationGroupCommandInput,
    cb: (err: any, data?: GetInvestigationGroupCommandOutput) => void
  ): void;
  getInvestigationGroup(
    args: GetInvestigationGroupCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: GetInvestigationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInvestigationGroupPolicyCommand}
   */
  getInvestigationGroupPolicy(
    args: GetInvestigationGroupPolicyCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<GetInvestigationGroupPolicyCommandOutput>;
  getInvestigationGroupPolicy(
    args: GetInvestigationGroupPolicyCommandInput,
    cb: (err: any, data?: GetInvestigationGroupPolicyCommandOutput) => void
  ): void;
  getInvestigationGroupPolicy(
    args: GetInvestigationGroupPolicyCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: GetInvestigationGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvestigationGroupsCommand}
   */
  listInvestigationGroups(): Promise<ListInvestigationGroupsCommandOutput>;
  listInvestigationGroups(
    args: ListInvestigationGroupsCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<ListInvestigationGroupsCommandOutput>;
  listInvestigationGroups(
    args: ListInvestigationGroupsCommandInput,
    cb: (err: any, data?: ListInvestigationGroupsCommandOutput) => void
  ): void;
  listInvestigationGroups(
    args: ListInvestigationGroupsCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: ListInvestigationGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutInvestigationGroupPolicyCommand}
   */
  putInvestigationGroupPolicy(
    args: PutInvestigationGroupPolicyCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<PutInvestigationGroupPolicyCommandOutput>;
  putInvestigationGroupPolicy(
    args: PutInvestigationGroupPolicyCommandInput,
    cb: (err: any, data?: PutInvestigationGroupPolicyCommandOutput) => void
  ): void;
  putInvestigationGroupPolicy(
    args: PutInvestigationGroupPolicyCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: PutInvestigationGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInvestigationGroupCommand}
   */
  updateInvestigationGroup(
    args: UpdateInvestigationGroupCommandInput,
    options?: AIOpsRequestOptions
  ): Promise<UpdateInvestigationGroupCommandOutput>;
  updateInvestigationGroup(
    args: UpdateInvestigationGroupCommandInput,
    cb: (err: any, data?: UpdateInvestigationGroupCommandOutput) => void
  ): void;
  updateInvestigationGroup(
    args: UpdateInvestigationGroupCommandInput,
    options: AIOpsRequestOptions,
    cb: (err: any, data?: UpdateInvestigationGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInvestigationGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInvestigationGroupsCommandOutput}.
   */
  paginateListInvestigationGroups(
    args?: ListInvestigationGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInvestigationGroupsCommandOutput, NonNullable<ListInvestigationGroupsCommandOutput["investigationGroups"]>[number]>;
}

/**
 * The CloudWatch investigations feature is a generative AI-powered assistant that can help you respond to incidents in your system. It
 * uses generative AI to scan your system's telemetry and quickly surface suggestions that might be related to your issue. These
 * suggestions include metrics, logs, deployment events, and root-cause hypotheses.
 *
 * You can use API actions to create, manage, and delete investigation groups and investigation group policies. To start and manage
 * investigations, you must use the CloudWatch console.
 *
 * @public
 */
export class AIOps extends AIOpsClient implements AIOps {}
createAggregatedClient(commands, AIOps, { paginators });
