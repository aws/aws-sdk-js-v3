// smithy-typescript generated code
import type { StreamingBlobTypes } from "@smithy/types";

import type {
  AcceleratorMemoryGB,
  ApplicationLogLevel,
  Architecture,
  CapacityProviderPredefinedMetricType,
  CapacityProviderScalingMode,
  CapacityProviderState,
  CodeSigningPolicy,
  DirectS3Read,
  EndPointType,
  EventSourceMappingMetric,
  EventSourceMappingSystemLogLevel,
  EventSourcePosition,
  EventType,
  ExecutionStatus,
  FullDocument,
  FunctionResponseType,
  FunctionUrlAuthType,
  FunctionVersion,
  FunctionVersionLatestPublished,
  InvocationType,
  InvokeMode,
  KafkaEventSourceMappingConsumptionMode,
  KafkaSchemaRegistryAuthType,
  KafkaSchemaValidationAttribute,
  LastUpdateStatus,
  LastUpdateStatusReasonCode,
  LayerLastUpdateStatusReasonCode,
  LayerState,
  LayerStateFilter,
  LayerStateReasonCode,
  LogFormat,
  LogType,
  OperationAction,
  OperationStatus,
  OperationType,
  PackageType,
  PropagateTagsMode,
  ProvisionedConcurrencyStatusEnum,
  RecursiveLoop,
  ResponseStreamingInvocationType,
  Runtime,
  S3ObjectStorageMode,
  SchemaRegistryEventRecordFormat,
  SnapStartApplyOn,
  SnapStartOptimizationStatus,
  SourceAccessType,
  State,
  StateReasonCode,
  SystemLogLevel,
  TenantIsolationMode,
  TracingMode,
  UpdateRuntimeOn,
} from "./enums";

/**
 * <p>The accelerator resource settings for a Lambda execution environment, including the amount of accelerator memory to allocate.</p>
 * @public
 */
export interface AcceleratorConfig {
  /**
   * <p>The minimum amount of memory (in GB) of each accelerator device exposed to the execution environment. Lambda might allocate more, depending on the accelerator instance types available.</p>
   * @public
   */
  AcceleratorMemorySize: AcceleratorMemoryGB | undefined;
}

/**
 * <p>Limits that are related to concurrency and storage. All file and storage sizes are in bytes.</p>
 * @public
 */
export interface AccountLimit {
  /**
   * <p>The amount of storage space that you can use for all deployment packages and layer archives.</p>
   * @public
   */
  TotalCodeSize?: number | undefined;

  /**
   * <p>The maximum size of a function's deployment package and layers when they're extracted.</p>
   * @public
   */
  CodeSizeUnzipped?: number | undefined;

  /**
   * <p>The maximum size of a deployment package when it's uploaded directly to Lambda. Use Amazon S3 for larger files.</p>
   * @public
   */
  CodeSizeZipped?: number | undefined;

  /**
   * <p>The maximum number of simultaneous function executions.</p>
   * @public
   */
  ConcurrentExecutions?: number | undefined;

  /**
   * <p>The maximum number of simultaneous function executions, minus the capacity that's reserved for individual functions with <a>PutFunctionConcurrency</a>.</p>
   * @public
   */
  UnreservedConcurrentExecutions?: number | undefined;
}

/**
 * <p>The number of functions and amount of storage in use.</p>
 * @public
 */
export interface AccountUsage {
  /**
   * <p>The amount of storage space, in bytes, that's being used by deployment packages and layer archives.</p>
   * @public
   */
  TotalCodeSize?: number | undefined;

  /**
   * <p>The number of Lambda functions.</p>
   * @public
   */
  FunctionCount?: number | undefined;
}

/**
 * @public
 */
export interface AddLayerVersionPermissionRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  VersionNumber: number | undefined;

  /**
   * <p>An identifier that distinguishes the policy from others on the same layer version.</p>
   * @public
   */
  StatementId: string | undefined;

  /**
   * <p>The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.</p>
   * @public
   */
  Action: string | undefined;

  /**
   * <p>An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. </p>
   * @public
   */
  Principal: string | undefined;

  /**
   * <p>With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.</p>
   * @public
   */
  OrganizationId?: string | undefined;

  /**
   * <p>Only update the policy if the revision ID matches the ID specified. Use this option to avoid modifying a policy that has changed since you last read it.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface AddLayerVersionPermissionResponse {
  /**
   * <p>The permission statement.</p>
   * @public
   */
  Statement?: string | undefined;

  /**
   * <p>A unique identifier for the current revision of the policy.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface AddPermissionRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>A statement identifier that differentiates the statement from others in the same policy.</p>
   * @public
   */
  StatementId: string | undefined;

  /**
   * <p>The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.</p>
   * @public
   */
  Action: string | undefined;

  /**
   * <p>The Amazon Web Services service, Amazon Web Services account, IAM user, or IAM role that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.</p>
   * @public
   */
  Principal: string | undefined;

  /**
   * <p>For Amazon Web Services services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>
   * @public
   */
  SourceArn?: string | undefined;

  /**
   * <p>The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Control access to Lambda function URLs</a>.</p>
   * @public
   */
  FunctionUrlAuthType?: FunctionUrlAuthType | undefined;

  /**
   * <p>Indicates whether the permission applies when the function is invoked through a function URL. </p>
   * @public
   */
  InvokedViaFunctionUrl?: boolean | undefined;

  /**
   * <p>For Amazon Web Services service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.</p>
   * @public
   */
  SourceAccount?: string | undefined;

  /**
   * <p>For Alexa Smart Home functions, a token that the invoker must supply.</p>
   * @public
   */
  EventSourceToken?: string | undefined;

  /**
   * <p>Specify a version or alias to add permissions to a published version of the function.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.</p>
   * @public
   */
  RevisionId?: string | undefined;

  /**
   * <p>The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.</p>
   * @public
   */
  PrincipalOrgID?: string | undefined;
}

/**
 * @public
 */
export interface AddPermissionResponse {
  /**
   * <p>The permission statement that's added to the function policy.</p>
   * @public
   */
  Statement?: string | undefined;
}

/**
 * <p>The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.</p>
 * @public
 */
export interface AliasRoutingConfiguration {
  /**
   * <p>The second version, and the percentage of traffic that's routed to it.</p>
   * @public
   */
  AdditionalVersionWeights?: Record<string, number> | undefined;
}

/**
 * <p>Provides configuration information about a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.</p>
 * @public
 */
export interface AliasConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the alias.</p>
   * @public
   */
  AliasArn?: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The function version that the alias invokes.</p>
   * @public
   */
  FunctionVersion?: string | undefined;

  /**
   * <p>A description of the alias.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">routing configuration</a> of the alias.</p>
   * @public
   */
  RoutingConfig?: AliasRoutingConfiguration | undefined;

  /**
   * <p>A unique identifier that changes when you update the alias.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * <p>List of signing profiles that can sign a code package. </p>
 * @public
 */
export interface AllowedPublishers {
  /**
   * <p>The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. </p>
   * @public
   */
  SigningProfileVersionArns: string[] | undefined;
}

/**
 * <p>Specific access configuration settings that tell Lambda how to authenticate with your schema registry.</p> <p>If you're working with an Glue schema registry, don't provide authentication details in this object. Instead, ensure that your execution role has the required permissions for Lambda to access your cluster.</p> <p>If you're working with a Confluent schema registry, choose the authentication method in the <code>Type</code> field, and provide the Secrets Manager secret ARN in the <code>URI</code> field.</p>
 * @public
 */
export interface KafkaSchemaRegistryAccessConfig {
  /**
   * <p> The type of authentication Lambda uses to access your schema registry. </p> <ul> <li> <p> <code>BASIC_AUTH</code> – The Secrets Manager ARN of your secret key used for basic authentication with your Confluent schema registry.</p> </li> <li> <p> <code>CLIENT_CERTIFICATE_TLS_AUTH</code> – The Secrets Manager ARN of your secret key containing the certificate chain (X.509 PEM), private key (PKCS#8 PEM), and private key password (optional) used for mutual TLS authentication with your Confluent schema registry.</p> </li> <li> <p> <code>SERVER_ROOT_CA_CERTIFICATE</code> – The Secrets Manager ARN of your secret key containing the root CA certificate (X.509 PEM) used for TLS encryption with your Confluent schema registry.</p> </li> <li> <p> <code>OAUTHBEARER_AUTH</code> – The Secrets Manager ARN of your secret key containing the OAuth 2.0 credentials that Lambda uses to acquire an access token for your Confluent schema registry. For the contents of the secret, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/kafka-cluster-auth.html#smaa-auth-oauth-secret">Configuring the OAuth secret</a>.</p> </li> </ul>
   * @public
   */
  Type?: KafkaSchemaRegistryAuthType | undefined;

  /**
   * <p> The URI of the secret (Secrets Manager secret ARN) to authenticate with your schema registry. </p>
   * @public
   */
  URI?: string | undefined;
}

/**
 * <p>Specific schema validation configuration settings that tell Lambda the message attributes you want to validate and filter using your schema registry.</p>
 * @public
 */
export interface KafkaSchemaValidationConfig {
  /**
   * <p> The attributes you want your schema registry to validate and filter for. If you selected <code>JSON</code> as the <code>EventRecordFormat</code>, Lambda also deserializes the selected message attributes. </p>
   * @public
   */
  Attribute?: KafkaSchemaValidationAttribute | undefined;
}

/**
 * <p>Specific configuration settings for a Kafka schema registry.</p>
 * @public
 */
export interface KafkaSchemaRegistryConfig {
  /**
   * <p>The URI for your schema registry. The correct URI format depends on the type of schema registry you're using.</p> <ul> <li> <p>For Glue schema registries, use the ARN of the registry.</p> </li> <li> <p>For Confluent schema registries, use the URL of the registry.</p> </li> </ul>
   * @public
   */
  SchemaRegistryURI?: string | undefined;

  /**
   * <p>The record format that Lambda delivers to your function after schema validation.</p> <ul> <li> <p>Choose <code>JSON</code> to have Lambda deliver the record to your function as a standard JSON object.</p> </li> <li> <p>Choose <code>SOURCE</code> to have Lambda deliver the record to your function in its original source format. Lambda removes all schema metadata, such as the schema ID, before sending the record to your function.</p> </li> </ul>
   * @public
   */
  EventRecordFormat?: SchemaRegistryEventRecordFormat | undefined;

  /**
   * <p>An array of access configuration objects that tell Lambda how to authenticate with your schema registry.</p>
   * @public
   */
  AccessConfigs?: KafkaSchemaRegistryAccessConfig[] | undefined;

  /**
   * <p>An array of schema validation configuration objects, which tell Lambda the message attributes you want to validate and filter using your schema registry.</p>
   * @public
   */
  SchemaValidationConfigs?: KafkaSchemaValidationConfig[] | undefined;
}

/**
 * <p>Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.</p>
 * @public
 */
export interface AmazonManagedKafkaEventSourceConfig {
  /**
   * <p>The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.</p>
   * @public
   */
  ConsumerGroupId?: string | undefined;

  /**
   * <p>Specific configuration settings for a Kafka schema registry.</p>
   * @public
   */
  SchemaRegistryConfig?: KafkaSchemaRegistryConfig | undefined;
}

/**
 * <p>A scaling policy for the capacity provider that automatically adjusts capacity to maintain a target value for a specific metric.</p>
 * @public
 */
export interface TargetTrackingScalingPolicy {
  /**
   * <p>The predefined metric type to track for scaling decisions.</p>
   * @public
   */
  PredefinedMetricType: CapacityProviderPredefinedMetricType | undefined;

  /**
   * <p>The target value for the metric that the scaling policy attempts to maintain through scaling actions.</p>
   * @public
   */
  TargetValue: number | undefined;
}

/**
 * <p>Configuration that defines how the capacity provider scales compute instances based on demand and policies.</p>
 * @public
 */
export interface CapacityProviderScalingConfig {
  /**
   * <p>The maximum number of vCPUs that the capacity provider can provision across all compute instances.</p>
   * @public
   */
  MaxVCpuCount?: number | undefined;

  /**
   * <p>The scaling mode that determines how the capacity provider responds to changes in demand.</p>
   * @public
   */
  ScalingMode?: CapacityProviderScalingMode | undefined;

  /**
   * <p>A list of scaling policies that define how the capacity provider scales compute instances based on metrics and thresholds.</p>
   * @public
   */
  ScalingPolicies?: TargetTrackingScalingPolicy[] | undefined;
}

/**
 * <p>Specifications that define the characteristics and constraints for compute instances used by the capacity provider.</p>
 * @public
 */
export interface InstanceRequirements {
  /**
   * <p>A list of supported CPU architectures for compute instances. Valid values include <code>x86_64</code> and <code>arm64</code>.</p>
   * @public
   */
  Architectures?: Architecture[] | undefined;

  /**
   * <p>A list of EC2 instance types that the capacity provider is allowed to use. If not specified, all compatible instance types are allowed.</p>
   * @public
   */
  AllowedInstanceTypes?: string[] | undefined;

  /**
   * <p>A list of EC2 instance types that the capacity provider should not use, even if they meet other requirements.</p>
   * @public
   */
  ExcludedInstanceTypes?: string[] | undefined;
}

/**
 * <p>Configuration that specifies the permissions required for the capacity provider to manage compute resources.</p>
 * @public
 */
export interface CapacityProviderPermissionsConfig {
  /**
   * <p>The ARN of the IAM role that the capacity provider uses to manage compute instances and other Amazon Web Services resources.</p>
   * @public
   */
  CapacityProviderOperatorRoleArn: string | undefined;
}

/**
 * <p>Configuration for tag propagation to managed resources launched by the capacity provider.</p>
 * @public
 */
export interface PropagateTags {
  /**
   * <p>The tag propagation mode. Set to <code>Explicit</code> to propagate the tags specified in <code>ExplicitTags</code> to managed resources. Set to <code>None</code> to disable tag propagation.</p>
   * @public
   */
  Mode?: PropagateTagsMode | undefined;

  /**
   * <p>A list of tags to apply to managed resources when <code>Mode</code> is set to <code>Explicit</code>. You can specify up to 40 tags.</p>
   * @public
   */
  ExplicitTags?: Record<string, string> | undefined;
}

/**
 * <p>The capacity provider's Amazon CloudWatch Logs configuration settings.</p>
 * @public
 */
export interface CapacityProviderLoggingConfig {
  /**
   * <p>Set this property to filter the system logs for your capacity provider that Lambda sends to CloudWatch. Lambda only sends system logs at the selected level of detail and lower, where <code>DEBUG</code> is the highest level and <code>WARN</code> is the lowest.</p>
   * @public
   */
  SystemLogLevel?: SystemLogLevel | undefined;

  /**
   * <p>The name of the Amazon CloudWatch log group the capacity provider sends logs to. By default, Lambda capacity providers send logs to a default log group named <code>/aws/lambda/capacity-provider/&lt;capacity provider name&gt;</code>. To use a different log group, enter an existing log group or enter a new log group name.</p>
   * @public
   */
  LogGroup?: string | undefined;
}

/**
 * <p>Configuration that specifies the telemetry collection for the capacity provider.</p>
 * @public
 */
export interface CapacityProviderTelemetryConfig {
  /**
   * <p>The capacity provider's Amazon CloudWatch Logs configuration settings.</p>
   * @public
   */
  LoggingConfig?: CapacityProviderLoggingConfig | undefined;
}

/**
 * <p>VPC configuration that specifies the network settings for compute instances managed by the capacity provider.</p>
 * @public
 */
export interface CapacityProviderVpcConfig {
  /**
   * <p>A list of subnet IDs where the capacity provider launches compute instances.</p>
   * @public
   */
  SubnetIds: string[] | undefined;

  /**
   * <p>A list of security group IDs that control network access for compute instances managed by the capacity provider.</p>
   * @public
   */
  SecurityGroupIds: string[] | undefined;
}

/**
 * @public
 */
export interface CreateCapacityProviderRequest {
  /**
   * <p>The name of the capacity provider. </p>
   * @public
   */
  CapacityProviderName: string | undefined;

  /**
   * <p>The VPC configuration for the capacity provider, including subnet IDs and security group IDs where compute instances will be launched.</p>
   * @public
   */
  VpcConfig: CapacityProviderVpcConfig | undefined;

  /**
   * <p>The permissions configuration that specifies the IAM role ARN used by the capacity provider to manage compute resources.</p>
   * @public
   */
  PermissionsConfig: CapacityProviderPermissionsConfig | undefined;

  /**
   * <p>The instance requirements that specify the compute instance characteristics, including architectures and allowed or excluded instance types.</p>
   * @public
   */
  InstanceRequirements?: InstanceRequirements | undefined;

  /**
   * <p>The scaling configuration that defines how the capacity provider scales compute instances, including maximum vCPU count and scaling policies.</p>
   * @public
   */
  CapacityProviderScalingConfig?: CapacityProviderScalingConfig | undefined;

  /**
   * <p>The ARN of the KMS key used to encrypt data associated with the capacity provider.</p>
   * @public
   */
  KmsKeyArn?: string | undefined;

  /**
   * <p>A list of tags to associate with the capacity provider.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The tag propagation configuration for the capacity provider. Specifies tags to apply to managed resources at launch.</p>
   * @public
   */
  PropagateTags?: PropagateTags | undefined;

  /**
   * <p>The telemetry configuration for the capacity provider. Specifies logging settings for managed resources.</p>
   * @public
   */
  TelemetryConfig?: CapacityProviderTelemetryConfig | undefined;
}

/**
 * <p>A capacity provider manages compute resources for Lambda functions.</p>
 * @public
 */
export interface CapacityProvider {
  /**
   * <p>The Amazon Resource Name (ARN) of the capacity provider.</p>
   * @public
   */
  CapacityProviderArn: string | undefined;

  /**
   * <p>The current state of the capacity provider.</p>
   * @public
   */
  State: CapacityProviderState | undefined;

  /**
   * <p>The VPC configuration for the capacity provider.</p>
   * @public
   */
  VpcConfig: CapacityProviderVpcConfig | undefined;

  /**
   * <p>The permissions configuration for the capacity provider.</p>
   * @public
   */
  PermissionsConfig: CapacityProviderPermissionsConfig | undefined;

  /**
   * <p>The instance requirements for compute resources managed by the capacity provider.</p>
   * @public
   */
  InstanceRequirements?: InstanceRequirements | undefined;

  /**
   * <p>The scaling configuration for the capacity provider.</p>
   * @public
   */
  CapacityProviderScalingConfig?: CapacityProviderScalingConfig | undefined;

  /**
   * <p>The ARN of the KMS key used to encrypt the capacity provider's resources.</p>
   * @public
   */
  KmsKeyArn?: string | undefined;

  /**
   * <p>The date and time when the capacity provider was last modified.</p>
   * @public
   */
  LastModified?: string | undefined;

  /**
   * <p>Configuration for tag propagation to managed resources launched by the capacity provider.</p>
   * @public
   */
  PropagateTags?: PropagateTags | undefined;

  /**
   * <p>The telemetry configuration for the capacity provider, including logging settings.</p>
   * @public
   */
  TelemetryConfig?: CapacityProviderTelemetryConfig | undefined;
}

/**
 * @public
 */
export interface CreateCapacityProviderResponse {
  /**
   * <p>Information about the capacity provider that was created.</p>
   * @public
   */
  CapacityProvider: CapacityProvider | undefined;
}

/**
 * @public
 */
export interface DeleteCapacityProviderRequest {
  /**
   * <p>The name of the capacity provider to delete.</p>
   * @public
   */
  CapacityProviderName: string | undefined;
}

/**
 * @public
 */
export interface DeleteCapacityProviderResponse {
  /**
   * <p>Information about the deleted capacity provider.</p>
   * @public
   */
  CapacityProvider: CapacityProvider | undefined;
}

/**
 * @public
 */
export interface GetCapacityProviderRequest {
  /**
   * <p>The name of the capacity provider to retrieve.</p>
   * @public
   */
  CapacityProviderName: string | undefined;
}

/**
 * @public
 */
export interface GetCapacityProviderResponse {
  /**
   * <p>Information about the capacity provider, including its configuration and current state.</p>
   * @public
   */
  CapacityProvider: CapacityProvider | undefined;
}

/**
 * @public
 */
export interface ListCapacityProvidersRequest {
  /**
   * <p>Filter capacity providers by their current state.</p>
   * @public
   */
  State?: CapacityProviderState | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of capacity providers to return.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListCapacityProvidersResponse {
  /**
   * <p>A list of capacity providers in your account.</p>
   * @public
   */
  CapacityProviders: CapacityProvider[] | undefined;

  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface ListFunctionVersionsByCapacityProviderRequest {
  /**
   * <p>The name of the capacity provider to list function versions for.</p>
   * @public
   */
  CapacityProviderName: string | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of function versions to return in the response.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Information about a function version that uses a specific capacity provider, including its ARN and current state.</p>
 * @public
 */
export interface FunctionVersionsByCapacityProviderListItem {
  /**
   * <p>The Amazon Resource Name (ARN) of the function version.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>The current state of the function version.</p>
   * @public
   */
  State: State | undefined;
}

/**
 * @public
 */
export interface ListFunctionVersionsByCapacityProviderResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the capacity provider.</p>
   * @public
   */
  CapacityProviderArn: string | undefined;

  /**
   * <p>A list of function versions that use the specified capacity provider.</p>
   * @public
   */
  FunctionVersions: FunctionVersionsByCapacityProviderListItem[] | undefined;

  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCapacityProviderRequest {
  /**
   * <p>The name of the capacity provider to update.</p>
   * @public
   */
  CapacityProviderName: string | undefined;

  /**
   * <p>The updated scaling configuration for the capacity provider.</p>
   * @public
   */
  CapacityProviderScalingConfig?: CapacityProviderScalingConfig | undefined;

  /**
   * <p>Configuration for tag propagation to managed resources launched by the capacity provider.</p>
   * @public
   */
  PropagateTags?: PropagateTags | undefined;

  /**
   * <p>The updated telemetry configuration for the capacity provider.</p>
   * @public
   */
  TelemetryConfig?: CapacityProviderTelemetryConfig | undefined;
}

/**
 * @public
 */
export interface UpdateCapacityProviderResponse {
  /**
   * <p>Information about the updated capacity provider.</p>
   * @public
   */
  CapacityProvider: CapacityProvider | undefined;
}

/**
 * <p>Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.</p>
 * @public
 */
export interface CodeSigningPolicies {
  /**
   * <p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and issues a new Amazon CloudWatch metric (<code>SignatureValidationErrors</code>) and also stores the warning in the CloudTrail log.</p> <p>Default value: <code>Warn</code> </p>
   * @public
   */
  UntrustedArtifactOnDeployment?: CodeSigningPolicy | undefined;
}

/**
 * @public
 */
export interface CreateCodeSigningConfigRequest {
  /**
   * <p>Descriptive name for this code signing configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Signing profiles for this code signing configuration.</p>
   * @public
   */
  AllowedPublishers: AllowedPublishers | undefined;

  /**
   * <p>The code signing policies define the actions to take if the validation checks fail. </p>
   * @public
   */
  CodeSigningPolicies?: CodeSigningPolicies | undefined;

  /**
   * <p>A list of tags to add to the code signing configuration.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">Code signing configuration</a>. </p>
 * @public
 */
export interface CodeSigningConfig {
  /**
   * <p>Unique identifer for the Code signing configuration.</p>
   * @public
   */
  CodeSigningConfigId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Code signing configuration.</p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;

  /**
   * <p>Code signing configuration description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>List of allowed publishers.</p>
   * @public
   */
  AllowedPublishers: AllowedPublishers | undefined;

  /**
   * <p>The code signing policy controls the validation failure action for signature mismatch or expiry.</p>
   * @public
   */
  CodeSigningPolicies: CodeSigningPolicies | undefined;

  /**
   * <p>The date and time that the Code signing configuration was last modified, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). </p>
   * @public
   */
  LastModified: string | undefined;
}

/**
 * @public
 */
export interface CreateCodeSigningConfigResponse {
  /**
   * <p>The code signing configuration.</p>
   * @public
   */
  CodeSigningConfig: CodeSigningConfig | undefined;
}

/**
 * @public
 */
export interface DeleteCodeSigningConfigRequest {
  /**
   * <p>The The Amazon Resource Name (ARN) of the code signing configuration.</p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteCodeSigningConfigResponse {}

/**
 * @public
 */
export interface GetCodeSigningConfigRequest {
  /**
   * <p>The The Amazon Resource Name (ARN) of the code signing configuration. </p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;
}

/**
 * @public
 */
export interface GetCodeSigningConfigResponse {
  /**
   * <p>The code signing configuration</p>
   * @public
   */
  CodeSigningConfig: CodeSigningConfig | undefined;
}

/**
 * @public
 */
export interface ListCodeSigningConfigsRequest {
  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Maximum number of items to return.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListCodeSigningConfigsResponse {
  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>The code signing configurations</p>
   * @public
   */
  CodeSigningConfigs?: CodeSigningConfig[] | undefined;
}

/**
 * @public
 */
export interface ListFunctionsByCodeSigningConfigRequest {
  /**
   * <p>The The Amazon Resource Name (ARN) of the code signing configuration.</p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Maximum number of items to return.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListFunctionsByCodeSigningConfigResponse {
  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>The function ARNs. </p>
   * @public
   */
  FunctionArns?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateCodeSigningConfigRequest {
  /**
   * <p>The The Amazon Resource Name (ARN) of the code signing configuration.</p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;

  /**
   * <p>Descriptive name for this code signing configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Signing profiles for this code signing configuration.</p>
   * @public
   */
  AllowedPublishers?: AllowedPublishers | undefined;

  /**
   * <p>The code signing policy.</p>
   * @public
   */
  CodeSigningPolicies?: CodeSigningPolicies | undefined;
}

/**
 * @public
 */
export interface UpdateCodeSigningConfigResponse {
  /**
   * <p>The code signing configuration</p>
   * @public
   */
  CodeSigningConfig: CodeSigningConfig | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionRequest {
  /**
   * <p>The name or ARN of the Lambda function or version.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code> (name-only), <code>my-function:1</code> (with version).</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version to delete. You can't delete a version that an alias references.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionResponse {
  /**
   * <p>The HTTP status code returned by the operation.</p>
   * @public
   */
  StatusCode?: number | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionEventInvokeConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>A version number or alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda resource you want to delete the policy from. You can use a qualified or an unqualified ARN. The value must be a complete ARN, and the operation does not accept wildcard characters.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The revision ID that the existing policy must match for the deletion to proceed. If the revision ID doesn't match, the operation fails with a <code>PreconditionFailedException</code> error. To retrieve the current revision ID, use the <a>GetResourcePolicy</a> operation.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * <p>Configuration options for callback operations in durable executions, including timeout settings and retry behavior.</p>
 * @public
 */
export interface CallbackOptions {
  /**
   * <p>The timeout for the callback operation in seconds. If not specified or set to 0, the callback has no timeout.</p>
   * @public
   */
  TimeoutSeconds?: number | undefined;

  /**
   * <p>The heartbeat timeout for the callback operation, in seconds. If not specified or set to 0, heartbeat timeout is disabled.</p>
   * @public
   */
  HeartbeatTimeoutSeconds?: number | undefined;
}

/**
 * <p>Configuration options for chained function invocations in durable executions, including retry settings and timeout configuration.</p>
 * @public
 */
export interface ChainedInvokeOptions {
  /**
   * <p>The name or ARN of the Lambda function to invoke.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The tenant identifier for the chained invocation.</p>
   * @public
   */
  TenantId?: string | undefined;

  /**
   * <p>The X-Ray trace header to use when starting the chained invocation. This parameter is optional. If you omit this value, the child invocation inherits the parent durable execution's trace header.</p> <p>Specify this value on the <code>START</code> update for the chained invocation operation. For more information about the header format, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-tracingheader">Tracing header</a> in the <i>X-Ray Developer Guide</i>.</p>
   * @public
   */
  XAmznTraceId?: string | undefined;
}

/**
 * <p>Configuration options for a durable execution context.</p>
 * @public
 */
export interface ContextOptions {
  /**
   * <p>Whether the state data of children of the completed context should be included in the invoke payload and <code>GetDurableExecutionState</code> response.</p>
   * @public
   */
  ReplayChildren?: boolean | undefined;
}

/**
 * <p>An object that contains error information.</p>
 * @public
 */
export interface ErrorObject {
  /**
   * <p>A human-readable error message.</p>
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * <p>The error type.</p>
   * @public
   */
  ErrorType?: string | undefined;

  /**
   * <p>Machine-readable error data.</p>
   * @public
   */
  ErrorData?: string | undefined;

  /**
   * <p>Stack trace information for the error.</p>
   * @public
   */
  StackTrace?: string[] | undefined;
}

/**
 * <p>Configuration options for a step operation.</p>
 * @public
 */
export interface StepOptions {
  /**
   * <p>The delay in seconds before the next retry attempt.</p>
   * @public
   */
  NextAttemptDelaySeconds?: number | undefined;
}

/**
 * <p>Specifies how long the durable execution waits.</p>
 * @public
 */
export interface WaitOptions {
  /**
   * <p>The duration to wait, in seconds.</p>
   * @public
   */
  WaitSeconds?: number | undefined;
}

/**
 * <p>An update to be applied to an operation during checkpointing.</p>
 * @public
 */
export interface OperationUpdate {
  /**
   * <p>The unique identifier for this operation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the parent operation, if this operation is running within a child context.</p>
   * @public
   */
  ParentId?: string | undefined;

  /**
   * <p>The customer-provided name for this operation.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The type of operation to update.</p>
   * @public
   */
  Type: OperationType | undefined;

  /**
   * <p>The subtype of the operation, providing additional categorization.</p>
   * @public
   */
  SubType?: string | undefined;

  /**
   * <p>The action to take on the operation.</p>
   * @public
   */
  Action: OperationAction | undefined;

  /**
   * <p>The payload for successful operations. The maximum payload size is 6 MB for synchronous <code>EXECUTION</code> operations (RequestResponse invocationType), and 1 MB for asynchronous <code>EXECUTION</code> (Event invocationType), <code>CHAINED_INVOKE</code>, <code>CONTEXT</code>, <code>STEP</code>, <code>WAIT</code>, and <code>CALLBACK</code> operations.</p>
   * @public
   */
  Payload?: string | undefined;

  /**
   * <p>The error information for failed operations. The combined size of all error fields is limited to 1 MB.</p>
   * @public
   */
  Error?: ErrorObject | undefined;

  /**
   * <p>Options for context operations.</p>
   * @public
   */
  ContextOptions?: ContextOptions | undefined;

  /**
   * <p>Options for step operations.</p>
   * @public
   */
  StepOptions?: StepOptions | undefined;

  /**
   * <p>Options for wait operations.</p>
   * @public
   */
  WaitOptions?: WaitOptions | undefined;

  /**
   * <p>Configuration options for callback operations in durable executions, including timeout settings and retry behavior.</p>
   * @public
   */
  CallbackOptions?: CallbackOptions | undefined;

  /**
   * <p>Configuration options for chained function invocations in durable executions, including retry settings and timeout configuration.</p>
   * @public
   */
  ChainedInvokeOptions?: ChainedInvokeOptions | undefined;
}

/**
 * @public
 */
export interface CheckpointDurableExecutionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>A unique token that identifies the current checkpoint state. This token is provided by the Lambda runtime and must be used to ensure checkpoints are applied in the correct order. Each checkpoint operation consumes this token and returns a new one.</p>
   * @public
   */
  CheckpointToken: string | undefined;

  /**
   * <p>An array of state updates to apply during this checkpoint. Each update represents a change to the execution state, such as completing a step, starting a callback, or scheduling a timer. Updates are applied atomically as part of the checkpoint operation.</p>
   * @public
   */
  Updates?: OperationUpdate[] | undefined;

  /**
   * <p>An optional idempotency token to ensure that duplicate checkpoint requests are handled correctly. If provided, Lambda uses this token to detect and handle duplicate requests within a 15-minute window.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Contains details about a callback operation in a durable execution, including the callback token and timeout configuration.</p>
 * @public
 */
export interface CallbackDetails {
  /**
   * <p>The callback ID. Callback IDs are generated by the <code>DurableContext</code> when a durable function calls <code>ctx.waitForCallback</code>.</p>
   * @public
   */
  CallbackId?: string | undefined;

  /**
   * <p>The response payload from the callback operation as a string.</p>
   * @public
   */
  Result?: string | undefined;

  /**
   * <p>An error object that contains details about the failure.</p>
   * @public
   */
  Error?: ErrorObject | undefined;
}

/**
 * <p>Contains details about a chained function invocation in a durable execution, including the target function and invocation parameters.</p>
 * @public
 */
export interface ChainedInvokeDetails {
  /**
   * <p>The response payload from the chained invocation.</p>
   * @public
   */
  Result?: string | undefined;

  /**
   * <p>Details about the chained invocation failure.</p>
   * @public
   */
  Error?: ErrorObject | undefined;
}

/**
 * <p>Details about a durable execution context.</p>
 * @public
 */
export interface ContextDetails {
  /**
   * <p>Whether the state data of child operations of this completed context should be included in the invoke payload and <code>GetDurableExecutionState</code> response.</p>
   * @public
   */
  ReplayChildren?: boolean | undefined;

  /**
   * <p>The response payload from the context.</p>
   * @public
   */
  Result?: string | undefined;

  /**
   * <p>Details about the context failure.</p>
   * @public
   */
  Error?: ErrorObject | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a>.</p>
 * @public
 */
export interface ExecutionDetails {
  /**
   * <p>The original input payload provided for the durable execution.</p>
   * @public
   */
  InputPayload?: string | undefined;
}

/**
 * <p>Details about a step operation.</p>
 * @public
 */
export interface StepDetails {
  /**
   * <p>The current attempt number for this step.</p>
   * @public
   */
  Attempt?: number | undefined;

  /**
   * <p>The date and time when the next attempt is scheduled, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD). Only populated when the step is in a pending state.</p>
   * @public
   */
  NextAttemptTimestamp?: Date | undefined;

  /**
   * <p>The JSON response payload from the step operation.</p>
   * @public
   */
  Result?: string | undefined;

  /**
   * <p>Details about the step failure.</p>
   * @public
   */
  Error?: ErrorObject | undefined;
}

/**
 * <p>Details about a wait operation.</p>
 * @public
 */
export interface WaitDetails {
  /**
   * <p>The date and time when the wait operation is scheduled to complete, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  ScheduledEndTimestamp?: Date | undefined;
}

/**
 * <p>Information about an operation within a durable execution.</p>
 * @public
 */
export interface Operation {
  /**
   * <p>The unique identifier for this operation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the parent operation, if this operation is running within a child context.</p>
   * @public
   */
  ParentId?: string | undefined;

  /**
   * <p>The customer-provided name for this operation.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The type of operation.</p>
   * @public
   */
  Type: OperationType | undefined;

  /**
   * <p>The subtype of the operation, providing additional categorization.</p>
   * @public
   */
  SubType?: string | undefined;

  /**
   * <p>The date and time when the operation started, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  StartTimestamp: Date | undefined;

  /**
   * <p>The date and time when the operation ended, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  EndTimestamp?: Date | undefined;

  /**
   * <p>The current status of the operation.</p>
   * @public
   */
  Status: OperationStatus | undefined;

  /**
   * <p>Details about the execution, if this operation represents an execution.</p>
   * @public
   */
  ExecutionDetails?: ExecutionDetails | undefined;

  /**
   * <p>Details about the context, if this operation represents a context.</p>
   * @public
   */
  ContextDetails?: ContextDetails | undefined;

  /**
   * <p>Details about the step, if this operation represents a step.</p>
   * @public
   */
  StepDetails?: StepDetails | undefined;

  /**
   * <p>Details about the wait operation, if this operation represents a wait.</p>
   * @public
   */
  WaitDetails?: WaitDetails | undefined;

  /**
   * <p>Contains details about a callback operation in a durable execution, including the callback token and timeout configuration.</p>
   * @public
   */
  CallbackDetails?: CallbackDetails | undefined;

  /**
   * <p>Contains details about a chained function invocation in a durable execution, including the target function and invocation parameters.</p>
   * @public
   */
  ChainedInvokeDetails?: ChainedInvokeDetails | undefined;
}

/**
 * <p>Contains operations that have been updated since the last checkpoint, such as completed asynchronous work like timers or callbacks.</p>
 * @public
 */
export interface CheckpointUpdatedExecutionState {
  /**
   * <p>A list of operations that have been updated since the last checkpoint.</p>
   * @public
   */
  Operations?: Operation[] | undefined;

  /**
   * <p>Indicates that more results are available. Use this value in a subsequent call to retrieve the next page of results.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * <p>The response from the CheckpointDurableExecution operation.</p>
 * @public
 */
export interface CheckpointDurableExecutionResponse {
  /**
   * <p>A new checkpoint token to use for the next checkpoint operation. This token replaces the one provided in the request and must be used for subsequent checkpoints to maintain proper ordering.</p>
   * @public
   */
  CheckpointToken?: string | undefined;

  /**
   * <p>Updated execution state information that includes any changes that occurred since the last checkpoint, such as completed callbacks or expired timers. This allows the SDK to update its internal state during replay.</p>
   * @public
   */
  NewExecutionState: CheckpointUpdatedExecutionState | undefined;
}

/**
 * @public
 */
export interface DeleteDurableExecutionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteDurableExecutionResponse {
  /**
   * <p>The timestamp when Lambda accepted the deletion request (ISO 8601 format).</p>
   * @public
   */
  DeletionRequestTimestamp: Date | undefined;
}

/**
 * @public
 */
export interface GetDurableExecutionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>Specifies whether to include execution data such as input payload, result, and error information in the response. Set to <code>false</code> for a more compact response that includes only execution metadata. The default value is set to <code>true</code>.</p>
   * @public
   */
  IncludeExecutionData?: boolean | undefined;
}

/**
 * <p>Configuration settings for <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable functions</a>, including execution timeout, retention period for execution history, and an optional ARN of the Key Management Service (KMS) customer managed key that is used to encrypt your durable execution's payload data, including input, output, and error payloads.</p>
 * @public
 */
export interface DurableConfig {
  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that is used to encrypt your durable execution's payload data, including input, output, and error payloads.</p>
   * @public
   */
  KMSKeyArn?: string | undefined;

  /**
   * <p>The number of days to retain execution history after a durable execution completes. After this period, execution history is no longer available through the GetDurableExecutionHistory API.</p>
   * @public
   */
  RetentionPeriodInDays?: number | undefined;

  /**
   * <p>The maximum time (in seconds) that a durable execution can run before timing out. This timeout applies to the entire durable execution, not individual function invocations.</p>
   * @public
   */
  ExecutionTimeout?: number | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a> that is pausing or paused.</p>
 * @public
 */
export interface PauseDetails {
  /**
   * <p>The date and time when you requested the pause, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  PauseRequestTimestamp: Date | undefined;

  /**
   * <p>The reason that you provided when you paused the execution. This field is only present if you set <code>IncludeExecutionData</code> to <code>true</code> in the request.</p>
   * @public
   */
  Reason?: string | undefined;

  /**
   * <p>Specifies whether the pause also pauses the execution timeout.</p>
   * @public
   */
  ExecutionTimeoutPaused: boolean | undefined;
}

/**
 * <p>Contains trace headers for the Lambda durable execution.</p>
 * @public
 */
export interface TraceHeader {
  /**
   * <p>The X-Ray trace header associated with the durable execution.</p>
   * @public
   */
  XAmznTraceId?: string | undefined;
}

/**
 * <p>The response from the GetDurableExecution operation, containing detailed information about the durable execution.</p>
 * @public
 */
export interface GetDurableExecutionResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>The name of the durable execution. This is either the name you provided when invoking the function, or a system-generated unique identifier if no name was provided.</p>
   * @public
   */
  DurableExecutionName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda function that was invoked to start this durable execution.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>The JSON input payload that you provided when you started the durable execution. Asynchronous invocations support up to 1 MB, and synchronous invocations support up to 6 MB.</p>
   * @public
   */
  InputPayload?: string | undefined;

  /**
   * <p>The JSON result returned by the durable execution if it completed successfully. This field is only present when the execution status is <code>SUCCEEDED</code>. Asynchronous invocations support up to 1 MB, and synchronous invocations support up to 6 MB.</p>
   * @public
   */
  Result?: string | undefined;

  /**
   * <p>Error information if the durable execution failed. This field is only present when the execution status is <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>STOPPED</code>. The combined size of all error fields is limited to 1 MB.</p>
   * @public
   */
  Error?: ErrorObject | undefined;

  /**
   * <p>The date and time when the durable execution started, in Unix timestamp format.</p>
   * @public
   */
  StartTimestamp: Date | undefined;

  /**
   * <p>The durable execution has one of the following statuses:</p> <ul> <li> <p> <code>RUNNING</code> – The execution is running or waiting for pending operations to complete.</p> </li> <li> <p> <code>PAUSING</code> – The execution is waiting for an in-progress invocation to reach its next checkpoint before it pauses.</p> </li> <li> <p> <code>PAUSED</code> – The execution is paused, and Lambda doesn't invoke your function.</p> </li> <li> <p> <code>SUCCEEDED</code> – The execution completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The execution completed with an error.</p> </li> <li> <p> <code>TIMED_OUT</code> – The execution exceeded its execution timeout.</p> </li> <li> <p> <code>STOPPED</code> – A <code>StopDurableExecution</code> request stopped the execution.</p> </li> <li> <p> <code>DELETING</code> – A <code>DeleteDurableExecution</code> request is deleting the execution and its data.</p> </li> </ul>
   * @public
   */
  Status: ExecutionStatus | undefined;

  /**
   * <p>The date and time when the durable execution ended, in Unix timestamp format. This field is only present if the execution has completed (status is <code>SUCCEEDED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>STOPPED</code>).</p>
   * @public
   */
  EndTimestamp?: Date | undefined;

  /**
   * <p>The version of the Lambda function that was invoked for this durable execution. This ensures that all replays during the execution use the same function version.</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>The trace headers associated with the durable execution.</p>
   * @public
   */
  TraceHeader?: TraceHeader | undefined;

  /**
   * <p>Indicates whether execution data is included in this response. Returns <code>false</code> when <code>IncludeExecutionData</code> is set to <code>false</code> in the request.</p>
   * @public
   */
  ExecutionDataIncluded?: boolean | undefined;

  /**
   * <p>Configuration settings for the durable execution, including execution timeout, retention period for execution history, and an optional ARN of the Key Management Service (KMS) customer managed key that is used to encrypt your durable execution's payload data, including input, output, and error payloads.</p>
   * @public
   */
  DurableConfig?: DurableConfig | undefined;

  /**
   * <p>The details of the pause, including when you requested it and whether it pauses the execution timeout. This field is only present when the execution status is <code>PAUSING</code> or <code>PAUSED</code>.</p>
   * @public
   */
  PauseDetails?: PauseDetails | undefined;

  /**
   * <p>The date and time when the durable execution will time out, in Unix timestamp format. This value includes any extension from time the execution spent paused. While the execution is paused with its execution timeout paused, this value is 366 days after the start time. This field isn't present for completed executions.</p>
   * @public
   */
  ExpectedExecutionTimeoutTimestamp?: Date | undefined;
}

/**
 * @public
 */
export interface GetDurableExecutionHistoryRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>Specifies whether to include execution data such as step results and callback payloads in the history events. Set to <code>true</code> to include data, or <code>false</code> to exclude it for a more compact response. The default is <code>true</code>.</p>
   * @public
   */
  IncludeExecutionData?: boolean | undefined;

  /**
   * <p>The maximum number of history events to return per call. You can use <code>Marker</code> to retrieve additional pages of results. The default is 100 and the maximum allowed is 1000. A value of 0 uses the default.</p>
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * <p>If <code>NextMarker</code> was returned from a previous request, use this value to retrieve the next page of results. Each pagination token expires after 24 hours.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>When set to <code>true</code>, returns the history events in reverse chronological order (newest first). By default, events are returned in chronological order (oldest first).</p>
   * @public
   */
  ReverseOrder?: boolean | undefined;
}

/**
 * <p>Error information for an event.</p>
 * @public
 */
export interface EventError {
  /**
   * <p>The error payload.</p>
   * @public
   */
  Payload?: ErrorObject | undefined;

  /**
   * <p>Indicates if the error payload was truncated due to size limits.</p>
   * @public
   */
  Truncated?: boolean | undefined;
}

/**
 * <p>Contains details about a failed callback operation, including error information and the reason for failure.</p>
 * @public
 */
export interface CallbackFailedDetails {
  /**
   * <p>An error object that contains details about the failure.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>Contains details about a callback operation that has started, including timing information and callback metadata.</p>
 * @public
 */
export interface CallbackStartedDetails {
  /**
   * <p>The callback ID. Callback IDs are generated by the <code>DurableContext</code> when a durable function calls <code>ctx.waitForCallback</code>.</p>
   * @public
   */
  CallbackId: string | undefined;

  /**
   * <p>The heartbeat timeout value, in seconds.</p>
   * @public
   */
  HeartbeatTimeout?: number | undefined;

  /**
   * <p>The timeout value, in seconds.</p>
   * @public
   */
  Timeout?: number | undefined;
}

/**
 * <p>Result information for an event.</p>
 * @public
 */
export interface EventResult {
  /**
   * <p>The result payload.</p>
   * @public
   */
  Payload?: string | undefined;

  /**
   * <p>Indicates if the error payload was truncated due to size limits.</p>
   * @public
   */
  Truncated?: boolean | undefined;
}

/**
 * <p>Contains details about a successfully completed callback operation, including the result data and completion timestamp.</p>
 * @public
 */
export interface CallbackSucceededDetails {
  /**
   * <p>The response payload from the successful operation.</p>
   * @public
   */
  Result: EventResult | undefined;
}

/**
 * <p>Contains details about a callback operation that timed out, including timeout duration and any partial results.</p>
 * @public
 */
export interface CallbackTimedOutDetails {
  /**
   * <p>Details about the callback timeout.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>Contains details about a failed chained function invocation, including error information and failure reason.</p>
 * @public
 */
export interface ChainedInvokeFailedDetails {
  /**
   * <p>Details about the chained invocation failure.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>Input information for an event.</p>
 * @public
 */
export interface EventInput {
  /**
   * <p>The input payload.</p>
   * @public
   */
  Payload?: string | undefined;

  /**
   * <p>Indicates if the error payload was truncated due to size limits.</p>
   * @public
   */
  Truncated?: boolean | undefined;
}

/**
 * <p>Contains details about a chained function invocation that has started execution, including start time and execution context.</p>
 * @public
 */
export interface ChainedInvokeStartedDetails {
  /**
   * <p>The name or ARN of the Lambda function being invoked.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The tenant identifier for the chained invocation.</p>
   * @public
   */
  TenantId?: string | undefined;

  /**
   * <p>The JSON input payload provided to the chained invocation.</p>
   * @public
   */
  Input?: EventInput | undefined;

  /**
   * <p>The version of the function that was executed.</p>
   * @public
   */
  ExecutedVersion?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that identifies the durable execution.</p>
   * @public
   */
  DurableExecutionArn?: string | undefined;
}

/**
 * <p>Details about a chained invocation that was stopped.</p>
 * @public
 */
export interface ChainedInvokeStoppedDetails {
  /**
   * <p>Details about why the chained invocation stopped.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>Details about a chained invocation that succeeded.</p>
 * @public
 */
export interface ChainedInvokeSucceededDetails {
  /**
   * <p>The response payload from the successful operation.</p>
   * @public
   */
  Result: EventResult | undefined;
}

/**
 * <p>Details about a chained invocation that timed out.</p>
 * @public
 */
export interface ChainedInvokeTimedOutDetails {
  /**
   * <p>Details about the chained invocation timeout.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>Details about a context that failed.</p>
 * @public
 */
export interface ContextFailedDetails {
  /**
   * <p>Details about the context failure.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>Details about a context that has started.</p>
 * @public
 */
export interface ContextStartedDetails {}

/**
 * <p>Details about a context that succeeded.</p>
 * @public
 */
export interface ContextSucceededDetails {
  /**
   * <p>The JSON response payload from the successful context.</p>
   * @public
   */
  Result: EventResult | undefined;
}

/**
 * <p>Details about a failed <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a>.</p>
 * @public
 */
export interface ExecutionFailedDetails {
  /**
   * <p>Details about the execution failure.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>The reason for pausing a durable execution, as recorded in the execution history.</p>
 * @public
 */
export interface EventPauseReason {
  /**
   * <p>The reason that you provided when you paused the execution. This field is only present if you set <code>IncludeExecutionData</code> to <code>true</code> in the request.</p>
   * @public
   */
  Payload?: string | undefined;

  /**
   * <p>Specifies whether Lambda omitted the reason from the response because <code>IncludeExecutionData</code> is <code>false</code>.</p>
   * @public
   */
  Truncated?: boolean | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a> that paused. The event timestamp is when the execution paused.</p>
 * @public
 */
export interface ExecutionPausedDetails {
  /**
   * <p>The date and time when you requested the pause, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  PauseRequestTimestamp: Date | undefined;

  /**
   * <p>The reason that you provided when you paused the execution.</p>
   * @public
   */
  Reason?: EventPauseReason | undefined;

  /**
   * <p>Specifies whether the pause also paused the execution timeout.</p>
   * @public
   */
  ExecutionTimeoutPaused: boolean | undefined;
}

/**
 * <p>The reason for resuming a durable execution, as recorded in the execution history.</p>
 * @public
 */
export interface EventResumeReason {
  /**
   * <p>The reason that you provided when you resumed the execution. This field is only present if you set <code>IncludeExecutionData</code> to <code>true</code> in the request.</p>
   * @public
   */
  Payload?: string | undefined;

  /**
   * <p>Specifies whether Lambda omitted the reason from the response because <code>IncludeExecutionData</code> is <code>false</code>.</p>
   * @public
   */
  Truncated?: boolean | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a> that resumed. The event timestamp is when the execution resumed.</p>
 * @public
 */
export interface ExecutionResumedDetails {
  /**
   * <p>The date and time when you requested the resume, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  ResumeRequestTimestamp: Date | undefined;

  /**
   * <p>The reason that you provided when you resumed the execution.</p>
   * @public
   */
  Reason?: EventResumeReason | undefined;
}

/**
 * <p>Details about a durable execution that started.</p>
 * @public
 */
export interface ExecutionStartedDetails {
  /**
   * <p>The input payload provided for the durable execution.</p>
   * @public
   */
  Input: EventInput | undefined;

  /**
   * <p>The maximum amount of time that the durable execution is allowed to run, in seconds.</p>
   * @public
   */
  ExecutionTimeout: number | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a> that stopped.</p>
 * @public
 */
export interface ExecutionStoppedDetails {
  /**
   * <p>Details about why the execution stopped.</p>
   * @public
   */
  Error: EventError | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a> that succeeded.</p>
 * @public
 */
export interface ExecutionSucceededDetails {
  /**
   * <p>The response payload from the successful operation.</p>
   * @public
   */
  Result: EventResult | undefined;
}

/**
 * <p>Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a> that timed out.</p>
 * @public
 */
export interface ExecutionTimedOutDetails {
  /**
   * <p>Details about the execution timeout.</p>
   * @public
   */
  Error?: EventError | undefined;
}

/**
 * <p>Details about a function invocation that completed.</p>
 * @public
 */
export interface InvocationCompletedDetails {
  /**
   * <p>The date and time when the invocation started, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  StartTimestamp: Date | undefined;

  /**
   * <p>The date and time when the invocation ended, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  EndTimestamp: Date | undefined;

  /**
   * <p>The request ID for the invocation.</p>
   * @public
   */
  RequestId: string | undefined;

  /**
   * <p>Details about the invocation failure.</p>
   * @public
   */
  Error?: EventError | undefined;
}

/**
 * <p>Information about retry attempts for an operation.</p>
 * @public
 */
export interface RetryDetails {
  /**
   * <p>The current attempt number for this operation.</p>
   * @public
   */
  CurrentAttempt?: number | undefined;

  /**
   * <p>The delay before the next retry attempt, in seconds.</p>
   * @public
   */
  NextAttemptDelaySeconds?: number | undefined;
}

/**
 * <p>Details about a step that failed.</p>
 * @public
 */
export interface StepFailedDetails {
  /**
   * <p>Details about the step failure.</p>
   * @public
   */
  Error: EventError | undefined;

  /**
   * <p>Information about retry attempts for this step operation.</p>
   * @public
   */
  RetryDetails: RetryDetails | undefined;
}

/**
 * <p>Details about a step that has started.</p>
 * @public
 */
export interface StepStartedDetails {}

/**
 * <p>Details about a step that succeeded.</p>
 * @public
 */
export interface StepSucceededDetails {
  /**
   * <p>The response payload from the successful operation.</p>
   * @public
   */
  Result: EventResult | undefined;

  /**
   * <p>Information about retry attempts for this step operation.</p>
   * @public
   */
  RetryDetails: RetryDetails | undefined;
}

/**
 * <p>Details about a wait operation that was cancelled.</p>
 * @public
 */
export interface WaitCancelledDetails {
  /**
   * <p>Details about why the wait operation was cancelled.</p>
   * @public
   */
  Error?: EventError | undefined;
}

/**
 * <p>Details about a wait operation that has started.</p>
 * @public
 */
export interface WaitStartedDetails {
  /**
   * <p>The duration to wait, in seconds.</p>
   * @public
   */
  Duration: number | undefined;

  /**
   * <p>The date and time when the wait operation is scheduled to complete, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  ScheduledEndTimestamp: Date | undefined;
}

/**
 * <p>Details about a wait operation that succeeded.</p>
 * @public
 */
export interface WaitSucceededDetails {
  /**
   * <p>The wait duration, in seconds.</p>
   * @public
   */
  Duration?: number | undefined;
}

/**
 * <p>An event that occurred during the execution of a durable function.</p>
 * @public
 */
export interface Event {
  /**
   * <p>The type of event that occurred.</p>
   * @public
   */
  EventType?: EventType | undefined;

  /**
   * <p>The subtype of the event, providing additional categorization.</p>
   * @public
   */
  SubType?: string | undefined;

  /**
   * <p>The unique identifier for this event. Event IDs increment sequentially.</p>
   * @public
   */
  EventId?: number | undefined;

  /**
   * <p>The unique identifier for this operation.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The customer-provided name for this operation.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The date and time when this event occurred, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  EventTimestamp?: Date | undefined;

  /**
   * <p>The unique identifier of the parent operation, if this operation is running within a child context.</p>
   * @public
   */
  ParentId?: string | undefined;

  /**
   * <p>Details about an execution that started.</p>
   * @public
   */
  ExecutionStartedDetails?: ExecutionStartedDetails | undefined;

  /**
   * <p>Details about an execution that succeeded.</p>
   * @public
   */
  ExecutionSucceededDetails?: ExecutionSucceededDetails | undefined;

  /**
   * <p>Details about an execution that failed.</p>
   * @public
   */
  ExecutionFailedDetails?: ExecutionFailedDetails | undefined;

  /**
   * <p>Details about an execution that timed out.</p>
   * @public
   */
  ExecutionTimedOutDetails?: ExecutionTimedOutDetails | undefined;

  /**
   * <p>Details about an execution that was stopped.</p>
   * @public
   */
  ExecutionStoppedDetails?: ExecutionStoppedDetails | undefined;

  /**
   * <p>Details about a context that started.</p>
   * @public
   */
  ContextStartedDetails?: ContextStartedDetails | undefined;

  /**
   * <p>Details about a context that succeeded.</p>
   * @public
   */
  ContextSucceededDetails?: ContextSucceededDetails | undefined;

  /**
   * <p>Details about a context that failed.</p>
   * @public
   */
  ContextFailedDetails?: ContextFailedDetails | undefined;

  /**
   * <p>Details about a wait operation that started.</p>
   * @public
   */
  WaitStartedDetails?: WaitStartedDetails | undefined;

  /**
   * <p>Details about a wait operation that succeeded.</p>
   * @public
   */
  WaitSucceededDetails?: WaitSucceededDetails | undefined;

  /**
   * <p>Details about a wait operation that was cancelled.</p>
   * @public
   */
  WaitCancelledDetails?: WaitCancelledDetails | undefined;

  /**
   * <p>Details about a step that started.</p>
   * @public
   */
  StepStartedDetails?: StepStartedDetails | undefined;

  /**
   * <p>Details about a step that succeeded.</p>
   * @public
   */
  StepSucceededDetails?: StepSucceededDetails | undefined;

  /**
   * <p>Details about a step that failed.</p>
   * @public
   */
  StepFailedDetails?: StepFailedDetails | undefined;

  /**
   * <p>Contains details about a chained function invocation that has started execution, including start time and execution context.</p>
   * @public
   */
  ChainedInvokeStartedDetails?: ChainedInvokeStartedDetails | undefined;

  /**
   * <p>Details about a chained invocation that succeeded.</p>
   * @public
   */
  ChainedInvokeSucceededDetails?: ChainedInvokeSucceededDetails | undefined;

  /**
   * <p>Contains details about a failed chained function invocation, including error information and failure reason.</p>
   * @public
   */
  ChainedInvokeFailedDetails?: ChainedInvokeFailedDetails | undefined;

  /**
   * <p>Details about a chained invocation that timed out.</p>
   * @public
   */
  ChainedInvokeTimedOutDetails?: ChainedInvokeTimedOutDetails | undefined;

  /**
   * <p>Details about a chained invocation that was stopped.</p>
   * @public
   */
  ChainedInvokeStoppedDetails?: ChainedInvokeStoppedDetails | undefined;

  /**
   * <p>Contains details about a callback operation that has started, including timing information and callback metadata.</p>
   * @public
   */
  CallbackStartedDetails?: CallbackStartedDetails | undefined;

  /**
   * <p>Contains details about a successfully completed callback operation, including the result data and completion timestamp.</p>
   * @public
   */
  CallbackSucceededDetails?: CallbackSucceededDetails | undefined;

  /**
   * <p>Contains details about a failed callback operation, including error information and the reason for failure.</p>
   * @public
   */
  CallbackFailedDetails?: CallbackFailedDetails | undefined;

  /**
   * <p>Contains details about a callback operation that timed out, including timeout duration and any partial results.</p>
   * @public
   */
  CallbackTimedOutDetails?: CallbackTimedOutDetails | undefined;

  /**
   * <p>Details about a function invocation that completed.</p>
   * @public
   */
  InvocationCompletedDetails?: InvocationCompletedDetails | undefined;

  /**
   * <p>The details of an <code>ExecutionPaused</code> event.</p>
   * @public
   */
  ExecutionPausedDetails?: ExecutionPausedDetails | undefined;

  /**
   * <p>The details of an <code>ExecutionResumed</code> event.</p>
   * @public
   */
  ExecutionResumedDetails?: ExecutionResumedDetails | undefined;
}

/**
 * <p>The response from the GetDurableExecutionHistory operation, containing the execution history and events.</p>
 * @public
 */
export interface GetDurableExecutionHistoryResponse {
  /**
   * <p>An array of execution history events, ordered chronologically unless <code>ReverseOrder</code> is set to <code>true</code>. Each event represents a significant occurrence during the execution, such as step completion or callback resolution.</p>
   * @public
   */
  Events: Event[] | undefined;

  /**
   * <p>If present, indicates that more history events are available. Use this value as the <code>Marker</code> parameter in a subsequent request to retrieve the next page of results.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface GetDurableExecutionStateRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>A checkpoint token that identifies the current state of the execution. This token is provided by the Lambda runtime and ensures that state retrieval is consistent with the current execution context.</p>
   * @public
   */
  CheckpointToken: string | undefined;

  /**
   * <p>If <code>NextMarker</code> was returned from a previous request, use this value to retrieve the next page of operations. Each pagination token expires after 24 hours.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of operations to return per call. You can use <code>Marker</code> to retrieve additional pages of results. The default is 100 and the maximum allowed is 1000. A value of 0 uses the default.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>The response from the GetDurableExecutionState operation, containing the current execution state for replay.</p>
 * @public
 */
export interface GetDurableExecutionStateResponse {
  /**
   * <p>An array of operations that represent the current state of the durable execution. Operations are ordered by their start sequence number in ascending order and include information needed for replay processing.</p>
   * @public
   */
  Operations: Operation[] | undefined;

  /**
   * <p>If present, indicates that more operations are available. Use this value as the <code>Marker</code> parameter in a subsequent request to retrieve the next page of results.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface PauseDurableExecutionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide so that the request completes no more than one time. If you repeat a request with the same client token and parameters within 15 minutes, Lambda doesn't pause the execution again and returns a successful response instead of an error.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>A description of why you're pausing the execution. Lambda records the reason in the execution history.</p>
   * @public
   */
  Reason?: string | undefined;

  /**
   * <p>Specifies whether to pause the execution timeout while the execution is paused. If <code>true</code>, Lambda extends the execution timeout by the time the execution spends paused. An execution with a paused timeout still times out 366 days after it started. The default value is <code>true</code>.</p>
   * @public
   */
  ExecutionTimeoutPaused?: boolean | undefined;
}

/**
 * @public
 */
export interface PauseDurableExecutionResponse {}

/**
 * @public
 */
export interface ResumeDurableExecutionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide so that the request completes no more than one time. If you repeat a request with the same client token and parameters within 15 minutes, Lambda doesn't resume the execution again and returns a successful response instead of an error.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>A description of why you're resuming the execution. Lambda records the reason in the execution history.</p>
   * @public
   */
  Reason?: string | undefined;
}

/**
 * @public
 */
export interface ResumeDurableExecutionResponse {}

/**
 * @public
 */
export interface StopDurableExecutionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>Optional error details explaining why the execution is being stopped. The combined size of all error fields is limited to 1 MB.</p>
   * @public
   */
  Error?: ErrorObject | undefined;
}

/**
 * @public
 */
export interface StopDurableExecutionResponse {
  /**
   * <p>The timestamp when the execution was stopped (ISO 8601 format).</p>
   * @public
   */
  StopTimestamp: Date | undefined;
}

/**
 * <p>A destination for events that failed processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html#invocation-async-destinations">Adding a destination</a>.</p>
 * @public
 */
export interface OnFailure {
  /**
   * <p>The Amazon Resource Name (ARN) of the destination resource.</p> <p>To retain records of failed invocations from <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html">Kinesis</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html">DynamoDB</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/kafka-on-failure.html">self-managed Apache Kafka</a>, or <a href="https://docs.aws.amazon.com/lambda/latest/dg/kafka-on-failure.html">Amazon MSK</a>, you can configure an Amazon SNS topic, Amazon SQS queue, Amazon S3 bucket, or Kafka topic as the destination.</p> <note> <p>Amazon SNS destinations have a message size limit of 256 KB. If the combined size of the function request and response payload exceeds the limit, Lambda will drop the payload when sending <code>OnFailure</code> event to the destination. For details on this behavior, refer to <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html">Retaining records of asynchronous invocations</a>.</p> </note> <p>To retain records of failed invocations from <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html">Kinesis</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html">DynamoDB</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kafka.html#services-smaa-onfailure-destination">self-managed Kafka</a> or <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-onfailure-destination">Amazon MSK</a>, you can configure an Amazon SNS topic, Amazon SQS queue, or Amazon S3 bucket as the destination.</p>
   * @public
   */
  Destination?: string | undefined;
}

/**
 * <p>A destination for events that were processed successfully.</p> <p>To retain records of successful <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-async-destinations">asynchronous invocations</a>, you can configure an Amazon SNS topic, Amazon SQS queue, Lambda function, or Amazon EventBridge event bus as the destination.</p> <note> <p> <code>OnSuccess</code> is not supported in <code>CreateEventSourceMapping</code> or <code>UpdateEventSourceMapping</code> requests.</p> </note>
 * @public
 */
export interface OnSuccess {
  /**
   * <p>The Amazon Resource Name (ARN) of the destination resource.</p> <note> <p>Amazon SNS destinations have a message size limit of 256 KB. If the combined size of the function request and response payload exceeds the limit, Lambda will drop the payload when sending <code>OnFailure</code> event to the destination. For details on this behavior, refer to <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html">Retaining records of asynchronous invocations</a>.</p> </note>
   * @public
   */
  Destination?: string | undefined;
}

/**
 * <p>A configuration object that specifies the destination of an event after Lambda processes it. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html#invocation-async-destinations">Adding a destination</a>.</p>
 * @public
 */
export interface DestinationConfig {
  /**
   * <p>The destination configuration for successful invocations. Not supported in <code>CreateEventSourceMapping</code> or <code>UpdateEventSourceMapping</code>.</p>
   * @public
   */
  OnSuccess?: OnSuccess | undefined;

  /**
   * <p>The destination configuration for failed invocations.</p>
   * @public
   */
  OnFailure?: OnFailure | undefined;
}

/**
 * <p> Specific configuration settings for a DocumentDB event source. </p>
 * @public
 */
export interface DocumentDBEventSourceConfig {
  /**
   * <p> The name of the database to consume within the DocumentDB cluster. </p>
   * @public
   */
  DatabaseName?: string | undefined;

  /**
   * <p> The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. </p>
   * @public
   */
  CollectionName?: string | undefined;

  /**
   * <p> Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. </p>
   * @public
   */
  FullDocument?: FullDocument | undefined;
}

/**
 * <p> A structure within a <code>FilterCriteria</code> object that defines an event filtering pattern. </p>
 * @public
 */
export interface Filter {
  /**
   * <p> A filter pattern. For more information on the syntax of a filter pattern, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-syntax"> Filter rule syntax</a>. </p>
   * @public
   */
  Pattern?: string | undefined;
}

/**
 * <p> An object that contains the filters for an event source. </p>
 * @public
 */
export interface FilterCriteria {
  /**
   * <p> A list of filters. </p>
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * <p>(Amazon MSK, and self-managed Apache Kafka only) The logging configuration for your event source. Use this configuration object to define the level of logs for your event source mapping. </p>
 * @public
 */
export interface EventSourceMappingLoggingConfig {
  /**
   * <p> The log level you want your event source mapping to use. Lambda event poller only sends system logs at the selected level of detail and lower, where <code>DEBUG</code> is the highest level and <code>WARN</code> is the lowest. For more information about these metrics, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/esm-logging.html"> Event source mapping logging</a>. </p>
   * @public
   */
  SystemLogLevel?: EventSourceMappingSystemLogLevel | undefined;
}

/**
 * <p>The metrics configuration for your event source. Use this configuration object to define which metrics you want your event source mapping to produce.</p>
 * @public
 */
export interface EventSourceMappingMetricsConfig {
  /**
   * <p> The metrics you want your event source mapping to produce, including <code>EventCount</code>, <code>ErrorCount</code>, <code>KafkaMetrics</code>. </p> <ul> <li> <p> <code>EventCount</code> to receive metrics related to the number of events processed by your event source mapping.</p> </li> <li> <p> <code>ErrorCount</code> (Amazon MSK and self-managed Apache Kafka) to receive metrics related to the number of errors in your event source mapping processing.</p> </li> <li> <p> <code>KafkaMetrics</code> (Amazon MSK and self-managed Apache Kafka) to receive metrics related to the Kafka consumers from your event source mapping.</p> </li> </ul> <p> For more information about these metrics, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html#event-source-mapping-metrics"> Event source mapping metrics</a>. </p>
   * @public
   */
  Metrics?: EventSourceMappingMetric[] | undefined;
}

/**
 * <p>The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html#invocation-eventsourcemapping-provisioned-mode"> provisioned mode</a> configuration for the event source. Use Provisioned Mode to customize the minimum and maximum number of event pollers for your event source.</p>
 * @public
 */
export interface ProvisionedPollerConfig {
  /**
   * <p>The minimum number of event pollers this event source can scale down to. For Amazon SQS events source mappings, default is 2, and minimum 2 required. For Amazon MSK and self-managed Apache Kafka event source mappings, default is 1.</p>
   * @public
   */
  MinimumPollers?: number | undefined;

  /**
   * <p>The maximum number of event pollers this event source can scale up to. For Amazon SQS event source mappings, the accepted range is between 2 and 10,000, with a default of 200. For Amazon MSK and self-managed Apache Kafka event source mappings, the accepted range is between 1 and 2,000, with a default of 200.</p>
   * @public
   */
  MaximumPollers?: number | undefined;

  /**
   * <p>(Amazon MSK and self-managed Apache Kafka) The name of the provisioned poller group. Use this option to group multiple ESMs within the event source's VPC to share Event Poller Unit (EPU) capacity. You can use this option to optimize Provisioned mode costs for your ESMs. You can group up to 100 ESMs per poller group and aggregate maximum pollers across all ESMs in a group cannot exceed 2000.</p>
   * @public
   */
  PollerGroupName?: string | undefined;
}

/**
 * <p>(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.</p>
 * @public
 */
export interface ScalingConfig {
  /**
   * <p>Limits the number of concurrent instances that the Amazon SQS event source can invoke.</p>
   * @public
   */
  MaximumConcurrency?: number | undefined;
}

/**
 * <p>The self-managed Apache Kafka cluster for your event source.</p>
 * @public
 */
export interface SelfManagedEventSource {
  /**
   * <p>The list of bootstrap servers for your Kafka brokers in the following format: <code>"KAFKA_BOOTSTRAP_SERVERS": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]</code>.</p>
   * @public
   */
  Endpoints?: Partial<Record<EndPointType, string[]>> | undefined;
}

/**
 * <p>Specific configuration settings for a self-managed Apache Kafka event source.</p>
 * @public
 */
export interface SelfManagedKafkaEventSourceConfig {
  /**
   * <p> The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-kafka-process.html#services-smaa-topic-add">Customizable consumer group ID</a>.</p>
   * @public
   */
  ConsumerGroupId?: string | undefined;

  /**
   * <p>Specific configuration settings for a Kafka schema registry.</p>
   * @public
   */
  SchemaRegistryConfig?: KafkaSchemaRegistryConfig | undefined;

  /**
   * <p>The mode that Lambda uses to consume records from your self-managed Apache Kafka topic. Valid values are the following:</p> <ul> <li> <p> <code>Stream</code> (default) – Lambda consumes records using a Kafka consumer group and preserves the order of records within each partition.</p> </li> <li> <p> <code>Queue</code> – Lambda consumes records using a Kafka share group. Multiple consumers can process records from the same partition concurrently, so Lambda doesn't preserve per-partition order. To use Queue mode, your cluster must run Apache Kafka version 4.2 or later with share groups enabled.</p> </li> </ul> <p>If you omit this parameter, Lambda uses <code>Stream</code>.</p> <p>You cannot change <code>ConsumptionMode</code> after you create the event source mapping. To use a different consumption mode, create a new event source mapping.</p> <p>When <code>ConsumptionMode</code> is <code>Queue</code>, the <code>StartingPosition</code>, <code>StartingPositionTimestamp</code>, and <code>MaximumBatchingWindowInSeconds</code> parameters are not supported.</p>
   * @public
   */
  ConsumptionMode?: KafkaEventSourceMappingConsumptionMode | undefined;
}

/**
 * <p>To secure and define access to your event source, you can specify the authentication protocol, VPC components, or virtual host.</p>
 * @public
 */
export interface SourceAccessConfiguration {
  /**
   * <p>The type of authentication protocol, VPC components, or virtual host for your event source. For example: <code>"Type":"SASL_SCRAM_512_AUTH"</code>.</p> <ul> <li> <p> <code>BASIC_AUTH</code> – (Amazon MQ) The Secrets Manager secret that stores your broker credentials.</p> </li> <li> <p> <code>BASIC_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL/PLAIN authentication of your Apache Kafka brokers.</p> </li> <li> <p> <code>VPC_SUBNET</code> – (Self-managed Apache Kafka) The subnets associated with your VPC. Lambda connects to these subnets to fetch data from your self-managed Apache Kafka cluster.</p> </li> <li> <p> <code>VPC_SECURITY_GROUP</code> – (Self-managed Apache Kafka) The VPC security group used to manage access to your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_256_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-256 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_512_AUTH</code> – (Amazon MSK, Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-512 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>VIRTUAL_HOST</code> –- (RabbitMQ) The name of the virtual host in your RabbitMQ broker. Lambda uses this RabbitMQ host as the event source. This property cannot be specified in an UpdateEventSourceMapping API call.</p> </li> <li> <p> <code>CLIENT_CERTIFICATE_TLS_AUTH</code> – (Amazon MSK, self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the certificate chain (X.509 PEM), private key (PKCS#8 PEM), and private key password (optional) used for mutual TLS authentication of your MSK/Apache Kafka brokers.</p> </li> <li> <p> <code>SERVER_ROOT_CA_CERTIFICATE</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the root CA certificate (X.509 PEM) used for TLS encryption of your Apache Kafka brokers. </p> </li> <li> <p> <code>OAUTHBEARER_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the OAuth 2.0 credentials that Lambda uses for SASL/OAUTHBEARER authentication with your Apache Kafka brokers. For the contents of the secret, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/kafka-cluster-auth.html#smaa-auth-oauth-secret">Configuring the OAuth secret</a>.</p> </li> <li> <p> <code>OAUTHBEARER_SCOPE</code> – (Self-managed Apache Kafka) The OAuth 2.0 scope that Lambda requests when it acquires an access token. The <code>URI</code> field holds the scope value, not a secret ARN. This type requires <code>OAUTHBEARER_AUTH</code>.</p> </li> <li> <p> <code>OAUTHBEARER_AUDIENCE</code> – (Self-managed Apache Kafka) The OAuth 2.0 audience that Lambda requests when it acquires an access token. The <code>URI</code> field holds the audience value, not a secret ARN. This type requires either <code>OAUTHBEARER_AUTH</code> or <code>IAM_OAUTHBEARER_AUTH</code>.</p> </li> <li> <p> <code>OAUTHBEARER_LOGICAL_CLUSTER</code> – (Self-managed Apache Kafka) The logical cluster identifier that Lambda sends to a Confluent Cloud broker. The <code>URI</code> field holds the identifier, not a secret ARN. This type requires <code>OAUTHBEARER_AUTH</code>.</p> </li> <li> <p> <code>OAUTHBEARER_IDENTITY_POOL</code> – (Self-managed Apache Kafka) The identity pool identifier that Lambda sends to a Confluent Cloud broker. The <code>URI</code> field holds the identifier, not a secret ARN. This type requires <code>OAUTHBEARER_AUTH</code>.</p> </li> <li> <p> <code>IAM_AUTH</code> – (Self-managed Apache Kafka) Authenticate with Identity and Access Management (IAM). Your function's execution role signs each connection, so there is no secret to provide. Omit the <code>URI</code> field for this type.</p> </li> <li> <p> <code>IAM_OAUTHBEARER_AUTH</code> – (Self-managed Apache Kafka) Authenticate with an Amazon Web Services web identity token over SASL/OAUTHBEARER. Lambda requests the token for your function's execution role, so there is no secret to provide. Omit the <code>URI</code> field for this type. This type requires <code>OAUTHBEARER_AUDIENCE</code> and does not support the other <code>OAUTHBEARER</code> types.</p> </li> </ul>
   * @public
   */
  Type?: SourceAccessType | undefined;

  /**
   * <p>The value for your chosen configuration in <code>Type</code>. For example: <code>"URI": "arn:aws:secretsmanager:us-east-1:01234567890:secret:MyBrokerSecretName"</code>.</p>
   * @public
   */
  URI?: string | undefined;
}

/**
 * @public
 */
export interface CreateEventSourceMappingRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster or the ARN of the VPC connection (for <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#msk-multi-vpc">cross-account event source mappings</a>).</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>
   * @public
   */
  EventSourceArn?: string | undefined;

  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it's limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>
   * @public
   */
  BatchSize?: number | undefined;

  /**
   * <p>An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.</p>
   * @public
   */
  FilterCriteria?: FilterCriteria | undefined;

  /**
   * <p> The ARN of the Key Management Service (KMS) customer managed key that Lambda uses to encrypt your function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-basics">filter criteria</a>. By default, Lambda does not encrypt your filter criteria object. Specify this property to encrypt data using your own customer managed key. </p>
   * @public
   */
  KMSKeyArn?: string | undefined;

  /**
   * <p>The metrics configuration for your event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html#event-source-mapping-metrics">Event source mapping metrics</a>.</p>
   * @public
   */
  MetricsConfig?: EventSourceMappingMetricsConfig | undefined;

  /**
   * <p>(Amazon MSK, and self-managed Apache Kafka only) The logging configuration for your event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/esm-logging.html">Event source mapping logging</a>.</p>
   * @public
   */
  LoggingConfig?: EventSourceMappingLoggingConfig | undefined;

  /**
   * <p>(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.</p>
   * @public
   */
  ScalingConfig?: ScalingConfig | undefined;

  /**
   * <p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For Kinesis, DynamoDB, and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For Kinesis, DynamoDB, and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p> <p>Not supported for Kafka event source mappings when <code>ConsumptionMode</code> is <code>Queue</code>.</p>
   * @public
   */
  MaximumBatchingWindowInSeconds?: number | undefined;

  /**
   * <p>(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.</p>
   * @public
   */
  ParallelizationFactor?: number | undefined;

  /**
   * <p>The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.</p> <p>Not supported for Kafka event source mappings when <code>ConsumptionMode</code> is <code>Queue</code>.</p>
   * @public
   */
  StartingPosition?: EventSourcePosition | undefined;

  /**
   * <p>With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.</p> <p>Not supported for Kafka event source mappings when <code>ConsumptionMode</code> is <code>Queue</code>.</p>
   * @public
   */
  StartingPositionTimestamp?: Date | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) A configuration object that specifies the destination of an event after Lambda processes it.</p>
   * @public
   */
  DestinationConfig?: DestinationConfig | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) Discard records older than the specified age. The default value is infinite (-1).</p>
   * @public
   */
  MaximumRecordAgeInSeconds?: number | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) If the function returns an error, split the batch in two and retry.</p>
   * @public
   */
  BisectBatchOnFunctionError?: boolean | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.</p> <p>For Kafka event source mappings with <code>ConsumptionMode</code> set to <code>Queue</code>, the value -1 (infinite retries) is not supported and the default is 0 (no retries). Lambda releases failed records back to the broker, which redelivers them up to the share group's <code>group.share.delivery.count.limit</code>.</p>
   * @public
   */
  MaximumRetryAttempts?: number | undefined;

  /**
   * <p>A list of tags to apply to the event source mapping.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.</p>
   * @public
   */
  TumblingWindowInSeconds?: number | undefined;

  /**
   * <p>The name of the Kafka topic.</p>
   * @public
   */
  Topics?: string[] | undefined;

  /**
   * <p> (MQ) The name of the Amazon MQ broker destination queue to consume. </p>
   * @public
   */
  Queues?: string[] | undefined;

  /**
   * <p>An array of authentication protocols or VPC components required to secure your event source.</p>
   * @public
   */
  SourceAccessConfigurations?: SourceAccessConfiguration[] | undefined;

  /**
   * <p>The self-managed Apache Kafka cluster to receive records from.</p>
   * @public
   */
  SelfManagedEventSource?: SelfManagedEventSource | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, self-managed Apache Kafka, and Amazon SQS) A list of current response type enums applied to the event source mapping.</p>
   * @public
   */
  FunctionResponseTypes?: FunctionResponseType[] | undefined;

  /**
   * <p>Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.</p>
   * @public
   */
  AmazonManagedKafkaEventSourceConfig?: AmazonManagedKafkaEventSourceConfig | undefined;

  /**
   * <p>Specific configuration settings for a self-managed Apache Kafka event source.</p>
   * @public
   */
  SelfManagedKafkaEventSourceConfig?: SelfManagedKafkaEventSourceConfig | undefined;

  /**
   * <p>Specific configuration settings for a DocumentDB event source.</p>
   * @public
   */
  DocumentDBEventSourceConfig?: DocumentDBEventSourceConfig | undefined;

  /**
   * <p>(Amazon SQS, Amazon MSK, and self-managed Apache Kafka only) The provisioned mode configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html#invocation-eventsourcemapping-provisioned-mode">provisioned mode</a>.</p>
   * @public
   */
  ProvisionedPollerConfig?: ProvisionedPollerConfig | undefined;
}

/**
 * <p>An object that contains details about an error related to filter criteria encryption.</p>
 * @public
 */
export interface FilterCriteriaError {
  /**
   * <p>The KMS exception that resulted from filter criteria encryption or decryption.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The error message.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>A mapping between an Amazon Web Services resource and a Lambda function. For details, see <a>CreateEventSourceMapping</a>.</p>
 * @public
 */
export interface EventSourceMappingConfiguration {
  /**
   * <p>The identifier of the event source mapping.</p>
   * @public
   */
  UUID?: string | undefined;

  /**
   * <p>The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.</p>
   * @public
   */
  StartingPosition?: EventSourcePosition | undefined;

  /**
   * <p>With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.</p>
   * @public
   */
  StartingPositionTimestamp?: Date | undefined;

  /**
   * <p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <p>Default value: Varies by service. For Amazon SQS, the default is 10. For all other services, the default is 100.</p> <p>Related setting: When you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>
   * @public
   */
  BatchSize?: number | undefined;

  /**
   * <p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>
   * @public
   */
  MaximumBatchingWindowInSeconds?: number | undefined;

  /**
   * <p>(Kinesis and DynamoDB Streams only) The number of batches to process concurrently from each shard. The default value is 1.</p>
   * @public
   */
  ParallelizationFactor?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the event source.</p>
   * @public
   */
  EventSourceArn?: string | undefined;

  /**
   * <p>An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.</p> <p>If filter criteria is encrypted, this field shows up as <code>null</code> in the response of ListEventSourceMapping API calls. You can view this field in plaintext in the response of GetEventSourceMapping and DeleteEventSourceMapping calls if you have <code>kms:Decrypt</code> permissions for the correct KMS key.</p>
   * @public
   */
  FilterCriteria?: FilterCriteria | undefined;

  /**
   * <p>An object that contains details about an error related to filter criteria encryption.</p>
   * @public
   */
  FilterCriteriaError?: FilterCriteriaError | undefined;

  /**
   * <p> The ARN of the Key Management Service (KMS) customer managed key that Lambda uses to encrypt your function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-basics">filter criteria</a>.</p>
   * @public
   */
  KMSKeyArn?: string | undefined;

  /**
   * <p>The metrics configuration for your event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html#event-source-mapping-metrics">Event source mapping metrics</a>.</p>
   * @public
   */
  MetricsConfig?: EventSourceMappingMetricsConfig | undefined;

  /**
   * <p>(Amazon MSK, and self-managed Apache Kafka only) The logging configuration for your event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/esm-logging.html">Event source mapping logging</a>.</p>
   * @public
   */
  LoggingConfig?: EventSourceMappingLoggingConfig | undefined;

  /**
   * <p>(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.</p>
   * @public
   */
  ScalingConfig?: ScalingConfig | undefined;

  /**
   * <p>The ARN of the Lambda function.</p>
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * <p>The date that the event source mapping was last updated or that its state changed.</p>
   * @public
   */
  LastModified?: Date | undefined;

  /**
   * <p>The result of the event source mapping's last processing attempt.</p>
   * @public
   */
  LastProcessingResult?: string | undefined;

  /**
   * <p>The state of the event source mapping. It can be one of the following: <code>Creating</code>, <code>Enabling</code>, <code>Enabled</code>, <code>Disabling</code>, <code>Disabled</code>, <code>Updating</code>, or <code>Deleting</code>.</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>Indicates whether a user or Lambda made the last change to the event source mapping.</p>
   * @public
   */
  StateTransitionReason?: string | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) A configuration object that specifies the destination of an event after Lambda processes it.</p>
   * @public
   */
  DestinationConfig?: DestinationConfig | undefined;

  /**
   * <p>The name of the Kafka topic.</p>
   * @public
   */
  Topics?: string[] | undefined;

  /**
   * <p> (Amazon MQ) The name of the Amazon MQ broker destination queue to consume.</p>
   * @public
   */
  Queues?: string[] | undefined;

  /**
   * <p>An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.</p>
   * @public
   */
  SourceAccessConfigurations?: SourceAccessConfiguration[] | undefined;

  /**
   * <p>The self-managed Apache Kafka cluster for your event source.</p>
   * @public
   */
  SelfManagedEventSource?: SelfManagedEventSource | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) Discard records older than the specified age. The default value is -1, which sets the maximum age to infinite. When the value is set to infinite, Lambda never discards old records.</p> <note> <p>The minimum valid value for maximum record age is 60s. Although values less than 60 and greater than -1 fall within the parameter's absolute range, they are not allowed</p> </note>
   * @public
   */
  MaximumRecordAgeInSeconds?: number | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) If the function returns an error, split the batch in two and retry. The default value is false.</p>
   * @public
   */
  BisectBatchOnFunctionError?: boolean | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) Discard records after the specified number of retries. The default value is -1, which sets the maximum number of retries to infinite. When MaximumRetryAttempts is infinite, Lambda retries failed records until the record expires in the event source.</p>
   * @public
   */
  MaximumRetryAttempts?: number | undefined;

  /**
   * <p>(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.</p>
   * @public
   */
  TumblingWindowInSeconds?: number | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, self-managed Apache Kafka, and Amazon SQS) A list of current response type enums applied to the event source mapping.</p>
   * @public
   */
  FunctionResponseTypes?: FunctionResponseType[] | undefined;

  /**
   * <p>Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.</p>
   * @public
   */
  AmazonManagedKafkaEventSourceConfig?: AmazonManagedKafkaEventSourceConfig | undefined;

  /**
   * <p>Specific configuration settings for a self-managed Apache Kafka event source.</p>
   * @public
   */
  SelfManagedKafkaEventSourceConfig?: SelfManagedKafkaEventSourceConfig | undefined;

  /**
   * <p>Specific configuration settings for a DocumentDB event source.</p>
   * @public
   */
  DocumentDBEventSourceConfig?: DocumentDBEventSourceConfig | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the event source mapping.</p>
   * @public
   */
  EventSourceMappingArn?: string | undefined;

  /**
   * <p>(Amazon SQS, Amazon MSK, and self-managed Apache Kafka only) The provisioned mode configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html#invocation-eventsourcemapping-provisioned-mode">provisioned mode</a>.</p>
   * @public
   */
  ProvisionedPollerConfig?: ProvisionedPollerConfig | undefined;
}

/**
 * @public
 */
export interface DeleteEventSourceMappingRequest {
  /**
   * <p>The identifier of the event source mapping.</p>
   * @public
   */
  UUID: string | undefined;
}

/**
 * @public
 */
export interface GetEventSourceMappingRequest {
  /**
   * <p>The identifier of the event source mapping.</p>
   * @public
   */
  UUID: string | undefined;
}

/**
 * @public
 */
export interface ListEventSourceMappingsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster or the ARN of the VPC connection (for <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#msk-multi-vpc">cross-account event source mappings</a>).</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>
   * @public
   */
  EventSourceArn?: string | undefined;

  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it's limited to 64 characters in length.</p>
   * @public
   */
  FunctionName?: string | undefined;

  /**
   * <p>A pagination token returned by a previous call.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of event source mappings to return. Note that ListEventSourceMappings returns a maximum of 100 items in each response, even if you set the number higher.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListEventSourceMappingsResponse {
  /**
   * <p>A pagination token that's returned when the response doesn't contain all event source mappings.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>A list of event source mappings.</p>
   * @public
   */
  EventSourceMappings?: EventSourceMappingConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateEventSourceMappingRequest {
  /**
   * <p>The identifier of the event source mapping.</p>
   * @public
   */
  UUID: string | undefined;

  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it's limited to 64 characters in length.</p>
   * @public
   */
  FunctionName?: string | undefined;

  /**
   * <p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>
   * @public
   */
  BatchSize?: number | undefined;

  /**
   * <p>An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.</p>
   * @public
   */
  FilterCriteria?: FilterCriteria | undefined;

  /**
   * <p> The ARN of the Key Management Service (KMS) customer managed key that Lambda uses to encrypt your function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-basics">filter criteria</a>. By default, Lambda does not encrypt your filter criteria object. Specify this property to encrypt data using your own customer managed key. </p>
   * @public
   */
  KMSKeyArn?: string | undefined;

  /**
   * <p>The metrics configuration for your event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html#event-source-mapping-metrics">Event source mapping metrics</a>.</p>
   * @public
   */
  MetricsConfig?: EventSourceMappingMetricsConfig | undefined;

  /**
   * <p>(Amazon MSK, and self-managed Apache Kafka only) The logging configuration for your event source. Use this configuration object to define the level of logs for your event source mapping. </p>
   * @public
   */
  LoggingConfig?: EventSourceMappingLoggingConfig | undefined;

  /**
   * <p>(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.</p>
   * @public
   */
  ScalingConfig?: ScalingConfig | undefined;

  /**
   * <p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For Kinesis, DynamoDB, and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For Kinesis, DynamoDB, and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p> <p>Not supported for Kafka event source mappings when <code>ConsumptionMode</code> is <code>Queue</code>.</p>
   * @public
   */
  MaximumBatchingWindowInSeconds?: number | undefined;

  /**
   * <p>(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.</p>
   * @public
   */
  ParallelizationFactor?: number | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) A configuration object that specifies the destination of an event after Lambda processes it.</p>
   * @public
   */
  DestinationConfig?: DestinationConfig | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) Discard records older than the specified age. The default value is infinite (-1).</p>
   * @public
   */
  MaximumRecordAgeInSeconds?: number | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) If the function returns an error, split the batch in two and retry.</p>
   * @public
   */
  BisectBatchOnFunctionError?: boolean | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, and self-managed Apache Kafka) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.</p> <p>For Kafka event source mappings with <code>ConsumptionMode</code> set to <code>Queue</code>, the value -1 (infinite retries) is not supported and the default is 0 (no retries). Lambda releases failed records back to the broker, which redelivers them up to the share group's <code>group.share.delivery.count.limit</code>.</p>
   * @public
   */
  MaximumRetryAttempts?: number | undefined;

  /**
   * <p>(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.</p>
   * @public
   */
  TumblingWindowInSeconds?: number | undefined;

  /**
   * <p>An array of authentication protocols or VPC components required to secure your event source.</p>
   * @public
   */
  SourceAccessConfigurations?: SourceAccessConfiguration[] | undefined;

  /**
   * <p>(Kinesis, DynamoDB Streams, Amazon MSK, self-managed Apache Kafka, and Amazon SQS) A list of current response type enums applied to the event source mapping.</p>
   * @public
   */
  FunctionResponseTypes?: FunctionResponseType[] | undefined;

  /**
   * <p>Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.</p>
   * @public
   */
  AmazonManagedKafkaEventSourceConfig?: AmazonManagedKafkaEventSourceConfig | undefined;

  /**
   * <p>Specific configuration settings for a self-managed Apache Kafka event source.</p>
   * @public
   */
  SelfManagedKafkaEventSourceConfig?: SelfManagedKafkaEventSourceConfig | undefined;

  /**
   * <p>Specific configuration settings for a DocumentDB event source.</p>
   * @public
   */
  DocumentDBEventSourceConfig?: DocumentDBEventSourceConfig | undefined;

  /**
   * <p>(Amazon SQS, Amazon MSK, and self-managed Apache Kafka only) The provisioned mode configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html#invocation-eventsourcemapping-provisioned-mode">provisioned mode</a>.</p>
   * @public
   */
  ProvisionedPollerConfig?: ProvisionedPollerConfig | undefined;
}

/**
 * <p>Configuration for Lambda-managed instances used by the capacity provider.</p>
 * @public
 */
export interface LambdaManagedInstancesCapacityProviderConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of the capacity provider.</p>
   * @public
   */
  CapacityProviderArn: string | undefined;

  /**
   * <p>The maximum number of concurrent execution environments that can run on each compute instance.</p>
   * @public
   */
  PerExecutionEnvironmentMaxConcurrency?: number | undefined;

  /**
   * <p>The amount of memory in GiB allocated per vCPU for execution environments.</p>
   * @public
   */
  ExecutionEnvironmentMemoryGiBPerVCpu?: number | undefined;
}

/**
 * <p>Configuration for the capacity provider that manages compute resources for Lambda functions.</p>
 * @public
 */
export interface CapacityProviderConfig {
  /**
   * <p>Configuration for Lambda-managed instances used by the capacity provider.</p>
   * @public
   */
  LambdaManagedInstancesCapacityProviderConfig: LambdaManagedInstancesCapacityProviderConfig | undefined;
}

/**
 * <p>The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.</p>
 * @public
 */
export interface FunctionCode {
  /**
   * <p>The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you.</p>
   * @public
   */
  ZipFile?: Uint8Array | undefined;

  /**
   * <p>An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.</p>
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * <p>The Amazon S3 key of the deployment package.</p>
   * @public
   */
  S3Key?: string | undefined;

  /**
   * <p>For versioned objects, the version of the deployment package object to use.</p>
   * @public
   */
  S3ObjectVersion?: string | undefined;

  /**
   * <p>Specifies how the deployment package is stored. Valid values:</p> <ul> <li> <p> <code>COPY</code> (default) – Uploads a copy of your deployment package to Lambda.</p> </li> <li> <p> <code>REFERENCE</code> – Lambda references the deployment package from the specified Amazon S3 bucket.</p> </li> </ul>
   * @public
   */
  S3ObjectStorageMode?: S3ObjectStorageMode | undefined;

  /**
   * <p>URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.</p>
   * @public
   */
  ImageUri?: string | undefined;

  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's .zip deployment package. If you don't provide a customer managed key, Lambda uses an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-owned-cmk">Amazon Web Services owned key</a>.</p>
   * @public
   */
  SourceKMSKeyArn?: string | undefined;
}

/**
 * <p>The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html#invocation-dlq">dead-letter queue</a> for failed asynchronous invocations.</p>
 * @public
 */
export interface DeadLetterConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.</p>
   * @public
   */
  TargetArn?: string | undefined;
}

/**
 * <p>A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.</p>
 * @public
 */
export interface Environment {
  /**
   * <p>Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.</p>
   * @public
   */
  Variables?: Record<string, string> | undefined;
}

/**
 * <p>The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB. For functions that use <code>AcceleratorConfig</code>, the maximum is 32,768 MB. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-ephemeral-storage">Configuring ephemeral storage (console)</a>.</p>
 * @public
 */
export interface EphemeralStorage {
  /**
   * <p>The size of the function's <code>/tmp</code> directory.</p>
   * @public
   */
  Size: number | undefined;
}

/**
 * <p>Setting controls how your function accesses data from an Amazon S3 file system.</p>
 * @public
 */
export interface S3FilesConfig {
  /**
   * <p>Specifies if a function reads from the file system for the lowest latency, or through Amazon S3 Files feature "direct Amazon S3 bucket reads" for the highest throughput. Valid values:</p> <ul> <li> <p> <code>AUTO</code> (default) – Direct reads are active for functions you configure with 512 MB or more of memory.</p> </li> <li> <p> <code>ENABLED</code> – Enforces all reads are directly from the Amazon S3 bucket, regardless of available memory (less than 512 MB).</p> </li> <li> <p> <code>DISABLED</code> – Routes all reads through the file system, regardless of memory configuration.</p> </li> </ul> <p>To use direct reads, you must grant the execution role the <code>s3:GetObject</code> and <code>s3:GetObjectVersion</code> permissions. If a direct read fails, Lambda automatically falls back to reading through the file system.</p>
   * @public
   */
  DirectS3Read?: DirectS3Read | undefined;
}

/**
 * <p>Details about the connection between a Lambda function and an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a> or an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon S3 file system</a>.</p>
 * @public
 */
export interface FileSystemConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon EFS or Amazon S3 Files access point that provides access to the file system.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The path where the function can access the file system, starting with <code>/mnt/</code>.</p>
   * @public
   */
  LocalMountPath: string | undefined;

  /**
   * <p>The configuration for how your function accesses data on an Amazon S3 file system. Valid only when the file system access point ARN is an Amazon S3 Files access point. If you specify a different access point type (for example, Amazon Elastic File System), the operation returns an <code>InvalidParameterException</code>.</p>
   * @public
   */
  S3FilesConfig?: S3FilesConfig | undefined;
}

/**
 * <p>Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.</p>
 * @public
 */
export interface ImageConfig {
  /**
   * <p>Specifies the entry point to their application, which is typically the location of the runtime executable.</p>
   * @public
   */
  EntryPoint?: string[] | undefined;

  /**
   * <p>Specifies parameters that you want to pass in with ENTRYPOINT.</p>
   * @public
   */
  Command?: string[] | undefined;

  /**
   * <p>Specifies the working directory.</p>
   * @public
   */
  WorkingDirectory?: string | undefined;
}

/**
 * <p>The function's Amazon CloudWatch Logs configuration settings.</p>
 * @public
 */
export interface LoggingConfig {
  /**
   * <p>The format in which Lambda sends your function's application and system logs to CloudWatch. Select between plain text and structured JSON.</p>
   * @public
   */
  LogFormat?: LogFormat | undefined;

  /**
   * <p>Set this property to filter the application logs for your function that Lambda sends to CloudWatch. Lambda only sends application logs at the selected level of detail and lower, where <code>TRACE</code> is the highest level and <code>FATAL</code> is the lowest.</p>
   * @public
   */
  ApplicationLogLevel?: ApplicationLogLevel | undefined;

  /**
   * <p>Set this property to filter the system logs for your function that Lambda sends to CloudWatch. Lambda only sends system logs at the selected level of detail and lower, where <code>DEBUG</code> is the highest level and <code>WARN</code> is the lowest.</p>
   * @public
   */
  SystemLogLevel?: SystemLogLevel | undefined;

  /**
   * <p>The name of the Amazon CloudWatch log group the function sends logs to. By default, Lambda functions send logs to a default log group named <code>/aws/lambda/&lt;function name&gt;</code>. To use a different log group, enter an existing log group or enter a new log group name.</p>
   * @public
   */
  LogGroup?: string | undefined;
}

/**
 * <p>The customer-managed runtime configuration for your function. Specifies the customer-managed runtime and the runtime alias that your function uses.</p>
 * @public
 */
export interface FunctionRuntimeConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of the customer-managed runtime that your function uses.</p>
   * @public
   */
  RuntimeArn: string | undefined;

  /**
   * <p>The name of the customer-managed runtime alias that your function uses. A runtime alias is a name that points to a runtime version.</p>
   * @public
   */
  RuntimeAlias: string | undefined;
}

/**
 * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.</p>
 * @public
 */
export interface SnapStart {
  /**
   * <p>Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.</p>
   * @public
   */
  ApplyOn?: SnapStartApplyOn | undefined;
}

/**
 * <p>Specifies the tenant isolation mode configuration for a Lambda function. This allows you to configure specific tenant isolation strategies for your function invocations. Tenant isolation configuration cannot be modified after function creation.</p>
 * @public
 */
export interface TenancyConfig {
  /**
   * <p>Tenant isolation mode allows for invocation to be sent to a corresponding execution environment dedicated to a specific tenant ID.</p>
   * @public
   */
  TenantIsolationMode: TenantIsolationMode | undefined;
}

/**
 * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.</p>
 * @public
 */
export interface TracingConfig {
  /**
   * <p>The tracing mode.</p>
   * @public
   */
  Mode?: TracingMode | undefined;
}

/**
 * <p>The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.</p>
 * @public
 */
export interface VpcConfig {
  /**
   * <p>A list of VPC subnet IDs.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>A list of VPC security group IDs.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets.</p>
   * @public
   */
  Ipv6AllowedForDualStack?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateFunctionRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The identifier of the function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html"> runtime</a>. Runtime is required if the deployment package is a .zip file archive. Specifying a runtime results in an error if you're deploying a function using a container image.</p> <p>The following list includes deprecated runtimes. Lambda blocks creating new functions and updating existing functions shortly after each runtime is deprecated. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  Runtime?: Runtime | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the function's execution role.</p>
   * @public
   */
  Role: string | undefined;

  /**
   * <p>The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.</p>
   * @public
   */
  Handler?: string | undefined;

  /**
   * <p>The code for the function.</p>
   * @public
   */
  Code: FunctionCode | undefined;

  /**
   * <p>A description of the function.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds, and the maximum allowed value is 1,800 seconds. For functions using Lambda Managed Instances, asynchronous invocations and event source mapping invocations (except Amazon MQ and Amazon DocumentDB) support a maximum allowed value of 5,400 seconds (90 minutes). For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.</p>
   * @public
   */
  Timeout?: number | undefined;

  /**
   * <p>The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.</p>
   * @public
   */
  MemorySize?: number | undefined;

  /**
   * <p>Set to true to publish the first version of the function during creation.</p>
   * @public
   */
  Publish?: boolean | undefined;

  /**
   * <p>Specifies where to publish the function version or configuration.</p>
   * @public
   */
  PublishTo?: FunctionVersionLatestPublished | undefined;

  /**
   * <p>For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.</p>
   * @public
   */
  VpcConfig?: VpcConfig | undefined;

  /**
   * <p>The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.</p>
   * @public
   */
  PackageType?: PackageType | undefined;

  /**
   * <p>A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.</p>
   * @public
   */
  DeadLetterConfig?: DeadLetterConfig | undefined;

  /**
   * <p>Environment variables that are accessible from function code during execution.</p>
   * @public
   */
  Environment?: Environment | undefined;

  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt the following resources:</p> <ul> <li> <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption">environment variables</a>.</p> </li> <li> <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html">Lambda SnapStart</a> snapshots.</p> </li> <li> <p>When used with <code>SourceKMSKeyArn</code>, the unzipped version of the .zip deployment package that's used for function invocations. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/encrypt-zip-package.html#enable-zip-custom-encryption"> Specifying a customer managed key for Lambda</a>.</p> </li> <li> <p>The optimized version of the container image that's used for function invocations. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-lifecycle">Function lifecycle</a>.</p> </li> </ul> <p>If you don't provide a customer managed key, Lambda uses an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-owned-cmk">Amazon Web Services owned key</a> or an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed key</a>.</p>
   * @public
   */
  KMSKeyArn?: string | undefined;

  /**
   * <p>Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.</p>
   * @public
   */
  TracingConfig?: TracingConfig | undefined;

  /**
   * <p>A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function's execution environment. Specify each layer by its ARN, including the version.</p>
   * @public
   */
  Layers?: string[] | undefined;

  /**
   * <p>Connection settings for an Amazon EFS file system or an Amazon S3 Files file system.</p>
   * @public
   */
  FileSystemConfigs?: FileSystemConfig[] | undefined;

  /**
   * <p>To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.</p>
   * @public
   */
  CodeSigningConfigArn?: string | undefined;

  /**
   * <p>Container image <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">configuration values</a> that override the values in the container image Dockerfile.</p>
   * @public
   */
  ImageConfig?: ImageConfig | undefined;

  /**
   * <p>The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.</p>
   * @public
   */
  Architectures?: Architecture[] | undefined;

  /**
   * <p>The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB. For functions that use <code>AcceleratorConfig</code>, the maximum is 32,768 MB. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-ephemeral-storage">Configuring ephemeral storage (console)</a>.</p>
   * @public
   */
  EphemeralStorage?: EphemeralStorage | undefined;

  /**
   * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.</p>
   * @public
   */
  SnapStart?: SnapStart | undefined;

  /**
   * <p>The function's Amazon CloudWatch Logs configuration settings.</p>
   * @public
   */
  LoggingConfig?: LoggingConfig | undefined;

  /**
   * <p>Configuration for multi-tenant applications that use Lambda functions. Defines tenant isolation settings and resource allocations. Required for functions supporting multiple tenants.</p>
   * @public
   */
  TenancyConfig?: TenancyConfig | undefined;

  /**
   * <p>Configuration for the capacity provider that manages compute resources for Lambda functions.</p>
   * @public
   */
  CapacityProviderConfig?: CapacityProviderConfig | undefined;

  /**
   * <p>Configuration settings for durable functions. Enables creating functions with durability that can remember their state and continue execution even after interruptions.</p>
   * @public
   */
  DurableConfig?: DurableConfig | undefined;

  /**
   * <p>The customer-managed runtime configuration for your function. Specifies the customer-managed runtime and the runtime alias that your function uses.</p>
   * @public
   */
  RuntimeConfig?: FunctionRuntimeConfig | undefined;

  /**
   * <p>The accelerator resource settings for a Lambda execution environment.</p>
   * @public
   */
  AcceleratorConfig?: AcceleratorConfig | undefined;
}

/**
 * <p>Error messages for environment variables that couldn't be applied.</p>
 * @public
 */
export interface EnvironmentError {
  /**
   * <p>The error code.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The error message.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>The results of an operation to update or read environment variables. If the operation succeeds, the response contains the environment variables. If it fails, the response contains details about the error.</p>
 * @public
 */
export interface EnvironmentResponse {
  /**
   * <p>Environment variable key-value pairs. Omitted from CloudTrail logs.</p>
   * @public
   */
  Variables?: Record<string, string> | undefined;

  /**
   * <p>Error messages for environment variables that couldn't be applied.</p>
   * @public
   */
  Error?: EnvironmentError | undefined;
}

/**
 * <p>Error response to <code>GetFunctionConfiguration</code>.</p>
 * @public
 */
export interface ImageConfigError {
  /**
   * <p>Error code.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>Error message.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>Response to a <code>GetFunctionConfiguration</code> request.</p>
 * @public
 */
export interface ImageConfigResponse {
  /**
   * <p>Configuration values that override the container image Dockerfile.</p>
   * @public
   */
  ImageConfig?: ImageConfig | undefined;

  /**
   * <p>Error response to <code>GetFunctionConfiguration</code>.</p>
   * @public
   */
  Error?: ImageConfigError | undefined;
}

/**
 * <p>An <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.</p>
 * @public
 */
export interface Layer {
  /**
   * <p>The Amazon Resource Name (ARN) of the function layer.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The size of the layer archive in bytes.</p>
   * @public
   */
  CodeSize?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for a signing profile version.</p>
   * @public
   */
  SigningProfileVersionArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of a signing job.</p>
   * @public
   */
  SigningJobArn?: string | undefined;
}

/**
 * <p>Any error returned when the runtime version information for the function could not be retrieved.</p>
 * @public
 */
export interface RuntimeVersionError {
  /**
   * <p>The error code.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The error message.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>The ARN of the runtime and any errors that occured.</p>
 * @public
 */
export interface RuntimeVersionConfig {
  /**
   * <p>The ARN of the runtime version you want the function to use.</p>
   * @public
   */
  RuntimeVersionArn?: string | undefined;

  /**
   * <p>Error response when Lambda is unable to retrieve the runtime version for a function.</p>
   * @public
   */
  Error?: RuntimeVersionError | undefined;
}

/**
 * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.</p>
 * @public
 */
export interface SnapStartResponse {
  /**
   * <p>When set to <code>PublishedVersions</code>, Lambda creates a snapshot of the execution environment when you publish a function version.</p>
   * @public
   */
  ApplyOn?: SnapStartApplyOn | undefined;

  /**
   * <p>When you provide a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">qualified Amazon Resource Name (ARN)</a>, this response element indicates whether SnapStart is activated for the specified function version.</p>
   * @public
   */
  OptimizationStatus?: SnapStartOptimizationStatus | undefined;
}

/**
 * <p>The function's X-Ray tracing configuration.</p>
 * @public
 */
export interface TracingConfigResponse {
  /**
   * <p>The tracing mode.</p>
   * @public
   */
  Mode?: TracingMode | undefined;
}

/**
 * <p>The VPC security groups and subnets that are attached to a Lambda function.</p>
 * @public
 */
export interface VpcConfigResponse {
  /**
   * <p>A list of VPC subnet IDs.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>A list of VPC security group IDs.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The ID of the VPC.</p>
   * @public
   */
  VpcId?: string | undefined;

  /**
   * <p>Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets.</p>
   * @public
   */
  Ipv6AllowedForDualStack?: boolean | undefined;
}

/**
 * <p>Details about a function's configuration.</p>
 * @public
 */
export interface FunctionConfiguration {
  /**
   * <p>The name of the function.</p>
   * @public
   */
  FunctionName?: string | undefined;

  /**
   * <p>The function's Amazon Resource Name (ARN).</p>
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * <p>The identifier of the function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html"> runtime</a>. Runtime is required if the deployment package is a .zip file archive. Specifying a runtime results in an error if you're deploying a function using a container image.</p> <p>The following list includes deprecated runtimes. Lambda blocks creating new functions and updating existing functions shortly after each runtime is deprecated. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  Runtime?: Runtime | undefined;

  /**
   * <p>The function's execution role.</p>
   * @public
   */
  Role?: string | undefined;

  /**
   * <p>The function that Lambda calls to begin running your function.</p>
   * @public
   */
  Handler?: string | undefined;

  /**
   * <p>The size of the function's deployment package, in bytes.</p>
   * @public
   */
  CodeSize?: number | undefined;

  /**
   * <p>The function's description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The amount of time in seconds that Lambda allows a function to run before stopping it.</p>
   * @public
   */
  Timeout?: number | undefined;

  /**
   * <p>The amount of memory available to the function at runtime.</p>
   * @public
   */
  MemorySize?: number | undefined;

  /**
   * <p>The date and time that the function was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  LastModified?: string | undefined;

  /**
   * <p>The SHA256 hash of the function's deployment package.</p>
   * @public
   */
  CodeSha256?: string | undefined;

  /**
   * <p>The version of the Lambda function.</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>The function's networking configuration.</p>
   * @public
   */
  VpcConfig?: VpcConfigResponse | undefined;

  /**
   * <p>The function's dead letter queue.</p>
   * @public
   */
  DeadLetterConfig?: DeadLetterConfig | undefined;

  /**
   * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">environment variables</a>. Omitted from CloudTrail logs.</p>
   * @public
   */
  Environment?: EnvironmentResponse | undefined;

  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt the following resources:</p> <ul> <li> <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption">environment variables</a>.</p> </li> <li> <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html">Lambda SnapStart</a> snapshots.</p> </li> <li> <p>When used with <code>SourceKMSKeyArn</code>, the unzipped version of the .zip deployment package that's used for function invocations. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/encrypt-zip-package.html#enable-zip-custom-encryption"> Specifying a customer managed key for Lambda</a>.</p> </li> <li> <p>The optimized version of the container image that's used for function invocations. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-lifecycle">Function lifecycle</a>.</p> </li> </ul> <p>If you don't provide a customer managed key, Lambda uses an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-owned-cmk">Amazon Web Services owned key</a> or an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed key</a>.</p>
   * @public
   */
  KMSKeyArn?: string | undefined;

  /**
   * <p>The function's X-Ray tracing configuration.</p>
   * @public
   */
  TracingConfig?: TracingConfigResponse | undefined;

  /**
   * <p>For Lambda@Edge functions, the ARN of the main function.</p>
   * @public
   */
  MasterArn?: string | undefined;

  /**
   * <p>The latest updated revision of the function or alias.</p>
   * @public
   */
  RevisionId?: string | undefined;

  /**
   * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">layers</a>.</p>
   * @public
   */
  Layers?: Layer[] | undefined;

  /**
   * <p>The current state of the function. When the state is <code>Inactive</code>, you can reactivate the function by invoking it.</p>
   * @public
   */
  State?: State | undefined;

  /**
   * <p>The reason for the function's current state.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The reason code for the function's current state. When the code is <code>Creating</code>, you can't invoke or modify the function.</p>
   * @public
   */
  StateReasonCode?: StateReasonCode | undefined;

  /**
   * <p>The status of the last update that was performed on the function. This is first set to <code>Successful</code> after function creation completes.</p>
   * @public
   */
  LastUpdateStatus?: LastUpdateStatus | undefined;

  /**
   * <p>The reason for the last update that was performed on the function.</p>
   * @public
   */
  LastUpdateStatusReason?: string | undefined;

  /**
   * <p>The reason code for the last update that was performed on the function.</p>
   * @public
   */
  LastUpdateStatusReasonCode?: LastUpdateStatusReasonCode | undefined;

  /**
   * <p>Connection settings for an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a> or an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon S3 file system</a>.</p>
   * @public
   */
  FileSystemConfigs?: FileSystemConfig[] | undefined;

  /**
   * <p>The ARN of the signing profile version.</p>
   * @public
   */
  SigningProfileVersionArn?: string | undefined;

  /**
   * <p>The ARN of the signing job.</p>
   * @public
   */
  SigningJobArn?: string | undefined;

  /**
   * <p>The type of deployment package. Set to <code>Image</code> for container image and set <code>Zip</code> for .zip file archive.</p>
   * @public
   */
  PackageType?: PackageType | undefined;

  /**
   * <p>The function's image configuration values.</p>
   * @public
   */
  ImageConfigResponse?: ImageConfigResponse | undefined;

  /**
   * <p>The instruction set architecture that the function supports. Architecture is a string array with one of the valid values. The default architecture value is <code>x86_64</code>.</p>
   * @public
   */
  Architectures?: Architecture[] | undefined;

  /**
   * <p>The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB. For functions that use <code>AcceleratorConfig</code>, the maximum is 32,768 MB. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-ephemeral-storage">Configuring ephemeral storage (console)</a>.</p>
   * @public
   */
  EphemeralStorage?: EphemeralStorage | undefined;

  /**
   * <p>Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Improving startup performance with Lambda SnapStart</a>.</p>
   * @public
   */
  SnapStart?: SnapStartResponse | undefined;

  /**
   * <p>The ARN of the runtime and any errors that occured.</p>
   * @public
   */
  RuntimeVersionConfig?: RuntimeVersionConfig | undefined;

  /**
   * <p>The function's Amazon CloudWatch Logs configuration settings.</p>
   * @public
   */
  LoggingConfig?: LoggingConfig | undefined;

  /**
   * <p>The function's tenant isolation configuration settings. Determines whether the Lambda function runs on a shared or dedicated infrastructure per unique tenant.</p>
   * @public
   */
  TenancyConfig?: TenancyConfig | undefined;

  /**
   * <p>Configuration for the capacity provider that manages compute resources for Lambda functions.</p>
   * @public
   */
  CapacityProviderConfig?: CapacityProviderConfig | undefined;

  /**
   * <p>The SHA256 hash of the function configuration.</p>
   * @public
   */
  ConfigSha256?: string | undefined;

  /**
   * <p>The function's durable execution configuration settings, if the function is configured for durability.</p>
   * @public
   */
  DurableConfig?: DurableConfig | undefined;

  /**
   * <p>The customer-managed runtime configuration for your function. Specifies the customer-managed runtime and the runtime alias that your function uses.</p>
   * @public
   */
  RuntimeConfig?: FunctionRuntimeConfig | undefined;

  /**
   * <p>The accelerator resource settings for a Lambda execution environment.</p>
   * @public
   */
  AcceleratorConfig?: AcceleratorConfig | undefined;
}

/**
 * <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.</p>
 * @public
 */
export interface Cors {
  /**
   * <p>Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.</p>
   * @public
   */
  AllowCredentials?: boolean | undefined;

  /**
   * <p>The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.</p>
   * @public
   */
  AllowHeaders?: string[] | undefined;

  /**
   * <p>The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).</p>
   * @public
   */
  AllowMethods?: string[] | undefined;

  /**
   * <p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>
   * @public
   */
  AllowOrigins?: string[] | undefined;

  /**
   * <p>The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.</p>
   * @public
   */
  ExposeHeaders?: string[] | undefined;

  /**
   * <p>The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.</p>
   * @public
   */
  MaxAge?: number | undefined;
}

/**
 * @public
 */
export interface CreateFunctionUrlConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Control access to Lambda function URLs</a>.</p>
   * @public
   */
  AuthType: FunctionUrlAuthType | undefined;

  /**
   * <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.</p>
   * @public
   */
  Cors?: Cors | undefined;

  /**
   * <p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 200 MB.</p> </li> </ul>
   * @public
   */
  InvokeMode?: InvokeMode | undefined;
}

/**
 * @public
 */
export interface CreateFunctionUrlConfigResponse {
  /**
   * <p>The HTTP URL endpoint for your function.</p>
   * @public
   */
  FunctionUrl: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of your function.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Control access to Lambda function URLs</a>.</p>
   * @public
   */
  AuthType: FunctionUrlAuthType | undefined;

  /**
   * <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.</p>
   * @public
   */
  Cors?: Cors | undefined;

  /**
   * <p>When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  CreationTime: string | undefined;

  /**
   * <p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 200 MB.</p> </li> </ul>
   * @public
   */
  InvokeMode?: InvokeMode | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionCodeSigningConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionConcurrencyRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionUrlConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version or alias to get details about a published version of the function.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * <p>Contains details about an error that occurred when Lambda attempted to retrieve a function's deployment package.</p>
 * @public
 */
export interface FunctionCodeLocationError {
  /**
   * <p>The error code that identifies why Lambda failed to retrieve the deployment package.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The human-readable message that describes why Lambda failed to retrieve the deployment package.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>Details about the resolved Amazon S3 object that contains a function's deployment package.</p>
 * @public
 */
export interface ResolvedS3Object {
  /**
   * <p>The Amazon S3 bucket that contains the deployment package.</p>
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * <p>The Amazon S3 key of the deployment package.</p>
   * @public
   */
  S3Key?: string | undefined;

  /**
   * <p>The version of the deployment package object.</p>
   * @public
   */
  S3ObjectVersion?: string | undefined;
}

/**
 * <p>Details about a function's deployment package.</p>
 * @public
 */
export interface FunctionCodeLocation {
  /**
   * <p>The service that's hosting the file.</p>
   * @public
   */
  RepositoryType?: string | undefined;

  /**
   * <p>A presigned URL that you can use to download the deployment package.</p>
   * @public
   */
  Location?: string | undefined;

  /**
   * <p>URI of a container image in the Amazon ECR registry.</p>
   * @public
   */
  ImageUri?: string | undefined;

  /**
   * <p>The resolved URI for the image.</p>
   * @public
   */
  ResolvedImageUri?: string | undefined;

  /**
   * <p>The resolved Amazon S3 object that contains the deployment package.</p>
   * @public
   */
  ResolvedS3Object?: ResolvedS3Object | undefined;

  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's .zip deployment package. If you don't provide a customer managed key, Lambda uses an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-owned-cmk">Amazon Web Services owned key</a>.</p>
   * @public
   */
  SourceKMSKeyArn?: string | undefined;

  /**
   * <p>An object that contains details about an error related to function deployment package retrieval.</p>
   * @public
   */
  Error?: FunctionCodeLocationError | undefined;
}

/**
 * @public
 */
export interface Concurrency {
  /**
   * <p>The number of concurrent executions that are reserved for this function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html">Managing Lambda reserved concurrency</a>.</p>
   * @public
   */
  ReservedConcurrentExecutions?: number | undefined;
}

/**
 * <p>An object that contains details about an error related to retrieving tags.</p>
 * @public
 */
export interface TagsError {
  /**
   * <p>The error code.</p>
   * @public
   */
  ErrorCode: string | undefined;

  /**
   * <p>The error message.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionResponse {
  /**
   * <p>The configuration of the function or version.</p>
   * @public
   */
  Configuration?: FunctionConfiguration | undefined;

  /**
   * <p>The deployment package of the function or version.</p>
   * @public
   */
  Code?: FunctionCodeLocation | undefined;

  /**
   * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a>. Lambda returns tag data only if you have explicit allow permissions for <a href="https://docs.aws.amazon.com/lambda/latest/api/API_ListTags.html">lambda:ListTags</a>.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>An object that contains details about an error related to retrieving tags.</p>
   * @public
   */
  TagsError?: TagsError | undefined;

  /**
   * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/concurrent-executions.html">reserved concurrency</a>.</p>
   * @public
   */
  Concurrency?: Concurrency | undefined;
}

/**
 * @public
 */
export interface GetFunctionCodeSigningConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionCodeSigningConfigResponse {
  /**
   * <p>The The Amazon Resource Name (ARN) of the code signing configuration.</p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;

  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionConcurrencyRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionConcurrencyResponse {
  /**
   * <p>The number of simultaneous executions that are reserved for the function.</p>
   * @public
   */
  ReservedConcurrentExecutions?: number | undefined;
}

/**
 * @public
 */
export interface GetFunctionConfigurationRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version or alias to get details about a published version of the function.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionRecursionConfigRequest {
  /**
   * <p>The name of the function.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionRecursionConfigResponse {
  /**
   * <p>If your function's recursive loop detection configuration is <code>Allow</code>, Lambda doesn't take any action when it detects your function being invoked as part of a recursive loop.</p> <p>If your function's recursive loop detection configuration is <code>Terminate</code>, Lambda stops your function being invoked and notifies you when it detects your function being invoked as part of a recursive loop.</p> <p>By default, Lambda sets your function's configuration to <code>Terminate</code>. You can update this configuration using the <a>PutFunctionRecursionConfig</a> action.</p>
   * @public
   */
  RecursiveLoop?: RecursiveLoop | undefined;
}

/**
 * @public
 */
export interface GetFunctionScalingConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version or alias to get the scaling configuration for a published version of the function.</p>
   * @public
   */
  Qualifier: string | undefined;
}

/**
 * <p>Configuration that defines the scaling behavior for a Lambda Managed Instances function, including the minimum and maximum number of execution environments that can be provisioned.</p>
 * @public
 */
export interface FunctionScalingConfig {
  /**
   * <p>The minimum number of execution environments to maintain for the function.</p>
   * @public
   */
  MinExecutionEnvironments?: number | undefined;

  /**
   * <p>The maximum number of execution environments that can be provisioned for the function.</p>
   * @public
   */
  MaxExecutionEnvironments?: number | undefined;
}

/**
 * @public
 */
export interface GetFunctionScalingConfigResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the function.</p>
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * <p>The scaling configuration that is currently applied to the function. This represents the actual scaling settings in effect.</p>
   * @public
   */
  AppliedFunctionScalingConfig?: FunctionScalingConfig | undefined;

  /**
   * <p>The scaling configuration that was requested for the function.</p>
   * @public
   */
  RequestedFunctionScalingConfig?: FunctionScalingConfig | undefined;
}

/**
 * @public
 */
export interface GetFunctionUrlConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionUrlConfigResponse {
  /**
   * <p>The HTTP URL endpoint for your function.</p>
   * @public
   */
  FunctionUrl: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of your function.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Control access to Lambda function URLs</a>.</p>
   * @public
   */
  AuthType: FunctionUrlAuthType | undefined;

  /**
   * <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.</p>
   * @public
   */
  Cors?: Cors | undefined;

  /**
   * <p>When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  CreationTime: string | undefined;

  /**
   * <p>When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  LastModifiedTime: string | undefined;

  /**
   * <p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 200 MB.</p> </li> </ul>
   * @public
   */
  InvokeMode?: InvokeMode | undefined;
}

/**
 * @public
 */
export interface GetPolicyRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version or alias to get the policy for that resource.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface GetPolicyResponse {
  /**
   * <p>The resource-based policy.</p>
   * @public
   */
  Policy?: string | undefined;

  /**
   * <p>A unique identifier for the current revision of the policy.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface GetRuntimeManagementConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version of the function. This can be <code>$LATEST</code> or a published version number. If no value is specified, the configuration for the <code>$LATEST</code> version is returned.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface GetRuntimeManagementConfigResponse {
  /**
   * <p>The current runtime update mode of the function.</p>
   * @public
   */
  UpdateRuntimeOn?: UpdateRuntimeOn | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of your function.</p>
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * <p>The ARN of the runtime the function is configured to use. If the runtime update mode is <b>Manual</b>, the ARN is returned, otherwise <code>null</code> is returned.</p>
   * @public
   */
  RuntimeVersionArn?: string | undefined;
}

/**
 * @public
 */
export interface InvocationRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Choose from the following options.</p> <ul> <li> <p> <code>RequestResponse</code> (default) – Invoke the function synchronously. Keep the connection open until the function returns a response or times out. The API response includes the function response and additional data.</p> </li> <li> <p> <code>Event</code> – Invoke the function asynchronously. Send events that fail multiple times to the function's dead-letter queue (if one is configured). The API response only includes a status code.</p> </li> <li> <p> <code>DryRun</code> – Validate parameter values and verify that the user or role has permission to invoke the function.</p> </li> </ul>
   * @public
   */
  InvocationType?: InvocationType | undefined;

  /**
   * <p>Set to <code>Tail</code> to include the execution log in the response. Applies to synchronously invoked functions only.</p>
   * @public
   */
  LogType?: LogType | undefined;

  /**
   * <p>Up to 3,583 bytes of base64-encoded data about the invoking client to pass to the function in the context object. Lambda passes the <code>ClientContext</code> object to your function for synchronous invocations only.</p> <p> <code>ClientContext</code> is logged to CloudTrail if you turn on data events.</p>
   * @public
   */
  ClientContext?: string | undefined;

  /**
   * <p>A unique name for the durable execution. If you invoke a durable function using a name that already exists with the same payload, Lambda returns the existing execution instead of creating a duplicate. If the payload differs, Lambda returns a <code>DurableExecutionAlreadyStartedException</code> error.</p> <p>If not specified, Lambda generates a unique identifier automatically. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-execution-idempotency.html#durable-idempotency-execution-names">Execution names</a>.</p>
   * @public
   */
  DurableExecutionName?: string | undefined;

  /**
   * <p>The JSON that you want to provide to your Lambda function as input. The maximum payload size is 6 MB for synchronous invocations and 1 MB for asynchronous invocations.</p> <p>You can enter the JSON directly. For example, <code>--payload '\{ "key": "value" \}'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>
   * @public
   */
  Payload?: Uint8Array | undefined;

  /**
   * <p>Specify a version or alias to invoke a published version of the function.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>The identifier of the tenant in a multi-tenant Lambda function.</p>
   * @public
   */
  TenantId?: string | undefined;
}

/**
 * @public
 */
export interface InvocationResponse {
  /**
   * <p>The HTTP status code is in the 200 range for a successful request. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>Event</code> invocation type, this status code is 202. For the <code>DryRun</code> invocation type, the status code is 204.</p>
   * @public
   */
  StatusCode?: number | undefined;

  /**
   * <p>If present, indicates that an error occurred during function execution. Details about the error are included in the response payload.</p>
   * @public
   */
  FunctionError?: string | undefined;

  /**
   * <p>The last 4 KB of the execution log, which is base64-encoded.</p>
   * @public
   */
  LogResult?: string | undefined;

  /**
   * <p>The response from the function, or an error object.</p>
   * @public
   */
  Payload?: Uint8Array | undefined;

  /**
   * <p>The version of the function that executed. When you invoke a function with an alias, this indicates which version the alias resolved to.</p>
   * @public
   */
  ExecutedVersion?: string | undefined;

  /**
   * <p>The ARN of the durable execution that was started. This is returned when invoking a durable function and provides a unique identifier for tracking the execution.</p>
   * @public
   */
  DurableExecutionArn?: string | undefined;
}

/**
 * @deprecated deprecated.
 * @public
 */
export interface InvokeAsyncRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The JSON that you want to provide to your Lambda function as input.</p>
   * @public
   */
  InvokeArgs: StreamingBlobTypes | undefined;
}

/**
 * <p>A success response (<code>202 Accepted</code>) indicates that the request is queued for invocation.</p>
 *
 * @deprecated deprecated.
 * @public
 */
export interface InvokeAsyncResponse {
  /**
   * <p>The status code.</p>
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface InvokeWithResponseStreamRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Set to <code>Tail</code> to include the execution log in the response. Applies to synchronously invoked functions only.</p>
   * @public
   */
  LogType?: LogType | undefined;

  /**
   * <p>Up to 3,583 bytes of base64-encoded data about the invoking client to pass to the function in the context object.</p> <p> <code>ClientContext</code> is logged to CloudTrail if you turn on data events.</p>
   * @public
   */
  ClientContext?: string | undefined;

  /**
   * <p>The alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload '\{ "key": "value" \}'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>
   * @public
   */
  Payload?: Uint8Array | undefined;

  /**
   * <p>The identifier of the tenant in a multi-tenant Lambda function.</p>
   * @public
   */
  TenantId?: string | undefined;

  /**
   * <p>Use one of the following options:</p> <ul> <li> <p> <code>RequestResponse</code> (default) – Invoke the function synchronously. Keep the connection open until the function returns a response or times out. The API operation response includes the function response and additional data.</p> </li> <li> <p> <code>DryRun</code> – Validate parameter values and verify that the IAM user or role has permission to invoke the function.</p> </li> </ul>
   * @public
   */
  InvocationType?: ResponseStreamingInvocationType | undefined;
}

/**
 * <p>A response confirming that the event stream is complete.</p>
 * @public
 */
export interface InvokeWithResponseStreamCompleteEvent {
  /**
   * <p>An error code.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The details of any returned error.</p>
   * @public
   */
  ErrorDetails?: string | undefined;

  /**
   * <p>The last 4 KB of the execution log, which is base64-encoded.</p>
   * @public
   */
  LogResult?: string | undefined;
}

/**
 * <p>A chunk of the streamed response payload.</p>
 * @public
 */
export interface InvokeResponseStreamUpdate {
  /**
   * <p>Data returned by your Lambda function.</p>
   * @public
   */
  Payload?: Uint8Array | undefined;
}

/**
 * <p>An object that includes a chunk of the response payload. When the stream has ended, Lambda includes a <code>InvokeComplete</code> object.</p>
 * @public
 */
export type InvokeWithResponseStreamResponseEvent =
  | InvokeWithResponseStreamResponseEvent.InvokeCompleteMember
  | InvokeWithResponseStreamResponseEvent.PayloadChunkMember
  | InvokeWithResponseStreamResponseEvent.$UnknownMember;

/**
 * @public
 */
export namespace InvokeWithResponseStreamResponseEvent {
  /**
   * <p>A chunk of the streamed response payload.</p>
   * @public
   */
  export interface PayloadChunkMember {
    PayloadChunk: InvokeResponseStreamUpdate;
    InvokeComplete?: never;
    $unknown?: never;
  }

  /**
   * <p>An object that's returned when the stream has ended and all the payload chunks have been returned.</p>
   * @public
   */
  export interface InvokeCompleteMember {
    PayloadChunk?: never;
    InvokeComplete: InvokeWithResponseStreamCompleteEvent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    PayloadChunk?: never;
    InvokeComplete?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    PayloadChunk: (value: InvokeResponseStreamUpdate) => T;
    InvokeComplete: (value: InvokeWithResponseStreamCompleteEvent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface InvokeWithResponseStreamResponse {
  /**
   * <p>For a successful request, the HTTP status code is in the 200 range. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>DryRun</code> invocation type, this status code is 204.</p>
   * @public
   */
  StatusCode?: number | undefined;

  /**
   * <p>The version of the function that executed. When you invoke a function with an alias, this indicates which version the alias resolved to.</p>
   * @public
   */
  ExecutedVersion?: string | undefined;

  /**
   * <p>The stream of response payloads.</p>
   * @public
   */
  EventStream?: AsyncIterable<InvokeWithResponseStreamResponseEvent> | undefined;

  /**
   * <p>The type of data the stream is returning.</p>
   * @public
   */
  ResponseStreamContentType?: string | undefined;
}

/**
 * @public
 */
export interface ListDurableExecutionsByFunctionRequest {
  /**
   * <p>The name or ARN of the Lambda function. You can specify a function name, a partial ARN, or a full ARN.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The function version to filter executions by. If you don't specify a qualifier, this operation returns executions across all versions of the Lambda function.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>Filter executions by name. Only executions with names that matches this string are returned.</p>
   * @public
   */
  DurableExecutionName?: string | undefined;

  /**
   * <p>Filters the executions by status. Specify one of the following values:</p> <ul> <li> <p> <code>RUNNING</code> – The execution is running or waiting for pending operations to complete.</p> </li> <li> <p> <code>PAUSING</code> – The execution is waiting for an in-progress invocation to reach its next checkpoint before it pauses.</p> </li> <li> <p> <code>PAUSED</code> – The execution is paused, and Lambda doesn't invoke your function.</p> </li> <li> <p> <code>SUCCEEDED</code> – The execution completed successfully.</p> </li> <li> <p> <code>FAILED</code> – The execution completed with an error.</p> </li> <li> <p> <code>TIMED_OUT</code> – The execution exceeded its execution timeout.</p> </li> <li> <p> <code>STOPPED</code> – A <code>StopDurableExecution</code> request stopped the execution.</p> </li> <li> <p> <code>DELETING</code> – A <code>DeleteDurableExecution</code> request is deleting the execution and its data.</p> </li> </ul>
   * @public
   */
  Statuses?: ExecutionStatus[] | undefined;

  /**
   * <p>Filter executions that started after this timestamp (ISO 8601 format).</p>
   * @public
   */
  StartedAfter?: Date | undefined;

  /**
   * <p>Filter executions that started before this timestamp (ISO 8601 format).</p>
   * @public
   */
  StartedBefore?: Date | undefined;

  /**
   * <p>Set to true to return results in chronological order (oldest first). Default is false.</p>
   * @public
   */
  ReverseOrder?: boolean | undefined;

  /**
   * <p>Pagination token from a previous request to continue retrieving results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Maximum number of executions to return (1-1000). Default is 100.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Information about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable execution</a>.</p>
 * @public
 */
export interface Execution {
  /**
   * <p>The Amazon Resource Name (ARN) of the durable execution, if this execution is a durable execution.</p>
   * @public
   */
  DurableExecutionArn: string | undefined;

  /**
   * <p>The unique name of the durable execution, if one was provided when the execution was started.</p>
   * @public
   */
  DurableExecutionName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda function.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>The current status of the durable execution.</p>
   * @public
   */
  Status: ExecutionStatus | undefined;

  /**
   * <p>The date and time when the durable execution started, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  StartTimestamp: Date | undefined;

  /**
   * <p>The date and time when the durable execution ended, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  EndTimestamp?: Date | undefined;

  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that is used to encrypt your durable execution's payload data, including input, output, and error payloads.</p>
   * @public
   */
  KMSKeyArn?: string | undefined;
}

/**
 * <p>The response from the ListDurableExecutionsByFunction operation, containing a list of durable executions and pagination information.</p>
 * @public
 */
export interface ListDurableExecutionsByFunctionResponse {
  /**
   * <p>List of durable execution summaries matching the filter criteria.</p>
   * @public
   */
  DurableExecutions?: Execution[] | undefined;

  /**
   * <p>Pagination token for retrieving additional results. Present only if there are more results available.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface ListFunctionsRequest {
  /**
   * <p>For Lambda@Edge functions, the Amazon Web Services Region of the master function. For example, <code>us-east-1</code> filters the list of functions to include only Lambda@Edge functions replicated from a master function in US East (N. Virginia). If specified, you must set <code>FunctionVersion</code> to <code>ALL</code>.</p>
   * @public
   */
  MasterRegion?: string | undefined;

  /**
   * <p>Set to <code>ALL</code> to include entries for all published versions of each function.</p>
   * @public
   */
  FunctionVersion?: FunctionVersion | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of functions to return in the response. Note that <code>ListFunctions</code> returns a maximum of 50 items in each response, even if you set the number higher.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>A list of Lambda functions.</p>
 * @public
 */
export interface ListFunctionsResponse {
  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>A list of Lambda functions.</p>
   * @public
   */
  Functions?: FunctionConfiguration[] | undefined;
}

/**
 * @public
 */
export interface ListFunctionUrlConfigsRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of function URLs to return in the response. Note that <code>ListFunctionUrlConfigs</code> returns a maximum of 50 items in each response, even if you set the number higher.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Details about a Lambda function URL.</p>
 * @public
 */
export interface FunctionUrlConfig {
  /**
   * <p>The HTTP URL endpoint for your function.</p>
   * @public
   */
  FunctionUrl: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of your function.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  CreationTime: string | undefined;

  /**
   * <p>When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  LastModifiedTime: string | undefined;

  /**
   * <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.</p>
   * @public
   */
  Cors?: Cors | undefined;

  /**
   * <p>The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.</p>
   * @public
   */
  AuthType: FunctionUrlAuthType | undefined;

  /**
   * <p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 200 MB.</p> </li> </ul>
   * @public
   */
  InvokeMode?: InvokeMode | undefined;
}

/**
 * @public
 */
export interface ListFunctionUrlConfigsResponse {
  /**
   * <p>A list of function URL configurations.</p>
   * @public
   */
  FunctionUrlConfigs: FunctionUrlConfig[] | undefined;

  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface ListProvisionedConcurrencyConfigsRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Specify a number to limit the number of configurations returned.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Details about the provisioned concurrency configuration for a function alias or version.</p>
 * @public
 */
export interface ProvisionedConcurrencyConfigListItem {
  /**
   * <p>The Amazon Resource Name (ARN) of the alias or version.</p>
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * <p>The amount of provisioned concurrency requested.</p>
   * @public
   */
  RequestedProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The amount of provisioned concurrency available.</p>
   * @public
   */
  AvailableProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.</p>
   * @public
   */
  AllocatedProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The status of the allocation process.</p>
   * @public
   */
  Status?: ProvisionedConcurrencyStatusEnum | undefined;

  /**
   * <p>For failed allocations, the reason that provisioned concurrency could not be allocated.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.</p>
   * @public
   */
  LastModified?: string | undefined;
}

/**
 * @public
 */
export interface ListProvisionedConcurrencyConfigsResponse {
  /**
   * <p>A list of provisioned concurrency configurations.</p>
   * @public
   */
  ProvisionedConcurrencyConfigs?: ProvisionedConcurrencyConfigListItem[] | undefined;

  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface PutFunctionCodeSigningConfigRequest {
  /**
   * <p>The The Amazon Resource Name (ARN) of the code signing configuration.</p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;

  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface PutFunctionCodeSigningConfigResponse {
  /**
   * <p>The The Amazon Resource Name (ARN) of the code signing configuration.</p>
   * @public
   */
  CodeSigningConfigArn: string | undefined;

  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;
}

/**
 * @public
 */
export interface PutFunctionConcurrencyRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The number of simultaneous executions to reserve for the function.</p>
   * @public
   */
  ReservedConcurrentExecutions: number | undefined;
}

/**
 * @public
 */
export interface PutFunctionRecursionConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>If you set your function's recursive loop detection configuration to <code>Allow</code>, Lambda doesn't take any action when it detects your function being invoked as part of a recursive loop. We recommend that you only use this setting if your design intentionally uses a Lambda function to write data back to the same Amazon Web Services resource that invokes it.</p> <p>If you set your function's recursive loop detection configuration to <code>Terminate</code>, Lambda stops your function being invoked and notifies you when it detects your function being invoked as part of a recursive loop.</p> <p>By default, Lambda sets your function's configuration to <code>Terminate</code>.</p> <important> <p>If your design intentionally uses a Lambda function to write data back to the same Amazon Web Services resource that invokes the function, then use caution and implement suitable guard rails to prevent unexpected charges being billed to your Amazon Web Services account. To learn more about best practices for using recursive invocation patterns, see <a href="https://serverlessland.com/content/service/lambda/guides/aws-lambda-operator-guide/recursive-runaway">Recursive patterns that cause run-away Lambda functions</a> in Serverless Land.</p> </important>
   * @public
   */
  RecursiveLoop: RecursiveLoop | undefined;
}

/**
 * @public
 */
export interface PutFunctionRecursionConfigResponse {
  /**
   * <p>The status of your function's recursive loop detection configuration.</p> <p>When this value is set to <code>Allow</code>and Lambda detects your function being invoked as part of a recursive loop, it doesn't take any action.</p> <p>When this value is set to <code>Terminate</code> and Lambda detects your function being invoked as part of a recursive loop, it stops your function being invoked and notifies you. </p>
   * @public
   */
  RecursiveLoop?: RecursiveLoop | undefined;
}

/**
 * @public
 */
export interface PutFunctionScalingConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version or alias to set the scaling configuration for a published version of the function.</p>
   * @public
   */
  Qualifier: string | undefined;

  /**
   * <p>The scaling configuration to apply to the function, including minimum and maximum execution environment limits.</p>
   * @public
   */
  FunctionScalingConfig?: FunctionScalingConfig | undefined;
}

/**
 * @public
 */
export interface PutFunctionScalingConfigResponse {
  /**
   * <p>The current state of the function after applying the scaling configuration.</p>
   * @public
   */
  FunctionState?: State | undefined;
}

/**
 * @public
 */
export interface PutRuntimeManagementConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a version of the function. This can be <code>$LATEST</code> or a published version number. If no value is specified, the configuration for the <code>$LATEST</code> version is returned.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>Specify the runtime update mode.</p> <ul> <li> <p> <b>Auto (default)</b> - Automatically update to the most recent and secure runtime version using a <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase">Two-phase runtime version rollout</a>. This is the best choice for most customers to ensure they always benefit from runtime updates.</p> </li> <li> <p> <b>Function update</b> - Lambda updates the runtime of your function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.</p> </li> <li> <p> <b>Manual</b> - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback">Roll back a runtime version</a>.</p> </li> </ul>
   * @public
   */
  UpdateRuntimeOn: UpdateRuntimeOn | undefined;

  /**
   * <p>The ARN of the runtime version you want the function to use.</p> <note> <p>This is only required if you're using the <b>Manual</b> runtime update mode.</p> </note>
   * @public
   */
  RuntimeVersionArn?: string | undefined;
}

/**
 * @public
 */
export interface PutRuntimeManagementConfigResponse {
  /**
   * <p>The runtime update mode.</p>
   * @public
   */
  UpdateRuntimeOn: UpdateRuntimeOn | undefined;

  /**
   * <p>The ARN of the function</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>The ARN of the runtime the function is configured to use. If the runtime update mode is <b>manual</b>, the ARN is returned, otherwise <code>null</code> is returned.</p>
   * @public
   */
  RuntimeVersionArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionCodeRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.</p>
   * @public
   */
  ZipFile?: Uint8Array | undefined;

  /**
   * <p>An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.</p>
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * <p>The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.</p>
   * @public
   */
  S3Key?: string | undefined;

  /**
   * <p>For versioned objects, the version of the deployment package object to use.</p>
   * @public
   */
  S3ObjectVersion?: string | undefined;

  /**
   * <p>Specifies how the deployment package is stored. Valid values:</p> <ul> <li> <p> <code>COPY</code> (default) – Uploads a copy of your deployment package to Lambda.</p> </li> <li> <p> <code>REFERENCE</code> – Lambda references the deployment package from the specified Amazon S3 bucket.</p> </li> </ul>
   * @public
   */
  S3ObjectStorageMode?: S3ObjectStorageMode | undefined;

  /**
   * <p>URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.</p>
   * @public
   */
  ImageUri?: string | undefined;

  /**
   * <p>The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.</p>
   * @public
   */
  Architectures?: Architecture[] | undefined;

  /**
   * <p>Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.</p>
   * @public
   */
  Publish?: boolean | undefined;

  /**
   * <p>Specifies where to publish the function version or configuration.</p>
   * @public
   */
  PublishTo?: FunctionVersionLatestPublished | undefined;

  /**
   * <p>Set to true to validate the request parameters and access permissions without modifying the function code.</p>
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * <p>Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.</p>
   * @public
   */
  RevisionId?: string | undefined;

  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's .zip deployment package. If you don't provide a customer managed key, Lambda uses an Amazon Web Services managed key.</p>
   * @public
   */
  SourceKMSKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionConfigurationRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the function's execution role.</p>
   * @public
   */
  Role?: string | undefined;

  /**
   * <p>The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.</p>
   * @public
   */
  Handler?: string | undefined;

  /**
   * <p>A description of the function.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds, and the maximum allowed value is 1,800 seconds. For functions using Lambda Managed Instances, asynchronous invocations and event source mapping invocations (except Amazon MQ and Amazon DocumentDB) support a maximum allowed value of 5,400 seconds (90 minutes). For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.</p>
   * @public
   */
  Timeout?: number | undefined;

  /**
   * <p>The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.</p>
   * @public
   */
  MemorySize?: number | undefined;

  /**
   * <p>For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.</p>
   * @public
   */
  VpcConfig?: VpcConfig | undefined;

  /**
   * <p>Environment variables that are accessible from function code during execution.</p>
   * @public
   */
  Environment?: Environment | undefined;

  /**
   * <p>The identifier of the function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html"> runtime</a>. Runtime is required if the deployment package is a .zip file archive. Specifying a runtime results in an error if you're deploying a function using a container image.</p> <p>The following list includes deprecated runtimes. Lambda blocks creating new functions and updating existing functions shortly after each runtime is deprecated. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  Runtime?: Runtime | undefined;

  /**
   * <p>A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.</p>
   * @public
   */
  DeadLetterConfig?: DeadLetterConfig | undefined;

  /**
   * <p>The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt the following resources:</p> <ul> <li> <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption">environment variables</a>.</p> </li> <li> <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html">Lambda SnapStart</a> snapshots.</p> </li> <li> <p>When used with <code>SourceKMSKeyArn</code>, the unzipped version of the .zip deployment package that's used for function invocations. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/encrypt-zip-package.html#enable-zip-custom-encryption"> Specifying a customer managed key for Lambda</a>.</p> </li> <li> <p>The optimized version of the container image that's used for function invocations. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-lifecycle">Function lifecycle</a>.</p> </li> </ul> <p>If you don't provide a customer managed key, Lambda uses an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-owned-cmk">Amazon Web Services owned key</a> or an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed key</a>.</p>
   * @public
   */
  KMSKeyArn?: string | undefined;

  /**
   * <p>Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.</p>
   * @public
   */
  TracingConfig?: TracingConfig | undefined;

  /**
   * <p>Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.</p>
   * @public
   */
  RevisionId?: string | undefined;

  /**
   * <p>A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function's execution environment. Specify each layer by its ARN, including the version.</p>
   * @public
   */
  Layers?: string[] | undefined;

  /**
   * <p>Connection settings for an Amazon EFS file system or an Amazon S3 Files file system.</p>
   * @public
   */
  FileSystemConfigs?: FileSystemConfig[] | undefined;

  /**
   * <p> <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image configuration values</a> that override the values in the container image Docker file.</p>
   * @public
   */
  ImageConfig?: ImageConfig | undefined;

  /**
   * <p>The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB. For functions that use <code>AcceleratorConfig</code>, the maximum is 32,768 MB. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-ephemeral-storage">Configuring ephemeral storage (console)</a>.</p>
   * @public
   */
  EphemeralStorage?: EphemeralStorage | undefined;

  /**
   * <p>The function's <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.</p>
   * @public
   */
  SnapStart?: SnapStart | undefined;

  /**
   * <p>The function's Amazon CloudWatch Logs configuration settings.</p>
   * @public
   */
  LoggingConfig?: LoggingConfig | undefined;

  /**
   * <p>Configuration for the capacity provider that manages compute resources for Lambda functions.</p>
   * @public
   */
  CapacityProviderConfig?: CapacityProviderConfig | undefined;

  /**
   * <p>Configuration settings for <a href="https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html">durable functions</a>, including execution timeout, retention period for execution history, and an optional ARN of the Key Management Service (KMS) customer managed key that is used to encrypt your durable execution's payload data, including input, output, and error payloads.</p>
   * @public
   */
  DurableConfig?: DurableConfig | undefined;

  /**
   * <p>The customer-managed runtime configuration for your function. Specifies the customer-managed runtime and the runtime alias that your function uses.</p>
   * @public
   */
  RuntimeConfig?: FunctionRuntimeConfig | undefined;

  /**
   * <p>The accelerator resource settings for a Lambda execution environment.</p>
   * @public
   */
  AcceleratorConfig?: AcceleratorConfig | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionUrlConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Control access to Lambda function URLs</a>.</p>
   * @public
   */
  AuthType?: FunctionUrlAuthType | undefined;

  /**
   * <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.</p>
   * @public
   */
  Cors?: Cors | undefined;

  /**
   * <p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 200 MB.</p> </li> </ul>
   * @public
   */
  InvokeMode?: InvokeMode | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionUrlConfigResponse {
  /**
   * <p>The HTTP URL endpoint for your function.</p>
   * @public
   */
  FunctionUrl: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of your function.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Control access to Lambda function URLs</a>.</p>
   * @public
   */
  AuthType: FunctionUrlAuthType | undefined;

  /**
   * <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.</p>
   * @public
   */
  Cors?: Cors | undefined;

  /**
   * <p>When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  CreationTime: string | undefined;

  /**
   * <p>When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  LastModifiedTime: string | undefined;

  /**
   * <p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 200 MB.</p> </li> </ul>
   * @public
   */
  InvokeMode?: InvokeMode | undefined;
}

/**
 * @public
 */
export interface CreateAliasRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The function version that the alias invokes.</p>
   * @public
   */
  FunctionVersion: string | undefined;

  /**
   * <p>A description of the alias.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.</p>
   * @public
   */
  RoutingConfig?: AliasRoutingConfiguration | undefined;
}

/**
 * @public
 */
export interface DeleteAliasRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface GetAliasRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface ListAliasesRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify a function version to only list aliases that invoke that version.</p>
   * @public
   */
  FunctionVersion?: string | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Limit the number of aliases returned.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListAliasesResponse {
  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>A list of aliases.</p>
   * @public
   */
  Aliases?: AliasConfiguration[] | undefined;
}

/**
 * @public
 */
export interface UpdateAliasRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The function version that the alias invokes.</p>
   * @public
   */
  FunctionVersion?: string | undefined;

  /**
   * <p>A description of the alias.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.</p>
   * @public
   */
  RoutingConfig?: AliasRoutingConfiguration | undefined;

  /**
   * <p>Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface ListVersionsByFunctionRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of versions to return. Note that <code>ListVersionsByFunction</code> returns a maximum of 50 items in each response, even if you set the number higher.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListVersionsByFunctionResponse {
  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>A list of Lambda function versions.</p>
   * @public
   */
  Versions?: FunctionConfiguration[] | undefined;
}

/**
 * @public
 */
export interface PublishVersionRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.</p>
   * @public
   */
  CodeSha256?: string | undefined;

  /**
   * <p>A description for the version to override the description in the function configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.</p>
   * @public
   */
  RevisionId?: string | undefined;

  /**
   * <p>Specifies where to publish the function version or configuration.</p>
   * @public
   */
  PublishTo?: FunctionVersionLatestPublished | undefined;
}

/**
 * @public
 */
export interface GetAccountSettingsRequest {}

/**
 * @public
 */
export interface GetAccountSettingsResponse {
  /**
   * <p>Limits that are related to concurrency and code storage.</p>
   * @public
   */
  AccountLimit?: AccountLimit | undefined;

  /**
   * <p>The number of functions and amount of storage in use.</p>
   * @public
   */
  AccountUsage?: AccountUsage | undefined;
}

/**
 * @public
 */
export interface FunctionEventInvokeConfig {
  /**
   * <p>The date and time that the configuration was last updated.</p>
   * @public
   */
  LastModified?: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the function.</p>
   * @public
   */
  FunctionArn?: string | undefined;

  /**
   * <p>The maximum number of times to retry when the function returns an error.</p>
   * @public
   */
  MaximumRetryAttempts?: number | undefined;

  /**
   * <p>The maximum age of a request that Lambda sends to a function for processing.</p>
   * @public
   */
  MaximumEventAgeInSeconds?: number | undefined;

  /**
   * <p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Bucket</b> - The ARN of an Amazon S3 bucket.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul> <note> <p>S3 buckets are supported only for on-failure destinations. To retain records of successful invocations, use another destination type.</p> </note>
   * @public
   */
  DestinationConfig?: DestinationConfig | undefined;
}

/**
 * @public
 */
export interface GetFunctionEventInvokeConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>A version number or alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda resource you want to retrieve the policy for. You can use a qualified or an unqualified ARN. The value must be a complete ARN, and the operation does not accept wildcard characters.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyResponse {
  /**
   * <p>The resource-based policy attached to the Lambda resource you specified.</p>
   * @public
   */
  Policy?: string | undefined;

  /**
   * <p>The revision ID of the policy. Pass this value as the <code>RevisionId</code> in a <a>PutResourcePolicy</a> or <a>DeleteResourcePolicy</a> request. Doing so ensures the operation acts on the expected version of the policy.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface CreateLayerRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>A description of the layer.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>A list of tags to apply to the layer.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateLayerResponse {
  /**
   * <p>The name of the layer.</p>
   * @public
   */
  LayerName?: string | undefined;

  /**
   * <p>The ARN of the layer.</p>
   * @public
   */
  LayerArn?: string | undefined;

  /**
   * <p>The description of the layer.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current state of the layer. Possible values are <code>Pending</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.</p>
   * @public
   */
  State?: LayerState | undefined;

  /**
   * <p>The date and time that the layer was last modified.</p>
   * @public
   */
  LastModified?: string | undefined;

  /**
   * <p>The reason for the layer's current state. You get this value only when <code>State</code> is <code>Failed</code>.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The reason code for the layer's current state. You get this value only when <code>State</code> is <code>Failed</code>.</p>
   * @public
   */
  StateReasonCode?: LayerStateReasonCode | undefined;

  /**
   * <p>The status of the last update to the layer. CreateLayer doesn't return this value.</p>
   * @public
   */
  LastUpdateStatus?: LastUpdateStatus | undefined;

  /**
   * <p>The reason for the last update to the layer. You get this value only when <code>LastUpdateStatus</code> is <code>Failed</code>.</p>
   * @public
   */
  LastUpdateStatusReason?: string | undefined;

  /**
   * <p>The reason code for the last update to the layer. You get this value only when <code>LastUpdateStatus</code> is <code>Failed</code>.</p>
   * @public
   */
  LastUpdateStatusReasonCode?: LayerLastUpdateStatusReasonCode | undefined;
}

/**
 * @public
 */
export interface DeleteLayerRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;
}

/**
 * @public
 */
export interface DeleteLayerResponse {
  /**
   * <p>The name of the layer.</p>
   * @public
   */
  LayerName?: string | undefined;

  /**
   * <p>The ARN of the layer.</p>
   * @public
   */
  LayerArn?: string | undefined;

  /**
   * <p>The description of the layer.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current state of the layer. Possible values are <code>Pending</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.</p>
   * @public
   */
  State?: LayerState | undefined;

  /**
   * <p>The date and time that the layer was last modified.</p>
   * @public
   */
  LastModified?: string | undefined;
}

/**
 * @public
 */
export interface GetLayerRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;
}

/**
 * @public
 */
export interface GetLayerResponse {
  /**
   * <p>The name of the layer.</p>
   * @public
   */
  LayerName?: string | undefined;

  /**
   * <p>The ARN of the layer.</p>
   * @public
   */
  LayerArn?: string | undefined;

  /**
   * <p>The description of the layer.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current state of the layer. Possible values are <code>Pending</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.</p>
   * @public
   */
  State?: LayerState | undefined;

  /**
   * <p>The date and time that the layer was last modified.</p>
   * @public
   */
  LastModified?: string | undefined;

  /**
   * <p>The reason for the layer's current state. You get this value only when <code>State</code> is <code>Failed</code>.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The reason code for the layer's current state. You get this value only when <code>State</code> is <code>Failed</code>.</p>
   * @public
   */
  StateReasonCode?: LayerStateReasonCode | undefined;

  /**
   * <p>The status of the last update to the layer.</p>
   * @public
   */
  LastUpdateStatus?: LastUpdateStatus | undefined;

  /**
   * <p>The reason for the last update to the layer. You get this value only when <code>LastUpdateStatus</code> is <code>Failed</code>.</p>
   * @public
   */
  LastUpdateStatusReason?: string | undefined;

  /**
   * <p>The reason code for the last update to the layer. You get this value only when <code>LastUpdateStatus</code> is <code>Failed</code>.</p>
   * @public
   */
  LastUpdateStatusReasonCode?: LayerLastUpdateStatusReasonCode | undefined;
}

/**
 * @public
 */
export interface ListLayersRequest {
  /**
   * <p>The compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architecture</a>.</p>
   * @public
   */
  CompatibleArchitecture?: Architecture | undefined;

  /**
   * <p>A runtime identifier.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  CompatibleRuntime?: Runtime | undefined;

  /**
   * <p>A pagination token returned by a previous call.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of layers to return.</p>
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * <p>Filters the list by layer state. Use <code>None</code> to list only layers that have versions but no layer resource. If you don't specify a state, the list includes every layer, including layers that have versions but no layer resource.</p>
   * @public
   */
  States?: LayerStateFilter[] | undefined;
}

/**
 * <p>Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.</p>
 * @public
 */
export interface LayerVersionsListItem {
  /**
   * <p>The ARN of the layer version.</p>
   * @public
   */
  LayerVersionArn?: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>The description of the version.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The date that the version was created, in ISO 8601 format. For example, <code>2018-11-27T15:10:45.123+0000</code>.</p>
   * @public
   */
  CreatedDate?: string | undefined;

  /**
   * <p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.</p>
   * @public
   */
  CompatibleArchitectures?: Architecture[] | undefined;

  /**
   * <p>The layer's compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  CompatibleRuntimes?: Runtime[] | undefined;

  /**
   * <p>The layer's open-source license.</p>
   * @public
   */
  LicenseInfo?: string | undefined;
}

/**
 * <p>Details about an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.</p>
 * @public
 */
export interface LayersListItem {
  /**
   * <p>The name of the layer.</p>
   * @public
   */
  LayerName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the function layer.</p>
   * @public
   */
  LayerArn?: string | undefined;

  /**
   * <p>The description of the layer. Not returned for layer versions that have no parent layer.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current state of the layer. Possible values are <code>Pending</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>. Not returned for layer versions that have no parent layer.</p>
   * @public
   */
  State?: LayerState | undefined;

  /**
   * <p>The newest version of the layer. Not returned when the layer has no versions or is in the <code>Deleting</code> state.</p>
   * @public
   */
  LatestMatchingVersion?: LayerVersionsListItem | undefined;
}

/**
 * @public
 */
export interface ListLayersResponse {
  /**
   * <p>A pagination token returned when the response doesn't contain all layers.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>A list of function layers.</p>
   * @public
   */
  Layers?: LayersListItem[] | undefined;
}

/**
 * @public
 */
export interface UpdateLayerRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>A description of the layer. If you don't specify a description, Lambda keeps the current one. To remove the description, specify an empty string.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLayerResponse {
  /**
   * <p>The name of the layer.</p>
   * @public
   */
  LayerName?: string | undefined;

  /**
   * <p>The ARN of the layer.</p>
   * @public
   */
  LayerArn?: string | undefined;

  /**
   * <p>The description of the layer.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current state of the layer. Possible values are <code>Pending</code>, <code>Active</code>, <code>Failed</code>, and <code>Deleting</code>.</p>
   * @public
   */
  State?: LayerState | undefined;

  /**
   * <p>The date and time that the layer was last modified.</p>
   * @public
   */
  LastModified?: string | undefined;

  /**
   * <p>The reason for the layer's current state. You get this value only when <code>State</code> is <code>Failed</code>.</p>
   * @public
   */
  StateReason?: string | undefined;

  /**
   * <p>The reason code for the layer's current state. You get this value only when <code>State</code> is <code>Failed</code>.</p>
   * @public
   */
  StateReasonCode?: LayerStateReasonCode | undefined;

  /**
   * <p>The status of the last update to the layer.</p>
   * @public
   */
  LastUpdateStatus?: LastUpdateStatus | undefined;

  /**
   * <p>The reason for the last update to the layer. You get this value only when <code>LastUpdateStatus</code> is <code>Failed</code>.</p>
   * @public
   */
  LastUpdateStatusReason?: string | undefined;

  /**
   * <p>The reason code for the last update to the layer. You get this value only when <code>LastUpdateStatus</code> is <code>Failed</code>.</p>
   * @public
   */
  LastUpdateStatusReasonCode?: LayerLastUpdateStatusReasonCode | undefined;
}

/**
 * @public
 */
export interface DeleteLayerVersionRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  VersionNumber: number | undefined;
}

/**
 * @public
 */
export interface GetLayerVersionRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  VersionNumber: number | undefined;
}

/**
 * <p>Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.</p>
 * @public
 */
export interface LayerVersionContentOutput {
  /**
   * <p>A link to the layer archive in Amazon S3 that is valid for 10 minutes.</p>
   * @public
   */
  Location?: string | undefined;

  /**
   * <p>The SHA-256 hash of the layer archive.</p>
   * @public
   */
  CodeSha256?: string | undefined;

  /**
   * <p>The size of the layer archive in bytes.</p>
   * @public
   */
  CodeSize?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for a signing profile version.</p>
   * @public
   */
  SigningProfileVersionArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of a signing job.</p>
   * @public
   */
  SigningJobArn?: string | undefined;

  /**
   * <p>The resolved Amazon S3 object that contains the layer archive.</p>
   * @public
   */
  ResolvedS3Object?: ResolvedS3Object | undefined;
}

/**
 * @public
 */
export interface GetLayerVersionResponse {
  /**
   * <p>Details about the layer version.</p>
   * @public
   */
  Content?: LayerVersionContentOutput | undefined;

  /**
   * <p>The ARN of the layer.</p>
   * @public
   */
  LayerArn?: string | undefined;

  /**
   * <p>The ARN of the layer version.</p>
   * @public
   */
  LayerVersionArn?: string | undefined;

  /**
   * <p>The description of the version.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  CreatedDate?: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.</p>
   * @public
   */
  CompatibleArchitectures?: Architecture[] | undefined;

  /**
   * <p>The layer's compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  CompatibleRuntimes?: Runtime[] | undefined;

  /**
   * <p>The layer's software license.</p>
   * @public
   */
  LicenseInfo?: string | undefined;
}

/**
 * @public
 */
export interface GetLayerVersionByArnRequest {
  /**
   * <p>The ARN of the layer version.</p>
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface GetLayerVersionPolicyRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  VersionNumber: number | undefined;
}

/**
 * @public
 */
export interface GetLayerVersionPolicyResponse {
  /**
   * <p>The policy document.</p>
   * @public
   */
  Policy?: string | undefined;

  /**
   * <p>A unique identifier for the current revision of the policy.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface ListLayerVersionsRequest {
  /**
   * <p>The compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architecture</a>.</p>
   * @public
   */
  CompatibleArchitecture?: Architecture | undefined;

  /**
   * <p>A runtime identifier.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  CompatibleRuntime?: Runtime | undefined;

  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>A pagination token returned by a previous call.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of versions to return.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListLayerVersionsResponse {
  /**
   * <p>A pagination token returned when the response doesn't contain all versions.</p>
   * @public
   */
  NextMarker?: string | undefined;

  /**
   * <p>A list of versions.</p>
   * @public
   */
  LayerVersions?: LayerVersionsListItem[] | undefined;
}

/**
 * <p>A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.</p>
 * @public
 */
export interface LayerVersionContentInput {
  /**
   * <p>The Amazon S3 bucket of the layer archive.</p>
   * @public
   */
  S3Bucket?: string | undefined;

  /**
   * <p>The Amazon S3 key of the layer archive.</p>
   * @public
   */
  S3Key?: string | undefined;

  /**
   * <p>For versioned objects, the version of the layer archive object to use.</p>
   * @public
   */
  S3ObjectVersion?: string | undefined;

  /**
   * <p>Specifies how the layer archive is stored. Valid values:</p> <ul> <li> <p> <code>COPY</code> (default) – Uploads a copy of your layer archive to Lambda.</p> </li> <li> <p> <code>REFERENCE</code> – Lambda references the layer archive from the specified Amazon S3 bucket.</p> </li> </ul>
   * @public
   */
  S3ObjectStorageMode?: S3ObjectStorageMode | undefined;

  /**
   * <p>The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.</p>
   * @public
   */
  ZipFile?: Uint8Array | undefined;
}

/**
 * @public
 */
export interface PublishLayerVersionRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>The description of the version.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The function layer archive.</p>
   * @public
   */
  Content: LayerVersionContentInput | undefined;

  /**
   * <p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.</p>
   * @public
   */
  CompatibleArchitectures?: Architecture[] | undefined;

  /**
   * <p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>
   * @public
   */
  CompatibleRuntimes?: Runtime[] | undefined;

  /**
   * <p>The layer's software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>
   * @public
   */
  LicenseInfo?: string | undefined;
}

/**
 * @public
 */
export interface PublishLayerVersionResponse {
  /**
   * <p>Details about the layer version.</p>
   * @public
   */
  Content?: LayerVersionContentOutput | undefined;

  /**
   * <p>The ARN of the layer.</p>
   * @public
   */
  LayerArn?: string | undefined;

  /**
   * <p>The ARN of the layer version.</p>
   * @public
   */
  LayerVersionArn?: string | undefined;

  /**
   * <p>The description of the version.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).</p>
   * @public
   */
  CreatedDate?: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.</p>
   * @public
   */
  CompatibleArchitectures?: Architecture[] | undefined;

  /**
   * <p>The layer's compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-deprecation-levels">Runtime use after deprecation</a>.</p> <p>For a list of all currently supported runtimes, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-supported">Supported runtimes</a>.</p>
   * @public
   */
  CompatibleRuntimes?: Runtime[] | undefined;

  /**
   * <p>The layer's software license.</p>
   * @public
   */
  LicenseInfo?: string | undefined;
}

/**
 * @public
 */
export interface RemoveLayerVersionPermissionRequest {
  /**
   * <p>The name or Amazon Resource Name (ARN) of the layer. If you specify only the layer name, it is limited to 140 characters in length.</p>
   * @public
   */
  LayerName: string | undefined;

  /**
   * <p>The version number.</p>
   * @public
   */
  VersionNumber: number | undefined;

  /**
   * <p>The identifier that was specified when the statement was added.</p>
   * @public
   */
  StatementId: string | undefined;

  /**
   * <p>Only update the policy if the revision ID matches the ID specified. Use this option to avoid modifying a policy that has changed since you last read it.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface ListFunctionEventInvokeConfigsRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Specify the pagination token that's returned by a previous request to retrieve the next page of results.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>The maximum number of configurations to return.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListFunctionEventInvokeConfigsResponse {
  /**
   * <p>A list of configurations.</p>
   * @public
   */
  FunctionEventInvokeConfigs?: FunctionEventInvokeConfig[] | undefined;

  /**
   * <p>The pagination token that's included if more results are available.</p>
   * @public
   */
  NextMarker?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsRequest {
  /**
   * <p>The resource's Amazon Resource Name (ARN). Note: Lambda does not support tags on versions or aliases, for example function versions or function aliases.</p>
   * @public
   */
  Resource: string | undefined;
}

/**
 * @public
 */
export interface ListTagsResponse {
  /**
   * <p>The resource's tags.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface RemovePermissionRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>Statement ID of the permission to remove.</p>
   * @public
   */
  StatementId: string | undefined;

  /**
   * <p>Specify a version or alias to remove permissions from a published version of the function.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteProvisionedConcurrencyConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The version number or alias name.</p>
   * @public
   */
  Qualifier: string | undefined;
}

/**
 * @public
 */
export interface GetProvisionedConcurrencyConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The version number or alias name.</p>
   * @public
   */
  Qualifier: string | undefined;
}

/**
 * @public
 */
export interface GetProvisionedConcurrencyConfigResponse {
  /**
   * <p>The amount of provisioned concurrency requested.</p>
   * @public
   */
  RequestedProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The amount of provisioned concurrency available.</p>
   * @public
   */
  AvailableProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.</p>
   * @public
   */
  AllocatedProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The status of the allocation process.</p>
   * @public
   */
  Status?: ProvisionedConcurrencyStatusEnum | undefined;

  /**
   * <p>For failed allocations, the reason that provisioned concurrency could not be allocated.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.</p>
   * @public
   */
  LastModified?: string | undefined;
}

/**
 * @public
 */
export interface PutProvisionedConcurrencyConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>The version number or alias name.</p>
   * @public
   */
  Qualifier: string | undefined;

  /**
   * <p>The amount of provisioned concurrency to allocate for the version or alias.</p>
   * @public
   */
  ProvisionedConcurrentExecutions: number | undefined;
}

/**
 * @public
 */
export interface PutProvisionedConcurrencyConfigResponse {
  /**
   * <p>The amount of provisioned concurrency requested.</p>
   * @public
   */
  RequestedProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.</p>
   * @public
   */
  AllocatedProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The amount of provisioned concurrency available.</p>
   * @public
   */
  AvailableProvisionedConcurrentExecutions?: number | undefined;

  /**
   * <p>The status of the allocation process.</p>
   * @public
   */
  Status?: ProvisionedConcurrencyStatusEnum | undefined;

  /**
   * <p>For failed allocations, the reason that provisioned concurrency could not be allocated.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.</p>
   * @public
   */
  LastModified?: string | undefined;
}

/**
 * @public
 */
export interface PutFunctionEventInvokeConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>A version number or alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>The maximum number of times to retry when the function returns an error.</p>
   * @public
   */
  MaximumRetryAttempts?: number | undefined;

  /**
   * <p>The maximum age of a request that Lambda sends to a function for processing.</p>
   * @public
   */
  MaximumEventAgeInSeconds?: number | undefined;

  /**
   * <p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Bucket</b> - The ARN of an Amazon S3 bucket.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul> <note> <p>S3 buckets are supported only for on-failure destinations. To retain records of successful invocations, use another destination type.</p> </note>
   * @public
   */
  DestinationConfig?: DestinationConfig | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda resource you want to add the policy to. You can use a qualified or an unqualified ARN. The value must be a complete ARN, and the operation does not accept wildcard characters.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The policy document you want to add to your Lambda resource. This is formatted as a JSON string.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html">Working with resource-based policies in Lambda</a> in the <i>Lambda Developer Guide</i>.</p>
   * @public
   */
  Policy: string | undefined;

  /**
   * <p>The revision ID that the existing policy must match for the replacement to proceed. If the revision ID doesn't match, the operation fails with a <code>PreconditionFailedException</code> error. To retrieve the current revision ID, use the <a>GetResourcePolicy</a> operation.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {
  /**
   * <p>The resource-based policy that Lambda adds to the resource.</p>
   * @public
   */
  Policy?: string | undefined;

  /**
   * <p>The revision ID of the policy that Lambda adds to your Lambda resource.</p>
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface SendDurableExecutionCallbackFailureRequest {
  /**
   * <p>The unique identifier for the callback operation.</p>
   * @public
   */
  CallbackId: string | undefined;

  /**
   * <p>Error details describing why the callback operation failed. The combined size of all error fields is limited to 1 MB.</p>
   * @public
   */
  Error?: ErrorObject | undefined;
}

/**
 * @public
 */
export interface SendDurableExecutionCallbackFailureResponse {}

/**
 * @public
 */
export interface SendDurableExecutionCallbackHeartbeatRequest {
  /**
   * <p>The unique identifier for the callback operation.</p>
   * @public
   */
  CallbackId: string | undefined;
}

/**
 * @public
 */
export interface SendDurableExecutionCallbackHeartbeatResponse {}

/**
 * @public
 */
export interface SendDurableExecutionCallbackSuccessRequest {
  /**
   * <p>The unique identifier for the callback operation.</p>
   * @public
   */
  CallbackId: string | undefined;

  /**
   * <p>The result data from the successful callback operation. Maximum size is 1 MB.</p>
   * @public
   */
  Result?: Uint8Array | undefined;
}

/**
 * @public
 */
export interface SendDurableExecutionCallbackSuccessResponse {}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The resource's Amazon Resource Name (ARN). Note: Lambda does not support adding tags to versions or aliases, for example function versions or function aliases.</p>
   * @public
   */
  Resource: string | undefined;

  /**
   * <p>A list of tags to apply to the resource.</p>
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The resource's Amazon Resource Name (ARN). Note: Lambda does not support removing tags from versions or aliases, for example function versions or function aliases.</p>
   * @public
   */
  Resource: string | undefined;

  /**
   * <p>A list of tag keys to remove from the resource.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionEventInvokeConfigRequest {
  /**
   * <p>The name or ARN of the Lambda function, version, or alias.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>my-function</code> (name-only), <code>my-function:v1</code> (with alias).</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>
   * @public
   */
  FunctionName: string | undefined;

  /**
   * <p>A version number or alias name.</p>
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * <p>The maximum number of times to retry when the function returns an error.</p>
   * @public
   */
  MaximumRetryAttempts?: number | undefined;

  /**
   * <p>The maximum age of a request that Lambda sends to a function for processing.</p>
   * @public
   */
  MaximumEventAgeInSeconds?: number | undefined;

  /**
   * <p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Bucket</b> - The ARN of an Amazon S3 bucket.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul> <note> <p>S3 buckets are supported only for on-failure destinations. To retain records of successful invocations, use another destination type.</p> </note>
   * @public
   */
  DestinationConfig?: DestinationConfig | undefined;
}
