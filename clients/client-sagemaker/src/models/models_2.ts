// smithy-typescript generated code
import type {
  _InstanceType,
  AccountDefaultStatus,
  AppType,
  BatchStrategy,
  CaptureStatus,
  CustomizationTechnique,
  DataDistributionType,
  DcgmMetricLevel,
  DeepHealthCheckType,
  DirectInternetAccess,
  EnabledOrDisabled,
  EvaluationType,
  FeatureStatus,
  HostMetricLevel,
  HubContentType,
  InferenceExecutionMode,
  InputMode,
  IPAddressType,
  JobCategory,
  JoinSource,
  LeaderboardType,
  ManagedStorageType,
  ModelApprovalStatus,
  ModelCardStatus,
  ModelPackageRegistrationType,
  ModelRegistrationMode,
  ModelSpeculativeDecodingS3DataType,
  ModelSpeculativeDecodingTechnique,
  MonitoringProblemType,
  MonitoringType,
  NcclMetricLevel,
  NetworkMetricLevel,
  NotebookInstanceAcceleratorType,
  OptimizationJobDeploymentInstanceType,
  PartnerAppAuthType,
  PartnerAppType,
  Peft,
  ProcessingInstanceType,
  ProcessingS3CompressionType,
  ProcessingS3DataDistributionType,
  ProcessingS3DataType,
  ProcessingS3InputMode,
  ProcessingS3UploadMode,
  RedshiftResultCompressionType,
  RedshiftResultFormat,
  RetentionType,
  RootAccess,
  RuleEvaluationStatus,
  ServerlessJobType,
  SharingType,
  SkipModelValidation,
  Statistic,
  StudioLifecycleConfigAppType,
  TrackingServerSize,
  TrialComponentPrimaryStatus,
  WorkforceIpAddressType,
} from "./enums";
import type {
  AccessControlConfiguration,
  AdditionalInferenceSpecificationDefinition,
  AlgorithmSpecification,
  AppSpecification,
  ArtifactSource,
  AthenaDatasetDefinition,
  BatchDataCaptureConfig,
  BatchTransformInput,
  BedrockModelSource,
  Bias,
  CfnCreateTemplateProvider,
  Channel,
  CheckpointConfig,
  InferenceSpecification,
  MetricsSource,
  ModelDataSource,
  OutputDataConfig,
  ResourceConfig,
  ResourceSpec,
  StoppingCondition,
  Tag,
  TransformInput,
  TransformJobDefinition,
  TransformOutput,
  TransformResources,
  VpcConfig,
} from "./models_0";
import type {
  CodeCommitConfig,
  CodeRepository,
  CognitoConfig,
  CognitoMemberDefinition,
  CollectionConfiguration,
  ContainerDefinition,
  EndpointInput,
  HumanTaskConfig,
  JupyterServerAppSettings,
  KernelGatewayAppSettings,
  LabelingJobAlgorithmsConfig,
  LabelingJobInputConfig,
  LabelingJobOutputConfig,
  MetadataProperties,
  MonitoringConstraintsResource,
  MonitoringNetworkConfig,
  MonitoringOutputConfig,
  MonitoringResources,
  MonitoringStatisticsResource,
  MonitoringStoppingCondition,
  RetryStrategy,
  UserSettings,
} from "./models_1";

/**
 * A set of conditions for stopping a labeling job. If any of the conditions are met, the job is automatically stopped. You can use these
 * conditions to control the cost of data labeling.
 *
 * > **Note:** Labeling jobs fail after 30 days with an appropriate client error message.
 *
 * @public
 */
export interface LabelingJobStoppingConditions {
  /**
   * The maximum number of objects that can be labeled by human workers.
   *
   * @public
   */
  MaxHumanLabeledObjectCount?: number | undefined;

  /**
   * The maximum number of input data objects that should be labeled.
   *
   * @public
   */
  MaxPercentageOfInputDatasetLabeled?: number | undefined;
}

/**
 * @public
 */
export interface CreateLabelingJobRequest {
  /**
   * The name of the labeling job. This name is used to identify the job in a list of labeling jobs. Labeling job names must be unique
   * within an Amazon Web Services account and region. `LabelingJobName` is not case sensitive. For example, Example-job and example-job are
   * considered the same labeling job name by Ground Truth.
   *
   * @public
   */
  LabelingJobName: string | undefined;

  /**
   * The attribute name to use for the label in the output manifest file. This is the key for the key/value pair formed with the label that
   * a worker assigns to the object. The `LabelAttributeName` must meet the following requirements.
   *
   * - The name can't end with "-metadata".
   * - If you are using one of the [built-in task types](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-task-types.html) or one of the
   *   following, the attribute name *must* end with "-ref".
   *
   *   - Image semantic segmentation (`SemanticSegmentation)` and adjustment (`AdjustmentSemanticSegmentation`) labeling jobs for this task
   *     type. One exception is that verification (`VerificationSemanticSegmentation`) *must not* end with -"ref".
   *   - Video frame object detection (`VideoObjectDetection`), and adjustment and verification (`AdjustmentVideoObjectDetection`) labeling
   *     jobs for this task type.
   *   - Video frame object tracking (`VideoObjectTracking`), and adjustment and verification (`AdjustmentVideoObjectTracking`) labeling
   *     jobs for this task type.
   *   - 3D point cloud semantic segmentation (`3DPointCloudSemanticSegmentation`), and adjustment and verification
   *     (`Adjustment3DPointCloudSemanticSegmentation`) labeling jobs for this task type.
   *   - 3D point cloud object tracking (`3DPointCloudObjectTracking`), and adjustment and verification
   *     (`Adjustment3DPointCloudObjectTracking`) labeling jobs for this task type.
   *
   * > **Important:** If you are creating an adjustment or verification labeling job, you must use a *different* `LabelAttributeName` than
   * > the one used in the original labeling job. The original labeling job is the Ground Truth labeling job that produced the labels that
   * > you want verified or adjusted. To learn more about adjustment and verification labeling jobs, see [Verify and Adjust
   * > Labels](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-verification-data.html).
   *
   * @public
   */
  LabelAttributeName: string | undefined;

  /**
   * Input data for the labeling job, such as the Amazon S3 location of the data objects and the location of the manifest file that
   * describes the data objects.
   *
   * You must specify at least one of the following: `S3DataSource` or `SnsDataSource`.
   *
   * - Use `SnsDataSource` to specify an SNS input topic for a streaming labeling job. If you do not specify and SNS input topic ARN, Ground
   *   Truth will create a one-time labeling job that stops after all data objects in the input manifest file have been labeled.
   * - Use `S3DataSource` to specify an input manifest file for both streaming and one-time labeling jobs. Adding an `S3DataSource` is
   *   optional if you use `SnsDataSource` to create a streaming labeling job.
   *
   * If you use the Amazon Mechanical Turk workforce, your input data should not include confidential information, personal information or
   * protected health information. Use `ContentClassifiers` to specify that your data is free of personally identifiable information and
   * adult content.
   *
   * @public
   */
  InputConfig: LabelingJobInputConfig | undefined;

  /**
   * The location of the output data and the Amazon Web Services Key Management Service key ID for the key used to encrypt the output data,
   * if any.
   *
   * @public
   */
  OutputConfig: LabelingJobOutputConfig | undefined;

  /**
   * The Amazon Resource Number (ARN) that Amazon SageMaker assumes to perform tasks on your behalf during data labeling. You must grant
   * this role the necessary permissions so that Amazon SageMaker can successfully complete data labeling.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The S3 URI of the file, referred to as a *label category configuration file*, that defines the categories used to label the data
   * objects.
   *
   * For 3D point cloud and video frame task types, you can add label category attributes and frame attributes to your label category
   * configuration file. To learn how, see [Create a Labeling Category Configuration File for 3D Point Cloud Labeling
   * Jobs](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-point-cloud-label-category-config.html).
   *
   * For named entity recognition jobs, in addition to `"labels"`, you must provide worker instructions in the label category configuration
   * file using the `"instructions"` parameter:
   * `"instructions": \{"shortInstruction":"<h1>Add header</h1><p>Add Instructions</p>", "fullInstruction":"<p>Add additional instructions.</p>"\}`.
   * For details and an example, see [Create a Named Entity Recognition Labeling Job
   * (API)](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-named-entity-recg.html#sms-creating-ner-api).
   *
   * For all other [built-in task types](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-task-types.html) and [custom
   * tasks](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-custom-templates.html), your label category configuration file must be a
   * JSON file in the following format. Identify the labels you want to use by replacing `label_1`, `label_2`,`...`,`label_n` with your
   * label categories.
   *
   * `\{`
   *
   * `"document-version": "2018-11-28",`
   *
   * `"labels": [\{"label": "label_1"\},\{"label": "label_2"\},...\{"label": "label_n"\}]`
   *
   * `\}`
   *
   * Note the following about the label category configuration file:
   *
   * - For image classification and text classification (single and multi-label) you must specify at least two label categories. For all
   *   other task types, the minimum number of label categories required is one.
   * - Each label category must be unique, you cannot specify duplicate label categories.
   * - If you create a 3D point cloud or video frame adjustment or verification labeling job, you must include `auditLabelAttributeName` in
   *   the label category configuration. Use this parameter to enter the
   *   [`LabelAttributeName`](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateLabelingJob.html#sagemaker-CreateLabelingJob-request-LabelAttributeName)
   *   of the labeling job you want to adjust or verify annotations of.
   *
   * @public
   */
  LabelCategoryConfigS3Uri?: string | undefined;

  /**
   * A set of conditions for stopping the labeling job. If any of the conditions are met, the job is automatically stopped. You can use
   * these conditions to control the cost of data labeling.
   *
   * @public
   */
  StoppingConditions?: LabelingJobStoppingConditions | undefined;

  /**
   * Configures the information required to perform automated data labeling.
   *
   * @public
   */
  LabelingJobAlgorithmsConfig?: LabelingJobAlgorithmsConfig | undefined;

  /**
   * Configures the labeling task and how it is presented to workers; including, but not limited to price, keywords, and batch size (task
   * count).
   *
   * @public
   */
  HumanTaskConfig: HumanTaskConfig | undefined;

  /**
   * An array of key/value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-what) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateLabelingJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the labeling job. You use this ARN to identify the labeling job.
   *
   * @public
   */
  LabelingJobArn: string | undefined;
}

/**
 * The metrics that candidates are expected to report for one evaluation criterion.
 *
 * @public
 */
export interface LeaderboardRequiredMetric {
  /**
   * The name of the evaluation criterion.
   *
   * @public
   */
  CriterionName: string | undefined;

  /**
   * The names of the metrics for the criterion.
   *
   * @public
   */
  MetricNames: string[] | undefined;
}

/**
 * @public
 */
export interface CreateLeaderboardRequest {
  /**
   * The name of the leaderboard. The name must be unique in your account in the current Region.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The type of the leaderboard. The type determines what kind of candidates the leaderboard ranks.
   *
   * @public
   */
  Type: LeaderboardType | undefined;

  /**
   * A description of the leaderboard.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The metrics that you expect each candidate on the leaderboard to report, grouped by evaluation criterion. SageMaker stores this list
   * with the leaderboard and returns it in `GetLeaderboard`. `AddCandidate` doesn't check evaluation metrics against this list. You can't
   * change the list after you create the leaderboard.
   *
   * @public
   */
  RequiredMetrics?: LeaderboardRequiredMetric[] | undefined;

  /**
   * A unique, case-sensitive identifier for the request. If you don't specify a client token, the Amazon Web Services SDKs and the Amazon
   * Web Services CLI generate one for you.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * Tags to apply to the leaderboard. You can add tags to your leaderboard in the same way you add them in other Amazon Web Services
   * services that support tagging. For more information about tagging Amazon Web Services resources, see [Tagging your Amazon Web Services
   * resources](https://docs.aws.amazon.com/tag-editor/latest/userguide/tagging.html) in the *Tagging Amazon Web Services Resources User
   * Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateLeaderboardResponse {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface CreateMlflowAppRequest {
  /**
   * A string identifying the MLflow app name. This string is not part of the tracking server ARN.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The S3 URI for a general purpose bucket to use as the MLflow App artifact store.
   *
   * @public
   */
  ArtifactStoreUri: string | undefined;

  /**
   * The Amazon Resource Name (ARN) for an IAM role in your account that the MLflow App uses to access the artifact store in Amazon S3. The
   * role should have the `AmazonS3FullAccess` permission.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The ID of the Amazon Web Services KMS key used to encrypt the data at rest associated with the MLflow App. If you don't specify a
   * value, the MLflow App is not encrypted with a customer-managed key.
   *
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * Specifies the fine-grained access control (FGAC) configuration for the MLflow App, including whether FGAC is enabled and the Platform
   * Admin. To enable FGAC when you create the app, set `Status` to `ENABLED` and specify an `AdminPrincipalArn`. If you don't specify this
   * parameter, the app doesn't use FGAC.
   *
   * @public
   */
  AccessControlConfiguration?: AccessControlConfiguration | undefined;

  /**
   * Whether to enable or disable automatic registration of new MLflow models to the SageMaker Model Registry. To enable automatic model
   * registration, set this value to `AutoModelRegistrationEnabled`. To disable automatic model registration, set this value to
   * `AutoModelRegistrationDisabled`. If not specified, `AutomaticModelRegistration` defaults to `AutoModelRegistrationDisabled`.
   *
   * @public
   */
  ModelRegistrationMode?: ModelRegistrationMode | undefined;

  /**
   * The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled.
   * For example: TUE:03:30.
   *
   * @public
   */
  WeeklyMaintenanceWindowStart?: string | undefined;

  /**
   * Indicates whether this MLflow app is the default for the entire account.
   *
   * @public
   */
  AccountDefaultStatus?: AccountDefaultStatus | undefined;

  /**
   * List of SageMaker domain IDs for which this MLflow App is used as the default.
   *
   * @public
   */
  DefaultDomainIdList?: string[] | undefined;

  /**
   * Tags consisting of key-value pairs used to manage metadata for the MLflow App.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateMlflowAppResponse {
  /**
   * The ARN of the MLflow App.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface CreateMlflowTrackingServerRequest {
  /**
   * A unique string identifying the tracking server name. This string is part of the tracking server ARN.
   *
   * @public
   */
  TrackingServerName: string | undefined;

  /**
   * The S3 URI for a general purpose bucket to use as the MLflow Tracking Server artifact store.
   *
   * @public
   */
  ArtifactStoreUri: string | undefined;

  /**
   * The size of the tracking server you want to create. You can choose between `"Small"`, `"Medium"`, and `"Large"`. The default MLflow
   * Tracking Server configuration size is `"Small"`. You can choose a size depending on the projected use of the tracking server such as
   * the volume of data logged, number of users, and frequency of use.
   *
   * We recommend using a small tracking server for teams of up to 25 users, a medium tracking server for teams of up to 50 users, and a
   * large tracking server for teams of up to 100 users.
   *
   * @public
   */
  TrackingServerSize?: TrackingServerSize | undefined;

  /**
   * The version of MLflow that the tracking server uses. To see which MLflow versions are available to use, see [How it
   * works](https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html#mlflow-create-tracking-server-how-it-works).
   *
   * @public
   */
  MlflowVersion?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) for an IAM role in your account that the MLflow Tracking Server uses to access the artifact store in
   * Amazon S3. The role should have `AmazonS3FullAccess` permissions. For more information on IAM permissions for tracking server creation,
   * see [Set up IAM permissions for MLflow](https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow-create-tracking-server-iam.html).
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * Whether to enable or disable automatic registration of new MLflow models to the SageMaker Model Registry. To enable automatic model
   * registration, set this value to `True`. To disable automatic model registration, set this value to `False`. If not specified,
   * `AutomaticModelRegistration` defaults to `False`.
   *
   * @public
   */
  AutomaticModelRegistration?: boolean | undefined;

  /**
   * The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled.
   * For example: TUE:03:30.
   *
   * @public
   */
  WeeklyMaintenanceWindowStart?: string | undefined;

  /**
   * Tags consisting of key-value pairs used to manage metadata for the tracking server.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Expected Amazon Web Services account ID that owns the Amazon S3 bucket for artifact storage. Defaults to caller's account ID if not
   * provided.
   *
   * @public
   */
  S3BucketOwnerAccountId?: string | undefined;

  /**
   * Enable Amazon S3 Ownership checks when interacting with Amazon S3 buckets from a SageMaker Managed MLflow Tracking Server. Defaults to
   * `True` if not provided.
   *
   * @public
   */
  S3BucketOwnerVerification?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateMlflowTrackingServerResponse {
  /**
   * The ARN of the tracking server.
   *
   * @public
   */
  TrackingServerArn?: string | undefined;
}

/**
 * Specifies details about how containers in a multi-container endpoint are run.
 *
 * @public
 */
export interface InferenceExecutionConfig {
  /**
   * How containers in a multi-container are run. The following values are valid.
   *
   * - `SERIAL` - Containers run as a serial pipeline.
   * - `DIRECT` - Only the individual container that you specify is run.
   *
   * @public
   */
  Mode: InferenceExecutionMode | undefined;
}

/**
 * @public
 */
export interface CreateModelInput {
  /**
   * The name of the new model.
   *
   * @public
   */
  ModelName: string | undefined;

  /**
   * The location of the primary docker image containing inference code, associated artifacts, and custom environment map that the inference
   * code uses when the model is deployed for predictions.
   *
   * @public
   */
  PrimaryContainer?: ContainerDefinition | undefined;

  /**
   * Specifies the containers in the inference pipeline.
   *
   * @public
   */
  Containers?: ContainerDefinition[] | undefined;

  /**
   * Specifies details of how containers in a multi-container endpoint are called.
   *
   * @public
   */
  InferenceExecutionConfig?: InferenceExecutionConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that SageMaker can assume to access model artifacts and docker image for deployment on
   * ML compute instances or for batch transform jobs. Deploying on ML compute instances is part of model hosting. For more information, see
   * [SageMaker Roles](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html).
   *
   * > **Note:** To be able to pass this role to SageMaker, the caller of this API must have the `iam:PassRole` permission.
   *
   * @public
   */
  ExecutionRoleArn?: string | undefined;

  /**
   * An array of key-value pairs. You can use tags to categorize your Amazon Web Services resources in different ways, for example, by
   * purpose, owner, or environment. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A [VpcConfig](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_VpcConfig.html) object that specifies the VPC that you want
   * your model to connect to. Control access to and from your model container by configuring the VPC. `VpcConfig` is used in hosting
   * services and in batch transform. For more information, see [Protect Endpoints by Using an Amazon Virtual Private
   * Cloud](https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html) and [Protect Data in Batch Transform Jobs by Using an Amazon
   * Virtual Private Cloud](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-vpc.html).
   *
   * @public
   */
  VpcConfig?: VpcConfig | undefined;

  /**
   * Isolates the model container. No inbound or outbound network calls can be made to or from the model container.
   *
   * @public
   */
  EnableNetworkIsolation?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateModelOutput {
  /**
   * The ARN of the model created in SageMaker.
   *
   * @public
   */
  ModelArn: string | undefined;
}

/**
 * Docker container image configuration object for the model bias job.
 *
 * @public
 */
export interface ModelBiasAppSpecification {
  /**
   * The container image to be run by the model bias job.
   *
   * @public
   */
  ImageUri: string | undefined;

  /**
   * JSON formatted S3 file that defines bias parameters. For more information on this JSON configuration file, see [Configure bias
   * parameters](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-config-json-monitor-bias-parameters.html).
   *
   * @public
   */
  ConfigUri: string | undefined;

  /**
   * Sets the environment variables in the Docker container.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;
}

/**
 * The configuration for a baseline model bias job.
 *
 * @public
 */
export interface ModelBiasBaselineConfig {
  /**
   * The name of the baseline model bias job.
   *
   * @public
   */
  BaseliningJobName?: string | undefined;

  /**
   * The constraints resource for a monitoring job.
   *
   * @public
   */
  ConstraintsResource?: MonitoringConstraintsResource | undefined;
}

/**
 * The ground truth labels for the dataset used for the monitoring job.
 *
 * @public
 */
export interface MonitoringGroundTruthS3Input {
  /**
   * The address of the Amazon S3 location of the ground truth labels.
   *
   * @public
   */
  S3Uri?: string | undefined;
}

/**
 * Inputs for the model bias job.
 *
 * @public
 */
export interface ModelBiasJobInput {
  /**
   * Input object for the endpoint
   *
   * @public
   */
  EndpointInput?: EndpointInput | undefined;

  /**
   * Input object for the batch transform job.
   *
   * @public
   */
  BatchTransformInput?: BatchTransformInput | undefined;

  /**
   * Location of ground truth labels to use in model bias job.
   *
   * @public
   */
  GroundTruthS3Input: MonitoringGroundTruthS3Input | undefined;
}

/**
 * @public
 */
export interface CreateModelBiasJobDefinitionRequest {
  /**
   * The name of the bias job definition. The name must be unique within an Amazon Web Services Region in the Amazon Web Services account.
   *
   * @public
   */
  JobDefinitionName: string | undefined;

  /**
   * The baseline configuration for a model bias job.
   *
   * @public
   */
  ModelBiasBaselineConfig?: ModelBiasBaselineConfig | undefined;

  /**
   * Configures the model bias job to run a specified Docker container image.
   *
   * @public
   */
  ModelBiasAppSpecification: ModelBiasAppSpecification | undefined;

  /**
   * Inputs for the model bias job.
   *
   * @public
   */
  ModelBiasJobInput: ModelBiasJobInput | undefined;

  /**
   * The output configuration for monitoring jobs.
   *
   * @public
   */
  ModelBiasJobOutputConfig: MonitoringOutputConfig | undefined;

  /**
   * Identifies the resources to deploy for a monitoring job.
   *
   * @public
   */
  JobResources: MonitoringResources | undefined;

  /**
   * Networking options for a model bias job.
   *
   * @public
   */
  NetworkConfig?: MonitoringNetworkConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker AI can assume to perform tasks on your behalf.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * A time limit for how long the monitoring job is allowed to run before stopping.
   *
   * @public
   */
  StoppingCondition?: MonitoringStoppingCondition | undefined;

  /**
   * (Optional) An array of key-value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-whatURL) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateModelBiasJobDefinitionResponse {
  /**
   * The Amazon Resource Name (ARN) of the model bias job.
   *
   * @public
   */
  JobDefinitionArn: string | undefined;
}

/**
 * Configure the security settings to protect model card data.
 *
 * @public
 */
export interface ModelCardSecurityConfig {
  /**
   * A Key Management Service [key ID](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id-key-id) to use for
   * encrypting a model card.
   *
   * @public
   */
  KmsKeyId?: string | undefined;
}

/**
 * @public
 */
export interface CreateModelCardRequest {
  /**
   * The unique name of the model card.
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * An optional Key Management Service key to encrypt, decrypt, and re-encrypt model card content for regulated workloads with highly
   * sensitive data.
   *
   * @public
   */
  SecurityConfig?: ModelCardSecurityConfig | undefined;

  /**
   * The content of the model card. Content must be in [model card JSON
   * schema](https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html#model-cards-json-schema) and provided as a string.
   *
   * @public
   */
  Content: string | undefined;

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
   * Key-value pairs used to manage metadata for model cards.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateModelCardResponse {
  /**
   * The Amazon Resource Name (ARN) of the successfully created model card.
   *
   * @public
   */
  ModelCardArn: string | undefined;
}

/**
 * Configure the export output details for an Amazon SageMaker Model Card.
 *
 * @public
 */
export interface ModelCardExportOutputConfig {
  /**
   * The Amazon S3 output path to export your model card PDF.
   *
   * @public
   */
  S3OutputPath: string | undefined;
}

/**
 * @public
 */
export interface CreateModelCardExportJobRequest {
  /**
   * The name or Amazon Resource Name (ARN) of the model card to export.
   *
   * @public
   */
  ModelCardName: string | undefined;

  /**
   * The version of the model card to export. If a version is not provided, then the latest version of the model card is exported.
   *
   * @public
   */
  ModelCardVersion?: number | undefined;

  /**
   * The name of the model card export job.
   *
   * @public
   */
  ModelCardExportJobName: string | undefined;

  /**
   * The model card output configuration that specifies the Amazon S3 path for exporting.
   *
   * @public
   */
  OutputConfig: ModelCardExportOutputConfig | undefined;
}

/**
 * @public
 */
export interface CreateModelCardExportJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the model card export job.
   *
   * @public
   */
  ModelCardExportJobArn: string | undefined;
}

/**
 * Docker container image configuration object for the model explainability job.
 *
 * @public
 */
export interface ModelExplainabilityAppSpecification {
  /**
   * The container image to be run by the model explainability job.
   *
   * @public
   */
  ImageUri: string | undefined;

  /**
   * JSON formatted Amazon S3 file that defines explainability parameters. For more information on this JSON configuration file, see
   * [Configure model explainability
   * parameters](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-config-json-monitor-model-explainability-parameters.html).
   *
   * @public
   */
  ConfigUri: string | undefined;

  /**
   * Sets the environment variables in the Docker container.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;
}

/**
 * The configuration for a baseline model explainability job.
 *
 * @public
 */
export interface ModelExplainabilityBaselineConfig {
  /**
   * The name of the baseline model explainability job.
   *
   * @public
   */
  BaseliningJobName?: string | undefined;

  /**
   * The constraints resource for a monitoring job.
   *
   * @public
   */
  ConstraintsResource?: MonitoringConstraintsResource | undefined;
}

/**
 * Inputs for the model explainability job.
 *
 * @public
 */
export interface ModelExplainabilityJobInput {
  /**
   * Input object for the endpoint
   *
   * @public
   */
  EndpointInput?: EndpointInput | undefined;

  /**
   * Input object for the batch transform job.
   *
   * @public
   */
  BatchTransformInput?: BatchTransformInput | undefined;
}

/**
 * @public
 */
export interface CreateModelExplainabilityJobDefinitionRequest {
  /**
   * The name of the model explainability job definition. The name must be unique within an Amazon Web Services Region in the Amazon Web
   * Services account.
   *
   * @public
   */
  JobDefinitionName: string | undefined;

  /**
   * The baseline configuration for a model explainability job.
   *
   * @public
   */
  ModelExplainabilityBaselineConfig?: ModelExplainabilityBaselineConfig | undefined;

  /**
   * Configures the model explainability job to run a specified Docker container image.
   *
   * @public
   */
  ModelExplainabilityAppSpecification: ModelExplainabilityAppSpecification | undefined;

  /**
   * Inputs for the model explainability job.
   *
   * @public
   */
  ModelExplainabilityJobInput: ModelExplainabilityJobInput | undefined;

  /**
   * The output configuration for monitoring jobs.
   *
   * @public
   */
  ModelExplainabilityJobOutputConfig: MonitoringOutputConfig | undefined;

  /**
   * Identifies the resources to deploy for a monitoring job.
   *
   * @public
   */
  JobResources: MonitoringResources | undefined;

  /**
   * Networking options for a model explainability job.
   *
   * @public
   */
  NetworkConfig?: MonitoringNetworkConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker AI can assume to perform tasks on your behalf.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * A time limit for how long the monitoring job is allowed to run before stopping.
   *
   * @public
   */
  StoppingCondition?: MonitoringStoppingCondition | undefined;

  /**
   * (Optional) An array of key-value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-whatURL) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateModelExplainabilityJobDefinitionResponse {
  /**
   * The Amazon Resource Name (ARN) of the model explainability job.
   *
   * @public
   */
  JobDefinitionArn: string | undefined;
}

/**
 * The settings that determine how many traces a model monitor configuration samples.
 *
 * @public
 */
export interface ModelMonitorSampling {
  /**
   * The percentage of traces to sample. Valid values are from 0.01 to 100.
   *
   * @public
   */
  SamplingPercentage: number | undefined;

  /**
   * The maximum number of records to sample. Valid values are from 1 to 5000.
   *
   * @public
   */
  MaxRecords?: number | undefined;
}

/**
 * One Eval Criteria and the sampling settings that every evaluator under it shares.
 *
 * @public
 */
export interface EvalCriteriaConfig {
  /**
   * The Amazon Resource Name (ARN) of the Eval Criteria, a SageMaker AI hub content resource. The ARN can end with a version in the form
   * `major.minor.patch`.
   *
   * @public
   */
  EvalCriteriaArn: string | undefined;

  /**
   * The version of the Eval Criteria, in the form `major.minor.patch`. Each part is 1 to 4 digits.
   *
   * @public
   */
  EvalCriteriaVersion?: string | undefined;

  /**
   * The sampling settings that every evaluator under the Eval Criteria shares.
   *
   * @public
   */
  Sampling: ModelMonitorSampling | undefined;
}

/**
 * The evaluation monitoring settings. Specify exactly one member: `EvalCriteria` for one Eval Criteria, or `EvalCriteriaList` for a list
 * of Eval Criteria, each with its own sampling.
 *
 * @public
 */
export type EvaluationConfig =
  | EvaluationConfig.EvalCriteriaMember
  | EvaluationConfig.EvalCriteriaListMember
  | EvaluationConfig.$UnknownMember;

/**
 * @public
 */
export namespace EvaluationConfig {
  /**
   * One Eval Criteria and its sampling settings.
   *
   * @public
   */
  export interface EvalCriteriaMember {
    EvalCriteria: EvalCriteriaConfig;
    EvalCriteriaList?: never;
    $unknown?: never;
  }

  /**
   * A list of Eval Criteria, each with its own sampling settings.
   *
   * @public
   */
  export interface EvalCriteriaListMember {
    EvalCriteria?: never;
    EvalCriteriaList: EvalCriteriaConfig[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    EvalCriteria?: never;
    EvalCriteriaList?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    EvalCriteria: (value: EvalCriteriaConfig) => T;
    EvalCriteriaList: (value: EvalCriteriaConfig[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A SageMaker AI endpoint that a model monitor configuration monitors.
 *
 * @public
 */
export interface SageMakerEndpointSource {
  /**
   * The name of the endpoint.
   *
   * @public
   */
  EndpointName: string | undefined;

  /**
   * The name of the production variant on the endpoint.
   *
   * @public
   */
  VariantName?: string | undefined;
}

/**
 * The source that a model monitor configuration monitors. Specify exactly one member.
 *
 * @public
 */
export type MonitoringSource =
  | MonitoringSource.BedrockModelMember
  | MonitoringSource.SageMakerEndpointMember
  | MonitoringSource.$UnknownMember;

/**
 * @public
 */
export namespace MonitoringSource {
  /**
   * A SageMaker AI endpoint to monitor.
   *
   * @public
   */
  export interface SageMakerEndpointMember {
    SageMakerEndpoint: SageMakerEndpointSource;
    BedrockModel?: never;
    $unknown?: never;
  }

  /**
   * An Amazon Bedrock model to monitor.
   *
   * @public
   */
  export interface BedrockModelMember {
    SageMakerEndpoint?: never;
    BedrockModel: BedrockModelSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    SageMakerEndpoint?: never;
    BedrockModel?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    SageMakerEndpoint: (value: SageMakerEndpointSource) => T;
    BedrockModel: (value: BedrockModelSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The schedule on which a model monitor configuration runs.
 *
 * @public
 */
export interface ModelMonitorScheduleConfig {
  /**
   * The schedule expression for the model monitor configuration.
   *
   * @public
   */
  ScheduleExpression: string | undefined;
}

/**
 * @public
 */
export interface CreateModelMonitorConfigRequest {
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
   * The evaluation monitoring settings. Specify `EvaluationConfig`.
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
   * The Amazon Resource Name (ARN) of the IAM role that the model monitor configuration uses.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * A list of key-value pairs to apply to the model monitor configuration. For information about tagging, see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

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
export interface CreateModelMonitorConfigResponse {
  /**
   * The Amazon Resource Name (ARN) of the model monitor configuration.
   *
   * @public
   */
  ModelMonitorConfigArn: string | undefined;
}

/**
 * Contains details regarding the file source.
 *
 * @public
 */
export interface FileSource {
  /**
   * The type of content stored in the file source.
   *
   * @public
   */
  ContentType?: string | undefined;

  /**
   * The digest of the file source.
   *
   * @public
   */
  ContentDigest?: string | undefined;

  /**
   * The Amazon S3 URI for the file source.
   *
   * @public
   */
  S3Uri: string | undefined;
}

/**
 * Represents the drift check bias baselines that can be used when the model monitor is set using the model package.
 *
 * @public
 */
export interface DriftCheckBias {
  /**
   * The bias config file for a model.
   *
   * @public
   */
  ConfigFile?: FileSource | undefined;

  /**
   * The pre-training constraints.
   *
   * @public
   */
  PreTrainingConstraints?: MetricsSource | undefined;

  /**
   * The post-training constraints.
   *
   * @public
   */
  PostTrainingConstraints?: MetricsSource | undefined;
}

/**
 * Represents the drift check explainability baselines that can be used when the model monitor is set using the model package.
 *
 * @public
 */
export interface DriftCheckExplainability {
  /**
   * The drift check explainability constraints.
   *
   * @public
   */
  Constraints?: MetricsSource | undefined;

  /**
   * The explainability config file for the model.
   *
   * @public
   */
  ConfigFile?: FileSource | undefined;
}

/**
 * Represents the drift check data quality baselines that can be used when the model monitor is set using the model package.
 *
 * @public
 */
export interface DriftCheckModelDataQuality {
  /**
   * The drift check model data quality statistics.
   *
   * @public
   */
  Statistics?: MetricsSource | undefined;

  /**
   * The drift check model data quality constraints.
   *
   * @public
   */
  Constraints?: MetricsSource | undefined;
}

/**
 * Represents the drift check model quality baselines that can be used when the model monitor is set using the model package.
 *
 * @public
 */
export interface DriftCheckModelQuality {
  /**
   * The drift check model quality statistics.
   *
   * @public
   */
  Statistics?: MetricsSource | undefined;

  /**
   * The drift check model quality constraints.
   *
   * @public
   */
  Constraints?: MetricsSource | undefined;
}

/**
 * Represents the drift check baselines that can be used when the model monitor is set using the model package.
 *
 * @public
 */
export interface DriftCheckBaselines {
  /**
   * Represents the drift check bias baselines that can be used when the model monitor is set using the model package.
   *
   * @public
   */
  Bias?: DriftCheckBias | undefined;

  /**
   * Represents the drift check explainability baselines that can be used when the model monitor is set using the model package.
   *
   * @public
   */
  Explainability?: DriftCheckExplainability | undefined;

  /**
   * Represents the drift check model quality baselines that can be used when the model monitor is set using the model package.
   *
   * @public
   */
  ModelQuality?: DriftCheckModelQuality | undefined;

  /**
   * Represents the drift check model data quality baselines that can be used when the model monitor is set using the model package.
   *
   * @public
   */
  ModelDataQuality?: DriftCheckModelDataQuality | undefined;
}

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
export interface ModelPackageModelCard {
  /**
   * The content of the model card. The content must follow the schema described in [Model Package Model Card
   * Schema](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-details.html#model-card-schema).
   *
   * @public
   */
  ModelCardContent?: string | undefined;

  /**
   * The approval status of the model card within your organization. Different organizations might have different criteria for model card
   * review and approval.
   *
   * - `Draft`: The model card is a work in progress.
   * - `PendingReview`: The model card is pending review.
   * - `Approved`: The model card is approved.
   * - `Archived`: The model card is archived. No more updates can be made to the model card content. If you try to update the model card
   *   content, you will receive the message `Model Card is in Archived state`.
   *
   * @public
   */
  ModelCardStatus?: ModelCardStatus | undefined;
}

/**
 * A structure describing the current state of the model in its life cycle.
 *
 * @public
 */
export interface ModelLifeCycle {
  /**
   * The current stage in the model life cycle.
   *
   * @public
   */
  Stage: string | undefined;

  /**
   * The current status of a stage in model life cycle.
   *
   * @public
   */
  StageStatus: string | undefined;

  /**
   * Describes the stage related details.
   *
   * @public
   */
  StageDescription?: string | undefined;
}

/**
 * Contains explainability metrics for a model.
 *
 * @public
 */
export interface Explainability {
  /**
   * The explainability report for a model.
   *
   * @public
   */
  Report?: MetricsSource | undefined;
}

/**
 * Data quality constraints and statistics for a model.
 *
 * @public
 */
export interface ModelDataQuality {
  /**
   * Data quality statistics for a model.
   *
   * @public
   */
  Statistics?: MetricsSource | undefined;

  /**
   * Data quality constraints for a model.
   *
   * @public
   */
  Constraints?: MetricsSource | undefined;
}

/**
 * Model quality statistics and constraints.
 *
 * @public
 */
export interface ModelQuality {
  /**
   * Model quality statistics.
   *
   * @public
   */
  Statistics?: MetricsSource | undefined;

  /**
   * Model quality constraints.
   *
   * @public
   */
  Constraints?: MetricsSource | undefined;
}

/**
 * Contains metrics captured from a model.
 *
 * @public
 */
export interface ModelMetrics {
  /**
   * Metrics that measure the quality of a model.
   *
   * @public
   */
  ModelQuality?: ModelQuality | undefined;

  /**
   * Metrics that measure the quality of the input data for a model.
   *
   * @public
   */
  ModelDataQuality?: ModelDataQuality | undefined;

  /**
   * Metrics that measure bias in a model.
   *
   * @public
   */
  Bias?: Bias | undefined;

  /**
   * Metrics that help explain a model.
   *
   * @public
   */
  Explainability?: Explainability | undefined;
}

/**
 * An optional Key Management Service key to encrypt, decrypt, and re-encrypt model package information for regulated workloads with
 * highly sensitive data.
 *
 * @public
 */
export interface ModelPackageSecurityConfig {
  /**
   * The KMS Key ID (`KMSKeyId`) used for encryption of model package information.
   *
   * @public
   */
  KmsKeyId: string | undefined;
}

/**
 * Specifies an algorithm that was used to create the model package. The algorithm must be either an algorithm resource in your SageMaker
 * account or an algorithm in Amazon Web Services Marketplace that you are subscribed to.
 *
 * @public
 */
export interface SourceAlgorithm {
  /**
   * The Amazon S3 path where the model artifacts, which result from model training, are stored. This path must point to a single `gzip`
   * compressed tar archive (`.tar.gz` suffix).
   *
   * > **Note:** The model artifacts must be in an S3 bucket that is in the same Amazon Web Services region as the algorithm.
   *
   * @public
   */
  ModelDataUrl?: string | undefined;

  /**
   * Specifies the location of ML model data to deploy during endpoint creation.
   *
   * @public
   */
  ModelDataSource?: ModelDataSource | undefined;

  /**
   * The ETag associated with Model Data URL.
   *
   * @public
   */
  ModelDataETag?: string | undefined;

  /**
   * The name of an algorithm that was used to create the model package. The algorithm must be either an algorithm resource in your
   * SageMaker account or an algorithm in Amazon Web Services Marketplace that you are subscribed to.
   *
   * @public
   */
  AlgorithmName: string | undefined;
}

/**
 * A list of algorithms that were used to create a model package.
 *
 * @public
 */
export interface SourceAlgorithmSpecification {
  /**
   * A list of the algorithms that were used to create a model package.
   *
   * @public
   */
  SourceAlgorithms: SourceAlgorithm[] | undefined;
}

/**
 * Contains data, such as the inputs and targeted instance types that are used in the process of validating the model package.
 *
 * The data provided in the validation profile is made available to your buyers on Amazon Web Services Marketplace.
 *
 * @public
 */
export interface ModelPackageValidationProfile {
  /**
   * The name of the profile for the model package.
   *
   * @public
   */
  ProfileName: string | undefined;

  /**
   * The `TransformJobDefinition` object that describes the transform job used for the validation of the model package.
   *
   * @public
   */
  TransformJobDefinition: TransformJobDefinition | undefined;
}

/**
 * Specifies batch transform jobs that SageMaker runs to validate your model package.
 *
 * @public
 */
export interface ModelPackageValidationSpecification {
  /**
   * The IAM roles to be used for the validation of the model package.
   *
   * @public
   */
  ValidationRole: string | undefined;

  /**
   * An array of `ModelPackageValidationProfile` objects, each of which specifies a batch transform job that SageMaker runs to validate your
   * model package.
   *
   * @public
   */
  ValidationProfiles: ModelPackageValidationProfile[] | undefined;
}

/**
 * @public
 */
export interface CreateModelPackageInput {
  /**
   * The name of the model package. The name must have 1 to 63 characters. Valid characters are a-z, A-Z, 0-9, and - (hyphen).
   *
   * This parameter is required for unversioned models. It is not applicable to versioned models.
   *
   * @public
   */
  ModelPackageName?: string | undefined;

  /**
   * The name or Amazon Resource Name (ARN) of the model package group that this model version belongs to.
   *
   * This parameter is required for versioned models, and does not apply to unversioned models.
   *
   * @public
   */
  ModelPackageGroupName?: string | undefined;

  /**
   * A description of the model package.
   *
   * @public
   */
  ModelPackageDescription?: string | undefined;

  /**
   * The package registration type of the model package input.
   *
   * @public
   */
  ModelPackageRegistrationType?: ModelPackageRegistrationType | undefined;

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
   * Specifies configurations for one or more transform jobs that SageMaker runs to test the model package.
   *
   * @public
   */
  ValidationSpecification?: ModelPackageValidationSpecification | undefined;

  /**
   * Details about the algorithm that was used to create the model package.
   *
   * @public
   */
  SourceAlgorithmSpecification?: SourceAlgorithmSpecification | undefined;

  /**
   * Whether to certify the model package for listing on Amazon Web Services Marketplace.
   *
   * This parameter is optional for unversioned models, and does not apply to versioned models.
   *
   * @public
   */
  CertifyForMarketplace?: boolean | undefined;

  /**
   * A list of key value pairs associated with the model. For more information, see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services General Reference Guide*.
   *
   * If you supply `ModelPackageGroupName`, your model package belongs to the model group you specify and uses the tags associated with the
   * model group. In this case, you cannot supply a `tag` argument.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Whether the model is approved for deployment.
   *
   * This parameter is optional for versioned models, and does not apply to unversioned models.
   *
   * For versioned models, the value of this parameter must be set to `Approved` to deploy the model.
   *
   * @public
   */
  ModelApprovalStatus?: ModelApprovalStatus | undefined;

  /**
   * Metadata properties of the tracking entity, trial, or trial component.
   *
   * @public
   */
  MetadataProperties?: MetadataProperties | undefined;

  /**
   * A structure that contains model metrics reports.
   *
   * @public
   */
  ModelMetrics?: ModelMetrics | undefined;

  /**
   * A unique token that guarantees that the call to this API is idempotent.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The machine learning domain of your model package and its components. Common machine learning domains include computer vision and
   * natural language processing.
   *
   * @public
   */
  Domain?: string | undefined;

  /**
   * The machine learning task your model package accomplishes. Common machine learning tasks include object detection and image
   * classification. The following tasks are supported by Inference Recommender: `"IMAGE_CLASSIFICATION"` | `"OBJECT_DETECTION"` |
   * `"TEXT_GENERATION"` |`"IMAGE_SEGMENTATION"` | `"FILL_MASK"` | `"CLASSIFICATION"` | `"REGRESSION"` | `"OTHER"`.
   *
   * Specify "OTHER" if none of the tasks listed fit your use case.
   *
   * @public
   */
  Task?: string | undefined;

  /**
   * The Amazon Simple Storage Service (Amazon S3) path where the sample payload is stored. This path must point to a single gzip compressed
   * tar archive (.tar.gz suffix). This archive can hold multiple files that are all equally used in the load test. Each file in the archive
   * must satisfy the size constraints of the
   * [InvokeEndpoint](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html#API_runtime_InvokeEndpoint_RequestSyntax)
   * call.
   *
   * @public
   */
  SamplePayloadUrl?: string | undefined;

  /**
   * The metadata properties associated with the model package versions.
   *
   * @public
   */
  CustomerMetadataProperties?: Record<string, string> | undefined;

  /**
   * Represents the drift check baselines that can be used when the model monitor is set using the model package. For more information, see
   * the topic on [Drift Detection against Previous Baselines in SageMaker
   * Pipelines](https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines-quality-clarify-baseline-lifecycle.html#pipelines-quality-clarify-baseline-drift-detection)
   * in the *Amazon SageMaker Developer Guide*.
   *
   * @public
   */
  DriftCheckBaselines?: DriftCheckBaselines | undefined;

  /**
   * An array of additional Inference Specification objects. Each additional Inference Specification specifies artifacts based on this model
   * package that can be used on inference endpoints. Generally used with SageMaker Neo to store the compiled artifacts.
   *
   * @public
   */
  AdditionalInferenceSpecifications?: AdditionalInferenceSpecificationDefinition[] | undefined;

  /**
   * Indicates if you want to skip model validation.
   *
   * @public
   */
  SkipModelValidation?: SkipModelValidation | undefined;

  /**
   * The URI of the source for the model package. If you want to clone a model package, set it to the model package Amazon Resource Name
   * (ARN). If you want to register a model, set it to the model ARN.
   *
   * @public
   */
  SourceUri?: string | undefined;

  /**
   * The KMS Key ID (`KMSKeyId`) used for encryption of model package information.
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
   * The storage type of the model package.
   *
   * @public
   */
  ManagedStorageType?: ManagedStorageType | undefined;
}

/**
 * @public
 */
export interface CreateModelPackageOutput {
  /**
   * The Amazon Resource Name (ARN) of the new model package.
   *
   * @public
   */
  ModelPackageArn: string | undefined;
}

/**
 * The managed configuration of a model package group.
 *
 * @public
 */
export interface ManagedConfiguration {
  /**
   * The storage type of the model package.
   *
   * @public
   */
  ManagedStorageType?: ManagedStorageType | undefined;
}

/**
 * @public
 */
export interface CreateModelPackageGroupInput {
  /**
   * The name of the model group.
   *
   * @public
   */
  ModelPackageGroupName: string | undefined;

  /**
   * A description for the model group.
   *
   * @public
   */
  ModelPackageGroupDescription?: string | undefined;

  /**
   * A list of key value pairs associated with the model group. For more information, see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services General Reference Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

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
export interface CreateModelPackageGroupOutput {
  /**
   * The Amazon Resource Name (ARN) of the model group.
   *
   * @public
   */
  ModelPackageGroupArn: string | undefined;
}

/**
 * Container image configuration object for the monitoring job.
 *
 * @public
 */
export interface ModelQualityAppSpecification {
  /**
   * The address of the container image that the monitoring job runs.
   *
   * @public
   */
  ImageUri: string | undefined;

  /**
   * Specifies the entrypoint for a container that the monitoring job runs.
   *
   * @public
   */
  ContainerEntrypoint?: string[] | undefined;

  /**
   * An array of arguments for the container used to run the monitoring job.
   *
   * @public
   */
  ContainerArguments?: string[] | undefined;

  /**
   * An Amazon S3 URI to a script that is called per row prior to running analysis. It can base64 decode the payload and convert it into a
   * flattened JSON so that the built-in container can use the converted data. Applicable only for the built-in (first party) containers.
   *
   * @public
   */
  RecordPreprocessorSourceUri?: string | undefined;

  /**
   * An Amazon S3 URI to a script that is called after analysis has been performed. Applicable only for the built-in (first party)
   * containers.
   *
   * @public
   */
  PostAnalyticsProcessorSourceUri?: string | undefined;

  /**
   * The machine learning problem type of the model that the monitoring job monitors.
   *
   * @public
   */
  ProblemType?: MonitoringProblemType | undefined;

  /**
   * Sets the environment variables in the container that the monitoring job runs.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;
}

/**
 * Configuration for monitoring constraints and monitoring statistics. These baseline resources are compared against the results of the
 * current job from the series of jobs scheduled to collect data periodically.
 *
 * @public
 */
export interface ModelQualityBaselineConfig {
  /**
   * The name of the job that performs baselining for the monitoring job.
   *
   * @public
   */
  BaseliningJobName?: string | undefined;

  /**
   * The constraints resource for a monitoring job.
   *
   * @public
   */
  ConstraintsResource?: MonitoringConstraintsResource | undefined;
}

/**
 * The input for the model quality monitoring job. Currently endpoints are supported for input for model quality monitoring jobs.
 *
 * @public
 */
export interface ModelQualityJobInput {
  /**
   * Input object for the endpoint
   *
   * @public
   */
  EndpointInput?: EndpointInput | undefined;

  /**
   * Input object for the batch transform job.
   *
   * @public
   */
  BatchTransformInput?: BatchTransformInput | undefined;

  /**
   * The ground truth label provided for the model.
   *
   * @public
   */
  GroundTruthS3Input: MonitoringGroundTruthS3Input | undefined;
}

/**
 * @public
 */
export interface CreateModelQualityJobDefinitionRequest {
  /**
   * The name of the monitoring job definition.
   *
   * @public
   */
  JobDefinitionName: string | undefined;

  /**
   * Specifies the constraints and baselines for the monitoring job.
   *
   * @public
   */
  ModelQualityBaselineConfig?: ModelQualityBaselineConfig | undefined;

  /**
   * The container that runs the monitoring job.
   *
   * @public
   */
  ModelQualityAppSpecification: ModelQualityAppSpecification | undefined;

  /**
   * A list of the inputs that are monitored. Currently endpoints are supported.
   *
   * @public
   */
  ModelQualityJobInput: ModelQualityJobInput | undefined;

  /**
   * The output configuration for monitoring jobs.
   *
   * @public
   */
  ModelQualityJobOutputConfig: MonitoringOutputConfig | undefined;

  /**
   * Identifies the resources to deploy for a monitoring job.
   *
   * @public
   */
  JobResources: MonitoringResources | undefined;

  /**
   * Specifies the network configuration for the monitoring job.
   *
   * @public
   */
  NetworkConfig?: MonitoringNetworkConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker AI can assume to perform tasks on your behalf.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * A time limit for how long the monitoring job is allowed to run before stopping.
   *
   * @public
   */
  StoppingCondition?: MonitoringStoppingCondition | undefined;

  /**
   * (Optional) An array of key-value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-whatURL) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateModelQualityJobDefinitionResponse {
  /**
   * The Amazon Resource Name (ARN) of the model quality monitoring job.
   *
   * @public
   */
  JobDefinitionArn: string | undefined;
}

/**
 * Configuration for monitoring constraints and monitoring statistics. These baseline resources are compared against the results of the
 * current job from the series of jobs scheduled to collect data periodically.
 *
 * @public
 */
export interface MonitoringBaselineConfig {
  /**
   * The name of the job that performs baselining for the monitoring job.
   *
   * @public
   */
  BaseliningJobName?: string | undefined;

  /**
   * The baseline constraint file in Amazon S3 that the current monitoring job should validated against.
   *
   * @public
   */
  ConstraintsResource?: MonitoringConstraintsResource | undefined;

  /**
   * The baseline statistics file in Amazon S3 that the current monitoring job should be validated against.
   *
   * @public
   */
  StatisticsResource?: MonitoringStatisticsResource | undefined;
}

/**
 * Container image configuration object for the monitoring job.
 *
 * @public
 */
export interface MonitoringAppSpecification {
  /**
   * The container image to be run by the monitoring job.
   *
   * @public
   */
  ImageUri: string | undefined;

  /**
   * Specifies the entrypoint for a container used to run the monitoring job.
   *
   * @public
   */
  ContainerEntrypoint?: string[] | undefined;

  /**
   * An array of arguments for the container used to run the monitoring job.
   *
   * @public
   */
  ContainerArguments?: string[] | undefined;

  /**
   * An Amazon S3 URI to a script that is called per row prior to running analysis. It can base64 decode the payload and convert it into a
   * flattened JSON so that the built-in container can use the converted data. Applicable only for the built-in (first party) containers.
   *
   * @public
   */
  RecordPreprocessorSourceUri?: string | undefined;

  /**
   * An Amazon S3 URI to a script that is called after analysis has been performed. Applicable only for the built-in (first party)
   * containers.
   *
   * @public
   */
  PostAnalyticsProcessorSourceUri?: string | undefined;
}

/**
 * The inputs for a monitoring job.
 *
 * @public
 */
export interface MonitoringInput {
  /**
   * The endpoint for a monitoring job.
   *
   * @public
   */
  EndpointInput?: EndpointInput | undefined;

  /**
   * Input object for the batch transform job.
   *
   * @public
   */
  BatchTransformInput?: BatchTransformInput | undefined;
}

/**
 * Networking options for a job, such as network traffic encryption between containers, whether to allow inbound and outbound network
 * calls to and from containers, and the VPC subnets and security groups to use for VPC-enabled jobs.
 *
 * @public
 */
export interface NetworkConfig {
  /**
   * Whether to encrypt all communications between distributed processing jobs. Choose `True` to encrypt communications. Encryption provides
   * greater security for distributed processing jobs, but the processing might take longer.
   *
   * @public
   */
  EnableInterContainerTrafficEncryption?: boolean | undefined;

  /**
   * Whether to allow inbound and outbound network calls to and from the containers used for the processing job.
   *
   * @public
   */
  EnableNetworkIsolation?: boolean | undefined;

  /**
   * Specifies an Amazon Virtual Private Cloud (VPC) that your SageMaker jobs, hosted models, and compute resources have access to. You can
   * control access to and from your resources by configuring a VPC. For more information, see [Give SageMaker Access to Resources in your
   * Amazon VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/infrastructure-give-access.html).
   *
   * @public
   */
  VpcConfig?: VpcConfig | undefined;
}

/**
 * Defines the monitoring job.
 *
 * @public
 */
export interface MonitoringJobDefinition {
  /**
   * Baseline configuration used to validate that the data conforms to the specified constraints and statistics
   *
   * @public
   */
  BaselineConfig?: MonitoringBaselineConfig | undefined;

  /**
   * The array of inputs for the monitoring job. Currently we support monitoring an Amazon SageMaker AI Endpoint.
   *
   * @public
   */
  MonitoringInputs: MonitoringInput[] | undefined;

  /**
   * The array of outputs from the monitoring job to be uploaded to Amazon S3.
   *
   * @public
   */
  MonitoringOutputConfig: MonitoringOutputConfig | undefined;

  /**
   * Identifies the resources, ML compute instances, and ML storage volumes to deploy for a monitoring job. In distributed processing, you
   * specify more than one instance.
   *
   * @public
   */
  MonitoringResources: MonitoringResources | undefined;

  /**
   * Configures the monitoring job to run a specified Docker container image.
   *
   * @public
   */
  MonitoringAppSpecification: MonitoringAppSpecification | undefined;

  /**
   * Specifies a time limit for how long the monitoring job is allowed to run.
   *
   * @public
   */
  StoppingCondition?: MonitoringStoppingCondition | undefined;

  /**
   * Sets the environment variables in the Docker container.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;

  /**
   * Specifies networking options for an monitoring job.
   *
   * @public
   */
  NetworkConfig?: NetworkConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker AI can assume to perform tasks on your behalf.
   *
   * @public
   */
  RoleArn: string | undefined;
}

/**
 * Configuration details about the monitoring schedule.
 *
 * @public
 */
export interface ScheduleConfig {
  /**
   * A cron expression that describes details about the monitoring schedule.
   *
   * The supported cron expressions are:
   *
   * - If you want to set the job to start every hour, use the following:
   *
   *   `Hourly: cron(0 * ? * * *)`
   * - If you want to start the job daily:
   *
   *   `cron(0 [00-23] ? * * *)`
   * - If you want to run the job one time, immediately, use the following keyword:
   *
   *   `NOW`
   *
   * For example, the following are valid cron expressions:
   *
   * - Daily at noon UTC: `cron(0 12 ? * * *)`
   * - Daily at midnight UTC: `cron(0 0 ? * * *)`
   *
   * To support running every 6, 12 hours, the following are also supported:
   *
   * `cron(0 [00-23]/[01-24] ? * * *)`
   *
   * For example, the following are valid cron expressions:
   *
   * - Every 12 hours, starting at 5pm UTC: `cron(0 17/12 ? * * *)`
   * - Every two hours starting at midnight: `cron(0 0/2 ? * * *)`
   *
   * > **Note:**
   * >
   * > - Even though the cron expression is set to start at 5PM UTC, note that there could be a delay of 0-20 minutes from the actual
   * >   requested time to run the execution.
   * > - We recommend that if you would like a daily schedule, you do not provide this parameter. Amazon SageMaker AI will pick a time for
   * >   running every day.
   *
   * You can also specify the keyword `NOW` to run the monitoring job immediately, one time, without recurring.
   *
   * @public
   */
  ScheduleExpression: string | undefined;

  /**
   * Sets the start time for a monitoring job window. Express this time as an offset to the times that you schedule your monitoring jobs to
   * run. You schedule monitoring jobs with the `ScheduleExpression` parameter. Specify this offset in ISO 8601 duration format. For
   * example, if you want to monitor the five hours of data in your dataset that precede the start of each monitoring job, you would
   * specify: `"-PT5H"`.
   *
   * The start time that you specify must not precede the end time that you specify by more than 24 hours. You specify the end time with the
   * `DataAnalysisEndTime` parameter.
   *
   * If you set `ScheduleExpression` to `NOW`, this parameter is required.
   *
   * @public
   */
  DataAnalysisStartTime?: string | undefined;

  /**
   * Sets the end time for a monitoring job window. Express this time as an offset to the times that you schedule your monitoring jobs to
   * run. You schedule monitoring jobs with the `ScheduleExpression` parameter. Specify this offset in ISO 8601 duration format. For
   * example, if you want to end the window one hour before the start of each monitoring job, you would specify: `"-PT1H"`.
   *
   * The end time that you specify must not follow the start time that you specify by more than 24 hours. You specify the start time with
   * the `DataAnalysisStartTime` parameter.
   *
   * If you set `ScheduleExpression` to `NOW`, this parameter is required.
   *
   * @public
   */
  DataAnalysisEndTime?: string | undefined;
}

/**
 * Configures the monitoring schedule and defines the monitoring job.
 *
 * @public
 */
export interface MonitoringScheduleConfig {
  /**
   * Configures the monitoring schedule.
   *
   * @public
   */
  ScheduleConfig?: ScheduleConfig | undefined;

  /**
   * Defines the monitoring job.
   *
   * @public
   */
  MonitoringJobDefinition?: MonitoringJobDefinition | undefined;

  /**
   * The name of the monitoring job definition to schedule.
   *
   * @public
   */
  MonitoringJobDefinitionName?: string | undefined;

  /**
   * The type of the monitoring job definition to schedule.
   *
   * @public
   */
  MonitoringType?: MonitoringType | undefined;
}

/**
 * @public
 */
export interface CreateMonitoringScheduleRequest {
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

  /**
   * (Optional) An array of key-value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-whatURL) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateMonitoringScheduleResponse {
  /**
   * The Amazon Resource Name (ARN) of the monitoring schedule.
   *
   * @public
   */
  MonitoringScheduleArn: string | undefined;
}

/**
 * Information on the IMDS configuration of the notebook instance
 *
 * @public
 */
export interface InstanceMetadataServiceConfiguration {
  /**
   * Indicates the minimum IMDS version that the notebook instance supports. When passed as part of `CreateNotebookInstance`, if no value is
   * selected, then it defaults to IMDSv1. This means that both IMDSv1 and IMDSv2 are supported. If passed as part of
   * `UpdateNotebookInstance`, there is no default.
   *
   * @public
   */
  MinimumInstanceMetadataServiceVersion: string | undefined;
}

/**
 * @public
 */
export interface CreateNotebookInstanceInput {
  /**
   * The name of the new notebook instance.
   *
   * @public
   */
  NotebookInstanceName: string | undefined;

  /**
   * The type of ML compute instance to launch for the notebook instance.
   *
   * @public
   */
  InstanceType: _InstanceType | undefined;

  /**
   * The ID of the subnet in a VPC to which you would like to have a connectivity from your ML compute instance.
   *
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * The VPC security group IDs, in the form sg-xxxxxxxx. The security groups must be for the same VPC as specified in the subnet.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * The IP address type for the notebook instance. Specify `ipv4` for IPv4-only connectivity or `dualstack` for both IPv4 and IPv6
   * connectivity. When you specify `dualstack`, the subnet must support IPv6 CIDR blocks. If not specified, defaults to `ipv4`.
   *
   * @public
   */
  IpAddressType?: IPAddressType | undefined;

  /**
   * When you send any requests to Amazon Web Services resources from the notebook instance, SageMaker AI assumes this role to perform tasks
   * on your behalf. You must grant this role necessary permissions so SageMaker AI can perform these tasks. The policy must allow the
   * SageMaker AI service principal (sagemaker.amazonaws.com) permissions to assume this role. For more information, see [SageMaker AI
   * Roles](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html).
   *
   * > **Note:** To be able to pass this role to SageMaker AI, the caller of this API must have the `iam:PassRole` permission.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a Amazon Web Services Key Management Service key that SageMaker AI uses to encrypt data on the
   * storage volume attached to your notebook instance. The KMS key you provide must be enabled. For information, see [Enabling and
   * Disabling Keys](https://docs.aws.amazon.com/kms/latest/developerguide/enabling-keys.html) in the *Amazon Web Services Key Management
   * Service Developer Guide*.
   *
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * An array of key-value pairs. You can use tags to categorize your Amazon Web Services resources in different ways, for example, by
   * purpose, owner, or environment. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The name of a lifecycle configuration to associate with the notebook instance. For information about lifestyle configurations, see
   * [Step 2.1: (Optional) Customize a Notebook Instance](https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html).
   *
   * @public
   */
  LifecycleConfigName?: string | undefined;

  /**
   * Sets whether SageMaker AI provides internet access to the notebook instance. If you set this to `Disabled` this notebook instance is
   * able to access resources only in your VPC, and is not be able to connect to SageMaker AI training and endpoint services unless you
   * configure a NAT Gateway in your VPC.
   *
   * For more information, see [Notebook Instances Are Internet-Enabled by
   * Default](https://docs.aws.amazon.com/sagemaker/latest/dg/appendix-additional-considerations.html#appendix-notebook-and-internet-access).
   * You can set the value of this parameter to `Disabled` only if you set a value for the `SubnetId` parameter.
   *
   * @public
   */
  DirectInternetAccess?: DirectInternetAccess | undefined;

  /**
   * The size, in GB, of the ML storage volume to attach to the notebook instance. The default value is 5 GB.
   *
   * @public
   */
  VolumeSizeInGB?: number | undefined;

  /**
   * This parameter is no longer supported. Elastic Inference (EI) is no longer available.
   *
   * This parameter was used to specify a list of EI instance types to associate with this notebook instance.
   *
   * @public
   */
  AcceleratorTypes?: NotebookInstanceAcceleratorType[] | undefined;

  /**
   * A Git repository to associate with the notebook instance as its default code repository. This can be either the name of a Git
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
   * Whether root access is enabled or disabled for users of the notebook instance. The default value is `Enabled`.
   *
   * > **Note:** Lifecycle configurations need root access to be able to set up a notebook instance. Because of this, lifecycle
   * > configurations associated with a notebook instance always run with root access even if you disable root access for users.
   *
   * @public
   */
  RootAccess?: RootAccess | undefined;

  /**
   * The platform identifier of the notebook instance runtime environment. The default value is `notebook-al2023-v1`.
   *
   * @public
   */
  PlatformIdentifier?: string | undefined;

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
export interface CreateNotebookInstanceOutput {
  /**
   * The Amazon Resource Name (ARN) of the notebook instance.
   *
   * @public
   */
  NotebookInstanceArn?: string | undefined;
}

/**
 * Contains the notebook instance lifecycle configuration script.
 *
 * Each lifecycle configuration script has a limit of 16384 characters.
 *
 * The value of the `$PATH` environment variable that is available to both scripts is `/sbin:bin:/usr/sbin:/usr/bin`.
 *
 * View Amazon CloudWatch Logs for notebook instance lifecycle configurations in log group `/aws/sagemaker/NotebookInstances` in log
 * stream `[notebook-instance-name]/[LifecycleConfigHook]`.
 *
 * Lifecycle configuration scripts cannot run for longer than 5 minutes. If a script runs for longer than 5 minutes, it fails and the
 * notebook instance is not created or started.
 *
 * For information about notebook instance lifestyle configurations, see [Step 2.1: (Optional) Customize a Notebook
 * Instance](https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html).
 *
 * @public
 */
export interface NotebookInstanceLifecycleHook {
  /**
   * A base64-encoded string that contains a shell script for a notebook instance lifecycle configuration.
   *
   * @public
   */
  Content?: string | undefined;
}

/**
 * @public
 */
export interface CreateNotebookInstanceLifecycleConfigInput {
  /**
   * The name of the lifecycle configuration.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigName: string | undefined;

  /**
   * A shell script that runs only once, when you create a notebook instance. The shell script must be a base64-encoded string.
   *
   * @public
   */
  OnCreate?: NotebookInstanceLifecycleHook[] | undefined;

  /**
   * A shell script that runs every time you start a notebook instance, including when you create the notebook instance. The shell script
   * must be a base64-encoded string.
   *
   * @public
   */
  OnStart?: NotebookInstanceLifecycleHook[] | undefined;

  /**
   * An array of key-value pairs. You can use tags to categorize your Amazon Web Services resources in different ways, for example, by
   * purpose, owner, or environment. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/tag-editor/latest/userguide/tagging.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateNotebookInstanceLifecycleConfigOutput {
  /**
   * The Amazon Resource Name (ARN) of the lifecycle configuration.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigArn?: string | undefined;
}

/**
 * The access configuration settings for the source ML model for an optimization job, where you can accept the model end-user license
 * agreement (EULA).
 *
 * @public
 */
export interface OptimizationModelAccessConfig {
  /**
   * Specifies agreement to the model end-user license agreement (EULA). The `AcceptEula` value must be explicitly defined as `True` in
   * order to accept the EULA that this model requires. You are responsible for reviewing and complying with any applicable license terms
   * and making sure they are acceptable for your use case before downloading or using a model.
   *
   * @public
   */
  AcceptEula: boolean | undefined;
}

/**
 * The Amazon S3 location of a source model to optimize with an optimization job.
 *
 * @public
 */
export interface OptimizationJobModelSourceS3 {
  /**
   * An Amazon S3 URI that locates a source model to optimize with an optimization job.
   *
   * @public
   */
  S3Uri?: string | undefined;

  /**
   * The access configuration settings for the source ML model for an optimization job, where you can accept the model end-user license
   * agreement (EULA).
   *
   * @public
   */
  ModelAccessConfig?: OptimizationModelAccessConfig | undefined;
}

/**
 * A SageMaker model to use as the source or destination for an optimization job.
 *
 * @public
 */
export interface OptimizationSageMakerModel {
  /**
   * The name of a SageMaker model.
   *
   * @public
   */
  ModelName?: string | undefined;
}

/**
 * The location of the source model to optimize with an optimization job.
 *
 * @public
 */
export interface OptimizationJobModelSource {
  /**
   * The Amazon S3 location of a source model to optimize with an optimization job.
   *
   * @public
   */
  S3?: OptimizationJobModelSourceS3 | undefined;

  /**
   * The name of an existing SageMaker model to optimize with an optimization job.
   *
   * @public
   */
  SageMakerModel?: OptimizationSageMakerModel | undefined;
}

/**
 * Settings for the model compilation technique that's applied by a model optimization job.
 *
 * @public
 */
export interface ModelCompilationConfig {
  /**
   * The URI of an LMI DLC in Amazon ECR. SageMaker uses this image to run the optimization.
   *
   * @public
   */
  Image?: string | undefined;

  /**
   * Environment variables that override the default ones in the model container.
   *
   * @public
   */
  OverrideEnvironment?: Record<string, string> | undefined;
}

/**
 * Settings for the model quantization technique that's applied by a model optimization job.
 *
 * @public
 */
export interface ModelQuantizationConfig {
  /**
   * The URI of an LMI DLC in Amazon ECR. SageMaker uses this image to run the optimization.
   *
   * @public
   */
  Image?: string | undefined;

  /**
   * Environment variables that override the default ones in the model container.
   *
   * @public
   */
  OverrideEnvironment?: Record<string, string> | undefined;
}

/**
 * Settings for the model sharding technique that's applied by a model optimization job.
 *
 * @public
 */
export interface ModelShardingConfig {
  /**
   * The URI of an LMI DLC in Amazon ECR. SageMaker uses this image to run the optimization.
   *
   * @public
   */
  Image?: string | undefined;

  /**
   * Environment variables that override the default ones in the model container.
   *
   * @public
   */
  OverrideEnvironment?: Record<string, string> | undefined;
}

/**
 * Contains information about the training data source for speculative decoding.
 *
 * @public
 */
export interface ModelSpeculativeDecodingTrainingDataSource {
  /**
   * The Amazon S3 URI that points to the training data for speculative decoding.
   *
   * @public
   */
  S3Uri: string | undefined;

  /**
   * The type of data stored in the Amazon S3 location. Valid values are `S3Prefix` or `ManifestFile`.
   *
   * @public
   */
  S3DataType: ModelSpeculativeDecodingS3DataType | undefined;
}

/**
 * Settings for the model speculative decoding technique that's applied by a model optimization job.
 *
 * @public
 */
export interface ModelSpeculativeDecodingConfig {
  /**
   * The speculative decoding technique to apply during model optimization.
   *
   * @public
   */
  Technique: ModelSpeculativeDecodingTechnique | undefined;

  /**
   * The location of the training data to use for speculative decoding. The data must be formatted as ShareGPT, OpenAI Completions or OpenAI
   * Chat Completions. The input can also be unencrypted captured data from a SageMaker endpoint as long as the endpoint uses one of the
   * above formats.
   *
   * @public
   */
  TrainingDataSource?: ModelSpeculativeDecodingTrainingDataSource | undefined;
}

/**
 * Settings for an optimization technique that you apply with a model optimization job.
 *
 * @public
 */
export type OptimizationConfig =
  | OptimizationConfig.ModelCompilationConfigMember
  | OptimizationConfig.ModelQuantizationConfigMember
  | OptimizationConfig.ModelShardingConfigMember
  | OptimizationConfig.ModelSpeculativeDecodingConfigMember
  | OptimizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace OptimizationConfig {
  /**
   * Settings for the model quantization technique that's applied by a model optimization job.
   *
   * @public
   */
  export interface ModelQuantizationConfigMember {
    ModelQuantizationConfig: ModelQuantizationConfig;
    ModelCompilationConfig?: never;
    ModelShardingConfig?: never;
    ModelSpeculativeDecodingConfig?: never;
    $unknown?: never;
  }

  /**
   * Settings for the model compilation technique that's applied by a model optimization job.
   *
   * @public
   */
  export interface ModelCompilationConfigMember {
    ModelQuantizationConfig?: never;
    ModelCompilationConfig: ModelCompilationConfig;
    ModelShardingConfig?: never;
    ModelSpeculativeDecodingConfig?: never;
    $unknown?: never;
  }

  /**
   * Settings for the model sharding technique that's applied by a model optimization job.
   *
   * @public
   */
  export interface ModelShardingConfigMember {
    ModelQuantizationConfig?: never;
    ModelCompilationConfig?: never;
    ModelShardingConfig: ModelShardingConfig;
    ModelSpeculativeDecodingConfig?: never;
    $unknown?: never;
  }

  /**
   * Settings for the model speculative decoding technique that's applied by a model optimization job.
   *
   * @public
   */
  export interface ModelSpeculativeDecodingConfigMember {
    ModelQuantizationConfig?: never;
    ModelCompilationConfig?: never;
    ModelShardingConfig?: never;
    ModelSpeculativeDecodingConfig: ModelSpeculativeDecodingConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ModelQuantizationConfig?: never;
    ModelCompilationConfig?: never;
    ModelShardingConfig?: never;
    ModelSpeculativeDecodingConfig?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ModelQuantizationConfig: (value: ModelQuantizationConfig) => T;
    ModelCompilationConfig: (value: ModelCompilationConfig) => T;
    ModelShardingConfig: (value: ModelShardingConfig) => T;
    ModelSpeculativeDecodingConfig: (value: ModelSpeculativeDecodingConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Details for where to store the optimized model that you create with the optimization job.
 *
 * @public
 */
export interface OptimizationJobOutputConfig {
  /**
   * The Amazon Resource Name (ARN) of a key in Amazon Web Services KMS. SageMaker uses they key to encrypt the artifacts of the optimized
   * model when SageMaker uploads the model to Amazon S3.
   *
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * The Amazon S3 URI for where to store the optimized model that you create with an optimization job.
   *
   * @public
   */
  S3OutputLocation: string | undefined;

  /**
   * The name of a SageMaker model to use as the output destination for an optimization job.
   *
   * @public
   */
  SageMakerModel?: OptimizationSageMakerModel | undefined;
}

/**
 * A VPC in Amazon VPC that's accessible to an optimized that you create with an optimization job. You can control access to and from your
 * resources by configuring a VPC. For more information, see [Give SageMaker Access to Resources in your Amazon
 * VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/infrastructure-give-access.html).
 *
 * @public
 */
export interface OptimizationVpcConfig {
  /**
   * The VPC security group IDs, in the form `sg-xxxxxxxx`. Specify the security groups for the VPC that is specified in the `Subnets`
   * field.
   *
   * @public
   */
  SecurityGroupIds: string[] | undefined;

  /**
   * The ID of the subnets in the VPC to which you want to connect your optimized model.
   *
   * @public
   */
  Subnets: string[] | undefined;
}

/**
 * @public
 */
export interface CreateOptimizationJobRequest {
  /**
   * A custom name for the new optimization job.
   *
   * @public
   */
  OptimizationJobName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that enables Amazon SageMaker AI to perform tasks on your behalf.
   *
   * During model optimization, Amazon SageMaker AI needs your permission to:
   *
   * - Read input data from an S3 bucket
   * - Write model artifacts to an S3 bucket
   * - Write logs to Amazon CloudWatch Logs
   * - Publish metrics to Amazon CloudWatch
   *
   * You grant permissions for all of these tasks to an IAM role. To pass this role to Amazon SageMaker AI, the caller of this API must have
   * the `iam:PassRole` permission. For more information, see [Amazon SageMaker AI
   * Roles.](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html)
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The location of the source model to optimize with an optimization job.
   *
   * @public
   */
  ModelSource: OptimizationJobModelSource | undefined;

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
   * The environment variables to set in the model container.
   *
   * @public
   */
  OptimizationEnvironment?: Record<string, string> | undefined;

  /**
   * Settings for each of the optimization techniques that the job applies.
   *
   * @public
   */
  OptimizationConfigs: OptimizationConfig[] | undefined;

  /**
   * Details for where to store the optimized model that you create with the optimization job.
   *
   * @public
   */
  OutputConfig: OptimizationJobOutputConfig | undefined;

  /**
   * Specifies a limit to how long a job can run. When the job reaches the time limit, SageMaker ends the job. Use this API to cap costs.
   *
   * To stop a training job, SageMaker sends the algorithm the `SIGTERM` signal, which delays job termination for 120 seconds. Algorithms
   * can use this 120-second window to save the model artifacts, so the results of training are not lost.
   *
   * The training algorithms provided by SageMaker automatically save the intermediate results of a model training job when possible. This
   * attempt to save artifacts is only a best effort case as model might not be in a state from which it can be saved. For example, if
   * training has just started, the model might not be ready to save. When saved, this intermediate data is a valid model artifact. You can
   * use it to create a model with `CreateModel`.
   *
   * > **Note:** The Neural Topic Model (NTM) currently does not support saving intermediate model artifacts. When training NTMs, make sure
   * > that the maximum runtime is sufficient for the training job to complete.
   *
   * @public
   */
  StoppingCondition: StoppingCondition | undefined;

  /**
   * A list of key-value pairs associated with the optimization job. For more information, see [Tagging Amazon Web Services
   * resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services General Reference Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A VPC in Amazon VPC that your optimized model has access to.
   *
   * @public
   */
  VpcConfig?: OptimizationVpcConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of the training plan to use for this optimization job.
   *
   * When you use reserved capacity from a training plan, the optimization job runs on that reserved capacity instead of on-demand capacity.
   * If you omit this field, the job uses on-demand capacity. You can specify at most one training plan.
   *
   * For more information about how to reserve GPU capacity for your optimization jobs using Amazon SageMaker Training Plans, see [Reserve
   * capacity with training plans](https://docs.aws.amazon.com/sagemaker/latest/dg/reserve-capacity-with-training-plans.html).
   *
   * @public
   */
  TrainingPlanArns?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateOptimizationJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the optimization job.
   *
   * @public
   */
  OptimizationJobArn: string | undefined;
}

/**
 * Specifies the Amazon EventBridge event bus that a SageMaker Partner AI App publishes alert events to.
 *
 * @public
 */
export interface PartnerAppEventBridgeConfiguration {
  /**
   * The name of an event bus in the same Amazon Web Services account and Region as the SageMaker Partner AI App. Specify the name, not the
   * ARN. SageMaker doesn't check that the event bus exists, so create the event bus and allow the app's execution role to call
   * `events:PutEvents` on it before you specify it.
   *
   * @public
   */
  EventBusName: string | undefined;
}

/**
 * Defines the mapping between an in-app role and the Amazon Web Services IAM Identity Center group patterns that should be assigned to
 * that role within the SageMaker Partner AI App.
 *
 * @public
 */
export interface RoleGroupAssignment {
  /**
   * The name of the in-app role within the SageMaker Partner AI App. The specific roles available depend on the app type and version.
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * A list of Amazon Web Services IAM Identity Center group patterns that should be assigned to the specified role. Group patterns support
   * wildcard matching using `*`.
   *
   * @public
   */
  GroupPatterns: string[] | undefined;
}

/**
 * Configuration settings for the SageMaker Partner AI App.
 *
 * @public
 */
export interface PartnerAppConfig {
  /**
   * The list of users that are given admin access to the SageMaker Partner AI App.
   *
   * @public
   */
  AdminUsers?: string[] | undefined;

  /**
   * This is a map of required inputs for a SageMaker Partner AI App. Based on the application type, the map is populated with a key and
   * value pair that is specific to the user and application.
   *
   * @public
   */
  Arguments?: Record<string, string> | undefined;

  /**
   * A list of Amazon Web Services IAM Identity Center group patterns that can access the SageMaker Partner AI App. Group names support
   * wildcard matching using `*`. An empty list indicates the app will not use Identity Center group features. All groups specified in
   * `RoleGroupAssignments` must match patterns in this list.
   *
   * @public
   */
  AssignedGroupPatterns?: string[] | undefined;

  /**
   * A map of in-app roles to Amazon Web Services IAM Identity Center group patterns. Groups assigned to specific roles receive those
   * permissions, while groups in `AssignedGroupPatterns` but not in this map receive default in-app role depending on app type. Group
   * patterns support wildcard matching using `*`. Currently supported by Fiddler version 1.3 and later with roles: `ORG_MEMBER` (default)
   * and `ORG_ADMIN`.
   *
   * @public
   */
  RoleGroupAssignments?: RoleGroupAssignment[] | undefined;

  /**
   * The Amazon EventBridge event bus that the SageMaker Partner AI App publishes alert events to. Supported only for Comet apps. If you
   * don't specify this parameter, the app publishes to the default event bus in your account.
   *
   * @public
   */
  EventBridgeConfiguration?: PartnerAppEventBridgeConfiguration | undefined;
}

/**
 * Specifies the Amazon Web Services IAM Identity Center configuration to use for a SageMaker Partner AI App that uses `IDC`
 * authorization.
 *
 * @public
 */
export interface IdcConfigInput {
  /**
   * The ARN of the Amazon Web Services IAM Identity Center instance that the SageMaker Partner AI App uses to authenticate users.
   *
   * @public
   */
  InstanceArn: string | undefined;
}

/**
 * Maintenance configuration settings for the SageMaker Partner AI App.
 *
 * @public
 */
export interface PartnerAppMaintenanceConfig {
  /**
   * The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled.
   * This value must take the following format: `3-letter-day:24-h-hour:minute`. For example: `TUE:03:30`.
   *
   * @public
   */
  MaintenanceWindowStart?: string | undefined;
}

/**
 * @public
 */
export interface CreatePartnerAppRequest {
  /**
   * The name to give the SageMaker Partner AI App.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The type of SageMaker Partner AI App to create. Must be one of the following: `lakera-guard`, `comet`, `deepchecks-llm-evaluation`, or
   * `fiddler`.
   *
   * @public
   */
  Type: PartnerAppType | undefined;

  /**
   * The ARN of the IAM role that the partner application uses.
   *
   * @public
   */
  ExecutionRoleArn: string | undefined;

  /**
   * SageMaker Partner AI Apps uses Amazon Web Services KMS to encrypt data at rest using an Amazon Web Services managed key by default. For
   * more control, specify a customer managed key.
   *
   * @public
   */
  KmsKeyId?: string | undefined;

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
  Tier: string | undefined;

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
   * The authorization type that users use to access the SageMaker Partner AI App. Valid values:
   *
   * - `IAM`: Users access the SageMaker Partner AI App with their Amazon Web Services IAM identity.
   * - `IDC`: Users access the SageMaker Partner AI App with their Amazon Web Services IAM Identity Center identity. Specify the Identity
   *   Center instance to use in `IdcConfig`.
   *
   * @public
   */
  AuthType: PartnerAppAuthType | undefined;

  /**
   * When set to `TRUE`, the SageMaker Partner AI App sets the Amazon Web Services IAM session name or the authenticated IAM user as the
   * identity of the SageMaker Partner AI App user.
   *
   * @public
   */
  EnableIamSessionBasedIdentity?: boolean | undefined;

  /**
   * When set to `TRUE`, the SageMaker Partner AI App is automatically upgraded to the latest minor version during the next scheduled
   * maintenance window, if one is available. Default is `FALSE`.
   *
   * @public
   */
  EnableAutoMinorVersionUpgrade?: boolean | undefined;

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
export interface CreatePartnerAppResponse {
  /**
   * The ARN of the SageMaker Partner AI App.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface CreatePartnerAppPresignedUrlRequest {
  /**
   * The ARN of the SageMaker Partner AI App to create the presigned URL for.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The time that will pass before the presigned URL expires.
   *
   * @public
   */
  ExpiresInSeconds?: number | undefined;

  /**
   * Indicates how long the Amazon SageMaker Partner AI App session can be accessed for after logging in.
   *
   * @public
   */
  SessionExpirationDurationInSeconds?: number | undefined;
}

/**
 * @public
 */
export interface CreatePartnerAppPresignedUrlResponse {
  /**
   * The presigned URL that you can use to access the SageMaker Partner AI App.
   *
   * @public
   */
  Url?: string | undefined;
}

/**
 * Configuration that controls the parallelism of the pipeline. By default, the parallelism configuration specified applies to all
 * executions of the pipeline unless overridden.
 *
 * @public
 */
export interface ParallelismConfiguration {
  /**
   * The max number of steps that can be executed in parallel.
   *
   * @public
   */
  MaxParallelExecutionSteps: number | undefined;
}

/**
 * The location of the pipeline definition stored in Amazon S3.
 *
 * @public
 */
export interface PipelineDefinitionS3Location {
  /**
   * Name of the S3 bucket.
   *
   * @public
   */
  Bucket: string | undefined;

  /**
   * The object key (or key name) uniquely identifies the object in an S3 bucket.
   *
   * @public
   */
  ObjectKey: string | undefined;

  /**
   * Version Id of the pipeline definition file. If not specified, Amazon SageMaker will retrieve the latest version.
   *
   * @public
   */
  VersionId?: string | undefined;
}

/**
 * @public
 */
export interface CreatePipelineRequest {
  /**
   * The name of the pipeline.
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
   * The [JSON pipeline definition](https://aws-sagemaker-mlops.github.io/sagemaker-model-building-pipeline-definition-JSON-schema/) of the
   * pipeline.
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
   * A description of the pipeline.
   *
   * @public
   */
  PipelineDescription?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no
   * more than one time.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role used by the pipeline to access and create resources.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * A list of tags to apply to the created pipeline.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * This is the configuration that controls the parallelism of the pipeline. If specified, it applies to all runs of this pipeline by
   * default.
   *
   * @public
   */
  ParallelismConfiguration?: ParallelismConfiguration | undefined;

  /**
   * The aliases to assign to the first version of the pipeline. You can use an alias instead of a pipeline version ID to start an
   * execution, describe the pipeline, or list its executions. Each alias can contain 1-128 letters, numbers, periods (.), hyphens (-), and
   * underscores (_), and can't consist of numbers only. An alias must be unique within the pipeline, and a version can have up to 10
   * aliases.
   *
   * @public
   */
  PipelineVersionAliases?: string[] | undefined;
}

/**
 * @public
 */
export interface CreatePipelineResponse {
  /**
   * The Amazon Resource Name (ARN) of the created pipeline.
   *
   * @public
   */
  PipelineArn?: string | undefined;
}

/**
 * @public
 */
export interface CreatePresignedDomainUrlRequest {
  /**
   * The domain ID.
   *
   * @public
   */
  DomainId: string | undefined;

  /**
   * The name of the UserProfile to sign-in as.
   *
   * @public
   */
  UserProfileName: string | undefined;

  /**
   * The session expiration duration in seconds. This value defaults to 43200.
   *
   * @public
   */
  SessionExpirationDurationInSeconds?: number | undefined;

  /**
   * The number of seconds until the pre-signed URL expires. This value defaults to 300.
   *
   * @public
   */
  ExpiresInSeconds?: number | undefined;

  /**
   * The name of the space.
   *
   * @public
   */
  SpaceName?: string | undefined;

  /**
   * The landing page that the user is directed to when accessing the presigned URL. Using this value, users can access Studio or Studio
   * Classic, even if it is not the default experience for the domain. The supported values are:
   *
   * - `studio::relative/path`: Directs users to the relative path in Studio.
   * - `app:JupyterServer:relative/path`: Directs users to the relative path in the Studio Classic application.
   * - `app:JupyterLab:relative/path`: Directs users to the relative path in the JupyterLab application.
   * - `app:RStudioServerPro:relative/path`: Directs users to the relative path in the RStudio application.
   * - `app:CodeEditor:relative/path`: Directs users to the relative path in the Code Editor, based on Code-OSS, Visual Studio Code - Open
   *   Source application.
   * - `app:Canvas:relative/path`: Directs users to the relative path in the Canvas application.
   *
   * @public
   */
  LandingUri?: string | undefined;
}

/**
 * @public
 */
export interface CreatePresignedDomainUrlResponse {
  /**
   * The presigned URL.
   *
   * @public
   */
  AuthorizedUrl?: string | undefined;
}

/**
 * @public
 */
export interface CreatePresignedMlflowAppUrlRequest {
  /**
   * The ARN of the MLflow App to connect to your MLflow UI.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The duration in seconds that your presigned URL is valid. The presigned URL can be used only once.
   *
   * @public
   */
  ExpiresInSeconds?: number | undefined;

  /**
   * The duration in seconds that your presigned URL is valid. The presigned URL can be used only once.
   *
   * @public
   */
  SessionExpirationDurationInSeconds?: number | undefined;
}

/**
 * @public
 */
export interface CreatePresignedMlflowAppUrlResponse {
  /**
   * A presigned URL with an authorization token.
   *
   * @public
   */
  AuthorizedUrl?: string | undefined;
}

/**
 * @public
 */
export interface CreatePresignedMlflowTrackingServerUrlRequest {
  /**
   * The name of the tracking server to connect to your MLflow UI.
   *
   * @public
   */
  TrackingServerName: string | undefined;

  /**
   * The duration in seconds that your presigned URL is valid. The presigned URL can be used only once.
   *
   * @public
   */
  ExpiresInSeconds?: number | undefined;

  /**
   * The duration in seconds that your MLflow UI session is valid.
   *
   * @public
   */
  SessionExpirationDurationInSeconds?: number | undefined;
}

/**
 * @public
 */
export interface CreatePresignedMlflowTrackingServerUrlResponse {
  /**
   * A presigned URL with an authorization token.
   *
   * @public
   */
  AuthorizedUrl?: string | undefined;
}

/**
 * @public
 */
export interface CreatePresignedNotebookInstanceUrlInput {
  /**
   * The name of the notebook instance.
   *
   * @public
   */
  NotebookInstanceName: string | undefined;

  /**
   * The duration of the session, in seconds. The default is 12 hours.
   *
   * @public
   */
  SessionExpirationDurationInSeconds?: number | undefined;
}

/**
 * @public
 */
export interface CreatePresignedNotebookInstanceUrlOutput {
  /**
   * A JSON object that contains the URL string.
   *
   * @public
   */
  AuthorizedUrl?: string | undefined;
}

/**
 * Associates a SageMaker job as a trial component with an experiment and trial. Specified when you call the following APIs:
 *
 * - [CreateProcessingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateProcessingJob.html)
 * - [CreateTrainingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html)
 * - [CreateTransformJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTransformJob.html)
 *
 * @public
 */
export interface ExperimentConfig {
  /**
   * The name of an existing experiment to associate with the trial component.
   *
   * @public
   */
  ExperimentName?: string | undefined;

  /**
   * The name of an existing trial to associate the trial component with. If not specified, a new trial is created.
   *
   * @public
   */
  TrialName?: string | undefined;

  /**
   * The display name for the trial component. If this key isn't specified, the display name is the trial component name.
   *
   * @public
   */
  TrialComponentDisplayName?: string | undefined;

  /**
   * The name of the experiment run to associate with the trial component.
   *
   * @public
   */
  RunName?: string | undefined;
}

/**
 * Configuration for Redshift Dataset Definition input.
 *
 * @public
 */
export interface RedshiftDatasetDefinition {
  /**
   * The Redshift cluster Identifier.
   *
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The name of the Redshift database used in Redshift query execution.
   *
   * @public
   */
  Database: string | undefined;

  /**
   * The database user name used in Redshift query execution.
   *
   * @public
   */
  DbUser: string | undefined;

  /**
   * The SQL query statements to be executed.
   *
   * @public
   */
  QueryString: string | undefined;

  /**
   * The IAM role attached to your Redshift cluster that Amazon SageMaker uses to generate datasets.
   *
   * @public
   */
  ClusterRoleArn: string | undefined;

  /**
   * The location in Amazon S3 where the Redshift query results are stored.
   *
   * @public
   */
  OutputS3Uri: string | undefined;

  /**
   * The Amazon Web Services Key Management Service (Amazon Web Services KMS) key that Amazon SageMaker uses to encrypt data from a Redshift
   * execution.
   *
   * @public
   */
  KmsKeyId?: string | undefined;

  /**
   * The data storage format for Redshift query results.
   *
   * @public
   */
  OutputFormat: RedshiftResultFormat | undefined;

  /**
   * The compression used for Redshift query results.
   *
   * @public
   */
  OutputCompression?: RedshiftResultCompressionType | undefined;
}

/**
 * Configuration for Dataset Definition inputs. The Dataset Definition input must specify exactly one of either `AthenaDatasetDefinition`
 * or `RedshiftDatasetDefinition` types.
 *
 * @public
 */
export interface DatasetDefinition {
  /**
   * Configuration for Athena Dataset Definition input.
   *
   * @public
   */
  AthenaDatasetDefinition?: AthenaDatasetDefinition | undefined;

  /**
   * Configuration for Redshift Dataset Definition input.
   *
   * @public
   */
  RedshiftDatasetDefinition?: RedshiftDatasetDefinition | undefined;

  /**
   * The local path where you want Amazon SageMaker to download the Dataset Definition inputs to run a processing job. `LocalPath` is an
   * absolute path to the input data. This is a required parameter when `AppManaged` is `False` (default).
   *
   * @public
   */
  LocalPath?: string | undefined;

  /**
   * Whether the generated dataset is `FullyReplicated` or `ShardedByS3Key` (default).
   *
   * @public
   */
  DataDistributionType?: DataDistributionType | undefined;

  /**
   * Whether to use `File` or `Pipe` input mode. In `File` (default) mode, Amazon SageMaker copies the data from the input source onto the
   * local Amazon Elastic Block Store (Amazon EBS) volumes before starting your training algorithm. This is the most commonly used input
   * mode. In `Pipe` mode, Amazon SageMaker streams input data from the source directly to your algorithm without using the EBS volume.
   *
   * @public
   */
  InputMode?: InputMode | undefined;
}

/**
 * Configuration for downloading input data from Amazon S3 into the processing container.
 *
 * @public
 */
export interface ProcessingS3Input {
  /**
   * The URI of the Amazon S3 prefix Amazon SageMaker downloads data required to run a processing job.
   *
   * @public
   */
  S3Uri: string | undefined;

  /**
   * The local path in your container where you want Amazon SageMaker to write input data to. `LocalPath` is an absolute path to the input
   * data and must begin with `/opt/ml/processing/`. `LocalPath` is a required parameter when `AppManaged` is `False` (default).
   *
   * @public
   */
  LocalPath?: string | undefined;

  /**
   * Whether you use an `S3Prefix` or a `ManifestFile` for the data type. If you choose `S3Prefix`, `S3Uri` identifies a key name prefix.
   * Amazon SageMaker uses all objects with the specified key name prefix for the processing job. If you choose `ManifestFile`, `S3Uri`
   * identifies an object that is a manifest file containing a list of object keys that you want Amazon SageMaker to use for the processing
   * job.
   *
   * @public
   */
  S3DataType: ProcessingS3DataType | undefined;

  /**
   * Whether to use `File` or `Pipe` input mode. In File mode, Amazon SageMaker copies the data from the input source onto the local ML
   * storage volume before starting your processing container. This is the most commonly used input mode. In `Pipe` mode, Amazon SageMaker
   * streams input data from the source directly to your processing container into named pipes without using the ML storage volume.
   *
   * @public
   */
  S3InputMode?: ProcessingS3InputMode | undefined;

  /**
   * Whether to distribute the data from Amazon S3 to all processing instances with `FullyReplicated`, or whether the data from Amazon S3 is
   * sharded by Amazon S3 key, downloading one shard of data to each processing instance.
   *
   * @public
   */
  S3DataDistributionType?: ProcessingS3DataDistributionType | undefined;

  /**
   * Whether to GZIP-decompress the data in Amazon S3 as it is streamed into the processing container. `Gzip` can only be used when `Pipe`
   * mode is specified as the `S3InputMode`. In `Pipe` mode, Amazon SageMaker streams input data from the source directly to your container
   * without using the EBS volume.
   *
   * @public
   */
  S3CompressionType?: ProcessingS3CompressionType | undefined;
}

/**
 * The inputs for a processing job. The processing input must specify exactly one of either `S3Input` or `DatasetDefinition` types.
 *
 * @public
 */
export interface ProcessingInput {
  /**
   * The name for the processing job input.
   *
   * @public
   */
  InputName: string | undefined;

  /**
   * When `True`, input operations such as data download are managed natively by the processing job application. When `False` (default),
   * input operations are managed by Amazon SageMaker.
   *
   * @public
   */
  AppManaged?: boolean | undefined;

  /**
   * Configuration for downloading input data from Amazon S3 into the processing container.
   *
   * @public
   */
  S3Input?: ProcessingS3Input | undefined;

  /**
   * Configuration for a Dataset Definition input.
   *
   * @public
   */
  DatasetDefinition?: DatasetDefinition | undefined;
}

/**
 * Configuration for processing job outputs in Amazon SageMaker Feature Store.
 *
 * @public
 */
export interface ProcessingFeatureStoreOutput {
  /**
   * The name of the Amazon SageMaker FeatureGroup to use as the destination for processing job output. Note that your processing script is
   * responsible for putting records into your Feature Store.
   *
   * @public
   */
  FeatureGroupName: string | undefined;
}

/**
 * Configuration for uploading output data to Amazon S3 from the processing container.
 *
 * @public
 */
export interface ProcessingS3Output {
  /**
   * A URI that identifies the Amazon S3 bucket where you want Amazon SageMaker to save the results of a processing job.
   *
   * @public
   */
  S3Uri: string | undefined;

  /**
   * The local path of a directory where you want Amazon SageMaker to upload its contents to Amazon S3. `LocalPath` is an absolute path to a
   * directory containing output files. This directory will be created by the platform and exist when your container's entrypoint is
   * invoked.
   *
   * @public
   */
  LocalPath?: string | undefined;

  /**
   * Whether to upload the results of the processing job continuously or after the job completes.
   *
   * @public
   */
  S3UploadMode: ProcessingS3UploadMode | undefined;
}

/**
 * Describes the results of a processing job. The processing output must specify exactly one of either `S3Output` or `FeatureStoreOutput`
 * types.
 *
 * @public
 */
export interface ProcessingOutput {
  /**
   * The name for the processing job output.
   *
   * @public
   */
  OutputName: string | undefined;

  /**
   * Configuration for processing job outputs in Amazon S3.
   *
   * @public
   */
  S3Output?: ProcessingS3Output | undefined;

  /**
   * Configuration for processing job outputs in Amazon SageMaker Feature Store. This processing output type is only supported when
   * `AppManaged` is specified.
   *
   * @public
   */
  FeatureStoreOutput?: ProcessingFeatureStoreOutput | undefined;

  /**
   * When `True`, output operations such as data upload are managed natively by the processing job application. When `False` (default),
   * output operations are managed by Amazon SageMaker.
   *
   * @public
   */
  AppManaged?: boolean | undefined;
}

/**
 * Configuration for uploading output from the processing container.
 *
 * @public
 */
export interface ProcessingOutputConfig {
  /**
   * An array of outputs configuring the data to upload from the processing container.
   *
   * @public
   */
  Outputs: ProcessingOutput[] | undefined;

  /**
   * The Amazon Web Services Key Management Service (Amazon Web Services KMS) key that Amazon SageMaker uses to encrypt the processing job
   * output. `KmsKeyId` can be an ID of a KMS key, ARN of a KMS key, or alias of a KMS key. The `KmsKeyId` is applied to all outputs.
   *
   * @public
   */
  KmsKeyId?: string | undefined;
}

/**
 * A candidate instance type preference in a processing `InstancePreferences` list.
 *
 * @public
 */
export interface ProcessingInstancePreference {
  /**
   * The ML compute instance type. An instance type can appear only once in an `InstancePreferences` list.
   *
   * @public
   */
  InstanceType: ProcessingInstanceType | undefined;

  /**
   * The number of instances to launch if this instance type is selected. Specify the instance count for the processing job in one of the
   * following two ways:
   *
   * 1. **Per preference** – Set `InstanceCount` on every preference in the `InstancePreferences` list and don't set
   *    `ProcessingClusterConfig$InstanceCount`. Use this when each instance type needs a different number of instances to deliver
   *    equivalent compute.
   * 2. **One count for the job** – Set `ProcessingClusterConfig$InstanceCount` and omit it from every preference. Amazon SageMaker applies
   *    this to all instance types in the list.
   *
   * For example, in a list of five preferences, either all five specify `InstanceCount` or none of them do. Amazon SageMaker rejects
   * requests that set `InstanceCount` on only some preferences, that set it both per preference and in `ProcessingClusterConfig`, or that
   * omit it in both places.
   *
   * @public
   */
  InstanceCount?: number | undefined;
}

/**
 * Configuration for the cluster used to run a processing job.
 *
 * @public
 */
export interface ProcessingClusterConfig {
  /**
   * The number of ML compute instances to use in the processing job. For distributed processing jobs, specify a value greater than 1. The
   * default value is 1.
   *
   * @public
   */
  InstanceCount?: number | undefined;

  /**
   * The ML compute instance type for the processing job.
   *
   * @public
   */
  InstanceType?: ProcessingInstanceType | undefined;

  /**
   * The size of the ML storage volume in gigabytes that you want to provision. You must specify sufficient ML storage for your scenario.
   *
   * > **Note:**
   * >
   * > Certain Nitro-based instances include local storage with a fixed total size, dependent on the instance type. When using these
   * > instances for processing, Amazon SageMaker mounts the local instance storage instead of Amazon EBS gp2 storage. You can't request a
   * > `VolumeSizeInGB` greater than the total size of the local instance storage.
   * >
   * > For a list of instance types that support local instance storage, including the total size per instance type, see [Instance Store
   * > Volumes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html#instance-store-volumes).
   *
   * @public
   */
  VolumeSizeInGB: number | undefined;

  /**
   * The Amazon Web Services Key Management Service (Amazon Web Services KMS) key that Amazon SageMaker uses to encrypt data on the storage
   * volume attached to the ML compute instance(s) that run the processing job.
   *
   * > **Note:**
   * >
   * > Certain Nitro-based instances include local storage, dependent on the instance type. Local storage volumes are encrypted using a
   * > hardware module on the instance. You can't request a `VolumeKmsKeyId` when using an instance type with local storage.
   * >
   * > For a list of instance types that support local instance storage, see [Instance Store
   * > Volumes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html#instance-store-volumes).
   * >
   * > For more information about local instance storage encryption, see [SSD Instance Store
   * > Volumes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ssd-instance-store.html).
   *
   * @public
   */
  VolumeKmsKeyId?: string | undefined;

  /**
   * An ordered list of ML compute instance types for the processing job, in priority order. Amazon SageMaker launches the job on the first
   * instance type in the list that has available capacity. If capacity is insufficient, Amazon SageMaker evaluates the next instance type
   * in the list. Exactly one instance type is selected for the job.
   *
   * `InstancePreferences` is mutually exclusive with `InstanceType`.
   *
   * @public
   */
  InstancePreferences?: ProcessingInstancePreference[] | undefined;

  /**
   * The instance type that Amazon SageMaker selected for the job from `InstancePreferences`. Returned by `DescribeProcessingJob` after an
   * instance type is selected. This field is read-only and isn't accepted in `CreateProcessingJob` requests.
   *
   * @public
   */
  SelectedInstanceType?: ProcessingInstanceType | undefined;

  /**
   * The number of instances of `SelectedInstanceType` that the job launched with. The job is billed for this instance type and count.
   * Returned by `DescribeProcessingJob` after an instance type is selected. This field is read-only and isn't accepted in
   * `CreateProcessingJob` requests.
   *
   * @public
   */
  SelectedInstanceCount?: number | undefined;
}

/**
 * Identifies the resources, ML compute instances, and ML storage volumes to deploy for a processing job. In distributed training, you
 * specify more than one instance.
 *
 * @public
 */
export interface ProcessingResources {
  /**
   * The configuration for the resources in a cluster used to run the processing job.
   *
   * @public
   */
  ClusterConfig: ProcessingClusterConfig | undefined;
}

/**
 * Configures conditions under which the processing job should be stopped, such as how long the processing job has been running. After the
 * condition is met, the processing job is stopped.
 *
 * @public
 */
export interface ProcessingStoppingCondition {
  /**
   * Specifies the maximum runtime in seconds.
   *
   * @public
   */
  MaxRuntimeInSeconds: number | undefined;
}

/**
 * @public
 */
export interface CreateProcessingJobRequest {
  /**
   * An array of inputs configuring the data to download into the processing container.
   *
   * @public
   */
  ProcessingInputs?: ProcessingInput[] | undefined;

  /**
   * Output configuration for the processing job.
   *
   * @public
   */
  ProcessingOutputConfig?: ProcessingOutputConfig | undefined;

  /**
   * The name of the processing job. The name must be unique within an Amazon Web Services Region in the Amazon Web Services account.
   *
   * @public
   */
  ProcessingJobName: string | undefined;

  /**
   * Identifies the resources, ML compute instances, and ML storage volumes to deploy for a processing job. In distributed training, you
   * specify more than one instance.
   *
   * @public
   */
  ProcessingResources: ProcessingResources | undefined;

  /**
   * The time limit for how long the processing job is allowed to run.
   *
   * @public
   */
  StoppingCondition?: ProcessingStoppingCondition | undefined;

  /**
   * Configures the processing job to run a specified Docker container image.
   *
   * @public
   */
  AppSpecification: AppSpecification | undefined;

  /**
   * The environment variables to set in the Docker container. Up to 100 key and values entries in the map are supported.
   *
   * > **Important:** Do not include any security-sensitive information including account access IDs, secrets, or tokens in any environment
   * > fields. As part of the shared responsibility model, you are responsible for any potential exposure, unauthorized access, or
   * > compromise of your sensitive data if caused by security-sensitive information included in the request environment variable or plain
   * > text fields.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;

  /**
   * Networking options for a processing job, such as whether to allow inbound and outbound network calls to and from processing containers,
   * and the VPC subnets and security groups to use for VPC-enabled processing jobs.
   *
   * @public
   */
  NetworkConfig?: NetworkConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that Amazon SageMaker can assume to perform tasks on your behalf.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * (Optional) An array of key-value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-whatURL) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * > **Important:** Do not include any security-sensitive information including account access IDs, secrets, or tokens in any tags. As
   * > part of the shared responsibility model, you are responsible for any potential exposure, unauthorized access, or compromise of your
   * > sensitive data if caused by security-sensitive information included in the request tag variable or plain text fields.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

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
}

/**
 * @public
 */
export interface CreateProcessingJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the processing job.
   *
   * @public
   */
  ProcessingJobArn: string | undefined;
}

/**
 * The source code repository configuration for a project. Specify exactly one repository type.
 *
 * @public
 */
export interface RepositoryConfig {
  /**
   * An existing Amazon Web Services CodeCommit repository to use for the project.
   *
   * @public
   */
  CodeCommitConfig?: CodeCommitConfig | undefined;
}

/**
 * The configuration for a `STANDARD` project.
 *
 * `STANDARD` projects are available only in the US East (N. Virginia) and US West (Oregon) Regions.
 *
 * @public
 */
export interface ProjectConfig {
  /**
   * The source code repository for the project. If you don't specify a repository, SageMaker creates an Amazon Web Services CodeCommit
   * repository named `sagemaker-` followed by the project ID.
   *
   * @public
   */
  RepositoryConfig?: RepositoryConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of an existing leaderboard to use for the project. If you don't specify a leaderboard, SageMaker creates
   * one.
   *
   * @public
   */
  LeaderboardArn?: string | undefined;
}

/**
 * A key value pair used when you provision a project as a service catalog product. For information, see [What is Amazon Web Services
 * Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html).
 *
 * @public
 */
export interface ProvisioningParameter {
  /**
   * The key that identifies a provisioning parameter.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The value of the provisioning parameter.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * Details that you specify to provision a service catalog product. For information about service catalog, see [What is Amazon Web
 * Services Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html).
 *
 * @public
 */
export interface ServiceCatalogProvisioningDetails {
  /**
   * The ID of the product to provision.
   *
   * @public
   */
  ProductId: string | undefined;

  /**
   * The ID of the provisioning artifact.
   *
   * @public
   */
  ProvisioningArtifactId?: string | undefined;

  /**
   * The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than
   * one path.
   *
   * @public
   */
  PathId?: string | undefined;

  /**
   * A list of key value pairs that you specify when you provision a product.
   *
   * @public
   */
  ProvisioningParameters?: ProvisioningParameter[] | undefined;
}

/**
 * Contains configuration details for a template provider. Only one type of template provider can be specified.
 *
 * @public
 */
export interface CreateTemplateProvider {
  /**
   * The CloudFormation template provider configuration for creating infrastructure resources.
   *
   * @public
   */
  CfnTemplateProvider?: CfnCreateTemplateProvider | undefined;
}

/**
 * @public
 */
export interface CreateProjectInput {
  /**
   * The name of the project.
   *
   * @public
   */
  ProjectName: string | undefined;

  /**
   * A description for the project.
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
  ServiceCatalogProvisioningDetails?: ServiceCatalogProvisioningDetails | undefined;

  /**
   * An array of key-value pairs that you want to use to organize and track your Amazon Web Services resource costs. For more information,
   * see [Tagging Amazon Web Services resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html) in the *Amazon Web Services
   * General Reference Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * An array of template provider configurations for creating infrastructure resources for the project.
   *
   * @public
   */
  TemplateProviders?: CreateTemplateProvider[] | undefined;

  /**
   * The configuration for a `STANDARD` project. Specify this to create a `STANDARD` project. You can't specify `ProjectConfig` together
   * with `ServiceCatalogProvisioningDetails` or `TemplateProviders`.
   *
   * @public
   */
  ProjectConfig?: ProjectConfig | undefined;
}

/**
 * @public
 */
export interface CreateProjectOutput {
  /**
   * The Amazon Resource Name (ARN) of the project.
   *
   * @public
   */
  ProjectArn: string | undefined;

  /**
   * The ID of the new project.
   *
   * @public
   */
  ProjectId: string | undefined;
}

/**
 * The collection of ownership settings for a space.
 *
 * @public
 */
export interface OwnershipSettings {
  /**
   * The user profile who is the owner of the space.
   *
   * @public
   */
  OwnerUserProfileName: string | undefined;
}

/**
 * Settings related to idle shutdown of Studio applications in a space.
 *
 * @public
 */
export interface SpaceIdleSettings {
  /**
   * The time that SageMaker waits after the application becomes idle before shutting it down.
   *
   * @public
   */
  IdleTimeoutInMinutes?: number | undefined;
}

/**
 * Settings that are used to configure and manage the lifecycle of Amazon SageMaker Studio applications in a space.
 *
 * @public
 */
export interface SpaceAppLifecycleManagement {
  /**
   * Settings related to idle shutdown of Studio applications.
   *
   * @public
   */
  IdleSettings?: SpaceIdleSettings | undefined;
}

/**
 * The application settings for a Code Editor space.
 *
 * @public
 */
export interface SpaceCodeEditorAppSettings {
  /**
   * Specifies the ARN's of a SageMaker AI image and SageMaker AI image version, and the instance type that the version runs on.
   *
   * > **Note:** When both `SageMakerImageVersionArn` and `SageMakerImageArn` are passed, `SageMakerImageVersionArn` is used. Any updates to
   * > `SageMakerImageArn` will not take effect if `SageMakerImageVersionArn` already exists in the `ResourceSpec` because
   * > `SageMakerImageVersionArn` always takes precedence. To clear the value set for `SageMakerImageVersionArn`, pass `None` as the value.
   *
   * @public
   */
  DefaultResourceSpec?: ResourceSpec | undefined;

  /**
   * Settings that are used to configure and manage the lifecycle of CodeEditor applications in a space.
   *
   * @public
   */
  AppLifecycleManagement?: SpaceAppLifecycleManagement | undefined;
}

/**
 * A file system, created by you in Amazon EFS, that you assign to a user profile or space for an Amazon SageMaker AI Domain. Permitted
 * users can access this file system in Amazon SageMaker AI Studio.
 *
 * @public
 */
export interface EFSFileSystem {
  /**
   * The ID of your Amazon EFS file system.
   *
   * @public
   */
  FileSystemId: string | undefined;
}

/**
 * A custom file system in Amazon FSx for Lustre.
 *
 * @public
 */
export interface FSxLustreFileSystem {
  /**
   * Amazon FSx for Lustre file system ID.
   *
   * @public
   */
  FileSystemId: string | undefined;
}

/**
 * A custom file system in Amazon S3. This is only supported in Amazon SageMaker Unified Studio.
 *
 * @public
 */
export interface S3FileSystem {
  /**
   * The Amazon S3 URI that specifies the location in S3 where files are stored, which is mounted within the Studio environment. For
   * example: `s3://<bucket-name>/<prefix>/`.
   *
   * @public
   */
  S3Uri: string | undefined;
}

/**
 * A file system, created by you, that you assign to a user profile or space for an Amazon SageMaker AI Domain. Permitted users can access
 * this file system in Amazon SageMaker AI Studio.
 *
 * @public
 */
export type CustomFileSystem =
  | CustomFileSystem.EFSFileSystemMember
  | CustomFileSystem.FSxLustreFileSystemMember
  | CustomFileSystem.S3FileSystemMember
  | CustomFileSystem.$UnknownMember;

/**
 * @public
 */
export namespace CustomFileSystem {
  /**
   * A custom file system in Amazon EFS.
   *
   * @public
   */
  export interface EFSFileSystemMember {
    EFSFileSystem: EFSFileSystem;
    FSxLustreFileSystem?: never;
    S3FileSystem?: never;
    $unknown?: never;
  }

  /**
   * A custom file system in Amazon FSx for Lustre.
   *
   * @public
   */
  export interface FSxLustreFileSystemMember {
    EFSFileSystem?: never;
    FSxLustreFileSystem: FSxLustreFileSystem;
    S3FileSystem?: never;
    $unknown?: never;
  }

  /**
   * A custom file system in Amazon S3. This is only supported in Amazon SageMaker Unified Studio.
   *
   * @public
   */
  export interface S3FileSystemMember {
    EFSFileSystem?: never;
    FSxLustreFileSystem?: never;
    S3FileSystem: S3FileSystem;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    EFSFileSystem?: never;
    FSxLustreFileSystem?: never;
    S3FileSystem?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    EFSFileSystem: (value: EFSFileSystem) => T;
    FSxLustreFileSystem: (value: FSxLustreFileSystem) => T;
    S3FileSystem: (value: S3FileSystem) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The settings for the JupyterLab application within a space.
 *
 * @public
 */
export interface SpaceJupyterLabAppSettings {
  /**
   * Specifies the ARN's of a SageMaker AI image and SageMaker AI image version, and the instance type that the version runs on.
   *
   * > **Note:** When both `SageMakerImageVersionArn` and `SageMakerImageArn` are passed, `SageMakerImageVersionArn` is used. Any updates to
   * > `SageMakerImageArn` will not take effect if `SageMakerImageVersionArn` already exists in the `ResourceSpec` because
   * > `SageMakerImageVersionArn` always takes precedence. To clear the value set for `SageMakerImageVersionArn`, pass `None` as the value.
   *
   * @public
   */
  DefaultResourceSpec?: ResourceSpec | undefined;

  /**
   * A list of Git repositories that SageMaker automatically displays to users for cloning in the JupyterLab application.
   *
   * @public
   */
  CodeRepositories?: CodeRepository[] | undefined;

  /**
   * Settings that are used to configure and manage the lifecycle of JupyterLab applications in a space.
   *
   * @public
   */
  AppLifecycleManagement?: SpaceAppLifecycleManagement | undefined;
}

/**
 * A collection of EBS storage settings that apply to both private and shared spaces.
 *
 * @public
 */
export interface EbsStorageSettings {
  /**
   * The size of an EBS storage volume for a space.
   *
   * @public
   */
  EbsVolumeSizeInGb: number | undefined;
}

/**
 * The storage settings for a space.
 *
 * @public
 */
export interface SpaceStorageSettings {
  /**
   * A collection of EBS storage settings for a space.
   *
   * @public
   */
  EbsStorageSettings?: EbsStorageSettings | undefined;
}

/**
 * A collection of space settings.
 *
 * @public
 */
export interface SpaceSettings {
  /**
   * The JupyterServer app settings.
   *
   * @public
   */
  JupyterServerAppSettings?: JupyterServerAppSettings | undefined;

  /**
   * The KernelGateway app settings.
   *
   * @public
   */
  KernelGatewayAppSettings?: KernelGatewayAppSettings | undefined;

  /**
   * The Code Editor application settings.
   *
   * @public
   */
  CodeEditorAppSettings?: SpaceCodeEditorAppSettings | undefined;

  /**
   * The settings for the JupyterLab application.
   *
   * @public
   */
  JupyterLabAppSettings?: SpaceJupyterLabAppSettings | undefined;

  /**
   * The type of app created within the space.
   *
   * If using the [UpdateSpace](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateSpace.html) API, you can't change the
   * app type of your space by specifying a different value for this field.
   *
   * @public
   */
  AppType?: AppType | undefined;

  /**
   * The storage settings for a space.
   *
   * @public
   */
  SpaceStorageSettings?: SpaceStorageSettings | undefined;

  /**
   * If you enable this option, SageMaker AI creates the following resources on your behalf when you create the space:
   *
   * - The user profile that possesses the space.
   * - The app that the space contains.
   *
   * @public
   */
  SpaceManagedResources?: FeatureStatus | undefined;

  /**
   * A file system, created by you, that you assign to a space for an Amazon SageMaker AI Domain. Permitted users can access this file
   * system in Amazon SageMaker AI Studio.
   *
   * @public
   */
  CustomFileSystems?: CustomFileSystem[] | undefined;

  /**
   * A setting that enables or disables remote access for a SageMaker space. When enabled, this allows you to connect to the remote space
   * from your local IDE.
   *
   * @public
   */
  RemoteAccess?: FeatureStatus | undefined;
}

/**
 * A collection of space sharing settings.
 *
 * @public
 */
export interface SpaceSharingSettings {
  /**
   * Specifies the sharing type of the space.
   *
   * @public
   */
  SharingType: SharingType | undefined;
}

/**
 * @public
 */
export interface CreateSpaceRequest {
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
   * Tags to associated with the space. Each tag consists of a key and an optional value. Tag keys must be unique for each resource. Tags
   * are searchable using the `Search` API.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * A collection of space settings.
   *
   * @public
   */
  SpaceSettings?: SpaceSettings | undefined;

  /**
   * A collection of ownership settings.
   *
   * @public
   */
  OwnershipSettings?: OwnershipSettings | undefined;

  /**
   * A collection of space sharing settings.
   *
   * @public
   */
  SpaceSharingSettings?: SpaceSharingSettings | undefined;

  /**
   * The name of the space that appears in the SageMaker Studio UI.
   *
   * @public
   */
  SpaceDisplayName?: string | undefined;
}

/**
 * @public
 */
export interface CreateSpaceResponse {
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
export interface CreateStudioLifecycleConfigRequest {
  /**
   * The name of the Amazon SageMaker AI Studio Lifecycle Configuration to create.
   *
   * @public
   */
  StudioLifecycleConfigName: string | undefined;

  /**
   * The content of your Amazon SageMaker AI Studio Lifecycle Configuration script. This content must be base64 encoded.
   *
   * @public
   */
  StudioLifecycleConfigContent: string | undefined;

  /**
   * The App type that the Lifecycle Configuration is attached to.
   *
   * @public
   */
  StudioLifecycleConfigAppType: StudioLifecycleConfigAppType | undefined;

  /**
   * Tags to be associated with the Lifecycle Configuration. Each tag consists of a key and an optional value. Tag keys must be unique per
   * resource. Tags are searchable using the Search API.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateStudioLifecycleConfigResponse {
  /**
   * The ARN of your created Lifecycle Configuration.
   *
   * @public
   */
  StudioLifecycleConfigArn?: string | undefined;
}

/**
 * Configuration information for the Amazon SageMaker Debugger hook parameters, metric and tensor collections, and storage paths. To learn
 * more about how to configure the `DebugHookConfig` parameter, see [Use the SageMaker and Debugger Configuration API Operations to
 * Create, Update, and Debug Your Training Job](https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html).
 *
 * @public
 */
export interface DebugHookConfig {
  /**
   * Path to local storage location for metrics and tensors. Defaults to `/opt/ml/output/tensors/`.
   *
   * @public
   */
  LocalPath?: string | undefined;

  /**
   * Path to Amazon S3 storage location for metrics and tensors.
   *
   * @public
   */
  S3OutputPath: string | undefined;

  /**
   * Configuration information for the Amazon SageMaker Debugger hook parameters.
   *
   * @public
   */
  HookParameters?: Record<string, string> | undefined;

  /**
   * Configuration information for Amazon SageMaker Debugger tensor collections. To learn more about how to configure the
   * `CollectionConfiguration` parameter, see [Use the SageMaker and Debugger Configuration API Operations to Create, Update, and Debug Your
   * Training Job](https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html).
   *
   * @public
   */
  CollectionConfigurations?: CollectionConfiguration[] | undefined;
}

/**
 * Configuration information for SageMaker Debugger rules for debugging. To learn more about how to configure the `DebugRuleConfiguration`
 * parameter, see [Use the SageMaker and Debugger Configuration API Operations to Create, Update, and Debug Your Training
 * Job](https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html).
 *
 * @public
 */
export interface DebugRuleConfiguration {
  /**
   * The name of the rule configuration. It must be unique relative to other rule configuration names.
   *
   * @public
   */
  RuleConfigurationName: string | undefined;

  /**
   * Path to local storage location for output of rules. Defaults to `/opt/ml/processing/output/rule/`.
   *
   * @public
   */
  LocalPath?: string | undefined;

  /**
   * Path to Amazon S3 storage location for rules.
   *
   * @public
   */
  S3OutputPath?: string | undefined;

  /**
   * The Amazon Elastic Container (ECR) Image for the managed rule evaluation.
   *
   * @public
   */
  RuleEvaluatorImage: string | undefined;

  /**
   * The instance type to deploy a custom rule for debugging a training job.
   *
   * @public
   */
  InstanceType?: ProcessingInstanceType | undefined;

  /**
   * The size, in GB, of the ML storage volume attached to the processing instance.
   *
   * @public
   */
  VolumeSizeInGB?: number | undefined;

  /**
   * Runtime configuration for rule container.
   *
   * @public
   */
  RuleParameters?: Record<string, string> | undefined;
}

/**
 * The configuration for NVIDIA GPU metrics, which SageMaker collects with NVIDIA Data Center GPU Manager (DCGM).
 *
 * @public
 */
export interface DcgmMetrics {
  /**
   * The level of NVIDIA GPU metrics to collect. Valid values:
   *
   * - `DISABLED`: Don't collect NVIDIA GPU metrics.
   * - `BASIC`: Collect the basic set of NVIDIA GPU metrics.
   * - `ADVANCED`: Collect the basic set and additional NVIDIA GPU metrics.
   *
   * @public
   */
  MetricLevel: DcgmMetricLevel | undefined;
}

/**
 * The configuration for host metrics, such as CPU, memory, and disk I/O.
 *
 * @public
 */
export interface HostMetrics {
  /**
   * The level of host metrics to collect. Valid values:
   *
   * - `DISABLED`: Don't collect host metrics.
   * - `BASIC`: Collect CPU, memory, and disk I/O metrics.
   * - `ADVANCED`: Collect the basic set and additional host metrics.
   *
   * @public
   */
  MetricLevel: HostMetricLevel | undefined;
}

/**
 * The configuration for NVIDIA Collective Communications Library (NCCL) metrics, such as the duration and bus bandwidth of NCCL
 * operations.
 *
 * For NCCL metrics, the training container must have NCCL 2.28 or later and glibc 2.34 or later. The training code must not set
 * `NCCL_PROFILER_PLUGIN`. SageMaker can't check these requirements before the training job starts. If the container doesn't meet them,
 * the training job runs without NCCL metrics.
 *
 * SageMaker rejects the configuration if the job's `Environment` sets any of the following variables, because only one NCCL profiler
 * plugin can be active per process:
 *
 * - `NCCL_PROFILER_PLUGIN`
 * - `NCCL_INSPECTOR_ENABLE`
 * - `NCCL_INSPECTOR_PROM_DUMP`
 * - `NCCL_INSPECTOR_DUMP_THREAD_INTERVAL_MICROSECONDS`
 * - `NCCL_INSPECTOR_DUMP_DIR`
 *
 * @public
 */
export interface NcclMetrics {
  /**
   * Whether to collect NCCL metrics. Valid values:
   *
   * - `DISABLED`: Don't collect NCCL metrics.
   * - `ENABLED`: Collect NCCL metrics.
   *
   * @public
   */
  MetricLevel: NcclMetricLevel | undefined;
}

/**
 * The configuration for Elastic Fabric Adapter (EFA) network metrics.
 *
 * @public
 */
export interface NetworkMetrics {
  /**
   * Whether to collect EFA network metrics. Valid values:
   *
   * - `DISABLED`: Don't collect EFA network metrics.
   * - `ENABLED`: Collect EFA network metrics.
   *
   * @public
   */
  MetricLevel: NetworkMetricLevel | undefined;
}

/**
 * The configuration for detailed metrics that SageMaker collects from the instances of a training job and publishes to Amazon CloudWatch
 * in your account. Use these metrics to find slow or failing GPUs, communication bottlenecks, and network problems in distributed
 * training. Each metric group is optional, and SageMaker collects only the metric groups that you specify. Higher metric levels publish
 * more metrics.
 *
 * These are OpenTelemetry metrics, not classic CloudWatch metrics. They have no namespace or dimensions, and you query them with PromQL.
 *
 * To publish the metrics, the training job's execution role must have the `cloudwatch:PutMetricData` permission, the same permission that
 * the training job's standard metrics use. If CloudWatch rejects the metrics, for example because the role lacks this permission,
 * SageMaker drops the metrics, and the training job continues.
 *
 * For the Regions where detailed metrics are available, see [Supported Amazon Web Services
 * Regions](https://docs.aws.amazon.com/sagemaker/latest/dg/training-detailed-observability.html#training-detailed-observability-regions).
 * Detailed metrics aren't supported for serverless training jobs, Amazon Nova training jobs, or training jobs that use a built-in
 * algorithm or an Amazon Web Services Marketplace algorithm. They also aren't supported for training jobs that another job or platform
 * creates, such as hyperparameter tuning jobs.
 *
 * If a training job uses more than one instance type, at least one of them must meet a metric group's instance type requirement. Only the
 * instances that meet it collect that metric group.
 *
 * For more information, see [Amazon SageMaker AI detailed observability for training
 * jobs](https://docs.aws.amazon.com/sagemaker/latest/dg/training-detailed-observability.html).
 *
 * @public
 */
export interface DetailedObservabilityConfig {
  /**
   * The configuration for NVIDIA GPU metrics, which SageMaker collects with NVIDIA Data Center GPU Manager (DCGM). The training job must
   * use an instance type with NVIDIA GPUs.
   *
   * @public
   */
  DcgmMetrics?: DcgmMetrics | undefined;

  /**
   * The configuration for host metrics, such as CPU, memory, and disk I/O. Available on any instance type.
   *
   * @public
   */
  HostMetrics?: HostMetrics | undefined;

  /**
   * The configuration for NVIDIA Collective Communications Library (NCCL) metrics. The training job must use an instance type with NVIDIA
   * GPUs.
   *
   * @public
   */
  NcclMetrics?: NcclMetrics | undefined;

  /**
   * The configuration for Elastic Fabric Adapter (EFA) network metrics. The training job must use an instance type that supports EFA.
   *
   * @public
   */
  NetworkMetrics?: NetworkMetrics | undefined;
}

/**
 * Configuration information for the infrastructure health check of a training job. A SageMaker-provided health check tests the health of
 * instance hardware and cluster network connectivity.
 *
 * @public
 */
export interface InfraCheckConfig {
  /**
   * Enables an infrastructure health check.
   *
   * @public
   */
  EnableInfraCheck?: boolean | undefined;
}

/**
 * The MLflow configuration using SageMaker managed MLflow.
 *
 * @public
 */
export interface MlflowConfig {
  /**
   * The Amazon Resource Name (ARN) of the MLflow resource.
   *
   * @public
   */
  MlflowResourceArn: string | undefined;

  /**
   * The MLflow experiment name used for this job.
   *
   * @public
   */
  MlflowExperimentName?: string | undefined;

  /**
   * The MLflow run name used for this job.
   *
   * @public
   */
  MlflowRunName?: string | undefined;
}

/**
 * The configuration for the Model package.
 *
 * @public
 */
export interface ModelPackageConfig {
  /**
   * The Amazon Resource Name (ARN) of the model package group of output model package.
   *
   * @public
   */
  ModelPackageGroupArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the source model package used for continued fine-tuning and custom model evaluation.
   *
   * @public
   */
  SourceModelPackageArn?: string | undefined;
}

/**
 * Configuration information for Amazon SageMaker Debugger system monitoring, framework profiling, and storage paths.
 *
 * @public
 */
export interface ProfilerConfig {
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
   * Configuration to turn off Amazon SageMaker Debugger's system monitoring and profiling functionality. To turn it off, set to `True`.
   *
   * @public
   */
  DisableProfiler?: boolean | undefined;
}

/**
 * Configuration information for profiling rules.
 *
 * @public
 */
export interface ProfilerRuleConfiguration {
  /**
   * The name of the rule configuration. It must be unique relative to other rule configuration names.
   *
   * @public
   */
  RuleConfigurationName: string | undefined;

  /**
   * Path to local storage location for output of rules. Defaults to `/opt/ml/processing/output/rule/`.
   *
   * @public
   */
  LocalPath?: string | undefined;

  /**
   * Path to Amazon S3 storage location for rules.
   *
   * @public
   */
  S3OutputPath?: string | undefined;

  /**
   * The Amazon Elastic Container Registry Image for the managed rule evaluation.
   *
   * @public
   */
  RuleEvaluatorImage: string | undefined;

  /**
   * The instance type to deploy a custom rule for profiling a training job.
   *
   * @public
   */
  InstanceType?: ProcessingInstanceType | undefined;

  /**
   * The size, in GB, of the ML storage volume attached to the processing instance.
   *
   * @public
   */
  VolumeSizeInGB?: number | undefined;

  /**
   * Runtime configuration for rule container.
   *
   * @public
   */
  RuleParameters?: Record<string, string> | undefined;
}

/**
 * Configuration for remote debugging for the
 * [CreateTrainingJob](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html) API. To learn more about the
 * remote debugging functionality of SageMaker, see [Access a training container through Amazon Web Services Systems Manager (SSM) for
 * remote debugging](https://docs.aws.amazon.com/sagemaker/latest/dg/train-remote-debugging.html).
 *
 * @public
 */
export interface RemoteDebugConfig {
  /**
   * If set to True, enables remote debugging.
   *
   * @public
   */
  EnableRemoteDebug?: boolean | undefined;
}

/**
 * The configuration for the serverless training job.
 *
 * @public
 */
export interface ServerlessJobConfig {
  /**
   * The base model Amazon Resource Name (ARN) in [SageMaker Public
   * Hub](https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-use.html). SageMaker always selects the latest version
   * of the provided model.
   *
   * @public
   */
  BaseModelArn: string | undefined;

  /**
   * Specifies agreement to the model end-user license agreement (EULA). The `AcceptEula` value must be explicitly defined as `True` in
   * order to accept the EULA that this model requires. You are responsible for reviewing and complying with any applicable license terms
   * and making sure they are acceptable for your use case before downloading or using a model. For more information, see [End-user license
   * agreements](https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-choose.html#jumpstart-foundation-models-choose-eula)
   * section for more details on accepting the EULA.
   *
   * @public
   */
  AcceptEula?: boolean | undefined;

  /**
   * The serverless training job type.
   *
   * @public
   */
  JobType: ServerlessJobType | undefined;

  /**
   * The model customization technique.
   *
   * @public
   */
  CustomizationTechnique?: CustomizationTechnique | undefined;

  /**
   * The parameter-efficient fine-tuning configuration.
   *
   * @public
   */
  Peft?: Peft | undefined;

  /**
   * The evaluation job type. Required when serverless job type is `Evaluation`.
   *
   * @public
   */
  EvaluationType?: EvaluationType | undefined;

  /**
   * The evaluator Amazon Resource Name (ARN) used as reward function or reward prompt.
   *
   * @public
   */
  EvaluatorArn?: string | undefined;

  /**
   * The maximum sequence length, in tokens, that the customization job supports. SageMaker uses this value to select a training
   * configuration for the base model that you specify. The value must be an integer value from `1K` to `1024K` (for example, `32K`).
   *
   * If you don't specify a value, SageMaker selects a training configuration based on the other values that you specify. The selection is
   * not restricted to a particular sequence length.
   *
   * @public
   */
  SequenceLength?: string | undefined;
}

/**
 * Contains information about attribute-based access control (ABAC) for a training job. The session chaining configuration uses Amazon
 * Security Token Service (STS) for your training job to request temporary, limited-privilege credentials to tenants. For more
 * information, see [Attribute-based access control (ABAC) for multi-tenancy
 * training](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html#model-access-training-data-abac).
 *
 * @public
 */
export interface SessionChainingConfig {
  /**
   * Set to `True` to allow SageMaker to extract session tags from a training job creation role and reuse these tags when assuming the
   * training job execution role.
   *
   * @public
   */
  EnableSessionTagChaining?: boolean | undefined;
}

/**
 * Configuration of storage locations for the Amazon SageMaker Debugger TensorBoard output data.
 *
 * @public
 */
export interface TensorBoardOutputConfig {
  /**
   * Path to local storage location for tensorBoard output. Defaults to `/opt/ml/output/tensorboard`.
   *
   * @public
   */
  LocalPath?: string | undefined;

  /**
   * Path to Amazon S3 storage location for TensorBoard output.
   *
   * @public
   */
  S3OutputPath: string | undefined;
}

/**
 * @public
 */
export interface CreateTrainingJobRequest {
  /**
   * The name of the training job. The name must be unique within an Amazon Web Services Region in an Amazon Web Services account.
   *
   * @public
   */
  TrainingJobName: string | undefined;

  /**
   * Algorithm-specific parameters that influence the quality of the model. You set hyperparameters before you start the learning process.
   * For a list of hyperparameters for each training algorithm provided by SageMaker, see
   * [Algorithms](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html).
   *
   * You can specify a maximum of 100 hyperparameters. Each hyperparameter is a key-value pair. Each key and value is limited to 256
   * characters, as specified by the `Length Constraint`.
   *
   * > **Important:** Do not include any security-sensitive information including account access IDs, secrets, or tokens in any
   * > hyperparameter fields. As part of the shared responsibility model, you are responsible for any potential exposure, unauthorized
   * > access, or compromise of your sensitive data if caused by any security-sensitive information included in the request hyperparameter
   * > variable or plain text fields.
   *
   * @public
   */
  HyperParameters?: Record<string, string> | undefined;

  /**
   * The registry path of the Docker image that contains the training algorithm and algorithm-specific metadata, including the input mode.
   * For more information about algorithms provided by SageMaker, see
   * [Algorithms](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html). For information about providing your own algorithms, see
   * [Using Your Own Algorithms with Amazon SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms.html).
   *
   * @public
   */
  AlgorithmSpecification?: AlgorithmSpecification | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that SageMaker can assume to perform tasks on your behalf.
   *
   * During model training, SageMaker needs your permission to read input data from an S3 bucket, download a Docker image that contains
   * training code, write model artifacts to an S3 bucket, write logs to Amazon CloudWatch Logs, and publish metrics to Amazon CloudWatch.
   * You grant permissions for all of these tasks to an IAM role. For more information, see [SageMaker
   * Roles](https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html).
   *
   * > **Note:** To be able to pass this role to SageMaker, the caller of this API must have the `iam:PassRole` permission.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * An array of `Channel` objects. Each channel is a named input source. `InputDataConfig` describes the input data and its location.
   *
   * Algorithms can accept input data from one or more channels. For example, an algorithm might have two channels of input data,
   * `training_data` and `validation_data`. The configuration for each channel provides the S3, EFS, or FSx location where the input data is
   * stored. It also provides information about the stored data: the MIME type, compression method, and whether the data is wrapped in
   * RecordIO format.
   *
   * Depending on the input mode that the algorithm supports, SageMaker either copies input data files from an S3 bucket to a local
   * directory in the Docker container, or makes it available as input streams. For example, if you specify an EFS location, input data
   * files are available as input streams. They do not need to be downloaded.
   *
   * Your input must be in the same Amazon Web Services region as your training job.
   *
   * @public
   */
  InputDataConfig?: Channel[] | undefined;

  /**
   * Specifies the path to the S3 location where you want to store model artifacts. SageMaker creates subfolders for the artifacts.
   *
   * @public
   */
  OutputDataConfig: OutputDataConfig | undefined;

  /**
   * The resources, including the ML compute instances and ML storage volumes, to use for model training.
   *
   * ML storage volumes store model artifacts and incremental states. Training algorithms might also use ML storage volumes for scratch
   * space. If you want SageMaker to use the ML storage volume to store the training data, choose `File` as the `TrainingInputMode` in the
   * algorithm specification. For distributed training algorithms, specify an instance count greater than 1.
   *
   * @public
   */
  ResourceConfig?: ResourceConfig | undefined;

  /**
   * A [VpcConfig](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_VpcConfig.html) object that specifies the VPC that you want
   * your training job to connect to. Control access to and from your training container by configuring the VPC. For more information, see
   * [Protect Training Jobs by Using an Amazon Virtual Private Cloud](https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html).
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
   * An array of key-value pairs. You can use tags to categorize your Amazon Web Services resources in different ways, for example, by
   * purpose, owner, or environment. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).
   *
   * > **Important:** Do not include any security-sensitive information including account access IDs, secrets, or tokens in any tags. As
   * > part of the shared responsibility model, you are responsible for any potential exposure, unauthorized access, or compromise of your
   * > sensitive data if caused by any security-sensitive information included in the request tag variable or plain text fields.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Isolates the training container. No inbound or outbound network calls can be made, except for calls between peers within a training
   * cluster for distributed training. If you enable network isolation for training jobs that are configured to use a VPC, SageMaker
   * downloads and uploads customer data and model artifacts through the specified VPC, but the training container does not have network
   * access.
   *
   * @public
   */
  EnableNetworkIsolation?: boolean | undefined;

  /**
   * To encrypt all communications between ML compute instances in distributed training, choose `True`. Encryption provides greater security
   * for distributed training, but training might take longer. How long it takes depends on the amount of communication between compute
   * instances, especially if you use a deep learning algorithm in distributed training. For more information, see [Protect Communications
   * Between ML Compute Instances in a Distributed Training Job](https://docs.aws.amazon.com/sagemaker/latest/dg/train-encrypt.html).
   *
   * @public
   */
  EnableInterContainerTrafficEncryption?: boolean | undefined;

  /**
   * To train models using managed spot training, choose `True`. Managed spot training provides a fully managed and scalable infrastructure
   * for training machine learning models. this option is useful when training jobs can be interrupted and when there is flexibility when
   * the training job is run.
   *
   * The complete and intermediate results of jobs are stored in an Amazon S3 bucket, and can be used as a starting point to train models
   * incrementally. Amazon SageMaker provides metrics and logs in CloudWatch. They can be used to see when managed spot training jobs are
   * running, interrupted, resumed, or completed.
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
   * Configuration information for the Amazon SageMaker Debugger hook parameters, metric and tensor collections, and storage paths. To learn
   * more about how to configure the `DebugHookConfig` parameter, see [Use the SageMaker and Debugger Configuration API Operations to
   * Create, Update, and Debug Your Training Job](https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html).
   *
   * @public
   */
  DebugHookConfig?: DebugHookConfig | undefined;

  /**
   * Configuration information for Amazon SageMaker Debugger rules for debugging output tensors.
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
   * Configuration information for Amazon SageMaker Debugger system monitoring, framework profiling, and storage paths.
   *
   * @public
   */
  ProfilerConfig?: ProfilerConfig | undefined;

  /**
   * Configuration information for Amazon SageMaker Debugger rules for profiling system and framework metrics.
   *
   * @public
   */
  ProfilerRuleConfigurations?: ProfilerRuleConfiguration[] | undefined;

  /**
   * The environment variables to set in the Docker container.
   *
   * > **Important:** Do not include any security-sensitive information including account access IDs, secrets, or tokens in any environment
   * > fields. As part of the shared responsibility model, you are responsible for any potential exposure, unauthorized access, or
   * > compromise of your sensitive data if caused by security-sensitive information included in the request environment variable or plain
   * > text fields.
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
   * Configuration for remote debugging. To learn more about the remote debugging functionality of SageMaker, see [Access a training
   * container through Amazon Web Services Systems Manager (SSM) for remote
   * debugging](https://docs.aws.amazon.com/sagemaker/latest/dg/train-remote-debugging.html).
   *
   * @public
   */
  RemoteDebugConfig?: RemoteDebugConfig | undefined;

  /**
   * Contains information about the infrastructure health check configuration for the training job.
   *
   * @public
   */
  InfraCheckConfig?: InfraCheckConfig | undefined;

  /**
   * Contains information about attribute-based access control (ABAC) for the training job.
   *
   * @public
   */
  SessionChainingConfig?: SessionChainingConfig | undefined;

  /**
   * The configuration for serverless training jobs.
   *
   * @public
   */
  ServerlessJobConfig?: ServerlessJobConfig | undefined;

  /**
   * The MLflow configuration using SageMaker managed MLflow.
   *
   * @public
   */
  MlflowConfig?: MlflowConfig | undefined;

  /**
   * The configuration for the model package.
   *
   * @public
   */
  ModelPackageConfig?: ModelPackageConfig | undefined;

  /**
   * The configuration for detailed metrics that SageMaker collects from the instances of the training job and publishes to Amazon
   * CloudWatch as OpenTelemetry metrics. SageMaker collects only the metric groups that you specify.
   *
   * @public
   */
  DetailedObservabilityConfig?: DetailedObservabilityConfig | undefined;
}

/**
 * @public
 */
export interface CreateTrainingJobResponse {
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
export interface CreateTrainingPlanRequest {
  /**
   * The name of the training plan to create.
   *
   * @public
   */
  TrainingPlanName: string | undefined;

  /**
   * The unique identifier of the training plan offering to use for creating this plan.
   *
   * @public
   */
  TrainingPlanOfferingId: string | undefined;

  /**
   * Number of spare instances to reserve per UltraServer for enhanced resiliency. Default is 1.
   *
   * @public
   */
  SpareInstanceCountPerUltraServer?: number | undefined;

  /**
   * An array of key-value pairs to apply to this training plan.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTrainingPlanResponse {
  /**
   * The Amazon Resource Name (ARN); of the created training plan.
   *
   * @public
   */
  TrainingPlanArn: string | undefined;
}

/**
 * The Low-Rank Adaptation (LoRA) configuration for a training session, including the rank and alpha parameters.
 *
 * @public
 */
export interface LoraConfig {
  /**
   * The rank of the Low-Rank Adaptation (LoRA) adapter matrices.
   *
   * @public
   */
  Rank: number | undefined;

  /**
   * The Low-Rank Adaptation (LoRA) scaling factor.
   *
   * @public
   */
  Alpha: number | undefined;
}

/**
 * The configuration for the base model used in a training session.
 *
 * @public
 */
export interface TrainingSessionModelConfig {
  /**
   * The Amazon Resource Name (ARN) of the base foundation model from SageMaker Hub.
   *
   * @public
   */
  BaseModelArn: string | undefined;

  /**
   * Specifies whether you accept the end-user license agreement (EULA) for gated models.
   *
   * @public
   */
  AcceptEula?: boolean | undefined;
}

/**
 * Specifies the Amazon S3 path and optional encryption settings for training session output data, including checkpoints, model artifacts,
 * and invocation results.
 *
 * @public
 */
export interface TrainingSessionS3Location {
  /**
   * The Amazon S3 path where training session outputs are stored.
   *
   * @public
   */
  Path: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the KMS key used to encrypt output data. If not specified, the default Amazon S3 encryption is used.
   *
   * @public
   */
  KmsKeyArn?: string | undefined;
}

/**
 * The output configuration for a training session, including the Amazon S3 location for checkpoints and model artifacts, and optional
 * encryption settings.
 *
 * @public
 */
export interface TrainingSessionOutputConfig {
  /**
   * The Amazon S3 location where training session outputs, including checkpoints and model artifacts, are stored.
   *
   * @public
   */
  S3Location: TrainingSessionS3Location | undefined;
}

/**
 * @public
 */
export interface CreateTrainingSessionRequest {
  /**
   * The name of the training session.
   *
   * @public
   */
  TrainingSessionName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the model package group where checkpoints and fine-tuned model artifacts are published.
   *
   * @public
   */
  ModelPackageGroupArn?: string | undefined;

  /**
   * The Low-Rank Adaptation (LoRA) configuration for the training session, including the rank and alpha parameters.
   *
   * @public
   */
  LoraConfig: LoraConfig | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that Amazon SageMaker assumes to access resources on your behalf. The role must have
   * permissions to access the output S3 path and model package group.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The Virtual Private Cloud (VPC) configuration for the training session. Specify subnets and security groups to run the training session
   * in your VPC.
   *
   * @public
   */
  VpcConfig?: VpcConfig | undefined;

  /**
   * The configuration for the base model, including the model ARN and end-user license agreement (EULA) acceptance.
   *
   * @public
   */
  ModelConfig: TrainingSessionModelConfig | undefined;

  /**
   * The output configuration for the training session, including the S3 location and optional encryption settings.
   *
   * @public
   */
  OutputConfig: TrainingSessionOutputConfig | undefined;

  /**
   * An array of key-value pairs to apply to the training session as tags. For more information, see [Tagging Amazon Web Services
   * Resources](https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html).
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTrainingSessionResponse {
  /**
   * The Amazon Resource Name (ARN) of the training session.
   *
   * @public
   */
  TrainingSessionArn: string | undefined;
}

/**
 * The data structure used to specify the data to be used for inference in a batch transform job and to associate the data that is
 * relevant to the prediction results in the output. The input filter provided allows you to exclude input data that is not needed for
 * inference in a batch transform job. The output filter provided allows you to include input data relevant to interpreting the
 * predictions in the output from the job. For more information, see [Associate Prediction Results with their Corresponding Input
 * Records](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html).
 *
 * @public
 */
export interface DataProcessing {
  /**
   * A [JSONPath](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html#data-processing-operators) expression
   * used to select a portion of the input data to pass to the algorithm. Use the `InputFilter` parameter to exclude fields, such as an ID
   * column, from the input. If you want SageMaker to pass the entire input dataset to the algorithm, accept the default value `$`.
   *
   * Examples: `"$"`, `"$[1:]"`, `"$.features"`
   *
   * @public
   */
  InputFilter?: string | undefined;

  /**
   * A [JSONPath](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html#data-processing-operators) expression
   * used to select a portion of the joined dataset to save in the output file for a batch transform job. If you want SageMaker to store the
   * entire input dataset in the output file, leave the default value, `$`. If you specify indexes that aren't within the dimension size of
   * the joined dataset, you get an error.
   *
   * Examples: `"$"`, `"$[0,5:]"`, `"$['id','SageMakerOutput']"`
   *
   * @public
   */
  OutputFilter?: string | undefined;

  /**
   * Specifies the source of the data to join with the transformed data. The valid values are `None` and `Input`. The default value is
   * `None`, which specifies not to join the input with the transformed data. If you want the batch transform job to join the original input
   * data with the transformed data, set `JoinSource` to `Input`. You can specify `OutputFilter` as an additional filter to select a portion
   * of the joined dataset and store it in the output file.
   *
   * For JSON or JSONLines objects, such as a JSON array, SageMaker adds the transformed data to the input JSON object in an attribute
   * called `SageMakerOutput`. The joined result for JSON must be a key-value pair object. If the input is not a key-value pair object,
   * SageMaker creates a new JSON file. In the new JSON file, and the input data is stored under the `SageMakerInput` key and the results
   * are stored in `SageMakerOutput`.
   *
   * For CSV data, SageMaker takes each row as a JSON array and joins the transformed data with the input by appending each transformed row
   * to the end of the input. The joined data has the original input data followed by the transformed data and the output is a CSV file.
   *
   * For information on how joining in applied, see [Workflow for Associating Inferences with Input
   * Records](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html#batch-transform-data-processing-workflow).
   *
   * @public
   */
  JoinSource?: JoinSource | undefined;
}

/**
 * Configures the timeout and maximum number of retries for processing a transform job invocation.
 *
 * @public
 */
export interface ModelClientConfig {
  /**
   * The timeout value in seconds for an invocation request. The default value is 600.
   *
   * @public
   */
  InvocationsTimeoutInSeconds?: number | undefined;

  /**
   * The maximum number of retries when invocation requests are failing. The default value is 3.
   *
   * @public
   */
  InvocationsMaxRetries?: number | undefined;
}

/**
 * @public
 */
export interface CreateTransformJobRequest {
  /**
   * The name of the transform job. The name must be unique within an Amazon Web Services Region in an Amazon Web Services account.
   *
   * @public
   */
  TransformJobName: string | undefined;

  /**
   * The name of the model that you want to use for the transform job. `ModelName` must be the name of an existing Amazon SageMaker model
   * within an Amazon Web Services Region in an Amazon Web Services account.
   *
   * @public
   */
  ModelName: string | undefined;

  /**
   * The maximum number of parallel requests that can be sent to each instance in a transform job. If `MaxConcurrentTransforms` is set to
   * `0` or left unset, Amazon SageMaker checks the optional execution-parameters to determine the settings for your chosen algorithm. If
   * the execution-parameters endpoint is not enabled, the default value is `1`. For more information on execution-parameters, see [How
   * Containers Serve
   * Requests](https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-batch-code.html#your-algorithms-batch-code-how-containe-serves-requests).
   * For built-in algorithms, you don't need to set a value for `MaxConcurrentTransforms`.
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
   * The maximum allowed size of the payload, in MB. A *payload* is the data portion of a record (without metadata). The value in
   * `MaxPayloadInMB` must be greater than, or equal to, the size of a single record. To estimate the size of a record in MB, divide the
   * size of your dataset by the number of records. To ensure that the records fit within the maximum payload size, we recommend using a
   * slightly larger value. The default value is `6` MB.
   *
   * The value of `MaxPayloadInMB` cannot be greater than 100 MB. If you specify the `MaxConcurrentTransforms` parameter, the value of
   * `(MaxConcurrentTransforms * MaxPayloadInMB)` also cannot exceed 100 MB.
   *
   * For cases where the payload might be arbitrarily large and is transmitted using HTTP chunked encoding, set the value to `0`. This
   * feature works only in supported algorithms. Currently, Amazon SageMaker built-in algorithms do not support HTTP chunked encoding.
   *
   * @public
   */
  MaxPayloadInMB?: number | undefined;

  /**
   * Specifies the number of records to include in a mini-batch for an HTTP inference request. A *record* *is a single unit of input data
   * that inference can be made on. For example, a single line in a CSV file is a record.
   *
   * To enable the batch strategy, you must set the `SplitType` property to `Line`, `RecordIO`, or `TFRecord`.
   *
   * To use only one record when making an HTTP invocation request to a container, set `BatchStrategy` to `SingleRecord` and `SplitType` to
   * `Line`.
   *
   * To fit as many records in a mini-batch as can fit within the `MaxPayloadInMB` limit, set `BatchStrategy` to `MultiRecord` and
   * `SplitType` to `Line`.*
   * @public
   */
  BatchStrategy?: BatchStrategy | undefined;

  /**
   * The environment variables to set in the Docker container. Don't include any sensitive data in your environment variables. We support up
   * to 16 key and values entries in the map.
   *
   * @public
   */
  Environment?: Record<string, string> | undefined;

  /**
   * Describes the input source and the way the transform job consumes it.
   *
   * @public
   */
  TransformInput: TransformInput | undefined;

  /**
   * Describes the results of the transform job.
   *
   * @public
   */
  TransformOutput: TransformOutput | undefined;

  /**
   * Configuration to control how SageMaker captures inference data.
   *
   * @public
   */
  DataCaptureConfig?: BatchDataCaptureConfig | undefined;

  /**
   * Describes the resources, including ML instance types and ML instance count, to use for the transform job.
   *
   * @public
   */
  TransformResources: TransformResources | undefined;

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
   * (Optional) An array of key-value pairs. For more information, see [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-what) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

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
}

/**
 * @public
 */
export interface CreateTransformJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the transform job.
   *
   * @public
   */
  TransformJobArn: string | undefined;
}

/**
 * @public
 */
export interface CreateTrialRequest {
  /**
   * The name of the trial. The name must be unique in your Amazon Web Services account and is not case-sensitive.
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

  /**
   * The name of the experiment to associate the trial with.
   *
   * @public
   */
  ExperimentName: string | undefined;

  /**
   * Metadata properties of the tracking entity, trial, or trial component.
   *
   * @public
   */
  MetadataProperties?: MetadataProperties | undefined;

  /**
   * A list of tags to associate with the trial. You can use
   * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API to search on the tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTrialResponse {
  /**
   * The Amazon Resource Name (ARN) of the trial.
   *
   * @public
   */
  TrialArn?: string | undefined;
}

/**
 * Represents an input or output artifact of a trial component. You specify `TrialComponentArtifact` as part of the `InputArtifacts` and
 * `OutputArtifacts` parameters in the
 * [CreateTrialComponent](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrialComponent.html) request.
 *
 * Examples of input artifacts are datasets, algorithms, hyperparameters, source code, and instance types. Examples of output artifacts
 * are metrics, snapshots, logs, and images.
 *
 * @public
 */
export interface TrialComponentArtifact {
  /**
   * The media type of the artifact, which indicates the type of data in the artifact file. The media type consists of a *type* and
   * a *subtype* concatenated with a slash (/) character, for example, text/csv, image/jpeg, and s3/uri. The type specifies the category of
   * the media. The subtype specifies the kind of data.
   *
   * @public
   */
  MediaType?: string | undefined;

  /**
   * The location of the artifact.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * The value of a hyperparameter. Only one of `NumberValue` or `StringValue` can be specified.
 *
 * This object is specified in the
 * [CreateTrialComponent](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrialComponent.html) request.
 *
 * @public
 */
export type TrialComponentParameterValue =
  | TrialComponentParameterValue.NumberValueMember
  | TrialComponentParameterValue.StringValueMember
  | TrialComponentParameterValue.$UnknownMember;

/**
 * @public
 */
export namespace TrialComponentParameterValue {
  /**
   * The string value of a categorical hyperparameter. If you specify a value for this parameter, you can't specify the `NumberValue`
   * parameter.
   *
   * @public
   */
  export interface StringValueMember {
    StringValue: string;
    NumberValue?: never;
    $unknown?: never;
  }

  /**
   * The numeric value of a numeric hyperparameter. If you specify a value for this parameter, you can't specify the `StringValue`
   * parameter.
   *
   * @public
   */
  export interface NumberValueMember {
    StringValue?: never;
    NumberValue: number;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    StringValue?: never;
    NumberValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    StringValue: (value: string) => T;
    NumberValue: (value: number) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The status of the trial component.
 *
 * @public
 */
export interface TrialComponentStatus {
  /**
   * The status of the trial component.
   *
   * @public
   */
  PrimaryStatus?: TrialComponentPrimaryStatus | undefined;

  /**
   * If the component failed, a message describing why.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface CreateTrialComponentRequest {
  /**
   * The name of the component. The name must be unique in your Amazon Web Services account and is not case-sensitive.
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
   * The hyperparameters for the component.
   *
   * @public
   */
  Parameters?: Record<string, TrialComponentParameterValue> | undefined;

  /**
   * The input artifacts for the component. Examples of input artifacts are datasets, algorithms, hyperparameters, source code, and instance
   * types.
   *
   * @public
   */
  InputArtifacts?: Record<string, TrialComponentArtifact> | undefined;

  /**
   * The output artifacts for the component. Examples of output artifacts are metrics, snapshots, logs, and images.
   *
   * @public
   */
  OutputArtifacts?: Record<string, TrialComponentArtifact> | undefined;

  /**
   * Metadata properties of the tracking entity, trial, or trial component.
   *
   * @public
   */
  MetadataProperties?: MetadataProperties | undefined;

  /**
   * A list of tags to associate with the component. You can use
   * [Search](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html) API to search on the tags.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTrialComponentResponse {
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
export interface CreateUserProfileRequest {
  /**
   * The ID of the associated Domain.
   *
   * @public
   */
  DomainId: string | undefined;

  /**
   * A name for the UserProfile. This value is not case sensitive.
   *
   * @public
   */
  UserProfileName: string | undefined;

  /**
   * A specifier for the type of value specified in SingleSignOnUserValue. Currently, the only supported value is "UserName". If the
   * Domain's AuthMode is IAM Identity Center, this field is required. If the Domain's AuthMode is not IAM Identity Center, this field
   * cannot be specified.
   *
   * @public
   */
  SingleSignOnUserIdentifier?: string | undefined;

  /**
   * The username of the associated Amazon Web Services Single Sign-On User for this UserProfile. If the Domain's AuthMode is IAM Identity
   * Center, this field is required, and must match a valid username of a user in your directory. If the Domain's AuthMode is not IAM
   * Identity Center, this field cannot be specified.
   *
   * @public
   */
  SingleSignOnUserValue?: string | undefined;

  /**
   * Each tag consists of a key and an optional value. Tag keys must be unique per resource.
   *
   * Tags that you specify for the User Profile are also added to all Apps that the User Profile launches.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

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
export interface CreateUserProfileResponse {
  /**
   * The user profile Amazon Resource Name (ARN).
   *
   * @public
   */
  UserProfileArn?: string | undefined;
}

/**
 * Use this parameter to configure your OIDC Identity Provider (IdP).
 *
 * @public
 */
export interface OidcConfig {
  /**
   * The OIDC IdP client ID used to configure your private workforce.
   *
   * @public
   */
  ClientId: string | undefined;

  /**
   * The OIDC IdP client secret used to configure your private workforce.
   *
   * @public
   */
  ClientSecret: string | undefined;

  /**
   * The OIDC IdP issuer used to configure your private workforce.
   *
   * @public
   */
  Issuer: string | undefined;

  /**
   * The OIDC IdP authorization endpoint used to configure your private workforce.
   *
   * @public
   */
  AuthorizationEndpoint: string | undefined;

  /**
   * The OIDC IdP token endpoint used to configure your private workforce.
   *
   * @public
   */
  TokenEndpoint: string | undefined;

  /**
   * The OIDC IdP user information endpoint used to configure your private workforce.
   *
   * @public
   */
  UserInfoEndpoint: string | undefined;

  /**
   * The OIDC IdP logout endpoint used to configure your private workforce.
   *
   * @public
   */
  LogoutEndpoint: string | undefined;

  /**
   * The OIDC IdP JSON Web Key Set (Jwks) URI used to configure your private workforce.
   *
   * @public
   */
  JwksUri: string | undefined;

  /**
   * An array of string identifiers used to refer to the specific pieces of user data or claims that the client application wants to access.
   *
   * @public
   */
  Scope?: string | undefined;

  /**
   * A string to string map of identifiers specific to the custom identity provider (IdP) being used.
   *
   * @public
   */
  AuthenticationRequestExtraParams?: Record<string, string> | undefined;
}

/**
 * A list of IP address ranges ([CIDRs](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html)). Used to create an allow list
 * of IP addresses for a private workforce. Workers will only be able to log in to their worker portal from an IP address within this
 * range. By default, a workforce isn't restricted to specific IP addresses.
 *
 * @public
 */
export interface SourceIpConfig {
  /**
   * A list of one to ten [Classless Inter-Domain Routing](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html) (CIDR) values.
   *
   * Maximum: Ten CIDR values
   *
   * > **Note:** The following Length Constraints apply to individual CIDR values in the CIDR value list.
   *
   * @public
   */
  Cidrs: string[] | undefined;
}

/**
 * The VPC object you use to create or update a workforce.
 *
 * @public
 */
export interface WorkforceVpcConfigRequest {
  /**
   * The ID of the VPC that the workforce uses for communication.
   *
   * @public
   */
  VpcId?: string | undefined;

  /**
   * The VPC security group IDs, in the form `sg-xxxxxxxx`. The security groups must be for the same VPC as specified in the subnet.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * The ID of the subnets in the VPC that you want to connect.
   *
   * @public
   */
  Subnets?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateWorkforceRequest {
  /**
   * Use this parameter to configure an Amazon Cognito private workforce. A single Cognito workforce is created using and corresponds to a
   * single [Amazon Cognito user pool](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html).
   *
   * Do not use `OidcConfig` if you specify values for `CognitoConfig`.
   *
   * @public
   */
  CognitoConfig?: CognitoConfig | undefined;

  /**
   * Use this parameter to configure a private workforce using your own OIDC Identity Provider.
   *
   * Do not use `CognitoConfig` if you specify values for `OidcConfig`.
   *
   * @public
   */
  OidcConfig?: OidcConfig | undefined;

  /**
   * A list of IP address ranges ([CIDRs](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html)). Used to create an allow list
   * of IP addresses for a private workforce. Workers will only be able to log in to their worker portal from an IP address within this
   * range. By default, a workforce isn't restricted to specific IP addresses.
   *
   * @public
   */
  SourceIpConfig?: SourceIpConfig | undefined;

  /**
   * The name of the private workforce.
   *
   * @public
   */
  WorkforceName: string | undefined;

  /**
   * An array of key-value pairs that contain metadata to help you categorize and organize our workforce. Each tag consists of a key and a
   * value, both of which you define.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * Use this parameter to configure a workforce using VPC.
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
export interface CreateWorkforceResponse {
  /**
   * The Amazon Resource Name (ARN) of the workforce.
   *
   * @public
   */
  WorkforceArn: string | undefined;
}

/**
 * A list of user groups that exist in your OIDC Identity Provider (IdP). One to ten groups can be used to create a single private work
 * team. When you add a user group to the list of `Groups`, you can add that user group to one or more private work teams. If you add a
 * user group to a private work team, all workers in that user group are added to the work team.
 *
 * @public
 */
export interface OidcMemberDefinition {
  /**
   * A list of comma seperated strings that identifies user groups in your OIDC IdP. Each user group is made up of a group of private
   * workers.
   *
   * @public
   */
  Groups?: string[] | undefined;
}

/**
 * Defines an Amazon Cognito or your own OIDC IdP user group that is part of a work team.
 *
 * @public
 */
export interface MemberDefinition {
  /**
   * The Amazon Cognito user group that is part of the work team.
   *
   * @public
   */
  CognitoMemberDefinition?: CognitoMemberDefinition | undefined;

  /**
   * A list user groups that exist in your OIDC Identity Provider (IdP). One to ten groups can be used to create a single private work team.
   * When you add a user group to the list of `Groups`, you can add that user group to one or more private work teams. If you add a user
   * group to a private work team, all workers in that user group are added to the work team.
   *
   * @public
   */
  OidcMemberDefinition?: OidcMemberDefinition | undefined;
}

/**
 * Configures Amazon SNS notifications of available or expiring work items for work teams.
 *
 * @public
 */
export interface NotificationConfiguration {
  /**
   * The ARN for the Amazon SNS topic to which notifications should be published.
   *
   * @public
   */
  NotificationTopicArn?: string | undefined;
}

/**
 * Use this parameter to specify a supported global condition key that is added to the IAM policy.
 *
 * @public
 */
export interface IamPolicyConstraints {
  /**
   * When `SourceIp` is `Enabled` the worker's IP address when a task is rendered in the worker portal is added to the IAM policy as a
   * `Condition` used to generate the Amazon S3 presigned URL. This IP address is checked by Amazon S3 and must match in order for the
   * Amazon S3 resource to be rendered in the worker portal.
   *
   * @public
   */
  SourceIp?: EnabledOrDisabled | undefined;

  /**
   * When `VpcSourceIp` is `Enabled` the worker's IP address when a task is rendered in private worker portal inside the VPC is added to the
   * IAM policy as a `Condition` used to generate the Amazon S3 presigned URL. To render the task successfully Amazon S3 checks that the
   * presigned URL is being accessed over an Amazon S3 VPC Endpoint, and that the worker's IP address matches the IP address in the IAM
   * policy. To learn more about configuring private worker portal, see [Use Amazon VPC mode from a private worker
   * portal](https://docs.aws.amazon.com/sagemaker/latest/dg/samurai-vpc-worker-portal.html).
   *
   * @public
   */
  VpcSourceIp?: EnabledOrDisabled | undefined;
}

/**
 * This object defines the access restrictions to Amazon S3 resources that are included in custom worker task templates using the Liquid
 * filter, `grant_read_access`.
 *
 * To learn more about how custom templates are created, see [Create custom worker task
 * templates](https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-custom-templates.html).
 *
 * @public
 */
export interface S3Presign {
  /**
   * Use this parameter to specify the allowed request source. Possible sources are either `SourceIp` or `VpcSourceIp`.
   *
   * @public
   */
  IamPolicyConstraints?: IamPolicyConstraints | undefined;
}

/**
 * Use this optional parameter to constrain access to an Amazon S3 resource based on the IP address using supported IAM global condition
 * keys. The Amazon S3 resource is accessed in the worker portal using a Amazon S3 presigned URL.
 *
 * @public
 */
export interface WorkerAccessConfiguration {
  /**
   * Defines any Amazon S3 resource constraints.
   *
   * @public
   */
  S3Presign?: S3Presign | undefined;
}

/**
 * @public
 */
export interface CreateWorkteamRequest {
  /**
   * The name of the work team. Use this name to identify the work team.
   *
   * @public
   */
  WorkteamName: string | undefined;

  /**
   * The name of the workforce.
   *
   * @public
   */
  WorkforceName?: string | undefined;

  /**
   * A list of `MemberDefinition` objects that contains objects that identify the workers that make up the work team.
   *
   * Workforces can be created using Amazon Cognito or your own OIDC Identity Provider (IdP). For private workforces created using Amazon
   * Cognito use `CognitoMemberDefinition`. For workforces created using your own OIDC identity provider (IdP) use `OidcMemberDefinition`.
   * Do not provide input for both of these parameters in a single request.
   *
   * For workforces created using Amazon Cognito, private work teams correspond to Amazon Cognito *user groups* within the user pool used to
   * create a workforce. All of the `CognitoMemberDefinition` objects that make up the member definition must have the same `ClientId` and
   * `UserPool` values. To add a Amazon Cognito user group to an existing worker pool, see Adding groups to a User Pool. For more
   * information about user pools, see [Amazon Cognito User
   * Pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html).
   *
   * For workforces created using your own OIDC IdP, specify the user groups that you want to include in your private work team in
   * `OidcMemberDefinition` by listing those groups in `Groups`.
   *
   * @public
   */
  MemberDefinitions: MemberDefinition[] | undefined;

  /**
   * A description of the work team.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * Configures notification of workers regarding available or expiring work items.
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

  /**
   * An array of key-value pairs.
   *
   * For more information, see [Resource
   * Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html) and [Using Cost Allocation
   * Tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#allocation-what) in the *Amazon Web Services
   * Billing and Cost Management User Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateWorkteamResponse {
  /**
   * The Amazon Resource Name (ARN) of the work team. You can use this ARN to identify the work team.
   *
   * @public
   */
  WorkteamArn?: string | undefined;
}

/**
 * A customized metric.
 *
 * @public
 */
export interface CustomizedMetricSpecification {
  /**
   * The name of the customized metric.
   *
   * @public
   */
  MetricName?: string | undefined;

  /**
   * The namespace of the customized metric.
   *
   * @public
   */
  Namespace?: string | undefined;

  /**
   * The statistic of the customized metric.
   *
   * @public
   */
  Statistic?: Statistic | undefined;
}

/**
 * The currently active data capture configuration used by your Endpoint.
 *
 * @public
 */
export interface DataCaptureConfigSummary {
  /**
   * Whether data capture is enabled or disabled.
   *
   * @public
   */
  EnableCapture: boolean | undefined;

  /**
   * Whether data capture is currently functional.
   *
   * @public
   */
  CaptureStatus: CaptureStatus | undefined;

  /**
   * The percentage of requests being captured by your Endpoint.
   *
   * @public
   */
  CurrentSamplingPercentage: number | undefined;

  /**
   * The Amazon S3 location being used to capture the data.
   *
   * @public
   */
  DestinationS3Uri: string | undefined;

  /**
   * The KMS key being used to encrypt the data in Amazon S3.
   *
   * @public
   */
  KmsKeyId: string | undefined;
}

/**
 * Information about the status of the rule evaluation.
 *
 * @public
 */
export interface DebugRuleEvaluationStatus {
  /**
   * The name of the rule configuration.
   *
   * @public
   */
  RuleConfigurationName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the rule evaluation job.
   *
   * @public
   */
  RuleEvaluationJobArn?: string | undefined;

  /**
   * Status of the rule evaluation.
   *
   * @public
   */
  RuleEvaluationStatus?: RuleEvaluationStatus | undefined;

  /**
   * Details from the rule evaluation.
   *
   * @public
   */
  StatusDetails?: string | undefined;

  /**
   * Timestamp when the rule evaluation status was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * The configuration of deep health checks for an instance group.
 *
 * > **Note:** Overlapping deep health check configurations will be merged into a single operation.
 *
 * @public
 */
export interface InstanceGroupHealthCheckConfiguration {
  /**
   * The name of the instance group.
   *
   * @public
   */
  InstanceGroupName: string | undefined;

  /**
   * A list of Amazon Elastic Compute Cloud (EC2) instance IDs on which to perform deep health checks.
   *
   * > **Note:** Leave this field blank to perform deep health checks on the entire instance group.
   *
   * @public
   */
  InstanceIds?: string[] | undefined;

  /**
   * A list of deep health checks to be performed.
   *
   * @public
   */
  DeepHealthChecks: DeepHealthCheckType[] | undefined;
}

/**
 * @public
 */
export interface DeleteActionRequest {
  /**
   * The name of the action to delete.
   *
   * @public
   */
  ActionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteActionResponse {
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
export interface DeleteAIBenchmarkJobRequest {
  /**
   * The name of the AI benchmark job to delete.
   *
   * @public
   */
  AIBenchmarkJobName: string | undefined;
}

/**
 * @public
 */
export interface DeleteAIBenchmarkJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the deleted benchmark job.
   *
   * @public
   */
  AIBenchmarkJobArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteAIRecommendationJobRequest {
  /**
   * The name of the AI recommendation job to delete.
   *
   * @public
   */
  AIRecommendationJobName: string | undefined;
}

/**
 * @public
 */
export interface DeleteAIRecommendationJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the deleted recommendation job.
   *
   * @public
   */
  AIRecommendationJobArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteAIWorkloadConfigRequest {
  /**
   * The name of the AI workload configuration to delete.
   *
   * @public
   */
  AIWorkloadConfigName: string | undefined;
}

/**
 * @public
 */
export interface DeleteAIWorkloadConfigResponse {
  /**
   * The Amazon Resource Name (ARN) of the deleted AI workload configuration.
   *
   * @public
   */
  AIWorkloadConfigArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteAlgorithmInput {
  /**
   * The name of the algorithm to delete.
   *
   * @public
   */
  AlgorithmName: string | undefined;
}

/**
 * @public
 */
export interface DeleteAppRequest {
  /**
   * The domain ID.
   *
   * @public
   */
  DomainId: string | undefined;

  /**
   * The user profile name. If this value is not set, then `SpaceName` must be set.
   *
   * @public
   */
  UserProfileName?: string | undefined;

  /**
   * The name of the space. If this value is not set, then `UserProfileName` must be set.
   *
   * @public
   */
  SpaceName?: string | undefined;

  /**
   * The type of app.
   *
   * @public
   */
  AppType: AppType | undefined;

  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;
}

/**
 * @public
 */
export interface DeleteAppImageConfigRequest {
  /**
   * The name of the AppImageConfig to delete.
   *
   * @public
   */
  AppImageConfigName: string | undefined;
}

/**
 * @public
 */
export interface DeleteArtifactRequest {
  /**
   * The Amazon Resource Name (ARN) of the artifact to delete.
   *
   * @public
   */
  ArtifactArn?: string | undefined;

  /**
   * The URI of the source.
   *
   * @public
   */
  Source?: ArtifactSource | undefined;
}

/**
 * @public
 */
export interface DeleteArtifactResponse {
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
export interface DeleteAssociationRequest {
  /**
   * The ARN of the source.
   *
   * @public
   */
  SourceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination.
   *
   * @public
   */
  DestinationArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAssociationResponse {
  /**
   * The ARN of the source.
   *
   * @public
   */
  SourceArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination.
   *
   * @public
   */
  DestinationArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteCandidateRequest {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard that the candidate belongs to.
   *
   * @public
   */
  LeaderboardArn: string | undefined;

  /**
   * The ID of the candidate to delete.
   *
   * @public
   */
  CandidateId: string | undefined;
}

/**
 * @public
 */
export interface DeleteCandidateResponse {}

/**
 * @public
 */
export interface DeleteClusterRequest {
  /**
   * The string name or the Amazon Resource Name (ARN) of the SageMaker HyperPod cluster to delete.
   *
   * @public
   */
  ClusterName: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterResponse {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster to delete.
   *
   * @public
   */
  ClusterArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterExtensionRequest {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker HyperPod cluster on which the extension is installed.
   *
   * @public
   */
  ClusterArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the extension to delete.
   *
   * @public
   */
  ExtensionArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterExtensionResponse {
  /**
   * The Amazon Resource Name (ARN) of the extension that is being deleted.
   *
   * @public
   */
  ExtensionArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterSchedulerConfigRequest {
  /**
   * ID of the cluster policy.
   *
   * @public
   */
  ClusterSchedulerConfigId: string | undefined;
}

/**
 * @public
 */
export interface DeleteCodeRepositoryInput {
  /**
   * The name of the Git repository to delete.
   *
   * @public
   */
  CodeRepositoryName: string | undefined;
}

/**
 * @public
 */
export interface DeleteCompilationJobRequest {
  /**
   * The name of the compilation job to delete.
   *
   * @public
   */
  CompilationJobName: string | undefined;
}

/**
 * @public
 */
export interface DeleteComputeQuotaRequest {
  /**
   * ID of the compute allocation definition.
   *
   * @public
   */
  ComputeQuotaId: string | undefined;
}

/**
 * @public
 */
export interface DeleteContextRequest {
  /**
   * The name of the context to delete.
   *
   * @public
   */
  ContextName: string | undefined;
}

/**
 * @public
 */
export interface DeleteContextResponse {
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
export interface DeleteDataQualityJobDefinitionRequest {
  /**
   * The name of the data quality monitoring job definition to delete.
   *
   * @public
   */
  JobDefinitionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteDeviceFleetRequest {
  /**
   * The name of the fleet to delete.
   *
   * @public
   */
  DeviceFleetName: string | undefined;
}

/**
 * The retention policy for data stored on an Amazon Elastic File System volume.
 *
 * @public
 */
export interface RetentionPolicy {
  /**
   * The default is `Retain`, which specifies to keep the data stored on the Amazon EFS volume.
   *
   * Specify `Delete` to delete the data stored on the Amazon EFS volume.
   *
   * @public
   */
  HomeEfsFileSystem?: RetentionType | undefined;
}

/**
 * @public
 */
export interface DeleteDomainRequest {
  /**
   * The domain ID.
   *
   * @public
   */
  DomainId: string | undefined;

  /**
   * The retention policy for this domain, which specifies whether resources will be retained after the Domain is deleted. By default, all
   * resources are retained (not automatically deleted).
   *
   * @public
   */
  RetentionPolicy?: RetentionPolicy | undefined;
}

/**
 * @public
 */
export interface DeleteEdgeDeploymentPlanRequest {
  /**
   * The name of the edge deployment plan to delete.
   *
   * @public
   */
  EdgeDeploymentPlanName: string | undefined;
}

/**
 * @public
 */
export interface DeleteEdgeDeploymentStageRequest {
  /**
   * The name of the edge deployment plan from which the stage will be deleted.
   *
   * @public
   */
  EdgeDeploymentPlanName: string | undefined;

  /**
   * The name of the stage.
   *
   * @public
   */
  StageName: string | undefined;
}

/**
 * @public
 */
export interface DeleteEndpointInput {
  /**
   * The name of the endpoint that you want to delete.
   *
   * @public
   */
  EndpointName: string | undefined;
}

/**
 * @public
 */
export interface DeleteEndpointConfigInput {
  /**
   * The name of the endpoint configuration that you want to delete.
   *
   * @public
   */
  EndpointConfigName: string | undefined;
}

/**
 * @public
 */
export interface DeleteEndpointPolicyRequest {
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
export interface DeleteEndpointPolicyResponse {}

/**
 * @public
 */
export interface DeleteExperimentRequest {
  /**
   * The name of the experiment to delete.
   *
   * @public
   */
  ExperimentName: string | undefined;
}

/**
 * @public
 */
export interface DeleteExperimentResponse {
  /**
   * The Amazon Resource Name (ARN) of the experiment that is being deleted.
   *
   * @public
   */
  ExperimentArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteFeatureGroupRequest {
  /**
   * The name of the `FeatureGroup` you want to delete. The name must be unique within an Amazon Web Services Region in an Amazon Web
   * Services account.
   *
   * @public
   */
  FeatureGroupName: string | undefined;
}

/**
 * @public
 */
export interface DeleteFlowDefinitionRequest {
  /**
   * The name of the flow definition you are deleting.
   *
   * @public
   */
  FlowDefinitionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteFlowDefinitionResponse {}

/**
 * @public
 */
export interface DeleteGlobalInferenceGatewayRequest {
  /**
   * The name, Amazon Resource Name (ARN), or ID of the global inference gateway to delete.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteGlobalInferenceGatewayResponse {
  /**
   * Set when a global inference gateway was deleted, and for an already-gone one when the Identifier was an
   * ARN or Id.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Set when a global inference gateway was deleted, and for an already-gone one when the Identifier was an
   * ARN or Id.
   * @public
   */
  Id?: string | undefined;

  /**
   * Set when a global inference gateway was deleted, and for an already-gone one when the Identifier was a
   * name.
   * @public
   */
  Name?: string | undefined;
}

/**
 * @public
 */
export interface DeleteHubRequest {
  /**
   * The name of the hub to delete.
   *
   * @public
   */
  HubName: string | undefined;
}

/**
 * @public
 */
export interface DeleteHubContentRequest {
  /**
   * The name of the hub that you want to delete content in.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The type of content that you want to delete from a hub.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The name of the content that you want to delete from a hub.
   *
   * @public
   */
  HubContentName: string | undefined;

  /**
   * The version of the content that you want to delete from a hub.
   *
   * @public
   */
  HubContentVersion: string | undefined;
}

/**
 * @public
 */
export interface DeleteHubContentReferenceRequest {
  /**
   * The name of the hub to delete the hub content reference from.
   *
   * @public
   */
  HubName: string | undefined;

  /**
   * The type of hub content reference to delete. The only supported type of hub content reference to delete is `ModelReference`.
   *
   * @public
   */
  HubContentType: HubContentType | undefined;

  /**
   * The name of the hub content to delete.
   *
   * @public
   */
  HubContentName: string | undefined;
}

/**
 * @public
 */
export interface DeleteHumanTaskUiRequest {
  /**
   * The name of the human task user interface (work task template) you want to delete.
   *
   * @public
   */
  HumanTaskUiName: string | undefined;
}

/**
 * @public
 */
export interface DeleteHumanTaskUiResponse {}

/**
 * @public
 */
export interface DeleteHyperParameterTuningJobRequest {
  /**
   * The name of the hyperparameter tuning job that you want to delete.
   *
   * @public
   */
  HyperParameterTuningJobName: string | undefined;
}

/**
 * @public
 */
export interface DeleteImageRequest {
  /**
   * The name of the image to delete.
   *
   * @public
   */
  ImageName: string | undefined;
}

/**
 * @public
 */
export interface DeleteImageResponse {}

/**
 * @public
 */
export interface DeleteImageVersionRequest {
  /**
   * The name of the image to delete.
   *
   * @public
   */
  ImageName: string | undefined;

  /**
   * The version to delete.
   *
   * @public
   */
  Version?: number | undefined;

  /**
   * The alias of the image to delete.
   *
   * @public
   */
  Alias?: string | undefined;
}

/**
 * @public
 */
export interface DeleteImageVersionResponse {}

/**
 * @public
 */
export interface DeleteInferenceComponentInput {
  /**
   * The name of the inference component to delete.
   *
   * @public
   */
  InferenceComponentName: string | undefined;
}

/**
 * @public
 */
export interface DeleteInferenceExperimentRequest {
  /**
   * The name of the inference experiment you want to delete.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface DeleteInferenceExperimentResponse {
  /**
   * The ARN of the deleted inference experiment.
   *
   * @public
   */
  InferenceExperimentArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteInferenceRouterInput {
  /**
   * The name of the inference router to delete.
   *
   * @public
   */
  InferenceRouterName: string | undefined;
}

/**
 * @public
 */
export interface DeleteJobRequest {
  /**
   * The name of the job to delete.
   *
   * @public
   */
  JobName: string | undefined;

  /**
   * The category of the job to delete.
   *
   * @public
   */
  JobCategory: JobCategory | undefined;
}

/**
 * @public
 */
export interface DeleteJobResponse {}

/**
 * @public
 */
export interface DeleteLeaderboardRequest {
  /**
   * The Amazon Resource Name (ARN) of the leaderboard to delete.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteLeaderboardResponse {}

/**
 * @public
 */
export interface DeleteMlflowAppRequest {
  /**
   * The ARN of the MLflow App to delete.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteMlflowAppResponse {
  /**
   * The ARN of the deleted MLflow App.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteMlflowTrackingServerRequest {
  /**
   * The name of the the tracking server to delete.
   *
   * @public
   */
  TrackingServerName: string | undefined;
}

/**
 * @public
 */
export interface DeleteMlflowTrackingServerResponse {
  /**
   * A `TrackingServerArn` object, the ARN of the tracking server that is deleted if successfully found.
   *
   * @public
   */
  TrackingServerArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelInput {
  /**
   * The name of the model to delete.
   *
   * @public
   */
  ModelName: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelBiasJobDefinitionRequest {
  /**
   * The name of the model bias job definition to delete.
   *
   * @public
   */
  JobDefinitionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelCardRequest {
  /**
   * The name of the model card to delete.
   *
   * @public
   */
  ModelCardName: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelExplainabilityJobDefinitionRequest {
  /**
   * The name of the model explainability job definition to delete.
   *
   * @public
   */
  JobDefinitionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelMonitorConfigRequest {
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
export interface DeleteModelMonitorConfigResponse {}

/**
 * @public
 */
export interface DeleteModelPackageInput {
  /**
   * The name or Amazon Resource Name (ARN) of the model package to delete.
   *
   * When you specify a name, the name must have 1 to 63 characters. Valid characters are a-z, A-Z, 0-9, and - (hyphen).
   *
   * @public
   */
  ModelPackageName: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelPackageGroupInput {
  /**
   * The name of the model group to delete.
   *
   * @public
   */
  ModelPackageGroupName: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelPackageGroupPolicyInput {
  /**
   * The name of the model group for which to delete the policy.
   *
   * @public
   */
  ModelPackageGroupName: string | undefined;
}

/**
 * @public
 */
export interface DeleteModelQualityJobDefinitionRequest {
  /**
   * The name of the model quality monitoring job definition to delete.
   *
   * @public
   */
  JobDefinitionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteMonitoringScheduleRequest {
  /**
   * The name of the monitoring schedule to delete.
   *
   * @public
   */
  MonitoringScheduleName: string | undefined;
}

/**
 * @public
 */
export interface DeleteNotebookInstanceInput {
  /**
   * The name of the SageMaker AI notebook instance to delete.
   *
   * @public
   */
  NotebookInstanceName: string | undefined;
}

/**
 * @public
 */
export interface DeleteNotebookInstanceLifecycleConfigInput {
  /**
   * The name of the lifecycle configuration to delete.
   *
   * @public
   */
  NotebookInstanceLifecycleConfigName: string | undefined;
}

/**
 * @public
 */
export interface DeleteOptimizationJobRequest {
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
export interface DeletePartnerAppRequest {
  /**
   * The ARN of the SageMaker Partner AI App to delete.
   *
   * @public
   */
  Arn: string | undefined;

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
export interface DeletePartnerAppResponse {
  /**
   * The ARN of the SageMaker Partner AI App that was deleted.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface DeletePipelineRequest {
  /**
   * The name of the pipeline to delete.
   *
   * @public
   */
  PipelineName: string | undefined;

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
export interface DeletePipelineResponse {
  /**
   * The Amazon Resource Name (ARN) of the pipeline to delete.
   *
   * @public
   */
  PipelineArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteProcessingJobRequest {
  /**
   * The name of the processing job to delete.
   *
   * @public
   */
  ProcessingJobName: string | undefined;
}

/**
 * @public
 */
export interface DeleteProjectInput {
  /**
   * The name of the project to delete.
   *
   * @public
   */
  ProjectName: string | undefined;
}

/**
 * @public
 */
export interface DeleteSpaceRequest {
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
}

/**
 * @public
 */
export interface DeleteStudioLifecycleConfigRequest {
  /**
   * The name of the Amazon SageMaker AI Studio Lifecycle Configuration to delete.
   *
   * @public
   */
  StudioLifecycleConfigName: string | undefined;
}

/**
 * @public
 */
export interface DeleteTagsInput {
  /**
   * The Amazon Resource Name (ARN) of the resource whose tags you want to delete.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * An array or one or more tag keys to delete.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteTagsOutput {}
