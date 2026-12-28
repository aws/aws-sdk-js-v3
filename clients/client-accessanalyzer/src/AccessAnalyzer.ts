// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { AccessAnalyzerClient } from "./AccessAnalyzerClient";
import {
  type ApplyArchiveRuleCommandInput,
  type ApplyArchiveRuleCommandOutput,
  ApplyArchiveRuleCommand,
} from "./commands/ApplyArchiveRuleCommand";
import {
  type CancelPolicyGenerationCommandInput,
  type CancelPolicyGenerationCommandOutput,
  CancelPolicyGenerationCommand,
} from "./commands/CancelPolicyGenerationCommand";
import {
  type CheckAccessNotGrantedCommandInput,
  type CheckAccessNotGrantedCommandOutput,
  CheckAccessNotGrantedCommand,
} from "./commands/CheckAccessNotGrantedCommand";
import {
  type CheckNoNewAccessCommandInput,
  type CheckNoNewAccessCommandOutput,
  CheckNoNewAccessCommand,
} from "./commands/CheckNoNewAccessCommand";
import {
  type CheckNoPublicAccessCommandInput,
  type CheckNoPublicAccessCommandOutput,
  CheckNoPublicAccessCommand,
} from "./commands/CheckNoPublicAccessCommand";
import {
  type CreateAccessPreviewCommandInput,
  type CreateAccessPreviewCommandOutput,
  CreateAccessPreviewCommand,
} from "./commands/CreateAccessPreviewCommand";
import {
  type CreateAnalyzerCommandInput,
  type CreateAnalyzerCommandOutput,
  CreateAnalyzerCommand,
} from "./commands/CreateAnalyzerCommand";
import {
  type CreateArchiveRuleCommandInput,
  type CreateArchiveRuleCommandOutput,
  CreateArchiveRuleCommand,
} from "./commands/CreateArchiveRuleCommand";
import {
  type CreateServiceLinkedAnalyzerCommandInput,
  type CreateServiceLinkedAnalyzerCommandOutput,
  CreateServiceLinkedAnalyzerCommand,
} from "./commands/CreateServiceLinkedAnalyzerCommand";
import {
  type DeleteAnalyzerCommandInput,
  type DeleteAnalyzerCommandOutput,
  DeleteAnalyzerCommand,
} from "./commands/DeleteAnalyzerCommand";
import {
  type DeleteArchiveRuleCommandInput,
  type DeleteArchiveRuleCommandOutput,
  DeleteArchiveRuleCommand,
} from "./commands/DeleteArchiveRuleCommand";
import {
  type DeleteServiceLinkedAnalyzerCommandInput,
  type DeleteServiceLinkedAnalyzerCommandOutput,
  DeleteServiceLinkedAnalyzerCommand,
} from "./commands/DeleteServiceLinkedAnalyzerCommand";
import {
  type GenerateFindingRecommendationCommandInput,
  type GenerateFindingRecommendationCommandOutput,
  GenerateFindingRecommendationCommand,
} from "./commands/GenerateFindingRecommendationCommand";
import {
  type GetAccessPreviewCommandInput,
  type GetAccessPreviewCommandOutput,
  GetAccessPreviewCommand,
} from "./commands/GetAccessPreviewCommand";
import {
  type GetAnalyzedResourceCommandInput,
  type GetAnalyzedResourceCommandOutput,
  GetAnalyzedResourceCommand,
} from "./commands/GetAnalyzedResourceCommand";
import {
  type GetAnalyzerCommandInput,
  type GetAnalyzerCommandOutput,
  GetAnalyzerCommand,
} from "./commands/GetAnalyzerCommand";
import {
  type GetArchiveRuleCommandInput,
  type GetArchiveRuleCommandOutput,
  GetArchiveRuleCommand,
} from "./commands/GetArchiveRuleCommand";
import {
  type GetFindingCommandInput,
  type GetFindingCommandOutput,
  GetFindingCommand,
} from "./commands/GetFindingCommand";
import {
  type GetFindingRecommendationCommandInput,
  type GetFindingRecommendationCommandOutput,
  GetFindingRecommendationCommand,
} from "./commands/GetFindingRecommendationCommand";
import {
  type GetFindingsStatisticsCommandInput,
  type GetFindingsStatisticsCommandOutput,
  GetFindingsStatisticsCommand,
} from "./commands/GetFindingsStatisticsCommand";
import {
  type GetFindingV2CommandInput,
  type GetFindingV2CommandOutput,
  GetFindingV2Command,
} from "./commands/GetFindingV2Command";
import {
  type GetGeneratedPolicyCommandInput,
  type GetGeneratedPolicyCommandOutput,
  GetGeneratedPolicyCommand,
} from "./commands/GetGeneratedPolicyCommand";
import {
  type ListAccessPreviewFindingsCommandInput,
  type ListAccessPreviewFindingsCommandOutput,
  ListAccessPreviewFindingsCommand,
} from "./commands/ListAccessPreviewFindingsCommand";
import {
  type ListAccessPreviewsCommandInput,
  type ListAccessPreviewsCommandOutput,
  ListAccessPreviewsCommand,
} from "./commands/ListAccessPreviewsCommand";
import {
  type ListAnalyzedResourcesCommandInput,
  type ListAnalyzedResourcesCommandOutput,
  ListAnalyzedResourcesCommand,
} from "./commands/ListAnalyzedResourcesCommand";
import {
  type ListAnalyzersCommandInput,
  type ListAnalyzersCommandOutput,
  ListAnalyzersCommand,
} from "./commands/ListAnalyzersCommand";
import {
  type ListArchiveRulesCommandInput,
  type ListArchiveRulesCommandOutput,
  ListArchiveRulesCommand,
} from "./commands/ListArchiveRulesCommand";
import {
  type ListFindingsCommandInput,
  type ListFindingsCommandOutput,
  ListFindingsCommand,
} from "./commands/ListFindingsCommand";
import {
  type ListFindingsV2CommandInput,
  type ListFindingsV2CommandOutput,
  ListFindingsV2Command,
} from "./commands/ListFindingsV2Command";
import {
  type ListPolicyGenerationsCommandInput,
  type ListPolicyGenerationsCommandOutput,
  ListPolicyGenerationsCommand,
} from "./commands/ListPolicyGenerationsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type StartPolicyGenerationCommandInput,
  type StartPolicyGenerationCommandOutput,
  StartPolicyGenerationCommand,
} from "./commands/StartPolicyGenerationCommand";
import {
  type StartResourceScanCommandInput,
  type StartResourceScanCommandOutput,
  StartResourceScanCommand,
} from "./commands/StartResourceScanCommand";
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
  type UpdateAnalyzerCommandInput,
  type UpdateAnalyzerCommandOutput,
  UpdateAnalyzerCommand,
} from "./commands/UpdateAnalyzerCommand";
import {
  type UpdateArchiveRuleCommandInput,
  type UpdateArchiveRuleCommandOutput,
  UpdateArchiveRuleCommand,
} from "./commands/UpdateArchiveRuleCommand";
import {
  type UpdateFindingsCommandInput,
  type UpdateFindingsCommandOutput,
  UpdateFindingsCommand,
} from "./commands/UpdateFindingsCommand";
import {
  type ValidatePolicyCommandInput,
  type ValidatePolicyCommandOutput,
  ValidatePolicyCommand,
} from "./commands/ValidatePolicyCommand";
import { paginateGetFindingRecommendation } from "./pagination/GetFindingRecommendationPaginator";
import { paginateGetFindingV2 } from "./pagination/GetFindingV2Paginator";
import { paginateListAccessPreviewFindings } from "./pagination/ListAccessPreviewFindingsPaginator";
import { paginateListAccessPreviews } from "./pagination/ListAccessPreviewsPaginator";
import { paginateListAnalyzedResources } from "./pagination/ListAnalyzedResourcesPaginator";
import { paginateListAnalyzers } from "./pagination/ListAnalyzersPaginator";
import { paginateListArchiveRules } from "./pagination/ListArchiveRulesPaginator";
import { paginateListFindings } from "./pagination/ListFindingsPaginator";
import { paginateListFindingsV2 } from "./pagination/ListFindingsV2Paginator";
import { paginateListPolicyGenerations } from "./pagination/ListPolicyGenerationsPaginator";
import { paginateValidatePolicy } from "./pagination/ValidatePolicyPaginator";

const commands = {
  ApplyArchiveRuleCommand,
  CancelPolicyGenerationCommand,
  CheckAccessNotGrantedCommand,
  CheckNoNewAccessCommand,
  CheckNoPublicAccessCommand,
  CreateAccessPreviewCommand,
  CreateAnalyzerCommand,
  CreateArchiveRuleCommand,
  CreateServiceLinkedAnalyzerCommand,
  DeleteAnalyzerCommand,
  DeleteArchiveRuleCommand,
  DeleteServiceLinkedAnalyzerCommand,
  GenerateFindingRecommendationCommand,
  GetAccessPreviewCommand,
  GetAnalyzedResourceCommand,
  GetAnalyzerCommand,
  GetArchiveRuleCommand,
  GetFindingCommand,
  GetFindingRecommendationCommand,
  GetFindingsStatisticsCommand,
  GetFindingV2Command,
  GetGeneratedPolicyCommand,
  ListAccessPreviewFindingsCommand,
  ListAccessPreviewsCommand,
  ListAnalyzedResourcesCommand,
  ListAnalyzersCommand,
  ListArchiveRulesCommand,
  ListFindingsCommand,
  ListFindingsV2Command,
  ListPolicyGenerationsCommand,
  ListTagsForResourceCommand,
  StartPolicyGenerationCommand,
  StartResourceScanCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAnalyzerCommand,
  UpdateArchiveRuleCommand,
  UpdateFindingsCommand,
  ValidatePolicyCommand,
};
const paginators = {
  paginateGetFindingRecommendation,
  paginateGetFindingV2,
  paginateListAccessPreviewFindings,
  paginateListAccessPreviews,
  paginateListAnalyzedResources,
  paginateListAnalyzers,
  paginateListArchiveRules,
  paginateListFindings,
  paginateListFindingsV2,
  paginateListPolicyGenerations,
  paginateValidatePolicy,
};

/**
 * @public
 */
export interface AccessAnalyzerRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AccessAnalyzer {
  /**
   * @see {@link ApplyArchiveRuleCommand}
   */
  applyArchiveRule(
    args: ApplyArchiveRuleCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ApplyArchiveRuleCommandOutput>;
  applyArchiveRule(
    args: ApplyArchiveRuleCommandInput,
    cb: (err: any, data?: ApplyArchiveRuleCommandOutput) => void
  ): void;
  applyArchiveRule(
    args: ApplyArchiveRuleCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ApplyArchiveRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelPolicyGenerationCommand}
   */
  cancelPolicyGeneration(
    args: CancelPolicyGenerationCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CancelPolicyGenerationCommandOutput>;
  cancelPolicyGeneration(
    args: CancelPolicyGenerationCommandInput,
    cb: (err: any, data?: CancelPolicyGenerationCommandOutput) => void
  ): void;
  cancelPolicyGeneration(
    args: CancelPolicyGenerationCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CancelPolicyGenerationCommandOutput) => void
  ): void;

  /**
   * @see {@link CheckAccessNotGrantedCommand}
   */
  checkAccessNotGranted(
    args: CheckAccessNotGrantedCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CheckAccessNotGrantedCommandOutput>;
  checkAccessNotGranted(
    args: CheckAccessNotGrantedCommandInput,
    cb: (err: any, data?: CheckAccessNotGrantedCommandOutput) => void
  ): void;
  checkAccessNotGranted(
    args: CheckAccessNotGrantedCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CheckAccessNotGrantedCommandOutput) => void
  ): void;

  /**
   * @see {@link CheckNoNewAccessCommand}
   */
  checkNoNewAccess(
    args: CheckNoNewAccessCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CheckNoNewAccessCommandOutput>;
  checkNoNewAccess(
    args: CheckNoNewAccessCommandInput,
    cb: (err: any, data?: CheckNoNewAccessCommandOutput) => void
  ): void;
  checkNoNewAccess(
    args: CheckNoNewAccessCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CheckNoNewAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link CheckNoPublicAccessCommand}
   */
  checkNoPublicAccess(
    args: CheckNoPublicAccessCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CheckNoPublicAccessCommandOutput>;
  checkNoPublicAccess(
    args: CheckNoPublicAccessCommandInput,
    cb: (err: any, data?: CheckNoPublicAccessCommandOutput) => void
  ): void;
  checkNoPublicAccess(
    args: CheckNoPublicAccessCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CheckNoPublicAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAccessPreviewCommand}
   */
  createAccessPreview(
    args: CreateAccessPreviewCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CreateAccessPreviewCommandOutput>;
  createAccessPreview(
    args: CreateAccessPreviewCommandInput,
    cb: (err: any, data?: CreateAccessPreviewCommandOutput) => void
  ): void;
  createAccessPreview(
    args: CreateAccessPreviewCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CreateAccessPreviewCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAnalyzerCommand}
   */
  createAnalyzer(
    args: CreateAnalyzerCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CreateAnalyzerCommandOutput>;
  createAnalyzer(
    args: CreateAnalyzerCommandInput,
    cb: (err: any, data?: CreateAnalyzerCommandOutput) => void
  ): void;
  createAnalyzer(
    args: CreateAnalyzerCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CreateAnalyzerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateArchiveRuleCommand}
   */
  createArchiveRule(
    args: CreateArchiveRuleCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CreateArchiveRuleCommandOutput>;
  createArchiveRule(
    args: CreateArchiveRuleCommandInput,
    cb: (err: any, data?: CreateArchiveRuleCommandOutput) => void
  ): void;
  createArchiveRule(
    args: CreateArchiveRuleCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CreateArchiveRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceLinkedAnalyzerCommand}
   */
  createServiceLinkedAnalyzer(
    args: CreateServiceLinkedAnalyzerCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<CreateServiceLinkedAnalyzerCommandOutput>;
  createServiceLinkedAnalyzer(
    args: CreateServiceLinkedAnalyzerCommandInput,
    cb: (err: any, data?: CreateServiceLinkedAnalyzerCommandOutput) => void
  ): void;
  createServiceLinkedAnalyzer(
    args: CreateServiceLinkedAnalyzerCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: CreateServiceLinkedAnalyzerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAnalyzerCommand}
   */
  deleteAnalyzer(
    args: DeleteAnalyzerCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<DeleteAnalyzerCommandOutput>;
  deleteAnalyzer(
    args: DeleteAnalyzerCommandInput,
    cb: (err: any, data?: DeleteAnalyzerCommandOutput) => void
  ): void;
  deleteAnalyzer(
    args: DeleteAnalyzerCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: DeleteAnalyzerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteArchiveRuleCommand}
   */
  deleteArchiveRule(
    args: DeleteArchiveRuleCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<DeleteArchiveRuleCommandOutput>;
  deleteArchiveRule(
    args: DeleteArchiveRuleCommandInput,
    cb: (err: any, data?: DeleteArchiveRuleCommandOutput) => void
  ): void;
  deleteArchiveRule(
    args: DeleteArchiveRuleCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: DeleteArchiveRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceLinkedAnalyzerCommand}
   */
  deleteServiceLinkedAnalyzer(
    args: DeleteServiceLinkedAnalyzerCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<DeleteServiceLinkedAnalyzerCommandOutput>;
  deleteServiceLinkedAnalyzer(
    args: DeleteServiceLinkedAnalyzerCommandInput,
    cb: (err: any, data?: DeleteServiceLinkedAnalyzerCommandOutput) => void
  ): void;
  deleteServiceLinkedAnalyzer(
    args: DeleteServiceLinkedAnalyzerCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: DeleteServiceLinkedAnalyzerCommandOutput) => void
  ): void;

  /**
   * @see {@link GenerateFindingRecommendationCommand}
   */
  generateFindingRecommendation(
    args: GenerateFindingRecommendationCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GenerateFindingRecommendationCommandOutput>;
  generateFindingRecommendation(
    args: GenerateFindingRecommendationCommandInput,
    cb: (err: any, data?: GenerateFindingRecommendationCommandOutput) => void
  ): void;
  generateFindingRecommendation(
    args: GenerateFindingRecommendationCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GenerateFindingRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccessPreviewCommand}
   */
  getAccessPreview(
    args: GetAccessPreviewCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetAccessPreviewCommandOutput>;
  getAccessPreview(
    args: GetAccessPreviewCommandInput,
    cb: (err: any, data?: GetAccessPreviewCommandOutput) => void
  ): void;
  getAccessPreview(
    args: GetAccessPreviewCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetAccessPreviewCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAnalyzedResourceCommand}
   */
  getAnalyzedResource(
    args: GetAnalyzedResourceCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetAnalyzedResourceCommandOutput>;
  getAnalyzedResource(
    args: GetAnalyzedResourceCommandInput,
    cb: (err: any, data?: GetAnalyzedResourceCommandOutput) => void
  ): void;
  getAnalyzedResource(
    args: GetAnalyzedResourceCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetAnalyzedResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAnalyzerCommand}
   */
  getAnalyzer(
    args: GetAnalyzerCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetAnalyzerCommandOutput>;
  getAnalyzer(
    args: GetAnalyzerCommandInput,
    cb: (err: any, data?: GetAnalyzerCommandOutput) => void
  ): void;
  getAnalyzer(
    args: GetAnalyzerCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetAnalyzerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetArchiveRuleCommand}
   */
  getArchiveRule(
    args: GetArchiveRuleCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetArchiveRuleCommandOutput>;
  getArchiveRule(
    args: GetArchiveRuleCommandInput,
    cb: (err: any, data?: GetArchiveRuleCommandOutput) => void
  ): void;
  getArchiveRule(
    args: GetArchiveRuleCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetArchiveRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingCommand}
   */
  getFinding(
    args: GetFindingCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetFindingCommandOutput>;
  getFinding(
    args: GetFindingCommandInput,
    cb: (err: any, data?: GetFindingCommandOutput) => void
  ): void;
  getFinding(
    args: GetFindingCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingRecommendationCommand}
   */
  getFindingRecommendation(
    args: GetFindingRecommendationCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetFindingRecommendationCommandOutput>;
  getFindingRecommendation(
    args: GetFindingRecommendationCommandInput,
    cb: (err: any, data?: GetFindingRecommendationCommandOutput) => void
  ): void;
  getFindingRecommendation(
    args: GetFindingRecommendationCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetFindingRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingsStatisticsCommand}
   */
  getFindingsStatistics(
    args: GetFindingsStatisticsCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetFindingsStatisticsCommandOutput>;
  getFindingsStatistics(
    args: GetFindingsStatisticsCommandInput,
    cb: (err: any, data?: GetFindingsStatisticsCommandOutput) => void
  ): void;
  getFindingsStatistics(
    args: GetFindingsStatisticsCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetFindingsStatisticsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingV2Command}
   */
  getFindingV2(
    args: GetFindingV2CommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetFindingV2CommandOutput>;
  getFindingV2(
    args: GetFindingV2CommandInput,
    cb: (err: any, data?: GetFindingV2CommandOutput) => void
  ): void;
  getFindingV2(
    args: GetFindingV2CommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetFindingV2CommandOutput) => void
  ): void;

  /**
   * @see {@link GetGeneratedPolicyCommand}
   */
  getGeneratedPolicy(
    args: GetGeneratedPolicyCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<GetGeneratedPolicyCommandOutput>;
  getGeneratedPolicy(
    args: GetGeneratedPolicyCommandInput,
    cb: (err: any, data?: GetGeneratedPolicyCommandOutput) => void
  ): void;
  getGeneratedPolicy(
    args: GetGeneratedPolicyCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: GetGeneratedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessPreviewFindingsCommand}
   */
  listAccessPreviewFindings(
    args: ListAccessPreviewFindingsCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListAccessPreviewFindingsCommandOutput>;
  listAccessPreviewFindings(
    args: ListAccessPreviewFindingsCommandInput,
    cb: (err: any, data?: ListAccessPreviewFindingsCommandOutput) => void
  ): void;
  listAccessPreviewFindings(
    args: ListAccessPreviewFindingsCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListAccessPreviewFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccessPreviewsCommand}
   */
  listAccessPreviews(
    args: ListAccessPreviewsCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListAccessPreviewsCommandOutput>;
  listAccessPreviews(
    args: ListAccessPreviewsCommandInput,
    cb: (err: any, data?: ListAccessPreviewsCommandOutput) => void
  ): void;
  listAccessPreviews(
    args: ListAccessPreviewsCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListAccessPreviewsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnalyzedResourcesCommand}
   */
  listAnalyzedResources(
    args: ListAnalyzedResourcesCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListAnalyzedResourcesCommandOutput>;
  listAnalyzedResources(
    args: ListAnalyzedResourcesCommandInput,
    cb: (err: any, data?: ListAnalyzedResourcesCommandOutput) => void
  ): void;
  listAnalyzedResources(
    args: ListAnalyzedResourcesCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListAnalyzedResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAnalyzersCommand}
   */
  listAnalyzers(): Promise<ListAnalyzersCommandOutput>;
  listAnalyzers(
    args: ListAnalyzersCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListAnalyzersCommandOutput>;
  listAnalyzers(
    args: ListAnalyzersCommandInput,
    cb: (err: any, data?: ListAnalyzersCommandOutput) => void
  ): void;
  listAnalyzers(
    args: ListAnalyzersCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListAnalyzersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListArchiveRulesCommand}
   */
  listArchiveRules(
    args: ListArchiveRulesCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListArchiveRulesCommandOutput>;
  listArchiveRules(
    args: ListArchiveRulesCommandInput,
    cb: (err: any, data?: ListArchiveRulesCommandOutput) => void
  ): void;
  listArchiveRules(
    args: ListArchiveRulesCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListArchiveRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFindingsCommand}
   */
  listFindings(
    args: ListFindingsCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListFindingsCommandOutput>;
  listFindings(
    args: ListFindingsCommandInput,
    cb: (err: any, data?: ListFindingsCommandOutput) => void
  ): void;
  listFindings(
    args: ListFindingsCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFindingsV2Command}
   */
  listFindingsV2(
    args: ListFindingsV2CommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListFindingsV2CommandOutput>;
  listFindingsV2(
    args: ListFindingsV2CommandInput,
    cb: (err: any, data?: ListFindingsV2CommandOutput) => void
  ): void;
  listFindingsV2(
    args: ListFindingsV2CommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListFindingsV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyGenerationsCommand}
   */
  listPolicyGenerations(): Promise<ListPolicyGenerationsCommandOutput>;
  listPolicyGenerations(
    args: ListPolicyGenerationsCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListPolicyGenerationsCommandOutput>;
  listPolicyGenerations(
    args: ListPolicyGenerationsCommandInput,
    cb: (err: any, data?: ListPolicyGenerationsCommandOutput) => void
  ): void;
  listPolicyGenerations(
    args: ListPolicyGenerationsCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListPolicyGenerationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPolicyGenerationCommand}
   */
  startPolicyGeneration(
    args: StartPolicyGenerationCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<StartPolicyGenerationCommandOutput>;
  startPolicyGeneration(
    args: StartPolicyGenerationCommandInput,
    cb: (err: any, data?: StartPolicyGenerationCommandOutput) => void
  ): void;
  startPolicyGeneration(
    args: StartPolicyGenerationCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: StartPolicyGenerationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartResourceScanCommand}
   */
  startResourceScan(
    args: StartResourceScanCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<StartResourceScanCommandOutput>;
  startResourceScan(
    args: StartResourceScanCommandInput,
    cb: (err: any, data?: StartResourceScanCommandOutput) => void
  ): void;
  startResourceScan(
    args: StartResourceScanCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: StartResourceScanCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAnalyzerCommand}
   */
  updateAnalyzer(
    args: UpdateAnalyzerCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<UpdateAnalyzerCommandOutput>;
  updateAnalyzer(
    args: UpdateAnalyzerCommandInput,
    cb: (err: any, data?: UpdateAnalyzerCommandOutput) => void
  ): void;
  updateAnalyzer(
    args: UpdateAnalyzerCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: UpdateAnalyzerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateArchiveRuleCommand}
   */
  updateArchiveRule(
    args: UpdateArchiveRuleCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<UpdateArchiveRuleCommandOutput>;
  updateArchiveRule(
    args: UpdateArchiveRuleCommandInput,
    cb: (err: any, data?: UpdateArchiveRuleCommandOutput) => void
  ): void;
  updateArchiveRule(
    args: UpdateArchiveRuleCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: UpdateArchiveRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFindingsCommand}
   */
  updateFindings(
    args: UpdateFindingsCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<UpdateFindingsCommandOutput>;
  updateFindings(
    args: UpdateFindingsCommandInput,
    cb: (err: any, data?: UpdateFindingsCommandOutput) => void
  ): void;
  updateFindings(
    args: UpdateFindingsCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: UpdateFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidatePolicyCommand}
   */
  validatePolicy(
    args: ValidatePolicyCommandInput,
    options?: AccessAnalyzerRequestOptions
  ): Promise<ValidatePolicyCommandOutput>;
  validatePolicy(
    args: ValidatePolicyCommandInput,
    cb: (err: any, data?: ValidatePolicyCommandOutput) => void
  ): void;
  validatePolicy(
    args: ValidatePolicyCommandInput,
    options: AccessAnalyzerRequestOptions,
    cb: (err: any, data?: ValidatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFindingRecommendationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetFindingRecommendationCommandOutput}.
   */
  paginateGetFindingRecommendation(
    args: GetFindingRecommendationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetFindingRecommendationCommandOutput, NonNullable<GetFindingRecommendationCommandOutput["recommendedSteps"]>[number]>;

  /**
   * @see {@link GetFindingV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetFindingV2CommandOutput}.
   */
  paginateGetFindingV2(
    args: GetFindingV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetFindingV2CommandOutput, NonNullable<GetFindingV2CommandOutput["findingDetails"]>[number]>;

  /**
   * @see {@link ListAccessPreviewFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessPreviewFindingsCommandOutput}.
   */
  paginateListAccessPreviewFindings(
    args: ListAccessPreviewFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessPreviewFindingsCommandOutput, NonNullable<ListAccessPreviewFindingsCommandOutput["findings"]>[number]>;

  /**
   * @see {@link ListAccessPreviewsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccessPreviewsCommandOutput}.
   */
  paginateListAccessPreviews(
    args: ListAccessPreviewsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccessPreviewsCommandOutput, NonNullable<ListAccessPreviewsCommandOutput["accessPreviews"]>[number]>;

  /**
   * @see {@link ListAnalyzedResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAnalyzedResourcesCommandOutput}.
   */
  paginateListAnalyzedResources(
    args: ListAnalyzedResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAnalyzedResourcesCommandOutput, NonNullable<ListAnalyzedResourcesCommandOutput["analyzedResources"]>[number]>;

  /**
   * @see {@link ListAnalyzersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAnalyzersCommandOutput}.
   */
  paginateListAnalyzers(
    args?: ListAnalyzersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAnalyzersCommandOutput, NonNullable<ListAnalyzersCommandOutput["analyzers"]>[number]>;

  /**
   * @see {@link ListArchiveRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListArchiveRulesCommandOutput}.
   */
  paginateListArchiveRules(
    args: ListArchiveRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListArchiveRulesCommandOutput, NonNullable<ListArchiveRulesCommandOutput["archiveRules"]>[number]>;

  /**
   * @see {@link ListFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFindingsCommandOutput}.
   */
  paginateListFindings(
    args: ListFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["findings"]>[number]>;

  /**
   * @see {@link ListFindingsV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFindingsV2CommandOutput}.
   */
  paginateListFindingsV2(
    args: ListFindingsV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFindingsV2CommandOutput, NonNullable<ListFindingsV2CommandOutput["findings"]>[number]>;

  /**
   * @see {@link ListPolicyGenerationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyGenerationsCommandOutput}.
   */
  paginateListPolicyGenerations(
    args?: ListPolicyGenerationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyGenerationsCommandOutput, NonNullable<ListPolicyGenerationsCommandOutput["policyGenerations"]>[number]>;

  /**
   * @see {@link ValidatePolicyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ValidatePolicyCommandOutput}.
   */
  paginateValidatePolicy(
    args: ValidatePolicyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ValidatePolicyCommandOutput, NonNullable<ValidatePolicyCommandOutput["findings"]>[number]>;
}

/**
 * Identity and Access Management Access Analyzer helps you to set, verify, and refine your IAM policies by providing a suite of
 * capabilities. Its features include findings for external, internal, and unused access, basic and custom policy checks for validating
 * policies, and policy generation to generate fine-grained policies. To start using IAM Access Analyzer to identify external, internal,
 * or unused access, you first need to create an analyzer.
 *
 * **External access analyzers** help you identify potential risks of accessing resources by enabling you to identify any resource
 * policies that grant access to an external principal. It does this by using logic-based reasoning to analyze resource-based policies in
 * your Amazon Web Services environment. An external principal can be another Amazon Web Services account, a root user, an IAM user or
 * role, a federated user, an Amazon Web Services service, or an anonymous user. You can also use IAM Access Analyzer to preview public
 * and cross-account access to your resources before deploying permissions changes.
 *
 * **Internal access analyzers** help you identify which principals within your organization or account have access to selected resources.
 * This analysis supports implementing the principle of least privilege by ensuring that your specified resources can only be accessed by
 * the intended principals within your organization.
 *
 * **Unused access analyzers** help you identify potential identity access risks by enabling you to identify unused IAM roles, unused
 * access keys, unused console passwords, and IAM principals with unused service and action-level permissions.
 *
 * Beyond findings, IAM Access Analyzer provides basic and custom policy checks to validate IAM policies before deploying permissions
 * changes. You can use policy generation to refine permissions by attaching a policy generated using access activity logged in CloudTrail
 * logs.
 *
 * This guide describes the IAM Access Analyzer operations that you can call programmatically. For general information about IAM Access
 * Analyzer, see [Using Identity and Access Management Access
 * Analyzer](https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html) in the **IAM User Guide**.
 *
 * @public
 */
export class AccessAnalyzer extends AccessAnalyzerClient implements AccessAnalyzer {}
createAggregatedClient(commands, AccessAnalyzer, { paginators });
