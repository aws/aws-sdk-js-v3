// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AssociateCollectorCommandInput,
  type AssociateCollectorCommandOutput,
  AssociateCollectorCommand,
} from "./commands/AssociateCollectorCommand";
import {
  type BatchDeletePentestsCommandInput,
  type BatchDeletePentestsCommandOutput,
  BatchDeletePentestsCommand,
} from "./commands/BatchDeletePentestsCommand";
import {
  type BatchGetPentestFindingsCommandInput,
  type BatchGetPentestFindingsCommandOutput,
  BatchGetPentestFindingsCommand,
} from "./commands/BatchGetPentestFindingsCommand";
import {
  type BatchGetPentestJobsCommandInput,
  type BatchGetPentestJobsCommandOutput,
  BatchGetPentestJobsCommand,
} from "./commands/BatchGetPentestJobsCommand";
import {
  type BatchGetPentestJobTasksCommandInput,
  type BatchGetPentestJobTasksCommandOutput,
  BatchGetPentestJobTasksCommand,
} from "./commands/BatchGetPentestJobTasksCommand";
import {
  type BatchGetPentestsCommandInput,
  type BatchGetPentestsCommandOutput,
  BatchGetPentestsCommand,
} from "./commands/BatchGetPentestsCommand";
import {
  type BatchGetPentestThreatModelRunsCommandInput,
  type BatchGetPentestThreatModelRunsCommandOutput,
  BatchGetPentestThreatModelRunsCommand,
} from "./commands/BatchGetPentestThreatModelRunsCommand";
import {
  type BatchGetPentestThreatsCommandInput,
  type BatchGetPentestThreatsCommandOutput,
  BatchGetPentestThreatsCommand,
} from "./commands/BatchGetPentestThreatsCommand";
import {
  type BatchGetTargetDomainsCommandInput,
  type BatchGetTargetDomainsCommandOutput,
  BatchGetTargetDomainsCommand,
} from "./commands/BatchGetTargetDomainsCommand";
import {
  type CreateCodeFindingCommandInput,
  type CreateCodeFindingCommandOutput,
  CreateCodeFindingCommand,
} from "./commands/CreateCodeFindingCommand";
import {
  type CreateCodeScanCommandInput,
  type CreateCodeScanCommandOutput,
  CreateCodeScanCommand,
} from "./commands/CreateCodeScanCommand";
import {
  type CreateCollectorCommandInput,
  type CreateCollectorCommandOutput,
  CreateCollectorCommand,
} from "./commands/CreateCollectorCommand";
import {
  type CreateEnvironmentCommandInput,
  type CreateEnvironmentCommandOutput,
  CreateEnvironmentCommand,
} from "./commands/CreateEnvironmentCommand";
import {
  type CreateIntegrationCommandInput,
  type CreateIntegrationCommandOutput,
  CreateIntegrationCommand,
} from "./commands/CreateIntegrationCommand";
import {
  type CreatePackageDecisionCommandInput,
  type CreatePackageDecisionCommandOutput,
  CreatePackageDecisionCommand,
} from "./commands/CreatePackageDecisionCommand";
import {
  type CreatePentestCommandInput,
  type CreatePentestCommandOutput,
  CreatePentestCommand,
} from "./commands/CreatePentestCommand";
import {
  type CreateSupplyChainPolicyCommandInput,
  type CreateSupplyChainPolicyCommandOutput,
  CreateSupplyChainPolicyCommand,
} from "./commands/CreateSupplyChainPolicyCommand";
import {
  type CreateSupplyChainPolicyExceptionCommandInput,
  type CreateSupplyChainPolicyExceptionCommandOutput,
  CreateSupplyChainPolicyExceptionCommand,
} from "./commands/CreateSupplyChainPolicyExceptionCommand";
import {
  type CreateTargetDomainCommandInput,
  type CreateTargetDomainCommandOutput,
  CreateTargetDomainCommand,
} from "./commands/CreateTargetDomainCommand";
import {
  type DeleteCollectorCommandInput,
  type DeleteCollectorCommandOutput,
  DeleteCollectorCommand,
} from "./commands/DeleteCollectorCommand";
import {
  type DeleteEnvironmentCommandInput,
  type DeleteEnvironmentCommandOutput,
  DeleteEnvironmentCommand,
} from "./commands/DeleteEnvironmentCommand";
import {
  type DeleteIntegrationCommandInput,
  type DeleteIntegrationCommandOutput,
  DeleteIntegrationCommand,
} from "./commands/DeleteIntegrationCommand";
import {
  type DeleteSupplyChainPolicyCommandInput,
  type DeleteSupplyChainPolicyCommandOutput,
  DeleteSupplyChainPolicyCommand,
} from "./commands/DeleteSupplyChainPolicyCommand";
import {
  type DeleteSupplyChainPolicyExceptionCommandInput,
  type DeleteSupplyChainPolicyExceptionCommandOutput,
  DeleteSupplyChainPolicyExceptionCommand,
} from "./commands/DeleteSupplyChainPolicyExceptionCommand";
import {
  type DeleteTargetDomainCommandInput,
  type DeleteTargetDomainCommandOutput,
  DeleteTargetDomainCommand,
} from "./commands/DeleteTargetDomainCommand";
import {
  type DisassociateCollectorCommandInput,
  type DisassociateCollectorCommandOutput,
  DisassociateCollectorCommand,
} from "./commands/DisassociateCollectorCommand";
import {
  type GetCodeFindingCommandInput,
  type GetCodeFindingCommandOutput,
  GetCodeFindingCommand,
} from "./commands/GetCodeFindingCommand";
import {
  type GetCodeIssueArtifactCommandInput,
  type GetCodeIssueArtifactCommandOutput,
  GetCodeIssueArtifactCommand,
} from "./commands/GetCodeIssueArtifactCommand";
import {
  type GetCodeIssueCommandInput,
  type GetCodeIssueCommandOutput,
  GetCodeIssueCommand,
} from "./commands/GetCodeIssueCommand";
import {
  type GetCodeScanCommandInput,
  type GetCodeScanCommandOutput,
  GetCodeScanCommand,
} from "./commands/GetCodeScanCommand";
import {
  type GetCollectorCommandInput,
  type GetCollectorCommandOutput,
  GetCollectorCommand,
} from "./commands/GetCollectorCommand";
import {
  type GetCollectorDataAccessAuthorizationCommandInput,
  type GetCollectorDataAccessAuthorizationCommandOutput,
  GetCollectorDataAccessAuthorizationCommand,
} from "./commands/GetCollectorDataAccessAuthorizationCommand";
import {
  type GetEnvironmentCommandInput,
  type GetEnvironmentCommandOutput,
  GetEnvironmentCommand,
} from "./commands/GetEnvironmentCommand";
import {
  type GetIntegrationCommandInput,
  type GetIntegrationCommandOutput,
  GetIntegrationCommand,
} from "./commands/GetIntegrationCommand";
import {
  type GetPackageDecisionCommandInput,
  type GetPackageDecisionCommandOutput,
  GetPackageDecisionCommand,
} from "./commands/GetPackageDecisionCommand";
import {
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetResourcePolicyCommand,
} from "./commands/GetResourcePolicyCommand";
import {
  type GetSupplyChainManagedPolicyCommandInput,
  type GetSupplyChainManagedPolicyCommandOutput,
  GetSupplyChainManagedPolicyCommand,
} from "./commands/GetSupplyChainManagedPolicyCommand";
import {
  type GetSupplyChainPolicyCommandInput,
  type GetSupplyChainPolicyCommandOutput,
  GetSupplyChainPolicyCommand,
} from "./commands/GetSupplyChainPolicyCommand";
import {
  type GetSupplyChainPolicyExceptionCommandInput,
  type GetSupplyChainPolicyExceptionCommandOutput,
  GetSupplyChainPolicyExceptionCommand,
} from "./commands/GetSupplyChainPolicyExceptionCommand";
import {
  type GetVulnerabilityCommandInput,
  type GetVulnerabilityCommandOutput,
  GetVulnerabilityCommand,
} from "./commands/GetVulnerabilityCommand";
import {
  type ListAssociatedCollectorsCommandInput,
  type ListAssociatedCollectorsCommandOutput,
  ListAssociatedCollectorsCommand,
} from "./commands/ListAssociatedCollectorsCommand";
import {
  type ListAssociatedEnvironmentsCommandInput,
  type ListAssociatedEnvironmentsCommandOutput,
  ListAssociatedEnvironmentsCommand,
} from "./commands/ListAssociatedEnvironmentsCommand";
import {
  type ListCodeFindingsCommandInput,
  type ListCodeFindingsCommandOutput,
  ListCodeFindingsCommand,
} from "./commands/ListCodeFindingsCommand";
import {
  type ListCodeIssueArtifactsCommandInput,
  type ListCodeIssueArtifactsCommandOutput,
  ListCodeIssueArtifactsCommand,
} from "./commands/ListCodeIssueArtifactsCommand";
import {
  type ListCodeIssuesCommandInput,
  type ListCodeIssuesCommandOutput,
  ListCodeIssuesCommand,
} from "./commands/ListCodeIssuesCommand";
import {
  type ListCodeScansCommandInput,
  type ListCodeScansCommandOutput,
  ListCodeScansCommand,
} from "./commands/ListCodeScansCommand";
import {
  type ListCollectorsCommandInput,
  type ListCollectorsCommandOutput,
  ListCollectorsCommand,
} from "./commands/ListCollectorsCommand";
import {
  type ListDecisionEvidenceCommandInput,
  type ListDecisionEvidenceCommandOutput,
  ListDecisionEvidenceCommand,
} from "./commands/ListDecisionEvidenceCommand";
import {
  type ListEnvironmentsCommandInput,
  type ListEnvironmentsCommandOutput,
  ListEnvironmentsCommand,
} from "./commands/ListEnvironmentsCommand";
import {
  type ListIntegrationsCommandInput,
  type ListIntegrationsCommandOutput,
  ListIntegrationsCommand,
} from "./commands/ListIntegrationsCommand";
import {
  type ListPackageDecisionsCommandInput,
  type ListPackageDecisionsCommandOutput,
  ListPackageDecisionsCommand,
} from "./commands/ListPackageDecisionsCommand";
import {
  type ListPentestActorMessagesCommandInput,
  type ListPentestActorMessagesCommandOutput,
  ListPentestActorMessagesCommand,
} from "./commands/ListPentestActorMessagesCommand";
import {
  type ListPentestDiscoveredEndpointsCommandInput,
  type ListPentestDiscoveredEndpointsCommandOutput,
  ListPentestDiscoveredEndpointsCommand,
} from "./commands/ListPentestDiscoveredEndpointsCommand";
import {
  type ListPentestFindingsCommandInput,
  type ListPentestFindingsCommandOutput,
  ListPentestFindingsCommand,
} from "./commands/ListPentestFindingsCommand";
import {
  type ListPentestIntegratedResourcesCommandInput,
  type ListPentestIntegratedResourcesCommandOutput,
  ListPentestIntegratedResourcesCommand,
} from "./commands/ListPentestIntegratedResourcesCommand";
import {
  type ListPentestJobsCommandInput,
  type ListPentestJobsCommandOutput,
  ListPentestJobsCommand,
} from "./commands/ListPentestJobsCommand";
import {
  type ListPentestJobTasksCommandInput,
  type ListPentestJobTasksCommandOutput,
  ListPentestJobTasksCommand,
} from "./commands/ListPentestJobTasksCommand";
import {
  type ListPentestsCommandInput,
  type ListPentestsCommandOutput,
  ListPentestsCommand,
} from "./commands/ListPentestsCommand";
import {
  type ListPentestThreatModelRunsCommandInput,
  type ListPentestThreatModelRunsCommandOutput,
  ListPentestThreatModelRunsCommand,
} from "./commands/ListPentestThreatModelRunsCommand";
import {
  type ListPentestThreatsCommandInput,
  type ListPentestThreatsCommandOutput,
  ListPentestThreatsCommand,
} from "./commands/ListPentestThreatsCommand";
import {
  type ListSupplyChainPoliciesCommandInput,
  type ListSupplyChainPoliciesCommandOutput,
  ListSupplyChainPoliciesCommand,
} from "./commands/ListSupplyChainPoliciesCommand";
import {
  type ListSupplyChainPolicyExceptionsCommandInput,
  type ListSupplyChainPolicyExceptionsCommandOutput,
  ListSupplyChainPolicyExceptionsCommand,
} from "./commands/ListSupplyChainPolicyExceptionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTargetDomainsCommandInput,
  type ListTargetDomainsCommandOutput,
  ListTargetDomainsCommand,
} from "./commands/ListTargetDomainsCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import {
  type StartIntegrationAuthorizationCommandInput,
  type StartIntegrationAuthorizationCommandOutput,
  StartIntegrationAuthorizationCommand,
} from "./commands/StartIntegrationAuthorizationCommand";
import {
  type StartPentestCodeRemediationCommandInput,
  type StartPentestCodeRemediationCommandOutput,
  StartPentestCodeRemediationCommand,
} from "./commands/StartPentestCodeRemediationCommand";
import {
  type StartPentestJobCommandInput,
  type StartPentestJobCommandOutput,
  StartPentestJobCommand,
} from "./commands/StartPentestJobCommand";
import {
  type StartPentestThreatModelRunCommandInput,
  type StartPentestThreatModelRunCommandOutput,
  StartPentestThreatModelRunCommand,
} from "./commands/StartPentestThreatModelRunCommand";
import {
  type StopPentestJobCommandInput,
  type StopPentestJobCommandOutput,
  StopPentestJobCommand,
} from "./commands/StopPentestJobCommand";
import {
  type StopPentestThreatModelRunCommandInput,
  type StopPentestThreatModelRunCommandOutput,
  StopPentestThreatModelRunCommand,
} from "./commands/StopPentestThreatModelRunCommand";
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
  type UpdateCollectorCommandInput,
  type UpdateCollectorCommandOutput,
  UpdateCollectorCommand,
} from "./commands/UpdateCollectorCommand";
import {
  type UpdateEnvironmentCommandInput,
  type UpdateEnvironmentCommandOutput,
  UpdateEnvironmentCommand,
} from "./commands/UpdateEnvironmentCommand";
import {
  type UpdateIntegrationCommandInput,
  type UpdateIntegrationCommandOutput,
  UpdateIntegrationCommand,
} from "./commands/UpdateIntegrationCommand";
import {
  type UpdatePentestCommandInput,
  type UpdatePentestCommandOutput,
  UpdatePentestCommand,
} from "./commands/UpdatePentestCommand";
import {
  type UpdatePentestFindingCommandInput,
  type UpdatePentestFindingCommandOutput,
  UpdatePentestFindingCommand,
} from "./commands/UpdatePentestFindingCommand";
import {
  type UpdatePentestIntegratedResourcesCommandInput,
  type UpdatePentestIntegratedResourcesCommandOutput,
  UpdatePentestIntegratedResourcesCommand,
} from "./commands/UpdatePentestIntegratedResourcesCommand";
import {
  type UpdateSupplyChainPolicyCommandInput,
  type UpdateSupplyChainPolicyCommandOutput,
  UpdateSupplyChainPolicyCommand,
} from "./commands/UpdateSupplyChainPolicyCommand";
import {
  type UpdateSupplyChainPolicyExceptionCommandInput,
  type UpdateSupplyChainPolicyExceptionCommandOutput,
  UpdateSupplyChainPolicyExceptionCommand,
} from "./commands/UpdateSupplyChainPolicyExceptionCommand";
import {
  type UpdateTargetDomainCommandInput,
  type UpdateTargetDomainCommandOutput,
  UpdateTargetDomainCommand,
} from "./commands/UpdateTargetDomainCommand";
import {
  type VerifyTargetDomainCommandInput,
  type VerifyTargetDomainCommandOutput,
  VerifyTargetDomainCommand,
} from "./commands/VerifyTargetDomainCommand";
import { ContinuumClient } from "./ContinuumClient";
import type { ContinuumServiceException } from "./models/ContinuumServiceException";
import { paginateListAssociatedCollectors } from "./pagination/ListAssociatedCollectorsPaginator";
import { paginateListAssociatedEnvironments } from "./pagination/ListAssociatedEnvironmentsPaginator";
import { paginateListCodeFindings } from "./pagination/ListCodeFindingsPaginator";
import { paginateListCodeIssueArtifacts } from "./pagination/ListCodeIssueArtifactsPaginator";
import { paginateListCodeIssues } from "./pagination/ListCodeIssuesPaginator";
import { paginateListCodeScans } from "./pagination/ListCodeScansPaginator";
import { paginateListDecisionEvidence } from "./pagination/ListDecisionEvidencePaginator";
import { paginateListEnvironments } from "./pagination/ListEnvironmentsPaginator";
import { paginateListIntegrations } from "./pagination/ListIntegrationsPaginator";
import { paginateListPackageDecisions } from "./pagination/ListPackageDecisionsPaginator";
import { paginateListPentestActorMessages } from "./pagination/ListPentestActorMessagesPaginator";
import { paginateListPentestDiscoveredEndpoints } from "./pagination/ListPentestDiscoveredEndpointsPaginator";
import { paginateListPentestFindings } from "./pagination/ListPentestFindingsPaginator";
import { paginateListPentestIntegratedResources } from "./pagination/ListPentestIntegratedResourcesPaginator";
import { paginateListPentestJobs } from "./pagination/ListPentestJobsPaginator";
import { paginateListPentestJobTasks } from "./pagination/ListPentestJobTasksPaginator";
import { paginateListPentests } from "./pagination/ListPentestsPaginator";
import { paginateListPentestThreatModelRuns } from "./pagination/ListPentestThreatModelRunsPaginator";
import { paginateListPentestThreats } from "./pagination/ListPentestThreatsPaginator";
import { paginateListSupplyChainPolicies } from "./pagination/ListSupplyChainPoliciesPaginator";
import { paginateListSupplyChainPolicyExceptions } from "./pagination/ListSupplyChainPolicyExceptionsPaginator";
import { paginateListTargetDomains } from "./pagination/ListTargetDomainsPaginator";
import { waitUntilCodeScanSucceeded } from "./waiters/waitForCodeScanSucceeded";

const commands = {
  AssociateCollectorCommand,
  BatchDeletePentestsCommand,
  BatchGetPentestFindingsCommand,
  BatchGetPentestJobsCommand,
  BatchGetPentestJobTasksCommand,
  BatchGetPentestsCommand,
  BatchGetPentestThreatModelRunsCommand,
  BatchGetPentestThreatsCommand,
  BatchGetTargetDomainsCommand,
  CreateCodeFindingCommand,
  CreateCodeScanCommand,
  CreateCollectorCommand,
  CreateEnvironmentCommand,
  CreateIntegrationCommand,
  CreatePackageDecisionCommand,
  CreatePentestCommand,
  CreateSupplyChainPolicyCommand,
  CreateSupplyChainPolicyExceptionCommand,
  CreateTargetDomainCommand,
  DeleteCollectorCommand,
  DeleteEnvironmentCommand,
  DeleteIntegrationCommand,
  DeleteSupplyChainPolicyCommand,
  DeleteSupplyChainPolicyExceptionCommand,
  DeleteTargetDomainCommand,
  DisassociateCollectorCommand,
  GetCodeFindingCommand,
  GetCodeIssueCommand,
  GetCodeIssueArtifactCommand,
  GetCodeScanCommand,
  GetCollectorCommand,
  GetCollectorDataAccessAuthorizationCommand,
  GetEnvironmentCommand,
  GetIntegrationCommand,
  GetPackageDecisionCommand,
  GetResourcePolicyCommand,
  GetSupplyChainManagedPolicyCommand,
  GetSupplyChainPolicyCommand,
  GetSupplyChainPolicyExceptionCommand,
  GetVulnerabilityCommand,
  ListAssociatedCollectorsCommand,
  ListAssociatedEnvironmentsCommand,
  ListCodeFindingsCommand,
  ListCodeIssueArtifactsCommand,
  ListCodeIssuesCommand,
  ListCodeScansCommand,
  ListCollectorsCommand,
  ListDecisionEvidenceCommand,
  ListEnvironmentsCommand,
  ListIntegrationsCommand,
  ListPackageDecisionsCommand,
  ListPentestActorMessagesCommand,
  ListPentestDiscoveredEndpointsCommand,
  ListPentestFindingsCommand,
  ListPentestIntegratedResourcesCommand,
  ListPentestJobsCommand,
  ListPentestJobTasksCommand,
  ListPentestsCommand,
  ListPentestThreatModelRunsCommand,
  ListPentestThreatsCommand,
  ListSupplyChainPoliciesCommand,
  ListSupplyChainPolicyExceptionsCommand,
  ListTagsForResourceCommand,
  ListTargetDomainsCommand,
  PutResourcePolicyCommand,
  StartIntegrationAuthorizationCommand,
  StartPentestCodeRemediationCommand,
  StartPentestJobCommand,
  StartPentestThreatModelRunCommand,
  StopPentestJobCommand,
  StopPentestThreatModelRunCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateCollectorCommand,
  UpdateEnvironmentCommand,
  UpdateIntegrationCommand,
  UpdatePentestCommand,
  UpdatePentestFindingCommand,
  UpdatePentestIntegratedResourcesCommand,
  UpdateSupplyChainPolicyCommand,
  UpdateSupplyChainPolicyExceptionCommand,
  UpdateTargetDomainCommand,
  VerifyTargetDomainCommand,
};
const paginators = {
  paginateListAssociatedCollectors,
  paginateListAssociatedEnvironments,
  paginateListCodeFindings,
  paginateListCodeIssueArtifacts,
  paginateListCodeIssues,
  paginateListCodeScans,
  paginateListDecisionEvidence,
  paginateListEnvironments,
  paginateListIntegrations,
  paginateListPackageDecisions,
  paginateListPentestActorMessages,
  paginateListPentestDiscoveredEndpoints,
  paginateListPentestFindings,
  paginateListPentestIntegratedResources,
  paginateListPentestJobs,
  paginateListPentestJobTasks,
  paginateListPentests,
  paginateListPentestThreatModelRuns,
  paginateListPentestThreats,
  paginateListSupplyChainPolicies,
  paginateListSupplyChainPolicyExceptions,
  paginateListTargetDomains,
};
const waiters = {
  waitUntilCodeScanSucceeded,
};

/**
 * @public
 */
export interface ContinuumRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Continuum {
  /**
   * @see {@link AssociateCollectorCommand}
   */
  associateCollector(
    args: AssociateCollectorCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<AssociateCollectorCommandOutput>;
  associateCollector(
    args: AssociateCollectorCommandInput,
    cb: (err: any, data?: AssociateCollectorCommandOutput) => void
  ): void;
  associateCollector(
    args: AssociateCollectorCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: AssociateCollectorCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeletePentestsCommand}
   */
  batchDeletePentests(
    args: BatchDeletePentestsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchDeletePentestsCommandOutput>;
  batchDeletePentests(
    args: BatchDeletePentestsCommandInput,
    cb: (err: any, data?: BatchDeletePentestsCommandOutput) => void
  ): void;
  batchDeletePentests(
    args: BatchDeletePentestsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchDeletePentestsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetPentestFindingsCommand}
   */
  batchGetPentestFindings(
    args: BatchGetPentestFindingsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchGetPentestFindingsCommandOutput>;
  batchGetPentestFindings(
    args: BatchGetPentestFindingsCommandInput,
    cb: (err: any, data?: BatchGetPentestFindingsCommandOutput) => void
  ): void;
  batchGetPentestFindings(
    args: BatchGetPentestFindingsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchGetPentestFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetPentestJobsCommand}
   */
  batchGetPentestJobs(
    args: BatchGetPentestJobsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchGetPentestJobsCommandOutput>;
  batchGetPentestJobs(
    args: BatchGetPentestJobsCommandInput,
    cb: (err: any, data?: BatchGetPentestJobsCommandOutput) => void
  ): void;
  batchGetPentestJobs(
    args: BatchGetPentestJobsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchGetPentestJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetPentestJobTasksCommand}
   */
  batchGetPentestJobTasks(
    args: BatchGetPentestJobTasksCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchGetPentestJobTasksCommandOutput>;
  batchGetPentestJobTasks(
    args: BatchGetPentestJobTasksCommandInput,
    cb: (err: any, data?: BatchGetPentestJobTasksCommandOutput) => void
  ): void;
  batchGetPentestJobTasks(
    args: BatchGetPentestJobTasksCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchGetPentestJobTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetPentestsCommand}
   */
  batchGetPentests(
    args: BatchGetPentestsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchGetPentestsCommandOutput>;
  batchGetPentests(
    args: BatchGetPentestsCommandInput,
    cb: (err: any, data?: BatchGetPentestsCommandOutput) => void
  ): void;
  batchGetPentests(
    args: BatchGetPentestsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchGetPentestsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetPentestThreatModelRunsCommand}
   */
  batchGetPentestThreatModelRuns(
    args: BatchGetPentestThreatModelRunsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchGetPentestThreatModelRunsCommandOutput>;
  batchGetPentestThreatModelRuns(
    args: BatchGetPentestThreatModelRunsCommandInput,
    cb: (err: any, data?: BatchGetPentestThreatModelRunsCommandOutput) => void
  ): void;
  batchGetPentestThreatModelRuns(
    args: BatchGetPentestThreatModelRunsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchGetPentestThreatModelRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetPentestThreatsCommand}
   */
  batchGetPentestThreats(
    args: BatchGetPentestThreatsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchGetPentestThreatsCommandOutput>;
  batchGetPentestThreats(
    args: BatchGetPentestThreatsCommandInput,
    cb: (err: any, data?: BatchGetPentestThreatsCommandOutput) => void
  ): void;
  batchGetPentestThreats(
    args: BatchGetPentestThreatsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchGetPentestThreatsCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetTargetDomainsCommand}
   */
  batchGetTargetDomains(
    args: BatchGetTargetDomainsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<BatchGetTargetDomainsCommandOutput>;
  batchGetTargetDomains(
    args: BatchGetTargetDomainsCommandInput,
    cb: (err: any, data?: BatchGetTargetDomainsCommandOutput) => void
  ): void;
  batchGetTargetDomains(
    args: BatchGetTargetDomainsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: BatchGetTargetDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCodeFindingCommand}
   */
  createCodeFinding(
    args: CreateCodeFindingCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateCodeFindingCommandOutput>;
  createCodeFinding(
    args: CreateCodeFindingCommandInput,
    cb: (err: any, data?: CreateCodeFindingCommandOutput) => void
  ): void;
  createCodeFinding(
    args: CreateCodeFindingCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateCodeFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCodeScanCommand}
   */
  createCodeScan(
    args: CreateCodeScanCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateCodeScanCommandOutput>;
  createCodeScan(
    args: CreateCodeScanCommandInput,
    cb: (err: any, data?: CreateCodeScanCommandOutput) => void
  ): void;
  createCodeScan(
    args: CreateCodeScanCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateCodeScanCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCollectorCommand}
   */
  createCollector(): Promise<CreateCollectorCommandOutput>;
  createCollector(
    args: CreateCollectorCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateCollectorCommandOutput>;
  createCollector(
    args: CreateCollectorCommandInput,
    cb: (err: any, data?: CreateCollectorCommandOutput) => void
  ): void;
  createCollector(
    args: CreateCollectorCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateCollectorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEnvironmentCommand}
   */
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateEnvironmentCommandOutput>;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;
  createEnvironment(
    args: CreateEnvironmentCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIntegrationCommand}
   */
  createIntegration(
    args: CreateIntegrationCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateIntegrationCommandOutput>;
  createIntegration(
    args: CreateIntegrationCommandInput,
    cb: (err: any, data?: CreateIntegrationCommandOutput) => void
  ): void;
  createIntegration(
    args: CreateIntegrationCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePackageDecisionCommand}
   */
  createPackageDecision(
    args: CreatePackageDecisionCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreatePackageDecisionCommandOutput>;
  createPackageDecision(
    args: CreatePackageDecisionCommandInput,
    cb: (err: any, data?: CreatePackageDecisionCommandOutput) => void
  ): void;
  createPackageDecision(
    args: CreatePackageDecisionCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreatePackageDecisionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePentestCommand}
   */
  createPentest(
    args: CreatePentestCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreatePentestCommandOutput>;
  createPentest(
    args: CreatePentestCommandInput,
    cb: (err: any, data?: CreatePentestCommandOutput) => void
  ): void;
  createPentest(
    args: CreatePentestCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreatePentestCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSupplyChainPolicyCommand}
   */
  createSupplyChainPolicy(
    args: CreateSupplyChainPolicyCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateSupplyChainPolicyCommandOutput>;
  createSupplyChainPolicy(
    args: CreateSupplyChainPolicyCommandInput,
    cb: (err: any, data?: CreateSupplyChainPolicyCommandOutput) => void
  ): void;
  createSupplyChainPolicy(
    args: CreateSupplyChainPolicyCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateSupplyChainPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSupplyChainPolicyExceptionCommand}
   */
  createSupplyChainPolicyException(
    args: CreateSupplyChainPolicyExceptionCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateSupplyChainPolicyExceptionCommandOutput>;
  createSupplyChainPolicyException(
    args: CreateSupplyChainPolicyExceptionCommandInput,
    cb: (err: any, data?: CreateSupplyChainPolicyExceptionCommandOutput) => void
  ): void;
  createSupplyChainPolicyException(
    args: CreateSupplyChainPolicyExceptionCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateSupplyChainPolicyExceptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTargetDomainCommand}
   */
  createTargetDomain(
    args: CreateTargetDomainCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<CreateTargetDomainCommandOutput>;
  createTargetDomain(
    args: CreateTargetDomainCommandInput,
    cb: (err: any, data?: CreateTargetDomainCommandOutput) => void
  ): void;
  createTargetDomain(
    args: CreateTargetDomainCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: CreateTargetDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCollectorCommand}
   */
  deleteCollector(
    args: DeleteCollectorCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<DeleteCollectorCommandOutput>;
  deleteCollector(
    args: DeleteCollectorCommandInput,
    cb: (err: any, data?: DeleteCollectorCommandOutput) => void
  ): void;
  deleteCollector(
    args: DeleteCollectorCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: DeleteCollectorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEnvironmentCommand}
   */
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<DeleteEnvironmentCommandOutput>;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;
  deleteEnvironment(
    args: DeleteEnvironmentCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: DeleteEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIntegrationCommand}
   */
  deleteIntegration(
    args: DeleteIntegrationCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<DeleteIntegrationCommandOutput>;
  deleteIntegration(
    args: DeleteIntegrationCommandInput,
    cb: (err: any, data?: DeleteIntegrationCommandOutput) => void
  ): void;
  deleteIntegration(
    args: DeleteIntegrationCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: DeleteIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSupplyChainPolicyCommand}
   */
  deleteSupplyChainPolicy(
    args: DeleteSupplyChainPolicyCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<DeleteSupplyChainPolicyCommandOutput>;
  deleteSupplyChainPolicy(
    args: DeleteSupplyChainPolicyCommandInput,
    cb: (err: any, data?: DeleteSupplyChainPolicyCommandOutput) => void
  ): void;
  deleteSupplyChainPolicy(
    args: DeleteSupplyChainPolicyCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: DeleteSupplyChainPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSupplyChainPolicyExceptionCommand}
   */
  deleteSupplyChainPolicyException(
    args: DeleteSupplyChainPolicyExceptionCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<DeleteSupplyChainPolicyExceptionCommandOutput>;
  deleteSupplyChainPolicyException(
    args: DeleteSupplyChainPolicyExceptionCommandInput,
    cb: (err: any, data?: DeleteSupplyChainPolicyExceptionCommandOutput) => void
  ): void;
  deleteSupplyChainPolicyException(
    args: DeleteSupplyChainPolicyExceptionCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: DeleteSupplyChainPolicyExceptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTargetDomainCommand}
   */
  deleteTargetDomain(
    args: DeleteTargetDomainCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<DeleteTargetDomainCommandOutput>;
  deleteTargetDomain(
    args: DeleteTargetDomainCommandInput,
    cb: (err: any, data?: DeleteTargetDomainCommandOutput) => void
  ): void;
  deleteTargetDomain(
    args: DeleteTargetDomainCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: DeleteTargetDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCollectorCommand}
   */
  disassociateCollector(
    args: DisassociateCollectorCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<DisassociateCollectorCommandOutput>;
  disassociateCollector(
    args: DisassociateCollectorCommandInput,
    cb: (err: any, data?: DisassociateCollectorCommandOutput) => void
  ): void;
  disassociateCollector(
    args: DisassociateCollectorCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: DisassociateCollectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeFindingCommand}
   */
  getCodeFinding(
    args: GetCodeFindingCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetCodeFindingCommandOutput>;
  getCodeFinding(
    args: GetCodeFindingCommandInput,
    cb: (err: any, data?: GetCodeFindingCommandOutput) => void
  ): void;
  getCodeFinding(
    args: GetCodeFindingCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetCodeFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeIssueCommand}
   */
  getCodeIssue(
    args: GetCodeIssueCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetCodeIssueCommandOutput>;
  getCodeIssue(
    args: GetCodeIssueCommandInput,
    cb: (err: any, data?: GetCodeIssueCommandOutput) => void
  ): void;
  getCodeIssue(
    args: GetCodeIssueCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetCodeIssueCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeIssueArtifactCommand}
   */
  getCodeIssueArtifact(
    args: GetCodeIssueArtifactCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetCodeIssueArtifactCommandOutput>;
  getCodeIssueArtifact(
    args: GetCodeIssueArtifactCommandInput,
    cb: (err: any, data?: GetCodeIssueArtifactCommandOutput) => void
  ): void;
  getCodeIssueArtifact(
    args: GetCodeIssueArtifactCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetCodeIssueArtifactCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeScanCommand}
   */
  getCodeScan(
    args: GetCodeScanCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetCodeScanCommandOutput>;
  getCodeScan(
    args: GetCodeScanCommandInput,
    cb: (err: any, data?: GetCodeScanCommandOutput) => void
  ): void;
  getCodeScan(
    args: GetCodeScanCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetCodeScanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCollectorCommand}
   */
  getCollector(
    args: GetCollectorCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetCollectorCommandOutput>;
  getCollector(
    args: GetCollectorCommandInput,
    cb: (err: any, data?: GetCollectorCommandOutput) => void
  ): void;
  getCollector(
    args: GetCollectorCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetCollectorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCollectorDataAccessAuthorizationCommand}
   */
  getCollectorDataAccessAuthorization(
    args: GetCollectorDataAccessAuthorizationCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetCollectorDataAccessAuthorizationCommandOutput>;
  getCollectorDataAccessAuthorization(
    args: GetCollectorDataAccessAuthorizationCommandInput,
    cb: (err: any, data?: GetCollectorDataAccessAuthorizationCommandOutput) => void
  ): void;
  getCollectorDataAccessAuthorization(
    args: GetCollectorDataAccessAuthorizationCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetCollectorDataAccessAuthorizationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnvironmentCommand}
   */
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetEnvironmentCommandOutput>;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;
  getEnvironment(
    args: GetEnvironmentCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIntegrationCommand}
   */
  getIntegration(
    args: GetIntegrationCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetIntegrationCommandOutput>;
  getIntegration(
    args: GetIntegrationCommandInput,
    cb: (err: any, data?: GetIntegrationCommandOutput) => void
  ): void;
  getIntegration(
    args: GetIntegrationCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPackageDecisionCommand}
   */
  getPackageDecision(
    args: GetPackageDecisionCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetPackageDecisionCommandOutput>;
  getPackageDecision(
    args: GetPackageDecisionCommandInput,
    cb: (err: any, data?: GetPackageDecisionCommandOutput) => void
  ): void;
  getPackageDecision(
    args: GetPackageDecisionCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetPackageDecisionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetResourcePolicyCommandOutput>;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSupplyChainManagedPolicyCommand}
   */
  getSupplyChainManagedPolicy(
    args: GetSupplyChainManagedPolicyCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetSupplyChainManagedPolicyCommandOutput>;
  getSupplyChainManagedPolicy(
    args: GetSupplyChainManagedPolicyCommandInput,
    cb: (err: any, data?: GetSupplyChainManagedPolicyCommandOutput) => void
  ): void;
  getSupplyChainManagedPolicy(
    args: GetSupplyChainManagedPolicyCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetSupplyChainManagedPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSupplyChainPolicyCommand}
   */
  getSupplyChainPolicy(
    args: GetSupplyChainPolicyCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetSupplyChainPolicyCommandOutput>;
  getSupplyChainPolicy(
    args: GetSupplyChainPolicyCommandInput,
    cb: (err: any, data?: GetSupplyChainPolicyCommandOutput) => void
  ): void;
  getSupplyChainPolicy(
    args: GetSupplyChainPolicyCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetSupplyChainPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSupplyChainPolicyExceptionCommand}
   */
  getSupplyChainPolicyException(
    args: GetSupplyChainPolicyExceptionCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetSupplyChainPolicyExceptionCommandOutput>;
  getSupplyChainPolicyException(
    args: GetSupplyChainPolicyExceptionCommandInput,
    cb: (err: any, data?: GetSupplyChainPolicyExceptionCommandOutput) => void
  ): void;
  getSupplyChainPolicyException(
    args: GetSupplyChainPolicyExceptionCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetSupplyChainPolicyExceptionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVulnerabilityCommand}
   */
  getVulnerability(
    args: GetVulnerabilityCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<GetVulnerabilityCommandOutput>;
  getVulnerability(
    args: GetVulnerabilityCommandInput,
    cb: (err: any, data?: GetVulnerabilityCommandOutput) => void
  ): void;
  getVulnerability(
    args: GetVulnerabilityCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: GetVulnerabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedCollectorsCommand}
   */
  listAssociatedCollectors(
    args: ListAssociatedCollectorsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListAssociatedCollectorsCommandOutput>;
  listAssociatedCollectors(
    args: ListAssociatedCollectorsCommandInput,
    cb: (err: any, data?: ListAssociatedCollectorsCommandOutput) => void
  ): void;
  listAssociatedCollectors(
    args: ListAssociatedCollectorsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListAssociatedCollectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedEnvironmentsCommand}
   */
  listAssociatedEnvironments(
    args: ListAssociatedEnvironmentsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListAssociatedEnvironmentsCommandOutput>;
  listAssociatedEnvironments(
    args: ListAssociatedEnvironmentsCommandInput,
    cb: (err: any, data?: ListAssociatedEnvironmentsCommandOutput) => void
  ): void;
  listAssociatedEnvironments(
    args: ListAssociatedEnvironmentsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListAssociatedEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeFindingsCommand}
   */
  listCodeFindings(
    args: ListCodeFindingsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListCodeFindingsCommandOutput>;
  listCodeFindings(
    args: ListCodeFindingsCommandInput,
    cb: (err: any, data?: ListCodeFindingsCommandOutput) => void
  ): void;
  listCodeFindings(
    args: ListCodeFindingsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListCodeFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeIssueArtifactsCommand}
   */
  listCodeIssueArtifacts(
    args: ListCodeIssueArtifactsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListCodeIssueArtifactsCommandOutput>;
  listCodeIssueArtifacts(
    args: ListCodeIssueArtifactsCommandInput,
    cb: (err: any, data?: ListCodeIssueArtifactsCommandOutput) => void
  ): void;
  listCodeIssueArtifacts(
    args: ListCodeIssueArtifactsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListCodeIssueArtifactsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeIssuesCommand}
   */
  listCodeIssues(
    args: ListCodeIssuesCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListCodeIssuesCommandOutput>;
  listCodeIssues(
    args: ListCodeIssuesCommandInput,
    cb: (err: any, data?: ListCodeIssuesCommandOutput) => void
  ): void;
  listCodeIssues(
    args: ListCodeIssuesCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListCodeIssuesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeScansCommand}
   */
  listCodeScans(
    args: ListCodeScansCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListCodeScansCommandOutput>;
  listCodeScans(
    args: ListCodeScansCommandInput,
    cb: (err: any, data?: ListCodeScansCommandOutput) => void
  ): void;
  listCodeScans(
    args: ListCodeScansCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListCodeScansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCollectorsCommand}
   */
  listCollectors(): Promise<ListCollectorsCommandOutput>;
  listCollectors(
    args: ListCollectorsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListCollectorsCommandOutput>;
  listCollectors(
    args: ListCollectorsCommandInput,
    cb: (err: any, data?: ListCollectorsCommandOutput) => void
  ): void;
  listCollectors(
    args: ListCollectorsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListCollectorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDecisionEvidenceCommand}
   */
  listDecisionEvidence(
    args: ListDecisionEvidenceCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListDecisionEvidenceCommandOutput>;
  listDecisionEvidence(
    args: ListDecisionEvidenceCommandInput,
    cb: (err: any, data?: ListDecisionEvidenceCommandOutput) => void
  ): void;
  listDecisionEvidence(
    args: ListDecisionEvidenceCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListDecisionEvidenceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEnvironmentsCommand}
   */
  listEnvironments(): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListEnvironmentsCommandOutput>;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;
  listEnvironments(
    args: ListEnvironmentsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListEnvironmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListIntegrationsCommand}
   */
  listIntegrations(): Promise<ListIntegrationsCommandOutput>;
  listIntegrations(
    args: ListIntegrationsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListIntegrationsCommandOutput>;
  listIntegrations(
    args: ListIntegrationsCommandInput,
    cb: (err: any, data?: ListIntegrationsCommandOutput) => void
  ): void;
  listIntegrations(
    args: ListIntegrationsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListIntegrationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPackageDecisionsCommand}
   */
  listPackageDecisions(): Promise<ListPackageDecisionsCommandOutput>;
  listPackageDecisions(
    args: ListPackageDecisionsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPackageDecisionsCommandOutput>;
  listPackageDecisions(
    args: ListPackageDecisionsCommandInput,
    cb: (err: any, data?: ListPackageDecisionsCommandOutput) => void
  ): void;
  listPackageDecisions(
    args: ListPackageDecisionsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPackageDecisionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestActorMessagesCommand}
   */
  listPentestActorMessages(
    args: ListPentestActorMessagesCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestActorMessagesCommandOutput>;
  listPentestActorMessages(
    args: ListPentestActorMessagesCommandInput,
    cb: (err: any, data?: ListPentestActorMessagesCommandOutput) => void
  ): void;
  listPentestActorMessages(
    args: ListPentestActorMessagesCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestActorMessagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestDiscoveredEndpointsCommand}
   */
  listPentestDiscoveredEndpoints(
    args: ListPentestDiscoveredEndpointsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestDiscoveredEndpointsCommandOutput>;
  listPentestDiscoveredEndpoints(
    args: ListPentestDiscoveredEndpointsCommandInput,
    cb: (err: any, data?: ListPentestDiscoveredEndpointsCommandOutput) => void
  ): void;
  listPentestDiscoveredEndpoints(
    args: ListPentestDiscoveredEndpointsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestDiscoveredEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestFindingsCommand}
   */
  listPentestFindings(
    args: ListPentestFindingsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestFindingsCommandOutput>;
  listPentestFindings(
    args: ListPentestFindingsCommandInput,
    cb: (err: any, data?: ListPentestFindingsCommandOutput) => void
  ): void;
  listPentestFindings(
    args: ListPentestFindingsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestIntegratedResourcesCommand}
   */
  listPentestIntegratedResources(
    args: ListPentestIntegratedResourcesCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestIntegratedResourcesCommandOutput>;
  listPentestIntegratedResources(
    args: ListPentestIntegratedResourcesCommandInput,
    cb: (err: any, data?: ListPentestIntegratedResourcesCommandOutput) => void
  ): void;
  listPentestIntegratedResources(
    args: ListPentestIntegratedResourcesCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestIntegratedResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestJobsCommand}
   */
  listPentestJobs(
    args: ListPentestJobsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestJobsCommandOutput>;
  listPentestJobs(
    args: ListPentestJobsCommandInput,
    cb: (err: any, data?: ListPentestJobsCommandOutput) => void
  ): void;
  listPentestJobs(
    args: ListPentestJobsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestJobTasksCommand}
   */
  listPentestJobTasks(
    args: ListPentestJobTasksCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestJobTasksCommandOutput>;
  listPentestJobTasks(
    args: ListPentestJobTasksCommandInput,
    cb: (err: any, data?: ListPentestJobTasksCommandOutput) => void
  ): void;
  listPentestJobTasks(
    args: ListPentestJobTasksCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestJobTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestsCommand}
   */
  listPentests(
    args: ListPentestsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestsCommandOutput>;
  listPentests(
    args: ListPentestsCommandInput,
    cb: (err: any, data?: ListPentestsCommandOutput) => void
  ): void;
  listPentests(
    args: ListPentestsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestThreatModelRunsCommand}
   */
  listPentestThreatModelRuns(
    args: ListPentestThreatModelRunsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestThreatModelRunsCommandOutput>;
  listPentestThreatModelRuns(
    args: ListPentestThreatModelRunsCommandInput,
    cb: (err: any, data?: ListPentestThreatModelRunsCommandOutput) => void
  ): void;
  listPentestThreatModelRuns(
    args: ListPentestThreatModelRunsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestThreatModelRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPentestThreatsCommand}
   */
  listPentestThreats(
    args: ListPentestThreatsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListPentestThreatsCommandOutput>;
  listPentestThreats(
    args: ListPentestThreatsCommandInput,
    cb: (err: any, data?: ListPentestThreatsCommandOutput) => void
  ): void;
  listPentestThreats(
    args: ListPentestThreatsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListPentestThreatsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSupplyChainPoliciesCommand}
   */
  listSupplyChainPolicies(): Promise<ListSupplyChainPoliciesCommandOutput>;
  listSupplyChainPolicies(
    args: ListSupplyChainPoliciesCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListSupplyChainPoliciesCommandOutput>;
  listSupplyChainPolicies(
    args: ListSupplyChainPoliciesCommandInput,
    cb: (err: any, data?: ListSupplyChainPoliciesCommandOutput) => void
  ): void;
  listSupplyChainPolicies(
    args: ListSupplyChainPoliciesCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListSupplyChainPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSupplyChainPolicyExceptionsCommand}
   */
  listSupplyChainPolicyExceptions(): Promise<ListSupplyChainPolicyExceptionsCommandOutput>;
  listSupplyChainPolicyExceptions(
    args: ListSupplyChainPolicyExceptionsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListSupplyChainPolicyExceptionsCommandOutput>;
  listSupplyChainPolicyExceptions(
    args: ListSupplyChainPolicyExceptionsCommandInput,
    cb: (err: any, data?: ListSupplyChainPolicyExceptionsCommandOutput) => void
  ): void;
  listSupplyChainPolicyExceptions(
    args: ListSupplyChainPolicyExceptionsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListSupplyChainPolicyExceptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTargetDomainsCommand}
   */
  listTargetDomains(): Promise<ListTargetDomainsCommandOutput>;
  listTargetDomains(
    args: ListTargetDomainsCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<ListTargetDomainsCommandOutput>;
  listTargetDomains(
    args: ListTargetDomainsCommandInput,
    cb: (err: any, data?: ListTargetDomainsCommandOutput) => void
  ): void;
  listTargetDomains(
    args: ListTargetDomainsCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: ListTargetDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link StartIntegrationAuthorizationCommand}
   */
  startIntegrationAuthorization(
    args: StartIntegrationAuthorizationCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<StartIntegrationAuthorizationCommandOutput>;
  startIntegrationAuthorization(
    args: StartIntegrationAuthorizationCommandInput,
    cb: (err: any, data?: StartIntegrationAuthorizationCommandOutput) => void
  ): void;
  startIntegrationAuthorization(
    args: StartIntegrationAuthorizationCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: StartIntegrationAuthorizationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPentestCodeRemediationCommand}
   */
  startPentestCodeRemediation(
    args: StartPentestCodeRemediationCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<StartPentestCodeRemediationCommandOutput>;
  startPentestCodeRemediation(
    args: StartPentestCodeRemediationCommandInput,
    cb: (err: any, data?: StartPentestCodeRemediationCommandOutput) => void
  ): void;
  startPentestCodeRemediation(
    args: StartPentestCodeRemediationCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: StartPentestCodeRemediationCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPentestJobCommand}
   */
  startPentestJob(
    args: StartPentestJobCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<StartPentestJobCommandOutput>;
  startPentestJob(
    args: StartPentestJobCommandInput,
    cb: (err: any, data?: StartPentestJobCommandOutput) => void
  ): void;
  startPentestJob(
    args: StartPentestJobCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: StartPentestJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPentestThreatModelRunCommand}
   */
  startPentestThreatModelRun(
    args: StartPentestThreatModelRunCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<StartPentestThreatModelRunCommandOutput>;
  startPentestThreatModelRun(
    args: StartPentestThreatModelRunCommandInput,
    cb: (err: any, data?: StartPentestThreatModelRunCommandOutput) => void
  ): void;
  startPentestThreatModelRun(
    args: StartPentestThreatModelRunCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: StartPentestThreatModelRunCommandOutput) => void
  ): void;

  /**
   * @see {@link StopPentestJobCommand}
   */
  stopPentestJob(
    args: StopPentestJobCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<StopPentestJobCommandOutput>;
  stopPentestJob(
    args: StopPentestJobCommandInput,
    cb: (err: any, data?: StopPentestJobCommandOutput) => void
  ): void;
  stopPentestJob(
    args: StopPentestJobCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: StopPentestJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopPentestThreatModelRunCommand}
   */
  stopPentestThreatModelRun(
    args: StopPentestThreatModelRunCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<StopPentestThreatModelRunCommandOutput>;
  stopPentestThreatModelRun(
    args: StopPentestThreatModelRunCommandInput,
    cb: (err: any, data?: StopPentestThreatModelRunCommandOutput) => void
  ): void;
  stopPentestThreatModelRun(
    args: StopPentestThreatModelRunCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: StopPentestThreatModelRunCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCollectorCommand}
   */
  updateCollector(
    args: UpdateCollectorCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdateCollectorCommandOutput>;
  updateCollector(
    args: UpdateCollectorCommandInput,
    cb: (err: any, data?: UpdateCollectorCommandOutput) => void
  ): void;
  updateCollector(
    args: UpdateCollectorCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdateCollectorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEnvironmentCommand}
   */
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdateEnvironmentCommandOutput>;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;
  updateEnvironment(
    args: UpdateEnvironmentCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdateEnvironmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateIntegrationCommand}
   */
  updateIntegration(
    args: UpdateIntegrationCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdateIntegrationCommandOutput>;
  updateIntegration(
    args: UpdateIntegrationCommandInput,
    cb: (err: any, data?: UpdateIntegrationCommandOutput) => void
  ): void;
  updateIntegration(
    args: UpdateIntegrationCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdateIntegrationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePentestCommand}
   */
  updatePentest(
    args: UpdatePentestCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdatePentestCommandOutput>;
  updatePentest(
    args: UpdatePentestCommandInput,
    cb: (err: any, data?: UpdatePentestCommandOutput) => void
  ): void;
  updatePentest(
    args: UpdatePentestCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdatePentestCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePentestFindingCommand}
   */
  updatePentestFinding(
    args: UpdatePentestFindingCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdatePentestFindingCommandOutput>;
  updatePentestFinding(
    args: UpdatePentestFindingCommandInput,
    cb: (err: any, data?: UpdatePentestFindingCommandOutput) => void
  ): void;
  updatePentestFinding(
    args: UpdatePentestFindingCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdatePentestFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePentestIntegratedResourcesCommand}
   */
  updatePentestIntegratedResources(
    args: UpdatePentestIntegratedResourcesCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdatePentestIntegratedResourcesCommandOutput>;
  updatePentestIntegratedResources(
    args: UpdatePentestIntegratedResourcesCommandInput,
    cb: (err: any, data?: UpdatePentestIntegratedResourcesCommandOutput) => void
  ): void;
  updatePentestIntegratedResources(
    args: UpdatePentestIntegratedResourcesCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdatePentestIntegratedResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSupplyChainPolicyCommand}
   */
  updateSupplyChainPolicy(
    args: UpdateSupplyChainPolicyCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdateSupplyChainPolicyCommandOutput>;
  updateSupplyChainPolicy(
    args: UpdateSupplyChainPolicyCommandInput,
    cb: (err: any, data?: UpdateSupplyChainPolicyCommandOutput) => void
  ): void;
  updateSupplyChainPolicy(
    args: UpdateSupplyChainPolicyCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdateSupplyChainPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSupplyChainPolicyExceptionCommand}
   */
  updateSupplyChainPolicyException(
    args: UpdateSupplyChainPolicyExceptionCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdateSupplyChainPolicyExceptionCommandOutput>;
  updateSupplyChainPolicyException(
    args: UpdateSupplyChainPolicyExceptionCommandInput,
    cb: (err: any, data?: UpdateSupplyChainPolicyExceptionCommandOutput) => void
  ): void;
  updateSupplyChainPolicyException(
    args: UpdateSupplyChainPolicyExceptionCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdateSupplyChainPolicyExceptionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTargetDomainCommand}
   */
  updateTargetDomain(
    args: UpdateTargetDomainCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<UpdateTargetDomainCommandOutput>;
  updateTargetDomain(
    args: UpdateTargetDomainCommandInput,
    cb: (err: any, data?: UpdateTargetDomainCommandOutput) => void
  ): void;
  updateTargetDomain(
    args: UpdateTargetDomainCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: UpdateTargetDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link VerifyTargetDomainCommand}
   */
  verifyTargetDomain(
    args: VerifyTargetDomainCommandInput,
    options?: ContinuumRequestOptions
  ): Promise<VerifyTargetDomainCommandOutput>;
  verifyTargetDomain(
    args: VerifyTargetDomainCommandInput,
    cb: (err: any, data?: VerifyTargetDomainCommandOutput) => void
  ): void;
  verifyTargetDomain(
    args: VerifyTargetDomainCommandInput,
    options: ContinuumRequestOptions,
    cb: (err: any, data?: VerifyTargetDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociatedCollectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociatedCollectorsCommandOutput}.
   */
  paginateListAssociatedCollectors(
    args: ListAssociatedCollectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssociatedCollectorsCommandOutput, NonNullable<ListAssociatedCollectorsCommandOutput["associatedCollectors"]>[number]>;

  /**
   * @see {@link ListAssociatedEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociatedEnvironmentsCommandOutput}.
   */
  paginateListAssociatedEnvironments(
    args: ListAssociatedEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssociatedEnvironmentsCommandOutput, NonNullable<ListAssociatedEnvironmentsCommandOutput["associatedEnvironments"]>[number]>;

  /**
   * @see {@link ListCodeFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeFindingsCommandOutput}.
   */
  paginateListCodeFindings(
    args: ListCodeFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodeFindingsCommandOutput, NonNullable<ListCodeFindingsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListCodeIssueArtifactsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeIssueArtifactsCommandOutput}.
   */
  paginateListCodeIssueArtifacts(
    args: ListCodeIssueArtifactsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodeIssueArtifactsCommandOutput, NonNullable<ListCodeIssueArtifactsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListCodeIssuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeIssuesCommandOutput}.
   */
  paginateListCodeIssues(
    args: ListCodeIssuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodeIssuesCommandOutput, NonNullable<ListCodeIssuesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListCodeScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeScansCommandOutput}.
   */
  paginateListCodeScans(
    args: ListCodeScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodeScansCommandOutput, NonNullable<ListCodeScansCommandOutput["scans"]>[number]>;

  /**
   * @see {@link ListDecisionEvidenceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDecisionEvidenceCommandOutput}.
   */
  paginateListDecisionEvidence(
    args: ListDecisionEvidenceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDecisionEvidenceCommandOutput, NonNullable<ListDecisionEvidenceCommandOutput["evidence"]>[number]>;

  /**
   * @see {@link ListEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentsCommandOutput}.
   */
  paginateListEnvironments(
    args?: ListEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListIntegrationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIntegrationsCommandOutput}.
   */
  paginateListIntegrations(
    args?: ListIntegrationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListIntegrationsCommandOutput, NonNullable<ListIntegrationsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListPackageDecisionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPackageDecisionsCommandOutput}.
   */
  paginateListPackageDecisions(
    args?: ListPackageDecisionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPackageDecisionsCommandOutput, NonNullable<ListPackageDecisionsCommandOutput["decisions"]>[number]>;

  /**
   * @see {@link ListPentestActorMessagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestActorMessagesCommandOutput}.
   */
  paginateListPentestActorMessages(
    args: ListPentestActorMessagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestActorMessagesCommandOutput, NonNullable<ListPentestActorMessagesCommandOutput["messages"]>[number]>;

  /**
   * @see {@link ListPentestDiscoveredEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestDiscoveredEndpointsCommandOutput}.
   */
  paginateListPentestDiscoveredEndpoints(
    args: ListPentestDiscoveredEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestDiscoveredEndpointsCommandOutput, NonNullable<ListPentestDiscoveredEndpointsCommandOutput["discoveredEndpoints"]>[number]>;

  /**
   * @see {@link ListPentestFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestFindingsCommandOutput}.
   */
  paginateListPentestFindings(
    args: ListPentestFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestFindingsCommandOutput, NonNullable<ListPentestFindingsCommandOutput["findingsSummaries"]>[number]>;

  /**
   * @see {@link ListPentestIntegratedResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestIntegratedResourcesCommandOutput}.
   */
  paginateListPentestIntegratedResources(
    args: ListPentestIntegratedResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestIntegratedResourcesCommandOutput, NonNullable<ListPentestIntegratedResourcesCommandOutput["integratedResourceSummaries"]>[number]>;

  /**
   * @see {@link ListPentestJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestJobsCommandOutput}.
   */
  paginateListPentestJobs(
    args: ListPentestJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestJobsCommandOutput, NonNullable<ListPentestJobsCommandOutput["pentestJobSummaries"]>[number]>;

  /**
   * @see {@link ListPentestJobTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestJobTasksCommandOutput}.
   */
  paginateListPentestJobTasks(
    args: ListPentestJobTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestJobTasksCommandOutput, NonNullable<ListPentestJobTasksCommandOutput["taskSummaries"]>[number]>;

  /**
   * @see {@link ListPentestsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestsCommandOutput}.
   */
  paginateListPentests(
    args: ListPentestsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestsCommandOutput, NonNullable<ListPentestsCommandOutput["pentestSummaries"]>[number]>;

  /**
   * @see {@link ListPentestThreatModelRunsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestThreatModelRunsCommandOutput}.
   */
  paginateListPentestThreatModelRuns(
    args: ListPentestThreatModelRunsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestThreatModelRunsCommandOutput, NonNullable<ListPentestThreatModelRunsCommandOutput["pentestThreatModelRunSummaries"]>[number]>;

  /**
   * @see {@link ListPentestThreatsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPentestThreatsCommandOutput}.
   */
  paginateListPentestThreats(
    args: ListPentestThreatsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPentestThreatsCommandOutput, NonNullable<ListPentestThreatsCommandOutput["threats"]>[number]>;

  /**
   * @see {@link ListSupplyChainPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSupplyChainPoliciesCommandOutput}.
   */
  paginateListSupplyChainPolicies(
    args?: ListSupplyChainPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSupplyChainPoliciesCommandOutput, NonNullable<ListSupplyChainPoliciesCommandOutput["policies"]>[number]>;

  /**
   * @see {@link ListSupplyChainPolicyExceptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSupplyChainPolicyExceptionsCommandOutput}.
   */
  paginateListSupplyChainPolicyExceptions(
    args?: ListSupplyChainPolicyExceptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSupplyChainPolicyExceptionsCommandOutput, NonNullable<ListSupplyChainPolicyExceptionsCommandOutput["exceptions"]>[number]>;

  /**
   * @see {@link ListTargetDomainsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTargetDomainsCommandOutput}.
   */
  paginateListTargetDomains(
    args?: ListTargetDomainsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTargetDomainsCommandOutput, NonNullable<ListTargetDomainsCommandOutput["targetDomainSummaries"]>[number]>;

  /**
   * @see {@link GetCodeScanCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCodeScanSucceeded(
    args: GetCodeScanCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Continuum>, "client">
  ): Promise<WaiterResult<GetCodeScanCommandOutput>>;
}

/**
 * AWS Continuum finds, validates, prioritizes, and remediates code vulnerabilities across the source repositories and AWS resources in
 * your environments. Continuum ingests security findings, confirms which ones are genuinely exploitable, ranks them by risk, and produces
 * patches you can review and apply.
 *
 * An *environment* is the unit of analysis in AWS Continuum. It brings together the code sources you select from your integrations, an
 * operating policy that governs scanning and patch creation, and the state of the work Continuum performs. An *integration* connects an
 * environment to an external source provider, such as GitHub or Amazon S3. A *collector* registers AWS Config in your account and
 * forwards infrastructure state to the environments it is associated with.
 *
 * As Continuum processes an environment, it records *scans*, *findings*, and *issues*. A scan builds the selected source and analyzes it.
 * A finding is a single reported vulnerability, which Continuum validates for exploitability. A confirmed finding is promoted into an
 * issue, a remediation work item that carries severity, validation evidence, and the patches Continuum produces to resolve it.
 *
 * This API reference describes the operations and data types for AWS Continuum.
 *
 * For more information, see the [AWS Continuum User
 * Guide](https://docs.aws.amazon.com/continuum/latest/userguide/what-is-continuum.html). For information about service quotas, see
 * [Quotas](https://docs.aws.amazon.com/continuum/latest/userguide/quotas.html).
 *
 * @public
 */
export class Continuum extends ContinuumClient implements Continuum {}
createAggregatedClient(commands, Continuum, { paginators, waiters });
