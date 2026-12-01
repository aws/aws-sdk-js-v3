// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AssociateCollectorCommandInput,
  type AssociateCollectorCommandOutput,
  AssociateCollectorCommand,
} from "./commands/AssociateCollectorCommand";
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
  type UpdateSupplyChainPolicyCommandInput,
  type UpdateSupplyChainPolicyCommandOutput,
  UpdateSupplyChainPolicyCommand,
} from "./commands/UpdateSupplyChainPolicyCommand";
import {
  type UpdateSupplyChainPolicyExceptionCommandInput,
  type UpdateSupplyChainPolicyExceptionCommandOutput,
  UpdateSupplyChainPolicyExceptionCommand,
} from "./commands/UpdateSupplyChainPolicyExceptionCommand";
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
import { paginateListSupplyChainPolicies } from "./pagination/ListSupplyChainPoliciesPaginator";
import { paginateListSupplyChainPolicyExceptions } from "./pagination/ListSupplyChainPolicyExceptionsPaginator";
import { waitUntilCodeScanSucceeded } from "./waiters/waitForCodeScanSucceeded";

const commands = {
  AssociateCollectorCommand,
  CreateCodeFindingCommand,
  CreateCodeScanCommand,
  CreateCollectorCommand,
  CreateEnvironmentCommand,
  CreateIntegrationCommand,
  CreatePackageDecisionCommand,
  CreateSupplyChainPolicyCommand,
  CreateSupplyChainPolicyExceptionCommand,
  DeleteCollectorCommand,
  DeleteEnvironmentCommand,
  DeleteIntegrationCommand,
  DeleteSupplyChainPolicyCommand,
  DeleteSupplyChainPolicyExceptionCommand,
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
  ListSupplyChainPoliciesCommand,
  ListSupplyChainPolicyExceptionsCommand,
  ListTagsForResourceCommand,
  PutResourcePolicyCommand,
  StartIntegrationAuthorizationCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateCollectorCommand,
  UpdateEnvironmentCommand,
  UpdateIntegrationCommand,
  UpdateSupplyChainPolicyCommand,
  UpdateSupplyChainPolicyExceptionCommand,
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
  paginateListSupplyChainPolicies,
  paginateListSupplyChainPolicyExceptions,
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
   * @see {@link ListAssociatedCollectorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociatedCollectorsCommandOutput}.
   */
  paginateListAssociatedCollectors(
    args: ListAssociatedCollectorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListAssociatedCollectorsCommandOutput>;

  /**
   * @see {@link ListAssociatedEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociatedEnvironmentsCommandOutput}.
   */
  paginateListAssociatedEnvironments(
    args: ListAssociatedEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListAssociatedEnvironmentsCommandOutput>;

  /**
   * @see {@link ListCodeFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeFindingsCommandOutput}.
   */
  paginateListCodeFindings(
    args: ListCodeFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListCodeFindingsCommandOutput>;

  /**
   * @see {@link ListCodeIssueArtifactsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeIssueArtifactsCommandOutput}.
   */
  paginateListCodeIssueArtifacts(
    args: ListCodeIssueArtifactsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListCodeIssueArtifactsCommandOutput>;

  /**
   * @see {@link ListCodeIssuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeIssuesCommandOutput}.
   */
  paginateListCodeIssues(
    args: ListCodeIssuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListCodeIssuesCommandOutput>;

  /**
   * @see {@link ListCodeScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeScansCommandOutput}.
   */
  paginateListCodeScans(
    args: ListCodeScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListCodeScansCommandOutput>;

  /**
   * @see {@link ListDecisionEvidenceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDecisionEvidenceCommandOutput}.
   */
  paginateListDecisionEvidence(
    args: ListDecisionEvidenceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDecisionEvidenceCommandOutput>;

  /**
   * @see {@link ListEnvironmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEnvironmentsCommandOutput}.
   */
  paginateListEnvironments(
    args?: ListEnvironmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEnvironmentsCommandOutput>;

  /**
   * @see {@link ListIntegrationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListIntegrationsCommandOutput}.
   */
  paginateListIntegrations(
    args?: ListIntegrationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListIntegrationsCommandOutput>;

  /**
   * @see {@link ListPackageDecisionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPackageDecisionsCommandOutput}.
   */
  paginateListPackageDecisions(
    args?: ListPackageDecisionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListPackageDecisionsCommandOutput>;

  /**
   * @see {@link ListSupplyChainPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSupplyChainPoliciesCommandOutput}.
   */
  paginateListSupplyChainPolicies(
    args?: ListSupplyChainPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListSupplyChainPoliciesCommandOutput>;

  /**
   * @see {@link ListSupplyChainPolicyExceptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSupplyChainPolicyExceptionsCommandOutput}.
   */
  paginateListSupplyChainPolicyExceptions(
    args?: ListSupplyChainPolicyExceptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListSupplyChainPolicyExceptionsCommandOutput>;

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
 * AWS Continuum finds, validates, prioritizes, and remediates code vulnerabilities across the source repositories and AWS resources in your environments.
 * @public
 */
export class Continuum extends ContinuumClient implements Continuum {}
createAggregatedClient(commands, Continuum, { paginators, waiters });
