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

import {
  type AddAssociationCommandInput,
  type AddAssociationCommandOutput,
  AddAssociationCommand,
} from "./commands/AddAssociationCommand";
import {
  type AddCandidateCommandInput,
  type AddCandidateCommandOutput,
  AddCandidateCommand,
} from "./commands/AddCandidateCommand";
import {
  type AddInferenceGatewayCommandInput,
  type AddInferenceGatewayCommandOutput,
  AddInferenceGatewayCommand,
} from "./commands/AddInferenceGatewayCommand";
import { type AddTagsCommandInput, type AddTagsCommandOutput, AddTagsCommand } from "./commands/AddTagsCommand";
import {
  type AssociateTrialComponentCommandInput,
  type AssociateTrialComponentCommandOutput,
  AssociateTrialComponentCommand,
} from "./commands/AssociateTrialComponentCommand";
import {
  type AttachClusterNodeNetworkInterfaceCommandInput,
  type AttachClusterNodeNetworkInterfaceCommandOutput,
  AttachClusterNodeNetworkInterfaceCommand,
} from "./commands/AttachClusterNodeNetworkInterfaceCommand";
import {
  type AttachClusterNodeVolumeCommandInput,
  type AttachClusterNodeVolumeCommandOutput,
  AttachClusterNodeVolumeCommand,
} from "./commands/AttachClusterNodeVolumeCommand";
import {
  type BatchAddClusterNodesCommandInput,
  type BatchAddClusterNodesCommandOutput,
  BatchAddClusterNodesCommand,
} from "./commands/BatchAddClusterNodesCommand";
import {
  type BatchDeleteClusterNodesCommandInput,
  type BatchDeleteClusterNodesCommandOutput,
  BatchDeleteClusterNodesCommand,
} from "./commands/BatchDeleteClusterNodesCommand";
import {
  type BatchDescribeModelPackageCommandInput,
  type BatchDescribeModelPackageCommandOutput,
  BatchDescribeModelPackageCommand,
} from "./commands/BatchDescribeModelPackageCommand";
import {
  type BatchRebootClusterNodesCommandInput,
  type BatchRebootClusterNodesCommandOutput,
  BatchRebootClusterNodesCommand,
} from "./commands/BatchRebootClusterNodesCommand";
import {
  type BatchReplaceClusterNodesCommandInput,
  type BatchReplaceClusterNodesCommandOutput,
  BatchReplaceClusterNodesCommand,
} from "./commands/BatchReplaceClusterNodesCommand";
import {
  type CreateActionCommandInput,
  type CreateActionCommandOutput,
  CreateActionCommand,
} from "./commands/CreateActionCommand";
import {
  type CreateAIBenchmarkJobCommandInput,
  type CreateAIBenchmarkJobCommandOutput,
  CreateAIBenchmarkJobCommand,
} from "./commands/CreateAIBenchmarkJobCommand";
import {
  type CreateAIRecommendationJobCommandInput,
  type CreateAIRecommendationJobCommandOutput,
  CreateAIRecommendationJobCommand,
} from "./commands/CreateAIRecommendationJobCommand";
import {
  type CreateAIWorkloadConfigCommandInput,
  type CreateAIWorkloadConfigCommandOutput,
  CreateAIWorkloadConfigCommand,
} from "./commands/CreateAIWorkloadConfigCommand";
import {
  type CreateAlgorithmCommandInput,
  type CreateAlgorithmCommandOutput,
  CreateAlgorithmCommand,
} from "./commands/CreateAlgorithmCommand";
import { type CreateAppCommandInput, type CreateAppCommandOutput, CreateAppCommand } from "./commands/CreateAppCommand";
import {
  type CreateAppImageConfigCommandInput,
  type CreateAppImageConfigCommandOutput,
  CreateAppImageConfigCommand,
} from "./commands/CreateAppImageConfigCommand";
import {
  type CreateArtifactCommandInput,
  type CreateArtifactCommandOutput,
  CreateArtifactCommand,
} from "./commands/CreateArtifactCommand";
import {
  type CreateAutoMLJobCommandInput,
  type CreateAutoMLJobCommandOutput,
  CreateAutoMLJobCommand,
} from "./commands/CreateAutoMLJobCommand";
import {
  type CreateAutoMLJobV2CommandInput,
  type CreateAutoMLJobV2CommandOutput,
  CreateAutoMLJobV2Command,
} from "./commands/CreateAutoMLJobV2Command";
import {
  type CreateClusterCommandInput,
  type CreateClusterCommandOutput,
  CreateClusterCommand,
} from "./commands/CreateClusterCommand";
import {
  type CreateClusterExtensionCommandInput,
  type CreateClusterExtensionCommandOutput,
  CreateClusterExtensionCommand,
} from "./commands/CreateClusterExtensionCommand";
import {
  type CreateClusterSchedulerConfigCommandInput,
  type CreateClusterSchedulerConfigCommandOutput,
  CreateClusterSchedulerConfigCommand,
} from "./commands/CreateClusterSchedulerConfigCommand";
import {
  type CreateCodeRepositoryCommandInput,
  type CreateCodeRepositoryCommandOutput,
  CreateCodeRepositoryCommand,
} from "./commands/CreateCodeRepositoryCommand";
import {
  type CreateCompilationJobCommandInput,
  type CreateCompilationJobCommandOutput,
  CreateCompilationJobCommand,
} from "./commands/CreateCompilationJobCommand";
import {
  type CreateComputeQuotaCommandInput,
  type CreateComputeQuotaCommandOutput,
  CreateComputeQuotaCommand,
} from "./commands/CreateComputeQuotaCommand";
import {
  type CreateContextCommandInput,
  type CreateContextCommandOutput,
  CreateContextCommand,
} from "./commands/CreateContextCommand";
import {
  type CreateDataQualityJobDefinitionCommandInput,
  type CreateDataQualityJobDefinitionCommandOutput,
  CreateDataQualityJobDefinitionCommand,
} from "./commands/CreateDataQualityJobDefinitionCommand";
import {
  type CreateDeviceFleetCommandInput,
  type CreateDeviceFleetCommandOutput,
  CreateDeviceFleetCommand,
} from "./commands/CreateDeviceFleetCommand";
import {
  type CreateDomainCommandInput,
  type CreateDomainCommandOutput,
  CreateDomainCommand,
} from "./commands/CreateDomainCommand";
import {
  type CreateEdgeDeploymentPlanCommandInput,
  type CreateEdgeDeploymentPlanCommandOutput,
  CreateEdgeDeploymentPlanCommand,
} from "./commands/CreateEdgeDeploymentPlanCommand";
import {
  type CreateEdgeDeploymentStageCommandInput,
  type CreateEdgeDeploymentStageCommandOutput,
  CreateEdgeDeploymentStageCommand,
} from "./commands/CreateEdgeDeploymentStageCommand";
import {
  type CreateEdgePackagingJobCommandInput,
  type CreateEdgePackagingJobCommandOutput,
  CreateEdgePackagingJobCommand,
} from "./commands/CreateEdgePackagingJobCommand";
import {
  type CreateEndpointCommandInput,
  type CreateEndpointCommandOutput,
  CreateEndpointCommand,
} from "./commands/CreateEndpointCommand";
import {
  type CreateEndpointConfigCommandInput,
  type CreateEndpointConfigCommandOutput,
  CreateEndpointConfigCommand,
} from "./commands/CreateEndpointConfigCommand";
import {
  type CreateExperimentCommandInput,
  type CreateExperimentCommandOutput,
  CreateExperimentCommand,
} from "./commands/CreateExperimentCommand";
import {
  type CreateFeatureGroupCommandInput,
  type CreateFeatureGroupCommandOutput,
  CreateFeatureGroupCommand,
} from "./commands/CreateFeatureGroupCommand";
import {
  type CreateFlowDefinitionCommandInput,
  type CreateFlowDefinitionCommandOutput,
  CreateFlowDefinitionCommand,
} from "./commands/CreateFlowDefinitionCommand";
import {
  type CreateGlobalInferenceGatewayCommandInput,
  type CreateGlobalInferenceGatewayCommandOutput,
  CreateGlobalInferenceGatewayCommand,
} from "./commands/CreateGlobalInferenceGatewayCommand";
import { type CreateHubCommandInput, type CreateHubCommandOutput, CreateHubCommand } from "./commands/CreateHubCommand";
import {
  type CreateHubContentPresignedUrlsCommandInput,
  type CreateHubContentPresignedUrlsCommandOutput,
  CreateHubContentPresignedUrlsCommand,
} from "./commands/CreateHubContentPresignedUrlsCommand";
import {
  type CreateHubContentReferenceCommandInput,
  type CreateHubContentReferenceCommandOutput,
  CreateHubContentReferenceCommand,
} from "./commands/CreateHubContentReferenceCommand";
import {
  type CreateHumanTaskUiCommandInput,
  type CreateHumanTaskUiCommandOutput,
  CreateHumanTaskUiCommand,
} from "./commands/CreateHumanTaskUiCommand";
import {
  type CreateHyperParameterTuningJobCommandInput,
  type CreateHyperParameterTuningJobCommandOutput,
  CreateHyperParameterTuningJobCommand,
} from "./commands/CreateHyperParameterTuningJobCommand";
import {
  type CreateImageCommandInput,
  type CreateImageCommandOutput,
  CreateImageCommand,
} from "./commands/CreateImageCommand";
import {
  type CreateImageVersionCommandInput,
  type CreateImageVersionCommandOutput,
  CreateImageVersionCommand,
} from "./commands/CreateImageVersionCommand";
import {
  type CreateInferenceComponentCommandInput,
  type CreateInferenceComponentCommandOutput,
  CreateInferenceComponentCommand,
} from "./commands/CreateInferenceComponentCommand";
import {
  type CreateInferenceExperimentCommandInput,
  type CreateInferenceExperimentCommandOutput,
  CreateInferenceExperimentCommand,
} from "./commands/CreateInferenceExperimentCommand";
import {
  type CreateInferenceRecommendationsJobCommandInput,
  type CreateInferenceRecommendationsJobCommandOutput,
  CreateInferenceRecommendationsJobCommand,
} from "./commands/CreateInferenceRecommendationsJobCommand";
import {
  type CreateInferenceRouterCommandInput,
  type CreateInferenceRouterCommandOutput,
  CreateInferenceRouterCommand,
} from "./commands/CreateInferenceRouterCommand";
import { type CreateJobCommandInput, type CreateJobCommandOutput, CreateJobCommand } from "./commands/CreateJobCommand";
import {
  type CreateLabelingJobCommandInput,
  type CreateLabelingJobCommandOutput,
  CreateLabelingJobCommand,
} from "./commands/CreateLabelingJobCommand";
import {
  type CreateLeaderboardCommandInput,
  type CreateLeaderboardCommandOutput,
  CreateLeaderboardCommand,
} from "./commands/CreateLeaderboardCommand";
import {
  type CreateMlflowAppCommandInput,
  type CreateMlflowAppCommandOutput,
  CreateMlflowAppCommand,
} from "./commands/CreateMlflowAppCommand";
import {
  type CreateMlflowTrackingServerCommandInput,
  type CreateMlflowTrackingServerCommandOutput,
  CreateMlflowTrackingServerCommand,
} from "./commands/CreateMlflowTrackingServerCommand";
import {
  type CreateModelBiasJobDefinitionCommandInput,
  type CreateModelBiasJobDefinitionCommandOutput,
  CreateModelBiasJobDefinitionCommand,
} from "./commands/CreateModelBiasJobDefinitionCommand";
import {
  type CreateModelCardCommandInput,
  type CreateModelCardCommandOutput,
  CreateModelCardCommand,
} from "./commands/CreateModelCardCommand";
import {
  type CreateModelCardExportJobCommandInput,
  type CreateModelCardExportJobCommandOutput,
  CreateModelCardExportJobCommand,
} from "./commands/CreateModelCardExportJobCommand";
import {
  type CreateModelCommandInput,
  type CreateModelCommandOutput,
  CreateModelCommand,
} from "./commands/CreateModelCommand";
import {
  type CreateModelExplainabilityJobDefinitionCommandInput,
  type CreateModelExplainabilityJobDefinitionCommandOutput,
  CreateModelExplainabilityJobDefinitionCommand,
} from "./commands/CreateModelExplainabilityJobDefinitionCommand";
import {
  type CreateModelMonitorConfigCommandInput,
  type CreateModelMonitorConfigCommandOutput,
  CreateModelMonitorConfigCommand,
} from "./commands/CreateModelMonitorConfigCommand";
import {
  type CreateModelPackageCommandInput,
  type CreateModelPackageCommandOutput,
  CreateModelPackageCommand,
} from "./commands/CreateModelPackageCommand";
import {
  type CreateModelPackageGroupCommandInput,
  type CreateModelPackageGroupCommandOutput,
  CreateModelPackageGroupCommand,
} from "./commands/CreateModelPackageGroupCommand";
import {
  type CreateModelQualityJobDefinitionCommandInput,
  type CreateModelQualityJobDefinitionCommandOutput,
  CreateModelQualityJobDefinitionCommand,
} from "./commands/CreateModelQualityJobDefinitionCommand";
import {
  type CreateMonitoringScheduleCommandInput,
  type CreateMonitoringScheduleCommandOutput,
  CreateMonitoringScheduleCommand,
} from "./commands/CreateMonitoringScheduleCommand";
import {
  type CreateNotebookInstanceCommandInput,
  type CreateNotebookInstanceCommandOutput,
  CreateNotebookInstanceCommand,
} from "./commands/CreateNotebookInstanceCommand";
import {
  type CreateNotebookInstanceLifecycleConfigCommandInput,
  type CreateNotebookInstanceLifecycleConfigCommandOutput,
  CreateNotebookInstanceLifecycleConfigCommand,
} from "./commands/CreateNotebookInstanceLifecycleConfigCommand";
import {
  type CreateOptimizationJobCommandInput,
  type CreateOptimizationJobCommandOutput,
  CreateOptimizationJobCommand,
} from "./commands/CreateOptimizationJobCommand";
import {
  type CreatePartnerAppCommandInput,
  type CreatePartnerAppCommandOutput,
  CreatePartnerAppCommand,
} from "./commands/CreatePartnerAppCommand";
import {
  type CreatePartnerAppPresignedUrlCommandInput,
  type CreatePartnerAppPresignedUrlCommandOutput,
  CreatePartnerAppPresignedUrlCommand,
} from "./commands/CreatePartnerAppPresignedUrlCommand";
import {
  type CreatePipelineCommandInput,
  type CreatePipelineCommandOutput,
  CreatePipelineCommand,
} from "./commands/CreatePipelineCommand";
import {
  type CreatePresignedDomainUrlCommandInput,
  type CreatePresignedDomainUrlCommandOutput,
  CreatePresignedDomainUrlCommand,
} from "./commands/CreatePresignedDomainUrlCommand";
import {
  type CreatePresignedMlflowAppUrlCommandInput,
  type CreatePresignedMlflowAppUrlCommandOutput,
  CreatePresignedMlflowAppUrlCommand,
} from "./commands/CreatePresignedMlflowAppUrlCommand";
import {
  type CreatePresignedMlflowTrackingServerUrlCommandInput,
  type CreatePresignedMlflowTrackingServerUrlCommandOutput,
  CreatePresignedMlflowTrackingServerUrlCommand,
} from "./commands/CreatePresignedMlflowTrackingServerUrlCommand";
import {
  type CreatePresignedNotebookInstanceUrlCommandInput,
  type CreatePresignedNotebookInstanceUrlCommandOutput,
  CreatePresignedNotebookInstanceUrlCommand,
} from "./commands/CreatePresignedNotebookInstanceUrlCommand";
import {
  type CreateProcessingJobCommandInput,
  type CreateProcessingJobCommandOutput,
  CreateProcessingJobCommand,
} from "./commands/CreateProcessingJobCommand";
import {
  type CreateProjectCommandInput,
  type CreateProjectCommandOutput,
  CreateProjectCommand,
} from "./commands/CreateProjectCommand";
import {
  type CreateSpaceCommandInput,
  type CreateSpaceCommandOutput,
  CreateSpaceCommand,
} from "./commands/CreateSpaceCommand";
import {
  type CreateStudioLifecycleConfigCommandInput,
  type CreateStudioLifecycleConfigCommandOutput,
  CreateStudioLifecycleConfigCommand,
} from "./commands/CreateStudioLifecycleConfigCommand";
import {
  type CreateTrainingJobCommandInput,
  type CreateTrainingJobCommandOutput,
  CreateTrainingJobCommand,
} from "./commands/CreateTrainingJobCommand";
import {
  type CreateTrainingPlanCommandInput,
  type CreateTrainingPlanCommandOutput,
  CreateTrainingPlanCommand,
} from "./commands/CreateTrainingPlanCommand";
import {
  type CreateTrainingSessionCommandInput,
  type CreateTrainingSessionCommandOutput,
  CreateTrainingSessionCommand,
} from "./commands/CreateTrainingSessionCommand";
import {
  type CreateTransformJobCommandInput,
  type CreateTransformJobCommandOutput,
  CreateTransformJobCommand,
} from "./commands/CreateTransformJobCommand";
import {
  type CreateTrialCommandInput,
  type CreateTrialCommandOutput,
  CreateTrialCommand,
} from "./commands/CreateTrialCommand";
import {
  type CreateTrialComponentCommandInput,
  type CreateTrialComponentCommandOutput,
  CreateTrialComponentCommand,
} from "./commands/CreateTrialComponentCommand";
import {
  type CreateUserProfileCommandInput,
  type CreateUserProfileCommandOutput,
  CreateUserProfileCommand,
} from "./commands/CreateUserProfileCommand";
import {
  type CreateWorkforceCommandInput,
  type CreateWorkforceCommandOutput,
  CreateWorkforceCommand,
} from "./commands/CreateWorkforceCommand";
import {
  type CreateWorkteamCommandInput,
  type CreateWorkteamCommandOutput,
  CreateWorkteamCommand,
} from "./commands/CreateWorkteamCommand";
import {
  type DeleteActionCommandInput,
  type DeleteActionCommandOutput,
  DeleteActionCommand,
} from "./commands/DeleteActionCommand";
import {
  type DeleteAIBenchmarkJobCommandInput,
  type DeleteAIBenchmarkJobCommandOutput,
  DeleteAIBenchmarkJobCommand,
} from "./commands/DeleteAIBenchmarkJobCommand";
import {
  type DeleteAIRecommendationJobCommandInput,
  type DeleteAIRecommendationJobCommandOutput,
  DeleteAIRecommendationJobCommand,
} from "./commands/DeleteAIRecommendationJobCommand";
import {
  type DeleteAIWorkloadConfigCommandInput,
  type DeleteAIWorkloadConfigCommandOutput,
  DeleteAIWorkloadConfigCommand,
} from "./commands/DeleteAIWorkloadConfigCommand";
import {
  type DeleteAlgorithmCommandInput,
  type DeleteAlgorithmCommandOutput,
  DeleteAlgorithmCommand,
} from "./commands/DeleteAlgorithmCommand";
import { type DeleteAppCommandInput, type DeleteAppCommandOutput, DeleteAppCommand } from "./commands/DeleteAppCommand";
import {
  type DeleteAppImageConfigCommandInput,
  type DeleteAppImageConfigCommandOutput,
  DeleteAppImageConfigCommand,
} from "./commands/DeleteAppImageConfigCommand";
import {
  type DeleteArtifactCommandInput,
  type DeleteArtifactCommandOutput,
  DeleteArtifactCommand,
} from "./commands/DeleteArtifactCommand";
import {
  type DeleteAssociationCommandInput,
  type DeleteAssociationCommandOutput,
  DeleteAssociationCommand,
} from "./commands/DeleteAssociationCommand";
import {
  type DeleteCandidateCommandInput,
  type DeleteCandidateCommandOutput,
  DeleteCandidateCommand,
} from "./commands/DeleteCandidateCommand";
import {
  type DeleteClusterCommandInput,
  type DeleteClusterCommandOutput,
  DeleteClusterCommand,
} from "./commands/DeleteClusterCommand";
import {
  type DeleteClusterExtensionCommandInput,
  type DeleteClusterExtensionCommandOutput,
  DeleteClusterExtensionCommand,
} from "./commands/DeleteClusterExtensionCommand";
import {
  type DeleteClusterSchedulerConfigCommandInput,
  type DeleteClusterSchedulerConfigCommandOutput,
  DeleteClusterSchedulerConfigCommand,
} from "./commands/DeleteClusterSchedulerConfigCommand";
import {
  type DeleteCodeRepositoryCommandInput,
  type DeleteCodeRepositoryCommandOutput,
  DeleteCodeRepositoryCommand,
} from "./commands/DeleteCodeRepositoryCommand";
import {
  type DeleteCompilationJobCommandInput,
  type DeleteCompilationJobCommandOutput,
  DeleteCompilationJobCommand,
} from "./commands/DeleteCompilationJobCommand";
import {
  type DeleteComputeQuotaCommandInput,
  type DeleteComputeQuotaCommandOutput,
  DeleteComputeQuotaCommand,
} from "./commands/DeleteComputeQuotaCommand";
import {
  type DeleteContextCommandInput,
  type DeleteContextCommandOutput,
  DeleteContextCommand,
} from "./commands/DeleteContextCommand";
import {
  type DeleteDataQualityJobDefinitionCommandInput,
  type DeleteDataQualityJobDefinitionCommandOutput,
  DeleteDataQualityJobDefinitionCommand,
} from "./commands/DeleteDataQualityJobDefinitionCommand";
import {
  type DeleteDeviceFleetCommandInput,
  type DeleteDeviceFleetCommandOutput,
  DeleteDeviceFleetCommand,
} from "./commands/DeleteDeviceFleetCommand";
import {
  type DeleteDomainCommandInput,
  type DeleteDomainCommandOutput,
  DeleteDomainCommand,
} from "./commands/DeleteDomainCommand";
import {
  type DeleteEdgeDeploymentPlanCommandInput,
  type DeleteEdgeDeploymentPlanCommandOutput,
  DeleteEdgeDeploymentPlanCommand,
} from "./commands/DeleteEdgeDeploymentPlanCommand";
import {
  type DeleteEdgeDeploymentStageCommandInput,
  type DeleteEdgeDeploymentStageCommandOutput,
  DeleteEdgeDeploymentStageCommand,
} from "./commands/DeleteEdgeDeploymentStageCommand";
import {
  type DeleteEndpointCommandInput,
  type DeleteEndpointCommandOutput,
  DeleteEndpointCommand,
} from "./commands/DeleteEndpointCommand";
import {
  type DeleteEndpointConfigCommandInput,
  type DeleteEndpointConfigCommandOutput,
  DeleteEndpointConfigCommand,
} from "./commands/DeleteEndpointConfigCommand";
import {
  type DeleteEndpointPolicyCommandInput,
  type DeleteEndpointPolicyCommandOutput,
  DeleteEndpointPolicyCommand,
} from "./commands/DeleteEndpointPolicyCommand";
import {
  type DeleteExperimentCommandInput,
  type DeleteExperimentCommandOutput,
  DeleteExperimentCommand,
} from "./commands/DeleteExperimentCommand";
import {
  type DeleteFeatureGroupCommandInput,
  type DeleteFeatureGroupCommandOutput,
  DeleteFeatureGroupCommand,
} from "./commands/DeleteFeatureGroupCommand";
import {
  type DeleteFlowDefinitionCommandInput,
  type DeleteFlowDefinitionCommandOutput,
  DeleteFlowDefinitionCommand,
} from "./commands/DeleteFlowDefinitionCommand";
import {
  type DeleteGlobalInferenceGatewayCommandInput,
  type DeleteGlobalInferenceGatewayCommandOutput,
  DeleteGlobalInferenceGatewayCommand,
} from "./commands/DeleteGlobalInferenceGatewayCommand";
import { type DeleteHubCommandInput, type DeleteHubCommandOutput, DeleteHubCommand } from "./commands/DeleteHubCommand";
import {
  type DeleteHubContentCommandInput,
  type DeleteHubContentCommandOutput,
  DeleteHubContentCommand,
} from "./commands/DeleteHubContentCommand";
import {
  type DeleteHubContentReferenceCommandInput,
  type DeleteHubContentReferenceCommandOutput,
  DeleteHubContentReferenceCommand,
} from "./commands/DeleteHubContentReferenceCommand";
import {
  type DeleteHumanTaskUiCommandInput,
  type DeleteHumanTaskUiCommandOutput,
  DeleteHumanTaskUiCommand,
} from "./commands/DeleteHumanTaskUiCommand";
import {
  type DeleteHyperParameterTuningJobCommandInput,
  type DeleteHyperParameterTuningJobCommandOutput,
  DeleteHyperParameterTuningJobCommand,
} from "./commands/DeleteHyperParameterTuningJobCommand";
import {
  type DeleteImageCommandInput,
  type DeleteImageCommandOutput,
  DeleteImageCommand,
} from "./commands/DeleteImageCommand";
import {
  type DeleteImageVersionCommandInput,
  type DeleteImageVersionCommandOutput,
  DeleteImageVersionCommand,
} from "./commands/DeleteImageVersionCommand";
import {
  type DeleteInferenceComponentCommandInput,
  type DeleteInferenceComponentCommandOutput,
  DeleteInferenceComponentCommand,
} from "./commands/DeleteInferenceComponentCommand";
import {
  type DeleteInferenceExperimentCommandInput,
  type DeleteInferenceExperimentCommandOutput,
  DeleteInferenceExperimentCommand,
} from "./commands/DeleteInferenceExperimentCommand";
import {
  type DeleteInferenceRouterCommandInput,
  type DeleteInferenceRouterCommandOutput,
  DeleteInferenceRouterCommand,
} from "./commands/DeleteInferenceRouterCommand";
import { type DeleteJobCommandInput, type DeleteJobCommandOutput, DeleteJobCommand } from "./commands/DeleteJobCommand";
import {
  type DeleteLeaderboardCommandInput,
  type DeleteLeaderboardCommandOutput,
  DeleteLeaderboardCommand,
} from "./commands/DeleteLeaderboardCommand";
import {
  type DeleteMlflowAppCommandInput,
  type DeleteMlflowAppCommandOutput,
  DeleteMlflowAppCommand,
} from "./commands/DeleteMlflowAppCommand";
import {
  type DeleteMlflowTrackingServerCommandInput,
  type DeleteMlflowTrackingServerCommandOutput,
  DeleteMlflowTrackingServerCommand,
} from "./commands/DeleteMlflowTrackingServerCommand";
import {
  type DeleteModelBiasJobDefinitionCommandInput,
  type DeleteModelBiasJobDefinitionCommandOutput,
  DeleteModelBiasJobDefinitionCommand,
} from "./commands/DeleteModelBiasJobDefinitionCommand";
import {
  type DeleteModelCardCommandInput,
  type DeleteModelCardCommandOutput,
  DeleteModelCardCommand,
} from "./commands/DeleteModelCardCommand";
import {
  type DeleteModelCommandInput,
  type DeleteModelCommandOutput,
  DeleteModelCommand,
} from "./commands/DeleteModelCommand";
import {
  type DeleteModelExplainabilityJobDefinitionCommandInput,
  type DeleteModelExplainabilityJobDefinitionCommandOutput,
  DeleteModelExplainabilityJobDefinitionCommand,
} from "./commands/DeleteModelExplainabilityJobDefinitionCommand";
import {
  type DeleteModelMonitorConfigCommandInput,
  type DeleteModelMonitorConfigCommandOutput,
  DeleteModelMonitorConfigCommand,
} from "./commands/DeleteModelMonitorConfigCommand";
import {
  type DeleteModelPackageCommandInput,
  type DeleteModelPackageCommandOutput,
  DeleteModelPackageCommand,
} from "./commands/DeleteModelPackageCommand";
import {
  type DeleteModelPackageGroupCommandInput,
  type DeleteModelPackageGroupCommandOutput,
  DeleteModelPackageGroupCommand,
} from "./commands/DeleteModelPackageGroupCommand";
import {
  type DeleteModelPackageGroupPolicyCommandInput,
  type DeleteModelPackageGroupPolicyCommandOutput,
  DeleteModelPackageGroupPolicyCommand,
} from "./commands/DeleteModelPackageGroupPolicyCommand";
import {
  type DeleteModelQualityJobDefinitionCommandInput,
  type DeleteModelQualityJobDefinitionCommandOutput,
  DeleteModelQualityJobDefinitionCommand,
} from "./commands/DeleteModelQualityJobDefinitionCommand";
import {
  type DeleteMonitoringScheduleCommandInput,
  type DeleteMonitoringScheduleCommandOutput,
  DeleteMonitoringScheduleCommand,
} from "./commands/DeleteMonitoringScheduleCommand";
import {
  type DeleteNotebookInstanceCommandInput,
  type DeleteNotebookInstanceCommandOutput,
  DeleteNotebookInstanceCommand,
} from "./commands/DeleteNotebookInstanceCommand";
import {
  type DeleteNotebookInstanceLifecycleConfigCommandInput,
  type DeleteNotebookInstanceLifecycleConfigCommandOutput,
  DeleteNotebookInstanceLifecycleConfigCommand,
} from "./commands/DeleteNotebookInstanceLifecycleConfigCommand";
import {
  type DeleteOptimizationJobCommandInput,
  type DeleteOptimizationJobCommandOutput,
  DeleteOptimizationJobCommand,
} from "./commands/DeleteOptimizationJobCommand";
import {
  type DeletePartnerAppCommandInput,
  type DeletePartnerAppCommandOutput,
  DeletePartnerAppCommand,
} from "./commands/DeletePartnerAppCommand";
import {
  type DeletePipelineCommandInput,
  type DeletePipelineCommandOutput,
  DeletePipelineCommand,
} from "./commands/DeletePipelineCommand";
import {
  type DeleteProcessingJobCommandInput,
  type DeleteProcessingJobCommandOutput,
  DeleteProcessingJobCommand,
} from "./commands/DeleteProcessingJobCommand";
import {
  type DeleteProjectCommandInput,
  type DeleteProjectCommandOutput,
  DeleteProjectCommand,
} from "./commands/DeleteProjectCommand";
import {
  type DeleteSpaceCommandInput,
  type DeleteSpaceCommandOutput,
  DeleteSpaceCommand,
} from "./commands/DeleteSpaceCommand";
import {
  type DeleteStudioLifecycleConfigCommandInput,
  type DeleteStudioLifecycleConfigCommandOutput,
  DeleteStudioLifecycleConfigCommand,
} from "./commands/DeleteStudioLifecycleConfigCommand";
import {
  type DeleteTagsCommandInput,
  type DeleteTagsCommandOutput,
  DeleteTagsCommand,
} from "./commands/DeleteTagsCommand";
import {
  type DeleteTrainingJobCommandInput,
  type DeleteTrainingJobCommandOutput,
  DeleteTrainingJobCommand,
} from "./commands/DeleteTrainingJobCommand";
import {
  type DeleteTrainingSessionCommandInput,
  type DeleteTrainingSessionCommandOutput,
  DeleteTrainingSessionCommand,
} from "./commands/DeleteTrainingSessionCommand";
import {
  type DeleteTrialCommandInput,
  type DeleteTrialCommandOutput,
  DeleteTrialCommand,
} from "./commands/DeleteTrialCommand";
import {
  type DeleteTrialComponentCommandInput,
  type DeleteTrialComponentCommandOutput,
  DeleteTrialComponentCommand,
} from "./commands/DeleteTrialComponentCommand";
import {
  type DeleteUserProfileCommandInput,
  type DeleteUserProfileCommandOutput,
  DeleteUserProfileCommand,
} from "./commands/DeleteUserProfileCommand";
import {
  type DeleteWorkforceCommandInput,
  type DeleteWorkforceCommandOutput,
  DeleteWorkforceCommand,
} from "./commands/DeleteWorkforceCommand";
import {
  type DeleteWorkteamCommandInput,
  type DeleteWorkteamCommandOutput,
  DeleteWorkteamCommand,
} from "./commands/DeleteWorkteamCommand";
import {
  type DeregisterDevicesCommandInput,
  type DeregisterDevicesCommandOutput,
  DeregisterDevicesCommand,
} from "./commands/DeregisterDevicesCommand";
import {
  type DescribeActionCommandInput,
  type DescribeActionCommandOutput,
  DescribeActionCommand,
} from "./commands/DescribeActionCommand";
import {
  type DescribeAIBenchmarkJobCommandInput,
  type DescribeAIBenchmarkJobCommandOutput,
  DescribeAIBenchmarkJobCommand,
} from "./commands/DescribeAIBenchmarkJobCommand";
import {
  type DescribeAIRecommendationJobCommandInput,
  type DescribeAIRecommendationJobCommandOutput,
  DescribeAIRecommendationJobCommand,
} from "./commands/DescribeAIRecommendationJobCommand";
import {
  type DescribeAIWorkloadConfigCommandInput,
  type DescribeAIWorkloadConfigCommandOutput,
  DescribeAIWorkloadConfigCommand,
} from "./commands/DescribeAIWorkloadConfigCommand";
import {
  type DescribeAlgorithmCommandInput,
  type DescribeAlgorithmCommandOutput,
  DescribeAlgorithmCommand,
} from "./commands/DescribeAlgorithmCommand";
import {
  type DescribeAppCommandInput,
  type DescribeAppCommandOutput,
  DescribeAppCommand,
} from "./commands/DescribeAppCommand";
import {
  type DescribeAppImageConfigCommandInput,
  type DescribeAppImageConfigCommandOutput,
  DescribeAppImageConfigCommand,
} from "./commands/DescribeAppImageConfigCommand";
import {
  type DescribeArtifactCommandInput,
  type DescribeArtifactCommandOutput,
  DescribeArtifactCommand,
} from "./commands/DescribeArtifactCommand";
import {
  type DescribeAutoMLJobCommandInput,
  type DescribeAutoMLJobCommandOutput,
  DescribeAutoMLJobCommand,
} from "./commands/DescribeAutoMLJobCommand";
import {
  type DescribeAutoMLJobV2CommandInput,
  type DescribeAutoMLJobV2CommandOutput,
  DescribeAutoMLJobV2Command,
} from "./commands/DescribeAutoMLJobV2Command";
import {
  type DescribeCapacityReservationCommandInput,
  type DescribeCapacityReservationCommandOutput,
  DescribeCapacityReservationCommand,
} from "./commands/DescribeCapacityReservationCommand";
import {
  type DescribeClusterCommandInput,
  type DescribeClusterCommandOutput,
  DescribeClusterCommand,
} from "./commands/DescribeClusterCommand";
import {
  type DescribeClusterEventCommandInput,
  type DescribeClusterEventCommandOutput,
  DescribeClusterEventCommand,
} from "./commands/DescribeClusterEventCommand";
import {
  type DescribeClusterExtensionCommandInput,
  type DescribeClusterExtensionCommandOutput,
  DescribeClusterExtensionCommand,
} from "./commands/DescribeClusterExtensionCommand";
import {
  type DescribeClusterNodeCommandInput,
  type DescribeClusterNodeCommandOutput,
  DescribeClusterNodeCommand,
} from "./commands/DescribeClusterNodeCommand";
import {
  type DescribeClusterOperationCommandInput,
  type DescribeClusterOperationCommandOutput,
  DescribeClusterOperationCommand,
} from "./commands/DescribeClusterOperationCommand";
import {
  type DescribeClusterSchedulerConfigCommandInput,
  type DescribeClusterSchedulerConfigCommandOutput,
  DescribeClusterSchedulerConfigCommand,
} from "./commands/DescribeClusterSchedulerConfigCommand";
import {
  type DescribeCodeRepositoryCommandInput,
  type DescribeCodeRepositoryCommandOutput,
  DescribeCodeRepositoryCommand,
} from "./commands/DescribeCodeRepositoryCommand";
import {
  type DescribeCompilationJobCommandInput,
  type DescribeCompilationJobCommandOutput,
  DescribeCompilationJobCommand,
} from "./commands/DescribeCompilationJobCommand";
import {
  type DescribeComputeQuotaCommandInput,
  type DescribeComputeQuotaCommandOutput,
  DescribeComputeQuotaCommand,
} from "./commands/DescribeComputeQuotaCommand";
import {
  type DescribeContextCommandInput,
  type DescribeContextCommandOutput,
  DescribeContextCommand,
} from "./commands/DescribeContextCommand";
import {
  type DescribeDataQualityJobDefinitionCommandInput,
  type DescribeDataQualityJobDefinitionCommandOutput,
  DescribeDataQualityJobDefinitionCommand,
} from "./commands/DescribeDataQualityJobDefinitionCommand";
import {
  type DescribeDeviceCommandInput,
  type DescribeDeviceCommandOutput,
  DescribeDeviceCommand,
} from "./commands/DescribeDeviceCommand";
import {
  type DescribeDeviceFleetCommandInput,
  type DescribeDeviceFleetCommandOutput,
  DescribeDeviceFleetCommand,
} from "./commands/DescribeDeviceFleetCommand";
import {
  type DescribeDomainCommandInput,
  type DescribeDomainCommandOutput,
  DescribeDomainCommand,
} from "./commands/DescribeDomainCommand";
import {
  type DescribeEdgeDeploymentPlanCommandInput,
  type DescribeEdgeDeploymentPlanCommandOutput,
  DescribeEdgeDeploymentPlanCommand,
} from "./commands/DescribeEdgeDeploymentPlanCommand";
import {
  type DescribeEdgePackagingJobCommandInput,
  type DescribeEdgePackagingJobCommandOutput,
  DescribeEdgePackagingJobCommand,
} from "./commands/DescribeEdgePackagingJobCommand";
import {
  type DescribeEndpointCommandInput,
  type DescribeEndpointCommandOutput,
  DescribeEndpointCommand,
} from "./commands/DescribeEndpointCommand";
import {
  type DescribeEndpointConfigCommandInput,
  type DescribeEndpointConfigCommandOutput,
  DescribeEndpointConfigCommand,
} from "./commands/DescribeEndpointConfigCommand";
import {
  type DescribeExperimentCommandInput,
  type DescribeExperimentCommandOutput,
  DescribeExperimentCommand,
} from "./commands/DescribeExperimentCommand";
import {
  type DescribeFeatureGroupCommandInput,
  type DescribeFeatureGroupCommandOutput,
  DescribeFeatureGroupCommand,
} from "./commands/DescribeFeatureGroupCommand";
import {
  type DescribeFeatureMetadataCommandInput,
  type DescribeFeatureMetadataCommandOutput,
  DescribeFeatureMetadataCommand,
} from "./commands/DescribeFeatureMetadataCommand";
import {
  type DescribeFlowDefinitionCommandInput,
  type DescribeFlowDefinitionCommandOutput,
  DescribeFlowDefinitionCommand,
} from "./commands/DescribeFlowDefinitionCommand";
import {
  type DescribeGlobalInferenceGatewayCommandInput,
  type DescribeGlobalInferenceGatewayCommandOutput,
  DescribeGlobalInferenceGatewayCommand,
} from "./commands/DescribeGlobalInferenceGatewayCommand";
import {
  type DescribeHubCommandInput,
  type DescribeHubCommandOutput,
  DescribeHubCommand,
} from "./commands/DescribeHubCommand";
import {
  type DescribeHubContentCommandInput,
  type DescribeHubContentCommandOutput,
  DescribeHubContentCommand,
} from "./commands/DescribeHubContentCommand";
import {
  type DescribeHumanTaskUiCommandInput,
  type DescribeHumanTaskUiCommandOutput,
  DescribeHumanTaskUiCommand,
} from "./commands/DescribeHumanTaskUiCommand";
import {
  type DescribeHyperParameterTuningJobCommandInput,
  type DescribeHyperParameterTuningJobCommandOutput,
  DescribeHyperParameterTuningJobCommand,
} from "./commands/DescribeHyperParameterTuningJobCommand";
import {
  type DescribeImageCommandInput,
  type DescribeImageCommandOutput,
  DescribeImageCommand,
} from "./commands/DescribeImageCommand";
import {
  type DescribeImageVersionCommandInput,
  type DescribeImageVersionCommandOutput,
  DescribeImageVersionCommand,
} from "./commands/DescribeImageVersionCommand";
import {
  type DescribeInferenceComponentCommandInput,
  type DescribeInferenceComponentCommandOutput,
  DescribeInferenceComponentCommand,
} from "./commands/DescribeInferenceComponentCommand";
import {
  type DescribeInferenceExperimentCommandInput,
  type DescribeInferenceExperimentCommandOutput,
  DescribeInferenceExperimentCommand,
} from "./commands/DescribeInferenceExperimentCommand";
import {
  type DescribeInferenceRecommendationsJobCommandInput,
  type DescribeInferenceRecommendationsJobCommandOutput,
  DescribeInferenceRecommendationsJobCommand,
} from "./commands/DescribeInferenceRecommendationsJobCommand";
import {
  type DescribeInferenceRouterCommandInput,
  type DescribeInferenceRouterCommandOutput,
  DescribeInferenceRouterCommand,
} from "./commands/DescribeInferenceRouterCommand";
import {
  type DescribeJobCommandInput,
  type DescribeJobCommandOutput,
  DescribeJobCommand,
} from "./commands/DescribeJobCommand";
import {
  type DescribeJobSchemaVersionCommandInput,
  type DescribeJobSchemaVersionCommandOutput,
  DescribeJobSchemaVersionCommand,
} from "./commands/DescribeJobSchemaVersionCommand";
import {
  type DescribeLabelingJobCommandInput,
  type DescribeLabelingJobCommandOutput,
  DescribeLabelingJobCommand,
} from "./commands/DescribeLabelingJobCommand";
import {
  type DescribeLineageGroupCommandInput,
  type DescribeLineageGroupCommandOutput,
  DescribeLineageGroupCommand,
} from "./commands/DescribeLineageGroupCommand";
import {
  type DescribeMlflowAppCommandInput,
  type DescribeMlflowAppCommandOutput,
  DescribeMlflowAppCommand,
} from "./commands/DescribeMlflowAppCommand";
import {
  type DescribeMlflowTrackingServerCommandInput,
  type DescribeMlflowTrackingServerCommandOutput,
  DescribeMlflowTrackingServerCommand,
} from "./commands/DescribeMlflowTrackingServerCommand";
import {
  type DescribeModelBiasJobDefinitionCommandInput,
  type DescribeModelBiasJobDefinitionCommandOutput,
  DescribeModelBiasJobDefinitionCommand,
} from "./commands/DescribeModelBiasJobDefinitionCommand";
import {
  type DescribeModelCardCommandInput,
  type DescribeModelCardCommandOutput,
  DescribeModelCardCommand,
} from "./commands/DescribeModelCardCommand";
import {
  type DescribeModelCardExportJobCommandInput,
  type DescribeModelCardExportJobCommandOutput,
  DescribeModelCardExportJobCommand,
} from "./commands/DescribeModelCardExportJobCommand";
import {
  type DescribeModelCommandInput,
  type DescribeModelCommandOutput,
  DescribeModelCommand,
} from "./commands/DescribeModelCommand";
import {
  type DescribeModelExplainabilityJobDefinitionCommandInput,
  type DescribeModelExplainabilityJobDefinitionCommandOutput,
  DescribeModelExplainabilityJobDefinitionCommand,
} from "./commands/DescribeModelExplainabilityJobDefinitionCommand";
import {
  type DescribeModelPackageCommandInput,
  type DescribeModelPackageCommandOutput,
  DescribeModelPackageCommand,
} from "./commands/DescribeModelPackageCommand";
import {
  type DescribeModelPackageGroupCommandInput,
  type DescribeModelPackageGroupCommandOutput,
  DescribeModelPackageGroupCommand,
} from "./commands/DescribeModelPackageGroupCommand";
import {
  type DescribeModelQualityJobDefinitionCommandInput,
  type DescribeModelQualityJobDefinitionCommandOutput,
  DescribeModelQualityJobDefinitionCommand,
} from "./commands/DescribeModelQualityJobDefinitionCommand";
import {
  type DescribeMonitoringScheduleCommandInput,
  type DescribeMonitoringScheduleCommandOutput,
  DescribeMonitoringScheduleCommand,
} from "./commands/DescribeMonitoringScheduleCommand";
import {
  type DescribeNotebookInstanceCommandInput,
  type DescribeNotebookInstanceCommandOutput,
  DescribeNotebookInstanceCommand,
} from "./commands/DescribeNotebookInstanceCommand";
import {
  type DescribeNotebookInstanceLifecycleConfigCommandInput,
  type DescribeNotebookInstanceLifecycleConfigCommandOutput,
  DescribeNotebookInstanceLifecycleConfigCommand,
} from "./commands/DescribeNotebookInstanceLifecycleConfigCommand";
import {
  type DescribeOptimizationJobCommandInput,
  type DescribeOptimizationJobCommandOutput,
  DescribeOptimizationJobCommand,
} from "./commands/DescribeOptimizationJobCommand";
import {
  type DescribePartnerAppCommandInput,
  type DescribePartnerAppCommandOutput,
  DescribePartnerAppCommand,
} from "./commands/DescribePartnerAppCommand";
import {
  type DescribePipelineCommandInput,
  type DescribePipelineCommandOutput,
  DescribePipelineCommand,
} from "./commands/DescribePipelineCommand";
import {
  type DescribePipelineDefinitionForExecutionCommandInput,
  type DescribePipelineDefinitionForExecutionCommandOutput,
  DescribePipelineDefinitionForExecutionCommand,
} from "./commands/DescribePipelineDefinitionForExecutionCommand";
import {
  type DescribePipelineExecutionCommandInput,
  type DescribePipelineExecutionCommandOutput,
  DescribePipelineExecutionCommand,
} from "./commands/DescribePipelineExecutionCommand";
import {
  type DescribeProcessingJobCommandInput,
  type DescribeProcessingJobCommandOutput,
  DescribeProcessingJobCommand,
} from "./commands/DescribeProcessingJobCommand";
import {
  type DescribeProjectCommandInput,
  type DescribeProjectCommandOutput,
  DescribeProjectCommand,
} from "./commands/DescribeProjectCommand";
import {
  type DescribeReservedCapacityCommandInput,
  type DescribeReservedCapacityCommandOutput,
  DescribeReservedCapacityCommand,
} from "./commands/DescribeReservedCapacityCommand";
import {
  type DescribeResourceAssociationsCommandInput,
  type DescribeResourceAssociationsCommandOutput,
  DescribeResourceAssociationsCommand,
} from "./commands/DescribeResourceAssociationsCommand";
import {
  type DescribeSpaceCommandInput,
  type DescribeSpaceCommandOutput,
  DescribeSpaceCommand,
} from "./commands/DescribeSpaceCommand";
import {
  type DescribeStudioLifecycleConfigCommandInput,
  type DescribeStudioLifecycleConfigCommandOutput,
  DescribeStudioLifecycleConfigCommand,
} from "./commands/DescribeStudioLifecycleConfigCommand";
import {
  type DescribeSubscribedWorkteamCommandInput,
  type DescribeSubscribedWorkteamCommandOutput,
  DescribeSubscribedWorkteamCommand,
} from "./commands/DescribeSubscribedWorkteamCommand";
import {
  type DescribeTrainingJobCommandInput,
  type DescribeTrainingJobCommandOutput,
  DescribeTrainingJobCommand,
} from "./commands/DescribeTrainingJobCommand";
import {
  type DescribeTrainingPlanCommandInput,
  type DescribeTrainingPlanCommandOutput,
  DescribeTrainingPlanCommand,
} from "./commands/DescribeTrainingPlanCommand";
import {
  type DescribeTrainingPlanExtensionHistoryCommandInput,
  type DescribeTrainingPlanExtensionHistoryCommandOutput,
  DescribeTrainingPlanExtensionHistoryCommand,
} from "./commands/DescribeTrainingPlanExtensionHistoryCommand";
import {
  type DescribeTrainingSessionCommandInput,
  type DescribeTrainingSessionCommandOutput,
  DescribeTrainingSessionCommand,
} from "./commands/DescribeTrainingSessionCommand";
import {
  type DescribeTransformJobCommandInput,
  type DescribeTransformJobCommandOutput,
  DescribeTransformJobCommand,
} from "./commands/DescribeTransformJobCommand";
import {
  type DescribeTrialCommandInput,
  type DescribeTrialCommandOutput,
  DescribeTrialCommand,
} from "./commands/DescribeTrialCommand";
import {
  type DescribeTrialComponentCommandInput,
  type DescribeTrialComponentCommandOutput,
  DescribeTrialComponentCommand,
} from "./commands/DescribeTrialComponentCommand";
import {
  type DescribeUserProfileCommandInput,
  type DescribeUserProfileCommandOutput,
  DescribeUserProfileCommand,
} from "./commands/DescribeUserProfileCommand";
import {
  type DescribeWorkforceCommandInput,
  type DescribeWorkforceCommandOutput,
  DescribeWorkforceCommand,
} from "./commands/DescribeWorkforceCommand";
import {
  type DescribeWorkteamCommandInput,
  type DescribeWorkteamCommandOutput,
  DescribeWorkteamCommand,
} from "./commands/DescribeWorkteamCommand";
import {
  type DetachClusterNodeVolumeCommandInput,
  type DetachClusterNodeVolumeCommandOutput,
  DetachClusterNodeVolumeCommand,
} from "./commands/DetachClusterNodeVolumeCommand";
import {
  type DisableSagemakerServicecatalogPortfolioCommandInput,
  type DisableSagemakerServicecatalogPortfolioCommandOutput,
  DisableSagemakerServicecatalogPortfolioCommand,
} from "./commands/DisableSagemakerServicecatalogPortfolioCommand";
import {
  type DisassociateTrialComponentCommandInput,
  type DisassociateTrialComponentCommandOutput,
  DisassociateTrialComponentCommand,
} from "./commands/DisassociateTrialComponentCommand";
import {
  type EnableSagemakerServicecatalogPortfolioCommandInput,
  type EnableSagemakerServicecatalogPortfolioCommandOutput,
  EnableSagemakerServicecatalogPortfolioCommand,
} from "./commands/EnableSagemakerServicecatalogPortfolioCommand";
import {
  type ExtendTrainingPlanCommandInput,
  type ExtendTrainingPlanCommandOutput,
  ExtendTrainingPlanCommand,
} from "./commands/ExtendTrainingPlanCommand";
import {
  type GetCandidateCommandInput,
  type GetCandidateCommandOutput,
  GetCandidateCommand,
} from "./commands/GetCandidateCommand";
import {
  type GetCapacityReservationUsageCommandInput,
  type GetCapacityReservationUsageCommandOutput,
  GetCapacityReservationUsageCommand,
} from "./commands/GetCapacityReservationUsageCommand";
import {
  type GetDeviceFleetReportCommandInput,
  type GetDeviceFleetReportCommandOutput,
  GetDeviceFleetReportCommand,
} from "./commands/GetDeviceFleetReportCommand";
import {
  type GetEndpointPolicyCommandInput,
  type GetEndpointPolicyCommandOutput,
  GetEndpointPolicyCommand,
} from "./commands/GetEndpointPolicyCommand";
import {
  type GetLeaderboardCommandInput,
  type GetLeaderboardCommandOutput,
  GetLeaderboardCommand,
} from "./commands/GetLeaderboardCommand";
import {
  type GetLineageGroupPolicyCommandInput,
  type GetLineageGroupPolicyCommandOutput,
  GetLineageGroupPolicyCommand,
} from "./commands/GetLineageGroupPolicyCommand";
import {
  type GetModelMonitorConfigCommandInput,
  type GetModelMonitorConfigCommandOutput,
  GetModelMonitorConfigCommand,
} from "./commands/GetModelMonitorConfigCommand";
import {
  type GetModelMonitorExecutionCommandInput,
  type GetModelMonitorExecutionCommandOutput,
  GetModelMonitorExecutionCommand,
} from "./commands/GetModelMonitorExecutionCommand";
import {
  type GetModelPackageGroupPolicyCommandInput,
  type GetModelPackageGroupPolicyCommandOutput,
  GetModelPackageGroupPolicyCommand,
} from "./commands/GetModelPackageGroupPolicyCommand";
import {
  type GetSagemakerServicecatalogPortfolioStatusCommandInput,
  type GetSagemakerServicecatalogPortfolioStatusCommandOutput,
  GetSagemakerServicecatalogPortfolioStatusCommand,
} from "./commands/GetSagemakerServicecatalogPortfolioStatusCommand";
import {
  type GetScalingConfigurationRecommendationCommandInput,
  type GetScalingConfigurationRecommendationCommandOutput,
  GetScalingConfigurationRecommendationCommand,
} from "./commands/GetScalingConfigurationRecommendationCommand";
import {
  type GetSearchSuggestionsCommandInput,
  type GetSearchSuggestionsCommandOutput,
  GetSearchSuggestionsCommand,
} from "./commands/GetSearchSuggestionsCommand";
import {
  type ImportHubContentCommandInput,
  type ImportHubContentCommandOutput,
  ImportHubContentCommand,
} from "./commands/ImportHubContentCommand";
import {
  type ListActionsCommandInput,
  type ListActionsCommandOutput,
  ListActionsCommand,
} from "./commands/ListActionsCommand";
import {
  type ListAIBenchmarkJobsCommandInput,
  type ListAIBenchmarkJobsCommandOutput,
  ListAIBenchmarkJobsCommand,
} from "./commands/ListAIBenchmarkJobsCommand";
import {
  type ListAIRecommendationJobsCommandInput,
  type ListAIRecommendationJobsCommandOutput,
  ListAIRecommendationJobsCommand,
} from "./commands/ListAIRecommendationJobsCommand";
import {
  type ListAIWorkloadConfigsCommandInput,
  type ListAIWorkloadConfigsCommandOutput,
  ListAIWorkloadConfigsCommand,
} from "./commands/ListAIWorkloadConfigsCommand";
import {
  type ListAlgorithmsCommandInput,
  type ListAlgorithmsCommandOutput,
  ListAlgorithmsCommand,
} from "./commands/ListAlgorithmsCommand";
import {
  type ListAliasesCommandInput,
  type ListAliasesCommandOutput,
  ListAliasesCommand,
} from "./commands/ListAliasesCommand";
import {
  type ListAppImageConfigsCommandInput,
  type ListAppImageConfigsCommandOutput,
  ListAppImageConfigsCommand,
} from "./commands/ListAppImageConfigsCommand";
import { type ListAppsCommandInput, type ListAppsCommandOutput, ListAppsCommand } from "./commands/ListAppsCommand";
import {
  type ListArtifactsCommandInput,
  type ListArtifactsCommandOutput,
  ListArtifactsCommand,
} from "./commands/ListArtifactsCommand";
import {
  type ListAssociationsCommandInput,
  type ListAssociationsCommandOutput,
  ListAssociationsCommand,
} from "./commands/ListAssociationsCommand";
import {
  type ListAutoMLJobsCommandInput,
  type ListAutoMLJobsCommandOutput,
  ListAutoMLJobsCommand,
} from "./commands/ListAutoMLJobsCommand";
import {
  type ListCandidatesCommandInput,
  type ListCandidatesCommandOutput,
  ListCandidatesCommand,
} from "./commands/ListCandidatesCommand";
import {
  type ListCandidatesForAutoMLJobCommandInput,
  type ListCandidatesForAutoMLJobCommandOutput,
  ListCandidatesForAutoMLJobCommand,
} from "./commands/ListCandidatesForAutoMLJobCommand";
import {
  type ListCapacityReservationsCommandInput,
  type ListCapacityReservationsCommandOutput,
  ListCapacityReservationsCommand,
} from "./commands/ListCapacityReservationsCommand";
import {
  type ListClusterEventsCommandInput,
  type ListClusterEventsCommandOutput,
  ListClusterEventsCommand,
} from "./commands/ListClusterEventsCommand";
import {
  type ListClusterExtensionsCommandInput,
  type ListClusterExtensionsCommandOutput,
  ListClusterExtensionsCommand,
} from "./commands/ListClusterExtensionsCommand";
import {
  type ListClusterExtensionVersionsCommandInput,
  type ListClusterExtensionVersionsCommandOutput,
  ListClusterExtensionVersionsCommand,
} from "./commands/ListClusterExtensionVersionsCommand";
import {
  type ListClusterNodesCommandInput,
  type ListClusterNodesCommandOutput,
  ListClusterNodesCommand,
} from "./commands/ListClusterNodesCommand";
import {
  type ListClusterOperationsCommandInput,
  type ListClusterOperationsCommandOutput,
  ListClusterOperationsCommand,
} from "./commands/ListClusterOperationsCommand";
import {
  type ListClusterSchedulerConfigsCommandInput,
  type ListClusterSchedulerConfigsCommandOutput,
  ListClusterSchedulerConfigsCommand,
} from "./commands/ListClusterSchedulerConfigsCommand";
import {
  type ListClustersCommandInput,
  type ListClustersCommandOutput,
  ListClustersCommand,
} from "./commands/ListClustersCommand";
import {
  type ListCodeRepositoriesCommandInput,
  type ListCodeRepositoriesCommandOutput,
  ListCodeRepositoriesCommand,
} from "./commands/ListCodeRepositoriesCommand";
import {
  type ListCompilationJobsCommandInput,
  type ListCompilationJobsCommandOutput,
  ListCompilationJobsCommand,
} from "./commands/ListCompilationJobsCommand";
import {
  type ListComputeQuotasCommandInput,
  type ListComputeQuotasCommandOutput,
  ListComputeQuotasCommand,
} from "./commands/ListComputeQuotasCommand";
import {
  type ListContextsCommandInput,
  type ListContextsCommandOutput,
  ListContextsCommand,
} from "./commands/ListContextsCommand";
import {
  type ListDataQualityJobDefinitionsCommandInput,
  type ListDataQualityJobDefinitionsCommandOutput,
  ListDataQualityJobDefinitionsCommand,
} from "./commands/ListDataQualityJobDefinitionsCommand";
import {
  type ListDeviceFleetsCommandInput,
  type ListDeviceFleetsCommandOutput,
  ListDeviceFleetsCommand,
} from "./commands/ListDeviceFleetsCommand";
import {
  type ListDevicesCommandInput,
  type ListDevicesCommandOutput,
  ListDevicesCommand,
} from "./commands/ListDevicesCommand";
import {
  type ListDomainsCommandInput,
  type ListDomainsCommandOutput,
  ListDomainsCommand,
} from "./commands/ListDomainsCommand";
import {
  type ListEdgeDeploymentPlansCommandInput,
  type ListEdgeDeploymentPlansCommandOutput,
  ListEdgeDeploymentPlansCommand,
} from "./commands/ListEdgeDeploymentPlansCommand";
import {
  type ListEdgePackagingJobsCommandInput,
  type ListEdgePackagingJobsCommandOutput,
  ListEdgePackagingJobsCommand,
} from "./commands/ListEdgePackagingJobsCommand";
import {
  type ListEndpointConfigsCommandInput,
  type ListEndpointConfigsCommandOutput,
  ListEndpointConfigsCommand,
} from "./commands/ListEndpointConfigsCommand";
import {
  type ListEndpointsCommandInput,
  type ListEndpointsCommandOutput,
  ListEndpointsCommand,
} from "./commands/ListEndpointsCommand";
import {
  type ListExperimentsCommandInput,
  type ListExperimentsCommandOutput,
  ListExperimentsCommand,
} from "./commands/ListExperimentsCommand";
import {
  type ListFeatureGroupsCommandInput,
  type ListFeatureGroupsCommandOutput,
  ListFeatureGroupsCommand,
} from "./commands/ListFeatureGroupsCommand";
import {
  type ListFlowDefinitionsCommandInput,
  type ListFlowDefinitionsCommandOutput,
  ListFlowDefinitionsCommand,
} from "./commands/ListFlowDefinitionsCommand";
import {
  type ListGlobalInferenceGatewaysCommandInput,
  type ListGlobalInferenceGatewaysCommandOutput,
  ListGlobalInferenceGatewaysCommand,
} from "./commands/ListGlobalInferenceGatewaysCommand";
import {
  type ListHubContentsCommandInput,
  type ListHubContentsCommandOutput,
  ListHubContentsCommand,
} from "./commands/ListHubContentsCommand";
import {
  type ListHubContentVersionsCommandInput,
  type ListHubContentVersionsCommandOutput,
  ListHubContentVersionsCommand,
} from "./commands/ListHubContentVersionsCommand";
import { type ListHubsCommandInput, type ListHubsCommandOutput, ListHubsCommand } from "./commands/ListHubsCommand";
import {
  type ListHumanTaskUisCommandInput,
  type ListHumanTaskUisCommandOutput,
  ListHumanTaskUisCommand,
} from "./commands/ListHumanTaskUisCommand";
import {
  type ListHyperParameterTuningJobsCommandInput,
  type ListHyperParameterTuningJobsCommandOutput,
  ListHyperParameterTuningJobsCommand,
} from "./commands/ListHyperParameterTuningJobsCommand";
import {
  type ListImagesCommandInput,
  type ListImagesCommandOutput,
  ListImagesCommand,
} from "./commands/ListImagesCommand";
import {
  type ListImageVersionsCommandInput,
  type ListImageVersionsCommandOutput,
  ListImageVersionsCommand,
} from "./commands/ListImageVersionsCommand";
import {
  type ListInferenceComponentsCommandInput,
  type ListInferenceComponentsCommandOutput,
  ListInferenceComponentsCommand,
} from "./commands/ListInferenceComponentsCommand";
import {
  type ListInferenceExperimentsCommandInput,
  type ListInferenceExperimentsCommandOutput,
  ListInferenceExperimentsCommand,
} from "./commands/ListInferenceExperimentsCommand";
import {
  type ListInferenceGatewaysCommandInput,
  type ListInferenceGatewaysCommandOutput,
  ListInferenceGatewaysCommand,
} from "./commands/ListInferenceGatewaysCommand";
import {
  type ListInferenceRecommendationsJobsCommandInput,
  type ListInferenceRecommendationsJobsCommandOutput,
  ListInferenceRecommendationsJobsCommand,
} from "./commands/ListInferenceRecommendationsJobsCommand";
import {
  type ListInferenceRecommendationsJobStepsCommandInput,
  type ListInferenceRecommendationsJobStepsCommandOutput,
  ListInferenceRecommendationsJobStepsCommand,
} from "./commands/ListInferenceRecommendationsJobStepsCommand";
import {
  type ListInferenceRoutersCommandInput,
  type ListInferenceRoutersCommandOutput,
  ListInferenceRoutersCommand,
} from "./commands/ListInferenceRoutersCommand";
import {
  type ListJobSchemaVersionsCommandInput,
  type ListJobSchemaVersionsCommandOutput,
  ListJobSchemaVersionsCommand,
} from "./commands/ListJobSchemaVersionsCommand";
import { type ListJobsCommandInput, type ListJobsCommandOutput, ListJobsCommand } from "./commands/ListJobsCommand";
import {
  type ListLabelingJobsCommandInput,
  type ListLabelingJobsCommandOutput,
  ListLabelingJobsCommand,
} from "./commands/ListLabelingJobsCommand";
import {
  type ListLabelingJobsForWorkteamCommandInput,
  type ListLabelingJobsForWorkteamCommandOutput,
  ListLabelingJobsForWorkteamCommand,
} from "./commands/ListLabelingJobsForWorkteamCommand";
import {
  type ListLeaderboardsCommandInput,
  type ListLeaderboardsCommandOutput,
  ListLeaderboardsCommand,
} from "./commands/ListLeaderboardsCommand";
import {
  type ListLineageGroupsCommandInput,
  type ListLineageGroupsCommandOutput,
  ListLineageGroupsCommand,
} from "./commands/ListLineageGroupsCommand";
import {
  type ListMlflowAppsCommandInput,
  type ListMlflowAppsCommandOutput,
  ListMlflowAppsCommand,
} from "./commands/ListMlflowAppsCommand";
import {
  type ListMlflowTrackingServersCommandInput,
  type ListMlflowTrackingServersCommandOutput,
  ListMlflowTrackingServersCommand,
} from "./commands/ListMlflowTrackingServersCommand";
import {
  type ListModelBiasJobDefinitionsCommandInput,
  type ListModelBiasJobDefinitionsCommandOutput,
  ListModelBiasJobDefinitionsCommand,
} from "./commands/ListModelBiasJobDefinitionsCommand";
import {
  type ListModelCardExportJobsCommandInput,
  type ListModelCardExportJobsCommandOutput,
  ListModelCardExportJobsCommand,
} from "./commands/ListModelCardExportJobsCommand";
import {
  type ListModelCardsCommandInput,
  type ListModelCardsCommandOutput,
  ListModelCardsCommand,
} from "./commands/ListModelCardsCommand";
import {
  type ListModelCardVersionsCommandInput,
  type ListModelCardVersionsCommandOutput,
  ListModelCardVersionsCommand,
} from "./commands/ListModelCardVersionsCommand";
import {
  type ListModelExplainabilityJobDefinitionsCommandInput,
  type ListModelExplainabilityJobDefinitionsCommandOutput,
  ListModelExplainabilityJobDefinitionsCommand,
} from "./commands/ListModelExplainabilityJobDefinitionsCommand";
import {
  type ListModelMetadataCommandInput,
  type ListModelMetadataCommandOutput,
  ListModelMetadataCommand,
} from "./commands/ListModelMetadataCommand";
import {
  type ListModelMonitorConfigsCommandInput,
  type ListModelMonitorConfigsCommandOutput,
  ListModelMonitorConfigsCommand,
} from "./commands/ListModelMonitorConfigsCommand";
import {
  type ListModelMonitorExecutionsCommandInput,
  type ListModelMonitorExecutionsCommandOutput,
  ListModelMonitorExecutionsCommand,
} from "./commands/ListModelMonitorExecutionsCommand";
import {
  type ListModelPackageGroupsCommandInput,
  type ListModelPackageGroupsCommandOutput,
  ListModelPackageGroupsCommand,
} from "./commands/ListModelPackageGroupsCommand";
import {
  type ListModelPackagesCommandInput,
  type ListModelPackagesCommandOutput,
  ListModelPackagesCommand,
} from "./commands/ListModelPackagesCommand";
import {
  type ListModelQualityJobDefinitionsCommandInput,
  type ListModelQualityJobDefinitionsCommandOutput,
  ListModelQualityJobDefinitionsCommand,
} from "./commands/ListModelQualityJobDefinitionsCommand";
import {
  type ListModelsCommandInput,
  type ListModelsCommandOutput,
  ListModelsCommand,
} from "./commands/ListModelsCommand";
import {
  type ListMonitoringAlertHistoryCommandInput,
  type ListMonitoringAlertHistoryCommandOutput,
  ListMonitoringAlertHistoryCommand,
} from "./commands/ListMonitoringAlertHistoryCommand";
import {
  type ListMonitoringAlertsCommandInput,
  type ListMonitoringAlertsCommandOutput,
  ListMonitoringAlertsCommand,
} from "./commands/ListMonitoringAlertsCommand";
import {
  type ListMonitoringExecutionsCommandInput,
  type ListMonitoringExecutionsCommandOutput,
  ListMonitoringExecutionsCommand,
} from "./commands/ListMonitoringExecutionsCommand";
import {
  type ListMonitoringSchedulesCommandInput,
  type ListMonitoringSchedulesCommandOutput,
  ListMonitoringSchedulesCommand,
} from "./commands/ListMonitoringSchedulesCommand";
import {
  type ListNotebookInstanceLifecycleConfigsCommandInput,
  type ListNotebookInstanceLifecycleConfigsCommandOutput,
  ListNotebookInstanceLifecycleConfigsCommand,
} from "./commands/ListNotebookInstanceLifecycleConfigsCommand";
import {
  type ListNotebookInstancesCommandInput,
  type ListNotebookInstancesCommandOutput,
  ListNotebookInstancesCommand,
} from "./commands/ListNotebookInstancesCommand";
import {
  type ListOptimizationJobsCommandInput,
  type ListOptimizationJobsCommandOutput,
  ListOptimizationJobsCommand,
} from "./commands/ListOptimizationJobsCommand";
import {
  type ListPartnerAppsCommandInput,
  type ListPartnerAppsCommandOutput,
  ListPartnerAppsCommand,
} from "./commands/ListPartnerAppsCommand";
import {
  type ListPipelineExecutionsCommandInput,
  type ListPipelineExecutionsCommandOutput,
  ListPipelineExecutionsCommand,
} from "./commands/ListPipelineExecutionsCommand";
import {
  type ListPipelineExecutionStepsCommandInput,
  type ListPipelineExecutionStepsCommandOutput,
  ListPipelineExecutionStepsCommand,
} from "./commands/ListPipelineExecutionStepsCommand";
import {
  type ListPipelineParametersForExecutionCommandInput,
  type ListPipelineParametersForExecutionCommandOutput,
  ListPipelineParametersForExecutionCommand,
} from "./commands/ListPipelineParametersForExecutionCommand";
import {
  type ListPipelinesCommandInput,
  type ListPipelinesCommandOutput,
  ListPipelinesCommand,
} from "./commands/ListPipelinesCommand";
import {
  type ListPipelineVersionsCommandInput,
  type ListPipelineVersionsCommandOutput,
  ListPipelineVersionsCommand,
} from "./commands/ListPipelineVersionsCommand";
import {
  type ListProcessingJobsCommandInput,
  type ListProcessingJobsCommandOutput,
  ListProcessingJobsCommand,
} from "./commands/ListProcessingJobsCommand";
import {
  type ListProjectsCommandInput,
  type ListProjectsCommandOutput,
  ListProjectsCommand,
} from "./commands/ListProjectsCommand";
import {
  type ListResourceCatalogsCommandInput,
  type ListResourceCatalogsCommandOutput,
  ListResourceCatalogsCommand,
} from "./commands/ListResourceCatalogsCommand";
import {
  type ListSpacesCommandInput,
  type ListSpacesCommandOutput,
  ListSpacesCommand,
} from "./commands/ListSpacesCommand";
import {
  type ListStageDevicesCommandInput,
  type ListStageDevicesCommandOutput,
  ListStageDevicesCommand,
} from "./commands/ListStageDevicesCommand";
import {
  type ListStudioLifecycleConfigsCommandInput,
  type ListStudioLifecycleConfigsCommandOutput,
  ListStudioLifecycleConfigsCommand,
} from "./commands/ListStudioLifecycleConfigsCommand";
import {
  type ListSubscribedWorkteamsCommandInput,
  type ListSubscribedWorkteamsCommandOutput,
  ListSubscribedWorkteamsCommand,
} from "./commands/ListSubscribedWorkteamsCommand";
import { type ListTagsCommandInput, type ListTagsCommandOutput, ListTagsCommand } from "./commands/ListTagsCommand";
import {
  type ListTrainingJobsCommandInput,
  type ListTrainingJobsCommandOutput,
  ListTrainingJobsCommand,
} from "./commands/ListTrainingJobsCommand";
import {
  type ListTrainingJobsForHyperParameterTuningJobCommandInput,
  type ListTrainingJobsForHyperParameterTuningJobCommandOutput,
  ListTrainingJobsForHyperParameterTuningJobCommand,
} from "./commands/ListTrainingJobsForHyperParameterTuningJobCommand";
import {
  type ListTrainingPlansCommandInput,
  type ListTrainingPlansCommandOutput,
  ListTrainingPlansCommand,
} from "./commands/ListTrainingPlansCommand";
import {
  type ListTrainingSessionsCommandInput,
  type ListTrainingSessionsCommandOutput,
  ListTrainingSessionsCommand,
} from "./commands/ListTrainingSessionsCommand";
import {
  type ListTransformJobsCommandInput,
  type ListTransformJobsCommandOutput,
  ListTransformJobsCommand,
} from "./commands/ListTransformJobsCommand";
import {
  type ListTrialComponentsCommandInput,
  type ListTrialComponentsCommandOutput,
  ListTrialComponentsCommand,
} from "./commands/ListTrialComponentsCommand";
import {
  type ListTrialsCommandInput,
  type ListTrialsCommandOutput,
  ListTrialsCommand,
} from "./commands/ListTrialsCommand";
import {
  type ListUltraServersByReservedCapacityCommandInput,
  type ListUltraServersByReservedCapacityCommandOutput,
  ListUltraServersByReservedCapacityCommand,
} from "./commands/ListUltraServersByReservedCapacityCommand";
import {
  type ListUserProfilesCommandInput,
  type ListUserProfilesCommandOutput,
  ListUserProfilesCommand,
} from "./commands/ListUserProfilesCommand";
import {
  type ListWorkforcesCommandInput,
  type ListWorkforcesCommandOutput,
  ListWorkforcesCommand,
} from "./commands/ListWorkforcesCommand";
import {
  type ListWorkteamsCommandInput,
  type ListWorkteamsCommandOutput,
  ListWorkteamsCommand,
} from "./commands/ListWorkteamsCommand";
import {
  type MoveClusterNodesCommandInput,
  type MoveClusterNodesCommandOutput,
  MoveClusterNodesCommand,
} from "./commands/MoveClusterNodesCommand";
import {
  type PutEndpointPolicyCommandInput,
  type PutEndpointPolicyCommandOutput,
  PutEndpointPolicyCommand,
} from "./commands/PutEndpointPolicyCommand";
import {
  type PutModelPackageGroupPolicyCommandInput,
  type PutModelPackageGroupPolicyCommandOutput,
  PutModelPackageGroupPolicyCommand,
} from "./commands/PutModelPackageGroupPolicyCommand";
import {
  type QueryLineageCommandInput,
  type QueryLineageCommandOutput,
  QueryLineageCommand,
} from "./commands/QueryLineageCommand";
import {
  type RegisterDevicesCommandInput,
  type RegisterDevicesCommandOutput,
  RegisterDevicesCommand,
} from "./commands/RegisterDevicesCommand";
import {
  type RemoveInferenceGatewayCommandInput,
  type RemoveInferenceGatewayCommandOutput,
  RemoveInferenceGatewayCommand,
} from "./commands/RemoveInferenceGatewayCommand";
import {
  type RenderUiTemplateCommandInput,
  type RenderUiTemplateCommandOutput,
  RenderUiTemplateCommand,
} from "./commands/RenderUiTemplateCommand";
import {
  type RetryPipelineExecutionCommandInput,
  type RetryPipelineExecutionCommandOutput,
  RetryPipelineExecutionCommand,
} from "./commands/RetryPipelineExecutionCommand";
import { type SearchCommandInput, type SearchCommandOutput, SearchCommand } from "./commands/SearchCommand";
import {
  type SearchTrainingPlanOfferingsCommandInput,
  type SearchTrainingPlanOfferingsCommandOutput,
  SearchTrainingPlanOfferingsCommand,
} from "./commands/SearchTrainingPlanOfferingsCommand";
import {
  type SendPipelineExecutionStepFailureCommandInput,
  type SendPipelineExecutionStepFailureCommandOutput,
  SendPipelineExecutionStepFailureCommand,
} from "./commands/SendPipelineExecutionStepFailureCommand";
import {
  type SendPipelineExecutionStepSuccessCommandInput,
  type SendPipelineExecutionStepSuccessCommandOutput,
  SendPipelineExecutionStepSuccessCommand,
} from "./commands/SendPipelineExecutionStepSuccessCommand";
import {
  type StartClusterHealthCheckCommandInput,
  type StartClusterHealthCheckCommandOutput,
  StartClusterHealthCheckCommand,
} from "./commands/StartClusterHealthCheckCommand";
import {
  type StartEdgeDeploymentStageCommandInput,
  type StartEdgeDeploymentStageCommandOutput,
  StartEdgeDeploymentStageCommand,
} from "./commands/StartEdgeDeploymentStageCommand";
import {
  type StartInferenceExperimentCommandInput,
  type StartInferenceExperimentCommandOutput,
  StartInferenceExperimentCommand,
} from "./commands/StartInferenceExperimentCommand";
import {
  type StartMlflowTrackingServerCommandInput,
  type StartMlflowTrackingServerCommandOutput,
  StartMlflowTrackingServerCommand,
} from "./commands/StartMlflowTrackingServerCommand";
import {
  type StartMonitoringScheduleCommandInput,
  type StartMonitoringScheduleCommandOutput,
  StartMonitoringScheduleCommand,
} from "./commands/StartMonitoringScheduleCommand";
import {
  type StartNotebookInstanceCommandInput,
  type StartNotebookInstanceCommandOutput,
  StartNotebookInstanceCommand,
} from "./commands/StartNotebookInstanceCommand";
import {
  type StartPipelineExecutionCommandInput,
  type StartPipelineExecutionCommandOutput,
  StartPipelineExecutionCommand,
} from "./commands/StartPipelineExecutionCommand";
import {
  type StartSessionCommandInput,
  type StartSessionCommandOutput,
  StartSessionCommand,
} from "./commands/StartSessionCommand";
import {
  type StopAIBenchmarkJobCommandInput,
  type StopAIBenchmarkJobCommandOutput,
  StopAIBenchmarkJobCommand,
} from "./commands/StopAIBenchmarkJobCommand";
import {
  type StopAIRecommendationJobCommandInput,
  type StopAIRecommendationJobCommandOutput,
  StopAIRecommendationJobCommand,
} from "./commands/StopAIRecommendationJobCommand";
import {
  type StopAutoMLJobCommandInput,
  type StopAutoMLJobCommandOutput,
  StopAutoMLJobCommand,
} from "./commands/StopAutoMLJobCommand";
import {
  type StopCompilationJobCommandInput,
  type StopCompilationJobCommandOutput,
  StopCompilationJobCommand,
} from "./commands/StopCompilationJobCommand";
import {
  type StopEdgeDeploymentStageCommandInput,
  type StopEdgeDeploymentStageCommandOutput,
  StopEdgeDeploymentStageCommand,
} from "./commands/StopEdgeDeploymentStageCommand";
import {
  type StopEdgePackagingJobCommandInput,
  type StopEdgePackagingJobCommandOutput,
  StopEdgePackagingJobCommand,
} from "./commands/StopEdgePackagingJobCommand";
import {
  type StopHyperParameterTuningJobCommandInput,
  type StopHyperParameterTuningJobCommandOutput,
  StopHyperParameterTuningJobCommand,
} from "./commands/StopHyperParameterTuningJobCommand";
import {
  type StopInferenceExperimentCommandInput,
  type StopInferenceExperimentCommandOutput,
  StopInferenceExperimentCommand,
} from "./commands/StopInferenceExperimentCommand";
import {
  type StopInferenceRecommendationsJobCommandInput,
  type StopInferenceRecommendationsJobCommandOutput,
  StopInferenceRecommendationsJobCommand,
} from "./commands/StopInferenceRecommendationsJobCommand";
import { type StopJobCommandInput, type StopJobCommandOutput, StopJobCommand } from "./commands/StopJobCommand";
import {
  type StopLabelingJobCommandInput,
  type StopLabelingJobCommandOutput,
  StopLabelingJobCommand,
} from "./commands/StopLabelingJobCommand";
import {
  type StopMlflowTrackingServerCommandInput,
  type StopMlflowTrackingServerCommandOutput,
  StopMlflowTrackingServerCommand,
} from "./commands/StopMlflowTrackingServerCommand";
import {
  type StopMonitoringScheduleCommandInput,
  type StopMonitoringScheduleCommandOutput,
  StopMonitoringScheduleCommand,
} from "./commands/StopMonitoringScheduleCommand";
import {
  type StopNotebookInstanceCommandInput,
  type StopNotebookInstanceCommandOutput,
  StopNotebookInstanceCommand,
} from "./commands/StopNotebookInstanceCommand";
import {
  type StopOptimizationJobCommandInput,
  type StopOptimizationJobCommandOutput,
  StopOptimizationJobCommand,
} from "./commands/StopOptimizationJobCommand";
import {
  type StopPipelineExecutionCommandInput,
  type StopPipelineExecutionCommandOutput,
  StopPipelineExecutionCommand,
} from "./commands/StopPipelineExecutionCommand";
import {
  type StopProcessingJobCommandInput,
  type StopProcessingJobCommandOutput,
  StopProcessingJobCommand,
} from "./commands/StopProcessingJobCommand";
import {
  type StopTrainingJobCommandInput,
  type StopTrainingJobCommandOutput,
  StopTrainingJobCommand,
} from "./commands/StopTrainingJobCommand";
import {
  type StopTrainingSessionCommandInput,
  type StopTrainingSessionCommandOutput,
  StopTrainingSessionCommand,
} from "./commands/StopTrainingSessionCommand";
import {
  type StopTransformJobCommandInput,
  type StopTransformJobCommandOutput,
  StopTransformJobCommand,
} from "./commands/StopTransformJobCommand";
import {
  type UpdateActionCommandInput,
  type UpdateActionCommandOutput,
  UpdateActionCommand,
} from "./commands/UpdateActionCommand";
import {
  type UpdateAppImageConfigCommandInput,
  type UpdateAppImageConfigCommandOutput,
  UpdateAppImageConfigCommand,
} from "./commands/UpdateAppImageConfigCommand";
import {
  type UpdateArtifactCommandInput,
  type UpdateArtifactCommandOutput,
  UpdateArtifactCommand,
} from "./commands/UpdateArtifactCommand";
import {
  type UpdateClusterCommandInput,
  type UpdateClusterCommandOutput,
  UpdateClusterCommand,
} from "./commands/UpdateClusterCommand";
import {
  type UpdateClusterExtensionCommandInput,
  type UpdateClusterExtensionCommandOutput,
  UpdateClusterExtensionCommand,
} from "./commands/UpdateClusterExtensionCommand";
import {
  type UpdateClusterSchedulerConfigCommandInput,
  type UpdateClusterSchedulerConfigCommandOutput,
  UpdateClusterSchedulerConfigCommand,
} from "./commands/UpdateClusterSchedulerConfigCommand";
import {
  type UpdateClusterSoftwareCommandInput,
  type UpdateClusterSoftwareCommandOutput,
  UpdateClusterSoftwareCommand,
} from "./commands/UpdateClusterSoftwareCommand";
import {
  type UpdateCodeRepositoryCommandInput,
  type UpdateCodeRepositoryCommandOutput,
  UpdateCodeRepositoryCommand,
} from "./commands/UpdateCodeRepositoryCommand";
import {
  type UpdateComputeQuotaCommandInput,
  type UpdateComputeQuotaCommandOutput,
  UpdateComputeQuotaCommand,
} from "./commands/UpdateComputeQuotaCommand";
import {
  type UpdateContextCommandInput,
  type UpdateContextCommandOutput,
  UpdateContextCommand,
} from "./commands/UpdateContextCommand";
import {
  type UpdateDeviceFleetCommandInput,
  type UpdateDeviceFleetCommandOutput,
  UpdateDeviceFleetCommand,
} from "./commands/UpdateDeviceFleetCommand";
import {
  type UpdateDevicesCommandInput,
  type UpdateDevicesCommandOutput,
  UpdateDevicesCommand,
} from "./commands/UpdateDevicesCommand";
import {
  type UpdateDomainCommandInput,
  type UpdateDomainCommandOutput,
  UpdateDomainCommand,
} from "./commands/UpdateDomainCommand";
import {
  type UpdateEndpointCommandInput,
  type UpdateEndpointCommandOutput,
  UpdateEndpointCommand,
} from "./commands/UpdateEndpointCommand";
import {
  type UpdateEndpointWeightsAndCapacitiesCommandInput,
  type UpdateEndpointWeightsAndCapacitiesCommandOutput,
  UpdateEndpointWeightsAndCapacitiesCommand,
} from "./commands/UpdateEndpointWeightsAndCapacitiesCommand";
import {
  type UpdateExperimentCommandInput,
  type UpdateExperimentCommandOutput,
  UpdateExperimentCommand,
} from "./commands/UpdateExperimentCommand";
import {
  type UpdateFeatureGroupCommandInput,
  type UpdateFeatureGroupCommandOutput,
  UpdateFeatureGroupCommand,
} from "./commands/UpdateFeatureGroupCommand";
import {
  type UpdateFeatureMetadataCommandInput,
  type UpdateFeatureMetadataCommandOutput,
  UpdateFeatureMetadataCommand,
} from "./commands/UpdateFeatureMetadataCommand";
import {
  type UpdateGlobalInferenceGatewayCommandInput,
  type UpdateGlobalInferenceGatewayCommandOutput,
  UpdateGlobalInferenceGatewayCommand,
} from "./commands/UpdateGlobalInferenceGatewayCommand";
import { type UpdateHubCommandInput, type UpdateHubCommandOutput, UpdateHubCommand } from "./commands/UpdateHubCommand";
import {
  type UpdateHubContentCommandInput,
  type UpdateHubContentCommandOutput,
  UpdateHubContentCommand,
} from "./commands/UpdateHubContentCommand";
import {
  type UpdateHubContentReferenceCommandInput,
  type UpdateHubContentReferenceCommandOutput,
  UpdateHubContentReferenceCommand,
} from "./commands/UpdateHubContentReferenceCommand";
import {
  type UpdateImageCommandInput,
  type UpdateImageCommandOutput,
  UpdateImageCommand,
} from "./commands/UpdateImageCommand";
import {
  type UpdateImageVersionCommandInput,
  type UpdateImageVersionCommandOutput,
  UpdateImageVersionCommand,
} from "./commands/UpdateImageVersionCommand";
import {
  type UpdateInferenceComponentCommandInput,
  type UpdateInferenceComponentCommandOutput,
  UpdateInferenceComponentCommand,
} from "./commands/UpdateInferenceComponentCommand";
import {
  type UpdateInferenceComponentRuntimeConfigCommandInput,
  type UpdateInferenceComponentRuntimeConfigCommandOutput,
  UpdateInferenceComponentRuntimeConfigCommand,
} from "./commands/UpdateInferenceComponentRuntimeConfigCommand";
import {
  type UpdateInferenceExperimentCommandInput,
  type UpdateInferenceExperimentCommandOutput,
  UpdateInferenceExperimentCommand,
} from "./commands/UpdateInferenceExperimentCommand";
import {
  type UpdateInferenceRouterCommandInput,
  type UpdateInferenceRouterCommandOutput,
  UpdateInferenceRouterCommand,
} from "./commands/UpdateInferenceRouterCommand";
import {
  type UpdateMlflowAppCommandInput,
  type UpdateMlflowAppCommandOutput,
  UpdateMlflowAppCommand,
} from "./commands/UpdateMlflowAppCommand";
import {
  type UpdateMlflowTrackingServerCommandInput,
  type UpdateMlflowTrackingServerCommandOutput,
  UpdateMlflowTrackingServerCommand,
} from "./commands/UpdateMlflowTrackingServerCommand";
import {
  type UpdateModelCardCommandInput,
  type UpdateModelCardCommandOutput,
  UpdateModelCardCommand,
} from "./commands/UpdateModelCardCommand";
import {
  type UpdateModelMonitorConfigCommandInput,
  type UpdateModelMonitorConfigCommandOutput,
  UpdateModelMonitorConfigCommand,
} from "./commands/UpdateModelMonitorConfigCommand";
import {
  type UpdateModelPackageCommandInput,
  type UpdateModelPackageCommandOutput,
  UpdateModelPackageCommand,
} from "./commands/UpdateModelPackageCommand";
import {
  type UpdateMonitoringAlertCommandInput,
  type UpdateMonitoringAlertCommandOutput,
  UpdateMonitoringAlertCommand,
} from "./commands/UpdateMonitoringAlertCommand";
import {
  type UpdateMonitoringScheduleCommandInput,
  type UpdateMonitoringScheduleCommandOutput,
  UpdateMonitoringScheduleCommand,
} from "./commands/UpdateMonitoringScheduleCommand";
import {
  type UpdateNotebookInstanceCommandInput,
  type UpdateNotebookInstanceCommandOutput,
  UpdateNotebookInstanceCommand,
} from "./commands/UpdateNotebookInstanceCommand";
import {
  type UpdateNotebookInstanceLifecycleConfigCommandInput,
  type UpdateNotebookInstanceLifecycleConfigCommandOutput,
  UpdateNotebookInstanceLifecycleConfigCommand,
} from "./commands/UpdateNotebookInstanceLifecycleConfigCommand";
import {
  type UpdatePartnerAppCommandInput,
  type UpdatePartnerAppCommandOutput,
  UpdatePartnerAppCommand,
} from "./commands/UpdatePartnerAppCommand";
import {
  type UpdatePipelineCommandInput,
  type UpdatePipelineCommandOutput,
  UpdatePipelineCommand,
} from "./commands/UpdatePipelineCommand";
import {
  type UpdatePipelineExecutionCommandInput,
  type UpdatePipelineExecutionCommandOutput,
  UpdatePipelineExecutionCommand,
} from "./commands/UpdatePipelineExecutionCommand";
import {
  type UpdatePipelineVersionCommandInput,
  type UpdatePipelineVersionCommandOutput,
  UpdatePipelineVersionCommand,
} from "./commands/UpdatePipelineVersionCommand";
import {
  type UpdateProjectCommandInput,
  type UpdateProjectCommandOutput,
  UpdateProjectCommand,
} from "./commands/UpdateProjectCommand";
import {
  type UpdateSpaceCommandInput,
  type UpdateSpaceCommandOutput,
  UpdateSpaceCommand,
} from "./commands/UpdateSpaceCommand";
import {
  type UpdateTrainingJobCommandInput,
  type UpdateTrainingJobCommandOutput,
  UpdateTrainingJobCommand,
} from "./commands/UpdateTrainingJobCommand";
import {
  type UpdateTrainingPlanCommandInput,
  type UpdateTrainingPlanCommandOutput,
  UpdateTrainingPlanCommand,
} from "./commands/UpdateTrainingPlanCommand";
import {
  type UpdateTrialCommandInput,
  type UpdateTrialCommandOutput,
  UpdateTrialCommand,
} from "./commands/UpdateTrialCommand";
import {
  type UpdateTrialComponentCommandInput,
  type UpdateTrialComponentCommandOutput,
  UpdateTrialComponentCommand,
} from "./commands/UpdateTrialComponentCommand";
import {
  type UpdateUserProfileCommandInput,
  type UpdateUserProfileCommandOutput,
  UpdateUserProfileCommand,
} from "./commands/UpdateUserProfileCommand";
import {
  type UpdateWorkforceCommandInput,
  type UpdateWorkforceCommandOutput,
  UpdateWorkforceCommand,
} from "./commands/UpdateWorkforceCommand";
import {
  type UpdateWorkteamCommandInput,
  type UpdateWorkteamCommandOutput,
  UpdateWorkteamCommand,
} from "./commands/UpdateWorkteamCommand";
import type { ResourceNotFound } from "./models/errors";
import type { SageMakerServiceException } from "./models/SageMakerServiceException";
import { paginateCreateHubContentPresignedUrls } from "./pagination/CreateHubContentPresignedUrlsPaginator";
import { paginateDescribeResourceAssociations } from "./pagination/DescribeResourceAssociationsPaginator";
import {
  paginateDescribeTrainingPlanExtensionHistory,
} from "./pagination/DescribeTrainingPlanExtensionHistoryPaginator";
import { paginateGetCapacityReservationUsage } from "./pagination/GetCapacityReservationUsagePaginator";
import { paginateListActions } from "./pagination/ListActionsPaginator";
import { paginateListAIBenchmarkJobs } from "./pagination/ListAIBenchmarkJobsPaginator";
import { paginateListAIRecommendationJobs } from "./pagination/ListAIRecommendationJobsPaginator";
import { paginateListAIWorkloadConfigs } from "./pagination/ListAIWorkloadConfigsPaginator";
import { paginateListAlgorithms } from "./pagination/ListAlgorithmsPaginator";
import { paginateListAliases } from "./pagination/ListAliasesPaginator";
import { paginateListAppImageConfigs } from "./pagination/ListAppImageConfigsPaginator";
import { paginateListApps } from "./pagination/ListAppsPaginator";
import { paginateListArtifacts } from "./pagination/ListArtifactsPaginator";
import { paginateListAssociations } from "./pagination/ListAssociationsPaginator";
import { paginateListAutoMLJobs } from "./pagination/ListAutoMLJobsPaginator";
import { paginateListCandidatesForAutoMLJob } from "./pagination/ListCandidatesForAutoMLJobPaginator";
import { paginateListCandidates } from "./pagination/ListCandidatesPaginator";
import { paginateListCapacityReservations } from "./pagination/ListCapacityReservationsPaginator";
import { paginateListClusterEvents } from "./pagination/ListClusterEventsPaginator";
import { paginateListClusterExtensions } from "./pagination/ListClusterExtensionsPaginator";
import { paginateListClusterExtensionVersions } from "./pagination/ListClusterExtensionVersionsPaginator";
import { paginateListClusterNodes } from "./pagination/ListClusterNodesPaginator";
import { paginateListClusterOperations } from "./pagination/ListClusterOperationsPaginator";
import { paginateListClusterSchedulerConfigs } from "./pagination/ListClusterSchedulerConfigsPaginator";
import { paginateListClusters } from "./pagination/ListClustersPaginator";
import { paginateListCodeRepositories } from "./pagination/ListCodeRepositoriesPaginator";
import { paginateListCompilationJobs } from "./pagination/ListCompilationJobsPaginator";
import { paginateListComputeQuotas } from "./pagination/ListComputeQuotasPaginator";
import { paginateListContexts } from "./pagination/ListContextsPaginator";
import { paginateListDataQualityJobDefinitions } from "./pagination/ListDataQualityJobDefinitionsPaginator";
import { paginateListDeviceFleets } from "./pagination/ListDeviceFleetsPaginator";
import { paginateListDevices } from "./pagination/ListDevicesPaginator";
import { paginateListDomains } from "./pagination/ListDomainsPaginator";
import { paginateListEdgeDeploymentPlans } from "./pagination/ListEdgeDeploymentPlansPaginator";
import { paginateListEdgePackagingJobs } from "./pagination/ListEdgePackagingJobsPaginator";
import { paginateListEndpointConfigs } from "./pagination/ListEndpointConfigsPaginator";
import { paginateListEndpoints } from "./pagination/ListEndpointsPaginator";
import { paginateListExperiments } from "./pagination/ListExperimentsPaginator";
import { paginateListFeatureGroups } from "./pagination/ListFeatureGroupsPaginator";
import { paginateListFlowDefinitions } from "./pagination/ListFlowDefinitionsPaginator";
import { paginateListGlobalInferenceGateways } from "./pagination/ListGlobalInferenceGatewaysPaginator";
import { paginateListHumanTaskUis } from "./pagination/ListHumanTaskUisPaginator";
import { paginateListHyperParameterTuningJobs } from "./pagination/ListHyperParameterTuningJobsPaginator";
import { paginateListImages } from "./pagination/ListImagesPaginator";
import { paginateListImageVersions } from "./pagination/ListImageVersionsPaginator";
import { paginateListInferenceComponents } from "./pagination/ListInferenceComponentsPaginator";
import { paginateListInferenceExperiments } from "./pagination/ListInferenceExperimentsPaginator";
import { paginateListInferenceGateways } from "./pagination/ListInferenceGatewaysPaginator";
import { paginateListInferenceRecommendationsJobs } from "./pagination/ListInferenceRecommendationsJobsPaginator";
import {
  paginateListInferenceRecommendationsJobSteps,
} from "./pagination/ListInferenceRecommendationsJobStepsPaginator";
import { paginateListInferenceRouters } from "./pagination/ListInferenceRoutersPaginator";
import { paginateListJobSchemaVersions } from "./pagination/ListJobSchemaVersionsPaginator";
import { paginateListJobs } from "./pagination/ListJobsPaginator";
import { paginateListLabelingJobsForWorkteam } from "./pagination/ListLabelingJobsForWorkteamPaginator";
import { paginateListLabelingJobs } from "./pagination/ListLabelingJobsPaginator";
import { paginateListLeaderboards } from "./pagination/ListLeaderboardsPaginator";
import { paginateListLineageGroups } from "./pagination/ListLineageGroupsPaginator";
import { paginateListMlflowApps } from "./pagination/ListMlflowAppsPaginator";
import { paginateListMlflowTrackingServers } from "./pagination/ListMlflowTrackingServersPaginator";
import { paginateListModelBiasJobDefinitions } from "./pagination/ListModelBiasJobDefinitionsPaginator";
import { paginateListModelCardExportJobs } from "./pagination/ListModelCardExportJobsPaginator";
import { paginateListModelCards } from "./pagination/ListModelCardsPaginator";
import { paginateListModelCardVersions } from "./pagination/ListModelCardVersionsPaginator";
import {
  paginateListModelExplainabilityJobDefinitions,
} from "./pagination/ListModelExplainabilityJobDefinitionsPaginator";
import { paginateListModelMetadata } from "./pagination/ListModelMetadataPaginator";
import { paginateListModelMonitorConfigs } from "./pagination/ListModelMonitorConfigsPaginator";
import { paginateListModelMonitorExecutions } from "./pagination/ListModelMonitorExecutionsPaginator";
import { paginateListModelPackageGroups } from "./pagination/ListModelPackageGroupsPaginator";
import { paginateListModelPackages } from "./pagination/ListModelPackagesPaginator";
import { paginateListModelQualityJobDefinitions } from "./pagination/ListModelQualityJobDefinitionsPaginator";
import { paginateListModels } from "./pagination/ListModelsPaginator";
import { paginateListMonitoringAlertHistory } from "./pagination/ListMonitoringAlertHistoryPaginator";
import { paginateListMonitoringAlerts } from "./pagination/ListMonitoringAlertsPaginator";
import { paginateListMonitoringExecutions } from "./pagination/ListMonitoringExecutionsPaginator";
import { paginateListMonitoringSchedules } from "./pagination/ListMonitoringSchedulesPaginator";
import {
  paginateListNotebookInstanceLifecycleConfigs,
} from "./pagination/ListNotebookInstanceLifecycleConfigsPaginator";
import { paginateListNotebookInstances } from "./pagination/ListNotebookInstancesPaginator";
import { paginateListOptimizationJobs } from "./pagination/ListOptimizationJobsPaginator";
import { paginateListPartnerApps } from "./pagination/ListPartnerAppsPaginator";
import { paginateListPipelineExecutions } from "./pagination/ListPipelineExecutionsPaginator";
import { paginateListPipelineExecutionSteps } from "./pagination/ListPipelineExecutionStepsPaginator";
import { paginateListPipelineParametersForExecution } from "./pagination/ListPipelineParametersForExecutionPaginator";
import { paginateListPipelines } from "./pagination/ListPipelinesPaginator";
import { paginateListPipelineVersions } from "./pagination/ListPipelineVersionsPaginator";
import { paginateListProcessingJobs } from "./pagination/ListProcessingJobsPaginator";
import { paginateListProjects } from "./pagination/ListProjectsPaginator";
import { paginateListResourceCatalogs } from "./pagination/ListResourceCatalogsPaginator";
import { paginateListSpaces } from "./pagination/ListSpacesPaginator";
import { paginateListStageDevices } from "./pagination/ListStageDevicesPaginator";
import { paginateListStudioLifecycleConfigs } from "./pagination/ListStudioLifecycleConfigsPaginator";
import { paginateListSubscribedWorkteams } from "./pagination/ListSubscribedWorkteamsPaginator";
import { paginateListTags } from "./pagination/ListTagsPaginator";
import {
  paginateListTrainingJobsForHyperParameterTuningJob,
} from "./pagination/ListTrainingJobsForHyperParameterTuningJobPaginator";
import { paginateListTrainingJobs } from "./pagination/ListTrainingJobsPaginator";
import { paginateListTrainingPlans } from "./pagination/ListTrainingPlansPaginator";
import { paginateListTrainingSessions } from "./pagination/ListTrainingSessionsPaginator";
import { paginateListTransformJobs } from "./pagination/ListTransformJobsPaginator";
import { paginateListTrialComponents } from "./pagination/ListTrialComponentsPaginator";
import { paginateListTrials } from "./pagination/ListTrialsPaginator";
import { paginateListUltraServersByReservedCapacity } from "./pagination/ListUltraServersByReservedCapacityPaginator";
import { paginateListUserProfiles } from "./pagination/ListUserProfilesPaginator";
import { paginateListWorkforces } from "./pagination/ListWorkforcesPaginator";
import { paginateListWorkteams } from "./pagination/ListWorkteamsPaginator";
import { paginateQueryLineage } from "./pagination/QueryLineagePaginator";
import { paginateSearch } from "./pagination/SearchPaginator";
import { SageMakerClient } from "./SageMakerClient";
import { waitUntilEndpointDeleted } from "./waiters/waitForEndpointDeleted";
import { waitUntilEndpointInService } from "./waiters/waitForEndpointInService";
import { waitUntilImageCreated } from "./waiters/waitForImageCreated";
import { waitUntilImageDeleted } from "./waiters/waitForImageDeleted";
import { waitUntilImageUpdated } from "./waiters/waitForImageUpdated";
import { waitUntilImageVersionCreated } from "./waiters/waitForImageVersionCreated";
import { waitUntilImageVersionDeleted } from "./waiters/waitForImageVersionDeleted";
import { waitUntilNotebookInstanceDeleted } from "./waiters/waitForNotebookInstanceDeleted";
import { waitUntilNotebookInstanceInService } from "./waiters/waitForNotebookInstanceInService";
import { waitUntilNotebookInstanceStopped } from "./waiters/waitForNotebookInstanceStopped";
import { waitUntilProcessingJobCompletedOrStopped } from "./waiters/waitForProcessingJobCompletedOrStopped";
import { waitUntilTrainingJobCompletedOrStopped } from "./waiters/waitForTrainingJobCompletedOrStopped";
import { waitUntilTransformJobCompletedOrStopped } from "./waiters/waitForTransformJobCompletedOrStopped";

const commands = {
  AddAssociationCommand,
  AddCandidateCommand,
  AddInferenceGatewayCommand,
  AddTagsCommand,
  AssociateTrialComponentCommand,
  AttachClusterNodeNetworkInterfaceCommand,
  AttachClusterNodeVolumeCommand,
  BatchAddClusterNodesCommand,
  BatchDeleteClusterNodesCommand,
  BatchDescribeModelPackageCommand,
  BatchRebootClusterNodesCommand,
  BatchReplaceClusterNodesCommand,
  CreateActionCommand,
  CreateAIBenchmarkJobCommand,
  CreateAIRecommendationJobCommand,
  CreateAIWorkloadConfigCommand,
  CreateAlgorithmCommand,
  CreateAppCommand,
  CreateAppImageConfigCommand,
  CreateArtifactCommand,
  CreateAutoMLJobCommand,
  CreateAutoMLJobV2Command,
  CreateClusterCommand,
  CreateClusterExtensionCommand,
  CreateClusterSchedulerConfigCommand,
  CreateCodeRepositoryCommand,
  CreateCompilationJobCommand,
  CreateComputeQuotaCommand,
  CreateContextCommand,
  CreateDataQualityJobDefinitionCommand,
  CreateDeviceFleetCommand,
  CreateDomainCommand,
  CreateEdgeDeploymentPlanCommand,
  CreateEdgeDeploymentStageCommand,
  CreateEdgePackagingJobCommand,
  CreateEndpointCommand,
  CreateEndpointConfigCommand,
  CreateExperimentCommand,
  CreateFeatureGroupCommand,
  CreateFlowDefinitionCommand,
  CreateGlobalInferenceGatewayCommand,
  CreateHubCommand,
  CreateHubContentPresignedUrlsCommand,
  CreateHubContentReferenceCommand,
  CreateHumanTaskUiCommand,
  CreateHyperParameterTuningJobCommand,
  CreateImageCommand,
  CreateImageVersionCommand,
  CreateInferenceComponentCommand,
  CreateInferenceExperimentCommand,
  CreateInferenceRecommendationsJobCommand,
  CreateInferenceRouterCommand,
  CreateJobCommand,
  CreateLabelingJobCommand,
  CreateLeaderboardCommand,
  CreateMlflowAppCommand,
  CreateMlflowTrackingServerCommand,
  CreateModelCommand,
  CreateModelBiasJobDefinitionCommand,
  CreateModelCardCommand,
  CreateModelCardExportJobCommand,
  CreateModelExplainabilityJobDefinitionCommand,
  CreateModelMonitorConfigCommand,
  CreateModelPackageCommand,
  CreateModelPackageGroupCommand,
  CreateModelQualityJobDefinitionCommand,
  CreateMonitoringScheduleCommand,
  CreateNotebookInstanceCommand,
  CreateNotebookInstanceLifecycleConfigCommand,
  CreateOptimizationJobCommand,
  CreatePartnerAppCommand,
  CreatePartnerAppPresignedUrlCommand,
  CreatePipelineCommand,
  CreatePresignedDomainUrlCommand,
  CreatePresignedMlflowAppUrlCommand,
  CreatePresignedMlflowTrackingServerUrlCommand,
  CreatePresignedNotebookInstanceUrlCommand,
  CreateProcessingJobCommand,
  CreateProjectCommand,
  CreateSpaceCommand,
  CreateStudioLifecycleConfigCommand,
  CreateTrainingJobCommand,
  CreateTrainingPlanCommand,
  CreateTrainingSessionCommand,
  CreateTransformJobCommand,
  CreateTrialCommand,
  CreateTrialComponentCommand,
  CreateUserProfileCommand,
  CreateWorkforceCommand,
  CreateWorkteamCommand,
  DeleteActionCommand,
  DeleteAIBenchmarkJobCommand,
  DeleteAIRecommendationJobCommand,
  DeleteAIWorkloadConfigCommand,
  DeleteAlgorithmCommand,
  DeleteAppCommand,
  DeleteAppImageConfigCommand,
  DeleteArtifactCommand,
  DeleteAssociationCommand,
  DeleteCandidateCommand,
  DeleteClusterCommand,
  DeleteClusterExtensionCommand,
  DeleteClusterSchedulerConfigCommand,
  DeleteCodeRepositoryCommand,
  DeleteCompilationJobCommand,
  DeleteComputeQuotaCommand,
  DeleteContextCommand,
  DeleteDataQualityJobDefinitionCommand,
  DeleteDeviceFleetCommand,
  DeleteDomainCommand,
  DeleteEdgeDeploymentPlanCommand,
  DeleteEdgeDeploymentStageCommand,
  DeleteEndpointCommand,
  DeleteEndpointConfigCommand,
  DeleteEndpointPolicyCommand,
  DeleteExperimentCommand,
  DeleteFeatureGroupCommand,
  DeleteFlowDefinitionCommand,
  DeleteGlobalInferenceGatewayCommand,
  DeleteHubCommand,
  DeleteHubContentCommand,
  DeleteHubContentReferenceCommand,
  DeleteHumanTaskUiCommand,
  DeleteHyperParameterTuningJobCommand,
  DeleteImageCommand,
  DeleteImageVersionCommand,
  DeleteInferenceComponentCommand,
  DeleteInferenceExperimentCommand,
  DeleteInferenceRouterCommand,
  DeleteJobCommand,
  DeleteLeaderboardCommand,
  DeleteMlflowAppCommand,
  DeleteMlflowTrackingServerCommand,
  DeleteModelCommand,
  DeleteModelBiasJobDefinitionCommand,
  DeleteModelCardCommand,
  DeleteModelExplainabilityJobDefinitionCommand,
  DeleteModelMonitorConfigCommand,
  DeleteModelPackageCommand,
  DeleteModelPackageGroupCommand,
  DeleteModelPackageGroupPolicyCommand,
  DeleteModelQualityJobDefinitionCommand,
  DeleteMonitoringScheduleCommand,
  DeleteNotebookInstanceCommand,
  DeleteNotebookInstanceLifecycleConfigCommand,
  DeleteOptimizationJobCommand,
  DeletePartnerAppCommand,
  DeletePipelineCommand,
  DeleteProcessingJobCommand,
  DeleteProjectCommand,
  DeleteSpaceCommand,
  DeleteStudioLifecycleConfigCommand,
  DeleteTagsCommand,
  DeleteTrainingJobCommand,
  DeleteTrainingSessionCommand,
  DeleteTrialCommand,
  DeleteTrialComponentCommand,
  DeleteUserProfileCommand,
  DeleteWorkforceCommand,
  DeleteWorkteamCommand,
  DeregisterDevicesCommand,
  DescribeActionCommand,
  DescribeAIBenchmarkJobCommand,
  DescribeAIRecommendationJobCommand,
  DescribeAIWorkloadConfigCommand,
  DescribeAlgorithmCommand,
  DescribeAppCommand,
  DescribeAppImageConfigCommand,
  DescribeArtifactCommand,
  DescribeAutoMLJobCommand,
  DescribeAutoMLJobV2Command,
  DescribeCapacityReservationCommand,
  DescribeClusterCommand,
  DescribeClusterEventCommand,
  DescribeClusterExtensionCommand,
  DescribeClusterNodeCommand,
  DescribeClusterOperationCommand,
  DescribeClusterSchedulerConfigCommand,
  DescribeCodeRepositoryCommand,
  DescribeCompilationJobCommand,
  DescribeComputeQuotaCommand,
  DescribeContextCommand,
  DescribeDataQualityJobDefinitionCommand,
  DescribeDeviceCommand,
  DescribeDeviceFleetCommand,
  DescribeDomainCommand,
  DescribeEdgeDeploymentPlanCommand,
  DescribeEdgePackagingJobCommand,
  DescribeEndpointCommand,
  DescribeEndpointConfigCommand,
  DescribeExperimentCommand,
  DescribeFeatureGroupCommand,
  DescribeFeatureMetadataCommand,
  DescribeFlowDefinitionCommand,
  DescribeGlobalInferenceGatewayCommand,
  DescribeHubCommand,
  DescribeHubContentCommand,
  DescribeHumanTaskUiCommand,
  DescribeHyperParameterTuningJobCommand,
  DescribeImageCommand,
  DescribeImageVersionCommand,
  DescribeInferenceComponentCommand,
  DescribeInferenceExperimentCommand,
  DescribeInferenceRecommendationsJobCommand,
  DescribeInferenceRouterCommand,
  DescribeJobCommand,
  DescribeJobSchemaVersionCommand,
  DescribeLabelingJobCommand,
  DescribeLineageGroupCommand,
  DescribeMlflowAppCommand,
  DescribeMlflowTrackingServerCommand,
  DescribeModelCommand,
  DescribeModelBiasJobDefinitionCommand,
  DescribeModelCardCommand,
  DescribeModelCardExportJobCommand,
  DescribeModelExplainabilityJobDefinitionCommand,
  DescribeModelPackageCommand,
  DescribeModelPackageGroupCommand,
  DescribeModelQualityJobDefinitionCommand,
  DescribeMonitoringScheduleCommand,
  DescribeNotebookInstanceCommand,
  DescribeNotebookInstanceLifecycleConfigCommand,
  DescribeOptimizationJobCommand,
  DescribePartnerAppCommand,
  DescribePipelineCommand,
  DescribePipelineDefinitionForExecutionCommand,
  DescribePipelineExecutionCommand,
  DescribeProcessingJobCommand,
  DescribeProjectCommand,
  DescribeReservedCapacityCommand,
  DescribeResourceAssociationsCommand,
  DescribeSpaceCommand,
  DescribeStudioLifecycleConfigCommand,
  DescribeSubscribedWorkteamCommand,
  DescribeTrainingJobCommand,
  DescribeTrainingPlanCommand,
  DescribeTrainingPlanExtensionHistoryCommand,
  DescribeTrainingSessionCommand,
  DescribeTransformJobCommand,
  DescribeTrialCommand,
  DescribeTrialComponentCommand,
  DescribeUserProfileCommand,
  DescribeWorkforceCommand,
  DescribeWorkteamCommand,
  DetachClusterNodeVolumeCommand,
  DisableSagemakerServicecatalogPortfolioCommand,
  DisassociateTrialComponentCommand,
  EnableSagemakerServicecatalogPortfolioCommand,
  ExtendTrainingPlanCommand,
  GetCandidateCommand,
  GetCapacityReservationUsageCommand,
  GetDeviceFleetReportCommand,
  GetEndpointPolicyCommand,
  GetLeaderboardCommand,
  GetLineageGroupPolicyCommand,
  GetModelMonitorConfigCommand,
  GetModelMonitorExecutionCommand,
  GetModelPackageGroupPolicyCommand,
  GetSagemakerServicecatalogPortfolioStatusCommand,
  GetScalingConfigurationRecommendationCommand,
  GetSearchSuggestionsCommand,
  ImportHubContentCommand,
  ListActionsCommand,
  ListAIBenchmarkJobsCommand,
  ListAIRecommendationJobsCommand,
  ListAIWorkloadConfigsCommand,
  ListAlgorithmsCommand,
  ListAliasesCommand,
  ListAppImageConfigsCommand,
  ListAppsCommand,
  ListArtifactsCommand,
  ListAssociationsCommand,
  ListAutoMLJobsCommand,
  ListCandidatesCommand,
  ListCandidatesForAutoMLJobCommand,
  ListCapacityReservationsCommand,
  ListClusterEventsCommand,
  ListClusterExtensionsCommand,
  ListClusterExtensionVersionsCommand,
  ListClusterNodesCommand,
  ListClusterOperationsCommand,
  ListClustersCommand,
  ListClusterSchedulerConfigsCommand,
  ListCodeRepositoriesCommand,
  ListCompilationJobsCommand,
  ListComputeQuotasCommand,
  ListContextsCommand,
  ListDataQualityJobDefinitionsCommand,
  ListDeviceFleetsCommand,
  ListDevicesCommand,
  ListDomainsCommand,
  ListEdgeDeploymentPlansCommand,
  ListEdgePackagingJobsCommand,
  ListEndpointConfigsCommand,
  ListEndpointsCommand,
  ListExperimentsCommand,
  ListFeatureGroupsCommand,
  ListFlowDefinitionsCommand,
  ListGlobalInferenceGatewaysCommand,
  ListHubContentsCommand,
  ListHubContentVersionsCommand,
  ListHubsCommand,
  ListHumanTaskUisCommand,
  ListHyperParameterTuningJobsCommand,
  ListImagesCommand,
  ListImageVersionsCommand,
  ListInferenceComponentsCommand,
  ListInferenceExperimentsCommand,
  ListInferenceGatewaysCommand,
  ListInferenceRecommendationsJobsCommand,
  ListInferenceRecommendationsJobStepsCommand,
  ListInferenceRoutersCommand,
  ListJobsCommand,
  ListJobSchemaVersionsCommand,
  ListLabelingJobsCommand,
  ListLabelingJobsForWorkteamCommand,
  ListLeaderboardsCommand,
  ListLineageGroupsCommand,
  ListMlflowAppsCommand,
  ListMlflowTrackingServersCommand,
  ListModelBiasJobDefinitionsCommand,
  ListModelCardExportJobsCommand,
  ListModelCardsCommand,
  ListModelCardVersionsCommand,
  ListModelExplainabilityJobDefinitionsCommand,
  ListModelMetadataCommand,
  ListModelMonitorConfigsCommand,
  ListModelMonitorExecutionsCommand,
  ListModelPackageGroupsCommand,
  ListModelPackagesCommand,
  ListModelQualityJobDefinitionsCommand,
  ListModelsCommand,
  ListMonitoringAlertHistoryCommand,
  ListMonitoringAlertsCommand,
  ListMonitoringExecutionsCommand,
  ListMonitoringSchedulesCommand,
  ListNotebookInstanceLifecycleConfigsCommand,
  ListNotebookInstancesCommand,
  ListOptimizationJobsCommand,
  ListPartnerAppsCommand,
  ListPipelineExecutionsCommand,
  ListPipelineExecutionStepsCommand,
  ListPipelineParametersForExecutionCommand,
  ListPipelinesCommand,
  ListPipelineVersionsCommand,
  ListProcessingJobsCommand,
  ListProjectsCommand,
  ListResourceCatalogsCommand,
  ListSpacesCommand,
  ListStageDevicesCommand,
  ListStudioLifecycleConfigsCommand,
  ListSubscribedWorkteamsCommand,
  ListTagsCommand,
  ListTrainingJobsCommand,
  ListTrainingJobsForHyperParameterTuningJobCommand,
  ListTrainingPlansCommand,
  ListTrainingSessionsCommand,
  ListTransformJobsCommand,
  ListTrialComponentsCommand,
  ListTrialsCommand,
  ListUltraServersByReservedCapacityCommand,
  ListUserProfilesCommand,
  ListWorkforcesCommand,
  ListWorkteamsCommand,
  MoveClusterNodesCommand,
  PutEndpointPolicyCommand,
  PutModelPackageGroupPolicyCommand,
  QueryLineageCommand,
  RegisterDevicesCommand,
  RemoveInferenceGatewayCommand,
  RenderUiTemplateCommand,
  RetryPipelineExecutionCommand,
  SearchCommand,
  SearchTrainingPlanOfferingsCommand,
  SendPipelineExecutionStepFailureCommand,
  SendPipelineExecutionStepSuccessCommand,
  StartClusterHealthCheckCommand,
  StartEdgeDeploymentStageCommand,
  StartInferenceExperimentCommand,
  StartMlflowTrackingServerCommand,
  StartMonitoringScheduleCommand,
  StartNotebookInstanceCommand,
  StartPipelineExecutionCommand,
  StartSessionCommand,
  StopAIBenchmarkJobCommand,
  StopAIRecommendationJobCommand,
  StopAutoMLJobCommand,
  StopCompilationJobCommand,
  StopEdgeDeploymentStageCommand,
  StopEdgePackagingJobCommand,
  StopHyperParameterTuningJobCommand,
  StopInferenceExperimentCommand,
  StopInferenceRecommendationsJobCommand,
  StopJobCommand,
  StopLabelingJobCommand,
  StopMlflowTrackingServerCommand,
  StopMonitoringScheduleCommand,
  StopNotebookInstanceCommand,
  StopOptimizationJobCommand,
  StopPipelineExecutionCommand,
  StopProcessingJobCommand,
  StopTrainingJobCommand,
  StopTrainingSessionCommand,
  StopTransformJobCommand,
  UpdateActionCommand,
  UpdateAppImageConfigCommand,
  UpdateArtifactCommand,
  UpdateClusterCommand,
  UpdateClusterExtensionCommand,
  UpdateClusterSchedulerConfigCommand,
  UpdateClusterSoftwareCommand,
  UpdateCodeRepositoryCommand,
  UpdateComputeQuotaCommand,
  UpdateContextCommand,
  UpdateDeviceFleetCommand,
  UpdateDevicesCommand,
  UpdateDomainCommand,
  UpdateEndpointCommand,
  UpdateEndpointWeightsAndCapacitiesCommand,
  UpdateExperimentCommand,
  UpdateFeatureGroupCommand,
  UpdateFeatureMetadataCommand,
  UpdateGlobalInferenceGatewayCommand,
  UpdateHubCommand,
  UpdateHubContentCommand,
  UpdateHubContentReferenceCommand,
  UpdateImageCommand,
  UpdateImageVersionCommand,
  UpdateInferenceComponentCommand,
  UpdateInferenceComponentRuntimeConfigCommand,
  UpdateInferenceExperimentCommand,
  UpdateInferenceRouterCommand,
  UpdateMlflowAppCommand,
  UpdateMlflowTrackingServerCommand,
  UpdateModelCardCommand,
  UpdateModelMonitorConfigCommand,
  UpdateModelPackageCommand,
  UpdateMonitoringAlertCommand,
  UpdateMonitoringScheduleCommand,
  UpdateNotebookInstanceCommand,
  UpdateNotebookInstanceLifecycleConfigCommand,
  UpdatePartnerAppCommand,
  UpdatePipelineCommand,
  UpdatePipelineExecutionCommand,
  UpdatePipelineVersionCommand,
  UpdateProjectCommand,
  UpdateSpaceCommand,
  UpdateTrainingJobCommand,
  UpdateTrainingPlanCommand,
  UpdateTrialCommand,
  UpdateTrialComponentCommand,
  UpdateUserProfileCommand,
  UpdateWorkforceCommand,
  UpdateWorkteamCommand,
};
const paginators = {
  paginateCreateHubContentPresignedUrls,
  paginateDescribeResourceAssociations,
  paginateDescribeTrainingPlanExtensionHistory,
  paginateGetCapacityReservationUsage,
  paginateListActions,
  paginateListAIBenchmarkJobs,
  paginateListAIRecommendationJobs,
  paginateListAIWorkloadConfigs,
  paginateListAlgorithms,
  paginateListAliases,
  paginateListAppImageConfigs,
  paginateListApps,
  paginateListArtifacts,
  paginateListAssociations,
  paginateListAutoMLJobs,
  paginateListCandidates,
  paginateListCandidatesForAutoMLJob,
  paginateListCapacityReservations,
  paginateListClusterEvents,
  paginateListClusterExtensions,
  paginateListClusterExtensionVersions,
  paginateListClusterNodes,
  paginateListClusterOperations,
  paginateListClusters,
  paginateListClusterSchedulerConfigs,
  paginateListCodeRepositories,
  paginateListCompilationJobs,
  paginateListComputeQuotas,
  paginateListContexts,
  paginateListDataQualityJobDefinitions,
  paginateListDeviceFleets,
  paginateListDevices,
  paginateListDomains,
  paginateListEdgeDeploymentPlans,
  paginateListEdgePackagingJobs,
  paginateListEndpointConfigs,
  paginateListEndpoints,
  paginateListExperiments,
  paginateListFeatureGroups,
  paginateListFlowDefinitions,
  paginateListGlobalInferenceGateways,
  paginateListHumanTaskUis,
  paginateListHyperParameterTuningJobs,
  paginateListImages,
  paginateListImageVersions,
  paginateListInferenceComponents,
  paginateListInferenceExperiments,
  paginateListInferenceGateways,
  paginateListInferenceRecommendationsJobs,
  paginateListInferenceRecommendationsJobSteps,
  paginateListInferenceRouters,
  paginateListJobs,
  paginateListJobSchemaVersions,
  paginateListLabelingJobs,
  paginateListLabelingJobsForWorkteam,
  paginateListLeaderboards,
  paginateListLineageGroups,
  paginateListMlflowApps,
  paginateListMlflowTrackingServers,
  paginateListModelBiasJobDefinitions,
  paginateListModelCardExportJobs,
  paginateListModelCards,
  paginateListModelCardVersions,
  paginateListModelExplainabilityJobDefinitions,
  paginateListModelMetadata,
  paginateListModelMonitorConfigs,
  paginateListModelMonitorExecutions,
  paginateListModelPackageGroups,
  paginateListModelPackages,
  paginateListModelQualityJobDefinitions,
  paginateListModels,
  paginateListMonitoringAlertHistory,
  paginateListMonitoringAlerts,
  paginateListMonitoringExecutions,
  paginateListMonitoringSchedules,
  paginateListNotebookInstanceLifecycleConfigs,
  paginateListNotebookInstances,
  paginateListOptimizationJobs,
  paginateListPartnerApps,
  paginateListPipelineExecutions,
  paginateListPipelineExecutionSteps,
  paginateListPipelineParametersForExecution,
  paginateListPipelines,
  paginateListPipelineVersions,
  paginateListProcessingJobs,
  paginateListProjects,
  paginateListResourceCatalogs,
  paginateListSpaces,
  paginateListStageDevices,
  paginateListStudioLifecycleConfigs,
  paginateListSubscribedWorkteams,
  paginateListTags,
  paginateListTrainingJobs,
  paginateListTrainingJobsForHyperParameterTuningJob,
  paginateListTrainingPlans,
  paginateListTrainingSessions,
  paginateListTransformJobs,
  paginateListTrialComponents,
  paginateListTrials,
  paginateListUltraServersByReservedCapacity,
  paginateListUserProfiles,
  paginateListWorkforces,
  paginateListWorkteams,
  paginateQueryLineage,
  paginateSearch,
};
const waiters = {
  waitUntilEndpointDeleted,
  waitUntilEndpointInService,
  waitUntilImageCreated,
  waitUntilImageDeleted,
  waitUntilImageUpdated,
  waitUntilImageVersionCreated,
  waitUntilImageVersionDeleted,
  waitUntilNotebookInstanceDeleted,
  waitUntilNotebookInstanceInService,
  waitUntilNotebookInstanceStopped,
  waitUntilProcessingJobCompletedOrStopped,
  waitUntilTrainingJobCompletedOrStopped,
  waitUntilTransformJobCompletedOrStopped,
};

/**
 * @public
 */
export interface SageMakerRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface SageMaker {
  /**
   * @see {@link AddAssociationCommand}
   */
  addAssociation(
    args: AddAssociationCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<AddAssociationCommandOutput>;
  addAssociation(
    args: AddAssociationCommandInput,
    cb: (err: any, data?: AddAssociationCommandOutput) => void
  ): void;
  addAssociation(
    args: AddAssociationCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: AddAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link AddCandidateCommand}
   */
  addCandidate(
    args: AddCandidateCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<AddCandidateCommandOutput>;
  addCandidate(
    args: AddCandidateCommandInput,
    cb: (err: any, data?: AddCandidateCommandOutput) => void
  ): void;
  addCandidate(
    args: AddCandidateCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: AddCandidateCommandOutput) => void
  ): void;

  /**
   * @see {@link AddInferenceGatewayCommand}
   */
  addInferenceGateway(
    args: AddInferenceGatewayCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<AddInferenceGatewayCommandOutput>;
  addInferenceGateway(
    args: AddInferenceGatewayCommandInput,
    cb: (err: any, data?: AddInferenceGatewayCommandOutput) => void
  ): void;
  addInferenceGateway(
    args: AddInferenceGatewayCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: AddInferenceGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link AddTagsCommand}
   */
  addTags(
    args: AddTagsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<AddTagsCommandOutput>;
  addTags(
    args: AddTagsCommandInput,
    cb: (err: any, data?: AddTagsCommandOutput) => void
  ): void;
  addTags(
    args: AddTagsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: AddTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTrialComponentCommand}
   */
  associateTrialComponent(
    args: AssociateTrialComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<AssociateTrialComponentCommandOutput>;
  associateTrialComponent(
    args: AssociateTrialComponentCommandInput,
    cb: (err: any, data?: AssociateTrialComponentCommandOutput) => void
  ): void;
  associateTrialComponent(
    args: AssociateTrialComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: AssociateTrialComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachClusterNodeNetworkInterfaceCommand}
   */
  attachClusterNodeNetworkInterface(
    args: AttachClusterNodeNetworkInterfaceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<AttachClusterNodeNetworkInterfaceCommandOutput>;
  attachClusterNodeNetworkInterface(
    args: AttachClusterNodeNetworkInterfaceCommandInput,
    cb: (err: any, data?: AttachClusterNodeNetworkInterfaceCommandOutput) => void
  ): void;
  attachClusterNodeNetworkInterface(
    args: AttachClusterNodeNetworkInterfaceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: AttachClusterNodeNetworkInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachClusterNodeVolumeCommand}
   */
  attachClusterNodeVolume(
    args: AttachClusterNodeVolumeCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<AttachClusterNodeVolumeCommandOutput>;
  attachClusterNodeVolume(
    args: AttachClusterNodeVolumeCommandInput,
    cb: (err: any, data?: AttachClusterNodeVolumeCommandOutput) => void
  ): void;
  attachClusterNodeVolume(
    args: AttachClusterNodeVolumeCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: AttachClusterNodeVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchAddClusterNodesCommand}
   */
  batchAddClusterNodes(
    args: BatchAddClusterNodesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<BatchAddClusterNodesCommandOutput>;
  batchAddClusterNodes(
    args: BatchAddClusterNodesCommandInput,
    cb: (err: any, data?: BatchAddClusterNodesCommandOutput) => void
  ): void;
  batchAddClusterNodes(
    args: BatchAddClusterNodesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: BatchAddClusterNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDeleteClusterNodesCommand}
   */
  batchDeleteClusterNodes(
    args: BatchDeleteClusterNodesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<BatchDeleteClusterNodesCommandOutput>;
  batchDeleteClusterNodes(
    args: BatchDeleteClusterNodesCommandInput,
    cb: (err: any, data?: BatchDeleteClusterNodesCommandOutput) => void
  ): void;
  batchDeleteClusterNodes(
    args: BatchDeleteClusterNodesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: BatchDeleteClusterNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchDescribeModelPackageCommand}
   */
  batchDescribeModelPackage(
    args: BatchDescribeModelPackageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<BatchDescribeModelPackageCommandOutput>;
  batchDescribeModelPackage(
    args: BatchDescribeModelPackageCommandInput,
    cb: (err: any, data?: BatchDescribeModelPackageCommandOutput) => void
  ): void;
  batchDescribeModelPackage(
    args: BatchDescribeModelPackageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: BatchDescribeModelPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchRebootClusterNodesCommand}
   */
  batchRebootClusterNodes(
    args: BatchRebootClusterNodesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<BatchRebootClusterNodesCommandOutput>;
  batchRebootClusterNodes(
    args: BatchRebootClusterNodesCommandInput,
    cb: (err: any, data?: BatchRebootClusterNodesCommandOutput) => void
  ): void;
  batchRebootClusterNodes(
    args: BatchRebootClusterNodesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: BatchRebootClusterNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchReplaceClusterNodesCommand}
   */
  batchReplaceClusterNodes(
    args: BatchReplaceClusterNodesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<BatchReplaceClusterNodesCommandOutput>;
  batchReplaceClusterNodes(
    args: BatchReplaceClusterNodesCommandInput,
    cb: (err: any, data?: BatchReplaceClusterNodesCommandOutput) => void
  ): void;
  batchReplaceClusterNodes(
    args: BatchReplaceClusterNodesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: BatchReplaceClusterNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateActionCommand}
   */
  createAction(
    args: CreateActionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateActionCommandOutput>;
  createAction(
    args: CreateActionCommandInput,
    cb: (err: any, data?: CreateActionCommandOutput) => void
  ): void;
  createAction(
    args: CreateActionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateActionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAIBenchmarkJobCommand}
   */
  createAIBenchmarkJob(
    args: CreateAIBenchmarkJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAIBenchmarkJobCommandOutput>;
  createAIBenchmarkJob(
    args: CreateAIBenchmarkJobCommandInput,
    cb: (err: any, data?: CreateAIBenchmarkJobCommandOutput) => void
  ): void;
  createAIBenchmarkJob(
    args: CreateAIBenchmarkJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAIBenchmarkJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAIRecommendationJobCommand}
   */
  createAIRecommendationJob(
    args: CreateAIRecommendationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAIRecommendationJobCommandOutput>;
  createAIRecommendationJob(
    args: CreateAIRecommendationJobCommandInput,
    cb: (err: any, data?: CreateAIRecommendationJobCommandOutput) => void
  ): void;
  createAIRecommendationJob(
    args: CreateAIRecommendationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAIRecommendationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAIWorkloadConfigCommand}
   */
  createAIWorkloadConfig(
    args: CreateAIWorkloadConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAIWorkloadConfigCommandOutput>;
  createAIWorkloadConfig(
    args: CreateAIWorkloadConfigCommandInput,
    cb: (err: any, data?: CreateAIWorkloadConfigCommandOutput) => void
  ): void;
  createAIWorkloadConfig(
    args: CreateAIWorkloadConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAIWorkloadConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAlgorithmCommand}
   */
  createAlgorithm(
    args: CreateAlgorithmCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAlgorithmCommandOutput>;
  createAlgorithm(
    args: CreateAlgorithmCommandInput,
    cb: (err: any, data?: CreateAlgorithmCommandOutput) => void
  ): void;
  createAlgorithm(
    args: CreateAlgorithmCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAlgorithmCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAppCommand}
   */
  createApp(
    args: CreateAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAppCommandOutput>;
  createApp(
    args: CreateAppCommandInput,
    cb: (err: any, data?: CreateAppCommandOutput) => void
  ): void;
  createApp(
    args: CreateAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAppCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAppImageConfigCommand}
   */
  createAppImageConfig(
    args: CreateAppImageConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAppImageConfigCommandOutput>;
  createAppImageConfig(
    args: CreateAppImageConfigCommandInput,
    cb: (err: any, data?: CreateAppImageConfigCommandOutput) => void
  ): void;
  createAppImageConfig(
    args: CreateAppImageConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAppImageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateArtifactCommand}
   */
  createArtifact(
    args: CreateArtifactCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateArtifactCommandOutput>;
  createArtifact(
    args: CreateArtifactCommandInput,
    cb: (err: any, data?: CreateArtifactCommandOutput) => void
  ): void;
  createArtifact(
    args: CreateArtifactCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateArtifactCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAutoMLJobCommand}
   */
  createAutoMLJob(
    args: CreateAutoMLJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAutoMLJobCommandOutput>;
  createAutoMLJob(
    args: CreateAutoMLJobCommandInput,
    cb: (err: any, data?: CreateAutoMLJobCommandOutput) => void
  ): void;
  createAutoMLJob(
    args: CreateAutoMLJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAutoMLJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAutoMLJobV2Command}
   */
  createAutoMLJobV2(
    args: CreateAutoMLJobV2CommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateAutoMLJobV2CommandOutput>;
  createAutoMLJobV2(
    args: CreateAutoMLJobV2CommandInput,
    cb: (err: any, data?: CreateAutoMLJobV2CommandOutput) => void
  ): void;
  createAutoMLJobV2(
    args: CreateAutoMLJobV2CommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateAutoMLJobV2CommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClusterCommand}
   */
  createCluster(
    args: CreateClusterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateClusterCommandOutput>;
  createCluster(
    args: CreateClusterCommandInput,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;
  createCluster(
    args: CreateClusterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClusterExtensionCommand}
   */
  createClusterExtension(
    args: CreateClusterExtensionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateClusterExtensionCommandOutput>;
  createClusterExtension(
    args: CreateClusterExtensionCommandInput,
    cb: (err: any, data?: CreateClusterExtensionCommandOutput) => void
  ): void;
  createClusterExtension(
    args: CreateClusterExtensionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateClusterExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClusterSchedulerConfigCommand}
   */
  createClusterSchedulerConfig(
    args: CreateClusterSchedulerConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateClusterSchedulerConfigCommandOutput>;
  createClusterSchedulerConfig(
    args: CreateClusterSchedulerConfigCommandInput,
    cb: (err: any, data?: CreateClusterSchedulerConfigCommandOutput) => void
  ): void;
  createClusterSchedulerConfig(
    args: CreateClusterSchedulerConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateClusterSchedulerConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCodeRepositoryCommand}
   */
  createCodeRepository(
    args: CreateCodeRepositoryCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateCodeRepositoryCommandOutput>;
  createCodeRepository(
    args: CreateCodeRepositoryCommandInput,
    cb: (err: any, data?: CreateCodeRepositoryCommandOutput) => void
  ): void;
  createCodeRepository(
    args: CreateCodeRepositoryCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateCodeRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCompilationJobCommand}
   */
  createCompilationJob(
    args: CreateCompilationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateCompilationJobCommandOutput>;
  createCompilationJob(
    args: CreateCompilationJobCommandInput,
    cb: (err: any, data?: CreateCompilationJobCommandOutput) => void
  ): void;
  createCompilationJob(
    args: CreateCompilationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateCompilationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateComputeQuotaCommand}
   */
  createComputeQuota(
    args: CreateComputeQuotaCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateComputeQuotaCommandOutput>;
  createComputeQuota(
    args: CreateComputeQuotaCommandInput,
    cb: (err: any, data?: CreateComputeQuotaCommandOutput) => void
  ): void;
  createComputeQuota(
    args: CreateComputeQuotaCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateComputeQuotaCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContextCommand}
   */
  createContext(
    args: CreateContextCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateContextCommandOutput>;
  createContext(
    args: CreateContextCommandInput,
    cb: (err: any, data?: CreateContextCommandOutput) => void
  ): void;
  createContext(
    args: CreateContextCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateContextCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataQualityJobDefinitionCommand}
   */
  createDataQualityJobDefinition(
    args: CreateDataQualityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateDataQualityJobDefinitionCommandOutput>;
  createDataQualityJobDefinition(
    args: CreateDataQualityJobDefinitionCommandInput,
    cb: (err: any, data?: CreateDataQualityJobDefinitionCommandOutput) => void
  ): void;
  createDataQualityJobDefinition(
    args: CreateDataQualityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateDataQualityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDeviceFleetCommand}
   */
  createDeviceFleet(
    args: CreateDeviceFleetCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateDeviceFleetCommandOutput>;
  createDeviceFleet(
    args: CreateDeviceFleetCommandInput,
    cb: (err: any, data?: CreateDeviceFleetCommandOutput) => void
  ): void;
  createDeviceFleet(
    args: CreateDeviceFleetCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateDeviceFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDomainCommand}
   */
  createDomain(
    args: CreateDomainCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateDomainCommandOutput>;
  createDomain(
    args: CreateDomainCommandInput,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;
  createDomain(
    args: CreateDomainCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEdgeDeploymentPlanCommand}
   */
  createEdgeDeploymentPlan(
    args: CreateEdgeDeploymentPlanCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateEdgeDeploymentPlanCommandOutput>;
  createEdgeDeploymentPlan(
    args: CreateEdgeDeploymentPlanCommandInput,
    cb: (err: any, data?: CreateEdgeDeploymentPlanCommandOutput) => void
  ): void;
  createEdgeDeploymentPlan(
    args: CreateEdgeDeploymentPlanCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateEdgeDeploymentPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEdgeDeploymentStageCommand}
   */
  createEdgeDeploymentStage(
    args: CreateEdgeDeploymentStageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateEdgeDeploymentStageCommandOutput>;
  createEdgeDeploymentStage(
    args: CreateEdgeDeploymentStageCommandInput,
    cb: (err: any, data?: CreateEdgeDeploymentStageCommandOutput) => void
  ): void;
  createEdgeDeploymentStage(
    args: CreateEdgeDeploymentStageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateEdgeDeploymentStageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEdgePackagingJobCommand}
   */
  createEdgePackagingJob(
    args: CreateEdgePackagingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateEdgePackagingJobCommandOutput>;
  createEdgePackagingJob(
    args: CreateEdgePackagingJobCommandInput,
    cb: (err: any, data?: CreateEdgePackagingJobCommandOutput) => void
  ): void;
  createEdgePackagingJob(
    args: CreateEdgePackagingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateEdgePackagingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEndpointCommand}
   */
  createEndpoint(
    args: CreateEndpointCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateEndpointCommandOutput>;
  createEndpoint(
    args: CreateEndpointCommandInput,
    cb: (err: any, data?: CreateEndpointCommandOutput) => void
  ): void;
  createEndpoint(
    args: CreateEndpointCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEndpointConfigCommand}
   */
  createEndpointConfig(
    args: CreateEndpointConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateEndpointConfigCommandOutput>;
  createEndpointConfig(
    args: CreateEndpointConfigCommandInput,
    cb: (err: any, data?: CreateEndpointConfigCommandOutput) => void
  ): void;
  createEndpointConfig(
    args: CreateEndpointConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateEndpointConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateExperimentCommand}
   */
  createExperiment(
    args: CreateExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateExperimentCommandOutput>;
  createExperiment(
    args: CreateExperimentCommandInput,
    cb: (err: any, data?: CreateExperimentCommandOutput) => void
  ): void;
  createExperiment(
    args: CreateExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFeatureGroupCommand}
   */
  createFeatureGroup(
    args: CreateFeatureGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateFeatureGroupCommandOutput>;
  createFeatureGroup(
    args: CreateFeatureGroupCommandInput,
    cb: (err: any, data?: CreateFeatureGroupCommandOutput) => void
  ): void;
  createFeatureGroup(
    args: CreateFeatureGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateFeatureGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFlowDefinitionCommand}
   */
  createFlowDefinition(
    args: CreateFlowDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateFlowDefinitionCommandOutput>;
  createFlowDefinition(
    args: CreateFlowDefinitionCommandInput,
    cb: (err: any, data?: CreateFlowDefinitionCommandOutput) => void
  ): void;
  createFlowDefinition(
    args: CreateFlowDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateFlowDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGlobalInferenceGatewayCommand}
   */
  createGlobalInferenceGateway(
    args: CreateGlobalInferenceGatewayCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateGlobalInferenceGatewayCommandOutput>;
  createGlobalInferenceGateway(
    args: CreateGlobalInferenceGatewayCommandInput,
    cb: (err: any, data?: CreateGlobalInferenceGatewayCommandOutput) => void
  ): void;
  createGlobalInferenceGateway(
    args: CreateGlobalInferenceGatewayCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateGlobalInferenceGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHubCommand}
   */
  createHub(
    args: CreateHubCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateHubCommandOutput>;
  createHub(
    args: CreateHubCommandInput,
    cb: (err: any, data?: CreateHubCommandOutput) => void
  ): void;
  createHub(
    args: CreateHubCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateHubCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHubContentPresignedUrlsCommand}
   */
  createHubContentPresignedUrls(
    args: CreateHubContentPresignedUrlsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateHubContentPresignedUrlsCommandOutput>;
  createHubContentPresignedUrls(
    args: CreateHubContentPresignedUrlsCommandInput,
    cb: (err: any, data?: CreateHubContentPresignedUrlsCommandOutput) => void
  ): void;
  createHubContentPresignedUrls(
    args: CreateHubContentPresignedUrlsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateHubContentPresignedUrlsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHubContentReferenceCommand}
   */
  createHubContentReference(
    args: CreateHubContentReferenceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateHubContentReferenceCommandOutput>;
  createHubContentReference(
    args: CreateHubContentReferenceCommandInput,
    cb: (err: any, data?: CreateHubContentReferenceCommandOutput) => void
  ): void;
  createHubContentReference(
    args: CreateHubContentReferenceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateHubContentReferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHumanTaskUiCommand}
   */
  createHumanTaskUi(
    args: CreateHumanTaskUiCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateHumanTaskUiCommandOutput>;
  createHumanTaskUi(
    args: CreateHumanTaskUiCommandInput,
    cb: (err: any, data?: CreateHumanTaskUiCommandOutput) => void
  ): void;
  createHumanTaskUi(
    args: CreateHumanTaskUiCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateHumanTaskUiCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHyperParameterTuningJobCommand}
   */
  createHyperParameterTuningJob(
    args: CreateHyperParameterTuningJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateHyperParameterTuningJobCommandOutput>;
  createHyperParameterTuningJob(
    args: CreateHyperParameterTuningJobCommandInput,
    cb: (err: any, data?: CreateHyperParameterTuningJobCommandOutput) => void
  ): void;
  createHyperParameterTuningJob(
    args: CreateHyperParameterTuningJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateHyperParameterTuningJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImageCommand}
   */
  createImage(
    args: CreateImageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateImageCommandOutput>;
  createImage(
    args: CreateImageCommandInput,
    cb: (err: any, data?: CreateImageCommandOutput) => void
  ): void;
  createImage(
    args: CreateImageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImageVersionCommand}
   */
  createImageVersion(
    args: CreateImageVersionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateImageVersionCommandOutput>;
  createImageVersion(
    args: CreateImageVersionCommandInput,
    cb: (err: any, data?: CreateImageVersionCommandOutput) => void
  ): void;
  createImageVersion(
    args: CreateImageVersionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateImageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInferenceComponentCommand}
   */
  createInferenceComponent(
    args: CreateInferenceComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateInferenceComponentCommandOutput>;
  createInferenceComponent(
    args: CreateInferenceComponentCommandInput,
    cb: (err: any, data?: CreateInferenceComponentCommandOutput) => void
  ): void;
  createInferenceComponent(
    args: CreateInferenceComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateInferenceComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInferenceExperimentCommand}
   */
  createInferenceExperiment(
    args: CreateInferenceExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateInferenceExperimentCommandOutput>;
  createInferenceExperiment(
    args: CreateInferenceExperimentCommandInput,
    cb: (err: any, data?: CreateInferenceExperimentCommandOutput) => void
  ): void;
  createInferenceExperiment(
    args: CreateInferenceExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateInferenceExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInferenceRecommendationsJobCommand}
   */
  createInferenceRecommendationsJob(
    args: CreateInferenceRecommendationsJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateInferenceRecommendationsJobCommandOutput>;
  createInferenceRecommendationsJob(
    args: CreateInferenceRecommendationsJobCommandInput,
    cb: (err: any, data?: CreateInferenceRecommendationsJobCommandOutput) => void
  ): void;
  createInferenceRecommendationsJob(
    args: CreateInferenceRecommendationsJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateInferenceRecommendationsJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInferenceRouterCommand}
   */
  createInferenceRouter(
    args: CreateInferenceRouterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateInferenceRouterCommandOutput>;
  createInferenceRouter(
    args: CreateInferenceRouterCommandInput,
    cb: (err: any, data?: CreateInferenceRouterCommandOutput) => void
  ): void;
  createInferenceRouter(
    args: CreateInferenceRouterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateInferenceRouterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateJobCommand}
   */
  createJob(
    args: CreateJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateJobCommandOutput>;
  createJob(
    args: CreateJobCommandInput,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;
  createJob(
    args: CreateJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLabelingJobCommand}
   */
  createLabelingJob(
    args: CreateLabelingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateLabelingJobCommandOutput>;
  createLabelingJob(
    args: CreateLabelingJobCommandInput,
    cb: (err: any, data?: CreateLabelingJobCommandOutput) => void
  ): void;
  createLabelingJob(
    args: CreateLabelingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateLabelingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLeaderboardCommand}
   */
  createLeaderboard(
    args: CreateLeaderboardCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateLeaderboardCommandOutput>;
  createLeaderboard(
    args: CreateLeaderboardCommandInput,
    cb: (err: any, data?: CreateLeaderboardCommandOutput) => void
  ): void;
  createLeaderboard(
    args: CreateLeaderboardCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateLeaderboardCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMlflowAppCommand}
   */
  createMlflowApp(
    args: CreateMlflowAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateMlflowAppCommandOutput>;
  createMlflowApp(
    args: CreateMlflowAppCommandInput,
    cb: (err: any, data?: CreateMlflowAppCommandOutput) => void
  ): void;
  createMlflowApp(
    args: CreateMlflowAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateMlflowAppCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMlflowTrackingServerCommand}
   */
  createMlflowTrackingServer(
    args: CreateMlflowTrackingServerCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateMlflowTrackingServerCommandOutput>;
  createMlflowTrackingServer(
    args: CreateMlflowTrackingServerCommandInput,
    cb: (err: any, data?: CreateMlflowTrackingServerCommandOutput) => void
  ): void;
  createMlflowTrackingServer(
    args: CreateMlflowTrackingServerCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateMlflowTrackingServerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelCommand}
   */
  createModel(
    args: CreateModelCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelCommandOutput>;
  createModel(
    args: CreateModelCommandInput,
    cb: (err: any, data?: CreateModelCommandOutput) => void
  ): void;
  createModel(
    args: CreateModelCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelBiasJobDefinitionCommand}
   */
  createModelBiasJobDefinition(
    args: CreateModelBiasJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelBiasJobDefinitionCommandOutput>;
  createModelBiasJobDefinition(
    args: CreateModelBiasJobDefinitionCommandInput,
    cb: (err: any, data?: CreateModelBiasJobDefinitionCommandOutput) => void
  ): void;
  createModelBiasJobDefinition(
    args: CreateModelBiasJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelBiasJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelCardCommand}
   */
  createModelCard(
    args: CreateModelCardCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelCardCommandOutput>;
  createModelCard(
    args: CreateModelCardCommandInput,
    cb: (err: any, data?: CreateModelCardCommandOutput) => void
  ): void;
  createModelCard(
    args: CreateModelCardCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelCardCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelCardExportJobCommand}
   */
  createModelCardExportJob(
    args: CreateModelCardExportJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelCardExportJobCommandOutput>;
  createModelCardExportJob(
    args: CreateModelCardExportJobCommandInput,
    cb: (err: any, data?: CreateModelCardExportJobCommandOutput) => void
  ): void;
  createModelCardExportJob(
    args: CreateModelCardExportJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelCardExportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelExplainabilityJobDefinitionCommand}
   */
  createModelExplainabilityJobDefinition(
    args: CreateModelExplainabilityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelExplainabilityJobDefinitionCommandOutput>;
  createModelExplainabilityJobDefinition(
    args: CreateModelExplainabilityJobDefinitionCommandInput,
    cb: (err: any, data?: CreateModelExplainabilityJobDefinitionCommandOutput) => void
  ): void;
  createModelExplainabilityJobDefinition(
    args: CreateModelExplainabilityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelExplainabilityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelMonitorConfigCommand}
   */
  createModelMonitorConfig(
    args: CreateModelMonitorConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelMonitorConfigCommandOutput>;
  createModelMonitorConfig(
    args: CreateModelMonitorConfigCommandInput,
    cb: (err: any, data?: CreateModelMonitorConfigCommandOutput) => void
  ): void;
  createModelMonitorConfig(
    args: CreateModelMonitorConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelMonitorConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelPackageCommand}
   */
  createModelPackage(): Promise<CreateModelPackageCommandOutput>;
  createModelPackage(
    args: CreateModelPackageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelPackageCommandOutput>;
  createModelPackage(
    args: CreateModelPackageCommandInput,
    cb: (err: any, data?: CreateModelPackageCommandOutput) => void
  ): void;
  createModelPackage(
    args: CreateModelPackageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelPackageGroupCommand}
   */
  createModelPackageGroup(
    args: CreateModelPackageGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelPackageGroupCommandOutput>;
  createModelPackageGroup(
    args: CreateModelPackageGroupCommandInput,
    cb: (err: any, data?: CreateModelPackageGroupCommandOutput) => void
  ): void;
  createModelPackageGroup(
    args: CreateModelPackageGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelPackageGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateModelQualityJobDefinitionCommand}
   */
  createModelQualityJobDefinition(
    args: CreateModelQualityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateModelQualityJobDefinitionCommandOutput>;
  createModelQualityJobDefinition(
    args: CreateModelQualityJobDefinitionCommandInput,
    cb: (err: any, data?: CreateModelQualityJobDefinitionCommandOutput) => void
  ): void;
  createModelQualityJobDefinition(
    args: CreateModelQualityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateModelQualityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMonitoringScheduleCommand}
   */
  createMonitoringSchedule(
    args: CreateMonitoringScheduleCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateMonitoringScheduleCommandOutput>;
  createMonitoringSchedule(
    args: CreateMonitoringScheduleCommandInput,
    cb: (err: any, data?: CreateMonitoringScheduleCommandOutput) => void
  ): void;
  createMonitoringSchedule(
    args: CreateMonitoringScheduleCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateMonitoringScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNotebookInstanceCommand}
   */
  createNotebookInstance(
    args: CreateNotebookInstanceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateNotebookInstanceCommandOutput>;
  createNotebookInstance(
    args: CreateNotebookInstanceCommandInput,
    cb: (err: any, data?: CreateNotebookInstanceCommandOutput) => void
  ): void;
  createNotebookInstance(
    args: CreateNotebookInstanceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateNotebookInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNotebookInstanceLifecycleConfigCommand}
   */
  createNotebookInstanceLifecycleConfig(
    args: CreateNotebookInstanceLifecycleConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateNotebookInstanceLifecycleConfigCommandOutput>;
  createNotebookInstanceLifecycleConfig(
    args: CreateNotebookInstanceLifecycleConfigCommandInput,
    cb: (err: any, data?: CreateNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;
  createNotebookInstanceLifecycleConfig(
    args: CreateNotebookInstanceLifecycleConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOptimizationJobCommand}
   */
  createOptimizationJob(
    args: CreateOptimizationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateOptimizationJobCommandOutput>;
  createOptimizationJob(
    args: CreateOptimizationJobCommandInput,
    cb: (err: any, data?: CreateOptimizationJobCommandOutput) => void
  ): void;
  createOptimizationJob(
    args: CreateOptimizationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateOptimizationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePartnerAppCommand}
   */
  createPartnerApp(
    args: CreatePartnerAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreatePartnerAppCommandOutput>;
  createPartnerApp(
    args: CreatePartnerAppCommandInput,
    cb: (err: any, data?: CreatePartnerAppCommandOutput) => void
  ): void;
  createPartnerApp(
    args: CreatePartnerAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreatePartnerAppCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePartnerAppPresignedUrlCommand}
   */
  createPartnerAppPresignedUrl(
    args: CreatePartnerAppPresignedUrlCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreatePartnerAppPresignedUrlCommandOutput>;
  createPartnerAppPresignedUrl(
    args: CreatePartnerAppPresignedUrlCommandInput,
    cb: (err: any, data?: CreatePartnerAppPresignedUrlCommandOutput) => void
  ): void;
  createPartnerAppPresignedUrl(
    args: CreatePartnerAppPresignedUrlCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreatePartnerAppPresignedUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePipelineCommand}
   */
  createPipeline(
    args: CreatePipelineCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreatePipelineCommandOutput>;
  createPipeline(
    args: CreatePipelineCommandInput,
    cb: (err: any, data?: CreatePipelineCommandOutput) => void
  ): void;
  createPipeline(
    args: CreatePipelineCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreatePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePresignedDomainUrlCommand}
   */
  createPresignedDomainUrl(
    args: CreatePresignedDomainUrlCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreatePresignedDomainUrlCommandOutput>;
  createPresignedDomainUrl(
    args: CreatePresignedDomainUrlCommandInput,
    cb: (err: any, data?: CreatePresignedDomainUrlCommandOutput) => void
  ): void;
  createPresignedDomainUrl(
    args: CreatePresignedDomainUrlCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreatePresignedDomainUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePresignedMlflowAppUrlCommand}
   */
  createPresignedMlflowAppUrl(
    args: CreatePresignedMlflowAppUrlCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreatePresignedMlflowAppUrlCommandOutput>;
  createPresignedMlflowAppUrl(
    args: CreatePresignedMlflowAppUrlCommandInput,
    cb: (err: any, data?: CreatePresignedMlflowAppUrlCommandOutput) => void
  ): void;
  createPresignedMlflowAppUrl(
    args: CreatePresignedMlflowAppUrlCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreatePresignedMlflowAppUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePresignedMlflowTrackingServerUrlCommand}
   */
  createPresignedMlflowTrackingServerUrl(
    args: CreatePresignedMlflowTrackingServerUrlCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreatePresignedMlflowTrackingServerUrlCommandOutput>;
  createPresignedMlflowTrackingServerUrl(
    args: CreatePresignedMlflowTrackingServerUrlCommandInput,
    cb: (err: any, data?: CreatePresignedMlflowTrackingServerUrlCommandOutput) => void
  ): void;
  createPresignedMlflowTrackingServerUrl(
    args: CreatePresignedMlflowTrackingServerUrlCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreatePresignedMlflowTrackingServerUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePresignedNotebookInstanceUrlCommand}
   */
  createPresignedNotebookInstanceUrl(
    args: CreatePresignedNotebookInstanceUrlCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreatePresignedNotebookInstanceUrlCommandOutput>;
  createPresignedNotebookInstanceUrl(
    args: CreatePresignedNotebookInstanceUrlCommandInput,
    cb: (err: any, data?: CreatePresignedNotebookInstanceUrlCommandOutput) => void
  ): void;
  createPresignedNotebookInstanceUrl(
    args: CreatePresignedNotebookInstanceUrlCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreatePresignedNotebookInstanceUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProcessingJobCommand}
   */
  createProcessingJob(
    args: CreateProcessingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateProcessingJobCommandOutput>;
  createProcessingJob(
    args: CreateProcessingJobCommandInput,
    cb: (err: any, data?: CreateProcessingJobCommandOutput) => void
  ): void;
  createProcessingJob(
    args: CreateProcessingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateProcessingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProjectCommand}
   */
  createProject(
    args: CreateProjectCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateProjectCommandOutput>;
  createProject(
    args: CreateProjectCommandInput,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;
  createProject(
    args: CreateProjectCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSpaceCommand}
   */
  createSpace(
    args: CreateSpaceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateSpaceCommandOutput>;
  createSpace(
    args: CreateSpaceCommandInput,
    cb: (err: any, data?: CreateSpaceCommandOutput) => void
  ): void;
  createSpace(
    args: CreateSpaceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateSpaceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStudioLifecycleConfigCommand}
   */
  createStudioLifecycleConfig(
    args: CreateStudioLifecycleConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateStudioLifecycleConfigCommandOutput>;
  createStudioLifecycleConfig(
    args: CreateStudioLifecycleConfigCommandInput,
    cb: (err: any, data?: CreateStudioLifecycleConfigCommandOutput) => void
  ): void;
  createStudioLifecycleConfig(
    args: CreateStudioLifecycleConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateStudioLifecycleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrainingJobCommand}
   */
  createTrainingJob(
    args: CreateTrainingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateTrainingJobCommandOutput>;
  createTrainingJob(
    args: CreateTrainingJobCommandInput,
    cb: (err: any, data?: CreateTrainingJobCommandOutput) => void
  ): void;
  createTrainingJob(
    args: CreateTrainingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateTrainingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrainingPlanCommand}
   */
  createTrainingPlan(
    args: CreateTrainingPlanCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateTrainingPlanCommandOutput>;
  createTrainingPlan(
    args: CreateTrainingPlanCommandInput,
    cb: (err: any, data?: CreateTrainingPlanCommandOutput) => void
  ): void;
  createTrainingPlan(
    args: CreateTrainingPlanCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateTrainingPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrainingSessionCommand}
   */
  createTrainingSession(
    args: CreateTrainingSessionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateTrainingSessionCommandOutput>;
  createTrainingSession(
    args: CreateTrainingSessionCommandInput,
    cb: (err: any, data?: CreateTrainingSessionCommandOutput) => void
  ): void;
  createTrainingSession(
    args: CreateTrainingSessionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateTrainingSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransformJobCommand}
   */
  createTransformJob(
    args: CreateTransformJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateTransformJobCommandOutput>;
  createTransformJob(
    args: CreateTransformJobCommandInput,
    cb: (err: any, data?: CreateTransformJobCommandOutput) => void
  ): void;
  createTransformJob(
    args: CreateTransformJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateTransformJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrialCommand}
   */
  createTrial(
    args: CreateTrialCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateTrialCommandOutput>;
  createTrial(
    args: CreateTrialCommandInput,
    cb: (err: any, data?: CreateTrialCommandOutput) => void
  ): void;
  createTrial(
    args: CreateTrialCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateTrialCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrialComponentCommand}
   */
  createTrialComponent(
    args: CreateTrialComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateTrialComponentCommandOutput>;
  createTrialComponent(
    args: CreateTrialComponentCommandInput,
    cb: (err: any, data?: CreateTrialComponentCommandOutput) => void
  ): void;
  createTrialComponent(
    args: CreateTrialComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateTrialComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserProfileCommand}
   */
  createUserProfile(
    args: CreateUserProfileCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateUserProfileCommandOutput>;
  createUserProfile(
    args: CreateUserProfileCommandInput,
    cb: (err: any, data?: CreateUserProfileCommandOutput) => void
  ): void;
  createUserProfile(
    args: CreateUserProfileCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateUserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkforceCommand}
   */
  createWorkforce(
    args: CreateWorkforceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateWorkforceCommandOutput>;
  createWorkforce(
    args: CreateWorkforceCommandInput,
    cb: (err: any, data?: CreateWorkforceCommandOutput) => void
  ): void;
  createWorkforce(
    args: CreateWorkforceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateWorkforceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkteamCommand}
   */
  createWorkteam(
    args: CreateWorkteamCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<CreateWorkteamCommandOutput>;
  createWorkteam(
    args: CreateWorkteamCommandInput,
    cb: (err: any, data?: CreateWorkteamCommandOutput) => void
  ): void;
  createWorkteam(
    args: CreateWorkteamCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: CreateWorkteamCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteActionCommand}
   */
  deleteAction(
    args: DeleteActionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteActionCommandOutput>;
  deleteAction(
    args: DeleteActionCommandInput,
    cb: (err: any, data?: DeleteActionCommandOutput) => void
  ): void;
  deleteAction(
    args: DeleteActionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAIBenchmarkJobCommand}
   */
  deleteAIBenchmarkJob(
    args: DeleteAIBenchmarkJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteAIBenchmarkJobCommandOutput>;
  deleteAIBenchmarkJob(
    args: DeleteAIBenchmarkJobCommandInput,
    cb: (err: any, data?: DeleteAIBenchmarkJobCommandOutput) => void
  ): void;
  deleteAIBenchmarkJob(
    args: DeleteAIBenchmarkJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteAIBenchmarkJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAIRecommendationJobCommand}
   */
  deleteAIRecommendationJob(
    args: DeleteAIRecommendationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteAIRecommendationJobCommandOutput>;
  deleteAIRecommendationJob(
    args: DeleteAIRecommendationJobCommandInput,
    cb: (err: any, data?: DeleteAIRecommendationJobCommandOutput) => void
  ): void;
  deleteAIRecommendationJob(
    args: DeleteAIRecommendationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteAIRecommendationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAIWorkloadConfigCommand}
   */
  deleteAIWorkloadConfig(
    args: DeleteAIWorkloadConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteAIWorkloadConfigCommandOutput>;
  deleteAIWorkloadConfig(
    args: DeleteAIWorkloadConfigCommandInput,
    cb: (err: any, data?: DeleteAIWorkloadConfigCommandOutput) => void
  ): void;
  deleteAIWorkloadConfig(
    args: DeleteAIWorkloadConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteAIWorkloadConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAlgorithmCommand}
   */
  deleteAlgorithm(
    args: DeleteAlgorithmCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteAlgorithmCommandOutput>;
  deleteAlgorithm(
    args: DeleteAlgorithmCommandInput,
    cb: (err: any, data?: DeleteAlgorithmCommandOutput) => void
  ): void;
  deleteAlgorithm(
    args: DeleteAlgorithmCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteAlgorithmCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAppCommand}
   */
  deleteApp(
    args: DeleteAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteAppCommandOutput>;
  deleteApp(
    args: DeleteAppCommandInput,
    cb: (err: any, data?: DeleteAppCommandOutput) => void
  ): void;
  deleteApp(
    args: DeleteAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAppImageConfigCommand}
   */
  deleteAppImageConfig(
    args: DeleteAppImageConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteAppImageConfigCommandOutput>;
  deleteAppImageConfig(
    args: DeleteAppImageConfigCommandInput,
    cb: (err: any, data?: DeleteAppImageConfigCommandOutput) => void
  ): void;
  deleteAppImageConfig(
    args: DeleteAppImageConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteAppImageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteArtifactCommand}
   */
  deleteArtifact(): Promise<DeleteArtifactCommandOutput>;
  deleteArtifact(
    args: DeleteArtifactCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteArtifactCommandOutput>;
  deleteArtifact(
    args: DeleteArtifactCommandInput,
    cb: (err: any, data?: DeleteArtifactCommandOutput) => void
  ): void;
  deleteArtifact(
    args: DeleteArtifactCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteArtifactCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssociationCommand}
   */
  deleteAssociation(
    args: DeleteAssociationCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteAssociationCommandOutput>;
  deleteAssociation(
    args: DeleteAssociationCommandInput,
    cb: (err: any, data?: DeleteAssociationCommandOutput) => void
  ): void;
  deleteAssociation(
    args: DeleteAssociationCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCandidateCommand}
   */
  deleteCandidate(
    args: DeleteCandidateCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteCandidateCommandOutput>;
  deleteCandidate(
    args: DeleteCandidateCommandInput,
    cb: (err: any, data?: DeleteCandidateCommandOutput) => void
  ): void;
  deleteCandidate(
    args: DeleteCandidateCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteCandidateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClusterCommand}
   */
  deleteCluster(
    args: DeleteClusterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteClusterCommandOutput>;
  deleteCluster(
    args: DeleteClusterCommandInput,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;
  deleteCluster(
    args: DeleteClusterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClusterExtensionCommand}
   */
  deleteClusterExtension(
    args: DeleteClusterExtensionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteClusterExtensionCommandOutput>;
  deleteClusterExtension(
    args: DeleteClusterExtensionCommandInput,
    cb: (err: any, data?: DeleteClusterExtensionCommandOutput) => void
  ): void;
  deleteClusterExtension(
    args: DeleteClusterExtensionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteClusterExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClusterSchedulerConfigCommand}
   */
  deleteClusterSchedulerConfig(
    args: DeleteClusterSchedulerConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteClusterSchedulerConfigCommandOutput>;
  deleteClusterSchedulerConfig(
    args: DeleteClusterSchedulerConfigCommandInput,
    cb: (err: any, data?: DeleteClusterSchedulerConfigCommandOutput) => void
  ): void;
  deleteClusterSchedulerConfig(
    args: DeleteClusterSchedulerConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteClusterSchedulerConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCodeRepositoryCommand}
   */
  deleteCodeRepository(
    args: DeleteCodeRepositoryCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteCodeRepositoryCommandOutput>;
  deleteCodeRepository(
    args: DeleteCodeRepositoryCommandInput,
    cb: (err: any, data?: DeleteCodeRepositoryCommandOutput) => void
  ): void;
  deleteCodeRepository(
    args: DeleteCodeRepositoryCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteCodeRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCompilationJobCommand}
   */
  deleteCompilationJob(
    args: DeleteCompilationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteCompilationJobCommandOutput>;
  deleteCompilationJob(
    args: DeleteCompilationJobCommandInput,
    cb: (err: any, data?: DeleteCompilationJobCommandOutput) => void
  ): void;
  deleteCompilationJob(
    args: DeleteCompilationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteCompilationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteComputeQuotaCommand}
   */
  deleteComputeQuota(
    args: DeleteComputeQuotaCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteComputeQuotaCommandOutput>;
  deleteComputeQuota(
    args: DeleteComputeQuotaCommandInput,
    cb: (err: any, data?: DeleteComputeQuotaCommandOutput) => void
  ): void;
  deleteComputeQuota(
    args: DeleteComputeQuotaCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteComputeQuotaCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContextCommand}
   */
  deleteContext(
    args: DeleteContextCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteContextCommandOutput>;
  deleteContext(
    args: DeleteContextCommandInput,
    cb: (err: any, data?: DeleteContextCommandOutput) => void
  ): void;
  deleteContext(
    args: DeleteContextCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteContextCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataQualityJobDefinitionCommand}
   */
  deleteDataQualityJobDefinition(
    args: DeleteDataQualityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteDataQualityJobDefinitionCommandOutput>;
  deleteDataQualityJobDefinition(
    args: DeleteDataQualityJobDefinitionCommandInput,
    cb: (err: any, data?: DeleteDataQualityJobDefinitionCommandOutput) => void
  ): void;
  deleteDataQualityJobDefinition(
    args: DeleteDataQualityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteDataQualityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDeviceFleetCommand}
   */
  deleteDeviceFleet(
    args: DeleteDeviceFleetCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteDeviceFleetCommandOutput>;
  deleteDeviceFleet(
    args: DeleteDeviceFleetCommandInput,
    cb: (err: any, data?: DeleteDeviceFleetCommandOutput) => void
  ): void;
  deleteDeviceFleet(
    args: DeleteDeviceFleetCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteDeviceFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDomainCommand}
   */
  deleteDomain(
    args: DeleteDomainCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteDomainCommandOutput>;
  deleteDomain(
    args: DeleteDomainCommandInput,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;
  deleteDomain(
    args: DeleteDomainCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEdgeDeploymentPlanCommand}
   */
  deleteEdgeDeploymentPlan(
    args: DeleteEdgeDeploymentPlanCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteEdgeDeploymentPlanCommandOutput>;
  deleteEdgeDeploymentPlan(
    args: DeleteEdgeDeploymentPlanCommandInput,
    cb: (err: any, data?: DeleteEdgeDeploymentPlanCommandOutput) => void
  ): void;
  deleteEdgeDeploymentPlan(
    args: DeleteEdgeDeploymentPlanCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteEdgeDeploymentPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEdgeDeploymentStageCommand}
   */
  deleteEdgeDeploymentStage(
    args: DeleteEdgeDeploymentStageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteEdgeDeploymentStageCommandOutput>;
  deleteEdgeDeploymentStage(
    args: DeleteEdgeDeploymentStageCommandInput,
    cb: (err: any, data?: DeleteEdgeDeploymentStageCommandOutput) => void
  ): void;
  deleteEdgeDeploymentStage(
    args: DeleteEdgeDeploymentStageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteEdgeDeploymentStageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEndpointCommand}
   */
  deleteEndpoint(
    args: DeleteEndpointCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteEndpointCommandOutput>;
  deleteEndpoint(
    args: DeleteEndpointCommandInput,
    cb: (err: any, data?: DeleteEndpointCommandOutput) => void
  ): void;
  deleteEndpoint(
    args: DeleteEndpointCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEndpointConfigCommand}
   */
  deleteEndpointConfig(
    args: DeleteEndpointConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteEndpointConfigCommandOutput>;
  deleteEndpointConfig(
    args: DeleteEndpointConfigCommandInput,
    cb: (err: any, data?: DeleteEndpointConfigCommandOutput) => void
  ): void;
  deleteEndpointConfig(
    args: DeleteEndpointConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteEndpointConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEndpointPolicyCommand}
   */
  deleteEndpointPolicy(
    args: DeleteEndpointPolicyCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteEndpointPolicyCommandOutput>;
  deleteEndpointPolicy(
    args: DeleteEndpointPolicyCommandInput,
    cb: (err: any, data?: DeleteEndpointPolicyCommandOutput) => void
  ): void;
  deleteEndpointPolicy(
    args: DeleteEndpointPolicyCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteEndpointPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteExperimentCommand}
   */
  deleteExperiment(
    args: DeleteExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteExperimentCommandOutput>;
  deleteExperiment(
    args: DeleteExperimentCommandInput,
    cb: (err: any, data?: DeleteExperimentCommandOutput) => void
  ): void;
  deleteExperiment(
    args: DeleteExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFeatureGroupCommand}
   */
  deleteFeatureGroup(
    args: DeleteFeatureGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteFeatureGroupCommandOutput>;
  deleteFeatureGroup(
    args: DeleteFeatureGroupCommandInput,
    cb: (err: any, data?: DeleteFeatureGroupCommandOutput) => void
  ): void;
  deleteFeatureGroup(
    args: DeleteFeatureGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteFeatureGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFlowDefinitionCommand}
   */
  deleteFlowDefinition(
    args: DeleteFlowDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteFlowDefinitionCommandOutput>;
  deleteFlowDefinition(
    args: DeleteFlowDefinitionCommandInput,
    cb: (err: any, data?: DeleteFlowDefinitionCommandOutput) => void
  ): void;
  deleteFlowDefinition(
    args: DeleteFlowDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteFlowDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGlobalInferenceGatewayCommand}
   */
  deleteGlobalInferenceGateway(
    args: DeleteGlobalInferenceGatewayCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteGlobalInferenceGatewayCommandOutput>;
  deleteGlobalInferenceGateway(
    args: DeleteGlobalInferenceGatewayCommandInput,
    cb: (err: any, data?: DeleteGlobalInferenceGatewayCommandOutput) => void
  ): void;
  deleteGlobalInferenceGateway(
    args: DeleteGlobalInferenceGatewayCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteGlobalInferenceGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHubCommand}
   */
  deleteHub(
    args: DeleteHubCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteHubCommandOutput>;
  deleteHub(
    args: DeleteHubCommandInput,
    cb: (err: any, data?: DeleteHubCommandOutput) => void
  ): void;
  deleteHub(
    args: DeleteHubCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteHubCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHubContentCommand}
   */
  deleteHubContent(
    args: DeleteHubContentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteHubContentCommandOutput>;
  deleteHubContent(
    args: DeleteHubContentCommandInput,
    cb: (err: any, data?: DeleteHubContentCommandOutput) => void
  ): void;
  deleteHubContent(
    args: DeleteHubContentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteHubContentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHubContentReferenceCommand}
   */
  deleteHubContentReference(
    args: DeleteHubContentReferenceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteHubContentReferenceCommandOutput>;
  deleteHubContentReference(
    args: DeleteHubContentReferenceCommandInput,
    cb: (err: any, data?: DeleteHubContentReferenceCommandOutput) => void
  ): void;
  deleteHubContentReference(
    args: DeleteHubContentReferenceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteHubContentReferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHumanTaskUiCommand}
   */
  deleteHumanTaskUi(
    args: DeleteHumanTaskUiCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteHumanTaskUiCommandOutput>;
  deleteHumanTaskUi(
    args: DeleteHumanTaskUiCommandInput,
    cb: (err: any, data?: DeleteHumanTaskUiCommandOutput) => void
  ): void;
  deleteHumanTaskUi(
    args: DeleteHumanTaskUiCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteHumanTaskUiCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteHyperParameterTuningJobCommand}
   */
  deleteHyperParameterTuningJob(
    args: DeleteHyperParameterTuningJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteHyperParameterTuningJobCommandOutput>;
  deleteHyperParameterTuningJob(
    args: DeleteHyperParameterTuningJobCommandInput,
    cb: (err: any, data?: DeleteHyperParameterTuningJobCommandOutput) => void
  ): void;
  deleteHyperParameterTuningJob(
    args: DeleteHyperParameterTuningJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteHyperParameterTuningJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteImageCommand}
   */
  deleteImage(
    args: DeleteImageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteImageCommandOutput>;
  deleteImage(
    args: DeleteImageCommandInput,
    cb: (err: any, data?: DeleteImageCommandOutput) => void
  ): void;
  deleteImage(
    args: DeleteImageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteImageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteImageVersionCommand}
   */
  deleteImageVersion(
    args: DeleteImageVersionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteImageVersionCommandOutput>;
  deleteImageVersion(
    args: DeleteImageVersionCommandInput,
    cb: (err: any, data?: DeleteImageVersionCommandOutput) => void
  ): void;
  deleteImageVersion(
    args: DeleteImageVersionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteImageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInferenceComponentCommand}
   */
  deleteInferenceComponent(
    args: DeleteInferenceComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteInferenceComponentCommandOutput>;
  deleteInferenceComponent(
    args: DeleteInferenceComponentCommandInput,
    cb: (err: any, data?: DeleteInferenceComponentCommandOutput) => void
  ): void;
  deleteInferenceComponent(
    args: DeleteInferenceComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteInferenceComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInferenceExperimentCommand}
   */
  deleteInferenceExperiment(
    args: DeleteInferenceExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteInferenceExperimentCommandOutput>;
  deleteInferenceExperiment(
    args: DeleteInferenceExperimentCommandInput,
    cb: (err: any, data?: DeleteInferenceExperimentCommandOutput) => void
  ): void;
  deleteInferenceExperiment(
    args: DeleteInferenceExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteInferenceExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInferenceRouterCommand}
   */
  deleteInferenceRouter(
    args: DeleteInferenceRouterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteInferenceRouterCommandOutput>;
  deleteInferenceRouter(
    args: DeleteInferenceRouterCommandInput,
    cb: (err: any, data?: DeleteInferenceRouterCommandOutput) => void
  ): void;
  deleteInferenceRouter(
    args: DeleteInferenceRouterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteInferenceRouterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteJobCommand}
   */
  deleteJob(
    args: DeleteJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteJobCommandOutput>;
  deleteJob(
    args: DeleteJobCommandInput,
    cb: (err: any, data?: DeleteJobCommandOutput) => void
  ): void;
  deleteJob(
    args: DeleteJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLeaderboardCommand}
   */
  deleteLeaderboard(
    args: DeleteLeaderboardCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteLeaderboardCommandOutput>;
  deleteLeaderboard(
    args: DeleteLeaderboardCommandInput,
    cb: (err: any, data?: DeleteLeaderboardCommandOutput) => void
  ): void;
  deleteLeaderboard(
    args: DeleteLeaderboardCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteLeaderboardCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMlflowAppCommand}
   */
  deleteMlflowApp(
    args: DeleteMlflowAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteMlflowAppCommandOutput>;
  deleteMlflowApp(
    args: DeleteMlflowAppCommandInput,
    cb: (err: any, data?: DeleteMlflowAppCommandOutput) => void
  ): void;
  deleteMlflowApp(
    args: DeleteMlflowAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteMlflowAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMlflowTrackingServerCommand}
   */
  deleteMlflowTrackingServer(
    args: DeleteMlflowTrackingServerCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteMlflowTrackingServerCommandOutput>;
  deleteMlflowTrackingServer(
    args: DeleteMlflowTrackingServerCommandInput,
    cb: (err: any, data?: DeleteMlflowTrackingServerCommandOutput) => void
  ): void;
  deleteMlflowTrackingServer(
    args: DeleteMlflowTrackingServerCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteMlflowTrackingServerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelCommand}
   */
  deleteModel(
    args: DeleteModelCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelCommandOutput>;
  deleteModel(
    args: DeleteModelCommandInput,
    cb: (err: any, data?: DeleteModelCommandOutput) => void
  ): void;
  deleteModel(
    args: DeleteModelCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelBiasJobDefinitionCommand}
   */
  deleteModelBiasJobDefinition(
    args: DeleteModelBiasJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelBiasJobDefinitionCommandOutput>;
  deleteModelBiasJobDefinition(
    args: DeleteModelBiasJobDefinitionCommandInput,
    cb: (err: any, data?: DeleteModelBiasJobDefinitionCommandOutput) => void
  ): void;
  deleteModelBiasJobDefinition(
    args: DeleteModelBiasJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelBiasJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelCardCommand}
   */
  deleteModelCard(
    args: DeleteModelCardCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelCardCommandOutput>;
  deleteModelCard(
    args: DeleteModelCardCommandInput,
    cb: (err: any, data?: DeleteModelCardCommandOutput) => void
  ): void;
  deleteModelCard(
    args: DeleteModelCardCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelCardCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelExplainabilityJobDefinitionCommand}
   */
  deleteModelExplainabilityJobDefinition(
    args: DeleteModelExplainabilityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelExplainabilityJobDefinitionCommandOutput>;
  deleteModelExplainabilityJobDefinition(
    args: DeleteModelExplainabilityJobDefinitionCommandInput,
    cb: (err: any, data?: DeleteModelExplainabilityJobDefinitionCommandOutput) => void
  ): void;
  deleteModelExplainabilityJobDefinition(
    args: DeleteModelExplainabilityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelExplainabilityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelMonitorConfigCommand}
   */
  deleteModelMonitorConfig(
    args: DeleteModelMonitorConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelMonitorConfigCommandOutput>;
  deleteModelMonitorConfig(
    args: DeleteModelMonitorConfigCommandInput,
    cb: (err: any, data?: DeleteModelMonitorConfigCommandOutput) => void
  ): void;
  deleteModelMonitorConfig(
    args: DeleteModelMonitorConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelMonitorConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelPackageCommand}
   */
  deleteModelPackage(
    args: DeleteModelPackageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelPackageCommandOutput>;
  deleteModelPackage(
    args: DeleteModelPackageCommandInput,
    cb: (err: any, data?: DeleteModelPackageCommandOutput) => void
  ): void;
  deleteModelPackage(
    args: DeleteModelPackageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelPackageGroupCommand}
   */
  deleteModelPackageGroup(
    args: DeleteModelPackageGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelPackageGroupCommandOutput>;
  deleteModelPackageGroup(
    args: DeleteModelPackageGroupCommandInput,
    cb: (err: any, data?: DeleteModelPackageGroupCommandOutput) => void
  ): void;
  deleteModelPackageGroup(
    args: DeleteModelPackageGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelPackageGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelPackageGroupPolicyCommand}
   */
  deleteModelPackageGroupPolicy(
    args: DeleteModelPackageGroupPolicyCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelPackageGroupPolicyCommandOutput>;
  deleteModelPackageGroupPolicy(
    args: DeleteModelPackageGroupPolicyCommandInput,
    cb: (err: any, data?: DeleteModelPackageGroupPolicyCommandOutput) => void
  ): void;
  deleteModelPackageGroupPolicy(
    args: DeleteModelPackageGroupPolicyCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelPackageGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteModelQualityJobDefinitionCommand}
   */
  deleteModelQualityJobDefinition(
    args: DeleteModelQualityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteModelQualityJobDefinitionCommandOutput>;
  deleteModelQualityJobDefinition(
    args: DeleteModelQualityJobDefinitionCommandInput,
    cb: (err: any, data?: DeleteModelQualityJobDefinitionCommandOutput) => void
  ): void;
  deleteModelQualityJobDefinition(
    args: DeleteModelQualityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteModelQualityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMonitoringScheduleCommand}
   */
  deleteMonitoringSchedule(
    args: DeleteMonitoringScheduleCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteMonitoringScheduleCommandOutput>;
  deleteMonitoringSchedule(
    args: DeleteMonitoringScheduleCommandInput,
    cb: (err: any, data?: DeleteMonitoringScheduleCommandOutput) => void
  ): void;
  deleteMonitoringSchedule(
    args: DeleteMonitoringScheduleCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteMonitoringScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNotebookInstanceCommand}
   */
  deleteNotebookInstance(
    args: DeleteNotebookInstanceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteNotebookInstanceCommandOutput>;
  deleteNotebookInstance(
    args: DeleteNotebookInstanceCommandInput,
    cb: (err: any, data?: DeleteNotebookInstanceCommandOutput) => void
  ): void;
  deleteNotebookInstance(
    args: DeleteNotebookInstanceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteNotebookInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNotebookInstanceLifecycleConfigCommand}
   */
  deleteNotebookInstanceLifecycleConfig(
    args: DeleteNotebookInstanceLifecycleConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteNotebookInstanceLifecycleConfigCommandOutput>;
  deleteNotebookInstanceLifecycleConfig(
    args: DeleteNotebookInstanceLifecycleConfigCommandInput,
    cb: (err: any, data?: DeleteNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;
  deleteNotebookInstanceLifecycleConfig(
    args: DeleteNotebookInstanceLifecycleConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOptimizationJobCommand}
   */
  deleteOptimizationJob(
    args: DeleteOptimizationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteOptimizationJobCommandOutput>;
  deleteOptimizationJob(
    args: DeleteOptimizationJobCommandInput,
    cb: (err: any, data?: DeleteOptimizationJobCommandOutput) => void
  ): void;
  deleteOptimizationJob(
    args: DeleteOptimizationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteOptimizationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePartnerAppCommand}
   */
  deletePartnerApp(
    args: DeletePartnerAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeletePartnerAppCommandOutput>;
  deletePartnerApp(
    args: DeletePartnerAppCommandInput,
    cb: (err: any, data?: DeletePartnerAppCommandOutput) => void
  ): void;
  deletePartnerApp(
    args: DeletePartnerAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeletePartnerAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePipelineCommand}
   */
  deletePipeline(
    args: DeletePipelineCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeletePipelineCommandOutput>;
  deletePipeline(
    args: DeletePipelineCommandInput,
    cb: (err: any, data?: DeletePipelineCommandOutput) => void
  ): void;
  deletePipeline(
    args: DeletePipelineCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeletePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProcessingJobCommand}
   */
  deleteProcessingJob(
    args: DeleteProcessingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteProcessingJobCommandOutput>;
  deleteProcessingJob(
    args: DeleteProcessingJobCommandInput,
    cb: (err: any, data?: DeleteProcessingJobCommandOutput) => void
  ): void;
  deleteProcessingJob(
    args: DeleteProcessingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteProcessingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProjectCommand}
   */
  deleteProject(
    args: DeleteProjectCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteProjectCommandOutput>;
  deleteProject(
    args: DeleteProjectCommandInput,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;
  deleteProject(
    args: DeleteProjectCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSpaceCommand}
   */
  deleteSpace(
    args: DeleteSpaceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteSpaceCommandOutput>;
  deleteSpace(
    args: DeleteSpaceCommandInput,
    cb: (err: any, data?: DeleteSpaceCommandOutput) => void
  ): void;
  deleteSpace(
    args: DeleteSpaceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteSpaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteStudioLifecycleConfigCommand}
   */
  deleteStudioLifecycleConfig(
    args: DeleteStudioLifecycleConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteStudioLifecycleConfigCommandOutput>;
  deleteStudioLifecycleConfig(
    args: DeleteStudioLifecycleConfigCommandInput,
    cb: (err: any, data?: DeleteStudioLifecycleConfigCommandOutput) => void
  ): void;
  deleteStudioLifecycleConfig(
    args: DeleteStudioLifecycleConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteStudioLifecycleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTagsCommand}
   */
  deleteTags(
    args: DeleteTagsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteTagsCommandOutput>;
  deleteTags(
    args: DeleteTagsCommandInput,
    cb: (err: any, data?: DeleteTagsCommandOutput) => void
  ): void;
  deleteTags(
    args: DeleteTagsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrainingJobCommand}
   */
  deleteTrainingJob(
    args: DeleteTrainingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteTrainingJobCommandOutput>;
  deleteTrainingJob(
    args: DeleteTrainingJobCommandInput,
    cb: (err: any, data?: DeleteTrainingJobCommandOutput) => void
  ): void;
  deleteTrainingJob(
    args: DeleteTrainingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteTrainingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrainingSessionCommand}
   */
  deleteTrainingSession(
    args: DeleteTrainingSessionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteTrainingSessionCommandOutput>;
  deleteTrainingSession(
    args: DeleteTrainingSessionCommandInput,
    cb: (err: any, data?: DeleteTrainingSessionCommandOutput) => void
  ): void;
  deleteTrainingSession(
    args: DeleteTrainingSessionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteTrainingSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrialCommand}
   */
  deleteTrial(
    args: DeleteTrialCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteTrialCommandOutput>;
  deleteTrial(
    args: DeleteTrialCommandInput,
    cb: (err: any, data?: DeleteTrialCommandOutput) => void
  ): void;
  deleteTrial(
    args: DeleteTrialCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteTrialCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrialComponentCommand}
   */
  deleteTrialComponent(
    args: DeleteTrialComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteTrialComponentCommandOutput>;
  deleteTrialComponent(
    args: DeleteTrialComponentCommandInput,
    cb: (err: any, data?: DeleteTrialComponentCommandOutput) => void
  ): void;
  deleteTrialComponent(
    args: DeleteTrialComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteTrialComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserProfileCommand}
   */
  deleteUserProfile(
    args: DeleteUserProfileCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteUserProfileCommandOutput>;
  deleteUserProfile(
    args: DeleteUserProfileCommandInput,
    cb: (err: any, data?: DeleteUserProfileCommandOutput) => void
  ): void;
  deleteUserProfile(
    args: DeleteUserProfileCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteUserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkforceCommand}
   */
  deleteWorkforce(
    args: DeleteWorkforceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteWorkforceCommandOutput>;
  deleteWorkforce(
    args: DeleteWorkforceCommandInput,
    cb: (err: any, data?: DeleteWorkforceCommandOutput) => void
  ): void;
  deleteWorkforce(
    args: DeleteWorkforceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteWorkforceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkteamCommand}
   */
  deleteWorkteam(
    args: DeleteWorkteamCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeleteWorkteamCommandOutput>;
  deleteWorkteam(
    args: DeleteWorkteamCommandInput,
    cb: (err: any, data?: DeleteWorkteamCommandOutput) => void
  ): void;
  deleteWorkteam(
    args: DeleteWorkteamCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeleteWorkteamCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterDevicesCommand}
   */
  deregisterDevices(
    args: DeregisterDevicesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DeregisterDevicesCommandOutput>;
  deregisterDevices(
    args: DeregisterDevicesCommandInput,
    cb: (err: any, data?: DeregisterDevicesCommandOutput) => void
  ): void;
  deregisterDevices(
    args: DeregisterDevicesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DeregisterDevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeActionCommand}
   */
  describeAction(
    args: DescribeActionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeActionCommandOutput>;
  describeAction(
    args: DescribeActionCommandInput,
    cb: (err: any, data?: DescribeActionCommandOutput) => void
  ): void;
  describeAction(
    args: DescribeActionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeActionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAIBenchmarkJobCommand}
   */
  describeAIBenchmarkJob(
    args: DescribeAIBenchmarkJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAIBenchmarkJobCommandOutput>;
  describeAIBenchmarkJob(
    args: DescribeAIBenchmarkJobCommandInput,
    cb: (err: any, data?: DescribeAIBenchmarkJobCommandOutput) => void
  ): void;
  describeAIBenchmarkJob(
    args: DescribeAIBenchmarkJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAIBenchmarkJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAIRecommendationJobCommand}
   */
  describeAIRecommendationJob(
    args: DescribeAIRecommendationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAIRecommendationJobCommandOutput>;
  describeAIRecommendationJob(
    args: DescribeAIRecommendationJobCommandInput,
    cb: (err: any, data?: DescribeAIRecommendationJobCommandOutput) => void
  ): void;
  describeAIRecommendationJob(
    args: DescribeAIRecommendationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAIRecommendationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAIWorkloadConfigCommand}
   */
  describeAIWorkloadConfig(
    args: DescribeAIWorkloadConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAIWorkloadConfigCommandOutput>;
  describeAIWorkloadConfig(
    args: DescribeAIWorkloadConfigCommandInput,
    cb: (err: any, data?: DescribeAIWorkloadConfigCommandOutput) => void
  ): void;
  describeAIWorkloadConfig(
    args: DescribeAIWorkloadConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAIWorkloadConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAlgorithmCommand}
   */
  describeAlgorithm(
    args: DescribeAlgorithmCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAlgorithmCommandOutput>;
  describeAlgorithm(
    args: DescribeAlgorithmCommandInput,
    cb: (err: any, data?: DescribeAlgorithmCommandOutput) => void
  ): void;
  describeAlgorithm(
    args: DescribeAlgorithmCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAlgorithmCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAppCommand}
   */
  describeApp(
    args: DescribeAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAppCommandOutput>;
  describeApp(
    args: DescribeAppCommandInput,
    cb: (err: any, data?: DescribeAppCommandOutput) => void
  ): void;
  describeApp(
    args: DescribeAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAppImageConfigCommand}
   */
  describeAppImageConfig(
    args: DescribeAppImageConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAppImageConfigCommandOutput>;
  describeAppImageConfig(
    args: DescribeAppImageConfigCommandInput,
    cb: (err: any, data?: DescribeAppImageConfigCommandOutput) => void
  ): void;
  describeAppImageConfig(
    args: DescribeAppImageConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAppImageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeArtifactCommand}
   */
  describeArtifact(
    args: DescribeArtifactCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeArtifactCommandOutput>;
  describeArtifact(
    args: DescribeArtifactCommandInput,
    cb: (err: any, data?: DescribeArtifactCommandOutput) => void
  ): void;
  describeArtifact(
    args: DescribeArtifactCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeArtifactCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAutoMLJobCommand}
   */
  describeAutoMLJob(
    args: DescribeAutoMLJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAutoMLJobCommandOutput>;
  describeAutoMLJob(
    args: DescribeAutoMLJobCommandInput,
    cb: (err: any, data?: DescribeAutoMLJobCommandOutput) => void
  ): void;
  describeAutoMLJob(
    args: DescribeAutoMLJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAutoMLJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAutoMLJobV2Command}
   */
  describeAutoMLJobV2(
    args: DescribeAutoMLJobV2CommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeAutoMLJobV2CommandOutput>;
  describeAutoMLJobV2(
    args: DescribeAutoMLJobV2CommandInput,
    cb: (err: any, data?: DescribeAutoMLJobV2CommandOutput) => void
  ): void;
  describeAutoMLJobV2(
    args: DescribeAutoMLJobV2CommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeAutoMLJobV2CommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityReservationCommand}
   */
  describeCapacityReservation(
    args: DescribeCapacityReservationCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeCapacityReservationCommandOutput>;
  describeCapacityReservation(
    args: DescribeCapacityReservationCommandInput,
    cb: (err: any, data?: DescribeCapacityReservationCommandOutput) => void
  ): void;
  describeCapacityReservation(
    args: DescribeCapacityReservationCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeCapacityReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterCommand}
   */
  describeCluster(
    args: DescribeClusterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeClusterCommandOutput>;
  describeCluster(
    args: DescribeClusterCommandInput,
    cb: (err: any, data?: DescribeClusterCommandOutput) => void
  ): void;
  describeCluster(
    args: DescribeClusterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterEventCommand}
   */
  describeClusterEvent(
    args: DescribeClusterEventCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeClusterEventCommandOutput>;
  describeClusterEvent(
    args: DescribeClusterEventCommandInput,
    cb: (err: any, data?: DescribeClusterEventCommandOutput) => void
  ): void;
  describeClusterEvent(
    args: DescribeClusterEventCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeClusterEventCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterExtensionCommand}
   */
  describeClusterExtension(
    args: DescribeClusterExtensionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeClusterExtensionCommandOutput>;
  describeClusterExtension(
    args: DescribeClusterExtensionCommandInput,
    cb: (err: any, data?: DescribeClusterExtensionCommandOutput) => void
  ): void;
  describeClusterExtension(
    args: DescribeClusterExtensionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeClusterExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterNodeCommand}
   */
  describeClusterNode(
    args: DescribeClusterNodeCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeClusterNodeCommandOutput>;
  describeClusterNode(
    args: DescribeClusterNodeCommandInput,
    cb: (err: any, data?: DescribeClusterNodeCommandOutput) => void
  ): void;
  describeClusterNode(
    args: DescribeClusterNodeCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeClusterNodeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterOperationCommand}
   */
  describeClusterOperation(
    args: DescribeClusterOperationCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeClusterOperationCommandOutput>;
  describeClusterOperation(
    args: DescribeClusterOperationCommandInput,
    cb: (err: any, data?: DescribeClusterOperationCommandOutput) => void
  ): void;
  describeClusterOperation(
    args: DescribeClusterOperationCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeClusterOperationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClusterSchedulerConfigCommand}
   */
  describeClusterSchedulerConfig(
    args: DescribeClusterSchedulerConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeClusterSchedulerConfigCommandOutput>;
  describeClusterSchedulerConfig(
    args: DescribeClusterSchedulerConfigCommandInput,
    cb: (err: any, data?: DescribeClusterSchedulerConfigCommandOutput) => void
  ): void;
  describeClusterSchedulerConfig(
    args: DescribeClusterSchedulerConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeClusterSchedulerConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCodeRepositoryCommand}
   */
  describeCodeRepository(
    args: DescribeCodeRepositoryCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeCodeRepositoryCommandOutput>;
  describeCodeRepository(
    args: DescribeCodeRepositoryCommandInput,
    cb: (err: any, data?: DescribeCodeRepositoryCommandOutput) => void
  ): void;
  describeCodeRepository(
    args: DescribeCodeRepositoryCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeCodeRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCompilationJobCommand}
   */
  describeCompilationJob(
    args: DescribeCompilationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeCompilationJobCommandOutput>;
  describeCompilationJob(
    args: DescribeCompilationJobCommandInput,
    cb: (err: any, data?: DescribeCompilationJobCommandOutput) => void
  ): void;
  describeCompilationJob(
    args: DescribeCompilationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeCompilationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeComputeQuotaCommand}
   */
  describeComputeQuota(
    args: DescribeComputeQuotaCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeComputeQuotaCommandOutput>;
  describeComputeQuota(
    args: DescribeComputeQuotaCommandInput,
    cb: (err: any, data?: DescribeComputeQuotaCommandOutput) => void
  ): void;
  describeComputeQuota(
    args: DescribeComputeQuotaCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeComputeQuotaCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContextCommand}
   */
  describeContext(
    args: DescribeContextCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeContextCommandOutput>;
  describeContext(
    args: DescribeContextCommandInput,
    cb: (err: any, data?: DescribeContextCommandOutput) => void
  ): void;
  describeContext(
    args: DescribeContextCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeContextCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDataQualityJobDefinitionCommand}
   */
  describeDataQualityJobDefinition(
    args: DescribeDataQualityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeDataQualityJobDefinitionCommandOutput>;
  describeDataQualityJobDefinition(
    args: DescribeDataQualityJobDefinitionCommandInput,
    cb: (err: any, data?: DescribeDataQualityJobDefinitionCommandOutput) => void
  ): void;
  describeDataQualityJobDefinition(
    args: DescribeDataQualityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeDataQualityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDeviceCommand}
   */
  describeDevice(
    args: DescribeDeviceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeDeviceCommandOutput>;
  describeDevice(
    args: DescribeDeviceCommandInput,
    cb: (err: any, data?: DescribeDeviceCommandOutput) => void
  ): void;
  describeDevice(
    args: DescribeDeviceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeDeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDeviceFleetCommand}
   */
  describeDeviceFleet(
    args: DescribeDeviceFleetCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeDeviceFleetCommandOutput>;
  describeDeviceFleet(
    args: DescribeDeviceFleetCommandInput,
    cb: (err: any, data?: DescribeDeviceFleetCommandOutput) => void
  ): void;
  describeDeviceFleet(
    args: DescribeDeviceFleetCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeDeviceFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainCommand}
   */
  describeDomain(
    args: DescribeDomainCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeDomainCommandOutput>;
  describeDomain(
    args: DescribeDomainCommandInput,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;
  describeDomain(
    args: DescribeDomainCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEdgeDeploymentPlanCommand}
   */
  describeEdgeDeploymentPlan(
    args: DescribeEdgeDeploymentPlanCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeEdgeDeploymentPlanCommandOutput>;
  describeEdgeDeploymentPlan(
    args: DescribeEdgeDeploymentPlanCommandInput,
    cb: (err: any, data?: DescribeEdgeDeploymentPlanCommandOutput) => void
  ): void;
  describeEdgeDeploymentPlan(
    args: DescribeEdgeDeploymentPlanCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeEdgeDeploymentPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEdgePackagingJobCommand}
   */
  describeEdgePackagingJob(
    args: DescribeEdgePackagingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeEdgePackagingJobCommandOutput>;
  describeEdgePackagingJob(
    args: DescribeEdgePackagingJobCommandInput,
    cb: (err: any, data?: DescribeEdgePackagingJobCommandOutput) => void
  ): void;
  describeEdgePackagingJob(
    args: DescribeEdgePackagingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeEdgePackagingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEndpointCommand}
   */
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeEndpointCommandOutput>;
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    cb: (err: any, data?: DescribeEndpointCommandOutput) => void
  ): void;
  describeEndpoint(
    args: DescribeEndpointCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEndpointConfigCommand}
   */
  describeEndpointConfig(
    args: DescribeEndpointConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeEndpointConfigCommandOutput>;
  describeEndpointConfig(
    args: DescribeEndpointConfigCommandInput,
    cb: (err: any, data?: DescribeEndpointConfigCommandOutput) => void
  ): void;
  describeEndpointConfig(
    args: DescribeEndpointConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeEndpointConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeExperimentCommand}
   */
  describeExperiment(
    args: DescribeExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeExperimentCommandOutput>;
  describeExperiment(
    args: DescribeExperimentCommandInput,
    cb: (err: any, data?: DescribeExperimentCommandOutput) => void
  ): void;
  describeExperiment(
    args: DescribeExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFeatureGroupCommand}
   */
  describeFeatureGroup(
    args: DescribeFeatureGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeFeatureGroupCommandOutput>;
  describeFeatureGroup(
    args: DescribeFeatureGroupCommandInput,
    cb: (err: any, data?: DescribeFeatureGroupCommandOutput) => void
  ): void;
  describeFeatureGroup(
    args: DescribeFeatureGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeFeatureGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFeatureMetadataCommand}
   */
  describeFeatureMetadata(
    args: DescribeFeatureMetadataCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeFeatureMetadataCommandOutput>;
  describeFeatureMetadata(
    args: DescribeFeatureMetadataCommandInput,
    cb: (err: any, data?: DescribeFeatureMetadataCommandOutput) => void
  ): void;
  describeFeatureMetadata(
    args: DescribeFeatureMetadataCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeFeatureMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFlowDefinitionCommand}
   */
  describeFlowDefinition(
    args: DescribeFlowDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeFlowDefinitionCommandOutput>;
  describeFlowDefinition(
    args: DescribeFlowDefinitionCommandInput,
    cb: (err: any, data?: DescribeFlowDefinitionCommandOutput) => void
  ): void;
  describeFlowDefinition(
    args: DescribeFlowDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeFlowDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGlobalInferenceGatewayCommand}
   */
  describeGlobalInferenceGateway(
    args: DescribeGlobalInferenceGatewayCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeGlobalInferenceGatewayCommandOutput>;
  describeGlobalInferenceGateway(
    args: DescribeGlobalInferenceGatewayCommandInput,
    cb: (err: any, data?: DescribeGlobalInferenceGatewayCommandOutput) => void
  ): void;
  describeGlobalInferenceGateway(
    args: DescribeGlobalInferenceGatewayCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeGlobalInferenceGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHubCommand}
   */
  describeHub(
    args: DescribeHubCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeHubCommandOutput>;
  describeHub(
    args: DescribeHubCommandInput,
    cb: (err: any, data?: DescribeHubCommandOutput) => void
  ): void;
  describeHub(
    args: DescribeHubCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeHubCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHubContentCommand}
   */
  describeHubContent(
    args: DescribeHubContentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeHubContentCommandOutput>;
  describeHubContent(
    args: DescribeHubContentCommandInput,
    cb: (err: any, data?: DescribeHubContentCommandOutput) => void
  ): void;
  describeHubContent(
    args: DescribeHubContentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeHubContentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHumanTaskUiCommand}
   */
  describeHumanTaskUi(
    args: DescribeHumanTaskUiCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeHumanTaskUiCommandOutput>;
  describeHumanTaskUi(
    args: DescribeHumanTaskUiCommandInput,
    cb: (err: any, data?: DescribeHumanTaskUiCommandOutput) => void
  ): void;
  describeHumanTaskUi(
    args: DescribeHumanTaskUiCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeHumanTaskUiCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHyperParameterTuningJobCommand}
   */
  describeHyperParameterTuningJob(
    args: DescribeHyperParameterTuningJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeHyperParameterTuningJobCommandOutput>;
  describeHyperParameterTuningJob(
    args: DescribeHyperParameterTuningJobCommandInput,
    cb: (err: any, data?: DescribeHyperParameterTuningJobCommandOutput) => void
  ): void;
  describeHyperParameterTuningJob(
    args: DescribeHyperParameterTuningJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeHyperParameterTuningJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageCommand}
   */
  describeImage(
    args: DescribeImageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeImageCommandOutput>;
  describeImage(
    args: DescribeImageCommandInput,
    cb: (err: any, data?: DescribeImageCommandOutput) => void
  ): void;
  describeImage(
    args: DescribeImageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeImageCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageVersionCommand}
   */
  describeImageVersion(
    args: DescribeImageVersionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeImageVersionCommandOutput>;
  describeImageVersion(
    args: DescribeImageVersionCommandInput,
    cb: (err: any, data?: DescribeImageVersionCommandOutput) => void
  ): void;
  describeImageVersion(
    args: DescribeImageVersionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeImageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInferenceComponentCommand}
   */
  describeInferenceComponent(
    args: DescribeInferenceComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeInferenceComponentCommandOutput>;
  describeInferenceComponent(
    args: DescribeInferenceComponentCommandInput,
    cb: (err: any, data?: DescribeInferenceComponentCommandOutput) => void
  ): void;
  describeInferenceComponent(
    args: DescribeInferenceComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeInferenceComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInferenceExperimentCommand}
   */
  describeInferenceExperiment(
    args: DescribeInferenceExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeInferenceExperimentCommandOutput>;
  describeInferenceExperiment(
    args: DescribeInferenceExperimentCommandInput,
    cb: (err: any, data?: DescribeInferenceExperimentCommandOutput) => void
  ): void;
  describeInferenceExperiment(
    args: DescribeInferenceExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeInferenceExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInferenceRecommendationsJobCommand}
   */
  describeInferenceRecommendationsJob(
    args: DescribeInferenceRecommendationsJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeInferenceRecommendationsJobCommandOutput>;
  describeInferenceRecommendationsJob(
    args: DescribeInferenceRecommendationsJobCommandInput,
    cb: (err: any, data?: DescribeInferenceRecommendationsJobCommandOutput) => void
  ): void;
  describeInferenceRecommendationsJob(
    args: DescribeInferenceRecommendationsJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeInferenceRecommendationsJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInferenceRouterCommand}
   */
  describeInferenceRouter(
    args: DescribeInferenceRouterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeInferenceRouterCommandOutput>;
  describeInferenceRouter(
    args: DescribeInferenceRouterCommandInput,
    cb: (err: any, data?: DescribeInferenceRouterCommandOutput) => void
  ): void;
  describeInferenceRouter(
    args: DescribeInferenceRouterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeInferenceRouterCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobCommand}
   */
  describeJob(
    args: DescribeJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeJobCommandOutput>;
  describeJob(
    args: DescribeJobCommandInput,
    cb: (err: any, data?: DescribeJobCommandOutput) => void
  ): void;
  describeJob(
    args: DescribeJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeJobSchemaVersionCommand}
   */
  describeJobSchemaVersion(
    args: DescribeJobSchemaVersionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeJobSchemaVersionCommandOutput>;
  describeJobSchemaVersion(
    args: DescribeJobSchemaVersionCommandInput,
    cb: (err: any, data?: DescribeJobSchemaVersionCommandOutput) => void
  ): void;
  describeJobSchemaVersion(
    args: DescribeJobSchemaVersionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeJobSchemaVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLabelingJobCommand}
   */
  describeLabelingJob(
    args: DescribeLabelingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeLabelingJobCommandOutput>;
  describeLabelingJob(
    args: DescribeLabelingJobCommandInput,
    cb: (err: any, data?: DescribeLabelingJobCommandOutput) => void
  ): void;
  describeLabelingJob(
    args: DescribeLabelingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeLabelingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLineageGroupCommand}
   */
  describeLineageGroup(
    args: DescribeLineageGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeLineageGroupCommandOutput>;
  describeLineageGroup(
    args: DescribeLineageGroupCommandInput,
    cb: (err: any, data?: DescribeLineageGroupCommandOutput) => void
  ): void;
  describeLineageGroup(
    args: DescribeLineageGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeLineageGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMlflowAppCommand}
   */
  describeMlflowApp(
    args: DescribeMlflowAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeMlflowAppCommandOutput>;
  describeMlflowApp(
    args: DescribeMlflowAppCommandInput,
    cb: (err: any, data?: DescribeMlflowAppCommandOutput) => void
  ): void;
  describeMlflowApp(
    args: DescribeMlflowAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeMlflowAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMlflowTrackingServerCommand}
   */
  describeMlflowTrackingServer(
    args: DescribeMlflowTrackingServerCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeMlflowTrackingServerCommandOutput>;
  describeMlflowTrackingServer(
    args: DescribeMlflowTrackingServerCommandInput,
    cb: (err: any, data?: DescribeMlflowTrackingServerCommandOutput) => void
  ): void;
  describeMlflowTrackingServer(
    args: DescribeMlflowTrackingServerCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeMlflowTrackingServerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelCommand}
   */
  describeModel(
    args: DescribeModelCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelCommandOutput>;
  describeModel(
    args: DescribeModelCommandInput,
    cb: (err: any, data?: DescribeModelCommandOutput) => void
  ): void;
  describeModel(
    args: DescribeModelCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelBiasJobDefinitionCommand}
   */
  describeModelBiasJobDefinition(
    args: DescribeModelBiasJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelBiasJobDefinitionCommandOutput>;
  describeModelBiasJobDefinition(
    args: DescribeModelBiasJobDefinitionCommandInput,
    cb: (err: any, data?: DescribeModelBiasJobDefinitionCommandOutput) => void
  ): void;
  describeModelBiasJobDefinition(
    args: DescribeModelBiasJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelBiasJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelCardCommand}
   */
  describeModelCard(
    args: DescribeModelCardCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelCardCommandOutput>;
  describeModelCard(
    args: DescribeModelCardCommandInput,
    cb: (err: any, data?: DescribeModelCardCommandOutput) => void
  ): void;
  describeModelCard(
    args: DescribeModelCardCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelCardCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelCardExportJobCommand}
   */
  describeModelCardExportJob(
    args: DescribeModelCardExportJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelCardExportJobCommandOutput>;
  describeModelCardExportJob(
    args: DescribeModelCardExportJobCommandInput,
    cb: (err: any, data?: DescribeModelCardExportJobCommandOutput) => void
  ): void;
  describeModelCardExportJob(
    args: DescribeModelCardExportJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelCardExportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelExplainabilityJobDefinitionCommand}
   */
  describeModelExplainabilityJobDefinition(
    args: DescribeModelExplainabilityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelExplainabilityJobDefinitionCommandOutput>;
  describeModelExplainabilityJobDefinition(
    args: DescribeModelExplainabilityJobDefinitionCommandInput,
    cb: (err: any, data?: DescribeModelExplainabilityJobDefinitionCommandOutput) => void
  ): void;
  describeModelExplainabilityJobDefinition(
    args: DescribeModelExplainabilityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelExplainabilityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelPackageCommand}
   */
  describeModelPackage(
    args: DescribeModelPackageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelPackageCommandOutput>;
  describeModelPackage(
    args: DescribeModelPackageCommandInput,
    cb: (err: any, data?: DescribeModelPackageCommandOutput) => void
  ): void;
  describeModelPackage(
    args: DescribeModelPackageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelPackageGroupCommand}
   */
  describeModelPackageGroup(
    args: DescribeModelPackageGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelPackageGroupCommandOutput>;
  describeModelPackageGroup(
    args: DescribeModelPackageGroupCommandInput,
    cb: (err: any, data?: DescribeModelPackageGroupCommandOutput) => void
  ): void;
  describeModelPackageGroup(
    args: DescribeModelPackageGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelPackageGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeModelQualityJobDefinitionCommand}
   */
  describeModelQualityJobDefinition(
    args: DescribeModelQualityJobDefinitionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeModelQualityJobDefinitionCommandOutput>;
  describeModelQualityJobDefinition(
    args: DescribeModelQualityJobDefinitionCommandInput,
    cb: (err: any, data?: DescribeModelQualityJobDefinitionCommandOutput) => void
  ): void;
  describeModelQualityJobDefinition(
    args: DescribeModelQualityJobDefinitionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeModelQualityJobDefinitionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMonitoringScheduleCommand}
   */
  describeMonitoringSchedule(
    args: DescribeMonitoringScheduleCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeMonitoringScheduleCommandOutput>;
  describeMonitoringSchedule(
    args: DescribeMonitoringScheduleCommandInput,
    cb: (err: any, data?: DescribeMonitoringScheduleCommandOutput) => void
  ): void;
  describeMonitoringSchedule(
    args: DescribeMonitoringScheduleCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeMonitoringScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNotebookInstanceCommand}
   */
  describeNotebookInstance(
    args: DescribeNotebookInstanceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeNotebookInstanceCommandOutput>;
  describeNotebookInstance(
    args: DescribeNotebookInstanceCommandInput,
    cb: (err: any, data?: DescribeNotebookInstanceCommandOutput) => void
  ): void;
  describeNotebookInstance(
    args: DescribeNotebookInstanceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeNotebookInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNotebookInstanceLifecycleConfigCommand}
   */
  describeNotebookInstanceLifecycleConfig(
    args: DescribeNotebookInstanceLifecycleConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeNotebookInstanceLifecycleConfigCommandOutput>;
  describeNotebookInstanceLifecycleConfig(
    args: DescribeNotebookInstanceLifecycleConfigCommandInput,
    cb: (err: any, data?: DescribeNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;
  describeNotebookInstanceLifecycleConfig(
    args: DescribeNotebookInstanceLifecycleConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOptimizationJobCommand}
   */
  describeOptimizationJob(
    args: DescribeOptimizationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeOptimizationJobCommandOutput>;
  describeOptimizationJob(
    args: DescribeOptimizationJobCommandInput,
    cb: (err: any, data?: DescribeOptimizationJobCommandOutput) => void
  ): void;
  describeOptimizationJob(
    args: DescribeOptimizationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeOptimizationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePartnerAppCommand}
   */
  describePartnerApp(
    args: DescribePartnerAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribePartnerAppCommandOutput>;
  describePartnerApp(
    args: DescribePartnerAppCommandInput,
    cb: (err: any, data?: DescribePartnerAppCommandOutput) => void
  ): void;
  describePartnerApp(
    args: DescribePartnerAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribePartnerAppCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePipelineCommand}
   */
  describePipeline(
    args: DescribePipelineCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribePipelineCommandOutput>;
  describePipeline(
    args: DescribePipelineCommandInput,
    cb: (err: any, data?: DescribePipelineCommandOutput) => void
  ): void;
  describePipeline(
    args: DescribePipelineCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePipelineDefinitionForExecutionCommand}
   */
  describePipelineDefinitionForExecution(
    args: DescribePipelineDefinitionForExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribePipelineDefinitionForExecutionCommandOutput>;
  describePipelineDefinitionForExecution(
    args: DescribePipelineDefinitionForExecutionCommandInput,
    cb: (err: any, data?: DescribePipelineDefinitionForExecutionCommandOutput) => void
  ): void;
  describePipelineDefinitionForExecution(
    args: DescribePipelineDefinitionForExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribePipelineDefinitionForExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePipelineExecutionCommand}
   */
  describePipelineExecution(
    args: DescribePipelineExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribePipelineExecutionCommandOutput>;
  describePipelineExecution(
    args: DescribePipelineExecutionCommandInput,
    cb: (err: any, data?: DescribePipelineExecutionCommandOutput) => void
  ): void;
  describePipelineExecution(
    args: DescribePipelineExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribePipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProcessingJobCommand}
   */
  describeProcessingJob(
    args: DescribeProcessingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeProcessingJobCommandOutput>;
  describeProcessingJob(
    args: DescribeProcessingJobCommandInput,
    cb: (err: any, data?: DescribeProcessingJobCommandOutput) => void
  ): void;
  describeProcessingJob(
    args: DescribeProcessingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeProcessingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeProjectCommand}
   */
  describeProject(
    args: DescribeProjectCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeProjectCommandOutput>;
  describeProject(
    args: DescribeProjectCommandInput,
    cb: (err: any, data?: DescribeProjectCommandOutput) => void
  ): void;
  describeProject(
    args: DescribeProjectCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedCapacityCommand}
   */
  describeReservedCapacity(
    args: DescribeReservedCapacityCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeReservedCapacityCommandOutput>;
  describeReservedCapacity(
    args: DescribeReservedCapacityCommandInput,
    cb: (err: any, data?: DescribeReservedCapacityCommandOutput) => void
  ): void;
  describeReservedCapacity(
    args: DescribeReservedCapacityCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeReservedCapacityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeResourceAssociationsCommand}
   */
  describeResourceAssociations(
    args: DescribeResourceAssociationsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeResourceAssociationsCommandOutput>;
  describeResourceAssociations(
    args: DescribeResourceAssociationsCommandInput,
    cb: (err: any, data?: DescribeResourceAssociationsCommandOutput) => void
  ): void;
  describeResourceAssociations(
    args: DescribeResourceAssociationsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeResourceAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpaceCommand}
   */
  describeSpace(
    args: DescribeSpaceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeSpaceCommandOutput>;
  describeSpace(
    args: DescribeSpaceCommandInput,
    cb: (err: any, data?: DescribeSpaceCommandOutput) => void
  ): void;
  describeSpace(
    args: DescribeSpaceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeSpaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStudioLifecycleConfigCommand}
   */
  describeStudioLifecycleConfig(
    args: DescribeStudioLifecycleConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeStudioLifecycleConfigCommandOutput>;
  describeStudioLifecycleConfig(
    args: DescribeStudioLifecycleConfigCommandInput,
    cb: (err: any, data?: DescribeStudioLifecycleConfigCommandOutput) => void
  ): void;
  describeStudioLifecycleConfig(
    args: DescribeStudioLifecycleConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeStudioLifecycleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSubscribedWorkteamCommand}
   */
  describeSubscribedWorkteam(
    args: DescribeSubscribedWorkteamCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeSubscribedWorkteamCommandOutput>;
  describeSubscribedWorkteam(
    args: DescribeSubscribedWorkteamCommandInput,
    cb: (err: any, data?: DescribeSubscribedWorkteamCommandOutput) => void
  ): void;
  describeSubscribedWorkteam(
    args: DescribeSubscribedWorkteamCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeSubscribedWorkteamCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrainingJobCommand}
   */
  describeTrainingJob(
    args: DescribeTrainingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeTrainingJobCommandOutput>;
  describeTrainingJob(
    args: DescribeTrainingJobCommandInput,
    cb: (err: any, data?: DescribeTrainingJobCommandOutput) => void
  ): void;
  describeTrainingJob(
    args: DescribeTrainingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeTrainingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrainingPlanCommand}
   */
  describeTrainingPlan(
    args: DescribeTrainingPlanCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeTrainingPlanCommandOutput>;
  describeTrainingPlan(
    args: DescribeTrainingPlanCommandInput,
    cb: (err: any, data?: DescribeTrainingPlanCommandOutput) => void
  ): void;
  describeTrainingPlan(
    args: DescribeTrainingPlanCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeTrainingPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrainingPlanExtensionHistoryCommand}
   */
  describeTrainingPlanExtensionHistory(
    args: DescribeTrainingPlanExtensionHistoryCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeTrainingPlanExtensionHistoryCommandOutput>;
  describeTrainingPlanExtensionHistory(
    args: DescribeTrainingPlanExtensionHistoryCommandInput,
    cb: (err: any, data?: DescribeTrainingPlanExtensionHistoryCommandOutput) => void
  ): void;
  describeTrainingPlanExtensionHistory(
    args: DescribeTrainingPlanExtensionHistoryCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeTrainingPlanExtensionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrainingSessionCommand}
   */
  describeTrainingSession(
    args: DescribeTrainingSessionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeTrainingSessionCommandOutput>;
  describeTrainingSession(
    args: DescribeTrainingSessionCommandInput,
    cb: (err: any, data?: DescribeTrainingSessionCommandOutput) => void
  ): void;
  describeTrainingSession(
    args: DescribeTrainingSessionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeTrainingSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransformJobCommand}
   */
  describeTransformJob(
    args: DescribeTransformJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeTransformJobCommandOutput>;
  describeTransformJob(
    args: DescribeTransformJobCommandInput,
    cb: (err: any, data?: DescribeTransformJobCommandOutput) => void
  ): void;
  describeTransformJob(
    args: DescribeTransformJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeTransformJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrialCommand}
   */
  describeTrial(
    args: DescribeTrialCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeTrialCommandOutput>;
  describeTrial(
    args: DescribeTrialCommandInput,
    cb: (err: any, data?: DescribeTrialCommandOutput) => void
  ): void;
  describeTrial(
    args: DescribeTrialCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeTrialCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrialComponentCommand}
   */
  describeTrialComponent(
    args: DescribeTrialComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeTrialComponentCommandOutput>;
  describeTrialComponent(
    args: DescribeTrialComponentCommandInput,
    cb: (err: any, data?: DescribeTrialComponentCommandOutput) => void
  ): void;
  describeTrialComponent(
    args: DescribeTrialComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeTrialComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeUserProfileCommand}
   */
  describeUserProfile(
    args: DescribeUserProfileCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeUserProfileCommandOutput>;
  describeUserProfile(
    args: DescribeUserProfileCommandInput,
    cb: (err: any, data?: DescribeUserProfileCommandOutput) => void
  ): void;
  describeUserProfile(
    args: DescribeUserProfileCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeUserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkforceCommand}
   */
  describeWorkforce(
    args: DescribeWorkforceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeWorkforceCommandOutput>;
  describeWorkforce(
    args: DescribeWorkforceCommandInput,
    cb: (err: any, data?: DescribeWorkforceCommandOutput) => void
  ): void;
  describeWorkforce(
    args: DescribeWorkforceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeWorkforceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkteamCommand}
   */
  describeWorkteam(
    args: DescribeWorkteamCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DescribeWorkteamCommandOutput>;
  describeWorkteam(
    args: DescribeWorkteamCommandInput,
    cb: (err: any, data?: DescribeWorkteamCommandOutput) => void
  ): void;
  describeWorkteam(
    args: DescribeWorkteamCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DescribeWorkteamCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachClusterNodeVolumeCommand}
   */
  detachClusterNodeVolume(
    args: DetachClusterNodeVolumeCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DetachClusterNodeVolumeCommandOutput>;
  detachClusterNodeVolume(
    args: DetachClusterNodeVolumeCommandInput,
    cb: (err: any, data?: DetachClusterNodeVolumeCommandOutput) => void
  ): void;
  detachClusterNodeVolume(
    args: DetachClusterNodeVolumeCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DetachClusterNodeVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableSagemakerServicecatalogPortfolioCommand}
   */
  disableSagemakerServicecatalogPortfolio(): Promise<DisableSagemakerServicecatalogPortfolioCommandOutput>;
  disableSagemakerServicecatalogPortfolio(
    args: DisableSagemakerServicecatalogPortfolioCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DisableSagemakerServicecatalogPortfolioCommandOutput>;
  disableSagemakerServicecatalogPortfolio(
    args: DisableSagemakerServicecatalogPortfolioCommandInput,
    cb: (err: any, data?: DisableSagemakerServicecatalogPortfolioCommandOutput) => void
  ): void;
  disableSagemakerServicecatalogPortfolio(
    args: DisableSagemakerServicecatalogPortfolioCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DisableSagemakerServicecatalogPortfolioCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTrialComponentCommand}
   */
  disassociateTrialComponent(
    args: DisassociateTrialComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<DisassociateTrialComponentCommandOutput>;
  disassociateTrialComponent(
    args: DisassociateTrialComponentCommandInput,
    cb: (err: any, data?: DisassociateTrialComponentCommandOutput) => void
  ): void;
  disassociateTrialComponent(
    args: DisassociateTrialComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: DisassociateTrialComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableSagemakerServicecatalogPortfolioCommand}
   */
  enableSagemakerServicecatalogPortfolio(): Promise<EnableSagemakerServicecatalogPortfolioCommandOutput>;
  enableSagemakerServicecatalogPortfolio(
    args: EnableSagemakerServicecatalogPortfolioCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<EnableSagemakerServicecatalogPortfolioCommandOutput>;
  enableSagemakerServicecatalogPortfolio(
    args: EnableSagemakerServicecatalogPortfolioCommandInput,
    cb: (err: any, data?: EnableSagemakerServicecatalogPortfolioCommandOutput) => void
  ): void;
  enableSagemakerServicecatalogPortfolio(
    args: EnableSagemakerServicecatalogPortfolioCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: EnableSagemakerServicecatalogPortfolioCommandOutput) => void
  ): void;

  /**
   * @see {@link ExtendTrainingPlanCommand}
   */
  extendTrainingPlan(
    args: ExtendTrainingPlanCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ExtendTrainingPlanCommandOutput>;
  extendTrainingPlan(
    args: ExtendTrainingPlanCommandInput,
    cb: (err: any, data?: ExtendTrainingPlanCommandOutput) => void
  ): void;
  extendTrainingPlan(
    args: ExtendTrainingPlanCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ExtendTrainingPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCandidateCommand}
   */
  getCandidate(
    args: GetCandidateCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetCandidateCommandOutput>;
  getCandidate(
    args: GetCandidateCommandInput,
    cb: (err: any, data?: GetCandidateCommandOutput) => void
  ): void;
  getCandidate(
    args: GetCandidateCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetCandidateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityReservationUsageCommand}
   */
  getCapacityReservationUsage(
    args: GetCapacityReservationUsageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetCapacityReservationUsageCommandOutput>;
  getCapacityReservationUsage(
    args: GetCapacityReservationUsageCommandInput,
    cb: (err: any, data?: GetCapacityReservationUsageCommandOutput) => void
  ): void;
  getCapacityReservationUsage(
    args: GetCapacityReservationUsageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetCapacityReservationUsageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDeviceFleetReportCommand}
   */
  getDeviceFleetReport(
    args: GetDeviceFleetReportCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetDeviceFleetReportCommandOutput>;
  getDeviceFleetReport(
    args: GetDeviceFleetReportCommandInput,
    cb: (err: any, data?: GetDeviceFleetReportCommandOutput) => void
  ): void;
  getDeviceFleetReport(
    args: GetDeviceFleetReportCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetDeviceFleetReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEndpointPolicyCommand}
   */
  getEndpointPolicy(
    args: GetEndpointPolicyCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetEndpointPolicyCommandOutput>;
  getEndpointPolicy(
    args: GetEndpointPolicyCommandInput,
    cb: (err: any, data?: GetEndpointPolicyCommandOutput) => void
  ): void;
  getEndpointPolicy(
    args: GetEndpointPolicyCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetEndpointPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLeaderboardCommand}
   */
  getLeaderboard(
    args: GetLeaderboardCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetLeaderboardCommandOutput>;
  getLeaderboard(
    args: GetLeaderboardCommandInput,
    cb: (err: any, data?: GetLeaderboardCommandOutput) => void
  ): void;
  getLeaderboard(
    args: GetLeaderboardCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetLeaderboardCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLineageGroupPolicyCommand}
   */
  getLineageGroupPolicy(
    args: GetLineageGroupPolicyCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetLineageGroupPolicyCommandOutput>;
  getLineageGroupPolicy(
    args: GetLineageGroupPolicyCommandInput,
    cb: (err: any, data?: GetLineageGroupPolicyCommandOutput) => void
  ): void;
  getLineageGroupPolicy(
    args: GetLineageGroupPolicyCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetLineageGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetModelMonitorConfigCommand}
   */
  getModelMonitorConfig(
    args: GetModelMonitorConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetModelMonitorConfigCommandOutput>;
  getModelMonitorConfig(
    args: GetModelMonitorConfigCommandInput,
    cb: (err: any, data?: GetModelMonitorConfigCommandOutput) => void
  ): void;
  getModelMonitorConfig(
    args: GetModelMonitorConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetModelMonitorConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetModelMonitorExecutionCommand}
   */
  getModelMonitorExecution(
    args: GetModelMonitorExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetModelMonitorExecutionCommandOutput>;
  getModelMonitorExecution(
    args: GetModelMonitorExecutionCommandInput,
    cb: (err: any, data?: GetModelMonitorExecutionCommandOutput) => void
  ): void;
  getModelMonitorExecution(
    args: GetModelMonitorExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetModelMonitorExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetModelPackageGroupPolicyCommand}
   */
  getModelPackageGroupPolicy(
    args: GetModelPackageGroupPolicyCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetModelPackageGroupPolicyCommandOutput>;
  getModelPackageGroupPolicy(
    args: GetModelPackageGroupPolicyCommandInput,
    cb: (err: any, data?: GetModelPackageGroupPolicyCommandOutput) => void
  ): void;
  getModelPackageGroupPolicy(
    args: GetModelPackageGroupPolicyCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetModelPackageGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSagemakerServicecatalogPortfolioStatusCommand}
   */
  getSagemakerServicecatalogPortfolioStatus(): Promise<GetSagemakerServicecatalogPortfolioStatusCommandOutput>;
  getSagemakerServicecatalogPortfolioStatus(
    args: GetSagemakerServicecatalogPortfolioStatusCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetSagemakerServicecatalogPortfolioStatusCommandOutput>;
  getSagemakerServicecatalogPortfolioStatus(
    args: GetSagemakerServicecatalogPortfolioStatusCommandInput,
    cb: (err: any, data?: GetSagemakerServicecatalogPortfolioStatusCommandOutput) => void
  ): void;
  getSagemakerServicecatalogPortfolioStatus(
    args: GetSagemakerServicecatalogPortfolioStatusCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetSagemakerServicecatalogPortfolioStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetScalingConfigurationRecommendationCommand}
   */
  getScalingConfigurationRecommendation(
    args: GetScalingConfigurationRecommendationCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetScalingConfigurationRecommendationCommandOutput>;
  getScalingConfigurationRecommendation(
    args: GetScalingConfigurationRecommendationCommandInput,
    cb: (err: any, data?: GetScalingConfigurationRecommendationCommandOutput) => void
  ): void;
  getScalingConfigurationRecommendation(
    args: GetScalingConfigurationRecommendationCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetScalingConfigurationRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSearchSuggestionsCommand}
   */
  getSearchSuggestions(
    args: GetSearchSuggestionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<GetSearchSuggestionsCommandOutput>;
  getSearchSuggestions(
    args: GetSearchSuggestionsCommandInput,
    cb: (err: any, data?: GetSearchSuggestionsCommandOutput) => void
  ): void;
  getSearchSuggestions(
    args: GetSearchSuggestionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: GetSearchSuggestionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportHubContentCommand}
   */
  importHubContent(
    args: ImportHubContentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ImportHubContentCommandOutput>;
  importHubContent(
    args: ImportHubContentCommandInput,
    cb: (err: any, data?: ImportHubContentCommandOutput) => void
  ): void;
  importHubContent(
    args: ImportHubContentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ImportHubContentCommandOutput) => void
  ): void;

  /**
   * @see {@link ListActionsCommand}
   */
  listActions(): Promise<ListActionsCommandOutput>;
  listActions(
    args: ListActionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListActionsCommandOutput>;
  listActions(
    args: ListActionsCommandInput,
    cb: (err: any, data?: ListActionsCommandOutput) => void
  ): void;
  listActions(
    args: ListActionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListActionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAIBenchmarkJobsCommand}
   */
  listAIBenchmarkJobs(): Promise<ListAIBenchmarkJobsCommandOutput>;
  listAIBenchmarkJobs(
    args: ListAIBenchmarkJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAIBenchmarkJobsCommandOutput>;
  listAIBenchmarkJobs(
    args: ListAIBenchmarkJobsCommandInput,
    cb: (err: any, data?: ListAIBenchmarkJobsCommandOutput) => void
  ): void;
  listAIBenchmarkJobs(
    args: ListAIBenchmarkJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAIBenchmarkJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAIRecommendationJobsCommand}
   */
  listAIRecommendationJobs(): Promise<ListAIRecommendationJobsCommandOutput>;
  listAIRecommendationJobs(
    args: ListAIRecommendationJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAIRecommendationJobsCommandOutput>;
  listAIRecommendationJobs(
    args: ListAIRecommendationJobsCommandInput,
    cb: (err: any, data?: ListAIRecommendationJobsCommandOutput) => void
  ): void;
  listAIRecommendationJobs(
    args: ListAIRecommendationJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAIRecommendationJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAIWorkloadConfigsCommand}
   */
  listAIWorkloadConfigs(): Promise<ListAIWorkloadConfigsCommandOutput>;
  listAIWorkloadConfigs(
    args: ListAIWorkloadConfigsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAIWorkloadConfigsCommandOutput>;
  listAIWorkloadConfigs(
    args: ListAIWorkloadConfigsCommandInput,
    cb: (err: any, data?: ListAIWorkloadConfigsCommandOutput) => void
  ): void;
  listAIWorkloadConfigs(
    args: ListAIWorkloadConfigsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAIWorkloadConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAlgorithmsCommand}
   */
  listAlgorithms(): Promise<ListAlgorithmsCommandOutput>;
  listAlgorithms(
    args: ListAlgorithmsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAlgorithmsCommandOutput>;
  listAlgorithms(
    args: ListAlgorithmsCommandInput,
    cb: (err: any, data?: ListAlgorithmsCommandOutput) => void
  ): void;
  listAlgorithms(
    args: ListAlgorithmsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAlgorithmsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAliasesCommand}
   */
  listAliases(
    args: ListAliasesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAliasesCommandOutput>;
  listAliases(
    args: ListAliasesCommandInput,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;
  listAliases(
    args: ListAliasesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAliasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAppImageConfigsCommand}
   */
  listAppImageConfigs(): Promise<ListAppImageConfigsCommandOutput>;
  listAppImageConfigs(
    args: ListAppImageConfigsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAppImageConfigsCommandOutput>;
  listAppImageConfigs(
    args: ListAppImageConfigsCommandInput,
    cb: (err: any, data?: ListAppImageConfigsCommandOutput) => void
  ): void;
  listAppImageConfigs(
    args: ListAppImageConfigsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAppImageConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAppsCommand}
   */
  listApps(): Promise<ListAppsCommandOutput>;
  listApps(
    args: ListAppsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAppsCommandOutput>;
  listApps(
    args: ListAppsCommandInput,
    cb: (err: any, data?: ListAppsCommandOutput) => void
  ): void;
  listApps(
    args: ListAppsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAppsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListArtifactsCommand}
   */
  listArtifacts(): Promise<ListArtifactsCommandOutput>;
  listArtifacts(
    args: ListArtifactsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListArtifactsCommandOutput>;
  listArtifacts(
    args: ListArtifactsCommandInput,
    cb: (err: any, data?: ListArtifactsCommandOutput) => void
  ): void;
  listArtifacts(
    args: ListArtifactsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListArtifactsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssociationsCommand}
   */
  listAssociations(): Promise<ListAssociationsCommandOutput>;
  listAssociations(
    args: ListAssociationsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAssociationsCommandOutput>;
  listAssociations(
    args: ListAssociationsCommandInput,
    cb: (err: any, data?: ListAssociationsCommandOutput) => void
  ): void;
  listAssociations(
    args: ListAssociationsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAutoMLJobsCommand}
   */
  listAutoMLJobs(): Promise<ListAutoMLJobsCommandOutput>;
  listAutoMLJobs(
    args: ListAutoMLJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListAutoMLJobsCommandOutput>;
  listAutoMLJobs(
    args: ListAutoMLJobsCommandInput,
    cb: (err: any, data?: ListAutoMLJobsCommandOutput) => void
  ): void;
  listAutoMLJobs(
    args: ListAutoMLJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListAutoMLJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCandidatesCommand}
   */
  listCandidates(
    args: ListCandidatesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListCandidatesCommandOutput>;
  listCandidates(
    args: ListCandidatesCommandInput,
    cb: (err: any, data?: ListCandidatesCommandOutput) => void
  ): void;
  listCandidates(
    args: ListCandidatesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListCandidatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCandidatesForAutoMLJobCommand}
   */
  listCandidatesForAutoMLJob(
    args: ListCandidatesForAutoMLJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListCandidatesForAutoMLJobCommandOutput>;
  listCandidatesForAutoMLJob(
    args: ListCandidatesForAutoMLJobCommandInput,
    cb: (err: any, data?: ListCandidatesForAutoMLJobCommandOutput) => void
  ): void;
  listCandidatesForAutoMLJob(
    args: ListCandidatesForAutoMLJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListCandidatesForAutoMLJobCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCapacityReservationsCommand}
   */
  listCapacityReservations(): Promise<ListCapacityReservationsCommandOutput>;
  listCapacityReservations(
    args: ListCapacityReservationsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListCapacityReservationsCommandOutput>;
  listCapacityReservations(
    args: ListCapacityReservationsCommandInput,
    cb: (err: any, data?: ListCapacityReservationsCommandOutput) => void
  ): void;
  listCapacityReservations(
    args: ListCapacityReservationsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListCapacityReservationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClusterEventsCommand}
   */
  listClusterEvents(
    args: ListClusterEventsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListClusterEventsCommandOutput>;
  listClusterEvents(
    args: ListClusterEventsCommandInput,
    cb: (err: any, data?: ListClusterEventsCommandOutput) => void
  ): void;
  listClusterEvents(
    args: ListClusterEventsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListClusterEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClusterExtensionsCommand}
   */
  listClusterExtensions(
    args: ListClusterExtensionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListClusterExtensionsCommandOutput>;
  listClusterExtensions(
    args: ListClusterExtensionsCommandInput,
    cb: (err: any, data?: ListClusterExtensionsCommandOutput) => void
  ): void;
  listClusterExtensions(
    args: ListClusterExtensionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListClusterExtensionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClusterExtensionVersionsCommand}
   */
  listClusterExtensionVersions(
    args: ListClusterExtensionVersionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListClusterExtensionVersionsCommandOutput>;
  listClusterExtensionVersions(
    args: ListClusterExtensionVersionsCommandInput,
    cb: (err: any, data?: ListClusterExtensionVersionsCommandOutput) => void
  ): void;
  listClusterExtensionVersions(
    args: ListClusterExtensionVersionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListClusterExtensionVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClusterNodesCommand}
   */
  listClusterNodes(
    args: ListClusterNodesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListClusterNodesCommandOutput>;
  listClusterNodes(
    args: ListClusterNodesCommandInput,
    cb: (err: any, data?: ListClusterNodesCommandOutput) => void
  ): void;
  listClusterNodes(
    args: ListClusterNodesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListClusterNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClusterOperationsCommand}
   */
  listClusterOperations(
    args: ListClusterOperationsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListClusterOperationsCommandOutput>;
  listClusterOperations(
    args: ListClusterOperationsCommandInput,
    cb: (err: any, data?: ListClusterOperationsCommandOutput) => void
  ): void;
  listClusterOperations(
    args: ListClusterOperationsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListClusterOperationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClustersCommand}
   */
  listClusters(): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListClustersCommandOutput>;
  listClusters(
    args: ListClustersCommandInput,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;
  listClusters(
    args: ListClustersCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListClustersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListClusterSchedulerConfigsCommand}
   */
  listClusterSchedulerConfigs(): Promise<ListClusterSchedulerConfigsCommandOutput>;
  listClusterSchedulerConfigs(
    args: ListClusterSchedulerConfigsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListClusterSchedulerConfigsCommandOutput>;
  listClusterSchedulerConfigs(
    args: ListClusterSchedulerConfigsCommandInput,
    cb: (err: any, data?: ListClusterSchedulerConfigsCommandOutput) => void
  ): void;
  listClusterSchedulerConfigs(
    args: ListClusterSchedulerConfigsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListClusterSchedulerConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodeRepositoriesCommand}
   */
  listCodeRepositories(): Promise<ListCodeRepositoriesCommandOutput>;
  listCodeRepositories(
    args: ListCodeRepositoriesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListCodeRepositoriesCommandOutput>;
  listCodeRepositories(
    args: ListCodeRepositoriesCommandInput,
    cb: (err: any, data?: ListCodeRepositoriesCommandOutput) => void
  ): void;
  listCodeRepositories(
    args: ListCodeRepositoriesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListCodeRepositoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCompilationJobsCommand}
   */
  listCompilationJobs(): Promise<ListCompilationJobsCommandOutput>;
  listCompilationJobs(
    args: ListCompilationJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListCompilationJobsCommandOutput>;
  listCompilationJobs(
    args: ListCompilationJobsCommandInput,
    cb: (err: any, data?: ListCompilationJobsCommandOutput) => void
  ): void;
  listCompilationJobs(
    args: ListCompilationJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListCompilationJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComputeQuotasCommand}
   */
  listComputeQuotas(): Promise<ListComputeQuotasCommandOutput>;
  listComputeQuotas(
    args: ListComputeQuotasCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListComputeQuotasCommandOutput>;
  listComputeQuotas(
    args: ListComputeQuotasCommandInput,
    cb: (err: any, data?: ListComputeQuotasCommandOutput) => void
  ): void;
  listComputeQuotas(
    args: ListComputeQuotasCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListComputeQuotasCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContextsCommand}
   */
  listContexts(): Promise<ListContextsCommandOutput>;
  listContexts(
    args: ListContextsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListContextsCommandOutput>;
  listContexts(
    args: ListContextsCommandInput,
    cb: (err: any, data?: ListContextsCommandOutput) => void
  ): void;
  listContexts(
    args: ListContextsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListContextsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataQualityJobDefinitionsCommand}
   */
  listDataQualityJobDefinitions(): Promise<ListDataQualityJobDefinitionsCommandOutput>;
  listDataQualityJobDefinitions(
    args: ListDataQualityJobDefinitionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListDataQualityJobDefinitionsCommandOutput>;
  listDataQualityJobDefinitions(
    args: ListDataQualityJobDefinitionsCommandInput,
    cb: (err: any, data?: ListDataQualityJobDefinitionsCommandOutput) => void
  ): void;
  listDataQualityJobDefinitions(
    args: ListDataQualityJobDefinitionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListDataQualityJobDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDeviceFleetsCommand}
   */
  listDeviceFleets(): Promise<ListDeviceFleetsCommandOutput>;
  listDeviceFleets(
    args: ListDeviceFleetsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListDeviceFleetsCommandOutput>;
  listDeviceFleets(
    args: ListDeviceFleetsCommandInput,
    cb: (err: any, data?: ListDeviceFleetsCommandOutput) => void
  ): void;
  listDeviceFleets(
    args: ListDeviceFleetsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListDeviceFleetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDevicesCommand}
   */
  listDevices(): Promise<ListDevicesCommandOutput>;
  listDevices(
    args: ListDevicesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListDevicesCommandOutput>;
  listDevices(
    args: ListDevicesCommandInput,
    cb: (err: any, data?: ListDevicesCommandOutput) => void
  ): void;
  listDevices(
    args: ListDevicesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListDevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainsCommand}
   */
  listDomains(): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;
  listDomains(
    args: ListDomainsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEdgeDeploymentPlansCommand}
   */
  listEdgeDeploymentPlans(): Promise<ListEdgeDeploymentPlansCommandOutput>;
  listEdgeDeploymentPlans(
    args: ListEdgeDeploymentPlansCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListEdgeDeploymentPlansCommandOutput>;
  listEdgeDeploymentPlans(
    args: ListEdgeDeploymentPlansCommandInput,
    cb: (err: any, data?: ListEdgeDeploymentPlansCommandOutput) => void
  ): void;
  listEdgeDeploymentPlans(
    args: ListEdgeDeploymentPlansCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListEdgeDeploymentPlansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEdgePackagingJobsCommand}
   */
  listEdgePackagingJobs(): Promise<ListEdgePackagingJobsCommandOutput>;
  listEdgePackagingJobs(
    args: ListEdgePackagingJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListEdgePackagingJobsCommandOutput>;
  listEdgePackagingJobs(
    args: ListEdgePackagingJobsCommandInput,
    cb: (err: any, data?: ListEdgePackagingJobsCommandOutput) => void
  ): void;
  listEdgePackagingJobs(
    args: ListEdgePackagingJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListEdgePackagingJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEndpointConfigsCommand}
   */
  listEndpointConfigs(): Promise<ListEndpointConfigsCommandOutput>;
  listEndpointConfigs(
    args: ListEndpointConfigsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListEndpointConfigsCommandOutput>;
  listEndpointConfigs(
    args: ListEndpointConfigsCommandInput,
    cb: (err: any, data?: ListEndpointConfigsCommandOutput) => void
  ): void;
  listEndpointConfigs(
    args: ListEndpointConfigsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListEndpointConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEndpointsCommand}
   */
  listEndpoints(): Promise<ListEndpointsCommandOutput>;
  listEndpoints(
    args: ListEndpointsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListEndpointsCommandOutput>;
  listEndpoints(
    args: ListEndpointsCommandInput,
    cb: (err: any, data?: ListEndpointsCommandOutput) => void
  ): void;
  listEndpoints(
    args: ListEndpointsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExperimentsCommand}
   */
  listExperiments(): Promise<ListExperimentsCommandOutput>;
  listExperiments(
    args: ListExperimentsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListExperimentsCommandOutput>;
  listExperiments(
    args: ListExperimentsCommandInput,
    cb: (err: any, data?: ListExperimentsCommandOutput) => void
  ): void;
  listExperiments(
    args: ListExperimentsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListExperimentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFeatureGroupsCommand}
   */
  listFeatureGroups(): Promise<ListFeatureGroupsCommandOutput>;
  listFeatureGroups(
    args: ListFeatureGroupsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListFeatureGroupsCommandOutput>;
  listFeatureGroups(
    args: ListFeatureGroupsCommandInput,
    cb: (err: any, data?: ListFeatureGroupsCommandOutput) => void
  ): void;
  listFeatureGroups(
    args: ListFeatureGroupsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListFeatureGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFlowDefinitionsCommand}
   */
  listFlowDefinitions(): Promise<ListFlowDefinitionsCommandOutput>;
  listFlowDefinitions(
    args: ListFlowDefinitionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListFlowDefinitionsCommandOutput>;
  listFlowDefinitions(
    args: ListFlowDefinitionsCommandInput,
    cb: (err: any, data?: ListFlowDefinitionsCommandOutput) => void
  ): void;
  listFlowDefinitions(
    args: ListFlowDefinitionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListFlowDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGlobalInferenceGatewaysCommand}
   */
  listGlobalInferenceGateways(): Promise<ListGlobalInferenceGatewaysCommandOutput>;
  listGlobalInferenceGateways(
    args: ListGlobalInferenceGatewaysCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListGlobalInferenceGatewaysCommandOutput>;
  listGlobalInferenceGateways(
    args: ListGlobalInferenceGatewaysCommandInput,
    cb: (err: any, data?: ListGlobalInferenceGatewaysCommandOutput) => void
  ): void;
  listGlobalInferenceGateways(
    args: ListGlobalInferenceGatewaysCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListGlobalInferenceGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHubContentsCommand}
   */
  listHubContents(
    args: ListHubContentsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListHubContentsCommandOutput>;
  listHubContents(
    args: ListHubContentsCommandInput,
    cb: (err: any, data?: ListHubContentsCommandOutput) => void
  ): void;
  listHubContents(
    args: ListHubContentsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListHubContentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHubContentVersionsCommand}
   */
  listHubContentVersions(
    args: ListHubContentVersionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListHubContentVersionsCommandOutput>;
  listHubContentVersions(
    args: ListHubContentVersionsCommandInput,
    cb: (err: any, data?: ListHubContentVersionsCommandOutput) => void
  ): void;
  listHubContentVersions(
    args: ListHubContentVersionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListHubContentVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHubsCommand}
   */
  listHubs(): Promise<ListHubsCommandOutput>;
  listHubs(
    args: ListHubsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListHubsCommandOutput>;
  listHubs(
    args: ListHubsCommandInput,
    cb: (err: any, data?: ListHubsCommandOutput) => void
  ): void;
  listHubs(
    args: ListHubsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListHubsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHumanTaskUisCommand}
   */
  listHumanTaskUis(): Promise<ListHumanTaskUisCommandOutput>;
  listHumanTaskUis(
    args: ListHumanTaskUisCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListHumanTaskUisCommandOutput>;
  listHumanTaskUis(
    args: ListHumanTaskUisCommandInput,
    cb: (err: any, data?: ListHumanTaskUisCommandOutput) => void
  ): void;
  listHumanTaskUis(
    args: ListHumanTaskUisCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListHumanTaskUisCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHyperParameterTuningJobsCommand}
   */
  listHyperParameterTuningJobs(): Promise<ListHyperParameterTuningJobsCommandOutput>;
  listHyperParameterTuningJobs(
    args: ListHyperParameterTuningJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListHyperParameterTuningJobsCommandOutput>;
  listHyperParameterTuningJobs(
    args: ListHyperParameterTuningJobsCommandInput,
    cb: (err: any, data?: ListHyperParameterTuningJobsCommandOutput) => void
  ): void;
  listHyperParameterTuningJobs(
    args: ListHyperParameterTuningJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListHyperParameterTuningJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImagesCommand}
   */
  listImages(): Promise<ListImagesCommandOutput>;
  listImages(
    args: ListImagesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListImagesCommandOutput>;
  listImages(
    args: ListImagesCommandInput,
    cb: (err: any, data?: ListImagesCommandOutput) => void
  ): void;
  listImages(
    args: ListImagesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImageVersionsCommand}
   */
  listImageVersions(
    args: ListImageVersionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListImageVersionsCommandOutput>;
  listImageVersions(
    args: ListImageVersionsCommandInput,
    cb: (err: any, data?: ListImageVersionsCommandOutput) => void
  ): void;
  listImageVersions(
    args: ListImageVersionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListImageVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInferenceComponentsCommand}
   */
  listInferenceComponents(): Promise<ListInferenceComponentsCommandOutput>;
  listInferenceComponents(
    args: ListInferenceComponentsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListInferenceComponentsCommandOutput>;
  listInferenceComponents(
    args: ListInferenceComponentsCommandInput,
    cb: (err: any, data?: ListInferenceComponentsCommandOutput) => void
  ): void;
  listInferenceComponents(
    args: ListInferenceComponentsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListInferenceComponentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInferenceExperimentsCommand}
   */
  listInferenceExperiments(): Promise<ListInferenceExperimentsCommandOutput>;
  listInferenceExperiments(
    args: ListInferenceExperimentsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListInferenceExperimentsCommandOutput>;
  listInferenceExperiments(
    args: ListInferenceExperimentsCommandInput,
    cb: (err: any, data?: ListInferenceExperimentsCommandOutput) => void
  ): void;
  listInferenceExperiments(
    args: ListInferenceExperimentsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListInferenceExperimentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInferenceGatewaysCommand}
   */
  listInferenceGateways(
    args: ListInferenceGatewaysCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListInferenceGatewaysCommandOutput>;
  listInferenceGateways(
    args: ListInferenceGatewaysCommandInput,
    cb: (err: any, data?: ListInferenceGatewaysCommandOutput) => void
  ): void;
  listInferenceGateways(
    args: ListInferenceGatewaysCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListInferenceGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInferenceRecommendationsJobsCommand}
   */
  listInferenceRecommendationsJobs(): Promise<ListInferenceRecommendationsJobsCommandOutput>;
  listInferenceRecommendationsJobs(
    args: ListInferenceRecommendationsJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListInferenceRecommendationsJobsCommandOutput>;
  listInferenceRecommendationsJobs(
    args: ListInferenceRecommendationsJobsCommandInput,
    cb: (err: any, data?: ListInferenceRecommendationsJobsCommandOutput) => void
  ): void;
  listInferenceRecommendationsJobs(
    args: ListInferenceRecommendationsJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListInferenceRecommendationsJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInferenceRecommendationsJobStepsCommand}
   */
  listInferenceRecommendationsJobSteps(
    args: ListInferenceRecommendationsJobStepsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListInferenceRecommendationsJobStepsCommandOutput>;
  listInferenceRecommendationsJobSteps(
    args: ListInferenceRecommendationsJobStepsCommandInput,
    cb: (err: any, data?: ListInferenceRecommendationsJobStepsCommandOutput) => void
  ): void;
  listInferenceRecommendationsJobSteps(
    args: ListInferenceRecommendationsJobStepsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListInferenceRecommendationsJobStepsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInferenceRoutersCommand}
   */
  listInferenceRouters(): Promise<ListInferenceRoutersCommandOutput>;
  listInferenceRouters(
    args: ListInferenceRoutersCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListInferenceRoutersCommandOutput>;
  listInferenceRouters(
    args: ListInferenceRoutersCommandInput,
    cb: (err: any, data?: ListInferenceRoutersCommandOutput) => void
  ): void;
  listInferenceRouters(
    args: ListInferenceRoutersCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListInferenceRoutersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobsCommand}
   */
  listJobs(
    args: ListJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListJobsCommandOutput>;
  listJobs(
    args: ListJobsCommandInput,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;
  listJobs(
    args: ListJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListJobSchemaVersionsCommand}
   */
  listJobSchemaVersions(
    args: ListJobSchemaVersionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListJobSchemaVersionsCommandOutput>;
  listJobSchemaVersions(
    args: ListJobSchemaVersionsCommandInput,
    cb: (err: any, data?: ListJobSchemaVersionsCommandOutput) => void
  ): void;
  listJobSchemaVersions(
    args: ListJobSchemaVersionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListJobSchemaVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLabelingJobsCommand}
   */
  listLabelingJobs(): Promise<ListLabelingJobsCommandOutput>;
  listLabelingJobs(
    args: ListLabelingJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListLabelingJobsCommandOutput>;
  listLabelingJobs(
    args: ListLabelingJobsCommandInput,
    cb: (err: any, data?: ListLabelingJobsCommandOutput) => void
  ): void;
  listLabelingJobs(
    args: ListLabelingJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListLabelingJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLabelingJobsForWorkteamCommand}
   */
  listLabelingJobsForWorkteam(
    args: ListLabelingJobsForWorkteamCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListLabelingJobsForWorkteamCommandOutput>;
  listLabelingJobsForWorkteam(
    args: ListLabelingJobsForWorkteamCommandInput,
    cb: (err: any, data?: ListLabelingJobsForWorkteamCommandOutput) => void
  ): void;
  listLabelingJobsForWorkteam(
    args: ListLabelingJobsForWorkteamCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListLabelingJobsForWorkteamCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLeaderboardsCommand}
   */
  listLeaderboards(): Promise<ListLeaderboardsCommandOutput>;
  listLeaderboards(
    args: ListLeaderboardsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListLeaderboardsCommandOutput>;
  listLeaderboards(
    args: ListLeaderboardsCommandInput,
    cb: (err: any, data?: ListLeaderboardsCommandOutput) => void
  ): void;
  listLeaderboards(
    args: ListLeaderboardsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListLeaderboardsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLineageGroupsCommand}
   */
  listLineageGroups(): Promise<ListLineageGroupsCommandOutput>;
  listLineageGroups(
    args: ListLineageGroupsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListLineageGroupsCommandOutput>;
  listLineageGroups(
    args: ListLineageGroupsCommandInput,
    cb: (err: any, data?: ListLineageGroupsCommandOutput) => void
  ): void;
  listLineageGroups(
    args: ListLineageGroupsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListLineageGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMlflowAppsCommand}
   */
  listMlflowApps(): Promise<ListMlflowAppsCommandOutput>;
  listMlflowApps(
    args: ListMlflowAppsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListMlflowAppsCommandOutput>;
  listMlflowApps(
    args: ListMlflowAppsCommandInput,
    cb: (err: any, data?: ListMlflowAppsCommandOutput) => void
  ): void;
  listMlflowApps(
    args: ListMlflowAppsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListMlflowAppsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMlflowTrackingServersCommand}
   */
  listMlflowTrackingServers(): Promise<ListMlflowTrackingServersCommandOutput>;
  listMlflowTrackingServers(
    args: ListMlflowTrackingServersCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListMlflowTrackingServersCommandOutput>;
  listMlflowTrackingServers(
    args: ListMlflowTrackingServersCommandInput,
    cb: (err: any, data?: ListMlflowTrackingServersCommandOutput) => void
  ): void;
  listMlflowTrackingServers(
    args: ListMlflowTrackingServersCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListMlflowTrackingServersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelBiasJobDefinitionsCommand}
   */
  listModelBiasJobDefinitions(): Promise<ListModelBiasJobDefinitionsCommandOutput>;
  listModelBiasJobDefinitions(
    args: ListModelBiasJobDefinitionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelBiasJobDefinitionsCommandOutput>;
  listModelBiasJobDefinitions(
    args: ListModelBiasJobDefinitionsCommandInput,
    cb: (err: any, data?: ListModelBiasJobDefinitionsCommandOutput) => void
  ): void;
  listModelBiasJobDefinitions(
    args: ListModelBiasJobDefinitionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelBiasJobDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelCardExportJobsCommand}
   */
  listModelCardExportJobs(
    args: ListModelCardExportJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelCardExportJobsCommandOutput>;
  listModelCardExportJobs(
    args: ListModelCardExportJobsCommandInput,
    cb: (err: any, data?: ListModelCardExportJobsCommandOutput) => void
  ): void;
  listModelCardExportJobs(
    args: ListModelCardExportJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelCardExportJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelCardsCommand}
   */
  listModelCards(): Promise<ListModelCardsCommandOutput>;
  listModelCards(
    args: ListModelCardsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelCardsCommandOutput>;
  listModelCards(
    args: ListModelCardsCommandInput,
    cb: (err: any, data?: ListModelCardsCommandOutput) => void
  ): void;
  listModelCards(
    args: ListModelCardsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelCardsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelCardVersionsCommand}
   */
  listModelCardVersions(
    args: ListModelCardVersionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelCardVersionsCommandOutput>;
  listModelCardVersions(
    args: ListModelCardVersionsCommandInput,
    cb: (err: any, data?: ListModelCardVersionsCommandOutput) => void
  ): void;
  listModelCardVersions(
    args: ListModelCardVersionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelCardVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelExplainabilityJobDefinitionsCommand}
   */
  listModelExplainabilityJobDefinitions(): Promise<ListModelExplainabilityJobDefinitionsCommandOutput>;
  listModelExplainabilityJobDefinitions(
    args: ListModelExplainabilityJobDefinitionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelExplainabilityJobDefinitionsCommandOutput>;
  listModelExplainabilityJobDefinitions(
    args: ListModelExplainabilityJobDefinitionsCommandInput,
    cb: (err: any, data?: ListModelExplainabilityJobDefinitionsCommandOutput) => void
  ): void;
  listModelExplainabilityJobDefinitions(
    args: ListModelExplainabilityJobDefinitionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelExplainabilityJobDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelMetadataCommand}
   */
  listModelMetadata(): Promise<ListModelMetadataCommandOutput>;
  listModelMetadata(
    args: ListModelMetadataCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelMetadataCommandOutput>;
  listModelMetadata(
    args: ListModelMetadataCommandInput,
    cb: (err: any, data?: ListModelMetadataCommandOutput) => void
  ): void;
  listModelMetadata(
    args: ListModelMetadataCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelMonitorConfigsCommand}
   */
  listModelMonitorConfigs(
    args: ListModelMonitorConfigsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelMonitorConfigsCommandOutput>;
  listModelMonitorConfigs(
    args: ListModelMonitorConfigsCommandInput,
    cb: (err: any, data?: ListModelMonitorConfigsCommandOutput) => void
  ): void;
  listModelMonitorConfigs(
    args: ListModelMonitorConfigsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelMonitorConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelMonitorExecutionsCommand}
   */
  listModelMonitorExecutions(
    args: ListModelMonitorExecutionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelMonitorExecutionsCommandOutput>;
  listModelMonitorExecutions(
    args: ListModelMonitorExecutionsCommandInput,
    cb: (err: any, data?: ListModelMonitorExecutionsCommandOutput) => void
  ): void;
  listModelMonitorExecutions(
    args: ListModelMonitorExecutionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelMonitorExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelPackageGroupsCommand}
   */
  listModelPackageGroups(): Promise<ListModelPackageGroupsCommandOutput>;
  listModelPackageGroups(
    args: ListModelPackageGroupsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelPackageGroupsCommandOutput>;
  listModelPackageGroups(
    args: ListModelPackageGroupsCommandInput,
    cb: (err: any, data?: ListModelPackageGroupsCommandOutput) => void
  ): void;
  listModelPackageGroups(
    args: ListModelPackageGroupsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelPackageGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelPackagesCommand}
   */
  listModelPackages(): Promise<ListModelPackagesCommandOutput>;
  listModelPackages(
    args: ListModelPackagesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelPackagesCommandOutput>;
  listModelPackages(
    args: ListModelPackagesCommandInput,
    cb: (err: any, data?: ListModelPackagesCommandOutput) => void
  ): void;
  listModelPackages(
    args: ListModelPackagesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelPackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelQualityJobDefinitionsCommand}
   */
  listModelQualityJobDefinitions(): Promise<ListModelQualityJobDefinitionsCommandOutput>;
  listModelQualityJobDefinitions(
    args: ListModelQualityJobDefinitionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelQualityJobDefinitionsCommandOutput>;
  listModelQualityJobDefinitions(
    args: ListModelQualityJobDefinitionsCommandInput,
    cb: (err: any, data?: ListModelQualityJobDefinitionsCommandOutput) => void
  ): void;
  listModelQualityJobDefinitions(
    args: ListModelQualityJobDefinitionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelQualityJobDefinitionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListModelsCommand}
   */
  listModels(): Promise<ListModelsCommandOutput>;
  listModels(
    args: ListModelsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListModelsCommandOutput>;
  listModels(
    args: ListModelsCommandInput,
    cb: (err: any, data?: ListModelsCommandOutput) => void
  ): void;
  listModels(
    args: ListModelsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListModelsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMonitoringAlertHistoryCommand}
   */
  listMonitoringAlertHistory(): Promise<ListMonitoringAlertHistoryCommandOutput>;
  listMonitoringAlertHistory(
    args: ListMonitoringAlertHistoryCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListMonitoringAlertHistoryCommandOutput>;
  listMonitoringAlertHistory(
    args: ListMonitoringAlertHistoryCommandInput,
    cb: (err: any, data?: ListMonitoringAlertHistoryCommandOutput) => void
  ): void;
  listMonitoringAlertHistory(
    args: ListMonitoringAlertHistoryCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListMonitoringAlertHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMonitoringAlertsCommand}
   */
  listMonitoringAlerts(
    args: ListMonitoringAlertsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListMonitoringAlertsCommandOutput>;
  listMonitoringAlerts(
    args: ListMonitoringAlertsCommandInput,
    cb: (err: any, data?: ListMonitoringAlertsCommandOutput) => void
  ): void;
  listMonitoringAlerts(
    args: ListMonitoringAlertsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListMonitoringAlertsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMonitoringExecutionsCommand}
   */
  listMonitoringExecutions(): Promise<ListMonitoringExecutionsCommandOutput>;
  listMonitoringExecutions(
    args: ListMonitoringExecutionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListMonitoringExecutionsCommandOutput>;
  listMonitoringExecutions(
    args: ListMonitoringExecutionsCommandInput,
    cb: (err: any, data?: ListMonitoringExecutionsCommandOutput) => void
  ): void;
  listMonitoringExecutions(
    args: ListMonitoringExecutionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListMonitoringExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMonitoringSchedulesCommand}
   */
  listMonitoringSchedules(): Promise<ListMonitoringSchedulesCommandOutput>;
  listMonitoringSchedules(
    args: ListMonitoringSchedulesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListMonitoringSchedulesCommandOutput>;
  listMonitoringSchedules(
    args: ListMonitoringSchedulesCommandInput,
    cb: (err: any, data?: ListMonitoringSchedulesCommandOutput) => void
  ): void;
  listMonitoringSchedules(
    args: ListMonitoringSchedulesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListMonitoringSchedulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNotebookInstanceLifecycleConfigsCommand}
   */
  listNotebookInstanceLifecycleConfigs(): Promise<ListNotebookInstanceLifecycleConfigsCommandOutput>;
  listNotebookInstanceLifecycleConfigs(
    args: ListNotebookInstanceLifecycleConfigsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListNotebookInstanceLifecycleConfigsCommandOutput>;
  listNotebookInstanceLifecycleConfigs(
    args: ListNotebookInstanceLifecycleConfigsCommandInput,
    cb: (err: any, data?: ListNotebookInstanceLifecycleConfigsCommandOutput) => void
  ): void;
  listNotebookInstanceLifecycleConfigs(
    args: ListNotebookInstanceLifecycleConfigsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListNotebookInstanceLifecycleConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNotebookInstancesCommand}
   */
  listNotebookInstances(): Promise<ListNotebookInstancesCommandOutput>;
  listNotebookInstances(
    args: ListNotebookInstancesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListNotebookInstancesCommandOutput>;
  listNotebookInstances(
    args: ListNotebookInstancesCommandInput,
    cb: (err: any, data?: ListNotebookInstancesCommandOutput) => void
  ): void;
  listNotebookInstances(
    args: ListNotebookInstancesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListNotebookInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOptimizationJobsCommand}
   */
  listOptimizationJobs(): Promise<ListOptimizationJobsCommandOutput>;
  listOptimizationJobs(
    args: ListOptimizationJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListOptimizationJobsCommandOutput>;
  listOptimizationJobs(
    args: ListOptimizationJobsCommandInput,
    cb: (err: any, data?: ListOptimizationJobsCommandOutput) => void
  ): void;
  listOptimizationJobs(
    args: ListOptimizationJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListOptimizationJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPartnerAppsCommand}
   */
  listPartnerApps(): Promise<ListPartnerAppsCommandOutput>;
  listPartnerApps(
    args: ListPartnerAppsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListPartnerAppsCommandOutput>;
  listPartnerApps(
    args: ListPartnerAppsCommandInput,
    cb: (err: any, data?: ListPartnerAppsCommandOutput) => void
  ): void;
  listPartnerApps(
    args: ListPartnerAppsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListPartnerAppsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelineExecutionsCommand}
   */
  listPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListPipelineExecutionsCommandOutput>;
  listPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    cb: (err: any, data?: ListPipelineExecutionsCommandOutput) => void
  ): void;
  listPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListPipelineExecutionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelineExecutionStepsCommand}
   */
  listPipelineExecutionSteps(): Promise<ListPipelineExecutionStepsCommandOutput>;
  listPipelineExecutionSteps(
    args: ListPipelineExecutionStepsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListPipelineExecutionStepsCommandOutput>;
  listPipelineExecutionSteps(
    args: ListPipelineExecutionStepsCommandInput,
    cb: (err: any, data?: ListPipelineExecutionStepsCommandOutput) => void
  ): void;
  listPipelineExecutionSteps(
    args: ListPipelineExecutionStepsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListPipelineExecutionStepsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelineParametersForExecutionCommand}
   */
  listPipelineParametersForExecution(
    args: ListPipelineParametersForExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListPipelineParametersForExecutionCommandOutput>;
  listPipelineParametersForExecution(
    args: ListPipelineParametersForExecutionCommandInput,
    cb: (err: any, data?: ListPipelineParametersForExecutionCommandOutput) => void
  ): void;
  listPipelineParametersForExecution(
    args: ListPipelineParametersForExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListPipelineParametersForExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelinesCommand}
   */
  listPipelines(): Promise<ListPipelinesCommandOutput>;
  listPipelines(
    args: ListPipelinesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListPipelinesCommandOutput>;
  listPipelines(
    args: ListPipelinesCommandInput,
    cb: (err: any, data?: ListPipelinesCommandOutput) => void
  ): void;
  listPipelines(
    args: ListPipelinesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListPipelinesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPipelineVersionsCommand}
   */
  listPipelineVersions(
    args: ListPipelineVersionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListPipelineVersionsCommandOutput>;
  listPipelineVersions(
    args: ListPipelineVersionsCommandInput,
    cb: (err: any, data?: ListPipelineVersionsCommandOutput) => void
  ): void;
  listPipelineVersions(
    args: ListPipelineVersionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListPipelineVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProcessingJobsCommand}
   */
  listProcessingJobs(): Promise<ListProcessingJobsCommandOutput>;
  listProcessingJobs(
    args: ListProcessingJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListProcessingJobsCommandOutput>;
  listProcessingJobs(
    args: ListProcessingJobsCommandInput,
    cb: (err: any, data?: ListProcessingJobsCommandOutput) => void
  ): void;
  listProcessingJobs(
    args: ListProcessingJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListProcessingJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProjectsCommand}
   */
  listProjects(): Promise<ListProjectsCommandOutput>;
  listProjects(
    args: ListProjectsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListProjectsCommandOutput>;
  listProjects(
    args: ListProjectsCommandInput,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;
  listProjects(
    args: ListProjectsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListProjectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceCatalogsCommand}
   */
  listResourceCatalogs(): Promise<ListResourceCatalogsCommandOutput>;
  listResourceCatalogs(
    args: ListResourceCatalogsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListResourceCatalogsCommandOutput>;
  listResourceCatalogs(
    args: ListResourceCatalogsCommandInput,
    cb: (err: any, data?: ListResourceCatalogsCommandOutput) => void
  ): void;
  listResourceCatalogs(
    args: ListResourceCatalogsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListResourceCatalogsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSpacesCommand}
   */
  listSpaces(): Promise<ListSpacesCommandOutput>;
  listSpaces(
    args: ListSpacesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListSpacesCommandOutput>;
  listSpaces(
    args: ListSpacesCommandInput,
    cb: (err: any, data?: ListSpacesCommandOutput) => void
  ): void;
  listSpaces(
    args: ListSpacesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListSpacesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStageDevicesCommand}
   */
  listStageDevices(
    args: ListStageDevicesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListStageDevicesCommandOutput>;
  listStageDevices(
    args: ListStageDevicesCommandInput,
    cb: (err: any, data?: ListStageDevicesCommandOutput) => void
  ): void;
  listStageDevices(
    args: ListStageDevicesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListStageDevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStudioLifecycleConfigsCommand}
   */
  listStudioLifecycleConfigs(): Promise<ListStudioLifecycleConfigsCommandOutput>;
  listStudioLifecycleConfigs(
    args: ListStudioLifecycleConfigsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListStudioLifecycleConfigsCommandOutput>;
  listStudioLifecycleConfigs(
    args: ListStudioLifecycleConfigsCommandInput,
    cb: (err: any, data?: ListStudioLifecycleConfigsCommandOutput) => void
  ): void;
  listStudioLifecycleConfigs(
    args: ListStudioLifecycleConfigsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListStudioLifecycleConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSubscribedWorkteamsCommand}
   */
  listSubscribedWorkteams(): Promise<ListSubscribedWorkteamsCommandOutput>;
  listSubscribedWorkteams(
    args: ListSubscribedWorkteamsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListSubscribedWorkteamsCommandOutput>;
  listSubscribedWorkteams(
    args: ListSubscribedWorkteamsCommandInput,
    cb: (err: any, data?: ListSubscribedWorkteamsCommandOutput) => void
  ): void;
  listSubscribedWorkteams(
    args: ListSubscribedWorkteamsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListSubscribedWorkteamsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsCommand}
   */
  listTags(
    args: ListTagsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTagsCommandOutput>;
  listTags(
    args: ListTagsCommandInput,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;
  listTags(
    args: ListTagsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrainingJobsCommand}
   */
  listTrainingJobs(): Promise<ListTrainingJobsCommandOutput>;
  listTrainingJobs(
    args: ListTrainingJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTrainingJobsCommandOutput>;
  listTrainingJobs(
    args: ListTrainingJobsCommandInput,
    cb: (err: any, data?: ListTrainingJobsCommandOutput) => void
  ): void;
  listTrainingJobs(
    args: ListTrainingJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTrainingJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrainingJobsForHyperParameterTuningJobCommand}
   */
  listTrainingJobsForHyperParameterTuningJob(
    args: ListTrainingJobsForHyperParameterTuningJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTrainingJobsForHyperParameterTuningJobCommandOutput>;
  listTrainingJobsForHyperParameterTuningJob(
    args: ListTrainingJobsForHyperParameterTuningJobCommandInput,
    cb: (err: any, data?: ListTrainingJobsForHyperParameterTuningJobCommandOutput) => void
  ): void;
  listTrainingJobsForHyperParameterTuningJob(
    args: ListTrainingJobsForHyperParameterTuningJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTrainingJobsForHyperParameterTuningJobCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrainingPlansCommand}
   */
  listTrainingPlans(): Promise<ListTrainingPlansCommandOutput>;
  listTrainingPlans(
    args: ListTrainingPlansCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTrainingPlansCommandOutput>;
  listTrainingPlans(
    args: ListTrainingPlansCommandInput,
    cb: (err: any, data?: ListTrainingPlansCommandOutput) => void
  ): void;
  listTrainingPlans(
    args: ListTrainingPlansCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTrainingPlansCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrainingSessionsCommand}
   */
  listTrainingSessions(): Promise<ListTrainingSessionsCommandOutput>;
  listTrainingSessions(
    args: ListTrainingSessionsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTrainingSessionsCommandOutput>;
  listTrainingSessions(
    args: ListTrainingSessionsCommandInput,
    cb: (err: any, data?: ListTrainingSessionsCommandOutput) => void
  ): void;
  listTrainingSessions(
    args: ListTrainingSessionsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTrainingSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTransformJobsCommand}
   */
  listTransformJobs(): Promise<ListTransformJobsCommandOutput>;
  listTransformJobs(
    args: ListTransformJobsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTransformJobsCommandOutput>;
  listTransformJobs(
    args: ListTransformJobsCommandInput,
    cb: (err: any, data?: ListTransformJobsCommandOutput) => void
  ): void;
  listTransformJobs(
    args: ListTransformJobsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTransformJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrialComponentsCommand}
   */
  listTrialComponents(): Promise<ListTrialComponentsCommandOutput>;
  listTrialComponents(
    args: ListTrialComponentsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTrialComponentsCommandOutput>;
  listTrialComponents(
    args: ListTrialComponentsCommandInput,
    cb: (err: any, data?: ListTrialComponentsCommandOutput) => void
  ): void;
  listTrialComponents(
    args: ListTrialComponentsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTrialComponentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTrialsCommand}
   */
  listTrials(): Promise<ListTrialsCommandOutput>;
  listTrials(
    args: ListTrialsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListTrialsCommandOutput>;
  listTrials(
    args: ListTrialsCommandInput,
    cb: (err: any, data?: ListTrialsCommandOutput) => void
  ): void;
  listTrials(
    args: ListTrialsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListTrialsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUltraServersByReservedCapacityCommand}
   */
  listUltraServersByReservedCapacity(
    args: ListUltraServersByReservedCapacityCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListUltraServersByReservedCapacityCommandOutput>;
  listUltraServersByReservedCapacity(
    args: ListUltraServersByReservedCapacityCommandInput,
    cb: (err: any, data?: ListUltraServersByReservedCapacityCommandOutput) => void
  ): void;
  listUltraServersByReservedCapacity(
    args: ListUltraServersByReservedCapacityCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListUltraServersByReservedCapacityCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUserProfilesCommand}
   */
  listUserProfiles(): Promise<ListUserProfilesCommandOutput>;
  listUserProfiles(
    args: ListUserProfilesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListUserProfilesCommandOutput>;
  listUserProfiles(
    args: ListUserProfilesCommandInput,
    cb: (err: any, data?: ListUserProfilesCommandOutput) => void
  ): void;
  listUserProfiles(
    args: ListUserProfilesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListUserProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkforcesCommand}
   */
  listWorkforces(): Promise<ListWorkforcesCommandOutput>;
  listWorkforces(
    args: ListWorkforcesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListWorkforcesCommandOutput>;
  listWorkforces(
    args: ListWorkforcesCommandInput,
    cb: (err: any, data?: ListWorkforcesCommandOutput) => void
  ): void;
  listWorkforces(
    args: ListWorkforcesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListWorkforcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkteamsCommand}
   */
  listWorkteams(): Promise<ListWorkteamsCommandOutput>;
  listWorkteams(
    args: ListWorkteamsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<ListWorkteamsCommandOutput>;
  listWorkteams(
    args: ListWorkteamsCommandInput,
    cb: (err: any, data?: ListWorkteamsCommandOutput) => void
  ): void;
  listWorkteams(
    args: ListWorkteamsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: ListWorkteamsCommandOutput) => void
  ): void;

  /**
   * @see {@link MoveClusterNodesCommand}
   */
  moveClusterNodes(
    args: MoveClusterNodesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<MoveClusterNodesCommandOutput>;
  moveClusterNodes(
    args: MoveClusterNodesCommandInput,
    cb: (err: any, data?: MoveClusterNodesCommandOutput) => void
  ): void;
  moveClusterNodes(
    args: MoveClusterNodesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: MoveClusterNodesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEndpointPolicyCommand}
   */
  putEndpointPolicy(
    args: PutEndpointPolicyCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<PutEndpointPolicyCommandOutput>;
  putEndpointPolicy(
    args: PutEndpointPolicyCommandInput,
    cb: (err: any, data?: PutEndpointPolicyCommandOutput) => void
  ): void;
  putEndpointPolicy(
    args: PutEndpointPolicyCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: PutEndpointPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutModelPackageGroupPolicyCommand}
   */
  putModelPackageGroupPolicy(
    args: PutModelPackageGroupPolicyCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<PutModelPackageGroupPolicyCommandOutput>;
  putModelPackageGroupPolicy(
    args: PutModelPackageGroupPolicyCommandInput,
    cb: (err: any, data?: PutModelPackageGroupPolicyCommandOutput) => void
  ): void;
  putModelPackageGroupPolicy(
    args: PutModelPackageGroupPolicyCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: PutModelPackageGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link QueryLineageCommand}
   */
  queryLineage(): Promise<QueryLineageCommandOutput>;
  queryLineage(
    args: QueryLineageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<QueryLineageCommandOutput>;
  queryLineage(
    args: QueryLineageCommandInput,
    cb: (err: any, data?: QueryLineageCommandOutput) => void
  ): void;
  queryLineage(
    args: QueryLineageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: QueryLineageCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterDevicesCommand}
   */
  registerDevices(
    args: RegisterDevicesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<RegisterDevicesCommandOutput>;
  registerDevices(
    args: RegisterDevicesCommandInput,
    cb: (err: any, data?: RegisterDevicesCommandOutput) => void
  ): void;
  registerDevices(
    args: RegisterDevicesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: RegisterDevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveInferenceGatewayCommand}
   */
  removeInferenceGateway(
    args: RemoveInferenceGatewayCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<RemoveInferenceGatewayCommandOutput>;
  removeInferenceGateway(
    args: RemoveInferenceGatewayCommandInput,
    cb: (err: any, data?: RemoveInferenceGatewayCommandOutput) => void
  ): void;
  removeInferenceGateway(
    args: RemoveInferenceGatewayCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: RemoveInferenceGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link RenderUiTemplateCommand}
   */
  renderUiTemplate(
    args: RenderUiTemplateCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<RenderUiTemplateCommandOutput>;
  renderUiTemplate(
    args: RenderUiTemplateCommandInput,
    cb: (err: any, data?: RenderUiTemplateCommandOutput) => void
  ): void;
  renderUiTemplate(
    args: RenderUiTemplateCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: RenderUiTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link RetryPipelineExecutionCommand}
   */
  retryPipelineExecution(
    args: RetryPipelineExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<RetryPipelineExecutionCommandOutput>;
  retryPipelineExecution(
    args: RetryPipelineExecutionCommandInput,
    cb: (err: any, data?: RetryPipelineExecutionCommandOutput) => void
  ): void;
  retryPipelineExecution(
    args: RetryPipelineExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: RetryPipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchCommand}
   */
  search(
    args: SearchCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<SearchCommandOutput>;
  search(
    args: SearchCommandInput,
    cb: (err: any, data?: SearchCommandOutput) => void
  ): void;
  search(
    args: SearchCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: SearchCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchTrainingPlanOfferingsCommand}
   */
  searchTrainingPlanOfferings(): Promise<SearchTrainingPlanOfferingsCommandOutput>;
  searchTrainingPlanOfferings(
    args: SearchTrainingPlanOfferingsCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<SearchTrainingPlanOfferingsCommandOutput>;
  searchTrainingPlanOfferings(
    args: SearchTrainingPlanOfferingsCommandInput,
    cb: (err: any, data?: SearchTrainingPlanOfferingsCommandOutput) => void
  ): void;
  searchTrainingPlanOfferings(
    args: SearchTrainingPlanOfferingsCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: SearchTrainingPlanOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link SendPipelineExecutionStepFailureCommand}
   */
  sendPipelineExecutionStepFailure(
    args: SendPipelineExecutionStepFailureCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<SendPipelineExecutionStepFailureCommandOutput>;
  sendPipelineExecutionStepFailure(
    args: SendPipelineExecutionStepFailureCommandInput,
    cb: (err: any, data?: SendPipelineExecutionStepFailureCommandOutput) => void
  ): void;
  sendPipelineExecutionStepFailure(
    args: SendPipelineExecutionStepFailureCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: SendPipelineExecutionStepFailureCommandOutput) => void
  ): void;

  /**
   * @see {@link SendPipelineExecutionStepSuccessCommand}
   */
  sendPipelineExecutionStepSuccess(
    args: SendPipelineExecutionStepSuccessCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<SendPipelineExecutionStepSuccessCommandOutput>;
  sendPipelineExecutionStepSuccess(
    args: SendPipelineExecutionStepSuccessCommandInput,
    cb: (err: any, data?: SendPipelineExecutionStepSuccessCommandOutput) => void
  ): void;
  sendPipelineExecutionStepSuccess(
    args: SendPipelineExecutionStepSuccessCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: SendPipelineExecutionStepSuccessCommandOutput) => void
  ): void;

  /**
   * @see {@link StartClusterHealthCheckCommand}
   */
  startClusterHealthCheck(
    args: StartClusterHealthCheckCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartClusterHealthCheckCommandOutput>;
  startClusterHealthCheck(
    args: StartClusterHealthCheckCommandInput,
    cb: (err: any, data?: StartClusterHealthCheckCommandOutput) => void
  ): void;
  startClusterHealthCheck(
    args: StartClusterHealthCheckCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartClusterHealthCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link StartEdgeDeploymentStageCommand}
   */
  startEdgeDeploymentStage(
    args: StartEdgeDeploymentStageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartEdgeDeploymentStageCommandOutput>;
  startEdgeDeploymentStage(
    args: StartEdgeDeploymentStageCommandInput,
    cb: (err: any, data?: StartEdgeDeploymentStageCommandOutput) => void
  ): void;
  startEdgeDeploymentStage(
    args: StartEdgeDeploymentStageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartEdgeDeploymentStageCommandOutput) => void
  ): void;

  /**
   * @see {@link StartInferenceExperimentCommand}
   */
  startInferenceExperiment(
    args: StartInferenceExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartInferenceExperimentCommandOutput>;
  startInferenceExperiment(
    args: StartInferenceExperimentCommandInput,
    cb: (err: any, data?: StartInferenceExperimentCommandOutput) => void
  ): void;
  startInferenceExperiment(
    args: StartInferenceExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartInferenceExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMlflowTrackingServerCommand}
   */
  startMlflowTrackingServer(
    args: StartMlflowTrackingServerCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartMlflowTrackingServerCommandOutput>;
  startMlflowTrackingServer(
    args: StartMlflowTrackingServerCommandInput,
    cb: (err: any, data?: StartMlflowTrackingServerCommandOutput) => void
  ): void;
  startMlflowTrackingServer(
    args: StartMlflowTrackingServerCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartMlflowTrackingServerCommandOutput) => void
  ): void;

  /**
   * @see {@link StartMonitoringScheduleCommand}
   */
  startMonitoringSchedule(
    args: StartMonitoringScheduleCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartMonitoringScheduleCommandOutput>;
  startMonitoringSchedule(
    args: StartMonitoringScheduleCommandInput,
    cb: (err: any, data?: StartMonitoringScheduleCommandOutput) => void
  ): void;
  startMonitoringSchedule(
    args: StartMonitoringScheduleCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartMonitoringScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link StartNotebookInstanceCommand}
   */
  startNotebookInstance(
    args: StartNotebookInstanceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartNotebookInstanceCommandOutput>;
  startNotebookInstance(
    args: StartNotebookInstanceCommandInput,
    cb: (err: any, data?: StartNotebookInstanceCommandOutput) => void
  ): void;
  startNotebookInstance(
    args: StartNotebookInstanceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartNotebookInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link StartPipelineExecutionCommand}
   */
  startPipelineExecution(
    args: StartPipelineExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartPipelineExecutionCommandOutput>;
  startPipelineExecution(
    args: StartPipelineExecutionCommandInput,
    cb: (err: any, data?: StartPipelineExecutionCommandOutput) => void
  ): void;
  startPipelineExecution(
    args: StartPipelineExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartPipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartSessionCommand}
   */
  startSession(
    args: StartSessionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StartSessionCommandOutput>;
  startSession(
    args: StartSessionCommandInput,
    cb: (err: any, data?: StartSessionCommandOutput) => void
  ): void;
  startSession(
    args: StartSessionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StartSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link StopAIBenchmarkJobCommand}
   */
  stopAIBenchmarkJob(
    args: StopAIBenchmarkJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopAIBenchmarkJobCommandOutput>;
  stopAIBenchmarkJob(
    args: StopAIBenchmarkJobCommandInput,
    cb: (err: any, data?: StopAIBenchmarkJobCommandOutput) => void
  ): void;
  stopAIBenchmarkJob(
    args: StopAIBenchmarkJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopAIBenchmarkJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopAIRecommendationJobCommand}
   */
  stopAIRecommendationJob(
    args: StopAIRecommendationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopAIRecommendationJobCommandOutput>;
  stopAIRecommendationJob(
    args: StopAIRecommendationJobCommandInput,
    cb: (err: any, data?: StopAIRecommendationJobCommandOutput) => void
  ): void;
  stopAIRecommendationJob(
    args: StopAIRecommendationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopAIRecommendationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopAutoMLJobCommand}
   */
  stopAutoMLJob(
    args: StopAutoMLJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopAutoMLJobCommandOutput>;
  stopAutoMLJob(
    args: StopAutoMLJobCommandInput,
    cb: (err: any, data?: StopAutoMLJobCommandOutput) => void
  ): void;
  stopAutoMLJob(
    args: StopAutoMLJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopAutoMLJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopCompilationJobCommand}
   */
  stopCompilationJob(
    args: StopCompilationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopCompilationJobCommandOutput>;
  stopCompilationJob(
    args: StopCompilationJobCommandInput,
    cb: (err: any, data?: StopCompilationJobCommandOutput) => void
  ): void;
  stopCompilationJob(
    args: StopCompilationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopCompilationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopEdgeDeploymentStageCommand}
   */
  stopEdgeDeploymentStage(
    args: StopEdgeDeploymentStageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopEdgeDeploymentStageCommandOutput>;
  stopEdgeDeploymentStage(
    args: StopEdgeDeploymentStageCommandInput,
    cb: (err: any, data?: StopEdgeDeploymentStageCommandOutput) => void
  ): void;
  stopEdgeDeploymentStage(
    args: StopEdgeDeploymentStageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopEdgeDeploymentStageCommandOutput) => void
  ): void;

  /**
   * @see {@link StopEdgePackagingJobCommand}
   */
  stopEdgePackagingJob(
    args: StopEdgePackagingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopEdgePackagingJobCommandOutput>;
  stopEdgePackagingJob(
    args: StopEdgePackagingJobCommandInput,
    cb: (err: any, data?: StopEdgePackagingJobCommandOutput) => void
  ): void;
  stopEdgePackagingJob(
    args: StopEdgePackagingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopEdgePackagingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopHyperParameterTuningJobCommand}
   */
  stopHyperParameterTuningJob(
    args: StopHyperParameterTuningJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopHyperParameterTuningJobCommandOutput>;
  stopHyperParameterTuningJob(
    args: StopHyperParameterTuningJobCommandInput,
    cb: (err: any, data?: StopHyperParameterTuningJobCommandOutput) => void
  ): void;
  stopHyperParameterTuningJob(
    args: StopHyperParameterTuningJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopHyperParameterTuningJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopInferenceExperimentCommand}
   */
  stopInferenceExperiment(
    args: StopInferenceExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopInferenceExperimentCommandOutput>;
  stopInferenceExperiment(
    args: StopInferenceExperimentCommandInput,
    cb: (err: any, data?: StopInferenceExperimentCommandOutput) => void
  ): void;
  stopInferenceExperiment(
    args: StopInferenceExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopInferenceExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link StopInferenceRecommendationsJobCommand}
   */
  stopInferenceRecommendationsJob(
    args: StopInferenceRecommendationsJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopInferenceRecommendationsJobCommandOutput>;
  stopInferenceRecommendationsJob(
    args: StopInferenceRecommendationsJobCommandInput,
    cb: (err: any, data?: StopInferenceRecommendationsJobCommandOutput) => void
  ): void;
  stopInferenceRecommendationsJob(
    args: StopInferenceRecommendationsJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopInferenceRecommendationsJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopJobCommand}
   */
  stopJob(
    args: StopJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopJobCommandOutput>;
  stopJob(
    args: StopJobCommandInput,
    cb: (err: any, data?: StopJobCommandOutput) => void
  ): void;
  stopJob(
    args: StopJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopLabelingJobCommand}
   */
  stopLabelingJob(
    args: StopLabelingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopLabelingJobCommandOutput>;
  stopLabelingJob(
    args: StopLabelingJobCommandInput,
    cb: (err: any, data?: StopLabelingJobCommandOutput) => void
  ): void;
  stopLabelingJob(
    args: StopLabelingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopLabelingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopMlflowTrackingServerCommand}
   */
  stopMlflowTrackingServer(
    args: StopMlflowTrackingServerCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopMlflowTrackingServerCommandOutput>;
  stopMlflowTrackingServer(
    args: StopMlflowTrackingServerCommandInput,
    cb: (err: any, data?: StopMlflowTrackingServerCommandOutput) => void
  ): void;
  stopMlflowTrackingServer(
    args: StopMlflowTrackingServerCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopMlflowTrackingServerCommandOutput) => void
  ): void;

  /**
   * @see {@link StopMonitoringScheduleCommand}
   */
  stopMonitoringSchedule(
    args: StopMonitoringScheduleCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopMonitoringScheduleCommandOutput>;
  stopMonitoringSchedule(
    args: StopMonitoringScheduleCommandInput,
    cb: (err: any, data?: StopMonitoringScheduleCommandOutput) => void
  ): void;
  stopMonitoringSchedule(
    args: StopMonitoringScheduleCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopMonitoringScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link StopNotebookInstanceCommand}
   */
  stopNotebookInstance(
    args: StopNotebookInstanceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopNotebookInstanceCommandOutput>;
  stopNotebookInstance(
    args: StopNotebookInstanceCommandInput,
    cb: (err: any, data?: StopNotebookInstanceCommandOutput) => void
  ): void;
  stopNotebookInstance(
    args: StopNotebookInstanceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopNotebookInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link StopOptimizationJobCommand}
   */
  stopOptimizationJob(
    args: StopOptimizationJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopOptimizationJobCommandOutput>;
  stopOptimizationJob(
    args: StopOptimizationJobCommandInput,
    cb: (err: any, data?: StopOptimizationJobCommandOutput) => void
  ): void;
  stopOptimizationJob(
    args: StopOptimizationJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopOptimizationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopPipelineExecutionCommand}
   */
  stopPipelineExecution(
    args: StopPipelineExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopPipelineExecutionCommandOutput>;
  stopPipelineExecution(
    args: StopPipelineExecutionCommandInput,
    cb: (err: any, data?: StopPipelineExecutionCommandOutput) => void
  ): void;
  stopPipelineExecution(
    args: StopPipelineExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopPipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link StopProcessingJobCommand}
   */
  stopProcessingJob(
    args: StopProcessingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopProcessingJobCommandOutput>;
  stopProcessingJob(
    args: StopProcessingJobCommandInput,
    cb: (err: any, data?: StopProcessingJobCommandOutput) => void
  ): void;
  stopProcessingJob(
    args: StopProcessingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopProcessingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTrainingJobCommand}
   */
  stopTrainingJob(
    args: StopTrainingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopTrainingJobCommandOutput>;
  stopTrainingJob(
    args: StopTrainingJobCommandInput,
    cb: (err: any, data?: StopTrainingJobCommandOutput) => void
  ): void;
  stopTrainingJob(
    args: StopTrainingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopTrainingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTrainingSessionCommand}
   */
  stopTrainingSession(
    args: StopTrainingSessionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopTrainingSessionCommandOutput>;
  stopTrainingSession(
    args: StopTrainingSessionCommandInput,
    cb: (err: any, data?: StopTrainingSessionCommandOutput) => void
  ): void;
  stopTrainingSession(
    args: StopTrainingSessionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopTrainingSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTransformJobCommand}
   */
  stopTransformJob(
    args: StopTransformJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<StopTransformJobCommandOutput>;
  stopTransformJob(
    args: StopTransformJobCommandInput,
    cb: (err: any, data?: StopTransformJobCommandOutput) => void
  ): void;
  stopTransformJob(
    args: StopTransformJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: StopTransformJobCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateActionCommand}
   */
  updateAction(
    args: UpdateActionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateActionCommandOutput>;
  updateAction(
    args: UpdateActionCommandInput,
    cb: (err: any, data?: UpdateActionCommandOutput) => void
  ): void;
  updateAction(
    args: UpdateActionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateActionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAppImageConfigCommand}
   */
  updateAppImageConfig(
    args: UpdateAppImageConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateAppImageConfigCommandOutput>;
  updateAppImageConfig(
    args: UpdateAppImageConfigCommandInput,
    cb: (err: any, data?: UpdateAppImageConfigCommandOutput) => void
  ): void;
  updateAppImageConfig(
    args: UpdateAppImageConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateAppImageConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateArtifactCommand}
   */
  updateArtifact(
    args: UpdateArtifactCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateArtifactCommandOutput>;
  updateArtifact(
    args: UpdateArtifactCommandInput,
    cb: (err: any, data?: UpdateArtifactCommandOutput) => void
  ): void;
  updateArtifact(
    args: UpdateArtifactCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateArtifactCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterCommand}
   */
  updateCluster(
    args: UpdateClusterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateClusterCommandOutput>;
  updateCluster(
    args: UpdateClusterCommandInput,
    cb: (err: any, data?: UpdateClusterCommandOutput) => void
  ): void;
  updateCluster(
    args: UpdateClusterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateClusterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterExtensionCommand}
   */
  updateClusterExtension(
    args: UpdateClusterExtensionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateClusterExtensionCommandOutput>;
  updateClusterExtension(
    args: UpdateClusterExtensionCommandInput,
    cb: (err: any, data?: UpdateClusterExtensionCommandOutput) => void
  ): void;
  updateClusterExtension(
    args: UpdateClusterExtensionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateClusterExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterSchedulerConfigCommand}
   */
  updateClusterSchedulerConfig(
    args: UpdateClusterSchedulerConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateClusterSchedulerConfigCommandOutput>;
  updateClusterSchedulerConfig(
    args: UpdateClusterSchedulerConfigCommandInput,
    cb: (err: any, data?: UpdateClusterSchedulerConfigCommandOutput) => void
  ): void;
  updateClusterSchedulerConfig(
    args: UpdateClusterSchedulerConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateClusterSchedulerConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateClusterSoftwareCommand}
   */
  updateClusterSoftware(
    args: UpdateClusterSoftwareCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateClusterSoftwareCommandOutput>;
  updateClusterSoftware(
    args: UpdateClusterSoftwareCommandInput,
    cb: (err: any, data?: UpdateClusterSoftwareCommandOutput) => void
  ): void;
  updateClusterSoftware(
    args: UpdateClusterSoftwareCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateClusterSoftwareCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCodeRepositoryCommand}
   */
  updateCodeRepository(
    args: UpdateCodeRepositoryCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateCodeRepositoryCommandOutput>;
  updateCodeRepository(
    args: UpdateCodeRepositoryCommandInput,
    cb: (err: any, data?: UpdateCodeRepositoryCommandOutput) => void
  ): void;
  updateCodeRepository(
    args: UpdateCodeRepositoryCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateCodeRepositoryCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateComputeQuotaCommand}
   */
  updateComputeQuota(
    args: UpdateComputeQuotaCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateComputeQuotaCommandOutput>;
  updateComputeQuota(
    args: UpdateComputeQuotaCommandInput,
    cb: (err: any, data?: UpdateComputeQuotaCommandOutput) => void
  ): void;
  updateComputeQuota(
    args: UpdateComputeQuotaCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateComputeQuotaCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContextCommand}
   */
  updateContext(
    args: UpdateContextCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateContextCommandOutput>;
  updateContext(
    args: UpdateContextCommandInput,
    cb: (err: any, data?: UpdateContextCommandOutput) => void
  ): void;
  updateContext(
    args: UpdateContextCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateContextCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDeviceFleetCommand}
   */
  updateDeviceFleet(
    args: UpdateDeviceFleetCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateDeviceFleetCommandOutput>;
  updateDeviceFleet(
    args: UpdateDeviceFleetCommandInput,
    cb: (err: any, data?: UpdateDeviceFleetCommandOutput) => void
  ): void;
  updateDeviceFleet(
    args: UpdateDeviceFleetCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateDeviceFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDevicesCommand}
   */
  updateDevices(
    args: UpdateDevicesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateDevicesCommandOutput>;
  updateDevices(
    args: UpdateDevicesCommandInput,
    cb: (err: any, data?: UpdateDevicesCommandOutput) => void
  ): void;
  updateDevices(
    args: UpdateDevicesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateDevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDomainCommand}
   */
  updateDomain(
    args: UpdateDomainCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateDomainCommandOutput>;
  updateDomain(
    args: UpdateDomainCommandInput,
    cb: (err: any, data?: UpdateDomainCommandOutput) => void
  ): void;
  updateDomain(
    args: UpdateDomainCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEndpointCommand}
   */
  updateEndpoint(
    args: UpdateEndpointCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateEndpointCommandOutput>;
  updateEndpoint(
    args: UpdateEndpointCommandInput,
    cb: (err: any, data?: UpdateEndpointCommandOutput) => void
  ): void;
  updateEndpoint(
    args: UpdateEndpointCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEndpointWeightsAndCapacitiesCommand}
   */
  updateEndpointWeightsAndCapacities(
    args: UpdateEndpointWeightsAndCapacitiesCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateEndpointWeightsAndCapacitiesCommandOutput>;
  updateEndpointWeightsAndCapacities(
    args: UpdateEndpointWeightsAndCapacitiesCommandInput,
    cb: (err: any, data?: UpdateEndpointWeightsAndCapacitiesCommandOutput) => void
  ): void;
  updateEndpointWeightsAndCapacities(
    args: UpdateEndpointWeightsAndCapacitiesCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateEndpointWeightsAndCapacitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateExperimentCommand}
   */
  updateExperiment(
    args: UpdateExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateExperimentCommandOutput>;
  updateExperiment(
    args: UpdateExperimentCommandInput,
    cb: (err: any, data?: UpdateExperimentCommandOutput) => void
  ): void;
  updateExperiment(
    args: UpdateExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFeatureGroupCommand}
   */
  updateFeatureGroup(
    args: UpdateFeatureGroupCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateFeatureGroupCommandOutput>;
  updateFeatureGroup(
    args: UpdateFeatureGroupCommandInput,
    cb: (err: any, data?: UpdateFeatureGroupCommandOutput) => void
  ): void;
  updateFeatureGroup(
    args: UpdateFeatureGroupCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateFeatureGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFeatureMetadataCommand}
   */
  updateFeatureMetadata(
    args: UpdateFeatureMetadataCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateFeatureMetadataCommandOutput>;
  updateFeatureMetadata(
    args: UpdateFeatureMetadataCommandInput,
    cb: (err: any, data?: UpdateFeatureMetadataCommandOutput) => void
  ): void;
  updateFeatureMetadata(
    args: UpdateFeatureMetadataCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateFeatureMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGlobalInferenceGatewayCommand}
   */
  updateGlobalInferenceGateway(
    args: UpdateGlobalInferenceGatewayCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateGlobalInferenceGatewayCommandOutput>;
  updateGlobalInferenceGateway(
    args: UpdateGlobalInferenceGatewayCommandInput,
    cb: (err: any, data?: UpdateGlobalInferenceGatewayCommandOutput) => void
  ): void;
  updateGlobalInferenceGateway(
    args: UpdateGlobalInferenceGatewayCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateGlobalInferenceGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHubCommand}
   */
  updateHub(
    args: UpdateHubCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateHubCommandOutput>;
  updateHub(
    args: UpdateHubCommandInput,
    cb: (err: any, data?: UpdateHubCommandOutput) => void
  ): void;
  updateHub(
    args: UpdateHubCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateHubCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHubContentCommand}
   */
  updateHubContent(
    args: UpdateHubContentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateHubContentCommandOutput>;
  updateHubContent(
    args: UpdateHubContentCommandInput,
    cb: (err: any, data?: UpdateHubContentCommandOutput) => void
  ): void;
  updateHubContent(
    args: UpdateHubContentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateHubContentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateHubContentReferenceCommand}
   */
  updateHubContentReference(
    args: UpdateHubContentReferenceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateHubContentReferenceCommandOutput>;
  updateHubContentReference(
    args: UpdateHubContentReferenceCommandInput,
    cb: (err: any, data?: UpdateHubContentReferenceCommandOutput) => void
  ): void;
  updateHubContentReference(
    args: UpdateHubContentReferenceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateHubContentReferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateImageCommand}
   */
  updateImage(
    args: UpdateImageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateImageCommandOutput>;
  updateImage(
    args: UpdateImageCommandInput,
    cb: (err: any, data?: UpdateImageCommandOutput) => void
  ): void;
  updateImage(
    args: UpdateImageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateImageCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateImageVersionCommand}
   */
  updateImageVersion(
    args: UpdateImageVersionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateImageVersionCommandOutput>;
  updateImageVersion(
    args: UpdateImageVersionCommandInput,
    cb: (err: any, data?: UpdateImageVersionCommandOutput) => void
  ): void;
  updateImageVersion(
    args: UpdateImageVersionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateImageVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInferenceComponentCommand}
   */
  updateInferenceComponent(
    args: UpdateInferenceComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateInferenceComponentCommandOutput>;
  updateInferenceComponent(
    args: UpdateInferenceComponentCommandInput,
    cb: (err: any, data?: UpdateInferenceComponentCommandOutput) => void
  ): void;
  updateInferenceComponent(
    args: UpdateInferenceComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateInferenceComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInferenceComponentRuntimeConfigCommand}
   */
  updateInferenceComponentRuntimeConfig(
    args: UpdateInferenceComponentRuntimeConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateInferenceComponentRuntimeConfigCommandOutput>;
  updateInferenceComponentRuntimeConfig(
    args: UpdateInferenceComponentRuntimeConfigCommandInput,
    cb: (err: any, data?: UpdateInferenceComponentRuntimeConfigCommandOutput) => void
  ): void;
  updateInferenceComponentRuntimeConfig(
    args: UpdateInferenceComponentRuntimeConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateInferenceComponentRuntimeConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInferenceExperimentCommand}
   */
  updateInferenceExperiment(
    args: UpdateInferenceExperimentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateInferenceExperimentCommandOutput>;
  updateInferenceExperiment(
    args: UpdateInferenceExperimentCommandInput,
    cb: (err: any, data?: UpdateInferenceExperimentCommandOutput) => void
  ): void;
  updateInferenceExperiment(
    args: UpdateInferenceExperimentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateInferenceExperimentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInferenceRouterCommand}
   */
  updateInferenceRouter(
    args: UpdateInferenceRouterCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateInferenceRouterCommandOutput>;
  updateInferenceRouter(
    args: UpdateInferenceRouterCommandInput,
    cb: (err: any, data?: UpdateInferenceRouterCommandOutput) => void
  ): void;
  updateInferenceRouter(
    args: UpdateInferenceRouterCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateInferenceRouterCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMlflowAppCommand}
   */
  updateMlflowApp(
    args: UpdateMlflowAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateMlflowAppCommandOutput>;
  updateMlflowApp(
    args: UpdateMlflowAppCommandInput,
    cb: (err: any, data?: UpdateMlflowAppCommandOutput) => void
  ): void;
  updateMlflowApp(
    args: UpdateMlflowAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateMlflowAppCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMlflowTrackingServerCommand}
   */
  updateMlflowTrackingServer(
    args: UpdateMlflowTrackingServerCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateMlflowTrackingServerCommandOutput>;
  updateMlflowTrackingServer(
    args: UpdateMlflowTrackingServerCommandInput,
    cb: (err: any, data?: UpdateMlflowTrackingServerCommandOutput) => void
  ): void;
  updateMlflowTrackingServer(
    args: UpdateMlflowTrackingServerCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateMlflowTrackingServerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateModelCardCommand}
   */
  updateModelCard(
    args: UpdateModelCardCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateModelCardCommandOutput>;
  updateModelCard(
    args: UpdateModelCardCommandInput,
    cb: (err: any, data?: UpdateModelCardCommandOutput) => void
  ): void;
  updateModelCard(
    args: UpdateModelCardCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateModelCardCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateModelMonitorConfigCommand}
   */
  updateModelMonitorConfig(
    args: UpdateModelMonitorConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateModelMonitorConfigCommandOutput>;
  updateModelMonitorConfig(
    args: UpdateModelMonitorConfigCommandInput,
    cb: (err: any, data?: UpdateModelMonitorConfigCommandOutput) => void
  ): void;
  updateModelMonitorConfig(
    args: UpdateModelMonitorConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateModelMonitorConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateModelPackageCommand}
   */
  updateModelPackage(
    args: UpdateModelPackageCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateModelPackageCommandOutput>;
  updateModelPackage(
    args: UpdateModelPackageCommandInput,
    cb: (err: any, data?: UpdateModelPackageCommandOutput) => void
  ): void;
  updateModelPackage(
    args: UpdateModelPackageCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateModelPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMonitoringAlertCommand}
   */
  updateMonitoringAlert(
    args: UpdateMonitoringAlertCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateMonitoringAlertCommandOutput>;
  updateMonitoringAlert(
    args: UpdateMonitoringAlertCommandInput,
    cb: (err: any, data?: UpdateMonitoringAlertCommandOutput) => void
  ): void;
  updateMonitoringAlert(
    args: UpdateMonitoringAlertCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateMonitoringAlertCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMonitoringScheduleCommand}
   */
  updateMonitoringSchedule(
    args: UpdateMonitoringScheduleCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateMonitoringScheduleCommandOutput>;
  updateMonitoringSchedule(
    args: UpdateMonitoringScheduleCommandInput,
    cb: (err: any, data?: UpdateMonitoringScheduleCommandOutput) => void
  ): void;
  updateMonitoringSchedule(
    args: UpdateMonitoringScheduleCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateMonitoringScheduleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNotebookInstanceCommand}
   */
  updateNotebookInstance(
    args: UpdateNotebookInstanceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateNotebookInstanceCommandOutput>;
  updateNotebookInstance(
    args: UpdateNotebookInstanceCommandInput,
    cb: (err: any, data?: UpdateNotebookInstanceCommandOutput) => void
  ): void;
  updateNotebookInstance(
    args: UpdateNotebookInstanceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateNotebookInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNotebookInstanceLifecycleConfigCommand}
   */
  updateNotebookInstanceLifecycleConfig(
    args: UpdateNotebookInstanceLifecycleConfigCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateNotebookInstanceLifecycleConfigCommandOutput>;
  updateNotebookInstanceLifecycleConfig(
    args: UpdateNotebookInstanceLifecycleConfigCommandInput,
    cb: (err: any, data?: UpdateNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;
  updateNotebookInstanceLifecycleConfig(
    args: UpdateNotebookInstanceLifecycleConfigCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateNotebookInstanceLifecycleConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePartnerAppCommand}
   */
  updatePartnerApp(
    args: UpdatePartnerAppCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdatePartnerAppCommandOutput>;
  updatePartnerApp(
    args: UpdatePartnerAppCommandInput,
    cb: (err: any, data?: UpdatePartnerAppCommandOutput) => void
  ): void;
  updatePartnerApp(
    args: UpdatePartnerAppCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdatePartnerAppCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePipelineCommand}
   */
  updatePipeline(
    args: UpdatePipelineCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdatePipelineCommandOutput>;
  updatePipeline(
    args: UpdatePipelineCommandInput,
    cb: (err: any, data?: UpdatePipelineCommandOutput) => void
  ): void;
  updatePipeline(
    args: UpdatePipelineCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdatePipelineCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePipelineExecutionCommand}
   */
  updatePipelineExecution(
    args: UpdatePipelineExecutionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdatePipelineExecutionCommandOutput>;
  updatePipelineExecution(
    args: UpdatePipelineExecutionCommandInput,
    cb: (err: any, data?: UpdatePipelineExecutionCommandOutput) => void
  ): void;
  updatePipelineExecution(
    args: UpdatePipelineExecutionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdatePipelineExecutionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePipelineVersionCommand}
   */
  updatePipelineVersion(
    args: UpdatePipelineVersionCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdatePipelineVersionCommandOutput>;
  updatePipelineVersion(
    args: UpdatePipelineVersionCommandInput,
    cb: (err: any, data?: UpdatePipelineVersionCommandOutput) => void
  ): void;
  updatePipelineVersion(
    args: UpdatePipelineVersionCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdatePipelineVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProjectCommand}
   */
  updateProject(
    args: UpdateProjectCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateProjectCommandOutput>;
  updateProject(
    args: UpdateProjectCommandInput,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;
  updateProject(
    args: UpdateProjectCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateProjectCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSpaceCommand}
   */
  updateSpace(
    args: UpdateSpaceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateSpaceCommandOutput>;
  updateSpace(
    args: UpdateSpaceCommandInput,
    cb: (err: any, data?: UpdateSpaceCommandOutput) => void
  ): void;
  updateSpace(
    args: UpdateSpaceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateSpaceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrainingJobCommand}
   */
  updateTrainingJob(
    args: UpdateTrainingJobCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateTrainingJobCommandOutput>;
  updateTrainingJob(
    args: UpdateTrainingJobCommandInput,
    cb: (err: any, data?: UpdateTrainingJobCommandOutput) => void
  ): void;
  updateTrainingJob(
    args: UpdateTrainingJobCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateTrainingJobCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrainingPlanCommand}
   */
  updateTrainingPlan(
    args: UpdateTrainingPlanCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateTrainingPlanCommandOutput>;
  updateTrainingPlan(
    args: UpdateTrainingPlanCommandInput,
    cb: (err: any, data?: UpdateTrainingPlanCommandOutput) => void
  ): void;
  updateTrainingPlan(
    args: UpdateTrainingPlanCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateTrainingPlanCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrialCommand}
   */
  updateTrial(
    args: UpdateTrialCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateTrialCommandOutput>;
  updateTrial(
    args: UpdateTrialCommandInput,
    cb: (err: any, data?: UpdateTrialCommandOutput) => void
  ): void;
  updateTrial(
    args: UpdateTrialCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateTrialCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTrialComponentCommand}
   */
  updateTrialComponent(
    args: UpdateTrialComponentCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateTrialComponentCommandOutput>;
  updateTrialComponent(
    args: UpdateTrialComponentCommandInput,
    cb: (err: any, data?: UpdateTrialComponentCommandOutput) => void
  ): void;
  updateTrialComponent(
    args: UpdateTrialComponentCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateTrialComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserProfileCommand}
   */
  updateUserProfile(
    args: UpdateUserProfileCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateUserProfileCommandOutput>;
  updateUserProfile(
    args: UpdateUserProfileCommandInput,
    cb: (err: any, data?: UpdateUserProfileCommandOutput) => void
  ): void;
  updateUserProfile(
    args: UpdateUserProfileCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateUserProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkforceCommand}
   */
  updateWorkforce(
    args: UpdateWorkforceCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateWorkforceCommandOutput>;
  updateWorkforce(
    args: UpdateWorkforceCommandInput,
    cb: (err: any, data?: UpdateWorkforceCommandOutput) => void
  ): void;
  updateWorkforce(
    args: UpdateWorkforceCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateWorkforceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkteamCommand}
   */
  updateWorkteam(
    args: UpdateWorkteamCommandInput,
    options?: SageMakerRequestOptions
  ): Promise<UpdateWorkteamCommandOutput>;
  updateWorkteam(
    args: UpdateWorkteamCommandInput,
    cb: (err: any, data?: UpdateWorkteamCommandOutput) => void
  ): void;
  updateWorkteam(
    args: UpdateWorkteamCommandInput,
    options: SageMakerRequestOptions,
    cb: (err: any, data?: UpdateWorkteamCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateHubContentPresignedUrlsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link CreateHubContentPresignedUrlsCommandOutput}.
   */
  paginateCreateHubContentPresignedUrls(
    args: CreateHubContentPresignedUrlsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<CreateHubContentPresignedUrlsCommandOutput, NonNullable<CreateHubContentPresignedUrlsCommandOutput["AuthorizedUrlConfigs"]>[number]>;

  /**
   * @see {@link DescribeResourceAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeResourceAssociationsCommandOutput}.
   */
  paginateDescribeResourceAssociations(
    args: DescribeResourceAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeResourceAssociationsCommandOutput, NonNullable<DescribeResourceAssociationsCommandOutput["ResourceAssociations"]>[number]>;

  /**
   * @see {@link DescribeTrainingPlanExtensionHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTrainingPlanExtensionHistoryCommandOutput}.
   */
  paginateDescribeTrainingPlanExtensionHistory(
    args: DescribeTrainingPlanExtensionHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTrainingPlanExtensionHistoryCommandOutput, NonNullable<DescribeTrainingPlanExtensionHistoryCommandOutput["TrainingPlanExtensions"]>[number]>;

  /**
   * @see {@link GetCapacityReservationUsageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCapacityReservationUsageCommandOutput}.
   */
  paginateGetCapacityReservationUsage(
    args: GetCapacityReservationUsageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCapacityReservationUsageCommandOutput, NonNullable<GetCapacityReservationUsageCommandOutput["InstanceUsageSet"]>[number]>;

  /**
   * @see {@link ListActionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListActionsCommandOutput}.
   */
  paginateListActions(
    args?: ListActionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListActionsCommandOutput, NonNullable<ListActionsCommandOutput["ActionSummaries"]>[number]>;

  /**
   * @see {@link ListAIBenchmarkJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAIBenchmarkJobsCommandOutput}.
   */
  paginateListAIBenchmarkJobs(
    args?: ListAIBenchmarkJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAIBenchmarkJobsCommandOutput, NonNullable<ListAIBenchmarkJobsCommandOutput["AIBenchmarkJobs"]>[number]>;

  /**
   * @see {@link ListAIRecommendationJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAIRecommendationJobsCommandOutput}.
   */
  paginateListAIRecommendationJobs(
    args?: ListAIRecommendationJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAIRecommendationJobsCommandOutput, NonNullable<ListAIRecommendationJobsCommandOutput["AIRecommendationJobs"]>[number]>;

  /**
   * @see {@link ListAIWorkloadConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAIWorkloadConfigsCommandOutput}.
   */
  paginateListAIWorkloadConfigs(
    args?: ListAIWorkloadConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAIWorkloadConfigsCommandOutput, NonNullable<ListAIWorkloadConfigsCommandOutput["AIWorkloadConfigs"]>[number]>;

  /**
   * @see {@link ListAlgorithmsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAlgorithmsCommandOutput}.
   */
  paginateListAlgorithms(
    args?: ListAlgorithmsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAlgorithmsCommandOutput, NonNullable<ListAlgorithmsCommandOutput["AlgorithmSummaryList"]>[number]>;

  /**
   * @see {@link ListAliasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAliasesCommandOutput}.
   */
  paginateListAliases(
    args: ListAliasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["SageMakerImageVersionAliases"]>[number]>;

  /**
   * @see {@link ListAppImageConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAppImageConfigsCommandOutput}.
   */
  paginateListAppImageConfigs(
    args?: ListAppImageConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAppImageConfigsCommandOutput, NonNullable<ListAppImageConfigsCommandOutput["AppImageConfigs"]>[number]>;

  /**
   * @see {@link ListAppsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAppsCommandOutput}.
   */
  paginateListApps(
    args?: ListAppsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["Apps"]>[number]>;

  /**
   * @see {@link ListArtifactsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListArtifactsCommandOutput}.
   */
  paginateListArtifacts(
    args?: ListArtifactsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListArtifactsCommandOutput, NonNullable<ListArtifactsCommandOutput["ArtifactSummaries"]>[number]>;

  /**
   * @see {@link ListAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssociationsCommandOutput}.
   */
  paginateListAssociations(
    args?: ListAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssociationsCommandOutput, NonNullable<ListAssociationsCommandOutput["AssociationSummaries"]>[number]>;

  /**
   * @see {@link ListAutoMLJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAutoMLJobsCommandOutput}.
   */
  paginateListAutoMLJobs(
    args?: ListAutoMLJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAutoMLJobsCommandOutput, NonNullable<ListAutoMLJobsCommandOutput["AutoMLJobSummaries"]>[number]>;

  /**
   * @see {@link ListCandidatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCandidatesCommandOutput}.
   */
  paginateListCandidates(
    args: ListCandidatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCandidatesCommandOutput, NonNullable<ListCandidatesCommandOutput["Items"]>[number]>;

  /**
   * @see {@link ListCandidatesForAutoMLJobCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCandidatesForAutoMLJobCommandOutput}.
   */
  paginateListCandidatesForAutoMLJob(
    args: ListCandidatesForAutoMLJobCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCandidatesForAutoMLJobCommandOutput, NonNullable<ListCandidatesForAutoMLJobCommandOutput["Candidates"]>[number]>;

  /**
   * @see {@link ListCapacityReservationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCapacityReservationsCommandOutput}.
   */
  paginateListCapacityReservations(
    args?: ListCapacityReservationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCapacityReservationsCommandOutput, NonNullable<ListCapacityReservationsCommandOutput["CapacityReservationSummaries"]>[number]>;

  /**
   * @see {@link ListClusterEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClusterEventsCommandOutput}.
   */
  paginateListClusterEvents(
    args: ListClusterEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClusterEventsCommandOutput, NonNullable<ListClusterEventsCommandOutput["Events"]>[number]>;

  /**
   * @see {@link ListClusterExtensionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClusterExtensionsCommandOutput}.
   */
  paginateListClusterExtensions(
    args: ListClusterExtensionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClusterExtensionsCommandOutput, NonNullable<ListClusterExtensionsCommandOutput["Extensions"]>[number]>;

  /**
   * @see {@link ListClusterExtensionVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClusterExtensionVersionsCommandOutput}.
   */
  paginateListClusterExtensionVersions(
    args: ListClusterExtensionVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClusterExtensionVersionsCommandOutput, NonNullable<ListClusterExtensionVersionsCommandOutput["ExtensionVersions"]>[number]>;

  /**
   * @see {@link ListClusterNodesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClusterNodesCommandOutput}.
   */
  paginateListClusterNodes(
    args: ListClusterNodesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClusterNodesCommandOutput, NonNullable<ListClusterNodesCommandOutput["ClusterNodeSummaries"]>[number]>;

  /**
   * @see {@link ListClusterOperationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClusterOperationsCommandOutput}.
   */
  paginateListClusterOperations(
    args: ListClusterOperationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClusterOperationsCommandOutput, NonNullable<ListClusterOperationsCommandOutput["ClusterOperationSummaries"]>[number]>;

  /**
   * @see {@link ListClustersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClustersCommandOutput}.
   */
  paginateListClusters(
    args?: ListClustersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClustersCommandOutput, NonNullable<ListClustersCommandOutput["ClusterSummaries"]>[number]>;

  /**
   * @see {@link ListClusterSchedulerConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListClusterSchedulerConfigsCommandOutput}.
   */
  paginateListClusterSchedulerConfigs(
    args?: ListClusterSchedulerConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListClusterSchedulerConfigsCommandOutput, NonNullable<ListClusterSchedulerConfigsCommandOutput["ClusterSchedulerConfigSummaries"]>[number]>;

  /**
   * @see {@link ListCodeRepositoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodeRepositoriesCommandOutput}.
   */
  paginateListCodeRepositories(
    args?: ListCodeRepositoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodeRepositoriesCommandOutput, NonNullable<ListCodeRepositoriesCommandOutput["CodeRepositorySummaryList"]>[number]>;

  /**
   * @see {@link ListCompilationJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCompilationJobsCommandOutput}.
   */
  paginateListCompilationJobs(
    args?: ListCompilationJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCompilationJobsCommandOutput, NonNullable<ListCompilationJobsCommandOutput["CompilationJobSummaries"]>[number]>;

  /**
   * @see {@link ListComputeQuotasCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComputeQuotasCommandOutput}.
   */
  paginateListComputeQuotas(
    args?: ListComputeQuotasCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComputeQuotasCommandOutput, NonNullable<ListComputeQuotasCommandOutput["ComputeQuotaSummaries"]>[number]>;

  /**
   * @see {@link ListContextsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContextsCommandOutput}.
   */
  paginateListContexts(
    args?: ListContextsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContextsCommandOutput, NonNullable<ListContextsCommandOutput["ContextSummaries"]>[number]>;

  /**
   * @see {@link ListDataQualityJobDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataQualityJobDefinitionsCommandOutput}.
   */
  paginateListDataQualityJobDefinitions(
    args?: ListDataQualityJobDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataQualityJobDefinitionsCommandOutput, NonNullable<ListDataQualityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]>;

  /**
   * @see {@link ListDeviceFleetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDeviceFleetsCommandOutput}.
   */
  paginateListDeviceFleets(
    args?: ListDeviceFleetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDeviceFleetsCommandOutput, NonNullable<ListDeviceFleetsCommandOutput["DeviceFleetSummaries"]>[number]>;

  /**
   * @see {@link ListDevicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDevicesCommandOutput}.
   */
  paginateListDevices(
    args?: ListDevicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDevicesCommandOutput, NonNullable<ListDevicesCommandOutput["DeviceSummaries"]>[number]>;

  /**
   * @see {@link ListDomainsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainsCommandOutput}.
   */
  paginateListDomains(
    args?: ListDomainsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["Domains"]>[number]>;

  /**
   * @see {@link ListEdgeDeploymentPlansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEdgeDeploymentPlansCommandOutput}.
   */
  paginateListEdgeDeploymentPlans(
    args?: ListEdgeDeploymentPlansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEdgeDeploymentPlansCommandOutput, NonNullable<ListEdgeDeploymentPlansCommandOutput["EdgeDeploymentPlanSummaries"]>[number]>;

  /**
   * @see {@link ListEdgePackagingJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEdgePackagingJobsCommandOutput}.
   */
  paginateListEdgePackagingJobs(
    args?: ListEdgePackagingJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEdgePackagingJobsCommandOutput, NonNullable<ListEdgePackagingJobsCommandOutput["EdgePackagingJobSummaries"]>[number]>;

  /**
   * @see {@link ListEndpointConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEndpointConfigsCommandOutput}.
   */
  paginateListEndpointConfigs(
    args?: ListEndpointConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEndpointConfigsCommandOutput, NonNullable<ListEndpointConfigsCommandOutput["EndpointConfigs"]>[number]>;

  /**
   * @see {@link ListEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEndpointsCommandOutput}.
   */
  paginateListEndpoints(
    args?: ListEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEndpointsCommandOutput, NonNullable<ListEndpointsCommandOutput["Endpoints"]>[number]>;

  /**
   * @see {@link ListExperimentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExperimentsCommandOutput}.
   */
  paginateListExperiments(
    args?: ListExperimentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExperimentsCommandOutput, NonNullable<ListExperimentsCommandOutput["ExperimentSummaries"]>[number]>;

  /**
   * @see {@link ListFeatureGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFeatureGroupsCommandOutput}.
   */
  paginateListFeatureGroups(
    args?: ListFeatureGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFeatureGroupsCommandOutput, NonNullable<ListFeatureGroupsCommandOutput["FeatureGroupSummaries"]>[number]>;

  /**
   * @see {@link ListFlowDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFlowDefinitionsCommandOutput}.
   */
  paginateListFlowDefinitions(
    args?: ListFlowDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFlowDefinitionsCommandOutput, NonNullable<ListFlowDefinitionsCommandOutput["FlowDefinitionSummaries"]>[number]>;

  /**
   * @see {@link ListGlobalInferenceGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGlobalInferenceGatewaysCommandOutput}.
   */
  paginateListGlobalInferenceGateways(
    args?: ListGlobalInferenceGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGlobalInferenceGatewaysCommandOutput, NonNullable<ListGlobalInferenceGatewaysCommandOutput["GlobalInferenceGatewaySummaries"]>[number]>;

  /**
   * @see {@link ListHumanTaskUisCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHumanTaskUisCommandOutput}.
   */
  paginateListHumanTaskUis(
    args?: ListHumanTaskUisCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHumanTaskUisCommandOutput, NonNullable<ListHumanTaskUisCommandOutput["HumanTaskUiSummaries"]>[number]>;

  /**
   * @see {@link ListHyperParameterTuningJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHyperParameterTuningJobsCommandOutput}.
   */
  paginateListHyperParameterTuningJobs(
    args?: ListHyperParameterTuningJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHyperParameterTuningJobsCommandOutput, NonNullable<ListHyperParameterTuningJobsCommandOutput["HyperParameterTuningJobSummaries"]>[number]>;

  /**
   * @see {@link ListImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImagesCommandOutput}.
   */
  paginateListImages(
    args?: ListImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImagesCommandOutput, NonNullable<ListImagesCommandOutput["Images"]>[number]>;

  /**
   * @see {@link ListImageVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImageVersionsCommandOutput}.
   */
  paginateListImageVersions(
    args: ListImageVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImageVersionsCommandOutput, NonNullable<ListImageVersionsCommandOutput["ImageVersions"]>[number]>;

  /**
   * @see {@link ListInferenceComponentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInferenceComponentsCommandOutput}.
   */
  paginateListInferenceComponents(
    args?: ListInferenceComponentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInferenceComponentsCommandOutput, NonNullable<ListInferenceComponentsCommandOutput["InferenceComponents"]>[number]>;

  /**
   * @see {@link ListInferenceExperimentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInferenceExperimentsCommandOutput}.
   */
  paginateListInferenceExperiments(
    args?: ListInferenceExperimentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInferenceExperimentsCommandOutput, NonNullable<ListInferenceExperimentsCommandOutput["InferenceExperiments"]>[number]>;

  /**
   * @see {@link ListInferenceGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInferenceGatewaysCommandOutput}.
   */
  paginateListInferenceGateways(
    args: ListInferenceGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInferenceGatewaysCommandOutput, NonNullable<ListInferenceGatewaysCommandOutput["InferenceGatewaySummaries"]>[number]>;

  /**
   * @see {@link ListInferenceRecommendationsJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInferenceRecommendationsJobsCommandOutput}.
   */
  paginateListInferenceRecommendationsJobs(
    args?: ListInferenceRecommendationsJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInferenceRecommendationsJobsCommandOutput, NonNullable<ListInferenceRecommendationsJobsCommandOutput["InferenceRecommendationsJobs"]>[number]>;

  /**
   * @see {@link ListInferenceRecommendationsJobStepsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInferenceRecommendationsJobStepsCommandOutput}.
   */
  paginateListInferenceRecommendationsJobSteps(
    args: ListInferenceRecommendationsJobStepsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInferenceRecommendationsJobStepsCommandOutput, NonNullable<ListInferenceRecommendationsJobStepsCommandOutput["Steps"]>[number]>;

  /**
   * @see {@link ListInferenceRoutersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInferenceRoutersCommandOutput}.
   */
  paginateListInferenceRouters(
    args?: ListInferenceRoutersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInferenceRoutersCommandOutput, NonNullable<ListInferenceRoutersCommandOutput["InferenceRouters"]>[number]>;

  /**
   * @see {@link ListJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobsCommandOutput}.
   */
  paginateListJobs(
    args: ListJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobsCommandOutput, NonNullable<ListJobsCommandOutput["JobSummaries"]>[number]>;

  /**
   * @see {@link ListJobSchemaVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListJobSchemaVersionsCommandOutput}.
   */
  paginateListJobSchemaVersions(
    args: ListJobSchemaVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListJobSchemaVersionsCommandOutput, NonNullable<ListJobSchemaVersionsCommandOutput["JobConfigSchemas"]>[number]>;

  /**
   * @see {@link ListLabelingJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLabelingJobsCommandOutput}.
   */
  paginateListLabelingJobs(
    args?: ListLabelingJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLabelingJobsCommandOutput, NonNullable<ListLabelingJobsCommandOutput["LabelingJobSummaryList"]>[number]>;

  /**
   * @see {@link ListLabelingJobsForWorkteamCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLabelingJobsForWorkteamCommandOutput}.
   */
  paginateListLabelingJobsForWorkteam(
    args: ListLabelingJobsForWorkteamCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLabelingJobsForWorkteamCommandOutput, NonNullable<ListLabelingJobsForWorkteamCommandOutput["LabelingJobSummaryList"]>[number]>;

  /**
   * @see {@link ListLeaderboardsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLeaderboardsCommandOutput}.
   */
  paginateListLeaderboards(
    args?: ListLeaderboardsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLeaderboardsCommandOutput, NonNullable<ListLeaderboardsCommandOutput["Items"]>[number]>;

  /**
   * @see {@link ListLineageGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLineageGroupsCommandOutput}.
   */
  paginateListLineageGroups(
    args?: ListLineageGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLineageGroupsCommandOutput, NonNullable<ListLineageGroupsCommandOutput["LineageGroupSummaries"]>[number]>;

  /**
   * @see {@link ListMlflowAppsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMlflowAppsCommandOutput}.
   */
  paginateListMlflowApps(
    args?: ListMlflowAppsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMlflowAppsCommandOutput, NonNullable<ListMlflowAppsCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListMlflowTrackingServersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMlflowTrackingServersCommandOutput}.
   */
  paginateListMlflowTrackingServers(
    args?: ListMlflowTrackingServersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMlflowTrackingServersCommandOutput, NonNullable<ListMlflowTrackingServersCommandOutput["TrackingServerSummaries"]>[number]>;

  /**
   * @see {@link ListModelBiasJobDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelBiasJobDefinitionsCommandOutput}.
   */
  paginateListModelBiasJobDefinitions(
    args?: ListModelBiasJobDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelBiasJobDefinitionsCommandOutput, NonNullable<ListModelBiasJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]>;

  /**
   * @see {@link ListModelCardExportJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelCardExportJobsCommandOutput}.
   */
  paginateListModelCardExportJobs(
    args: ListModelCardExportJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelCardExportJobsCommandOutput, NonNullable<ListModelCardExportJobsCommandOutput["ModelCardExportJobSummaries"]>[number]>;

  /**
   * @see {@link ListModelCardsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelCardsCommandOutput}.
   */
  paginateListModelCards(
    args?: ListModelCardsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelCardsCommandOutput, NonNullable<ListModelCardsCommandOutput["ModelCardSummaries"]>[number]>;

  /**
   * @see {@link ListModelCardVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelCardVersionsCommandOutput}.
   */
  paginateListModelCardVersions(
    args: ListModelCardVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelCardVersionsCommandOutput, NonNullable<ListModelCardVersionsCommandOutput["ModelCardVersionSummaryList"]>[number]>;

  /**
   * @see {@link ListModelExplainabilityJobDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelExplainabilityJobDefinitionsCommandOutput}.
   */
  paginateListModelExplainabilityJobDefinitions(
    args?: ListModelExplainabilityJobDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelExplainabilityJobDefinitionsCommandOutput, NonNullable<ListModelExplainabilityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]>;

  /**
   * @see {@link ListModelMetadataCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelMetadataCommandOutput}.
   */
  paginateListModelMetadata(
    args?: ListModelMetadataCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelMetadataCommandOutput, NonNullable<ListModelMetadataCommandOutput["ModelMetadataSummaries"]>[number]>;

  /**
   * @see {@link ListModelMonitorConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelMonitorConfigsCommandOutput}.
   */
  paginateListModelMonitorConfigs(
    args: ListModelMonitorConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelMonitorConfigsCommandOutput, NonNullable<ListModelMonitorConfigsCommandOutput["ModelMonitorConfigSummaries"]>[number]>;

  /**
   * @see {@link ListModelMonitorExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelMonitorExecutionsCommandOutput}.
   */
  paginateListModelMonitorExecutions(
    args: ListModelMonitorExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelMonitorExecutionsCommandOutput, NonNullable<ListModelMonitorExecutionsCommandOutput["ModelMonitorExecutionSummaries"]>[number]>;

  /**
   * @see {@link ListModelPackageGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelPackageGroupsCommandOutput}.
   */
  paginateListModelPackageGroups(
    args?: ListModelPackageGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelPackageGroupsCommandOutput, NonNullable<ListModelPackageGroupsCommandOutput["ModelPackageGroupSummaryList"]>[number]>;

  /**
   * @see {@link ListModelPackagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelPackagesCommandOutput}.
   */
  paginateListModelPackages(
    args?: ListModelPackagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelPackagesCommandOutput, NonNullable<ListModelPackagesCommandOutput["ModelPackageSummaryList"]>[number]>;

  /**
   * @see {@link ListModelQualityJobDefinitionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelQualityJobDefinitionsCommandOutput}.
   */
  paginateListModelQualityJobDefinitions(
    args?: ListModelQualityJobDefinitionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelQualityJobDefinitionsCommandOutput, NonNullable<ListModelQualityJobDefinitionsCommandOutput["JobDefinitionSummaries"]>[number]>;

  /**
   * @see {@link ListModelsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListModelsCommandOutput}.
   */
  paginateListModels(
    args?: ListModelsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListModelsCommandOutput, NonNullable<ListModelsCommandOutput["Models"]>[number]>;

  /**
   * @see {@link ListMonitoringAlertHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMonitoringAlertHistoryCommandOutput}.
   */
  paginateListMonitoringAlertHistory(
    args?: ListMonitoringAlertHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMonitoringAlertHistoryCommandOutput, NonNullable<ListMonitoringAlertHistoryCommandOutput["MonitoringAlertHistory"]>[number]>;

  /**
   * @see {@link ListMonitoringAlertsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMonitoringAlertsCommandOutput}.
   */
  paginateListMonitoringAlerts(
    args: ListMonitoringAlertsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMonitoringAlertsCommandOutput, NonNullable<ListMonitoringAlertsCommandOutput["MonitoringAlertSummaries"]>[number]>;

  /**
   * @see {@link ListMonitoringExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMonitoringExecutionsCommandOutput}.
   */
  paginateListMonitoringExecutions(
    args?: ListMonitoringExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMonitoringExecutionsCommandOutput, NonNullable<ListMonitoringExecutionsCommandOutput["MonitoringExecutionSummaries"]>[number]>;

  /**
   * @see {@link ListMonitoringSchedulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMonitoringSchedulesCommandOutput}.
   */
  paginateListMonitoringSchedules(
    args?: ListMonitoringSchedulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMonitoringSchedulesCommandOutput, NonNullable<ListMonitoringSchedulesCommandOutput["MonitoringScheduleSummaries"]>[number]>;

  /**
   * @see {@link ListNotebookInstanceLifecycleConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNotebookInstanceLifecycleConfigsCommandOutput}.
   */
  paginateListNotebookInstanceLifecycleConfigs(
    args?: ListNotebookInstanceLifecycleConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNotebookInstanceLifecycleConfigsCommandOutput, NonNullable<ListNotebookInstanceLifecycleConfigsCommandOutput["NotebookInstanceLifecycleConfigs"]>[number]>;

  /**
   * @see {@link ListNotebookInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNotebookInstancesCommandOutput}.
   */
  paginateListNotebookInstances(
    args?: ListNotebookInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNotebookInstancesCommandOutput, NonNullable<ListNotebookInstancesCommandOutput["NotebookInstances"]>[number]>;

  /**
   * @see {@link ListOptimizationJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListOptimizationJobsCommandOutput}.
   */
  paginateListOptimizationJobs(
    args?: ListOptimizationJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListOptimizationJobsCommandOutput, NonNullable<ListOptimizationJobsCommandOutput["OptimizationJobSummaries"]>[number]>;

  /**
   * @see {@link ListPartnerAppsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPartnerAppsCommandOutput}.
   */
  paginateListPartnerApps(
    args?: ListPartnerAppsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPartnerAppsCommandOutput, NonNullable<ListPartnerAppsCommandOutput["Summaries"]>[number]>;

  /**
   * @see {@link ListPipelineExecutionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelineExecutionsCommandOutput}.
   */
  paginateListPipelineExecutions(
    args: ListPipelineExecutionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelineExecutionsCommandOutput, NonNullable<ListPipelineExecutionsCommandOutput["PipelineExecutionSummaries"]>[number]>;

  /**
   * @see {@link ListPipelineExecutionStepsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelineExecutionStepsCommandOutput}.
   */
  paginateListPipelineExecutionSteps(
    args?: ListPipelineExecutionStepsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelineExecutionStepsCommandOutput, NonNullable<ListPipelineExecutionStepsCommandOutput["PipelineExecutionSteps"]>[number]>;

  /**
   * @see {@link ListPipelineParametersForExecutionCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelineParametersForExecutionCommandOutput}.
   */
  paginateListPipelineParametersForExecution(
    args: ListPipelineParametersForExecutionCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelineParametersForExecutionCommandOutput, NonNullable<ListPipelineParametersForExecutionCommandOutput["PipelineParameters"]>[number]>;

  /**
   * @see {@link ListPipelinesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelinesCommandOutput}.
   */
  paginateListPipelines(
    args?: ListPipelinesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelinesCommandOutput, NonNullable<ListPipelinesCommandOutput["PipelineSummaries"]>[number]>;

  /**
   * @see {@link ListPipelineVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPipelineVersionsCommandOutput}.
   */
  paginateListPipelineVersions(
    args: ListPipelineVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPipelineVersionsCommandOutput, NonNullable<ListPipelineVersionsCommandOutput["PipelineVersionSummaries"]>[number]>;

  /**
   * @see {@link ListProcessingJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProcessingJobsCommandOutput}.
   */
  paginateListProcessingJobs(
    args?: ListProcessingJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProcessingJobsCommandOutput, NonNullable<ListProcessingJobsCommandOutput["ProcessingJobSummaries"]>[number]>;

  /**
   * @see {@link ListProjectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProjectsCommandOutput}.
   */
  paginateListProjects(
    args?: ListProjectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["ProjectSummaryList"]>[number]>;

  /**
   * @see {@link ListResourceCatalogsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceCatalogsCommandOutput}.
   */
  paginateListResourceCatalogs(
    args?: ListResourceCatalogsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceCatalogsCommandOutput, NonNullable<ListResourceCatalogsCommandOutput["ResourceCatalogs"]>[number]>;

  /**
   * @see {@link ListSpacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSpacesCommandOutput}.
   */
  paginateListSpaces(
    args?: ListSpacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSpacesCommandOutput, NonNullable<ListSpacesCommandOutput["Spaces"]>[number]>;

  /**
   * @see {@link ListStageDevicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStageDevicesCommandOutput}.
   */
  paginateListStageDevices(
    args: ListStageDevicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStageDevicesCommandOutput, NonNullable<ListStageDevicesCommandOutput["DeviceDeploymentSummaries"]>[number]>;

  /**
   * @see {@link ListStudioLifecycleConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStudioLifecycleConfigsCommandOutput}.
   */
  paginateListStudioLifecycleConfigs(
    args?: ListStudioLifecycleConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStudioLifecycleConfigsCommandOutput, NonNullable<ListStudioLifecycleConfigsCommandOutput["StudioLifecycleConfigs"]>[number]>;

  /**
   * @see {@link ListSubscribedWorkteamsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSubscribedWorkteamsCommandOutput}.
   */
  paginateListSubscribedWorkteams(
    args?: ListSubscribedWorkteamsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSubscribedWorkteamsCommandOutput, NonNullable<ListSubscribedWorkteamsCommandOutput["SubscribedWorkteams"]>[number]>;

  /**
   * @see {@link ListTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTagsCommandOutput}.
   */
  paginateListTags(
    args: ListTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTagsCommandOutput, NonNullable<ListTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link ListTrainingJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrainingJobsCommandOutput}.
   */
  paginateListTrainingJobs(
    args?: ListTrainingJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrainingJobsCommandOutput, NonNullable<ListTrainingJobsCommandOutput["TrainingJobSummaries"]>[number]>;

  /**
   * @see {@link ListTrainingJobsForHyperParameterTuningJobCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrainingJobsForHyperParameterTuningJobCommandOutput}.
   */
  paginateListTrainingJobsForHyperParameterTuningJob(
    args: ListTrainingJobsForHyperParameterTuningJobCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrainingJobsForHyperParameterTuningJobCommandOutput, NonNullable<ListTrainingJobsForHyperParameterTuningJobCommandOutput["TrainingJobSummaries"]>[number]>;

  /**
   * @see {@link ListTrainingPlansCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrainingPlansCommandOutput}.
   */
  paginateListTrainingPlans(
    args?: ListTrainingPlansCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrainingPlansCommandOutput, NonNullable<ListTrainingPlansCommandOutput["TrainingPlanSummaries"]>[number]>;

  /**
   * @see {@link ListTrainingSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrainingSessionsCommandOutput}.
   */
  paginateListTrainingSessions(
    args?: ListTrainingSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrainingSessionsCommandOutput, NonNullable<ListTrainingSessionsCommandOutput["TrainingSessionSummaries"]>[number]>;

  /**
   * @see {@link ListTransformJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTransformJobsCommandOutput}.
   */
  paginateListTransformJobs(
    args?: ListTransformJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTransformJobsCommandOutput, NonNullable<ListTransformJobsCommandOutput["TransformJobSummaries"]>[number]>;

  /**
   * @see {@link ListTrialComponentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrialComponentsCommandOutput}.
   */
  paginateListTrialComponents(
    args?: ListTrialComponentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrialComponentsCommandOutput, NonNullable<ListTrialComponentsCommandOutput["TrialComponentSummaries"]>[number]>;

  /**
   * @see {@link ListTrialsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTrialsCommandOutput}.
   */
  paginateListTrials(
    args?: ListTrialsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTrialsCommandOutput, NonNullable<ListTrialsCommandOutput["TrialSummaries"]>[number]>;

  /**
   * @see {@link ListUltraServersByReservedCapacityCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUltraServersByReservedCapacityCommandOutput}.
   */
  paginateListUltraServersByReservedCapacity(
    args: ListUltraServersByReservedCapacityCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUltraServersByReservedCapacityCommandOutput, NonNullable<ListUltraServersByReservedCapacityCommandOutput["UltraServers"]>[number]>;

  /**
   * @see {@link ListUserProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUserProfilesCommandOutput}.
   */
  paginateListUserProfiles(
    args?: ListUserProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUserProfilesCommandOutput, NonNullable<ListUserProfilesCommandOutput["UserProfiles"]>[number]>;

  /**
   * @see {@link ListWorkforcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkforcesCommandOutput}.
   */
  paginateListWorkforces(
    args?: ListWorkforcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkforcesCommandOutput, NonNullable<ListWorkforcesCommandOutput["Workforces"]>[number]>;

  /**
   * @see {@link ListWorkteamsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkteamsCommandOutput}.
   */
  paginateListWorkteams(
    args?: ListWorkteamsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkteamsCommandOutput, NonNullable<ListWorkteamsCommandOutput["Workteams"]>[number]>;

  /**
   * @see {@link QueryLineageCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link QueryLineageCommandOutput}.
   */
  paginateQueryLineage(
    args?: QueryLineageCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<QueryLineageCommandOutput>;

  /**
   * @see {@link SearchCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchCommandOutput}.
   */
  paginateSearch(
    args: SearchCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchCommandOutput, NonNullable<SearchCommandOutput["Results"]>[number]>;

  /**
   * @see {@link DescribeEndpointCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilEndpointDeleted(
    args: DescribeEndpointCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<SageMakerServiceException>>;

  /**
   * @see {@link DescribeEndpointCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilEndpointInService(
    args: DescribeEndpointCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeEndpointCommandOutput>>;

  /**
   * @see {@link DescribeImageCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageCreated(
    args: DescribeImageCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeImageCommandOutput>>;

  /**
   * @see {@link DescribeImageCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageDeleted(
    args: DescribeImageCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<ResourceNotFound>>;

  /**
   * @see {@link DescribeImageCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageUpdated(
    args: DescribeImageCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeImageCommandOutput>>;

  /**
   * @see {@link DescribeImageVersionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageVersionCreated(
    args: DescribeImageVersionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeImageVersionCommandOutput>>;

  /**
   * @see {@link DescribeImageVersionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageVersionDeleted(
    args: DescribeImageVersionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<ResourceNotFound>>;

  /**
   * @see {@link DescribeNotebookInstanceCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNotebookInstanceDeleted(
    args: DescribeNotebookInstanceCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<SageMakerServiceException>>;

  /**
   * @see {@link DescribeNotebookInstanceCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNotebookInstanceInService(
    args: DescribeNotebookInstanceCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeNotebookInstanceCommandOutput>>;

  /**
   * @see {@link DescribeNotebookInstanceCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNotebookInstanceStopped(
    args: DescribeNotebookInstanceCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeNotebookInstanceCommandOutput>>;

  /**
   * @see {@link DescribeProcessingJobCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilProcessingJobCompletedOrStopped(
    args: DescribeProcessingJobCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeProcessingJobCommandOutput>>;

  /**
   * @see {@link DescribeTrainingJobCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilTrainingJobCompletedOrStopped(
    args: DescribeTrainingJobCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeTrainingJobCommandOutput>>;

  /**
   * @see {@link DescribeTransformJobCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilTransformJobCompletedOrStopped(
    args: DescribeTransformJobCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<SageMaker>, "client">
  ): Promise<WaiterResult<DescribeTransformJobCommandOutput>>;
}

/**
 * Provides APIs for creating and managing SageMaker resources.
 *
 * Other Resources:
 *
 * - [SageMaker Developer Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html#first-time-user)
 * - [Amazon Augmented AI Runtime API Reference](https://docs.aws.amazon.com/augmented-ai/2019-11-07/APIReference/Welcome.html)
 *
 * @public
 */
export class SageMaker extends SageMakerClient implements SageMaker {}
createAggregatedClient(commands, SageMaker, { paginators, waiters });
