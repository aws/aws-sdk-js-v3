// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type CreateCellCommandInput,
  type CreateCellCommandOutput,
  CreateCellCommand,
} from "./commands/CreateCellCommand";
import {
  type CreateCrossAccountAuthorizationCommandInput,
  type CreateCrossAccountAuthorizationCommandOutput,
  CreateCrossAccountAuthorizationCommand,
} from "./commands/CreateCrossAccountAuthorizationCommand";
import {
  type CreateReadinessCheckCommandInput,
  type CreateReadinessCheckCommandOutput,
  CreateReadinessCheckCommand,
} from "./commands/CreateReadinessCheckCommand";
import {
  type CreateRecoveryGroupCommandInput,
  type CreateRecoveryGroupCommandOutput,
  CreateRecoveryGroupCommand,
} from "./commands/CreateRecoveryGroupCommand";
import {
  type CreateResourceSetCommandInput,
  type CreateResourceSetCommandOutput,
  CreateResourceSetCommand,
} from "./commands/CreateResourceSetCommand";
import {
  type DeleteCellCommandInput,
  type DeleteCellCommandOutput,
  DeleteCellCommand,
} from "./commands/DeleteCellCommand";
import {
  type DeleteCrossAccountAuthorizationCommandInput,
  type DeleteCrossAccountAuthorizationCommandOutput,
  DeleteCrossAccountAuthorizationCommand,
} from "./commands/DeleteCrossAccountAuthorizationCommand";
import {
  type DeleteReadinessCheckCommandInput,
  type DeleteReadinessCheckCommandOutput,
  DeleteReadinessCheckCommand,
} from "./commands/DeleteReadinessCheckCommand";
import {
  type DeleteRecoveryGroupCommandInput,
  type DeleteRecoveryGroupCommandOutput,
  DeleteRecoveryGroupCommand,
} from "./commands/DeleteRecoveryGroupCommand";
import {
  type DeleteResourceSetCommandInput,
  type DeleteResourceSetCommandOutput,
  DeleteResourceSetCommand,
} from "./commands/DeleteResourceSetCommand";
import {
  type GetArchitectureRecommendationsCommandInput,
  type GetArchitectureRecommendationsCommandOutput,
  GetArchitectureRecommendationsCommand,
} from "./commands/GetArchitectureRecommendationsCommand";
import { type GetCellCommandInput, type GetCellCommandOutput, GetCellCommand } from "./commands/GetCellCommand";
import {
  type GetCellReadinessSummaryCommandInput,
  type GetCellReadinessSummaryCommandOutput,
  GetCellReadinessSummaryCommand,
} from "./commands/GetCellReadinessSummaryCommand";
import {
  type GetReadinessCheckCommandInput,
  type GetReadinessCheckCommandOutput,
  GetReadinessCheckCommand,
} from "./commands/GetReadinessCheckCommand";
import {
  type GetReadinessCheckResourceStatusCommandInput,
  type GetReadinessCheckResourceStatusCommandOutput,
  GetReadinessCheckResourceStatusCommand,
} from "./commands/GetReadinessCheckResourceStatusCommand";
import {
  type GetReadinessCheckStatusCommandInput,
  type GetReadinessCheckStatusCommandOutput,
  GetReadinessCheckStatusCommand,
} from "./commands/GetReadinessCheckStatusCommand";
import {
  type GetRecoveryGroupCommandInput,
  type GetRecoveryGroupCommandOutput,
  GetRecoveryGroupCommand,
} from "./commands/GetRecoveryGroupCommand";
import {
  type GetRecoveryGroupReadinessSummaryCommandInput,
  type GetRecoveryGroupReadinessSummaryCommandOutput,
  GetRecoveryGroupReadinessSummaryCommand,
} from "./commands/GetRecoveryGroupReadinessSummaryCommand";
import {
  type GetResourceSetCommandInput,
  type GetResourceSetCommandOutput,
  GetResourceSetCommand,
} from "./commands/GetResourceSetCommand";
import { type ListCellsCommandInput, type ListCellsCommandOutput, ListCellsCommand } from "./commands/ListCellsCommand";
import {
  type ListCrossAccountAuthorizationsCommandInput,
  type ListCrossAccountAuthorizationsCommandOutput,
  ListCrossAccountAuthorizationsCommand,
} from "./commands/ListCrossAccountAuthorizationsCommand";
import {
  type ListReadinessChecksCommandInput,
  type ListReadinessChecksCommandOutput,
  ListReadinessChecksCommand,
} from "./commands/ListReadinessChecksCommand";
import {
  type ListRecoveryGroupsCommandInput,
  type ListRecoveryGroupsCommandOutput,
  ListRecoveryGroupsCommand,
} from "./commands/ListRecoveryGroupsCommand";
import {
  type ListResourceSetsCommandInput,
  type ListResourceSetsCommandOutput,
  ListResourceSetsCommand,
} from "./commands/ListResourceSetsCommand";
import { type ListRulesCommandInput, type ListRulesCommandOutput, ListRulesCommand } from "./commands/ListRulesCommand";
import {
  type ListTagsForResourcesCommandInput,
  type ListTagsForResourcesCommandOutput,
  ListTagsForResourcesCommand,
} from "./commands/ListTagsForResourcesCommand";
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
  type UpdateCellCommandInput,
  type UpdateCellCommandOutput,
  UpdateCellCommand,
} from "./commands/UpdateCellCommand";
import {
  type UpdateReadinessCheckCommandInput,
  type UpdateReadinessCheckCommandOutput,
  UpdateReadinessCheckCommand,
} from "./commands/UpdateReadinessCheckCommand";
import {
  type UpdateRecoveryGroupCommandInput,
  type UpdateRecoveryGroupCommandOutput,
  UpdateRecoveryGroupCommand,
} from "./commands/UpdateRecoveryGroupCommand";
import {
  type UpdateResourceSetCommandInput,
  type UpdateResourceSetCommandOutput,
  UpdateResourceSetCommand,
} from "./commands/UpdateResourceSetCommand";
import { paginateGetCellReadinessSummary } from "./pagination/GetCellReadinessSummaryPaginator";
import { paginateGetReadinessCheckResourceStatus } from "./pagination/GetReadinessCheckResourceStatusPaginator";
import { paginateGetReadinessCheckStatus } from "./pagination/GetReadinessCheckStatusPaginator";
import { paginateGetRecoveryGroupReadinessSummary } from "./pagination/GetRecoveryGroupReadinessSummaryPaginator";
import { paginateListCells } from "./pagination/ListCellsPaginator";
import { paginateListCrossAccountAuthorizations } from "./pagination/ListCrossAccountAuthorizationsPaginator";
import { paginateListReadinessChecks } from "./pagination/ListReadinessChecksPaginator";
import { paginateListRecoveryGroups } from "./pagination/ListRecoveryGroupsPaginator";
import { paginateListResourceSets } from "./pagination/ListResourceSetsPaginator";
import { paginateListRules } from "./pagination/ListRulesPaginator";
import { Route53RecoveryReadinessClient } from "./Route53RecoveryReadinessClient";

const commands = {
  CreateCellCommand,
  CreateCrossAccountAuthorizationCommand,
  CreateReadinessCheckCommand,
  CreateRecoveryGroupCommand,
  CreateResourceSetCommand,
  DeleteCellCommand,
  DeleteCrossAccountAuthorizationCommand,
  DeleteReadinessCheckCommand,
  DeleteRecoveryGroupCommand,
  DeleteResourceSetCommand,
  GetArchitectureRecommendationsCommand,
  GetCellCommand,
  GetCellReadinessSummaryCommand,
  GetReadinessCheckCommand,
  GetReadinessCheckResourceStatusCommand,
  GetReadinessCheckStatusCommand,
  GetRecoveryGroupCommand,
  GetRecoveryGroupReadinessSummaryCommand,
  GetResourceSetCommand,
  ListCellsCommand,
  ListCrossAccountAuthorizationsCommand,
  ListReadinessChecksCommand,
  ListRecoveryGroupsCommand,
  ListResourceSetsCommand,
  ListRulesCommand,
  ListTagsForResourcesCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateCellCommand,
  UpdateReadinessCheckCommand,
  UpdateRecoveryGroupCommand,
  UpdateResourceSetCommand,
};
const paginators = {
  paginateGetCellReadinessSummary,
  paginateGetReadinessCheckResourceStatus,
  paginateGetReadinessCheckStatus,
  paginateGetRecoveryGroupReadinessSummary,
  paginateListCells,
  paginateListCrossAccountAuthorizations,
  paginateListReadinessChecks,
  paginateListRecoveryGroups,
  paginateListResourceSets,
  paginateListRules,
};

/**
 * @public
 */
export interface Route53RecoveryReadinessRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Route53RecoveryReadiness {
  /**
   * @see {@link CreateCellCommand}
   */
  createCell(
    args: CreateCellCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<CreateCellCommandOutput>;
  createCell(
    args: CreateCellCommandInput,
    cb: (err: any, data?: CreateCellCommandOutput) => void
  ): void;
  createCell(
    args: CreateCellCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: CreateCellCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCrossAccountAuthorizationCommand}
   */
  createCrossAccountAuthorization(
    args: CreateCrossAccountAuthorizationCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<CreateCrossAccountAuthorizationCommandOutput>;
  createCrossAccountAuthorization(
    args: CreateCrossAccountAuthorizationCommandInput,
    cb: (err: any, data?: CreateCrossAccountAuthorizationCommandOutput) => void
  ): void;
  createCrossAccountAuthorization(
    args: CreateCrossAccountAuthorizationCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: CreateCrossAccountAuthorizationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateReadinessCheckCommand}
   */
  createReadinessCheck(
    args: CreateReadinessCheckCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<CreateReadinessCheckCommandOutput>;
  createReadinessCheck(
    args: CreateReadinessCheckCommandInput,
    cb: (err: any, data?: CreateReadinessCheckCommandOutput) => void
  ): void;
  createReadinessCheck(
    args: CreateReadinessCheckCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: CreateReadinessCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRecoveryGroupCommand}
   */
  createRecoveryGroup(
    args: CreateRecoveryGroupCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<CreateRecoveryGroupCommandOutput>;
  createRecoveryGroup(
    args: CreateRecoveryGroupCommandInput,
    cb: (err: any, data?: CreateRecoveryGroupCommandOutput) => void
  ): void;
  createRecoveryGroup(
    args: CreateRecoveryGroupCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: CreateRecoveryGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateResourceSetCommand}
   */
  createResourceSet(
    args: CreateResourceSetCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<CreateResourceSetCommandOutput>;
  createResourceSet(
    args: CreateResourceSetCommandInput,
    cb: (err: any, data?: CreateResourceSetCommandOutput) => void
  ): void;
  createResourceSet(
    args: CreateResourceSetCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: CreateResourceSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCellCommand}
   */
  deleteCell(
    args: DeleteCellCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<DeleteCellCommandOutput>;
  deleteCell(
    args: DeleteCellCommandInput,
    cb: (err: any, data?: DeleteCellCommandOutput) => void
  ): void;
  deleteCell(
    args: DeleteCellCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: DeleteCellCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCrossAccountAuthorizationCommand}
   */
  deleteCrossAccountAuthorization(
    args: DeleteCrossAccountAuthorizationCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<DeleteCrossAccountAuthorizationCommandOutput>;
  deleteCrossAccountAuthorization(
    args: DeleteCrossAccountAuthorizationCommandInput,
    cb: (err: any, data?: DeleteCrossAccountAuthorizationCommandOutput) => void
  ): void;
  deleteCrossAccountAuthorization(
    args: DeleteCrossAccountAuthorizationCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: DeleteCrossAccountAuthorizationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteReadinessCheckCommand}
   */
  deleteReadinessCheck(
    args: DeleteReadinessCheckCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<DeleteReadinessCheckCommandOutput>;
  deleteReadinessCheck(
    args: DeleteReadinessCheckCommandInput,
    cb: (err: any, data?: DeleteReadinessCheckCommandOutput) => void
  ): void;
  deleteReadinessCheck(
    args: DeleteReadinessCheckCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: DeleteReadinessCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRecoveryGroupCommand}
   */
  deleteRecoveryGroup(
    args: DeleteRecoveryGroupCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<DeleteRecoveryGroupCommandOutput>;
  deleteRecoveryGroup(
    args: DeleteRecoveryGroupCommandInput,
    cb: (err: any, data?: DeleteRecoveryGroupCommandOutput) => void
  ): void;
  deleteRecoveryGroup(
    args: DeleteRecoveryGroupCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: DeleteRecoveryGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourceSetCommand}
   */
  deleteResourceSet(
    args: DeleteResourceSetCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<DeleteResourceSetCommandOutput>;
  deleteResourceSet(
    args: DeleteResourceSetCommandInput,
    cb: (err: any, data?: DeleteResourceSetCommandOutput) => void
  ): void;
  deleteResourceSet(
    args: DeleteResourceSetCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: DeleteResourceSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetArchitectureRecommendationsCommand}
   */
  getArchitectureRecommendations(
    args: GetArchitectureRecommendationsCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetArchitectureRecommendationsCommandOutput>;
  getArchitectureRecommendations(
    args: GetArchitectureRecommendationsCommandInput,
    cb: (err: any, data?: GetArchitectureRecommendationsCommandOutput) => void
  ): void;
  getArchitectureRecommendations(
    args: GetArchitectureRecommendationsCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetArchitectureRecommendationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCellCommand}
   */
  getCell(
    args: GetCellCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetCellCommandOutput>;
  getCell(
    args: GetCellCommandInput,
    cb: (err: any, data?: GetCellCommandOutput) => void
  ): void;
  getCell(
    args: GetCellCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetCellCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCellReadinessSummaryCommand}
   */
  getCellReadinessSummary(
    args: GetCellReadinessSummaryCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetCellReadinessSummaryCommandOutput>;
  getCellReadinessSummary(
    args: GetCellReadinessSummaryCommandInput,
    cb: (err: any, data?: GetCellReadinessSummaryCommandOutput) => void
  ): void;
  getCellReadinessSummary(
    args: GetCellReadinessSummaryCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetCellReadinessSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReadinessCheckCommand}
   */
  getReadinessCheck(
    args: GetReadinessCheckCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetReadinessCheckCommandOutput>;
  getReadinessCheck(
    args: GetReadinessCheckCommandInput,
    cb: (err: any, data?: GetReadinessCheckCommandOutput) => void
  ): void;
  getReadinessCheck(
    args: GetReadinessCheckCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetReadinessCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReadinessCheckResourceStatusCommand}
   */
  getReadinessCheckResourceStatus(
    args: GetReadinessCheckResourceStatusCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetReadinessCheckResourceStatusCommandOutput>;
  getReadinessCheckResourceStatus(
    args: GetReadinessCheckResourceStatusCommandInput,
    cb: (err: any, data?: GetReadinessCheckResourceStatusCommandOutput) => void
  ): void;
  getReadinessCheckResourceStatus(
    args: GetReadinessCheckResourceStatusCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetReadinessCheckResourceStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReadinessCheckStatusCommand}
   */
  getReadinessCheckStatus(
    args: GetReadinessCheckStatusCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetReadinessCheckStatusCommandOutput>;
  getReadinessCheckStatus(
    args: GetReadinessCheckStatusCommandInput,
    cb: (err: any, data?: GetReadinessCheckStatusCommandOutput) => void
  ): void;
  getReadinessCheckStatus(
    args: GetReadinessCheckStatusCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetReadinessCheckStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRecoveryGroupCommand}
   */
  getRecoveryGroup(
    args: GetRecoveryGroupCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetRecoveryGroupCommandOutput>;
  getRecoveryGroup(
    args: GetRecoveryGroupCommandInput,
    cb: (err: any, data?: GetRecoveryGroupCommandOutput) => void
  ): void;
  getRecoveryGroup(
    args: GetRecoveryGroupCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetRecoveryGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRecoveryGroupReadinessSummaryCommand}
   */
  getRecoveryGroupReadinessSummary(
    args: GetRecoveryGroupReadinessSummaryCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetRecoveryGroupReadinessSummaryCommandOutput>;
  getRecoveryGroupReadinessSummary(
    args: GetRecoveryGroupReadinessSummaryCommandInput,
    cb: (err: any, data?: GetRecoveryGroupReadinessSummaryCommandOutput) => void
  ): void;
  getRecoveryGroupReadinessSummary(
    args: GetRecoveryGroupReadinessSummaryCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetRecoveryGroupReadinessSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourceSetCommand}
   */
  getResourceSet(
    args: GetResourceSetCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<GetResourceSetCommandOutput>;
  getResourceSet(
    args: GetResourceSetCommandInput,
    cb: (err: any, data?: GetResourceSetCommandOutput) => void
  ): void;
  getResourceSet(
    args: GetResourceSetCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: GetResourceSetCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCellsCommand}
   */
  listCells(): Promise<ListCellsCommandOutput>;
  listCells(
    args: ListCellsCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<ListCellsCommandOutput>;
  listCells(
    args: ListCellsCommandInput,
    cb: (err: any, data?: ListCellsCommandOutput) => void
  ): void;
  listCells(
    args: ListCellsCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: ListCellsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCrossAccountAuthorizationsCommand}
   */
  listCrossAccountAuthorizations(): Promise<ListCrossAccountAuthorizationsCommandOutput>;
  listCrossAccountAuthorizations(
    args: ListCrossAccountAuthorizationsCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<ListCrossAccountAuthorizationsCommandOutput>;
  listCrossAccountAuthorizations(
    args: ListCrossAccountAuthorizationsCommandInput,
    cb: (err: any, data?: ListCrossAccountAuthorizationsCommandOutput) => void
  ): void;
  listCrossAccountAuthorizations(
    args: ListCrossAccountAuthorizationsCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: ListCrossAccountAuthorizationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReadinessChecksCommand}
   */
  listReadinessChecks(): Promise<ListReadinessChecksCommandOutput>;
  listReadinessChecks(
    args: ListReadinessChecksCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<ListReadinessChecksCommandOutput>;
  listReadinessChecks(
    args: ListReadinessChecksCommandInput,
    cb: (err: any, data?: ListReadinessChecksCommandOutput) => void
  ): void;
  listReadinessChecks(
    args: ListReadinessChecksCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: ListReadinessChecksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecoveryGroupsCommand}
   */
  listRecoveryGroups(): Promise<ListRecoveryGroupsCommandOutput>;
  listRecoveryGroups(
    args: ListRecoveryGroupsCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<ListRecoveryGroupsCommandOutput>;
  listRecoveryGroups(
    args: ListRecoveryGroupsCommandInput,
    cb: (err: any, data?: ListRecoveryGroupsCommandOutput) => void
  ): void;
  listRecoveryGroups(
    args: ListRecoveryGroupsCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: ListRecoveryGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceSetsCommand}
   */
  listResourceSets(): Promise<ListResourceSetsCommandOutput>;
  listResourceSets(
    args: ListResourceSetsCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<ListResourceSetsCommandOutput>;
  listResourceSets(
    args: ListResourceSetsCommandInput,
    cb: (err: any, data?: ListResourceSetsCommandOutput) => void
  ): void;
  listResourceSets(
    args: ListResourceSetsCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: ListResourceSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRulesCommand}
   */
  listRules(): Promise<ListRulesCommandOutput>;
  listRules(
    args: ListRulesCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<ListRulesCommandOutput>;
  listRules(
    args: ListRulesCommandInput,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;
  listRules(
    args: ListRulesCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: ListRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourcesCommand}
   */
  listTagsForResources(
    args: ListTagsForResourcesCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<ListTagsForResourcesCommandOutput>;
  listTagsForResources(
    args: ListTagsForResourcesCommandInput,
    cb: (err: any, data?: ListTagsForResourcesCommandOutput) => void
  ): void;
  listTagsForResources(
    args: ListTagsForResourcesCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: ListTagsForResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCellCommand}
   */
  updateCell(
    args: UpdateCellCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<UpdateCellCommandOutput>;
  updateCell(
    args: UpdateCellCommandInput,
    cb: (err: any, data?: UpdateCellCommandOutput) => void
  ): void;
  updateCell(
    args: UpdateCellCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: UpdateCellCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateReadinessCheckCommand}
   */
  updateReadinessCheck(
    args: UpdateReadinessCheckCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<UpdateReadinessCheckCommandOutput>;
  updateReadinessCheck(
    args: UpdateReadinessCheckCommandInput,
    cb: (err: any, data?: UpdateReadinessCheckCommandOutput) => void
  ): void;
  updateReadinessCheck(
    args: UpdateReadinessCheckCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: UpdateReadinessCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRecoveryGroupCommand}
   */
  updateRecoveryGroup(
    args: UpdateRecoveryGroupCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<UpdateRecoveryGroupCommandOutput>;
  updateRecoveryGroup(
    args: UpdateRecoveryGroupCommandInput,
    cb: (err: any, data?: UpdateRecoveryGroupCommandOutput) => void
  ): void;
  updateRecoveryGroup(
    args: UpdateRecoveryGroupCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: UpdateRecoveryGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateResourceSetCommand}
   */
  updateResourceSet(
    args: UpdateResourceSetCommandInput,
    options?: Route53RecoveryReadinessRequestOptions
  ): Promise<UpdateResourceSetCommandOutput>;
  updateResourceSet(
    args: UpdateResourceSetCommandInput,
    cb: (err: any, data?: UpdateResourceSetCommandOutput) => void
  ): void;
  updateResourceSet(
    args: UpdateResourceSetCommandInput,
    options: Route53RecoveryReadinessRequestOptions,
    cb: (err: any, data?: UpdateResourceSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCellReadinessSummaryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCellReadinessSummaryCommandOutput}.
   */
  paginateGetCellReadinessSummary(
    args: GetCellReadinessSummaryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCellReadinessSummaryCommandOutput, NonNullable<GetCellReadinessSummaryCommandOutput["ReadinessChecks"]>[number]>;

  /**
   * @see {@link GetReadinessCheckResourceStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetReadinessCheckResourceStatusCommandOutput}.
   */
  paginateGetReadinessCheckResourceStatus(
    args: GetReadinessCheckResourceStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetReadinessCheckResourceStatusCommandOutput, NonNullable<GetReadinessCheckResourceStatusCommandOutput["Rules"]>[number]>;

  /**
   * @see {@link GetReadinessCheckStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetReadinessCheckStatusCommandOutput}.
   */
  paginateGetReadinessCheckStatus(
    args: GetReadinessCheckStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetReadinessCheckStatusCommandOutput, NonNullable<GetReadinessCheckStatusCommandOutput["Resources"]>[number]>;

  /**
   * @see {@link GetRecoveryGroupReadinessSummaryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetRecoveryGroupReadinessSummaryCommandOutput}.
   */
  paginateGetRecoveryGroupReadinessSummary(
    args: GetRecoveryGroupReadinessSummaryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetRecoveryGroupReadinessSummaryCommandOutput, NonNullable<GetRecoveryGroupReadinessSummaryCommandOutput["ReadinessChecks"]>[number]>;

  /**
   * @see {@link ListCellsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCellsCommandOutput}.
   */
  paginateListCells(
    args?: ListCellsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCellsCommandOutput, NonNullable<ListCellsCommandOutput["Cells"]>[number]>;

  /**
   * @see {@link ListCrossAccountAuthorizationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCrossAccountAuthorizationsCommandOutput}.
   */
  paginateListCrossAccountAuthorizations(
    args?: ListCrossAccountAuthorizationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCrossAccountAuthorizationsCommandOutput, NonNullable<ListCrossAccountAuthorizationsCommandOutput["CrossAccountAuthorizations"]>[number]>;

  /**
   * @see {@link ListReadinessChecksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReadinessChecksCommandOutput}.
   */
  paginateListReadinessChecks(
    args?: ListReadinessChecksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReadinessChecksCommandOutput, NonNullable<ListReadinessChecksCommandOutput["ReadinessChecks"]>[number]>;

  /**
   * @see {@link ListRecoveryGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecoveryGroupsCommandOutput}.
   */
  paginateListRecoveryGroups(
    args?: ListRecoveryGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRecoveryGroupsCommandOutput, NonNullable<ListRecoveryGroupsCommandOutput["RecoveryGroups"]>[number]>;

  /**
   * @see {@link ListResourceSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceSetsCommandOutput}.
   */
  paginateListResourceSets(
    args?: ListResourceSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceSetsCommandOutput, NonNullable<ListResourceSetsCommandOutput["ResourceSets"]>[number]>;

  /**
   * @see {@link ListRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRulesCommandOutput}.
   */
  paginateListRules(
    args?: ListRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["Rules"]>[number]>;
}

/**
 * Recovery readiness
 *
 * @public
 */
export class Route53RecoveryReadiness extends Route53RecoveryReadinessClient implements Route53RecoveryReadiness {}
createAggregatedClient(commands, Route53RecoveryReadiness, { paginators });
