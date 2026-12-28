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
  type AssociateGatewayWithClusterCommandInput,
  type AssociateGatewayWithClusterCommandOutput,
  AssociateGatewayWithClusterCommand,
} from "./commands/AssociateGatewayWithClusterCommand";
import {
  type ContinueServiceDeploymentCommandInput,
  type ContinueServiceDeploymentCommandOutput,
  ContinueServiceDeploymentCommand,
} from "./commands/ContinueServiceDeploymentCommand";
import {
  type CreateCapacityProviderCommandInput,
  type CreateCapacityProviderCommandOutput,
  CreateCapacityProviderCommand,
} from "./commands/CreateCapacityProviderCommand";
import {
  type CreateClusterCommandInput,
  type CreateClusterCommandOutput,
  CreateClusterCommand,
} from "./commands/CreateClusterCommand";
import {
  type CreateDaemonCommandInput,
  type CreateDaemonCommandOutput,
  CreateDaemonCommand,
} from "./commands/CreateDaemonCommand";
import {
  type CreateExpressGatewayServiceCommandInput,
  type CreateExpressGatewayServiceCommandOutput,
  CreateExpressGatewayServiceCommand,
} from "./commands/CreateExpressGatewayServiceCommand";
import {
  type CreateGatewayCommandInput,
  type CreateGatewayCommandOutput,
  CreateGatewayCommand,
} from "./commands/CreateGatewayCommand";
import {
  type CreateServiceCommandInput,
  type CreateServiceCommandOutput,
  CreateServiceCommand,
} from "./commands/CreateServiceCommand";
import {
  type CreateTaskSetCommandInput,
  type CreateTaskSetCommandOutput,
  CreateTaskSetCommand,
} from "./commands/CreateTaskSetCommand";
import {
  type DeleteAccountSettingCommandInput,
  type DeleteAccountSettingCommandOutput,
  DeleteAccountSettingCommand,
} from "./commands/DeleteAccountSettingCommand";
import {
  type DeleteAttributesCommandInput,
  type DeleteAttributesCommandOutput,
  DeleteAttributesCommand,
} from "./commands/DeleteAttributesCommand";
import {
  type DeleteCapacityProviderCommandInput,
  type DeleteCapacityProviderCommandOutput,
  DeleteCapacityProviderCommand,
} from "./commands/DeleteCapacityProviderCommand";
import {
  type DeleteClusterCommandInput,
  type DeleteClusterCommandOutput,
  DeleteClusterCommand,
} from "./commands/DeleteClusterCommand";
import {
  type DeleteDaemonCommandInput,
  type DeleteDaemonCommandOutput,
  DeleteDaemonCommand,
} from "./commands/DeleteDaemonCommand";
import {
  type DeleteDaemonTaskDefinitionCommandInput,
  type DeleteDaemonTaskDefinitionCommandOutput,
  DeleteDaemonTaskDefinitionCommand,
} from "./commands/DeleteDaemonTaskDefinitionCommand";
import {
  type DeleteExpressGatewayServiceCommandInput,
  type DeleteExpressGatewayServiceCommandOutput,
  DeleteExpressGatewayServiceCommand,
} from "./commands/DeleteExpressGatewayServiceCommand";
import {
  type DeleteGatewayCommandInput,
  type DeleteGatewayCommandOutput,
  DeleteGatewayCommand,
} from "./commands/DeleteGatewayCommand";
import {
  type DeleteServiceCommandInput,
  type DeleteServiceCommandOutput,
  DeleteServiceCommand,
} from "./commands/DeleteServiceCommand";
import {
  type DeleteTaskDefinitionsCommandInput,
  type DeleteTaskDefinitionsCommandOutput,
  DeleteTaskDefinitionsCommand,
} from "./commands/DeleteTaskDefinitionsCommand";
import {
  type DeleteTaskSetCommandInput,
  type DeleteTaskSetCommandOutput,
  DeleteTaskSetCommand,
} from "./commands/DeleteTaskSetCommand";
import {
  type DeregisterContainerInstanceCommandInput,
  type DeregisterContainerInstanceCommandOutput,
  DeregisterContainerInstanceCommand,
} from "./commands/DeregisterContainerInstanceCommand";
import {
  type DeregisterTaskDefinitionCommandInput,
  type DeregisterTaskDefinitionCommandOutput,
  DeregisterTaskDefinitionCommand,
} from "./commands/DeregisterTaskDefinitionCommand";
import {
  type DescribeCapacityProvidersCommandInput,
  type DescribeCapacityProvidersCommandOutput,
  DescribeCapacityProvidersCommand,
} from "./commands/DescribeCapacityProvidersCommand";
import {
  type DescribeClustersCommandInput,
  type DescribeClustersCommandOutput,
  DescribeClustersCommand,
} from "./commands/DescribeClustersCommand";
import {
  type DescribeContainerInstancesCommandInput,
  type DescribeContainerInstancesCommandOutput,
  DescribeContainerInstancesCommand,
} from "./commands/DescribeContainerInstancesCommand";
import {
  type DescribeDaemonCommandInput,
  type DescribeDaemonCommandOutput,
  DescribeDaemonCommand,
} from "./commands/DescribeDaemonCommand";
import {
  type DescribeDaemonDeploymentsCommandInput,
  type DescribeDaemonDeploymentsCommandOutput,
  DescribeDaemonDeploymentsCommand,
} from "./commands/DescribeDaemonDeploymentsCommand";
import {
  type DescribeDaemonRevisionsCommandInput,
  type DescribeDaemonRevisionsCommandOutput,
  DescribeDaemonRevisionsCommand,
} from "./commands/DescribeDaemonRevisionsCommand";
import {
  type DescribeDaemonTaskDefinitionCommandInput,
  type DescribeDaemonTaskDefinitionCommandOutput,
  DescribeDaemonTaskDefinitionCommand,
} from "./commands/DescribeDaemonTaskDefinitionCommand";
import {
  type DescribeExpressGatewayServiceCommandInput,
  type DescribeExpressGatewayServiceCommandOutput,
  DescribeExpressGatewayServiceCommand,
} from "./commands/DescribeExpressGatewayServiceCommand";
import {
  type DescribeGatewayCommandInput,
  type DescribeGatewayCommandOutput,
  DescribeGatewayCommand,
} from "./commands/DescribeGatewayCommand";
import {
  type DescribeGatewayResourcesCommandInput,
  type DescribeGatewayResourcesCommandOutput,
  DescribeGatewayResourcesCommand,
} from "./commands/DescribeGatewayResourcesCommand";
import {
  type DescribeGatewayRouteCommandInput,
  type DescribeGatewayRouteCommandOutput,
  DescribeGatewayRouteCommand,
} from "./commands/DescribeGatewayRouteCommand";
import {
  type DescribeServiceDeploymentsCommandInput,
  type DescribeServiceDeploymentsCommandOutput,
  DescribeServiceDeploymentsCommand,
} from "./commands/DescribeServiceDeploymentsCommand";
import {
  type DescribeServiceRevisionsCommandInput,
  type DescribeServiceRevisionsCommandOutput,
  DescribeServiceRevisionsCommand,
} from "./commands/DescribeServiceRevisionsCommand";
import {
  type DescribeServicesCommandInput,
  type DescribeServicesCommandOutput,
  DescribeServicesCommand,
} from "./commands/DescribeServicesCommand";
import {
  type DescribeTaskDefinitionCommandInput,
  type DescribeTaskDefinitionCommandOutput,
  DescribeTaskDefinitionCommand,
} from "./commands/DescribeTaskDefinitionCommand";
import {
  type DescribeTasksCommandInput,
  type DescribeTasksCommandOutput,
  DescribeTasksCommand,
} from "./commands/DescribeTasksCommand";
import {
  type DescribeTaskSetsCommandInput,
  type DescribeTaskSetsCommandOutput,
  DescribeTaskSetsCommand,
} from "./commands/DescribeTaskSetsCommand";
import {
  type DisassociateGatewayFromClusterCommandInput,
  type DisassociateGatewayFromClusterCommandOutput,
  DisassociateGatewayFromClusterCommand,
} from "./commands/DisassociateGatewayFromClusterCommand";
import {
  type DiscoverPollEndpointCommandInput,
  type DiscoverPollEndpointCommandOutput,
  DiscoverPollEndpointCommand,
} from "./commands/DiscoverPollEndpointCommand";
import {
  type ExecuteCommandCommandInput,
  type ExecuteCommandCommandOutput,
  ExecuteCommandCommand,
} from "./commands/ExecuteCommandCommand";
import {
  type GetTaskProtectionCommandInput,
  type GetTaskProtectionCommandOutput,
  GetTaskProtectionCommand,
} from "./commands/GetTaskProtectionCommand";
import {
  type ListAccountSettingsCommandInput,
  type ListAccountSettingsCommandOutput,
  ListAccountSettingsCommand,
} from "./commands/ListAccountSettingsCommand";
import {
  type ListAttributesCommandInput,
  type ListAttributesCommandOutput,
  ListAttributesCommand,
} from "./commands/ListAttributesCommand";
import {
  type ListClustersCommandInput,
  type ListClustersCommandOutput,
  ListClustersCommand,
} from "./commands/ListClustersCommand";
import {
  type ListContainerInstancesCommandInput,
  type ListContainerInstancesCommandOutput,
  ListContainerInstancesCommand,
} from "./commands/ListContainerInstancesCommand";
import {
  type ListDaemonDeploymentsCommandInput,
  type ListDaemonDeploymentsCommandOutput,
  ListDaemonDeploymentsCommand,
} from "./commands/ListDaemonDeploymentsCommand";
import {
  type ListDaemonsCommandInput,
  type ListDaemonsCommandOutput,
  ListDaemonsCommand,
} from "./commands/ListDaemonsCommand";
import {
  type ListDaemonTaskDefinitionsCommandInput,
  type ListDaemonTaskDefinitionsCommandOutput,
  ListDaemonTaskDefinitionsCommand,
} from "./commands/ListDaemonTaskDefinitionsCommand";
import {
  type ListGatewayClusterAssociationsCommandInput,
  type ListGatewayClusterAssociationsCommandOutput,
  ListGatewayClusterAssociationsCommand,
} from "./commands/ListGatewayClusterAssociationsCommand";
import {
  type ListGatewayRoutesCommandInput,
  type ListGatewayRoutesCommandOutput,
  ListGatewayRoutesCommand,
} from "./commands/ListGatewayRoutesCommand";
import {
  type ListGatewaysCommandInput,
  type ListGatewaysCommandOutput,
  ListGatewaysCommand,
} from "./commands/ListGatewaysCommand";
import {
  type ListServiceDeploymentsCommandInput,
  type ListServiceDeploymentsCommandOutput,
  ListServiceDeploymentsCommand,
} from "./commands/ListServiceDeploymentsCommand";
import {
  type ListServicesByNamespaceCommandInput,
  type ListServicesByNamespaceCommandOutput,
  ListServicesByNamespaceCommand,
} from "./commands/ListServicesByNamespaceCommand";
import {
  type ListServicesCommandInput,
  type ListServicesCommandOutput,
  ListServicesCommand,
} from "./commands/ListServicesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTaskDefinitionFamiliesCommandInput,
  type ListTaskDefinitionFamiliesCommandOutput,
  ListTaskDefinitionFamiliesCommand,
} from "./commands/ListTaskDefinitionFamiliesCommand";
import {
  type ListTaskDefinitionsCommandInput,
  type ListTaskDefinitionsCommandOutput,
  ListTaskDefinitionsCommand,
} from "./commands/ListTaskDefinitionsCommand";
import { type ListTasksCommandInput, type ListTasksCommandOutput, ListTasksCommand } from "./commands/ListTasksCommand";
import {
  type PutAccountSettingCommandInput,
  type PutAccountSettingCommandOutput,
  PutAccountSettingCommand,
} from "./commands/PutAccountSettingCommand";
import {
  type PutAccountSettingDefaultCommandInput,
  type PutAccountSettingDefaultCommandOutput,
  PutAccountSettingDefaultCommand,
} from "./commands/PutAccountSettingDefaultCommand";
import {
  type PutAttributesCommandInput,
  type PutAttributesCommandOutput,
  PutAttributesCommand,
} from "./commands/PutAttributesCommand";
import {
  type PutClusterCapacityProvidersCommandInput,
  type PutClusterCapacityProvidersCommandOutput,
  PutClusterCapacityProvidersCommand,
} from "./commands/PutClusterCapacityProvidersCommand";
import {
  type RegisterContainerInstanceCommandInput,
  type RegisterContainerInstanceCommandOutput,
  RegisterContainerInstanceCommand,
} from "./commands/RegisterContainerInstanceCommand";
import {
  type RegisterDaemonTaskDefinitionCommandInput,
  type RegisterDaemonTaskDefinitionCommandOutput,
  RegisterDaemonTaskDefinitionCommand,
} from "./commands/RegisterDaemonTaskDefinitionCommand";
import {
  type RegisterTaskDefinitionCommandInput,
  type RegisterTaskDefinitionCommandOutput,
  RegisterTaskDefinitionCommand,
} from "./commands/RegisterTaskDefinitionCommand";
import { type RunTaskCommandInput, type RunTaskCommandOutput, RunTaskCommand } from "./commands/RunTaskCommand";
import { type StartTaskCommandInput, type StartTaskCommandOutput, StartTaskCommand } from "./commands/StartTaskCommand";
import {
  type StopServiceDeploymentCommandInput,
  type StopServiceDeploymentCommandOutput,
  StopServiceDeploymentCommand,
} from "./commands/StopServiceDeploymentCommand";
import { type StopTaskCommandInput, type StopTaskCommandOutput, StopTaskCommand } from "./commands/StopTaskCommand";
import {
  type SubmitAttachmentStateChangesCommandInput,
  type SubmitAttachmentStateChangesCommandOutput,
  SubmitAttachmentStateChangesCommand,
} from "./commands/SubmitAttachmentStateChangesCommand";
import {
  type SubmitContainerStateChangeCommandInput,
  type SubmitContainerStateChangeCommandOutput,
  SubmitContainerStateChangeCommand,
} from "./commands/SubmitContainerStateChangeCommand";
import {
  type SubmitTaskStateChangeCommandInput,
  type SubmitTaskStateChangeCommandOutput,
  SubmitTaskStateChangeCommand,
} from "./commands/SubmitTaskStateChangeCommand";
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
  type UpdateCapacityProviderCommandInput,
  type UpdateCapacityProviderCommandOutput,
  UpdateCapacityProviderCommand,
} from "./commands/UpdateCapacityProviderCommand";
import {
  type UpdateClusterCommandInput,
  type UpdateClusterCommandOutput,
  UpdateClusterCommand,
} from "./commands/UpdateClusterCommand";
import {
  type UpdateClusterSettingsCommandInput,
  type UpdateClusterSettingsCommandOutput,
  UpdateClusterSettingsCommand,
} from "./commands/UpdateClusterSettingsCommand";
import {
  type UpdateContainerAgentCommandInput,
  type UpdateContainerAgentCommandOutput,
  UpdateContainerAgentCommand,
} from "./commands/UpdateContainerAgentCommand";
import {
  type UpdateContainerInstancesStateCommandInput,
  type UpdateContainerInstancesStateCommandOutput,
  UpdateContainerInstancesStateCommand,
} from "./commands/UpdateContainerInstancesStateCommand";
import {
  type UpdateDaemonCommandInput,
  type UpdateDaemonCommandOutput,
  UpdateDaemonCommand,
} from "./commands/UpdateDaemonCommand";
import {
  type UpdateExpressGatewayServiceCommandInput,
  type UpdateExpressGatewayServiceCommandOutput,
  UpdateExpressGatewayServiceCommand,
} from "./commands/UpdateExpressGatewayServiceCommand";
import {
  type UpdateGatewayCommandInput,
  type UpdateGatewayCommandOutput,
  UpdateGatewayCommand,
} from "./commands/UpdateGatewayCommand";
import {
  type UpdateServiceCommandInput,
  type UpdateServiceCommandOutput,
  UpdateServiceCommand,
} from "./commands/UpdateServiceCommand";
import {
  type UpdateServicePrimaryTaskSetCommandInput,
  type UpdateServicePrimaryTaskSetCommandOutput,
  UpdateServicePrimaryTaskSetCommand,
} from "./commands/UpdateServicePrimaryTaskSetCommand";
import {
  type UpdateTaskProtectionCommandInput,
  type UpdateTaskProtectionCommandOutput,
  UpdateTaskProtectionCommand,
} from "./commands/UpdateTaskProtectionCommand";
import {
  type UpdateTaskSetCommandInput,
  type UpdateTaskSetCommandOutput,
  UpdateTaskSetCommand,
} from "./commands/UpdateTaskSetCommand";
import { ECSClient } from "./ECSClient";
import type { ECSServiceException } from "./models/ECSServiceException";
import { paginateListAccountSettings } from "./pagination/ListAccountSettingsPaginator";
import { paginateListAttributes } from "./pagination/ListAttributesPaginator";
import { paginateListClusters } from "./pagination/ListClustersPaginator";
import { paginateListContainerInstances } from "./pagination/ListContainerInstancesPaginator";
import { paginateListGatewayClusterAssociations } from "./pagination/ListGatewayClusterAssociationsPaginator";
import { paginateListGatewayRoutes } from "./pagination/ListGatewayRoutesPaginator";
import { paginateListGateways } from "./pagination/ListGatewaysPaginator";
import { paginateListServicesByNamespace } from "./pagination/ListServicesByNamespacePaginator";
import { paginateListServices } from "./pagination/ListServicesPaginator";
import { paginateListTaskDefinitionFamilies } from "./pagination/ListTaskDefinitionFamiliesPaginator";
import { paginateListTaskDefinitions } from "./pagination/ListTaskDefinitionsPaginator";
import { paginateListTasks } from "./pagination/ListTasksPaginator";
import { waitUntilDaemonActive } from "./waiters/waitForDaemonActive";
import { waitUntilDaemonDeploymentStopped } from "./waiters/waitForDaemonDeploymentStopped";
import { waitUntilDaemonDeploymentSuccessful } from "./waiters/waitForDaemonDeploymentSuccessful";
import { waitUntilDaemonTaskDefinitionActive } from "./waiters/waitForDaemonTaskDefinitionActive";
import { waitUntilDaemonTaskDefinitionDeleted } from "./waiters/waitForDaemonTaskDefinitionDeleted";
import { waitUntilServicesInactive } from "./waiters/waitForServicesInactive";
import { waitUntilServicesStable } from "./waiters/waitForServicesStable";
import { waitUntilTasksRunning } from "./waiters/waitForTasksRunning";
import { waitUntilTasksStopped } from "./waiters/waitForTasksStopped";

const commands = {
  AssociateGatewayWithClusterCommand,
  ContinueServiceDeploymentCommand,
  CreateCapacityProviderCommand,
  CreateClusterCommand,
  CreateDaemonCommand,
  CreateExpressGatewayServiceCommand,
  CreateGatewayCommand,
  CreateServiceCommand,
  CreateTaskSetCommand,
  DeleteAccountSettingCommand,
  DeleteAttributesCommand,
  DeleteCapacityProviderCommand,
  DeleteClusterCommand,
  DeleteDaemonCommand,
  DeleteDaemonTaskDefinitionCommand,
  DeleteExpressGatewayServiceCommand,
  DeleteGatewayCommand,
  DeleteServiceCommand,
  DeleteTaskDefinitionsCommand,
  DeleteTaskSetCommand,
  DeregisterContainerInstanceCommand,
  DeregisterTaskDefinitionCommand,
  DescribeCapacityProvidersCommand,
  DescribeClustersCommand,
  DescribeContainerInstancesCommand,
  DescribeDaemonCommand,
  DescribeDaemonDeploymentsCommand,
  DescribeDaemonRevisionsCommand,
  DescribeDaemonTaskDefinitionCommand,
  DescribeExpressGatewayServiceCommand,
  DescribeGatewayCommand,
  DescribeGatewayResourcesCommand,
  DescribeGatewayRouteCommand,
  DescribeServiceDeploymentsCommand,
  DescribeServiceRevisionsCommand,
  DescribeServicesCommand,
  DescribeTaskDefinitionCommand,
  DescribeTasksCommand,
  DescribeTaskSetsCommand,
  DisassociateGatewayFromClusterCommand,
  DiscoverPollEndpointCommand,
  ExecuteCommandCommand,
  GetTaskProtectionCommand,
  ListAccountSettingsCommand,
  ListAttributesCommand,
  ListClustersCommand,
  ListContainerInstancesCommand,
  ListDaemonDeploymentsCommand,
  ListDaemonsCommand,
  ListDaemonTaskDefinitionsCommand,
  ListGatewayClusterAssociationsCommand,
  ListGatewayRoutesCommand,
  ListGatewaysCommand,
  ListServiceDeploymentsCommand,
  ListServicesCommand,
  ListServicesByNamespaceCommand,
  ListTagsForResourceCommand,
  ListTaskDefinitionFamiliesCommand,
  ListTaskDefinitionsCommand,
  ListTasksCommand,
  PutAccountSettingCommand,
  PutAccountSettingDefaultCommand,
  PutAttributesCommand,
  PutClusterCapacityProvidersCommand,
  RegisterContainerInstanceCommand,
  RegisterDaemonTaskDefinitionCommand,
  RegisterTaskDefinitionCommand,
  RunTaskCommand,
  StartTaskCommand,
  StopServiceDeploymentCommand,
  StopTaskCommand,
  SubmitAttachmentStateChangesCommand,
  SubmitContainerStateChangeCommand,
  SubmitTaskStateChangeCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateCapacityProviderCommand,
  UpdateClusterCommand,
  UpdateClusterSettingsCommand,
  UpdateContainerAgentCommand,
  UpdateContainerInstancesStateCommand,
  UpdateDaemonCommand,
  UpdateExpressGatewayServiceCommand,
  UpdateGatewayCommand,
  UpdateServiceCommand,
  UpdateServicePrimaryTaskSetCommand,
  UpdateTaskProtectionCommand,
  UpdateTaskSetCommand,
};
const paginators = {
  paginateListAccountSettings,
  paginateListAttributes,
  paginateListClusters,
  paginateListContainerInstances,
  paginateListGatewayClusterAssociations,
  paginateListGatewayRoutes,
  paginateListGateways,
  paginateListServices,
  paginateListServicesByNamespace,
  paginateListTaskDefinitionFamilies,
  paginateListTaskDefinitions,
  paginateListTasks,
};
const waiters = {
  waitUntilDaemonActive,
  waitUntilDaemonDeploymentSuccessful,
  waitUntilDaemonDeploymentStopped,
  waitUntilDaemonTaskDefinitionActive,
  waitUntilDaemonTaskDefinitionDeleted,
  waitUntilServicesInactive,
  waitUntilServicesStable,
  waitUntilTasksRunning,
  waitUntilTasksStopped,
};

/**
 * @public
 */
export interface ECSRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ECS {
  /**
   * @see {@link AssociateGatewayWithClusterCommand}
   */
  associateGatewayWithCluster(
    args: AssociateGatewayWithClusterCommandInput,
    options?: ECSRequestOptions
  ): Promise<AssociateGatewayWithClusterCommandOutput>;
  associateGatewayWithCluster(
    args: AssociateGatewayWithClusterCommandInput,
    cb: (err: any, data?: AssociateGatewayWithClusterCommandOutput) => void
  ): void;
  associateGatewayWithCluster(
    args: AssociateGatewayWithClusterCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: AssociateGatewayWithClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link ContinueServiceDeploymentCommand}
   */
  continueServiceDeployment(
    args: ContinueServiceDeploymentCommandInput,
    options?: ECSRequestOptions
  ): Promise<ContinueServiceDeploymentCommandOutput>;
  continueServiceDeployment(
    args: ContinueServiceDeploymentCommandInput,
    cb: (err: any, data?: ContinueServiceDeploymentCommandOutput) => void
  ): void;
  continueServiceDeployment(
    args: ContinueServiceDeploymentCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ContinueServiceDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityProviderCommand}
   */
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    options?: ECSRequestOptions
  ): Promise<CreateCapacityProviderCommandOutput>;
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    cb: (err: any, data?: CreateCapacityProviderCommandOutput) => void
  ): void;
  createCapacityProvider(
    args: CreateCapacityProviderCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: CreateCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClusterCommand}
   */
  createCluster(): Promise<CreateClusterCommandOutput>;
  createCluster(
    args: CreateClusterCommandInput,
    options?: ECSRequestOptions
  ): Promise<CreateClusterCommandOutput>;
  createCluster(
    args: CreateClusterCommandInput,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;
  createCluster(
    args: CreateClusterCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDaemonCommand}
   */
  createDaemon(
    args: CreateDaemonCommandInput,
    options?: ECSRequestOptions
  ): Promise<CreateDaemonCommandOutput>;
  createDaemon(
    args: CreateDaemonCommandInput,
    cb: (err: any, data?: CreateDaemonCommandOutput) => void
  ): void;
  createDaemon(
    args: CreateDaemonCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: CreateDaemonCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateExpressGatewayServiceCommand}
   */
  createExpressGatewayService(
    args: CreateExpressGatewayServiceCommandInput,
    options?: ECSRequestOptions
  ): Promise<CreateExpressGatewayServiceCommandOutput>;
  createExpressGatewayService(
    args: CreateExpressGatewayServiceCommandInput,
    cb: (err: any, data?: CreateExpressGatewayServiceCommandOutput) => void
  ): void;
  createExpressGatewayService(
    args: CreateExpressGatewayServiceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: CreateExpressGatewayServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGatewayCommand}
   */
  createGateway(
    args: CreateGatewayCommandInput,
    options?: ECSRequestOptions
  ): Promise<CreateGatewayCommandOutput>;
  createGateway(
    args: CreateGatewayCommandInput,
    cb: (err: any, data?: CreateGatewayCommandOutput) => void
  ): void;
  createGateway(
    args: CreateGatewayCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: CreateGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceCommand}
   */
  createService(
    args: CreateServiceCommandInput,
    options?: ECSRequestOptions
  ): Promise<CreateServiceCommandOutput>;
  createService(
    args: CreateServiceCommandInput,
    cb: (err: any, data?: CreateServiceCommandOutput) => void
  ): void;
  createService(
    args: CreateServiceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: CreateServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTaskSetCommand}
   */
  createTaskSet(
    args: CreateTaskSetCommandInput,
    options?: ECSRequestOptions
  ): Promise<CreateTaskSetCommandOutput>;
  createTaskSet(
    args: CreateTaskSetCommandInput,
    cb: (err: any, data?: CreateTaskSetCommandOutput) => void
  ): void;
  createTaskSet(
    args: CreateTaskSetCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: CreateTaskSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAccountSettingCommand}
   */
  deleteAccountSetting(
    args: DeleteAccountSettingCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteAccountSettingCommandOutput>;
  deleteAccountSetting(
    args: DeleteAccountSettingCommandInput,
    cb: (err: any, data?: DeleteAccountSettingCommandOutput) => void
  ): void;
  deleteAccountSetting(
    args: DeleteAccountSettingCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteAccountSettingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAttributesCommand}
   */
  deleteAttributes(
    args: DeleteAttributesCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteAttributesCommandOutput>;
  deleteAttributes(
    args: DeleteAttributesCommandInput,
    cb: (err: any, data?: DeleteAttributesCommandOutput) => void
  ): void;
  deleteAttributes(
    args: DeleteAttributesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCapacityProviderCommand}
   */
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteCapacityProviderCommandOutput>;
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    cb: (err: any, data?: DeleteCapacityProviderCommandOutput) => void
  ): void;
  deleteCapacityProvider(
    args: DeleteCapacityProviderCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClusterCommand}
   */
  deleteCluster(
    args: DeleteClusterCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteClusterCommandOutput>;
  deleteCluster(
    args: DeleteClusterCommandInput,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;
  deleteCluster(
    args: DeleteClusterCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDaemonCommand}
   */
  deleteDaemon(
    args: DeleteDaemonCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteDaemonCommandOutput>;
  deleteDaemon(
    args: DeleteDaemonCommandInput,
    cb: (err: any, data?: DeleteDaemonCommandOutput) => void
  ): void;
  deleteDaemon(
    args: DeleteDaemonCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteDaemonCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDaemonTaskDefinitionCommand}
   */
  deleteDaemonTaskDefinition(
    args: DeleteDaemonTaskDefinitionCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteDaemonTaskDefinitionCommandOutput>;
  deleteDaemonTaskDefinition(
    args: DeleteDaemonTaskDefinitionCommandInput,
    cb: (err: any, data?: DeleteDaemonTaskDefinitionCommandOutput) => void
  ): void;
  deleteDaemonTaskDefinition(
    args: DeleteDaemonTaskDefinitionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteDaemonTaskDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteExpressGatewayServiceCommand}
   */
  deleteExpressGatewayService(
    args: DeleteExpressGatewayServiceCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteExpressGatewayServiceCommandOutput>;
  deleteExpressGatewayService(
    args: DeleteExpressGatewayServiceCommandInput,
    cb: (err: any, data?: DeleteExpressGatewayServiceCommandOutput) => void
  ): void;
  deleteExpressGatewayService(
    args: DeleteExpressGatewayServiceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteExpressGatewayServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGatewayCommand}
   */
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteGatewayCommandOutput>;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;
  deleteGateway(
    args: DeleteGatewayCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceCommand}
   */
  deleteService(
    args: DeleteServiceCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteServiceCommandOutput>;
  deleteService(
    args: DeleteServiceCommandInput,
    cb: (err: any, data?: DeleteServiceCommandOutput) => void
  ): void;
  deleteService(
    args: DeleteServiceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTaskDefinitionsCommand}
   */
  deleteTaskDefinitions(
    args: DeleteTaskDefinitionsCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteTaskDefinitionsCommandOutput>;
  deleteTaskDefinitions(
    args: DeleteTaskDefinitionsCommandInput,
    cb: (err: any, data?: DeleteTaskDefinitionsCommandOutput) => void
  ): void;
  deleteTaskDefinitions(
    args: DeleteTaskDefinitionsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteTaskDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTaskSetCommand}
   */
  deleteTaskSet(
    args: DeleteTaskSetCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeleteTaskSetCommandOutput>;
  deleteTaskSet(
    args: DeleteTaskSetCommandInput,
    cb: (err: any, data?: DeleteTaskSetCommandOutput) => void
  ): void;
  deleteTaskSet(
    args: DeleteTaskSetCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeleteTaskSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterContainerInstanceCommand}
   */
  deregisterContainerInstance(
    args: DeregisterContainerInstanceCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeregisterContainerInstanceCommandOutput>;
  deregisterContainerInstance(
    args: DeregisterContainerInstanceCommandInput,
    cb: (err: any, data?: DeregisterContainerInstanceCommandOutput) => void
  ): void;
  deregisterContainerInstance(
    args: DeregisterContainerInstanceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeregisterContainerInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterTaskDefinitionCommand}
   */
  deregisterTaskDefinition(
    args: DeregisterTaskDefinitionCommandInput,
    options?: ECSRequestOptions
  ): Promise<DeregisterTaskDefinitionCommandOutput>;
  deregisterTaskDefinition(
    args: DeregisterTaskDefinitionCommandInput,
    cb: (err: any, data?: DeregisterTaskDefinitionCommandOutput) => void
  ): void;
  deregisterTaskDefinition(
    args: DeregisterTaskDefinitionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DeregisterTaskDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityProvidersCommand}
   */
  describeCapacityProviders(): Promise<DescribeCapacityProvidersCommandOutput>;
  describeCapacityProviders(
    args: DescribeCapacityProvidersCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeCapacityProvidersCommandOutput>;
  describeCapacityProviders(
    args: DescribeCapacityProvidersCommandInput,
    cb: (err: any, data?: DescribeCapacityProvidersCommandOutput) => void
  ): void;
  describeCapacityProviders(
    args: DescribeCapacityProvidersCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeCapacityProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClustersCommand}
   */
  describeClusters(): Promise<DescribeClustersCommandOutput>;
  describeClusters(
    args: DescribeClustersCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeClustersCommandOutput>;
  describeClusters(
    args: DescribeClustersCommandInput,
    cb: (err: any, data?: DescribeClustersCommandOutput) => void
  ): void;
  describeClusters(
    args: DescribeClustersCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContainerInstancesCommand}
   */
  describeContainerInstances(
    args: DescribeContainerInstancesCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeContainerInstancesCommandOutput>;
  describeContainerInstances(
    args: DescribeContainerInstancesCommandInput,
    cb: (err: any, data?: DescribeContainerInstancesCommandOutput) => void
  ): void;
  describeContainerInstances(
    args: DescribeContainerInstancesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeContainerInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDaemonCommand}
   */
  describeDaemon(
    args: DescribeDaemonCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeDaemonCommandOutput>;
  describeDaemon(
    args: DescribeDaemonCommandInput,
    cb: (err: any, data?: DescribeDaemonCommandOutput) => void
  ): void;
  describeDaemon(
    args: DescribeDaemonCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeDaemonCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDaemonDeploymentsCommand}
   */
  describeDaemonDeployments(
    args: DescribeDaemonDeploymentsCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeDaemonDeploymentsCommandOutput>;
  describeDaemonDeployments(
    args: DescribeDaemonDeploymentsCommandInput,
    cb: (err: any, data?: DescribeDaemonDeploymentsCommandOutput) => void
  ): void;
  describeDaemonDeployments(
    args: DescribeDaemonDeploymentsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeDaemonDeploymentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDaemonRevisionsCommand}
   */
  describeDaemonRevisions(
    args: DescribeDaemonRevisionsCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeDaemonRevisionsCommandOutput>;
  describeDaemonRevisions(
    args: DescribeDaemonRevisionsCommandInput,
    cb: (err: any, data?: DescribeDaemonRevisionsCommandOutput) => void
  ): void;
  describeDaemonRevisions(
    args: DescribeDaemonRevisionsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeDaemonRevisionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDaemonTaskDefinitionCommand}
   */
  describeDaemonTaskDefinition(
    args: DescribeDaemonTaskDefinitionCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeDaemonTaskDefinitionCommandOutput>;
  describeDaemonTaskDefinition(
    args: DescribeDaemonTaskDefinitionCommandInput,
    cb: (err: any, data?: DescribeDaemonTaskDefinitionCommandOutput) => void
  ): void;
  describeDaemonTaskDefinition(
    args: DescribeDaemonTaskDefinitionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeDaemonTaskDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeExpressGatewayServiceCommand}
   */
  describeExpressGatewayService(
    args: DescribeExpressGatewayServiceCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeExpressGatewayServiceCommandOutput>;
  describeExpressGatewayService(
    args: DescribeExpressGatewayServiceCommandInput,
    cb: (err: any, data?: DescribeExpressGatewayServiceCommandOutput) => void
  ): void;
  describeExpressGatewayService(
    args: DescribeExpressGatewayServiceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeExpressGatewayServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGatewayCommand}
   */
  describeGateway(
    args: DescribeGatewayCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeGatewayCommandOutput>;
  describeGateway(
    args: DescribeGatewayCommandInput,
    cb: (err: any, data?: DescribeGatewayCommandOutput) => void
  ): void;
  describeGateway(
    args: DescribeGatewayCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGatewayResourcesCommand}
   */
  describeGatewayResources(
    args: DescribeGatewayResourcesCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeGatewayResourcesCommandOutput>;
  describeGatewayResources(
    args: DescribeGatewayResourcesCommandInput,
    cb: (err: any, data?: DescribeGatewayResourcesCommandOutput) => void
  ): void;
  describeGatewayResources(
    args: DescribeGatewayResourcesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeGatewayResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGatewayRouteCommand}
   */
  describeGatewayRoute(
    args: DescribeGatewayRouteCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeGatewayRouteCommandOutput>;
  describeGatewayRoute(
    args: DescribeGatewayRouteCommandInput,
    cb: (err: any, data?: DescribeGatewayRouteCommandOutput) => void
  ): void;
  describeGatewayRoute(
    args: DescribeGatewayRouteCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeGatewayRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServiceDeploymentsCommand}
   */
  describeServiceDeployments(
    args: DescribeServiceDeploymentsCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeServiceDeploymentsCommandOutput>;
  describeServiceDeployments(
    args: DescribeServiceDeploymentsCommandInput,
    cb: (err: any, data?: DescribeServiceDeploymentsCommandOutput) => void
  ): void;
  describeServiceDeployments(
    args: DescribeServiceDeploymentsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeServiceDeploymentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServiceRevisionsCommand}
   */
  describeServiceRevisions(
    args: DescribeServiceRevisionsCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeServiceRevisionsCommandOutput>;
  describeServiceRevisions(
    args: DescribeServiceRevisionsCommandInput,
    cb: (err: any, data?: DescribeServiceRevisionsCommandOutput) => void
  ): void;
  describeServiceRevisions(
    args: DescribeServiceRevisionsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeServiceRevisionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServicesCommand}
   */
  describeServices(
    args: DescribeServicesCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeServicesCommandOutput>;
  describeServices(
    args: DescribeServicesCommandInput,
    cb: (err: any, data?: DescribeServicesCommandOutput) => void
  ): void;
  describeServices(
    args: DescribeServicesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeServicesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTaskDefinitionCommand}
   */
  describeTaskDefinition(
    args: DescribeTaskDefinitionCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeTaskDefinitionCommandOutput>;
  describeTaskDefinition(
    args: DescribeTaskDefinitionCommandInput,
    cb: (err: any, data?: DescribeTaskDefinitionCommandOutput) => void
  ): void;
  describeTaskDefinition(
    args: DescribeTaskDefinitionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeTaskDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTasksCommand}
   */
  describeTasks(
    args: DescribeTasksCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeTasksCommandOutput>;
  describeTasks(
    args: DescribeTasksCommandInput,
    cb: (err: any, data?: DescribeTasksCommandOutput) => void
  ): void;
  describeTasks(
    args: DescribeTasksCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTaskSetsCommand}
   */
  describeTaskSets(
    args: DescribeTaskSetsCommandInput,
    options?: ECSRequestOptions
  ): Promise<DescribeTaskSetsCommandOutput>;
  describeTaskSets(
    args: DescribeTaskSetsCommandInput,
    cb: (err: any, data?: DescribeTaskSetsCommandOutput) => void
  ): void;
  describeTaskSets(
    args: DescribeTaskSetsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DescribeTaskSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateGatewayFromClusterCommand}
   */
  disassociateGatewayFromCluster(
    args: DisassociateGatewayFromClusterCommandInput,
    options?: ECSRequestOptions
  ): Promise<DisassociateGatewayFromClusterCommandOutput>;
  disassociateGatewayFromCluster(
    args: DisassociateGatewayFromClusterCommandInput,
    cb: (err: any, data?: DisassociateGatewayFromClusterCommandOutput) => void
  ): void;
  disassociateGatewayFromCluster(
    args: DisassociateGatewayFromClusterCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DisassociateGatewayFromClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DiscoverPollEndpointCommand}
   */
  discoverPollEndpoint(): Promise<DiscoverPollEndpointCommandOutput>;
  discoverPollEndpoint(
    args: DiscoverPollEndpointCommandInput,
    options?: ECSRequestOptions
  ): Promise<DiscoverPollEndpointCommandOutput>;
  discoverPollEndpoint(
    args: DiscoverPollEndpointCommandInput,
    cb: (err: any, data?: DiscoverPollEndpointCommandOutput) => void
  ): void;
  discoverPollEndpoint(
    args: DiscoverPollEndpointCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: DiscoverPollEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteCommandCommand}
   */
  executeCommand(
    args: ExecuteCommandCommandInput,
    options?: ECSRequestOptions
  ): Promise<ExecuteCommandCommandOutput>;
  executeCommand(
    args: ExecuteCommandCommandInput,
    cb: (err: any, data?: ExecuteCommandCommandOutput) => void
  ): void;
  executeCommand(
    args: ExecuteCommandCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ExecuteCommandCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTaskProtectionCommand}
   */
  getTaskProtection(
    args: GetTaskProtectionCommandInput,
    options?: ECSRequestOptions
  ): Promise<GetTaskProtectionCommandOutput>;
  getTaskProtection(
    args: GetTaskProtectionCommandInput,
    cb: (err: any, data?: GetTaskProtectionCommandOutput) => void
  ): void;
  getTaskProtection(
    args: GetTaskProtectionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: GetTaskProtectionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountSettingsCommand}
   */
  listAccountSettings(): Promise<ListAccountSettingsCommandOutput>;
  listAccountSettings(
    args: ListAccountSettingsCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListAccountSettingsCommandOutput>;
  listAccountSettings(
    args: ListAccountSettingsCommandInput,
    cb: (err: any, data?: ListAccountSettingsCommandOutput) => void
  ): void;
  listAccountSettings(
    args: ListAccountSettingsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListAccountSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttributesCommand}
   */
  listAttributes(
    args: ListAttributesCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListAttributesCommandOutput>;
  listAttributes(
    args: ListAttributesCommandInput,
    cb: (err: any, data?: ListAttributesCommandOutput) => void
  ): void;
  listAttributes(
    args: ListAttributesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClustersCommand}
   */
  listClusters(): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;
  listClusters(
    args: ListClustersCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContainerInstancesCommand}
   */
  listContainerInstances(): Promise<ListContainerInstancesCommandOutput>;
  listContainerInstances(
    args: ListContainerInstancesCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListContainerInstancesCommandOutput>;
  listContainerInstances(
    args: ListContainerInstancesCommandInput,
    cb: (err: any, data?: ListContainerInstancesCommandOutput) => void
  ): void;
  listContainerInstances(
    args: ListContainerInstancesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListContainerInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDaemonDeploymentsCommand}
   */
  listDaemonDeployments(
    args: ListDaemonDeploymentsCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListDaemonDeploymentsCommandOutput>;
  listDaemonDeployments(
    args: ListDaemonDeploymentsCommandInput,
    cb: (err: any, data?: ListDaemonDeploymentsCommandOutput) => void
  ): void;
  listDaemonDeployments(
    args: ListDaemonDeploymentsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListDaemonDeploymentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDaemonsCommand}
   */
  listDaemons(): Promise<ListDaemonsCommandOutput>;
  listDaemons(
    args: ListDaemonsCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListDaemonsCommandOutput>;
  listDaemons(
    args: ListDaemonsCommandInput,
    cb: (err: any, data?: ListDaemonsCommandOutput) => void
  ): void;
  listDaemons(
    args: ListDaemonsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListDaemonsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDaemonTaskDefinitionsCommand}
   */
  listDaemonTaskDefinitions(): Promise<ListDaemonTaskDefinitionsCommandOutput>;
  listDaemonTaskDefinitions(
    args: ListDaemonTaskDefinitionsCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListDaemonTaskDefinitionsCommandOutput>;
  listDaemonTaskDefinitions(
    args: ListDaemonTaskDefinitionsCommandInput,
    cb: (err: any, data?: ListDaemonTaskDefinitionsCommandOutput) => void
  ): void;
  listDaemonTaskDefinitions(
    args: ListDaemonTaskDefinitionsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListDaemonTaskDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewayClusterAssociationsCommand}
   */
  listGatewayClusterAssociations(): Promise<ListGatewayClusterAssociationsCommandOutput>;
  listGatewayClusterAssociations(
    args: ListGatewayClusterAssociationsCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListGatewayClusterAssociationsCommandOutput>;
  listGatewayClusterAssociations(
    args: ListGatewayClusterAssociationsCommandInput,
    cb: (err: any, data?: ListGatewayClusterAssociationsCommandOutput) => void
  ): void;
  listGatewayClusterAssociations(
    args: ListGatewayClusterAssociationsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListGatewayClusterAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewayRoutesCommand}
   */
  listGatewayRoutes(): Promise<ListGatewayRoutesCommandOutput>;
  listGatewayRoutes(
    args: ListGatewayRoutesCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListGatewayRoutesCommandOutput>;
  listGatewayRoutes(
    args: ListGatewayRoutesCommandInput,
    cb: (err: any, data?: ListGatewayRoutesCommandOutput) => void
  ): void;
  listGatewayRoutes(
    args: ListGatewayRoutesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListGatewayRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGatewaysCommand}
   */
  listGateways(): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListGatewaysCommandOutput>;
  listGateways(
    args: ListGatewaysCommandInput,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;
  listGateways(
    args: ListGatewaysCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServiceDeploymentsCommand}
   */
  listServiceDeployments(
    args: ListServiceDeploymentsCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListServiceDeploymentsCommandOutput>;
  listServiceDeployments(
    args: ListServiceDeploymentsCommandInput,
    cb: (err: any, data?: ListServiceDeploymentsCommandOutput) => void
  ): void;
  listServiceDeployments(
    args: ListServiceDeploymentsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListServiceDeploymentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServicesCommand}
   */
  listServices(): Promise<ListServicesCommandOutput>;
  listServices(
    args: ListServicesCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListServicesCommandOutput>;
  listServices(
    args: ListServicesCommandInput,
    cb: (err: any, data?: ListServicesCommandOutput) => void
  ): void;
  listServices(
    args: ListServicesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListServicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServicesByNamespaceCommand}
   */
  listServicesByNamespace(
    args: ListServicesByNamespaceCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListServicesByNamespaceCommandOutput>;
  listServicesByNamespace(
    args: ListServicesByNamespaceCommandInput,
    cb: (err: any, data?: ListServicesByNamespaceCommandOutput) => void
  ): void;
  listServicesByNamespace(
    args: ListServicesByNamespaceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListServicesByNamespaceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTaskDefinitionFamiliesCommand}
   */
  listTaskDefinitionFamilies(): Promise<ListTaskDefinitionFamiliesCommandOutput>;
  listTaskDefinitionFamilies(
    args: ListTaskDefinitionFamiliesCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListTaskDefinitionFamiliesCommandOutput>;
  listTaskDefinitionFamilies(
    args: ListTaskDefinitionFamiliesCommandInput,
    cb: (err: any, data?: ListTaskDefinitionFamiliesCommandOutput) => void
  ): void;
  listTaskDefinitionFamilies(
    args: ListTaskDefinitionFamiliesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListTaskDefinitionFamiliesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTaskDefinitionsCommand}
   */
  listTaskDefinitions(): Promise<ListTaskDefinitionsCommandOutput>;
  listTaskDefinitions(
    args: ListTaskDefinitionsCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListTaskDefinitionsCommandOutput>;
  listTaskDefinitions(
    args: ListTaskDefinitionsCommandInput,
    cb: (err: any, data?: ListTaskDefinitionsCommandOutput) => void
  ): void;
  listTaskDefinitions(
    args: ListTaskDefinitionsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListTaskDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTasksCommand}
   */
  listTasks(): Promise<ListTasksCommandOutput>;
  listTasks(
    args: ListTasksCommandInput,
    options?: ECSRequestOptions
  ): Promise<ListTasksCommandOutput>;
  listTasks(
    args: ListTasksCommandInput,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;
  listTasks(
    args: ListTasksCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: ListTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountSettingCommand}
   */
  putAccountSetting(
    args: PutAccountSettingCommandInput,
    options?: ECSRequestOptions
  ): Promise<PutAccountSettingCommandOutput>;
  putAccountSetting(
    args: PutAccountSettingCommandInput,
    cb: (err: any, data?: PutAccountSettingCommandOutput) => void
  ): void;
  putAccountSetting(
    args: PutAccountSettingCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: PutAccountSettingCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountSettingDefaultCommand}
   */
  putAccountSettingDefault(
    args: PutAccountSettingDefaultCommandInput,
    options?: ECSRequestOptions
  ): Promise<PutAccountSettingDefaultCommandOutput>;
  putAccountSettingDefault(
    args: PutAccountSettingDefaultCommandInput,
    cb: (err: any, data?: PutAccountSettingDefaultCommandOutput) => void
  ): void;
  putAccountSettingDefault(
    args: PutAccountSettingDefaultCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: PutAccountSettingDefaultCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAttributesCommand}
   */
  putAttributes(
    args: PutAttributesCommandInput,
    options?: ECSRequestOptions
  ): Promise<PutAttributesCommandOutput>;
  putAttributes(
    args: PutAttributesCommandInput,
    cb: (err: any, data?: PutAttributesCommandOutput) => void
  ): void;
  putAttributes(
    args: PutAttributesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: PutAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutClusterCapacityProvidersCommand}
   */
  putClusterCapacityProviders(
    args: PutClusterCapacityProvidersCommandInput,
    options?: ECSRequestOptions
  ): Promise<PutClusterCapacityProvidersCommandOutput>;
  putClusterCapacityProviders(
    args: PutClusterCapacityProvidersCommandInput,
    cb: (err: any, data?: PutClusterCapacityProvidersCommandOutput) => void
  ): void;
  putClusterCapacityProviders(
    args: PutClusterCapacityProvidersCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: PutClusterCapacityProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterContainerInstanceCommand}
   */
  registerContainerInstance(): Promise<RegisterContainerInstanceCommandOutput>;
  registerContainerInstance(
    args: RegisterContainerInstanceCommandInput,
    options?: ECSRequestOptions
  ): Promise<RegisterContainerInstanceCommandOutput>;
  registerContainerInstance(
    args: RegisterContainerInstanceCommandInput,
    cb: (err: any, data?: RegisterContainerInstanceCommandOutput) => void
  ): void;
  registerContainerInstance(
    args: RegisterContainerInstanceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: RegisterContainerInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterDaemonTaskDefinitionCommand}
   */
  registerDaemonTaskDefinition(
    args: RegisterDaemonTaskDefinitionCommandInput,
    options?: ECSRequestOptions
  ): Promise<RegisterDaemonTaskDefinitionCommandOutput>;
  registerDaemonTaskDefinition(
    args: RegisterDaemonTaskDefinitionCommandInput,
    cb: (err: any, data?: RegisterDaemonTaskDefinitionCommandOutput) => void
  ): void;
  registerDaemonTaskDefinition(
    args: RegisterDaemonTaskDefinitionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: RegisterDaemonTaskDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterTaskDefinitionCommand}
   */
  registerTaskDefinition(
    args: RegisterTaskDefinitionCommandInput,
    options?: ECSRequestOptions
  ): Promise<RegisterTaskDefinitionCommandOutput>;
  registerTaskDefinition(
    args: RegisterTaskDefinitionCommandInput,
    cb: (err: any, data?: RegisterTaskDefinitionCommandOutput) => void
  ): void;
  registerTaskDefinition(
    args: RegisterTaskDefinitionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: RegisterTaskDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link RunTaskCommand}
   */
  runTask(
    args: RunTaskCommandInput,
    options?: ECSRequestOptions
  ): Promise<RunTaskCommandOutput>;
  runTask(
    args: RunTaskCommandInput,
    cb: (err: any, data?: RunTaskCommandOutput) => void
  ): void;
  runTask(
    args: RunTaskCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: RunTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTaskCommand}
   */
  startTask(
    args: StartTaskCommandInput,
    options?: ECSRequestOptions
  ): Promise<StartTaskCommandOutput>;
  startTask(
    args: StartTaskCommandInput,
    cb: (err: any, data?: StartTaskCommandOutput) => void
  ): void;
  startTask(
    args: StartTaskCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: StartTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link StopServiceDeploymentCommand}
   */
  stopServiceDeployment(
    args: StopServiceDeploymentCommandInput,
    options?: ECSRequestOptions
  ): Promise<StopServiceDeploymentCommandOutput>;
  stopServiceDeployment(
    args: StopServiceDeploymentCommandInput,
    cb: (err: any, data?: StopServiceDeploymentCommandOutput) => void
  ): void;
  stopServiceDeployment(
    args: StopServiceDeploymentCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: StopServiceDeploymentCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTaskCommand}
   */
  stopTask(
    args: StopTaskCommandInput,
    options?: ECSRequestOptions
  ): Promise<StopTaskCommandOutput>;
  stopTask(
    args: StopTaskCommandInput,
    cb: (err: any, data?: StopTaskCommandOutput) => void
  ): void;
  stopTask(
    args: StopTaskCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: StopTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link SubmitAttachmentStateChangesCommand}
   */
  submitAttachmentStateChanges(
    args: SubmitAttachmentStateChangesCommandInput,
    options?: ECSRequestOptions
  ): Promise<SubmitAttachmentStateChangesCommandOutput>;
  submitAttachmentStateChanges(
    args: SubmitAttachmentStateChangesCommandInput,
    cb: (err: any, data?: SubmitAttachmentStateChangesCommandOutput) => void
  ): void;
  submitAttachmentStateChanges(
    args: SubmitAttachmentStateChangesCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: SubmitAttachmentStateChangesCommandOutput) => void
  ): void;

  /**
   * @see {@link SubmitContainerStateChangeCommand}
   */
  submitContainerStateChange(): Promise<SubmitContainerStateChangeCommandOutput>;
  submitContainerStateChange(
    args: SubmitContainerStateChangeCommandInput,
    options?: ECSRequestOptions
  ): Promise<SubmitContainerStateChangeCommandOutput>;
  submitContainerStateChange(
    args: SubmitContainerStateChangeCommandInput,
    cb: (err: any, data?: SubmitContainerStateChangeCommandOutput) => void
  ): void;
  submitContainerStateChange(
    args: SubmitContainerStateChangeCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: SubmitContainerStateChangeCommandOutput) => void
  ): void;

  /**
   * @see {@link SubmitTaskStateChangeCommand}
   */
  submitTaskStateChange(): Promise<SubmitTaskStateChangeCommandOutput>;
  submitTaskStateChange(
    args: SubmitTaskStateChangeCommandInput,
    options?: ECSRequestOptions
  ): Promise<SubmitTaskStateChangeCommandOutput>;
  submitTaskStateChange(
    args: SubmitTaskStateChangeCommandInput,
    cb: (err: any, data?: SubmitTaskStateChangeCommandOutput) => void
  ): void;
  submitTaskStateChange(
    args: SubmitTaskStateChangeCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: SubmitTaskStateChangeCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ECSRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ECSRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCapacityProviderCommand}
   */
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateCapacityProviderCommandOutput>;
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    cb: (err: any, data?: UpdateCapacityProviderCommandOutput) => void
  ): void;
  updateCapacityProvider(
    args: UpdateCapacityProviderCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateCapacityProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterCommand}
   */
  updateCluster(
    args: UpdateClusterCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateClusterCommandOutput>;
  updateCluster(
    args: UpdateClusterCommandInput,
    cb: (err: any, data?: UpdateClusterCommandOutput) => void
  ): void;
  updateCluster(
    args: UpdateClusterCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterSettingsCommand}
   */
  updateClusterSettings(
    args: UpdateClusterSettingsCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateClusterSettingsCommandOutput>;
  updateClusterSettings(
    args: UpdateClusterSettingsCommandInput,
    cb: (err: any, data?: UpdateClusterSettingsCommandOutput) => void
  ): void;
  updateClusterSettings(
    args: UpdateClusterSettingsCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateClusterSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContainerAgentCommand}
   */
  updateContainerAgent(
    args: UpdateContainerAgentCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateContainerAgentCommandOutput>;
  updateContainerAgent(
    args: UpdateContainerAgentCommandInput,
    cb: (err: any, data?: UpdateContainerAgentCommandOutput) => void
  ): void;
  updateContainerAgent(
    args: UpdateContainerAgentCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateContainerAgentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContainerInstancesStateCommand}
   */
  updateContainerInstancesState(
    args: UpdateContainerInstancesStateCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateContainerInstancesStateCommandOutput>;
  updateContainerInstancesState(
    args: UpdateContainerInstancesStateCommandInput,
    cb: (err: any, data?: UpdateContainerInstancesStateCommandOutput) => void
  ): void;
  updateContainerInstancesState(
    args: UpdateContainerInstancesStateCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateContainerInstancesStateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDaemonCommand}
   */
  updateDaemon(
    args: UpdateDaemonCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateDaemonCommandOutput>;
  updateDaemon(
    args: UpdateDaemonCommandInput,
    cb: (err: any, data?: UpdateDaemonCommandOutput) => void
  ): void;
  updateDaemon(
    args: UpdateDaemonCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateDaemonCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateExpressGatewayServiceCommand}
   */
  updateExpressGatewayService(
    args: UpdateExpressGatewayServiceCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateExpressGatewayServiceCommandOutput>;
  updateExpressGatewayService(
    args: UpdateExpressGatewayServiceCommandInput,
    cb: (err: any, data?: UpdateExpressGatewayServiceCommandOutput) => void
  ): void;
  updateExpressGatewayService(
    args: UpdateExpressGatewayServiceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateExpressGatewayServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGatewayCommand}
   */
  updateGateway(
    args: UpdateGatewayCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateGatewayCommandOutput>;
  updateGateway(
    args: UpdateGatewayCommandInput,
    cb: (err: any, data?: UpdateGatewayCommandOutput) => void
  ): void;
  updateGateway(
    args: UpdateGatewayCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServiceCommand}
   */
  updateService(
    args: UpdateServiceCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateServiceCommandOutput>;
  updateService(
    args: UpdateServiceCommandInput,
    cb: (err: any, data?: UpdateServiceCommandOutput) => void
  ): void;
  updateService(
    args: UpdateServiceCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServicePrimaryTaskSetCommand}
   */
  updateServicePrimaryTaskSet(
    args: UpdateServicePrimaryTaskSetCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateServicePrimaryTaskSetCommandOutput>;
  updateServicePrimaryTaskSet(
    args: UpdateServicePrimaryTaskSetCommandInput,
    cb: (err: any, data?: UpdateServicePrimaryTaskSetCommandOutput) => void
  ): void;
  updateServicePrimaryTaskSet(
    args: UpdateServicePrimaryTaskSetCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateServicePrimaryTaskSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTaskProtectionCommand}
   */
  updateTaskProtection(
    args: UpdateTaskProtectionCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateTaskProtectionCommandOutput>;
  updateTaskProtection(
    args: UpdateTaskProtectionCommandInput,
    cb: (err: any, data?: UpdateTaskProtectionCommandOutput) => void
  ): void;
  updateTaskProtection(
    args: UpdateTaskProtectionCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateTaskProtectionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTaskSetCommand}
   */
  updateTaskSet(
    args: UpdateTaskSetCommandInput,
    options?: ECSRequestOptions
  ): Promise<UpdateTaskSetCommandOutput>;
  updateTaskSet(
    args: UpdateTaskSetCommandInput,
    cb: (err: any, data?: UpdateTaskSetCommandOutput) => void
  ): void;
  updateTaskSet(
    args: UpdateTaskSetCommandInput,
    options: ECSRequestOptions,
    cb: (err: any, data?: UpdateTaskSetCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAccountSettingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAccountSettingsCommandOutput}.
   */
  paginateListAccountSettings(
    args?: ListAccountSettingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAccountSettingsCommandOutput, NonNullable<ListAccountSettingsCommandOutput["settings"]>[number]>;

  /**
   * @see {@link ListAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttributesCommandOutput}.
   */
  paginateListAttributes(
    args: ListAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttributesCommandOutput, NonNullable<ListAttributesCommandOutput["attributes"]>[number]>;

  /**
   * @see {@link ListClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClustersCommandOutput}.
   */
  paginateListClusters(
    args?: ListClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["clusterArns"]>[number]>;

  /**
   * @see {@link ListContainerInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContainerInstancesCommandOutput}.
   */
  paginateListContainerInstances(
    args?: ListContainerInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContainerInstancesCommandOutput, NonNullable<ListContainerInstancesCommandOutput["containerInstanceArns"]>[number]>;

  /**
   * @see {@link ListGatewayClusterAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewayClusterAssociationsCommandOutput}.
   */
  paginateListGatewayClusterAssociations(
    args?: ListGatewayClusterAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewayClusterAssociationsCommandOutput, NonNullable<ListGatewayClusterAssociationsCommandOutput["gatewayClusterAssociations"]>[number]>;

  /**
   * @see {@link ListGatewayRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewayRoutesCommandOutput}.
   */
  paginateListGatewayRoutes(
    args?: ListGatewayRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewayRoutesCommandOutput, NonNullable<ListGatewayRoutesCommandOutput["gatewayRoutes"]>[number]>;

  /**
   * @see {@link ListGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGatewaysCommandOutput}.
   */
  paginateListGateways(
    args?: ListGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["gateways"]>[number]>;

  /**
   * @see {@link ListServicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServicesCommandOutput}.
   */
  paginateListServices(
    args?: ListServicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServicesCommandOutput, NonNullable<ListServicesCommandOutput["serviceArns"]>[number]>;

  /**
   * @see {@link ListServicesByNamespaceCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServicesByNamespaceCommandOutput}.
   */
  paginateListServicesByNamespace(
    args: ListServicesByNamespaceCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServicesByNamespaceCommandOutput, NonNullable<ListServicesByNamespaceCommandOutput["serviceArns"]>[number]>;

  /**
   * @see {@link ListTaskDefinitionFamiliesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTaskDefinitionFamiliesCommandOutput}.
   */
  paginateListTaskDefinitionFamilies(
    args?: ListTaskDefinitionFamiliesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTaskDefinitionFamiliesCommandOutput, NonNullable<ListTaskDefinitionFamiliesCommandOutput["families"]>[number]>;

  /**
   * @see {@link ListTaskDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTaskDefinitionsCommandOutput}.
   */
  paginateListTaskDefinitions(
    args?: ListTaskDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTaskDefinitionsCommandOutput, NonNullable<ListTaskDefinitionsCommandOutput["taskDefinitionArns"]>[number]>;

  /**
   * @see {@link ListTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTasksCommandOutput}.
   */
  paginateListTasks(
    args?: ListTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["taskArns"]>[number]>;

  /**
   * @see {@link DescribeDaemonCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilDaemonActive(
    args: DescribeDaemonCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeDaemonCommandOutput>>;

  /**
   * @see {@link DescribeDaemonDeploymentsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilDaemonDeploymentSuccessful(
    args: DescribeDaemonDeploymentsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeDaemonDeploymentsCommandOutput>>;

  /**
   * @see {@link DescribeDaemonDeploymentsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilDaemonDeploymentStopped(
    args: DescribeDaemonDeploymentsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeDaemonDeploymentsCommandOutput>>;

  /**
   * @see {@link DescribeDaemonTaskDefinitionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilDaemonTaskDefinitionActive(
    args: DescribeDaemonTaskDefinitionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeDaemonTaskDefinitionCommandOutput>>;

  /**
   * @see {@link DescribeDaemonTaskDefinitionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilDaemonTaskDefinitionDeleted(
    args: DescribeDaemonTaskDefinitionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeDaemonTaskDefinitionCommandOutput>>;

  /**
   * @see {@link DescribeServicesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilServicesInactive(
    args: DescribeServicesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeServicesCommandOutput>>;

  /**
   * @see {@link DescribeServicesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilServicesStable(
    args: DescribeServicesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeServicesCommandOutput>>;

  /**
   * @see {@link DescribeTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilTasksRunning(
    args: DescribeTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeTasksCommandOutput>>;

  /**
   * @see {@link DescribeTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilTasksStopped(
    args: DescribeTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ECS>, "client">
  ): Promise<WaiterResult<DescribeTasksCommandOutput>>;
}

/**
 * Amazon Elastic Container Service
 *
 * Amazon Elastic Container Service (Amazon ECS) is a highly scalable, fast, container management service. It makes it easy to run, stop,
 * and manage Docker containers. You can host your cluster on a serverless infrastructure that's managed by Amazon ECS by launching your
 * services or tasks on Fargate. For more control, you can host your tasks on a cluster of Amazon Elastic Compute Cloud (Amazon EC2) or
 * External (on-premises) instances that you manage.
 *
 * Amazon ECS makes it easy to launch and stop container-based applications with simple API calls. This makes it easy to get the state of
 * your cluster from a centralized service, and gives you access to many familiar Amazon EC2 features.
 *
 * You can use Amazon ECS to schedule the placement of containers across your cluster based on your resource needs, isolation policies,
 * and availability requirements. With Amazon ECS, you don't need to operate your own cluster management and configuration management
 * systems. You also don't need to worry about scaling your management infrastructure.
 *
 * @public
 */
export class ECS extends ECSClient implements ECS {}
createAggregatedClient(commands, ECS, { paginators, waiters });
