// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
  WaiterConfiguration,
} from "@smithy/types";

import { CloudFormationClient } from "./CloudFormationClient";
import {
  type ActivateOrganizationsAccessCommandInput,
  type ActivateOrganizationsAccessCommandOutput,
  ActivateOrganizationsAccessCommand,
} from "./commands/ActivateOrganizationsAccessCommand";
import {
  type ActivateTypeCommandInput,
  type ActivateTypeCommandOutput,
  ActivateTypeCommand,
} from "./commands/ActivateTypeCommand";
import {
  type BatchDescribeTypeConfigurationsCommandInput,
  type BatchDescribeTypeConfigurationsCommandOutput,
  BatchDescribeTypeConfigurationsCommand,
} from "./commands/BatchDescribeTypeConfigurationsCommand";
import {
  type CancelUpdateStackCommandInput,
  type CancelUpdateStackCommandOutput,
  CancelUpdateStackCommand,
} from "./commands/CancelUpdateStackCommand";
import {
  type ContinueUpdateRollbackCommandInput,
  type ContinueUpdateRollbackCommandOutput,
  ContinueUpdateRollbackCommand,
} from "./commands/ContinueUpdateRollbackCommand";
import {
  type CreateChangeSetCommandInput,
  type CreateChangeSetCommandOutput,
  CreateChangeSetCommand,
} from "./commands/CreateChangeSetCommand";
import {
  type CreateGeneratedTemplateCommandInput,
  type CreateGeneratedTemplateCommandOutput,
  CreateGeneratedTemplateCommand,
} from "./commands/CreateGeneratedTemplateCommand";
import {
  type CreateStackCommandInput,
  type CreateStackCommandOutput,
  CreateStackCommand,
} from "./commands/CreateStackCommand";
import {
  type CreateStackInstancesCommandInput,
  type CreateStackInstancesCommandOutput,
  CreateStackInstancesCommand,
} from "./commands/CreateStackInstancesCommand";
import {
  type CreateStackRefactorCommandInput,
  type CreateStackRefactorCommandOutput,
  CreateStackRefactorCommand,
} from "./commands/CreateStackRefactorCommand";
import {
  type CreateStackSetCommandInput,
  type CreateStackSetCommandOutput,
  CreateStackSetCommand,
} from "./commands/CreateStackSetCommand";
import {
  type DeactivateOrganizationsAccessCommandInput,
  type DeactivateOrganizationsAccessCommandOutput,
  DeactivateOrganizationsAccessCommand,
} from "./commands/DeactivateOrganizationsAccessCommand";
import {
  type DeactivateTypeCommandInput,
  type DeactivateTypeCommandOutput,
  DeactivateTypeCommand,
} from "./commands/DeactivateTypeCommand";
import {
  type DeleteChangeSetCommandInput,
  type DeleteChangeSetCommandOutput,
  DeleteChangeSetCommand,
} from "./commands/DeleteChangeSetCommand";
import {
  type DeleteGeneratedTemplateCommandInput,
  type DeleteGeneratedTemplateCommandOutput,
  DeleteGeneratedTemplateCommand,
} from "./commands/DeleteGeneratedTemplateCommand";
import {
  type DeleteStackCommandInput,
  type DeleteStackCommandOutput,
  DeleteStackCommand,
} from "./commands/DeleteStackCommand";
import {
  type DeleteStackInstancesCommandInput,
  type DeleteStackInstancesCommandOutput,
  DeleteStackInstancesCommand,
} from "./commands/DeleteStackInstancesCommand";
import {
  type DeleteStackSetCommandInput,
  type DeleteStackSetCommandOutput,
  DeleteStackSetCommand,
} from "./commands/DeleteStackSetCommand";
import {
  type DeleteTypePolicyCommandInput,
  type DeleteTypePolicyCommandOutput,
  DeleteTypePolicyCommand,
} from "./commands/DeleteTypePolicyCommand";
import {
  type DeregisterTypeCommandInput,
  type DeregisterTypeCommandOutput,
  DeregisterTypeCommand,
} from "./commands/DeregisterTypeCommand";
import {
  type DescribeAccountLimitsCommandInput,
  type DescribeAccountLimitsCommandOutput,
  DescribeAccountLimitsCommand,
} from "./commands/DescribeAccountLimitsCommand";
import {
  type DescribeChangeSetCommandInput,
  type DescribeChangeSetCommandOutput,
  DescribeChangeSetCommand,
} from "./commands/DescribeChangeSetCommand";
import {
  type DescribeChangeSetHooksCommandInput,
  type DescribeChangeSetHooksCommandOutput,
  DescribeChangeSetHooksCommand,
} from "./commands/DescribeChangeSetHooksCommand";
import {
  type DescribeEventsCommandInput,
  type DescribeEventsCommandOutput,
  DescribeEventsCommand,
} from "./commands/DescribeEventsCommand";
import {
  type DescribeGeneratedTemplateCommandInput,
  type DescribeGeneratedTemplateCommandOutput,
  DescribeGeneratedTemplateCommand,
} from "./commands/DescribeGeneratedTemplateCommand";
import {
  type DescribeOrganizationsAccessCommandInput,
  type DescribeOrganizationsAccessCommandOutput,
  DescribeOrganizationsAccessCommand,
} from "./commands/DescribeOrganizationsAccessCommand";
import {
  type DescribePublisherCommandInput,
  type DescribePublisherCommandOutput,
  DescribePublisherCommand,
} from "./commands/DescribePublisherCommand";
import {
  type DescribeResourceScanCommandInput,
  type DescribeResourceScanCommandOutput,
  DescribeResourceScanCommand,
} from "./commands/DescribeResourceScanCommand";
import {
  type DescribeStackDriftDetectionStatusCommandInput,
  type DescribeStackDriftDetectionStatusCommandOutput,
  DescribeStackDriftDetectionStatusCommand,
} from "./commands/DescribeStackDriftDetectionStatusCommand";
import {
  type DescribeStackEventsCommandInput,
  type DescribeStackEventsCommandOutput,
  DescribeStackEventsCommand,
} from "./commands/DescribeStackEventsCommand";
import {
  type DescribeStackInstanceCommandInput,
  type DescribeStackInstanceCommandOutput,
  DescribeStackInstanceCommand,
} from "./commands/DescribeStackInstanceCommand";
import {
  type DescribeStackRefactorCommandInput,
  type DescribeStackRefactorCommandOutput,
  DescribeStackRefactorCommand,
} from "./commands/DescribeStackRefactorCommand";
import {
  type DescribeStackResourceCommandInput,
  type DescribeStackResourceCommandOutput,
  DescribeStackResourceCommand,
} from "./commands/DescribeStackResourceCommand";
import {
  type DescribeStackResourceDriftsCommandInput,
  type DescribeStackResourceDriftsCommandOutput,
  DescribeStackResourceDriftsCommand,
} from "./commands/DescribeStackResourceDriftsCommand";
import {
  type DescribeStackResourcesCommandInput,
  type DescribeStackResourcesCommandOutput,
  DescribeStackResourcesCommand,
} from "./commands/DescribeStackResourcesCommand";
import {
  type DescribeStacksCommandInput,
  type DescribeStacksCommandOutput,
  DescribeStacksCommand,
} from "./commands/DescribeStacksCommand";
import {
  type DescribeStackSetCommandInput,
  type DescribeStackSetCommandOutput,
  DescribeStackSetCommand,
} from "./commands/DescribeStackSetCommand";
import {
  type DescribeStackSetOperationCommandInput,
  type DescribeStackSetOperationCommandOutput,
  DescribeStackSetOperationCommand,
} from "./commands/DescribeStackSetOperationCommand";
import {
  type DescribeTypeCommandInput,
  type DescribeTypeCommandOutput,
  DescribeTypeCommand,
} from "./commands/DescribeTypeCommand";
import {
  type DescribeTypeRegistrationCommandInput,
  type DescribeTypeRegistrationCommandOutput,
  DescribeTypeRegistrationCommand,
} from "./commands/DescribeTypeRegistrationCommand";
import {
  type DetectStackDriftCommandInput,
  type DetectStackDriftCommandOutput,
  DetectStackDriftCommand,
} from "./commands/DetectStackDriftCommand";
import {
  type DetectStackResourceDriftCommandInput,
  type DetectStackResourceDriftCommandOutput,
  DetectStackResourceDriftCommand,
} from "./commands/DetectStackResourceDriftCommand";
import {
  type DetectStackSetDriftCommandInput,
  type DetectStackSetDriftCommandOutput,
  DetectStackSetDriftCommand,
} from "./commands/DetectStackSetDriftCommand";
import {
  type EstimateTemplateCostCommandInput,
  type EstimateTemplateCostCommandOutput,
  EstimateTemplateCostCommand,
} from "./commands/EstimateTemplateCostCommand";
import {
  type ExecuteChangeSetCommandInput,
  type ExecuteChangeSetCommandOutput,
  ExecuteChangeSetCommand,
} from "./commands/ExecuteChangeSetCommand";
import {
  type ExecuteStackRefactorCommandInput,
  type ExecuteStackRefactorCommandOutput,
  ExecuteStackRefactorCommand,
} from "./commands/ExecuteStackRefactorCommand";
import {
  type GetGeneratedTemplateCommandInput,
  type GetGeneratedTemplateCommandOutput,
  GetGeneratedTemplateCommand,
} from "./commands/GetGeneratedTemplateCommand";
import {
  type GetHookResultCommandInput,
  type GetHookResultCommandOutput,
  GetHookResultCommand,
} from "./commands/GetHookResultCommand";
import {
  type GetStackPolicyCommandInput,
  type GetStackPolicyCommandOutput,
  GetStackPolicyCommand,
} from "./commands/GetStackPolicyCommand";
import {
  type GetTemplateCommandInput,
  type GetTemplateCommandOutput,
  GetTemplateCommand,
} from "./commands/GetTemplateCommand";
import {
  type GetTemplateSummaryCommandInput,
  type GetTemplateSummaryCommandOutput,
  GetTemplateSummaryCommand,
} from "./commands/GetTemplateSummaryCommand";
import {
  type GetTypePolicyCommandInput,
  type GetTypePolicyCommandOutput,
  GetTypePolicyCommand,
} from "./commands/GetTypePolicyCommand";
import {
  type ImportStacksToStackSetCommandInput,
  type ImportStacksToStackSetCommandOutput,
  ImportStacksToStackSetCommand,
} from "./commands/ImportStacksToStackSetCommand";
import {
  type ListChangeSetsCommandInput,
  type ListChangeSetsCommandOutput,
  ListChangeSetsCommand,
} from "./commands/ListChangeSetsCommand";
import {
  type ListExportsCommandInput,
  type ListExportsCommandOutput,
  ListExportsCommand,
} from "./commands/ListExportsCommand";
import {
  type ListGeneratedTemplatesCommandInput,
  type ListGeneratedTemplatesCommandOutput,
  ListGeneratedTemplatesCommand,
} from "./commands/ListGeneratedTemplatesCommand";
import {
  type ListHookResultsCommandInput,
  type ListHookResultsCommandOutput,
  ListHookResultsCommand,
} from "./commands/ListHookResultsCommand";
import {
  type ListImportsCommandInput,
  type ListImportsCommandOutput,
  ListImportsCommand,
} from "./commands/ListImportsCommand";
import {
  type ListResourceScanRelatedResourcesCommandInput,
  type ListResourceScanRelatedResourcesCommandOutput,
  ListResourceScanRelatedResourcesCommand,
} from "./commands/ListResourceScanRelatedResourcesCommand";
import {
  type ListResourceScanResourcesCommandInput,
  type ListResourceScanResourcesCommandOutput,
  ListResourceScanResourcesCommand,
} from "./commands/ListResourceScanResourcesCommand";
import {
  type ListResourceScansCommandInput,
  type ListResourceScansCommandOutput,
  ListResourceScansCommand,
} from "./commands/ListResourceScansCommand";
import {
  type ListStackInstanceResourceDriftsCommandInput,
  type ListStackInstanceResourceDriftsCommandOutput,
  ListStackInstanceResourceDriftsCommand,
} from "./commands/ListStackInstanceResourceDriftsCommand";
import {
  type ListStackInstancesCommandInput,
  type ListStackInstancesCommandOutput,
  ListStackInstancesCommand,
} from "./commands/ListStackInstancesCommand";
import {
  type ListStackRefactorActionsCommandInput,
  type ListStackRefactorActionsCommandOutput,
  ListStackRefactorActionsCommand,
} from "./commands/ListStackRefactorActionsCommand";
import {
  type ListStackRefactorsCommandInput,
  type ListStackRefactorsCommandOutput,
  ListStackRefactorsCommand,
} from "./commands/ListStackRefactorsCommand";
import {
  type ListStackResourcesCommandInput,
  type ListStackResourcesCommandOutput,
  ListStackResourcesCommand,
} from "./commands/ListStackResourcesCommand";
import {
  type ListStacksCommandInput,
  type ListStacksCommandOutput,
  ListStacksCommand,
} from "./commands/ListStacksCommand";
import {
  type ListStackSetAutoDeploymentTargetsCommandInput,
  type ListStackSetAutoDeploymentTargetsCommandOutput,
  ListStackSetAutoDeploymentTargetsCommand,
} from "./commands/ListStackSetAutoDeploymentTargetsCommand";
import {
  type ListStackSetOperationResultsCommandInput,
  type ListStackSetOperationResultsCommandOutput,
  ListStackSetOperationResultsCommand,
} from "./commands/ListStackSetOperationResultsCommand";
import {
  type ListStackSetOperationsCommandInput,
  type ListStackSetOperationsCommandOutput,
  ListStackSetOperationsCommand,
} from "./commands/ListStackSetOperationsCommand";
import {
  type ListStackSetsCommandInput,
  type ListStackSetsCommandOutput,
  ListStackSetsCommand,
} from "./commands/ListStackSetsCommand";
import {
  type ListTypeRegistrationsCommandInput,
  type ListTypeRegistrationsCommandOutput,
  ListTypeRegistrationsCommand,
} from "./commands/ListTypeRegistrationsCommand";
import { type ListTypesCommandInput, type ListTypesCommandOutput, ListTypesCommand } from "./commands/ListTypesCommand";
import {
  type ListTypeVersionsCommandInput,
  type ListTypeVersionsCommandOutput,
  ListTypeVersionsCommand,
} from "./commands/ListTypeVersionsCommand";
import {
  type PublishTypeCommandInput,
  type PublishTypeCommandOutput,
  PublishTypeCommand,
} from "./commands/PublishTypeCommand";
import {
  type PutTypePolicyCommandInput,
  type PutTypePolicyCommandOutput,
  PutTypePolicyCommand,
} from "./commands/PutTypePolicyCommand";
import {
  type RecordHandlerProgressCommandInput,
  type RecordHandlerProgressCommandOutput,
  RecordHandlerProgressCommand,
} from "./commands/RecordHandlerProgressCommand";
import {
  type RegisterPublisherCommandInput,
  type RegisterPublisherCommandOutput,
  RegisterPublisherCommand,
} from "./commands/RegisterPublisherCommand";
import {
  type RegisterTypeCommandInput,
  type RegisterTypeCommandOutput,
  RegisterTypeCommand,
} from "./commands/RegisterTypeCommand";
import {
  type RemoveAliasCommandInput,
  type RemoveAliasCommandOutput,
  RemoveAliasCommand,
} from "./commands/RemoveAliasCommand";
import {
  type RollbackStackCommandInput,
  type RollbackStackCommandOutput,
  RollbackStackCommand,
} from "./commands/RollbackStackCommand";
import { type SetAliasCommandInput, type SetAliasCommandOutput, SetAliasCommand } from "./commands/SetAliasCommand";
import {
  type SetStackPolicyCommandInput,
  type SetStackPolicyCommandOutput,
  SetStackPolicyCommand,
} from "./commands/SetStackPolicyCommand";
import {
  type SetTypeConfigurationCommandInput,
  type SetTypeConfigurationCommandOutput,
  SetTypeConfigurationCommand,
} from "./commands/SetTypeConfigurationCommand";
import {
  type SetTypeDefaultVersionCommandInput,
  type SetTypeDefaultVersionCommandOutput,
  SetTypeDefaultVersionCommand,
} from "./commands/SetTypeDefaultVersionCommand";
import {
  type SignalResourceCommandInput,
  type SignalResourceCommandOutput,
  SignalResourceCommand,
} from "./commands/SignalResourceCommand";
import {
  type StartResourceScanCommandInput,
  type StartResourceScanCommandOutput,
  StartResourceScanCommand,
} from "./commands/StartResourceScanCommand";
import {
  type StopStackSetOperationCommandInput,
  type StopStackSetOperationCommandOutput,
  StopStackSetOperationCommand,
} from "./commands/StopStackSetOperationCommand";
import { type TestTypeCommandInput, type TestTypeCommandOutput, TestTypeCommand } from "./commands/TestTypeCommand";
import {
  type UpdateGeneratedTemplateCommandInput,
  type UpdateGeneratedTemplateCommandOutput,
  UpdateGeneratedTemplateCommand,
} from "./commands/UpdateGeneratedTemplateCommand";
import {
  type UpdateStackCommandInput,
  type UpdateStackCommandOutput,
  UpdateStackCommand,
} from "./commands/UpdateStackCommand";
import {
  type UpdateStackInstancesCommandInput,
  type UpdateStackInstancesCommandOutput,
  UpdateStackInstancesCommand,
} from "./commands/UpdateStackInstancesCommand";
import {
  type UpdateStackSetCommandInput,
  type UpdateStackSetCommandOutput,
  UpdateStackSetCommand,
} from "./commands/UpdateStackSetCommand";
import {
  type UpdateTerminationProtectionCommandInput,
  type UpdateTerminationProtectionCommandOutput,
  UpdateTerminationProtectionCommand,
} from "./commands/UpdateTerminationProtectionCommand";
import {
  type ValidateTemplateCommandInput,
  type ValidateTemplateCommandOutput,
  ValidateTemplateCommand,
} from "./commands/ValidateTemplateCommand";
import type { CloudFormationServiceException } from "./models/CloudFormationServiceException";
import { paginateDescribeAccountLimits } from "./pagination/DescribeAccountLimitsPaginator";
import { paginateDescribeChangeSet } from "./pagination/DescribeChangeSetPaginator";
import { paginateDescribeEvents } from "./pagination/DescribeEventsPaginator";
import { paginateDescribeStackEvents } from "./pagination/DescribeStackEventsPaginator";
import { paginateDescribeStackResourceDrifts } from "./pagination/DescribeStackResourceDriftsPaginator";
import { paginateDescribeStacks } from "./pagination/DescribeStacksPaginator";
import { paginateListChangeSets } from "./pagination/ListChangeSetsPaginator";
import { paginateListExports } from "./pagination/ListExportsPaginator";
import { paginateListGeneratedTemplates } from "./pagination/ListGeneratedTemplatesPaginator";
import { paginateListImports } from "./pagination/ListImportsPaginator";
import { paginateListResourceScanRelatedResources } from "./pagination/ListResourceScanRelatedResourcesPaginator";
import { paginateListResourceScanResources } from "./pagination/ListResourceScanResourcesPaginator";
import { paginateListResourceScans } from "./pagination/ListResourceScansPaginator";
import { paginateListStackInstances } from "./pagination/ListStackInstancesPaginator";
import { paginateListStackRefactorActions } from "./pagination/ListStackRefactorActionsPaginator";
import { paginateListStackRefactors } from "./pagination/ListStackRefactorsPaginator";
import { paginateListStackResources } from "./pagination/ListStackResourcesPaginator";
import { paginateListStackSetOperationResults } from "./pagination/ListStackSetOperationResultsPaginator";
import { paginateListStackSetOperations } from "./pagination/ListStackSetOperationsPaginator";
import { paginateListStackSets } from "./pagination/ListStackSetsPaginator";
import { paginateListStacks } from "./pagination/ListStacksPaginator";
import { paginateListTypeRegistrations } from "./pagination/ListTypeRegistrationsPaginator";
import { paginateListTypes } from "./pagination/ListTypesPaginator";
import { paginateListTypeVersions } from "./pagination/ListTypeVersionsPaginator";
import { waitUntilChangeSetCreateComplete } from "./waiters/waitForChangeSetCreateComplete";
import { waitUntilStackCreateComplete } from "./waiters/waitForStackCreateComplete";
import { waitUntilStackDeleteComplete } from "./waiters/waitForStackDeleteComplete";
import { waitUntilStackExists } from "./waiters/waitForStackExists";
import { waitUntilStackImportComplete } from "./waiters/waitForStackImportComplete";
import { waitUntilStackRefactorCreateComplete } from "./waiters/waitForStackRefactorCreateComplete";
import { waitUntilStackRefactorExecuteComplete } from "./waiters/waitForStackRefactorExecuteComplete";
import { waitUntilStackRollbackComplete } from "./waiters/waitForStackRollbackComplete";
import { waitUntilStackUpdateComplete } from "./waiters/waitForStackUpdateComplete";
import { waitUntilTypeRegistrationComplete } from "./waiters/waitForTypeRegistrationComplete";

const commands = {
  ActivateOrganizationsAccessCommand,
  ActivateTypeCommand,
  BatchDescribeTypeConfigurationsCommand,
  CancelUpdateStackCommand,
  ContinueUpdateRollbackCommand,
  CreateChangeSetCommand,
  CreateGeneratedTemplateCommand,
  CreateStackCommand,
  CreateStackInstancesCommand,
  CreateStackRefactorCommand,
  CreateStackSetCommand,
  DeactivateOrganizationsAccessCommand,
  DeactivateTypeCommand,
  DeleteChangeSetCommand,
  DeleteGeneratedTemplateCommand,
  DeleteStackCommand,
  DeleteStackInstancesCommand,
  DeleteStackSetCommand,
  DeleteTypePolicyCommand,
  DeregisterTypeCommand,
  DescribeAccountLimitsCommand,
  DescribeChangeSetCommand,
  DescribeChangeSetHooksCommand,
  DescribeEventsCommand,
  DescribeGeneratedTemplateCommand,
  DescribeOrganizationsAccessCommand,
  DescribePublisherCommand,
  DescribeResourceScanCommand,
  DescribeStackDriftDetectionStatusCommand,
  DescribeStackEventsCommand,
  DescribeStackInstanceCommand,
  DescribeStackRefactorCommand,
  DescribeStackResourceCommand,
  DescribeStackResourceDriftsCommand,
  DescribeStackResourcesCommand,
  DescribeStacksCommand,
  DescribeStackSetCommand,
  DescribeStackSetOperationCommand,
  DescribeTypeCommand,
  DescribeTypeRegistrationCommand,
  DetectStackDriftCommand,
  DetectStackResourceDriftCommand,
  DetectStackSetDriftCommand,
  EstimateTemplateCostCommand,
  ExecuteChangeSetCommand,
  ExecuteStackRefactorCommand,
  GetGeneratedTemplateCommand,
  GetHookResultCommand,
  GetStackPolicyCommand,
  GetTemplateCommand,
  GetTemplateSummaryCommand,
  GetTypePolicyCommand,
  ImportStacksToStackSetCommand,
  ListChangeSetsCommand,
  ListExportsCommand,
  ListGeneratedTemplatesCommand,
  ListHookResultsCommand,
  ListImportsCommand,
  ListResourceScanRelatedResourcesCommand,
  ListResourceScanResourcesCommand,
  ListResourceScansCommand,
  ListStackInstanceResourceDriftsCommand,
  ListStackInstancesCommand,
  ListStackRefactorActionsCommand,
  ListStackRefactorsCommand,
  ListStackResourcesCommand,
  ListStacksCommand,
  ListStackSetAutoDeploymentTargetsCommand,
  ListStackSetOperationResultsCommand,
  ListStackSetOperationsCommand,
  ListStackSetsCommand,
  ListTypeRegistrationsCommand,
  ListTypesCommand,
  ListTypeVersionsCommand,
  PublishTypeCommand,
  PutTypePolicyCommand,
  RecordHandlerProgressCommand,
  RegisterPublisherCommand,
  RegisterTypeCommand,
  RemoveAliasCommand,
  RollbackStackCommand,
  SetAliasCommand,
  SetStackPolicyCommand,
  SetTypeConfigurationCommand,
  SetTypeDefaultVersionCommand,
  SignalResourceCommand,
  StartResourceScanCommand,
  StopStackSetOperationCommand,
  TestTypeCommand,
  UpdateGeneratedTemplateCommand,
  UpdateStackCommand,
  UpdateStackInstancesCommand,
  UpdateStackSetCommand,
  UpdateTerminationProtectionCommand,
  ValidateTemplateCommand,
};
const paginators = {
  paginateDescribeAccountLimits,
  paginateDescribeChangeSet,
  paginateDescribeEvents,
  paginateDescribeStackEvents,
  paginateDescribeStackResourceDrifts,
  paginateDescribeStacks,
  paginateListChangeSets,
  paginateListExports,
  paginateListGeneratedTemplates,
  paginateListImports,
  paginateListResourceScanRelatedResources,
  paginateListResourceScanResources,
  paginateListResourceScans,
  paginateListStackInstances,
  paginateListStackRefactorActions,
  paginateListStackRefactors,
  paginateListStackResources,
  paginateListStacks,
  paginateListStackSetOperationResults,
  paginateListStackSetOperations,
  paginateListStackSets,
  paginateListTypeRegistrations,
  paginateListTypes,
  paginateListTypeVersions,
};
const waiters = {
  waitUntilChangeSetCreateComplete,
  waitUntilStackRefactorCreateComplete,
  waitUntilStackRefactorExecuteComplete,
  waitUntilStackCreateComplete,
  waitUntilStackDeleteComplete,
  waitUntilStackExists,
  waitUntilStackImportComplete,
  waitUntilStackRollbackComplete,
  waitUntilStackUpdateComplete,
  waitUntilTypeRegistrationComplete,
};

/**
 * @public
 */
export interface CloudFormationRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CloudFormation {
  /**
   * @see {@link ActivateOrganizationsAccessCommand}
   */
  activateOrganizationsAccess(): Promise<ActivateOrganizationsAccessCommandOutput>;
  activateOrganizationsAccess(
    args: ActivateOrganizationsAccessCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ActivateOrganizationsAccessCommandOutput>;
  activateOrganizationsAccess(
    args: ActivateOrganizationsAccessCommandInput,
    cb: (err: any, data?: ActivateOrganizationsAccessCommandOutput) => void
  ): void;
  activateOrganizationsAccess(
    args: ActivateOrganizationsAccessCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ActivateOrganizationsAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link ActivateTypeCommand}
   */
  activateType(): Promise<ActivateTypeCommandOutput>;
  activateType(
    args: ActivateTypeCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ActivateTypeCommandOutput>;
  activateType(
    args: ActivateTypeCommandInput,
    cb: (err: any, data?: ActivateTypeCommandOutput) => void
  ): void;
  activateType(
    args: ActivateTypeCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ActivateTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDescribeTypeConfigurationsCommand}
   */
  batchDescribeTypeConfigurations(
    args: BatchDescribeTypeConfigurationsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<BatchDescribeTypeConfigurationsCommandOutput>;
  batchDescribeTypeConfigurations(
    args: BatchDescribeTypeConfigurationsCommandInput,
    cb: (err: any, data?: BatchDescribeTypeConfigurationsCommandOutput) => void
  ): void;
  batchDescribeTypeConfigurations(
    args: BatchDescribeTypeConfigurationsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: BatchDescribeTypeConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelUpdateStackCommand}
   */
  cancelUpdateStack(
    args: CancelUpdateStackCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<CancelUpdateStackCommandOutput>;
  cancelUpdateStack(
    args: CancelUpdateStackCommandInput,
    cb: (err: any, data?: CancelUpdateStackCommandOutput) => void
  ): void;
  cancelUpdateStack(
    args: CancelUpdateStackCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: CancelUpdateStackCommandOutput) => void
  ): void;

  /**
   * @see {@link ContinueUpdateRollbackCommand}
   */
  continueUpdateRollback(
    args: ContinueUpdateRollbackCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ContinueUpdateRollbackCommandOutput>;
  continueUpdateRollback(
    args: ContinueUpdateRollbackCommandInput,
    cb: (err: any, data?: ContinueUpdateRollbackCommandOutput) => void
  ): void;
  continueUpdateRollback(
    args: ContinueUpdateRollbackCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ContinueUpdateRollbackCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateChangeSetCommand}
   */
  createChangeSet(
    args: CreateChangeSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<CreateChangeSetCommandOutput>;
  createChangeSet(
    args: CreateChangeSetCommandInput,
    cb: (err: any, data?: CreateChangeSetCommandOutput) => void
  ): void;
  createChangeSet(
    args: CreateChangeSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: CreateChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGeneratedTemplateCommand}
   */
  createGeneratedTemplate(
    args: CreateGeneratedTemplateCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<CreateGeneratedTemplateCommandOutput>;
  createGeneratedTemplate(
    args: CreateGeneratedTemplateCommandInput,
    cb: (err: any, data?: CreateGeneratedTemplateCommandOutput) => void
  ): void;
  createGeneratedTemplate(
    args: CreateGeneratedTemplateCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: CreateGeneratedTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStackCommand}
   */
  createStack(
    args: CreateStackCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<CreateStackCommandOutput>;
  createStack(
    args: CreateStackCommandInput,
    cb: (err: any, data?: CreateStackCommandOutput) => void
  ): void;
  createStack(
    args: CreateStackCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: CreateStackCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStackInstancesCommand}
   */
  createStackInstances(
    args: CreateStackInstancesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<CreateStackInstancesCommandOutput>;
  createStackInstances(
    args: CreateStackInstancesCommandInput,
    cb: (err: any, data?: CreateStackInstancesCommandOutput) => void
  ): void;
  createStackInstances(
    args: CreateStackInstancesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: CreateStackInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStackRefactorCommand}
   */
  createStackRefactor(
    args: CreateStackRefactorCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<CreateStackRefactorCommandOutput>;
  createStackRefactor(
    args: CreateStackRefactorCommandInput,
    cb: (err: any, data?: CreateStackRefactorCommandOutput) => void
  ): void;
  createStackRefactor(
    args: CreateStackRefactorCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: CreateStackRefactorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStackSetCommand}
   */
  createStackSet(
    args: CreateStackSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<CreateStackSetCommandOutput>;
  createStackSet(
    args: CreateStackSetCommandInput,
    cb: (err: any, data?: CreateStackSetCommandOutput) => void
  ): void;
  createStackSet(
    args: CreateStackSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: CreateStackSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeactivateOrganizationsAccessCommand}
   */
  deactivateOrganizationsAccess(): Promise<DeactivateOrganizationsAccessCommandOutput>;
  deactivateOrganizationsAccess(
    args: DeactivateOrganizationsAccessCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeactivateOrganizationsAccessCommandOutput>;
  deactivateOrganizationsAccess(
    args: DeactivateOrganizationsAccessCommandInput,
    cb: (err: any, data?: DeactivateOrganizationsAccessCommandOutput) => void
  ): void;
  deactivateOrganizationsAccess(
    args: DeactivateOrganizationsAccessCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeactivateOrganizationsAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DeactivateTypeCommand}
   */
  deactivateType(): Promise<DeactivateTypeCommandOutput>;
  deactivateType(
    args: DeactivateTypeCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeactivateTypeCommandOutput>;
  deactivateType(
    args: DeactivateTypeCommandInput,
    cb: (err: any, data?: DeactivateTypeCommandOutput) => void
  ): void;
  deactivateType(
    args: DeactivateTypeCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeactivateTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteChangeSetCommand}
   */
  deleteChangeSet(
    args: DeleteChangeSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeleteChangeSetCommandOutput>;
  deleteChangeSet(
    args: DeleteChangeSetCommandInput,
    cb: (err: any, data?: DeleteChangeSetCommandOutput) => void
  ): void;
  deleteChangeSet(
    args: DeleteChangeSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeleteChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGeneratedTemplateCommand}
   */
  deleteGeneratedTemplate(
    args: DeleteGeneratedTemplateCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeleteGeneratedTemplateCommandOutput>;
  deleteGeneratedTemplate(
    args: DeleteGeneratedTemplateCommandInput,
    cb: (err: any, data?: DeleteGeneratedTemplateCommandOutput) => void
  ): void;
  deleteGeneratedTemplate(
    args: DeleteGeneratedTemplateCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeleteGeneratedTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStackCommand}
   */
  deleteStack(
    args: DeleteStackCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeleteStackCommandOutput>;
  deleteStack(
    args: DeleteStackCommandInput,
    cb: (err: any, data?: DeleteStackCommandOutput) => void
  ): void;
  deleteStack(
    args: DeleteStackCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeleteStackCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStackInstancesCommand}
   */
  deleteStackInstances(
    args: DeleteStackInstancesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeleteStackInstancesCommandOutput>;
  deleteStackInstances(
    args: DeleteStackInstancesCommandInput,
    cb: (err: any, data?: DeleteStackInstancesCommandOutput) => void
  ): void;
  deleteStackInstances(
    args: DeleteStackInstancesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeleteStackInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStackSetCommand}
   */
  deleteStackSet(
    args: DeleteStackSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeleteStackSetCommandOutput>;
  deleteStackSet(
    args: DeleteStackSetCommandInput,
    cb: (err: any, data?: DeleteStackSetCommandOutput) => void
  ): void;
  deleteStackSet(
    args: DeleteStackSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeleteStackSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTypePolicyCommand}
   */
  deleteTypePolicy(
    args: DeleteTypePolicyCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeleteTypePolicyCommandOutput>;
  deleteTypePolicy(
    args: DeleteTypePolicyCommandInput,
    cb: (err: any, data?: DeleteTypePolicyCommandOutput) => void
  ): void;
  deleteTypePolicy(
    args: DeleteTypePolicyCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeleteTypePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterTypeCommand}
   */
  deregisterType(): Promise<DeregisterTypeCommandOutput>;
  deregisterType(
    args: DeregisterTypeCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DeregisterTypeCommandOutput>;
  deregisterType(
    args: DeregisterTypeCommandInput,
    cb: (err: any, data?: DeregisterTypeCommandOutput) => void
  ): void;
  deregisterType(
    args: DeregisterTypeCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DeregisterTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountLimitsCommand}
   */
  describeAccountLimits(): Promise<DescribeAccountLimitsCommandOutput>;
  describeAccountLimits(
    args: DescribeAccountLimitsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeAccountLimitsCommandOutput>;
  describeAccountLimits(
    args: DescribeAccountLimitsCommandInput,
    cb: (err: any, data?: DescribeAccountLimitsCommandOutput) => void
  ): void;
  describeAccountLimits(
    args: DescribeAccountLimitsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeAccountLimitsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeChangeSetCommand}
   */
  describeChangeSet(
    args: DescribeChangeSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeChangeSetCommandOutput>;
  describeChangeSet(
    args: DescribeChangeSetCommandInput,
    cb: (err: any, data?: DescribeChangeSetCommandOutput) => void
  ): void;
  describeChangeSet(
    args: DescribeChangeSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeChangeSetHooksCommand}
   */
  describeChangeSetHooks(
    args: DescribeChangeSetHooksCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeChangeSetHooksCommandOutput>;
  describeChangeSetHooks(
    args: DescribeChangeSetHooksCommandInput,
    cb: (err: any, data?: DescribeChangeSetHooksCommandOutput) => void
  ): void;
  describeChangeSetHooks(
    args: DescribeChangeSetHooksCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeChangeSetHooksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEventsCommand}
   */
  describeEvents(): Promise<DescribeEventsCommandOutput>;
  describeEvents(
    args: DescribeEventsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeEventsCommandOutput>;
  describeEvents(
    args: DescribeEventsCommandInput,
    cb: (err: any, data?: DescribeEventsCommandOutput) => void
  ): void;
  describeEvents(
    args: DescribeEventsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGeneratedTemplateCommand}
   */
  describeGeneratedTemplate(
    args: DescribeGeneratedTemplateCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeGeneratedTemplateCommandOutput>;
  describeGeneratedTemplate(
    args: DescribeGeneratedTemplateCommandInput,
    cb: (err: any, data?: DescribeGeneratedTemplateCommandOutput) => void
  ): void;
  describeGeneratedTemplate(
    args: DescribeGeneratedTemplateCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeGeneratedTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOrganizationsAccessCommand}
   */
  describeOrganizationsAccess(): Promise<DescribeOrganizationsAccessCommandOutput>;
  describeOrganizationsAccess(
    args: DescribeOrganizationsAccessCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeOrganizationsAccessCommandOutput>;
  describeOrganizationsAccess(
    args: DescribeOrganizationsAccessCommandInput,
    cb: (err: any, data?: DescribeOrganizationsAccessCommandOutput) => void
  ): void;
  describeOrganizationsAccess(
    args: DescribeOrganizationsAccessCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeOrganizationsAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePublisherCommand}
   */
  describePublisher(): Promise<DescribePublisherCommandOutput>;
  describePublisher(
    args: DescribePublisherCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribePublisherCommandOutput>;
  describePublisher(
    args: DescribePublisherCommandInput,
    cb: (err: any, data?: DescribePublisherCommandOutput) => void
  ): void;
  describePublisher(
    args: DescribePublisherCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribePublisherCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeResourceScanCommand}
   */
  describeResourceScan(
    args: DescribeResourceScanCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeResourceScanCommandOutput>;
  describeResourceScan(
    args: DescribeResourceScanCommandInput,
    cb: (err: any, data?: DescribeResourceScanCommandOutput) => void
  ): void;
  describeResourceScan(
    args: DescribeResourceScanCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeResourceScanCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackDriftDetectionStatusCommand}
   */
  describeStackDriftDetectionStatus(
    args: DescribeStackDriftDetectionStatusCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackDriftDetectionStatusCommandOutput>;
  describeStackDriftDetectionStatus(
    args: DescribeStackDriftDetectionStatusCommandInput,
    cb: (err: any, data?: DescribeStackDriftDetectionStatusCommandOutput) => void
  ): void;
  describeStackDriftDetectionStatus(
    args: DescribeStackDriftDetectionStatusCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackDriftDetectionStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackEventsCommand}
   */
  describeStackEvents(
    args: DescribeStackEventsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackEventsCommandOutput>;
  describeStackEvents(
    args: DescribeStackEventsCommandInput,
    cb: (err: any, data?: DescribeStackEventsCommandOutput) => void
  ): void;
  describeStackEvents(
    args: DescribeStackEventsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackInstanceCommand}
   */
  describeStackInstance(
    args: DescribeStackInstanceCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackInstanceCommandOutput>;
  describeStackInstance(
    args: DescribeStackInstanceCommandInput,
    cb: (err: any, data?: DescribeStackInstanceCommandOutput) => void
  ): void;
  describeStackInstance(
    args: DescribeStackInstanceCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackRefactorCommand}
   */
  describeStackRefactor(
    args: DescribeStackRefactorCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackRefactorCommandOutput>;
  describeStackRefactor(
    args: DescribeStackRefactorCommandInput,
    cb: (err: any, data?: DescribeStackRefactorCommandOutput) => void
  ): void;
  describeStackRefactor(
    args: DescribeStackRefactorCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackRefactorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackResourceCommand}
   */
  describeStackResource(
    args: DescribeStackResourceCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackResourceCommandOutput>;
  describeStackResource(
    args: DescribeStackResourceCommandInput,
    cb: (err: any, data?: DescribeStackResourceCommandOutput) => void
  ): void;
  describeStackResource(
    args: DescribeStackResourceCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackResourceDriftsCommand}
   */
  describeStackResourceDrifts(
    args: DescribeStackResourceDriftsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackResourceDriftsCommandOutput>;
  describeStackResourceDrifts(
    args: DescribeStackResourceDriftsCommandInput,
    cb: (err: any, data?: DescribeStackResourceDriftsCommandOutput) => void
  ): void;
  describeStackResourceDrifts(
    args: DescribeStackResourceDriftsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackResourceDriftsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackResourcesCommand}
   */
  describeStackResources(): Promise<DescribeStackResourcesCommandOutput>;
  describeStackResources(
    args: DescribeStackResourcesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackResourcesCommandOutput>;
  describeStackResources(
    args: DescribeStackResourcesCommandInput,
    cb: (err: any, data?: DescribeStackResourcesCommandOutput) => void
  ): void;
  describeStackResources(
    args: DescribeStackResourcesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStacksCommand}
   */
  describeStacks(): Promise<DescribeStacksCommandOutput>;
  describeStacks(
    args: DescribeStacksCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStacksCommandOutput>;
  describeStacks(
    args: DescribeStacksCommandInput,
    cb: (err: any, data?: DescribeStacksCommandOutput) => void
  ): void;
  describeStacks(
    args: DescribeStacksCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStacksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackSetCommand}
   */
  describeStackSet(
    args: DescribeStackSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackSetCommandOutput>;
  describeStackSet(
    args: DescribeStackSetCommandInput,
    cb: (err: any, data?: DescribeStackSetCommandOutput) => void
  ): void;
  describeStackSet(
    args: DescribeStackSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStackSetOperationCommand}
   */
  describeStackSetOperation(
    args: DescribeStackSetOperationCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeStackSetOperationCommandOutput>;
  describeStackSetOperation(
    args: DescribeStackSetOperationCommandInput,
    cb: (err: any, data?: DescribeStackSetOperationCommandOutput) => void
  ): void;
  describeStackSetOperation(
    args: DescribeStackSetOperationCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeStackSetOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTypeCommand}
   */
  describeType(): Promise<DescribeTypeCommandOutput>;
  describeType(
    args: DescribeTypeCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeTypeCommandOutput>;
  describeType(
    args: DescribeTypeCommandInput,
    cb: (err: any, data?: DescribeTypeCommandOutput) => void
  ): void;
  describeType(
    args: DescribeTypeCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTypeRegistrationCommand}
   */
  describeTypeRegistration(
    args: DescribeTypeRegistrationCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DescribeTypeRegistrationCommandOutput>;
  describeTypeRegistration(
    args: DescribeTypeRegistrationCommandInput,
    cb: (err: any, data?: DescribeTypeRegistrationCommandOutput) => void
  ): void;
  describeTypeRegistration(
    args: DescribeTypeRegistrationCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DescribeTypeRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectStackDriftCommand}
   */
  detectStackDrift(
    args: DetectStackDriftCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DetectStackDriftCommandOutput>;
  detectStackDrift(
    args: DetectStackDriftCommandInput,
    cb: (err: any, data?: DetectStackDriftCommandOutput) => void
  ): void;
  detectStackDrift(
    args: DetectStackDriftCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DetectStackDriftCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectStackResourceDriftCommand}
   */
  detectStackResourceDrift(
    args: DetectStackResourceDriftCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DetectStackResourceDriftCommandOutput>;
  detectStackResourceDrift(
    args: DetectStackResourceDriftCommandInput,
    cb: (err: any, data?: DetectStackResourceDriftCommandOutput) => void
  ): void;
  detectStackResourceDrift(
    args: DetectStackResourceDriftCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DetectStackResourceDriftCommandOutput) => void
  ): void;

  /**
   * @see {@link DetectStackSetDriftCommand}
   */
  detectStackSetDrift(
    args: DetectStackSetDriftCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<DetectStackSetDriftCommandOutput>;
  detectStackSetDrift(
    args: DetectStackSetDriftCommandInput,
    cb: (err: any, data?: DetectStackSetDriftCommandOutput) => void
  ): void;
  detectStackSetDrift(
    args: DetectStackSetDriftCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: DetectStackSetDriftCommandOutput) => void
  ): void;

  /**
   * @see {@link EstimateTemplateCostCommand}
   */
  estimateTemplateCost(): Promise<EstimateTemplateCostCommandOutput>;
  estimateTemplateCost(
    args: EstimateTemplateCostCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<EstimateTemplateCostCommandOutput>;
  estimateTemplateCost(
    args: EstimateTemplateCostCommandInput,
    cb: (err: any, data?: EstimateTemplateCostCommandOutput) => void
  ): void;
  estimateTemplateCost(
    args: EstimateTemplateCostCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: EstimateTemplateCostCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteChangeSetCommand}
   */
  executeChangeSet(
    args: ExecuteChangeSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ExecuteChangeSetCommandOutput>;
  executeChangeSet(
    args: ExecuteChangeSetCommandInput,
    cb: (err: any, data?: ExecuteChangeSetCommandOutput) => void
  ): void;
  executeChangeSet(
    args: ExecuteChangeSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ExecuteChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteStackRefactorCommand}
   */
  executeStackRefactor(
    args: ExecuteStackRefactorCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ExecuteStackRefactorCommandOutput>;
  executeStackRefactor(
    args: ExecuteStackRefactorCommandInput,
    cb: (err: any, data?: ExecuteStackRefactorCommandOutput) => void
  ): void;
  executeStackRefactor(
    args: ExecuteStackRefactorCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ExecuteStackRefactorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGeneratedTemplateCommand}
   */
  getGeneratedTemplate(
    args: GetGeneratedTemplateCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<GetGeneratedTemplateCommandOutput>;
  getGeneratedTemplate(
    args: GetGeneratedTemplateCommandInput,
    cb: (err: any, data?: GetGeneratedTemplateCommandOutput) => void
  ): void;
  getGeneratedTemplate(
    args: GetGeneratedTemplateCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: GetGeneratedTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetHookResultCommand}
   */
  getHookResult(): Promise<GetHookResultCommandOutput>;
  getHookResult(
    args: GetHookResultCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<GetHookResultCommandOutput>;
  getHookResult(
    args: GetHookResultCommandInput,
    cb: (err: any, data?: GetHookResultCommandOutput) => void
  ): void;
  getHookResult(
    args: GetHookResultCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: GetHookResultCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStackPolicyCommand}
   */
  getStackPolicy(
    args: GetStackPolicyCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<GetStackPolicyCommandOutput>;
  getStackPolicy(
    args: GetStackPolicyCommandInput,
    cb: (err: any, data?: GetStackPolicyCommandOutput) => void
  ): void;
  getStackPolicy(
    args: GetStackPolicyCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: GetStackPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTemplateCommand}
   */
  getTemplate(): Promise<GetTemplateCommandOutput>;
  getTemplate(
    args: GetTemplateCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<GetTemplateCommandOutput>;
  getTemplate(
    args: GetTemplateCommandInput,
    cb: (err: any, data?: GetTemplateCommandOutput) => void
  ): void;
  getTemplate(
    args: GetTemplateCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: GetTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTemplateSummaryCommand}
   */
  getTemplateSummary(): Promise<GetTemplateSummaryCommandOutput>;
  getTemplateSummary(
    args: GetTemplateSummaryCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<GetTemplateSummaryCommandOutput>;
  getTemplateSummary(
    args: GetTemplateSummaryCommandInput,
    cb: (err: any, data?: GetTemplateSummaryCommandOutput) => void
  ): void;
  getTemplateSummary(
    args: GetTemplateSummaryCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: GetTemplateSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTypePolicyCommand}
   */
  getTypePolicy(
    args: GetTypePolicyCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<GetTypePolicyCommandOutput>;
  getTypePolicy(
    args: GetTypePolicyCommandInput,
    cb: (err: any, data?: GetTypePolicyCommandOutput) => void
  ): void;
  getTypePolicy(
    args: GetTypePolicyCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: GetTypePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportStacksToStackSetCommand}
   */
  importStacksToStackSet(
    args: ImportStacksToStackSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ImportStacksToStackSetCommandOutput>;
  importStacksToStackSet(
    args: ImportStacksToStackSetCommandInput,
    cb: (err: any, data?: ImportStacksToStackSetCommandOutput) => void
  ): void;
  importStacksToStackSet(
    args: ImportStacksToStackSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ImportStacksToStackSetCommandOutput) => void
  ): void;

  /**
   * @see {@link ListChangeSetsCommand}
   */
  listChangeSets(
    args: ListChangeSetsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListChangeSetsCommandOutput>;
  listChangeSets(
    args: ListChangeSetsCommandInput,
    cb: (err: any, data?: ListChangeSetsCommandOutput) => void
  ): void;
  listChangeSets(
    args: ListChangeSetsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListChangeSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExportsCommand}
   */
  listExports(): Promise<ListExportsCommandOutput>;
  listExports(
    args: ListExportsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListExportsCommandOutput>;
  listExports(
    args: ListExportsCommandInput,
    cb: (err: any, data?: ListExportsCommandOutput) => void
  ): void;
  listExports(
    args: ListExportsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListExportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGeneratedTemplatesCommand}
   */
  listGeneratedTemplates(): Promise<ListGeneratedTemplatesCommandOutput>;
  listGeneratedTemplates(
    args: ListGeneratedTemplatesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListGeneratedTemplatesCommandOutput>;
  listGeneratedTemplates(
    args: ListGeneratedTemplatesCommandInput,
    cb: (err: any, data?: ListGeneratedTemplatesCommandOutput) => void
  ): void;
  listGeneratedTemplates(
    args: ListGeneratedTemplatesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListGeneratedTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHookResultsCommand}
   */
  listHookResults(): Promise<ListHookResultsCommandOutput>;
  listHookResults(
    args: ListHookResultsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListHookResultsCommandOutput>;
  listHookResults(
    args: ListHookResultsCommandInput,
    cb: (err: any, data?: ListHookResultsCommandOutput) => void
  ): void;
  listHookResults(
    args: ListHookResultsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListHookResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImportsCommand}
   */
  listImports(
    args: ListImportsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListImportsCommandOutput>;
  listImports(
    args: ListImportsCommandInput,
    cb: (err: any, data?: ListImportsCommandOutput) => void
  ): void;
  listImports(
    args: ListImportsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListImportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceScanRelatedResourcesCommand}
   */
  listResourceScanRelatedResources(
    args: ListResourceScanRelatedResourcesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListResourceScanRelatedResourcesCommandOutput>;
  listResourceScanRelatedResources(
    args: ListResourceScanRelatedResourcesCommandInput,
    cb: (err: any, data?: ListResourceScanRelatedResourcesCommandOutput) => void
  ): void;
  listResourceScanRelatedResources(
    args: ListResourceScanRelatedResourcesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListResourceScanRelatedResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceScanResourcesCommand}
   */
  listResourceScanResources(
    args: ListResourceScanResourcesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListResourceScanResourcesCommandOutput>;
  listResourceScanResources(
    args: ListResourceScanResourcesCommandInput,
    cb: (err: any, data?: ListResourceScanResourcesCommandOutput) => void
  ): void;
  listResourceScanResources(
    args: ListResourceScanResourcesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListResourceScanResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceScansCommand}
   */
  listResourceScans(): Promise<ListResourceScansCommandOutput>;
  listResourceScans(
    args: ListResourceScansCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListResourceScansCommandOutput>;
  listResourceScans(
    args: ListResourceScansCommandInput,
    cb: (err: any, data?: ListResourceScansCommandOutput) => void
  ): void;
  listResourceScans(
    args: ListResourceScansCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListResourceScansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackInstanceResourceDriftsCommand}
   */
  listStackInstanceResourceDrifts(
    args: ListStackInstanceResourceDriftsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackInstanceResourceDriftsCommandOutput>;
  listStackInstanceResourceDrifts(
    args: ListStackInstanceResourceDriftsCommandInput,
    cb: (err: any, data?: ListStackInstanceResourceDriftsCommandOutput) => void
  ): void;
  listStackInstanceResourceDrifts(
    args: ListStackInstanceResourceDriftsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackInstanceResourceDriftsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackInstancesCommand}
   */
  listStackInstances(
    args: ListStackInstancesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackInstancesCommandOutput>;
  listStackInstances(
    args: ListStackInstancesCommandInput,
    cb: (err: any, data?: ListStackInstancesCommandOutput) => void
  ): void;
  listStackInstances(
    args: ListStackInstancesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackRefactorActionsCommand}
   */
  listStackRefactorActions(
    args: ListStackRefactorActionsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackRefactorActionsCommandOutput>;
  listStackRefactorActions(
    args: ListStackRefactorActionsCommandInput,
    cb: (err: any, data?: ListStackRefactorActionsCommandOutput) => void
  ): void;
  listStackRefactorActions(
    args: ListStackRefactorActionsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackRefactorActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackRefactorsCommand}
   */
  listStackRefactors(): Promise<ListStackRefactorsCommandOutput>;
  listStackRefactors(
    args: ListStackRefactorsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackRefactorsCommandOutput>;
  listStackRefactors(
    args: ListStackRefactorsCommandInput,
    cb: (err: any, data?: ListStackRefactorsCommandOutput) => void
  ): void;
  listStackRefactors(
    args: ListStackRefactorsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackRefactorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackResourcesCommand}
   */
  listStackResources(
    args: ListStackResourcesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackResourcesCommandOutput>;
  listStackResources(
    args: ListStackResourcesCommandInput,
    cb: (err: any, data?: ListStackResourcesCommandOutput) => void
  ): void;
  listStackResources(
    args: ListStackResourcesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStacksCommand}
   */
  listStacks(): Promise<ListStacksCommandOutput>;
  listStacks(
    args: ListStacksCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStacksCommandOutput>;
  listStacks(
    args: ListStacksCommandInput,
    cb: (err: any, data?: ListStacksCommandOutput) => void
  ): void;
  listStacks(
    args: ListStacksCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStacksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackSetAutoDeploymentTargetsCommand}
   */
  listStackSetAutoDeploymentTargets(
    args: ListStackSetAutoDeploymentTargetsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackSetAutoDeploymentTargetsCommandOutput>;
  listStackSetAutoDeploymentTargets(
    args: ListStackSetAutoDeploymentTargetsCommandInput,
    cb: (err: any, data?: ListStackSetAutoDeploymentTargetsCommandOutput) => void
  ): void;
  listStackSetAutoDeploymentTargets(
    args: ListStackSetAutoDeploymentTargetsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackSetAutoDeploymentTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackSetOperationResultsCommand}
   */
  listStackSetOperationResults(
    args: ListStackSetOperationResultsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackSetOperationResultsCommandOutput>;
  listStackSetOperationResults(
    args: ListStackSetOperationResultsCommandInput,
    cb: (err: any, data?: ListStackSetOperationResultsCommandOutput) => void
  ): void;
  listStackSetOperationResults(
    args: ListStackSetOperationResultsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackSetOperationResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackSetOperationsCommand}
   */
  listStackSetOperations(
    args: ListStackSetOperationsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackSetOperationsCommandOutput>;
  listStackSetOperations(
    args: ListStackSetOperationsCommandInput,
    cb: (err: any, data?: ListStackSetOperationsCommandOutput) => void
  ): void;
  listStackSetOperations(
    args: ListStackSetOperationsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackSetOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStackSetsCommand}
   */
  listStackSets(): Promise<ListStackSetsCommandOutput>;
  listStackSets(
    args: ListStackSetsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListStackSetsCommandOutput>;
  listStackSets(
    args: ListStackSetsCommandInput,
    cb: (err: any, data?: ListStackSetsCommandOutput) => void
  ): void;
  listStackSets(
    args: ListStackSetsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListStackSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTypeRegistrationsCommand}
   */
  listTypeRegistrations(): Promise<ListTypeRegistrationsCommandOutput>;
  listTypeRegistrations(
    args: ListTypeRegistrationsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListTypeRegistrationsCommandOutput>;
  listTypeRegistrations(
    args: ListTypeRegistrationsCommandInput,
    cb: (err: any, data?: ListTypeRegistrationsCommandOutput) => void
  ): void;
  listTypeRegistrations(
    args: ListTypeRegistrationsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListTypeRegistrationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTypesCommand}
   */
  listTypes(): Promise<ListTypesCommandOutput>;
  listTypes(
    args: ListTypesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListTypesCommandOutput>;
  listTypes(
    args: ListTypesCommandInput,
    cb: (err: any, data?: ListTypesCommandOutput) => void
  ): void;
  listTypes(
    args: ListTypesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTypeVersionsCommand}
   */
  listTypeVersions(): Promise<ListTypeVersionsCommandOutput>;
  listTypeVersions(
    args: ListTypeVersionsCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ListTypeVersionsCommandOutput>;
  listTypeVersions(
    args: ListTypeVersionsCommandInput,
    cb: (err: any, data?: ListTypeVersionsCommandOutput) => void
  ): void;
  listTypeVersions(
    args: ListTypeVersionsCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ListTypeVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishTypeCommand}
   */
  publishType(): Promise<PublishTypeCommandOutput>;
  publishType(
    args: PublishTypeCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<PublishTypeCommandOutput>;
  publishType(
    args: PublishTypeCommandInput,
    cb: (err: any, data?: PublishTypeCommandOutput) => void
  ): void;
  publishType(
    args: PublishTypeCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: PublishTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link PutTypePolicyCommand}
   */
  putTypePolicy(
    args: PutTypePolicyCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<PutTypePolicyCommandOutput>;
  putTypePolicy(
    args: PutTypePolicyCommandInput,
    cb: (err: any, data?: PutTypePolicyCommandOutput) => void
  ): void;
  putTypePolicy(
    args: PutTypePolicyCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: PutTypePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RecordHandlerProgressCommand}
   */
  recordHandlerProgress(
    args: RecordHandlerProgressCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<RecordHandlerProgressCommandOutput>;
  recordHandlerProgress(
    args: RecordHandlerProgressCommandInput,
    cb: (err: any, data?: RecordHandlerProgressCommandOutput) => void
  ): void;
  recordHandlerProgress(
    args: RecordHandlerProgressCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: RecordHandlerProgressCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterPublisherCommand}
   */
  registerPublisher(): Promise<RegisterPublisherCommandOutput>;
  registerPublisher(
    args: RegisterPublisherCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<RegisterPublisherCommandOutput>;
  registerPublisher(
    args: RegisterPublisherCommandInput,
    cb: (err: any, data?: RegisterPublisherCommandOutput) => void
  ): void;
  registerPublisher(
    args: RegisterPublisherCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: RegisterPublisherCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterTypeCommand}
   */
  registerType(
    args: RegisterTypeCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<RegisterTypeCommandOutput>;
  registerType(
    args: RegisterTypeCommandInput,
    cb: (err: any, data?: RegisterTypeCommandOutput) => void
  ): void;
  registerType(
    args: RegisterTypeCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: RegisterTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveAliasCommand}
   */
  removeAlias(
    args: RemoveAliasCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<RemoveAliasCommandOutput>;
  removeAlias(
    args: RemoveAliasCommandInput,
    cb: (err: any, data?: RemoveAliasCommandOutput) => void
  ): void;
  removeAlias(
    args: RemoveAliasCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: RemoveAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link RollbackStackCommand}
   */
  rollbackStack(
    args: RollbackStackCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<RollbackStackCommandOutput>;
  rollbackStack(
    args: RollbackStackCommandInput,
    cb: (err: any, data?: RollbackStackCommandOutput) => void
  ): void;
  rollbackStack(
    args: RollbackStackCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: RollbackStackCommandOutput) => void
  ): void;

  /**
   * @see {@link SetAliasCommand}
   */
  setAlias(
    args: SetAliasCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<SetAliasCommandOutput>;
  setAlias(
    args: SetAliasCommandInput,
    cb: (err: any, data?: SetAliasCommandOutput) => void
  ): void;
  setAlias(
    args: SetAliasCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: SetAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link SetStackPolicyCommand}
   */
  setStackPolicy(
    args: SetStackPolicyCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<SetStackPolicyCommandOutput>;
  setStackPolicy(
    args: SetStackPolicyCommandInput,
    cb: (err: any, data?: SetStackPolicyCommandOutput) => void
  ): void;
  setStackPolicy(
    args: SetStackPolicyCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: SetStackPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link SetTypeConfigurationCommand}
   */
  setTypeConfiguration(
    args: SetTypeConfigurationCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<SetTypeConfigurationCommandOutput>;
  setTypeConfiguration(
    args: SetTypeConfigurationCommandInput,
    cb: (err: any, data?: SetTypeConfigurationCommandOutput) => void
  ): void;
  setTypeConfiguration(
    args: SetTypeConfigurationCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: SetTypeConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link SetTypeDefaultVersionCommand}
   */
  setTypeDefaultVersion(): Promise<SetTypeDefaultVersionCommandOutput>;
  setTypeDefaultVersion(
    args: SetTypeDefaultVersionCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<SetTypeDefaultVersionCommandOutput>;
  setTypeDefaultVersion(
    args: SetTypeDefaultVersionCommandInput,
    cb: (err: any, data?: SetTypeDefaultVersionCommandOutput) => void
  ): void;
  setTypeDefaultVersion(
    args: SetTypeDefaultVersionCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: SetTypeDefaultVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link SignalResourceCommand}
   */
  signalResource(
    args: SignalResourceCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<SignalResourceCommandOutput>;
  signalResource(
    args: SignalResourceCommandInput,
    cb: (err: any, data?: SignalResourceCommandOutput) => void
  ): void;
  signalResource(
    args: SignalResourceCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: SignalResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link StartResourceScanCommand}
   */
  startResourceScan(): Promise<StartResourceScanCommandOutput>;
  startResourceScan(
    args: StartResourceScanCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<StartResourceScanCommandOutput>;
  startResourceScan(
    args: StartResourceScanCommandInput,
    cb: (err: any, data?: StartResourceScanCommandOutput) => void
  ): void;
  startResourceScan(
    args: StartResourceScanCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: StartResourceScanCommandOutput) => void
  ): void;

  /**
   * @see {@link StopStackSetOperationCommand}
   */
  stopStackSetOperation(
    args: StopStackSetOperationCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<StopStackSetOperationCommandOutput>;
  stopStackSetOperation(
    args: StopStackSetOperationCommandInput,
    cb: (err: any, data?: StopStackSetOperationCommandOutput) => void
  ): void;
  stopStackSetOperation(
    args: StopStackSetOperationCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: StopStackSetOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link TestTypeCommand}
   */
  testType(): Promise<TestTypeCommandOutput>;
  testType(
    args: TestTypeCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<TestTypeCommandOutput>;
  testType(
    args: TestTypeCommandInput,
    cb: (err: any, data?: TestTypeCommandOutput) => void
  ): void;
  testType(
    args: TestTypeCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: TestTypeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGeneratedTemplateCommand}
   */
  updateGeneratedTemplate(
    args: UpdateGeneratedTemplateCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<UpdateGeneratedTemplateCommandOutput>;
  updateGeneratedTemplate(
    args: UpdateGeneratedTemplateCommandInput,
    cb: (err: any, data?: UpdateGeneratedTemplateCommandOutput) => void
  ): void;
  updateGeneratedTemplate(
    args: UpdateGeneratedTemplateCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: UpdateGeneratedTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateStackCommand}
   */
  updateStack(
    args: UpdateStackCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<UpdateStackCommandOutput>;
  updateStack(
    args: UpdateStackCommandInput,
    cb: (err: any, data?: UpdateStackCommandOutput) => void
  ): void;
  updateStack(
    args: UpdateStackCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: UpdateStackCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateStackInstancesCommand}
   */
  updateStackInstances(
    args: UpdateStackInstancesCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<UpdateStackInstancesCommandOutput>;
  updateStackInstances(
    args: UpdateStackInstancesCommandInput,
    cb: (err: any, data?: UpdateStackInstancesCommandOutput) => void
  ): void;
  updateStackInstances(
    args: UpdateStackInstancesCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: UpdateStackInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateStackSetCommand}
   */
  updateStackSet(
    args: UpdateStackSetCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<UpdateStackSetCommandOutput>;
  updateStackSet(
    args: UpdateStackSetCommandInput,
    cb: (err: any, data?: UpdateStackSetCommandOutput) => void
  ): void;
  updateStackSet(
    args: UpdateStackSetCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: UpdateStackSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTerminationProtectionCommand}
   */
  updateTerminationProtection(
    args: UpdateTerminationProtectionCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<UpdateTerminationProtectionCommandOutput>;
  updateTerminationProtection(
    args: UpdateTerminationProtectionCommandInput,
    cb: (err: any, data?: UpdateTerminationProtectionCommandOutput) => void
  ): void;
  updateTerminationProtection(
    args: UpdateTerminationProtectionCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: UpdateTerminationProtectionCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidateTemplateCommand}
   */
  validateTemplate(): Promise<ValidateTemplateCommandOutput>;
  validateTemplate(
    args: ValidateTemplateCommandInput,
    options?: CloudFormationRequestOptions
  ): Promise<ValidateTemplateCommandOutput>;
  validateTemplate(
    args: ValidateTemplateCommandInput,
    cb: (err: any, data?: ValidateTemplateCommandOutput) => void
  ): void;
  validateTemplate(
    args: ValidateTemplateCommandInput,
    options: CloudFormationRequestOptions,
    cb: (err: any, data?: ValidateTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountLimitsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeAccountLimitsCommandOutput}.
   */
  paginateDescribeAccountLimits(
    args?: DescribeAccountLimitsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeAccountLimitsCommandOutput, NonNullable<DescribeAccountLimitsCommandOutput["AccountLimits"]>[number]>;

  /**
   * @see {@link DescribeChangeSetCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeChangeSetCommandOutput}.
   */
  paginateDescribeChangeSet(
    args: DescribeChangeSetCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeChangeSetCommandOutput, NonNullable<DescribeChangeSetCommandOutput["Changes"]>[number]>;

  /**
   * @see {@link DescribeEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEventsCommandOutput}.
   */
  paginateDescribeEvents(
    args?: DescribeEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEventsCommandOutput, NonNullable<DescribeEventsCommandOutput["OperationEvents"]>[number]>;

  /**
   * @see {@link DescribeStackEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStackEventsCommandOutput}.
   */
  paginateDescribeStackEvents(
    args: DescribeStackEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStackEventsCommandOutput, NonNullable<DescribeStackEventsCommandOutput["StackEvents"]>[number]>;

  /**
   * @see {@link DescribeStackResourceDriftsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStackResourceDriftsCommandOutput}.
   */
  paginateDescribeStackResourceDrifts(
    args: DescribeStackResourceDriftsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<DescribeStackResourceDriftsCommandOutput>;

  /**
   * @see {@link DescribeStacksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStacksCommandOutput}.
   */
  paginateDescribeStacks(
    args?: DescribeStacksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStacksCommandOutput, NonNullable<DescribeStacksCommandOutput["Stacks"]>[number]>;

  /**
   * @see {@link ListChangeSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListChangeSetsCommandOutput}.
   */
  paginateListChangeSets(
    args: ListChangeSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListChangeSetsCommandOutput, NonNullable<ListChangeSetsCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListExportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExportsCommandOutput}.
   */
  paginateListExports(
    args?: ListExportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExportsCommandOutput, NonNullable<ListExportsCommandOutput["Exports"]>[number]>;

  /**
   * @see {@link ListGeneratedTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGeneratedTemplatesCommandOutput}.
   */
  paginateListGeneratedTemplates(
    args?: ListGeneratedTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGeneratedTemplatesCommandOutput, NonNullable<ListGeneratedTemplatesCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListImportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImportsCommandOutput}.
   */
  paginateListImports(
    args: ListImportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImportsCommandOutput, NonNullable<ListImportsCommandOutput["Imports"]>[number]>;

  /**
   * @see {@link ListResourceScanRelatedResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceScanRelatedResourcesCommandOutput}.
   */
  paginateListResourceScanRelatedResources(
    args: ListResourceScanRelatedResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceScanRelatedResourcesCommandOutput, NonNullable<ListResourceScanRelatedResourcesCommandOutput["RelatedResources"]>[number]>;

  /**
   * @see {@link ListResourceScanResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceScanResourcesCommandOutput}.
   */
  paginateListResourceScanResources(
    args: ListResourceScanResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceScanResourcesCommandOutput, NonNullable<ListResourceScanResourcesCommandOutput["Resources"]>[number]>;

  /**
   * @see {@link ListResourceScansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceScansCommandOutput}.
   */
  paginateListResourceScans(
    args?: ListResourceScansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceScansCommandOutput, NonNullable<ListResourceScansCommandOutput["ResourceScanSummaries"]>[number]>;

  /**
   * @see {@link ListStackInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStackInstancesCommandOutput}.
   */
  paginateListStackInstances(
    args: ListStackInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStackInstancesCommandOutput, NonNullable<ListStackInstancesCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListStackRefactorActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStackRefactorActionsCommandOutput}.
   */
  paginateListStackRefactorActions(
    args: ListStackRefactorActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStackRefactorActionsCommandOutput, NonNullable<ListStackRefactorActionsCommandOutput["StackRefactorActions"]>[number]>;

  /**
   * @see {@link ListStackRefactorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStackRefactorsCommandOutput}.
   */
  paginateListStackRefactors(
    args?: ListStackRefactorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStackRefactorsCommandOutput, NonNullable<ListStackRefactorsCommandOutput["StackRefactorSummaries"]>[number]>;

  /**
   * @see {@link ListStackResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStackResourcesCommandOutput}.
   */
  paginateListStackResources(
    args: ListStackResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStackResourcesCommandOutput, NonNullable<ListStackResourcesCommandOutput["StackResourceSummaries"]>[number]>;

  /**
   * @see {@link ListStacksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStacksCommandOutput}.
   */
  paginateListStacks(
    args?: ListStacksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStacksCommandOutput, NonNullable<ListStacksCommandOutput["StackSummaries"]>[number]>;

  /**
   * @see {@link ListStackSetOperationResultsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStackSetOperationResultsCommandOutput}.
   */
  paginateListStackSetOperationResults(
    args: ListStackSetOperationResultsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStackSetOperationResultsCommandOutput, NonNullable<ListStackSetOperationResultsCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListStackSetOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStackSetOperationsCommandOutput}.
   */
  paginateListStackSetOperations(
    args: ListStackSetOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStackSetOperationsCommandOutput, NonNullable<ListStackSetOperationsCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListStackSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStackSetsCommandOutput}.
   */
  paginateListStackSets(
    args?: ListStackSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStackSetsCommandOutput, NonNullable<ListStackSetsCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListTypeRegistrationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTypeRegistrationsCommandOutput}.
   */
  paginateListTypeRegistrations(
    args?: ListTypeRegistrationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTypeRegistrationsCommandOutput>;

  /**
   * @see {@link ListTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTypesCommandOutput}.
   */
  paginateListTypes(
    args?: ListTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTypesCommandOutput, NonNullable<ListTypesCommandOutput["TypeSummaries"]>[number]>;

  /**
   * @see {@link ListTypeVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTypeVersionsCommandOutput}.
   */
  paginateListTypeVersions(
    args?: ListTypeVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListTypeVersionsCommandOutput>;

  /**
   * @see {@link DescribeChangeSetCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilChangeSetCreateComplete(
    args: DescribeChangeSetCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeChangeSetCommandOutput>>;

  /**
   * @see {@link DescribeStackRefactorCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackRefactorCreateComplete(
    args: DescribeStackRefactorCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStackRefactorCommandOutput>>;

  /**
   * @see {@link DescribeStackRefactorCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackRefactorExecuteComplete(
    args: DescribeStackRefactorCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStackRefactorCommandOutput>>;

  /**
   * @see {@link DescribeStacksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackCreateComplete(
    args: DescribeStacksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStacksCommandOutput>>;

  /**
   * @see {@link DescribeStacksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackDeleteComplete(
    args: DescribeStacksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStacksCommandOutput | CloudFormationServiceException>>;

  /**
   * @see {@link DescribeStacksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackExists(
    args: DescribeStacksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStacksCommandOutput>>;

  /**
   * @see {@link DescribeStacksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackImportComplete(
    args: DescribeStacksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStacksCommandOutput>>;

  /**
   * @see {@link DescribeStacksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackRollbackComplete(
    args: DescribeStacksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStacksCommandOutput>>;

  /**
   * @see {@link DescribeStacksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStackUpdateComplete(
    args: DescribeStacksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeStacksCommandOutput>>;

  /**
   * @see {@link DescribeTypeRegistrationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilTypeRegistrationComplete(
    args: DescribeTypeRegistrationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<CloudFormation>, "client">
  ): Promise<WaiterResult<DescribeTypeRegistrationCommandOutput>>;
}

/**
 * CloudFormation
 *
 * CloudFormation allows you to create and manage Amazon Web Services infrastructure deployments predictably and repeatedly. You can use
 * CloudFormation to leverage Amazon Web Services products, such as Amazon Elastic Compute Cloud, Amazon Elastic Block Store, Amazon
 * Simple Notification Service, Elastic Load Balancing, and Amazon EC2 Auto Scaling to build highly reliable, highly scalable,
 * cost-effective applications without creating or configuring the underlying Amazon Web Services infrastructure.
 *
 * With CloudFormation, you declare all your resources and dependencies in a template file. The template defines a collection of resources
 * as a single unit called a stack. CloudFormation creates and deletes all member resources of the stack together and manages all
 * dependencies between the resources for you.
 *
 * For more information about CloudFormation, see the [CloudFormation product page](http://aws.amazon.com/cloudformation/).
 *
 * CloudFormation makes use of other Amazon Web Services products. If you need additional technical information about a specific Amazon
 * Web Services product, you can find the product's technical documentation at [docs.aws.amazon.com](https://docs.aws.amazon.com/).
 *
 * @public
 */
export class CloudFormation extends CloudFormationClient implements CloudFormation {}
createAggregatedClient(commands, CloudFormation, { paginators, waiters });
