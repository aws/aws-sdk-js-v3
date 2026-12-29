// smithy-typescript generated code
import type { IpAssignmentStrategy, WaveHealthStatus, WaveProgressStatus } from "./enums";
import type { EnrichmentTargetS3Configuration } from "./models_0";

/**
 * S3 configuration for the source import file to be enriched.
 *
 * @public
 */
export interface EnrichmentSourceS3Configuration {
  /**
   * The name of the S3 bucket containing the source import file.
   *
   * @public
   */
  s3Bucket: string | undefined;

  /**
   * The AWS account ID of the S3 bucket owner.
   *
   * @public
   */
  s3BucketOwner: string | undefined;

  /**
   * The S3 key (path) for the source import file.
   *
   * @public
   */
  s3Key: string | undefined;
}

/**
 * @public
 */
export interface StartImportFileEnrichmentRequest {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The S3 configuration specifying the source location of the import file to be enriched.
   *
   * @public
   */
  s3BucketSource: EnrichmentSourceS3Configuration | undefined;

  /**
   * The S3 configuration specifying the target location where the enriched import file will be stored.
   *
   * @public
   */
  s3BucketTarget: EnrichmentTargetS3Configuration | undefined;

  /**
   * The IP assignment strategy to use when enriching the import file. Can be STATIC or DYNAMIC.
   *
   * @public
   */
  ipAssignmentStrategy?: IpAssignmentStrategy | undefined;
}

/**
 * @public
 */
export interface StartImportFileEnrichmentResponse {
  /**
   * The unique identifier of the import file enrichment job that was started.
   *
   * @public
   */
  jobID?: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * Tag resource by ARN.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * Tag resource by Tags.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * Untag resource by ARN.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * Untag resource by Keys.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteVcenterClientRequest {
  /**
   * ID of resource to be deleted.
   *
   * @public
   */
  vcenterClientID: string | undefined;
}

/**
 * @public
 */
export interface DescribeVcenterClientsRequest {
  /**
   * Maximum results to be returned in DescribeVcenterClients.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Next pagination token to be provided for DescribeVcenterClients.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * vCenter client.
 *
 * @public
 */
export interface VcenterClient {
  /**
   * ID of vCenter client.
   *
   * @public
   */
  vcenterClientID?: string | undefined;

  /**
   * Arn of vCenter client.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * Hostname of vCenter client .
   *
   * @public
   */
  hostname?: string | undefined;

  /**
   * Vcenter UUID of vCenter client.
   *
   * @public
   */
  vcenterUUID?: string | undefined;

  /**
   * Datacenter name of vCenter client.
   *
   * @public
   */
  datacenterName?: string | undefined;

  /**
   * Last seen time of vCenter client.
   *
   * @public
   */
  lastSeenDatetime?: string | undefined;

  /**
   * Tags for Source Server of vCenter client.
   *
   * @public
   */
  sourceServerTags?: Record<string, string> | undefined;

  /**
   * Tags for vCenter client.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeVcenterClientsResponse {
  /**
   * List of items returned by DescribeVcenterClients.
   *
   * @public
   */
  items?: VcenterClient[] | undefined;

  /**
   * Next pagination token returned from DescribeVcenterClients.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ArchiveWaveRequest {
  /**
   * Wave ID.
   *
   * @public
   */
  waveID: string | undefined;

  /**
   * Account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}

/**
 * Wave aggregated status.
 *
 * @public
 */
export interface WaveAggregatedStatus {
  /**
   * Wave aggregated status last update dateTime.
   *
   * @public
   */
  lastUpdateDateTime?: string | undefined;

  /**
   * DateTime marking when the first source server in the wave started replication.
   *
   * @public
   */
  replicationStartedDateTime?: string | undefined;

  /**
   * Wave aggregated status health status.
   *
   * @public
   */
  healthStatus?: WaveHealthStatus | undefined;

  /**
   * Wave aggregated status progress status.
   *
   * @public
   */
  progressStatus?: WaveProgressStatus | undefined;

  /**
   * Wave aggregated status total applications amount.
   *
   * @public
   */
  totalApplications?: number | undefined;
}

/**
 * @public
 */
export interface Wave {
  /**
   * Wave ID.
   *
   * @public
   */
  waveID?: string | undefined;

  /**
   * Wave ARN.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * Wave name.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Wave description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Wave archival status.
   *
   * @public
   */
  isArchived?: boolean | undefined;

  /**
   * Wave aggregated status.
   *
   * @public
   */
  waveAggregatedStatus?: WaveAggregatedStatus | undefined;

  /**
   * Wave creation dateTime.
   *
   * @public
   */
  creationDateTime?: string | undefined;

  /**
   * Wave last modified dateTime.
   *
   * @public
   */
  lastModifiedDateTime?: string | undefined;

  /**
   * Wave tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface AssociateApplicationsRequest {
  /**
   * Wave ID.
   *
   * @public
   */
  waveID: string | undefined;

  /**
   * Application IDs list.
   *
   * @public
   */
  applicationIDs: string[] | undefined;

  /**
   * Account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}

/**
 * @public
 */
export interface AssociateApplicationsResponse {}

/**
 * @public
 */
export interface CreateWaveRequest {
  /**
   * Wave name.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Wave description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Wave tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}

/**
 * @public
 */
export interface DeleteWaveRequest {
  /**
   * Wave ID.
   *
   * @public
   */
  waveID: string | undefined;

  /**
   * Account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}

/**
 * @public
 */
export interface DeleteWaveResponse {}

/**
 * @public
 */
export interface DisassociateApplicationsRequest {
  /**
   * Wave ID.
   *
   * @public
   */
  waveID: string | undefined;

  /**
   * Application IDs list.
   *
   * @public
   */
  applicationIDs: string[] | undefined;

  /**
   * Account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateApplicationsResponse {}

/**
 * Waves list filters.
 *
 * @public
 */
export interface ListWavesRequestFilters {
  /**
   * Filter waves list by wave ID.
   *
   * @public
   */
  waveIDs?: string[] | undefined;

  /**
   * Filter waves list by archival status.
   *
   * @public
   */
  isArchived?: boolean | undefined;
}

/**
 * @public
 */
export interface ListWavesRequest {
  /**
   * Waves list filters.
   *
   * @public
   */
  filters?: ListWavesRequestFilters | undefined;

  /**
   * Maximum results to return when listing waves.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Request next token.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Request account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}

/**
 * @public
 */
export interface ListWavesResponse {
  /**
   * Waves list.
   *
   * @public
   */
  items?: Wave[] | undefined;

  /**
   * Response next token.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UnarchiveWaveRequest {
  /**
   * Wave ID.
   *
   * @public
   */
  waveID: string | undefined;

  /**
   * Account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWaveRequest {
  /**
   * Wave ID.
   *
   * @public
   */
  waveID: string | undefined;

  /**
   * Wave name.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Wave description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Account ID.
   *
   * @public
   */
  accountID?: string | undefined;
}
