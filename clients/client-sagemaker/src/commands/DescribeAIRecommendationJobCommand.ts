// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeAIRecommendationJobRequest, DescribeAIRecommendationJobResponse } from "../models/models_3";
import { DescribeAIRecommendationJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeAIRecommendationJobCommand}.
 */
export interface DescribeAIRecommendationJobCommandInput extends DescribeAIRecommendationJobRequest {}
/**
 * @public
 *
 * The output of {@link DescribeAIRecommendationJobCommand}.
 */
export interface DescribeAIRecommendationJobCommandOutput extends DescribeAIRecommendationJobResponse, __MetadataBearer {}

/**
 * Returns details of an AI recommendation job, including its status, model source, performance targets, optimization recommendations, and
 * deployment configurations.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, DescribeAIRecommendationJobCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, DescribeAIRecommendationJobCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // DescribeAIRecommendationJobRequest
 *   AIRecommendationJobName: "STRING_VALUE", // required
 * };
 * const command = new DescribeAIRecommendationJobCommand(input);
 * const response = await client.send(command);
 * // { // DescribeAIRecommendationJobResponse
 * //   AIRecommendationJobName: "STRING_VALUE", // required
 * //   AIRecommendationJobArn: "STRING_VALUE", // required
 * //   AIRecommendationJobStatus: "InProgress" || "Completed" || "Failed" || "Stopping" || "Stopped", // required
 * //   FailureReason: "STRING_VALUE",
 * //   ModelSource: { // AIModelSource Union: only one key present
 * //     S3: { // AIModelSourceS3
 * //       S3Uri: "STRING_VALUE",
 * //     },
 * //   },
 * //   OutputConfig: { // AIRecommendationOutputResult
 * //     S3OutputLocation: "STRING_VALUE", // required
 * //     ModelPackageGroupIdentifier: "STRING_VALUE",
 * //     MlflowConfig: { // AIMlflowConfig
 * //       MlflowResourceArn: "STRING_VALUE", // required
 * //       MlflowExperimentName: "STRING_VALUE",
 * //       MlflowRunName: "STRING_VALUE",
 * //     },
 * //   },
 * //   InferenceSpecification: { // AIRecommendationInferenceSpecification
 * //     Framework: "LMI" || "VLLM",
 * //   },
 * //   AIWorkloadConfigIdentifier: "STRING_VALUE", // required
 * //   OptimizeModel: true || false,
 * //   PerformanceTarget: { // AIRecommendationPerformanceTarget
 * //     Constraints: [ // AIRecommendationConstraintList // required
 * //       { // AIRecommendationConstraint
 * //         Metric: "ttft-ms" || "throughput" || "cost" || "request-latency-ms" || "requests-per-second" || "cost-per-million-tokens", // required
 * //         Stat: "average" || "p50" || "p90" || "p95" || "p99" || "max" || "min",
 * //         Target: Number("float"),
 * //       },
 * //     ],
 * //   },
 * //   Recommendations: [ // AIRecommendationList
 * //     { // AIRecommendation
 * //       RecommendationDescription: "STRING_VALUE",
 * //       OptimizationDetails: [ // AIRecommendationOptimizationDetailList
 * //         { // AIRecommendationOptimizationDetail
 * //           OptimizationType: "SpeculativeDecoding" || "KernelTuning", // required
 * //           OptimizationConfig: { // AIRecommendationOptimizationConfigMap
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       ModelDetails: { // AIRecommendationModelDetails
 * //         ModelPackageArn: "STRING_VALUE",
 * //         InferenceSpecificationName: "STRING_VALUE",
 * //         InstanceDetails: [ // AIRecommendationInstanceDetailList
 * //           { // AIRecommendationInstanceDetail
 * //             InstanceType: "ml.g5.xlarge" || "ml.g5.2xlarge" || "ml.g5.4xlarge" || "ml.g5.8xlarge" || "ml.g5.12xlarge" || "ml.g5.16xlarge" || "ml.g5.24xlarge" || "ml.g5.48xlarge" || "ml.g6.xlarge" || "ml.g6.2xlarge" || "ml.g6.4xlarge" || "ml.g6.8xlarge" || "ml.g6.12xlarge" || "ml.g6.16xlarge" || "ml.g6.24xlarge" || "ml.g6.48xlarge" || "ml.g6e.xlarge" || "ml.g6e.2xlarge" || "ml.g6e.4xlarge" || "ml.g6e.8xlarge" || "ml.g6e.12xlarge" || "ml.g6e.16xlarge" || "ml.g6e.24xlarge" || "ml.g6e.48xlarge" || "ml.g7.2xlarge" || "ml.g7.4xlarge" || "ml.g7.8xlarge" || "ml.g7.12xlarge" || "ml.g7.24xlarge" || "ml.g7.48xlarge" || "ml.g7e.2xlarge" || "ml.g7e.4xlarge" || "ml.g7e.8xlarge" || "ml.g7e.12xlarge" || "ml.g7e.24xlarge" || "ml.g7e.48xlarge" || "ml.p3.2xlarge" || "ml.p3.8xlarge" || "ml.p3.16xlarge" || "ml.p4d.24xlarge" || "ml.p4de.24xlarge" || "ml.p5.4xlarge" || "ml.p5.48xlarge" || "ml.p5e.48xlarge" || "ml.p5en.48xlarge" || "ml.p6-b200.48xlarge",
 * //             InstanceCount: Number("int"),
 * //             CopyCountPerInstance: Number("int"),
 * //           },
 * //         ],
 * //       },
 * //       DeploymentConfiguration: { // AIRecommendationDeploymentConfiguration
 * //         S3: [ // AIRecommendationDeploymentS3ChannelList
 * //           { // AIRecommendationDeploymentS3Channel
 * //             ChannelName: "STRING_VALUE",
 * //             Uri: "STRING_VALUE",
 * //           },
 * //         ],
 * //         ImageUri: "STRING_VALUE",
 * //         InstanceType: "ml.g5.xlarge" || "ml.g5.2xlarge" || "ml.g5.4xlarge" || "ml.g5.8xlarge" || "ml.g5.12xlarge" || "ml.g5.16xlarge" || "ml.g5.24xlarge" || "ml.g5.48xlarge" || "ml.g6.xlarge" || "ml.g6.2xlarge" || "ml.g6.4xlarge" || "ml.g6.8xlarge" || "ml.g6.12xlarge" || "ml.g6.16xlarge" || "ml.g6.24xlarge" || "ml.g6.48xlarge" || "ml.g6e.xlarge" || "ml.g6e.2xlarge" || "ml.g6e.4xlarge" || "ml.g6e.8xlarge" || "ml.g6e.12xlarge" || "ml.g6e.16xlarge" || "ml.g6e.24xlarge" || "ml.g6e.48xlarge" || "ml.g7.2xlarge" || "ml.g7.4xlarge" || "ml.g7.8xlarge" || "ml.g7.12xlarge" || "ml.g7.24xlarge" || "ml.g7.48xlarge" || "ml.g7e.2xlarge" || "ml.g7e.4xlarge" || "ml.g7e.8xlarge" || "ml.g7e.12xlarge" || "ml.g7e.24xlarge" || "ml.g7e.48xlarge" || "ml.p3.2xlarge" || "ml.p3.8xlarge" || "ml.p3.16xlarge" || "ml.p4d.24xlarge" || "ml.p4de.24xlarge" || "ml.p5.4xlarge" || "ml.p5.48xlarge" || "ml.p5e.48xlarge" || "ml.p5en.48xlarge" || "ml.p6-b200.48xlarge",
 * //         InstanceCount: Number("int"),
 * //         CopyCountPerInstance: Number("int"),
 * //         EnvironmentVariables: { // EnvironmentMap
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //         MinCpuMemoryRequiredInMb: Number("int"),
 * //         RoutingConfig: { // AIRecommendationRoutingConfig
 * //           RoutingStrategy: "LEAST_OUTSTANDING_REQUESTS" || "RANDOM", // required
 * //         },
 * //       },
 * //       AIBenchmarkJobArn: "STRING_VALUE",
 * //       ExpectedPerformance: [ // ExpectedPerformanceList
 * //         { // AIRecommendationPerformanceMetric
 * //           Metric: "STRING_VALUE", // required
 * //           Stat: "STRING_VALUE",
 * //           Value: "STRING_VALUE", // required
 * //           Unit: "STRING_VALUE",
 * //         },
 * //       ],
 * //       AdapterDetails: { // AIRecommendationAdapterDetails
 * //         ModelPackageArns: [ // AIAdapterModelPackageEntryList // required
 * //           { // AIAdapterModelPackageEntry
 * //             AdapterId: "STRING_VALUE", // required
 * //             ModelPackageArn: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //         S3Uris: [ // AIAdapterS3EntryList // required
 * //           { // AIAdapterS3Entry
 * //             AdapterId: "STRING_VALUE", // required
 * //             S3Uri: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //       },
 * //       TargetEvaluations: [ // AIRecommendationTargetEvaluationList
 * //         { // AIRecommendationTargetEvaluation
 * //           Metric: "ttft-ms" || "throughput" || "cost" || "request-latency-ms" || "requests-per-second" || "cost-per-million-tokens" || "concurrency", // required
 * //           Stat: "average" || "p50" || "p90" || "p95" || "p99" || "max" || "min",
 * //           Target: Number("float"), // required
 * //           Value: Number("double"), // required
 * //           Result: "MET" || "NOT_MET", // required
 * //         },
 * //       ],
 * //       EstimatedCost: { // AIRecommendationEstimatedCost
 * //         HourlyPrice: Number("double"), // required
 * //         CostPerMillionTokens: Number("double"), // required
 * //         Currency: "USD", // required
 * //         PriceSource: { // AIRecommendationPriceSource
 * //           ServiceCode: "STRING_VALUE", // required
 * //           Filters: [ // AIRecommendationPriceFilterList // required
 * //             { // AIRecommendationPriceFilter
 * //               Field: "STRING_VALUE", // required
 * //               Value: "STRING_VALUE", // required
 * //             },
 * //           ],
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   RoleArn: "STRING_VALUE", // required
 * //   ComputeSpec: { // AIRecommendationComputeSpec
 * //     InstanceTypes: [ // AIRecommendationInstanceTypeList
 * //       "ml.g5.xlarge" || "ml.g5.2xlarge" || "ml.g5.4xlarge" || "ml.g5.8xlarge" || "ml.g5.12xlarge" || "ml.g5.16xlarge" || "ml.g5.24xlarge" || "ml.g5.48xlarge" || "ml.g6.xlarge" || "ml.g6.2xlarge" || "ml.g6.4xlarge" || "ml.g6.8xlarge" || "ml.g6.12xlarge" || "ml.g6.16xlarge" || "ml.g6.24xlarge" || "ml.g6.48xlarge" || "ml.g6e.xlarge" || "ml.g6e.2xlarge" || "ml.g6e.4xlarge" || "ml.g6e.8xlarge" || "ml.g6e.12xlarge" || "ml.g6e.16xlarge" || "ml.g6e.24xlarge" || "ml.g6e.48xlarge" || "ml.g7.2xlarge" || "ml.g7.4xlarge" || "ml.g7.8xlarge" || "ml.g7.12xlarge" || "ml.g7.24xlarge" || "ml.g7.48xlarge" || "ml.g7e.2xlarge" || "ml.g7e.4xlarge" || "ml.g7e.8xlarge" || "ml.g7e.12xlarge" || "ml.g7e.24xlarge" || "ml.g7e.48xlarge" || "ml.p3.2xlarge" || "ml.p3.8xlarge" || "ml.p3.16xlarge" || "ml.p4d.24xlarge" || "ml.p4de.24xlarge" || "ml.p5.4xlarge" || "ml.p5.48xlarge" || "ml.p5e.48xlarge" || "ml.p5en.48xlarge" || "ml.p6-b200.48xlarge",
 * //     ],
 * //     CapacityReservationConfig: { // AICapacityReservationConfig
 * //       CapacityReservationPreference: "capacity-reservations-only",
 * //       MlReservationArns: [ // AIMlReservationArnList
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     ClusterConfig: { // AIRecommendationClusterConfig
 * //       ClusterArn: "STRING_VALUE", // required
 * //       Namespace: "STRING_VALUE", // required
 * //       QueueName: "STRING_VALUE",
 * //       PriorityClassName: "STRING_VALUE",
 * //       ComputeAllowance: { // AIRecommendationComputeAllowance
 * //         NodeLimits: [ // AIRecommendationNodeLimitList // required
 * //           { // AIRecommendationNodeLimit
 * //             Selector: { // AIRecommendationNodeSelector
 * //               InstanceType: "ml.g5.xlarge" || "ml.g5.2xlarge" || "ml.g5.4xlarge" || "ml.g5.8xlarge" || "ml.g5.12xlarge" || "ml.g5.16xlarge" || "ml.g5.24xlarge" || "ml.g5.48xlarge" || "ml.g6.xlarge" || "ml.g6.2xlarge" || "ml.g6.4xlarge" || "ml.g6.8xlarge" || "ml.g6.12xlarge" || "ml.g6.16xlarge" || "ml.g6.24xlarge" || "ml.g6.48xlarge" || "ml.g6e.xlarge" || "ml.g6e.2xlarge" || "ml.g6e.4xlarge" || "ml.g6e.8xlarge" || "ml.g6e.12xlarge" || "ml.g6e.16xlarge" || "ml.g6e.24xlarge" || "ml.g6e.48xlarge" || "ml.g7.2xlarge" || "ml.g7.4xlarge" || "ml.g7.8xlarge" || "ml.g7.12xlarge" || "ml.g7.24xlarge" || "ml.g7.48xlarge" || "ml.g7e.2xlarge" || "ml.g7e.4xlarge" || "ml.g7e.8xlarge" || "ml.g7e.12xlarge" || "ml.g7e.24xlarge" || "ml.g7e.48xlarge" || "ml.p3.2xlarge" || "ml.p3.8xlarge" || "ml.p3.16xlarge" || "ml.p4d.24xlarge" || "ml.p4de.24xlarge" || "ml.p5.4xlarge" || "ml.p5.48xlarge" || "ml.p5e.48xlarge" || "ml.p5en.48xlarge" || "ml.p6-b200.48xlarge", // required
 * //             },
 * //             MaxNodes: Number("int"), // required
 * //           },
 * //         ],
 * //       },
 * //     },
 * //     ResourceLimits: { // AIRecommendationResourceLimits
 * //       AcceleratorLimits: [ // AIRecommendationAcceleratorLimitList
 * //         { // AIRecommendationAcceleratorLimit
 * //           Selector: {
 * //             InstanceType: "ml.g5.xlarge" || "ml.g5.2xlarge" || "ml.g5.4xlarge" || "ml.g5.8xlarge" || "ml.g5.12xlarge" || "ml.g5.16xlarge" || "ml.g5.24xlarge" || "ml.g5.48xlarge" || "ml.g6.xlarge" || "ml.g6.2xlarge" || "ml.g6.4xlarge" || "ml.g6.8xlarge" || "ml.g6.12xlarge" || "ml.g6.16xlarge" || "ml.g6.24xlarge" || "ml.g6.48xlarge" || "ml.g6e.xlarge" || "ml.g6e.2xlarge" || "ml.g6e.4xlarge" || "ml.g6e.8xlarge" || "ml.g6e.12xlarge" || "ml.g6e.16xlarge" || "ml.g6e.24xlarge" || "ml.g6e.48xlarge" || "ml.g7.2xlarge" || "ml.g7.4xlarge" || "ml.g7.8xlarge" || "ml.g7.12xlarge" || "ml.g7.24xlarge" || "ml.g7.48xlarge" || "ml.g7e.2xlarge" || "ml.g7e.4xlarge" || "ml.g7e.8xlarge" || "ml.g7e.12xlarge" || "ml.g7e.24xlarge" || "ml.g7e.48xlarge" || "ml.p3.2xlarge" || "ml.p3.8xlarge" || "ml.p3.16xlarge" || "ml.p4d.24xlarge" || "ml.p4de.24xlarge" || "ml.p5.4xlarge" || "ml.p5.48xlarge" || "ml.p5e.48xlarge" || "ml.p5en.48xlarge" || "ml.p6-b200.48xlarge", // required
 * //           },
 * //           MaxAcceleratorDevices: Number("int"), // required
 * //         },
 * //       ],
 * //     },
 * //   },
 * //   AdapterSource: { // AIAdapterSource Union: only one key present
 * //     ModelPackageArns: [
 * //       {
 * //         AdapterId: "STRING_VALUE", // required
 * //         ModelPackageArn: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     S3Uris: [
 * //       {
 * //         AdapterId: "STRING_VALUE", // required
 * //         S3Uri: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //   },
 * //   CreationTime: new Date("TIMESTAMP"), // required
 * //   StartTime: new Date("TIMESTAMP"),
 * //   EndTime: new Date("TIMESTAMP"),
 * //   Tags: [ // TagList
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param DescribeAIRecommendationJobCommandInput - {@link DescribeAIRecommendationJobCommandInput}
 * @returns {@link DescribeAIRecommendationJobCommandOutput}
 * @see {@link DescribeAIRecommendationJobCommandInput} for command's `input` shape.
 * @see {@link DescribeAIRecommendationJobCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ResourceNotFound} (client fault)
 *
 * Resource being access is not found.
 *
 * @throws {@link SageMakerServiceException}
 *
 * Base exception class for all service exceptions from SageMaker service.
 *
 * @public
 */
export class DescribeAIRecommendationJobCommand extends command<DescribeAIRecommendationJobCommandInput, DescribeAIRecommendationJobCommandOutput>(
  _ep0,
  _mw0,
  "DescribeAIRecommendationJob",
  DescribeAIRecommendationJob$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeAIRecommendationJobRequest;
      output: DescribeAIRecommendationJobResponse;
    };
    sdk: {
      input: DescribeAIRecommendationJobCommandInput;
      output: DescribeAIRecommendationJobCommandOutput;
    };
  };
}
