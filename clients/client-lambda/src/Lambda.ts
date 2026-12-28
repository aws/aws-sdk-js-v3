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
  type AddLayerVersionPermissionCommandInput,
  type AddLayerVersionPermissionCommandOutput,
  AddLayerVersionPermissionCommand,
} from "./commands/AddLayerVersionPermissionCommand";
import {
  type AddPermissionCommandInput,
  type AddPermissionCommandOutput,
  AddPermissionCommand,
} from "./commands/AddPermissionCommand";
import {
  type CancelDurableExecutionJobCommandInput,
  type CancelDurableExecutionJobCommandOutput,
  CancelDurableExecutionJobCommand,
} from "./commands/CancelDurableExecutionJobCommand";
import {
  type CheckpointDurableExecutionCommandInput,
  type CheckpointDurableExecutionCommandOutput,
  CheckpointDurableExecutionCommand,
} from "./commands/CheckpointDurableExecutionCommand";
import {
  type CreateAliasCommandInput,
  type CreateAliasCommandOutput,
  CreateAliasCommand,
} from "./commands/CreateAliasCommand";
import {
  type CreateCapacityProviderCommandInput,
  type CreateCapacityProviderCommandOutput,
  CreateCapacityProviderCommand,
} from "./commands/CreateCapacityProviderCommand";
import {
  type CreateCodeSigningConfigCommandInput,
  type CreateCodeSigningConfigCommandOutput,
  CreateCodeSigningConfigCommand,
} from "./commands/CreateCodeSigningConfigCommand";
import {
  type CreateEventSourceMappingCommandInput,
  type CreateEventSourceMappingCommandOutput,
  CreateEventSourceMappingCommand,
} from "./commands/CreateEventSourceMappingCommand";
import {
  type CreateFunctionCommandInput,
  type CreateFunctionCommandOutput,
  CreateFunctionCommand,
} from "./commands/CreateFunctionCommand";
import {
  type CreateFunctionUrlConfigCommandInput,
  type CreateFunctionUrlConfigCommandOutput,
  CreateFunctionUrlConfigCommand,
} from "./commands/CreateFunctionUrlConfigCommand";
import {
  type CreateLayerCommandInput,
  type CreateLayerCommandOutput,
  CreateLayerCommand,
} from "./commands/CreateLayerCommand";
import {
  type DeleteAliasCommandInput,
  type DeleteAliasCommandOutput,
  DeleteAliasCommand,
} from "./commands/DeleteAliasCommand";
import {
  type DeleteCapacityProviderCommandInput,
  type DeleteCapacityProviderCommandOutput,
  DeleteCapacityProviderCommand,
} from "./commands/DeleteCapacityProviderCommand";
import {
  type DeleteCodeSigningConfigCommandInput,
  type DeleteCodeSigningConfigCommandOutput,
  DeleteCodeSigningConfigCommand,
} from "./commands/DeleteCodeSigningConfigCommand";
import {
  type DeleteDurableExecutionCommandInput,
  type DeleteDurableExecutionCommandOutput,
  DeleteDurableExecutionCommand,
} from "./commands/DeleteDurableExecutionCommand";
import {
  type DeleteEventSourceMappingCommandInput,
  type DeleteEventSourceMappingCommandOutput,
  DeleteEventSourceMappingCommand,
} from "./commands/DeleteEventSourceMappingCommand";
import {
  type DeleteFunctionCodeSigningConfigCommandInput,
  type DeleteFunctionCodeSigningConfigCommandOutput,
  DeleteFunctionCodeSigningConfigCommand,
} from "./commands/DeleteFunctionCodeSigningConfigCommand";
import {
  type DeleteFunctionCommandInput,
  type DeleteFunctionCommandOutput,
  DeleteFunctionCommand,
} from "./commands/DeleteFunctionCommand";
import {
  type DeleteFunctionConcurrencyCommandInput,
  type DeleteFunctionConcurrencyCommandOutput,
  DeleteFunctionConcurrencyCommand,
} from "./commands/DeleteFunctionConcurrencyCommand";
import {
  type DeleteFunctionEventInvokeConfigCommandInput,
  type DeleteFunctionEventInvokeConfigCommandOutput,
  DeleteFunctionEventInvokeConfigCommand,
} from "./commands/DeleteFunctionEventInvokeConfigCommand";
import {
  type DeleteFunctionUrlConfigCommandInput,
  type DeleteFunctionUrlConfigCommandOutput,
  DeleteFunctionUrlConfigCommand,
} from "./commands/DeleteFunctionUrlConfigCommand";
import {
  type DeleteLayerCommandInput,
  type DeleteLayerCommandOutput,
  DeleteLayerCommand,
} from "./commands/DeleteLayerCommand";
import {
  type DeleteLayerVersionCommandInput,
  type DeleteLayerVersionCommandOutput,
  DeleteLayerVersionCommand,
} from "./commands/DeleteLayerVersionCommand";
import {
  type DeleteProvisionedConcurrencyConfigCommandInput,
  type DeleteProvisionedConcurrencyConfigCommandOutput,
  DeleteProvisionedConcurrencyConfigCommand,
} from "./commands/DeleteProvisionedConcurrencyConfigCommand";
import {
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeleteResourcePolicyCommand,
} from "./commands/DeleteResourcePolicyCommand";
import {
  type GetAccountSettingsCommandInput,
  type GetAccountSettingsCommandOutput,
  GetAccountSettingsCommand,
} from "./commands/GetAccountSettingsCommand";
import { type GetAliasCommandInput, type GetAliasCommandOutput, GetAliasCommand } from "./commands/GetAliasCommand";
import {
  type GetCapacityProviderCommandInput,
  type GetCapacityProviderCommandOutput,
  GetCapacityProviderCommand,
} from "./commands/GetCapacityProviderCommand";
import {
  type GetCodeSigningConfigCommandInput,
  type GetCodeSigningConfigCommandOutput,
  GetCodeSigningConfigCommand,
} from "./commands/GetCodeSigningConfigCommand";
import {
  type GetDurableExecutionCommandInput,
  type GetDurableExecutionCommandOutput,
  GetDurableExecutionCommand,
} from "./commands/GetDurableExecutionCommand";
import {
  type GetDurableExecutionHistoryCommandInput,
  type GetDurableExecutionHistoryCommandOutput,
  GetDurableExecutionHistoryCommand,
} from "./commands/GetDurableExecutionHistoryCommand";
import {
  type GetDurableExecutionJobCommandInput,
  type GetDurableExecutionJobCommandOutput,
  GetDurableExecutionJobCommand,
} from "./commands/GetDurableExecutionJobCommand";
import {
  type GetDurableExecutionStateCommandInput,
  type GetDurableExecutionStateCommandOutput,
  GetDurableExecutionStateCommand,
} from "./commands/GetDurableExecutionStateCommand";
import {
  type GetEventSourceMappingCommandInput,
  type GetEventSourceMappingCommandOutput,
  GetEventSourceMappingCommand,
} from "./commands/GetEventSourceMappingCommand";
import {
  type GetFunctionCodeSigningConfigCommandInput,
  type GetFunctionCodeSigningConfigCommandOutput,
  GetFunctionCodeSigningConfigCommand,
} from "./commands/GetFunctionCodeSigningConfigCommand";
import {
  type GetFunctionCommandInput,
  type GetFunctionCommandOutput,
  GetFunctionCommand,
} from "./commands/GetFunctionCommand";
import {
  type GetFunctionConcurrencyCommandInput,
  type GetFunctionConcurrencyCommandOutput,
  GetFunctionConcurrencyCommand,
} from "./commands/GetFunctionConcurrencyCommand";
import {
  type GetFunctionConfigurationCommandInput,
  type GetFunctionConfigurationCommandOutput,
  GetFunctionConfigurationCommand,
} from "./commands/GetFunctionConfigurationCommand";
import {
  type GetFunctionEventInvokeConfigCommandInput,
  type GetFunctionEventInvokeConfigCommandOutput,
  GetFunctionEventInvokeConfigCommand,
} from "./commands/GetFunctionEventInvokeConfigCommand";
import {
  type GetFunctionRecursionConfigCommandInput,
  type GetFunctionRecursionConfigCommandOutput,
  GetFunctionRecursionConfigCommand,
} from "./commands/GetFunctionRecursionConfigCommand";
import {
  type GetFunctionScalingConfigCommandInput,
  type GetFunctionScalingConfigCommandOutput,
  GetFunctionScalingConfigCommand,
} from "./commands/GetFunctionScalingConfigCommand";
import {
  type GetFunctionUrlConfigCommandInput,
  type GetFunctionUrlConfigCommandOutput,
  GetFunctionUrlConfigCommand,
} from "./commands/GetFunctionUrlConfigCommand";
import { type GetLayerCommandInput, type GetLayerCommandOutput, GetLayerCommand } from "./commands/GetLayerCommand";
import {
  type GetLayerVersionByArnCommandInput,
  type GetLayerVersionByArnCommandOutput,
  GetLayerVersionByArnCommand,
} from "./commands/GetLayerVersionByArnCommand";
import {
  type GetLayerVersionCommandInput,
  type GetLayerVersionCommandOutput,
  GetLayerVersionCommand,
} from "./commands/GetLayerVersionCommand";
import {
  type GetLayerVersionPolicyCommandInput,
  type GetLayerVersionPolicyCommandOutput,
  GetLayerVersionPolicyCommand,
} from "./commands/GetLayerVersionPolicyCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import {
  type GetProvisionedConcurrencyConfigCommandInput,
  type GetProvisionedConcurrencyConfigCommandOutput,
  GetProvisionedConcurrencyConfigCommand,
} from "./commands/GetProvisionedConcurrencyConfigCommand";
import {
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetResourcePolicyCommand,
} from "./commands/GetResourcePolicyCommand";
import {
  type GetRuntimeManagementConfigCommandInput,
  type GetRuntimeManagementConfigCommandOutput,
  GetRuntimeManagementConfigCommand,
} from "./commands/GetRuntimeManagementConfigCommand";
import {
  type InvokeAsyncCommandInput,
  type InvokeAsyncCommandOutput,
  InvokeAsyncCommand,
} from "./commands/InvokeAsyncCommand";
import { type InvokeCommandInput, type InvokeCommandOutput, InvokeCommand } from "./commands/InvokeCommand";
import {
  type InvokeWithResponseStreamCommandInput,
  type InvokeWithResponseStreamCommandOutput,
  InvokeWithResponseStreamCommand,
} from "./commands/InvokeWithResponseStreamCommand";
import {
  type ListAliasesCommandInput,
  type ListAliasesCommandOutput,
  ListAliasesCommand,
} from "./commands/ListAliasesCommand";
import {
  type ListCapacityProvidersCommandInput,
  type ListCapacityProvidersCommandOutput,
  ListCapacityProvidersCommand,
} from "./commands/ListCapacityProvidersCommand";
import {
  type ListCodeSigningConfigsCommandInput,
  type ListCodeSigningConfigsCommandOutput,
  ListCodeSigningConfigsCommand,
} from "./commands/ListCodeSigningConfigsCommand";
import {
  type ListDurableExecutionJobsCommandInput,
  type ListDurableExecutionJobsCommandOutput,
  ListDurableExecutionJobsCommand,
} from "./commands/ListDurableExecutionJobsCommand";
import {
  type ListDurableExecutionsByFunctionCommandInput,
  type ListDurableExecutionsByFunctionCommandOutput,
  ListDurableExecutionsByFunctionCommand,
} from "./commands/ListDurableExecutionsByFunctionCommand";
import {
  type ListEventSourceMappingsCommandInput,
  type ListEventSourceMappingsCommandOutput,
  ListEventSourceMappingsCommand,
} from "./commands/ListEventSourceMappingsCommand";
import {
  type ListFunctionEventInvokeConfigsCommandInput,
  type ListFunctionEventInvokeConfigsCommandOutput,
  ListFunctionEventInvokeConfigsCommand,
} from "./commands/ListFunctionEventInvokeConfigsCommand";
import {
  type ListFunctionsByCodeSigningConfigCommandInput,
  type ListFunctionsByCodeSigningConfigCommandOutput,
  ListFunctionsByCodeSigningConfigCommand,
} from "./commands/ListFunctionsByCodeSigningConfigCommand";
import {
  type ListFunctionsCommandInput,
  type ListFunctionsCommandOutput,
  ListFunctionsCommand,
} from "./commands/ListFunctionsCommand";
import {
  type ListFunctionUrlConfigsCommandInput,
  type ListFunctionUrlConfigsCommandOutput,
  ListFunctionUrlConfigsCommand,
} from "./commands/ListFunctionUrlConfigsCommand";
import {
  type ListFunctionVersionsByCapacityProviderCommandInput,
  type ListFunctionVersionsByCapacityProviderCommandOutput,
  ListFunctionVersionsByCapacityProviderCommand,
} from "./commands/ListFunctionVersionsByCapacityProviderCommand";
import {
  type ListLayersCommandInput,
  type ListLayersCommandOutput,
  ListLayersCommand,
} from "./commands/ListLayersCommand";
import {
  type ListLayerVersionsCommandInput,
  type ListLayerVersionsCommandOutput,
  ListLayerVersionsCommand,
} from "./commands/ListLayerVersionsCommand";
import {
  type ListProvisionedConcurrencyConfigsCommandInput,
  type ListProvisionedConcurrencyConfigsCommandOutput,
  ListProvisionedConcurrencyConfigsCommand,
} from "./commands/ListProvisionedConcurrencyConfigsCommand";
import { type ListTagsCommandInput, type ListTagsCommandOutput, ListTagsCommand } from "./commands/ListTagsCommand";
import {
  type ListVersionsByFunctionCommandInput,
  type ListVersionsByFunctionCommandOutput,
  ListVersionsByFunctionCommand,
} from "./commands/ListVersionsByFunctionCommand";
import {
  type PauseDurableExecutionCommandInput,
  type PauseDurableExecutionCommandOutput,
  PauseDurableExecutionCommand,
} from "./commands/PauseDurableExecutionCommand";
import {
  type PublishLayerVersionCommandInput,
  type PublishLayerVersionCommandOutput,
  PublishLayerVersionCommand,
} from "./commands/PublishLayerVersionCommand";
import {
  type PublishVersionCommandInput,
  type PublishVersionCommandOutput,
  PublishVersionCommand,
} from "./commands/PublishVersionCommand";
import {
  type PutFunctionCodeSigningConfigCommandInput,
  type PutFunctionCodeSigningConfigCommandOutput,
  PutFunctionCodeSigningConfigCommand,
} from "./commands/PutFunctionCodeSigningConfigCommand";
import {
  type PutFunctionConcurrencyCommandInput,
  type PutFunctionConcurrencyCommandOutput,
  PutFunctionConcurrencyCommand,
} from "./commands/PutFunctionConcurrencyCommand";
import {
  type PutFunctionEventInvokeConfigCommandInput,
  type PutFunctionEventInvokeConfigCommandOutput,
  PutFunctionEventInvokeConfigCommand,
} from "./commands/PutFunctionEventInvokeConfigCommand";
import {
  type PutFunctionRecursionConfigCommandInput,
  type PutFunctionRecursionConfigCommandOutput,
  PutFunctionRecursionConfigCommand,
} from "./commands/PutFunctionRecursionConfigCommand";
import {
  type PutFunctionScalingConfigCommandInput,
  type PutFunctionScalingConfigCommandOutput,
  PutFunctionScalingConfigCommand,
} from "./commands/PutFunctionScalingConfigCommand";
import {
  type PutProvisionedConcurrencyConfigCommandInput,
  type PutProvisionedConcurrencyConfigCommandOutput,
  PutProvisionedConcurrencyConfigCommand,
} from "./commands/PutProvisionedConcurrencyConfigCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import {
  type PutRuntimeManagementConfigCommandInput,
  type PutRuntimeManagementConfigCommandOutput,
  PutRuntimeManagementConfigCommand,
} from "./commands/PutRuntimeManagementConfigCommand";
import {
  type RemoveLayerVersionPermissionCommandInput,
  type RemoveLayerVersionPermissionCommandOutput,
  RemoveLayerVersionPermissionCommand,
} from "./commands/RemoveLayerVersionPermissionCommand";
import {
  type RemovePermissionCommandInput,
  type RemovePermissionCommandOutput,
  RemovePermissionCommand,
} from "./commands/RemovePermissionCommand";
import {
  type ResumeDurableExecutionCommandInput,
  type ResumeDurableExecutionCommandOutput,
  ResumeDurableExecutionCommand,
} from "./commands/ResumeDurableExecutionCommand";
import {
  type SendDurableExecutionCallbackFailureCommandInput,
  type SendDurableExecutionCallbackFailureCommandOutput,
  SendDurableExecutionCallbackFailureCommand,
} from "./commands/SendDurableExecutionCallbackFailureCommand";
import {
  type SendDurableExecutionCallbackHeartbeatCommandInput,
  type SendDurableExecutionCallbackHeartbeatCommandOutput,
  SendDurableExecutionCallbackHeartbeatCommand,
} from "./commands/SendDurableExecutionCallbackHeartbeatCommand";
import {
  type SendDurableExecutionCallbackSuccessCommandInput,
  type SendDurableExecutionCallbackSuccessCommandOutput,
  SendDurableExecutionCallbackSuccessCommand,
} from "./commands/SendDurableExecutionCallbackSuccessCommand";
import {
  type StopDurableExecutionCommandInput,
  type StopDurableExecutionCommandOutput,
  StopDurableExecutionCommand,
} from "./commands/StopDurableExecutionCommand";
import {
  type StopDurableExecutionsByFunctionCommandInput,
  type StopDurableExecutionsByFunctionCommandOutput,
  StopDurableExecutionsByFunctionCommand,
} from "./commands/StopDurableExecutionsByFunctionCommand";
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
  type UpdateAliasCommandInput,
  type UpdateAliasCommandOutput,
  UpdateAliasCommand,
} from "./commands/UpdateAliasCommand";
import {
  type UpdateCapacityProviderCommandInput,
  type UpdateCapacityProviderCommandOutput,
  UpdateCapacityProviderCommand,
} from "./commands/UpdateCapacityProviderCommand";
import {
  type UpdateCodeSigningConfigCommandInput,
  type UpdateCodeSigningConfigCommandOutput,
  UpdateCodeSigningConfigCommand,
} from "./commands/UpdateCodeSigningConfigCommand";
import {
  type UpdateEventSourceMappingCommandInput,
  type UpdateEventSourceMappingCommandOutput,
  UpdateEventSourceMappingCommand,
} from "./commands/UpdateEventSourceMappingCommand";
import {
  type UpdateFunctionCodeCommandInput,
  type UpdateFunctionCodeCommandOutput,
  UpdateFunctionCodeCommand,
} from "./commands/UpdateFunctionCodeCommand";
import {
  type UpdateFunctionConfigurationCommandInput,
  type UpdateFunctionConfigurationCommandOutput,
  UpdateFunctionConfigurationCommand,
} from "./commands/UpdateFunctionConfigurationCommand";
import {
  type UpdateFunctionEventInvokeConfigCommandInput,
  type UpdateFunctionEventInvokeConfigCommandOutput,
  UpdateFunctionEventInvokeConfigCommand,
} from "./commands/UpdateFunctionEventInvokeConfigCommand";
import {
  type UpdateFunctionUrlConfigCommandInput,
  type UpdateFunctionUrlConfigCommandOutput,
  UpdateFunctionUrlConfigCommand,
} from "./commands/UpdateFunctionUrlConfigCommand";
import {
  type UpdateLayerCommandInput,
  type UpdateLayerCommandOutput,
  UpdateLayerCommand,
} from "./commands/UpdateLayerCommand";
import { LambdaClient } from "./LambdaClient";
import type { LambdaServiceException } from "./models/LambdaServiceException";
import { paginateGetDurableExecutionHistory } from "./pagination/GetDurableExecutionHistoryPaginator";
import { paginateGetDurableExecutionState } from "./pagination/GetDurableExecutionStatePaginator";
import { paginateListAliases } from "./pagination/ListAliasesPaginator";
import { paginateListCapacityProviders } from "./pagination/ListCapacityProvidersPaginator";
import { paginateListCodeSigningConfigs } from "./pagination/ListCodeSigningConfigsPaginator";
import { paginateListDurableExecutionJobs } from "./pagination/ListDurableExecutionJobsPaginator";
import { paginateListDurableExecutionsByFunction } from "./pagination/ListDurableExecutionsByFunctionPaginator";
import { paginateListEventSourceMappings } from "./pagination/ListEventSourceMappingsPaginator";
import { paginateListFunctionEventInvokeConfigs } from "./pagination/ListFunctionEventInvokeConfigsPaginator";
import { paginateListFunctionsByCodeSigningConfig } from "./pagination/ListFunctionsByCodeSigningConfigPaginator";
import { paginateListFunctions } from "./pagination/ListFunctionsPaginator";
import { paginateListFunctionUrlConfigs } from "./pagination/ListFunctionUrlConfigsPaginator";
import {
  paginateListFunctionVersionsByCapacityProvider,
} from "./pagination/ListFunctionVersionsByCapacityProviderPaginator";
import { paginateListLayers } from "./pagination/ListLayersPaginator";
import { paginateListLayerVersions } from "./pagination/ListLayerVersionsPaginator";
import { paginateListProvisionedConcurrencyConfigs } from "./pagination/ListProvisionedConcurrencyConfigsPaginator";
import { paginateListVersionsByFunction } from "./pagination/ListVersionsByFunctionPaginator";
import { waitUntilFunctionActive } from "./waiters/waitForFunctionActive";
import { waitUntilFunctionActiveV2 } from "./waiters/waitForFunctionActiveV2";
import { waitUntilFunctionExists } from "./waiters/waitForFunctionExists";
import { waitUntilFunctionUpdated } from "./waiters/waitForFunctionUpdated";
import { waitUntilFunctionUpdatedV2 } from "./waiters/waitForFunctionUpdatedV2";
import { waitUntilLayerActive } from "./waiters/waitForLayerActive";
import { waitUntilLayerUpdated } from "./waiters/waitForLayerUpdated";
import { waitUntilPublishedVersionActive } from "./waiters/waitForPublishedVersionActive";

const commands = {
  AddLayerVersionPermissionCommand,
  AddPermissionCommand,
  CancelDurableExecutionJobCommand,
  CheckpointDurableExecutionCommand,
  CreateAliasCommand,
  CreateCapacityProviderCommand,
  CreateCodeSigningConfigCommand,
  CreateEventSourceMappingCommand,
  CreateFunctionCommand,
  CreateFunctionUrlConfigCommand,
  CreateLayerCommand,
  DeleteAliasCommand,
  DeleteCapacityProviderCommand,
  DeleteCodeSigningConfigCommand,
  DeleteDurableExecutionCommand,
  DeleteEventSourceMappingCommand,
  DeleteFunctionCommand,
  DeleteFunctionCodeSigningConfigCommand,
  DeleteFunctionConcurrencyCommand,
  DeleteFunctionEventInvokeConfigCommand,
  DeleteFunctionUrlConfigCommand,
  DeleteLayerCommand,
  DeleteLayerVersionCommand,
  DeleteProvisionedConcurrencyConfigCommand,
  DeleteResourcePolicyCommand,
  GetAccountSettingsCommand,
  GetAliasCommand,
  GetCapacityProviderCommand,
  GetCodeSigningConfigCommand,
  GetDurableExecutionCommand,
  GetDurableExecutionHistoryCommand,
  GetDurableExecutionJobCommand,
  GetDurableExecutionStateCommand,
  GetEventSourceMappingCommand,
  GetFunctionCommand,
  GetFunctionCodeSigningConfigCommand,
  GetFunctionConcurrencyCommand,
  GetFunctionConfigurationCommand,
  GetFunctionEventInvokeConfigCommand,
  GetFunctionRecursionConfigCommand,
  GetFunctionScalingConfigCommand,
  GetFunctionUrlConfigCommand,
  GetLayerCommand,
  GetLayerVersionCommand,
  GetLayerVersionByArnCommand,
  GetLayerVersionPolicyCommand,
  GetPolicyCommand,
  GetProvisionedConcurrencyConfigCommand,
  GetResourcePolicyCommand,
  GetRuntimeManagementConfigCommand,
  InvokeCommand,
  InvokeAsyncCommand,
  InvokeWithResponseStreamCommand,
  ListAliasesCommand,
  ListCapacityProvidersCommand,
  ListCodeSigningConfigsCommand,
  ListDurableExecutionJobsCommand,
  ListDurableExecutionsByFunctionCommand,
  ListEventSourceMappingsCommand,
  ListFunctionEventInvokeConfigsCommand,
  ListFunctionsCommand,
  ListFunctionsByCodeSigningConfigCommand,
  ListFunctionUrlConfigsCommand,
  ListFunctionVersionsByCapacityProviderCommand,
  ListLayersCommand,
  ListLayerVersionsCommand,
  ListProvisionedConcurrencyConfigsCommand,
  ListTagsCommand,
  ListVersionsByFunctionCommand,
  PauseDurableExecutionCommand,
  PublishLayerVersionCommand,
  PublishVersionCommand,
  PutFunctionCodeSigningConfigCommand,
  PutFunctionConcurrencyCommand,
  PutFunctionEventInvokeConfigCommand,
  PutFunctionRecursionConfigCommand,
  PutFunctionScalingConfigCommand,
  PutProvisionedConcurrencyConfigCommand,
  PutResourcePolicyCommand,
  PutRuntimeManagementConfigCommand,
  RemoveLayerVersionPermissionCommand,
  RemovePermissionCommand,
  ResumeDurableExecutionCommand,
  SendDurableExecutionCallbackFailureCommand,
  SendDurableExecutionCallbackHeartbeatCommand,
  SendDurableExecutionCallbackSuccessCommand,
  StopDurableExecutionCommand,
  StopDurableExecutionsByFunctionCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAliasCommand,
  UpdateCapacityProviderCommand,
  UpdateCodeSigningConfigCommand,
  UpdateEventSourceMappingCommand,
  UpdateFunctionCodeCommand,
  UpdateFunctionConfigurationCommand,
  UpdateFunctionEventInvokeConfigCommand,
  UpdateFunctionUrlConfigCommand,
  UpdateLayerCommand,
};
const paginators = {
  paginateGetDurableExecutionHistory,
  paginateGetDurableExecutionState,
  paginateListAliases,
  paginateListCapacityProviders,
  paginateListCodeSigningConfigs,
  paginateListDurableExecutionJobs,
  paginateListDurableExecutionsByFunction,
  paginateListEventSourceMappings,
  paginateListFunctionEventInvokeConfigs,
  paginateListFunctions,
  paginateListFunctionsByCodeSigningConfig,
  paginateListFunctionUrlConfigs,
  paginateListFunctionVersionsByCapacityProvider,
  paginateListLayers,
  paginateListLayerVersions,
  paginateListProvisionedConcurrencyConfigs,
  paginateListVersionsByFunction,
};
const waiters = {
  waitUntilFunctionActiveV2,
  waitUntilFunctionExists,
  waitUntilFunctionUpdatedV2,
  waitUntilFunctionActive,
  waitUntilFunctionUpdated,
  waitUntilPublishedVersionActive,
  waitUntilLayerActive,
  waitUntilLayerUpdated,
};

/**
 * @public
 */
export interface LambdaRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Lambda {
  /**
   * @see {@link AddLayerVersionPermissionCommand}
   */
  addLayerVersionPermission(
    args: AddLayerVersionPermissionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<AddLayerVersionPermissionCommandOutput>;
  addLayerVersionPermission(
    args: AddLayerVersionPermissionCommandInput,
    cb: (err: any, data?: AddLayerVersionPermissionCommandOutput) => void
  ): void;
  addLayerVersionPermission(
    args: AddLayerVersionPermissionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: AddLayerVersionPermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link AddPermissionCommand}
   */
  addPermission(
    args: AddPermissionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<AddPermissionCommandOutput>;
  addPermission(
    args: AddPermissionCommandInput,
    cb: (err: any, data?: AddPermissionCommandOutput) => void
  ): void;
  addPermission(
    args: AddPermissionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: AddPermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelDurableExecutionJobCommand}
   */
  cancelDurableExecutionJob(
    args: CancelDurableExecutionJobCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CancelDurableExecutionJobCommandOutput>;
  cancelDurableExecutionJob(
    args: CancelDurableExecutionJobCommandInput,
    cb: (err: any, data?: CancelDurableExecutionJobCommandOutput) => void
  ): void;
  cancelDurableExecutionJob(
    args: CancelDurableExecutionJobCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CancelDurableExecutionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CheckpointDurableExecutionCommand}
   */
  checkpointDurableExecution(
    args: CheckpointDurableExecutionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CheckpointDurableExecutionCommandOutput>;
  checkpointDurableExecution(
    args: CheckpointDurableExecutionCommandInput,
    cb: (err: any, data?: CheckpointDurableExecutionCommandOutput) => void
  ): void;
  checkpointDurableExecution(
    args: CheckpointDurableExecutionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CheckpointDurableExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAliasCommand}
   */
  createAlias(
    args: CreateAliasCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CreateAliasCommandOutput>;
  createAlias(
    args: CreateAliasCommandInput,
    cb: (err: any, data?: CreateAliasCommandOutput) => void
  ): void;
  createAlias(
    args: CreateAliasCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CreateAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityProviderCommand}
   */
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CreateCapacityProviderCommandOutput>;
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    cb: (err: any, data?: CreateCapacityProviderCommandOutput) => void
  ): void;
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CreateCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCodeSigningConfigCommand}
   */
  createCodeSigningConfig(
    args: CreateCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CreateCodeSigningConfigCommandOutput>;
  createCodeSigningConfig(
    args: CreateCodeSigningConfigCommandInput,
    cb: (err: any, data?: CreateCodeSigningConfigCommandOutput) => void
  ): void;
  createCodeSigningConfig(
    args: CreateCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CreateCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEventSourceMappingCommand}
   */
  createEventSourceMapping(
    args: CreateEventSourceMappingCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CreateEventSourceMappingCommandOutput>;
  createEventSourceMapping(
    args: CreateEventSourceMappingCommandInput,
    cb: (err: any, data?: CreateEventSourceMappingCommandOutput) => void
  ): void;
  createEventSourceMapping(
    args: CreateEventSourceMappingCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CreateEventSourceMappingCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFunctionCommand}
   */
  createFunction(
    args: CreateFunctionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CreateFunctionCommandOutput>;
  createFunction(
    args: CreateFunctionCommandInput,
    cb: (err: any, data?: CreateFunctionCommandOutput) => void
  ): void;
  createFunction(
    args: CreateFunctionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CreateFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFunctionUrlConfigCommand}
   */
  createFunctionUrlConfig(
    args: CreateFunctionUrlConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CreateFunctionUrlConfigCommandOutput>;
  createFunctionUrlConfig(
    args: CreateFunctionUrlConfigCommandInput,
    cb: (err: any, data?: CreateFunctionUrlConfigCommandOutput) => void
  ): void;
  createFunctionUrlConfig(
    args: CreateFunctionUrlConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CreateFunctionUrlConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLayerCommand}
   */
  createLayer(
    args: CreateLayerCommandInput,
    options?: LambdaRequestOptions
  ): Promise<CreateLayerCommandOutput>;
  createLayer(
    args: CreateLayerCommandInput,
    cb: (err: any, data?: CreateLayerCommandOutput) => void
  ): void;
  createLayer(
    args: CreateLayerCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: CreateLayerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAliasCommand}
   */
  deleteAlias(
    args: DeleteAliasCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteAliasCommandOutput>;
  deleteAlias(
    args: DeleteAliasCommandInput,
    cb: (err: any, data?: DeleteAliasCommandOutput) => void
  ): void;
  deleteAlias(
    args: DeleteAliasCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCapacityProviderCommand}
   */
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteCapacityProviderCommandOutput>;
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    cb: (err: any, data?: DeleteCapacityProviderCommandOutput) => void
  ): void;
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCodeSigningConfigCommand}
   */
  deleteCodeSigningConfig(
    args: DeleteCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteCodeSigningConfigCommandOutput>;
  deleteCodeSigningConfig(
    args: DeleteCodeSigningConfigCommandInput,
    cb: (err: any, data?: DeleteCodeSigningConfigCommandOutput) => void
  ): void;
  deleteCodeSigningConfig(
    args: DeleteCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDurableExecutionCommand}
   */
  deleteDurableExecution(
    args: DeleteDurableExecutionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteDurableExecutionCommandOutput>;
  deleteDurableExecution(
    args: DeleteDurableExecutionCommandInput,
    cb: (err: any, data?: DeleteDurableExecutionCommandOutput) => void
  ): void;
  deleteDurableExecution(
    args: DeleteDurableExecutionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteDurableExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEventSourceMappingCommand}
   */
  deleteEventSourceMapping(
    args: DeleteEventSourceMappingCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteEventSourceMappingCommandOutput>;
  deleteEventSourceMapping(
    args: DeleteEventSourceMappingCommandInput,
    cb: (err: any, data?: DeleteEventSourceMappingCommandOutput) => void
  ): void;
  deleteEventSourceMapping(
    args: DeleteEventSourceMappingCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteEventSourceMappingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFunctionCommand}
   */
  deleteFunction(
    args: DeleteFunctionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteFunctionCommandOutput>;
  deleteFunction(
    args: DeleteFunctionCommandInput,
    cb: (err: any, data?: DeleteFunctionCommandOutput) => void
  ): void;
  deleteFunction(
    args: DeleteFunctionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFunctionCodeSigningConfigCommand}
   */
  deleteFunctionCodeSigningConfig(
    args: DeleteFunctionCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteFunctionCodeSigningConfigCommandOutput>;
  deleteFunctionCodeSigningConfig(
    args: DeleteFunctionCodeSigningConfigCommandInput,
    cb: (err: any, data?: DeleteFunctionCodeSigningConfigCommandOutput) => void
  ): void;
  deleteFunctionCodeSigningConfig(
    args: DeleteFunctionCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteFunctionCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFunctionConcurrencyCommand}
   */
  deleteFunctionConcurrency(
    args: DeleteFunctionConcurrencyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteFunctionConcurrencyCommandOutput>;
  deleteFunctionConcurrency(
    args: DeleteFunctionConcurrencyCommandInput,
    cb: (err: any, data?: DeleteFunctionConcurrencyCommandOutput) => void
  ): void;
  deleteFunctionConcurrency(
    args: DeleteFunctionConcurrencyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteFunctionConcurrencyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFunctionEventInvokeConfigCommand}
   */
  deleteFunctionEventInvokeConfig(
    args: DeleteFunctionEventInvokeConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteFunctionEventInvokeConfigCommandOutput>;
  deleteFunctionEventInvokeConfig(
    args: DeleteFunctionEventInvokeConfigCommandInput,
    cb: (err: any, data?: DeleteFunctionEventInvokeConfigCommandOutput) => void
  ): void;
  deleteFunctionEventInvokeConfig(
    args: DeleteFunctionEventInvokeConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteFunctionEventInvokeConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFunctionUrlConfigCommand}
   */
  deleteFunctionUrlConfig(
    args: DeleteFunctionUrlConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteFunctionUrlConfigCommandOutput>;
  deleteFunctionUrlConfig(
    args: DeleteFunctionUrlConfigCommandInput,
    cb: (err: any, data?: DeleteFunctionUrlConfigCommandOutput) => void
  ): void;
  deleteFunctionUrlConfig(
    args: DeleteFunctionUrlConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteFunctionUrlConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLayerCommand}
   */
  deleteLayer(
    args: DeleteLayerCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteLayerCommandOutput>;
  deleteLayer(
    args: DeleteLayerCommandInput,
    cb: (err: any, data?: DeleteLayerCommandOutput) => void
  ): void;
  deleteLayer(
    args: DeleteLayerCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteLayerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLayerVersionCommand}
   */
  deleteLayerVersion(
    args: DeleteLayerVersionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteLayerVersionCommandOutput>;
  deleteLayerVersion(
    args: DeleteLayerVersionCommandInput,
    cb: (err: any, data?: DeleteLayerVersionCommandOutput) => void
  ): void;
  deleteLayerVersion(
    args: DeleteLayerVersionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteLayerVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProvisionedConcurrencyConfigCommand}
   */
  deleteProvisionedConcurrencyConfig(
    args: DeleteProvisionedConcurrencyConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteProvisionedConcurrencyConfigCommandOutput>;
  deleteProvisionedConcurrencyConfig(
    args: DeleteProvisionedConcurrencyConfigCommandInput,
    cb: (err: any, data?: DeleteProvisionedConcurrencyConfigCommandOutput) => void
  ): void;
  deleteProvisionedConcurrencyConfig(
    args: DeleteProvisionedConcurrencyConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteProvisionedConcurrencyConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountSettingsCommand}
   */
  getAccountSettings(): Promise<GetAccountSettingsCommandOutput>;
  getAccountSettings(
    args: GetAccountSettingsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetAccountSettingsCommandOutput>;
  getAccountSettings(
    args: GetAccountSettingsCommandInput,
    cb: (err: any, data?: GetAccountSettingsCommandOutput) => void
  ): void;
  getAccountSettings(
    args: GetAccountSettingsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetAccountSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAliasCommand}
   */
  getAlias(
    args: GetAliasCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetAliasCommandOutput>;
  getAlias(
    args: GetAliasCommandInput,
    cb: (err: any, data?: GetAliasCommandOutput) => void
  ): void;
  getAlias(
    args: GetAliasCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityProviderCommand}
   */
  getCapacityProvider(
    args: GetCapacityProviderCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetCapacityProviderCommandOutput>;
  getCapacityProvider(
    args: GetCapacityProviderCommandInput,
    cb: (err: any, data?: GetCapacityProviderCommandOutput) => void
  ): void;
  getCapacityProvider(
    args: GetCapacityProviderCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodeSigningConfigCommand}
   */
  getCodeSigningConfig(
    args: GetCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetCodeSigningConfigCommandOutput>;
  getCodeSigningConfig(
    args: GetCodeSigningConfigCommandInput,
    cb: (err: any, data?: GetCodeSigningConfigCommandOutput) => void
  ): void;
  getCodeSigningConfig(
    args: GetCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDurableExecutionCommand}
   */
  getDurableExecution(
    args: GetDurableExecutionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetDurableExecutionCommandOutput>;
  getDurableExecution(
    args: GetDurableExecutionCommandInput,
    cb: (err: any, data?: GetDurableExecutionCommandOutput) => void
  ): void;
  getDurableExecution(
    args: GetDurableExecutionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetDurableExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDurableExecutionHistoryCommand}
   */
  getDurableExecutionHistory(
    args: GetDurableExecutionHistoryCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetDurableExecutionHistoryCommandOutput>;
  getDurableExecutionHistory(
    args: GetDurableExecutionHistoryCommandInput,
    cb: (err: any, data?: GetDurableExecutionHistoryCommandOutput) => void
  ): void;
  getDurableExecutionHistory(
    args: GetDurableExecutionHistoryCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetDurableExecutionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDurableExecutionJobCommand}
   */
  getDurableExecutionJob(
    args: GetDurableExecutionJobCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetDurableExecutionJobCommandOutput>;
  getDurableExecutionJob(
    args: GetDurableExecutionJobCommandInput,
    cb: (err: any, data?: GetDurableExecutionJobCommandOutput) => void
  ): void;
  getDurableExecutionJob(
    args: GetDurableExecutionJobCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetDurableExecutionJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDurableExecutionStateCommand}
   */
  getDurableExecutionState(
    args: GetDurableExecutionStateCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetDurableExecutionStateCommandOutput>;
  getDurableExecutionState(
    args: GetDurableExecutionStateCommandInput,
    cb: (err: any, data?: GetDurableExecutionStateCommandOutput) => void
  ): void;
  getDurableExecutionState(
    args: GetDurableExecutionStateCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetDurableExecutionStateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEventSourceMappingCommand}
   */
  getEventSourceMapping(
    args: GetEventSourceMappingCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetEventSourceMappingCommandOutput>;
  getEventSourceMapping(
    args: GetEventSourceMappingCommandInput,
    cb: (err: any, data?: GetEventSourceMappingCommandOutput) => void
  ): void;
  getEventSourceMapping(
    args: GetEventSourceMappingCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetEventSourceMappingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionCommand}
   */
  getFunction(
    args: GetFunctionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionCommandOutput>;
  getFunction(
    args: GetFunctionCommandInput,
    cb: (err: any, data?: GetFunctionCommandOutput) => void
  ): void;
  getFunction(
    args: GetFunctionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionCodeSigningConfigCommand}
   */
  getFunctionCodeSigningConfig(
    args: GetFunctionCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionCodeSigningConfigCommandOutput>;
  getFunctionCodeSigningConfig(
    args: GetFunctionCodeSigningConfigCommandInput,
    cb: (err: any, data?: GetFunctionCodeSigningConfigCommandOutput) => void
  ): void;
  getFunctionCodeSigningConfig(
    args: GetFunctionCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionConcurrencyCommand}
   */
  getFunctionConcurrency(
    args: GetFunctionConcurrencyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionConcurrencyCommandOutput>;
  getFunctionConcurrency(
    args: GetFunctionConcurrencyCommandInput,
    cb: (err: any, data?: GetFunctionConcurrencyCommandOutput) => void
  ): void;
  getFunctionConcurrency(
    args: GetFunctionConcurrencyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionConcurrencyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionConfigurationCommand}
   */
  getFunctionConfiguration(
    args: GetFunctionConfigurationCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionConfigurationCommandOutput>;
  getFunctionConfiguration(
    args: GetFunctionConfigurationCommandInput,
    cb: (err: any, data?: GetFunctionConfigurationCommandOutput) => void
  ): void;
  getFunctionConfiguration(
    args: GetFunctionConfigurationCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionEventInvokeConfigCommand}
   */
  getFunctionEventInvokeConfig(
    args: GetFunctionEventInvokeConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionEventInvokeConfigCommandOutput>;
  getFunctionEventInvokeConfig(
    args: GetFunctionEventInvokeConfigCommandInput,
    cb: (err: any, data?: GetFunctionEventInvokeConfigCommandOutput) => void
  ): void;
  getFunctionEventInvokeConfig(
    args: GetFunctionEventInvokeConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionEventInvokeConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionRecursionConfigCommand}
   */
  getFunctionRecursionConfig(
    args: GetFunctionRecursionConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionRecursionConfigCommandOutput>;
  getFunctionRecursionConfig(
    args: GetFunctionRecursionConfigCommandInput,
    cb: (err: any, data?: GetFunctionRecursionConfigCommandOutput) => void
  ): void;
  getFunctionRecursionConfig(
    args: GetFunctionRecursionConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionRecursionConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionScalingConfigCommand}
   */
  getFunctionScalingConfig(
    args: GetFunctionScalingConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionScalingConfigCommandOutput>;
  getFunctionScalingConfig(
    args: GetFunctionScalingConfigCommandInput,
    cb: (err: any, data?: GetFunctionScalingConfigCommandOutput) => void
  ): void;
  getFunctionScalingConfig(
    args: GetFunctionScalingConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionScalingConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFunctionUrlConfigCommand}
   */
  getFunctionUrlConfig(
    args: GetFunctionUrlConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetFunctionUrlConfigCommandOutput>;
  getFunctionUrlConfig(
    args: GetFunctionUrlConfigCommandInput,
    cb: (err: any, data?: GetFunctionUrlConfigCommandOutput) => void
  ): void;
  getFunctionUrlConfig(
    args: GetFunctionUrlConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetFunctionUrlConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLayerCommand}
   */
  getLayer(
    args: GetLayerCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetLayerCommandOutput>;
  getLayer(
    args: GetLayerCommandInput,
    cb: (err: any, data?: GetLayerCommandOutput) => void
  ): void;
  getLayer(
    args: GetLayerCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetLayerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLayerVersionCommand}
   */
  getLayerVersion(
    args: GetLayerVersionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetLayerVersionCommandOutput>;
  getLayerVersion(
    args: GetLayerVersionCommandInput,
    cb: (err: any, data?: GetLayerVersionCommandOutput) => void
  ): void;
  getLayerVersion(
    args: GetLayerVersionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetLayerVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLayerVersionByArnCommand}
   */
  getLayerVersionByArn(
    args: GetLayerVersionByArnCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetLayerVersionByArnCommandOutput>;
  getLayerVersionByArn(
    args: GetLayerVersionByArnCommandInput,
    cb: (err: any, data?: GetLayerVersionByArnCommandOutput) => void
  ): void;
  getLayerVersionByArn(
    args: GetLayerVersionByArnCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetLayerVersionByArnCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLayerVersionPolicyCommand}
   */
  getLayerVersionPolicy(
    args: GetLayerVersionPolicyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetLayerVersionPolicyCommandOutput>;
  getLayerVersionPolicy(
    args: GetLayerVersionPolicyCommandInput,
    cb: (err: any, data?: GetLayerVersionPolicyCommandOutput) => void
  ): void;
  getLayerVersionPolicy(
    args: GetLayerVersionPolicyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetLayerVersionPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(
    args: GetPolicyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProvisionedConcurrencyConfigCommand}
   */
  getProvisionedConcurrencyConfig(
    args: GetProvisionedConcurrencyConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetProvisionedConcurrencyConfigCommandOutput>;
  getProvisionedConcurrencyConfig(
    args: GetProvisionedConcurrencyConfigCommandInput,
    cb: (err: any, data?: GetProvisionedConcurrencyConfigCommandOutput) => void
  ): void;
  getProvisionedConcurrencyConfig(
    args: GetProvisionedConcurrencyConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetProvisionedConcurrencyConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetResourcePolicyCommandOutput>;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRuntimeManagementConfigCommand}
   */
  getRuntimeManagementConfig(
    args: GetRuntimeManagementConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<GetRuntimeManagementConfigCommandOutput>;
  getRuntimeManagementConfig(
    args: GetRuntimeManagementConfigCommandInput,
    cb: (err: any, data?: GetRuntimeManagementConfigCommandOutput) => void
  ): void;
  getRuntimeManagementConfig(
    args: GetRuntimeManagementConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: GetRuntimeManagementConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeCommand}
   */
  invoke(
    args: InvokeCommandInput,
    options?: LambdaRequestOptions
  ): Promise<InvokeCommandOutput>;
  invoke(
    args: InvokeCommandInput,
    cb: (err: any, data?: InvokeCommandOutput) => void
  ): void;
  invoke(
    args: InvokeCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: InvokeCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeAsyncCommand}
   */
  invokeAsync(
    args: InvokeAsyncCommandInput,
    options?: LambdaRequestOptions
  ): Promise<InvokeAsyncCommandOutput>;
  invokeAsync(
    args: InvokeAsyncCommandInput,
    cb: (err: any, data?: InvokeAsyncCommandOutput) => void
  ): void;
  invokeAsync(
    args: InvokeAsyncCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: InvokeAsyncCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeWithResponseStreamCommand}
   */
  invokeWithResponseStream(
    args: InvokeWithResponseStreamCommandInput,
    options?: LambdaRequestOptions
  ): Promise<InvokeWithResponseStreamCommandOutput>;
  invokeWithResponseStream(
    args: InvokeWithResponseStreamCommandInput,
    cb: (err: any, data?: InvokeWithResponseStreamCommandOutput) => void
  ): void;
  invokeWithResponseStream(
    args: InvokeWithResponseStreamCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: InvokeWithResponseStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAliasesCommand}
   */
  listAliases(
    args: ListAliasesCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListAliasesCommandOutput>;
  listAliases(
    args: ListAliasesCommandInput,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;
  listAliases(
    args: ListAliasesCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCapacityProvidersCommand}
   */
  listCapacityProviders(): Promise<ListCapacityProvidersCommandOutput>;
  listCapacityProviders(
    args: ListCapacityProvidersCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListCapacityProvidersCommandOutput>;
  listCapacityProviders(
    args: ListCapacityProvidersCommandInput,
    cb: (err: any, data?: ListCapacityProvidersCommandOutput) => void
  ): void;
  listCapacityProviders(
    args: ListCapacityProvidersCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListCapacityProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeSigningConfigsCommand}
   */
  listCodeSigningConfigs(): Promise<ListCodeSigningConfigsCommandOutput>;
  listCodeSigningConfigs(
    args: ListCodeSigningConfigsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListCodeSigningConfigsCommandOutput>;
  listCodeSigningConfigs(
    args: ListCodeSigningConfigsCommandInput,
    cb: (err: any, data?: ListCodeSigningConfigsCommandOutput) => void
  ): void;
  listCodeSigningConfigs(
    args: ListCodeSigningConfigsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListCodeSigningConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDurableExecutionJobsCommand}
   */
  listDurableExecutionJobs(
    args: ListDurableExecutionJobsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListDurableExecutionJobsCommandOutput>;
  listDurableExecutionJobs(
    args: ListDurableExecutionJobsCommandInput,
    cb: (err: any, data?: ListDurableExecutionJobsCommandOutput) => void
  ): void;
  listDurableExecutionJobs(
    args: ListDurableExecutionJobsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListDurableExecutionJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDurableExecutionsByFunctionCommand}
   */
  listDurableExecutionsByFunction(
    args: ListDurableExecutionsByFunctionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListDurableExecutionsByFunctionCommandOutput>;
  listDurableExecutionsByFunction(
    args: ListDurableExecutionsByFunctionCommandInput,
    cb: (err: any, data?: ListDurableExecutionsByFunctionCommandOutput) => void
  ): void;
  listDurableExecutionsByFunction(
    args: ListDurableExecutionsByFunctionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListDurableExecutionsByFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEventSourceMappingsCommand}
   */
  listEventSourceMappings(): Promise<ListEventSourceMappingsCommandOutput>;
  listEventSourceMappings(
    args: ListEventSourceMappingsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListEventSourceMappingsCommandOutput>;
  listEventSourceMappings(
    args: ListEventSourceMappingsCommandInput,
    cb: (err: any, data?: ListEventSourceMappingsCommandOutput) => void
  ): void;
  listEventSourceMappings(
    args: ListEventSourceMappingsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListEventSourceMappingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFunctionEventInvokeConfigsCommand}
   */
  listFunctionEventInvokeConfigs(
    args: ListFunctionEventInvokeConfigsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListFunctionEventInvokeConfigsCommandOutput>;
  listFunctionEventInvokeConfigs(
    args: ListFunctionEventInvokeConfigsCommandInput,
    cb: (err: any, data?: ListFunctionEventInvokeConfigsCommandOutput) => void
  ): void;
  listFunctionEventInvokeConfigs(
    args: ListFunctionEventInvokeConfigsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListFunctionEventInvokeConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFunctionsCommand}
   */
  listFunctions(): Promise<ListFunctionsCommandOutput>;
  listFunctions(
    args: ListFunctionsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListFunctionsCommandOutput>;
  listFunctions(
    args: ListFunctionsCommandInput,
    cb: (err: any, data?: ListFunctionsCommandOutput) => void
  ): void;
  listFunctions(
    args: ListFunctionsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListFunctionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFunctionsByCodeSigningConfigCommand}
   */
  listFunctionsByCodeSigningConfig(
    args: ListFunctionsByCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListFunctionsByCodeSigningConfigCommandOutput>;
  listFunctionsByCodeSigningConfig(
    args: ListFunctionsByCodeSigningConfigCommandInput,
    cb: (err: any, data?: ListFunctionsByCodeSigningConfigCommandOutput) => void
  ): void;
  listFunctionsByCodeSigningConfig(
    args: ListFunctionsByCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListFunctionsByCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFunctionUrlConfigsCommand}
   */
  listFunctionUrlConfigs(
    args: ListFunctionUrlConfigsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListFunctionUrlConfigsCommandOutput>;
  listFunctionUrlConfigs(
    args: ListFunctionUrlConfigsCommandInput,
    cb: (err: any, data?: ListFunctionUrlConfigsCommandOutput) => void
  ): void;
  listFunctionUrlConfigs(
    args: ListFunctionUrlConfigsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListFunctionUrlConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFunctionVersionsByCapacityProviderCommand}
   */
  listFunctionVersionsByCapacityProvider(
    args: ListFunctionVersionsByCapacityProviderCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListFunctionVersionsByCapacityProviderCommandOutput>;
  listFunctionVersionsByCapacityProvider(
    args: ListFunctionVersionsByCapacityProviderCommandInput,
    cb: (err: any, data?: ListFunctionVersionsByCapacityProviderCommandOutput) => void
  ): void;
  listFunctionVersionsByCapacityProvider(
    args: ListFunctionVersionsByCapacityProviderCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListFunctionVersionsByCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLayersCommand}
   */
  listLayers(): Promise<ListLayersCommandOutput>;
  listLayers(
    args: ListLayersCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListLayersCommandOutput>;
  listLayers(
    args: ListLayersCommandInput,
    cb: (err: any, data?: ListLayersCommandOutput) => void
  ): void;
  listLayers(
    args: ListLayersCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListLayersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLayerVersionsCommand}
   */
  listLayerVersions(
    args: ListLayerVersionsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListLayerVersionsCommandOutput>;
  listLayerVersions(
    args: ListLayerVersionsCommandInput,
    cb: (err: any, data?: ListLayerVersionsCommandOutput) => void
  ): void;
  listLayerVersions(
    args: ListLayerVersionsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListLayerVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProvisionedConcurrencyConfigsCommand}
   */
  listProvisionedConcurrencyConfigs(
    args: ListProvisionedConcurrencyConfigsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListProvisionedConcurrencyConfigsCommandOutput>;
  listProvisionedConcurrencyConfigs(
    args: ListProvisionedConcurrencyConfigsCommandInput,
    cb: (err: any, data?: ListProvisionedConcurrencyConfigsCommandOutput) => void
  ): void;
  listProvisionedConcurrencyConfigs(
    args: ListProvisionedConcurrencyConfigsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListProvisionedConcurrencyConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsCommand}
   */
  listTags(
    args: ListTagsCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListTagsCommandOutput>;
  listTags(
    args: ListTagsCommandInput,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;
  listTags(
    args: ListTagsCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVersionsByFunctionCommand}
   */
  listVersionsByFunction(
    args: ListVersionsByFunctionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ListVersionsByFunctionCommandOutput>;
  listVersionsByFunction(
    args: ListVersionsByFunctionCommandInput,
    cb: (err: any, data?: ListVersionsByFunctionCommandOutput) => void
  ): void;
  listVersionsByFunction(
    args: ListVersionsByFunctionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ListVersionsByFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link PauseDurableExecutionCommand}
   */
  pauseDurableExecution(
    args: PauseDurableExecutionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PauseDurableExecutionCommandOutput>;
  pauseDurableExecution(
    args: PauseDurableExecutionCommandInput,
    cb: (err: any, data?: PauseDurableExecutionCommandOutput) => void
  ): void;
  pauseDurableExecution(
    args: PauseDurableExecutionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PauseDurableExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishLayerVersionCommand}
   */
  publishLayerVersion(
    args: PublishLayerVersionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PublishLayerVersionCommandOutput>;
  publishLayerVersion(
    args: PublishLayerVersionCommandInput,
    cb: (err: any, data?: PublishLayerVersionCommandOutput) => void
  ): void;
  publishLayerVersion(
    args: PublishLayerVersionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PublishLayerVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link PublishVersionCommand}
   */
  publishVersion(
    args: PublishVersionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PublishVersionCommandOutput>;
  publishVersion(
    args: PublishVersionCommandInput,
    cb: (err: any, data?: PublishVersionCommandOutput) => void
  ): void;
  publishVersion(
    args: PublishVersionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PublishVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link PutFunctionCodeSigningConfigCommand}
   */
  putFunctionCodeSigningConfig(
    args: PutFunctionCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutFunctionCodeSigningConfigCommandOutput>;
  putFunctionCodeSigningConfig(
    args: PutFunctionCodeSigningConfigCommandInput,
    cb: (err: any, data?: PutFunctionCodeSigningConfigCommandOutput) => void
  ): void;
  putFunctionCodeSigningConfig(
    args: PutFunctionCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutFunctionCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link PutFunctionConcurrencyCommand}
   */
  putFunctionConcurrency(
    args: PutFunctionConcurrencyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutFunctionConcurrencyCommandOutput>;
  putFunctionConcurrency(
    args: PutFunctionConcurrencyCommandInput,
    cb: (err: any, data?: PutFunctionConcurrencyCommandOutput) => void
  ): void;
  putFunctionConcurrency(
    args: PutFunctionConcurrencyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutFunctionConcurrencyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutFunctionEventInvokeConfigCommand}
   */
  putFunctionEventInvokeConfig(
    args: PutFunctionEventInvokeConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutFunctionEventInvokeConfigCommandOutput>;
  putFunctionEventInvokeConfig(
    args: PutFunctionEventInvokeConfigCommandInput,
    cb: (err: any, data?: PutFunctionEventInvokeConfigCommandOutput) => void
  ): void;
  putFunctionEventInvokeConfig(
    args: PutFunctionEventInvokeConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutFunctionEventInvokeConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link PutFunctionRecursionConfigCommand}
   */
  putFunctionRecursionConfig(
    args: PutFunctionRecursionConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutFunctionRecursionConfigCommandOutput>;
  putFunctionRecursionConfig(
    args: PutFunctionRecursionConfigCommandInput,
    cb: (err: any, data?: PutFunctionRecursionConfigCommandOutput) => void
  ): void;
  putFunctionRecursionConfig(
    args: PutFunctionRecursionConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutFunctionRecursionConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link PutFunctionScalingConfigCommand}
   */
  putFunctionScalingConfig(
    args: PutFunctionScalingConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutFunctionScalingConfigCommandOutput>;
  putFunctionScalingConfig(
    args: PutFunctionScalingConfigCommandInput,
    cb: (err: any, data?: PutFunctionScalingConfigCommandOutput) => void
  ): void;
  putFunctionScalingConfig(
    args: PutFunctionScalingConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutFunctionScalingConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link PutProvisionedConcurrencyConfigCommand}
   */
  putProvisionedConcurrencyConfig(
    args: PutProvisionedConcurrencyConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutProvisionedConcurrencyConfigCommandOutput>;
  putProvisionedConcurrencyConfig(
    args: PutProvisionedConcurrencyConfigCommandInput,
    cb: (err: any, data?: PutProvisionedConcurrencyConfigCommandOutput) => void
  ): void;
  putProvisionedConcurrencyConfig(
    args: PutProvisionedConcurrencyConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutProvisionedConcurrencyConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutRuntimeManagementConfigCommand}
   */
  putRuntimeManagementConfig(
    args: PutRuntimeManagementConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<PutRuntimeManagementConfigCommandOutput>;
  putRuntimeManagementConfig(
    args: PutRuntimeManagementConfigCommandInput,
    cb: (err: any, data?: PutRuntimeManagementConfigCommandOutput) => void
  ): void;
  putRuntimeManagementConfig(
    args: PutRuntimeManagementConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: PutRuntimeManagementConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveLayerVersionPermissionCommand}
   */
  removeLayerVersionPermission(
    args: RemoveLayerVersionPermissionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<RemoveLayerVersionPermissionCommandOutput>;
  removeLayerVersionPermission(
    args: RemoveLayerVersionPermissionCommandInput,
    cb: (err: any, data?: RemoveLayerVersionPermissionCommandOutput) => void
  ): void;
  removeLayerVersionPermission(
    args: RemoveLayerVersionPermissionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: RemoveLayerVersionPermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link RemovePermissionCommand}
   */
  removePermission(
    args: RemovePermissionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<RemovePermissionCommandOutput>;
  removePermission(
    args: RemovePermissionCommandInput,
    cb: (err: any, data?: RemovePermissionCommandOutput) => void
  ): void;
  removePermission(
    args: RemovePermissionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: RemovePermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link ResumeDurableExecutionCommand}
   */
  resumeDurableExecution(
    args: ResumeDurableExecutionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<ResumeDurableExecutionCommandOutput>;
  resumeDurableExecution(
    args: ResumeDurableExecutionCommandInput,
    cb: (err: any, data?: ResumeDurableExecutionCommandOutput) => void
  ): void;
  resumeDurableExecution(
    args: ResumeDurableExecutionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: ResumeDurableExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link SendDurableExecutionCallbackFailureCommand}
   */
  sendDurableExecutionCallbackFailure(
    args: SendDurableExecutionCallbackFailureCommandInput,
    options?: LambdaRequestOptions
  ): Promise<SendDurableExecutionCallbackFailureCommandOutput>;
  sendDurableExecutionCallbackFailure(
    args: SendDurableExecutionCallbackFailureCommandInput,
    cb: (err: any, data?: SendDurableExecutionCallbackFailureCommandOutput) => void
  ): void;
  sendDurableExecutionCallbackFailure(
    args: SendDurableExecutionCallbackFailureCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: SendDurableExecutionCallbackFailureCommandOutput) => void
  ): void;

  /**
   * @see {@link SendDurableExecutionCallbackHeartbeatCommand}
   */
  sendDurableExecutionCallbackHeartbeat(
    args: SendDurableExecutionCallbackHeartbeatCommandInput,
    options?: LambdaRequestOptions
  ): Promise<SendDurableExecutionCallbackHeartbeatCommandOutput>;
  sendDurableExecutionCallbackHeartbeat(
    args: SendDurableExecutionCallbackHeartbeatCommandInput,
    cb: (err: any, data?: SendDurableExecutionCallbackHeartbeatCommandOutput) => void
  ): void;
  sendDurableExecutionCallbackHeartbeat(
    args: SendDurableExecutionCallbackHeartbeatCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: SendDurableExecutionCallbackHeartbeatCommandOutput) => void
  ): void;

  /**
   * @see {@link SendDurableExecutionCallbackSuccessCommand}
   */
  sendDurableExecutionCallbackSuccess(
    args: SendDurableExecutionCallbackSuccessCommandInput,
    options?: LambdaRequestOptions
  ): Promise<SendDurableExecutionCallbackSuccessCommandOutput>;
  sendDurableExecutionCallbackSuccess(
    args: SendDurableExecutionCallbackSuccessCommandInput,
    cb: (err: any, data?: SendDurableExecutionCallbackSuccessCommandOutput) => void
  ): void;
  sendDurableExecutionCallbackSuccess(
    args: SendDurableExecutionCallbackSuccessCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: SendDurableExecutionCallbackSuccessCommandOutput) => void
  ): void;

  /**
   * @see {@link StopDurableExecutionCommand}
   */
  stopDurableExecution(
    args: StopDurableExecutionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<StopDurableExecutionCommandOutput>;
  stopDurableExecution(
    args: StopDurableExecutionCommandInput,
    cb: (err: any, data?: StopDurableExecutionCommandOutput) => void
  ): void;
  stopDurableExecution(
    args: StopDurableExecutionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: StopDurableExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StopDurableExecutionsByFunctionCommand}
   */
  stopDurableExecutionsByFunction(
    args: StopDurableExecutionsByFunctionCommandInput,
    options?: LambdaRequestOptions
  ): Promise<StopDurableExecutionsByFunctionCommandOutput>;
  stopDurableExecutionsByFunction(
    args: StopDurableExecutionsByFunctionCommandInput,
    cb: (err: any, data?: StopDurableExecutionsByFunctionCommandOutput) => void
  ): void;
  stopDurableExecutionsByFunction(
    args: StopDurableExecutionsByFunctionCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: StopDurableExecutionsByFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: LambdaRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAliasCommand}
   */
  updateAlias(
    args: UpdateAliasCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateAliasCommandOutput>;
  updateAlias(
    args: UpdateAliasCommandInput,
    cb: (err: any, data?: UpdateAliasCommandOutput) => void
  ): void;
  updateAlias(
    args: UpdateAliasCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateAliasCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCapacityProviderCommand}
   */
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateCapacityProviderCommandOutput>;
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    cb: (err: any, data?: UpdateCapacityProviderCommandOutput) => void
  ): void;
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCodeSigningConfigCommand}
   */
  updateCodeSigningConfig(
    args: UpdateCodeSigningConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateCodeSigningConfigCommandOutput>;
  updateCodeSigningConfig(
    args: UpdateCodeSigningConfigCommandInput,
    cb: (err: any, data?: UpdateCodeSigningConfigCommandOutput) => void
  ): void;
  updateCodeSigningConfig(
    args: UpdateCodeSigningConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateCodeSigningConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEventSourceMappingCommand}
   */
  updateEventSourceMapping(
    args: UpdateEventSourceMappingCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateEventSourceMappingCommandOutput>;
  updateEventSourceMapping(
    args: UpdateEventSourceMappingCommandInput,
    cb: (err: any, data?: UpdateEventSourceMappingCommandOutput) => void
  ): void;
  updateEventSourceMapping(
    args: UpdateEventSourceMappingCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateEventSourceMappingCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFunctionCodeCommand}
   */
  updateFunctionCode(
    args: UpdateFunctionCodeCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateFunctionCodeCommandOutput>;
  updateFunctionCode(
    args: UpdateFunctionCodeCommandInput,
    cb: (err: any, data?: UpdateFunctionCodeCommandOutput) => void
  ): void;
  updateFunctionCode(
    args: UpdateFunctionCodeCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateFunctionCodeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFunctionConfigurationCommand}
   */
  updateFunctionConfiguration(
    args: UpdateFunctionConfigurationCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateFunctionConfigurationCommandOutput>;
  updateFunctionConfiguration(
    args: UpdateFunctionConfigurationCommandInput,
    cb: (err: any, data?: UpdateFunctionConfigurationCommandOutput) => void
  ): void;
  updateFunctionConfiguration(
    args: UpdateFunctionConfigurationCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateFunctionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFunctionEventInvokeConfigCommand}
   */
  updateFunctionEventInvokeConfig(
    args: UpdateFunctionEventInvokeConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateFunctionEventInvokeConfigCommandOutput>;
  updateFunctionEventInvokeConfig(
    args: UpdateFunctionEventInvokeConfigCommandInput,
    cb: (err: any, data?: UpdateFunctionEventInvokeConfigCommandOutput) => void
  ): void;
  updateFunctionEventInvokeConfig(
    args: UpdateFunctionEventInvokeConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateFunctionEventInvokeConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFunctionUrlConfigCommand}
   */
  updateFunctionUrlConfig(
    args: UpdateFunctionUrlConfigCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateFunctionUrlConfigCommandOutput>;
  updateFunctionUrlConfig(
    args: UpdateFunctionUrlConfigCommandInput,
    cb: (err: any, data?: UpdateFunctionUrlConfigCommandOutput) => void
  ): void;
  updateFunctionUrlConfig(
    args: UpdateFunctionUrlConfigCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateFunctionUrlConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLayerCommand}
   */
  updateLayer(
    args: UpdateLayerCommandInput,
    options?: LambdaRequestOptions
  ): Promise<UpdateLayerCommandOutput>;
  updateLayer(
    args: UpdateLayerCommandInput,
    cb: (err: any, data?: UpdateLayerCommandOutput) => void
  ): void;
  updateLayer(
    args: UpdateLayerCommandInput,
    options: LambdaRequestOptions,
    cb: (err: any, data?: UpdateLayerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDurableExecutionHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetDurableExecutionHistoryCommandOutput}.
   */
  paginateGetDurableExecutionHistory(
    args: GetDurableExecutionHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetDurableExecutionHistoryCommandOutput, NonNullable<GetDurableExecutionHistoryCommandOutput["Events"]>[number]>;

  /**
   * @see {@link GetDurableExecutionStateCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetDurableExecutionStateCommandOutput}.
   */
  paginateGetDurableExecutionState(
    args: GetDurableExecutionStateCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetDurableExecutionStateCommandOutput, NonNullable<GetDurableExecutionStateCommandOutput["Operations"]>[number]>;

  /**
   * @see {@link ListAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAliasesCommandOutput}.
   */
  paginateListAliases(
    args: ListAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["Aliases"]>[number]>;

  /**
   * @see {@link ListCapacityProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCapacityProvidersCommandOutput}.
   */
  paginateListCapacityProviders(
    args?: ListCapacityProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCapacityProvidersCommandOutput, NonNullable<ListCapacityProvidersCommandOutput["CapacityProviders"]>[number]>;

  /**
   * @see {@link ListCodeSigningConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeSigningConfigsCommandOutput}.
   */
  paginateListCodeSigningConfigs(
    args?: ListCodeSigningConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodeSigningConfigsCommandOutput, NonNullable<ListCodeSigningConfigsCommandOutput["CodeSigningConfigs"]>[number]>;

  /**
   * @see {@link ListDurableExecutionJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDurableExecutionJobsCommandOutput}.
   */
  paginateListDurableExecutionJobs(
    args: ListDurableExecutionJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDurableExecutionJobsCommandOutput, NonNullable<ListDurableExecutionJobsCommandOutput["Jobs"]>[number]>;

  /**
   * @see {@link ListDurableExecutionsByFunctionCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDurableExecutionsByFunctionCommandOutput}.
   */
  paginateListDurableExecutionsByFunction(
    args: ListDurableExecutionsByFunctionCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDurableExecutionsByFunctionCommandOutput, NonNullable<ListDurableExecutionsByFunctionCommandOutput["DurableExecutions"]>[number]>;

  /**
   * @see {@link ListEventSourceMappingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEventSourceMappingsCommandOutput}.
   */
  paginateListEventSourceMappings(
    args?: ListEventSourceMappingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEventSourceMappingsCommandOutput, NonNullable<ListEventSourceMappingsCommandOutput["EventSourceMappings"]>[number]>;

  /**
   * @see {@link ListFunctionEventInvokeConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFunctionEventInvokeConfigsCommandOutput}.
   */
  paginateListFunctionEventInvokeConfigs(
    args: ListFunctionEventInvokeConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFunctionEventInvokeConfigsCommandOutput, NonNullable<ListFunctionEventInvokeConfigsCommandOutput["FunctionEventInvokeConfigs"]>[number]>;

  /**
   * @see {@link ListFunctionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFunctionsCommandOutput}.
   */
  paginateListFunctions(
    args?: ListFunctionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFunctionsCommandOutput, NonNullable<ListFunctionsCommandOutput["Functions"]>[number]>;

  /**
   * @see {@link ListFunctionsByCodeSigningConfigCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFunctionsByCodeSigningConfigCommandOutput}.
   */
  paginateListFunctionsByCodeSigningConfig(
    args: ListFunctionsByCodeSigningConfigCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFunctionsByCodeSigningConfigCommandOutput, NonNullable<ListFunctionsByCodeSigningConfigCommandOutput["FunctionArns"]>[number]>;

  /**
   * @see {@link ListFunctionUrlConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFunctionUrlConfigsCommandOutput}.
   */
  paginateListFunctionUrlConfigs(
    args: ListFunctionUrlConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFunctionUrlConfigsCommandOutput, NonNullable<ListFunctionUrlConfigsCommandOutput["FunctionUrlConfigs"]>[number]>;

  /**
   * @see {@link ListFunctionVersionsByCapacityProviderCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFunctionVersionsByCapacityProviderCommandOutput}.
   */
  paginateListFunctionVersionsByCapacityProvider(
    args: ListFunctionVersionsByCapacityProviderCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFunctionVersionsByCapacityProviderCommandOutput, NonNullable<ListFunctionVersionsByCapacityProviderCommandOutput["FunctionVersions"]>[number]>;

  /**
   * @see {@link ListLayersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLayersCommandOutput}.
   */
  paginateListLayers(
    args?: ListLayersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLayersCommandOutput, NonNullable<ListLayersCommandOutput["Layers"]>[number]>;

  /**
   * @see {@link ListLayerVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLayerVersionsCommandOutput}.
   */
  paginateListLayerVersions(
    args: ListLayerVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLayerVersionsCommandOutput, NonNullable<ListLayerVersionsCommandOutput["LayerVersions"]>[number]>;

  /**
   * @see {@link ListProvisionedConcurrencyConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProvisionedConcurrencyConfigsCommandOutput}.
   */
  paginateListProvisionedConcurrencyConfigs(
    args: ListProvisionedConcurrencyConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProvisionedConcurrencyConfigsCommandOutput, NonNullable<ListProvisionedConcurrencyConfigsCommandOutput["ProvisionedConcurrencyConfigs"]>[number]>;

  /**
   * @see {@link ListVersionsByFunctionCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListVersionsByFunctionCommandOutput}.
   */
  paginateListVersionsByFunction(
    args: ListVersionsByFunctionCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListVersionsByFunctionCommandOutput, NonNullable<ListVersionsByFunctionCommandOutput["Versions"]>[number]>;

  /**
   * @see {@link GetFunctionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFunctionActiveV2(
    args: GetFunctionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetFunctionCommandOutput>>;

  /**
   * @see {@link GetFunctionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFunctionExists(
    args: GetFunctionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetFunctionCommandOutput>>;

  /**
   * @see {@link GetFunctionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFunctionUpdatedV2(
    args: GetFunctionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetFunctionCommandOutput>>;

  /**
   * @see {@link GetFunctionConfigurationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFunctionActive(
    args: GetFunctionConfigurationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetFunctionConfigurationCommandOutput>>;

  /**
   * @see {@link GetFunctionConfigurationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFunctionUpdated(
    args: GetFunctionConfigurationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetFunctionConfigurationCommandOutput>>;

  /**
   * @see {@link GetFunctionConfigurationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPublishedVersionActive(
    args: GetFunctionConfigurationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetFunctionConfigurationCommandOutput>>;

  /**
   * @see {@link GetLayerCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilLayerActive(
    args: GetLayerCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetLayerCommandOutput>>;

  /**
   * @see {@link GetLayerCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilLayerUpdated(
    args: GetLayerCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Lambda>, "client">
  ): Promise<WaiterResult<GetLayerCommandOutput>>;
}

/**
 * Lambda
 *
 * **Overview**
 *
 * Lambda is a compute service that lets you run code without provisioning or managing servers. Lambda runs your code on a
 * high-availability compute infrastructure and performs all of the administration of the compute resources, including server and
 * operating system maintenance, capacity provisioning and automatic scaling, code monitoring and logging. With Lambda, you can run code
 * for virtually any type of application or backend service. For more information about the Lambda service, see [What is
 * Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) in the **Lambda Developer Guide**.
 *
 * Lambda Event Functions, previously known as Lambda functions, run your code in response to events and API calls. In the Lambda API, the
 * Amazon Web Services SDKs, and the CLI, Event Functions are still called *functions*, for example in `CreateFunction` and `Invoke`. You
 * don't need to change any existing code.
 *
 * The *Lambda API Reference* provides information about each of the API methods for Lambda Event Functions, including details about the
 * parameters in each API request and response.
 *
 * You can use Software Development Kits (SDKs), Integrated Development Environment (IDE) Toolkits, and command line tools to access the
 * API. For installation instructions, see [Tools for Amazon Web Services](http://aws.amazon.com/tools/).
 *
 * For a list of Region-specific endpoints that Lambda supports, see [Lambda endpoints and
 * quotas](https://docs.aws.amazon.com/general/latest/gr/lambda-service.html) in the *Amazon Web Services General Reference.*.
 *
 * When making the API calls, you will need to authenticate your request by providing a signature. Lambda supports signature version 4.
 * For more information, see [Signature Version 4 signing process](https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html)
 * in the *Amazon Web Services General Reference.*.
 *
 * **CA certificates**
 *
 * Because Amazon Web Services SDKs use the CA certificates from your computer, changes to the certificates on the Amazon Web Services
 * servers can cause connection failures when you attempt to use an SDK. You can prevent these failures by keeping your computer's CA
 * certificates and operating system up-to-date. If you encounter this issue in a corporate environment and do not manage your own
 * computer, you might need to ask an administrator to assist with the update process. The following list shows minimum operating system
 * and Java versions:
 *
 * - Microsoft Windows versions that have updates from January 2005 or later installed contain at least one of the required CAs in their
 *   trust list.
 * - Mac OS X 10.4 with Java for Mac OS X 10.4 Release 5 (February 2007), Mac OS X 10.5 (October 2007), and later versions contain at
 *   least one of the required CAs in their trust list.
 * - Red Hat Enterprise Linux 5 (March 2007), 6, and 7 and CentOS 5, 6, and 7 all contain at least one of the required CAs in their
 *   default trusted CA list.
 * - Java 1.4.2_12 (May 2006), 5 Update 2 (March 2005), and all later versions, including Java 6 (December 2006), 7, and 8, contain at
 *   least one of the required CAs in their default trusted CA list.
 *
 * When accessing the Lambda management console or Lambda API endpoints, whether through browsers or programmatically, you will need to
 * ensure your client machines support any of the following CAs:
 *
 * - Amazon Root CA 1
 * - Starfield Services Root Certificate Authority - G2
 * - Starfield Class 2 Certification Authority
 *
 * Root certificates from the first two authorities are available from [Amazon trust services](https://www.amazontrust.com/repository/),
 * but keeping your computer up-to-date is the more straightforward solution. To learn more about ACM-provided certificates, see [Amazon
 * Web Services Certificate Manager FAQs.](http://aws.amazon.com/certificate-manager/faqs/#certificates)
 *
 * @public
 */
export class Lambda extends LambdaClient implements Lambda {}
createAggregatedClient(commands, Lambda, { paginators, waiters });
