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
  type CancelImageCreationCommandInput,
  type CancelImageCreationCommandOutput,
  CancelImageCreationCommand,
} from "./commands/CancelImageCreationCommand";
import {
  type CancelLifecycleExecutionCommandInput,
  type CancelLifecycleExecutionCommandOutput,
  CancelLifecycleExecutionCommand,
} from "./commands/CancelLifecycleExecutionCommand";
import {
  type CreateComponentCommandInput,
  type CreateComponentCommandOutput,
  CreateComponentCommand,
} from "./commands/CreateComponentCommand";
import {
  type CreateContainerRecipeCommandInput,
  type CreateContainerRecipeCommandOutput,
  CreateContainerRecipeCommand,
} from "./commands/CreateContainerRecipeCommand";
import {
  type CreateDistributionConfigurationCommandInput,
  type CreateDistributionConfigurationCommandOutput,
  CreateDistributionConfigurationCommand,
} from "./commands/CreateDistributionConfigurationCommand";
import {
  type CreateImageCommandInput,
  type CreateImageCommandOutput,
  CreateImageCommand,
} from "./commands/CreateImageCommand";
import {
  type CreateImagePipelineCommandInput,
  type CreateImagePipelineCommandOutput,
  CreateImagePipelineCommand,
} from "./commands/CreateImagePipelineCommand";
import {
  type CreateImageRecipeCommandInput,
  type CreateImageRecipeCommandOutput,
  CreateImageRecipeCommand,
} from "./commands/CreateImageRecipeCommand";
import {
  type CreateInfrastructureConfigurationCommandInput,
  type CreateInfrastructureConfigurationCommandOutput,
  CreateInfrastructureConfigurationCommand,
} from "./commands/CreateInfrastructureConfigurationCommand";
import {
  type CreateLifecyclePolicyCommandInput,
  type CreateLifecyclePolicyCommandOutput,
  CreateLifecyclePolicyCommand,
} from "./commands/CreateLifecyclePolicyCommand";
import {
  type CreateWorkflowCommandInput,
  type CreateWorkflowCommandOutput,
  CreateWorkflowCommand,
} from "./commands/CreateWorkflowCommand";
import {
  type DeleteComponentCommandInput,
  type DeleteComponentCommandOutput,
  DeleteComponentCommand,
} from "./commands/DeleteComponentCommand";
import {
  type DeleteContainerRecipeCommandInput,
  type DeleteContainerRecipeCommandOutput,
  DeleteContainerRecipeCommand,
} from "./commands/DeleteContainerRecipeCommand";
import {
  type DeleteDistributionConfigurationCommandInput,
  type DeleteDistributionConfigurationCommandOutput,
  DeleteDistributionConfigurationCommand,
} from "./commands/DeleteDistributionConfigurationCommand";
import {
  type DeleteImageCommandInput,
  type DeleteImageCommandOutput,
  DeleteImageCommand,
} from "./commands/DeleteImageCommand";
import {
  type DeleteImagePipelineCommandInput,
  type DeleteImagePipelineCommandOutput,
  DeleteImagePipelineCommand,
} from "./commands/DeleteImagePipelineCommand";
import {
  type DeleteImageRecipeCommandInput,
  type DeleteImageRecipeCommandOutput,
  DeleteImageRecipeCommand,
} from "./commands/DeleteImageRecipeCommand";
import {
  type DeleteInfrastructureConfigurationCommandInput,
  type DeleteInfrastructureConfigurationCommandOutput,
  DeleteInfrastructureConfigurationCommand,
} from "./commands/DeleteInfrastructureConfigurationCommand";
import {
  type DeleteLifecyclePolicyCommandInput,
  type DeleteLifecyclePolicyCommandOutput,
  DeleteLifecyclePolicyCommand,
} from "./commands/DeleteLifecyclePolicyCommand";
import {
  type DeleteWorkflowCommandInput,
  type DeleteWorkflowCommandOutput,
  DeleteWorkflowCommand,
} from "./commands/DeleteWorkflowCommand";
import {
  type DistributeImageCommandInput,
  type DistributeImageCommandOutput,
  DistributeImageCommand,
} from "./commands/DistributeImageCommand";
import {
  type GetComponentCommandInput,
  type GetComponentCommandOutput,
  GetComponentCommand,
} from "./commands/GetComponentCommand";
import {
  type GetComponentPolicyCommandInput,
  type GetComponentPolicyCommandOutput,
  GetComponentPolicyCommand,
} from "./commands/GetComponentPolicyCommand";
import {
  type GetContainerRecipeCommandInput,
  type GetContainerRecipeCommandOutput,
  GetContainerRecipeCommand,
} from "./commands/GetContainerRecipeCommand";
import {
  type GetContainerRecipePolicyCommandInput,
  type GetContainerRecipePolicyCommandOutput,
  GetContainerRecipePolicyCommand,
} from "./commands/GetContainerRecipePolicyCommand";
import {
  type GetDistributionConfigurationCommandInput,
  type GetDistributionConfigurationCommandOutput,
  GetDistributionConfigurationCommand,
} from "./commands/GetDistributionConfigurationCommand";
import { type GetImageCommandInput, type GetImageCommandOutput, GetImageCommand } from "./commands/GetImageCommand";
import {
  type GetImagePipelineCommandInput,
  type GetImagePipelineCommandOutput,
  GetImagePipelineCommand,
} from "./commands/GetImagePipelineCommand";
import {
  type GetImagePolicyCommandInput,
  type GetImagePolicyCommandOutput,
  GetImagePolicyCommand,
} from "./commands/GetImagePolicyCommand";
import {
  type GetImageRecipeCommandInput,
  type GetImageRecipeCommandOutput,
  GetImageRecipeCommand,
} from "./commands/GetImageRecipeCommand";
import {
  type GetImageRecipePolicyCommandInput,
  type GetImageRecipePolicyCommandOutput,
  GetImageRecipePolicyCommand,
} from "./commands/GetImageRecipePolicyCommand";
import {
  type GetInfrastructureConfigurationCommandInput,
  type GetInfrastructureConfigurationCommandOutput,
  GetInfrastructureConfigurationCommand,
} from "./commands/GetInfrastructureConfigurationCommand";
import {
  type GetLifecycleExecutionCommandInput,
  type GetLifecycleExecutionCommandOutput,
  GetLifecycleExecutionCommand,
} from "./commands/GetLifecycleExecutionCommand";
import {
  type GetLifecyclePolicyCommandInput,
  type GetLifecyclePolicyCommandOutput,
  GetLifecyclePolicyCommand,
} from "./commands/GetLifecyclePolicyCommand";
import {
  type GetMarketplaceResourceCommandInput,
  type GetMarketplaceResourceCommandOutput,
  GetMarketplaceResourceCommand,
} from "./commands/GetMarketplaceResourceCommand";
import {
  type GetWorkflowCommandInput,
  type GetWorkflowCommandOutput,
  GetWorkflowCommand,
} from "./commands/GetWorkflowCommand";
import {
  type GetWorkflowExecutionCommandInput,
  type GetWorkflowExecutionCommandOutput,
  GetWorkflowExecutionCommand,
} from "./commands/GetWorkflowExecutionCommand";
import {
  type GetWorkflowStepExecutionCommandInput,
  type GetWorkflowStepExecutionCommandOutput,
  GetWorkflowStepExecutionCommand,
} from "./commands/GetWorkflowStepExecutionCommand";
import {
  type ImportComponentCommandInput,
  type ImportComponentCommandOutput,
  ImportComponentCommand,
} from "./commands/ImportComponentCommand";
import {
  type ImportDiskImageCommandInput,
  type ImportDiskImageCommandOutput,
  ImportDiskImageCommand,
} from "./commands/ImportDiskImageCommand";
import {
  type ImportVmImageCommandInput,
  type ImportVmImageCommandOutput,
  ImportVmImageCommand,
} from "./commands/ImportVmImageCommand";
import {
  type ListComponentBuildVersionsCommandInput,
  type ListComponentBuildVersionsCommandOutput,
  ListComponentBuildVersionsCommand,
} from "./commands/ListComponentBuildVersionsCommand";
import {
  type ListComponentsCommandInput,
  type ListComponentsCommandOutput,
  ListComponentsCommand,
} from "./commands/ListComponentsCommand";
import {
  type ListContainerRecipesCommandInput,
  type ListContainerRecipesCommandOutput,
  ListContainerRecipesCommand,
} from "./commands/ListContainerRecipesCommand";
import {
  type ListDistributionConfigurationsCommandInput,
  type ListDistributionConfigurationsCommandOutput,
  ListDistributionConfigurationsCommand,
} from "./commands/ListDistributionConfigurationsCommand";
import {
  type ListImageBuildVersionsCommandInput,
  type ListImageBuildVersionsCommandOutput,
  ListImageBuildVersionsCommand,
} from "./commands/ListImageBuildVersionsCommand";
import {
  type ListImagePackagesCommandInput,
  type ListImagePackagesCommandOutput,
  ListImagePackagesCommand,
} from "./commands/ListImagePackagesCommand";
import {
  type ListImagePipelineImagesCommandInput,
  type ListImagePipelineImagesCommandOutput,
  ListImagePipelineImagesCommand,
} from "./commands/ListImagePipelineImagesCommand";
import {
  type ListImagePipelinesCommandInput,
  type ListImagePipelinesCommandOutput,
  ListImagePipelinesCommand,
} from "./commands/ListImagePipelinesCommand";
import {
  type ListImageRecipesCommandInput,
  type ListImageRecipesCommandOutput,
  ListImageRecipesCommand,
} from "./commands/ListImageRecipesCommand";
import {
  type ListImageScanFindingAggregationsCommandInput,
  type ListImageScanFindingAggregationsCommandOutput,
  ListImageScanFindingAggregationsCommand,
} from "./commands/ListImageScanFindingAggregationsCommand";
import {
  type ListImageScanFindingsCommandInput,
  type ListImageScanFindingsCommandOutput,
  ListImageScanFindingsCommand,
} from "./commands/ListImageScanFindingsCommand";
import {
  type ListImagesCommandInput,
  type ListImagesCommandOutput,
  ListImagesCommand,
} from "./commands/ListImagesCommand";
import {
  type ListInfrastructureConfigurationsCommandInput,
  type ListInfrastructureConfigurationsCommandOutput,
  ListInfrastructureConfigurationsCommand,
} from "./commands/ListInfrastructureConfigurationsCommand";
import {
  type ListLifecycleExecutionResourcesCommandInput,
  type ListLifecycleExecutionResourcesCommandOutput,
  ListLifecycleExecutionResourcesCommand,
} from "./commands/ListLifecycleExecutionResourcesCommand";
import {
  type ListLifecycleExecutionsCommandInput,
  type ListLifecycleExecutionsCommandOutput,
  ListLifecycleExecutionsCommand,
} from "./commands/ListLifecycleExecutionsCommand";
import {
  type ListLifecyclePoliciesCommandInput,
  type ListLifecyclePoliciesCommandOutput,
  ListLifecyclePoliciesCommand,
} from "./commands/ListLifecyclePoliciesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListWaitingWorkflowStepsCommandInput,
  type ListWaitingWorkflowStepsCommandOutput,
  ListWaitingWorkflowStepsCommand,
} from "./commands/ListWaitingWorkflowStepsCommand";
import {
  type ListWorkflowBuildVersionsCommandInput,
  type ListWorkflowBuildVersionsCommandOutput,
  ListWorkflowBuildVersionsCommand,
} from "./commands/ListWorkflowBuildVersionsCommand";
import {
  type ListWorkflowExecutionsCommandInput,
  type ListWorkflowExecutionsCommandOutput,
  ListWorkflowExecutionsCommand,
} from "./commands/ListWorkflowExecutionsCommand";
import {
  type ListWorkflowsCommandInput,
  type ListWorkflowsCommandOutput,
  ListWorkflowsCommand,
} from "./commands/ListWorkflowsCommand";
import {
  type ListWorkflowStepExecutionsCommandInput,
  type ListWorkflowStepExecutionsCommandOutput,
  ListWorkflowStepExecutionsCommand,
} from "./commands/ListWorkflowStepExecutionsCommand";
import {
  type PutComponentPolicyCommandInput,
  type PutComponentPolicyCommandOutput,
  PutComponentPolicyCommand,
} from "./commands/PutComponentPolicyCommand";
import {
  type PutContainerRecipePolicyCommandInput,
  type PutContainerRecipePolicyCommandOutput,
  PutContainerRecipePolicyCommand,
} from "./commands/PutContainerRecipePolicyCommand";
import {
  type PutImagePolicyCommandInput,
  type PutImagePolicyCommandOutput,
  PutImagePolicyCommand,
} from "./commands/PutImagePolicyCommand";
import {
  type PutImageRecipePolicyCommandInput,
  type PutImageRecipePolicyCommandOutput,
  PutImageRecipePolicyCommand,
} from "./commands/PutImageRecipePolicyCommand";
import {
  type RetryImageCommandInput,
  type RetryImageCommandOutput,
  RetryImageCommand,
} from "./commands/RetryImageCommand";
import {
  type SendWorkflowStepActionCommandInput,
  type SendWorkflowStepActionCommandOutput,
  SendWorkflowStepActionCommand,
} from "./commands/SendWorkflowStepActionCommand";
import {
  type StartImagePipelineExecutionCommandInput,
  type StartImagePipelineExecutionCommandOutput,
  StartImagePipelineExecutionCommand,
} from "./commands/StartImagePipelineExecutionCommand";
import {
  type StartResourceStateUpdateCommandInput,
  type StartResourceStateUpdateCommandOutput,
  StartResourceStateUpdateCommand,
} from "./commands/StartResourceStateUpdateCommand";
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
  type UpdateDistributionConfigurationCommandInput,
  type UpdateDistributionConfigurationCommandOutput,
  UpdateDistributionConfigurationCommand,
} from "./commands/UpdateDistributionConfigurationCommand";
import {
  type UpdateImagePipelineCommandInput,
  type UpdateImagePipelineCommandOutput,
  UpdateImagePipelineCommand,
} from "./commands/UpdateImagePipelineCommand";
import {
  type UpdateInfrastructureConfigurationCommandInput,
  type UpdateInfrastructureConfigurationCommandOutput,
  UpdateInfrastructureConfigurationCommand,
} from "./commands/UpdateInfrastructureConfigurationCommand";
import {
  type UpdateLifecyclePolicyCommandInput,
  type UpdateLifecyclePolicyCommandOutput,
  UpdateLifecyclePolicyCommand,
} from "./commands/UpdateLifecyclePolicyCommand";
import { ImagebuilderClient } from "./ImagebuilderClient";
import type { ImagebuilderServiceException } from "./models/ImagebuilderServiceException";
import { paginateListComponentBuildVersions } from "./pagination/ListComponentBuildVersionsPaginator";
import { paginateListComponents } from "./pagination/ListComponentsPaginator";
import { paginateListContainerRecipes } from "./pagination/ListContainerRecipesPaginator";
import { paginateListDistributionConfigurations } from "./pagination/ListDistributionConfigurationsPaginator";
import { paginateListImageBuildVersions } from "./pagination/ListImageBuildVersionsPaginator";
import { paginateListImagePackages } from "./pagination/ListImagePackagesPaginator";
import { paginateListImagePipelineImages } from "./pagination/ListImagePipelineImagesPaginator";
import { paginateListImagePipelines } from "./pagination/ListImagePipelinesPaginator";
import { paginateListImageRecipes } from "./pagination/ListImageRecipesPaginator";
import { paginateListImageScanFindingAggregations } from "./pagination/ListImageScanFindingAggregationsPaginator";
import { paginateListImageScanFindings } from "./pagination/ListImageScanFindingsPaginator";
import { paginateListImages } from "./pagination/ListImagesPaginator";
import { paginateListInfrastructureConfigurations } from "./pagination/ListInfrastructureConfigurationsPaginator";
import { paginateListLifecycleExecutionResources } from "./pagination/ListLifecycleExecutionResourcesPaginator";
import { paginateListLifecycleExecutions } from "./pagination/ListLifecycleExecutionsPaginator";
import { paginateListLifecyclePolicies } from "./pagination/ListLifecyclePoliciesPaginator";
import { paginateListWaitingWorkflowSteps } from "./pagination/ListWaitingWorkflowStepsPaginator";
import { paginateListWorkflowBuildVersions } from "./pagination/ListWorkflowBuildVersionsPaginator";
import { paginateListWorkflowExecutions } from "./pagination/ListWorkflowExecutionsPaginator";
import { paginateListWorkflows } from "./pagination/ListWorkflowsPaginator";
import { paginateListWorkflowStepExecutions } from "./pagination/ListWorkflowStepExecutionsPaginator";
import { waitUntilImageAvailable } from "./waiters/waitForImageAvailable";

const commands = {
  CancelImageCreationCommand,
  CancelLifecycleExecutionCommand,
  CreateComponentCommand,
  CreateContainerRecipeCommand,
  CreateDistributionConfigurationCommand,
  CreateImageCommand,
  CreateImagePipelineCommand,
  CreateImageRecipeCommand,
  CreateInfrastructureConfigurationCommand,
  CreateLifecyclePolicyCommand,
  CreateWorkflowCommand,
  DeleteComponentCommand,
  DeleteContainerRecipeCommand,
  DeleteDistributionConfigurationCommand,
  DeleteImageCommand,
  DeleteImagePipelineCommand,
  DeleteImageRecipeCommand,
  DeleteInfrastructureConfigurationCommand,
  DeleteLifecyclePolicyCommand,
  DeleteWorkflowCommand,
  DistributeImageCommand,
  GetComponentCommand,
  GetComponentPolicyCommand,
  GetContainerRecipeCommand,
  GetContainerRecipePolicyCommand,
  GetDistributionConfigurationCommand,
  GetImageCommand,
  GetImagePipelineCommand,
  GetImagePolicyCommand,
  GetImageRecipeCommand,
  GetImageRecipePolicyCommand,
  GetInfrastructureConfigurationCommand,
  GetLifecycleExecutionCommand,
  GetLifecyclePolicyCommand,
  GetMarketplaceResourceCommand,
  GetWorkflowCommand,
  GetWorkflowExecutionCommand,
  GetWorkflowStepExecutionCommand,
  ImportComponentCommand,
  ImportDiskImageCommand,
  ImportVmImageCommand,
  ListComponentBuildVersionsCommand,
  ListComponentsCommand,
  ListContainerRecipesCommand,
  ListDistributionConfigurationsCommand,
  ListImageBuildVersionsCommand,
  ListImagePackagesCommand,
  ListImagePipelineImagesCommand,
  ListImagePipelinesCommand,
  ListImageRecipesCommand,
  ListImagesCommand,
  ListImageScanFindingAggregationsCommand,
  ListImageScanFindingsCommand,
  ListInfrastructureConfigurationsCommand,
  ListLifecycleExecutionResourcesCommand,
  ListLifecycleExecutionsCommand,
  ListLifecyclePoliciesCommand,
  ListTagsForResourceCommand,
  ListWaitingWorkflowStepsCommand,
  ListWorkflowBuildVersionsCommand,
  ListWorkflowExecutionsCommand,
  ListWorkflowsCommand,
  ListWorkflowStepExecutionsCommand,
  PutComponentPolicyCommand,
  PutContainerRecipePolicyCommand,
  PutImagePolicyCommand,
  PutImageRecipePolicyCommand,
  RetryImageCommand,
  SendWorkflowStepActionCommand,
  StartImagePipelineExecutionCommand,
  StartResourceStateUpdateCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateDistributionConfigurationCommand,
  UpdateImagePipelineCommand,
  UpdateInfrastructureConfigurationCommand,
  UpdateLifecyclePolicyCommand,
};
const paginators = {
  paginateListComponentBuildVersions,
  paginateListComponents,
  paginateListContainerRecipes,
  paginateListDistributionConfigurations,
  paginateListImageBuildVersions,
  paginateListImagePackages,
  paginateListImagePipelineImages,
  paginateListImagePipelines,
  paginateListImageRecipes,
  paginateListImages,
  paginateListImageScanFindingAggregations,
  paginateListImageScanFindings,
  paginateListInfrastructureConfigurations,
  paginateListLifecycleExecutionResources,
  paginateListLifecycleExecutions,
  paginateListLifecyclePolicies,
  paginateListWaitingWorkflowSteps,
  paginateListWorkflowBuildVersions,
  paginateListWorkflowExecutions,
  paginateListWorkflows,
  paginateListWorkflowStepExecutions,
};
const waiters = {
  waitUntilImageAvailable,
};

/**
 * @public
 */
export interface ImagebuilderRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Imagebuilder {
  /**
   * @see {@link CancelImageCreationCommand}
   */
  cancelImageCreation(
    args: CancelImageCreationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CancelImageCreationCommandOutput>;
  cancelImageCreation(
    args: CancelImageCreationCommandInput,
    cb: (err: any, data?: CancelImageCreationCommandOutput) => void
  ): void;
  cancelImageCreation(
    args: CancelImageCreationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CancelImageCreationCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelLifecycleExecutionCommand}
   */
  cancelLifecycleExecution(
    args: CancelLifecycleExecutionCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CancelLifecycleExecutionCommandOutput>;
  cancelLifecycleExecution(
    args: CancelLifecycleExecutionCommandInput,
    cb: (err: any, data?: CancelLifecycleExecutionCommandOutput) => void
  ): void;
  cancelLifecycleExecution(
    args: CancelLifecycleExecutionCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CancelLifecycleExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateComponentCommand}
   */
  createComponent(
    args: CreateComponentCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateComponentCommandOutput>;
  createComponent(
    args: CreateComponentCommandInput,
    cb: (err: any, data?: CreateComponentCommandOutput) => void
  ): void;
  createComponent(
    args: CreateComponentCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContainerRecipeCommand}
   */
  createContainerRecipe(
    args: CreateContainerRecipeCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateContainerRecipeCommandOutput>;
  createContainerRecipe(
    args: CreateContainerRecipeCommandInput,
    cb: (err: any, data?: CreateContainerRecipeCommandOutput) => void
  ): void;
  createContainerRecipe(
    args: CreateContainerRecipeCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateContainerRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDistributionConfigurationCommand}
   */
  createDistributionConfiguration(
    args: CreateDistributionConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateDistributionConfigurationCommandOutput>;
  createDistributionConfiguration(
    args: CreateDistributionConfigurationCommandInput,
    cb: (err: any, data?: CreateDistributionConfigurationCommandOutput) => void
  ): void;
  createDistributionConfiguration(
    args: CreateDistributionConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateDistributionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImageCommand}
   */
  createImage(
    args: CreateImageCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateImageCommandOutput>;
  createImage(
    args: CreateImageCommandInput,
    cb: (err: any, data?: CreateImageCommandOutput) => void
  ): void;
  createImage(
    args: CreateImageCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImagePipelineCommand}
   */
  createImagePipeline(
    args: CreateImagePipelineCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateImagePipelineCommandOutput>;
  createImagePipeline(
    args: CreateImagePipelineCommandInput,
    cb: (err: any, data?: CreateImagePipelineCommandOutput) => void
  ): void;
  createImagePipeline(
    args: CreateImagePipelineCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateImagePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImageRecipeCommand}
   */
  createImageRecipe(
    args: CreateImageRecipeCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateImageRecipeCommandOutput>;
  createImageRecipe(
    args: CreateImageRecipeCommandInput,
    cb: (err: any, data?: CreateImageRecipeCommandOutput) => void
  ): void;
  createImageRecipe(
    args: CreateImageRecipeCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateImageRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInfrastructureConfigurationCommand}
   */
  createInfrastructureConfiguration(
    args: CreateInfrastructureConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateInfrastructureConfigurationCommandOutput>;
  createInfrastructureConfiguration(
    args: CreateInfrastructureConfigurationCommandInput,
    cb: (err: any, data?: CreateInfrastructureConfigurationCommandOutput) => void
  ): void;
  createInfrastructureConfiguration(
    args: CreateInfrastructureConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateInfrastructureConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLifecyclePolicyCommand}
   */
  createLifecyclePolicy(
    args: CreateLifecyclePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateLifecyclePolicyCommandOutput>;
  createLifecyclePolicy(
    args: CreateLifecyclePolicyCommandInput,
    cb: (err: any, data?: CreateLifecyclePolicyCommandOutput) => void
  ): void;
  createLifecyclePolicy(
    args: CreateLifecyclePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateLifecyclePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkflowCommand}
   */
  createWorkflow(
    args: CreateWorkflowCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<CreateWorkflowCommandOutput>;
  createWorkflow(
    args: CreateWorkflowCommandInput,
    cb: (err: any, data?: CreateWorkflowCommandOutput) => void
  ): void;
  createWorkflow(
    args: CreateWorkflowCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: CreateWorkflowCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteComponentCommand}
   */
  deleteComponent(
    args: DeleteComponentCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteComponentCommandOutput>;
  deleteComponent(
    args: DeleteComponentCommandInput,
    cb: (err: any, data?: DeleteComponentCommandOutput) => void
  ): void;
  deleteComponent(
    args: DeleteComponentCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContainerRecipeCommand}
   */
  deleteContainerRecipe(
    args: DeleteContainerRecipeCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteContainerRecipeCommandOutput>;
  deleteContainerRecipe(
    args: DeleteContainerRecipeCommandInput,
    cb: (err: any, data?: DeleteContainerRecipeCommandOutput) => void
  ): void;
  deleteContainerRecipe(
    args: DeleteContainerRecipeCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteContainerRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDistributionConfigurationCommand}
   */
  deleteDistributionConfiguration(
    args: DeleteDistributionConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteDistributionConfigurationCommandOutput>;
  deleteDistributionConfiguration(
    args: DeleteDistributionConfigurationCommandInput,
    cb: (err: any, data?: DeleteDistributionConfigurationCommandOutput) => void
  ): void;
  deleteDistributionConfiguration(
    args: DeleteDistributionConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteDistributionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteImageCommand}
   */
  deleteImage(
    args: DeleteImageCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteImageCommandOutput>;
  deleteImage(
    args: DeleteImageCommandInput,
    cb: (err: any, data?: DeleteImageCommandOutput) => void
  ): void;
  deleteImage(
    args: DeleteImageCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteImageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteImagePipelineCommand}
   */
  deleteImagePipeline(
    args: DeleteImagePipelineCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteImagePipelineCommandOutput>;
  deleteImagePipeline(
    args: DeleteImagePipelineCommandInput,
    cb: (err: any, data?: DeleteImagePipelineCommandOutput) => void
  ): void;
  deleteImagePipeline(
    args: DeleteImagePipelineCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteImagePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteImageRecipeCommand}
   */
  deleteImageRecipe(
    args: DeleteImageRecipeCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteImageRecipeCommandOutput>;
  deleteImageRecipe(
    args: DeleteImageRecipeCommandInput,
    cb: (err: any, data?: DeleteImageRecipeCommandOutput) => void
  ): void;
  deleteImageRecipe(
    args: DeleteImageRecipeCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteImageRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInfrastructureConfigurationCommand}
   */
  deleteInfrastructureConfiguration(
    args: DeleteInfrastructureConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteInfrastructureConfigurationCommandOutput>;
  deleteInfrastructureConfiguration(
    args: DeleteInfrastructureConfigurationCommandInput,
    cb: (err: any, data?: DeleteInfrastructureConfigurationCommandOutput) => void
  ): void;
  deleteInfrastructureConfiguration(
    args: DeleteInfrastructureConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteInfrastructureConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLifecyclePolicyCommand}
   */
  deleteLifecyclePolicy(
    args: DeleteLifecyclePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteLifecyclePolicyCommandOutput>;
  deleteLifecyclePolicy(
    args: DeleteLifecyclePolicyCommandInput,
    cb: (err: any, data?: DeleteLifecyclePolicyCommandOutput) => void
  ): void;
  deleteLifecyclePolicy(
    args: DeleteLifecyclePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteLifecyclePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkflowCommand}
   */
  deleteWorkflow(
    args: DeleteWorkflowCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DeleteWorkflowCommandOutput>;
  deleteWorkflow(
    args: DeleteWorkflowCommandInput,
    cb: (err: any, data?: DeleteWorkflowCommandOutput) => void
  ): void;
  deleteWorkflow(
    args: DeleteWorkflowCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DeleteWorkflowCommandOutput) => void
  ): void;

  /**
   * @see {@link DistributeImageCommand}
   */
  distributeImage(
    args: DistributeImageCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<DistributeImageCommandOutput>;
  distributeImage(
    args: DistributeImageCommandInput,
    cb: (err: any, data?: DistributeImageCommandOutput) => void
  ): void;
  distributeImage(
    args: DistributeImageCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: DistributeImageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComponentCommand}
   */
  getComponent(
    args: GetComponentCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetComponentCommandOutput>;
  getComponent(
    args: GetComponentCommandInput,
    cb: (err: any, data?: GetComponentCommandOutput) => void
  ): void;
  getComponent(
    args: GetComponentCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComponentPolicyCommand}
   */
  getComponentPolicy(
    args: GetComponentPolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetComponentPolicyCommandOutput>;
  getComponentPolicy(
    args: GetComponentPolicyCommandInput,
    cb: (err: any, data?: GetComponentPolicyCommandOutput) => void
  ): void;
  getComponentPolicy(
    args: GetComponentPolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetComponentPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContainerRecipeCommand}
   */
  getContainerRecipe(
    args: GetContainerRecipeCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetContainerRecipeCommandOutput>;
  getContainerRecipe(
    args: GetContainerRecipeCommandInput,
    cb: (err: any, data?: GetContainerRecipeCommandOutput) => void
  ): void;
  getContainerRecipe(
    args: GetContainerRecipeCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetContainerRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContainerRecipePolicyCommand}
   */
  getContainerRecipePolicy(
    args: GetContainerRecipePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetContainerRecipePolicyCommandOutput>;
  getContainerRecipePolicy(
    args: GetContainerRecipePolicyCommandInput,
    cb: (err: any, data?: GetContainerRecipePolicyCommandOutput) => void
  ): void;
  getContainerRecipePolicy(
    args: GetContainerRecipePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetContainerRecipePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDistributionConfigurationCommand}
   */
  getDistributionConfiguration(
    args: GetDistributionConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetDistributionConfigurationCommandOutput>;
  getDistributionConfiguration(
    args: GetDistributionConfigurationCommandInput,
    cb: (err: any, data?: GetDistributionConfigurationCommandOutput) => void
  ): void;
  getDistributionConfiguration(
    args: GetDistributionConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetDistributionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImageCommand}
   */
  getImage(
    args: GetImageCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetImageCommandOutput>;
  getImage(
    args: GetImageCommandInput,
    cb: (err: any, data?: GetImageCommandOutput) => void
  ): void;
  getImage(
    args: GetImageCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetImageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImagePipelineCommand}
   */
  getImagePipeline(
    args: GetImagePipelineCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetImagePipelineCommandOutput>;
  getImagePipeline(
    args: GetImagePipelineCommandInput,
    cb: (err: any, data?: GetImagePipelineCommandOutput) => void
  ): void;
  getImagePipeline(
    args: GetImagePipelineCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetImagePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImagePolicyCommand}
   */
  getImagePolicy(
    args: GetImagePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetImagePolicyCommandOutput>;
  getImagePolicy(
    args: GetImagePolicyCommandInput,
    cb: (err: any, data?: GetImagePolicyCommandOutput) => void
  ): void;
  getImagePolicy(
    args: GetImagePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetImagePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImageRecipeCommand}
   */
  getImageRecipe(
    args: GetImageRecipeCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetImageRecipeCommandOutput>;
  getImageRecipe(
    args: GetImageRecipeCommandInput,
    cb: (err: any, data?: GetImageRecipeCommandOutput) => void
  ): void;
  getImageRecipe(
    args: GetImageRecipeCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetImageRecipeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImageRecipePolicyCommand}
   */
  getImageRecipePolicy(
    args: GetImageRecipePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetImageRecipePolicyCommandOutput>;
  getImageRecipePolicy(
    args: GetImageRecipePolicyCommandInput,
    cb: (err: any, data?: GetImageRecipePolicyCommandOutput) => void
  ): void;
  getImageRecipePolicy(
    args: GetImageRecipePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetImageRecipePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInfrastructureConfigurationCommand}
   */
  getInfrastructureConfiguration(
    args: GetInfrastructureConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetInfrastructureConfigurationCommandOutput>;
  getInfrastructureConfiguration(
    args: GetInfrastructureConfigurationCommandInput,
    cb: (err: any, data?: GetInfrastructureConfigurationCommandOutput) => void
  ): void;
  getInfrastructureConfiguration(
    args: GetInfrastructureConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetInfrastructureConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLifecycleExecutionCommand}
   */
  getLifecycleExecution(
    args: GetLifecycleExecutionCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetLifecycleExecutionCommandOutput>;
  getLifecycleExecution(
    args: GetLifecycleExecutionCommandInput,
    cb: (err: any, data?: GetLifecycleExecutionCommandOutput) => void
  ): void;
  getLifecycleExecution(
    args: GetLifecycleExecutionCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetLifecycleExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLifecyclePolicyCommand}
   */
  getLifecyclePolicy(
    args: GetLifecyclePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetLifecyclePolicyCommandOutput>;
  getLifecyclePolicy(
    args: GetLifecyclePolicyCommandInput,
    cb: (err: any, data?: GetLifecyclePolicyCommandOutput) => void
  ): void;
  getLifecyclePolicy(
    args: GetLifecyclePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetLifecyclePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMarketplaceResourceCommand}
   */
  getMarketplaceResource(
    args: GetMarketplaceResourceCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetMarketplaceResourceCommandOutput>;
  getMarketplaceResource(
    args: GetMarketplaceResourceCommandInput,
    cb: (err: any, data?: GetMarketplaceResourceCommandOutput) => void
  ): void;
  getMarketplaceResource(
    args: GetMarketplaceResourceCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetMarketplaceResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkflowCommand}
   */
  getWorkflow(
    args: GetWorkflowCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetWorkflowCommandOutput>;
  getWorkflow(
    args: GetWorkflowCommandInput,
    cb: (err: any, data?: GetWorkflowCommandOutput) => void
  ): void;
  getWorkflow(
    args: GetWorkflowCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetWorkflowCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkflowExecutionCommand}
   */
  getWorkflowExecution(
    args: GetWorkflowExecutionCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetWorkflowExecutionCommandOutput>;
  getWorkflowExecution(
    args: GetWorkflowExecutionCommandInput,
    cb: (err: any, data?: GetWorkflowExecutionCommandOutput) => void
  ): void;
  getWorkflowExecution(
    args: GetWorkflowExecutionCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetWorkflowExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetWorkflowStepExecutionCommand}
   */
  getWorkflowStepExecution(
    args: GetWorkflowStepExecutionCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<GetWorkflowStepExecutionCommandOutput>;
  getWorkflowStepExecution(
    args: GetWorkflowStepExecutionCommandInput,
    cb: (err: any, data?: GetWorkflowStepExecutionCommandOutput) => void
  ): void;
  getWorkflowStepExecution(
    args: GetWorkflowStepExecutionCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: GetWorkflowStepExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportComponentCommand}
   */
  importComponent(
    args: ImportComponentCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ImportComponentCommandOutput>;
  importComponent(
    args: ImportComponentCommandInput,
    cb: (err: any, data?: ImportComponentCommandOutput) => void
  ): void;
  importComponent(
    args: ImportComponentCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ImportComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportDiskImageCommand}
   */
  importDiskImage(
    args: ImportDiskImageCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ImportDiskImageCommandOutput>;
  importDiskImage(
    args: ImportDiskImageCommandInput,
    cb: (err: any, data?: ImportDiskImageCommandOutput) => void
  ): void;
  importDiskImage(
    args: ImportDiskImageCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ImportDiskImageCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportVmImageCommand}
   */
  importVmImage(
    args: ImportVmImageCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ImportVmImageCommandOutput>;
  importVmImage(
    args: ImportVmImageCommandInput,
    cb: (err: any, data?: ImportVmImageCommandOutput) => void
  ): void;
  importVmImage(
    args: ImportVmImageCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ImportVmImageCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComponentBuildVersionsCommand}
   */
  listComponentBuildVersions(): Promise<ListComponentBuildVersionsCommandOutput>;
  listComponentBuildVersions(
    args: ListComponentBuildVersionsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListComponentBuildVersionsCommandOutput>;
  listComponentBuildVersions(
    args: ListComponentBuildVersionsCommandInput,
    cb: (err: any, data?: ListComponentBuildVersionsCommandOutput) => void
  ): void;
  listComponentBuildVersions(
    args: ListComponentBuildVersionsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListComponentBuildVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComponentsCommand}
   */
  listComponents(): Promise<ListComponentsCommandOutput>;
  listComponents(
    args: ListComponentsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListComponentsCommandOutput>;
  listComponents(
    args: ListComponentsCommandInput,
    cb: (err: any, data?: ListComponentsCommandOutput) => void
  ): void;
  listComponents(
    args: ListComponentsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListComponentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContainerRecipesCommand}
   */
  listContainerRecipes(): Promise<ListContainerRecipesCommandOutput>;
  listContainerRecipes(
    args: ListContainerRecipesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListContainerRecipesCommandOutput>;
  listContainerRecipes(
    args: ListContainerRecipesCommandInput,
    cb: (err: any, data?: ListContainerRecipesCommandOutput) => void
  ): void;
  listContainerRecipes(
    args: ListContainerRecipesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListContainerRecipesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDistributionConfigurationsCommand}
   */
  listDistributionConfigurations(): Promise<ListDistributionConfigurationsCommandOutput>;
  listDistributionConfigurations(
    args: ListDistributionConfigurationsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListDistributionConfigurationsCommandOutput>;
  listDistributionConfigurations(
    args: ListDistributionConfigurationsCommandInput,
    cb: (err: any, data?: ListDistributionConfigurationsCommandOutput) => void
  ): void;
  listDistributionConfigurations(
    args: ListDistributionConfigurationsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListDistributionConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImageBuildVersionsCommand}
   */
  listImageBuildVersions(): Promise<ListImageBuildVersionsCommandOutput>;
  listImageBuildVersions(
    args: ListImageBuildVersionsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImageBuildVersionsCommandOutput>;
  listImageBuildVersions(
    args: ListImageBuildVersionsCommandInput,
    cb: (err: any, data?: ListImageBuildVersionsCommandOutput) => void
  ): void;
  listImageBuildVersions(
    args: ListImageBuildVersionsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImageBuildVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImagePackagesCommand}
   */
  listImagePackages(
    args: ListImagePackagesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImagePackagesCommandOutput>;
  listImagePackages(
    args: ListImagePackagesCommandInput,
    cb: (err: any, data?: ListImagePackagesCommandOutput) => void
  ): void;
  listImagePackages(
    args: ListImagePackagesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImagePackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImagePipelineImagesCommand}
   */
  listImagePipelineImages(
    args: ListImagePipelineImagesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImagePipelineImagesCommandOutput>;
  listImagePipelineImages(
    args: ListImagePipelineImagesCommandInput,
    cb: (err: any, data?: ListImagePipelineImagesCommandOutput) => void
  ): void;
  listImagePipelineImages(
    args: ListImagePipelineImagesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImagePipelineImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImagePipelinesCommand}
   */
  listImagePipelines(): Promise<ListImagePipelinesCommandOutput>;
  listImagePipelines(
    args: ListImagePipelinesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImagePipelinesCommandOutput>;
  listImagePipelines(
    args: ListImagePipelinesCommandInput,
    cb: (err: any, data?: ListImagePipelinesCommandOutput) => void
  ): void;
  listImagePipelines(
    args: ListImagePipelinesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImagePipelinesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImageRecipesCommand}
   */
  listImageRecipes(): Promise<ListImageRecipesCommandOutput>;
  listImageRecipes(
    args: ListImageRecipesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImageRecipesCommandOutput>;
  listImageRecipes(
    args: ListImageRecipesCommandInput,
    cb: (err: any, data?: ListImageRecipesCommandOutput) => void
  ): void;
  listImageRecipes(
    args: ListImageRecipesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImageRecipesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImagesCommand}
   */
  listImages(): Promise<ListImagesCommandOutput>;
  listImages(
    args: ListImagesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImagesCommandOutput>;
  listImages(
    args: ListImagesCommandInput,
    cb: (err: any, data?: ListImagesCommandOutput) => void
  ): void;
  listImages(
    args: ListImagesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImageScanFindingAggregationsCommand}
   */
  listImageScanFindingAggregations(): Promise<ListImageScanFindingAggregationsCommandOutput>;
  listImageScanFindingAggregations(
    args: ListImageScanFindingAggregationsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImageScanFindingAggregationsCommandOutput>;
  listImageScanFindingAggregations(
    args: ListImageScanFindingAggregationsCommandInput,
    cb: (err: any, data?: ListImageScanFindingAggregationsCommandOutput) => void
  ): void;
  listImageScanFindingAggregations(
    args: ListImageScanFindingAggregationsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImageScanFindingAggregationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImageScanFindingsCommand}
   */
  listImageScanFindings(): Promise<ListImageScanFindingsCommandOutput>;
  listImageScanFindings(
    args: ListImageScanFindingsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListImageScanFindingsCommandOutput>;
  listImageScanFindings(
    args: ListImageScanFindingsCommandInput,
    cb: (err: any, data?: ListImageScanFindingsCommandOutput) => void
  ): void;
  listImageScanFindings(
    args: ListImageScanFindingsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListImageScanFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInfrastructureConfigurationsCommand}
   */
  listInfrastructureConfigurations(): Promise<ListInfrastructureConfigurationsCommandOutput>;
  listInfrastructureConfigurations(
    args: ListInfrastructureConfigurationsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListInfrastructureConfigurationsCommandOutput>;
  listInfrastructureConfigurations(
    args: ListInfrastructureConfigurationsCommandInput,
    cb: (err: any, data?: ListInfrastructureConfigurationsCommandOutput) => void
  ): void;
  listInfrastructureConfigurations(
    args: ListInfrastructureConfigurationsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListInfrastructureConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLifecycleExecutionResourcesCommand}
   */
  listLifecycleExecutionResources(
    args: ListLifecycleExecutionResourcesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListLifecycleExecutionResourcesCommandOutput>;
  listLifecycleExecutionResources(
    args: ListLifecycleExecutionResourcesCommandInput,
    cb: (err: any, data?: ListLifecycleExecutionResourcesCommandOutput) => void
  ): void;
  listLifecycleExecutionResources(
    args: ListLifecycleExecutionResourcesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListLifecycleExecutionResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLifecycleExecutionsCommand}
   */
  listLifecycleExecutions(
    args: ListLifecycleExecutionsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListLifecycleExecutionsCommandOutput>;
  listLifecycleExecutions(
    args: ListLifecycleExecutionsCommandInput,
    cb: (err: any, data?: ListLifecycleExecutionsCommandOutput) => void
  ): void;
  listLifecycleExecutions(
    args: ListLifecycleExecutionsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListLifecycleExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLifecyclePoliciesCommand}
   */
  listLifecyclePolicies(): Promise<ListLifecyclePoliciesCommandOutput>;
  listLifecyclePolicies(
    args: ListLifecyclePoliciesCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListLifecyclePoliciesCommandOutput>;
  listLifecyclePolicies(
    args: ListLifecyclePoliciesCommandInput,
    cb: (err: any, data?: ListLifecyclePoliciesCommandOutput) => void
  ): void;
  listLifecyclePolicies(
    args: ListLifecyclePoliciesCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListLifecyclePoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWaitingWorkflowStepsCommand}
   */
  listWaitingWorkflowSteps(): Promise<ListWaitingWorkflowStepsCommandOutput>;
  listWaitingWorkflowSteps(
    args: ListWaitingWorkflowStepsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListWaitingWorkflowStepsCommandOutput>;
  listWaitingWorkflowSteps(
    args: ListWaitingWorkflowStepsCommandInput,
    cb: (err: any, data?: ListWaitingWorkflowStepsCommandOutput) => void
  ): void;
  listWaitingWorkflowSteps(
    args: ListWaitingWorkflowStepsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListWaitingWorkflowStepsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkflowBuildVersionsCommand}
   */
  listWorkflowBuildVersions(): Promise<ListWorkflowBuildVersionsCommandOutput>;
  listWorkflowBuildVersions(
    args: ListWorkflowBuildVersionsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListWorkflowBuildVersionsCommandOutput>;
  listWorkflowBuildVersions(
    args: ListWorkflowBuildVersionsCommandInput,
    cb: (err: any, data?: ListWorkflowBuildVersionsCommandOutput) => void
  ): void;
  listWorkflowBuildVersions(
    args: ListWorkflowBuildVersionsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListWorkflowBuildVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkflowExecutionsCommand}
   */
  listWorkflowExecutions(
    args: ListWorkflowExecutionsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListWorkflowExecutionsCommandOutput>;
  listWorkflowExecutions(
    args: ListWorkflowExecutionsCommandInput,
    cb: (err: any, data?: ListWorkflowExecutionsCommandOutput) => void
  ): void;
  listWorkflowExecutions(
    args: ListWorkflowExecutionsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListWorkflowExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkflowsCommand}
   */
  listWorkflows(): Promise<ListWorkflowsCommandOutput>;
  listWorkflows(
    args: ListWorkflowsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListWorkflowsCommandOutput>;
  listWorkflows(
    args: ListWorkflowsCommandInput,
    cb: (err: any, data?: ListWorkflowsCommandOutput) => void
  ): void;
  listWorkflows(
    args: ListWorkflowsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListWorkflowsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkflowStepExecutionsCommand}
   */
  listWorkflowStepExecutions(
    args: ListWorkflowStepExecutionsCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<ListWorkflowStepExecutionsCommandOutput>;
  listWorkflowStepExecutions(
    args: ListWorkflowStepExecutionsCommandInput,
    cb: (err: any, data?: ListWorkflowStepExecutionsCommandOutput) => void
  ): void;
  listWorkflowStepExecutions(
    args: ListWorkflowStepExecutionsCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: ListWorkflowStepExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutComponentPolicyCommand}
   */
  putComponentPolicy(
    args: PutComponentPolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<PutComponentPolicyCommandOutput>;
  putComponentPolicy(
    args: PutComponentPolicyCommandInput,
    cb: (err: any, data?: PutComponentPolicyCommandOutput) => void
  ): void;
  putComponentPolicy(
    args: PutComponentPolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: PutComponentPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutContainerRecipePolicyCommand}
   */
  putContainerRecipePolicy(
    args: PutContainerRecipePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<PutContainerRecipePolicyCommandOutput>;
  putContainerRecipePolicy(
    args: PutContainerRecipePolicyCommandInput,
    cb: (err: any, data?: PutContainerRecipePolicyCommandOutput) => void
  ): void;
  putContainerRecipePolicy(
    args: PutContainerRecipePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: PutContainerRecipePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutImagePolicyCommand}
   */
  putImagePolicy(
    args: PutImagePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<PutImagePolicyCommandOutput>;
  putImagePolicy(
    args: PutImagePolicyCommandInput,
    cb: (err: any, data?: PutImagePolicyCommandOutput) => void
  ): void;
  putImagePolicy(
    args: PutImagePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: PutImagePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutImageRecipePolicyCommand}
   */
  putImageRecipePolicy(
    args: PutImageRecipePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<PutImageRecipePolicyCommandOutput>;
  putImageRecipePolicy(
    args: PutImageRecipePolicyCommandInput,
    cb: (err: any, data?: PutImageRecipePolicyCommandOutput) => void
  ): void;
  putImageRecipePolicy(
    args: PutImageRecipePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: PutImageRecipePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RetryImageCommand}
   */
  retryImage(
    args: RetryImageCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<RetryImageCommandOutput>;
  retryImage(
    args: RetryImageCommandInput,
    cb: (err: any, data?: RetryImageCommandOutput) => void
  ): void;
  retryImage(
    args: RetryImageCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: RetryImageCommandOutput) => void
  ): void;

  /**
   * @see {@link SendWorkflowStepActionCommand}
   */
  sendWorkflowStepAction(
    args: SendWorkflowStepActionCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<SendWorkflowStepActionCommandOutput>;
  sendWorkflowStepAction(
    args: SendWorkflowStepActionCommandInput,
    cb: (err: any, data?: SendWorkflowStepActionCommandOutput) => void
  ): void;
  sendWorkflowStepAction(
    args: SendWorkflowStepActionCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: SendWorkflowStepActionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartImagePipelineExecutionCommand}
   */
  startImagePipelineExecution(
    args: StartImagePipelineExecutionCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<StartImagePipelineExecutionCommandOutput>;
  startImagePipelineExecution(
    args: StartImagePipelineExecutionCommandInput,
    cb: (err: any, data?: StartImagePipelineExecutionCommandOutput) => void
  ): void;
  startImagePipelineExecution(
    args: StartImagePipelineExecutionCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: StartImagePipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartResourceStateUpdateCommand}
   */
  startResourceStateUpdate(
    args: StartResourceStateUpdateCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<StartResourceStateUpdateCommandOutput>;
  startResourceStateUpdate(
    args: StartResourceStateUpdateCommandInput,
    cb: (err: any, data?: StartResourceStateUpdateCommandOutput) => void
  ): void;
  startResourceStateUpdate(
    args: StartResourceStateUpdateCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: StartResourceStateUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDistributionConfigurationCommand}
   */
  updateDistributionConfiguration(
    args: UpdateDistributionConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<UpdateDistributionConfigurationCommandOutput>;
  updateDistributionConfiguration(
    args: UpdateDistributionConfigurationCommandInput,
    cb: (err: any, data?: UpdateDistributionConfigurationCommandOutput) => void
  ): void;
  updateDistributionConfiguration(
    args: UpdateDistributionConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: UpdateDistributionConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateImagePipelineCommand}
   */
  updateImagePipeline(
    args: UpdateImagePipelineCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<UpdateImagePipelineCommandOutput>;
  updateImagePipeline(
    args: UpdateImagePipelineCommandInput,
    cb: (err: any, data?: UpdateImagePipelineCommandOutput) => void
  ): void;
  updateImagePipeline(
    args: UpdateImagePipelineCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: UpdateImagePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInfrastructureConfigurationCommand}
   */
  updateInfrastructureConfiguration(
    args: UpdateInfrastructureConfigurationCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<UpdateInfrastructureConfigurationCommandOutput>;
  updateInfrastructureConfiguration(
    args: UpdateInfrastructureConfigurationCommandInput,
    cb: (err: any, data?: UpdateInfrastructureConfigurationCommandOutput) => void
  ): void;
  updateInfrastructureConfiguration(
    args: UpdateInfrastructureConfigurationCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: UpdateInfrastructureConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLifecyclePolicyCommand}
   */
  updateLifecyclePolicy(
    args: UpdateLifecyclePolicyCommandInput,
    options?: ImagebuilderRequestOptions
  ): Promise<UpdateLifecyclePolicyCommandOutput>;
  updateLifecyclePolicy(
    args: UpdateLifecyclePolicyCommandInput,
    cb: (err: any, data?: UpdateLifecyclePolicyCommandOutput) => void
  ): void;
  updateLifecyclePolicy(
    args: UpdateLifecyclePolicyCommandInput,
    options: ImagebuilderRequestOptions,
    cb: (err: any, data?: UpdateLifecyclePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComponentBuildVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComponentBuildVersionsCommandOutput}.
   */
  paginateListComponentBuildVersions(
    args?: ListComponentBuildVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComponentBuildVersionsCommandOutput, NonNullable<ListComponentBuildVersionsCommandOutput["componentSummaryList"]>[number]>;

  /**
   * @see {@link ListComponentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComponentsCommandOutput}.
   */
  paginateListComponents(
    args?: ListComponentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComponentsCommandOutput, NonNullable<ListComponentsCommandOutput["componentVersionList"]>[number]>;

  /**
   * @see {@link ListContainerRecipesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContainerRecipesCommandOutput}.
   */
  paginateListContainerRecipes(
    args?: ListContainerRecipesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContainerRecipesCommandOutput, NonNullable<ListContainerRecipesCommandOutput["containerRecipeSummaryList"]>[number]>;

  /**
   * @see {@link ListDistributionConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDistributionConfigurationsCommandOutput}.
   */
  paginateListDistributionConfigurations(
    args?: ListDistributionConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDistributionConfigurationsCommandOutput, NonNullable<ListDistributionConfigurationsCommandOutput["distributionConfigurationSummaryList"]>[number]>;

  /**
   * @see {@link ListImageBuildVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImageBuildVersionsCommandOutput}.
   */
  paginateListImageBuildVersions(
    args?: ListImageBuildVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImageBuildVersionsCommandOutput, NonNullable<ListImageBuildVersionsCommandOutput["imageSummaryList"]>[number]>;

  /**
   * @see {@link ListImagePackagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImagePackagesCommandOutput}.
   */
  paginateListImagePackages(
    args: ListImagePackagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImagePackagesCommandOutput, NonNullable<ListImagePackagesCommandOutput["imagePackageList"]>[number]>;

  /**
   * @see {@link ListImagePipelineImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImagePipelineImagesCommandOutput}.
   */
  paginateListImagePipelineImages(
    args: ListImagePipelineImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImagePipelineImagesCommandOutput, NonNullable<ListImagePipelineImagesCommandOutput["imageSummaryList"]>[number]>;

  /**
   * @see {@link ListImagePipelinesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImagePipelinesCommandOutput}.
   */
  paginateListImagePipelines(
    args?: ListImagePipelinesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImagePipelinesCommandOutput, NonNullable<ListImagePipelinesCommandOutput["imagePipelineList"]>[number]>;

  /**
   * @see {@link ListImageRecipesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImageRecipesCommandOutput}.
   */
  paginateListImageRecipes(
    args?: ListImageRecipesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImageRecipesCommandOutput, NonNullable<ListImageRecipesCommandOutput["imageRecipeSummaryList"]>[number]>;

  /**
   * @see {@link ListImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImagesCommandOutput}.
   */
  paginateListImages(
    args?: ListImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImagesCommandOutput, NonNullable<ListImagesCommandOutput["imageVersionList"]>[number]>;

  /**
   * @see {@link ListImageScanFindingAggregationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImageScanFindingAggregationsCommandOutput}.
   */
  paginateListImageScanFindingAggregations(
    args?: ListImageScanFindingAggregationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImageScanFindingAggregationsCommandOutput, NonNullable<ListImageScanFindingAggregationsCommandOutput["responses"]>[number]>;

  /**
   * @see {@link ListImageScanFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImageScanFindingsCommandOutput}.
   */
  paginateListImageScanFindings(
    args?: ListImageScanFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImageScanFindingsCommandOutput, NonNullable<ListImageScanFindingsCommandOutput["findings"]>[number]>;

  /**
   * @see {@link ListInfrastructureConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInfrastructureConfigurationsCommandOutput}.
   */
  paginateListInfrastructureConfigurations(
    args?: ListInfrastructureConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInfrastructureConfigurationsCommandOutput, NonNullable<ListInfrastructureConfigurationsCommandOutput["infrastructureConfigurationSummaryList"]>[number]>;

  /**
   * @see {@link ListLifecycleExecutionResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLifecycleExecutionResourcesCommandOutput}.
   */
  paginateListLifecycleExecutionResources(
    args: ListLifecycleExecutionResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLifecycleExecutionResourcesCommandOutput, NonNullable<ListLifecycleExecutionResourcesCommandOutput["resources"]>[number]>;

  /**
   * @see {@link ListLifecycleExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLifecycleExecutionsCommandOutput}.
   */
  paginateListLifecycleExecutions(
    args: ListLifecycleExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLifecycleExecutionsCommandOutput, NonNullable<ListLifecycleExecutionsCommandOutput["lifecycleExecutions"]>[number]>;

  /**
   * @see {@link ListLifecyclePoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLifecyclePoliciesCommandOutput}.
   */
  paginateListLifecyclePolicies(
    args?: ListLifecyclePoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLifecyclePoliciesCommandOutput, NonNullable<ListLifecyclePoliciesCommandOutput["lifecyclePolicySummaryList"]>[number]>;

  /**
   * @see {@link ListWaitingWorkflowStepsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWaitingWorkflowStepsCommandOutput}.
   */
  paginateListWaitingWorkflowSteps(
    args?: ListWaitingWorkflowStepsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWaitingWorkflowStepsCommandOutput, NonNullable<ListWaitingWorkflowStepsCommandOutput["steps"]>[number]>;

  /**
   * @see {@link ListWorkflowBuildVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkflowBuildVersionsCommandOutput}.
   */
  paginateListWorkflowBuildVersions(
    args?: ListWorkflowBuildVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkflowBuildVersionsCommandOutput, NonNullable<ListWorkflowBuildVersionsCommandOutput["workflowSummaryList"]>[number]>;

  /**
   * @see {@link ListWorkflowExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkflowExecutionsCommandOutput}.
   */
  paginateListWorkflowExecutions(
    args: ListWorkflowExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkflowExecutionsCommandOutput, NonNullable<ListWorkflowExecutionsCommandOutput["workflowExecutions"]>[number]>;

  /**
   * @see {@link ListWorkflowsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkflowsCommandOutput}.
   */
  paginateListWorkflows(
    args?: ListWorkflowsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkflowsCommandOutput, NonNullable<ListWorkflowsCommandOutput["workflowVersionList"]>[number]>;

  /**
   * @see {@link ListWorkflowStepExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkflowStepExecutionsCommandOutput}.
   */
  paginateListWorkflowStepExecutions(
    args: ListWorkflowStepExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkflowStepExecutionsCommandOutput, NonNullable<ListWorkflowStepExecutionsCommandOutput["steps"]>[number]>;

  /**
   * @see {@link GetImageCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageAvailable(
    args: GetImageCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Imagebuilder>, "client">
  ): Promise<WaiterResult<GetImageCommandOutput>>;
}

/**
 * EC2 Image Builder automates the creation, management, and deployment of customized, secure, and up-to-date server images. You can build
 * Amazon Machine Images (AMIs) and container images that are pre-installed and pre-configured with software and settings to meet specific
 * IT standards.
 *
 * For an introduction to the service concepts that these API operations work with, see [How Image Builder
 * works](https://docs.aws.amazon.com/imagebuilder/latest/userguide/how-image-builder-works.html) in the *EC2 Image Builder User Guide*.
 *
 * @public
 */
export class Imagebuilder extends ImagebuilderClient implements Imagebuilder {}
createAggregatedClient(commands, Imagebuilder, { paginators, waiters });
