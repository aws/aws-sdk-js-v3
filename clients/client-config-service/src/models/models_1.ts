// smithy-typescript generated code
import type { Tag } from "./models_0";

/**
 * @public
 */
export interface StartResourceEvaluationResponse {
  /**
   * A unique ResourceEvaluationId that is associated with a single execution.
   *
   * @public
   */
  ResourceEvaluationId?: string | undefined;
}

/**
 * The input for the StopConfigurationRecorder operation.
 *
 * @public
 */
export interface StopConfigurationRecorderRequest {
  /**
   * The name of the customer managed configuration recorder that you want to stop.
   *
   * @public
   */
  ConfigurationRecorderName: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. The following resources are supported:
   *
   * - `ConfigurationRecorder`
   * - `ConfigRule`
   * - `OrganizationConfigRule`
   * - `ConformancePack`
   * - `OrganizationConformancePack`
   * - `ConfigurationAggregator`
   * - `AggregationAuthorization`
   * - `StoredQuery`
   * - `Connector`
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * An array of tag object.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. The following resources are supported:
   *
   * - `ConfigurationRecorder`
   * - `ConfigRule`
   * - `OrganizationConfigRule`
   * - `ConformancePack`
   * - `OrganizationConformancePack`
   * - `ConfigurationAggregator`
   * - `AggregationAuthorization`
   * - `StoredQuery`
   * - `Connector`
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The keys of the tags to be removed.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}
