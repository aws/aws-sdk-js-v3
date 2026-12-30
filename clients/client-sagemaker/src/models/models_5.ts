// smithy-typescript generated code
import type {
  _InstanceType,
  AccountDefaultStatus,
  ActionStatus,
  ActivationState,
  AppNetworkAccessType,
  AppSecurityGroupManagement,
  AppType,
  BatchStrategy,
  BooleanOperator,
  ClusterNodeProvisioningMode,
  ClusterNodeRecovery,
  CrossAccountFilterOption,
  Direction,
  EndpointStatus,
  FeatureStatus,
  GlobalInferenceGatewayMemberStatus,
  GlobalInferenceGatewayStatus,
  HomeEfsFileSystemCreation,
  HubContentSupportStatus,
  HubContentType,
  InferenceExperimentStopDesiredState,
  IPAddressType,
  JobCategory,
  JobType,
  LineageType,
  ListWorkforcesSortByOptions,
  ListWorkteamsSortByOptions,
  ModelApprovalStatus,
  ModelCardStatus,
  ModelMonitorConfigStatus,
  ModelPackageGroupStatus,
  ModelPackageRegistrationType,
  ModelPackageStatus,
  ModelRegistrationMode,
  ModelVariantAction,
  MonitoringType,
  MoveClusterNodesErrorCode,
  NotebookInstanceAcceleratorType,
  PartnerAppAuthType,
  PipelineExecutionStatus,
  PipelineStatus,
  ProcessingJobStatus,
  Processor,
  ProjectStatus,
  ProjectType,
  Relation,
  ReservedCapacityInstanceType,
  ReservedCapacityType,
  ResourceType,
  RootAccess,
  SageMakerResourceName,
  ScheduleStatus,
  SearchSortOrder,
  SecondaryStatus,
  SharingType,
  SkipModelValidation,
  SortBy,
  SortOrder,
  SortTrialComponentsBy,
  SortTrialsBy,
  SpaceSortKey,
  SpaceStatus,
  StorageType,
  StudioLifecycleConfigAppType,
  StudioLifecycleConfigSortKey,
  TagPropagation,
  ThroughputMode,
  TrackingServerSize,
  TrainingJobSortByOptions,
  TrainingJobStatus,
  TrainingPlanFilterName,
  TrainingPlanSortBy,
  TrainingPlanSortOrder,
  TrainingPlanStatus,
  TrainingSessionStatus,
  TransformJobStatus,
  UltraServerHealthStatus,
  UserProfileSortKey,
  UserProfileStatus,
  VariantPropertyType,
  VendorGuidance,
  WarmPoolResourceStatus,
  WorkforceIpAddressType,
} from "./enums";
import type {
  AccessControlConfiguration,
  AdditionalInferenceSpecificationDefinition,
  AlgorithmSpecification,
  AliasOperations,
  AppSpecification,
  BatchDataCaptureConfig,
  BatchTransformInput,
  CfnUpdateTemplateProvider,
  Channel,
  CheckpointConfig,
  ClusterAutoScalingConfig,
  CodeEditorAppImageConfig,
  DeploymentConfiguration,
  GlobalInferenceGatewayMember,
  InferenceSpecification,
  JupyterLabAppImageConfig,
  KernelGatewayImageConfig,
  OutputDataConfig,
  OutputParameter,
  ResourceConfig,
  StoppingCondition,
  Tag,
  TransformInput,
  TransformOutput,
  TransformResources,
  UserContext,
  VpcConfig,
} from "./models_0";
import type {
  ClusterInstanceGroupSpecification,
  ClusterOrchestrator,
  ClusterRestrictedInstanceGroupsConfig,
  ClusterRestrictedInstanceGroupSpecification,
  ClusterTieredStorageConfig,
  ComputeQuotaConfig,
  ComputeQuotaTarget,
  ContainerDefinition,
  DefaultSpaceSettings,
  DeploymentConfig,
  EdgeOutputConfig,
  FeatureDefinition,
  GlobalInferenceGatewayRouting,
  InferenceComponentRuntimeConfig,
  InferenceComponentSpecification,
  InferenceExperimentDataStorageConfig,
  InferenceExperimentSchedule,
  MetadataProperties,
  ModelVariantConfig,
  RetryStrategy,
  RoutingTarget,
  SchedulerConfig,
  ShadowModeConfig,
  TtlDuration,
  UiTemplate,
  UserSettings,
} from "./models_1";
import type {
  DataProcessing,
  DebugHookConfig,
  DebugRuleConfiguration,
  DebugRuleEvaluationStatus,
  DriftCheckBaselines,
  EvaluationConfig,
  ExperimentConfig,
  IdcConfigInput,
  InferenceExecutionConfig,
  InstanceGroupHealthCheckConfiguration,
  InstanceMetadataServiceConfiguration,
  MemberDefinition,
  ModelCardSecurityConfig,
  ModelClientConfig,
  ModelLifeCycle,
  ModelMetrics,
  ModelMonitorScheduleConfig,
  ModelPackageConfig,
  ModelPackageModelCard,
  ModelPackageSecurityConfig,
  ModelPackageValidationSpecification,
  MonitoringScheduleConfig,
  NetworkConfig,
  NotebookInstanceLifecycleHook,
  NotificationConfiguration,
  OidcConfig,
  ParallelismConfiguration,
  PartnerAppConfig,
  PartnerAppMaintenanceConfig,
  PipelineDefinitionS3Location,
  ProcessingInput,
  ProcessingOutputConfig,
  ProcessingResources,
  ProcessingStoppingCondition,
  ProfilerConfig,
  ProfilerRuleConfiguration,
  ProvisioningParameter,
  ServiceCatalogProvisioningDetails,
  SourceAlgorithmSpecification,
  SourceIpConfig,
  SpaceSettings,
  SpaceStorageSettings,
  TensorBoardOutputConfig,
  TrialComponentArtifact,
  TrialComponentParameterValue,
  TrialComponentStatus,
  WorkerAccessConfiguration,
  WorkforceVpcConfigRequest,
} from "./models_2";
import type {
  DeploymentRecommendation,
  DesiredWeightAndCapacity,
  Device,
  DeviceDeploymentSummary,
  DomainSettingsForUpdate,
  Edge,
  Endpoint,
  FeatureParameter,
  HyperParameterTrainingJobSummary,
  InferenceComponentDeploymentConfig,
  MetricData,
  ModelArtifacts,
  ModelPackageStatusDetails,
  MonitoringExecutionSummary,
  PipelineExperimentConfig,
  ProjectConfigDetails,
  ReservedCapacitySummary,
  ResourceAssociation,
  SecondaryStatusTransition,
  SelectiveExecutionConfig,
  ServiceCatalogProvisionedProductDetails,
  SubscribedWorkteam,
  TemplateProviderDetail,
  TrialComponentMetricSummary,
  TrialComponentSource,
  TrialSource,
  WarmPoolStatus,
  Workforce,
  Workteam,
} from "./models_3";
import type {
  Experiment,
  FeatureGroup,
  FeatureMetadata,
  Filter,
  GitConfigForUpdate,
  HubContent,
  HyperParameterTuningJobSearchEntity,
  Job,
  MonitoringAlertSummary,
  Parameter,
} from "./models_4";

/**
 * @public
 */
export interface ListSpacesRequest {
  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * This parameter defines the maximum number of results that can be return in a single response. The `MaxResults` parameter is an upper
   * bound, not a target. If there are more results available than the value specified, a `NextToken` is provided in the response. The
   * `NextToken` indicates that the user should get the next set of results by providing this token as a part of a subsequent call. The
   * default value for `MaxResults` is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The sort order for the results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The parameter by which to sort the results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: SpaceSortKey | undefined;

  /**
   * A parameter to search for the domain ID.
   *
   * @public
   */
  DomainIdEquals?: string | undefined;

  /**
   * A parameter by which to filter the results.
   *
   * @public
   */
  SpaceNameContains?: string | undefined;
}

/**
 * Specifies summary information about the ownership settings.
 *
 * @public
 */
export interface OwnershipSettingsSummary {
  /**
   * The user profile who is the owner of the space.
   *
   * @public
   */
  OwnerUserProfileName?: string | undefined;
}

/**
 * Specifies summary information about the space settings.
 *
 * @public
 */
export interface SpaceSettingsSummary {
  /**
   * The type of app created within the space.
   *
   * @public
   */
  AppType?: AppType | undefined;

  /**
   * A setting that enables or disables remote access for a SageMaker space. When enabled, this allows you to connect to the remote space
   * from your local IDE.
   *
   * @public
   */
  RemoteAccess?: FeatureStatus | undefined;

  /**
   * The storage settings for a space.
   *
   * @public
   */
  SpaceStorageSettings?: SpaceStorageSettings | undefined;
}

/**
 * Specifies summary information about the space sharing settings.
 *
 * @public
 */
export interface SpaceSharingSettingsSummary {
  /**
   * Specifies the sharing type of the space.
   *
   * @public
   */
  SharingType?: SharingType | undefined;
}

/**
 * The space's details.
 *
 * @public
 */
export interface SpaceDetails {
  /**
   * The ID of the associated domain.
   *
   * @public
   */
  DomainId?: string | undefined;

  /**
   * The name of the space.
   *
   * @public
   */
  SpaceName?: string | undefined;

  /**
   * The status.
   *
   * @public
   */
  Status?: SpaceStatus | undefined;

  /**
   * The creation time.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The last modified time.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Specifies summary information about the space settings.
   *
   * @public
   */
  SpaceSettingsSummary?: SpaceSettingsSummary | undefined;

  /**
   * Specifies summary information about the space sharing settings.
   *
   * @public
   */
  SpaceSharingSettingsSummary?: SpaceSharingSettingsSummary | undefined;

  /**
   * Specifies summary information about the ownership settings.
   *
   * @public
   */
  OwnershipSettingsSummary?: OwnershipSettingsSummary | undefined;

  /**
   * The name of the space that appears in the Studio UI.
   *
   * @public
   */
  SpaceDisplayName?: string | undefined;
}

/**
 * @public
 */
export interface ListSpacesResponse {
  /**
   * The list of spaces.
   *
   * @public
   */
  Spaces?: SpaceDetails[] | undefined;

  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListStageDevicesRequest {
  /**
   * The response from the last list when returning a list large enough to neeed tokening.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of requests to select.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The name of the edge deployment plan.
   *
   * @public
   */
  EdgeDeploymentPlanName: string | undefined;

  /**
   * Toggle for excluding devices deployed in other stages.
   *
   * @public
   */
  ExcludeDevicesDeployedInOtherStage?: boolean | undefined;

  /**
   * The name of the stage in the deployment.
   *
   * @public
   */
  StageName: string | undefined;
}

/**
 * @public
 */
export interface ListStageDevicesResponse {
  /**
   * List of summaries of devices allocated to the stage.
   *
   * @public
   */
  DeviceDeploymentSummaries: DeviceDeploymentSummary[] | undefined;

  /**
   * The token to use when calling the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListStudioLifecycleConfigsRequest {
  /**
   * The total number of items to return in the response. If the total number of items available is more than the value specified, a
   * `NextToken` is provided in the response. To resume pagination, provide the `NextToken` value in the as part of a subsequent call. The
   * default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to ListStudioLifecycleConfigs didn't return the full set of Lifecycle Configurations, the call returns a token for
   * getting the next set of Lifecycle Configurations.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A string in the Lifecycle Configuration name. This filter returns only Lifecycle Configurations whose name contains the specified
   * string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A parameter to search for the App Type to which the Lifecycle Configuration is attached.
   *
   * @public
   */
  AppTypeEquals?: StudioLifecycleConfigAppType | undefined;

  /**
   * A filter that returns only Lifecycle Configurations created on or before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only Lifecycle Configurations created on or after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only Lifecycle Configurations modified before the specified time.
   *
   * @public
   */
  ModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only Lifecycle Configurations modified after the specified time.
   *
   * @public
   */
  ModifiedTimeAfter?: Date | undefined;

  /**
   * The property used to sort results. The default value is CreationTime.
   *
   * @public
   */
  SortBy?: StudioLifecycleConfigSortKey | undefined;

  /**
   * The sort order. The default value is Descending.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * Details of the Amazon SageMaker AI Studio Lifecycle Configuration.
 *
 * @public
 */
export interface StudioLifecycleConfigDetails {
  /**
   * The Amazon Resource Name (ARN) of the Lifecycle Configuration.
   *
   * @public
   */
  StudioLifecycleConfigArn?: string | undefined;

  /**
   * The name of the Amazon SageMaker AI Studio Lifecycle Configuration.
   *
   * @public
   */
  StudioLifecycleConfigName?: string | undefined;

  /**
   * The creation time of the Amazon SageMaker AI Studio Lifecycle Configuration.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * This value is equivalent to CreationTime because Amazon SageMaker AI Studio Lifecycle Configurations are immutable.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The App type to which the Lifecycle Configuration is attached.
   *
   * @public
   */
  StudioLifecycleConfigAppType?: StudioLifecycleConfigAppType | undefined;
}

/**
 * @public
 */
export interface ListStudioLifecycleConfigsResponse {
  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of Lifecycle Configurations and their properties.
   *
   * @public
   */
  StudioLifecycleConfigs?: StudioLifecycleConfigDetails[] | undefined;
}

/**
 * @public
 */
export interface ListSubscribedWorkteamsRequest {
  /**
   * A string in the work team name. This filter returns only work teams whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * If the result of the previous `ListSubscribedWorkteams` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of labeling jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of work teams to return in each page of the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListSubscribedWorkteamsResponse {
  /**
   * An array of `Workteam` objects, each describing a work team.
   *
   * @public
   */
  SubscribedWorkteams: SubscribedWorkteam[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker returns this token. To retrieve the next set of work teams, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsInput {
  /**
   * The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * If the response to the previous `ListTags` request is truncated, SageMaker returns this token. To retrieve the next set of tags, use it
   * in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Maximum number of tags to return.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListTagsOutput {
  /**
   * An array of `Tag` objects, each with a tag key and a value.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * If response is truncated, SageMaker includes a token in the response. You can use this token in your subsequent request to fetch next
   * set of tokens.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTrainingJobsRequest {
  /**
   * If the result of the previous `ListTrainingJobs` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of training jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of training jobs to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns only training jobs created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only training jobs created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only training jobs modified after the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only training jobs modified before the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A string in the training job name. This filter returns only training jobs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that retrieves only training jobs with a specific status.
   *
   * @public
   */
  StatusEquals?: TrainingJobStatus | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortBy | undefined;

  /**
   * The sort order for results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A filter that retrieves only training jobs with a specific warm pool status.
   *
   * @public
   */
  WarmPoolStatusEquals?: WarmPoolResourceStatus | undefined;

  /**
   * The Amazon Resource Name (ARN); of the training plan to filter training jobs by. For more information about reserving GPU capacity for
   * your SageMaker training jobs using Amazon SageMaker Training Plan, see `CreateTrainingPlan`.
   *
   * @public
   */
  TrainingPlanArnEquals?: string | undefined;
}

/**
 * Provides summary information about a training job.
 *
 * @public
 */
export interface TrainingJobSummary {
  /**
   * The name of the training job that you want a summary for.
   *
   * @public
   */
  TrainingJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the training job.
   *
   * @public
   */
  TrainingJobArn: string | undefined;

  /**
   * A timestamp that shows when the training job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * A timestamp that shows when the training job ended. This field is set only if the training job has one of the terminal statuses
   * (`Completed`, `Failed`, or `Stopped`).
   *
   * @public
   */
  TrainingEndTime?: Date | undefined;

  /**
   * Timestamp when the training job was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The status of the training job.
   *
   * @public
   */
  TrainingJobStatus: TrainingJobStatus | undefined;

  /**
   * The secondary status of the training job.
   *
   * @public
   */
  SecondaryStatus?: SecondaryStatus | undefined;

  /**
   * The status of the warm pool associated with the training job.
   *
   * @public
   */
  WarmPoolStatus?: WarmPoolStatus | undefined;

  /**
   * The Amazon Resource Name (ARN); of the training plan associated with this training job.
   *
   * For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see
   * `CreateTrainingPlan`.
   *
   * @public
   */
  TrainingPlanArn?: string | undefined;
}

/**
 * @public
 */
export interface ListTrainingJobsResponse {
  /**
   * An array of `TrainingJobSummary` objects, each listing a training job.
   *
   * @public
   */
  TrainingJobSummaries: TrainingJobSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of training jobs, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTrainingJobsForHyperParameterTuningJobRequest {
  /**
   * The name of the tuning job whose training jobs you want to list.
   *
   * @public
   */
  HyperParameterTuningJobName: string | undefined;

  /**
   * If the result of the previous `ListTrainingJobsForHyperParameterTuningJob` request was truncated, the response includes a `NextToken`.
   * To retrieve the next set of training jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of training jobs to return. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns only training jobs with the specified status.
   *
   * @public
   */
  StatusEquals?: TrainingJobStatus | undefined;

  /**
   * The field to sort results by. The default is `Name`.
   *
   * If the value of this field is `FinalObjectiveMetricValue`, any training jobs that did not return an objective metric are not listed.
   *
   * @public
   */
  SortBy?: TrainingJobSortByOptions | undefined;

  /**
   * The sort order for results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListTrainingJobsForHyperParameterTuningJobResponse {
  /**
   * A list of [TrainingJobSummary](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_TrainingJobSummary.html) objects that
   * describe the training jobs that the `ListTrainingJobsForHyperParameterTuningJob` request returned.
   *
   * @public
   */
  TrainingJobSummaries: HyperParameterTrainingJobSummary[] | undefined;

  /**
   * If the result of this `ListTrainingJobsForHyperParameterTuningJob` request was truncated, the response includes a `NextToken`. To
   * retrieve the next set of training jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A filter to apply when listing or searching for training plans.
 *
 * For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see
 * `CreateTrainingPlan`.
 *
 * @public
 */
export interface TrainingPlanFilter {
  /**
   * The name of the filter field (e.g., Status, InstanceType).
   *
   * @public
   */
  Name: TrainingPlanFilterName | undefined;

  /**
   * The value to filter by for the specified field.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface ListTrainingPlansRequest {
  /**
   * A token to continue pagination if more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter to list only training plans with an actual start time after this date.
   *
   * @public
   */
  StartTimeAfter?: Date | undefined;

  /**
   * Filter to list only training plans with an actual start time before this date.
   *
   * @public
   */
  StartTimeBefore?: Date | undefined;

  /**
   * The training plan field to sort the results by (e.g., StartTime, Status).
   *
   * @public
   */
  SortBy?: TrainingPlanSortBy | undefined;

  /**
   * The order to sort the results (Ascending or Descending).
   *
   * @public
   */
  SortOrder?: TrainingPlanSortOrder | undefined;

  /**
   * Additional filters to apply to the list of training plans.
   *
   * @public
   */
  Filters?: TrainingPlanFilter[] | undefined;
}

/**
 * Details of the training plan.
 *
 * For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see
 * `CreateTrainingPlan`.
 *
 * @public
 */
export interface TrainingPlanSummary {
  /**
   * The Amazon Resource Name (ARN); of the training plan.
   *
   * @public
   */
  TrainingPlanArn: string | undefined;

  /**
   * The name of the training plan.
   *
   * @public
   */
  TrainingPlanName: string | undefined;

  /**
   * The current status of the training plan (e.g., Pending, Active, Expired). To see the complete list of status values available for a
   * training plan, refer to the `Status` attribute within the `TrainingPlanSummary` object.
   *
   * @public
   */
  Status: TrainingPlanStatus | undefined;

  /**
   * A message providing additional information about the current status of the training plan.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The number of whole hours in the total duration for this training plan.
   *
   * @public
   */
  DurationHours?: number | undefined;

  /**
   * The additional minutes beyond whole hours in the total duration for this training plan.
   *
   * @public
   */
  DurationMinutes?: number | undefined;

  /**
   * The start time of the training plan.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The end time of the training plan.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The upfront fee for the training plan.
   *
   * @public
   */
  UpfrontFee?: string | undefined;

  /**
   * The currency code for the upfront fee (e.g., USD).
   *
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * The total number of instances reserved in this training plan.
   *
   * @public
   */
  TotalInstanceCount?: number | undefined;

  /**
   * The number of instances currently available for use in this training plan.
   *
   * @public
   */
  AvailableInstanceCount?: number | undefined;

  /**
   * The number of instances currently in use from this training plan.
   *
   * @public
   */
  InUseInstanceCount?: number | undefined;

  /**
   * The total number of UltraServers allocated to this training plan.
   *
   * @public
   */
  TotalUltraServerCount?: number | undefined;

  /**
   * The target resources (e.g., training jobs, HyperPod clusters, Endpoints, Studio apps) that can use this training plan.
   *
   * You buy a training plan for one target resource. After you buy it, you can associate the plan with other target resources by using
   * [UpdateTrainingPlan](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateTrainingPlan.html).
   *
   * - SageMaker training jobs use the capacity to schedule and run training jobs.
   * - HyperPod clusters use the capacity to provide compute resources to a cluster's instance group.
   * - SageMaker endpoints use the capacity to provide compute resources for model deployment.
   * - Studio apps use the capacity to launch JupyterLab and Code Editor apps.
   *
   * The first value is the target resource that the plan was bought for. The other values are the other target resources that can use the
   * plan's capacity.
   *
   * @public
   */
  TargetResources?: SageMakerResourceName[] | undefined;

  /**
   * A list of reserved capacities associated with this training plan, including details such as instance types, counts, and availability
   * zones.
   *
   * @public
   */
  ReservedCapacitySummaries?: ReservedCapacitySummary[] | undefined;
}

/**
 * @public
 */
export interface ListTrainingPlansResponse {
  /**
   * A token to continue pagination if more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of summary information for the training plans.
   *
   * @public
   */
  TrainingPlanSummaries: TrainingPlanSummary[] | undefined;
}

/**
 * @public
 */
export interface ListTrainingSessionsRequest {
  /**
   * If the response was truncated, use the token returned in the previous response to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of training sessions to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns only training sessions created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only training sessions created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A string in the training session name to filter results. Only sessions whose name contains the specified string are returned.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only training sessions with the specified status.
   *
   * @public
   */
  StatusEquals?: TrainingSessionStatus | undefined;
}

/**
 * Contains summary information about a training session.
 *
 * @public
 */
export interface TrainingSessionSummary {
  /**
   * The Amazon Resource Name (ARN) of the training session.
   *
   * @public
   */
  TrainingSessionArn: string | undefined;

  /**
   * The current status of the training session.
   *
   * @public
   */
  TrainingSessionStatus: TrainingSessionStatus | undefined;

  /**
   * The date and time that the training session was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time that the training session was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListTrainingSessionsResponse {
  /**
   * If the response is truncated, this token retrieves the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * An array of `TrainingSessionSummary` objects that provide summary information about the training sessions.
   *
   * @public
   */
  TrainingSessionSummaries?: TrainingSessionSummary[] | undefined;
}

/**
 * @public
 */
export interface ListTransformJobsRequest {
  /**
   * A filter that returns only transform jobs created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only transform jobs created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only transform jobs modified after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only transform jobs modified before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A string in the transform job name. This filter returns only transform jobs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that retrieves only transform jobs with a specific status.
   *
   * @public
   */
  StatusEquals?: TransformJobStatus | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortBy | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the result of the previous `ListTransformJobs` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of transform jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of transform jobs to return in the response. The default value is `10`.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Provides a summary of a transform job. Multiple `TransformJobSummary` objects are returned as a list after in response to a
 * [ListTransformJobs](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTransformJobs.html) call.
 *
 * @public
 */
export interface TransformJobSummary {
  /**
   * The name of the transform job.
   *
   * @public
   */
  TransformJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transform job.
   *
   * @public
   */
  TransformJobArn: string | undefined;

  /**
   * A timestamp that shows when the transform Job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * Indicates when the transform job ends on compute instances. For successful jobs and stopped jobs, this is the exact time recorded after
   * the results are uploaded. For failed jobs, this is when Amazon SageMaker detected that the job failed.
   *
   * @public
   */
  TransformEndTime?: Date | undefined;

  /**
   * Indicates when the transform job was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The status of the transform job.
   *
   * @public
   */
  TransformJobStatus: TransformJobStatus | undefined;

  /**
   * If the transform job failed, the reason it failed.
   *
   * @public
   */
  FailureReason?: string | undefined;
}

/**
 * @public
 */
export interface ListTransformJobsResponse {
  /**
   * An array of `TransformJobSummary` objects.
   *
   * @public
   */
  TransformJobSummaries: TransformJobSummary[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker returns this token. To retrieve the next set of transform jobs, use it in the next
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTrialComponentsRequest {
  /**
   * A filter that returns only components that are part of the specified experiment. If you specify `ExperimentName`, you can't filter by
   * `SourceArn` or `TrialName`.
   *
   * @public
   */
  ExperimentName?: string | undefined;

  /**
   * A filter that returns only components that are part of the specified trial. If you specify `TrialName`, you can't filter by
   * `ExperimentName` or `SourceArn`.
   *
   * @public
   */
  TrialName?: string | undefined;

  /**
   * A filter that returns only components that have the specified source Amazon Resource Name (ARN). If you specify `SourceArn`, you can't
   * filter by `ExperimentName` or `TrialName`.
   *
   * @public
   */
  SourceArn?: string | undefined;

  /**
   * A filter that returns only components created after the specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns only components created before the specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortTrialComponentsBy | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The maximum number of components to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListTrialComponents` didn't return the full set of components, the call returns a token for getting the next
   * set of components.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A summary of the properties of a trial component. To get all the properties, call the
 * [DescribeTrialComponent](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrialComponent.html) API and provide the
 * `TrialComponentName`.
 *
 * @public
 */
export interface TrialComponentSummary {
  /**
   * The name of the trial component.
   *
   * @public
   */
  TrialComponentName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the trial component.
   *
   * @public
   */
  TrialComponentArn?: string | undefined;

  /**
   * The name of the component as displayed. If `DisplayName` isn't specified, `TrialComponentName` is displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) and job type of the source of a trial component.
   *
   * @public
   */
  TrialComponentSource?: TrialComponentSource | undefined;

  /**
   * The status of the component. States include:
   *
   * - InProgress
   * - Completed
   * - Failed
   *
   * @public
   */
  Status?: TrialComponentStatus | undefined;

  /**
   * When the component started.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * When the component ended.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * When the component was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Who created the trial component.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * When the component was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Who last modified the component.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;
}

/**
 * @public
 */
export interface ListTrialComponentsResponse {
  /**
   * A list of the summaries of your trial components.
   *
   * @public
   */
  TrialComponentSummaries?: TrialComponentSummary[] | undefined;

  /**
   * A token for getting the next set of components, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTrialsRequest {
  /**
   * A filter that returns only trials that are part of the specified experiment.
   *
   * @public
   */
  ExperimentName?: string | undefined;

  /**
   * A filter that returns only trials that are associated with the specified trial component.
   *
   * @public
   */
  TrialComponentName?: string | undefined;

  /**
   * A filter that returns only trials created after the specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns only trials created before the specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortTrialsBy | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The maximum number of trials to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListTrials` didn't return the full set of trials, the call returns a token for getting the next set of trials.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A summary of the properties of a trial. To get the complete set of properties, call the
 * [DescribeTrial](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrial.html) API and provide the `TrialName`.
 *
 * @public
 */
export interface TrialSummary {
  /**
   * The Amazon Resource Name (ARN) of the trial.
   *
   * @public
   */
  TrialArn?: string | undefined;

  /**
   * The name of the trial.
   *
   * @public
   */
  TrialName?: string | undefined;

  /**
   * The name of the trial as displayed. If `DisplayName` isn't specified, `TrialName` is displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The source of the trial.
   *
   * @public
   */
  TrialSource?: TrialSource | undefined;

  /**
   * When the trial was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * When the trial was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListTrialsResponse {
  /**
   * A list of the summaries of your trials.
   *
   * @public
   */
  TrialSummaries?: TrialSummary[] | undefined;

  /**
   * A token for getting the next set of trials, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListUltraServersByReservedCapacityRequest {
  /**
   * The ARN of the reserved capacity to list UltraServers for.
   *
   * @public
   */
  ReservedCapacityArn: string | undefined;

  /**
   * The maximum number of UltraServers to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous response was truncated, you receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Represents a high-performance compute server used for distributed training in SageMaker AI. An UltraServer consists of multiple
 * instances within a shared NVLink interconnect domain.
 *
 * @public
 */
export interface UltraServer {
  /**
   * The unique identifier for the UltraServer.
   *
   * @public
   */
  UltraServerId: string | undefined;

  /**
   * The type of UltraServer, such as ml.u-p6e-gb200x72.
   *
   * @public
   */
  UltraServerType: string | undefined;

  /**
   * The name of the Availability Zone where the UltraServer is provisioned.
   *
   * @public
   */
  AvailabilityZone: string | undefined;

  /**
   * The Amazon EC2 instance type used in the UltraServer.
   *
   * @public
   */
  InstanceType: ReservedCapacityInstanceType | undefined;

  /**
   * The total number of instances in this UltraServer.
   *
   * @public
   */
  TotalInstanceCount: number | undefined;

  /**
   * The number of spare instances configured for this UltraServer to provide enhanced resiliency.
   *
   * @public
   */
  ConfiguredSpareInstanceCount?: number | undefined;

  /**
   * The number of instances currently available for use in this UltraServer.
   *
   * @public
   */
  AvailableInstanceCount?: number | undefined;

  /**
   * The number of instances currently in use in this UltraServer.
   *
   * @public
   */
  InUseInstanceCount?: number | undefined;

  /**
   * The number of available spare instances in the UltraServer.
   *
   * @public
   */
  AvailableSpareInstanceCount?: number | undefined;

  /**
   * The number of instances in this UltraServer that are currently in an unhealthy state.
   *
   * @public
   */
  UnhealthyInstanceCount?: number | undefined;

  /**
   * The overall health status of the UltraServer.
   *
   * @public
   */
  HealthStatus?: UltraServerHealthStatus | undefined;
}

/**
 * @public
 */
export interface ListUltraServersByReservedCapacityResponse {
  /**
   * If the response is truncated, SageMaker returns this token. Use it in the next request to retrieve the next set of UltraServers.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of UltraServers that are part of the specified reserved capacity.
   *
   * @public
   */
  UltraServers: UltraServer[] | undefined;
}

/**
 * @public
 */
export interface ListUserProfilesRequest {
  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * This parameter defines the maximum number of results that can be return in a single response. The `MaxResults` parameter is an upper
   * bound, not a target. If there are more results available than the value specified, a `NextToken` is provided in the response. The
   * `NextToken` indicates that the user should get the next set of results by providing this token as a part of a subsequent call. The
   * default value for `MaxResults` is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The sort order for the results. The default is Ascending.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The parameter by which to sort the results. The default is CreationTime.
   *
   * @public
   */
  SortBy?: UserProfileSortKey | undefined;

  /**
   * A parameter by which to filter the results.
   *
   * @public
   */
  DomainIdEquals?: string | undefined;

  /**
   * A parameter by which to filter the results.
   *
   * @public
   */
  UserProfileNameContains?: string | undefined;
}

/**
 * The user profile details.
 *
 * @public
 */
export interface UserProfileDetails {
  /**
   * The domain ID.
   *
   * @public
   */
  DomainId?: string | undefined;

  /**
   * The user profile name.
   *
   * @public
   */
  UserProfileName?: string | undefined;

  /**
   * The status.
   *
   * @public
   */
  Status?: UserProfileStatus | undefined;

  /**
   * The creation time.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The last modified time.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListUserProfilesResponse {
  /**
   * The list of user profiles.
   *
   * @public
   */
  UserProfiles?: UserProfileDetails[] | undefined;

  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkforcesRequest {
  /**
   * Sort workforces using the workforce name or creation date.
   *
   * @public
   */
  SortBy?: ListWorkforcesSortByOptions | undefined;

  /**
   * Sort workforces in ascending or descending order.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A filter you can use to search for workforces using part of the workforce name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A token to resume pagination.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of workforces returned in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListWorkforcesResponse {
  /**
   * A list containing information about your workforce.
   *
   * @public
   */
  Workforces: Workforce[] | undefined;

  /**
   * A token to resume pagination.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkteamsRequest {
  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ListWorkteamsSortByOptions | undefined;

  /**
   * The sort order for results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A string in the work team's name. This filter returns only work teams whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * If the result of the previous `ListWorkteams` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * labeling jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of work teams to return in each page of the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListWorkteamsResponse {
  /**
   * An array of `Workteam` objects, each describing a work team.
   *
   * @public
   */
  Workteams: Workteam[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker returns this token. To retrieve the next set of work teams, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * The properties of a model as returned by the [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API.
 *
 * @public
 */
export interface Model {
  /**
   * The name of the model.
   *
   * @public
   */
  ModelName?: string | undefined;

  /**
   * Describes the container, as part of model definition.
   *
   * @public
   */
  PrimaryContainer?: ContainerDefinition | undefined;

  /**
   * The containers in the inference pipeline.
   *
   * @public
   */
  Containers?: ContainerDefinition[] | undefined;

  /**
   * Specifies details about how containers in a multi-container endpoint are run.
   *
   * @public
   */
  InferenceExecutionConfig?: InferenceExecutionConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that you specified for the model.
   *
   * @public
   */
  ExecutionRoleArn?: string | undefined;

  /**
   * Specifies an Amazon Virtual Private Cloud (VPC) that your SageMaker jobs, hosted models, and compute resources have access to. You can
   * control access to and from your resources by configuring a VPC. For more information, see [Give SageMaker Access to Resources in your
   * Amazon VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/infrastructure-give-access.html).
   *
   * @public
   */
  VpcConfig?: VpcConfig | undefined;

  /**
   * A timestamp that indicates when the model was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model.
   *
   * @public
   */
  ModelArn?: string | undefined;

  /**
   * Isolates the model container. No inbound or outbound network calls can be made to or from the model container.
   *
   * @public
   */
  EnableNetworkIsolation?: boolean | undefined;

  /**
   * A list of key-value pairs associated with the model. For more information, see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services General Reference Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A set of recommended deployment configurations for the model.
   *
   * @public
   */
  DeploymentRecommendation?: DeploymentRecommendation | undefined;
}

/**
 * An Amazon SageMaker Model Card.
 *
 * @public
 */
export interface ModelCard {
  /**
   * The Amazon Resource Name (ARN) of the model card.
   *
   * @public
   */
  ModelCardArn?: string | undefined;

  /**
   * The unique name of the model card.
   *
   * @public
   */
  ModelCardName?: string | undefined;

  /**
   * The version of the model card.
   *
   * @public
   */
  ModelCardVersion?: number | undefined;

  /**
   * The content of the model card. Content uses the [model card JSON
   * schema](https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html#model-cards-json-schema) and provided as a string.
   *
   * @public
   */
  Content?: string | undefined;

  /**
   * The approval status of the model card within your organization. Different organizations might have different criteria for model card
   * review and approval.
   *
   * - `Draft`: The model card is a work in progress.
   * - `PendingReview`: The model card is pending review.
   * - `Approved`: The model card is approved.
   * - `Archived`: The model card is archived. No more updates should be made to the model card, but it can still be exported.
   *
   * @public
   */
  ModelCardStatus?: ModelCardStatus | undefined;

  /**
   * The security configuration used to protect model card data.
   *
   * @public
   */
  SecurityConfig?: ModelCardSecurityConfig | undefined;

  /**
   * The date and time that the model card was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * The date and time that the model card was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * Key-value pairs used to manage metadata for the model card.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The unique name (ID) of the model.
   *
   * @public
   */
  ModelId?: string | undefined;

  /**
   * The risk rating of the model. Different organizations might have different criteria for model card risk ratings. For more information,
   * see [Risk ratings](https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards-risk-rating.html).
   *
   * @public
   */
  RiskRating?: string | undefined;

  /**
   * The model package group that contains the model package. Only relevant for model cards created for model packages in the Amazon
   * SageMaker Model Registry.
   *
   * @public
   */
  ModelPackageGroupName?: string | undefined;
}

/**
 * An endpoint that hosts a model displayed in the Amazon SageMaker Model Dashboard.
 *
 * @public
 */
export interface ModelDashboardEndpoint {
  /**
   * The endpoint name.
   *
   * @public
   */
  EndpointName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the endpoint.
   *
   * @public
   */
  EndpointArn: string | undefined;

  /**
   * A timestamp that indicates when the endpoint was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The last time the endpoint was modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The endpoint status.
   *
   * @public
   */
  EndpointStatus: EndpointStatus | undefined;
}

/**
 * A batch transform job. For information about SageMaker batch transform, see [Use Batch
 * Transform](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html).
 *
 * @public
 */
export interface TransformJob {
  /**
   * The name of the transform job.
   *
   * @public
   */
  TransformJobName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transform job.
   *
   * @public
   */
  TransformJobArn?: string | undefined;

  /**
   * The status of the transform job.
   *
   * Transform job statuses are:
   *
   * - `InProgress` - The job is in progress.
   * - `Completed` - The job has completed.
   * - `Failed` - The transform job has failed. To see the reason for the failure, see the `FailureReason` field in the response to a
   *   `DescribeTransformJob` call.
   * - `Stopping` - The transform job is stopping.
   * - `Stopped` - The transform job has stopped.
   *
   * @public
   */
  TransformJobStatus?: TransformJobStatus | undefined;

  /**
   * If the transform job failed, the reason it failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The name of the model associated with the transform job.
   *
   * @public
   */
  ModelName?: string | undefined;

  /**
   * The maximum number of parallel requests that can be sent to each instance in a transform job. If `MaxConcurrentTransforms` is set to 0
   * or left unset, SageMaker checks the optional execution-parameters to determine the settings for your chosen algorithm. If the
   * execution-parameters endpoint is not enabled, the default value is 1. For built-in algorithms, you don't need to set a value for
   * `MaxConcurrentTransforms`.
   *
   * @public
   */
  MaxConcurrentTransforms?: number | undefined;

  /**
   * Configures the timeout and maximum number of retries for processing a transform job invocation.
   *
   * @public
   */
  ModelClientConfig?: ModelClientConfig | undefined;

  /**
   * The maximum allowed size of the payload, in MB. A payload is the data portion of a record (without metadata). The value in
   * `MaxPayloadInMB` must be greater than, or equal to, the size of a single record. To estimate the size of a record in MB, divide the
   * size of your dataset by the number of records. To ensure that the records fit within the maximum payload size, we recommend using a
   * slightly larger value. The default value is 6 MB. For cases where the payload might be arbitrarily large and is transmitted using HTTP
   * chunked encoding, set the value to 0. This feature works only in supported algorithms. Currently, SageMaker built-in algorithms do not
   * support HTTP chunked encoding.
   *
   * @public
   */
  MaxPayloadInMB?: number | undefined;

  /**
   * Specifies the number of records to include in a mini-batch for an HTTP inference request. A record is a single unit of input data that
   * inference can be made on. For example, a single line in a CSV file is a record.
   *
   * @public
   */
  BatchStrategy?: BatchStrategy | undefined;

  /**
   * The environment variables to set in the Docker container. We support up to 16 key and values entries in the map.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;

  /**
   * Describes the input source of a transform job and the way the transform job consumes it.
   *
   * @public
   */
  TransformInput?: TransformInput | undefined;

  /**
   * Describes the results of a transform job.
   *
   * @public
   */
  TransformOutput?: TransformOutput | undefined;

  /**
   * Configuration to control how SageMaker captures inference data for batch transform jobs.
   *
   * @public
   */
  DataCaptureConfig?: BatchDataCaptureConfig | undefined;

  /**
   * Describes the resources, including ML instance types and ML instance count, to use for transform job.
   *
   * @public
   */
  TransformResources?: TransformResources | undefined;

  /**
   * A timestamp that shows when the transform Job was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Indicates when the transform job starts on ML instances. You are billed for the time interval between this time and the value of
   * `TransformEndTime`.
   *
   * @public
   */
  TransformStartTime?: Date | undefined;

  /**
   * Indicates when the transform job has been completed, or has stopped or failed. You are billed for the time interval between this time
   * and the value of `TransformStartTime`.
   *
   * @public
   */
  TransformEndTime?: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the labeling job that created the transform job.
   *
   * @public
   */
  LabelingJobArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AutoML job that created the transform job.
   *
   * @public
   */
  AutoMLJobArn?: string | undefined;

  /**
   * The data structure used to specify the data to be used for inference in a batch transform job and to associate the data that is
   * relevant to the prediction results in the output. The input filter provided allows you to exclude input data that is not needed for
   * inference in a batch transform job. The output filter provided allows you to include input data relevant to interpreting the
   * predictions in the output from the job. For more information, see [Associate Prediction Results with their Corresponding Input
   * Records](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html).
   *
   * @public
   */
  DataProcessing?: DataProcessing | undefined;

  /**
   * Associates a SageMaker job as a trial component with an experiment and trial. Specified when you call the following APIs:
   *
   * - [CreateProcessingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateProcessingJob.html)
   * - [CreateTrainingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html)
   * - [CreateTransformJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTransformJob.html)
   *
   * @public
   */
  ExperimentConfig?: ExperimentConfig | undefined;

  /**
   * A list of tags associated with the transform job.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * The model card for a model displayed in the Amazon SageMaker Model Dashboard.
 *
 * @public
 */
export interface ModelDashboardModelCard {
  /**
   * The Amazon Resource Name (ARN) for a model card.
   *
   * @public
   */
  ModelCardArn?: string | undefined;

  /**
   * The name of a model card.
   *
   * @public
   */
  ModelCardName?: string | undefined;

  /**
   * The model card version.
   *
   * @public
   */
  ModelCardVersion?: number | undefined;

  /**
   * The model card status.
   *
   * @public
   */
  ModelCardStatus?: ModelCardStatus | undefined;

  /**
   * The KMS Key ID (`KMSKeyId`) for encryption of model card information.
   *
   * @public
   */
  SecurityConfig?: ModelCardSecurityConfig | undefined;

  /**
   * A timestamp that indicates when the model card was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * A timestamp that indicates when the model card was last updated.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * The tags associated with a model card.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * For models created in SageMaker, this is the model ARN. For models created outside of SageMaker, this is a user-customized string.
   *
   * @public
   */
  ModelId?: string | undefined;

  /**
   * A model card's risk rating. Can be low, medium, or high.
   *
   * @public
   */
  RiskRating?: string | undefined;
}

/**
 * A monitoring schedule for a model displayed in the Amazon SageMaker Model Dashboard.
 *
 * @public
 */
export interface ModelDashboardMonitoringSchedule {
  /**
   * The Amazon Resource Name (ARN) of a monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleArn?: string | undefined;

  /**
   * The name of a monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleName?: string | undefined;

  /**
   * The status of the monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleStatus?: ScheduleStatus | undefined;

  /**
   * The monitor type of a model monitor.
   *
   * @public
   */
  MonitoringType?: MonitoringType | undefined;

  /**
   * If a monitoring job failed, provides the reason.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * A timestamp that indicates when the monitoring schedule was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * A timestamp that indicates when the monitoring schedule was last updated.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Configures the monitoring schedule and defines the monitoring job.
   *
   * @public
   */
  MonitoringScheduleConfig?: MonitoringScheduleConfig | undefined;

  /**
   * The endpoint which is monitored.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * A JSON array where each element is a summary for a monitoring alert.
   *
   * @public
   */
  MonitoringAlertSummaries?: MonitoringAlertSummary[] | undefined;

  /**
   * Summary of information about the last monitoring job to run.
   *
   * @public
   */
  LastMonitoringExecutionSummary?: MonitoringExecutionSummary | undefined;

  /**
   * Input object for the batch transform job.
   *
   * @public
   */
  BatchTransformInput?: BatchTransformInput | undefined;
}

/**
 * A model displayed in the Amazon SageMaker Model Dashboard.
 *
 * @public
 */
export interface ModelDashboardModel {
  /**
   * A model displayed in the Model Dashboard.
   *
   * @public
   */
  Model?: Model | undefined;

  /**
   * The endpoints that host a model.
   *
   * @public
   */
  Endpoints?: ModelDashboardEndpoint[] | undefined;

  /**
   * A batch transform job. For information about SageMaker batch transform, see [Use Batch
   * Transform](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html).
   *
   * @public
   */
  LastBatchTransformJob?: TransformJob | undefined;

  /**
   * The monitoring schedules for a model.
   *
   * @public
   */
  MonitoringSchedules?: ModelDashboardMonitoringSchedule[] | undefined;

  /**
   * The model card for a model.
   *
   * @public
   */
  ModelCard?: ModelDashboardModelCard | undefined;
}

/**
 * A container for your trained model that can be deployed for SageMaker inference. This can include inference code, artifacts, and
 * metadata. The model package type can be one of the following.
 *
 * - Versioned model: A part of a model package group in Model Registry.
 * - Unversioned model: Not part of a model package group and used in Amazon Web Services Marketplace.
 *
 * For more information, see
 * [`CreateModelPackage`](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModelPackage.html).
 *
 * @public
 */
export interface ModelPackage {
  /**
   * The name of the model package. The name can be as follows:
   *
   * - For a versioned model, the name is automatically generated by SageMaker Model Registry and follows the format
   *   '`ModelPackageGroupName/ModelPackageVersion`'.
   * - For an unversioned model, you must provide the name.
   *
   * @public
   */
  ModelPackageName?: string | undefined;

  /**
   * The model group to which the model belongs.
   *
   * @public
   */
  ModelPackageGroupName?: string | undefined;

  /**
   * The version number of a versioned model.
   *
   * @public
   */
  ModelPackageVersion?: number | undefined;

  /**
   * The package registration type of the model package.
   *
   * @public
   */
  ModelPackageRegistrationType?: ModelPackageRegistrationType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model package.
   *
   * @public
   */
  ModelPackageArn?: string | undefined;

  /**
   * The description of the model package.
   *
   * @public
   */
  ModelPackageDescription?: string | undefined;

  /**
   * The time that the model package was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Defines how to perform inference generation after a training job is run.
   *
   * @public
   */
  InferenceSpecification?: InferenceSpecification | undefined;

  /**
   * A list of algorithms that were used to create a model package.
   *
   * @public
   */
  SourceAlgorithmSpecification?: SourceAlgorithmSpecification | undefined;

  /**
   * Specifies batch transform jobs that SageMaker runs to validate your model package.
   *
   * @public
   */
  ValidationSpecification?: ModelPackageValidationSpecification | undefined;

  /**
   * The status of the model package. This can be one of the following values.
   *
   * - `PENDING` - The model package is pending being created.
   * - `IN_PROGRESS` - The model package is in the process of being created.
   * - `COMPLETED` - The model package was successfully created.
   * - `FAILED` - The model package failed.
   * - `DELETING` - The model package is in the process of being deleted.
   *
   * @public
   */
  ModelPackageStatus?: ModelPackageStatus | undefined;

  /**
   * Specifies the validation and image scan statuses of the model package.
   *
   * @public
   */
  ModelPackageStatusDetails?: ModelPackageStatusDetails | undefined;

  /**
   * Whether the model package is to be certified to be listed on Amazon Web Services Marketplace. For information about listing model
   * packages on Amazon Web Services Marketplace, see [List Your Algorithm or Model Package on Amazon Web Services
   * Marketplace](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-mkt-list.html).
   *
   * @public
   */
  CertifyForMarketplace?: boolean | undefined;

  /**
   * The approval status of the model. This can be one of the following values.
   *
   * - `APPROVED` - The model is approved
   * - `REJECTED` - The model is rejected.
   * - `PENDING_MANUAL_APPROVAL` - The model is waiting for manual approval.
   *
   * @public
   */
  ModelApprovalStatus?: ModelApprovalStatus | undefined;

  /**
   * Information about the user who created or modified an experiment, trial, trial component, lineage group, or project.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * Metadata properties of the tracking entity, trial, or trial component.
   *
   * @public
   */
  MetadataProperties?: MetadataProperties | undefined;

  /**
   * Metrics for the model.
   *
   * @public
   */
  ModelMetrics?: ModelMetrics | undefined;

  /**
   * The last time the model package was modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified an experiment, trial, trial component, lineage group, or project.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * A description provided when the model approval is set.
   *
   * @public
   */
  ApprovalDescription?: string | undefined;

  /**
   * The machine learning domain of your model package and its components. Common machine learning domains include computer vision and
   * natural language processing.
   *
   * @public
   */
  Domain?: string | undefined;

  /**
   * The machine learning task your model package accomplishes. Common machine learning tasks include object detection and image
   * classification.
   *
   * @public
   */
  Task?: string | undefined;

  /**
   * The Amazon Simple Storage Service path where the sample payload are stored. This path must point to a single gzip compressed tar
   * archive (.tar.gz suffix).
   *
   * @public
   */
  SamplePayloadUrl?: string | undefined;

  /**
   * An array of additional Inference Specification objects.
   *
   * @public
   */
  AdditionalInferenceSpecifications?: AdditionalInferenceSpecificationDefinition[] | undefined;

  /**
   * The URI of the source for the model package.
   *
   * @public
   */
  SourceUri?: string | undefined;

  /**
   * An optional Key Management Service key to encrypt, decrypt, and re-encrypt model package information for regulated workloads with
   * highly sensitive data.
   *
   * @public
   */
  SecurityConfig?: ModelPackageSecurityConfig | undefined;

  /**
   * The model card associated with the model package. Since `ModelPackageModelCard` is tied to a model package, it is a specific usage of a
   * model card and its schema is simplified compared to the schema of `ModelCard`. The `ModelPackageModelCard` schema does not include
   * `model_package_details`, and `model_overview` is composed of the `model_creator` and `model_artifact` properties. For more information
   * about the model package model card schema, see [Model package model card
   * schema](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-details.html#model-card-schema). For more information about the
   * model card associated with the model package, see [View the Details of a Model
   * Version](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-details.html).
   *
   * @public
   */
  ModelCard?: ModelPackageModelCard | undefined;

  /**
   * A structure describing the current state of the model in its life cycle.
   *
   * @public
   */
  ModelLifeCycle?: ModelLifeCycle | undefined;

  /**
   * A list of the tags associated with the model package. For more information, see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services General Reference Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The metadata properties for the model package.
   *
   * @public
   */
  CustomerMetadataProperties?: Record<string, string> | undefined;

  /**
   * Represents the drift check baselines that can be used when the model monitor is set using the model package.
   *
   * @public
   */
  DriftCheckBaselines?: DriftCheckBaselines | undefined;

  /**
   * Indicates if you want to skip model validation.
   *
   * @public
   */
  SkipModelValidation?: SkipModelValidation | undefined;
}

/**
 * A group of versioned models in the Model Registry.
 *
 * @public
 */
export interface ModelPackageGroup {
  /**
   * The name of the model group.
   *
   * @public
   */
  ModelPackageGroupName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model group.
   *
   * @public
   */
  ModelPackageGroupArn?: string | undefined;

  /**
   * The description for the model group.
   *
   * @public
   */
  ModelPackageGroupDescription?: string | undefined;

  /**
   * The time that the model group was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * The status of the model group. This can be one of the following values.
   *
   * - `PENDING` - The model group is pending being created.
   * - `IN_PROGRESS` - The model group is in the process of being created.
   * - `COMPLETED` - The model group was successfully created.
   * - `FAILED` - The model group failed.
   * - `DELETING` - The model group is in the process of being deleted.
   * - `DELETE_FAILED` - SageMaker failed to delete the model group.
   *
   * @public
   */
  ModelPackageGroupStatus?: ModelPackageGroupStatus | undefined;

  /**
   * A list of the tags associated with the model group. For more information, see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services General Reference Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Describes why a node, identified by its `NodeLogicalId`, could not be moved in a `MoveClusterNodes` request. Contains the
 * `NodeLogicalId`, an error code, and an error message.
 *
 * @public
 */
export interface MoveClusterNodeLogicalIdsError {
  /**
   * The error code associated with the error encountered when moving the node. The error code is one of the following values:
   *
   * - `NodeIdNotFound`: The node does not exist in the source instance group.
   * - `InvalidNodeStatus`: The node is not in a state that allows the move. For example, the node is not `Running`, is not in a subnet of
   *   the target instance group, or has an attached Amazon EBS volume that you must detach first.
   * - `NodeIdInUse`: Another operation is already in progress for this node. Wait for the operation to complete before retrying.
   * - `NodeInstanceTypeMismatch`: The target instance group does not support the node's instance type.
   *
   * @public
   */
  Code: MoveClusterNodesErrorCode | undefined;

  /**
   * A human-readable message describing the error encountered when moving the node.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * The `NodeLogicalId` of the node that could not be moved.
   *
   * @public
   */
  NodeLogicalId: string | undefined;
}

/**
 * @public
 */
export interface MoveClusterNodesRequest {
  /**
   * The Amazon Resource Name (ARN) of the HyperPod cluster that the nodes are moved from.
   *
   * @public
   */
  SourceClusterArn: string | undefined;

  /**
   * The name of the instance group in the source cluster that the nodes are moved from.
   *
   * @public
   */
  SourceInstanceGroupName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the HyperPod cluster that the nodes are moved to. The target cluster must be in the same account and
   * Region as the source cluster, and can be the same cluster as the source.
   *
   * @public
   */
  TargetClusterArn: string | undefined;

  /**
   * The name of the instance group in the target cluster that the nodes are moved to. If the target cluster is the same as the source
   * cluster, the target instance group must be different from the source instance group.
   *
   * @public
   */
  TargetInstanceGroupName: string | undefined;

  /**
   * The number of nodes to move, from 1 to 50. HyperPod selects the nodes from the source instance group. If fewer than this number of
   * nodes are eligible to move, the request fails and no nodes are moved. Specify exactly one of `NodeIds`, `NodeLogicalIds`, or
   * `InstanceCount`.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * A list of instance IDs of the nodes to move. You can specify up to 50 instance IDs. Each node is evaluated separately, so some nodes
   * can be moved while others fail. The request fails if moving the eligible nodes would reduce the source instance group below its minimum
   * instance count. Specify exactly one of `NodeIds`, `NodeLogicalIds`, or `InstanceCount`.
   *
   * @public
   */
  NodeIds?: string[] | undefined;

  /**
   * A list of `NodeLogicalIds` of the nodes to move. You can specify up to 50 `NodeLogicalIds`. Each node is evaluated separately, so some
   * nodes can be moved while others fail. The request fails if moving the eligible nodes would reduce the source instance group below its
   * minimum instance count. Specify exactly one of `NodeIds`, `NodeLogicalIds`, or `InstanceCount`.
   *
   * @public
   */
  NodeLogicalIds?: string[] | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry the
   * request with the same client token and the same parameters within 8 hours, the service returns the original response. It doesn't start
   * a new move. If you reuse a client token with different parameters, the request fails.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Describes why a node, identified by its instance ID, could not be moved in a `MoveClusterNodes` request. Contains the instance ID, an
 * error code, and an error message.
 *
 * @public
 */
export interface MoveClusterNodesError {
  /**
   * The error code associated with the error encountered when moving the node. The error code is one of the following values:
   *
   * - `NodeIdNotFound`: The node does not exist in the source instance group.
   * - `InvalidNodeStatus`: The node is not in a state that allows the move. For example, the node is not `Running`, is not in a subnet of
   *   the target instance group, or has an attached Amazon EBS volume that you must detach first.
   * - `NodeIdInUse`: Another operation is already in progress for this node. Wait for the operation to complete before retrying.
   * - `NodeInstanceTypeMismatch`: The target instance group does not support the node's instance type.
   *
   * @public
   */
  Code: MoveClusterNodesErrorCode | undefined;

  /**
   * A human-readable message describing the error encountered when moving the node.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * The instance ID of the node that could not be moved.
   *
   * @public
   */
  NodeId: string | undefined;
}

/**
 * @public
 */
export interface MoveClusterNodesResponse {
  /**
   * This list contains the instance IDs of the nodes that were accepted for the move. The response includes this list when you specify
   * `NodeIds` or `InstanceCount`.
   *
   * @public
   */
  Successful?: string[] | undefined;

  /**
   * The instance IDs that could not be moved, each with an error code and message. The response includes this list when you specify
   * `NodeIds`. If none of the specified nodes can be moved, the request fails and no nodes are moved.
   *
   * @public
   */
  Failed?: MoveClusterNodesError[] | undefined;

  /**
   * The `NodeLogicalIds` of the nodes that were accepted for the move. The response includes this list when you specify `NodeLogicalIds`.
   *
   * @public
   */
  SuccessfulNodeLogicalIds?: string[] | undefined;

  /**
   * The `NodeLogicalIds` that could not be moved, each with an error code and message. The response includes this list when you specify
   * `NodeLogicalIds`. If none of the specified nodes can be moved, the request fails and no nodes are moved.
   *
   * @public
   */
  FailedNodeLogicalIds?: MoveClusterNodeLogicalIdsError[] | undefined;
}

/**
 * A list of nested [Filter](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Filter.html) objects. A resource must satisfy
 * the conditions of all filters to be included in the results returned from the
 * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API.
 *
 * For example, to filter on a training job's `InputDataConfig` property with a specific channel name and `S3Uri` prefix, define the
 * following filters:
 *
 * - `'\{Name:"InputDataConfig.ChannelName", "Operator":"Equals", "Value":"train"\}',`
 * - `'\{Name:"InputDataConfig.DataSource.S3DataSource.S3Uri", "Operator":"Contains", "Value":"mybucket/catdata"\}'`
 *
 * @public
 */
export interface NestedFilters {
  /**
   * The name of the property to use in the nested filters. The value must match a listed property name, such as `InputDataConfig`.
   *
   * @public
   */
  NestedPropertyName: string | undefined;

  /**
   * A list of filters. Each filter acts on a property. Filters must contain at least one `Filters` value. For example, a `NestedFilters`
   * call might include a filter on the `PropertyName` parameter of the `InputDataConfig` property:
   * `InputDataConfig.DataSource.S3DataSource.S3Uri`.
   *
   * @public
   */
  Filters: Filter[] | undefined;
}

/**
 * Updates the feature group online store configuration.
 *
 * @public
 */
export interface OnlineStoreConfigUpdate {
  /**
   * Time to live duration, where the record is hard deleted after the expiration time is reached; `ExpiresAt` = `EventTime` +
   * `TtlDuration`. For information on HardDelete, see the
   * [DeleteRecord](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_DeleteRecord.html) API in the Amazon
   * SageMaker API Reference guide.
   *
   * @public
   */
  TtlDuration?: TtlDuration | undefined;

  /**
   * The online store storage type to migrate the feature group to. Use this parameter to migrate an existing feature group from `Standard`
   * to `Standard_V2` storage format, enabling support for the
   * [UpdateRecord](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_UpdateRecord.html) operation. Migration is a
   * one-way operation and cannot be reversed.
   *
   * @public
   */
  StorageType?: StorageType | undefined;
}

/**
 * The trial that a trial component is associated with and the experiment the trial is part of. A component might not be associated with a
 * trial. A component can be associated with multiple trials.
 *
 * @public
 */
export interface Parent {
  /**
   * The name of the trial.
   *
   * @public
   */
  TrialName?: string | undefined;

  /**
   * The name of the experiment.
   *
   * @public
   */
  ExperimentName?: string | undefined;
}

/**
 * A SageMaker Model Building Pipeline instance.
 *
 * @public
 */
export interface Pipeline {
  /**
   * The Amazon Resource Name (ARN) of the pipeline.
   *
   * @public
   */
  PipelineArn?: string | undefined;

  /**
   * The name of the pipeline.
   *
   * @public
   */
  PipelineName?: string | undefined;

  /**
   * The display name of the pipeline.
   *
   * @public
   */
  PipelineDisplayName?: string | undefined;

  /**
   * The description of the pipeline.
   *
   * @public
   */
  PipelineDescription?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role that created the pipeline.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The status of the pipeline.
   *
   * @public
   */
  PipelineStatus?: PipelineStatus | undefined;

  /**
   * The creation time of the pipeline.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time that the pipeline was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The time when the pipeline was last run.
   *
   * @public
   */
  LastRunTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * The parallelism configuration applied to the pipeline.
   *
   * @public
   */
  ParallelismConfiguration?: ParallelismConfiguration | undefined;

  /**
   * A list of tags that apply to the pipeline.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * An execution of a pipeline.
 *
 * @public
 */
export interface PipelineExecution {
  /**
   * The Amazon Resource Name (ARN) of the pipeline that was executed.
   *
   * @public
   */
  PipelineArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;

  /**
   * The display name of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionDisplayName?: string | undefined;

  /**
   * The status of the pipeline status.
   *
   * @public
   */
  PipelineExecutionStatus?: PipelineExecutionStatus | undefined;

  /**
   * The description of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionDescription?: string | undefined;

  /**
   * Specifies the names of the experiment and trial created by a pipeline.
   *
   * @public
   */
  PipelineExperimentConfig?: PipelineExperimentConfig | undefined;

  /**
   * If the execution failed, a message describing why.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The creation time of the pipeline execution.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time that the pipeline execution was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * The parallelism configuration applied to the pipeline execution.
   *
   * @public
   */
  ParallelismConfiguration?: ParallelismConfiguration | undefined;

  /**
   * The selective execution configuration applied to the pipeline run.
   *
   * @public
   */
  SelectiveExecutionConfig?: SelectiveExecutionConfig | undefined;

  /**
   * Contains a list of pipeline parameters. This list can be empty.
   *
   * @public
   */
  PipelineParameters?: Parameter[] | undefined;

  /**
   * The ID of the pipeline version that started this execution.
   *
   * @public
   */
  PipelineVersionId?: number | undefined;

  /**
   * The display name of the pipeline version that started this execution.
   *
   * @public
   */
  PipelineVersionDisplayName?: string | undefined;
}

/**
 * The version of the pipeline.
 *
 * @public
 */
export interface PipelineVersion {
  /**
   * The Amazon Resource Name (ARN) of the pipeline.
   *
   * @public
   */
  PipelineArn?: string | undefined;

  /**
   * The ID of the pipeline version.
   *
   * @public
   */
  PipelineVersionId?: number | undefined;

  /**
   * The display name of the pipeline version.
   *
   * @public
   */
  PipelineVersionDisplayName?: string | undefined;

  /**
   * The description of the pipeline version.
   *
   * @public
   */
  PipelineVersionDescription?: string | undefined;

  /**
   * The creation time of the pipeline version.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time when the pipeline version was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * The Amazon Resource Name (ARN) of the most recent pipeline execution created from this pipeline version.
   *
   * @public
   */
  LastExecutedPipelineExecutionArn?: string | undefined;

  /**
   * The display name of the most recent pipeline execution created from this pipeline version.
   *
   * @public
   */
  LastExecutedPipelineExecutionDisplayName?: string | undefined;

  /**
   * The status of the most recent pipeline execution created from this pipeline version.
   *
   * @public
   */
  LastExecutedPipelineExecutionStatus?: PipelineExecutionStatus | undefined;

  /**
   * The aliases assigned to the pipeline version.
   *
   * @public
   */
  PipelineVersionAliases?: string[] | undefined;
}

/**
 * An Amazon SageMaker processing job that is used to analyze data and evaluate models. For more information, see [Process Data and
 * Evaluate Models](https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job.html).
 *
 * @public
 */
export interface ProcessingJob {
  /**
   * List of input configurations for the processing job.
   *
   * @public
   */
  ProcessingInputs?: ProcessingInput[] | undefined;

  /**
   * Configuration for uploading output from the processing container.
   *
   * @public
   */
  ProcessingOutputConfig?: ProcessingOutputConfig | undefined;

  /**
   * The name of the processing job.
   *
   * @public
   */
  ProcessingJobName?: string | undefined;

  /**
   * Identifies the resources, ML compute instances, and ML storage volumes to deploy for a processing job. In distributed training, you
   * specify more than one instance.
   *
   * @public
   */
  ProcessingResources?: ProcessingResources | undefined;

  /**
   * Configures conditions under which the processing job should be stopped, such as how long the processing job has been running. After the
   * condition is met, the processing job is stopped.
   *
   * @public
   */
  StoppingCondition?: ProcessingStoppingCondition | undefined;

  /**
   * Configuration to run a processing job in a specified container image.
   *
   * @public
   */
  AppSpecification?: AppSpecification | undefined;

  /**
   * Sets the environment variables in the Docker container.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;

  /**
   * Networking options for a job, such as network traffic encryption between containers, whether to allow inbound and outbound network
   * calls to and from containers, and the VPC subnets and security groups to use for VPC-enabled jobs.
   *
   * @public
   */
  NetworkConfig?: NetworkConfig | undefined;

  /**
   * The ARN of the role used to create the processing job.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Associates a SageMaker job as a trial component with an experiment and trial. Specified when you call the following APIs:
   *
   * - [CreateProcessingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateProcessingJob.html)
   * - [CreateTrainingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html)
   * - [CreateTransformJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTransformJob.html)
   *
   * @public
   */
  ExperimentConfig?: ExperimentConfig | undefined;

  /**
   * The ARN of the processing job.
   *
   * @public
   */
  ProcessingJobArn?: string | undefined;

  /**
   * The status of the processing job.
   *
   * @public
   */
  ProcessingJobStatus?: ProcessingJobStatus | undefined;

  /**
   * A string, up to one KB in size, that contains metadata from the processing container when the processing job exits.
   *
   * @public
   */
  ExitMessage?: string | undefined;

  /**
   * A string, up to one KB in size, that contains the reason a processing job failed, if it failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The time that the processing job ended.
   *
   * @public
   */
  ProcessingEndTime?: Date | undefined;

  /**
   * The time that the processing job started.
   *
   * @public
   */
  ProcessingStartTime?: Date | undefined;

  /**
   * The time the processing job was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The time the processing job was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The ARN of a monitoring schedule for an endpoint associated with this processing job.
   *
   * @public
   */
  MonitoringScheduleArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AutoML job associated with this processing job.
   *
   * @public
   */
  AutoMLJobArn?: string | undefined;

  /**
   * The ARN of the training job associated with this processing job.
   *
   * @public
   */
  TrainingJobArn?: string | undefined;

  /**
   * An array of key-value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-whatURL) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Configuration information for updating the Amazon SageMaker Debugger profile parameters, system and framework metrics configurations,
 * and storage paths.
 *
 * @public
 */
export interface ProfilerConfigForUpdate {
  /**
   * Path to Amazon S3 storage location for system and framework metrics.
   *
   * @public
   */
  S3OutputPath?: string | undefined;

  /**
   * A time interval for capturing system metrics in milliseconds. Available values are 100, 200, 500, 1000 (1 second), 5000 (5 seconds),
   * and 60000 (1 minute) milliseconds. The default value is 500 milliseconds.
   *
   * @public
   */
  ProfilingIntervalInMilliseconds?: number | undefined;

  /**
   * Configuration information for capturing framework metrics. Available key strings for different profiling options are
   * `DetailedProfilingConfig`, `PythonProfilingConfig`, and `DataLoaderProfilingConfig`. The following codes are configuration structures
   * for the `ProfilingParameters` parameter. To learn more about how to configure the `ProfilingParameters` parameter, see [Use the
   * SageMaker and Debugger Configuration API Operations to Create, Update, and Debug Your Training
   * Job](https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html).
   *
   * @public
   */
  ProfilingParameters?: Record<string, string> | undefined;

  /**
   * To turn off Amazon SageMaker Debugger monitoring and profiling while a training job is in progress, set to `True`.
   *
   * @public
   */
  DisableProfiler?: boolean | undefined;
}

/**
 * The properties of a project as returned by the Search API.
 *
 * @public
 */
export interface Project {
  /**
   * The Amazon Resource Name (ARN) of the project.
   *
   * @public
   */
  ProjectArn?: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  ProjectName?: string | undefined;

  /**
   * The ID of the project.
   *
   * @public
   */
  ProjectId?: string | undefined;

  /**
   * The description of the project.
   *
   * @public
   */
  ProjectDescription?: string | undefined;

  /**
   * Details that you specify to provision a service catalog product. For information about service catalog, see [What is Amazon Web
   * Services Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html).
   *
   * @public
   */
  ServiceCatalogProvisioningDetails?: ServiceCatalogProvisioningDetails | undefined;

  /**
   * Details of a provisioned service catalog product. For information about service catalog, see [What is Amazon Web Services Service
   * Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html).
   *
   * @public
   */
  ServiceCatalogProvisionedProductDetails?: ServiceCatalogProvisionedProductDetails | undefined;

  /**
   * The status of the project.
   *
   * @public
   */
  ProjectStatus?: ProjectStatus | undefined;

  /**
   * Who created the project.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * A timestamp specifying when the project was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * An array of template providers associated with the project.
   *
   * @public
   */
  TemplateProviderDetails?: TemplateProviderDetail[] | undefined;

  /**
   * An array of key-value pairs. You can use tags to categorize your Amazon Web Services resources in different ways, for example, by
   * purpose, owner, or environment. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A timestamp container for when the project was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * The type of the project. If this value is not returned, the project is a `CLASSIC` project.
   *
   * @public
   */
  ProjectType?: ProjectType | undefined;

  /**
   * The configuration of a `STANDARD` project. Returned only for `STANDARD` projects.
   *
   * @public
   */
  ProjectConfigDetails?: ProjectConfigDetails | undefined;
}

/**
 * @public
 */
export interface PutEndpointPolicyRequest {
  /**
   * The name of the endpoint. The endpoint must be in your account and in the current Amazon Web Services Region.
   *
   * @public
   */
  EndpointName: string | undefined;

  /**
   * The endpoint policy, as a JSON policy document. The policy can contain only ASCII characters. For information about the policy rules,
   * see [Use destinations in other accounts](https://docs.aws.amazon.com/sagemaker/latest/dg/inference-router-cross-account.html).
   *
   * @public
   */
  ResourcePolicy: string | undefined;
}

/**
 * @public
 */
export interface PutEndpointPolicyResponse {
  /**
   * The Amazon Resource Name (ARN) of the endpoint.
   *
   * @public
   */
  EndpointArn?: string | undefined;
}

/**
 * @public
 */
export interface PutModelPackageGroupPolicyInput {
  /**
   * The name of the model group to add a resource policy to.
   *
   * @public
   */
  ModelPackageGroupName: string | undefined;

  /**
   * The resource policy for the model group.
   *
   * @public
   */
  ResourcePolicy: string | undefined;
}

/**
 * @public
 */
export interface PutModelPackageGroupPolicyOutput {
  /**
   * The Amazon Resource Name (ARN) of the model package group.
   *
   * @public
   */
  ModelPackageGroupArn: string | undefined;
}

/**
 * A set of filters to narrow the set of lineage entities connected to the `StartArn`(s) returned by the `QueryLineage` API action.
 *
 * @public
 */
export interface QueryFilters {
  /**
   * Filter the lineage entities connected to the `StartArn` by type. For example: `DataSet`, `Model`, `Endpoint`, or `ModelDeployment`.
   *
   * @public
   */
  Types?: string[] | undefined;

  /**
   * Filter the lineage entities connected to the `StartArn`(s) by the type of the lineage entity.
   *
   * @public
   */
  LineageTypes?: LineageType[] | undefined;

  /**
   * Filter the lineage entities connected to the `StartArn`(s) by created date.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * Filter the lineage entities connected to the `StartArn`(s) after the create date.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * Filter the lineage entities connected to the `StartArn`(s) before the last modified date.
   *
   * @public
   */
  ModifiedBefore?: Date | undefined;

  /**
   * Filter the lineage entities connected to the `StartArn`(s) after the last modified date.
   *
   * @public
   */
  ModifiedAfter?: Date | undefined;

  /**
   * Filter the lineage entities connected to the `StartArn`(s) by a set if property key value pairs. If multiple pairs are provided, an
   * entity is included in the results if it matches any of the provided pairs.
   *
   * @public
   */
  Properties?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface QueryLineageRequest {
  /**
   * A list of resource Amazon Resource Name (ARN) that represent the starting point for your lineage query.
   *
   * @public
   */
  StartArns?: string[] | undefined;

  /**
   * Associations between lineage entities have a direction. This parameter determines the direction from the StartArn(s) that the query
   * traverses.
   *
   * @public
   */
  Direction?: Direction | undefined;

  /**
   * Setting this value to `True` retrieves not only the entities of interest but also the
   * [Associations](https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-entities.html) and lineage entities on the path. Set to
   * `False` to only return lineage entities that match your query.
   *
   * @public
   */
  IncludeEdges?: boolean | undefined;

  /**
   * Set to `True` to include the `Source` of each lineage entity in the response. The default is `False`.
   *
   * @public
   */
  IncludeSource?: boolean | undefined;

  /**
   * A set of filtering parameters that allow you to specify which entities should be returned.
   *
   * - Properties - Key-value pairs to match on the lineage entities' properties.
   * - LineageTypes - A set of lineage entity types to match on. For example: `TrialComponent`, `Artifact`, or `Context`.
   * - CreatedBefore - Filter entities created before this date.
   * - ModifiedBefore - Filter entities modified before this date.
   * - ModifiedAfter - Filter entities modified after this date.
   *
   * @public
   */
  Filters?: QueryFilters | undefined;

  /**
   * The maximum depth in lineage relationships from the `StartArns` that are traversed. Depth is a measure of the number of `Associations`
   * from the `StartArn` entity to the matched results.
   *
   * @public
   */
  MaxDepth?: number | undefined;

  /**
   * Limits the number of vertices in the results. Use the `NextToken` in a response to to retrieve the next page of results.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Limits the number of vertices in the request. Use the `NextToken` in a response to to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Information about the source of a lineage entity, such as its URI.
 *
 * @public
 */
export interface VertexSource {
  /**
   * The URI of the source of the lineage entity. For a trial component, this is the ARN of the job that created it.
   *
   * @public
   */
  SourceUri?: string | undefined;
}

/**
 * A lineage entity connected to the starting entity(ies).
 *
 * @public
 */
export interface Vertex {
  /**
   * The Amazon Resource Name (ARN) of the lineage entity resource.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The type of the lineage entity resource. For example: `DataSet`, `Model`, `Endpoint`, etc...
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The type of resource of the lineage entity.
   *
   * @public
   */
  LineageType?: LineageType | undefined;

  /**
   * The source of the lineage entity. `QueryLineage` returns this only when you set `IncludeSource` to `True`. `QueryLineage` doesn't
   * return the source for a deleted entity or for an entity in another account.
   *
   * @public
   */
  Source?: VertexSource | undefined;
}

/**
 * @public
 */
export interface QueryLineageResponse {
  /**
   * A list of vertices connected to the start entity(ies) in the lineage graph.
   *
   * @public
   */
  Vertices?: Vertex[] | undefined;

  /**
   * A list of edges that connect vertices in the response.
   *
   * @public
   */
  Edges?: Edge[] | undefined;

  /**
   * Limits the number of vertices in the response. Use the `NextToken` in a response to to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface RegisterDevicesRequest {
  /**
   * The name of the fleet.
   *
   * @public
   */
  DeviceFleetName: string | undefined;

  /**
   * A list of devices to register with SageMaker Edge Manager.
   *
   * @public
   */
  Devices: Device[] | undefined;

  /**
   * The tags associated with devices.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Configuration for remote debugging for the
 * [UpdateTrainingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateTrainingJob.html) API. To learn more about the
 * remote debugging functionality of SageMaker, see [Access a training container through Amazon Web Services Systems Manager (SSM) for
 * remote debugging](https://docs.aws.amazon.com/sagemaker/latest/dg/train-remote-debugging.html).
 *
 * @public
 */
export interface RemoteDebugConfigForUpdate {
  /**
   * If set to True, enables remote debugging.
   *
   * @public
   */
  EnableRemoteDebug?: boolean | undefined;
}

/**
 * @public
 */
export interface RemoveInferenceGatewayRequest {
  /**
   * The name, Amazon Resource Name (ARN), or ID of the global inference gateway.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster that runs the in-cluster inference gateway.
   *
   * @public
   */
  ClusterArn: string | undefined;

  /**
   * The Kubernetes namespace of the in-cluster inference gateway.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The name of the `InferenceGatewayConfig` resource that defines the in-cluster inference gateway.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface RemoveInferenceGatewayResponse {
  /**
   * The Amazon Resource Name (ARN) of the global inference gateway.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The ID of the global inference gateway.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The name of the global inference gateway.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The in-cluster inference gateway that you removed.
   *
   * @public
   */
  Gateway: GlobalInferenceGatewayMember | undefined;

  /**
   * The status of the in-cluster inference gateway in the global inference gateway. This value is
   * absent if the in-cluster inference gateway wasn't in the global inference gateway.
   * @public
   */
  Status?: GlobalInferenceGatewayMemberStatus | undefined;
}

/**
 * Contains input values for a task.
 *
 * @public
 */
export interface RenderableTask {
  /**
   * A JSON object that contains values for the variables defined in the template. It is made available to the template under the
   * substitution variable `task.input`. For example, if you define a variable `task.input.text` in your template, you can supply the
   * variable in the JSON object as `"text": "sample text"`.
   *
   * @public
   */
  Input: string | undefined;
}

/**
 * A description of an error that occurred while rendering the template.
 *
 * @public
 */
export interface RenderingError {
  /**
   * A unique identifier for a specific class of errors.
   *
   * @public
   */
  Code: string | undefined;

  /**
   * A human-readable message describing the error.
   *
   * @public
   */
  Message: string | undefined;
}

/**
 * @public
 */
export interface RenderUiTemplateRequest {
  /**
   * A `Template` object containing the worker UI template to render.
   *
   * @public
   */
  UiTemplate?: UiTemplate | undefined;

  /**
   * A `RenderableTask` object containing a representative task to render.
   *
   * @public
   */
  Task: RenderableTask | undefined;

  /**
   * The Amazon Resource Name (ARN) that has access to the S3 objects that are used by the template.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The `HumanTaskUiArn` of the worker UI that you want to render. Do not provide a `HumanTaskUiArn` if you use the `UiTemplate` parameter.
   *
   * See a list of available Human Ui Amazon Resource Names (ARNs) in
   * [UiConfig](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UiConfig.html).
   *
   * @public
   */
  HumanTaskUiArn?: string | undefined;
}

/**
 * @public
 */
export interface RenderUiTemplateResponse {
  /**
   * A Liquid template that renders the HTML for the worker UI.
   *
   * @public
   */
  RenderedContent: string | undefined;

  /**
   * A list of one or more `RenderingError` objects if any were encountered while rendering the template. If there were no errors, the list
   * is empty.
   *
   * @public
   */
  Errors: RenderingError[] | undefined;
}

/**
 * Details about a reserved capacity offering for a training plan offering.
 *
 * For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see
 * `CreateTrainingPlan`.
 *
 * @public
 */
export interface ReservedCapacityOffering {
  /**
   * The type of reserved capacity offering.
   *
   * @public
   */
  ReservedCapacityType?: ReservedCapacityType | undefined;

  /**
   * The type of UltraServer included in this reserved capacity offering, such as ml.u-p6e-gb200x72.
   *
   * @public
   */
  UltraServerType?: string | undefined;

  /**
   * The number of UltraServers included in this reserved capacity offering.
   *
   * @public
   */
  UltraServerCount?: number | undefined;

  /**
   * The instance type for the reserved capacity offering.
   *
   * @public
   */
  InstanceType: ReservedCapacityInstanceType | undefined;

  /**
   * The number of instances in the reserved capacity offering.
   *
   * @public
   */
  InstanceCount: number | undefined;

  /**
   * The availability zone for the reserved capacity offering.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The ID of the Availability Zone for the reserved capacity offering, for example `usw2-az1`.
   *
   * @public
   */
  AvailabilityZoneId?: string | undefined;

  /**
   * The number of whole hours in the total duration for this reserved capacity offering.
   *
   * @public
   */
  DurationHours?: number | undefined;

  /**
   * The additional minutes beyond whole hours in the total duration for this reserved capacity offering.
   *
   * @public
   */
  DurationMinutes?: number | undefined;

  /**
   * The start time of the reserved capacity offering.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The end time of the reserved capacity offering.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The start time of the extension for the reserved capacity offering.
   *
   * @public
   */
  ExtensionStartTime?: Date | undefined;

  /**
   * The end time of the extension for the reserved capacity offering.
   *
   * @public
   */
  ExtensionEndTime?: Date | undefined;
}

/**
 * The `ResourceConfig` to update `KeepAlivePeriodInSeconds`. Other fields in the `ResourceConfig` cannot be updated.
 *
 * @public
 */
export interface ResourceConfigForUpdate {
  /**
   * The `KeepAlivePeriodInSeconds` value specified in the `ResourceConfig` to update.
   *
   * @public
   */
  KeepAlivePeriodInSeconds: number | undefined;
}

/**
 * @public
 */
export interface RetryPipelineExecutionRequest {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no
   * more than once.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;

  /**
   * This configuration, if specified, overrides the parallelism configuration of the parent pipeline.
   *
   * @public
   */
  ParallelismConfiguration?: ParallelismConfiguration | undefined;
}

/**
 * @public
 */
export interface RetryPipelineExecutionResponse {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;
}

/**
 * The list of key-value pairs used to filter your search results. If a search result contains a key from your list, it is included in the
 * final search response if the value associated with the key in the result matches the value you specified. If the value doesn't match,
 * the result is excluded from the search response. Any resources that don't have a key from the list that you've provided will also be
 * included in the search response.
 *
 * @public
 */
export interface VisibilityConditions {
  /**
   * The key that specifies the tag that you're using to filter the search results. It must be in the following format: `Tags.<key>`.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The value for the tag that you're using to filter the search results.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Contains information about a training job.
 *
 * @public
 */
export interface TrainingJob {
  /**
   * The name of the training job.
   *
   * @public
   */
  TrainingJobName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the training job.
   *
   * @public
   */
  TrainingJobArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the associated hyperparameter tuning job if the training job was launched by a hyperparameter tuning
   * job.
   *
   * @public
   */
  TuningJobArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the labeling job.
   *
   * @public
   */
  LabelingJobArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the job.
   *
   * @public
   */
  AutoMLJobArn?: string | undefined;

  /**
   * Information about the Amazon S3 location that is configured for storing model artifacts.
   *
   * @public
   */
  ModelArtifacts?: ModelArtifacts | undefined;

  /**
   * The status of the training job.
   *
   * Training job statuses are:
   *
   * - `InProgress` - The training is in progress.
   * - `Completed` - The training job has completed.
   * - `Failed` - The training job has failed. To see the reason for the failure, see the `FailureReason` field in the response to a
   *   `DescribeTrainingJobResponse` call.
   * - `Stopping` - The training job is stopping.
   * - `Stopped` - The training job has stopped.
   *
   * For more detailed information, see `SecondaryStatus`.
   *
   * @public
   */
  TrainingJobStatus?: TrainingJobStatus | undefined;

  /**
   * Provides detailed information about the state of the training job. For detailed information about the secondary status of the training
   * job, see `StatusMessage` under
   * [SecondaryStatusTransition](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_SecondaryStatusTransition.html).
   *
   * SageMaker provides primary statuses and secondary statuses that apply to each of them:
   *
   * - **InProgress**
   *
   *   - `Starting` - Starting the training job.
   *   - `Downloading` - An optional stage for algorithms that support `File` training input mode. It indicates that data is being
   *     downloaded to the ML storage volumes.
   *   - `Training` - Training is in progress.
   *   - `Uploading` - Training is complete and the model artifacts are being uploaded to the S3 location.
   *
   * - **Completed**
   *
   *   - `Completed` - The training job has completed.
   *
   * - **Failed**
   *
   *   - `Failed` - The training job has failed. The reason for the failure is returned in the `FailureReason` field of
   *     `DescribeTrainingJobResponse`.
   *
   * - **Stopped**
   *
   *   - `MaxRuntimeExceeded` - The job stopped because it exceeded the maximum allowed runtime.
   *   - `Stopped` - The training job has stopped.
   *
   * - **Stopping**
   *
   *   - `Stopping` - Stopping the training job.
   *
   * > **Important:** Valid values for `SecondaryStatus` are subject to change.
   *
   * We no longer support the following secondary statuses:
   *
   * - `LaunchingMLInstances`
   * - `PreparingTrainingStack`
   * - `DownloadingTrainingImage`
   *
   * @public
   */
  SecondaryStatus?: SecondaryStatus | undefined;

  /**
   * If the training job failed, the reason it failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * Algorithm-specific parameters.
   *
   * @public
   */
  HyperParameters?: Record<string, string> | undefined;

  /**
   * Information about the algorithm used for training, and algorithm metadata.
   *
   * @public
   */
  AlgorithmSpecification?: AlgorithmSpecification | undefined;

  /**
   * The Amazon Web Services Identity and Access Management (IAM) role configured for the training job.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * An array of `Channel` objects that describes each data input channel.
   *
   * Your input must be in the same Amazon Web Services region as your training job.
   *
   * @public
   */
  InputDataConfig?: Channel[] | undefined;

  /**
   * The S3 path where model artifacts that you configured when creating the job are stored. SageMaker creates subfolders for model
   * artifacts.
   *
   * @public
   */
  OutputDataConfig?: OutputDataConfig | undefined;

  /**
   * Resources, including ML compute instances and ML storage volumes, that are configured for model training.
   *
   * @public
   */
  ResourceConfig?: ResourceConfig | undefined;

  /**
   * The status of the warm pool associated with the training job.
   *
   * @public
   */
  WarmPoolStatus?: WarmPoolStatus | undefined;

  /**
   * A [VpcConfig](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_VpcConfig.html) object that specifies the VPC that this
   * training job has access to. For more information, see [Protect Training Jobs by Using an Amazon Virtual Private
   * Cloud](https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html).
   *
   * @public
   */
  VpcConfig?: VpcConfig | undefined;

  /**
   * Specifies a limit to how long a model training job can run. It also specifies how long a managed Spot training job has to complete.
   * When the job reaches the time limit, SageMaker ends the training job. Use this API to cap model training costs.
   *
   * To stop a job, SageMaker sends the algorithm the `SIGTERM` signal, which delays job termination for 120 seconds. Algorithms can use
   * this 120-second window to save the model artifacts, so the results of training are not lost.
   *
   * @public
   */
  StoppingCondition?: StoppingCondition | undefined;

  /**
   * A timestamp that indicates when the training job was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Indicates the time when the training job starts on training instances. You are billed for the time interval between this time and the
   * value of `TrainingEndTime`. The start time in CloudWatch Logs might be later than this time. The difference is due to the time it takes
   * to download the training data and to the size of the training container.
   *
   * @public
   */
  TrainingStartTime?: Date | undefined;

  /**
   * Indicates the time when the training job ends on training instances. You are billed for the time interval between the value of
   * `TrainingStartTime` and this time. For successful jobs and stopped jobs, this is the time after model artifacts are uploaded. For
   * failed jobs, this is the time when SageMaker detects a job failure.
   *
   * @public
   */
  TrainingEndTime?: Date | undefined;

  /**
   * A timestamp that indicates when the status of the training job was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * A history of all of the secondary statuses that the training job has transitioned through.
   *
   * @public
   */
  SecondaryStatusTransitions?: SecondaryStatusTransition[] | undefined;

  /**
   * A list of final metric values that are set when the training job completes. Used only if the training job was configured to use
   * metrics.
   *
   * @public
   */
  FinalMetricDataList?: MetricData[] | undefined;

  /**
   * If the `TrainingJob` was created with network isolation, the value is set to `true`. If network isolation is enabled, nodes can't
   * communicate beyond the VPC they run in.
   *
   * @public
   */
  EnableNetworkIsolation?: boolean | undefined;

  /**
   * To encrypt all communications between ML compute instances in distributed training, choose `True`. Encryption provides greater security
   * for distributed training, but training might take longer. How long it takes depends on the amount of communication between compute
   * instances, especially if you use a deep learning algorithm in distributed training.
   *
   * @public
   */
  EnableInterContainerTrafficEncryption?: boolean | undefined;

  /**
   * When true, enables managed spot training using Amazon EC2 Spot instances to run training jobs instead of on-demand instances. For more
   * information, see [Managed Spot Training](https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html).
   *
   * @public
   */
  EnableManagedSpotTraining?: boolean | undefined;

  /**
   * Contains information about the output location for managed spot training checkpoint data.
   *
   * @public
   */
  CheckpointConfig?: CheckpointConfig | undefined;

  /**
   * The training time in seconds.
   *
   * @public
   */
  TrainingTimeInSeconds?: number | undefined;

  /**
   * The billable time in seconds.
   *
   * @public
   */
  BillableTimeInSeconds?: number | undefined;

  /**
   * Configuration information for the Amazon SageMaker Debugger hook parameters, metric and tensor collections, and storage paths. To learn
   * more about how to configure the `DebugHookConfig` parameter, see [Use the SageMaker and Debugger Configuration API Operations to
   * Create, Update, and Debug Your Training Job](https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html).
   *
   * @public
   */
  DebugHookConfig?: DebugHookConfig | undefined;

  /**
   * Associates a SageMaker job as a trial component with an experiment and trial. Specified when you call the following APIs:
   *
   * - [CreateProcessingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateProcessingJob.html)
   * - [CreateTrainingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html)
   * - [CreateTransformJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTransformJob.html)
   *
   * @public
   */
  ExperimentConfig?: ExperimentConfig | undefined;

  /**
   * Information about the debug rule configuration.
   *
   * @public
   */
  DebugRuleConfigurations?: DebugRuleConfiguration[] | undefined;

  /**
   * Configuration of storage locations for the Amazon SageMaker Debugger TensorBoard output data.
   *
   * @public
   */
  TensorBoardOutputConfig?: TensorBoardOutputConfig | undefined;

  /**
   * Information about the evaluation status of the rules for the training job.
   *
   * @public
   */
  DebugRuleEvaluationStatuses?: DebugRuleEvaluationStatus[] | undefined;

  /**
   * The output model package Amazon Resource Name (ARN) that contains model weights or checkpoint.
   *
   * @public
   */
  OutputModelPackageArn?: string | undefined;

  /**
   * The model package configuration.
   *
   * @public
   */
  ModelPackageConfig?: ModelPackageConfig | undefined;

  /**
   * Configuration information for Amazon SageMaker Debugger system monitoring, framework profiling, and storage paths.
   *
   * @public
   */
  ProfilerConfig?: ProfilerConfig | undefined;

  /**
   * The environment variables to set in the Docker container.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;

  /**
   * The number of times to retry the job when the job fails due to an `InternalServerError`.
   *
   * @public
   */
  RetryStrategy?: RetryStrategy | undefined;

  /**
   * An array of key-value pairs. You can use tags to categorize your Amazon Web Services resources in different ways, for example, by
   * purpose, owner, or environment. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * A short summary of a trial component.
 *
 * @public
 */
export interface TrialComponentSimpleSummary {
  /**
   * The name of the trial component.
   *
   * @public
   */
  TrialComponentName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the trial component.
   *
   * @public
   */
  TrialComponentArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) and job type of the source of a trial component.
   *
   * @public
   */
  TrialComponentSource?: TrialComponentSource | undefined;

  /**
   * When the component was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;
}

/**
 * The properties of a trial as returned by the [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API.
 *
 * @public
 */
export interface Trial {
  /**
   * The name of the trial.
   *
   * @public
   */
  TrialName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the trial.
   *
   * @public
   */
  TrialArn?: string | undefined;

  /**
   * The name of the trial as displayed. If `DisplayName` isn't specified, `TrialName` is displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The name of the experiment the trial is part of.
   *
   * @public
   */
  ExperimentName?: string | undefined;

  /**
   * The source of the trial.
   *
   * @public
   */
  Source?: TrialSource | undefined;

  /**
   * When the trial was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Who created the trial.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * Who last modified the trial.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * Metadata properties of the tracking entity, trial, or trial component.
   *
   * @public
   */
  MetadataProperties?: MetadataProperties | undefined;

  /**
   * The list of tags that are associated with the trial. You can use
   * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API to search on the tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A list of the components associated with the trial. For each component, a summary of the component's properties is included.
   *
   * @public
   */
  TrialComponentSummaries?: TrialComponentSimpleSummary[] | undefined;
}

/**
 * Detailed information about the source of a trial component. Either `ProcessingJob` or `TrainingJob` is returned.
 *
 * @public
 */
export interface TrialComponentSourceDetail {
  /**
   * The Amazon Resource Name (ARN) of the source.
   *
   * @public
   */
  SourceArn?: string | undefined;

  /**
   * Information about a training job that's the source of a trial component.
   *
   * @public
   */
  TrainingJob?: TrainingJob | undefined;

  /**
   * Information about a processing job that's the source of a trial component.
   *
   * @public
   */
  ProcessingJob?: ProcessingJob | undefined;

  /**
   * Information about a transform job that's the source of a trial component.
   *
   * @public
   */
  TransformJob?: TransformJob | undefined;
}

/**
 * The properties of a trial component as returned by the
 * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API.
 *
 * @public
 */
export interface TrialComponent {
  /**
   * The name of the trial component.
   *
   * @public
   */
  TrialComponentName?: string | undefined;

  /**
   * The name of the component as displayed. If `DisplayName` isn't specified, `TrialComponentName` is displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the trial component.
   *
   * @public
   */
  TrialComponentArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) and job type of the source of the component.
   *
   * @public
   */
  Source?: TrialComponentSource | undefined;

  /**
   * The status of the trial component.
   *
   * @public
   */
  Status?: TrialComponentStatus | undefined;

  /**
   * When the component started.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * When the component ended.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * When the component was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Who created the trial component.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * When the component was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created or modified a SageMaker resource.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * The hyperparameters of the component.
   *
   * @public
   */
  Parameters?: Record<string, TrialComponentParameterValue> | undefined;

  /**
   * The input artifacts of the component.
   *
   * @public
   */
  InputArtifacts?: Record<string, TrialComponentArtifact> | undefined;

  /**
   * The output artifacts of the component.
   *
   * @public
   */
  OutputArtifacts?: Record<string, TrialComponentArtifact> | undefined;

  /**
   * The metrics for the component.
   *
   * @public
   */
  Metrics?: TrialComponentMetricSummary[] | undefined;

  /**
   * Metadata properties of the tracking entity, trial, or trial component.
   *
   * @public
   */
  MetadataProperties?: MetadataProperties | undefined;

  /**
   * Details of the source of the component.
   *
   * @public
   */
  SourceDetail?: TrialComponentSourceDetail | undefined;

  /**
   * The Amazon Resource Name (ARN) of the lineage group resource.
   *
   * @public
   */
  LineageGroupArn?: string | undefined;

  /**
   * The list of tags that are associated with the component. You can use
   * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API to search on the tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * An array of the parents of the component. A parent is a trial the component is associated with and the experiment the trial is part of.
   * A component might not have any parents.
   *
   * @public
   */
  Parents?: Parent[] | undefined;

  /**
   * The name of the experiment run.
   *
   * @public
   */
  RunName?: string | undefined;
}

/**
 * A single resource returned as part of the [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API
 * response.
 *
 * @public
 */
export interface SearchRecord {
  /**
   * The properties of a training job.
   *
   * @public
   */
  TrainingJob?: TrainingJob | undefined;

  /**
   * The properties of an experiment.
   *
   * @public
   */
  Experiment?: Experiment | undefined;

  /**
   * The properties of a trial.
   *
   * @public
   */
  Trial?: Trial | undefined;

  /**
   * The properties of a trial component.
   *
   * @public
   */
  TrialComponent?: TrialComponent | undefined;

  /**
   * A hosted endpoint for real-time inference.
   *
   * @public
   */
  Endpoint?: Endpoint | undefined;

  /**
   * A container for your trained model that can be deployed for SageMaker inference. This can include inference code, artifacts, and
   * metadata. The model package type can be one of the following.
   *
   * - Versioned model: A part of a model package group in Model Registry.
   * - Unversioned model: Not part of a model package group and used in Amazon Web Services Marketplace.
   *
   * For more information, see
   * [`CreateModelPackage`](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModelPackage.html).
   *
   * @public
   */
  ModelPackage?: ModelPackage | undefined;

  /**
   * A group of versioned models in the Model Registry.
   *
   * @public
   */
  ModelPackageGroup?: ModelPackageGroup | undefined;

  /**
   * A SageMaker Model Building Pipeline instance.
   *
   * @public
   */
  Pipeline?: Pipeline | undefined;

  /**
   * An execution of a pipeline.
   *
   * @public
   */
  PipelineExecution?: PipelineExecution | undefined;

  /**
   * The version of the pipeline.
   *
   * @public
   */
  PipelineVersion?: PipelineVersion | undefined;

  /**
   * Amazon SageMaker Feature Store stores features in a collection called Feature Group. A Feature Group can be visualized as a table which
   * has rows, with a unique identifier for each row where each column in the table is a feature. In principle, a Feature Group is composed
   * of features and values per features.
   *
   * @public
   */
  FeatureGroup?: FeatureGroup | undefined;

  /**
   * The feature metadata used to search through the features.
   *
   * @public
   */
  FeatureMetadata?: FeatureMetadata | undefined;

  /**
   * The properties of a project.
   *
   * @public
   */
  Project?: Project | undefined;

  /**
   * The properties of a hyperparameter tuning job.
   *
   * @public
   */
  HyperParameterTuningJob?: HyperParameterTuningJobSearchEntity | undefined;

  /**
   * An Amazon SageMaker Model Card that documents details about a machine learning model.
   *
   * @public
   */
  ModelCard?: ModelCard | undefined;

  /**
   * A model displayed in the Amazon SageMaker Model Dashboard.
   *
   * @public
   */
  Model?: ModelDashboardModel | undefined;

  /**
   * The properties of a job.
   *
   * @public
   */
  Job?: Job | undefined;

  /**
   * The properties of a hub content resource.
   *
   * @public
   */
  HubContent?: HubContent | undefined;
}

/**
 * Represents the total number of matching results and indicates how accurate that count is.
 *
 * The `Value` field provides the count, which may be exact or estimated. The `Relation` field indicates whether it's an exact figure or a
 * lower bound. This helps understand the full scope of search results, especially when dealing with large result sets.
 *
 * @public
 */
export interface TotalHits {
  /**
   * The total number of matching results. This value may be exact or an estimate, depending on the `Relation` field.
   *
   * @public
   */
  Value?: number | undefined;

  /**
   * Indicates the relationship between the returned `Value` and the actual total number of matching results. Possible values are:
   *
   * - `EqualTo`: The `Value` is the exact count of matching results.
   * - `GreaterThanOrEqualTo`: The `Value` is a lower bound of the actual count of matching results.
   *
   * @public
   */
  Relation?: Relation | undefined;
}

/**
 * @public
 */
export interface SearchResponse {
  /**
   * A list of `SearchRecord` objects.
   *
   * @public
   */
  Results?: SearchRecord[] | undefined;

  /**
   * If the result of the previous `Search` request was truncated, the response includes a NextToken. To retrieve the next set of results,
   * use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The total number of matching results.
   *
   * @public
   */
  TotalHits?: TotalHits | undefined;
}

/**
 * @public
 */
export interface SearchTrainingPlanOfferingsRequest {
  /**
   * The type of instance you want to search for in the available training plan offerings. This field allows you to filter the search
   * results based on the specific compute resources you require for your SageMaker training jobs or SageMaker HyperPod clusters. When
   * searching for training plan offerings, specifying the instance type helps you find Reserved Instances that match your computational
   * needs.
   *
   * @public
   */
  InstanceType?: ReservedCapacityInstanceType | undefined;

  /**
   * The number of instances you want to reserve in the training plan offerings. This allows you to specify the quantity of compute
   * resources needed for your SageMaker training jobs or SageMaker HyperPod clusters, helping you find reserved capacity offerings that
   * match your requirements.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The type of UltraServer to search for, such as ml.u-p6e-gb200x72.
   *
   * @public
   */
  UltraServerType?: string | undefined;

  /**
   * The number of UltraServers to search for.
   *
   * @public
   */
  UltraServerCount?: number | undefined;

  /**
   * A filter to search for training plan offerings with a start time after a specified date.
   *
   * @public
   */
  StartTimeAfter?: Date | undefined;

  /**
   * A filter to search for reserved capacity offerings with an end time before a specified date.
   *
   * @public
   */
  EndTimeBefore?: Date | undefined;

  /**
   * The desired duration in hours for the training plan offerings.
   *
   * @public
   */
  DurationHours?: number | undefined;

  /**
   * The target resources (e.g., SageMaker Training Jobs, SageMaker HyperPod, SageMaker Endpoints, Studio apps) to search for in the
   * offerings.
   *
   * You buy a training plan for one target resource. After you buy it, you can associate the plan with other target resources by using
   * [UpdateTrainingPlan](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateTrainingPlan.html).
   *
   * - SageMaker training jobs use the capacity to schedule and run training jobs.
   * - HyperPod clusters use the capacity to provide compute resources to a cluster's instance group.
   * - SageMaker endpoints use the capacity to provide compute resources for model deployment.
   * - Studio apps use the capacity to launch JupyterLab and Code Editor apps.
   *
   * SageMaker searches for offerings for the first target resource in the list. Each offering's `EligibleResources` lists the target
   * resources that you can associate with a plan bought from that offering.
   *
   * @public
   */
  TargetResources?: SageMakerResourceName[] | undefined;

  /**
   * The Amazon Resource Name (ARN); of an existing training plan to search for extension offerings. When specified, the API returns
   * extension offerings that can be used to extend the specified training plan.
   *
   * @public
   */
  TrainingPlanArn?: string | undefined;
}

/**
 * Details about an available extension offering for a training plan. Use the offering ID with the `ExtendTrainingPlan` API to extend a
 * training plan.
 *
 * @public
 */
export interface TrainingPlanExtensionOffering {
  /**
   * The unique identifier for this extension offering.
   *
   * @public
   */
  TrainingPlanExtensionOfferingId: string | undefined;

  /**
   * The Availability Zone for this extension offering.
   *
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * The start date of this extension offering.
   *
   * @public
   */
  StartDate?: Date | undefined;

  /**
   * The end date of this extension offering.
   *
   * @public
   */
  EndDate?: Date | undefined;

  /**
   * The duration of this extension offering in hours.
   *
   * @public
   */
  DurationHours?: number | undefined;

  /**
   * The upfront fee for this extension offering.
   *
   * @public
   */
  UpfrontFee?: string | undefined;

  /**
   * The currency code for the upfront fee (e.g., USD).
   *
   * @public
   */
  CurrencyCode?: string | undefined;
}

/**
 * Details about a training plan offering.
 *
 * For more information about how to reserve GPU capacity for your SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see
 * `CreateTrainingPlan`.
 *
 * @public
 */
export interface TrainingPlanOffering {
  /**
   * The unique identifier for this training plan offering.
   *
   * @public
   */
  TrainingPlanOfferingId: string | undefined;

  /**
   * The target resources (e.g., SageMaker Training Jobs, SageMaker HyperPod, SageMaker Endpoints, Studio apps) for this training plan
   * offering.
   *
   * You buy a training plan for one target resource. After you buy it, you can associate the plan with other target resources by using
   * [UpdateTrainingPlan](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateTrainingPlan.html).
   *
   * - SageMaker training jobs use the capacity to schedule and run training jobs.
   * - HyperPod clusters use the capacity to provide compute resources to a cluster's instance group.
   * - SageMaker endpoints use the capacity to provide compute resources for model deployment.
   * - Studio apps use the capacity to launch JupyterLab and Code Editor apps.
   *
   * @public
   */
  TargetResources: SageMakerResourceName[] | undefined;

  /**
   * The target resources that a training plan bought from this offering can be associated with by using
   * [UpdateTrainingPlan](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateTrainingPlan.html), in addition to the
   * offering's target resource.
   *
   * @public
   */
  EligibleResources?: SageMakerResourceName[] | undefined;

  /**
   * The requested start time that the user specified when searching for the training plan offering.
   *
   * @public
   */
  RequestedStartTimeAfter?: Date | undefined;

  /**
   * The requested end time that the user specified when searching for the training plan offering.
   *
   * @public
   */
  RequestedEndTimeBefore?: Date | undefined;

  /**
   * The number of whole hours in the total duration for this training plan offering.
   *
   * @public
   */
  DurationHours?: number | undefined;

  /**
   * The additional minutes beyond whole hours in the total duration for this training plan offering.
   *
   * @public
   */
  DurationMinutes?: number | undefined;

  /**
   * The upfront fee for this training plan offering.
   *
   * @public
   */
  UpfrontFee?: string | undefined;

  /**
   * The currency code for the upfront fee (e.g., USD).
   *
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * A list of reserved capacity offerings associated with this training plan offering.
   *
   * @public
   */
  ReservedCapacityOfferings?: ReservedCapacityOffering[] | undefined;
}

/**
 * @public
 */
export interface SearchTrainingPlanOfferingsResponse {
  /**
   * A list of training plan offerings that match the search criteria.
   *
   * @public
   */
  TrainingPlanOfferings: TrainingPlanOffering[] | undefined;

  /**
   * A list of extension offerings available for the specified training plan. These offerings can be used with the `ExtendTrainingPlan` API
   * to extend an existing training plan.
   *
   * @public
   */
  TrainingPlanExtensionOfferings?: TrainingPlanExtensionOffering[] | undefined;
}

/**
 * @public
 */
export interface SendPipelineExecutionStepFailureRequest {
  /**
   * The pipeline generated token from the Amazon SQS queue.
   *
   * @public
   */
  CallbackToken: string | undefined;

  /**
   * A message describing why the step failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no
   * more than one time.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface SendPipelineExecutionStepFailureResponse {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;
}

/**
 * @public
 */
export interface SendPipelineExecutionStepSuccessRequest {
  /**
   * The pipeline generated token from the Amazon SQS queue.
   *
   * @public
   */
  CallbackToken: string | undefined;

  /**
   * A list of the output parameters of the callback step.
   *
   * @public
   */
  OutputParameters?: OutputParameter[] | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no
   * more than one time.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface SendPipelineExecutionStepSuccessResponse {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;
}

/**
 * @public
 */
export interface StartClusterHealthCheckRequest {
  /**
   * The string name or the Amazon Resource Name (ARN) of the SageMaker HyperPod cluster.
   *
   * @public
   */
  ClusterName: string | undefined;

  /**
   * A list of configurations containing instance group names, EC2 instance IDs, and deep health checks to perform.
   *
   * @public
   */
  DeepHealthCheckConfigurations: InstanceGroupHealthCheckConfiguration[] | undefined;
}

/**
 * @public
 */
export interface StartClusterHealthCheckResponse {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster on which the deep health checks were initiated.
   *
   * @public
   */
  ClusterArn: string | undefined;
}

/**
 * @public
 */
export interface StartEdgeDeploymentStageRequest {
  /**
   * The name of the edge deployment plan to start.
   *
   * @public
   */
  EdgeDeploymentPlanName: string | undefined;

  /**
   * The name of the stage to start.
   *
   * @public
   */
  StageName: string | undefined;
}

/**
 * @public
 */
export interface StartInferenceExperimentRequest {
  /**
   * The name of the inference experiment to start.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface StartInferenceExperimentResponse {
  /**
   * The ARN of the started inference experiment to start.
   *
   * @public
   */
  InferenceExperimentArn: string | undefined;
}

/**
 * @public
 */
export interface StartMlflowTrackingServerRequest {
  /**
   * The name of the tracking server to start.
   *
   * @public
   */
  TrackingServerName: string | undefined;
}

/**
 * @public
 */
export interface StartMlflowTrackingServerResponse {
  /**
   * The ARN of the started tracking server.
   *
   * @public
   */
  TrackingServerArn?: string | undefined;
}

/**
 * @public
 */
export interface StartMonitoringScheduleRequest {
  /**
   * The name of the schedule to start.
   *
   * @public
   */
  MonitoringScheduleName: string | undefined;
}

/**
 * @public
 */
export interface StartNotebookInstanceInput {
  /**
   * The name of the notebook instance to start.
   *
   * @public
   */
  NotebookInstanceName: string | undefined;
}

/**
 * @public
 */
export interface StartPipelineExecutionRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the pipeline.
   *
   * @public
   */
  PipelineName: string | undefined;

  /**
   * The display name of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionDisplayName?: string | undefined;

  /**
   * Contains a list of pipeline parameters. This list can be empty.
   *
   * @public
   */
  PipelineParameters?: Parameter[] | undefined;

  /**
   * The description of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionDescription?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no
   * more than once.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;

  /**
   * This configuration, if specified, overrides the parallelism configuration of the parent pipeline for this specific run.
   *
   * @public
   */
  ParallelismConfiguration?: ParallelismConfiguration | undefined;

  /**
   * The selective execution configuration applied to the pipeline run.
   *
   * @public
   */
  SelectiveExecutionConfig?: SelectiveExecutionConfig | undefined;

  /**
   * The ID of the pipeline version to start execution from. You can't specify this with `PipelineVersionAlias`.
   *
   * @public
   */
  PipelineVersionId?: number | undefined;

  /**
   * The MLflow experiment name of the pipeline execution.
   *
   * @public
   */
  MlflowExperimentName?: string | undefined;

  /**
   * The alias of the pipeline version to start the execution from. You can't specify this with `PipelineVersionId`. If no version of the
   * pipeline has this alias, the request fails with a `ResourceNotFound` error.
   *
   * @public
   */
  PipelineVersionAlias?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that the execution uses. You must specify this parameter when you start an execution of
   * a pipeline that Amazon Web Services manages. You can't specify it for a pipeline that you create, because its executions use the
   * pipeline's role.
   *
   * @public
   */
  RoleArn?: string | undefined;
}

/**
 * @public
 */
export interface StartPipelineExecutionResponse {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;
}

/**
 * @public
 */
export interface StartSessionRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to which the remote connection will be established. For example, this identifies the
   * specific ARN space application you want to connect to from your local IDE.
   *
   * @public
   */
  ResourceIdentifier: string | undefined;
}

/**
 * @public
 */
export interface StartSessionResponse {
  /**
   * A unique identifier for the established remote connection session.
   *
   * @public
   */
  SessionId?: string | undefined;

  /**
   * A WebSocket URL used to establish a SSH connection between the local IDE and remote SageMaker space.
   *
   * @public
   */
  StreamUrl?: string | undefined;

  /**
   * An encrypted token value containing session and caller information.
   *
   * @public
   */
  TokenValue?: string | undefined;
}

/**
 * @public
 */
export interface StopAIBenchmarkJobRequest {
  /**
   * The name of the AI benchmark job to stop.
   *
   * @public
   */
  AIBenchmarkJobName: string | undefined;
}

/**
 * @public
 */
export interface StopAIBenchmarkJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the stopped benchmark job.
   *
   * @public
   */
  AIBenchmarkJobArn: string | undefined;
}

/**
 * @public
 */
export interface StopAIRecommendationJobRequest {
  /**
   * The name of the AI recommendation job to stop.
   *
   * @public
   */
  AIRecommendationJobName: string | undefined;
}

/**
 * @public
 */
export interface StopAIRecommendationJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the stopped recommendation job.
   *
   * @public
   */
  AIRecommendationJobArn: string | undefined;
}

/**
 * @public
 */
export interface StopAutoMLJobRequest {
  /**
   * The name of the object you are requesting.
   *
   * @public
   */
  AutoMLJobName: string | undefined;
}

/**
 * @public
 */
export interface StopCompilationJobRequest {
  /**
   * The name of the model compilation job to stop.
   *
   * @public
   */
  CompilationJobName: string | undefined;
}

/**
 * @public
 */
export interface StopEdgeDeploymentStageRequest {
  /**
   * The name of the edge deployment plan to stop.
   *
   * @public
   */
  EdgeDeploymentPlanName: string | undefined;

  /**
   * The name of the stage to stop.
   *
   * @public
   */
  StageName: string | undefined;
}

/**
 * @public
 */
export interface StopEdgePackagingJobRequest {
  /**
   * The name of the edge packaging job.
   *
   * @public
   */
  EdgePackagingJobName: string | undefined;
}

/**
 * @public
 */
export interface StopHyperParameterTuningJobRequest {
  /**
   * The name of the tuning job to stop.
   *
   * @public
   */
  HyperParameterTuningJobName: string | undefined;
}

/**
 * @public
 */
export interface StopInferenceExperimentRequest {
  /**
   * The name of the inference experiment to stop.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * Array of key-value pairs, with names of variants mapped to actions. The possible actions are the following:
   *
   * - `Promote` - Promote the shadow variant to a production variant
   * - `Remove` - Delete the variant
   * - `Retain` - Keep the variant as it is
   *
   * @public
   */
  ModelVariantActions: Record<string, ModelVariantAction> | undefined;

  /**
   * An array of `ModelVariantConfig` objects. There is one for each variant that you want to deploy after the inference experiment stops.
   * Each `ModelVariantConfig` describes the infrastructure configuration for deploying the corresponding variant.
   *
   * @public
   */
  DesiredModelVariants?: ModelVariantConfig[] | undefined;

  /**
   * The desired state of the experiment after stopping. The possible states are the following:
   *
   * - `Completed`: The experiment completed successfully
   * - `Cancelled`: The experiment was canceled
   *
   * @public
   */
  DesiredState?: InferenceExperimentStopDesiredState | undefined;

  /**
   * The reason for stopping the experiment.
   *
   * @public
   */
  Reason?: string | undefined;
}

/**
 * @public
 */
export interface StopInferenceExperimentResponse {
  /**
   * The ARN of the stopped inference experiment.
   *
   * @public
   */
  InferenceExperimentArn: string | undefined;
}

/**
 * @public
 */
export interface StopInferenceRecommendationsJobRequest {
  /**
   * The name of the job you want to stop.
   *
   * @public
   */
  JobName: string | undefined;
}

/**
 * @public
 */
export interface StopJobRequest {
  /**
   * The name of the job to stop.
   *
   * @public
   */
  JobName: string | undefined;

  /**
   * The category of the job to stop.
   *
   * @public
   */
  JobCategory: JobCategory | undefined;
}

/**
 * @public
 */
export interface StopJobResponse {}

/**
 * @public
 */
export interface StopLabelingJobRequest {
  /**
   * The name of the labeling job to stop.
   *
   * @public
   */
  LabelingJobName: string | undefined;
}

/**
 * @public
 */
export interface StopMlflowTrackingServerRequest {
  /**
   * The name of the tracking server to stop.
   *
   * @public
   */
  TrackingServerName: string | undefined;
}

/**
 * @public
 */
export interface StopMlflowTrackingServerResponse {
  /**
   * The ARN of the stopped tracking server.
   *
   * @public
   */
  TrackingServerArn?: string | undefined;
}

/**
 * @public
 */
export interface StopMonitoringScheduleRequest {
  /**
   * The name of the schedule to stop.
   *
   * @public
   */
  MonitoringScheduleName: string | undefined;
}

/**
 * @public
 */
export interface StopNotebookInstanceInput {
  /**
   * The name of the notebook instance to terminate.
   *
   * @public
   */
  NotebookInstanceName: string | undefined;
}

/**
 * @public
 */
export interface StopOptimizationJobRequest {
  /**
   * The name that you assigned to the optimization job.
   *
   * @public
   */
  OptimizationJobName: string | undefined;
}

/**
 * @public
 */
export interface StopPipelineExecutionRequest {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no
   * more than once.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface StopPipelineExecutionResponse {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;
}

/**
 * @public
 */
export interface StopProcessingJobRequest {
  /**
   * The name of the processing job to stop.
   *
   * @public
   */
  ProcessingJobName: string | undefined;
}

/**
 * @public
 */
export interface StopTrainingJobRequest {
  /**
   * The name of the training job to stop.
   *
   * @public
   */
  TrainingJobName: string | undefined;
}

/**
 * @public
 */
export interface StopTrainingSessionRequest {
  /**
   * The name of the training session to stop.
   *
   * @public
   */
  TrainingSessionName: string | undefined;
}

/**
 * @public
 */
export interface StopTrainingSessionResponse {}

/**
 * @public
 */
export interface StopTransformJobRequest {
  /**
   * The name of the batch transform job to stop.
   *
   * @public
   */
  TransformJobName: string | undefined;
}

/**
 * @public
 */
export interface UpdateActionRequest {
  /**
   * The name of the action to update.
   *
   * @public
   */
  ActionName: string | undefined;

  /**
   * The new description for the action.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The new status for the action.
   *
   * @public
   */
  Status?: ActionStatus | undefined;

  /**
   * The new list of properties. Overwrites the current property list.
   *
   * @public
   */
  Properties?: Record<string, string> | undefined;

  /**
   * A list of properties to remove.
   *
   * @public
   */
  PropertiesToRemove?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateActionResponse {
  /**
   * The Amazon Resource Name (ARN) of the action.
   *
   * @public
   */
  ActionArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAppImageConfigRequest {
  /**
   * The name of the AppImageConfig to update.
   *
   * @public
   */
  AppImageConfigName: string | undefined;

  /**
   * The new KernelGateway app to run on the image.
   *
   * @public
   */
  KernelGatewayImageConfig?: KernelGatewayImageConfig | undefined;

  /**
   * The JupyterLab app running on the image.
   *
   * @public
   */
  JupyterLabAppImageConfig?: JupyterLabAppImageConfig | undefined;

  /**
   * The Code Editor app running on the image.
   *
   * @public
   */
  CodeEditorAppImageConfig?: CodeEditorAppImageConfig | undefined;
}

/**
 * @public
 */
export interface UpdateAppImageConfigResponse {
  /**
   * The ARN for the AppImageConfig.
   *
   * @public
   */
  AppImageConfigArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateArtifactRequest {
  /**
   * The Amazon Resource Name (ARN) of the artifact to update.
   *
   * @public
   */
  ArtifactArn: string | undefined;

  /**
   * The new name for the artifact.
   *
   * @public
   */
  ArtifactName?: string | undefined;

  /**
   * The new list of properties. Overwrites the current property list.
   *
   * @public
   */
  Properties?: Record<string, string> | undefined;

  /**
   * A list of properties to remove.
   *
   * @public
   */
  PropertiesToRemove?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateArtifactResponse {
  /**
   * The Amazon Resource Name (ARN) of the artifact.
   *
   * @public
   */
  ArtifactArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterRequest {
  /**
   * Specify the name of the SageMaker HyperPod cluster you want to update.
   *
   * @public
   */
  ClusterName: string | undefined;

  /**
   * Specify the instance groups to update.
   *
   * @public
   */
  InstanceGroups?: ClusterInstanceGroupSpecification[] | undefined;

  /**
   * The specialized instance groups for training models like Amazon Nova to be created in the SageMaker HyperPod cluster.
   *
   * @public
   */
  RestrictedInstanceGroups?: ClusterRestrictedInstanceGroupSpecification[] | undefined;

  /**
   * The configuration for the restricted instance groups (RIG) in the SageMaker HyperPod cluster.
   *
   * @public
   */
  RestrictedInstanceGroupsConfig?: ClusterRestrictedInstanceGroupsConfig | undefined;

  /**
   * Updates the configuration for managed tier checkpointing on the HyperPod cluster. For example, you can enable or disable the feature
   * and modify the percentage of cluster memory allocated for checkpoint storage.
   *
   * @public
   */
  TieredStorageConfig?: ClusterTieredStorageConfig | undefined;

  /**
   * The node recovery mode to be applied to the SageMaker HyperPod cluster.
   *
   * @public
   */
  NodeRecovery?: ClusterNodeRecovery | undefined;

  /**
   * Specify the names of the instance groups to delete. Use a single `,` as the separator between multiple names.
   *
   * @public
   */
  InstanceGroupsToDelete?: string[] | undefined;

  /**
   * Determines how instance provisioning is handled during cluster operations. In `Continuous` mode, the cluster provisions available
   * instances incrementally and retries until the target count is reached. The cluster becomes operational once cluster-level resources are
   * ready. Use `CurrentCount` and `TargetCount` in `DescribeCluster` to track provisioning progress.
   *
   * @public
   */
  NodeProvisioningMode?: ClusterNodeProvisioningMode | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that HyperPod assumes for cluster autoscaling operations. Cannot be updated while
   * autoscaling is enabled.
   *
   * @public
   */
  ClusterRole?: string | undefined;

  /**
   * Updates the autoscaling configuration for the cluster. Use to enable or disable automatic node scaling.
   *
   * @public
   */
  AutoScaling?: ClusterAutoScalingConfig | undefined;

  /**
   * The type of orchestrator used for the SageMaker HyperPod cluster.
   *
   * @public
   */
  Orchestrator?: ClusterOrchestrator | undefined;
}

/**
 * @public
 */
export interface UpdateClusterResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated SageMaker HyperPod cluster.
   *
   * @public
   */
  ClusterArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterExtensionRequest {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster on which the extension is installed.
   *
   * @public
   */
  ClusterArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the extension to update.
   *
   * @public
   */
  ExtensionArn: string | undefined;

  /**
   * The version to update the extension to, in `MAJOR.MINOR.PATCH` format. The version must be later than the extension's current version.
   * If you omit this parameter, the extension keeps its current version.
   *
   * @public
   */
  ExtensionVersion?: string | undefined;

  /**
   * The configuration changes to apply, as a JSON object serialized as a string. Settings that you include are changed, settings that you
   * omit are unchanged, and a setting with the value `null` returns to its default value. The resulting configuration must be valid for the
   * target extension version. If you omit `ConfigurationValues`, the configuration is unchanged.
   *
   * @public
   */
  ConfigurationValues?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide so that the request is idempotent. If you send the same update more than once,
   * SageMaker HyperPod applies it once and doesn't return an error.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterExtensionResponse {
  /**
   * The Amazon Resource Name (ARN) of the extension that is being updated. To track the update, call `DescribeClusterExtension`.
   *
   * @public
   */
  ExtensionArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterSchedulerConfigRequest {
  /**
   * ID of the cluster policy.
   *
   * @public
   */
  ClusterSchedulerConfigId: string | undefined;

  /**
   * Target version.
   *
   * @public
   */
  TargetVersion: number | undefined;

  /**
   * Cluster policy configuration.
   *
   * @public
   */
  SchedulerConfig?: SchedulerConfig | undefined;

  /**
   * Description of the cluster policy.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterSchedulerConfigResponse {
  /**
   * ARN of the cluster policy.
   *
   * @public
   */
  ClusterSchedulerConfigArn: string | undefined;

  /**
   * Version of the cluster policy.
   *
   * @public
   */
  ClusterSchedulerConfigVersion: number | undefined;
}

/**
 * The configuration that describes specifications of the instance groups to update.
 *
 * @public
 */
export interface UpdateClusterSoftwareInstanceGroupSpecification {
  /**
   * The name of the instance group to update.
   *
   * @public
   */
  InstanceGroupName: string | undefined;

  /**
   * The version of the HyperPod-managed AMI to update to for the instance group. Uses semantic versioning in the format
   * `MAJOR.MINOR.PATCH`.
   *
   * @public
   */
  ImageReleaseVersion?: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterSoftwareRequest {
  /**
   * Specify the name or the Amazon Resource Name (ARN) of the SageMaker HyperPod cluster you want to update for security patching.
   *
   * @public
   */
  ClusterName: string | undefined;

  /**
   * The array of instance groups for which to update AMI versions.
   *
   * @public
   */
  InstanceGroups?: UpdateClusterSoftwareInstanceGroupSpecification[] | undefined;

  /**
   * The configuration to use when updating the AMI versions.
   *
   * @public
   */
  DeploymentConfig?: DeploymentConfiguration | undefined;

  /**
   * When configuring your HyperPod cluster, you can specify an image ID using one of the following options:
   *
   * - `HyperPodPublicAmiId`: Use a HyperPod public AMI
   * - `CustomAmiId`: Use your custom AMI
   * - `default`: Use the default latest system image
   *
   * If you choose to use a custom AMI (`CustomAmiId`), ensure it meets the following requirements:
   *
   * - Encryption: The custom AMI must be unencrypted.
   * - Ownership: The custom AMI must be owned by the same Amazon Web Services account that is creating the HyperPod cluster.
   * - Volume support: Only the primary AMI snapshot volume is supported; additional AMI volumes are not supported.
   *
   * When updating the instance group's AMI through the `UpdateClusterSoftware` operation, if an instance group uses a custom AMI, you must
   * provide an `ImageId` or use the default as input. Note that if you don't specify an instance group in your `UpdateClusterSoftware`
   * request, then all of the instance groups are patched with the specified image.
   *
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateClusterSoftwareResponse {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster being updated for security patching.
   *
   * @public
   */
  ClusterArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateCodeRepositoryInput {
  /**
   * The name of the Git repository to update.
   *
   * @public
   */
  CodeRepositoryName: string | undefined;

  /**
   * The configuration of the git repository, including the URL and the Amazon Resource Name (ARN) of the Amazon Web Services Secrets
   * Manager secret that contains the credentials used to access the repository. The secret must have a staging label of `AWSCURRENT` and
   * must be in the following format:
   *
   * `\{"username": UserName, "password": Password\}`
   *
   * @public
   */
  GitConfig?: GitConfigForUpdate | undefined;
}

/**
 * @public
 */
export interface UpdateCodeRepositoryOutput {
  /**
   * The ARN of the Git repository.
   *
   * @public
   */
  CodeRepositoryArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateComputeQuotaRequest {
  /**
   * ID of the compute allocation definition.
   *
   * @public
   */
  ComputeQuotaId: string | undefined;

  /**
   * Target version.
   *
   * @public
   */
  TargetVersion: number | undefined;

  /**
   * Configuration of the compute allocation definition. This includes the resource sharing option, and the setting to preempt low priority
   * tasks.
   *
   * @public
   */
  ComputeQuotaConfig?: ComputeQuotaConfig | undefined;

  /**
   * The target entity to allocate compute resources to.
   *
   * @public
   */
  ComputeQuotaTarget?: ComputeQuotaTarget | undefined;

  /**
   * The state of the compute allocation being described. Use to enable or disable compute allocation.
   *
   * Default is `Enabled`.
   *
   * @public
   */
  ActivationState?: ActivationState | undefined;

  /**
   * Description of the compute allocation definition.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateComputeQuotaResponse {
  /**
   * ARN of the compute allocation definition.
   *
   * @public
   */
  ComputeQuotaArn: string | undefined;

  /**
   * Version of the compute allocation definition.
   *
   * @public
   */
  ComputeQuotaVersion: number | undefined;
}

/**
 * @public
 */
export interface UpdateContextRequest {
  /**
   * The name of the context to update.
   *
   * @public
   */
  ContextName: string | undefined;

  /**
   * The new description for the context.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The new list of properties. Overwrites the current property list.
   *
   * @public
   */
  Properties?: Record<string, string> | undefined;

  /**
   * A list of properties to remove.
   *
   * @public
   */
  PropertiesToRemove?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateContextResponse {
  /**
   * The Amazon Resource Name (ARN) of the context.
   *
   * @public
   */
  ContextArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDeviceFleetRequest {
  /**
   * The name of the fleet.
   *
   * @public
   */
  DeviceFleetName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the device.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Description of the fleet.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Output configuration for storing sample data collected by the fleet.
   *
   * @public
   */
  OutputConfig: EdgeOutputConfig | undefined;

  /**
   * Whether to create an Amazon Web Services IoT Role Alias during device fleet creation. The name of the role alias generated will match
   * this pattern: "SageMakerEdge-\{DeviceFleetName\}".
   *
   * For example, if your device fleet is called "demo-fleet", the name of the role alias will be "SageMakerEdge-demo-fleet".
   *
   * @public
   */
  EnableIotRoleAlias?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateDevicesRequest {
  /**
   * The name of the fleet the devices belong to.
   *
   * @public
   */
  DeviceFleetName: string | undefined;

  /**
   * List of devices to register with Edge Manager agent.
   *
   * @public
   */
  Devices: Device[] | undefined;
}

/**
 * @public
 */
export interface UpdateDomainRequest {
  /**
   * The ID of the domain to be updated.
   *
   * @public
   */
  DomainId: string | undefined;

  /**
   * A collection of settings.
   *
   * @public
   */
  DefaultUserSettings?: UserSettings | undefined;

  /**
   * A collection of `DomainSettings` configuration values to update.
   *
   * @public
   */
  DomainSettingsForUpdate?: DomainSettingsForUpdate | undefined;

  /**
   * The entity that creates and manages the required security groups for inter-app communication in `VPCOnly` mode. Required when
   * `CreateDomain.AppNetworkAccessType` is `VPCOnly` and `DomainSettings.RStudioServerProDomainSettings.DomainExecutionRoleArn` is
   * provided. If setting up the domain for use with RStudio, this value must be set to `Service`.
   *
   * @public
   */
  AppSecurityGroupManagement?: AppSecurityGroupManagement | undefined;

  /**
   * The default settings for shared spaces that users create in the domain.
   *
   * @public
   */
  DefaultSpaceSettings?: DefaultSpaceSettings | undefined;

  /**
   * The VPC subnets that Studio uses for communication.
   *
   * If removing subnets, ensure there are no apps in the `InService`, `Pending`, or `Deleting` state.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * Specifies the VPC used for non-EFS traffic.
   *
   * - `PublicInternetOnly` - Non-EFS traffic is through a VPC managed by Amazon SageMaker AI, which allows direct internet access.
   * - `VpcOnly` - All Studio traffic is through the specified VPC and subnets.
   *
   * This configuration can only be modified if there are no apps in the `InService`, `Pending`, or `Deleting` state. The configuration
   * cannot be updated if `DomainSettings.RStudioServerProDomainSettings.DomainExecutionRoleArn` is already set or
   * `DomainSettings.RStudioServerProDomainSettings.DomainExecutionRoleArn` is provided as part of the same request.
   *
   * @public
   */
  AppNetworkAccessType?: AppNetworkAccessType | undefined;

  /**
   * Indicates whether custom tag propagation is supported for the domain. Defaults to `DISABLED`.
   *
   * @public
   */
  TagPropagation?: TagPropagation | undefined;

  /**
   * Indicates whether to create a home EFS file system for the domain. You can change from `Disabled` to `Enabled` to provision EFS on
   * demand, but you cannot change from `Enabled` to `Disabled`.
   *
   * @public
   */
  HomeEfsFileSystemCreation?: HomeEfsFileSystemCreation | undefined;

  /**
   * The identifier for the VPC used by the domain for network communication. Use this field only when adding VPC configuration to a
   * SageMaker AI domain used in Amazon SageMaker Unified Studio that was created without VPC settings. SageMaker AI doesn't automatically
   * apply VPC updates to existing applications. Stop and restart your applications to apply the changes.
   *
   * @public
   */
  VpcId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDomainResponse {
  /**
   * The Amazon Resource Name (ARN) of the domain.
   *
   * @public
   */
  DomainArn?: string | undefined;
}

/**
 * Specifies a production variant property type for an Endpoint.
 *
 * If you are updating an endpoint with the `RetainAllVariantProperties` option of
 * [UpdateEndpointInput](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpoint.html) set to `true`, the
 * `VariantProperty` objects listed in the `ExcludeRetainedVariantProperties` parameter of
 * [UpdateEndpointInput](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpoint.html) override the existing variant
 * properties of the endpoint.
 *
 * @public
 */
export interface VariantProperty {
  /**
   * The type of variant property. The supported values are:
   *
   * - `DesiredInstanceCount`: Overrides the existing variant instance counts using the `InitialInstanceCount` values in the
   *   `ProductionVariants` of
   *   [CreateEndpointConfig](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpointConfig.html).
   * - `DesiredWeight`: Overrides the existing variant weights using the `InitialVariantWeight` values in the `ProductionVariants` of
   *   [CreateEndpointConfig](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpointConfig.html).
   * - `DataCaptureConfig`: (Not currently supported.)
   *
   * @public
   */
  VariantPropertyType: VariantPropertyType | undefined;
}

/**
 * @public
 */
export interface UpdateEndpointInput {
  /**
   * The name of the endpoint whose configuration you want to update.
   *
   * @public
   */
  EndpointName: string | undefined;

  /**
   * The name of the new endpoint configuration.
   *
   * @public
   */
  EndpointConfigName: string | undefined;

  /**
   * When updating endpoint resources, enables or disables the retention of [variant
   * properties](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_VariantProperty.html), such as the instance count or the
   * variant weight. To retain the variant properties of an endpoint when updating it, set `RetainAllVariantProperties` to `true`. To use
   * the variant properties specified in a new `EndpointConfig` call when updating an endpoint, set `RetainAllVariantProperties` to `false`.
   * The default is `false`.
   *
   * @public
   */
  RetainAllVariantProperties?: boolean | undefined;

  /**
   * When you are updating endpoint resources with `RetainAllVariantProperties`, whose value is set to `true`,
   * `ExcludeRetainedVariantProperties` specifies the list of type
   * [VariantProperty](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_VariantProperty.html) to override with the values
   * provided by `EndpointConfig`. If you don't specify a value for `ExcludeRetainedVariantProperties`, no variant properties are
   * overridden.
   *
   * @public
   */
  ExcludeRetainedVariantProperties?: VariantProperty[] | undefined;

  /**
   * The deployment configuration for an endpoint, which contains the desired deployment strategy and rollback configurations.
   *
   * @public
   */
  DeploymentConfig?: DeploymentConfig | undefined;

  /**
   * Specifies whether to reuse the last deployment configuration. The default value is false (the configuration is not reused).
   *
   * @public
   */
  RetainDeploymentConfig?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateEndpointOutput {
  /**
   * The Amazon Resource Name (ARN) of the endpoint.
   *
   * @public
   */
  EndpointArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateEndpointWeightsAndCapacitiesInput {
  /**
   * The name of an existing SageMaker endpoint.
   *
   * @public
   */
  EndpointName: string | undefined;

  /**
   * An object that provides new capacity and weight values for a variant.
   *
   * @public
   */
  DesiredWeightsAndCapacities: DesiredWeightAndCapacity[] | undefined;
}

/**
 * @public
 */
export interface UpdateEndpointWeightsAndCapacitiesOutput {
  /**
   * The Amazon Resource Name (ARN) of the updated endpoint.
   *
   * @public
   */
  EndpointArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateExperimentRequest {
  /**
   * The name of the experiment to update.
   *
   * @public
   */
  ExperimentName: string | undefined;

  /**
   * The name of the experiment as displayed. The name doesn't need to be unique. If `DisplayName` isn't specified, `ExperimentName` is
   * displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The description of the experiment.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateExperimentResponse {
  /**
   * The Amazon Resource Name (ARN) of the experiment.
   *
   * @public
   */
  ExperimentArn?: string | undefined;
}

/**
 * The new throughput configuration for the feature group. You can switch between on-demand and provisioned modes or update the read /
 * write capacity of provisioned feature groups. You can switch a feature group to on-demand only once in a 24 hour period.
 *
 * @public
 */
export interface ThroughputConfigUpdate {
  /**
   * Target throughput mode of the feature group. Throughput update is an asynchronous operation, and the outcome should be monitored by
   * polling `LastUpdateStatus` field in `DescribeFeatureGroup` response. You cannot update a feature group's throughput while another
   * update is in progress.
   *
   * @public
   */
  ThroughputMode?: ThroughputMode | undefined;

  /**
   * For provisioned feature groups with online store enabled, this indicates the read throughput you are billed for and can consume without
   * throttling.
   *
   * @public
   */
  ProvisionedReadCapacityUnits?: number | undefined;

  /**
   * For provisioned feature groups, this indicates the write throughput you are billed for and can consume without throttling.
   *
   * @public
   */
  ProvisionedWriteCapacityUnits?: number | undefined;
}

/**
 * @public
 */
export interface UpdateFeatureGroupRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the feature group that you're updating.
   *
   * @public
   */
  FeatureGroupName: string | undefined;

  /**
   * Updates the feature group. Updating a feature group is an asynchronous operation. When you get an HTTP 200 response, you've made a
   * valid request. It takes some time after you've made a valid request for Feature Store to update the feature group.
   *
   * @public
   */
  FeatureAdditions?: FeatureDefinition[] | undefined;

  /**
   * Updates the feature group online store configuration.
   *
   * @public
   */
  OnlineStoreConfig?: OnlineStoreConfigUpdate | undefined;

  /**
   * The new throughput configuration for the feature group. You can switch between on-demand and provisioned modes or update the read /
   * write capacity of provisioned feature groups. You can switch a feature group to on-demand only once in a 24 hour period.
   *
   * @public
   */
  ThroughputConfig?: ThroughputConfigUpdate | undefined;
}

/**
 * @public
 */
export interface UpdateFeatureGroupResponse {
  /**
   * The Amazon Resource Number (ARN) of the feature group that you're updating.
   *
   * @public
   */
  FeatureGroupArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateFeatureMetadataRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the feature group containing the feature that you're updating.
   *
   * @public
   */
  FeatureGroupName: string | undefined;

  /**
   * The name of the feature that you're updating.
   *
   * @public
   */
  FeatureName: string | undefined;

  /**
   * A description that you can write to better describe the feature.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * A list of key-value pairs that you can add to better describe the feature.
   *
   * @public
   */
  ParameterAdditions?: FeatureParameter[] | undefined;

  /**
   * A list of parameter keys that you can specify to remove parameters that describe your feature.
   *
   * @public
   */
  ParameterRemovals?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateGlobalInferenceGatewayRequest {
  /**
   * The name, Amazon Resource Name (ARN), or ID of the global inference gateway to update.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * The new routing configuration of the global inference gateway.
   *
   * @public
   */
  Routing: GlobalInferenceGatewayRouting | undefined;
}

/**
 * @public
 */
export interface UpdateGlobalInferenceGatewayResponse {
  /**
   * The Amazon Resource Name (ARN) of the global inference gateway.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The ID of the global inference gateway.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The name of the global inference gateway.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The status of the global inference gateway.
   *
   * @public
   */
  Status: GlobalInferenceGatewayStatus | undefined;

  /**
   * The routing configuration that you specified in the request.
   *
   * @public
   */
  Routing?: GlobalInferenceGatewayRouting | undefined;
}

/**
 * @public
 */
export interface UpdateHubRequest {
  /**
   * The name of the hub to update.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * A description of the updated hub.
   *
   * @public
   */
  HubDescription?: string | undefined;

  /**
   * The display name of the hub.
   *
   * @public
   */
  HubDisplayName?: string | undefined;

  /**
   * The searchable keywords for the hub.
   *
   * @public
   */
  HubSearchKeywords?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateHubResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated hub.
   *
   * @public
   */
  HubArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateHubContentRequest {
  /**
   * The name of the SageMaker hub that contains the hub content you want to update. You can optionally use the hub ARN instead.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The name of the hub content resource that you want to update.
   *
   * @public
   */
  HubContentName: string | undefined;

  /**
   * The content type of the resource that you want to update. Only specify a `Model` or `Notebook` resource for this API. To update a
   * `ModelReference`, use the `UpdateHubContentReference` API instead.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The hub content version that you want to update. For example, if you have two versions of a resource in your hub, you can update the
   * second version.
   *
   * @public
   */
  HubContentVersion: string | undefined;

  /**
   * The display name of the hub content.
   *
   * @public
   */
  HubContentDisplayName?: string | undefined;

  /**
   * The description of the hub content.
   *
   * @public
   */
  HubContentDescription?: string | undefined;

  /**
   * A string that provides a description of the hub content. This string can include links, tables, and standard markdown formatting.
   *
   * @public
   */
  HubContentMarkdown?: string | undefined;

  /**
   * The searchable keywords of the hub content.
   *
   * @public
   */
  HubContentSearchKeywords?: string[] | undefined;

  /**
   * Indicates the current status of the hub content resource.
   *
   * @public
   */
  SupportStatus?: HubContentSupportStatus | undefined;
}

/**
 * @public
 */
export interface UpdateHubContentResponse {
  /**
   * The ARN of the private model hub that contains the updated hub content.
   *
   * @public
   */
  HubArn: string | undefined;

  /**
   * The ARN of the hub content resource that was updated.
   *
   * @public
   */
  HubContentArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateHubContentReferenceRequest {
  /**
   * The name of the SageMaker hub that contains the hub content you want to update. You can optionally use the hub ARN instead.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The name of the hub content resource that you want to update.
   *
   * @public
   */
  HubContentName: string | undefined;

  /**
   * The content type of the resource that you want to update. Only specify a `ModelReference` resource for this API. To update a `Model` or
   * `Notebook` resource, use the `UpdateHubContent` API instead.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The minimum hub content version of the referenced model that you want to use. The minimum version must be older than the latest
   * available version of the referenced model. To support all versions of a model, set the value to `1.0.0`.
   *
   * @public
   */
  MinVersion?: string | undefined;
}

/**
 * @public
 */
export interface UpdateHubContentReferenceResponse {
  /**
   * The ARN of the private model hub that contains the updated hub content.
   *
   * @public
   */
  HubArn: string | undefined;

  /**
   * The ARN of the hub content resource that was updated.
   *
   * @public
   */
  HubContentArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateImageRequest {
  /**
   * A list of properties to delete. Only the `Description` and `DisplayName` properties can be deleted.
   *
   * @public
   */
  DeleteProperties?: string[] | undefined;

  /**
   * The new description for the image.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The new display name for the image.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The name of the image to update.
   *
   * @public
   */
  ImageName: string | undefined;

  /**
   * The new ARN for the IAM role that enables Amazon SageMaker AI to perform tasks on your behalf.
   *
   * @public
   */
  RoleArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateImageResponse {
  /**
   * The ARN of the image.
   *
   * @public
   */
  ImageArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateImageVersionRequest {
  /**
   * The name of the image.
   *
   * @public
   */
  ImageName: string | undefined;

  /**
   * The alias of the image version.
   *
   * @public
   */
  Alias?: string | undefined;

  /**
   * The version of the image.
   *
   * @public
   */
  Version?: number | undefined;

  /**
   * A list of aliases to add.
   *
   * @public
   */
  AliasesToAdd?: string[] | undefined;

  /**
   * A list of aliases to delete.
   *
   * @public
   */
  AliasesToDelete?: string[] | undefined;

  /**
   * The availability of the image version specified by the maintainer.
   *
   * - `NOT_PROVIDED`: The maintainers did not provide a status for image version stability.
   * - `STABLE`: The image version is stable.
   * - `TO_BE_ARCHIVED`: The image version is set to be archived. Custom image versions that are set to be archived are automatically
   *   archived after three months.
   * - `ARCHIVED`: The image version is archived. Archived image versions are not searchable and are no longer actively supported.
   *
   * @public
   */
  VendorGuidance?: VendorGuidance | undefined;

  /**
   * Indicates SageMaker AI job type compatibility.
   *
   * - `TRAINING`: The image version is compatible with SageMaker AI training jobs.
   * - `INFERENCE`: The image version is compatible with SageMaker AI inference jobs.
   * - `NOTEBOOK_KERNEL`: The image version is compatible with SageMaker AI notebook kernels.
   *
   * @public
   */
  JobType?: JobType | undefined;

  /**
   * The machine learning framework vended in the image version.
   *
   * @public
   */
  MLFramework?: string | undefined;

  /**
   * The supported programming language and its version.
   *
   * @public
   */
  ProgrammingLang?: string | undefined;

  /**
   * Indicates CPU or GPU compatibility.
   *
   * - `CPU`: The image version is compatible with CPU.
   * - `GPU`: The image version is compatible with GPU.
   *
   * @public
   */
  Processor?: Processor | undefined;

  /**
   * Indicates Horovod compatibility.
   *
   * @public
   */
  Horovod?: boolean | undefined;

  /**
   * The maintainer description of the image version.
   *
   * @public
   */
  ReleaseNotes?: string | undefined;
}

/**
 * @public
 */
export interface UpdateImageVersionResponse {
  /**
   * The ARN of the image version.
   *
   * @public
   */
  ImageVersionArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceComponentInput {
  /**
   * The name of the inference component.
   *
   * @public
   */
  InferenceComponentName: string | undefined;

  /**
   * Details about the resources to deploy with this inference component, including the model, container, and compute resources.
   *
   * @public
   */
  Specification?: InferenceComponentSpecification | undefined;

  /**
   * A list of specification objects for the inference component, one per instance type. Use this parameter when you want to specify
   * different model or resource configurations for the inference component on each instance type. You can use either this parameter or the
   * singular `Specification` parameter, but not both.
   *
   * @public
   */
  Specifications?: InferenceComponentSpecification[] | undefined;

  /**
   * Runtime settings for a model that is deployed with an inference component.
   *
   * @public
   */
  RuntimeConfig?: InferenceComponentRuntimeConfig | undefined;

  /**
   * The deployment configuration for the inference component. The configuration contains the desired deployment strategy and rollback
   * settings.
   *
   * @public
   */
  DeploymentConfig?: InferenceComponentDeploymentConfig | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceComponentOutput {
  /**
   * The Amazon Resource Name (ARN) of the inference component.
   *
   * @public
   */
  InferenceComponentArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceComponentRuntimeConfigInput {
  /**
   * The name of the inference component to update.
   *
   * @public
   */
  InferenceComponentName: string | undefined;

  /**
   * Runtime settings for a model that is deployed with an inference component.
   *
   * @public
   */
  DesiredRuntimeConfig: InferenceComponentRuntimeConfig | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceComponentRuntimeConfigOutput {
  /**
   * The Amazon Resource Name (ARN) of the inference component.
   *
   * @public
   */
  InferenceComponentArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceExperimentRequest {
  /**
   * The name of the inference experiment to be updated.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The duration for which the inference experiment will run. If the status of the inference experiment is `Created`, then you can update
   * both the start and end dates. If the status of the inference experiment is `Running`, then you can update only the end date.
   *
   * @public
   */
  Schedule?: InferenceExperimentSchedule | undefined;

  /**
   * The description of the inference experiment.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * An array of `ModelVariantConfig` objects. There is one for each variant, whose infrastructure configuration you want to update.
   *
   * @public
   */
  ModelVariants?: ModelVariantConfig[] | undefined;

  /**
   * The Amazon S3 location and configuration for storing inference request and response data.
   *
   * @public
   */
  DataStorageConfig?: InferenceExperimentDataStorageConfig | undefined;

  /**
   * The configuration of `ShadowMode` inference experiment type. Use this field to specify a production variant which takes all the
   * inference requests, and a shadow variant to which Amazon SageMaker replicates a percentage of the inference requests. For the shadow
   * variant also specify the percentage of requests that Amazon SageMaker replicates.
   *
   * @public
   */
  ShadowModeConfig?: ShadowModeConfig | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceExperimentResponse {
  /**
   * The ARN of the updated inference experiment.
   *
   * @public
   */
  InferenceExperimentArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceRouterInput {
  /**
   * The name of the inference router to update.
   *
   * @public
   */
  InferenceRouterName: string | undefined;

  /**
   * The complete list of routing targets for the inference router. To remove the last routing target, delete the router.
   *
   * @public
   */
  RoutingTargets: RoutingTarget[] | undefined;
}

/**
 * @public
 */
export interface UpdateInferenceRouterOutput {
  /**
   * The Amazon Resource Name (ARN) of the inference router.
   *
   * @public
   */
  InferenceRouterArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateMlflowAppRequest {
  /**
   * The ARN of the MLflow App to update.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The name of the MLflow App to update.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The new S3 URI for the general purpose bucket to use as the artifact store for the MLflow App.
   *
   * @public
   */
  ArtifactStoreUri?: string | undefined;

  /**
   * Whether to enable or disable automatic registration of new MLflow models to the SageMaker Model Registry. To enable automatic model
   * registration, set this value to `AutoModelRegistrationEnabled`. To disable automatic model registration, set this value to
   * `AutoModelRegistrationDisabled`. If not specified, `AutomaticModelRegistration` defaults to `AutoModelRegistrationEnabled`
   *
   * @public
   */
  ModelRegistrationMode?: ModelRegistrationMode | undefined;

  /**
   * The new weekly maintenance window start day and time to update. The maintenance window day and time should be in Coordinated Universal
   * Time (UTC) 24-hour standard time. For example: TUE:03:30.
   *
   * @public
   */
  WeeklyMaintenanceWindowStart?: string | undefined;

  /**
   * List of SageMaker Domain IDs for which this MLflow App is the default.
   *
   * @public
   */
  DefaultDomainIdList?: string[] | undefined;

  /**
   * Indicates whether this this MLflow App is the default for the account.
   *
   * @public
   */
  AccountDefaultStatus?: AccountDefaultStatus | undefined;

  /**
   * Specifies the fine-grained access control (FGAC) configuration for the MLflow App. Use this parameter to enable or disable FGAC, or to
   * change the Platform Admin. Enable FGAC when you need to control which IAM principals can access specific MLflow resources in the app.
   * If you disable FGAC, the app stops enforcing permissions. If you re-enable FGAC, the app enforces the permissions that you configured
   * before you disabled it.
   *
   * @public
   */
  AccessControlConfiguration?: AccessControlConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateMlflowAppResponse {
  /**
   * The ARN of the updated MLflow App.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateMlflowTrackingServerRequest {
  /**
   * The name of the MLflow Tracking Server to update.
   *
   * @public
   */
  TrackingServerName: string | undefined;

  /**
   * The new S3 URI for the general purpose bucket to use as the artifact store for the MLflow Tracking Server.
   *
   * @public
   */
  ArtifactStoreUri?: string | undefined;

  /**
   * The new size for the MLflow Tracking Server.
   *
   * @public
   */
  TrackingServerSize?: TrackingServerSize | undefined;

  /**
   * Whether to enable or disable automatic registration of new MLflow models to the SageMaker Model Registry. To enable automatic model
   * registration, set this value to `True`. To disable automatic model registration, set this value to `False`. If not specified,
   * `AutomaticModelRegistration` defaults to `False`
   *
   * @public
   */
  AutomaticModelRegistration?: boolean | undefined;

  /**
   * The new weekly maintenance window start day and time to update. The maintenance window day and time should be in Coordinated Universal
   * Time (UTC) 24-hour standard time. For example: TUE:03:30.
   *
   * @public
   */
  WeeklyMaintenanceWindowStart?: string | undefined;

  /**
   * The new expected Amazon Web Services account ID that owns the Amazon S3 bucket for artifact storage.
   *
   * @public
   */
  S3BucketOwnerAccountId?: string | undefined;

  /**
   * Whether to enable or disable Amazon S3 Bucket Owenrship Verifaction whenever the MLflow Tracking Server interacts with Amazon Amazon
   * S3.
   *
   * @public
   */
  S3BucketOwnerVerification?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateMlflowTrackingServerResponse {
  /**
   * The ARN of the updated MLflow Tracking Server.
   *
   * @public
   */
  TrackingServerArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateModelCardRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the model card to update.
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * The updated model card content. Content must be in [model card JSON
   * schema](https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html#model-cards-json-schema) and provided as a string.
   *
   * When updating model card content, be sure to include the full content and not just updated content.
   *
   * @public
   */
  Content?: string | undefined;

  /**
   * The approval status of the model card within your organization. Different organizations might have different criteria for model card
   * review and approval.
   *
   * - `Draft`: The model card is a work in progress.
   * - `PendingReview`: The model card is pending review.
   * - `Approved`: The model card is approved.
   * - `Archived`: The model card is archived. No more updates should be made to the model card, but it can still be exported.
   *
   * @public
   */
  ModelCardStatus?: ModelCardStatus | undefined;
}

/**
 * @public
 */
export interface UpdateModelCardResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated model card.
   *
   * @public
   */
  ModelCardArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateModelMonitorConfigRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the model monitor configuration. Specify one of the following:
   *
   * - The name of the model monitor configuration.
   * - The Amazon Resource Name (ARN) of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigNameOrArn: string | undefined;

  /**
   * The evaluation monitoring settings. The settings that you specify replace the current evaluation settings. If you omit this parameter,
   * the current value doesn't change.
   *
   * @public
   */
  EvaluationConfig?: EvaluationConfig | undefined;

  /**
   * The schedule on which the model monitor configuration runs. If you omit this parameter, the current value doesn't change.
   *
   * @public
   */
  ScheduleConfig?: ModelMonitorScheduleConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that the model monitor configuration uses. If you omit this parameter, the current value
   * doesn't change.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Specifies whether the model monitor configuration is enabled. Use this parameter to pause or resume the configuration.
   *
   * - `true` - Resume the configuration. The status becomes `Active`, and the configuration runs on its schedule.
   * - `false` - Pause the configuration. The status becomes `Inactive`. The configuration keeps its schedule but doesn't run.
   *
   * If you omit this parameter, the configuration stays enabled or disabled as it is. You can enable or disable a configuration only when
   * its status is `Active` or `Inactive`. Otherwise, you get a `ConflictException`.
   *
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same client token, you get the result of the original request and no error.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateModelMonitorConfigResponse {
  /**
   * The Amazon Resource Name (ARN) of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigArn: string | undefined;

  /**
   * The version of the model monitor configuration after the update is applied.
   *
   * @public
   */
  Version?: number | undefined;

  /**
   * The status of the model monitor configuration after the update is applied: `Active` if the configuration is enabled, or `Inactive` if
   * it's disabled. Use this field to confirm that a pause or resume took effect.
   *
   * @public
   */
  Status?: ModelMonitorConfigStatus | undefined;
}

/**
 * @public
 */
export interface UpdateModelPackageInput {
  /**
   * The Amazon Resource Name (ARN) of the model package.
   *
   * @public
   */
  ModelPackageArn: string | undefined;

  /**
   * The approval status of the model.
   *
   * @public
   */
  ModelApprovalStatus?: ModelApprovalStatus | undefined;

  /**
   * The package registration type of the model package input.
   *
   * @public
   */
  ModelPackageRegistrationType?: ModelPackageRegistrationType | undefined;

  /**
   * A description for the approval status of the model.
   *
   * @public
   */
  ApprovalDescription?: string | undefined;

  /**
   * The metadata properties associated with the model package versions.
   *
   * @public
   */
  CustomerMetadataProperties?: Record<string, string> | undefined;

  /**
   * The metadata properties associated with the model package versions to remove.
   *
   * @public
   */
  CustomerMetadataPropertiesToRemove?: string[] | undefined;

  /**
   * An array of additional Inference Specification objects to be added to the existing array additional Inference Specification. Total
   * number of additional Inference Specifications can not exceed 15. Each additional Inference Specification specifies artifacts based on
   * this model package that can be used on inference endpoints. Generally used with SageMaker Neo to store the compiled artifacts.
   *
   * @public
   */
  AdditionalInferenceSpecificationsToAdd?: AdditionalInferenceSpecificationDefinition[] | undefined;

  /**
   * Specifies details about inference jobs that you can run with models based on this model package, including the following information:
   *
   * - The Amazon ECR paths of containers that contain the inference code and model artifacts.
   * - The instance types that the model package supports for transform jobs and real-time endpoints used for inference.
   * - The input and output content formats that the model package supports for inference.
   *
   * @public
   */
  InferenceSpecification?: InferenceSpecification | undefined;

  /**
   * The URI of the source for the model package.
   *
   * @public
   */
  SourceUri?: string | undefined;

  /**
   * The model card associated with the model package. Since `ModelPackageModelCard` is tied to a model package, it is a specific usage of a
   * model card and its schema is simplified compared to the schema of `ModelCard`. The `ModelPackageModelCard` schema does not include
   * `model_package_details`, and `model_overview` is composed of the `model_creator` and `model_artifact` properties. For more information
   * about the model package model card schema, see [Model package model card
   * schema](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-details.html#model-card-schema). For more information about the
   * model card associated with the model package, see [View the Details of a Model
   * Version](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-details.html).
   *
   * @public
   */
  ModelCard?: ModelPackageModelCard | undefined;

  /**
   * A structure describing the current state of the model in its life cycle.
   *
   * @public
   */
  ModelLifeCycle?: ModelLifeCycle | undefined;

  /**
   * A unique token that guarantees that the call to this API is idempotent.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateModelPackageOutput {
  /**
   * The Amazon Resource Name (ARN) of the model.
   *
   * @public
   */
  ModelPackageArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateMonitoringAlertRequest {
  /**
   * The name of a monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleName: string | undefined;

  /**
   * The name of a monitoring alert.
   *
   * @public
   */
  MonitoringAlertName: string | undefined;

  /**
   * Within `EvaluationPeriod`, how many execution failures will raise an alert.
   *
   * @public
   */
  DatapointsToAlert: number | undefined;

  /**
   * The number of most recent monitoring executions to consider when evaluating alert status.
   *
   * @public
   */
  EvaluationPeriod: number | undefined;
}

/**
 * @public
 */
export interface UpdateMonitoringAlertResponse {
  /**
   * The Amazon Resource Name (ARN) of the monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleArn: string | undefined;

  /**
   * The name of a monitoring alert.
   *
   * @public
   */
  MonitoringAlertName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateMonitoringScheduleRequest {
  /**
   * The name of the monitoring schedule. The name must be unique within an Amazon Web Services Region within an Amazon Web Services
   * account.
   *
   * @public
   */
  MonitoringScheduleName: string | undefined;

  /**
   * The configuration object that specifies the monitoring schedule and defines the monitoring job.
   *
   * @public
   */
  MonitoringScheduleConfig: MonitoringScheduleConfig | undefined;
}

/**
 * @public
 */
export interface UpdateMonitoringScheduleResponse {
  /**
   * The Amazon Resource Name (ARN) of the monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateNotebookInstanceInput {
  /**
   * The name of the notebook instance to update.
   *
   * @public
   */
  NotebookInstanceName: string | undefined;

  /**
   * The Amazon ML compute instance type.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * The IP address type for the notebook instance. Specify `ipv4` for IPv4-only connectivity or `dualstack` for both IPv4 and IPv6
   * connectivity. The notebook instance must be stopped before updating this setting. When you specify `dualstack`, the subnet must support
   * IPv6 addressing.
   *
   * @public
   */
  IpAddressType?: IPAddressType | undefined;

  /**
   * The platform identifier of the notebook instance runtime environment.
   *
   * @public
   */
  PlatformIdentifier?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that SageMaker AI can assume to access the notebook instance. For more information, see
   * [SageMaker AI Roles](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html).
   *
   * > **Note:** To be able to pass this role to SageMaker AI, the caller of this API must have the `iam:PassRole` permission.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The name of a lifecycle configuration to associate with the notebook instance. For information about lifestyle configurations, see
   * [Step 2.1: (Optional) Customize a Notebook Instance](https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html).
   *
   * @public
   */
  LifecycleConfigName?: string | undefined;

  /**
   * Set to `true` to remove the notebook instance lifecycle configuration currently associated with the notebook instance. This operation
   * is idempotent. If you specify a lifecycle configuration that is not associated with the notebook instance when you call this method, it
   * does not throw an error.
   *
   * @public
   */
  DisassociateLifecycleConfig?: boolean | undefined;

  /**
   * The size, in GB, of the ML storage volume to attach to the notebook instance. The default value is 5 GB. ML storage volumes are
   * encrypted, so SageMaker AI can't determine the amount of available free space on the volume. Because of this, you can increase the
   * volume size when you update a notebook instance, but you can't decrease the volume size. If you want to decrease the size of the ML
   * storage volume in use, create a new notebook instance with the desired size.
   *
   * @public
   */
  VolumeSizeInGB?: number | undefined;

  /**
   * The Git repository to associate with the notebook instance as its default code repository. This can be either the name of a Git
   * repository stored as a resource in your account, or the URL of a Git repository in [Amazon Web Services
   * CodeCommit](https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html) or in any other Git repository. When you open a
   * notebook instance, it opens in the directory that contains this repository. For more information, see [Associating Git Repositories
   * with SageMaker AI Notebook Instances](https://docs.aws.amazon.com/sagemaker/latest/dg/nbi-git-repo.html).
   *
   * @public
   */
  DefaultCodeRepository?: string | undefined;

  /**
   * An array of up to three Git repositories to associate with the notebook instance. These can be either the names of Git repositories
   * stored as resources in your account, or the URL of Git repositories in [Amazon Web Services
   * CodeCommit](https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html) or in any other Git repository. These repositories
   * are cloned at the same level as the default repository of your notebook instance. For more information, see [Associating Git
   * Repositories with SageMaker AI Notebook Instances](https://docs.aws.amazon.com/sagemaker/latest/dg/nbi-git-repo.html).
   *
   * @public
   */
  AdditionalCodeRepositories?: string[] | undefined;

  /**
   * This parameter is no longer supported. Elastic Inference (EI) is no longer available.
   *
   * This parameter was used to specify a list of the EI instance types to associate with this notebook instance.
   *
   * @public
   */
  AcceleratorTypes?: NotebookInstanceAcceleratorType[] | undefined;

  /**
   * This parameter is no longer supported. Elastic Inference (EI) is no longer available.
   *
   * This parameter was used to specify a list of the EI instance types to remove from this notebook instance.
   *
   * @public
   */
  DisassociateAcceleratorTypes?: boolean | undefined;

  /**
   * The name or URL of the default Git repository to remove from this notebook instance. This operation is idempotent. If you specify a Git
   * repository that is not associated with the notebook instance when you call this method, it does not throw an error.
   *
   * @public
   */
  DisassociateDefaultCodeRepository?: boolean | undefined;

  /**
   * A list of names or URLs of the default Git repositories to remove from this notebook instance. This operation is idempotent. If you
   * specify a Git repository that is not associated with the notebook instance when you call this method, it does not throw an error.
   *
   * @public
   */
  DisassociateAdditionalCodeRepositories?: boolean | undefined;

  /**
   * Whether root access is enabled or disabled for users of the notebook instance. The default value is `Enabled`.
   *
   * > **Note:** If you set this to `Disabled`, users don't have root access on the notebook instance, but lifecycle configuration scripts
   * > still run with root permissions.
   *
   * @public
   */
  RootAccess?: RootAccess | undefined;

  /**
   * Information on the IMDS configuration of the notebook instance
   *
   * @public
   */
  InstanceMetadataServiceConfiguration?: InstanceMetadataServiceConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateNotebookInstanceOutput {}

/**
 * @public
 */
export interface UpdateNotebookInstanceLifecycleConfigInput {
  /**
   * The name of the lifecycle configuration.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigName: string | undefined;

  /**
   * The shell script that runs only once, when you create a notebook instance. The shell script must be a base64-encoded string.
   *
   * @public
   */
  OnCreate?: NotebookInstanceLifecycleHook[] | undefined;

  /**
   * The shell script that runs every time you start a notebook instance, including when you create the notebook instance. The shell script
   * must be a base64-encoded string.
   *
   * @public
   */
  OnStart?: NotebookInstanceLifecycleHook[] | undefined;
}

/**
 * @public
 */
export interface UpdateNotebookInstanceLifecycleConfigOutput {}

/**
 * @public
 */
export interface UpdatePartnerAppRequest {
  /**
   * The ARN of the SageMaker Partner AI App to update.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * Maintenance configuration settings for the SageMaker Partner AI App.
   *
   * @public
   */
  MaintenanceConfig?: PartnerAppMaintenanceConfig | undefined;

  /**
   * Indicates the instance type and size of the cluster attached to the SageMaker Partner AI App.
   *
   * @public
   */
  Tier?: string | undefined;

  /**
   * Configuration settings for the SageMaker Partner AI App.
   *
   * @public
   */
  ApplicationConfig?: PartnerAppConfig | undefined;

  /**
   * Specifies the Amazon Web Services IAM Identity Center configuration for the SageMaker Partner AI App. Specify this parameter when
   * `AuthType` is `IDC`. Apps that use `IAM` authorization don't use this parameter.
   *
   * @public
   */
  IdcConfig?: IdcConfigInput | undefined;

  /**
   * The authorization type that users use to access the SageMaker Partner AI App. Use this parameter to migrate an existing SageMaker
   * Partner AI App from `IAM` authorization to `IDC` authorization. Valid values:
   *
   * - `IAM`: Users access the SageMaker Partner AI App with their Amazon Web Services IAM identity.
   * - `IDC`: Users access the SageMaker Partner AI App with their Amazon Web Services IAM Identity Center identity. Specify the Identity
   *   Center instance to use in `IdcConfig`.
   *
   * @public
   */
  AuthType?: PartnerAppAuthType | undefined;

  /**
   * When set to `TRUE`, the SageMaker Partner AI App sets the Amazon Web Services IAM session name or the authenticated IAM user as the
   * identity of the SageMaker Partner AI App user.
   *
   * @public
   */
  EnableIamSessionBasedIdentity?: boolean | undefined;

  /**
   * When set to `TRUE`, the SageMaker Partner AI App is automatically upgraded to the latest minor version during the next scheduled
   * maintenance window, if one is available.
   *
   * @public
   */
  EnableAutoMinorVersionUpgrade?: boolean | undefined;

  /**
   * The semantic version to upgrade the SageMaker Partner AI App to. Must be the same semantic version returned in the `AvailableUpgrade`
   * field from `DescribePartnerApp`. Version skipping and downgrades are not supported.
   *
   * @public
   */
  AppVersion?: string | undefined;

  /**
   * A unique token that guarantees that the call to this API is idempotent.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Each tag consists of a key and an optional value. Tag keys must be unique per resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface UpdatePartnerAppResponse {
  /**
   * The ARN of the SageMaker Partner AI App that was updated.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePipelineRequest {
  /**
   * The name of the pipeline to update.
   *
   * @public
   */
  PipelineName: string | undefined;

  /**
   * The display name of the pipeline.
   *
   * @public
   */
  PipelineDisplayName?: string | undefined;

  /**
   * The JSON pipeline definition.
   *
   * @public
   */
  PipelineDefinition?: string | undefined;

  /**
   * The location of the pipeline definition stored in Amazon S3. If specified, SageMaker will retrieve the pipeline definition from this
   * location.
   *
   * @public
   */
  PipelineDefinitionS3Location?: PipelineDefinitionS3Location | undefined;

  /**
   * The description of the pipeline.
   *
   * @public
   */
  PipelineDescription?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that the pipeline uses to execute.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * If specified, it applies to all executions of this pipeline by default.
   *
   * @public
   */
  ParallelismConfiguration?: ParallelismConfiguration | undefined;

  /**
   * The aliases to assign to the new pipeline version that this update creates. You can specify aliases only when the update changes the
   * pipeline definition. To change the aliases of an existing version, use `UpdatePipelineVersion`.
   *
   * An alias must be unique within the pipeline. To move an alias from an existing version to the new version, first remove the alias from
   * the existing version with `UpdatePipelineVersion`.
   *
   * @public
   */
  PipelineVersionAliases?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdatePipelineResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated pipeline.
   *
   * @public
   */
  PipelineArn?: string | undefined;

  /**
   * The ID of the pipeline version.
   *
   * @public
   */
  PipelineVersionId?: number | undefined;
}

/**
 * @public
 */
export interface UpdatePipelineExecutionRequest {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn: string | undefined;

  /**
   * The description of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionDescription?: string | undefined;

  /**
   * The display name of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionDisplayName?: string | undefined;

  /**
   * This configuration, if specified, overrides the parallelism configuration of the parent pipeline for this specific run.
   *
   * @public
   */
  ParallelismConfiguration?: ParallelismConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdatePipelineExecutionResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePipelineVersionRequest {
  /**
   * The Amazon Resource Name (ARN) of the pipeline.
   *
   * @public
   */
  PipelineArn: string | undefined;

  /**
   * The pipeline version ID to update.
   *
   * @public
   */
  PipelineVersionId: number | undefined;

  /**
   * The display name of the pipeline version.
   *
   * @public
   */
  PipelineVersionDisplayName?: string | undefined;

  /**
   * The description of the pipeline version.
   *
   * @public
   */
  PipelineVersionDescription?: string | undefined;

  /**
   * The aliases to add to or remove from the pipeline version.
   *
   * @public
   */
  PipelineVersionAliasOperations?: AliasOperations | undefined;
}

/**
 * @public
 */
export interface UpdatePipelineVersionResponse {
  /**
   * The Amazon Resource Name (ARN) of the pipeline.
   *
   * @public
   */
  PipelineArn?: string | undefined;

  /**
   * The ID of the pipeline version.
   *
   * @public
   */
  PipelineVersionId?: number | undefined;
}

/**
 * Details that you specify to provision a service catalog product. For information about service catalog, see [What is Amazon Web
 * Services Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html).
 *
 * @public
 */
export interface ServiceCatalogProvisioningUpdateDetails {
  /**
   * The ID of the provisioning artifact.
   *
   * @public
   */
  ProvisioningArtifactId?: string | undefined;

  /**
   * A list of key value pairs that you specify when you provision a product.
   *
   * @public
   */
  ProvisioningParameters?: ProvisioningParameter[] | undefined;
}

/**
 * Contains configuration details for updating an existing template provider in the project.
 *
 * @public
 */
export interface UpdateTemplateProvider {
  /**
   * The CloudFormation template provider configuration to update.
   *
   * @public
   */
  CfnTemplateProvider?: CfnUpdateTemplateProvider | undefined;
}

/**
 * @public
 */
export interface UpdateProjectInput {
  /**
   * The name of the project.
   *
   * @public
   */
  ProjectName: string | undefined;

  /**
   * The description for the project.
   *
   * @public
   */
  ProjectDescription?: string | undefined;

  /**
   * The product ID and provisioning artifact ID to provision a service catalog. The provisioning artifact ID will default to the latest
   * provisioning artifact ID of the product, if you don't provide the provisioning artifact ID. For more information, see [What is Amazon
   * Web Services Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html).
   *
   * @public
   */
  ServiceCatalogProvisioningUpdateDetails?: ServiceCatalogProvisioningUpdateDetails | undefined;

  /**
   * An array of key-value pairs. You can use tags to categorize your Amazon Web Services resources in different ways, for example, by
   * purpose, owner, or environment. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html). In addition, the project must have tag update constraints
   * set in order to include this parameter in the request. For more information, see [Amazon Web Services Service Catalog Tag Update
   * Constraints](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints-resourceupdate.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The template providers to update in the project.
   *
   * @public
   */
  TemplateProvidersToUpdate?: UpdateTemplateProvider[] | undefined;
}

/**
 * @public
 */
export interface UpdateProjectOutput {
  /**
   * The Amazon Resource Name (ARN) of the project.
   *
   * @public
   */
  ProjectArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceRequest {
  /**
   * The ID of the associated domain.
   *
   * @public
   */
  DomainId: string | undefined;

  /**
   * The name of the space.
   *
   * @public
   */
  SpaceName: string | undefined;

  /**
   * A collection of space settings.
   *
   * @public
   */
  SpaceSettings?: SpaceSettings | undefined;

  /**
   * The name of the space that appears in the Amazon SageMaker Studio UI.
   *
   * @public
   */
  SpaceDisplayName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceResponse {
  /**
   * The space's Amazon Resource Name (ARN).
   *
   * @public
   */
  SpaceArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTrainingJobRequest {
  /**
   * The name of a training job to update the Debugger profiling configuration.
   *
   * @public
   */
  TrainingJobName: string | undefined;

  /**
   * Configuration information for Amazon SageMaker Debugger system monitoring, framework profiling, and storage paths.
   *
   * @public
   */
  ProfilerConfig?: ProfilerConfigForUpdate | undefined;

  /**
   * Configuration information for Amazon SageMaker Debugger rules for profiling system and framework metrics.
   *
   * @public
   */
  ProfilerRuleConfigurations?: ProfilerRuleConfiguration[] | undefined;

  /**
   * The training job `ResourceConfig` to update warm pool retention length.
   *
   * @public
   */
  ResourceConfig?: ResourceConfigForUpdate | undefined;

  /**
   * Configuration for remote debugging while the training job is running. You can update the remote debugging configuration when the
   * `SecondaryStatus` of the job is `Downloading` or `Training`.To learn more about the remote debugging functionality of SageMaker, see
   * [Access a training container through Amazon Web Services Systems Manager (SSM) for remote
   * debugging](https://docs.aws.amazon.com/sagemaker/latest/dg/train-remote-debugging.html).
   *
   * @public
   */
  RemoteDebugConfig?: RemoteDebugConfigForUpdate | undefined;
}

/**
 * @public
 */
export interface UpdateTrainingJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the training job.
   *
   * @public
   */
  TrainingJobArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateTrainingPlanRequest {
  /**
   * The Amazon Resource Name (ARN); of the training plan to update.
   *
   * @public
   */
  TrainingPlanArn: string | undefined;

  /**
   * The complete list of target resources that you want the training plan to have. Include the plan's current target resources and add or
   * remove exactly one target resource.
   *
   * @public
   */
  TargetResources: SageMakerResourceName[] | undefined;
}

/**
 * @public
 */
export interface UpdateTrainingPlanResponse {
  /**
   * The Amazon Resource Name (ARN); of the updated training plan.
   *
   * @public
   */
  TrainingPlanArn: string | undefined;

  /**
   * The current status of the training plan.
   *
   * @public
   */
  Status: TrainingPlanStatus | undefined;

  /**
   * The target resources that can use the training plan now. The first value is the target resource that the plan was bought for. A target
   * resource that you just added appears here once it can use the plan's capacity.
   *
   * @public
   */
  TargetResources?: SageMakerResourceName[] | undefined;

  /**
   * The target resources associated with the training plan and the status of each association.
   *
   * @public
   */
  ResourceAssociations?: ResourceAssociation[] | undefined;
}

/**
 * @public
 */
export interface UpdateTrialRequest {
  /**
   * The name of the trial to update.
   *
   * @public
   */
  TrialName: string | undefined;

  /**
   * The name of the trial as displayed. The name doesn't need to be unique. If `DisplayName` isn't specified, `TrialName` is displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTrialResponse {
  /**
   * The Amazon Resource Name (ARN) of the trial.
   *
   * @public
   */
  TrialArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTrialComponentRequest {
  /**
   * The name of the component to update.
   *
   * @public
   */
  TrialComponentName: string | undefined;

  /**
   * The name of the component as displayed. The name doesn't need to be unique. If `DisplayName` isn't specified, `TrialComponentName` is
   * displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The new status of the component.
   *
   * @public
   */
  Status?: TrialComponentStatus | undefined;

  /**
   * When the component started.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * When the component ended.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * Replaces all of the component's hyperparameters with the specified hyperparameters or add new hyperparameters. Existing hyperparameters
   * are replaced if the trial component is updated with an identical hyperparameter key.
   *
   * @public
   */
  Parameters?: Record<string, TrialComponentParameterValue> | undefined;

  /**
   * The hyperparameters to remove from the component.
   *
   * @public
   */
  ParametersToRemove?: string[] | undefined;

  /**
   * Replaces all of the component's input artifacts with the specified artifacts or adds new input artifacts. Existing input artifacts are
   * replaced if the trial component is updated with an identical input artifact key.
   *
   * @public
   */
  InputArtifacts?: Record<string, TrialComponentArtifact> | undefined;

  /**
   * The input artifacts to remove from the component.
   *
   * @public
   */
  InputArtifactsToRemove?: string[] | undefined;

  /**
   * Replaces all of the component's output artifacts with the specified artifacts or adds new output artifacts. Existing output artifacts
   * are replaced if the trial component is updated with an identical output artifact key.
   *
   * @public
   */
  OutputArtifacts?: Record<string, TrialComponentArtifact> | undefined;

  /**
   * The output artifacts to remove from the component.
   *
   * @public
   */
  OutputArtifactsToRemove?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateTrialComponentResponse {
  /**
   * The Amazon Resource Name (ARN) of the trial component.
   *
   * @public
   */
  TrialComponentArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateUserProfileRequest {
  /**
   * The domain ID.
   *
   * @public
   */
  DomainId: string | undefined;

  /**
   * The user profile name.
   *
   * @public
   */
  UserProfileName: string | undefined;

  /**
   * A collection of settings.
   *
   * @public
   */
  UserSettings?: UserSettings | undefined;
}

/**
 * @public
 */
export interface UpdateUserProfileResponse {
  /**
   * The user profile Amazon Resource Name (ARN).
   *
   * @public
   */
  UserProfileArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWorkforceRequest {
  /**
   * The name of the private workforce that you want to update. You can find your workforce name by using the
   * [ListWorkforces](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListWorkforces.html) operation.
   *
   * @public
   */
  WorkforceName: string | undefined;

  /**
   * A list of one to ten worker IP address ranges ([CIDRs](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html)) that can be
   * used to access tasks assigned to this workforce.
   *
   * Maximum: Ten CIDR values
   *
   * @public
   */
  SourceIpConfig?: SourceIpConfig | undefined;

  /**
   * Use this parameter to update your OIDC Identity Provider (IdP) configuration for a workforce made using your own IdP.
   *
   * @public
   */
  OidcConfig?: OidcConfig | undefined;

  /**
   * Use this parameter to update your VPC configuration for a workforce.
   *
   * @public
   */
  WorkforceVpcConfig?: WorkforceVpcConfigRequest | undefined;

  /**
   * Use this parameter to specify whether you want `IPv4` only or `dualstack` (`IPv4` and `IPv6`) to support your labeling workforce.
   *
   * @public
   */
  IpAddressType?: WorkforceIpAddressType | undefined;
}

/**
 * @public
 */
export interface UpdateWorkforceResponse {
  /**
   * A single private workforce. You can create one private work force in each Amazon Web Services Region. By default, any workforce-related
   * API operation used in a specific region will apply to the workforce created in that region. To learn how to create a private workforce,
   * see [Create a Private Workforce](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-workforce-create-private.html).
   *
   * @public
   */
  Workforce: Workforce | undefined;
}

/**
 * @public
 */
export interface UpdateWorkteamRequest {
  /**
   * The name of the work team to update.
   *
   * @public
   */
  WorkteamName: string | undefined;

  /**
   * A list of `MemberDefinition` objects that contains objects that identify the workers that make up the work team.
   *
   * Workforces can be created using Amazon Cognito or your own OIDC Identity Provider (IdP). For private workforces created using Amazon
   * Cognito use `CognitoMemberDefinition`. For workforces created using your own OIDC identity provider (IdP) use `OidcMemberDefinition`.
   * You should not provide input for both of these parameters in a single request.
   *
   * For workforces created using Amazon Cognito, private work teams correspond to Amazon Cognito *user groups* within the user pool used to
   * create a workforce. All of the `CognitoMemberDefinition` objects that make up the member definition must have the same `ClientId` and
   * `UserPool` values. To add a Amazon Cognito user group to an existing worker pool, see Adding groups to a User Pool. For more
   * information about user pools, see [Amazon Cognito User
   * Pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html).
   *
   * For workforces created using your own OIDC IdP, specify the user groups that you want to include in your private work team in
   * `OidcMemberDefinition` by listing those groups in `Groups`. Be aware that user groups that are already in the work team must also be
   * listed in `Groups` when you make this request to remain on the work team. If you do not include these user groups, they will no longer
   * be associated with the work team you update.
   *
   * @public
   */
  MemberDefinitions?: MemberDefinition[] | undefined;

  /**
   * An updated description for the work team.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Configures SNS topic notifications for available or expiring work items
   *
   * @public
   */
  NotificationConfiguration?: NotificationConfiguration | undefined;

  /**
   * Use this optional parameter to constrain access to an Amazon S3 resource based on the IP address using supported IAM global condition
   * keys. The Amazon S3 resource is accessed in the worker portal using a Amazon S3 presigned URL.
   *
   * @public
   */
  WorkerAccessConfiguration?: WorkerAccessConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateWorkteamResponse {
  /**
   * A `Workteam` object that describes the updated work team.
   *
   * @public
   */
  Workteam: Workteam | undefined;
}

/**
 * A multi-expression that searches for the specified resource or resources in a search. All resource objects that satisfy the
 * expression's condition are included in the search results. You must specify at least one subexpression, filter, or nested filter. A
 * `SearchExpression` can contain up to twenty elements.
 *
 * A `SearchExpression` contains the following components:
 *
 * - A list of `Filter` objects. Each filter defines a simple Boolean expression comprised of a resource property name, Boolean operator,
 *   and value.
 * - A list of `NestedFilter` objects. Each nested filter defines a list of Boolean expressions using a list of resource properties. A
 *   nested filter is satisfied if a single object in the list satisfies all Boolean expressions.
 * - A list of `SearchExpression` objects. A search expression object can be nested in a list of search expression objects.
 * - A Boolean operator: `And` or `Or`.
 *
 * @public
 */
export interface SearchExpression {
  /**
   * A list of filter objects.
   *
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * A list of nested filter objects.
   *
   * @public
   */
  NestedFilters?: NestedFilters[] | undefined;

  /**
   * A list of search expression objects.
   *
   * @public
   */
  SubExpressions?: SearchExpression[] | undefined;

  /**
   * A Boolean operator used to evaluate the search expression. If you want every conditional statement in all lists to be satisfied for the
   * entire search expression to be true, specify `And`. If only a single conditional statement needs to be true for the entire search
   * expression to be true, specify `Or`. The default value is `And`.
   *
   * @public
   */
  Operator?: BooleanOperator | undefined;
}

/**
 * @public
 */
export interface SearchRequest {
  /**
   * The name of the SageMaker resource to search for.
   *
   * @public
   */
  Resource: ResourceType | undefined;

  /**
   * A Boolean conditional statement. Resources must satisfy this condition to be included in search results. You must provide at least one
   * subexpression, filter, or nested filter. The maximum number of recursive `SubExpressions`, `NestedFilters`, and `Filters` that can be
   * included in a `SearchExpression` object is 50.
   *
   * @public
   */
  SearchExpression?: SearchExpression | undefined;

  /**
   * The name of the resource property used to sort the `SearchResults`. The default is `LastModifiedTime`.
   *
   * @public
   */
  SortBy?: string | undefined;

  /**
   * How `SearchResults` are ordered. Valid values are `Ascending` or `Descending`. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SearchSortOrder | undefined;

  /**
   * If more than `MaxResults` resources match the specified `SearchExpression`, the response includes a `NextToken`. The `NextToken` can be
   * passed to the next `SearchRequest` to continue retrieving results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A cross account filter option. When the value is `"CrossAccount"` the search results will only include resources made discoverable to
   * you from other accounts. When the value is `"SameAccount"` or `null` the search results will only include resources from your account.
   * Default is `null`. For more information on searching for resources made discoverable to your account, see [Search discoverable
   * resources](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-cross-account-discoverability-use.html) in the SageMaker
   * Developer Guide. The maximum number of `ResourceCatalog`s viewable is 1000.
   *
   * @public
   */
  CrossAccountFilterOption?: CrossAccountFilterOption | undefined;

  /**
   * Limits the results of your search request to the resources that you can access.
   *
   * @public
   */
  VisibilityConditions?: VisibilityConditions[] | undefined;
}
