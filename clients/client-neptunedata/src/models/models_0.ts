// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  Action,
  Encoding,
  Format,
  GraphSummaryType,
  IteratorType,
  Mode,
  OpenCypherExplainMode,
  Parallelism,
  RebuildStatus,
  S3BucketRegion,
  Scope,
  StatisticsAutoGenerationMode,
  WriteBufferSize,
} from "./enums";

/**
 * @public
 */
export interface CancelGremlinQueryInput {
  /**
   * The unique identifier that identifies the query to be canceled.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface CancelGremlinQueryOutput {
  /**
   * The status of the cancelation
   *
   * @public
   */
  status?: string | undefined;
}

/**
 * @public
 */
export interface CancelIndexRebuildInput {
  /**
   * The unique identifier of the index rebuild job to cancel.
   *
   * @public
   */
  rebuildId: string | undefined;
}

/**
 * @public
 */
export interface CancelIndexRebuildOutput {
  /**
   * The status of the cancellation request.
   *
   * @public
   */
  status: RebuildStatus | undefined;

  /**
   * The concurrency of the rebuild being cancelled, echoed from the original `StartIndexRebuild` request.
   *
   * @public
   */
  concurrency: number | undefined;

  /**
   * The `WriteBufferSize` of the rebuild being cancelled, echoed from the original `StartIndexRebuild` request.
   *
   * @public
   */
  writeBufferSize: WriteBufferSize | undefined;
}

/**
 * @public
 */
export interface CancelLoaderJobInput {
  /**
   * The ID of the load job to be deleted.
   *
   * @public
   */
  loadId: string | undefined;
}

/**
 * @public
 */
export interface CancelLoaderJobOutput {
  /**
   * The cancellation status.
   *
   * @public
   */
  status?: string | undefined;
}

/**
 * @public
 */
export interface CancelMLDataProcessingJobInput {
  /**
   * The unique identifier of the data-processing job.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * If set to `TRUE`, this flag specifies that all Neptune ML S3 artifacts should be deleted when the job is stopped. The default is
   * `FALSE`.
   *
   * @public
   */
  clean?: boolean | undefined;
}

/**
 * @public
 */
export interface CancelMLDataProcessingJobOutput {
  /**
   * The status of the cancellation request.
   *
   * @public
   */
  status?: string | undefined;
}

/**
 * @public
 */
export interface CancelMLModelTrainingJobInput {
  /**
   * The unique identifier of the model-training job to be canceled.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * If set to `TRUE`, this flag specifies that all Amazon S3 artifacts should be deleted when the job is stopped. The default is `FALSE`.
   *
   * @public
   */
  clean?: boolean | undefined;
}

/**
 * @public
 */
export interface CancelMLModelTrainingJobOutput {
  /**
   * The status of the cancellation.
   *
   * @public
   */
  status?: string | undefined;
}

/**
 * @public
 */
export interface CancelMLModelTransformJobInput {
  /**
   * The unique ID of the model transform job to be canceled.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * If this flag is set to `TRUE`, all Neptune ML S3 artifacts should be deleted when the job is stopped. The default is `FALSE`.
   *
   * @public
   */
  clean?: boolean | undefined;
}

/**
 * @public
 */
export interface CancelMLModelTransformJobOutput {
  /**
   * the status of the cancelation.
   *
   * @public
   */
  status?: string | undefined;
}

/**
 * @public
 */
export interface CancelOpenCypherQueryInput {
  /**
   * The unique ID of the openCypher query to cancel.
   *
   * @public
   */
  queryId: string | undefined;

  /**
   * If set to `TRUE`, causes the cancelation of the openCypher query to happen silently.
   *
   * @public
   */
  silent?: boolean | undefined;
}

/**
 * @public
 */
export interface CancelOpenCypherQueryOutput {
  /**
   * The cancellation status of the openCypher query.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The cancelation payload for the openCypher query.
   *
   * @public
   */
  payload?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateMLEndpointInput {
  /**
   * A unique identifier for the new inference endpoint. The default is an autogenerated timestamped name.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The job Id of the completed model-training job that has created the model that the inference endpoint will point to. You must supply
   * either the `mlModelTrainingJobId` or the `mlModelTransformJobId`.
   *
   * @public
   */
  mlModelTrainingJobId?: string | undefined;

  /**
   * The job Id of the completed model-transform job. You must supply either the `mlModelTrainingJobId` or the `mlModelTransformJobId`.
   *
   * @public
   */
  mlModelTransformJobId?: string | undefined;

  /**
   * If set to `true`, `update` indicates that this is an update request. The default is `false`. You must supply either the
   * `mlModelTrainingJobId` or the `mlModelTransformJobId`.
   *
   * @public
   */
  update?: boolean | undefined;

  /**
   * The ARN of an IAM role providing Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster parameter
   * group or an error will be thrown.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * Model type for training. By default the Neptune ML model is automatically based on the `modelType` used in data processing, but you can
   * specify a different model type here. The default is `rgcn` for heterogeneous graphs and `kge` for knowledge graphs. The only valid
   * value for heterogeneous graphs is `rgcn`. Valid values for knowledge graphs are: `kge`, `transe`, `distmult`, and `rotate`.
   *
   * @public
   */
  modelName?: string | undefined;

  /**
   * The type of Neptune ML instance to use for online servicing. The default is `ml.m5.xlarge`. Choosing the ML instance for an inference
   * endpoint depends on the task type, the graph size, and your budget.
   *
   * @public
   */
  instanceType?: string | undefined;

  /**
   * The minimum number of Amazon EC2 instances to deploy to an endpoint for prediction. The default is 1
   *
   * @public
   */
  instanceCount?: number | undefined;

  /**
   * The Amazon Key Management Service (Amazon KMS) key that SageMaker uses to encrypt data on the storage volume attached to the ML compute
   * instances that run the training job. The default is None.
   *
   * @public
   */
  volumeEncryptionKMSKey?: string | undefined;
}

/**
 * @public
 */
export interface CreateMLEndpointOutput {
  /**
   * The unique ID of the new inference endpoint.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The ARN for the new inference endpoint.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * The endpoint creation time, in milliseconds.
   *
   * @public
   */
  creationTimeInMillis?: number | undefined;
}

/**
 * @public
 */
export interface DeleteMLEndpointInput {
  /**
   * The unique identifier of the inference endpoint.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role providing Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster parameter
   * group or an error will be thrown.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * If this flag is set to `TRUE`, all Neptune ML S3 artifacts should be deleted when the job is stopped. The default is `FALSE`.
   *
   * @public
   */
  clean?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteMLEndpointOutput {
  /**
   * The status of the cancellation.
   *
   * @public
   */
  status?: string | undefined;
}

/**
 * The payload for DeleteStatistics.
 *
 * @public
 */
export interface DeleteStatisticsValueMap {
  /**
   * The current status of the statistics.
   *
   * @public
   */
  active?: boolean | undefined;

  /**
   * The ID of the statistics generation run that is currently occurring.
   *
   * @public
   */
  statisticsId?: string | undefined;
}

/**
 * @public
 */
export interface DeletePropertygraphStatisticsOutput {
  /**
   * The HTTP response code: 200 if the delete was successful, or 204 if there were no statistics to delete.
   *
   * @public
   */
  statusCode?: number | undefined;

  /**
   * The cancel status.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The deletion payload.
   *
   * @public
   */
  payload?: DeleteStatisticsValueMap | undefined;
}

/**
 * @public
 */
export interface DeleteSparqlStatisticsOutput {
  /**
   * The HTTP response code: 200 if the delete was successful, or 204 if there were no statistics to delete.
   *
   * @public
   */
  statusCode?: number | undefined;

  /**
   * The cancel status.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The deletion payload.
   *
   * @public
   */
  payload?: DeleteStatisticsValueMap | undefined;
}

/**
 * @public
 */
export interface ExecuteFastResetInput {
  /**
   * The fast reset action. One of the following values:
   *
   * - **`initiateDatabaseReset`** - This action generates a unique token needed to actually perform the fast reset.
   * - **`performDatabaseReset`** - This action uses the token generated by the `initiateDatabaseReset` action to actually perform the fast
   *   reset.
   *
   * @public
   */
  action: Action | undefined;

  /**
   * The fast-reset token to initiate the reset.
   *
   * @public
   */
  token?: string | undefined;
}

/**
 * A structure containing the fast reset token used to initiate a fast reset.
 *
 * @public
 */
export interface FastResetToken {
  /**
   * A UUID generated by the database in the `initiateDatabaseReset` action, and then consumed by the `performDatabaseReset` to reset the
   * database.
   *
   * @public
   */
  token?: string | undefined;
}

/**
 * @public
 */
export interface ExecuteFastResetOutput {
  /**
   * The `status` is only returned for the `performDatabaseReset` action, and indicates whether or not the fast reset rquest is accepted.
   *
   * @public
   */
  status: string | undefined;

  /**
   * The `payload` is only returned by the `initiateDatabaseReset` action, and contains the unique token to use with the
   * `performDatabaseReset` action to make the reset occur.
   *
   * @public
   */
  payload?: FastResetToken | undefined;
}

/**
 * @public
 */
export interface ExecuteGremlinExplainQueryInput {
  /**
   * The Gremlin explain query string.
   *
   * @public
   */
  gremlinQuery: string | undefined;
}

/**
 * @public
 */
export interface ExecuteGremlinExplainQueryOutput {
  /**
   * A text blob containing the Gremlin explain result, as described in [Tuning Gremlin
   * queries](https://docs.aws.amazon.com/neptune/latest/userguide/gremlin-traversal-tuning.html).
   *
   * @public
   */
  output?: Uint8Array | undefined;
}

/**
 * @public
 */
export interface ExecuteGremlinProfileQueryInput {
  /**
   * The Gremlin query string to profile.
   *
   * @public
   */
  gremlinQuery: string | undefined;

  /**
   * If this flag is set to `TRUE`, the query results are gathered and displayed as part of the profile report. If `FALSE`, only the result
   * count is displayed.
   *
   * @public
   */
  results?: boolean | undefined;

  /**
   * If non-zero, causes the results string to be truncated at that number of characters. If set to zero, the string contains all the
   * results.
   *
   * @public
   */
  chop?: number | undefined;

  /**
   * If non-null, the gathered results are returned in a serialized response message in the format specified by this parameter. See [Gremlin
   * profile API in Neptune](https://docs.aws.amazon.com/neptune/latest/userguide/gremlin-profile-api.html) for more information.
   *
   * @public
   */
  serializer?: string | undefined;

  /**
   * If this flag is set to `TRUE`, the results include a detailed report of all index operations that took place during query execution and
   * serialization.
   *
   * @public
   */
  indexOps?: boolean | undefined;
}

/**
 * @public
 */
export interface ExecuteGremlinProfileQueryOutput {
  /**
   * A text blob containing the Gremlin Profile result. See [Gremlin profile API in
   * Neptune](https://docs.aws.amazon.com/neptune/latest/userguide/gremlin-profile-api.html) for details.
   *
   * @public
   */
  output?: Uint8Array | undefined;
}

/**
 * @public
 */
export interface ExecuteGremlinQueryInput {
  /**
   * Using this API, you can run Gremlin queries in string format much as you can using the HTTP endpoint. The interface is compatible with
   * whatever Gremlin version your DB cluster is using (see the [Tinkerpop client
   * section](https://docs.aws.amazon.com/neptune/latest/userguide/access-graph-gremlin-client.html#best-practices-gremlin-java-latest) to
   * determine which Gremlin releases your engine version supports).
   *
   * @public
   */
  gremlinQuery: string | undefined;

  /**
   * If non-null, the query results are returned in a serialized response message in the format specified by this parameter. See the
   * [GraphSON](https://tinkerpop.apache.org/docs/current/reference/#_graphson) section in the TinkerPop documentation for a list of the
   * formats that are currently supported.
   *
   * @public
   */
  serializer?: string | undefined;
}

/**
 * Contains status components of a Gremlin query.
 *
 * @public
 */
export interface GremlinQueryStatusAttributes {
  /**
   * The status message.
   *
   * @public
   */
  message?: string | undefined;

  /**
   * The HTTP response code returned fro the Gremlin query request..
   *
   * @public
   */
  code?: number | undefined;

  /**
   * Attributes of the Gremlin query status.
   *
   * @public
   */
  attributes?: __DocumentType | undefined;
}

/**
 * @public
 */
export interface ExecuteGremlinQueryOutput {
  /**
   * The unique identifier of the Gremlin query.
   *
   * @public
   */
  requestId?: string | undefined;

  /**
   * The status of the Gremlin query.
   *
   * @public
   */
  status?: GremlinQueryStatusAttributes | undefined;

  /**
   * The Gremlin query output from the server.
   *
   * @public
   */
  result?: __DocumentType | undefined;

  /**
   * Metadata about the Gremlin query.
   *
   * @public
   */
  meta?: __DocumentType | undefined;
}

/**
 * @public
 */
export interface ExecuteOpenCypherExplainQueryInput {
  /**
   * The openCypher query string.
   *
   * @public
   */
  openCypherQuery: string | undefined;

  /**
   * The openCypher query parameters.
   *
   * @public
   */
  parameters?: string | undefined;

  /**
   * The openCypher `explain` mode. Can be one of: `static`, `dynamic`, or `details`.
   *
   * @public
   */
  explainMode: OpenCypherExplainMode | undefined;
}

/**
 * @public
 */
export interface ExecuteOpenCypherExplainQueryOutput {
  /**
   * A text blob containing the openCypher `explain` results.
   *
   * @public
   */
  results: Uint8Array | undefined;
}

/**
 * @public
 */
export interface ExecuteOpenCypherQueryInput {
  /**
   * The openCypher query string to be executed.
   *
   * @public
   */
  openCypherQuery: string | undefined;

  /**
   * The openCypher query parameters for query execution. See [Examples of openCypher parameterized
   * queries](https://docs.aws.amazon.com/neptune/latest/userguide/opencypher-parameterized-queries.html) for more information.
   *
   * @public
   */
  parameters?: string | undefined;
}

/**
 * @public
 */
export interface ExecuteOpenCypherQueryOutput {
  /**
   * The openCypherquery results.
   *
   * @public
   */
  results: __DocumentType | undefined;
}

/**
 * Structure for expressing the query language version.
 *
 * @public
 */
export interface QueryLanguageVersion {
  /**
   * The version of the query language.
   *
   * @public
   */
  version: string | undefined;
}

/**
 * @public
 */
export interface GetEngineStatusOutput {
  /**
   * Set to `healthy` if the instance is not experiencing problems. If the instance is recovering from a crash or from being rebooted and
   * there are active transactions running from the latest server shutdown, status is set to `recovery`.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * Set to the UTC time at which the current server process started.
   *
   * @public
   */
  startTime?: string | undefined;

  /**
   * Set to the Neptune engine version running on your DB cluster. If this engine version has been manually patched since it was released,
   * the version number is prefixed by `Patch-`.
   *
   * @public
   */
  dbEngineVersion?: string | undefined;

  /**
   * Set to `reader` if the instance is a read-replica, or to `writer` if the instance is the primary instance.
   *
   * @public
   */
  role?: string | undefined;

  /**
   * Set to `enabled` if the DFE engine is fully enabled, or to `viaQueryHint` (the default) if the DFE engine is only used with queries
   * that have the `useDFE` query hint set to `true`.
   *
   * @public
   */
  dfeQueryEngine?: string | undefined;

  /**
   * Contains information about the Gremlin query language available on your cluster. Specifically, it contains a version field that
   * specifies the current TinkerPop version being used by the engine.
   *
   * @public
   */
  gremlin?: QueryLanguageVersion | undefined;

  /**
   * Contains information about the SPARQL query language available on your cluster. Specifically, it contains a version field that
   * specifies the current SPARQL version being used by the engine.
   *
   * @public
   */
  sparql?: QueryLanguageVersion | undefined;

  /**
   * Contains information about the openCypher query language available on your cluster. Specifically, it contains a version field that
   * specifies the current operCypher version being used by the engine.
   *
   * @public
   */
  opencypher?: QueryLanguageVersion | undefined;

  /**
   * Contains Lab Mode settings being used by the engine.
   *
   * @public
   */
  labMode?: Record<string, string> | undefined;

  /**
   * If there are transactions being rolled back, this field is set to the number of such transactions. If there are none, the field doesn't
   * appear at all.
   *
   * @public
   */
  rollingBackTrxCount?: number | undefined;

  /**
   * Set to the start time of the earliest transaction being rolled back. If no transactions are being rolled back, the field doesn't appear
   * at all.
   *
   * @public
   */
  rollingBackTrxEarliestStartTime?: string | undefined;

  /**
   * Contains status information about the features enabled on your DB cluster.
   *
   * @public
   */
  features?: Record<string, __DocumentType> | undefined;

  /**
   * Contains information about the current settings on your DB cluster. For example, contains the current cluster query timeout setting
   * (`clusterQueryTimeoutInMs`).
   *
   * @public
   */
  settings?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetGremlinQueryStatusInput {
  /**
   * The unique identifier that identifies the Gremlin query.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * Structure to capture query statistics such as how many queries are running, accepted or waiting and their details.
 *
 * @public
 */
export interface QueryEvalStats {
  /**
   * Indicates how long the query waited, in milliseconds.
   *
   * @public
   */
  waited?: number | undefined;

  /**
   * The number of milliseconds the query has been running so far.
   *
   * @public
   */
  elapsed?: number | undefined;

  /**
   * Set to `TRUE` if the query was cancelled, or FALSE otherwise.
   *
   * @public
   */
  cancelled?: boolean | undefined;

  /**
   * The number of subqueries in this query.
   *
   * @public
   */
  subqueries?: __DocumentType | undefined;
}

/**
 * @public
 */
export interface GetGremlinQueryStatusOutput {
  /**
   * The ID of the query for which status is being returned.
   *
   * @public
   */
  queryId?: string | undefined;

  /**
   * The Gremlin query string.
   *
   * @public
   */
  queryString?: string | undefined;

  /**
   * The evaluation status of the Gremlin query.
   *
   * @public
   */
  queryEvalStats?: QueryEvalStats | undefined;
}

/**
 * @public
 */
export interface GetIndexRebuildStatusInput {
  /**
   * The unique identifier of the index rebuild job returned by the StartIndexRebuild operation.
   *
   * @public
   */
  rebuildId: string | undefined;
}

/**
 * @public
 */
export interface GetIndexRebuildStatusOutput {
  /**
   * The current status of the rebuild operation. See `RebuildStatus` for possible values: `PREPARING`, `REBUILDING`, `COMPLETED`, `FAILED`,
   * `CANCELLING` or `CANCELLED`.
   *
   * @public
   */
  status: RebuildStatus | undefined;

  /**
   * The scope of the rebuild operation. See `Scope` for possible values: `ALL`, `QUADS`, or `DICTIONARIES`.
   *
   * @public
   */
  scope: Scope | undefined;

  /**
   * The concurrency in effect for this rebuild, as echoed from the original `StartIndexRebuild` request.
   *
   * @public
   */
  concurrency: number | undefined;

  /**
   * The `WriteBufferSize` in effect for this rebuild, as echoed from the original `StartIndexRebuild` request.
   *
   * @public
   */
  writeBufferSize: WriteBufferSize | undefined;

  /**
   * The ISO-8601 timestamp indicating when the index rebuild operation started.
   *
   * @public
   */
  startTime: Date | undefined;

  /**
   * The percentage of the index rebuild operation that has been completed, expressed as an integer from 0 to 100.
   *
   * @public
   */
  progressPercentage: number | undefined;

  /**
   * The estimated ISO-8601 timestamp for when the index rebuild operation will complete. The estimate may change as the operation
   * progresses.
   *
   * @public
   */
  estimatedEndTime?: Date | undefined;

  /**
   * The ISO-8601 timestamp indicating when the index rebuild operation completed. This field is only present when the operation has
   * completed (status is `COMPLETED`, `FAILED`, or `CANCELLED`).
   *
   * @public
   */
  endTime?: Date | undefined;

  /**
   * The reason for the failure, if the rebuild operation failed. This field is only populated when the status is `FAILED`.
   *
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * @public
 */
export interface GetLoaderJobStatusInput {
  /**
   * The load ID of the load job to get the status of.
   *
   * @public
   */
  loadId: string | undefined;

  /**
   * Flag indicating whether or not to include details beyond the overall status (`TRUE` or `FALSE`; the default is `FALSE`).
   *
   * @public
   */
  details?: boolean | undefined;

  /**
   * Flag indicating whether or not to include a list of errors encountered (`TRUE` or `FALSE`; the default is `FALSE`).
   *
   * The list of errors is paged. The `page` and `errorsPerPage` parameters allow you to page through all the errors.
   *
   * @public
   */
  errors?: boolean | undefined;

  /**
   * The error page number (a positive integer; the default is `1`). Only valid when the `errors` parameter is set to `TRUE`.
   *
   * @public
   */
  page?: number | undefined;

  /**
   * The number of errors returned in each page (a positive integer; the default is `10`). Only valid when the `errors` parameter set to
   * `TRUE`.
   *
   * @public
   */
  errorsPerPage?: number | undefined;
}

/**
 * @public
 */
export interface GetLoaderJobStatusOutput {
  /**
   * The HTTP response code for the request.
   *
   * @public
   */
  status: string | undefined;

  /**
   * Status information about the load job, in a layout that could look like this:
   *
   * @public
   */
  payload: __DocumentType | undefined;
}

/**
 * @public
 */
export interface GetMLDataProcessingJobInput {
  /**
   * The unique identifier of the data-processing job to be retrieved.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * Defines a Neptune ML resource.
 *
 * @public
 */
export interface MlResourceDefinition {
  /**
   * The resource name.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The resource ARN.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * The resource status.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The output location.
   *
   * @public
   */
  outputLocation?: string | undefined;

  /**
   * The failure reason, in case of a failure.
   *
   * @public
   */
  failureReason?: string | undefined;

  /**
   * The CloudWatch log URL for the resource.
   *
   * @public
   */
  cloudwatchLogUrl?: string | undefined;
}

/**
 * @public
 */
export interface GetMLDataProcessingJobOutput {
  /**
   * Status of the data processing job.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The unique identifier of this data-processing job.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * Definition of the data processing job.
   *
   * @public
   */
  processingJob?: MlResourceDefinition | undefined;
}

/**
 * @public
 */
export interface GetMLEndpointInput {
  /**
   * The unique identifier of the inference endpoint.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * Contains a Neptune ML configuration.
 *
 * @public
 */
export interface MlConfigDefinition {
  /**
   * The configuration name.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The ARN for the configuration.
   *
   * @public
   */
  arn?: string | undefined;
}

/**
 * @public
 */
export interface GetMLEndpointOutput {
  /**
   * The status of the inference endpoint.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The unique identifier of the inference endpoint.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The endpoint definition.
   *
   * @public
   */
  endpoint?: MlResourceDefinition | undefined;

  /**
   * The endpoint configuration
   *
   * @public
   */
  endpointConfig?: MlConfigDefinition | undefined;
}

/**
 * @public
 */
export interface GetMLModelTrainingJobInput {
  /**
   * The unique identifier of the model-training job to retrieve.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface GetMLModelTrainingJobOutput {
  /**
   * The status of the model training job.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The unique identifier of this model-training job.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The data processing job.
   *
   * @public
   */
  processingJob?: MlResourceDefinition | undefined;

  /**
   * The HPO job.
   *
   * @public
   */
  hpoJob?: MlResourceDefinition | undefined;

  /**
   * The model transform job.
   *
   * @public
   */
  modelTransformJob?: MlResourceDefinition | undefined;

  /**
   * A list of the configurations of the ML models being used.
   *
   * @public
   */
  mlModels?: MlConfigDefinition[] | undefined;
}

/**
 * @public
 */
export interface GetMLModelTransformJobInput {
  /**
   * The unique identifier of the model-transform job to be reetrieved.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface GetMLModelTransformJobOutput {
  /**
   * The status of the model-transform job.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The unique identifier of the model-transform job to be retrieved.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The base data processing job.
   *
   * @public
   */
  baseProcessingJob?: MlResourceDefinition | undefined;

  /**
   * The remote model transform job.
   *
   * @public
   */
  remoteModelTransformJob?: MlResourceDefinition | undefined;

  /**
   * A list of the configuration information for the models being used.
   *
   * @public
   */
  models?: MlConfigDefinition[] | undefined;
}

/**
 * @public
 */
export interface GetOpenCypherQueryStatusInput {
  /**
   * The unique ID of the openCypher query for which to retrieve the query status.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface GetOpenCypherQueryStatusOutput {
  /**
   * The unique ID of the query for which status is being returned.
   *
   * @public
   */
  queryId?: string | undefined;

  /**
   * The openCypher query string.
   *
   * @public
   */
  queryString?: string | undefined;

  /**
   * The openCypher query evaluation status.
   *
   * @public
   */
  queryEvalStats?: QueryEvalStats | undefined;
}

/**
 * Information about the characteristic sets generated in the statistics.
 *
 * @public
 */
export interface StatisticsSummary {
  /**
   * The total number of signatures across all characteristic sets.
   *
   * @public
   */
  signatureCount?: number | undefined;

  /**
   * The total number of characteristic-set instances.
   *
   * @public
   */
  instanceCount?: number | undefined;

  /**
   * The total number of unique predicates.
   *
   * @public
   */
  predicateCount?: number | undefined;
}

/**
 * Contains statistics information. The DFE engine uses information about the data in your Neptune graph to make effective trade-offs when
 * planning query execution. This information takes the form of statistics that include so-called characteristic sets and predicate
 * statistics that can guide query planning. See [Managing statistics for the Neptune DFE to
 * use](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-dfe-statistics.html).
 *
 * @public
 */
export interface Statistics {
  /**
   * Indicates whether or not automatic statistics generation is enabled.
   *
   * @public
   */
  autoCompute?: boolean | undefined;

  /**
   * Indicates whether or not DFE statistics generation is enabled at all.
   *
   * @public
   */
  active?: boolean | undefined;

  /**
   * Reports the ID of the current statistics generation run. A value of -1 indicates that no statistics have been generated.
   *
   * @public
   */
  statisticsId?: string | undefined;

  /**
   * The UTC time at which DFE statistics have most recently been generated.
   *
   * @public
   */
  date?: Date | undefined;

  /**
   * A note about problems in the case where statistics are invalid.
   *
   * @public
   */
  note?: string | undefined;

  /**
   * A StatisticsSummary structure that contains:
   *
   * - `signatureCount` - The total number of signatures across all characteristic sets.
   * - `instanceCount` - The total number of characteristic-set instances.
   * - `predicateCount` - The total number of unique predicates.
   *
   * @public
   */
  signatureInfo?: StatisticsSummary | undefined;
}

/**
 * @public
 */
export interface GetPropertygraphStatisticsOutput {
  /**
   * The HTTP return code of the request. If the request succeeded, the code is 200. See [Common error codes for DFE statistics
   * request](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-dfe-statistics.html#neptune-dfe-statistics-errors) for a list of
   * common errors.
   *
   * @public
   */
  status: string | undefined;

  /**
   * Statistics for property-graph data.
   *
   * @public
   */
  payload: Statistics | undefined;
}

/**
 * @public
 */
export interface GetPropertygraphStreamInput {
  /**
   * Specifies the maximum number of records to return. There is also a size limit of 10 MB on the response that can't be modified and that
   * takes precedence over the number of records specified in the `limit` parameter. The response does include a threshold-breaching record
   * if the 10 MB limit was reached.
   *
   * The range for `limit` is 1 to 100,000, with a default of 10.
   *
   * @public
   */
  limit?: number | undefined;

  /**
   * Can be one of:
   *
   * - `AT_SEQUENCE_NUMBER` - Indicates that reading should start from the event sequence number specified jointly by the `commitNum` and
   *   `opNum` parameters.
   * - `AFTER_SEQUENCE_NUMBER` - Indicates that reading should start right after the event sequence number specified jointly by the
   *   `commitNum` and `opNum` parameters.
   * - `TRIM_HORIZON` - Indicates that reading should start at the last untrimmed record in the system, which is the oldest unexpired (not
   *   yet deleted) record in the change-log stream.
   * - `LATEST` - Indicates that reading should start at the most recent record in the system, which is the latest unexpired (not yet
   *   deleted) record in the change-log stream.
   *
   * @public
   */
  iteratorType?: IteratorType | undefined;

  /**
   * The commit number of the starting record to read from the change-log stream. This parameter is required when `iteratorType`
   * is`AT_SEQUENCE_NUMBER` or `AFTER_SEQUENCE_NUMBER`, and ignored when `iteratorType` is `TRIM_HORIZON` or `LATEST`.
   *
   * @public
   */
  commitNum?: number | undefined;

  /**
   * The operation sequence number within the specified commit to start reading from in the change-log stream data. The default is `1`.
   *
   * @public
   */
  opNum?: number | undefined;

  /**
   * If set to TRUE, Neptune compresses the response using gzip encoding.
   *
   * @public
   */
  encoding?: Encoding | undefined;
}

/**
 * A Gremlin or openCypher change record.
 *
 * @public
 */
export interface PropertygraphData {
  /**
   * The ID of the Gremlin or openCypher element.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The type of this Gremlin or openCypher element. Must be one of:
   *
   * - **`v1`**   -   Vertex label for Gremlin, or node label for openCypher.
   * - **`vp`**   -   Vertex properties for Gremlin, or node properties for openCypher.
   * - **`e`**   -   Edge and edge label for Gremlin, or relationship and relationship type for openCypher.
   * - **`ep`**   -   Edge properties for Gremlin, or relationship properties for openCypher.
   *
   * @public
   */
  type: string | undefined;

  /**
   * The property name. For element labels, this is `label`.
   *
   * @public
   */
  key: string | undefined;

  /**
   * This is a JSON object that contains a value field for the value itself, and a datatype field for the JSON data type of that value:
   *
   * @public
   */
  value: __DocumentType | undefined;

  /**
   * If this is an edge (type = `e`), the ID of the corresponding `from` vertex or source node.
   *
   * @public
   */
  from?: string | undefined;

  /**
   * If this is an edge (type = `e`), the ID of the corresponding `to` vertex or target node.
   *
   * @public
   */
  to?: string | undefined;
}

/**
 * Structure of a property graph record.
 *
 * @public
 */
export interface PropertygraphRecord {
  /**
   * The time at which the commit for the transaction was requested, in milliseconds from the Unix epoch.
   *
   * @public
   */
  commitTimestampInMillis: number | undefined;

  /**
   * The sequence identifier of the stream change record.
   *
   * @public
   */
  eventId: Record<string, string> | undefined;

  /**
   * The serialized Gremlin or openCypher change record.
   *
   * @public
   */
  data: PropertygraphData | undefined;

  /**
   * The operation that created the change.
   *
   * @public
   */
  op: string | undefined;

  /**
   * Only present if this operation is the last one in its transaction. If present, it is set to true. It is useful for ensuring that an
   * entire transaction is consumed.
   *
   * @public
   */
  isLastOp?: boolean | undefined;
}

/**
 * @public
 */
export interface GetPropertygraphStreamOutput {
  /**
   * Sequence identifier of the last change in the stream response.
   *
   * An event ID is composed of two fields: a `commitNum`, which identifies a transaction that changed the graph, and an `opNum`, which
   * identifies a specific operation within that transaction:
   *
   * @public
   */
  lastEventId: Record<string, string> | undefined;

  /**
   * The time at which the commit for the transaction was requested, in milliseconds from the Unix epoch.
   *
   * @public
   */
  lastTrxTimestampInMillis: number | undefined;

  /**
   * Serialization format for the change records being returned. Currently, the only supported value is `PG_JSON`.
   *
   * @public
   */
  format: string | undefined;

  /**
   * An array of serialized change-log stream records included in the response.
   *
   * @public
   */
  records: PropertygraphRecord[] | undefined;

  /**
   * The total number of records in the response.
   *
   * @public
   */
  totalRecords: number | undefined;
}

/**
 * @public
 */
export interface GetPropertygraphSummaryInput {
  /**
   * Mode can take one of two values: `BASIC` (the default), and `DETAILED`.
   *
   * @public
   */
  mode?: GraphSummaryType | undefined;
}

/**
 * An edge structure.
 *
 * @public
 */
export interface EdgeStructure {
  /**
   * The number of edges that have this specific structure.
   *
   * @public
   */
  count?: number | undefined;

  /**
   * A list of edge properties present in this specific structure.
   *
   * @public
   */
  edgeProperties?: string[] | undefined;
}

/**
 * A node structure.
 *
 * @public
 */
export interface NodeStructure {
  /**
   * Number of nodes that have this specific structure.
   *
   * @public
   */
  count?: number | undefined;

  /**
   * A list of the node properties present in this specific structure.
   *
   * @public
   */
  nodeProperties?: string[] | undefined;

  /**
   * A list of distinct outgoing edge labels present in this specific structure.
   *
   * @public
   */
  distinctOutgoingEdgeLabels?: string[] | undefined;
}

/**
 * The graph summary API returns a read-only list of node and edge labels and property keys, along with counts of nodes, edges, and
 * properties. See [Graph summary response for a property graph
 * (PG)](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-graph-summary.html#neptune-graph-summary-pg-response).
 *
 * @public
 */
export interface PropertygraphSummary {
  /**
   * The number of nodes in the graph.
   *
   * @public
   */
  numNodes?: number | undefined;

  /**
   * The number of edges in the graph.
   *
   * @public
   */
  numEdges?: number | undefined;

  /**
   * The number of distinct node labels in the graph.
   *
   * @public
   */
  numNodeLabels?: number | undefined;

  /**
   * The number of distinct edge labels in the graph.
   *
   * @public
   */
  numEdgeLabels?: number | undefined;

  /**
   * A list of the distinct node labels in the graph.
   *
   * @public
   */
  nodeLabels?: string[] | undefined;

  /**
   * A list of the distinct edge labels in the graph.
   *
   * @public
   */
  edgeLabels?: string[] | undefined;

  /**
   * A list of the distinct node properties in the graph, along with the count of nodes where each property is used.
   *
   * @public
   */
  numNodeProperties?: number | undefined;

  /**
   * The number of distinct edge properties in the graph.
   *
   * @public
   */
  numEdgeProperties?: number | undefined;

  /**
   * The number of distinct node properties in the graph.
   *
   * @public
   */
  nodeProperties?: Record<string, number>[] | undefined;

  /**
   * A list of the distinct edge properties in the graph, along with the count of edges where each property is used.
   *
   * @public
   */
  edgeProperties?: Record<string, number>[] | undefined;

  /**
   * The total number of usages of all node properties.
   *
   * @public
   */
  totalNodePropertyValues?: number | undefined;

  /**
   * The total number of usages of all edge properties.
   *
   * @public
   */
  totalEdgePropertyValues?: number | undefined;

  /**
   * This field is only present when the requested mode is `DETAILED`. It contains a list of node structures.
   *
   * @public
   */
  nodeStructures?: NodeStructure[] | undefined;

  /**
   * This field is only present when the requested mode is `DETAILED`. It contains a list of edge structures.
   *
   * @public
   */
  edgeStructures?: EdgeStructure[] | undefined;
}

/**
 * Payload for the property graph summary response.
 *
 * @public
 */
export interface PropertygraphSummaryValueMap {
  /**
   * The version of this graph summary response.
   *
   * @public
   */
  version?: string | undefined;

  /**
   * The timestamp, in ISO 8601 format, of the time at which Neptune last computed statistics.
   *
   * @public
   */
  lastStatisticsComputationTime?: Date | undefined;

  /**
   * The graph summary.
   *
   * @public
   */
  graphSummary?: PropertygraphSummary | undefined;
}

/**
 * @public
 */
export interface GetPropertygraphSummaryOutput {
  /**
   * The HTTP return code of the request. If the request succeeded, the code is 200.
   *
   * @public
   */
  statusCode?: number | undefined;

  /**
   * Payload containing the property graph summary response.
   *
   * @public
   */
  payload?: PropertygraphSummaryValueMap | undefined;
}

/**
 * @public
 */
export interface GetRDFGraphSummaryInput {
  /**
   * Mode can take one of two values: `BASIC` (the default), and `DETAILED`.
   *
   * @public
   */
  mode?: GraphSummaryType | undefined;
}

/**
 * A subject structure.
 *
 * @public
 */
export interface SubjectStructure {
  /**
   * Number of occurrences of this specific structure.
   *
   * @public
   */
  count?: number | undefined;

  /**
   * A list of predicates present in this specific structure.
   *
   * @public
   */
  predicates?: string[] | undefined;
}

/**
 * The RDF graph summary API returns a read-only list of classes and predicate keys, along with counts of quads, subjects, and predicates.
 *
 * @public
 */
export interface RDFGraphSummary {
  /**
   * The number of distinct subjects in the graph.
   *
   * @public
   */
  numDistinctSubjects?: number | undefined;

  /**
   * The number of distinct predicates in the graph.
   *
   * @public
   */
  numDistinctPredicates?: number | undefined;

  /**
   * The number of quads in the graph.
   *
   * @public
   */
  numQuads?: number | undefined;

  /**
   * The number of classes in the graph.
   *
   * @public
   */
  numClasses?: number | undefined;

  /**
   * A list of the classes in the graph.
   *
   * @public
   */
  classes?: string[] | undefined;

  /**
   * "A list of predicates in the graph, along with the predicate counts.
   *
   * @public
   */
  predicates?: Record<string, number>[] | undefined;

  /**
   * This field is only present when the request mode is `DETAILED`. It contains a list of subject structures.
   *
   * @public
   */
  subjectStructures?: SubjectStructure[] | undefined;
}

/**
 * Payload for an RDF graph summary response.
 *
 * @public
 */
export interface RDFGraphSummaryValueMap {
  /**
   * The version of this graph summary response.
   *
   * @public
   */
  version?: string | undefined;

  /**
   * The timestamp, in ISO 8601 format, of the time at which Neptune last computed statistics.
   *
   * @public
   */
  lastStatisticsComputationTime?: Date | undefined;

  /**
   * The graph summary of an RDF graph. See [Graph summary response for an RDF
   * graph](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-graph-summary.html#neptune-graph-summary-rdf-response).
   *
   * @public
   */
  graphSummary?: RDFGraphSummary | undefined;
}

/**
 * @public
 */
export interface GetRDFGraphSummaryOutput {
  /**
   * The HTTP return code of the request. If the request succeeded, the code is 200.
   *
   * @public
   */
  statusCode?: number | undefined;

  /**
   * Payload for an RDF graph summary response
   *
   * @public
   */
  payload?: RDFGraphSummaryValueMap | undefined;
}

/**
 * @public
 */
export interface GetSparqlStatisticsOutput {
  /**
   * The HTTP return code of the request. If the request succeeded, the code is 200. See [Common error codes for DFE statistics
   * request](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-dfe-statistics.html#neptune-dfe-statistics-errors) for a list of
   * common errors.
   *
   * When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must
   * have a policy attached that allows the
   * [neptune-db:GetStatisticsStatus](https://docs.aws.amazon.com/neptune/latest/userguide/iam-dp-actions.html#getstatisticsstatus) IAM
   * action in that cluster.
   *
   * @public
   */
  status: string | undefined;

  /**
   * Statistics for RDF data.
   *
   * @public
   */
  payload: Statistics | undefined;
}

/**
 * @public
 */
export interface GetSparqlStreamInput {
  /**
   * Specifies the maximum number of records to return. There is also a size limit of 10 MB on the response that can't be modified and that
   * takes precedence over the number of records specified in the `limit` parameter. The response does include a threshold-breaching record
   * if the 10 MB limit was reached.
   *
   * The range for `limit` is 1 to 100,000, with a default of 10.
   *
   * @public
   */
  limit?: number | undefined;

  /**
   * Can be one of:
   *
   * - `AT_SEQUENCE_NUMBER` - Indicates that reading should start from the event sequence number specified jointly by the `commitNum` and
   *   `opNum` parameters.
   * - `AFTER_SEQUENCE_NUMBER` - Indicates that reading should start right after the event sequence number specified jointly by the
   *   `commitNum` and `opNum` parameters.
   * - `TRIM_HORIZON` - Indicates that reading should start at the last untrimmed record in the system, which is the oldest unexpired (not
   *   yet deleted) record in the change-log stream.
   * - `LATEST` - Indicates that reading should start at the most recent record in the system, which is the latest unexpired (not yet
   *   deleted) record in the change-log stream.
   *
   * @public
   */
  iteratorType?: IteratorType | undefined;

  /**
   * The commit number of the starting record to read from the change-log stream. This parameter is required when `iteratorType`
   * is`AT_SEQUENCE_NUMBER` or `AFTER_SEQUENCE_NUMBER`, and ignored when `iteratorType` is `TRIM_HORIZON` or `LATEST`.
   *
   * @public
   */
  commitNum?: number | undefined;

  /**
   * The operation sequence number within the specified commit to start reading from in the change-log stream data. The default is `1`.
   *
   * @public
   */
  opNum?: number | undefined;

  /**
   * If set to TRUE, Neptune compresses the response using gzip encoding.
   *
   * @public
   */
  encoding?: Encoding | undefined;
}

/**
 * Neptune logs are converted to SPARQL quads in the graph using the Resource Description Framework (RDF)
 * [N-QUADS](https://www.w3.org/TR/n-quads/) language defined in the W3C RDF 1.1 N-Quads specification
 *
 * @public
 */
export interface SparqlData {
  /**
   * Holds an [N-QUADS](https://www.w3.org/TR/n-quads/) statement expressing the changed quad.
   *
   * @public
   */
  stmt: string | undefined;
}

/**
 * A serialized SPARQL stream record capturing a change-log entry for the RDF graph.
 *
 * @public
 */
export interface SparqlRecord {
  /**
   * The time at which the commit for the transaction was requested, in milliseconds from the Unix epoch.
   *
   * @public
   */
  commitTimestampInMillis: number | undefined;

  /**
   * The sequence identifier of the stream change record.
   *
   * @public
   */
  eventId: Record<string, string> | undefined;

  /**
   * The serialized SPARQL change record. The serialization formats of each record are described in more detail in [Serialization Formats in
   * Neptune Streams](https://docs.aws.amazon.com/neptune/latest/userguide/streams-change-formats.html).
   *
   * @public
   */
  data: SparqlData | undefined;

  /**
   * The operation that created the change.
   *
   * @public
   */
  op: string | undefined;

  /**
   * Only present if this operation is the last one in its transaction. If present, it is set to true. It is useful for ensuring that an
   * entire transaction is consumed.
   *
   * @public
   */
  isLastOp?: boolean | undefined;
}

/**
 * @public
 */
export interface GetSparqlStreamOutput {
  /**
   * Sequence identifier of the last change in the stream response.
   *
   * An event ID is composed of two fields: a `commitNum`, which identifies a transaction that changed the graph, and an `opNum`, which
   * identifies a specific operation within that transaction:
   *
   * @public
   */
  lastEventId: Record<string, string> | undefined;

  /**
   * The time at which the commit for the transaction was requested, in milliseconds from the Unix epoch.
   *
   * @public
   */
  lastTrxTimestampInMillis: number | undefined;

  /**
   * Serialization format for the change records being returned. Currently, the only supported value is `NQUADS`.
   *
   * @public
   */
  format: string | undefined;

  /**
   * An array of serialized change-log stream records included in the response.
   *
   * @public
   */
  records: SparqlRecord[] | undefined;

  /**
   * The total number of records in the response.
   *
   * @public
   */
  totalRecords: number | undefined;
}

/**
 * Contains storage size and entry count metrics.
 *
 * @public
 */
export interface StorageMetrics {
  /**
   * Storage size in bytes.
   *
   * @public
   */
  sizeInBytes: number | undefined;

  /**
   * The number of entries.
   *
   * @public
   */
  count: number | undefined;
}

/**
 * Contains dictionary storage metrics for the Neptune database, including total dictionary size and entry count, and the size and count
 * for blob (large value) entries.
 *
 * @public
 */
export interface DictionariesInfo {
  /**
   * The total size and entry count across all dictionary entries.
   *
   * @public
   */
  total?: StorageMetrics | undefined;

  /**
   * The size and entry count for the blob (large value) dictionary entries.
   *
   * @public
   */
  blobs?: StorageMetrics | undefined;
}

/**
 * Contains storage information about quad indexes.
 *
 * @public
 */
export interface QuadsInfo {
  /**
   * Size and count information for the SPOG quad index.
   *
   * @public
   */
  SPOG?: StorageMetrics | undefined;

  /**
   * Size and count information for the POGS quad index.
   *
   * @public
   */
  POGS?: StorageMetrics | undefined;

  /**
   * Size and count information for the GPSO quad index.
   *
   * @public
   */
  GPSO?: StorageMetrics | undefined;

  /**
   * Size and count information for the OSGP quad index. This index is optional. For details on how to enable it and evaluate the benefits
   * and costs, see [Neptune Data Model](https://docs.aws.amazon.com/neptune/latest/userguide/feature-overview-data-model.html).
   *
   * @public
   */
  OSGP?: StorageMetrics | undefined;

  /**
   * Size and count information for the PZSOG quad index.
   *
   * @public
   */
  PZSOG?: StorageMetrics | undefined;
}

/**
 * Contains storage information about quad indexes for both RDF and Property Graph data models.
 *
 * @public
 */
export interface QuadsIndexesInfo {
  /**
   * Contains quad index information for the RDF (SPARQL) data model.
   *
   * @public
   */
  RDF?: QuadsInfo | undefined;

  /**
   * Contains quad index information for the Property Graph (Gremlin/openCypher) data model.
   *
   * @public
   */
  PG?: QuadsInfo | undefined;
}

/**
 * Contains storage metrics for the Neptune undo logs, including the total size in bytes and the number of entries in the undo log list.
 *
 * @public
 */
export interface UndoLogsMetrics {
  /**
   * The total size of the undo logs in bytes.
   *
   * @public
   */
  sizeInBytes: number | undefined;

  /**
   * The number of entries in the undo log list.
   *
   * @public
   */
  listSize: number | undefined;
}

/**
 * @public
 */
export interface GetStorageOutput {
  /**
   * The approximate total amount of storage used by the Neptune database instance, in bytes.
   *
   * @public
   */
  totalStorageBytesUsed?: number | undefined;

  /**
   * Contains information about the quad indexes, including counts and sizes for both RDF (SPARQL) and Property Graph (Gremlin/openCypher)
   * data.
   *
   * @public
   */
  quads?: QuadsIndexesInfo | undefined;

  /**
   * Contains information about the dictionaries, including total dictionary storage and the portion used by blob entries. For additional
   * details on the storage of the Neptune dictionary, see [Neptune Storage
   * Billing](https://docs.aws.amazon.com/neptune/latest/userguide/feature-overview-storage.html#feature-overview-storage-billing).
   *
   * @public
   */
  dictionaries?: DictionariesInfo | undefined;

  /**
   * Contains information about the undo logs. The `sizeInBytes` field represents the total size of the undo logs in bytes, and the
   * `listSize` field represents the number of entries in the undo log list.
   *
   * @public
   */
  undoLogs?: UndoLogsMetrics | undefined;

  /**
   * Contains storage metrics for the Neptune change-log streams, including size in bytes and entry count.
   *
   * @public
   */
  streams?: StorageMetrics | undefined;

  /**
   * Contains storage metrics for the Neptune DFE engine statistics, including size in bytes and entry count.
   *
   * @public
   */
  dfeStatistics?: StorageMetrics | undefined;

  /**
   * Contains storage metrics for the Neptune schema, including size in bytes and entry count.
   *
   * @public
   */
  schema?: StorageMetrics | undefined;

  /**
   * Contains storage metrics for Neptune system metadata, including size in bytes and entry count.
   *
   * @public
   */
  internals?: StorageMetrics | undefined;
}

/**
 * @public
 */
export interface ListGremlinQueriesInput {
  /**
   * If set to `TRUE`, the list returned includes waiting queries. The default is `FALSE`;
   *
   * @public
   */
  includeWaiting?: boolean | undefined;
}

/**
 * Captures the status of a Gremlin query (see the [Gremlin query status
 * API](https://docs.aws.amazon.com/neptune/latest/userguide/gremlin-api-status.html) page).
 *
 * @public
 */
export interface GremlinQueryStatus {
  /**
   * The ID of the Gremlin query.
   *
   * @public
   */
  queryId?: string | undefined;

  /**
   * The query string of the Gremlin query.
   *
   * @public
   */
  queryString?: string | undefined;

  /**
   * The query statistics of the Gremlin query.
   *
   * @public
   */
  queryEvalStats?: QueryEvalStats | undefined;
}

/**
 * @public
 */
export interface ListGremlinQueriesOutput {
  /**
   * The number of queries that have been accepted but not yet completed, including queries in the queue.
   *
   * @public
   */
  acceptedQueryCount?: number | undefined;

  /**
   * The number of Gremlin queries currently running.
   *
   * @public
   */
  runningQueryCount?: number | undefined;

  /**
   * A list of the current queries.
   *
   * @public
   */
  queries?: GremlinQueryStatus[] | undefined;
}

/**
 * @public
 */
export interface ListIndexRebuildsOutput {
  /**
   * A list of unique identifiers for index rebuild operations. Use each ID with the GetIndexRebuildStatus operation to retrieve detailed
   * status information.
   *
   * @public
   */
  rebuildIds: string[] | undefined;
}

/**
 * @public
 */
export interface ListLoaderJobsInput {
  /**
   * The number of load IDs to list. Must be a positive integer greater than zero and not more than `100` (which is the default).
   *
   * @public
   */
  limit?: number | undefined;

  /**
   * An optional parameter that can be used to exclude the load IDs of queued load requests when requesting a list of load IDs by setting
   * the parameter to `FALSE`. The default value is `TRUE`.
   *
   * @public
   */
  includeQueuedLoads?: boolean | undefined;
}

/**
 * Contains a list of load IDs.
 *
 * @public
 */
export interface LoaderIdResult {
  /**
   * A list of load IDs.
   *
   * @public
   */
  loadIds?: string[] | undefined;
}

/**
 * @public
 */
export interface ListLoaderJobsOutput {
  /**
   * Returns the status of the job list request.
   *
   * @public
   */
  status: string | undefined;

  /**
   * The requested list of job IDs.
   *
   * @public
   */
  payload: LoaderIdResult | undefined;
}

/**
 * @public
 */
export interface ListMLDataProcessingJobsInput {
  /**
   * The maximum number of items to return (from 1 to 1024; the default is 10).
   *
   * @public
   */
  maxItems?: number | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface ListMLDataProcessingJobsOutput {
  /**
   * A page listing data processing job IDs.
   *
   * @public
   */
  ids?: string[] | undefined;
}

/**
 * @public
 */
export interface ListMLEndpointsInput {
  /**
   * The maximum number of items to return (from 1 to 1024; the default is 10.
   *
   * @public
   */
  maxItems?: number | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface ListMLEndpointsOutput {
  /**
   * A page from the list of inference endpoint IDs.
   *
   * @public
   */
  ids?: string[] | undefined;
}

/**
 * @public
 */
export interface ListMLModelTrainingJobsInput {
  /**
   * The maximum number of items to return (from 1 to 1024; the default is 10).
   *
   * @public
   */
  maxItems?: number | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface ListMLModelTrainingJobsOutput {
  /**
   * A page of the list of model training job IDs.
   *
   * @public
   */
  ids?: string[] | undefined;
}

/**
 * @public
 */
export interface ListMLModelTransformJobsInput {
  /**
   * The maximum number of items to return (from 1 to 1024; the default is 10).
   *
   * @public
   */
  maxItems?: number | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface ListMLModelTransformJobsOutput {
  /**
   * A page from the list of model transform IDs.
   *
   * @public
   */
  ids?: string[] | undefined;
}

/**
 * @public
 */
export interface ListOpenCypherQueriesInput {
  /**
   * When set to `TRUE` and other parameters are not present, causes status information to be returned for waiting queries as well as for
   * running queries.
   *
   * @public
   */
  includeWaiting?: boolean | undefined;
}

/**
 * @public
 */
export interface ListOpenCypherQueriesOutput {
  /**
   * The number of queries that have been accepted but not yet completed, including queries in the queue.
   *
   * @public
   */
  acceptedQueryCount?: number | undefined;

  /**
   * The number of currently running openCypher queries.
   *
   * @public
   */
  runningQueryCount?: number | undefined;

  /**
   * A list of current openCypher queries.
   *
   * @public
   */
  queries?: GremlinQueryStatus[] | undefined;
}

/**
 * @public
 */
export interface ManagePropertygraphStatisticsInput {
  /**
   * The statistics generation mode. One of: `DISABLE_AUTOCOMPUTE`, `ENABLE_AUTOCOMPUTE`, or `REFRESH`, the last of which manually triggers
   * DFE statistics generation.
   *
   * @public
   */
  mode?: StatisticsAutoGenerationMode | undefined;
}

/**
 * Statistics for `REFRESH` mode.
 *
 * @public
 */
export interface RefreshStatisticsIdMap {
  /**
   * The ID of the statistics generation run that is currently occurring.
   *
   * @public
   */
  statisticsId?: string | undefined;
}

/**
 * @public
 */
export interface ManagePropertygraphStatisticsOutput {
  /**
   * The HTTP return code of the request. If the request succeeded, the code is 200.
   *
   * @public
   */
  status: string | undefined;

  /**
   * This is only returned for refresh mode.
   *
   * @public
   */
  payload?: RefreshStatisticsIdMap | undefined;
}

/**
 * @public
 */
export interface ManageSparqlStatisticsInput {
  /**
   * The statistics generation mode. One of: `DISABLE_AUTOCOMPUTE`, `ENABLE_AUTOCOMPUTE`, or `REFRESH`, the last of which manually triggers
   * DFE statistics generation.
   *
   * @public
   */
  mode?: StatisticsAutoGenerationMode | undefined;
}

/**
 * @public
 */
export interface ManageSparqlStatisticsOutput {
  /**
   * The HTTP return code of the request. If the request succeeded, the code is 200.
   *
   * @public
   */
  status: string | undefined;

  /**
   * This is only returned for refresh mode.
   *
   * @public
   */
  payload?: RefreshStatisticsIdMap | undefined;
}

/**
 * @public
 */
export interface StartIndexRebuildInput {
  /**
   * Specifies the scope of the rebuild operation. Possible values are:
   *
   * - `ALL` - Rebuild all (quads and dictionaries). This is the default if not specified.
   * - `QUADS` - Rebuild only the quad indexes.
   * - `DICTIONARIES` - Rebuild only the dictionaries.
   *
   * @public
   */
  scope?: Scope | undefined;

  /**
   * The number of concurrent indexes to rebuild in parallel. If not specified, defaults to `1`.
   *
   * Valid values are between `1` and the number of vCPUs available on the writer instance. If the value exceeds the available vCPUs, it is
   * capped at the maximum instead of returning an `InvalidParameterException`. The effective (capped) value is returned in the response.
   *
   * Higher concurrency can shorten the overall rebuild, but also increases CPU and I/O load during the operation.
   *
   * @public
   */
  concurrency?: number | undefined;

  /**
   * Controls the buffer size used for tracking concurrent write operations during the index rebuild. If your database has high write
   * traffic during the rebuild, a larger buffer prevents the operation from failing due to buffer overflow. Possible values are:
   *
   * - `LOW` - Suitable for databases with light to moderate write activity. This is the default.
   * - `MEDIUM` - Recommended for databases with sustained write traffic or bulk loading.
   * - `HIGH` - Use when rebuilding indexes during heavy write workloads or continuous bulk data ingestion.
   *
   * If your rebuild fails and you are actively writing data to the database, retry with a higher `writeBufferSize` value. For bulk load
   * operations, consider using `HIGH`.
   *
   * @public
   */
  writeBufferSize?: WriteBufferSize | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don't specify a client token, the
   * SDK automatically generates one.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartIndexRebuildOutput {
  /**
   * The current status of the rebuild operation. See `RebuildStatus` for possible values.
   *
   * @public
   */
  status: RebuildStatus | undefined;

  /**
   * The unique identifier for the index rebuild job. Use this ID with the GetIndexRebuildStatus operation to check the progress of the
   * rebuild.
   *
   * @public
   */
  rebuildId: string | undefined;

  /**
   * The scope of the rebuild operation that was requested. See `Scope` for possible values: `ALL`, `QUADS`, or `DICTIONARIES`.
   *
   * @public
   */
  scope: Scope | undefined;

  /**
   * The effective concurrency used for this rebuild. This is the value supplied in the request, capped at the number of vCPUs on the writer
   * instance.
   *
   * @public
   */
  concurrency: number | undefined;

  /**
   * The `WriteBufferSize` applied to this rebuild. See the `WriteBufferSize` enum for possible values.
   *
   * @public
   */
  writeBufferSize: WriteBufferSize | undefined;
}

/**
 * @public
 */
export interface StartLoaderJobInput {
  /**
   * The `source` parameter accepts an S3 URI that identifies a single file, multiple files, a folder, or multiple folders. Neptune loads
   * every data file in any folder that is specified.
   *
   * The URI can be in any of the following formats.
   *
   * - `s3://(bucket_name)/(object-key-name)`
   * - `https://s3.amazonaws.com/(bucket_name)/(object-key-name)`
   * - `https://s3.us-east-1.amazonaws.com/(bucket_name)/(object-key-name)`
   *
   * The `object-key-name` element of the URI is equivalent to the
   * [prefix](https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjects.html#API_ListObjects_RequestParameters) parameter in an S3
   * [ListObjects](https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjects.html) API call. It identifies all the objects in the
   * specified S3 bucket whose names begin with that prefix. That can be a single file or folder, or multiple files and/or folders.
   *
   * The specified folder or folders can contain multiple vertex files and multiple edge files.
   *
   * @public
   */
  source: string | undefined;

  /**
   * The format of the data. For more information about data formats for the Neptune `Loader` command, see [Load Data
   * Formats](https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load-tutorial-format.html).
   *
   * **Allowed values**
   *
   * - **`csv`** for the [Gremlin CSV data
   *   format](https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load-tutorial-format-gremlin.html).
   * - **`opencypher`** for the [openCypher CSV data
   *   format](https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load-tutorial-format-opencypher.html).
   * - **`ntriples`** for the [N-Triples RDF data format](https://www.w3.org/TR/n-triples/).
   * - **`nquads`** for the [N-Quads RDF data format](https://www.w3.org/TR/n-quads/).
   * - **`rdfxml`** for the [RDF\XML RDF data format](https://www.w3.org/TR/rdf-syntax-grammar/).
   * - **`turtle`** for the [Turtle RDF data format](https://www.w3.org/TR/turtle/).
   *
   * @public
   */
  format: Format | undefined;

  /**
   * The Amazon region of the S3 bucket. This must match the Amazon Region of the DB cluster.
   *
   * @public
   */
  s3BucketRegion: S3BucketRegion | undefined;

  /**
   * The Amazon Resource Name (ARN) for an IAM role to be assumed by the Neptune DB instance for access to the S3 bucket. The IAM role ARN
   * provided here should be attached to the DB cluster (see [Adding the IAM Role to an Amazon Neptune
   * Cluster](https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load-tutorial-IAM-add-role-cluster.html).
   *
   * @public
   */
  iamRoleArn: string | undefined;

  /**
   * The load job mode.
   *
   * *Allowed values*: `RESUME`, `NEW`, `AUTO`.
   *
   * *Default value*: `AUTO`.
   *
   * **- `RESUME` - In RESUME mode, the loader looks for a previous load from this source, and if it finds one, resumes that load job. If no
   * previous load job is found, the loader stops.
   *
   *   The loader avoids reloading files that were successfully loaded in a previous job. It only tries to process failed files. If you
   *   dropped previously loaded data from your Neptune cluster, that data is not reloaded in this mode. If a previous load job loaded all
   *   files from the same source successfully, nothing is reloaded, and the loader returns success.
   * - `NEW` - In NEW mode, the creates a new load request regardless of any previous loads. You can use this mode to reload all the data
   *   from a source after dropping previously loaded data from your Neptune cluster, or to load new data available at the same source.
   * - `AUTO` - In AUTO mode, the loader looks for a previous load job from the same source, and if it finds one, resumes that job, just as
   *   in `RESUME` mode.
   *
   *   If the loader doesn't find a previous load job from the same source, it loads all data from the source, just as in `NEW` mode.**
   * @public
   */
  mode?: Mode | undefined;

  /**
   * **`failOnError`** - A flag to toggle a complete stop on an error.
   *
   * *Allowed values*: `"TRUE"`, `"FALSE"`.
   *
   * *Default value*: `"TRUE"`.
   *
   * When this parameter is set to `"FALSE"`, the loader tries to load all the data in the location specified, skipping any entries with
   * errors.
   *
   * When this parameter is set to `"TRUE"`, the loader stops as soon as it encounters an error. Data loaded up to that point persists.
   *
   * @public
   */
  failOnError?: boolean | undefined;

  /**
   * The optional `parallelism` parameter can be set to reduce the number of threads used by the bulk load process.
   *
   * *Allowed values*:
   *
   * - `LOW` –   The number of threads used is the number of available vCPUs divided by 8.
   * - `MEDIUM` –   The number of threads used is the number of available vCPUs divided by 2.
   * - `HIGH` –   The number of threads used is the same as the number of available vCPUs.
   * - `OVERSUBSCRIBE` –   The number of threads used is the number of available vCPUs multiplied by 2. If this value is used, the bulk
   *   loader takes up all available resources.
   *
   *   This does not mean, however, that the `OVERSUBSCRIBE` setting results in 100% CPU utilization. Because the load operation is I/O
   *   bound, the highest CPU utilization to expect is in the 60% to 70% range.
   *
   * *Default value*: `HIGH`
   *
   * The `parallelism` setting can sometimes result in a deadlock between threads when loading openCypher data. When this happens, Neptune
   * returns the `LOAD_DATA_DEADLOCK` error. You can generally fix the issue by setting `parallelism` to a lower setting and retrying the
   * load command.
   *
   * @public
   */
  parallelism?: Parallelism | undefined;

  /**
   * **`parserConfiguration`**   –   An optional object with additional parser configuration values. Each of the child parameters is also
   * optional:
   *
   * **- **`namedGraphUri`** - The default graph for all RDF formats when no graph is specified (for non-quads formats and NQUAD entries
   * with no graph).
   *
   *   The default is `https://aws.amazon.com/neptune/vocab/v01/DefaultNamedGraph`.
   * - **`baseUri`** - The base URI for RDF/XML and Turtle formats.
   *
   *   The default is `https://aws.amazon.com/neptune/default`.
   * - **`allowEmptyStrings`** - Gremlin users need to be able to pass empty string values("") as node and edge properties when loading CSV
   *   data. If `allowEmptyStrings` is set to `false` (the default), such empty strings are treated as nulls and are not loaded.
   *
   *   If `allowEmptyStrings` is set to `true`, the loader treats empty strings as valid property values and loads them accordingly.**
   * @public
   */
  parserConfiguration?: Record<string, string> | undefined;

  /**
   * `updateSingleCardinalityProperties` is an optional parameter that controls how the bulk loader treats a new value for
   * single-cardinality vertex or edge properties. This is not supported for loading openCypher data.
   *
   * *Allowed values*: `"TRUE"`, `"FALSE"`.
   *
   * *Default value*: `"FALSE"`.
   *
   * By default, or when `updateSingleCardinalityProperties` is explicitly set to `"FALSE"`, the loader treats a new value as an error,
   * because it violates single cardinality.
   *
   * When `updateSingleCardinalityProperties` is set to `"TRUE"`, on the other hand, the bulk loader replaces the existing value with the
   * new one. If multiple edge or single-cardinality vertex property values are provided in the source file(s) being loaded, the final value
   * at the end of the bulk load could be any one of those new values. The loader only guarantees that the existing value has been replaced
   * by one of the new ones.
   *
   * @public
   */
  updateSingleCardinalityProperties?: boolean | undefined;

  /**
   * This is an optional flag parameter that indicates whether the load request can be queued up or not.
   *
   * You don't have to wait for one load job to complete before issuing the next one, because Neptune can queue up as many as 64 jobs at a
   * time, provided that their `queueRequest` parameters are all set to `"TRUE"`. The queue order of the jobs will be first-in-first-out
   * (FIFO).
   *
   * If the `queueRequest` parameter is omitted or set to `"FALSE"`, the load request will fail if another load job is already running.
   *
   * *Allowed values*: `"TRUE"`, `"FALSE"`.
   *
   * *Default value*: `"FALSE"`.
   *
   * @public
   */
  queueRequest?: boolean | undefined;

  /**
   * This is an optional parameter that can make a queued load request contingent on the successful completion of one or more previous jobs
   * in the queue.
   *
   * Neptune can queue up as many as 64 load requests at a time, if their `queueRequest` parameters are set to `"TRUE"`. The `dependencies`
   * parameter lets you make execution of such a queued request dependent on the successful completion of one or more specified previous
   * requests in the queue.
   *
   * For example, if load `Job-A` and `Job-B` are independent of each other, but load `Job-C` needs `Job-A` and `Job-B` to be finished
   * before it begins, proceed as follows:
   *
   * 1. Submit `load-job-A` and `load-job-B` one after another in any order, and save their load-ids.
   * 2. Submit `load-job-C` with the load-ids of the two jobs in its `dependencies` field:
   *
   * Because of the `dependencies` parameter, the bulk loader will not start `Job-C` until `Job-A` and `Job-B` have completed successfully.
   * If either one of them fails, Job-C will not be executed, and its status will be set to `LOAD_FAILED_BECAUSE_DEPENDENCY_NOT_SATISFIED`.
   *
   * You can set up multiple levels of dependency in this way, so that the failure of one job will cause all requests that are directly or
   * indirectly dependent on it to be cancelled.
   *
   * @public
   */
  dependencies?: string[] | undefined;

  /**
   * This parameter is required only when loading openCypher data that contains relationship IDs. It must be included and set to `True` when
   * openCypher relationship IDs are explicitly provided in the load data (recommended).
   *
   * When `userProvidedEdgeIds` is absent or set to `True`, an `:ID` column must be present in every relationship file in the load.
   *
   * When `userProvidedEdgeIds` is present and set to `False`, relationship files in the load **must not** contain an `:ID` column. Instead,
   * the Neptune loader automatically generates an ID for each relationship.
   *
   * It's useful to provide relationship IDs explicitly so that the loader can resume loading after error in the CSV data have been fixed,
   * without having to reload any relationships that have already been loaded. If relationship IDs have not been explicitly assigned, the
   * loader cannot resume a failed load if any relationship file has had to be corrected, and must instead reload all the relationships.
   *
   * @public
   */
  userProvidedEdgeIds?: boolean | undefined;

  /**
   * **`edgeOnlyLoad`** - A flag that controls file processing order during bulk loading.
   *
   * *Allowed values*: `"TRUE"`, `"FALSE"`.
   *
   * *Default value*: `"FALSE"`.
   *
   * When this parameter is set to "FALSE", the loader automatically loads vertex files first, then edge files afterwards. It does this by
   * first scanning all files to determine their contents (vertices or edges). When this parameter is set to "TRUE", the loader skips the
   * initial scanning phase and immediately loads all files in the order they appear.
   *
   * @public
   */
  edgeOnlyLoad?: boolean | undefined;
}

/**
 * @public
 */
export interface StartLoaderJobOutput {
  /**
   * The HTTP return code indicating the status of the load job.
   *
   * @public
   */
  status: string | undefined;

  /**
   * Contains a `loadId` name-value pair that provides an identifier for the load operation.
   *
   * @public
   */
  payload: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartMLDataProcessingJobInput {
  /**
   * A unique identifier for the new job. The default is an autogenerated UUID.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The job ID of a completed data processing job run on an earlier version of the data.
   *
   * @public
   */
  previousDataProcessingJobId?: string | undefined;

  /**
   * The URI of the Amazon S3 location where you want SageMaker to download the data needed to run the data processing job.
   *
   * @public
   */
  inputDataS3Location: string | undefined;

  /**
   * The URI of the Amazon S3 location where you want SageMaker to save the results of a data processing job.
   *
   * @public
   */
  processedDataS3Location: string | undefined;

  /**
   * The ARN of an IAM role for SageMaker execution. This must be listed in your DB cluster parameter group or an error will occur.
   *
   * @public
   */
  sagemakerIamRoleArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of an IAM role that SageMaker can assume to perform tasks on your behalf. This must be listed in your DB
   * cluster parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * The type of ML instance used during data processing. Its memory should be large enough to hold the processed dataset. The default is
   * the smallest ml.r5 type whose memory is ten times larger than the size of the exported graph data on disk.
   *
   * @public
   */
  processingInstanceType?: string | undefined;

  /**
   * The disk volume size of the processing instance. Both input data and processed data are stored on disk, so the volume size must be
   * large enough to hold both data sets. The default is 0. If not specified or 0, Neptune ML chooses the volume size automatically based on
   * the data size.
   *
   * @public
   */
  processingInstanceVolumeSizeInGB?: number | undefined;

  /**
   * Timeout in seconds for the data processing job. The default is 86,400 (1 day).
   *
   * @public
   */
  processingTimeOutInSeconds?: number | undefined;

  /**
   * One of the two model types that Neptune ML currently supports: heterogeneous graph models (`heterogeneous`), and knowledge graph
   * (`kge`). The default is none. If not specified, Neptune ML chooses the model type automatically based on the data.
   *
   * @public
   */
  modelType?: string | undefined;

  /**
   * A data specification file that describes how to load the exported graph data for training. The file is automatically generated by the
   * Neptune export toolkit. The default is `training-data-configuration.json`.
   *
   * @public
   */
  configFileName?: string | undefined;

  /**
   * The IDs of the subnets in the Neptune VPC. The default is None.
   *
   * @public
   */
  subnets?: string[] | undefined;

  /**
   * The VPC security group IDs. The default is None.
   *
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * The Amazon Key Management Service (Amazon KMS) key that SageMaker uses to encrypt data on the storage volume attached to the ML compute
   * instances that run the training job. The default is None.
   *
   * @public
   */
  volumeEncryptionKMSKey?: string | undefined;

  /**
   * The Amazon Key Management Service (Amazon KMS) key that SageMaker uses to encrypt the output of the processing job. The default is
   * none.
   *
   * @public
   */
  s3OutputEncryptionKMSKey?: string | undefined;
}

/**
 * @public
 */
export interface StartMLDataProcessingJobOutput {
  /**
   * The unique ID of the new data processing job.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The ARN of the data processing job.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * The time it took to create the new processing job, in milliseconds.
   *
   * @public
   */
  creationTimeInMillis?: number | undefined;
}

/**
 * Contains custom model training parameters. See [Custom models in Neptune
 * ML](https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning-custom-models.html).
 *
 * @public
 */
export interface CustomModelTrainingParameters {
  /**
   * The path to the Amazon S3 location where the Python module implementing your model is located. This must point to a valid existing
   * Amazon S3 location that contains, at a minimum, a training script, a transform script, and a `model-hpo-configuration.json` file.
   *
   * @public
   */
  sourceS3DirectoryPath: string | undefined;

  /**
   * The name of the entry point in your module of a script that performs model training and takes hyperparameters as command-line
   * arguments, including fixed hyperparameters. The default is `training.py`.
   *
   * @public
   */
  trainingEntryPointScript?: string | undefined;

  /**
   * The name of the entry point in your module of a script that should be run after the best model from the hyperparameter search has been
   * identified, to compute the model artifacts necessary for model deployment. It should be able to run with no command-line arguments.The
   * default is `transform.py`.
   *
   * @public
   */
  transformEntryPointScript?: string | undefined;
}

/**
 * @public
 */
export interface StartMLModelTrainingJobInput {
  /**
   * A unique identifier for the new job. The default is An autogenerated UUID.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The job ID of a completed model-training job that you want to update incrementally based on updated data.
   *
   * @public
   */
  previousModelTrainingJobId?: string | undefined;

  /**
   * The job ID of the completed data-processing job that has created the data that the training will work with.
   *
   * @public
   */
  dataProcessingJobId: string | undefined;

  /**
   * The location in Amazon S3 where the model artifacts are to be stored.
   *
   * @public
   */
  trainModelS3Location: string | undefined;

  /**
   * The ARN of an IAM role for SageMaker execution.This must be listed in your DB cluster parameter group or an error will occur.
   *
   * @public
   */
  sagemakerIamRoleArn?: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * The type of ML instance used in preparing and managing training of ML models. This is a CPU instance chosen based on memory
   * requirements for processing the training data and model.
   *
   * @public
   */
  baseProcessingInstanceType?: string | undefined;

  /**
   * The type of ML instance used for model training. All Neptune ML models support CPU, GPU, and multiGPU training. The default is
   * `ml.p3.2xlarge`. Choosing the right instance type for training depends on the task type, graph size, and your budget.
   *
   * @public
   */
  trainingInstanceType?: string | undefined;

  /**
   * The disk volume size of the training instance. Both input data and the output model are stored on disk, so the volume size must be
   * large enough to hold both data sets. The default is 0. If not specified or 0, Neptune ML selects a disk volume size based on the
   * recommendation generated in the data processing step.
   *
   * @public
   */
  trainingInstanceVolumeSizeInGB?: number | undefined;

  /**
   * Timeout in seconds for the training job. The default is 86,400 (1 day).
   *
   * @public
   */
  trainingTimeOutInSeconds?: number | undefined;

  /**
   * Maximum total number of training jobs to start for the hyperparameter tuning job. The default is 2. Neptune ML automatically tunes the
   * hyperparameters of the machine learning model. To obtain a model that performs well, use at least 10 jobs (in other words, set
   * `maxHPONumberOfTrainingJobs` to 10). In general, the more tuning runs, the better the results.
   *
   * @public
   */
  maxHPONumberOfTrainingJobs?: number | undefined;

  /**
   * Maximum number of parallel training jobs to start for the hyperparameter tuning job. The default is 2. The number of parallel jobs you
   * can run is limited by the available resources on your training instance.
   *
   * @public
   */
  maxHPOParallelTrainingJobs?: number | undefined;

  /**
   * The IDs of the subnets in the Neptune VPC. The default is None.
   *
   * @public
   */
  subnets?: string[] | undefined;

  /**
   * The VPC security group IDs. The default is None.
   *
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * The Amazon Key Management Service (KMS) key that SageMaker uses to encrypt data on the storage volume attached to the ML compute
   * instances that run the training job. The default is None.
   *
   * @public
   */
  volumeEncryptionKMSKey?: string | undefined;

  /**
   * The Amazon Key Management Service (KMS) key that SageMaker uses to encrypt the output of the processing job. The default is none.
   *
   * @public
   */
  s3OutputEncryptionKMSKey?: string | undefined;

  /**
   * Optimizes the cost of training machine-learning models by using Amazon Elastic Compute Cloud spot instances. The default is `False`.
   *
   * @public
   */
  enableManagedSpotTraining?: boolean | undefined;

  /**
   * The configuration for custom model training. This is a JSON object.
   *
   * @public
   */
  customModelTrainingParameters?: CustomModelTrainingParameters | undefined;
}

/**
 * @public
 */
export interface StartMLModelTrainingJobOutput {
  /**
   * The unique ID of the new model training job.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The ARN of the new model training job.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * The model training job creation time, in milliseconds.
   *
   * @public
   */
  creationTimeInMillis?: number | undefined;
}

/**
 * Contains custom model transform parameters. See [Use a trained model to generate new model
 * artifacts](https://docs.aws.amazon.com/neptune/latest/userguide/machine-learning-model-transform.html).
 *
 * @public
 */
export interface CustomModelTransformParameters {
  /**
   * The path to the Amazon S3 location where the Python module implementing your model is located. This must point to a valid existing
   * Amazon S3 location that contains, at a minimum, a training script, a transform script, and a `model-hpo-configuration.json` file.
   *
   * @public
   */
  sourceS3DirectoryPath: string | undefined;

  /**
   * The name of the entry point in your module of a script that should be run after the best model from the hyperparameter search has been
   * identified, to compute the model artifacts necessary for model deployment. It should be able to run with no command-line arguments. The
   * default is `transform.py`.
   *
   * @public
   */
  transformEntryPointScript?: string | undefined;
}

/**
 * @public
 */
export interface StartMLModelTransformJobInput {
  /**
   * A unique identifier for the new job. The default is an autogenerated UUID.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The job ID of a completed data-processing job. You must include either `dataProcessingJobId` and a `mlModelTrainingJobId`, or a
   * `trainingJobName`.
   *
   * @public
   */
  dataProcessingJobId?: string | undefined;

  /**
   * The job ID of a completed model-training job. You must include either `dataProcessingJobId` and a `mlModelTrainingJobId`, or a
   * `trainingJobName`.
   *
   * @public
   */
  mlModelTrainingJobId?: string | undefined;

  /**
   * The name of a completed SageMaker training job. You must include either `dataProcessingJobId` and a `mlModelTrainingJobId`, or a
   * `trainingJobName`.
   *
   * @public
   */
  trainingJobName?: string | undefined;

  /**
   * The location in Amazon S3 where the model artifacts are to be stored.
   *
   * @public
   */
  modelTransformOutputS3Location: string | undefined;

  /**
   * The ARN of an IAM role for SageMaker execution. This must be listed in your DB cluster parameter group or an error will occur.
   *
   * @public
   */
  sagemakerIamRoleArn?: string | undefined;

  /**
   * The ARN of an IAM role that provides Neptune access to SageMaker and Amazon S3 resources. This must be listed in your DB cluster
   * parameter group or an error will occur.
   *
   * @public
   */
  neptuneIamRoleArn?: string | undefined;

  /**
   * Configuration information for a model transform using a custom model. The `customModelTransformParameters` object contains the
   * following fields, which must have values compatible with the saved model parameters from the training job:
   *
   * @public
   */
  customModelTransformParameters?: CustomModelTransformParameters | undefined;

  /**
   * The type of ML instance used in preparing and managing training of ML models. This is an ML compute instance chosen based on memory
   * requirements for processing the training data and model.
   *
   * @public
   */
  baseProcessingInstanceType?: string | undefined;

  /**
   * The disk volume size of the training instance in gigabytes. The default is 0. Both input data and the output model are stored on disk,
   * so the volume size must be large enough to hold both data sets. If not specified or 0, Neptune ML selects a disk volume size based on
   * the recommendation generated in the data processing step.
   *
   * @public
   */
  baseProcessingInstanceVolumeSizeInGB?: number | undefined;

  /**
   * The IDs of the subnets in the Neptune VPC. The default is None.
   *
   * @public
   */
  subnets?: string[] | undefined;

  /**
   * The VPC security group IDs. The default is None.
   *
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * The Amazon Key Management Service (KMS) key that SageMaker uses to encrypt data on the storage volume attached to the ML compute
   * instances that run the training job. The default is None.
   *
   * @public
   */
  volumeEncryptionKMSKey?: string | undefined;

  /**
   * The Amazon Key Management Service (KMS) key that SageMaker uses to encrypt the output of the processing job. The default is none.
   *
   * @public
   */
  s3OutputEncryptionKMSKey?: string | undefined;
}

/**
 * @public
 */
export interface StartMLModelTransformJobOutput {
  /**
   * The unique ID of the new model transform job.
   *
   * @public
   */
  id?: string | undefined;

  /**
   * The ARN of the model transform job.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * The creation time of the model transform job, in milliseconds.
   *
   * @public
   */
  creationTimeInMillis?: number | undefined;
}
