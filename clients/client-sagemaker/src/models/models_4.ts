// smithy-typescript generated code
import type {
  _InstanceType,
  AccountDefaultStatus,
  AIBenchmarkJobStatus,
  AIRecommendationJobStatus,
  AlgorithmSortBy,
  AppImageConfigSortKey,
  AppSortKey,
  AssociationEdgeType,
  AutoMLJobStatus,
  AutoMLSortBy,
  AutoMLSortOrder,
  CandidateSortBy,
  CandidateStatus,
  ClusterEventResourceType,
  ClusterOperationSortBy,
  ClusterOperationStatus,
  ClusterOperationType,
  ClusterSortBy,
  CodeRepositorySortBy,
  CodeRepositorySortOrder,
  CompilationJobStatus,
  CrossAccountFilterOption,
  EdgePackagingJobStatus,
  EndpointConfigSortKey,
  EndpointSortKey,
  EndpointStatus,
  EventSortBy,
  ExecutionStatus,
  ExtensionStatus,
  FeatureGroupSortBy,
  FeatureGroupSortOrder,
  FeatureGroupStatus,
  FeatureType,
  FlowDefinitionStatus,
  ForEachStatus,
  GlobalInferenceGatewayFilterName,
  GlobalInferenceGatewayMemberFilterName,
  GlobalInferenceGatewayMemberStatus,
  GlobalInferenceGatewayStatus,
  HubContentSortBy,
  HubContentStatus,
  HubContentSupportStatus,
  HubContentType,
  HubSortBy,
  HubStatus,
  HyperParameterTuningJobSortByOptions,
  HyperParameterTuningJobStatus,
  HyperParameterTuningJobStrategyType,
  ImageSortBy,
  ImageSortOrder,
  ImageStatus,
  ImageVersionSortBy,
  ImageVersionSortOrder,
  ImageVersionStatus,
  InferenceComponentSortKey,
  InferenceComponentStatus,
  InferenceExperimentStatus,
  InferenceExperimentType,
  IsTrackingServerActive,
  JobCategory,
  JobSecondaryStatus,
  JobStatus,
  LabelingJobStatus,
  LeaderboardSortBy,
  LeaderboardSortOrder,
  LeaderboardType,
  ListAIBenchmarkJobsSortBy,
  ListAIRecommendationJobsSortBy,
  ListAIWorkloadConfigsSortBy,
  ListCompilationJobsSortBy,
  ListDeviceFleetsSortBy,
  ListEdgeDeploymentPlansSortBy,
  ListEdgePackagingJobsSortBy,
  ListInferenceRecommendationsJobsSortBy,
  ListLabelingJobsForWorkteamSortByOptions,
  ListOptimizationJobsSortBy,
  MlflowAppStatus,
  ModelApprovalStatus,
  ModelCardExportJobSortBy,
  ModelCardExportJobSortOrder,
  ModelCardExportJobStatus,
  ModelCardSortBy,
  ModelCardSortOrder,
  ModelCardStatus,
  ModelCardVersionSortBy,
  ModelMetadataFilterType,
  ModelMonitorConfigStatus,
  ModelMonitorExecutionReasonCode,
  ModelMonitorExecutionStatus,
  ModelMonitorTargetType,
  ModelPackageGroupSortBy,
  ModelPackageGroupStatus,
  ModelPackageRegistrationType,
  ModelPackageSortBy,
  ModelPackageStatus,
  ModelPackageType,
  ModelSortKey,
  MonitoringAlertHistorySortKey,
  MonitoringAlertStatus,
  MonitoringExecutionSortKey,
  MonitoringJobDefinitionSortKey,
  MonitoringScheduleSortKey,
  MonitoringType,
  NotebookInstanceLifecycleConfigSortKey,
  NotebookInstanceLifecycleConfigSortOrder,
  NotebookInstanceSortKey,
  NotebookInstanceSortOrder,
  NotebookInstanceStatus,
  OfflineStoreStatusValue,
  Operator,
  OptimizationJobDeploymentInstanceType,
  OptimizationJobStatus,
  OrderKey,
  PartnerAppStatus,
  PartnerAppType,
  PipelineExecutionStatus,
  PipelineManagedBy,
  ProcessingJobStatus,
  ProjectSortBy,
  ProjectSortOrder,
  ProjectStatus,
  ProjectType,
  RecommendationJobStatus,
  RecommendationJobType,
  RecommendationStepType,
  ResourceCatalogSortBy,
  ResourceCatalogSortOrder,
  ResourceType,
  SagemakerServicecatalogStatus,
  SchedulerResourceStatus,
  ScheduleStatus,
  SortActionsBy,
  SortArtifactsBy,
  SortAssociationsBy,
  SortBy,
  SortClusterSchedulerConfigBy,
  SortContextsBy,
  SortExperimentsBy,
  SortInferenceExperimentsBy,
  SortLineageGroupsBy,
  SortMlflowAppBy,
  SortOrder,
  SortPipelineExecutionsBy,
  SortPipelinesBy,
  SortQuotaBy,
  SortTrackingServerBy,
  SpaceSortKey,
  StepStatus,
  TrackingServerStatus,
} from "./enums";
import type {
  ActionSummary,
  AgentVersion,
  AIBenchmarkJobSummary,
  AIRecommendationJobSummary,
  AIWorkloadConfigSummary,
  AlgorithmSummary,
  AppDetails,
  AppImageConfigDetails,
  ArtifactSummary,
  AssociationInfo,
  AssociationSummary,
  AthenaStepMetadata,
  AutoMLCandidate,
  AutoMLJobStepMetadata,
  AutoMLJobSummary,
  BedrockCustomModelDeploymentMetadata,
  BedrockCustomModelMetadata,
  BedrockModelImportMetadata,
  BedrockProvisionedModelThroughputMetadata,
  CacheHitResult,
  CallbackStepMetadata,
  CapacityReservationFilter,
  CapacityReservationInstanceUsage,
  CapacityReservationSummary,
  ClarifyCheckStepMetadata,
  CleanupStepMetadata,
  ClusterEventSummary,
  LeaderboardCandidateConfig,
  LeaderboardEvaluationResult,
  OutputParameter,
  Tag,
  UserContext,
} from "./models_0";
import type {
  ClusterNodeSummary,
  ClusterOperationSummary,
  ClusterSchedulerConfigSummary,
  ClusterSummary,
  CodeRepositorySummary,
  CompilationJobSummary,
  ComputeQuotaSummary,
  ConditionStepMetadata,
  ContextSummary,
  EdgeOutputConfig,
  FeatureDefinition,
  HyperParameterTrainingJobDefinition,
  HyperParameterTuningJobConfig,
  HyperParameterTuningJobWarmStartConfig,
  InferenceExperimentSchedule,
  LabelingJobInputConfig,
  OfflineStoreConfig,
  OnlineStoreConfig,
  ResourceLimits,
} from "./models_1";
import type {
  EvaluationConfig,
  LeaderboardRequiredMetric,
  ManagedConfiguration,
  ModelLifeCycle,
  ModelMonitorScheduleConfig,
  MonitoringSource,
} from "./models_2";
import type {
  DeviceFleetSummary,
  DeviceStats,
  DeviceSummary,
  DomainDetails,
  DynamicScalingConfiguration,
  EdgeDeploymentPlanSummary,
  EdgeModelStat,
  EdgePackagingJobSummary,
  EMRServerlessStepMetadata,
  EMRStepMetadata,
  EndpointConfigStepMetadata,
  EndpointOutputConfiguration,
  ExperimentSource,
  FeatureParameter,
  HubContentDependency,
  HyperParameterTrainingJobSummary,
  HyperParameterTuningJobCompletionDetails,
  HyperParameterTuningJobConsumedResources,
  InferenceMetrics,
  JobSecondaryStatusTransition,
  LabelCounters,
  LabelingJobOutput,
  LastUpdateStatus,
  ModelConfiguration,
  MonitoringExecutionSummary,
  ObjectiveStatusCounters,
  OfflineStoreStatus,
  RecommendationMetrics,
  TrainingJobStatusCounters,
  TrainingPlanExtension,
} from "./models_3";

/**
 * Provides summary information for an endpoint configuration.
 *
 * @public
 */
export interface EndpointConfigSummary {
  /**
   * The name of the endpoint configuration.
   *
   * @public
   */
  EndpointConfigName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the endpoint configuration.
   *
   * @public
   */
  EndpointConfigArn: string | undefined;

  /**
   * A timestamp that shows when the endpoint configuration was created.
   *
   * @public
   */
  CreationTime: Date | undefined;
}

/**
 * Metadata for an endpoint step.
 *
 * @public
 */
export interface EndpointStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the endpoint in the step.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Provides summary information for an endpoint.
 *
 * @public
 */
export interface EndpointSummary {
  /**
   * The name of the endpoint.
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
   * A timestamp that shows when the endpoint was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * A timestamp that shows when the endpoint was last modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The status of the endpoint.
   *
   * - `OutOfService`: Endpoint is not available to take incoming requests.
   * - `Creating`: [CreateEndpoint](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html) is executing.
   * - `Updating`: [UpdateEndpoint](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpoint.html) or
   *   [UpdateEndpointWeightsAndCapacities](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpointWeightsAndCapacities.html)
   *   is executing.
   * - `SystemUpdating`: Endpoint is undergoing maintenance and cannot be updated or deleted or re-scaled until it has completed. This
   *   maintenance operation does not change any customer-specified values such as VPC config, KMS encryption, model, instance type, or
   *   instance count.
   * - `RollingBack`: Endpoint fails to scale up or down or change its variant weight and is in the process of rolling back to its previous
   *   configuration. Once the rollback completes, endpoint returns to an `InService` status. This transitional status only applies to an
   *   endpoint that has autoscaling enabled and is undergoing variant weight or capacity changes as part of an
   *   [UpdateEndpointWeightsAndCapacities](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpointWeightsAndCapacities.html)
   *   call or when the
   *   [UpdateEndpointWeightsAndCapacities](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpointWeightsAndCapacities.html)
   *   operation is called explicitly.
   * - `InService`: Endpoint is available to process incoming requests.
   * - `Deleting`: [DeleteEndpoint](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteEndpoint.html) is executing.
   * - `Failed`: Endpoint could not be created, updated, or re-scaled. Use `DescribeEndpointOutput$FailureReason` for information about the
   *   failure. [DeleteEndpoint](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteEndpoint.html) is the only operation
   *   that can be performed on a failed endpoint.
   *
   * To get a list of endpoints with a specified status, use the `StatusEquals` filter with a call to
   * [ListEndpoints](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListEndpoints.html).
   *
   * @public
   */
  EndpointStatus: EndpointStatus | undefined;
}

/**
 * The properties of an experiment as returned by the [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html)
 * API. For information about experiments, see the
 * [CreateExperiment](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateExperiment.html) API.
 *
 * @public
 */
export interface Experiment {
  /**
   * The name of the experiment.
   *
   * @public
   */
  ExperimentName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the experiment.
   *
   * @public
   */
  ExperimentArn?: string | undefined;

  /**
   * The name of the experiment as displayed. If `DisplayName` isn't specified, `ExperimentName` is displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The source of the experiment.
   *
   * @public
   */
  Source?: ExperimentSource | undefined;

  /**
   * The description of the experiment.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * When the experiment was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Who created the experiment.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * When the experiment was last modified.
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
   * The list of tags that are associated with the experiment. You can use
   * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API to search on the tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * A summary of the properties of an experiment. To get the complete set of properties, call the
 * [DescribeExperiment](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeExperiment.html) API and provide the
 * `ExperimentName`.
 *
 * @public
 */
export interface ExperimentSummary {
  /**
   * The Amazon Resource Name (ARN) of the experiment.
   *
   * @public
   */
  ExperimentArn?: string | undefined;

  /**
   * The name of the experiment.
   *
   * @public
   */
  ExperimentName?: string | undefined;

  /**
   * The name of the experiment as displayed. If `DisplayName` isn't specified, `ExperimentName` is displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The source of the experiment.
   *
   * @public
   */
  ExperimentSource?: ExperimentSource | undefined;

  /**
   * When the experiment was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * When the experiment was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ExtendTrainingPlanRequest {
  /**
   * The unique identifier of the extension offering to purchase. You can retrieve this ID from the `TrainingPlanExtensionOfferings` in the
   * response of the `SearchTrainingPlanOfferings` API.
   *
   * @public
   */
  TrainingPlanExtensionOfferingId: string | undefined;
}

/**
 * @public
 */
export interface ExtendTrainingPlanResponse {
  /**
   * The list of extensions for the training plan, including the newly created extension.
   *
   * @public
   */
  TrainingPlanExtensions: TrainingPlanExtension[] | undefined;
}

/**
 * A summary of an extension installed on a SageMaker HyperPod cluster.
 *
 * @public
 */
export interface ExtensionSummary {
  /**
   * The Amazon Resource Name (ARN) of the extension.
   *
   * @public
   */
  ExtensionArn: string | undefined;

  /**
   * The name of the extension.
   *
   * @public
   */
  ExtensionName: string | undefined;

  /**
   * The version of the extension.
   *
   * @public
   */
  ExtensionVersion: string | undefined;

  /**
   * The status of the extension. For the meaning of each status, see `ExtensionDetails`.
   *
   * @public
   */
  Status: ExtensionStatus | undefined;

  /**
   * The time when the extension was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;
}

/**
 * A version of an extension that you can install on a SageMaker HyperPod cluster.
 *
 * @public
 */
export interface ExtensionVersionSummary {
  /**
   * The version of the extension, in `MAJOR.MINOR.PATCH` format, for example `1.0.0`.
   *
   * @public
   */
  ExtensionVersion: string | undefined;
}

/**
 * The container for the metadata for Fail step.
 *
 * @public
 */
export interface FailStepMetadata {
  /**
   * A message that you define and then is processed and rendered by the Fail step when the error occurs.
   *
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * Amazon SageMaker Feature Store stores features in a collection called Feature Group. A Feature Group can be visualized as a table which
 * has rows, with a unique identifier for each row where each column in the table is a feature. In principle, a Feature Group is composed
 * of features and values per features.
 *
 * @public
 */
export interface FeatureGroup {
  /**
   * The Amazon Resource Name (ARN) of a `FeatureGroup`.
   *
   * @public
   */
  FeatureGroupArn?: string | undefined;

  /**
   * The name of the `FeatureGroup`.
   *
   * @public
   */
  FeatureGroupName?: string | undefined;

  /**
   * The name of the `Feature` whose value uniquely identifies a `Record` defined in the `FeatureGroup` `FeatureDefinitions`.
   *
   * @public
   */
  RecordIdentifierFeatureName?: string | undefined;

  /**
   * The name of the feature that stores the `EventTime` of a Record in a `FeatureGroup`.
   *
   * A `EventTime` is point in time when a new event occurs that corresponds to the creation or update of a `Record` in `FeatureGroup`. All
   * `Records` in the `FeatureGroup` must have a corresponding `EventTime`.
   *
   * @public
   */
  EventTimeFeatureName?: string | undefined;

  /**
   * A list of `Feature`s. Each `Feature` must include a `FeatureName` and a `FeatureType`.
   *
   * Valid `FeatureType`s are `Integral`, `Fractional` and `String`.
   *
   * `FeatureName`s cannot be any of the following: `is_deleted`, `write_time`, `api_invocation_time`.
   *
   * You can create up to 2,500 `FeatureDefinition`s per `FeatureGroup`.
   *
   * @public
   */
  FeatureDefinitions?: FeatureDefinition[] | undefined;

  /**
   * The time a `FeatureGroup` was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * A timestamp indicating the last time you updated the feature group.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Use this to specify the Amazon Web Services Key Management Service (KMS) Key ID, or `KMSKeyId`, for at rest data encryption. You can
   * turn `OnlineStore` on or off by specifying the `EnableOnlineStore` flag at General Assembly.
   *
   * The default value is `False`.
   *
   * @public
   */
  OnlineStoreConfig?: OnlineStoreConfig | undefined;

  /**
   * The configuration of an `OfflineStore`.
   *
   * Provide an `OfflineStoreConfig` in a request to `CreateFeatureGroup` to create an `OfflineStore`.
   *
   * To encrypt an `OfflineStore` using at rest data encryption, specify Amazon Web Services Key Management Service (KMS) key ID, or
   * `KMSKeyId`, in `S3StorageConfig`.
   *
   * @public
   */
  OfflineStoreConfig?: OfflineStoreConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM execution role used to create the feature group.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * A `FeatureGroup` status.
   *
   * @public
   */
  FeatureGroupStatus?: FeatureGroupStatus | undefined;

  /**
   * The status of `OfflineStore`.
   *
   * @public
   */
  OfflineStoreStatus?: OfflineStoreStatus | undefined;

  /**
   * A value that indicates whether the feature group was updated successfully.
   *
   * @public
   */
  LastUpdateStatus?: LastUpdateStatus | undefined;

  /**
   * The reason that the `FeatureGroup` failed to be replicated in the `OfflineStore`. This is failure may be due to a failure to create a
   * `FeatureGroup` in or delete a `FeatureGroup` from the `OfflineStore`.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * A free form description of a `FeatureGroup`.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Tags used to define a `FeatureGroup`.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * The name, ARN, `CreationTime`, `FeatureGroup` values, `LastUpdatedTime` and `EnableOnlineStorage` status of a `FeatureGroup`.
 *
 * @public
 */
export interface FeatureGroupSummary {
  /**
   * The name of `FeatureGroup`.
   *
   * @public
   */
  FeatureGroupName: string | undefined;

  /**
   * Unique identifier for the `FeatureGroup`.
   *
   * @public
   */
  FeatureGroupArn: string | undefined;

  /**
   * A timestamp indicating the time of creation time of the `FeatureGroup`.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The status of a FeatureGroup. The status can be any of the following: `Creating`, `Created`, `CreateFail`, `Deleting` or `DetailFail`.
   *
   * @public
   */
  FeatureGroupStatus?: FeatureGroupStatus | undefined;

  /**
   * Notifies you if replicating data into the `OfflineStore` has failed. Returns either: `Active` or `Blocked`.
   *
   * @public
   */
  OfflineStoreStatus?: OfflineStoreStatus | undefined;
}

/**
 * The metadata for a feature. It can either be metadata that you specify, or metadata that is updated automatically.
 *
 * @public
 */
export interface FeatureMetadata {
  /**
   * The Amazon Resource Number (ARN) of the feature group.
   *
   * @public
   */
  FeatureGroupArn?: string | undefined;

  /**
   * The name of the feature group containing the feature.
   *
   * @public
   */
  FeatureGroupName?: string | undefined;

  /**
   * The name of feature.
   *
   * @public
   */
  FeatureName?: string | undefined;

  /**
   * The data type of the feature.
   *
   * @public
   */
  FeatureType?: FeatureType | undefined;

  /**
   * A timestamp indicating when the feature was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * A timestamp indicating when the feature was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * An optional description that you specify to better describe the feature.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Optional key-value pairs that you specify to better describe the feature.
   *
   * @public
   */
  Parameters?: FeatureParameter[] | undefined;
}

/**
 * A conditional statement for a search expression that includes a resource property, a Boolean operator, and a value. Resources that
 * match the statement are returned in the results from the
 * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API.
 *
 * If you specify a `Value`, but not an `Operator`, SageMaker uses the equals operator.
 *
 * In search, there are several property types:
 *
 * - **Metrics**
 *
 *   To define a metric filter, enter a value using the form `"Metrics.<name>"`, where `<name>` is a metric name. For example, the
 *   following filter searches for training jobs with an `"accuracy"` metric greater than `"0.9"`:
 *
 *   `\{`
 *
 *   `"Name": "Metrics.accuracy",`
 *
 *   `"Operator": "GreaterThan",`
 *
 *   `"Value": "0.9"`
 *
 *   `\}`
 *
 * - **HyperParameters**
 *
 *   To define a hyperparameter filter, enter a value with the form `"HyperParameters.<name>"`. Decimal hyperparameter values are treated
 *   as a decimal in a comparison if the specified `Value` is also a decimal value. If the specified `Value` is an integer, the decimal
 *   hyperparameter values are treated as integers. For example, the following filter is satisfied by training jobs with a
 *   `"learning_rate"` hyperparameter that is less than `"0.5"`:
 *
 *   `\{`
 *
 *   `"Name": "HyperParameters.learning_rate",`
 *
 *   `"Operator": "LessThan",`
 *
 *   `"Value": "0.5"`
 *
 *   `\}`
 *
 * - **Tags**
 *
 *   To define a tag filter, enter a value with the form `Tags.<key>`.
 *
 * @public
 */
export interface Filter {
  /**
   * A resource property name. For example, `TrainingJobName`. For valid property names, see
   * [SearchRecord](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_SearchRecord.html). You must specify a valid property for
   * the resource.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A Boolean binary operator that is used to evaluate the filter. The operator field contains one of the following values:
   *
   * - **Equals**
   *
   *   The value of `Name` equals `Value`.
   *
   * - **NotEquals**
   *
   *   The value of `Name` doesn't equal `Value`.
   *
   * - **Exists**
   *
   *   The `Name` property exists.
   *
   * - **NotExists**
   *
   *   The `Name` property does not exist.
   *
   * - **GreaterThan**
   *
   *   The value of `Name` is greater than `Value`. Not supported for text properties.
   *
   * - **GreaterThanOrEqualTo**
   *
   *   The value of `Name` is greater than or equal to `Value`. Not supported for text properties.
   *
   * - **LessThan**
   *
   *   The value of `Name` is less than `Value`. Not supported for text properties.
   *
   * - **LessThanOrEqualTo**
   *
   *   The value of `Name` is less than or equal to `Value`. Not supported for text properties.
   *
   * - **In**
   *
   *   The value of `Name` is one of the comma delimited strings in `Value`. Only supported for text properties.
   *
   * - **Contains**
   *
   *   The value of `Name` contains the string `Value`. Only supported for text properties.
   *
   *   A `SearchExpression` can include the `Contains` operator multiple times when the value of `Name` is one of the following:
   *
   *   - `Experiment.DisplayName`
   *   - `Experiment.ExperimentName`
   *   - `Experiment.Tags`
   *   - `Trial.DisplayName`
   *   - `Trial.TrialName`
   *   - `Trial.Tags`
   *   - `TrialComponent.DisplayName`
   *   - `TrialComponent.TrialComponentName`
   *   - `TrialComponent.Tags`
   *   - `TrialComponent.InputArtifacts`
   *   - `TrialComponent.OutputArtifacts`
   *
   *   A `SearchExpression` can include only one `Contains` operator for all other values of `Name`. In these cases, if you include multiple
   *   `Contains` operators in the `SearchExpression`, the result is the following error message:
   *   "`'CONTAINS' operator usage limit of 1 exceeded.`"
   *
   * @public
   */
  Operator?: Operator | undefined;

  /**
   * A value used with `Name` and `Operator` to determine which resources satisfy the filter's condition. For numerical properties, `Value`
   * must be an integer or floating-point decimal. For timestamp properties, `Value` must be an ISO 8601 date-time string of the following
   * format: `YYYY-mm-dd'T'HH:MM:SS`.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Contains summary information about the flow definition.
 *
 * @public
 */
export interface FlowDefinitionSummary {
  /**
   * The name of the flow definition.
   *
   * @public
   */
  FlowDefinitionName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the flow definition.
   *
   * @public
   */
  FlowDefinitionArn: string | undefined;

  /**
   * The status of the flow definition. Valid values:
   *
   * @public
   */
  FlowDefinitionStatus: FlowDefinitionStatus | undefined;

  /**
   * The timestamp when SageMaker created the flow definition.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The reason why the flow definition creation failed. A failure reason is returned only when the flow definition status is `Failed`.
   *
   * @public
   */
  FailureReason?: string | undefined;
}

/**
 * The result of the selector that identifies an iteration of a ForEach step.
 *
 * @public
 */
export interface ForEachSelectorResult {
  /**
   * The name of the step associated with the iteration.
   *
   * @public
   */
  StepName?: string | undefined;

  /**
   * The index of the iteration within the ForEach step.
   *
   * @public
   */
  Index?: number | undefined;
}

/**
 * The status, the iteration-step counts, and the selector information for a ForEach step execution.
 *
 * @public
 */
export interface ForEachStepMetadata {
  /**
   * The status of the ForEach step execution.
   *
   * @public
   */
  Status?: ForEachStatus | undefined;

  /**
   * The number of input items that the ForEach step iterates over.
   *
   * @public
   */
  InputItemCount?: number | undefined;

  /**
   * The total number of steps generated across all iterations of the ForEach step.
   *
   * @public
   */
  TotalStepCount?: number | undefined;

  /**
   * The number of iteration steps that completed successfully.
   *
   * @public
   */
  SucceededStepCount?: number | undefined;

  /**
   * The number of iteration steps that failed.
   *
   * @public
   */
  FailedStepCount?: number | undefined;

  /**
   * The number of iteration steps that were stopped.
   *
   * @public
   */
  StoppedStepCount?: number | undefined;

  /**
   * Identifies the body step and iteration selected within the ForEach step.
   *
   * @public
   */
  Selector?: ForEachSelectorResult | undefined;
}

/**
 * @public
 */
export interface GetCandidateRequest {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard that the candidate belongs to.
   *
   * @public
   */
  LeaderboardArn: string | undefined;

  /**
   * The ID of the candidate.
   *
   * @public
   */
  CandidateId: string | undefined;
}

/**
 * @public
 */
export interface GetCandidateResponse {
  /**
   * The ID of the candidate.
   *
   * @public
   */
  CandidateId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the leaderboard that the candidate belongs to.
   *
   * @public
   */
  LeaderboardArn?: string | undefined;

  /**
   * The display name of the candidate.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The labels of the candidate.
   *
   * @public
   */
  Labels?: Record<string, string> | undefined;

  /**
   * The configuration that identifies the candidate.
   *
   * @public
   */
  CandidateConfig?: LeaderboardCandidateConfig | undefined;

  /**
   * All of the evaluation metrics that were added to the candidate, grouped by evaluation criterion.
   *
   * @public
   */
  EvaluationResults?: LeaderboardEvaluationResult[] | undefined;

  /**
   * When the candidate was added to the leaderboard.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * When the candidate was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetCapacityReservationUsageRequest {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker Capacity Reservation. The ARN has the format
   * `arn:aws:sagemaker:region:account-id:sm-capacity-reservation/smcr-id`.
   *
   * @public
   */
  SMCapacityReservationArn: string | undefined;

  /**
   * The maximum number of results to return in the response. If more results are available, the response includes a `NextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous response was truncated, the response includes a `NextToken` value. To retrieve the next set of results, use that token
   * in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetCapacityReservationUsageResponse {
  /**
   * The ID of the SageMaker Capacity Reservation. The ID is the last part of the ARN and starts with `smcr-`.
   *
   * @public
   */
  SMCapacityReservationId: string | undefined;

  /**
   * The number of instances in the SageMaker Capacity Reservation.
   *
   * @public
   */
  TotalInstanceCount: number | undefined;

  /**
   * The number of instances in the SageMaker Capacity Reservation that are not in use.
   *
   * @public
   */
  AvailableInstanceCount: number | undefined;

  /**
   * The time when SageMaker AI last refreshed the usage counts in this response.
   *
   * @public
   */
  LastRefreshTime: Date | undefined;

  /**
   * The instance usage for each account that uses instances from the SageMaker Capacity Reservation, sorted by account ID. Each account
   * appears at most once across all pages. The list is empty when no instances are in use.
   *
   * @public
   */
  InstanceUsageSet: CapacityReservationInstanceUsage[] | undefined;

  /**
   * If the response is truncated, SageMaker AI returns this token. To retrieve the next set of results, use this token in your next
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetDeviceFleetReportRequest {
  /**
   * The name of the fleet.
   *
   * @public
   */
  DeviceFleetName: string | undefined;
}

/**
 * @public
 */
export interface GetDeviceFleetReportResponse {
  /**
   * The Amazon Resource Name (ARN) of the device.
   *
   * @public
   */
  DeviceFleetArn: string | undefined;

  /**
   * The name of the fleet.
   *
   * @public
   */
  DeviceFleetName: string | undefined;

  /**
   * The output configuration for storing sample data collected by the fleet.
   *
   * @public
   */
  OutputConfig?: EdgeOutputConfig | undefined;

  /**
   * Description of the fleet.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Timestamp of when the report was generated.
   *
   * @public
   */
  ReportGenerated?: Date | undefined;

  /**
   * Status of devices.
   *
   * @public
   */
  DeviceStats?: DeviceStats | undefined;

  /**
   * The versions of Edge Manager agent deployed on the fleet.
   *
   * @public
   */
  AgentVersions?: AgentVersion[] | undefined;

  /**
   * Status of model on device.
   *
   * @public
   */
  ModelStats?: EdgeModelStat[] | undefined;
}

/**
 * @public
 */
export interface GetEndpointPolicyRequest {
  /**
   * The name of the endpoint. The endpoint must be in your account and in the current Amazon Web Services Region.
   *
   * @public
   */
  EndpointName: string | undefined;
}

/**
 * @public
 */
export interface GetEndpointPolicyResponse {
  /**
   * The name of the endpoint.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the endpoint.
   *
   * @public
   */
  EndpointArn?: string | undefined;

  /**
   * The endpoint policy, as a JSON policy document.
   *
   * @public
   */
  ResourcePolicy?: string | undefined;
}

/**
 * @public
 */
export interface GetLeaderboardRequest {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface GetLeaderboardResponse {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the leaderboard.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The type of the leaderboard.
   *
   * @public
   */
  Type?: LeaderboardType | undefined;

  /**
   * The description of the leaderboard.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The metrics that you specified for the leaderboard when you created it, grouped by evaluation criterion.
   *
   * @public
   */
  RequiredMetrics?: LeaderboardRequiredMetric[] | undefined;

  /**
   * `GetLeaderboard` doesn't return this field. To get the tags of a leaderboard, use `ListTags`.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * When the leaderboard was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetLineageGroupPolicyRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the lineage group.
   *
   * @public
   */
  LineageGroupName: string | undefined;
}

/**
 * @public
 */
export interface GetLineageGroupPolicyResponse {
  /**
   * The Amazon Resource Name (ARN) of the lineage group.
   *
   * @public
   */
  LineageGroupArn?: string | undefined;

  /**
   * The resource policy that gives access to the lineage group in another account.
   *
   * @public
   */
  ResourcePolicy?: string | undefined;
}

/**
 * @public
 */
export interface GetModelMonitorConfigRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the model monitor configuration. Specify one of the following:
   *
   * - The name of the model monitor configuration.
   * - The Amazon Resource Name (ARN) of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigNameOrArn: string | undefined;
}

/**
 * @public
 */
export interface GetModelMonitorConfigResponse {
  /**
   * The Amazon Resource Name (ARN) of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigArn: string | undefined;

  /**
   * The name of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigName: string | undefined;

  /**
   * The source that the model monitor configuration monitors.
   *
   * @public
   */
  MonitoringSource: MonitoringSource | undefined;

  /**
   * The evaluation monitoring settings. This field is present for an evaluation monitor.
   *
   * @public
   */
  EvaluationConfig?: EvaluationConfig | undefined;

  /**
   * The schedule on which the model monitor configuration runs.
   *
   * @public
   */
  ScheduleConfig: ModelMonitorScheduleConfig | undefined;

  /**
   * The status of the model monitor configuration.
   *
   * @public
   */
  Status: ModelMonitorConfigStatus | undefined;

  /**
   * Details about the failure, if the status of the model monitor configuration is `Failed` or `DeleteFailed`.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * The version of the model monitor configuration. The version increments each time you update the configuration, so you can trace results
   * to the configuration that produced them.
   *
   * @public
   */
  Version?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that the model monitor configuration uses.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The date and time that the model monitor configuration was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the model monitor configuration was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetModelMonitorExecutionRequest {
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
   * The date and time that the execution was scheduled to run.
   *
   * @public
   */
  ScheduledAt: Date | undefined;
}

/**
 * The invocation counts for one scorer in an execution.
 *
 * @public
 */
export interface ModelMonitorScorerStat {
  /**
   * The Amazon Resource Name (ARN) of the evaluator.
   *
   * @public
   */
  EvaluatorArn?: string | undefined;

  /**
   * The number of scorer invocations that ran.
   *
   * @public
   */
  ScorerInvocationsRun?: number | undefined;

  /**
   * The number of scorer invocations that succeeded.
   *
   * @public
   */
  ScorerInvocationsSucceeded?: number | undefined;

  /**
   * The number of scorer invocations that failed.
   *
   * @public
   */
  ScorerInvocationsFailed?: number | undefined;

  /**
   * The kind of failure, if the scorer's invocations failed.
   *
   * @public
   */
  FailureKind?: string | undefined;
}

/**
 * @public
 */
export interface GetModelMonitorExecutionResponse {
  /**
   * The Amazon Resource Name (ARN) of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigArn: string | undefined;

  /**
   * The name of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigName: string | undefined;

  /**
   * The version of the model monitor configuration that the execution used.
   *
   * @public
   */
  ConfigVersion?: number | undefined;

  /**
   * The date and time that the execution was scheduled to run.
   *
   * @public
   */
  ScheduledAt: Date | undefined;

  /**
   * The date and time that the execution started.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The date and time that the execution ended.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The status of the execution.
   *
   * @public
   */
  Status: ModelMonitorExecutionStatus | undefined;

  /**
   * The reason that the execution failed, if it failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The reason that the execution produced no scored result. This field is absent when the execution produced a scored result.
   *
   * @public
   */
  ReasonCode?: ModelMonitorExecutionReasonCode | undefined;

  /**
   * The number of traces that the execution read.
   *
   * @public
   */
  TracesRead?: number | undefined;

  /**
   * The number of traces that the execution sampled.
   *
   * @public
   */
  TracesSampled?: number | undefined;

  /**
   * The number of scorers that the execution used.
   *
   * @public
   */
  ScorerCount?: number | undefined;

  /**
   * The number of scorer invocations that ran.
   *
   * @public
   */
  ScorerInvocationsRun?: number | undefined;

  /**
   * The number of scorer invocations that succeeded.
   *
   * @public
   */
  ScorerInvocationsSucceeded?: number | undefined;

  /**
   * The number of scorer invocations that failed.
   *
   * @public
   */
  ScorerInvocationsFailed?: number | undefined;

  /**
   * The invocation counts for each scorer in the execution.
   *
   * @public
   */
  PerScorer?: ModelMonitorScorerStat[] | undefined;

  /**
   * The version of the Eval Criteria that the execution used.
   *
   * @public
   */
  EvalCriteriaVersion?: string | undefined;
}

/**
 * @public
 */
export interface GetModelPackageGroupPolicyInput {
  /**
   * The name of the model group for which to get the resource policy.
   *
   * @public
   */
  ModelPackageGroupName: string | undefined;
}

/**
 * @public
 */
export interface GetModelPackageGroupPolicyOutput {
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
export interface GetSagemakerServicecatalogPortfolioStatusInput {}

/**
 * @public
 */
export interface GetSagemakerServicecatalogPortfolioStatusOutput {
  /**
   * Whether Service Catalog is enabled or disabled in SageMaker.
   *
   * @public
   */
  Status?: SagemakerServicecatalogStatus | undefined;
}

/**
 * An object where you specify the anticipated traffic pattern for an endpoint.
 *
 * @public
 */
export interface ScalingPolicyObjective {
  /**
   * The minimum number of expected requests to your endpoint per minute.
   *
   * @public
   */
  MinInvocationsPerMinute?: number | undefined;

  /**
   * The maximum number of expected requests to your endpoint per minute.
   *
   * @public
   */
  MaxInvocationsPerMinute?: number | undefined;
}

/**
 * @public
 */
export interface GetScalingConfigurationRecommendationRequest {
  /**
   * The name of a previously completed Inference Recommender job.
   *
   * @public
   */
  InferenceRecommendationsJobName: string | undefined;

  /**
   * The recommendation ID of a previously completed inference recommendation. This ID should come from one of the recommendations returned
   * by the job specified in the `InferenceRecommendationsJobName` field.
   *
   * Specify either this field or the `EndpointName` field.
   *
   * @public
   */
  RecommendationId?: string | undefined;

  /**
   * The name of an endpoint benchmarked during a previously completed inference recommendation job. This name should come from one of the
   * recommendations returned by the job specified in the `InferenceRecommendationsJobName` field.
   *
   * Specify either this field or the `RecommendationId` field.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * The percentage of how much utilization you want an instance to use before autoscaling. The default value is 50%.
   *
   * @public
   */
  TargetCpuUtilizationPerCore?: number | undefined;

  /**
   * An object where you specify the anticipated traffic pattern for an endpoint.
   *
   * @public
   */
  ScalingPolicyObjective?: ScalingPolicyObjective | undefined;
}

/**
 * The metric for a scaling policy.
 *
 * @public
 */
export interface ScalingPolicyMetric {
  /**
   * The number of invocations sent to a model, normalized by `InstanceCount` in each ProductionVariant. `1/numberOfInstances` is sent as
   * the value on each request, where `numberOfInstances` is the number of active instances for the ProductionVariant behind the endpoint at
   * the time of the request.
   *
   * @public
   */
  InvocationsPerInstance?: number | undefined;

  /**
   * The interval of time taken by a model to respond as viewed from SageMaker. This interval includes the local communication times taken
   * to send the request and to fetch the response from the container of a model and the time taken to complete the inference in the
   * container.
   *
   * @public
   */
  ModelLatency?: number | undefined;
}

/**
 * @public
 */
export interface GetScalingConfigurationRecommendationResponse {
  /**
   * The name of a previously completed Inference Recommender job.
   *
   * @public
   */
  InferenceRecommendationsJobName?: string | undefined;

  /**
   * The recommendation ID of a previously completed inference recommendation.
   *
   * @public
   */
  RecommendationId?: string | undefined;

  /**
   * The name of an endpoint benchmarked during a previously completed Inference Recommender job.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * The percentage of how much utilization you want an instance to use before autoscaling, which you specified in the request. The default
   * value is 50%.
   *
   * @public
   */
  TargetCpuUtilizationPerCore?: number | undefined;

  /**
   * An object representing the anticipated traffic pattern for an endpoint that you specified in the request.
   *
   * @public
   */
  ScalingPolicyObjective?: ScalingPolicyObjective | undefined;

  /**
   * An object with a list of metrics that were benchmarked during the previously completed Inference Recommender job.
   *
   * @public
   */
  Metric?: ScalingPolicyMetric | undefined;

  /**
   * An object with the recommended values for you to specify when creating an autoscaling policy.
   *
   * @public
   */
  DynamicScalingConfiguration?: DynamicScalingConfiguration | undefined;
}

/**
 * Part of the `SuggestionQuery` type. Specifies a hint for retrieving property names that begin with the specified text.
 *
 * @public
 */
export interface PropertyNameQuery {
  /**
   * Text that begins a property's name.
   *
   * @public
   */
  PropertyNameHint: string | undefined;
}

/**
 * Specified in the [GetSearchSuggestions](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_GetSearchSuggestions.html)
 * request. Limits the property names that are included in the response.
 *
 * @public
 */
export interface SuggestionQuery {
  /**
   * Defines a property name hint. Only property names that begin with the specified hint are included in the response.
   *
   * @public
   */
  PropertyNameQuery?: PropertyNameQuery | undefined;
}

/**
 * @public
 */
export interface GetSearchSuggestionsRequest {
  /**
   * The name of the SageMaker resource to search for.
   *
   * @public
   */
  Resource: ResourceType | undefined;

  /**
   * Limits the property names that are included in the response.
   *
   * @public
   */
  SuggestionQuery?: SuggestionQuery | undefined;
}

/**
 * A property name returned from a `GetSearchSuggestions` call that specifies a value in the `PropertyNameQuery` field.
 *
 * @public
 */
export interface PropertyNameSuggestion {
  /**
   * A suggested property name based on what you entered in the search textbox in the SageMaker console.
   *
   * @public
   */
  PropertyName?: string | undefined;
}

/**
 * @public
 */
export interface GetSearchSuggestionsResponse {
  /**
   * A list of property names for a `Resource` that match a `SuggestionQuery`.
   *
   * @public
   */
  PropertyNameSuggestions?: PropertyNameSuggestion[] | undefined;
}

/**
 * Specifies configuration details for a Git repository when the repository is updated.
 *
 * @public
 */
export interface GitConfigForUpdate {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that contains the credentials used to access the git
   * repository. The secret must have a staging label of `AWSCURRENT` and must be in the following format:
   *
   * `\{"username": UserName, "password": Password\}`
   *
   * @public
   */
  SecretArn?: string | undefined;
}

/**
 * A filter for `ListGlobalInferenceGateways`. The filter matches the global inference gateways whose
 * attribute named by `Name` equals `Value`.
 * @public
 */
export interface GlobalInferenceGatewayFilter {
  /**
   * The attribute to filter global inference gateways on. The only supported value is `Status`.
   *
   * @public
   */
  Name: GlobalInferenceGatewayFilterName | undefined;

  /**
   * The value to match. For the `Status` filter, specify a global inference gateway status.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * A filter for `ListInferenceGateways`. The filter matches the in-cluster inference gateways whose
 * attribute named by `Name` equals `Value`.
 * @public
 */
export interface GlobalInferenceGatewayMemberFilter {
  /**
   * The attribute to filter in-cluster inference gateways on. Supported values are `Status` and `ClusterArn`.
   *
   * @public
   */
  Name: GlobalInferenceGatewayMemberFilterName | undefined;

  /**
   * The value to match. For the `Status` filter, specify a status of an in-cluster inference gateway. For the `ClusterArn` filter, specify
   * the Amazon Resource Name (ARN) of a SageMaker HyperPod cluster.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * Summary information about an in-cluster inference gateway in a global inference gateway, including
 * its status.
 * @public
 */
export interface GlobalInferenceGatewayMemberSummary {
  /**
   * The name of the `InferenceGatewayConfig` resource that defines the in-cluster inference gateway.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The Kubernetes namespace of the in-cluster inference gateway.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster that runs the in-cluster inference gateway.
   *
   * @public
   */
  ClusterArn: string | undefined;

  /**
   * The status of the in-cluster inference gateway in the global inference gateway. This status describes the membership in the global
   * inference gateway, not the health of the in-cluster inference gateway.
   *
   * @public
   */
  Status?: GlobalInferenceGatewayMemberStatus | undefined;

  /**
   * The reason that adding or removing the in-cluster inference gateway failed. This value is set
   * only when the status is `FAILED`.
   * @public
   */
  FailureReason?: string | undefined;
}

/**
 * Summary information about a global inference gateway.
 *
 * @public
 */
export interface GlobalInferenceGatewaySummary {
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
   * The time when the global inference gateway was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;
}

/**
 * Contains information about a hub content resource, including its name, version, type, associated documents, dependencies, and status,
 * as returned by a search result.
 *
 * @public
 */
export interface HubContent {
  /**
   * The name of the hub content.
   *
   * @public
   */
  HubContentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the hub content.
   *
   * @public
   */
  HubContentArn: string | undefined;

  /**
   * The version of the hub content.
   *
   * @public
   */
  HubContentVersion: string | undefined;

  /**
   * The type of hub content.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The document schema version for the hub content.
   *
   * @public
   */
  DocumentSchemaVersion: string | undefined;

  /**
   * The name of the hub that contains the content.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the hub that contains the content.
   *
   * @public
   */
  HubArn: string | undefined;

  /**
   * The display name of the hub content.
   *
   * @public
   */
  HubContentDisplayName?: string | undefined;

  /**
   * A description of the hub content.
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
   * The hub content document that describes information about the hub content such as type, associated containers, scripts, and more.
   *
   * @public
   */
  HubContentDocument?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the public hub content.
   *
   * @public
   */
  SageMakerPublicHubContentArn?: string | undefined;

  /**
   * The minimum version of the hub content.
   *
   * @public
   */
  ReferenceMinVersion?: string | undefined;

  /**
   * The support status of the hub content.
   *
   * @public
   */
  SupportStatus?: HubContentSupportStatus | undefined;

  /**
   * The searchable keywords for the hub content.
   *
   * @public
   */
  HubContentSearchKeywords?: string[] | undefined;

  /**
   * The location of any dependencies that the hub content has, such as scripts, model artifacts, datasets, or notebooks.
   *
   * @public
   */
  HubContentDependencies?: HubContentDependency[] | undefined;

  /**
   * The status of the hub content.
   *
   * @public
   */
  HubContentStatus: HubContentStatus | undefined;

  /**
   * The failure reason if importing hub content failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The date and time that hub content was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The last modified time of the hub content.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Information about the user who created the hub content.
   *
   * @public
   */
  CreatedBy?: UserContext | undefined;

  /**
   * Information about the user who last modified the hub content.
   *
   * @public
   */
  LastModifiedBy?: UserContext | undefined;

  /**
   * Any tags associated with the hub content.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Information about hub content.
 *
 * @public
 */
export interface HubContentInfo {
  /**
   * The name of the hub content.
   *
   * @public
   */
  HubContentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the hub content.
   *
   * @public
   */
  HubContentArn: string | undefined;

  /**
   * The ARN of the public hub content.
   *
   * @public
   */
  SageMakerPublicHubContentArn?: string | undefined;

  /**
   * The version of the hub content.
   *
   * @public
   */
  HubContentVersion: string | undefined;

  /**
   * The type of hub content.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The version of the hub content document schema.
   *
   * @public
   */
  DocumentSchemaVersion: string | undefined;

  /**
   * The display name of the hub content.
   *
   * @public
   */
  HubContentDisplayName?: string | undefined;

  /**
   * A description of the hub content.
   *
   * @public
   */
  HubContentDescription?: string | undefined;

  /**
   * The support status of the hub content.
   *
   * @public
   */
  SupportStatus?: HubContentSupportStatus | undefined;

  /**
   * The searchable keywords for the hub content.
   *
   * @public
   */
  HubContentSearchKeywords?: string[] | undefined;

  /**
   * The status of the hub content.
   *
   * @public
   */
  HubContentStatus: HubContentStatus | undefined;

  /**
   * The date and time that the hub content was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time when the hub content was originally created, before any updates or revisions.
   *
   * @public
   */
  OriginalCreationTime?: Date | undefined;
}

/**
 * The hub and the hub content that a HubContent step imported.
 *
 * @public
 */
export interface HubContentStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the hub that the step imported the content into.
   *
   * @public
   */
  HubArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the hub content that was imported by this step execution.
   *
   * @public
   */
  HubContentArn?: string | undefined;
}

/**
 * Information about a hub.
 *
 * @public
 */
export interface HubInfo {
  /**
   * The name of the hub.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the hub.
   *
   * @public
   */
  HubArn: string | undefined;

  /**
   * The display name of the hub.
   *
   * @public
   */
  HubDisplayName?: string | undefined;

  /**
   * A description of the hub.
   *
   * @public
   */
  HubDescription?: string | undefined;

  /**
   * The searchable keywords for the hub.
   *
   * @public
   */
  HubSearchKeywords?: string[] | undefined;

  /**
   * The status of the hub.
   *
   * @public
   */
  HubStatus: HubStatus | undefined;

  /**
   * The date and time that the hub was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time that the hub was last modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;
}

/**
 * Container for human task user interface information.
 *
 * @public
 */
export interface HumanTaskUiSummary {
  /**
   * The name of the human task user interface.
   *
   * @public
   */
  HumanTaskUiName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the human task user interface.
   *
   * @public
   */
  HumanTaskUiArn: string | undefined;

  /**
   * A timestamp when SageMaker created the human task user interface.
   *
   * @public
   */
  CreationTime: Date | undefined;
}

/**
 * An entity returned by the [SearchRecord](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_SearchRecord.html) API
 * containing the properties of a hyperparameter tuning job.
 *
 * @public
 */
export interface HyperParameterTuningJobSearchEntity {
  /**
   * The name of a hyperparameter tuning job.
   *
   * @public
   */
  HyperParameterTuningJobName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a hyperparameter tuning job.
   *
   * @public
   */
  HyperParameterTuningJobArn?: string | undefined;

  /**
   * Configures a hyperparameter tuning job.
   *
   * @public
   */
  HyperParameterTuningJobConfig?: HyperParameterTuningJobConfig | undefined;

  /**
   * Defines the training jobs launched by a hyperparameter tuning job.
   *
   * @public
   */
  TrainingJobDefinition?: HyperParameterTrainingJobDefinition | undefined;

  /**
   * The job definitions included in a hyperparameter tuning job.
   *
   * @public
   */
  TrainingJobDefinitions?: HyperParameterTrainingJobDefinition[] | undefined;

  /**
   * The status of a hyperparameter tuning job.
   *
   * @public
   */
  HyperParameterTuningJobStatus?: HyperParameterTuningJobStatus | undefined;

  /**
   * The time that a hyperparameter tuning job was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time that a hyperparameter tuning job ended.
   *
   * @public
   */
  HyperParameterTuningEndTime?: Date | undefined;

  /**
   * The time that a hyperparameter tuning job was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The numbers of training jobs launched by a hyperparameter tuning job, categorized by status.
   *
   * @public
   */
  TrainingJobStatusCounters?: TrainingJobStatusCounters | undefined;

  /**
   * Specifies the number of training jobs that this hyperparameter tuning job launched, categorized by the status of their objective
   * metric. The objective metric status shows whether the final objective metric for the training job has been evaluated by the tuning job
   * and used in the hyperparameter tuning process.
   *
   * @public
   */
  ObjectiveStatusCounters?: ObjectiveStatusCounters | undefined;

  /**
   * The container for the summary information about a training job.
   *
   * @public
   */
  BestTrainingJob?: HyperParameterTrainingJobSummary | undefined;

  /**
   * The container for the summary information about a training job.
   *
   * @public
   */
  OverallBestTrainingJob?: HyperParameterTrainingJobSummary | undefined;

  /**
   * Specifies the configuration for a hyperparameter tuning job that uses one or more previous hyperparameter tuning jobs as a starting
   * point. The results of previous tuning jobs are used to inform which combinations of hyperparameters to search over in the new tuning
   * job.
   *
   * All training jobs launched by the new hyperparameter tuning job are evaluated by using the objective metric, and the training job that
   * performs the best is compared to the best training jobs from the parent tuning jobs. From these, the training job that performs the
   * best as measured by the objective metric is returned as the overall best training job.
   *
   * > **Note:** All training jobs launched by parent hyperparameter tuning jobs and the new hyperparameter tuning jobs count against the
   * > limit of training jobs for the tuning job.
   *
   * @public
   */
  WarmStartConfig?: HyperParameterTuningJobWarmStartConfig | undefined;

  /**
   * The error that was created when a hyperparameter tuning job failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * Information about either a current or completed hyperparameter tuning job.
   *
   * @public
   */
  TuningJobCompletionDetails?: HyperParameterTuningJobCompletionDetails | undefined;

  /**
   * The total amount of resources consumed by a hyperparameter tuning job.
   *
   * @public
   */
  ConsumedResources?: HyperParameterTuningJobConsumedResources | undefined;

  /**
   * The tags associated with a hyperparameter tuning job. For more information see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Provides summary information about a hyperparameter tuning job.
 *
 * @public
 */
export interface HyperParameterTuningJobSummary {
  /**
   * The name of the tuning job.
   *
   * @public
   */
  HyperParameterTuningJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the tuning job.
   *
   * @public
   */
  HyperParameterTuningJobArn: string | undefined;

  /**
   * The status of the tuning job.
   *
   * @public
   */
  HyperParameterTuningJobStatus: HyperParameterTuningJobStatus | undefined;

  /**
   * Specifies the search strategy hyperparameter tuning uses to choose which hyperparameters to evaluate at each iteration.
   *
   * @public
   */
  Strategy: HyperParameterTuningJobStrategyType | undefined;

  /**
   * The date and time that the tuning job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time that the tuning job ended.
   *
   * @public
   */
  HyperParameterTuningEndTime?: Date | undefined;

  /**
   * The date and time that the tuning job was modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The [TrainingJobStatusCounters](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_TrainingJobStatusCounters.html) object
   * that specifies the numbers of training jobs, categorized by status, that this tuning job launched.
   *
   * @public
   */
  TrainingJobStatusCounters: TrainingJobStatusCounters | undefined;

  /**
   * The [ObjectiveStatusCounters](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ObjectiveStatusCounters.html) object that
   * specifies the numbers of training jobs, categorized by objective metric status, that this tuning job launched.
   *
   * @public
   */
  ObjectiveStatusCounters: ObjectiveStatusCounters | undefined;

  /**
   * The [ResourceLimits](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ResourceLimits.html) object that specifies the
   * maximum number of training jobs and parallel training jobs allowed for this tuning job.
   *
   * @public
   */
  ResourceLimits?: ResourceLimits | undefined;
}

/**
 * A SageMaker AI image. A SageMaker AI image represents a set of container images that are derived from a common base container image.
 * Each of these container images is represented by a SageMaker AI `ImageVersion`.
 *
 * @public
 */
export interface Image {
  /**
   * When the image was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The description of the image.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The name of the image as displayed.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * When a create, update, or delete operation fails, the reason for the failure.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The ARN of the image.
   *
   * @public
   */
  ImageArn: string | undefined;

  /**
   * The name of the image.
   *
   * @public
   */
  ImageName: string | undefined;

  /**
   * The status of the image.
   *
   * @public
   */
  ImageStatus: ImageStatus | undefined;

  /**
   * When the image was last modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;
}

/**
 * A version of a SageMaker AI `Image`. A version represents an existing container image.
 *
 * @public
 */
export interface ImageVersion {
  /**
   * When the version was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * When a create or delete operation fails, the reason for the failure.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The ARN of the image the version is based on.
   *
   * @public
   */
  ImageArn: string | undefined;

  /**
   * The ARN of the version.
   *
   * @public
   */
  ImageVersionArn: string | undefined;

  /**
   * The status of the version.
   *
   * @public
   */
  ImageVersionStatus: ImageVersionStatus | undefined;

  /**
   * When the version was last modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The version number.
   *
   * @public
   */
  Version: number | undefined;
}

/**
 * @public
 */
export interface ImportHubContentRequest {
  /**
   * The name of the hub content to import.
   *
   * @public
   */
  HubContentName: string | undefined;

  /**
   * The version of the hub content to import.
   *
   * @public
   */
  HubContentVersion?: string | undefined;

  /**
   * The type of hub content to import.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The version of the hub content schema to import.
   *
   * @public
   */
  DocumentSchemaVersion: string | undefined;

  /**
   * The name of the hub to import content into.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The display name of the hub content to import.
   *
   * @public
   */
  HubContentDisplayName?: string | undefined;

  /**
   * A description of the hub content to import.
   *
   * @public
   */
  HubContentDescription?: string | undefined;

  /**
   * A string that provides a description of the hub content. This string can include links, tables, and standard markdown formating.
   *
   * @public
   */
  HubContentMarkdown?: string | undefined;

  /**
   * The hub content document that describes information about the hub content such as type, associated containers, scripts, and more.
   *
   * @public
   */
  HubContentDocument: string | undefined;

  /**
   * The status of the hub content resource.
   *
   * @public
   */
  SupportStatus?: HubContentSupportStatus | undefined;

  /**
   * The searchable keywords of the hub content.
   *
   * @public
   */
  HubContentSearchKeywords?: string[] | undefined;

  /**
   * Any tags associated with the hub content.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ImportHubContentResponse {
  /**
   * The ARN of the hub that the content was imported into.
   *
   * @public
   */
  HubArn: string | undefined;

  /**
   * The ARN of the hub content that was imported.
   *
   * @public
   */
  HubContentArn: string | undefined;
}

/**
 * The metadata of the inference component.
 *
 * @public
 */
export interface InferenceComponentMetadata {
  /**
   * The Amazon Resource Name (ARN) of the inference component.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * A summary of the properties of an inference component.
 *
 * @public
 */
export interface InferenceComponentSummary {
  /**
   * The time when the inference component was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the inference component.
   *
   * @public
   */
  InferenceComponentArn: string | undefined;

  /**
   * The name of the inference component.
   *
   * @public
   */
  InferenceComponentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the endpoint that hosts the inference component.
   *
   * @public
   */
  EndpointArn: string | undefined;

  /**
   * The name of the endpoint that hosts the inference component.
   *
   * @public
   */
  EndpointName: string | undefined;

  /**
   * The name of the production variant that hosts the inference component.
   *
   * @public
   */
  VariantName: string | undefined;

  /**
   * The status of the inference component.
   *
   * @public
   */
  InferenceComponentStatus?: InferenceComponentStatus | undefined;

  /**
   * The time when the inference component was last updated.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;
}

/**
 * Lists a summary of properties of an inference experiment.
 *
 * @public
 */
export interface InferenceExperimentSummary {
  /**
   * The name of the inference experiment.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The type of the inference experiment.
   *
   * @public
   */
  Type: InferenceExperimentType | undefined;

  /**
   * The duration for which the inference experiment ran or will run.
   *
   * The maximum duration that you can set for an inference experiment is 30 days.
   *
   * @public
   */
  Schedule?: InferenceExperimentSchedule | undefined;

  /**
   * The status of the inference experiment.
   *
   * @public
   */
  Status: InferenceExperimentStatus | undefined;

  /**
   * The error message for the inference experiment status result.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * The description of the inference experiment.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The timestamp at which the inference experiment was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The timestamp at which the inference experiment was completed.
   *
   * @public
   */
  CompletionTime?: Date | undefined;

  /**
   * The timestamp when you last modified the inference experiment.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The ARN of the IAM role that Amazon SageMaker can assume to access model artifacts and container images, and manage Amazon SageMaker
   * Inference endpoints for model deployment.
   *
   * @public
   */
  RoleArn?: string | undefined;
}

/**
 * A structure that contains a list of recommendation jobs.
 *
 * @public
 */
export interface InferenceRecommendationsJob {
  /**
   * The name of the job.
   *
   * @public
   */
  JobName: string | undefined;

  /**
   * The job description.
   *
   * @public
   */
  JobDescription: string | undefined;

  /**
   * The recommendation job type.
   *
   * @public
   */
  JobType: RecommendationJobType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the recommendation job.
   *
   * @public
   */
  JobArn: string | undefined;

  /**
   * The status of the job.
   *
   * @public
   */
  Status: RecommendationJobStatus | undefined;

  /**
   * A timestamp that shows when the job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * A timestamp that shows when the job completed.
   *
   * @public
   */
  CompletionTime?: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that enables Amazon SageMaker to perform tasks on your behalf.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * A timestamp that shows when the job was last modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * If the job fails, provides information why the job failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The name of the created model.
   *
   * @public
   */
  ModelName?: string | undefined;

  /**
   * The Amazon Simple Storage Service (Amazon S3) path where the sample payload is stored. This path must point to a single gzip compressed
   * tar archive (.tar.gz suffix).
   *
   * @public
   */
  SamplePayloadUrl?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a versioned model package.
   *
   * @public
   */
  ModelPackageVersionArn?: string | undefined;
}

/**
 * The details for a specific benchmark from an Inference Recommender job.
 *
 * @public
 */
export interface RecommendationJobInferenceBenchmark {
  /**
   * The metrics of recommendations.
   *
   * @public
   */
  Metrics?: RecommendationMetrics | undefined;

  /**
   * The metrics for an existing endpoint compared in an Inference Recommender job.
   *
   * @public
   */
  EndpointMetrics?: InferenceMetrics | undefined;

  /**
   * The endpoint configuration made by Inference Recommender during a recommendation job.
   *
   * @public
   */
  EndpointConfiguration?: EndpointOutputConfiguration | undefined;

  /**
   * Defines the model configuration. Includes the specification name and environment parameters.
   *
   * @public
   */
  ModelConfiguration: ModelConfiguration | undefined;

  /**
   * The reason why a benchmark failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * A timestamp that shows when the benchmark completed.
   *
   * @public
   */
  InvocationEndTime?: Date | undefined;

  /**
   * A timestamp that shows when the benchmark started.
   *
   * @public
   */
  InvocationStartTime?: Date | undefined;
}

/**
 * A returned array object for the `Steps` response field in the
 * [ListInferenceRecommendationsJobSteps](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListInferenceRecommendationsJobSteps.html)
 * API command.
 *
 * @public
 */
export interface InferenceRecommendationsJobStep {
  /**
   * The type of the subtask.
   *
   * `BENCHMARK`: Evaluate the performance of your model on different instance types.
   *
   * @public
   */
  StepType: RecommendationStepType | undefined;

  /**
   * The name of the Inference Recommender job.
   *
   * @public
   */
  JobName: string | undefined;

  /**
   * The current status of the benchmark.
   *
   * @public
   */
  Status: RecommendationJobStatus | undefined;

  /**
   * The details for a specific benchmark.
   *
   * @public
   */
  InferenceBenchmark?: RecommendationJobInferenceBenchmark | undefined;
}

/**
 * A summary of an inference router.
 *
 * @public
 */
export interface InferenceRouterSummary {
  /**
   * The name of the inference router.
   *
   * @public
   */
  InferenceRouterName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the inference router.
   *
   * @public
   */
  InferenceRouterArn: string | undefined;

  /**
   * The date and time that the inference router was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time that the inference router was last updated.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;
}

/**
 * The context for an iteration of a ForEach step.
 *
 * @public
 */
export interface IterationContext {
  /**
   * The name of the ForEach step that generated this iteration.
   *
   * @public
   */
  ParentStepName?: string | undefined;

  /**
   * The index of the iteration within the ForEach step.
   *
   * @public
   */
  Index?: number | undefined;

  /**
   * The input item that is being processed in this iteration.
   *
   * @public
   */
  Item?: string | undefined;
}

/**
 * The properties of a job returned by the [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API.
 *
 * @public
 */
export interface Job {
  /**
   * The name of the job.
   *
   * @public
   */
  JobName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the job.
   *
   * @public
   */
  JobArn?: string | undefined;

  /**
   * The ARN of the IAM role associated with the job.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The category of the job.
   *
   * @public
   */
  JobCategory?: JobCategory | undefined;

  /**
   * The schema version used for the job configuration document.
   *
   * @public
   */
  JobConfigSchemaVersion?: string | undefined;

  /**
   * The JSON configuration document for the job.
   *
   * @public
   */
  JobConfigDocument?: string | undefined;

  /**
   * The date and time that the job was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The date and time that the job was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The date and time that the job ended.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The current status of the job.
   *
   * @public
   */
  JobStatus?: JobStatus | undefined;

  /**
   * The detailed secondary status of the job, providing more granular information about the job's progress.
   *
   * @public
   */
  SecondaryStatus?: JobSecondaryStatus | undefined;

  /**
   * A list of secondary status transitions for the job, with timestamps and optional status messages.
   *
   * @public
   */
  SecondaryStatusTransitions?: JobSecondaryStatusTransition[] | undefined;

  /**
   * If the job failed, the reason it failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The tags associated with the job.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Provides summary information about a job configuration schema version.
 *
 * @public
 */
export interface JobConfigSchemaVersionSummary {
  /**
   * The version of the job configuration schema.
   *
   * @public
   */
  JobConfigSchemaVersion: string | undefined;
}

/**
 * Metadata for a SageMaker job step.
 *
 * @public
 */
export interface JobStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker job that was run by this step execution.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Provides summary information about a job, returned by the `ListJobs` operation. Use `DescribeJob` to get full details for a specific
 * job.
 *
 * @public
 */
export interface JobSummary {
  /**
   * The Amazon Resource Name (ARN) of the job.
   *
   * @public
   */
  JobArn: string | undefined;

  /**
   * The name of the job.
   *
   * @public
   */
  JobName: string | undefined;

  /**
   * The category of the job.
   *
   * @public
   */
  JobCategory: JobCategory | undefined;

  /**
   * The current status of the job.
   *
   * @public
   */
  JobStatus: JobStatus | undefined;

  /**
   * The secondary status of the job, providing more granular information about the job's progress. Secondary statuses may change between
   * releases.
   *
   * @public
   */
  JobSecondaryStatus: JobSecondaryStatus | undefined;

  /**
   * The date and time that the job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time that the job was last modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The date and time that the job ended.
   *
   * @public
   */
  EndTime?: Date | undefined;
}

/**
 * Provides counts for human-labeled tasks in the labeling job.
 *
 * @public
 */
export interface LabelCountersForWorkteam {
  /**
   * The total number of data objects labeled by a human worker.
   *
   * @public
   */
  HumanLabeled?: number | undefined;

  /**
   * The total number of data objects that need to be labeled by a human worker.
   *
   * @public
   */
  PendingHuman?: number | undefined;

  /**
   * The total number of tasks in the labeling job.
   *
   * @public
   */
  Total?: number | undefined;
}

/**
 * Provides summary information for a work team.
 *
 * @public
 */
export interface LabelingJobForWorkteamSummary {
  /**
   * The name of the labeling job that the work team is assigned to.
   *
   * @public
   */
  LabelingJobName?: string | undefined;

  /**
   * A unique identifier for a labeling job. You can use this to refer to a specific labeling job.
   *
   * @public
   */
  JobReferenceCode: string | undefined;

  /**
   * The Amazon Web Services account ID of the account used to start the labeling job.
   *
   * @public
   */
  WorkRequesterAccountId: string | undefined;

  /**
   * The date and time that the labeling job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * Provides information about the progress of a labeling job.
   *
   * @public
   */
  LabelCounters?: LabelCountersForWorkteam | undefined;

  /**
   * The configured number of workers per data object.
   *
   * @public
   */
  NumberOfHumanWorkersPerDataObject?: number | undefined;
}

/**
 * Provides summary information about a labeling job.
 *
 * @public
 */
export interface LabelingJobSummary {
  /**
   * The name of the labeling job.
   *
   * @public
   */
  LabelingJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) assigned to the labeling job when it was created.
   *
   * @public
   */
  LabelingJobArn: string | undefined;

  /**
   * The date and time that the job was created (timestamp).
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time that the job was last modified (timestamp).
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The current status of the labeling job.
   *
   * @public
   */
  LabelingJobStatus: LabelingJobStatus | undefined;

  /**
   * Counts showing the progress of the labeling job.
   *
   * @public
   */
  LabelCounters: LabelCounters | undefined;

  /**
   * The Amazon Resource Name (ARN) of the work team assigned to the job.
   *
   * @public
   */
  WorkteamArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a Lambda function. The function is run before each data object is sent to a worker.
   *
   * @public
   */
  PreHumanTaskLambdaArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Lambda function used to consolidate the annotations from individual workers into a label for a
   * data object. For more information, see [Annotation
   * Consolidation](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-annotation-consolidation.html).
   *
   * @public
   */
  AnnotationConsolidationLambdaArn?: string | undefined;

  /**
   * If the `LabelingJobStatus` field is `Failed`, this field contains a description of the error.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * The location of the output produced by the labeling job.
   *
   * @public
   */
  LabelingJobOutput?: LabelingJobOutput | undefined;

  /**
   * Input configuration for the labeling job.
   *
   * @public
   */
  InputConfig?: LabelingJobInputConfig | undefined;
}

/**
 * Metadata for a Lambda step.
 *
 * @public
 */
export interface LambdaStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the Lambda function that was run by this step execution.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * A list of the output parameters of the Lambda step.
   *
   * @public
   */
  OutputParameters?: OutputParameter[] | undefined;
}

/**
 * The metrics for one evaluation criterion from a candidate's most recent evaluation run, as returned by `ListCandidates`.
 *
 * @public
 */
export interface LeaderboardCandidateEvaluationResult {
  /**
   * The name of the evaluation criterion.
   *
   * @public
   */
  CriterionName?: string | undefined;

  /**
   * The metric values for the criterion, as a map of metric name to value.
   *
   * @public
   */
  Metrics?: Record<string, number> | undefined;

  /**
   * The identifier of the source run that produced the result, such as an MLflow run ID.
   *
   * @public
   */
  SourceId?: string | undefined;

  /**
   * When the evaluation result was produced.
   *
   * @public
   */
  RecordedAt?: Date | undefined;
}

/**
 * Filters for `ListCandidates`. If you specify more than one filter, a candidate must match all of them.
 *
 * @public
 */
export interface LeaderboardCandidateFilters {
  /**
   * Returns only the candidates with this dataset. You can specify:
   *
   * - The ARN of a SageMaker hub content document of type `DataSet`.
   * - The S3 URI of the dataset.
   *
   * @public
   */
  DatasetArn?: string | undefined;

  /**
   * Returns only the candidates with this evaluation criteria ARN, the ARN of a SageMaker hub content document of type `JsonDoc`.
   *
   * @public
   */
  EvalCriteriaArn?: string | undefined;
}

/**
 * A candidate in a `ListCandidates` response.
 *
 * @public
 */
export interface LeaderboardCandidateSummary {
  /**
   * The ID of the candidate.
   *
   * @public
   */
  CandidateId?: string | undefined;

  /**
   * The display name of the candidate.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The labels of the candidate.
   *
   * @public
   */
  Labels?: Record<string, string> | undefined;

  /**
   * The configuration that identifies the candidate.
   *
   * @public
   */
  CandidateConfig?: LeaderboardCandidateConfig | undefined;

  /**
   * For each evaluation criterion, the metrics from the candidate's most recent evaluation run.
   *
   * @public
   */
  EvaluationResults?: LeaderboardCandidateEvaluationResult[] | undefined;
}

/**
 * The metric to sort candidates by in `ListCandidates`.
 *
 * @public
 */
export interface LeaderboardSortMetric {
  /**
   * The name of the evaluation criterion that reports the metric.
   *
   * @public
   */
  CriterionName: string | undefined;

  /**
   * The name of the metric.
   *
   * @public
   */
  MetricName: string | undefined;
}

/**
 * A leaderboard in a `ListLeaderboards` response.
 *
 * @public
 */
export interface LeaderboardSummary {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the leaderboard.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The time when the leaderboard was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time when the leaderboard was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * Lists a summary of the properties of a lineage group. A lineage group provides a group of shareable lineage entity resources.
 *
 * @public
 */
export interface LineageGroupSummary {
  /**
   * The Amazon Resource Name (ARN) of the lineage group resource.
   *
   * @public
   */
  LineageGroupArn?: string | undefined;

  /**
   * The name or Amazon Resource Name (ARN) of the lineage group.
   *
   * @public
   */
  LineageGroupName?: string | undefined;

  /**
   * The display name of the lineage group summary.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The creation time of the lineage group summary.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The last modified time of the lineage group summary.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * The metadata that tracks relationships between ML artifacts, actions, and contexts.
 *
 * @public
 */
export interface LineageMetadata {
  /**
   * The Amazon Resource Name (ARN) of the lineage action.
   *
   * @public
   */
  ActionArns?: Record<string, string> | undefined;

  /**
   * The Amazon Resource Name (ARN) of the lineage artifact.
   *
   * @public
   */
  ArtifactArns?: Record<string, string> | undefined;

  /**
   * The Amazon Resource Name (ARN) of the lineage context.
   *
   * @public
   */
  ContextArns?: Record<string, string> | undefined;

  /**
   * The lineage associations.
   *
   * @public
   */
  Associations?: AssociationInfo[] | undefined;
}

/**
 * @public
 */
export interface ListActionsRequest {
  /**
   * A filter that returns only actions with the specified source URI.
   *
   * @public
   */
  SourceUri?: string | undefined;

  /**
   * A filter that returns only actions of the specified type.
   *
   * @public
   */
  ActionType?: string | undefined;

  /**
   * A filter that returns only actions created on or after the specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns only actions created on or before the specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortActionsBy | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous call to `ListActions` didn't return the full set of actions, the call returns a token for getting the next set of
   * actions.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of actions to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListActionsResponse {
  /**
   * A list of actions and their properties.
   *
   * @public
   */
  ActionSummaries?: ActionSummary[] | undefined;

  /**
   * A token for getting the next set of actions, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAIBenchmarkJobsRequest {
  /**
   * The maximum number of benchmark jobs to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListAIBenchmarkJobs` didn't return the full set of jobs, the call returns a token for getting the next set.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A string in the job name. This filter returns only jobs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only benchmark jobs with the specified status.
   *
   * @public
   */
  StatusEquals?: AIBenchmarkJobStatus | undefined;

  /**
   * A filter that returns only jobs created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ListAIBenchmarkJobsSortBy | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListAIBenchmarkJobsResponse {
  /**
   * An array of `AIBenchmarkJobSummary` objects, one for each benchmark job that matches the specified filters.
   *
   * @public
   */
  AIBenchmarkJobs: AIBenchmarkJobSummary[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker AI returns this token. To retrieve the next set of jobs, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAIRecommendationJobsRequest {
  /**
   * The maximum number of recommendation jobs to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListAIRecommendationJobs` didn't return the full set of jobs, the call returns a token for getting the next
   * set.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A string in the job name. This filter returns only jobs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only recommendation jobs with the specified status.
   *
   * @public
   */
  StatusEquals?: AIRecommendationJobStatus | undefined;

  /**
   * A filter that returns only jobs created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ListAIRecommendationJobsSortBy | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListAIRecommendationJobsResponse {
  /**
   * An array of `AIRecommendationJobSummary` objects, one for each recommendation job that matches the specified filters.
   *
   * @public
   */
  AIRecommendationJobs: AIRecommendationJobSummary[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker AI returns this token. To retrieve the next set of jobs, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAIWorkloadConfigsRequest {
  /**
   * The maximum number of AI workload configurations to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListAIWorkloadConfigs` didn't return the full set of configurations, the call returns a token for getting the
   * next set of configurations.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A string in the configuration name. This filter returns only configurations whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only configurations created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only configurations created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ListAIWorkloadConfigsSortBy | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListAIWorkloadConfigsResponse {
  /**
   * An array of `AIWorkloadConfigSummary` objects, one for each AI workload configuration that matches the specified filters.
   *
   * @public
   */
  AIWorkloadConfigs: AIWorkloadConfigSummary[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker AI returns this token. To retrieve the next set of configurations, use it in the
   * subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAlgorithmsInput {
  /**
   * A filter that returns only algorithms created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only algorithms created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The maximum number of algorithms to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in the algorithm name. This filter returns only algorithms whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * If the response to a previous `ListAlgorithms` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * algorithms, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The parameter by which to sort the results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: AlgorithmSortBy | undefined;

  /**
   * The sort order for the results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListAlgorithmsOutput {
  /**
   * &gt;An array of `AlgorithmSummary` objects, each of which lists an algorithm.
   *
   * @public
   */
  AlgorithmSummaryList: AlgorithmSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of algorithms, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAliasesRequest {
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
   * The version of the image. If image version is not specified, the aliases of all versions of the image are listed.
   *
   * @public
   */
  Version?: number | undefined;

  /**
   * The maximum number of aliases to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListAliases` didn't return the full set of aliases, the call returns a token for retrieving the next set of
   * aliases.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAliasesResponse {
  /**
   * A list of SageMaker AI image version aliases.
   *
   * @public
   */
  SageMakerImageVersionAliases?: string[] | undefined;

  /**
   * A token for getting the next set of aliases, if more aliases exist.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAppImageConfigsRequest {
  /**
   * The total number of items to return in the response. If the total number of items available is more than the value specified, a
   * `NextToken` is provided in the response. To resume pagination, provide the `NextToken` value in the as part of a subsequent call. The
   * default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListImages` didn't return the full set of AppImageConfigs, the call returns a token for getting the next set
   * of AppImageConfigs.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns only AppImageConfigs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only AppImageConfigs created on or before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only AppImageConfigs created on or after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only AppImageConfigs modified on or before the specified time.
   *
   * @public
   */
  ModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only AppImageConfigs modified on or after the specified time.
   *
   * @public
   */
  ModifiedTimeAfter?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: AppImageConfigSortKey | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListAppImageConfigsResponse {
  /**
   * A token for getting the next set of AppImageConfigs, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of AppImageConfigs and their properties.
   *
   * @public
   */
  AppImageConfigs?: AppImageConfigDetails[] | undefined;
}

/**
 * @public
 */
export interface ListAppsRequest {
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
  SortBy?: AppSortKey | undefined;

  /**
   * A parameter to search for the domain ID.
   *
   * @public
   */
  DomainIdEquals?: string | undefined;

  /**
   * A parameter to search by user profile name. If `SpaceNameEquals` is set, then this value cannot be set.
   *
   * @public
   */
  UserProfileNameEquals?: string | undefined;

  /**
   * A parameter to search by space name. If `UserProfileNameEquals` is set, then this value cannot be set.
   *
   * @public
   */
  SpaceNameEquals?: string | undefined;
}

/**
 * @public
 */
export interface ListAppsResponse {
  /**
   * The list of apps.
   *
   * @public
   */
  Apps?: AppDetails[] | undefined;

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
export interface ListArtifactsRequest {
  /**
   * A filter that returns only artifacts with the specified source URI.
   *
   * @public
   */
  SourceUri?: string | undefined;

  /**
   * A filter that returns only artifacts of the specified type.
   *
   * @public
   */
  ArtifactType?: string | undefined;

  /**
   * A filter that returns only artifacts created on or after the specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns only artifacts created on or before the specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortArtifactsBy | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous call to `ListArtifacts` didn't return the full set of artifacts, the call returns a token for getting the next set of
   * artifacts.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of artifacts to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListArtifactsResponse {
  /**
   * A list of artifacts and their properties.
   *
   * @public
   */
  ArtifactSummaries?: ArtifactSummary[] | undefined;

  /**
   * A token for getting the next set of artifacts, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssociationsRequest {
  /**
   * A filter that returns only associations with the specified source ARN.
   *
   * @public
   */
  SourceArn?: string | undefined;

  /**
   * A filter that returns only associations with the specified destination Amazon Resource Name (ARN).
   *
   * @public
   */
  DestinationArn?: string | undefined;

  /**
   * A filter that returns only associations with the specified source type.
   *
   * @public
   */
  SourceType?: string | undefined;

  /**
   * A filter that returns only associations with the specified destination type.
   *
   * @public
   */
  DestinationType?: string | undefined;

  /**
   * A filter that returns only associations of the specified type.
   *
   * @public
   */
  AssociationType?: AssociationEdgeType | undefined;

  /**
   * A filter that returns only associations created on or after the specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns only associations created on or before the specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortAssociationsBy | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous call to `ListAssociations` didn't return the full set of associations, the call returns a token for getting the next
   * set of associations.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of associations to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAssociationsResponse {
  /**
   * A list of associations and their properties.
   *
   * @public
   */
  AssociationSummaries?: AssociationSummary[] | undefined;

  /**
   * A token for getting the next set of associations, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAutoMLJobsRequest {
  /**
   * Request a list of jobs, using a filter for time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Request a list of jobs, using a filter for time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Request a list of jobs, using a filter for time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Request a list of jobs, using a filter for time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * Request a list of jobs, using a search filter for name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Request a list of jobs, using a filter for status.
   *
   * @public
   */
  StatusEquals?: AutoMLJobStatus | undefined;

  /**
   * The sort order for the results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: AutoMLSortOrder | undefined;

  /**
   * The parameter by which to sort the results. The default is `Name`.
   *
   * @public
   */
  SortBy?: AutoMLSortBy | undefined;

  /**
   * Request a list of jobs up to a specified limit.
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
 * @public
 */
export interface ListAutoMLJobsResponse {
  /**
   * Returns a summary list of jobs.
   *
   * @public
   */
  AutoMLJobSummaries: AutoMLJobSummary[] | undefined;

  /**
   * If the previous response was truncated, you receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCandidatesRequest {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard.
   *
   * @public
   */
  LeaderboardArn: string | undefined;

  /**
   * Filters that return only the candidates that match all of the filter values that you specify.
   *
   * @public
   */
  Filters?: LeaderboardCandidateFilters | undefined;

  /**
   * The field to sort the candidates by. If you specify `METRIC`, you must also specify `SortMetric`. If you don't specify `SortBy`, the
   * candidates are sorted by `CandidateId`.
   *
   * @public
   */
  SortBy?: LeaderboardSortBy | undefined;

  /**
   * The metric to sort the candidates by. Required when `SortBy` is `METRIC`. The response includes only the candidates whose most recent
   * evaluation run reports this metric.
   *
   * @public
   */
  SortMetric?: LeaderboardSortMetric | undefined;

  /**
   * The sort order. The default is `DESCENDING`.
   *
   * @public
   */
  SortOrder?: LeaderboardSortOrder | undefined;

  /**
   * The maximum number of candidates to return in the response. The default is 20.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the result of the previous `ListCandidates` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * candidates, use the token in the next request. Use the same `Filters`, `SortBy`, `SortMetric`, and `SortOrder` as in the previous
   * request. Otherwise, `ListCandidates` returns a `ValidationException` error.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCandidatesResponse {
  /**
   * The candidates on the leaderboard that match the request.
   *
   * @public
   */
  Items?: LeaderboardCandidateSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of candidates, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCandidatesForAutoMLJobRequest {
  /**
   * List the candidates created for the job by providing the job's name.
   *
   * @public
   */
  AutoMLJobName: string | undefined;

  /**
   * List the candidates for the job and filter by status.
   *
   * @public
   */
  StatusEquals?: CandidateStatus | undefined;

  /**
   * List the candidates for the job and filter by candidate name.
   *
   * @public
   */
  CandidateNameEquals?: string | undefined;

  /**
   * The sort order for the results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: AutoMLSortOrder | undefined;

  /**
   * The parameter by which to sort the results. The default is `Descending`.
   *
   * @public
   */
  SortBy?: CandidateSortBy | undefined;

  /**
   * List the job's candidates up to a specified limit.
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
 * @public
 */
export interface ListCandidatesForAutoMLJobResponse {
  /**
   * Summaries about the `AutoMLCandidates`.
   *
   * @public
   */
  Candidates: AutoMLCandidate[] | undefined;

  /**
   * If the previous response was truncated, you receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCapacityReservationsRequest {
  /**
   * The maximum number of results to return in the response. If more results are available, the response includes a `NextToken` value.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous response was truncated, the response includes a `NextToken` value. To retrieve the next set of results, use that token
   * in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns only the reservations that match it. You can specify one filter. If you don't specify a filter, the response
   * includes all reservations in your account.
   *
   * @public
   */
  Filters?: CapacityReservationFilter[] | undefined;
}

/**
 * @public
 */
export interface ListCapacityReservationsResponse {
  /**
   * Summaries of the SageMaker Capacity Reservations in your account.
   *
   * @public
   */
  CapacityReservationSummaries: CapacityReservationSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker AI returns this token. To retrieve the next set of results, use this token in your next
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListClusterEventsRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the HyperPod cluster for which to list events.
   *
   * @public
   */
  ClusterName: string | undefined;

  /**
   * The name of the instance group to filter events. If specified, only events related to this instance group are returned.
   *
   * @public
   */
  InstanceGroupName?: string | undefined;

  /**
   * The EC2 instance ID to filter events. If specified, only events related to this instance are returned.
   *
   * @public
   */
  NodeId?: string | undefined;

  /**
   * The start of the time range for filtering events. Only events that occurred after this time are included in the results.
   *
   * @public
   */
  EventTimeAfter?: Date | undefined;

  /**
   * The end of the time range for filtering events. Only events that occurred before this time are included in the results.
   *
   * @public
   */
  EventTimeBefore?: Date | undefined;

  /**
   * The field to use for sorting the event list. Currently, the only supported value is `EventTime`.
   *
   * @public
   */
  SortBy?: EventSortBy | undefined;

  /**
   * The order in which to sort the results. Valid values are `Ascending` or `Descending` (the default is `Descending`).
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The type of resource for which to filter events. Valid values are `Cluster`, `InstanceGroup`, or `Instance`.
   *
   * @public
   */
  ResourceType?: ClusterEventResourceType | undefined;

  /**
   * The unique identifier (UUID) of a cluster operation for which to filter events. If specified, only events associated with this
   * operation are returned. This ID can be obtained from the `ListClusterOperations` operation.
   *
   * @public
   */
  OperationId?: string | undefined;

  /**
   * The maximum number of events to return in the response. Valid range is 1 to 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token to retrieve the next set of results. This token is obtained from the output of a previous `ListClusterEvents` call.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListClusterEventsResponse {
  /**
   * A token to retrieve the next set of results. Include this token in subsequent `ListClusterEvents` calls to fetch more events.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of event summaries matching the specified criteria.
   *
   * @public
   */
  Events?: ClusterEventSummary[] | undefined;
}

/**
 * @public
 */
export interface ListClusterExtensionsRequest {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster whose extensions you want to list.
   *
   * @public
   */
  ClusterArn: string | undefined;

  /**
   * The maximum number of extensions to return in the response. If you don't specify a value, SageMaker HyperPod returns up to 100
   * extensions.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the result of the previous `ListClusterExtensions` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of extensions, use the token in the next request. When you use the `CreationTimeAfter` or `CreationTimeBefore` filters, a response
   * can contain fewer extensions than `MaxResults`, or none, and still include a `NextToken`. Continue until the response doesn't include a
   * `NextToken`.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns extensions created at or after the specified time. Timestamps are formatted according to the ISO 8601 standard.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns extensions created at or before the specified time. The acceptable formats are the same as the timestamp formats
   * for `CreationTimeAfter`.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;
}

/**
 * @public
 */
export interface ListClusterExtensionsResponse {
  /**
   * The list of extensions installed on the cluster.
   *
   * @public
   */
  Extensions: ExtensionSummary[] | undefined;

  /**
   * The next token specified for listing extensions on a SageMaker HyperPod cluster.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListClusterExtensionVersionsRequest {
  /**
   * The name of the extension whose versions you want to list, for example `sagemaker-observability`.
   *
   * @public
   */
  ExtensionName: string | undefined;

  /**
   * The maximum number of versions to return in the response. If you don't specify a value, SageMaker HyperPod returns up to 100 versions.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the result of the previous `ListClusterExtensionVersions` request was truncated, the response includes a `NextToken`. To retrieve
   * the next set of versions, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListClusterExtensionVersionsResponse {
  /**
   * The versions of the extension that you can install, from the highest version to the lowest.
   *
   * @public
   */
  ExtensionVersions: ExtensionVersionSummary[] | undefined;

  /**
   * If the response is truncated, a token that you can use in the next request to retrieve the next set of versions.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListClusterNodesRequest {
  /**
   * The string name or the Amazon Resource Name (ARN) of the SageMaker HyperPod cluster in which you want to retrieve the list of nodes.
   *
   * @public
   */
  ClusterName: string | undefined;

  /**
   * A filter that returns nodes in a SageMaker HyperPod cluster created after the specified time. Timestamps are formatted according to the
   * ISO 8601 standard.
   *
   * Acceptable formats include:
   *
   * - `YYYY-MM-DDThh:mm:ss.sssTZD` (UTC), for example, `2014-10-01T20:30:00.000Z`
   * - `YYYY-MM-DDThh:mm:ss.sssTZD` (with offset), for example, `2014-10-01T12:30:00.000-08:00`
   * - `YYYY-MM-DD`, for example, `2014-10-01`
   * - Unix time in seconds, for example, `1412195400`. This is also referred to as Unix Epoch time and represents the number of seconds
   *   since midnight, January 1, 1970 UTC.
   *
   * For more information about the timestamp format, see
   * [Timestamp](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp) in the *Amazon
   * Web Services Command Line Interface User Guide*.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns nodes in a SageMaker HyperPod cluster created before the specified time. The acceptable formats are the same as
   * the timestamp formats for `CreationTimeAfter`. For more information about the timestamp format, see
   * [Timestamp](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp) in the *Amazon
   * Web Services Command Line Interface User Guide*.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns the instance groups whose name contain a specified string.
   *
   * @public
   */
  InstanceGroupNameContains?: string | undefined;

  /**
   * The maximum number of nodes to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the result of the previous `ListClusterNodes` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of cluster nodes, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The field by which to sort results. The default value is `CREATION_TIME`.
   *
   * @public
   */
  SortBy?: ClusterSortBy | undefined;

  /**
   * The sort order for results. The default value is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * Specifies whether to include nodes that are still being provisioned in the response. When set to true, the response includes all nodes
   * regardless of their provisioning status. When set to `False` (default), only nodes with assigned `InstanceIds` are returned.
   *
   * @public
   */
  IncludeNodeLogicalIds?: boolean | undefined;
}

/**
 * @public
 */
export interface ListClusterNodesResponse {
  /**
   * The next token specified for listing instances in a SageMaker HyperPod cluster.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The summaries of listed instances in a SageMaker HyperPod cluster
   *
   * @public
   */
  ClusterNodeSummaries: ClusterNodeSummary[] | undefined;
}

/**
 * @public
 */
export interface ListClusterOperationsRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the HyperPod cluster for which to list operations.
   *
   * @public
   */
  ClusterName: string | undefined;

  /**
   * The operation status to filter by. If specified, only operations with this status are returned. Valid values are `InProgress`,
   * `Superseded`, or `Done`.
   *
   * @public
   */
  Status?: ClusterOperationStatus | undefined;

  /**
   * The operation type to filter by. If specified, only operations of this type are returned. Valid values are `Scaling` or
   * `DeepHealthCheck`.
   *
   * @public
   */
  Type?: ClusterOperationType | undefined;

  /**
   * The start of the time range for filtering operations. Only operations created after this time are included in the results.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * The end of the time range for filtering operations. Only operations created before this time are included in the results.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The field to use for sorting the operation list. Currently, the only supported value is `CreationTime`.
   *
   * @public
   */
  SortBy?: ClusterOperationSortBy | undefined;

  /**
   * The order in which to sort the results. Valid values are `Ascending` or `Descending` (the default is `Descending`).
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The maximum number of operations to return in the response. Valid range is 1 to 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token to retrieve the next set of results. This token is obtained from the output of a previous `ListClusterOperations` call.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListClusterOperationsResponse {
  /**
   * A token to retrieve the next set of results. Include this token in subsequent `ListClusterOperations` calls to fetch more operations.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of operation summaries matching the specified criteria.
   *
   * @public
   */
  ClusterOperationSummaries?: ClusterOperationSummary[] | undefined;
}

/**
 * @public
 */
export interface ListClustersRequest {
  /**
   * Set a start time for the time range during which you want to list SageMaker HyperPod clusters. Timestamps are formatted according to
   * the ISO 8601 standard.
   *
   * Acceptable formats include:
   *
   * - `YYYY-MM-DDThh:mm:ss.sssTZD` (UTC), for example, `2014-10-01T20:30:00.000Z`
   * - `YYYY-MM-DDThh:mm:ss.sssTZD` (with offset), for example, `2014-10-01T12:30:00.000-08:00`
   * - `YYYY-MM-DD`, for example, `2014-10-01`
   * - Unix time in seconds, for example, `1412195400`. This is also referred to as Unix Epoch time and represents the number of seconds
   *   since midnight, January 1, 1970 UTC.
   *
   * For more information about the timestamp format, see
   * [Timestamp](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp) in the *Amazon
   * Web Services Command Line Interface User Guide*.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Set an end time for the time range during which you want to list SageMaker HyperPod clusters. A filter that returns nodes in a
   * SageMaker HyperPod cluster created before the specified time. The acceptable formats are the same as the timestamp formats for
   * `CreationTimeAfter`. For more information about the timestamp format, see
   * [Timestamp](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp) in the *Amazon
   * Web Services Command Line Interface User Guide*.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Specifies the maximum number of clusters to evaluate for the operation (not necessarily the number of matching items). After SageMaker
   * processes the number of clusters up to `MaxResults`, it stops the operation and returns the matching clusters up to that point. If all
   * the matching clusters are desired, SageMaker will go through all the clusters until `NextToken` is empty.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Set the maximum number of instances to print in the list.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Set the next token to retrieve the list of SageMaker HyperPod clusters.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The field by which to sort results. The default value is `CREATION_TIME`.
   *
   * @public
   */
  SortBy?: ClusterSortBy | undefined;

  /**
   * The sort order for results. The default value is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The Amazon Resource Name (ARN); of the training plan to filter clusters by. For more information about reserving GPU capacity for your
   * SageMaker HyperPod clusters using Amazon SageMaker Training Plan, see `CreateTrainingPlan`.
   *
   * @public
   */
  TrainingPlanArn?: string | undefined;
}

/**
 * @public
 */
export interface ListClustersResponse {
  /**
   * If the result of the previous `ListClusters` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * clusters, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The summaries of listed SageMaker HyperPod clusters.
   *
   * @public
   */
  ClusterSummaries: ClusterSummary[] | undefined;
}

/**
 * @public
 */
export interface ListClusterSchedulerConfigsRequest {
  /**
   * Filter for after this creation time. The input for this parameter is a Unix timestamp. To convert a date and time into a Unix
   * timestamp, see [EpochConverter](https://www.epochconverter.com/).
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * Filter for before this creation time. The input for this parameter is a Unix timestamp. To convert a date and time into a Unix
   * timestamp, see [EpochConverter](https://www.epochconverter.com/).
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * Filter for name containing this string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Filter for ARN of the cluster.
   *
   * @public
   */
  ClusterArn?: string | undefined;

  /**
   * Filter for status.
   *
   * @public
   */
  Status?: SchedulerResourceStatus | undefined;

  /**
   * Filter for sorting the list by a given value. For example, sort by name, creation time, or status.
   *
   * @public
   */
  SortBy?: SortClusterSchedulerConfigBy | undefined;

  /**
   * The order of the list. By default, listed in `Descending` order according to by `SortBy`. To change the list order, you can specify
   * `SortOrder` to be `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of cluster policies to list.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListClusterSchedulerConfigsResponse {
  /**
   * Summaries of the cluster policies.
   *
   * @public
   */
  ClusterSchedulerConfigSummaries?: ClusterSchedulerConfigSummary[] | undefined;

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
export interface ListCodeRepositoriesInput {
  /**
   * A filter that returns only Git repositories that were created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only Git repositories that were created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only Git repositories that were last modified after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only Git repositories that were last modified before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * The maximum number of Git repositories to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in the Git repositories name. This filter returns only repositories whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * If the result of a `ListCodeRepositoriesOutput` request was truncated, the response includes a `NextToken`. To get the next set of Git
   * repositories, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The field to sort results by. The default is `Name`.
   *
   * @public
   */
  SortBy?: CodeRepositorySortBy | undefined;

  /**
   * The sort order for results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: CodeRepositorySortOrder | undefined;
}

/**
 * @public
 */
export interface ListCodeRepositoriesOutput {
  /**
   * Gets a list of summaries of the Git repositories. Each summary specifies the following values for the repository:
   *
   * - Name
   * - Amazon Resource Name (ARN)
   * - Creation time
   * - Last modified time
   * - Configuration information, including the URL location of the repository and the ARN of the Amazon Web Services Secrets Manager secret
   *   that contains the credentials used to access the repository.
   *
   * @public
   */
  CodeRepositorySummaryList: CodeRepositorySummary[] | undefined;

  /**
   * If the result of a `ListCodeRepositoriesOutput` request was truncated, the response includes a `NextToken`. To get the next set of Git
   * repositories, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCompilationJobsRequest {
  /**
   * If the result of the previous `ListCompilationJobs` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of model compilation jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of model compilation jobs to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns the model compilation jobs that were created after a specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns the model compilation jobs that were created before a specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns the model compilation jobs that were modified after a specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns the model compilation jobs that were modified before a specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns the model compilation jobs whose name contains a specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that retrieves model compilation jobs with a specific `CompilationJobStatus` status.
   *
   * @public
   */
  StatusEquals?: CompilationJobStatus | undefined;

  /**
   * The field by which to sort results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ListCompilationJobsSortBy | undefined;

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
export interface ListCompilationJobsResponse {
  /**
   * An array of [CompilationJobSummary](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CompilationJobSummary.html) objects,
   * each describing a model compilation job.
   *
   * @public
   */
  CompilationJobSummaries: CompilationJobSummary[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker AI returns this `NextToken`. To retrieve the next set of model compilation jobs, use
   * this token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListComputeQuotasRequest {
  /**
   * Filter for after this creation time. The input for this parameter is a Unix timestamp. To convert a date and time into a Unix
   * timestamp, see [EpochConverter](https://www.epochconverter.com/).
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * Filter for before this creation time. The input for this parameter is a Unix timestamp. To convert a date and time into a Unix
   * timestamp, see [EpochConverter](https://www.epochconverter.com/).
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * Filter for name containing this string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Filter for status.
   *
   * @public
   */
  Status?: SchedulerResourceStatus | undefined;

  /**
   * Filter for ARN of the cluster.
   *
   * @public
   */
  ClusterArn?: string | undefined;

  /**
   * Filter for sorting the list by a given value. For example, sort by name, creation time, or status.
   *
   * @public
   */
  SortBy?: SortQuotaBy | undefined;

  /**
   * The order of the list. By default, listed in `Descending` order according to by `SortBy`. To change the list order, you can specify
   * `SortOrder` to be `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of compute allocation definitions to list.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListComputeQuotasResponse {
  /**
   * Summaries of the compute allocation definitions.
   *
   * @public
   */
  ComputeQuotaSummaries?: ComputeQuotaSummary[] | undefined;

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
export interface ListContextsRequest {
  /**
   * A filter that returns only contexts with the specified source URI.
   *
   * @public
   */
  SourceUri?: string | undefined;

  /**
   * A filter that returns only contexts of the specified type.
   *
   * @public
   */
  ContextType?: string | undefined;

  /**
   * A filter that returns only contexts created on or after the specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns only contexts created on or before the specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortContextsBy | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous call to `ListContexts` didn't return the full set of contexts, the call returns a token for getting the next set of
   * contexts.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of contexts to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListContextsResponse {
  /**
   * A list of contexts and their properties.
   *
   * @public
   */
  ContextSummaries?: ContextSummary[] | undefined;

  /**
   * A token for getting the next set of contexts, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDataQualityJobDefinitionsRequest {
  /**
   * A filter that lists the data quality job definitions associated with the specified endpoint.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: MonitoringJobDefinitionSortKey | undefined;

  /**
   * Whether to sort the results in `Ascending` or `Descending` order. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the result of the previous `ListDataQualityJobDefinitions` request was truncated, the response includes a `NextToken`. To retrieve
   * the next set of transform jobs, use the token in the next request.&gt;
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of data quality monitoring job definitions to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in the data quality monitoring job definition name. This filter returns only data quality monitoring job definitions whose
   * name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only data quality monitoring job definitions created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only data quality monitoring job definitions created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;
}

/**
 * Summary information about a monitoring job.
 *
 * @public
 */
export interface MonitoringJobDefinitionSummary {
  /**
   * The name of the monitoring job.
   *
   * @public
   */
  MonitoringJobDefinitionName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the monitoring job.
   *
   * @public
   */
  MonitoringJobDefinitionArn: string | undefined;

  /**
   * The time that the monitoring job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The name of the endpoint that the job monitors.
   *
   * @public
   */
  EndpointName: string | undefined;
}

/**
 * @public
 */
export interface ListDataQualityJobDefinitionsResponse {
  /**
   * A list of data quality monitoring job definitions.
   *
   * @public
   */
  JobDefinitionSummaries: MonitoringJobDefinitionSummary[] | undefined;

  /**
   * If the result of the previous `ListDataQualityJobDefinitions` request was truncated, the response includes a `NextToken`. To retrieve
   * the next set of data quality monitoring job definitions, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDeviceFleetsRequest {
  /**
   * The response from the last list when returning a list large enough to need tokening.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to select.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter fleets where packaging job was created after specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Filter fleets where the edge packaging job was created before specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Select fleets where the job was updated after X
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Select fleets where the job was updated before X
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * Filter for fleets containing this name in their fleet device name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * The column to sort by.
   *
   * @public
   */
  SortBy?: ListDeviceFleetsSortBy | undefined;

  /**
   * What direction to sort in.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListDeviceFleetsResponse {
  /**
   * Summary of the device fleet.
   *
   * @public
   */
  DeviceFleetSummaries: DeviceFleetSummary[] | undefined;

  /**
   * The response from the last list when returning a list large enough to need tokening.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDevicesRequest {
  /**
   * The response from the last list when returning a list large enough to need tokening.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Maximum number of results to select.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Select fleets where the job was updated after X
   *
   * @public
   */
  LatestHeartbeatAfter?: Date | undefined;

  /**
   * A filter that searches devices that contains this name in any of their models.
   *
   * @public
   */
  ModelName?: string | undefined;

  /**
   * Filter for fleets containing this name in their device fleet name.
   *
   * @public
   */
  DeviceFleetName?: string | undefined;
}

/**
 * @public
 */
export interface ListDevicesResponse {
  /**
   * Summary of devices.
   *
   * @public
   */
  DeviceSummaries: DeviceSummary[] | undefined;

  /**
   * The response from the last list when returning a list large enough to need tokening.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainsRequest {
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
}

/**
 * @public
 */
export interface ListDomainsResponse {
  /**
   * The list of domains.
   *
   * @public
   */
  Domains?: DomainDetails[] | undefined;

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
export interface ListEdgeDeploymentPlansRequest {
  /**
   * The response from the last list when returning a list large enough to need tokening.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to select (50 by default).
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Selects edge deployment plans created after this time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Selects edge deployment plans created before this time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Selects edge deployment plans that were last updated after this time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Selects edge deployment plans that were last updated before this time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * Selects edge deployment plans with names containing this name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Selects edge deployment plans with a device fleet name containing this name.
   *
   * @public
   */
  DeviceFleetNameContains?: string | undefined;

  /**
   * The column by which to sort the edge deployment plans. Can be one of `NAME`, `DEVICEFLEETNAME`, `CREATIONTIME`, `LASTMODIFIEDTIME`.
   *
   * @public
   */
  SortBy?: ListEdgeDeploymentPlansSortBy | undefined;

  /**
   * The direction of the sorting (ascending or descending).
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListEdgeDeploymentPlansResponse {
  /**
   * List of summaries of edge deployment plans.
   *
   * @public
   */
  EdgeDeploymentPlanSummaries: EdgeDeploymentPlanSummary[] | undefined;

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
export interface ListEdgePackagingJobsRequest {
  /**
   * The response from the last list when returning a list large enough to need tokening.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Maximum number of results to select.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Select jobs where the job was created after specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Select jobs where the job was created before specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Select jobs where the job was updated after specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Select jobs where the job was updated before specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * Filter for jobs containing this name in their packaging job name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Filter for jobs where the model name contains this string.
   *
   * @public
   */
  ModelNameContains?: string | undefined;

  /**
   * The job status to filter for.
   *
   * @public
   */
  StatusEquals?: EdgePackagingJobStatus | undefined;

  /**
   * Use to specify what column to sort by.
   *
   * @public
   */
  SortBy?: ListEdgePackagingJobsSortBy | undefined;

  /**
   * What direction to sort by.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListEdgePackagingJobsResponse {
  /**
   * Summaries of edge packaging jobs.
   *
   * @public
   */
  EdgePackagingJobSummaries: EdgePackagingJobSummary[] | undefined;

  /**
   * Token to use when calling the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEndpointConfigsInput {
  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: EndpointConfigSortKey | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: OrderKey | undefined;

  /**
   * If the result of the previous `ListEndpointConfig` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of endpoint configurations, use the token in the next request.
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
   * A string in the endpoint configuration name. This filter returns only endpoint configurations whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only endpoint configurations created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only endpoint configurations with a creation time greater than or equal to the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;
}

/**
 * @public
 */
export interface ListEndpointConfigsOutput {
  /**
   * An array of endpoint configurations.
   *
   * @public
   */
  EndpointConfigs: EndpointConfigSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of endpoint configurations, use it in the
   * subsequent request
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEndpointsInput {
  /**
   * Sorts the list of results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: EndpointSortKey | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: OrderKey | undefined;

  /**
   * If the result of a `ListEndpoints` request was truncated, the response includes a `NextToken`. To retrieve the next set of endpoints,
   * use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of endpoints to return in the response. This value defaults to 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in endpoint names. This filter returns only endpoints whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only endpoints that were created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only endpoints with a creation time greater than or equal to the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only endpoints that were modified before the specified timestamp.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only endpoints that were modified after the specified timestamp.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only endpoints with the specified status.
   *
   * @public
   */
  StatusEquals?: EndpointStatus | undefined;
}

/**
 * @public
 */
export interface ListEndpointsOutput {
  /**
   * An array or endpoint objects.
   *
   * @public
   */
  Endpoints: EndpointSummary[] | undefined;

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
export interface ListExperimentsRequest {
  /**
   * A filter that returns only experiments created after the specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns only experiments created before the specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The property used to sort results. The default value is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortExperimentsBy | undefined;

  /**
   * The sort order. The default value is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous call to `ListExperiments` didn't return the full set of experiments, the call returns a token for getting the next set
   * of experiments.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of experiments to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListExperimentsResponse {
  /**
   * A list of the summaries of your experiments.
   *
   * @public
   */
  ExperimentSummaries?: ExperimentSummary[] | undefined;

  /**
   * A token for getting the next set of experiments, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFeatureGroupsRequest {
  /**
   * A string that partially matches one or more `FeatureGroup`s names. Filters `FeatureGroup`s by name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A `FeatureGroup` status. Filters by `FeatureGroup` status.
   *
   * @public
   */
  FeatureGroupStatusEquals?: FeatureGroupStatus | undefined;

  /**
   * An `OfflineStore` status. Filters by `OfflineStore` status.
   *
   * @public
   */
  OfflineStoreStatusEquals?: OfflineStoreStatusValue | undefined;

  /**
   * Use this parameter to search for `FeatureGroups`s created after a specific date and time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Use this parameter to search for `FeatureGroups`s created before a specific date and time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The order in which feature groups are listed.
   *
   * @public
   */
  SortOrder?: FeatureGroupSortOrder | undefined;

  /**
   * The value on which the feature group list is sorted.
   *
   * @public
   */
  SortBy?: FeatureGroupSortBy | undefined;

  /**
   * The maximum number of results returned by `ListFeatureGroups`.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token to resume pagination of `ListFeatureGroups` results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFeatureGroupsResponse {
  /**
   * A summary of feature groups.
   *
   * @public
   */
  FeatureGroupSummaries: FeatureGroupSummary[] | undefined;

  /**
   * A token to resume pagination of `ListFeatureGroups` results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFlowDefinitionsRequest {
  /**
   * A filter that returns only flow definitions with a creation time greater than or equal to the specified timestamp.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only flow definitions that were created before the specified timestamp.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * An optional value that specifies whether you want the results sorted in `Ascending` or `Descending` order.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A token to resume pagination.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The total number of items to return. If the total number of available items is more than the value specified in `MaxResults`, then a
   * `NextToken` will be provided in the output that you can use to resume pagination.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListFlowDefinitionsResponse {
  /**
   * An array of objects describing the flow definitions.
   *
   * @public
   */
  FlowDefinitionSummaries: FlowDefinitionSummary[] | undefined;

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
export interface ListGlobalInferenceGatewaysRequest {
  /**
   * The filters to apply to the results. You can filter by `Status`. Multiple filters are combined
   * with a logical AND.
   * @public
   */
  Filters?: GlobalInferenceGatewayFilter[] | undefined;

  /**
   * If the result of the previous `ListGlobalInferenceGateways` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of global inference gateways, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of global inference gateways to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListGlobalInferenceGatewaysResponse {
  /**
   * The summaries of the global inference gateways.
   *
   * @public
   */
  GlobalInferenceGatewaySummaries: GlobalInferenceGatewaySummary[] | undefined;

  /**
   * If the result of the previous `ListGlobalInferenceGateways` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of global inference gateways, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListHubContentsRequest {
  /**
   * The name of the hub to list the contents of.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The type of hub content to list.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * Only list hub content if the name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * The upper bound of the hub content schema verion.
   *
   * @public
   */
  MaxSchemaVersion?: string | undefined;

  /**
   * Only list hub content that was created before the time specified.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Only list hub content that was created after the time specified.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Sort hub content versions by either name or creation time.
   *
   * @public
   */
  SortBy?: HubContentSortBy | undefined;

  /**
   * Sort hubs by ascending or descending order.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The maximum amount of hub content to list.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the response to a previous `ListHubContents` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * hub content, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListHubContentsResponse {
  /**
   * The summaries of the listed hub content.
   *
   * @public
   */
  HubContentSummaries: HubContentInfo[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of hub content, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListHubContentVersionsRequest {
  /**
   * The name of the hub to list the content versions of.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The type of hub content to list versions of.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The name of the hub content.
   *
   * @public
   */
  HubContentName: string | undefined;

  /**
   * The lower bound of the hub content versions to list.
   *
   * @public
   */
  MinVersion?: string | undefined;

  /**
   * The upper bound of the hub content schema version.
   *
   * @public
   */
  MaxSchemaVersion?: string | undefined;

  /**
   * Only list hub content versions that were created before the time specified.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Only list hub content versions that were created after the time specified.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Sort hub content versions by either name or creation time.
   *
   * @public
   */
  SortBy?: HubContentSortBy | undefined;

  /**
   * Sort hub content versions by ascending or descending order.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The maximum number of hub content versions to list.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the response to a previous `ListHubContentVersions` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of hub content versions, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListHubContentVersionsResponse {
  /**
   * The summaries of the listed hub content versions.
   *
   * @public
   */
  HubContentSummaries: HubContentInfo[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of hub content versions, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListHubsRequest {
  /**
   * Only list hubs with names that contain the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Only list hubs that were created before the time specified.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Only list hubs that were created after the time specified.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Only list hubs that were last modified before the time specified.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * Only list hubs that were last modified after the time specified.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Sort hubs by either name or creation time.
   *
   * @public
   */
  SortBy?: HubSortBy | undefined;

  /**
   * Sort hubs by ascending or descending order.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The maximum number of hubs to list.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the response to a previous `ListHubs` request was truncated, the response includes a `NextToken`. To retrieve the next set of hubs,
   * use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListHubsResponse {
  /**
   * The summaries of the listed hubs.
   *
   * @public
   */
  HubSummaries: HubInfo[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of hubs, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListHumanTaskUisRequest {
  /**
   * A filter that returns only human task user interfaces with a creation time greater than or equal to the specified timestamp.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only human task user interfaces that were created before the specified timestamp.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * An optional value that specifies whether you want the results sorted in `Ascending` or `Descending` order.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A token to resume pagination.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The total number of items to return. If the total number of available items is more than the value specified in `MaxResults`, then a
   * `NextToken` will be provided in the output that you can use to resume pagination.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListHumanTaskUisResponse {
  /**
   * An array of objects describing the human task user interfaces.
   *
   * @public
   */
  HumanTaskUiSummaries: HumanTaskUiSummary[] | undefined;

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
export interface ListHyperParameterTuningJobsRequest {
  /**
   * If the result of the previous `ListHyperParameterTuningJobs` request was truncated, the response includes a `NextToken`. To retrieve
   * the next set of tuning jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of tuning jobs to return. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The field to sort results by. The default is `Name`.
   *
   * @public
   */
  SortBy?: HyperParameterTuningJobSortByOptions | undefined;

  /**
   * The sort order for results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A string in the tuning job name. This filter returns only tuning jobs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only tuning jobs that were created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only tuning jobs that were created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only tuning jobs that were modified after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only tuning jobs that were modified before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only tuning jobs with the specified status.
   *
   * @public
   */
  StatusEquals?: HyperParameterTuningJobStatus | undefined;
}

/**
 * @public
 */
export interface ListHyperParameterTuningJobsResponse {
  /**
   * A list of
   * [HyperParameterTuningJobSummary](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobSummary.html)
   * objects that describe the tuning jobs that the `ListHyperParameterTuningJobs` request returned.
   *
   * @public
   */
  HyperParameterTuningJobSummaries: HyperParameterTuningJobSummary[] | undefined;

  /**
   * If the result of this `ListHyperParameterTuningJobs` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of tuning jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListImagesRequest {
  /**
   * A filter that returns only images created on or after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only images created on or before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only images modified on or after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only images modified on or before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * The maximum number of images to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns only images whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * If the previous call to `ListImages` didn't return the full set of images, the call returns a token for getting the next set of images.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The property used to sort results. The default value is `CREATION_TIME`.
   *
   * @public
   */
  SortBy?: ImageSortBy | undefined;

  /**
   * The sort order. The default value is `DESCENDING`.
   *
   * @public
   */
  SortOrder?: ImageSortOrder | undefined;
}

/**
 * @public
 */
export interface ListImagesResponse {
  /**
   * A list of images and their properties.
   *
   * @public
   */
  Images?: Image[] | undefined;

  /**
   * A token for getting the next set of images, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListImageVersionsRequest {
  /**
   * A filter that returns only versions created on or after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only versions created on or before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The name of the image to list the versions of.
   *
   * @public
   */
  ImageName: string | undefined;

  /**
   * A filter that returns only versions modified on or after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only versions modified on or before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * The maximum number of versions to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous call to `ListImageVersions` didn't return the full set of versions, the call returns a token for getting the next set
   * of versions.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The property used to sort results. The default value is `CREATION_TIME`.
   *
   * @public
   */
  SortBy?: ImageVersionSortBy | undefined;

  /**
   * The sort order. The default value is `DESCENDING`.
   *
   * @public
   */
  SortOrder?: ImageVersionSortOrder | undefined;
}

/**
 * @public
 */
export interface ListImageVersionsResponse {
  /**
   * A list of versions and their properties.
   *
   * @public
   */
  ImageVersions?: ImageVersion[] | undefined;

  /**
   * A token for getting the next set of versions, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceComponentsInput {
  /**
   * The field by which to sort the inference components in the response. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: InferenceComponentSortKey | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: OrderKey | undefined;

  /**
   * A token that you use to get the next set of results following a truncated response. If the response to the previous request was
   * truncated, that response provides the value for this token.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of inference components to return in the response. This value defaults to 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filters the results to only those inference components with a name that contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Filters the results to only those inference components that were created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Filters the results to only those inference components that were created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Filters the results to only those inference components that were updated before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * Filters the results to only those inference components that were updated after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Filters the results to only those inference components with the specified status.
   *
   * @public
   */
  StatusEquals?: InferenceComponentStatus | undefined;

  /**
   * An endpoint name to filter the listed inference components. The response includes only those inference components that are hosted at
   * the specified endpoint.
   *
   * @public
   */
  EndpointNameEquals?: string | undefined;

  /**
   * A production variant name to filter the listed inference components. The response includes only those inference components that are
   * hosted at the specified variant.
   *
   * @public
   */
  VariantNameEquals?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceComponentsOutput {
  /**
   * A list of inference components and their properties that matches any of the filters you specified in the request.
   *
   * @public
   */
  InferenceComponents: InferenceComponentSummary[] | undefined;

  /**
   * The token to use in a subsequent request to get the next set of results following a truncated response.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceExperimentsRequest {
  /**
   * Selects inference experiments whose names contain this name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Selects inference experiments of this type. For the possible types of inference experiments, see
   * [CreateInferenceExperiment](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateInferenceExperiment.html).
   *
   * @public
   */
  Type?: InferenceExperimentType | undefined;

  /**
   * Selects inference experiments which are in this status. For the possible statuses, see
   * [DescribeInferenceExperiment](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html).
   *
   * @public
   */
  StatusEquals?: InferenceExperimentStatus | undefined;

  /**
   * Selects inference experiments which were created after this timestamp.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Selects inference experiments which were created before this timestamp.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Selects inference experiments which were last modified after this timestamp.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Selects inference experiments which were last modified before this timestamp.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * The column by which to sort the listed inference experiments.
   *
   * @public
   */
  SortBy?: SortInferenceExperimentsBy | undefined;

  /**
   * The direction of sorting (ascending or descending).
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The response from the last list when returning a list large enough to need tokening.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to select.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListInferenceExperimentsResponse {
  /**
   * List of inference experiments.
   *
   * @public
   */
  InferenceExperiments?: InferenceExperimentSummary[] | undefined;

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
export interface ListInferenceGatewaysRequest {
  /**
   * The name, Amazon Resource Name (ARN), or ID of the global inference gateway.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * The filters to apply to the results. You can filter by `Status` and `ClusterArn`. Multiple
   * filters are combined with a logical AND.
   * @public
   */
  Filters?: GlobalInferenceGatewayMemberFilter[] | undefined;

  /**
   * If the result of the previous `ListInferenceGateways` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of in-cluster inference gateways, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of in-cluster inference gateways to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListInferenceGatewaysResponse {
  /**
   * The summaries of the in-cluster inference gateways, in the order that they were added.
   * @public
   */
  InferenceGatewaySummaries: GlobalInferenceGatewayMemberSummary[] | undefined;

  /**
   * If the result of the previous `ListInferenceGateways` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of in-cluster inference gateways, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceRecommendationsJobsRequest {
  /**
   * A filter that returns only jobs created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only jobs that were last modified after the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs that were last modified before the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A string in the job name. This filter returns only recommendations whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that retrieves only inference recommendations jobs with a specific status.
   *
   * @public
   */
  StatusEquals?: RecommendationJobStatus | undefined;

  /**
   * The parameter by which to sort the results.
   *
   * @public
   */
  SortBy?: ListInferenceRecommendationsJobsSortBy | undefined;

  /**
   * The sort order for the results.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the response to a previous `ListInferenceRecommendationsJobsRequest` request was truncated, the response includes a `NextToken`. To
   * retrieve the next set of recommendations, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of recommendations to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns only jobs that were created for this model.
   *
   * @public
   */
  ModelNameEquals?: string | undefined;

  /**
   * A filter that returns only jobs that were created for this versioned model package.
   *
   * @public
   */
  ModelPackageVersionArnEquals?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceRecommendationsJobsResponse {
  /**
   * The recommendations created from the Amazon SageMaker Inference Recommender job.
   *
   * @public
   */
  InferenceRecommendationsJobs: InferenceRecommendationsJob[] | undefined;

  /**
   * A token for getting the next set of recommendations, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceRecommendationsJobStepsRequest {
  /**
   * The name for the Inference Recommender job.
   *
   * @public
   */
  JobName: string | undefined;

  /**
   * A filter to return benchmarks of a specified status. If this field is left empty, then all benchmarks are returned.
   *
   * @public
   */
  Status?: RecommendationJobStatus | undefined;

  /**
   * A filter to return details about the specified type of subtask.
   *
   * `BENCHMARK`: Evaluate the performance of your model on different instance types.
   *
   * @public
   */
  StepType?: RecommendationStepType | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token that you can specify to return more results from the list. Specify this field if you have a token that was returned from a
   * previous request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceRecommendationsJobStepsResponse {
  /**
   * A list of all subtask details in Inference Recommender.
   *
   * @public
   */
  Steps?: InferenceRecommendationsJobStep[] | undefined;

  /**
   * A token that you can specify in your next request to return more results from the list.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceRoutersInput {
  /**
   * The maximum number of inference routers to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous response was truncated, you receive this token. To get the next set of inference routers, use it in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInferenceRoutersOutput {
  /**
   * A list of summaries of the inference routers.
   *
   * @public
   */
  InferenceRouters: InferenceRouterSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker AI returns this token. To get the next set of inference routers, use it in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListJobsRequest {
  /**
   * The category of jobs to list.
   *
   * @public
   */
  JobCategory: JobCategory | undefined;

  /**
   * If the previous response was truncated, this token retrieves the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of jobs to return in the response. The default value is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns only jobs created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only jobs modified after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs modified before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A string in the job name to filter results. Only jobs whose name contains the specified string are returned.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * The field to sort results by.
   *
   * @public
   */
  SortBy?: SortBy | undefined;

  /**
   * The sort order for results. Valid values are `Ascending` and `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A filter that returns only jobs with the specified status.
   *
   * @public
   */
  StatusEquals?: JobStatus | undefined;
}

/**
 * @public
 */
export interface ListJobsResponse {
  /**
   * If the response is truncated, this token retrieves the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * An array of `JobSummary` objects that provide summary information about the jobs.
   *
   * @public
   */
  JobSummaries: JobSummary[] | undefined;
}

/**
 * @public
 */
export interface ListJobSchemaVersionsRequest {
  /**
   * The category of job schemas to list.
   *
   * @public
   */
  JobCategory: JobCategory | undefined;

  /**
   * If the previous response was truncated, this token retrieves the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of schema versions to return in the response. The default value is 5.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListJobSchemaVersionsResponse {
  /**
   * If the response is truncated, this token retrieves the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * An array of `JobConfigSchemaVersionSummary` objects listing the available schema versions.
   *
   * @public
   */
  JobConfigSchemas: JobConfigSchemaVersionSummary[] | undefined;
}

/**
 * @public
 */
export interface ListLabelingJobsRequest {
  /**
   * A filter that returns only labeling jobs created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only labeling jobs created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only labeling jobs modified after the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only labeling jobs modified before the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * The maximum number of labeling jobs to return in each page of the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the result of the previous `ListLabelingJobs` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of labeling jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A string in the labeling job name. This filter returns only labeling jobs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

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
   * A filter that retrieves only labeling jobs with a specific status.
   *
   * @public
   */
  StatusEquals?: LabelingJobStatus | undefined;
}

/**
 * @public
 */
export interface ListLabelingJobsResponse {
  /**
   * An array of `LabelingJobSummary` objects, each describing a labeling job.
   *
   * @public
   */
  LabelingJobSummaryList?: LabelingJobSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of labeling jobs, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLabelingJobsForWorkteamRequest {
  /**
   * The Amazon Resource Name (ARN) of the work team for which you want to see labeling jobs for.
   *
   * @public
   */
  WorkteamArn: string | undefined;

  /**
   * The maximum number of labeling jobs to return in each page of the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the result of the previous `ListLabelingJobsForWorkteam` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of labeling jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns only labeling jobs created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only labeling jobs created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter the limits jobs to only the ones whose job reference code contains the specified string.
   *
   * @public
   */
  JobReferenceCodeContains?: string | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ListLabelingJobsForWorkteamSortByOptions | undefined;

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
export interface ListLabelingJobsForWorkteamResponse {
  /**
   * An array of `LabelingJobSummary` objects, each describing a labeling job.
   *
   * @public
   */
  LabelingJobSummaryList: LabelingJobForWorkteamSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of labeling jobs, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLeaderboardsRequest {
  /**
   * The maximum number of leaderboards to return in the response. The default is 20.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the result of the previous `ListLeaderboards` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of leaderboards, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLeaderboardsResponse {
  /**
   * The leaderboards in your account in the current Region.
   *
   * @public
   */
  Items?: LeaderboardSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of leaderboards, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLineageGroupsRequest {
  /**
   * A timestamp to filter against lineage groups created after a certain point in time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A timestamp to filter against lineage groups created before a certain point in time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The parameter by which to sort the results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: SortLineageGroupsBy | undefined;

  /**
   * The sort order for the results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of algorithms, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of endpoints to return in the response. This value defaults to 10.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListLineageGroupsResponse {
  /**
   * A list of lineage groups and their properties.
   *
   * @public
   */
  LineageGroupSummaries?: LineageGroupSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of algorithms, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMlflowAppsRequest {
  /**
   * Use the `CreatedAfter` filter to only list MLflow Apps created after a specific date and time. Listed MLflow Apps are shown with a date
   * and time such as `"2024-03-16T01:46:56+00:00"`. The `CreatedAfter` parameter takes in a Unix timestamp.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * Use the `CreatedBefore` filter to only list MLflow Apps created before a specific date and time. Listed MLflow Apps are shown with a
   * date and time such as `"2024-03-16T01:46:56+00:00"`. The `CreatedAfter` parameter takes in a Unix timestamp.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * Filter for Mlflow apps with a specific creation status.
   *
   * @public
   */
  Status?: MlflowAppStatus | undefined;

  /**
   * Filter for Mlflow Apps with the specified version.
   *
   * @public
   */
  MlflowVersion?: string | undefined;

  /**
   * Filter for MLflow Apps with the specified default SageMaker Domain ID.
   *
   * @public
   */
  DefaultForDomainId?: string | undefined;

  /**
   * Filter for MLflow Apps with the specified `AccountDefaultStatus`.
   *
   * @public
   */
  AccountDefaultStatus?: AccountDefaultStatus | undefined;

  /**
   * Filter for MLflow Apps sorting by name, creation time, or creation status.
   *
   * @public
   */
  SortBy?: SortMlflowAppBy | undefined;

  /**
   * Change the order of the listed MLflow Apps. By default, MLflow Apps are listed in `Descending` order by creation time. To change the
   * list order, specify `SortOrder` to be `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous response was truncated, use this token in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of MLflow Apps to list.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The summary of the Mlflow App to list.
 *
 * @public
 */
export interface MlflowAppSummary {
  /**
   * The ARN of a listed MLflow App.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the MLflow App.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The status of the MLflow App.
   *
   * @public
   */
  Status?: MlflowAppStatus | undefined;

  /**
   * The creation time of a listed MLflow App.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The last modified time of a listed MLflow App.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The version of a listed MLflow App.
   *
   * @public
   */
  MlflowVersion?: string | undefined;
}

/**
 * @public
 */
export interface ListMlflowAppsResponse {
  /**
   * A list of MLflow Apps according to chosen filters.
   *
   * @public
   */
  Summaries?: MlflowAppSummary[] | undefined;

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
export interface ListMlflowTrackingServersRequest {
  /**
   * Use the `CreatedAfter` filter to only list tracking servers created after a specific date and time. Listed tracking servers are shown
   * with a date and time such as `"2024-03-16T01:46:56+00:00"`. The `CreatedAfter` parameter takes in a Unix timestamp. To convert a date
   * and time into a Unix timestamp, see [EpochConverter](https://www.epochconverter.com/).
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * Use the `CreatedBefore` filter to only list tracking servers created before a specific date and time. Listed tracking servers are shown
   * with a date and time such as `"2024-03-16T01:46:56+00:00"`. The `CreatedBefore` parameter takes in a Unix timestamp. To convert a date
   * and time into a Unix timestamp, see [EpochConverter](https://www.epochconverter.com/).
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * Filter for tracking servers with a specified creation status.
   *
   * @public
   */
  TrackingServerStatus?: TrackingServerStatus | undefined;

  /**
   * Filter for tracking servers using the specified MLflow version.
   *
   * @public
   */
  MlflowVersion?: string | undefined;

  /**
   * Filter for trackings servers sorting by name, creation time, or creation status.
   *
   * @public
   */
  SortBy?: SortTrackingServerBy | undefined;

  /**
   * Change the order of the listed tracking servers. By default, tracking servers are listed in `Descending` order by creation time. To
   * change the list order, you can specify `SortOrder` to be `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of tracking servers to list.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The summary of the tracking server to list.
 *
 * @public
 */
export interface TrackingServerSummary {
  /**
   * The ARN of a listed tracking server.
   *
   * @public
   */
  TrackingServerArn?: string | undefined;

  /**
   * The name of a listed tracking server.
   *
   * @public
   */
  TrackingServerName?: string | undefined;

  /**
   * The creation time of a listed tracking server.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The last modified time of a listed tracking server.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The creation status of a listed tracking server.
   *
   * @public
   */
  TrackingServerStatus?: TrackingServerStatus | undefined;

  /**
   * The activity status of a listed tracking server.
   *
   * @public
   */
  IsActive?: IsTrackingServerActive | undefined;

  /**
   * The MLflow version used for a listed tracking server.
   *
   * @public
   */
  MlflowVersion?: string | undefined;
}

/**
 * @public
 */
export interface ListMlflowTrackingServersResponse {
  /**
   * A list of tracking servers according to chosen filters.
   *
   * @public
   */
  TrackingServerSummaries?: TrackingServerSummary[] | undefined;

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
export interface ListModelBiasJobDefinitionsRequest {
  /**
   * Name of the endpoint to monitor for model bias.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * Whether to sort results by the `Name` or `CreationTime` field. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: MonitoringJobDefinitionSortKey | undefined;

  /**
   * Whether to sort the results in `Ascending` or `Descending` order. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of model bias jobs to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter for model bias jobs whose name contains a specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only model bias jobs created before a specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only model bias jobs created after a specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;
}

/**
 * @public
 */
export interface ListModelBiasJobDefinitionsResponse {
  /**
   * A JSON array in which each element is a summary for a model bias jobs.
   *
   * @public
   */
  JobDefinitionSummaries: MonitoringJobDefinitionSummary[] | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelCardExportJobsRequest {
  /**
   * List export jobs for the model card with the specified name.
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * List export jobs for the model card with the specified version.
   *
   * @public
   */
  ModelCardVersion?: number | undefined;

  /**
   * Only list model card export jobs that were created after the time specified.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Only list model card export jobs that were created before the time specified.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Only list model card export jobs with names that contain the specified string.
   *
   * @public
   */
  ModelCardExportJobNameContains?: string | undefined;

  /**
   * Only list model card export jobs with the specified status.
   *
   * @public
   */
  StatusEquals?: ModelCardExportJobStatus | undefined;

  /**
   * Sort model card export jobs by either name or creation time. Sorts by creation time by default.
   *
   * @public
   */
  SortBy?: ModelCardExportJobSortBy | undefined;

  /**
   * Sort model card export jobs by ascending or descending order.
   *
   * @public
   */
  SortOrder?: ModelCardExportJobSortOrder | undefined;

  /**
   * If the response to a previous `ListModelCardExportJobs` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of model card export jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of model card export jobs to list.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The summary of the Amazon SageMaker Model Card export job.
 *
 * @public
 */
export interface ModelCardExportJobSummary {
  /**
   * The name of the model card export job.
   *
   * @public
   */
  ModelCardExportJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model card export job.
   *
   * @public
   */
  ModelCardExportJobArn: string | undefined;

  /**
   * The completion status of the model card export job.
   *
   * @public
   */
  Status: ModelCardExportJobStatus | undefined;

  /**
   * The name of the model card that the export job exports.
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * The version of the model card that the export job exports.
   *
   * @public
   */
  ModelCardVersion: number | undefined;

  /**
   * The date and time that the model card export job was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time that the model card export job was last modified..
   *
   * @public
   */
  LastModifiedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListModelCardExportJobsResponse {
  /**
   * The summaries of the listed model card export jobs.
   *
   * @public
   */
  ModelCardExportJobSummaries: ModelCardExportJobSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of model card export jobs, use it in the
   * subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelCardsRequest {
  /**
   * Only list model cards that were created after the time specified.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Only list model cards that were created before the time specified.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The maximum number of model cards to list.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Only list model cards with names that contain the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Only list model cards with the specified approval status.
   *
   * @public
   */
  ModelCardStatus?: ModelCardStatus | undefined;

  /**
   * If the response to a previous `ListModelCards` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * model cards, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Sort model cards by either name or creation time. Sorts by creation time by default.
   *
   * @public
   */
  SortBy?: ModelCardSortBy | undefined;

  /**
   * Sort model cards by ascending or descending order.
   *
   * @public
   */
  SortOrder?: ModelCardSortOrder | undefined;
}

/**
 * A summary of the model card.
 *
 * @public
 */
export interface ModelCardSummary {
  /**
   * The name of the model card.
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model card.
   *
   * @public
   */
  ModelCardArn: string | undefined;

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
  ModelCardStatus: ModelCardStatus | undefined;

  /**
   * The date and time that the model card was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The date and time that the model card was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListModelCardsResponse {
  /**
   * The summaries of the listed model cards.
   *
   * @public
   */
  ModelCardSummaries: ModelCardSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of model cards, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelCardVersionsRequest {
  /**
   * Only list model card versions that were created after the time specified.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Only list model card versions that were created before the time specified.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The maximum number of model card versions to list.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * List model card versions for the model card with the specified name or Amazon Resource Name (ARN).
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * Only list model card versions with the specified approval status.
   *
   * @public
   */
  ModelCardStatus?: ModelCardStatus | undefined;

  /**
   * If the response to a previous `ListModelCardVersions` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of model card versions, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Sort listed model card versions by version. Sorts by version by default.
   *
   * @public
   */
  SortBy?: ModelCardVersionSortBy | undefined;

  /**
   * Sort model card versions by ascending or descending order.
   *
   * @public
   */
  SortOrder?: ModelCardSortOrder | undefined;
}

/**
 * A summary of a specific version of the model card.
 *
 * @public
 */
export interface ModelCardVersionSummary {
  /**
   * The name of the model card.
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model card.
   *
   * @public
   */
  ModelCardArn: string | undefined;

  /**
   * The approval status of the model card version within your organization. Different organizations might have different criteria for model
   * card review and approval.
   *
   * - `Draft`: The model card is a work in progress.
   * - `PendingReview`: The model card is pending review.
   * - `Approved`: The model card is approved.
   * - `Archived`: The model card is archived. No more updates should be made to the model card, but it can still be exported.
   *
   * @public
   */
  ModelCardStatus: ModelCardStatus | undefined;

  /**
   * A version of the model card.
   *
   * @public
   */
  ModelCardVersion: number | undefined;

  /**
   * The date and time that the model card version was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The time date and time that the model card version was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListModelCardVersionsResponse {
  /**
   * The summaries of the listed versions of the model card.
   *
   * @public
   */
  ModelCardVersionSummaryList: ModelCardVersionSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of model card versions, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelExplainabilityJobDefinitionsRequest {
  /**
   * Name of the endpoint to monitor for model explainability.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * Whether to sort results by the `Name` or `CreationTime` field. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: MonitoringJobDefinitionSortKey | undefined;

  /**
   * Whether to sort the results in `Ascending` or `Descending` order. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of jobs to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter for model explainability jobs whose name contains a specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only model explainability jobs created before a specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only model explainability jobs created after a specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;
}

/**
 * @public
 */
export interface ListModelExplainabilityJobDefinitionsResponse {
  /**
   * A JSON array in which each element is a summary for a explainability bias jobs.
   *
   * @public
   */
  JobDefinitionSummaries: MonitoringJobDefinitionSummary[] | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Part of the search expression. You can specify the name and value (domain, task, framework, framework version, task, and model).
 *
 * @public
 */
export interface ModelMetadataFilter {
  /**
   * The name of the of the model to filter by.
   *
   * @public
   */
  Name: ModelMetadataFilterType | undefined;

  /**
   * The value to filter the model metadata.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the
 * expression's condition are included in the search results
 *
 * @public
 */
export interface ModelMetadataSearchExpression {
  /**
   * A list of filter objects.
   *
   * @public
   */
  Filters?: ModelMetadataFilter[] | undefined;
}

/**
 * @public
 */
export interface ListModelMetadataRequest {
  /**
   * One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the
   * expression's condition are included in the search results. Specify the Framework, FrameworkVersion, Domain or Task to filter supported.
   * Filter names and values are case-sensitive.
   *
   * @public
   */
  SearchExpression?: ModelMetadataSearchExpression | undefined;

  /**
   * If the response to a previous `ListModelMetadataResponse` request was truncated, the response includes a NextToken. To retrieve the
   * next set of model metadata, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of models to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * A summary of the model metadata.
 *
 * @public
 */
export interface ModelMetadataSummary {
  /**
   * The machine learning domain of the model.
   *
   * @public
   */
  Domain: string | undefined;

  /**
   * The machine learning framework of the model.
   *
   * @public
   */
  Framework: string | undefined;

  /**
   * The machine learning task of the model.
   *
   * @public
   */
  Task: string | undefined;

  /**
   * The name of the model.
   *
   * @public
   */
  Model: string | undefined;

  /**
   * The framework version of the model.
   *
   * @public
   */
  FrameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface ListModelMetadataResponse {
  /**
   * A structure that holds model metadata.
   *
   * @public
   */
  ModelMetadataSummaries: ModelMetadataSummary[] | undefined;

  /**
   * A token for getting the next set of recommendations, if there are any.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelMonitorConfigsRequest {
  /**
   * The type of the target whose model monitor configurations you want to list.
   *
   * @public
   */
  TargetType: ModelMonitorTargetType | undefined;

  /**
   * The name of the target whose model monitor configurations you want to list: the endpoint name or the Amazon Bedrock model ID, depending
   * on `TargetType`.
   *
   * @public
   */
  TargetName: string | undefined;

  /**
   * If the previous response was truncated, you receive this token. To get the next set of results, use it in your next request.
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
}

/**
 * A monitored target: one SageMaker AI endpoint or Amazon Bedrock model.
 *
 * @public
 */
export interface ModelMonitorTarget {
  /**
   * The type of the target.
   *
   * @public
   */
  TargetType: ModelMonitorTargetType | undefined;

  /**
   * The name of the target: the endpoint name or the Amazon Bedrock model ID, depending on `TargetType`.
   *
   * @public
   */
  TargetName: string | undefined;
}

/**
 * Summary information about a model monitor configuration.
 *
 * @public
 */
export interface ModelMonitorConfigSummary {
  /**
   * The Amazon Resource Name (ARN) of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigArn: string | undefined;

  /**
   * The name of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigName: string | undefined;

  /**
   * The status of the model monitor configuration.
   *
   * @public
   */
  Status: ModelMonitorConfigStatus | undefined;

  /**
   * The target that the model monitor configuration is attached to.
   *
   * @public
   */
  Target: ModelMonitorTarget | undefined;

  /**
   * The date and time that the model monitor configuration was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListModelMonitorConfigsResponse {
  /**
   * A list of summaries of the model monitor configurations.
   *
   * @public
   */
  ModelMonitorConfigSummaries: ModelMonitorConfigSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker AI returns this token. To get the next set of results, use it in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelMonitorExecutionsRequest {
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
   * A filter that returns only executions with the specified status.
   *
   * @public
   */
  StatusEquals?: ModelMonitorExecutionStatus | undefined;

  /**
   * A filter that returns only executions that were scheduled to run after the specified time.
   *
   * @public
   */
  ScheduledAfter?: Date | undefined;

  /**
   * A filter that returns only executions that were scheduled to run before the specified time.
   *
   * @public
   */
  ScheduledBefore?: Date | undefined;

  /**
   * If the previous response was truncated, you receive this token. To get the next set of results, use it in your next request.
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
}

/**
 * Summary information about an execution of a model monitor configuration.
 *
 * @public
 */
export interface ModelMonitorExecutionSummary {
  /**
   * The date and time that the execution was scheduled to run.
   *
   * @public
   */
  ScheduledAt: Date | undefined;

  /**
   * The status of the execution.
   *
   * @public
   */
  Status: ModelMonitorExecutionStatus | undefined;

  /**
   * The date and time that the execution started.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The date and time that the execution ended.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The number of traces that the execution sampled.
   *
   * @public
   */
  TracesSampled?: number | undefined;

  /**
   * The reason that the execution produced no scored result. This field is absent when the execution produced a scored result.
   *
   * @public
   */
  ReasonCode?: ModelMonitorExecutionReasonCode | undefined;
}

/**
 * @public
 */
export interface ListModelMonitorExecutionsResponse {
  /**
   * A list of summaries of the executions.
   *
   * @public
   */
  ModelMonitorExecutionSummaries: ModelMonitorExecutionSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker AI returns this token. To get the next set of results, use it in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelPackageGroupsInput {
  /**
   * A filter that returns only model groups created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only model groups created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The maximum number of results to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in the model group name. This filter returns only model groups whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * If the result of the previous `ListModelPackageGroups` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of model groups, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ModelPackageGroupSortBy | undefined;

  /**
   * The sort order for results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * A filter that returns either model groups shared with you or model groups in your own account. When the value is `CrossAccount`, the
   * results show the resources made discoverable to you from other accounts. When the value is `SameAccount` or `null`, the results show
   * resources from your account. The default is `SameAccount`.
   *
   * @public
   */
  CrossAccountFilterOption?: CrossAccountFilterOption | undefined;
}

/**
 * Summary information about a model group.
 *
 * @public
 */
export interface ModelPackageGroupSummary {
  /**
   * The name of the model group.
   *
   * @public
   */
  ModelPackageGroupName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model group.
   *
   * @public
   */
  ModelPackageGroupArn: string | undefined;

  /**
   * A description of the model group.
   *
   * @public
   */
  ModelPackageGroupDescription?: string | undefined;

  /**
   * The time that the model group was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The status of the model group.
   *
   * @public
   */
  ModelPackageGroupStatus: ModelPackageGroupStatus | undefined;

  /**
   * The managed configuration of the model package group.
   *
   * @public
   */
  ManagedConfiguration?: ManagedConfiguration | undefined;
}

/**
 * @public
 */
export interface ListModelPackageGroupsOutput {
  /**
   * A list of summaries of the model groups in your Amazon Web Services account.
   *
   * @public
   */
  ModelPackageGroupSummaryList: ModelPackageGroupSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of model groups, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelPackagesInput {
  /**
   * A filter that returns only model packages created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only model packages created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The maximum number of model packages to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in the model package name. This filter returns only model packages whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only the model packages with the specified approval status.
   *
   * @public
   */
  ModelApprovalStatus?: ModelApprovalStatus | undefined;

  /**
   * A filter that returns only model versions that belong to the specified model group.
   *
   * @public
   */
  ModelPackageGroupName?: string | undefined;

  /**
   * A filter that returns only the model packages of the specified type. This can be one of the following values.
   *
   * - `UNVERSIONED` - List only unversioined models. This is the default value if no `ModelPackageType` is specified.
   * - `VERSIONED` - List only versioned models.
   * - `BOTH` - List both versioned and unversioned models.
   *
   * @public
   */
  ModelPackageType?: ModelPackageType | undefined;

  /**
   * If the response to a previous `ListModelPackages` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of model packages, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The parameter by which to sort the results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ModelPackageSortBy | undefined;

  /**
   * The sort order for the results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * Provides summary information about a model package.
 *
 * @public
 */
export interface ModelPackageSummary {
  /**
   * The name of the model package.
   *
   * @public
   */
  ModelPackageName?: string | undefined;

  /**
   * If the model package is a versioned model, the model group that the versioned model belongs to.
   *
   * @public
   */
  ModelPackageGroupName?: string | undefined;

  /**
   * If the model package is a versioned model, the version of the model.
   *
   * @public
   */
  ModelPackageVersion?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model package.
   *
   * @public
   */
  ModelPackageArn: string | undefined;

  /**
   * A brief description of the model package.
   *
   * @public
   */
  ModelPackageDescription?: string | undefined;

  /**
   * A timestamp that shows when the model package was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The overall status of the model package.
   *
   * @public
   */
  ModelPackageStatus: ModelPackageStatus | undefined;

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
   * A structure describing the current state of the model in its life cycle.
   *
   * @public
   */
  ModelLifeCycle?: ModelLifeCycle | undefined;

  /**
   * The package registration type of the model package summary.
   *
   * @public
   */
  ModelPackageRegistrationType?: ModelPackageRegistrationType | undefined;
}

/**
 * @public
 */
export interface ListModelPackagesOutput {
  /**
   * An array of `ModelPackageSummary` objects, each of which lists a model package.
   *
   * @public
   */
  ModelPackageSummaryList: ModelPackageSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of model packages, use it in the subsequent
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelQualityJobDefinitionsRequest {
  /**
   * A filter that returns only model quality monitoring job definitions that are associated with the specified endpoint.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * The field to sort results by. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: MonitoringJobDefinitionSortKey | undefined;

  /**
   * Whether to sort the results in `Ascending` or `Descending` order. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the result of the previous `ListModelQualityJobDefinitions` request was truncated, the response includes a `NextToken`. To retrieve
   * the next set of model quality monitoring job definitions, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a call to `ListModelQualityJobDefinitions`.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in the transform job name. This filter returns only model quality monitoring job definitions whose name contains the specified
   * string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only model quality monitoring job definitions created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only model quality monitoring job definitions created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;
}

/**
 * @public
 */
export interface ListModelQualityJobDefinitionsResponse {
  /**
   * A list of summaries of model quality monitoring job definitions.
   *
   * @public
   */
  JobDefinitionSummaries: MonitoringJobDefinitionSummary[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker AI returns this token. To retrieve the next set of model quality monitoring job
   * definitions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListModelsInput {
  /**
   * Sorts the list of results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ModelSortKey | undefined;

  /**
   * The sort order for results. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: OrderKey | undefined;

  /**
   * If the response to a previous `ListModels` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * models, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of models to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A string in the model name. This filter returns only models whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only models created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only models with a creation time greater than or equal to the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;
}

/**
 * Provides summary information about a model.
 *
 * @public
 */
export interface ModelSummary {
  /**
   * The name of the model that you want a summary for.
   *
   * @public
   */
  ModelName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model.
   *
   * @public
   */
  ModelArn: string | undefined;

  /**
   * A timestamp that indicates when the model was created.
   *
   * @public
   */
  CreationTime: Date | undefined;
}

/**
 * @public
 */
export interface ListModelsOutput {
  /**
   * An array of `ModelSummary` objects, each of which lists a model.
   *
   * @public
   */
  Models: ModelSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of models, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMonitoringAlertHistoryRequest {
  /**
   * The name of a monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleName?: string | undefined;

  /**
   * The name of a monitoring alert.
   *
   * @public
   */
  MonitoringAlertName?: string | undefined;

  /**
   * The field used to sort results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: MonitoringAlertHistorySortKey | undefined;

  /**
   * The sort order, whether `Ascending` or `Descending`, of the alert history. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the result of the previous `ListMonitoringAlertHistory` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of alerts in the history, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to display. The default is 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns only alerts created on or before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only alerts created on or after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that retrieves only alerts with a specific status.
   *
   * @public
   */
  StatusEquals?: MonitoringAlertStatus | undefined;
}

/**
 * Provides summary information of an alert's history.
 *
 * @public
 */
export interface MonitoringAlertHistorySummary {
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
   * A timestamp that indicates when the first alert transition occurred in an alert history. An alert transition can be from status
   * `InAlert` to `OK`, or from `OK` to `InAlert`.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The current alert status of an alert.
   *
   * @public
   */
  AlertStatus: MonitoringAlertStatus | undefined;
}

/**
 * @public
 */
export interface ListMonitoringAlertHistoryResponse {
  /**
   * An alert history for a model monitoring schedule.
   *
   * @public
   */
  MonitoringAlertHistory?: MonitoringAlertHistorySummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of alerts, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMonitoringAlertsRequest {
  /**
   * The name of a monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleName: string | undefined;

  /**
   * If the result of the previous `ListMonitoringAlerts` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of alerts in the history, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to display. The default is 100.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * An alert action taken to light up an icon on the Amazon SageMaker Model Dashboard when an alert goes into `InAlert` status.
 *
 * @public
 */
export interface ModelDashboardIndicatorAction {
  /**
   * Indicates whether the alert action is turned on.
   *
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * A list of alert actions taken in response to an alert going into `InAlert` status.
 *
 * @public
 */
export interface MonitoringAlertActions {
  /**
   * An alert action taken to light up an icon on the Model Dashboard when an alert goes into `InAlert` status.
   *
   * @public
   */
  ModelDashboardIndicator?: ModelDashboardIndicatorAction | undefined;
}

/**
 * Provides summary information about a monitor alert.
 *
 * @public
 */
export interface MonitoringAlertSummary {
  /**
   * The name of a monitoring alert.
   *
   * @public
   */
  MonitoringAlertName: string | undefined;

  /**
   * A timestamp that indicates when a monitor alert was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * A timestamp that indicates when a monitor alert was last updated.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The current status of an alert.
   *
   * @public
   */
  AlertStatus: MonitoringAlertStatus | undefined;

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

  /**
   * A list of alert actions taken in response to an alert going into `InAlert` status.
   *
   * @public
   */
  Actions: MonitoringAlertActions | undefined;
}

/**
 * @public
 */
export interface ListMonitoringAlertsResponse {
  /**
   * A JSON array where each element is a summary for a monitoring alert.
   *
   * @public
   */
  MonitoringAlertSummaries?: MonitoringAlertSummary[] | undefined;

  /**
   * If the response is truncated, SageMaker returns this token. To retrieve the next set of alerts, use it in the subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMonitoringExecutionsRequest {
  /**
   * Name of a specific schedule to fetch jobs for.
   *
   * @public
   */
  MonitoringScheduleName?: string | undefined;

  /**
   * Name of a specific endpoint to fetch jobs for.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * Whether to sort the results by the `Status`, `CreationTime`, or `ScheduledTime` field. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: MonitoringExecutionSortKey | undefined;

  /**
   * Whether to sort the results in `Ascending` or `Descending` order. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of jobs to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter for jobs scheduled before a specified time.
   *
   * @public
   */
  ScheduledTimeBefore?: Date | undefined;

  /**
   * Filter for jobs scheduled after a specified time.
   *
   * @public
   */
  ScheduledTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs created before a specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only jobs created after a specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only jobs modified after a specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only jobs modified before a specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that retrieves only jobs with a specific status.
   *
   * @public
   */
  StatusEquals?: ExecutionStatus | undefined;

  /**
   * Gets a list of the monitoring job runs of the specified monitoring job definitions.
   *
   * @public
   */
  MonitoringJobDefinitionName?: string | undefined;

  /**
   * A filter that returns only the monitoring job runs of the specified monitoring type.
   *
   * @public
   */
  MonitoringTypeEquals?: MonitoringType | undefined;
}

/**
 * @public
 */
export interface ListMonitoringExecutionsResponse {
  /**
   * A JSON array in which each element is a summary for a monitoring execution.
   *
   * @public
   */
  MonitoringExecutionSummaries: MonitoringExecutionSummary[] | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMonitoringSchedulesRequest {
  /**
   * Name of a specific endpoint to fetch schedules for.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * Whether to sort the results by the `Status`, `CreationTime`, or `ScheduledTime` field. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: MonitoringScheduleSortKey | undefined;

  /**
   * Whether to sort the results in `Ascending` or `Descending` order. The default is `Descending`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of jobs to return in the response. The default value is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter for monitoring schedules whose name contains a specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only monitoring schedules created before a specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only monitoring schedules created after a specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only monitoring schedules modified before a specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only monitoring schedules modified after a specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only monitoring schedules modified before a specified time.
   *
   * @public
   */
  StatusEquals?: ScheduleStatus | undefined;

  /**
   * Gets a list of the monitoring schedules for the specified monitoring job definition.
   *
   * @public
   */
  MonitoringJobDefinitionName?: string | undefined;

  /**
   * A filter that returns only the monitoring schedules for the specified monitoring type.
   *
   * @public
   */
  MonitoringTypeEquals?: MonitoringType | undefined;
}

/**
 * Summarizes the monitoring schedule.
 *
 * @public
 */
export interface MonitoringScheduleSummary {
  /**
   * The name of the monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleArn: string | undefined;

  /**
   * The creation time of the monitoring schedule.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The last time the monitoring schedule was modified.
   *
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * The status of the monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleStatus: ScheduleStatus | undefined;

  /**
   * The name of the endpoint using the monitoring schedule.
   *
   * @public
   */
  EndpointName?: string | undefined;

  /**
   * The name of the monitoring job definition that the schedule is for.
   *
   * @public
   */
  MonitoringJobDefinitionName?: string | undefined;

  /**
   * The type of the monitoring job definition that the schedule is for.
   *
   * @public
   */
  MonitoringType?: MonitoringType | undefined;
}

/**
 * @public
 */
export interface ListMonitoringSchedulesResponse {
  /**
   * A JSON array in which each element is a summary for a monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleSummaries: MonitoringScheduleSummary[] | undefined;

  /**
   * The token returned if the response is truncated. To retrieve the next set of job executions, use it in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNotebookInstanceLifecycleConfigsInput {
  /**
   * If the result of a `ListNotebookInstanceLifecycleConfigs` request was truncated, the response includes a `NextToken`. To get the next
   * set of lifecycle configurations, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of lifecycle configurations to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Sorts the list of results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: NotebookInstanceLifecycleConfigSortKey | undefined;

  /**
   * The sort order for results.
   *
   * @public
   */
  SortOrder?: NotebookInstanceLifecycleConfigSortOrder | undefined;

  /**
   * A string in the lifecycle configuration name. This filter returns only lifecycle configurations whose name contains the specified
   * string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only lifecycle configurations that were created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only lifecycle configurations that were created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only lifecycle configurations that were modified before the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only lifecycle configurations that were modified after the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;
}

/**
 * Provides a summary of a notebook instance lifecycle configuration.
 *
 * @public
 */
export interface NotebookInstanceLifecycleConfigSummary {
  /**
   * The name of the lifecycle configuration.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the lifecycle configuration.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigArn: string | undefined;

  /**
   * A timestamp that tells when the lifecycle configuration was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * A timestamp that tells when the lifecycle configuration was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListNotebookInstanceLifecycleConfigsOutput {
  /**
   * If the response is truncated, SageMaker AI returns this token. To get the next set of lifecycle configurations, use it in the next
   * request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * An array of `NotebookInstanceLifecycleConfiguration` objects, each listing a lifecycle configuration.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigs?: NotebookInstanceLifecycleConfigSummary[] | undefined;
}

/**
 * @public
 */
export interface ListNotebookInstancesInput {
  /**
   * If the previous call to the `ListNotebookInstances` is truncated, the response includes a `NextToken`. You can use this token in your
   * subsequent `ListNotebookInstances` request to fetch the next set of notebook instances.
   *
   * > **Note:** You might specify a filter or a sort order in your request. When response is truncated, you must use the same values for
   * > the filer and sort order in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of notebook instances to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The field to sort results by. The default is `Name`.
   *
   * @public
   */
  SortBy?: NotebookInstanceSortKey | undefined;

  /**
   * The sort order for results.
   *
   * @public
   */
  SortOrder?: NotebookInstanceSortOrder | undefined;

  /**
   * A string in the notebook instances' name. This filter returns only notebook instances whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that returns only notebook instances that were created before the specified time (timestamp).
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only notebook instances that were created after the specified time (timestamp).
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only notebook instances that were modified before the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A filter that returns only notebook instances that were modified after the specified time (timestamp).
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only notebook instances with the specified status.
   *
   * @public
   */
  StatusEquals?: NotebookInstanceStatus | undefined;

  /**
   * A string in the name of a notebook instances lifecycle configuration associated with this notebook instance. This filter returns only
   * notebook instances associated with a lifecycle configuration with a name that contains the specified string.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigNameContains?: string | undefined;

  /**
   * A string in the name or URL of a Git repository associated with this notebook instance. This filter returns only notebook instances
   * associated with a git repository with a name that contains the specified string.
   *
   * @public
   */
  DefaultCodeRepositoryContains?: string | undefined;

  /**
   * A filter that returns only notebook instances with associated with the specified git repository.
   *
   * @public
   */
  AdditionalCodeRepositoryEquals?: string | undefined;
}

/**
 * Provides summary information for an SageMaker AI notebook instance.
 *
 * @public
 */
export interface NotebookInstanceSummary {
  /**
   * The name of the notebook instance that you want a summary for.
   *
   * @public
   */
  NotebookInstanceName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the notebook instance.
   *
   * @public
   */
  NotebookInstanceArn: string | undefined;

  /**
   * The status of the notebook instance.
   *
   * @public
   */
  NotebookInstanceStatus?: NotebookInstanceStatus | undefined;

  /**
   * The URL that you use to connect to the Jupyter notebook running in your notebook instance.
   *
   * @public
   */
  Url?: string | undefined;

  /**
   * The type of ML compute instance that the notebook instance is running on.
   *
   * @public
   */
  InstanceType?: _InstanceType | undefined;

  /**
   * A timestamp that shows when the notebook instance was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * A timestamp that shows when the notebook instance was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The name of a notebook instance lifecycle configuration associated with this notebook instance.
   *
   * For information about notebook instance lifestyle configurations, see [Step 2.1: (Optional) Customize a Notebook
   * Instance](https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html).
   *
   * @public
   */
  NotebookInstanceLifecycleConfigName?: string | undefined;

  /**
   * The Git repository associated with the notebook instance as its default code repository. This can be either the name of a Git
   * repository stored as a resource in your account, or the URL of a Git repository in [Amazon Web Services
   * CodeCommit](https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html) or in any other Git repository. When you open a
   * notebook instance, it opens in the directory that contains this repository. For more information, see [Associating Git Repositories
   * with SageMaker AI Notebook Instances](https://docs.aws.amazon.com/sagemaker/latest/dg/nbi-git-repo.html).
   *
   * @public
   */
  DefaultCodeRepository?: string | undefined;

  /**
   * An array of up to three Git repositories associated with the notebook instance. These can be either the names of Git repositories
   * stored as resources in your account, or the URL of Git repositories in [Amazon Web Services
   * CodeCommit](https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html) or in any other Git repository. These repositories
   * are cloned at the same level as the default repository of your notebook instance. For more information, see [Associating Git
   * Repositories with SageMaker AI Notebook Instances](https://docs.aws.amazon.com/sagemaker/latest/dg/nbi-git-repo.html).
   *
   * @public
   */
  AdditionalCodeRepositories?: string[] | undefined;
}

/**
 * @public
 */
export interface ListNotebookInstancesOutput {
  /**
   * If the response to the previous `ListNotebookInstances` request was truncated, SageMaker AI returns this token. To retrieve the next
   * set of notebook instances, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * An array of `NotebookInstanceSummary` objects, one for each notebook instance.
   *
   * @public
   */
  NotebookInstances?: NotebookInstanceSummary[] | undefined;
}

/**
 * @public
 */
export interface ListOptimizationJobsRequest {
  /**
   * A token that you use to get the next set of results following a truncated response. If the response to the previous request was
   * truncated, that response provides the value for this token.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of optimization jobs to return in the response. The default is 50.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filters the results to only those optimization jobs that were created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Filters the results to only those optimization jobs that were created before the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * Filters the results to only those optimization jobs that were updated after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * Filters the results to only those optimization jobs that were updated before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * Filters the results to only those optimization jobs that apply the specified optimization techniques. You can specify either
   * `Quantization` or `Compilation`.
   *
   * @public
   */
  OptimizationContains?: string | undefined;

  /**
   * Filters the results to only those optimization jobs with a name that contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Filters the results to only those optimization jobs with the specified status.
   *
   * @public
   */
  StatusEquals?: OptimizationJobStatus | undefined;

  /**
   * The field by which to sort the optimization jobs in the response. The default is `CreationTime`
   *
   * @public
   */
  SortBy?: ListOptimizationJobsSortBy | undefined;

  /**
   * The sort order for results. The default is `Ascending`
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * Summarizes an optimization job by providing some of its key properties.
 *
 * @public
 */
export interface OptimizationJobSummary {
  /**
   * The name that you assigned to the optimization job.
   *
   * @public
   */
  OptimizationJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the optimization job.
   *
   * @public
   */
  OptimizationJobArn: string | undefined;

  /**
   * The time when you created the optimization job.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The current status of the optimization job.
   *
   * @public
   */
  OptimizationJobStatus: OptimizationJobStatus | undefined;

  /**
   * The time when the optimization job started.
   *
   * @public
   */
  OptimizationStartTime?: Date | undefined;

  /**
   * The time when the optimization job finished processing.
   *
   * @public
   */
  OptimizationEndTime?: Date | undefined;

  /**
   * The time when the optimization job was last updated.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The type of instance that hosts the optimized model that you create with the optimization job.
   *
   * @public
   */
  DeploymentInstanceType: OptimizationJobDeploymentInstanceType | undefined;

  /**
   * The maximum number of instances to use for the optimization job.
   *
   * @public
   */
  MaxInstanceCount?: number | undefined;

  /**
   * The optimization techniques that are applied by the optimization job.
   *
   * @public
   */
  OptimizationTypes: string[] | undefined;
}

/**
 * @public
 */
export interface ListOptimizationJobsResponse {
  /**
   * A list of optimization jobs and their properties that matches any of the filters you specified in the request.
   *
   * @public
   */
  OptimizationJobSummaries: OptimizationJobSummary[] | undefined;

  /**
   * The token to use in a subsequent request to get the next set of results following a truncated response.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPartnerAppsRequest {
  /**
   * This parameter defines the maximum number of results that can be returned in a single response. The `MaxResults` parameter is an upper
   * bound, not a target. If there are more results available than the value specified, a `NextToken` is provided in the response. The
   * `NextToken` indicates that the user should get the next set of results by providing this token as a part of a subsequent call. The
   * default value for `MaxResults` is 10.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If the previous response was truncated, you will receive this token. Use it in your next request to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A subset of information related to a SageMaker Partner AI App. This information is used as part of the `ListPartnerApps` API response.
 *
 * @public
 */
export interface PartnerAppSummary {
  /**
   * The ARN of the SageMaker Partner AI App.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The name of the SageMaker Partner AI App.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The type of SageMaker Partner AI App to create. Must be one of the following: `lakera-guard`, `comet`, `deepchecks-llm-evaluation`, or
   * `fiddler`.
   *
   * @public
   */
  Type?: PartnerAppType | undefined;

  /**
   * The status of the SageMaker Partner AI App.
   *
   * @public
   */
  Status?: PartnerAppStatus | undefined;

  /**
   * The creation time of the SageMaker Partner AI App.
   *
   * @public
   */
  CreationTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListPartnerAppsResponse {
  /**
   * The information related to each of the SageMaker Partner AI Apps in an account.
   *
   * @public
   */
  Summaries?: PartnerAppSummary[] | undefined;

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
export interface ListPipelineExecutionsRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the pipeline.
   *
   * @public
   */
  PipelineName: string | undefined;

  /**
   * A filter that returns the pipeline executions that were created after a specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns the pipeline executions that were created before a specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The field by which to sort results. The default is `CreatedTime`.
   *
   * @public
   */
  SortBy?: SortPipelineExecutionsBy | undefined;

  /**
   * The sort order for results.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the result of the previous `ListPipelineExecutions` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of pipeline executions, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of pipeline executions to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The alias of a pipeline version. The response includes only the executions of the version that has this alias when you make the
   * request. If no version of the pipeline has this alias, the request fails with a `ResourceNotFound` error.
   *
   * @public
   */
  PipelineVersionAlias?: string | undefined;
}

/**
 * A pipeline execution summary.
 *
 * @public
 */
export interface PipelineExecutionSummary {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;

  /**
   * The start time of the pipeline execution.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The status of the pipeline execution.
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
   * The display name of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionDisplayName?: string | undefined;

  /**
   * A message generated by SageMaker Pipelines describing why the pipeline execution failed.
   *
   * @public
   */
  PipelineExecutionFailureReason?: string | undefined;

  /**
   * The aliases currently assigned to the pipeline version that the execution ran.
   *
   * @public
   */
  PipelineVersionAliases?: string[] | undefined;
}

/**
 * @public
 */
export interface ListPipelineExecutionsResponse {
  /**
   * Contains a sorted list of pipeline execution summary objects matching the specified filters. Each run summary includes the Amazon
   * Resource Name (ARN) of the pipeline execution, the run date, and the status. This list can be empty.
   *
   * @public
   */
  PipelineExecutionSummaries?: PipelineExecutionSummary[] | undefined;

  /**
   * If the result of the previous `ListPipelineExecutions` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of pipeline executions, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPipelineExecutionStepsRequest {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn?: string | undefined;

  /**
   * If the result of the previous `ListPipelineExecutionSteps` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of pipeline execution steps, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of pipeline execution steps to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The field by which to sort results. The default is `CreatedTime`.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * Metadata for Model steps.
 *
 * @public
 */
export interface ModelStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the created model.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Metadata for a processing job step.
 *
 * @public
 */
export interface ProcessingJobStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the processing job.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Container for the metadata for a Quality check step. For more information, see the topic on [QualityCheck
 * step](https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps.html#step-type-quality-check) in the *Amazon SageMaker
 * Developer Guide*.
 *
 * @public
 */
export interface QualityCheckStepMetadata {
  /**
   * The type of the Quality check step.
   *
   * @public
   */
  CheckType?: string | undefined;

  /**
   * The Amazon S3 URI of the baseline statistics file used for the drift check.
   *
   * @public
   */
  BaselineUsedForDriftCheckStatistics?: string | undefined;

  /**
   * The Amazon S3 URI of the baseline constraints file used for the drift check.
   *
   * @public
   */
  BaselineUsedForDriftCheckConstraints?: string | undefined;

  /**
   * The Amazon S3 URI of the newly calculated baseline statistics file.
   *
   * @public
   */
  CalculatedBaselineStatistics?: string | undefined;

  /**
   * The Amazon S3 URI of the newly calculated baseline constraints file.
   *
   * @public
   */
  CalculatedBaselineConstraints?: string | undefined;

  /**
   * The model package group name.
   *
   * @public
   */
  ModelPackageGroupName?: string | undefined;

  /**
   * The Amazon S3 URI of violation report if violations are detected.
   *
   * @public
   */
  ViolationReport?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Quality check processing job that was run by this step execution.
   *
   * @public
   */
  CheckJobArn?: string | undefined;

  /**
   * This flag indicates if the drift check against the previous baseline will be skipped or not. If it is set to `False`, the previous
   * baseline of the configured check type must be available.
   *
   * @public
   */
  SkipCheck?: boolean | undefined;

  /**
   * This flag indicates if a newly calculated baseline can be accessed through step properties `BaselineUsedForDriftCheckConstraints` and
   * `BaselineUsedForDriftCheckStatistics`. If it is set to `False`, the previous baseline of the configured check type must also be
   * available. These can be accessed through the `BaselineUsedForDriftCheckConstraints` and `BaselineUsedForDriftCheckStatistics`
   * properties.
   *
   * @public
   */
  RegisterNewBaseline?: boolean | undefined;
}

/**
 * Metadata for a register model job step.
 *
 * @public
 */
export interface RegisterModelStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the model package.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Metadata for a training job step.
 *
 * @public
 */
export interface TrainingJobStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the training job that was run by this step execution.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Metadata for a transform job step.
 *
 * @public
 */
export interface TransformJobStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the transform job that was run by this step execution.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Metadata for a tuning step.
 *
 * @public
 */
export interface TuningJobStepMetaData {
  /**
   * The Amazon Resource Name (ARN) of the tuning job that was run by this step execution.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Metadata for a step execution.
 *
 * @public
 */
export interface PipelineExecutionStepMetadata {
  /**
   * The Amazon Resource Name (ARN) of the training job that was run by this step execution.
   *
   * @public
   */
  TrainingJob?: TrainingJobStepMetadata | undefined;

  /**
   * The Amazon Resource Name (ARN) of the processing job that was run by this step execution.
   *
   * @public
   */
  ProcessingJob?: ProcessingJobStepMetadata | undefined;

  /**
   * The Amazon Resource Name (ARN) of the transform job that was run by this step execution.
   *
   * @public
   */
  TransformJob?: TransformJobStepMetadata | undefined;

  /**
   * The Amazon Resource Name (ARN) of the tuning job that was run by this step execution.
   *
   * @public
   */
  TuningJob?: TuningJobStepMetaData | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model that was created by this step execution.
   *
   * @public
   */
  Model?: ModelStepMetadata | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model package that the model was registered to by this step execution.
   *
   * @public
   */
  RegisterModel?: RegisterModelStepMetadata | undefined;

  /**
   * The outcome of the condition evaluation that was run by this step execution.
   *
   * @public
   */
  Condition?: ConditionStepMetadata | undefined;

  /**
   * The URL of the Amazon SQS queue used by this step execution, the pipeline generated token, and a list of output parameters.
   *
   * @public
   */
  Callback?: CallbackStepMetadata | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Lambda function that was run by this step execution and a list of output parameters.
   *
   * @public
   */
  Lambda?: LambdaStepMetadata | undefined;

  /**
   * The configurations and outcomes of an Amazon EMR step execution.
   *
   * @public
   */
  EMR?: EMRStepMetadata | undefined;

  /**
   * The configurations and outcomes of an Amazon EMR Serverless step execution.
   *
   * @public
   */
  EMRServerless?: EMRServerlessStepMetadata | undefined;

  /**
   * The configurations and outcomes of the check step execution. This includes:
   *
   * - The type of the check conducted.
   * - The Amazon S3 URIs of baseline constraints and statistics files to be used for the drift check.
   * - The Amazon S3 URIs of newly calculated baseline constraints and statistics.
   * - The model package group name provided.
   * - The Amazon S3 URI of the violation report if violations detected.
   * - The Amazon Resource Name (ARN) of check processing job initiated by the step execution.
   * - The Boolean flags indicating if the drift check is skipped.
   * - If step property `BaselineUsedForDriftCheck` is set the same as `CalculatedBaseline`.
   *
   * @public
   */
  QualityCheck?: QualityCheckStepMetadata | undefined;

  /**
   * Container for the metadata for a Clarify check step. The configurations and outcomes of the check step execution. This includes:
   *
   * - The type of the check conducted,
   * - The Amazon S3 URIs of baseline constraints and statistics files to be used for the drift check.
   * - The Amazon S3 URIs of newly calculated baseline constraints and statistics.
   * - The model package group name provided.
   * - The Amazon S3 URI of the violation report if violations detected.
   * - The Amazon Resource Name (ARN) of check processing job initiated by the step execution.
   * - The boolean flags indicating if the drift check is skipped.
   * - If step property `BaselineUsedForDriftCheck` is set the same as `CalculatedBaseline`.
   *
   * @public
   */
  ClarifyCheck?: ClarifyCheckStepMetadata | undefined;

  /**
   * The configurations and outcomes of a Fail step execution.
   *
   * @public
   */
  Fail?: FailStepMetadata | undefined;

  /**
   * The Amazon Resource Name (ARN) of the AutoML job that was run by this step.
   *
   * @public
   */
  AutoMLJob?: AutoMLJobStepMetadata | undefined;

  /**
   * The endpoint that was invoked during this step execution.
   *
   * @public
   */
  Endpoint?: EndpointStepMetadata | undefined;

  /**
   * The endpoint configuration used to create an endpoint during this step execution.
   *
   * @public
   */
  EndpointConfig?: EndpointConfigStepMetadata | undefined;

  /**
   * The metadata of the Amazon Bedrock custom model used in the pipeline execution step.
   *
   * @public
   */
  BedrockCustomModel?: BedrockCustomModelMetadata | undefined;

  /**
   * The metadata of the Amazon Bedrock custom model deployment used in pipeline execution step.
   *
   * @public
   */
  BedrockCustomModelDeployment?: BedrockCustomModelDeploymentMetadata | undefined;

  /**
   * The metadata of the Amazon Bedrock provisioned model throughput used in the pipeline execution step.
   *
   * @public
   */
  BedrockProvisionedModelThroughput?: BedrockProvisionedModelThroughputMetadata | undefined;

  /**
   * The metadata of Amazon Bedrock model import used in pipeline execution step.
   *
   * @public
   */
  BedrockModelImport?: BedrockModelImportMetadata | undefined;

  /**
   * The metadata of the inference component used in pipeline execution step.
   *
   * @public
   */
  InferenceComponent?: InferenceComponentMetadata | undefined;

  /**
   * The metadata of the lineage used in pipeline execution step.
   *
   * @public
   */
  Lineage?: LineageMetadata | undefined;

  /**
   * The metadata for a SageMaker job used in a pipeline execution step.
   *
   * @public
   */
  Job?: JobStepMetadata | undefined;

  /**
   * The metadata for the Athena step execution.
   *
   * @public
   */
  Athena?: AthenaStepMetadata | undefined;

  /**
   * The metadata for the cleanup step execution.
   *
   * @public
   */
  Cleanup?: CleanupStepMetadata | undefined;

  /**
   * The metadata for the ForEach step execution.
   *
   * @public
   */
  ForEach?: ForEachStepMetadata | undefined;

  /**
   * The metadata for the HubContent step execution.
   *
   * @public
   */
  HubContent?: HubContentStepMetadata | undefined;
}

/**
 * The ARN from an execution of the current pipeline.
 *
 * @public
 */
export interface SelectiveExecutionResult {
  /**
   * The ARN from an execution of the current pipeline.
   *
   * @public
   */
  SourcePipelineExecutionArn?: string | undefined;
}

/**
 * An execution of a step in a pipeline.
 *
 * @public
 */
export interface PipelineExecutionStep {
  /**
   * The name of the step that is executed.
   *
   * @public
   */
  StepName?: string | undefined;

  /**
   * The display name of the step.
   *
   * @public
   */
  StepDisplayName?: string | undefined;

  /**
   * The description of the step.
   *
   * @public
   */
  StepDescription?: string | undefined;

  /**
   * The time that the step started executing.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The time that the step stopped executing.
   *
   * @public
   */
  EndTime?: Date | undefined;

  /**
   * The status of the step execution.
   *
   * @public
   */
  StepStatus?: StepStatus | undefined;

  /**
   * If this pipeline execution step was cached, details on the cache hit.
   *
   * @public
   */
  CacheHitResult?: CacheHitResult | undefined;

  /**
   * The reason why the step failed execution. This is only returned if the step failed its execution.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * Metadata to run the pipeline step.
   *
   * @public
   */
  Metadata?: PipelineExecutionStepMetadata | undefined;

  /**
   * The current attempt of the execution step. For more information, see [Retry Policy for SageMaker Pipelines
   * steps](https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-retry-policy.html).
   *
   * @public
   */
  AttemptCount?: number | undefined;

  /**
   * The ARN from an execution of the current pipeline from which results are reused for this step.
   *
   * @public
   */
  SelectiveExecutionResult?: SelectiveExecutionResult | undefined;

  /**
   * The context for the iteration of a ForEach step that generated this step execution.
   *
   * @public
   */
  IterationContext?: IterationContext | undefined;
}

/**
 * @public
 */
export interface ListPipelineExecutionStepsResponse {
  /**
   * A list of `PipeLineExecutionStep` objects. Each `PipeLineExecutionStep` consists of StepName, StartTime, EndTime, StepStatus, and
   * Metadata. Metadata is an object with properties for each job that contains relevant information about the job created by the step.
   *
   * @public
   */
  PipelineExecutionSteps?: PipelineExecutionStep[] | undefined;

  /**
   * If the result of the previous `ListPipelineExecutionSteps` request was truncated, the response includes a `NextToken`. To retrieve the
   * next set of pipeline execution steps, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPipelineParametersForExecutionRequest {
  /**
   * The Amazon Resource Name (ARN) of the pipeline execution.
   *
   * @public
   */
  PipelineExecutionArn: string | undefined;

  /**
   * If the result of the previous `ListPipelineParametersForExecution` request was truncated, the response includes a `NextToken`. To
   * retrieve the next set of parameters, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of parameters to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Assigns a value to a named Pipeline parameter.
 *
 * @public
 */
export interface Parameter {
  /**
   * The name of the parameter to assign a value to. This parameter name must match a named parameter in the pipeline definition.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The literal value for the parameter.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface ListPipelineParametersForExecutionResponse {
  /**
   * Contains a list of pipeline parameters. This list can be empty.
   *
   * @public
   */
  PipelineParameters?: Parameter[] | undefined;

  /**
   * If the result of the previous `ListPipelineParametersForExecution` request was truncated, the response includes a `NextToken`. To
   * retrieve the next set of parameters, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPipelinesRequest {
  /**
   * The prefix of the pipeline name.
   *
   * @public
   */
  PipelineNamePrefix?: string | undefined;

  /**
   * A filter that returns the pipelines that were created after a specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns the pipelines that were created before a specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The field by which to sort results. The default is `CreatedTime`.
   *
   * @public
   */
  SortBy?: SortPipelinesBy | undefined;

  /**
   * The sort order for results.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the result of the previous `ListPipelines` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * pipelines, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of pipelines to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filters the pipelines by who manages them. Specify `AWS` to return pipelines that Amazon Web Services manages, or `CUSTOMER` to return
   * pipelines that you created. If you don't specify a value, the response includes only pipelines that you created.
   *
   * @public
   */
  ManagedBy?: PipelineManagedBy | undefined;
}

/**
 * A summary of a pipeline.
 *
 * @public
 */
export interface PipelineSummary {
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
   * The Amazon Resource Name (ARN) that the pipeline used to execute.
   *
   * @public
   */
  RoleArn?: string | undefined;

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
   * The last time that a pipeline execution began.
   *
   * @public
   */
  LastExecutionTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListPipelinesResponse {
  /**
   * Contains a sorted list of `PipelineSummary` objects matching the specified filters. Each `PipelineSummary` consists of PipelineArn,
   * PipelineName, ExperimentName, PipelineDescription, CreationTime, LastModifiedTime, LastRunTime, and RoleArn. This list can be empty.
   *
   * @public
   */
  PipelineSummaries?: PipelineSummary[] | undefined;

  /**
   * If the result of the previous `ListPipelines` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * pipelines, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPipelineVersionsRequest {
  /**
   * The Amazon Resource Name (ARN) of the pipeline.
   *
   * @public
   */
  PipelineName: string | undefined;

  /**
   * A filter that returns the pipeline versions that were created after a specified time.
   *
   * @public
   */
  CreatedAfter?: Date | undefined;

  /**
   * A filter that returns the pipeline versions that were created before a specified time.
   *
   * @public
   */
  CreatedBefore?: Date | undefined;

  /**
   * The sort order for the results.
   *
   * @public
   */
  SortOrder?: SortOrder | undefined;

  /**
   * If the result of the previous `ListPipelineVersions` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of pipeline versions, use this token in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of pipeline versions to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The summary of the pipeline version.
 *
 * @public
 */
export interface PipelineVersionSummary {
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
   * The creation time of the pipeline version.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The description of the pipeline version.
   *
   * @public
   */
  PipelineVersionDescription?: string | undefined;

  /**
   * The display name of the pipeline version.
   *
   * @public
   */
  PipelineVersionDisplayName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the most recent pipeline execution created from this pipeline version.
   *
   * @public
   */
  LastExecutionPipelineExecutionArn?: string | undefined;

  /**
   * The aliases assigned to the pipeline version.
   *
   * @public
   */
  PipelineVersionAliases?: string[] | undefined;
}

/**
 * @public
 */
export interface ListPipelineVersionsResponse {
  /**
   * Contains a sorted list of pipeline version summary objects matching the specified filters. Each version summary includes the pipeline
   * version ID, the creation date, and the last pipeline execution created from that version. This list can be empty.
   *
   * @public
   */
  PipelineVersionSummaries?: PipelineVersionSummary[] | undefined;

  /**
   * If the result of the previous `ListPipelineVersions` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of pipeline versions, use this token in your next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListProcessingJobsRequest {
  /**
   * A filter that returns only processing jobs created after the specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns only processing jobs created after the specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * A filter that returns only processing jobs modified after the specified time.
   *
   * @public
   */
  LastModifiedTimeAfter?: Date | undefined;

  /**
   * A filter that returns only processing jobs modified before the specified time.
   *
   * @public
   */
  LastModifiedTimeBefore?: Date | undefined;

  /**
   * A string in the processing job name. This filter returns only processing jobs whose name contains the specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * A filter that retrieves only processing jobs with a specific status.
   *
   * @public
   */
  StatusEquals?: ProcessingJobStatus | undefined;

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
   * If the result of the previous `ListProcessingJobs` request was truncated, the response includes a `NextToken`. To retrieve the next set
   * of processing jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of processing jobs to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary of information about a processing job.
 *
 * @public
 */
export interface ProcessingJobSummary {
  /**
   * The name of the processing job.
   *
   * @public
   */
  ProcessingJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the processing job..
   *
   * @public
   */
  ProcessingJobArn: string | undefined;

  /**
   * The time at which the processing job was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The time at which the processing job completed.
   *
   * @public
   */
  ProcessingEndTime?: Date | undefined;

  /**
   * A timestamp that indicates the last time the processing job was modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * The status of the processing job.
   *
   * @public
   */
  ProcessingJobStatus: ProcessingJobStatus | undefined;

  /**
   * A string, up to one KB in size, that contains the reason a processing job failed, if it failed.
   *
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * An optional string, up to one KB in size, that contains metadata from the processing container when the processing job exits.
   *
   * @public
   */
  ExitMessage?: string | undefined;
}

/**
 * @public
 */
export interface ListProcessingJobsResponse {
  /**
   * An array of `ProcessingJobSummary` objects, each listing a processing job.
   *
   * @public
   */
  ProcessingJobSummaries: ProcessingJobSummary[] | undefined;

  /**
   * If the response is truncated, Amazon SageMaker returns this token. To retrieve the next set of processing jobs, use it in the
   * subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListProjectsInput {
  /**
   * A filter that returns the projects that were created after a specified time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * A filter that returns the projects that were created before a specified time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The maximum number of projects to return in the response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A filter that returns the projects whose name contains a specified string.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * If the result of the previous `ListProjects` request was truncated, the response includes a `NextToken`. To retrieve the next set of
   * projects, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The field by which to sort results. The default is `CreationTime`.
   *
   * @public
   */
  SortBy?: ProjectSortBy | undefined;

  /**
   * The sort order for results. The default is `Ascending`.
   *
   * @public
   */
  SortOrder?: ProjectSortOrder | undefined;

  /**
   * A filter that returns only projects of the specified type. A `CLASSIC` filter also returns projects that have no project type.
   *
   * @public
   */
  ProjectType?: ProjectType | undefined;
}

/**
 * Information about a project.
 *
 * @public
 */
export interface ProjectSummary {
  /**
   * The name of the project.
   *
   * @public
   */
  ProjectName: string | undefined;

  /**
   * The description of the project.
   *
   * @public
   */
  ProjectDescription?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the project.
   *
   * @public
   */
  ProjectArn: string | undefined;

  /**
   * The ID of the project.
   *
   * @public
   */
  ProjectId: string | undefined;

  /**
   * The time that the project was created.
   *
   * @public
   */
  CreationTime: Date | undefined;

  /**
   * The status of the project.
   *
   * @public
   */
  ProjectStatus: ProjectStatus | undefined;

  /**
   * The type of the project.
   *
   * @public
   */
  ProjectType?: ProjectType | undefined;
}

/**
 * @public
 */
export interface ListProjectsOutput {
  /**
   * A list of summaries of projects.
   *
   * @public
   */
  ProjectSummaryList: ProjectSummary[] | undefined;

  /**
   * If the result of the previous `ListCompilationJobs` request was truncated, the response includes a `NextToken`. To retrieve the next
   * set of model compilation jobs, use the token in the next request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourceCatalogsRequest {
  /**
   * A string that partially matches one or more `ResourceCatalog`s names. Filters `ResourceCatalog` by name.
   *
   * @public
   */
  NameContains?: string | undefined;

  /**
   * Use this parameter to search for `ResourceCatalog`s created after a specific date and time.
   *
   * @public
   */
  CreationTimeAfter?: Date | undefined;

  /**
   * Use this parameter to search for `ResourceCatalog`s created before a specific date and time.
   *
   * @public
   */
  CreationTimeBefore?: Date | undefined;

  /**
   * The order in which the resource catalogs are listed.
   *
   * @public
   */
  SortOrder?: ResourceCatalogSortOrder | undefined;

  /**
   * The value on which the resource catalog list is sorted.
   *
   * @public
   */
  SortBy?: ResourceCatalogSortBy | undefined;

  /**
   * The maximum number of results returned by `ListResourceCatalogs`.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token to resume pagination of `ListResourceCatalogs` results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A resource catalog containing all of the resources of a specific resource type within a resource owner account. For an example on
 * sharing the Amazon SageMaker Feature Store `DefaultFeatureGroupCatalog`, see [Share Amazon SageMaker Catalog resource
 * type](https://docs.aws.amazon.com/sagemaker/latest/APIReference/feature-store-cross-account-discoverability-share-sagemaker-catalog.html)
 * in the Amazon SageMaker Developer Guide.
 *
 * @public
 */
export interface ResourceCatalog {
  /**
   * The Amazon Resource Name (ARN) of the `ResourceCatalog`.
   *
   * @public
   */
  ResourceCatalogArn: string | undefined;

  /**
   * The name of the `ResourceCatalog`.
   *
   * @public
   */
  ResourceCatalogName: string | undefined;

  /**
   * A free form description of the `ResourceCatalog`.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * The time the `ResourceCatalog` was created.
   *
   * @public
   */
  CreationTime: Date | undefined;
}

/**
 * @public
 */
export interface ListResourceCatalogsResponse {
  /**
   * A list of the requested `ResourceCatalog`s.
   *
   * @public
   */
  ResourceCatalogs?: ResourceCatalog[] | undefined;

  /**
   * A token to resume pagination of `ListResourceCatalogs` results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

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
