// smithy-typescript generated code
import { AutomaticJsonStringConversion as __AutomaticJsonStringConversion } from "@smithy/core/serde";
import type { DocumentType as __DocumentType, StreamingBlobTypes } from "@smithy/types";

import type {
  Accelerators,
  AnnotationType,
  BatchStatus,
  CacheBehavior,
  ConfigurationStatus,
  CreationType,
  EncryptionType,
  ETagAlgorithm,
  ETagAlgorithmFamily,
  FileType,
  FormatToHeaderKey,
  JobStatus,
  NetworkingMode,
  ReadSetActivationJobItemStatus,
  ReadSetActivationJobStatus,
  ReadSetExportJobItemStatus,
  ReadSetExportJobStatus,
  ReadSetFile,
  ReadSetImportJobItemStatus,
  ReadSetImportJobStatus,
  ReadSetPartSource,
  ReadSetStatus,
  ReferenceCreationType,
  ReferenceFile,
  ReferenceImportJobItemStatus,
  ReferenceImportJobStatus,
  ReferenceStatus,
  ResourceOwner,
  RunCacheStatus,
  RunExport,
  RunLogLevel,
  RunOutputUriPrefixMode,
  RunRetentionMode,
  RunStatus,
  SchemaValueType,
  ScratchStorageMode,
  SequenceStoreStatus,
  ShareResourceType,
  ShareStatus,
  SourceReferenceType,
  StorageType,
  StoreFormat,
  StoreStatus,
  StoreType,
  SubmissionStatus,
  TaskStatus,
  VersionStatus,
  WorkflowEngine,
  WorkflowExport,
  WorkflowStatus,
  WorkflowType,
} from "./enums";

/**
 * @public
 */
export interface AbortMultipartReadSetUploadRequest {
  /**
   * <p>The sequence store ID for the store involved in the multipart upload.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The ID for the multipart upload.</p>
   * @public
   */
  uploadId: string | undefined;
}

/**
 * @public
 */
export interface AbortMultipartReadSetUploadResponse {}

/**
 * @public
 */
export interface AcceptShareRequest {
  /**
   * <p>The ID of the resource share.</p>
   * @public
   */
  shareId: string | undefined;
}

/**
 * @public
 */
export interface AcceptShareResponse {
  /**
   * <p>The status of the resource share.</p>
   * @public
   */
  status?: ShareStatus | undefined;
}

/**
 * <p>A read set activation job filter.</p>
 * @public
 */
export interface ActivateReadSetFilter {
  /**
   * <p>The filter's status.</p>
   * @public
   */
  status?: ReadSetActivationJobStatus | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * <p>A read set activation job.</p>
 * @public
 */
export interface ActivateReadSetJobItem {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetActivationJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;
}

/**
 * <p>A source for a read set activation job.</p>
 * @public
 */
export interface ActivateReadSetSourceItem {
  /**
   * <p>The source's read set ID.</p>
   * @public
   */
  readSetId: string | undefined;

  /**
   * <p>The source's status.</p>
   * @public
   */
  status: ReadSetActivationJobItemStatus | undefined;

  /**
   * <p>The source's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;
}

/**
 * <p>Details about an imported annotation item.</p>
 * @public
 */
export interface AnnotationImportItemDetail {
  /**
   * <p>The source file's location in Amazon S3.</p>
   * @public
   */
  source: string | undefined;

  /**
   * <p>The item's job status.</p>
   * @public
   */
  jobStatus: JobStatus | undefined;
}

/**
 * <p>A source for an annotation import job.</p>
 * @public
 */
export interface AnnotationImportItemSource {
  /**
   * <p>The source file's location in Amazon S3.</p>
   * @public
   */
  source: string | undefined;
}

/**
 * @public
 */
export interface CancelAnnotationImportRequest {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  jobId: string | undefined;
}

/**
 * @public
 */
export interface CancelAnnotationImportResponse {}

/**
 * @public
 */
export interface GetAnnotationImportRequest {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  jobId: string | undefined;
}

/**
 * <p>Read options for an annotation import job.</p>
 * @public
 */
export interface ReadOptions {
  /**
   * <p>The file's field separator.</p>
   * @public
   */
  sep?: string | undefined;

  /**
   * <p>The file's encoding.</p>
   * @public
   */
  encoding?: string | undefined;

  /**
   * <p>The file's quote character.</p>
   * @public
   */
  quote?: string | undefined;

  /**
   * <p>Whether all values need to be quoted, or just those that contain quotes.</p>
   * @public
   */
  quoteAll?: boolean | undefined;

  /**
   * <p>A character for escaping quotes in the file.</p>
   * @public
   */
  escape?: string | undefined;

  /**
   * <p>Whether quotes need to be escaped in the file.</p>
   * @public
   */
  escapeQuotes?: boolean | undefined;

  /**
   * <p>The file's comment character.</p>
   * @public
   */
  comment?: string | undefined;

  /**
   * <p>Whether the file has a header row.</p>
   * @public
   */
  header?: boolean | undefined;

  /**
   * <p>A line separator for the file.</p>
   * @public
   */
  lineSep?: string | undefined;
}

/**
 * <p>Formatting options for a TSV file.</p>
 * @public
 */
export interface TsvOptions {
  /**
   * <p>The file's read options.</p>
   * @public
   */
  readOptions?: ReadOptions | undefined;
}

/**
 * <p>Formatting options for a VCF file.</p>
 * @public
 */
export interface VcfOptions {
  /**
   * <p>The file's ignore qual field setting.</p>
   * @public
   */
  ignoreQualField?: boolean | undefined;

  /**
   * <p>The file's ignore filter field setting.</p>
   * @public
   */
  ignoreFilterField?: boolean | undefined;
}

/**
 * <p>Formatting options for a file.</p>
 * @public
 */
export type FormatOptions =
  | FormatOptions.TsvOptionsMember
  | FormatOptions.VcfOptionsMember
  | FormatOptions.$UnknownMember;

/**
 * @public
 */
export namespace FormatOptions {
  /**
   * <p>Options for a TSV file.</p>
   * @public
   */
  export interface TsvOptionsMember {
    tsvOptions: TsvOptions;
    vcfOptions?: never;
    $unknown?: never;
  }

  /**
   * <p>Options for a VCF file.</p>
   * @public
   */
  export interface VcfOptionsMember {
    tsvOptions?: never;
    vcfOptions: VcfOptions;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    tsvOptions?: never;
    vcfOptions?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    tsvOptions: (value: TsvOptions) => T;
    vcfOptions: (value: VcfOptions) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetAnnotationImportResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's destination annotation store.</p>
   * @public
   */
  destinationName: string | undefined;

  /**
   * <p> The name of the annotation store version. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: JobStatus | undefined;

  /**
   * <p>The job's status message.</p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime: Date | undefined;

  /**
   * <p>The job's imported items.</p>
   * @public
   */
  items: AnnotationImportItemDetail[] | undefined;

  /**
   * <p>The job's left normalization setting.</p>
   * @public
   */
  runLeftNormalization: boolean | undefined;

  /**
   * <p>Formatting options for a file.</p>
   * @public
   */
  formatOptions: FormatOptions | undefined;

  /**
   * <p>The annotation schema generated by the parsed annotation data.</p>
   * @public
   */
  annotationFields?: Record<string, string> | undefined;
}

/**
 * <p>A filter for annotation import jobs.</p>
 * @public
 */
export interface ListAnnotationImportJobsFilter {
  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: JobStatus | undefined;

  /**
   * <p>A store name to filter on.</p>
   * @public
   */
  storeName?: string | undefined;
}

/**
 * @public
 */
export interface ListAnnotationImportJobsRequest {
  /**
   * <p>The maximum number of jobs to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>IDs of annotation import jobs to retrieve.</p>
   * @public
   */
  ids?: string[] | undefined;

  /**
   * <p>Specifies the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ListAnnotationImportJobsFilter | undefined;
}

/**
 * <p>An annotation import job.</p>
 * @public
 */
export interface AnnotationImportJobItem {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's destination annotation store.</p>
   * @public
   */
  destinationName: string | undefined;

  /**
   * <p> The name of the annotation store version. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: JobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;

  /**
   * <p>The job's left normalization setting.</p>
   * @public
   */
  runLeftNormalization?: boolean | undefined;

  /**
   * <p> The annotation schema generated by the parsed annotation data. </p>
   * @public
   */
  annotationFields?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListAnnotationImportJobsResponse {
  /**
   * <p>A list of jobs.</p>
   * @public
   */
  annotationImportJobs?: AnnotationImportJobItem[] | undefined;

  /**
   * <p>Specifies the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface StartAnnotationImportRequest {
  /**
   * <p>A destination annotation store for the job.</p>
   * @public
   */
  destinationName: string | undefined;

  /**
   * <p>A service role for the job.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>Items to import.</p>
   * @public
   */
  items: AnnotationImportItemSource[] | undefined;

  /**
   * <p> The name of the annotation store version. </p>
   * @public
   */
  versionName?: string | undefined;

  /**
   * <p>Formatting options for the annotation file.</p>
   * @public
   */
  formatOptions?: FormatOptions | undefined;

  /**
   * <p>The job's left normalization setting.</p>
   * @public
   */
  runLeftNormalization?: boolean | undefined;

  /**
   * <p>The annotation schema generated by the parsed annotation data.</p>
   * @public
   */
  annotationFields?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartAnnotationImportResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  jobId: string | undefined;
}

/**
 * <p>A genome reference.</p>
 * @public
 */
export type ReferenceItem =
  | ReferenceItem.ReferenceArnMember
  | ReferenceItem.$UnknownMember;

/**
 * @public
 */
export namespace ReferenceItem {
  /**
   * <p>The reference's ARN.</p>
   * @public
   */
  export interface ReferenceArnMember {
    referenceArn: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    referenceArn?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    referenceArn: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Server-side encryption (SSE) settings for a store.</p>
 * @public
 */
export interface SseConfig {
  /**
   * <p>The encryption type.</p>
   * @public
   */
  type: EncryptionType | undefined;

  /**
   * <p>An encryption key ARN.</p>
   * @public
   */
  keyArn?: string | undefined;
}

/**
 * <p>File settings for a TSV store.</p>
 * @public
 */
export interface TsvStoreOptions {
  /**
   * <p>The store's annotation type.</p>
   * @public
   */
  annotationType?: AnnotationType | undefined;

  /**
   * <p>The store's header key to column name mapping.</p>
   * @public
   */
  formatToHeader?: Partial<Record<FormatToHeaderKey, string>> | undefined;

  /**
   * <p>The store's schema.</p>
   * @public
   */
  schema?: Record<string, SchemaValueType>[] | undefined;
}

/**
 * <p>Settings for a store.</p>
 * @public
 */
export type StoreOptions =
  | StoreOptions.TsvStoreOptionsMember
  | StoreOptions.$UnknownMember;

/**
 * @public
 */
export namespace StoreOptions {
  /**
   * <p>File settings for a TSV store.</p>
   * @public
   */
  export interface TsvStoreOptionsMember {
    tsvStoreOptions: TsvStoreOptions;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    tsvStoreOptions?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    tsvStoreOptions: (value: TsvStoreOptions) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateAnnotationStoreRequest {
  /**
   * <p>The genome reference for the store's annotations.</p>
   * @public
   */
  reference?: ReferenceItem | undefined;

  /**
   * <p>A name for the store.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A description for the store.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Tags for the store.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p> The name given to an annotation store version to distinguish it from other versions. </p>
   * @public
   */
  versionName?: string | undefined;

  /**
   * <p>Server-side encryption (SSE) settings for the store.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>The annotation file format of the store.</p>
   * @public
   */
  storeFormat: StoreFormat | undefined;

  /**
   * <p>File parsing options for the annotation store.</p>
   * @public
   */
  storeOptions?: StoreOptions | undefined;
}

/**
 * @public
 */
export interface CreateAnnotationStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference. Required for all stores except TSV format with generic annotations.</p>
   * @public
   */
  reference?: ReferenceItem | undefined;

  /**
   * <p>The annotation file format of the store.</p>
   * @public
   */
  storeFormat?: StoreFormat | undefined;

  /**
   * <p>The store's file parsing options.</p>
   * @public
   */
  storeOptions?: StoreOptions | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The name given to an annotation store version to distinguish it from other versions. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface DeleteAnnotationStoreRequest {
  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Whether to force deletion.</p>
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteAnnotationStoreResponse {
  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;
}

/**
 * @public
 */
export interface GetAnnotationStoreRequest {
  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetAnnotationStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference.</p>
   * @public
   */
  reference: ReferenceItem | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  storeArn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the store was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>The store's tags.</p>
   * @public
   */
  tags: Record<string, string> | undefined;

  /**
   * <p>The store's parsing options.</p>
   * @public
   */
  storeOptions?: StoreOptions | undefined;

  /**
   * <p>The store's annotation file format.</p>
   * @public
   */
  storeFormat?: StoreFormat | undefined;

  /**
   * <p>A status message.</p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p>The store's size in bytes.</p>
   * @public
   */
  storeSizeBytes: number | undefined;

  /**
   * <p> An integer indicating how many versions of an annotation store exist. </p>
   * @public
   */
  numVersions: number | undefined;
}

/**
 * <p>A filter for annotation stores.</p>
 * @public
 */
export interface ListAnnotationStoresFilter {
  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: StoreStatus | undefined;
}

/**
 * @public
 */
export interface ListAnnotationStoresRequest {
  /**
   * <p>IDs of stores to list.</p>
   * @public
   */
  ids?: string[] | undefined;

  /**
   * <p>The maximum number of stores to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ListAnnotationStoresFilter | undefined;
}

/**
 * <p>An annotation store.</p>
 * @public
 */
export interface AnnotationStoreItem {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference.</p>
   * @public
   */
  reference: ReferenceItem | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  storeArn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The store's file format.</p>
   * @public
   */
  storeFormat: StoreFormat | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig: SseConfig | undefined;

  /**
   * <p>The store's creation time.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the store was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>The store's status message.</p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p>The store's size in bytes.</p>
   * @public
   */
  storeSizeBytes: number | undefined;
}

/**
 * @public
 */
export interface ListAnnotationStoresResponse {
  /**
   * <p>A list of stores.</p>
   * @public
   */
  annotationStores?: AnnotationStoreItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAnnotationStoreRequest {
  /**
   * <p>A name for the store.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the store.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAnnotationStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference.</p>
   * @public
   */
  reference: ReferenceItem | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the store was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>Parsing options for the store.</p>
   * @public
   */
  storeOptions?: StoreOptions | undefined;

  /**
   * <p>The annotation file format of the store.</p>
   * @public
   */
  storeFormat?: StoreFormat | undefined;
}

/**
 * <p> The options for a TSV file. </p>
 * @public
 */
export interface TsvVersionOptions {
  /**
   * <p> The store version's annotation type. </p>
   * @public
   */
  annotationType?: AnnotationType | undefined;

  /**
   * <p> The annotation store version's header key to column name mapping. </p>
   * @public
   */
  formatToHeader?: Partial<Record<FormatToHeaderKey, string>> | undefined;

  /**
   * <p> The TSV schema for an annotation store version. </p>
   * @public
   */
  schema?: Record<string, SchemaValueType>[] | undefined;
}

/**
 * <p> The options for an annotation store version. </p>
 * @public
 */
export type VersionOptions =
  | VersionOptions.TsvVersionOptionsMember
  | VersionOptions.$UnknownMember;

/**
 * @public
 */
export namespace VersionOptions {
  /**
   * <p> File settings for a version of a TSV store. </p>
   * @public
   */
  export interface TsvVersionOptionsMember {
    tsvVersionOptions: TsvVersionOptions;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    tsvVersionOptions?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    tsvVersionOptions: (value: TsvVersionOptions) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateAnnotationStoreVersionRequest {
  /**
   * <p> The name of an annotation store version from which versions are being created. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The name given to an annotation store version to distinguish it from other versions. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p> The description of an annotation store version. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p> The options for an annotation store version. </p>
   * @public
   */
  versionOptions?: VersionOptions | undefined;

  /**
   * <p> Any tags added to annotation store version. </p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateAnnotationStoreVersionResponse {
  /**
   * <p> A generated ID for the annotation store </p>
   * @public
   */
  id: string | undefined;

  /**
   * <p> The name given to an annotation store version to distinguish it from other versions. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p> The ID for the annotation store from which new versions are being created. </p>
   * @public
   */
  storeId: string | undefined;

  /**
   * <p> The options for an annotation store version. </p>
   * @public
   */
  versionOptions?: VersionOptions | undefined;

  /**
   * <p> The name given to an annotation store version to distinguish it from other versions. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The status of a annotation store version. </p>
   * @public
   */
  status: VersionStatus | undefined;

  /**
   * <p> The time stamp for the creation of an annotation store version. </p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface DeleteAnnotationStoreVersionsRequest {
  /**
   * <p> The name of the annotation store from which versions are being deleted. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The versions of an annotation store to be deleted. </p>
   * @public
   */
  versions: string[] | undefined;

  /**
   * <p> Forces the deletion of an annotation store version when imports are in-progress.. </p>
   * @public
   */
  force?: boolean | undefined;
}

/**
 * <p> The error preventing deletion of the annotation store version. </p>
 * @public
 */
export interface VersionDeleteError {
  /**
   * <p> The name given to an annotation store version. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p> The message explaining the error in annotation store deletion. </p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface DeleteAnnotationStoreVersionsResponse {
  /**
   * <p> Any errors that occur when attempting to delete an annotation store version. </p>
   * @public
   */
  errors?: VersionDeleteError[] | undefined;
}

/**
 * @public
 */
export interface GetAnnotationStoreVersionRequest {
  /**
   * <p> The name given to an annotation store version to distinguish it from others. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The name given to an annotation store version to distinguish it from others. </p>
   * @public
   */
  versionName: string | undefined;
}

/**
 * @public
 */
export interface GetAnnotationStoreVersionResponse {
  /**
   * <p> The store ID for annotation store version. </p>
   * @public
   */
  storeId: string | undefined;

  /**
   * <p> The annotation store version ID. </p>
   * @public
   */
  id: string | undefined;

  /**
   * <p> The status of an annotation store version. </p>
   * @public
   */
  status: VersionStatus | undefined;

  /**
   * <p> The Arn for the annotation store. </p>
   * @public
   */
  versionArn: string | undefined;

  /**
   * <p> The name of the annotation store. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The name given to an annotation store version to distinguish it from others. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p> The description for an annotation store version. </p>
   * @public
   */
  description: string | undefined;

  /**
   * <p> The time stamp for when an annotation store version was created. </p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p> The time stamp for when an annotation store version was updated. </p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p> Any tags associated with an annotation store version. </p>
   * @public
   */
  tags: Record<string, string> | undefined;

  /**
   * <p> The options for an annotation store version. </p>
   * @public
   */
  versionOptions?: VersionOptions | undefined;

  /**
   * <p> The status of an annotation store version. </p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p> The size of the annotation store version in Bytes. </p>
   * @public
   */
  versionSizeBytes: number | undefined;
}

/**
 * <p>Use filters to focus the returned annotation store versions on a specific parameter, such as the status of the annotation store.</p>
 * @public
 */
export interface ListAnnotationStoreVersionsFilter {
  /**
   * <p>The status of an annotation store version.</p>
   * @public
   */
  status?: VersionStatus | undefined;
}

/**
 * @public
 */
export interface ListAnnotationStoreVersionsRequest {
  /**
   * <p> The name of an annotation store. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The maximum number of annotation store versions to return in one page of results. </p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p> Specifies the pagination token from a previous request to retrieve the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p> A filter to apply to the list of annotation store versions. </p>
   * @public
   */
  filter?: ListAnnotationStoreVersionsFilter | undefined;
}

/**
 * <p> Annotation store versions. </p>
 * @public
 */
export interface AnnotationStoreVersionItem {
  /**
   * <p> The store ID for an annotation store version. </p>
   * @public
   */
  storeId: string | undefined;

  /**
   * <p> The annotation store version ID. </p>
   * @public
   */
  id: string | undefined;

  /**
   * <p> The status of an annotation store version. </p>
   * @public
   */
  status: VersionStatus | undefined;

  /**
   * <p> The Arn for an annotation store version. </p>
   * @public
   */
  versionArn: string | undefined;

  /**
   * <p> A name given to an annotation store version to distinguish it from others. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The name of an annotation store version. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p> The description of an annotation store version. </p>
   * @public
   */
  description: string | undefined;

  /**
   * <p> The time stamp for when an annotation store version was created. </p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p> The time stamp for when an annotation store version was updated. </p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p> The status of an annotation store version. </p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p> The size of an annotation store version in Bytes. </p>
   * @public
   */
  versionSizeBytes: number | undefined;
}

/**
 * @public
 */
export interface ListAnnotationStoreVersionsResponse {
  /**
   * <p> Lists all versions of an annotation store. </p>
   * @public
   */
  annotationStoreVersions?: AnnotationStoreVersionItem[] | undefined;

  /**
   * <p> Specifies the pagination token from a previous request to retrieve the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAnnotationStoreVersionRequest {
  /**
   * <p> The name of an annotation store. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The name of an annotation store version. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p> The description of an annotation store. </p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAnnotationStoreVersionResponse {
  /**
   * <p> The annotation store ID. </p>
   * @public
   */
  storeId: string | undefined;

  /**
   * <p> The annotation store version ID. </p>
   * @public
   */
  id: string | undefined;

  /**
   * <p> The status of an annotation store version. </p>
   * @public
   */
  status: VersionStatus | undefined;

  /**
   * <p> The name of an annotation store. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p> The name of an annotation store version. </p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p> The description of an annotation store version. </p>
   * @public
   */
  description: string | undefined;

  /**
   * <p> The time stamp for when an annotation store version was created. </p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p> The time stamp for when an annotation store version was updated. </p>
   * @public
   */
  updateTime: Date | undefined;
}

/**
 * @public
 */
export interface BatchDeleteReadSetRequest {
  /**
   * <p>The read sets' IDs.</p>
   * @public
   */
  ids: string[] | undefined;

  /**
   * <p>The read sets' sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;
}

/**
 * <p>An error from a batch read set operation.</p>
 * @public
 */
export interface ReadSetBatchError {
  /**
   * <p>The error's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The error's code.</p>
   * @public
   */
  code: string | undefined;

  /**
   * <p>The error's message.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface BatchDeleteReadSetResponse {
  /**
   * <p>Errors returned by individual delete operations.</p>
   * @public
   */
  errors?: ReadSetBatchError[] | undefined;
}

/**
 * <p>A summary of a batch returned by <code>ListBatch</code>.</p>
 * @public
 */
export interface BatchListItem {
  /**
   * <p>The batch identifier.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The batch name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The current batch status.</p>
   * @public
   */
  status?: BatchStatus | undefined;

  /**
   * <p>The timestamp when the batch was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The total number of runs in the batch.</p>
   * @public
   */
  totalRuns?: number | undefined;

  /**
   * <p>The identifier of the workflow used for the batch.</p>
   * @public
   */
  workflowId?: string | undefined;
}

/**
 * <p>A per-run configuration that overrides or merges with fields from <code>DefaultRunSetting</code> for a specific run.</p>
 * @public
 */
export interface InlineSetting {
  /**
   * <p>A customer-provided unique identifier for this run configuration within the batch. After submission, use <code>ListRunsInBatch</code> to map each <code>runSettingId</code> to the HealthOmics-generated <code>runId</code>.</p>
   * @public
   */
  runSettingId: string | undefined;

  /**
   * <p>An optional user-friendly name for this run.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Override the destination S3 URI for this run's outputs.</p>
   * @public
   */
  outputUri?: string | undefined;

  /**
   * <p>Override the priority for this run.</p>
   * @public
   */
  priority?: number | undefined;

  /**
   * <p>Per-run workflow parameters. Merged with <code>defaultRunSetting.parameters</code>; values in this object take precedence when keys overlap.</p>
   * @public
   */
  parameters?: __DocumentType | undefined;

  /**
   * <p>The expected Amazon Web Services account ID of the owner of the output S3 bucket for this run.</p>
   * @public
   */
  outputBucketOwnerId?: string | undefined;

  /**
   * <p>Per-run Amazon Web Services tags. Merged with <code>defaultRunSetting.runTags</code>; values in this object take precedence when keys overlap.</p>
   * @public
   */
  runTags?: Record<string, string> | undefined;

  /**
   * <p>Per-run engine-specific settings. Use this field to specify configuration options that are specific to the workflow engine (for example, Nextflow profiles, Nextflow runtime configuration). Overrides <code>defaultRunSetting.engineSettings</code> for this run.</p>
   * @public
   */
  engineSettings?: __DocumentType | undefined;
}

/**
 * <p>A union type representing per-run configurations for the batch. Specify exactly one of the following members.</p>
 * @public
 */
export type BatchRunSettings =
  | BatchRunSettings.InlineSettingsMember
  | BatchRunSettings.S3UriSettingsMember
  | BatchRunSettings.$UnknownMember;

/**
 * @public
 */
export namespace BatchRunSettings {
  /**
   * <p>A list of per-run configurations provided inline in the request. Each entry must include a unique <code>runSettingId</code>. Supports up to 100 entries. For batches with more than 100 runs, use <code>s3UriSettings</code>.</p>
   * @public
   */
  export interface InlineSettingsMember {
    inlineSettings: InlineSetting[];
    s3UriSettings?: never;
    $unknown?: never;
  }

  /**
   * <p>An Amazon S3 URI pointing to a JSON file containing per-run configurations. The file must be a JSON array in the same format as <code>inlineSettings</code>. Supports up to 100,000 run configurations. The maximum file size is 6 GB.</p> <p>The IAM service role in <code>roleArn</code> must have read access to this S3 object. HealthOmics validates access to the file during the synchronous API call and records the file's ETag. If the file is modified after submission, the batch fails.</p>
   * @public
   */
  export interface S3UriSettingsMember {
    inlineSettings?: never;
    s3UriSettings: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    inlineSettings?: never;
    s3UriSettings?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    inlineSettings: (value: InlineSetting[]) => T;
    s3UriSettings: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CancelRunRequest {
  /**
   * <p>The run's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface CancelRunBatchRequest {
  /**
   * <p>The identifier portion of the run batch ARN.</p>
   * @public
   */
  batchId: string | undefined;
}

/**
 * @public
 */
export interface CancelRunBatchResponse {}

/**
 * @public
 */
export interface CancelVariantImportRequest {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  jobId: string | undefined;
}

/**
 * @public
 */
export interface CancelVariantImportResponse {}

/**
 * <p> Part of the response to the CompleteReadSetUpload API, including metadata. </p>
 * @public
 */
export interface CompleteReadSetUploadPartListItem {
  /**
   * <p> A number identifying the part in a read set upload. </p>
   * @public
   */
  partNumber: number | undefined;

  /**
   * <p> The source file of the part being uploaded. </p>
   * @public
   */
  partSource: ReadSetPartSource | undefined;

  /**
   * <p> A unique identifier used to confirm that parts are being added to the correct upload. </p>
   * @public
   */
  checksum: string | undefined;
}

/**
 * @public
 */
export interface CompleteMultipartReadSetUploadRequest {
  /**
   * <p>The sequence store ID for the store involved in the multipart upload.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The ID for the multipart upload.</p>
   * @public
   */
  uploadId: string | undefined;

  /**
   * <p>The individual uploads or parts of a multipart upload.</p>
   * @public
   */
  parts: CompleteReadSetUploadPartListItem[] | undefined;
}

/**
 * @public
 */
export interface CompleteMultipartReadSetUploadResponse {
  /**
   * <p>The read set ID created for an uploaded read set.</p>
   * @public
   */
  readSetId: string | undefined;
}

/**
 * <p>Minimal details for a configuration resource.</p>
 * @public
 */
export interface ConfigurationDetails {
  /**
   * <p>User-friendly name for the configuration.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Unique resource identifier for the configuration.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>Unique identifier for the configuration.</p>
   * @public
   */
  uuid?: string | undefined;
}

/**
 * <p>Configuration list item with summary information.</p>
 * @public
 */
export interface ConfigurationListItem {
  /**
   * <p>Unique resource identifier for the configuration.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>User-friendly name for the configuration.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Description for the configuration.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Current configuration status.</p>
   * @public
   */
  status?: ConfigurationStatus | undefined;

  /**
   * <p>Configuration creation timestamp.</p>
   * @public
   */
  creationTime?: Date | undefined;
}

/**
 * <p>VPC configuration for workflow runs.</p>
 * @public
 */
export interface VpcConfig {
  /**
   * <p>List of security group IDs. Maximum of 5 security groups allowed.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>List of subnet IDs. Maximum of 16 subnets allowed.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>The Amazon Web Services account ID of the cross-account VPC owner for RAM-shared VPC configurations.</p>
   * @public
   */
  vpcOwnerAccountId?: string | undefined;
}

/**
 * <p>Run-specific configuration settings.</p>
 * @public
 */
export interface RunConfigurations {
  /**
   * <p>VPC configuration for workflow runs.</p>
   * @public
   */
  vpcConfig?: VpcConfig | undefined;
}

/**
 * @public
 */
export interface CreateConfigurationRequest {
  /**
   * <p>User-friendly name for the configuration.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Optional description for the configuration.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Required run-specific configurations.</p>
   * @public
   */
  runConfigurations: RunConfigurations | undefined;

  /**
   * <p>Optional tags for the configuration.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Optional request idempotency token. If not specified, a universally unique identifier (UUID) will be automatically generated for the request.</p>
   * @public
   */
  requestId?: string | undefined;
}

/**
 * <p>VPC configuration for workflow runs with computed VPC ID.</p>
 * @public
 */
export interface VpcConfigResponse {
  /**
   * <p>List of security group IDs.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>List of subnet IDs.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>VPC ID computed from the provided subnet IDs.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID of the cross-account VPC owner for RAM-shared VPC configurations.</p>
   * @public
   */
  vpcOwnerAccountId?: string | undefined;
}

/**
 * <p>Run-specific configuration settings with computed values.</p>
 * @public
 */
export interface RunConfigurationsResponse {
  /**
   * <p>VPC configuration for workflow runs with computed VPC ID.</p>
   * @public
   */
  vpcConfig?: VpcConfigResponse | undefined;
}

/**
 * @public
 */
export interface CreateConfigurationResponse {
  /**
   * <p>Unique resource identifier for the configuration.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>Unique identifier for the configuration.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>User-friendly name for the configuration.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Description for the configuration.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Run-specific configurations.</p>
   * @public
   */
  runConfigurations?: RunConfigurationsResponse | undefined;

  /**
   * <p>Current configuration status.</p>
   * @public
   */
  status?: ConfigurationStatus | undefined;

  /**
   * <p>Configuration creation timestamp.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>Tags for the configuration.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DeleteConfigurationRequest {
  /**
   * <p>Configuration name to delete.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetConfigurationRequest {
  /**
   * <p>Configuration name to retrieve.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetConfigurationResponse {
  /**
   * <p>Unique resource identifier for the configuration.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>Unique identifier for the configuration.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>User-friendly name for the configuration.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Description for the configuration.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Run-specific configurations.</p>
   * @public
   */
  runConfigurations?: RunConfigurationsResponse | undefined;

  /**
   * <p>Current configuration status.</p>
   * @public
   */
  status?: ConfigurationStatus | undefined;

  /**
   * <p>Configuration creation timestamp.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>Tags for the configuration.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListConfigurationsRequest {
  /**
   * <p>Maximum number of results to return.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Pagination token for retrieving next page of results.</p>
   * @public
   */
  startingToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConfigurationsResponse {
  /**
   * <p>List of configuration items.</p>
   * @public
   */
  items?: ConfigurationListItem[] | undefined;

  /**
   * <p>Token for retrieving next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Specifies image mappings that workflow tasks can use. For example, you can replace all the task references of a public image to use an equivalent image in your private ECR repository. You can use image mappings with upstream registries that don't support pull through cache. You need to manually synchronize the upstream registry with your private repository. </p>
 * @public
 */
export interface ImageMapping {
  /**
   * <p>Specifies the URI of the source image in the upstream registry.</p>
   * @public
   */
  sourceImage?: string | undefined;

  /**
   * <p>Specifies the URI of the corresponding image in the private ECR registry.</p>
   * @public
   */
  destinationImage?: string | undefined;
}

/**
 * <p>Maps an upstream container registry to a repository prefix in your Amazon Elastic Container Registry (Amazon ECR) private registry. For registries that Amazon ECR pull through cache supports, you create a pull through cache rule that synchronizes the upstream repositories with your private repositories. You can also use some registries that pull through cache doesn't support. For these registries, specify <code>credentialArn</code>, and Amazon Web Services HealthOmics copies each image into a private Amazon ECR repository the first time a task needs it.</p>
 * @public
 */
export interface RegistryMapping {
  /**
   * <p>The URI of the upstream registry.</p>
   * @public
   */
  upstreamRegistryUrl: string | undefined;

  /**
   * <p>The repository prefix to use in the ECR private repository.</p>
   * @public
   */
  ecrRepositoryPrefix: string | undefined;

  /**
   * <p>The repository prefix of the corresponding repository in the upstream registry.</p>
   * @public
   */
  upstreamRepositoryPrefix?: string | undefined;

  /**
   * <p>Account ID of the account that owns the upstream container image.</p>
   * @public
   */
  ecrAccountId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that holds the credentials for the upstream registry. You must specify this value when Amazon Elastic Container Registry (Amazon ECR) doesn't support pull through cache for the upstream registry. HealthOmics supports only some of these registries. The workflow role must have permission to call the <code>secretsmanager:GetSecretValue</code> operation on the secret. For more information about the supported registries, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-ecr.html">Container images</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  credentialArn?: string | undefined;
}

/**
 * <p>Use a container registry map to specify mappings between the ECR private repository and one or more upstream registries. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-ecr.html">Container images</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
 * @public
 */
export interface ContainerRegistryMap {
  /**
   * <p>The mappings between upstream container registries and repository prefixes in your Amazon Elastic Container Registry (Amazon ECR) private registry. The list can include both pull through cache mappings and mappings for registries that Amazon Web Services HealthOmics copies images from.</p>
   * @public
   */
  registryMappings?: RegistryMapping[] | undefined;

  /**
   * <p>Image mappings specify path mappings between the ECR private repository and their corresponding external repositories.</p>
   * @public
   */
  imageMappings?: ImageMapping[] | undefined;
}

/**
 * @public
 */
export interface CreateMultipartReadSetUploadRequest {
  /**
   * <p>The sequence store ID for the store that is the destination of the multipart uploads.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>An idempotency token that can be used to avoid triggering multiple multipart uploads.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The type of file being uploaded.</p>
   * @public
   */
  sourceFileType: FileType | undefined;

  /**
   * <p>The source's subject ID.</p>
   * @public
   */
  subjectId: string | undefined;

  /**
   * <p>The source's sample ID.</p>
   * @public
   */
  sampleId: string | undefined;

  /**
   * <p>Where the source originated.</p>
   * @public
   */
  generatedFrom?: string | undefined;

  /**
   * <p>The ARN of the reference.</p>
   * @public
   */
  referenceArn?: string | undefined;

  /**
   * <p>The name of the read set.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the read set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Any tags to add to the read set.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateMultipartReadSetUploadResponse {
  /**
   * <p>The sequence store ID for the store that the read set will be created in.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The ID for the initiated multipart upload.</p>
   * @public
   */
  uploadId: string | undefined;

  /**
   * <p>The file type of the read set source.</p>
   * @public
   */
  sourceFileType: FileType | undefined;

  /**
   * <p>The source's subject ID.</p>
   * @public
   */
  subjectId: string | undefined;

  /**
   * <p>The source's sample ID.</p>
   * @public
   */
  sampleId: string | undefined;

  /**
   * <p>The source of the read set.</p>
   * @public
   */
  generatedFrom?: string | undefined;

  /**
   * <p>The read set source's reference ARN.</p>
   * @public
   */
  referenceArn: string | undefined;

  /**
   * <p>The name of the read set.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The description of the read set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The tags to add to the read set.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The creation time of the multipart upload.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface CreateReferenceStoreRequest {
  /**
   * <p>A name for the store.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the store.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Server-side encryption (SSE) settings for the store.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>Tags for the store.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>To ensure that requests don't run multiple times, specify a unique token for each request.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateReferenceStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The store's SSE settings.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface CreateRunCacheRequest {
  /**
   * <p>Default cache behavior for runs that use this cache. Supported values are:</p> <p> <code>CACHE_ON_FAILURE</code>: Caches task outputs from completed tasks for runs that fail. This setting is useful if you're debugging a workflow that fails after several tasks completed successfully. The subsequent run uses the cache outputs for previously-completed tasks if the task definition, inputs, and container in ECR are identical to the prior run.</p> <p> <code>CACHE_ALWAYS</code>: Caches task outputs from completed tasks for all runs. This setting is useful in development mode, but do not use it in a production setting.</p> <p>If you don't specify a value, the default behavior is CACHE_ON_FAILURE. When you start a run that uses this cache, you can override the default cache behavior.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/how-run-cache.html#run-cache-behavior">Run cache behavior</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  cacheBehavior?: CacheBehavior | undefined;

  /**
   * <p>Specify the S3 location for storing the cached task outputs. This data must be immediately accessible (not in an archived state).</p>
   * @public
   */
  cacheS3Location: string | undefined;

  /**
   * <p>Enter a description of the run cache.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Enter a user-friendly name for the run cache.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A unique request token, to ensure idempotency. If you don't specify a token, Amazon Web Services HealthOmics automatically generates a universally unique identifier (UUID) for the request.</p>
   * @public
   */
  requestId?: string | undefined;

  /**
   * <p>Specify one or more tags to associate with this run cache.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The Amazon Web Services account ID of the expected owner of the S3 bucket for the run cache. If not provided, your account ID is set as the owner of the bucket.</p>
   * @public
   */
  cacheBucketOwnerId?: string | undefined;
}

/**
 * @public
 */
export interface CreateRunCacheResponse {
  /**
   * <p>Unique resource identifier for the run cache.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>Identifier for the run cache.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Run cache status.</p>
   * @public
   */
  status?: RunCacheStatus | undefined;

  /**
   * <p>The tags associated with this run cache.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateRunGroupRequest {
  /**
   * <p>A name for the group.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The maximum number of CPUs that can run concurrently across all active runs in the run group.</p>
   * @public
   */
  maxCpus?: number | undefined;

  /**
   * <p>The maximum number of runs that can be running at the same time.</p>
   * @public
   */
  maxRuns?: number | undefined;

  /**
   * <p>The maximum time for each run (in minutes). If a run exceeds the maximum run time, the run fails automatically.</p>
   * @public
   */
  maxDuration?: number | undefined;

  /**
   * <p>Tags for the group.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>To ensure that requests don't run multiple times, specify a unique ID for each request.</p>
   * @public
   */
  requestId?: string | undefined;

  /**
   * <p>The maximum number of GPUs that can run concurrently across all active runs in the run group.</p>
   * @public
   */
  maxGpus?: number | undefined;
}

/**
 * @public
 */
export interface CreateRunGroupResponse {
  /**
   * <p>The group's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The group's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Tags for the run group.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>S3 access configuration parameters.</p>
 * @public
 */
export interface S3AccessConfig {
  /**
   * <p>Location of the access logs.</p>
   * @public
   */
  accessLogLocation?: string | undefined;
}

/**
 * @public
 */
export interface CreateSequenceStoreRequest {
  /**
   * <p>A name for the store.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the store.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Server-side encryption (SSE) settings for the store.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>Tags for the store. You can configure up to 50 tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>An idempotency token used to dedupe retry requests so that duplicate runs are not created.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>An S3 location that is used to store files that have failed a direct upload. You can add or change the <code>fallbackLocation</code> after creating a sequence store. This is not required if you are uploading files from a different S3 bucket.</p>
   * @public
   */
  fallbackLocation?: string | undefined;

  /**
   * <p>The ETag algorithm family to use for ingested read sets. The default value is MD5up. For more information on ETags, see <a href="https://docs.aws.amazon.com/omics/latest/dev/etags-and-provenance.html">ETags and data provenance</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  eTagAlgorithmFamily?: ETagAlgorithmFamily | undefined;

  /**
   * <p>The tags keys to propagate to the S3 objects associated with read sets in the sequence store. These tags can be used as input to add metadata to your read sets.</p>
   * @public
   */
  propagatedSetLevelTags?: string[] | undefined;

  /**
   * <p>S3 access configuration parameters. This specifies the parameters needed to access logs stored in S3 buckets. The S3 bucket must be in the same region and account as the sequence store. </p>
   * @public
   */
  s3AccessConfig?: S3AccessConfig | undefined;
}

/**
 * <p>The S3 access metadata of the sequence store.</p>
 * @public
 */
export interface SequenceStoreS3Access {
  /**
   * <p>The S3 URI of the sequence store.</p>
   * @public
   */
  s3Uri?: string | undefined;

  /**
   * <p>This is ARN of the access point associated with the S3 bucket storing read sets.</p>
   * @public
   */
  s3AccessPointArn?: string | undefined;

  /**
   * <p>Location of the access logs.</p>
   * @public
   */
  accessLogLocation?: string | undefined;
}

/**
 * @public
 */
export interface CreateSequenceStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Server-side encryption (SSE) settings for the store. This contains the KMS key ARN that is used to encrypt read set objects.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>An S3 location that is used to store files that have failed a direct upload.</p>
   * @public
   */
  fallbackLocation?: string | undefined;

  /**
   * <p>The algorithm family of the ETag.</p>
   * @public
   */
  eTagAlgorithmFamily?: ETagAlgorithmFamily | undefined;

  /**
   * <p>The status of the sequence store.</p>
   * @public
   */
  status?: SequenceStoreStatus | undefined;

  /**
   * <p>The status message of the sequence store.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The tags keys to propagate to the S3 objects associated with read sets in the sequence store.</p>
   * @public
   */
  propagatedSetLevelTags?: string[] | undefined;

  /**
   * <p>The S3 access metadata of the sequence store.</p>
   * @public
   */
  s3Access?: SequenceStoreS3Access | undefined;
}

/**
 * @public
 */
export interface CreateShareRequest {
  /**
   * <p>The ARN of the resource to be shared.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The principal subscriber is the account being offered shared access to the resource. </p>
   * @public
   */
  principalSubscriber: string | undefined;

  /**
   * <p>A name that the owner defines for the share.</p>
   * @public
   */
  shareName?: string | undefined;
}

/**
 * @public
 */
export interface CreateShareResponse {
  /**
   * <p>The ID that HealthOmics generates for the share.</p>
   * @public
   */
  shareId?: string | undefined;

  /**
   * <p>The status of the share.</p>
   * @public
   */
  status?: ShareStatus | undefined;

  /**
   * <p>The name of the share.</p>
   * @public
   */
  shareName?: string | undefined;
}

/**
 * @public
 */
export interface CreateVariantStoreRequest {
  /**
   * <p>The genome reference for the store's variants.</p>
   * @public
   */
  reference: ReferenceItem | undefined;

  /**
   * <p>A name for the store.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A description for the store.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Tags for the store.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Server-side encryption (SSE) settings for the store.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;
}

/**
 * @public
 */
export interface CreateVariantStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference.</p>
   * @public
   */
  reference?: ReferenceItem | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * <p>Contains information about the source reference in a code repository, such as a branch, tag, or commit.</p>
 * @public
 */
export interface SourceReference {
  /**
   * <p>The type of source reference, such as branch, tag, or commit.</p>
   * @public
   */
  type: SourceReferenceType | undefined;

  /**
   * <p>The value of the source reference, such as the branch name, tag name, or commit ID.</p>
   * @public
   */
  value: string | undefined;
}

/**
 * <p>Contains information about a source code repository that hosts the workflow definition files.</p>
 * @public
 */
export interface DefinitionRepository {
  /**
   * <p>The Amazon Resource Name (ARN) of the connection to the source code repository.</p>
   * @public
   */
  connectionArn: string | undefined;

  /**
   * <p>The full repository identifier, including the repository owner and name. For example, 'repository-owner/repository-name'.</p>
   * @public
   */
  fullRepositoryId: string | undefined;

  /**
   * <p>The source reference for the repository, such as a branch name, tag, or commit ID.</p>
   * @public
   */
  sourceReference?: SourceReference | undefined;

  /**
   * <p>A list of file patterns to exclude when retrieving the workflow definition from the repository.</p>
   * @public
   */
  excludeFilePatterns?: string[] | undefined;
}

/**
 * <p>A workflow parameter.</p>
 * @public
 */
export interface WorkflowParameter {
  /**
   * <p>The parameter's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Whether the parameter is optional.</p>
   * @public
   */
  optional?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateWorkflowRequest {
  /**
   * <p>Name (optional but highly recommended) for the workflow to locate relevant information in the CloudWatch logs and Amazon Web Services HealthOmics console. </p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A description for the workflow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The workflow engine for the workflow. By default, Amazon Web Services HealthOmics detects the engine automatically from your workflow definition. Provide a value if you have workflow definition files from more than one engine in your zip file, or to use WDL lenient.</p> <p>WDL lenient is designed to handle workflows migrated from Cromwell. It supports customer Cromwell directives and some non-conformant logic. For details, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflow-wdl-type-conversion.html">Implicit type conversion in WDL lenient</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  engine?: WorkflowEngine | undefined;

  /**
   * <p>A ZIP archive containing the main workflow definition file and dependencies that it imports for the workflow. You can use a file with a ://fileb prefix instead of the Base64 string. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflow-defn-requirements.html">Workflow definition requirements</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  definitionZip?: Uint8Array | undefined;

  /**
   * <p>The S3 URI of a definition for the workflow. The S3 bucket must be in the same region as the workflow.</p>
   * @public
   */
  definitionUri?: string | undefined;

  /**
   * <p>The path of the main definition file for the workflow. This parameter is not required if the ZIP archive contains only one workflow definition file, or if the main definition file is named “main”. An example path is: <code>workflow-definition/main-file.wdl</code>. </p>
   * @public
   */
  main?: string | undefined;

  /**
   * <p>A parameter template for the workflow. If this field is blank, Amazon Web Services HealthOmics will automatically parse the parameter template values from your workflow definition file. To override these service generated default values, provide a parameter template. To view an example of a parameter template, see <a href="https://docs.aws.amazon.com/omics/latest/dev/parameter-templates.html">Parameter template files</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  parameterTemplate?: Record<string, WorkflowParameter> | undefined;

  /**
   * <p>The default static storage capacity (in gibibytes) for runs that use this workflow or workflow version. The <code>storageCapacity</code> can be overwritten at run time. The storage capacity is not required for runs with a <code>DYNAMIC</code> storage type.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>Tags for the workflow. You can define up to 50 tags for the workflow. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/add-a-tag.html">Adding a tag</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>An idempotency token to ensure that duplicate workflows are not created when Amazon Web Services HealthOmics submits retry requests.</p>
   * @public
   */
  requestId?: string | undefined;

  /**
   * <p>The computational accelerator specified to run the workflow.</p>
   * @public
   */
  accelerators?: Accelerators | undefined;

  /**
   * <p>The default storage type for runs that use this workflow. The <code>storageType</code> can be overridden at run time. <code>DYNAMIC</code> storage dynamically scales the storage up or down, based on file system utilization. <code>STATIC</code> storage allocates a fixed amount of storage. For more information about dynamic and static storage types, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-run-types.html">Run storage types</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>(Optional) Use a container registry map to specify mappings between the ECR private repository and one or more upstream registries. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-ecr.html">Container images</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  containerRegistryMap?: ContainerRegistryMap | undefined;

  /**
   * <p>(Optional) URI of the S3 location for the registry mapping file.</p>
   * @public
   */
  containerRegistryMapUri?: string | undefined;

  /**
   * <p>The markdown content for the workflow's README file. This provides documentation and usage information for users of the workflow.</p>
   * @public
   */
  readmeMarkdown?: string | undefined;

  /**
   * <p>The path to the workflow parameter template JSON file within the repository. This file defines the input parameters for runs that use this workflow. If not specified, the workflow will be created without a parameter template.</p>
   * @public
   */
  parameterTemplatePath?: string | undefined;

  /**
   * <p>The path to the workflow README markdown file within the repository. This file provides documentation and usage information for the workflow. If not specified, the <code>README.md</code> file from the root directory of the repository will be used.</p>
   * @public
   */
  readmePath?: string | undefined;

  /**
   * <p>The repository information for the workflow definition. This allows you to source your workflow definition directly from a code repository.</p>
   * @public
   */
  definitionRepository?: DefinitionRepository | undefined;

  /**
   * <p>The Amazon Web Services account ID of the expected owner of the S3 bucket that contains the workflow definition. If not specified, the service skips the validation.</p>
   * @public
   */
  workflowBucketOwnerId?: string | undefined;

  /**
   * <p>The S3 URI of the README file for the workflow. This file provides documentation and usage information for the workflow. Requirements include:</p> <ul> <li> <p>The S3 URI must begin with <code>s3://USER-OWNED-BUCKET/</code> </p> </li> <li> <p>The requester must have access to the S3 bucket and object.</p> </li> <li> <p>The max README content length is 500 KiB.</p> </li> </ul>
   * @public
   */
  readmeUri?: string | undefined;
}

/**
 * @public
 */
export interface CreateWorkflowResponse {
  /**
   * <p>The workflow's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The workflow's status.</p>
   * @public
   */
  status?: WorkflowStatus | undefined;

  /**
   * <p>The workflow's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The universally unique identifier (UUID) value for this workflow.</p>
   * @public
   */
  uuid?: string | undefined;
}

/**
 * @public
 */
export interface CreateWorkflowVersionRequest {
  /**
   * <p>The ID of the workflow where you are creating the new version. The <code>workflowId</code> is not the UUID.</p>
   * @public
   */
  workflowId: string | undefined;

  /**
   * <p>A name for the workflow version. Provide a version name that is unique for this workflow. You cannot change the name after HealthOmics creates the version. </p> <p>The version name must start with a letter or number and it can include upper-case and lower-case letters, numbers, hyphens, periods and underscores. The maximum length is 64 characters. You can use a simple naming scheme, such as version1, version2, version3. You can also match your workflow versions with your own internal versioning conventions, such as 2.7.0, 2.7.1, 2.7.2.</p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p>A ZIP archive containing the main workflow definition file and dependencies that it imports for this workflow version. You can use a file with a ://fileb prefix instead of the Base64 string. For more information, see Workflow definition requirements in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  definitionZip?: Uint8Array | undefined;

  /**
   * <p>The S3 URI of a definition for this workflow version. The S3 bucket must be in the same region as this workflow version.</p>
   * @public
   */
  definitionUri?: string | undefined;

  /**
   * <p>The computational accelerator for this workflow version.</p>
   * @public
   */
  accelerators?: Accelerators | undefined;

  /**
   * <p>A description for this workflow version.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The workflow engine for this workflow version. This is only required if you have workflow definition files from more than one engine in your zip file. Otherwise, the service can detect the engine automatically from your workflow definition.</p>
   * @public
   */
  engine?: WorkflowEngine | undefined;

  /**
   * <p>The path of the main definition file for this workflow version. This parameter is not required if the ZIP archive contains only one workflow definition file, or if the main definition file is named “main”. An example path is: <code>workflow-definition/main-file.wdl</code>. </p>
   * @public
   */
  main?: string | undefined;

  /**
   * <p>A parameter template for this workflow version. If this field is blank, Amazon Web Services HealthOmics will automatically parse the parameter template values from your workflow definition file. To override these service generated default values, provide a parameter template. To view an example of a parameter template, see <a href="https://docs.aws.amazon.com/omics/latest/dev/parameter-templates.html">Parameter template files</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  parameterTemplate?: Record<string, WorkflowParameter> | undefined;

  /**
   * <p>An idempotency token to ensure that duplicate workflows are not created when Amazon Web Services HealthOmics submits retry requests.</p>
   * @public
   */
  requestId?: string | undefined;

  /**
   * <p>The default storage type for runs that use this workflow version. The <code>storageType</code> can be overridden at run time. <code>DYNAMIC</code> storage dynamically scales the storage up or down, based on file system utilization. STATIC storage allocates a fixed amount of storage. For more information about dynamic and static storage types, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-run-types.html">Run storage types</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The default static storage capacity (in gibibytes) for runs that use this workflow version. The <code>storageCapacity</code> can be overwritten at run time. The storage capacity is not required for runs with a <code>DYNAMIC</code> storage type.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>Tags for this workflow version. You can define up to 50 tags for the workflow. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/add-a-tag.html">Adding a tag</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Amazon Web Services Id of the owner of the S3 bucket that contains the workflow definition. You need to specify this parameter if your account is not the bucket owner.</p>
   * @public
   */
  workflowBucketOwnerId?: string | undefined;

  /**
   * <p>(Optional) Use a container registry map to specify mappings between the ECR private repository and one or more upstream registries. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-ecr.html">Container images</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  containerRegistryMap?: ContainerRegistryMap | undefined;

  /**
   * <p>(Optional) URI of the S3 location for the registry mapping file.</p>
   * @public
   */
  containerRegistryMapUri?: string | undefined;

  /**
   * <p>The markdown content for the workflow version's README file. This provides documentation and usage information for users of this specific workflow version.</p>
   * @public
   */
  readmeMarkdown?: string | undefined;

  /**
   * <p>The path to the workflow version parameter template JSON file within the repository. This file defines the input parameters for runs that use this workflow version. If not specified, the workflow version will be created without a parameter template.</p>
   * @public
   */
  parameterTemplatePath?: string | undefined;

  /**
   * <p>The path to the workflow version README markdown file within the repository. This file provides documentation and usage information for the workflow. If not specified, the <code>README.md</code> file from the root directory of the repository will be used.</p>
   * @public
   */
  readmePath?: string | undefined;

  /**
   * <p>The repository information for the workflow version definition. This allows you to source your workflow version definition directly from a code repository.</p>
   * @public
   */
  definitionRepository?: DefinitionRepository | undefined;

  /**
   * <p>The S3 URI of the README file for the workflow version. This file provides documentation and usage information for the workflow version. Requirements include:</p> <ul> <li> <p>The S3 URI must begin with <code>s3://USER-OWNED-BUCKET/</code> </p> </li> <li> <p>The requester must have access to the S3 bucket and object.</p> </li> <li> <p>The max README content length is 500 KiB.</p> </li> </ul>
   * @public
   */
  readmeUri?: string | undefined;
}

/**
 * @public
 */
export interface CreateWorkflowVersionResponse {
  /**
   * <p>ARN of the workflow version.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  workflowId?: string | undefined;

  /**
   * <p>The workflow version name.</p>
   * @public
   */
  versionName?: string | undefined;

  /**
   * <p>The workflow version status.</p>
   * @public
   */
  status?: WorkflowStatus | undefined;

  /**
   * <p>The workflow version's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The universally unique identifier (UUID) value for this workflow version.</p>
   * @public
   */
  uuid?: string | undefined;
}

/**
 * <p>Shared configuration applied to all runs in a batch. Fields specified in a per-run <code>InlineSetting</code> entry override the corresponding fields in this object for that run. The <code>parameters</code> and <code>runTags</code> fields are merged rather than replaced — run-specific values take precedence when keys overlap.</p>
 * @public
 */
export interface DefaultRunSetting {
  /**
   * <p>The identifier of the workflow to run.</p>
   * @public
   */
  workflowId: string | undefined;

  /**
   * <p>The type of the originating workflow. Batch runs are not supported with <code>READY2RUN</code> workflows.</p>
   * @public
   */
  workflowType?: WorkflowType | undefined;

  /**
   * <p>The IAM role ARN that grants HealthOmics permissions to access required Amazon Web Services resources such as Amazon S3 and CloudWatch. The role must have the same permissions required for individual <code>StartRun</code> calls.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>An optional user-friendly name applied to each workflow run. Can be overridden per run.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The identifier of the run cache to associate with the runs.</p>
   * @public
   */
  cacheId?: string | undefined;

  /**
   * <p>The cache behavior for the runs. Requires <code>cacheId</code> to be set.</p>
   * @public
   */
  cacheBehavior?: CacheBehavior | undefined;

  /**
   * <p>The ID of the run group to contain all workflow runs in the batch.</p>
   * @public
   */
  runGroupId?: string | undefined;

  /**
   * <p>An integer priority for the workflow runs. Higher values correspond to higher priority. A value of 0 corresponds to the lowest priority. Can be overridden per run.</p>
   * @public
   */
  priority?: number | undefined;

  /**
   * <p>Workflow parameter names and values shared across all runs. Merged with per-run parameters; run-specific values take precedence when keys overlap. Can be overridden per run.</p>
   * @public
   */
  parameters?: __DocumentType | undefined;

  /**
   * <p>The filesystem size in gibibytes (GiB) provisioned for each workflow run and shared by all tasks in that run. Defaults to 1200 GiB if not specified.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>The destination S3 URI for workflow outputs. Must begin with <code>s3://</code>. The <code>roleArn</code> must grant write permissions to this bucket. Can be overridden per run.</p>
   * @public
   */
  outputUri?: string | undefined;

  /**
   * <p>The verbosity level for CloudWatch Logs emitted during each run.</p>
   * @public
   */
  logLevel?: RunLogLevel | undefined;

  /**
   * <p>Amazon Web Services tags to associate with each workflow run. Merged with per-run <code>runTags</code>; run-specific values take precedence when keys overlap.</p>
   * @public
   */
  runTags?: Record<string, string> | undefined;

  /**
   * <p>The retention behavior for runs after completion.</p>
   * @public
   */
  retentionMode?: RunRetentionMode | undefined;

  /**
   * <p>The storage type for the workflow runs.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The Amazon Web Services account ID of the workflow owner, used for cross-account workflow sharing.</p>
   * @public
   */
  workflowOwnerId?: string | undefined;

  /**
   * <p>The expected Amazon Web Services account ID of the owner of the output S3 bucket. Can be overridden per run.</p>
   * @public
   */
  outputBucketOwnerId?: string | undefined;

  /**
   * <p>The version name of the specified workflow.</p>
   * @public
   */
  workflowVersionName?: string | undefined;

  /**
   * <p>Optional configuration for run networking behavior. If not specified, this will default to RESTRICTED.</p>
   * @public
   */
  networkingMode?: NetworkingMode | undefined;

  /**
   * <p>Optional configuration name to use for the workflow run.</p>
   * @public
   */
  configurationName?: string | undefined;

  /**
   * <p>Optional inline policy json for scoping down permissions via a session policy on the IAM role provided in the roleArn parameter.</p>
   * @public
   */
  sessionPolicy?: string | undefined;

  /**
   * <p>Engine-specific settings for the workflow run. Use this field to specify configuration options that are specific to the workflow engine (for example, Nextflow profiles, Nextflow runtime configuration).</p>
   * @public
   */
  engineSettings?: __DocumentType | undefined;

  /**
   * <p>Optional configuration for enabling scratch ephemeral storage mounted at /tmp. If not specified, this will default to SHARED. This configuration is applicable only for CPU tasks. For tasks using GPUs, scratch storage is always LOCAL.</p>
   * @public
   */
  scratchStorageMode?: ScratchStorageMode | undefined;

  /**
   * <p>Specifies whether each workflow run in the batch can read inputs from Amazon Simple Storage Service (Amazon S3) buckets that use Requester Pays. Your account pays the request and data transfer charges for those reads. The default is <code>false</code>.</p>
   * @public
   */
  requesterPaysEnabled?: boolean | undefined;
}

/**
 * <p>Contains detailed information about the source code repository that hosts the workflow definition files.</p>
 * @public
 */
export interface DefinitionRepositoryDetails {
  /**
   * <p>The Amazon Resource Name (ARN) of the connection to the source code repository.</p>
   * @public
   */
  connectionArn?: string | undefined;

  /**
   * <p>The full repository identifier, including the repository owner and name. For example, 'repository-owner/repository-name'.</p>
   * @public
   */
  fullRepositoryId?: string | undefined;

  /**
   * <p>The source reference for the repository, such as a branch name, tag, or commit ID.</p>
   * @public
   */
  sourceReference?: SourceReference | undefined;

  /**
   * <p>The provider type of the source code repository, such as Bitbucket, GitHub, GitHubEnterpriseServer, GitLab, and GitLabSelfManaged.</p>
   * @public
   */
  providerType?: string | undefined;

  /**
   * <p>The endpoint URL of the source code repository provider.</p>
   * @public
   */
  providerEndpoint?: string | undefined;
}

/**
 * @public
 */
export interface DeleteBatchRequest {
  /**
   * <p>The identifier portion of the run batch ARN.</p>
   * @public
   */
  batchId: string | undefined;
}

/**
 * @public
 */
export interface DeleteReferenceRequest {
  /**
   * <p>The reference's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The reference's store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;
}

/**
 * @public
 */
export interface DeleteReferenceResponse {}

/**
 * @public
 */
export interface DeleteReferenceStoreRequest {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteReferenceStoreResponse {}

/**
 * @public
 */
export interface DeleteRunRequest {
  /**
   * <p>The run's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteRunBatchRequest {
  /**
   * <p>The identifier portion of the run batch ARN.</p>
   * @public
   */
  batchId: string | undefined;
}

/**
 * @public
 */
export interface DeleteRunBatchResponse {}

/**
 * @public
 */
export interface DeleteRunCacheRequest {
  /**
   * <p>Run cache identifier for the cache you want to delete.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteRunGroupRequest {
  /**
   * <p>The run group's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteS3AccessPolicyRequest {
  /**
   * <p>The S3 access point ARN that has the access policy.</p>
   * @public
   */
  s3AccessPointArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteS3AccessPolicyResponse {}

/**
 * @public
 */
export interface DeleteSequenceStoreRequest {
  /**
   * <p>The sequence store's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteSequenceStoreResponse {}

/**
 * @public
 */
export interface DeleteShareRequest {
  /**
   * <p>The ID for the resource share to be deleted.</p>
   * @public
   */
  shareId: string | undefined;
}

/**
 * @public
 */
export interface DeleteShareResponse {
  /**
   * <p>The status of the share being deleted.</p>
   * @public
   */
  status?: ShareStatus | undefined;
}

/**
 * @public
 */
export interface DeleteVariantStoreRequest {
  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Whether to force deletion.</p>
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteVariantStoreResponse {
  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;
}

/**
 * @public
 */
export interface DeleteWorkflowRequest {
  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkflowVersionRequest {
  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  workflowId: string | undefined;

  /**
   * <p>The workflow version name.</p>
   * @public
   */
  versionName: string | undefined;
}

/**
 * <p>The entity tag (ETag) is a hash of the object representing its semantic content.</p>
 * @public
 */
export interface ETag {
  /**
   * <p>The algorithm used to calculate the read set’s ETag(s).</p>
   * @public
   */
  algorithm?: ETagAlgorithm | undefined;

  /**
   * <p>The ETag hash calculated on Source1 of the read set.</p>
   * @public
   */
  source1?: string | undefined;

  /**
   * <p>The ETag hash calculated on Source2 of the read set.</p>
   * @public
   */
  source2?: string | undefined;
}

/**
 * <p>A read set.</p>
 * @public
 */
export interface ExportReadSet {
  /**
   * <p>The set's ID.</p>
   * @public
   */
  readSetId: string | undefined;
}

/**
 * <p>Details about a read set.</p>
 * @public
 */
export interface ExportReadSetDetail {
  /**
   * <p>The set's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The set's status.</p>
   * @public
   */
  status: ReadSetExportJobItemStatus | undefined;

  /**
   * <p>The set's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;
}

/**
 * <p>An read set export job filter.</p>
 * @public
 */
export interface ExportReadSetFilter {
  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: ReadSetExportJobStatus | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * <p>Details about a read set export job.</p>
 * @public
 */
export interface ExportReadSetJobDetail {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's destination in Amazon S3.</p>
   * @public
   */
  destination: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetExportJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;
}

/**
 * <p>The S3 URI for each read set file.</p>
 * @public
 */
export interface ReadSetS3Access {
  /**
   * <p>The S3 URI for each read set file.</p>
   * @public
   */
  s3Uri?: string | undefined;
}

/**
 * <p>Details about a file.</p>
 * @public
 */
export interface FileInformation {
  /**
   * <p>The file's total parts.</p>
   * @public
   */
  totalParts?: number | undefined;

  /**
   * <p>The file's part size.</p>
   * @public
   */
  partSize?: number | undefined;

  /**
   * <p>The file's content length.</p>
   * @public
   */
  contentLength?: number | undefined;

  /**
   * <p>The S3 URI metadata of a sequence store.</p>
   * @public
   */
  s3Access?: ReadSetS3Access | undefined;
}

/**
 * <p>Use filters to return a subset of resources. You can define filters for specific parameters, such as the resource status.</p>
 * @public
 */
export interface Filter {
  /**
   * <p>Filter based on the Amazon Resource Number (ARN) of the resource. You can specify up to 10 values.</p>
   * @public
   */
  resourceArns?: string[] | undefined;

  /**
   * <p>Filter based on the resource status. You can specify up to 10 values.</p>
   * @public
   */
  status?: ShareStatus[] | undefined;

  /**
   * <p>The type of resources to be filtered. You can specify one or more of the resource types.</p>
   * @public
   */
  type?: ShareResourceType[] | undefined;
}

/**
 * @public
 */
export interface GetBatchRequest {
  /**
   * <p>The identifier portion of the run batch ARN.</p>
   * @public
   */
  batchId: string | undefined;
}

/**
 * <p>A summary of the runs in a batch.</p>
 * @public
 */
export interface RunSummary {
  /**
   * <p>The number of pending runs.</p>
   * @public
   */
  pendingRunCount?: number | undefined;

  /**
   * <p>The number of starting runs.</p>
   * @public
   */
  startingRunCount?: number | undefined;

  /**
   * <p>The number of running runs.</p>
   * @public
   */
  runningRunCount?: number | undefined;

  /**
   * <p>The number of stopping runs.</p>
   * @public
   */
  stoppingRunCount?: number | undefined;

  /**
   * <p>The number of completed runs.</p>
   * @public
   */
  completedRunCount?: number | undefined;

  /**
   * <p>The number of deleted runs.</p>
   * @public
   */
  deletedRunCount?: number | undefined;

  /**
   * <p>The number of failed runs.</p>
   * @public
   */
  failedRunCount?: number | undefined;

  /**
   * <p>The number of cancelled runs.</p>
   * @public
   */
  cancelledRunCount?: number | undefined;
}

/**
 * <p>A summary of the submissions in a batch.</p>
 * @public
 */
export interface SubmissionSummary {
  /**
   * <p>The number of successful start submissions.</p>
   * @public
   */
  successfulStartSubmissionCount?: number | undefined;

  /**
   * <p>The number of failed start submissions.</p>
   * @public
   */
  failedStartSubmissionCount?: number | undefined;

  /**
   * <p>The number of pending start submissions.</p>
   * @public
   */
  pendingStartSubmissionCount?: number | undefined;

  /**
   * <p>The number of successful cancel submissions.</p>
   * @public
   */
  successfulCancelSubmissionCount?: number | undefined;

  /**
   * <p>The number of failed cancel submissions.</p>
   * @public
   */
  failedCancelSubmissionCount?: number | undefined;

  /**
   * <p>The number of successful delete submissions.</p>
   * @public
   */
  successfulDeleteSubmissionCount?: number | undefined;

  /**
   * <p>The number of failed delete submissions.</p>
   * @public
   */
  failedDeleteSubmissionCount?: number | undefined;
}

/**
 * @public
 */
export interface GetBatchResponse {
  /**
   * <p>The identifier portion of the run batch ARN.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The unique ARN of the run batch.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The universally unique identifier (UUID) for the run batch.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>The optional user-friendly name of the batch.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The current status of the run batch. Possible values: <code>CREATING</code> (initial setup), <code>PENDING</code> (ready to submit runs), <code>SUBMITTING</code> (submitting runs), <code>INPROGRESS</code> (runs executing), <code>STOPPING</code> (cancellation in progress), <code>PROCESSED</code> (all runs completed), <code>CANCELLED</code> (batch cancelled), <code>FAILED</code> (batch failed), <code>RUNS_DELETING</code> (deleting runs), <code>RUNS_DELETE_FAILED</code> (run deletion failed for some or all runs), <code>RUNS_DELETED</code> (runs deleted).</p>
   * @public
   */
  status?: BatchStatus | undefined;

  /**
   * <p>Amazon Web Services tags associated with the run batch.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The total number of runs in the batch.</p>
   * @public
   */
  totalRuns?: number | undefined;

  /**
   * <p>The shared configuration applied to all runs in the batch. See <code>DefaultRunSetting</code>.</p>
   * @public
   */
  defaultRunSetting?: DefaultRunSetting | undefined;

  /**
   * <p>A summary of run submission outcomes. See <code>SubmissionSummary</code>.</p>
   * @public
   */
  submissionSummary?: SubmissionSummary | undefined;

  /**
   * <p>A summary of run execution states. Run execution counts are eventually consistent and may lag behind actual run states. Final counts are accurate once the batch reaches <code>PROCESSED</code> status. See <code>RunSummary</code>.</p>
   * @public
   */
  runSummary?: RunSummary | undefined;

  /**
   * <p>The timestamp when the batch was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>The timestamp when all run submissions completed.</p>
   * @public
   */
  submittedTime?: Date | undefined;

  /**
   * <p>The timestamp when all run executions completed.</p>
   * @public
   */
  processedTime?: Date | undefined;

  /**
   * <p>The timestamp when the batch transitioned to a <code>FAILED</code> status.</p>
   * @public
   */
  failedTime?: Date | undefined;

  /**
   * <p>A description of the batch failure. Present only when status is <code>FAILED</code>.</p>
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * @public
 */
export interface GetReadSetRequest {
  /**
   * <p>The read set's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The file to retrieve.</p>
   * @public
   */
  file?: ReadSetFile | undefined;

  /**
   * <p>The part number to retrieve.</p>
   * @public
   */
  partNumber: number | undefined;
}

/**
 * @public
 */
export interface GetReadSetResponse {
  /**
   * <p>The read set file payload.</p>
   * @public
   */
  payload?: StreamingBlobTypes | undefined;
}

/**
 * @public
 */
export interface GetReadSetActivationJobRequest {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;
}

/**
 * @public
 */
export interface GetReadSetActivationJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetActivationJobStatus | undefined;

  /**
   * <p>The job's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;

  /**
   * <p>The job's source files.</p>
   * @public
   */
  sources?: ActivateReadSetSourceItem[] | undefined;
}

/**
 * @public
 */
export interface GetReadSetExportJobRequest {
  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetReadSetExportJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's destination in Amazon S3.</p>
   * @public
   */
  destination: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetExportJobStatus | undefined;

  /**
   * <p>The job's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;

  /**
   * <p>The job's read sets.</p>
   * @public
   */
  readSets?: ExportReadSetDetail[] | undefined;
}

/**
 * @public
 */
export interface GetReadSetImportJobRequest {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;
}

/**
 * <p>Source files for a sequence.</p>
 * @public
 */
export interface SourceFiles {
  /**
   * <p>The location of the first file in Amazon S3.</p>
   * @public
   */
  source1: string | undefined;

  /**
   * <p>The location of the second file in Amazon S3.</p>
   * @public
   */
  source2?: string | undefined;
}

/**
 * <p>A source for an import read set job.</p>
 * @public
 */
export interface ImportReadSetSourceItem {
  /**
   * <p>The source files' location in Amazon S3.</p>
   * @public
   */
  sourceFiles: SourceFiles | undefined;

  /**
   * <p>The source's file type.</p>
   * @public
   */
  sourceFileType: FileType | undefined;

  /**
   * <p>The source's status.</p>
   * @public
   */
  status: ReadSetImportJobItemStatus | undefined;

  /**
   * <p>The source's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The source's subject ID.</p>
   * @public
   */
  subjectId: string | undefined;

  /**
   * <p>The source's sample ID.</p>
   * @public
   */
  sampleId: string | undefined;

  /**
   * <p>Where the source originated.</p>
   * @public
   */
  generatedFrom?: string | undefined;

  /**
   * <p>The source's genome reference ARN.</p>
   * @public
   */
  referenceArn?: string | undefined;

  /**
   * <p>The source's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The source's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The source's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The source's read set ID.</p>
   * @public
   */
  readSetId?: string | undefined;
}

/**
 * @public
 */
export interface GetReadSetImportJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetImportJobStatus | undefined;

  /**
   * <p>The job's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;

  /**
   * <p>The job's source files.</p>
   * @public
   */
  sources: ImportReadSetSourceItem[] | undefined;
}

/**
 * @public
 */
export interface GetReadSetMetadataRequest {
  /**
   * <p>The read set's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;
}

/**
 * <p>Files in a read set.</p>
 * @public
 */
export interface ReadSetFiles {
  /**
   * <p>The location of the first file in Amazon S3.</p>
   * @public
   */
  source1?: FileInformation | undefined;

  /**
   * <p>The location of the second file in Amazon S3.</p>
   * @public
   */
  source2?: FileInformation | undefined;

  /**
   * <p>The files' index.</p>
   * @public
   */
  index?: FileInformation | undefined;
}

/**
 * <p>Details about a sequence.</p>
 * @public
 */
export interface SequenceInformation {
  /**
   * <p>The sequence's total read count.</p>
   * @public
   */
  totalReadCount?: number | undefined;

  /**
   * <p>The sequence's total base count.</p>
   * @public
   */
  totalBaseCount?: number | undefined;

  /**
   * <p>Where the sequence originated.</p>
   * @public
   */
  generatedFrom?: string | undefined;

  /**
   * <p>The sequence's alignment setting.</p>
   * @public
   */
  alignment?: string | undefined;
}

/**
 * @public
 */
export interface GetReadSetMetadataResponse {
  /**
   * <p>The read set's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The read set's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The read set's subject ID.</p>
   * @public
   */
  subjectId?: string | undefined;

  /**
   * <p>The read set's sample ID.</p>
   * @public
   */
  sampleId?: string | undefined;

  /**
   * <p>The read set's status.</p>
   * @public
   */
  status: ReadSetStatus | undefined;

  /**
   * <p>The read set's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The read set's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The read set's file type.</p>
   * @public
   */
  fileType: FileType | undefined;

  /**
   * <p>When the read set was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>The read set's sequence information.</p>
   * @public
   */
  sequenceInformation?: SequenceInformation | undefined;

  /**
   * <p>The read set's genome reference ARN.</p>
   * @public
   */
  referenceArn?: string | undefined;

  /**
   * <p>The read set's files.</p>
   * @public
   */
  files?: ReadSetFiles | undefined;

  /**
   * <p>The status message for a read set. It provides more detail as to why the read set has a status. </p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p> The creation type of the read set. </p>
   * @public
   */
  creationType?: CreationType | undefined;

  /**
   * <p>The entity tag (ETag) is a hash of the object meant to represent its semantic content.</p>
   * @public
   */
  etag?: ETag | undefined;

  /**
   * <p>The read set's creation job ID.</p>
   * @public
   */
  creationJobId?: string | undefined;
}

/**
 * @public
 */
export interface GetReferenceRequest {
  /**
   * <p>The reference's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The reference's store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>The range to retrieve.</p>
   * @public
   */
  range?: string | undefined;

  /**
   * <p>The part number to retrieve.</p>
   * @public
   */
  partNumber: number | undefined;

  /**
   * <p>The file to retrieve.</p>
   * @public
   */
  file?: ReferenceFile | undefined;
}

/**
 * @public
 */
export interface GetReferenceResponse {
  /**
   * <p>The reference file payload.</p>
   * @public
   */
  payload?: StreamingBlobTypes | undefined;
}

/**
 * @public
 */
export interface GetReferenceImportJobRequest {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;
}

/**
 * <p>An genome reference source.</p>
 * @public
 */
export interface ImportReferenceSourceItem {
  /**
   * <p>The source file's location in Amazon S3.</p>
   * @public
   */
  sourceFile?: string | undefined;

  /**
   * <p>The source's status.</p>
   * @public
   */
  status: ReferenceImportJobItemStatus | undefined;

  /**
   * <p>The source's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The source's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The source's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The source's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The source's reference ID.</p>
   * @public
   */
  referenceId?: string | undefined;
}

/**
 * @public
 */
export interface GetReferenceImportJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReferenceImportJobStatus | undefined;

  /**
   * <p>The job's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;

  /**
   * <p>The job's source files.</p>
   * @public
   */
  sources: ImportReferenceSourceItem[] | undefined;
}

/**
 * @public
 */
export interface GetReferenceMetadataRequest {
  /**
   * <p>The reference's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The reference's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;
}

/**
 * <p>A set of genome reference files.</p>
 * @public
 */
export interface ReferenceFiles {
  /**
   * <p>The source file's location in Amazon S3.</p>
   * @public
   */
  source?: FileInformation | undefined;

  /**
   * <p>The files' index.</p>
   * @public
   */
  index?: FileInformation | undefined;
}

/**
 * @public
 */
export interface GetReferenceMetadataResponse {
  /**
   * <p>The reference's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The reference's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The reference's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>The reference's MD5 checksum.</p>
   * @public
   */
  md5: string | undefined;

  /**
   * <p>The reference's status.</p>
   * @public
   */
  status?: ReferenceStatus | undefined;

  /**
   * <p>The reference's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The reference's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>When the reference was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the reference was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>The reference's files.</p>
   * @public
   */
  files?: ReferenceFiles | undefined;

  /**
   * <p>The reference's creation type.</p>
   * @public
   */
  creationType?: ReferenceCreationType | undefined;

  /**
   * <p>The reference's creation job ID.</p>
   * @public
   */
  creationJobId?: string | undefined;
}

/**
 * @public
 */
export interface GetReferenceStoreRequest {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetReferenceStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface GetRunRequest {
  /**
   * <p>The run's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The run's export format.</p>
   * @public
   */
  export?: RunExport[] | undefined;
}

/**
 * <p>The log stream Amazon Resource Names (ARNs) for the run.</p>
 * @public
 */
export interface RunLogLocation {
  /**
   * <p>The log stream ARN for the engine log.</p>
   * @public
   */
  engineLogStream?: string | undefined;

  /**
   * <p>The log stream ARN for the run log.</p>
   * @public
   */
  runLogStream?: string | undefined;

  /**
   * <p>The log stream ARN for the run manifest. This value is usually available within seconds after <code>GetRun</code> returns <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>, and almost always within 2 minutes. If you need the value, call <code>GetRun</code> again with backoff and a time limit, such as 5 minutes. A run might end without a value, for example, when its log level is <code>OFF</code>. Runs that ended before this field was available have no value.</p>
   * @public
   */
  manifestLogStream?: string | undefined;
}

/**
 * @public
 */
export interface GetRunResponse {
  /**
   * <p>The run's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The run's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The run cache associated with the run.</p>
   * @public
   */
  cacheId?: string | undefined;

  /**
   * <p>The run cache behavior for the run.</p>
   * @public
   */
  cacheBehavior?: CacheBehavior | undefined;

  /**
   * <p>The actual Nextflow engine version that Amazon Web Services HealthOmics used for the run. The other workflow definition languages don't provide a value for this field.</p>
   * @public
   */
  engineVersion?: string | undefined;

  /**
   * <p>The run's status.</p>
   * @public
   */
  status?: RunStatus | undefined;

  /**
   * <p>The run's workflow ID.</p>
   * @public
   */
  workflowId?: string | undefined;

  /**
   * <p>The run's workflow type.</p>
   * @public
   */
  workflowType?: WorkflowType | undefined;

  /**
   * <p>The run's ID.</p>
   * @public
   */
  runId?: string | undefined;

  /**
   * <p>The run's service role ARN.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The run's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The run's group ID.</p>
   * @public
   */
  runGroupId?: string | undefined;

  /**
   * <p>The run's batch ID.</p>
   * @public
   */
  batchId?: string | undefined;

  /**
   * <p>The run's priority.</p>
   * @public
   */
  priority?: number | undefined;

  /**
   * <p>The run's definition.</p>
   * @public
   */
  definition?: string | undefined;

  /**
   * <p>The run's digest.</p>
   * @public
   */
  digest?: string | undefined;

  /**
   * <p>The run's parameters.</p>
   * @public
   */
  parameters?: __DocumentType | undefined;

  /**
   * <p>The run's storage capacity in gibibytes. For dynamic storage, after the run has completed, this value is the maximum amount of storage used during the run.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>The run's output URI.</p>
   * @public
   */
  outputUri?: string | undefined;

  /**
   * <p>The run's log level.</p>
   * @public
   */
  logLevel?: RunLogLevel | undefined;

  /**
   * <p>The run's resource digests.</p>
   * @public
   */
  resourceDigests?: Record<string, string> | undefined;

  /**
   * <p>Who started the run.</p>
   * @public
   */
  startedBy?: string | undefined;

  /**
   * <p>When the run was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>When the run started.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The run's stop time.</p>
   * @public
   */
  stopTime?: Date | undefined;

  /**
   * <p>The run's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The run's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The computational accelerator used to run the workflow.</p>
   * @public
   */
  accelerators?: Accelerators | undefined;

  /**
   * <p>The run's retention mode.</p>
   * @public
   */
  retentionMode?: RunRetentionMode | undefined;

  /**
   * <p>The reason a run has failed.</p>
   * @public
   */
  failureReason?: string | undefined;

  /**
   * <p>The location of the run log.</p>
   * @public
   */
  logLocation?: RunLogLocation | undefined;

  /**
   * <p>The universally unique identifier for a run.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>The destination for workflow outputs.</p>
   * @public
   */
  runOutputUri?: string | undefined;

  /**
   * <p>The run's storage type.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The ID of the workflow owner.</p>
   * @public
   */
  workflowOwnerId?: string | undefined;

  /**
   * <p>The workflow version name.</p>
   * @public
   */
  workflowVersionName?: string | undefined;

  /**
   * <p>The universally unique identifier (UUID) value for the workflow.</p>
   * @public
   */
  workflowUuid?: string | undefined;

  /**
   * <p>Configuration for run networking behavior. If absent, this will default to RESTRICTED.</p>
   * @public
   */
  networkingMode?: NetworkingMode | undefined;

  /**
   * <p>Optional configuration for enabling scratch ephemeral storage mounted at /tmp. If absent, this will default to SHARED. This configuration is applicable only for CPU tasks. For tasks using GPUs, scratch storage is always LOCAL.</p>
   * @public
   */
  scratchStorageMode?: ScratchStorageMode | undefined;

  /**
   * <p>Configuration details for the workflow run.</p>
   * @public
   */
  configuration?: ConfigurationDetails | undefined;

  /**
   * <p>VPC configuration for the workflow run.</p>
   * @public
   */
  vpcConfig?: VpcConfigResponse | undefined;

  /**
   * <p>The engine-specific settings for the workflow run.</p>
   * @public
   */
  engineSettings?: __DocumentType | undefined;

  /**
   * <p>Inline policy json for scoping down permissions via a session policy on the IAM role.</p>
   * @public
   */
  sessionPolicy?: string | undefined;

  /**
   * <p>The service returns the value that the <code>StartRun</code> request specified for <code>outputUriPrefixMode</code>. The service returns <code>SERVICE_DEFINED</code> if the request did not specify a value.</p>
   * @public
   */
  outputUriPrefixMode?: RunOutputUriPrefixMode | undefined;

  /**
   * <p>Specifies whether this workflow run can read inputs from Amazon S3 buckets that use Requester Pays, as set in the <code>StartRun</code> or <code>StartRunBatch</code> request.</p>
   * @public
   */
  requesterPaysEnabled?: boolean | undefined;

  /**
   * <p>For a run that you started with <code>parametersUri</code>, the service returns the location of the run parameters in this field instead of <code>parameters</code>. The value is one of the following values:</p> <ul> <li> <p>A presigned HTTPS URL for the copy of the parameters file that Amazon Web Services HealthOmics stores for the run</p> </li> <li> <p>The S3 URI that you submitted, if Amazon Web Services HealthOmics has not stored a copy of the file yet or the run failed validation</p> </li> </ul> <p>A presigned URL expires after a limited time. Call <code>GetRun</code> again to get a new URL. Treat the URL as a credential and do not share it. If the run failed because the parameters were not valid, check <code>failureReason</code> and <code>statusMessage</code>.</p>
   * @public
   */
  parametersUri?: string | undefined;
}

/**
 * @public
 */
export interface GetRunCacheRequest {
  /**
   * <p>The identifier of the run cache to retrieve.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetRunCacheResponse {
  /**
   * <p>Unique resource identifier for the run cache.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The default cache behavior for runs using this cache.</p>
   * @public
   */
  cacheBehavior?: CacheBehavior | undefined;

  /**
   * <p>The identifier of the bucket owner.</p>
   * @public
   */
  cacheBucketOwnerId?: string | undefined;

  /**
   * <p>The S3 URI where the cache data is stored.</p>
   * @public
   */
  cacheS3Uri?: string | undefined;

  /**
   * <p>Creation time of the run cache (an ISO 8601 formatted string).</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>The run cache description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The run cache ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The run cache name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The run cache status.</p>
   * @public
   */
  status?: RunCacheStatus | undefined;

  /**
   * <p>The tags associated with the run cache.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetRunGroupRequest {
  /**
   * <p>The group's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetRunGroupResponse {
  /**
   * <p>The group's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The group's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The group's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The group's maximum number of CPUs to use.</p>
   * @public
   */
  maxCpus?: number | undefined;

  /**
   * <p>The maximum number of concurrent runs for the group.</p>
   * @public
   */
  maxRuns?: number | undefined;

  /**
   * <p>The group's maximum run time in minutes.</p>
   * @public
   */
  maxDuration?: number | undefined;

  /**
   * <p>When the group was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>The group's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The maximum GPUs that can be used by a run group.</p>
   * @public
   */
  maxGpus?: number | undefined;
}

/**
 * @public
 */
export interface GetRunTaskRequest {
  /**
   * <p>The workflow run ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The task's ID.</p>
   * @public
   */
  taskId: string | undefined;
}

/**
 * <p>Information about the container image used for a task.</p>
 * @public
 */
export interface ImageDetails {
  /**
   * <p>The URI of the container image.</p>
   * @public
   */
  image?: string | undefined;

  /**
   * <p>The container image digest. If the image URI was transformed, this will be the digest of the container image referenced by the transformed URI.</p>
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * <p>URI of the source registry. If the URI is from a third-party registry, Amazon Web Services HealthOmics transforms the URI to the corresponding ECR path, using the pull-through cache mapping rules.</p>
   * @public
   */
  sourceImage?: string | undefined;
}

/**
 * @public
 */
export interface GetRunTaskResponse {
  /**
   * <p>The task's ID.</p>
   * @public
   */
  taskId?: string | undefined;

  /**
   * <p>The task's status.</p>
   * @public
   */
  status?: TaskStatus | undefined;

  /**
   * <p>The task's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The task's CPU usage.</p>
   * @public
   */
  cpus?: number | undefined;

  /**
   * <p>Set to true if Amazon Web Services HealthOmics found a matching entry in the run cache for this task.</p>
   * @public
   */
  cacheHit?: boolean | undefined;

  /**
   * <p>The S3 URI of the cache location.</p>
   * @public
   */
  cacheS3Uri?: string | undefined;

  /**
   * <p>The task's memory use in gigabytes.</p>
   * @public
   */
  memory?: number | undefined;

  /**
   * <p>When the task was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>The task's start time.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The task's stop time.</p>
   * @public
   */
  stopTime?: Date | undefined;

  /**
   * <p>The task's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The task's log stream.</p>
   * @public
   */
  logStream?: string | undefined;

  /**
   * <p>The number of Graphics Processing Units (GPU) specified in the task.</p>
   * @public
   */
  gpus?: number | undefined;

  /**
   * <p>The instance type for a task.</p>
   * @public
   */
  instanceType?: string | undefined;

  /**
   * <p>The reason a task has failed.</p>
   * @public
   */
  failureReason?: string | undefined;

  /**
   * <p>Details about the container image that this task uses.</p>
   * @public
   */
  imageDetails?: ImageDetails | undefined;

  /**
   * <p>The universally unique identifier (UUID) for the workflow task.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>Configuration for task networking behavior.</p>
   * @public
   */
  networkingMode?: NetworkingMode | undefined;

  /**
   * <p>Configuration details for the task. Present only for tasks of runs that use VPC networking.</p>
   * @public
   */
  configuration?: ConfigurationDetails | undefined;
}

/**
 * @public
 */
export interface GetS3AccessPolicyRequest {
  /**
   * <p>The S3 access point ARN that has the access policy.</p>
   * @public
   */
  s3AccessPointArn: string | undefined;
}

/**
 * @public
 */
export interface GetS3AccessPolicyResponse {
  /**
   * <p>The S3 access point ARN that has the access policy.</p>
   * @public
   */
  s3AccessPointArn?: string | undefined;

  /**
   * <p>The Amazon Web Services-generated Sequence Store or Reference Store ID.</p>
   * @public
   */
  storeId?: string | undefined;

  /**
   * <p>The type of store associated with the access point.</p>
   * @public
   */
  storeType?: StoreType | undefined;

  /**
   * <p>The time when the policy was last updated.</p>
   * @public
   */
  updateTime?: Date | undefined;

  /**
   * <p>The current resource policy that controls S3 access on the store.</p>
   * @public
   */
  s3AccessPolicy: __AutomaticJsonStringConversion | string | undefined;
}

/**
 * @public
 */
export interface GetSequenceStoreRequest {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetSequenceStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>An S3 location that is used to store files that have failed a direct upload.</p>
   * @public
   */
  fallbackLocation?: string | undefined;

  /**
   * <p>The S3 metadata of a sequence store, including the ARN and S3 URI of the S3 bucket.</p>
   * @public
   */
  s3Access?: SequenceStoreS3Access | undefined;

  /**
   * <p>The algorithm family of the ETag.</p>
   * @public
   */
  eTagAlgorithmFamily?: ETagAlgorithmFamily | undefined;

  /**
   * <p>The status of the sequence store.</p>
   * @public
   */
  status?: SequenceStoreStatus | undefined;

  /**
   * <p>The status message of the sequence store.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The tags keys to propagate to the S3 objects associated with read sets in the sequence store.</p>
   * @public
   */
  propagatedSetLevelTags?: string[] | undefined;

  /**
   * <p>The last-updated time of the sequence store.</p>
   * @public
   */
  updateTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetShareRequest {
  /**
   * <p>The ID of the share.</p>
   * @public
   */
  shareId: string | undefined;
}

/**
 * <p>The details of a resource share.</p>
 * @public
 */
export interface ShareDetails {
  /**
   * <p>The ID of the resource share.</p>
   * @public
   */
  shareId?: string | undefined;

  /**
   * <p>The Arn of the shared resource. </p>
   * @public
   */
  resourceArn?: string | undefined;

  /**
   * <p>The ID of the shared resource. </p>
   * @public
   */
  resourceId?: string | undefined;

  /**
   * <p>The principal subscriber is the account that is sharing the resource.</p>
   * @public
   */
  principalSubscriber?: string | undefined;

  /**
   * <p>The account ID for the data owner. The owner creates the resource share.</p>
   * @public
   */
  ownerId?: string | undefined;

  /**
   * <p>The status of the share.</p>
   * @public
   */
  status?: ShareStatus | undefined;

  /**
   * <p>The status message for a resource share. It provides additional details about the share status.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The name of the resource share.</p>
   * @public
   */
  shareName?: string | undefined;

  /**
   * <p>The timestamp of when the resource share was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>The timestamp of the resource share update.</p>
   * @public
   */
  updateTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetShareResponse {
  /**
   * <p>A resource share details object. The object includes the status, the resourceArn, and ownerId.</p>
   * @public
   */
  share?: ShareDetails | undefined;
}

/**
 * @public
 */
export interface GetVariantImportRequest {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  jobId: string | undefined;
}

/**
 * <p>Details about an imported variant item.</p>
 * @public
 */
export interface VariantImportItemDetail {
  /**
   * <p>The source file's location in Amazon S3.</p>
   * @public
   */
  source: string | undefined;

  /**
   * <p>The item's job status.</p>
   * @public
   */
  jobStatus: JobStatus | undefined;

  /**
   * <p> A message that provides additional context about a job </p>
   * @public
   */
  statusMessage?: string | undefined;
}

/**
 * @public
 */
export interface GetVariantImportResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's destination variant store.</p>
   * @public
   */
  destinationName: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: JobStatus | undefined;

  /**
   * <p>The job's status message.</p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;

  /**
   * <p>The job's items.</p>
   * @public
   */
  items: VariantImportItemDetail[] | undefined;

  /**
   * <p>The job's left normalization setting.</p>
   * @public
   */
  runLeftNormalization: boolean | undefined;

  /**
   * <p>The annotation schema generated by the parsed annotation data.</p>
   * @public
   */
  annotationFields?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetVariantStoreRequest {
  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetVariantStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference.</p>
   * @public
   */
  reference: ReferenceItem | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  storeArn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the store was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>The store's tags.</p>
   * @public
   */
  tags: Record<string, string> | undefined;

  /**
   * <p>The store's status message.</p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p>The store's size in bytes.</p>
   * @public
   */
  storeSizeBytes: number | undefined;
}

/**
 * @public
 */
export interface GetWorkflowRequest {
  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The workflow's type.</p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>The export format for the workflow.</p>
   * @public
   */
  export?: WorkflowExport[] | undefined;

  /**
   * <p>The ID of the workflow owner.</p>
   * @public
   */
  workflowOwnerId?: string | undefined;
}

/**
 * @public
 */
export interface GetWorkflowResponse {
  /**
   * <p>The workflow's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The workflow's status.</p>
   * @public
   */
  status?: WorkflowStatus | undefined;

  /**
   * <p>The workflow's type.</p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>The workflow's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The workflow's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The workflow's engine.</p>
   * @public
   */
  engine?: WorkflowEngine | undefined;

  /**
   * <p>The workflow's definition.</p>
   * @public
   */
  definition?: string | undefined;

  /**
   * <p>The path of the main definition file for the workflow.</p>
   * @public
   */
  main?: string | undefined;

  /**
   * <p>The workflow's digest.</p>
   * @public
   */
  digest?: string | undefined;

  /**
   * <p>The workflow's parameter template.</p>
   * @public
   */
  parameterTemplate?: Record<string, WorkflowParameter> | undefined;

  /**
   * <p>The default static storage capacity (in gibibytes) for runs that use this workflow or workflow version.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>When the workflow was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>The workflow's status message.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The workflow's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Gets metadata for the workflow.</p>
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * <p>The computational accelerator specified to run the workflow. </p>
   * @public
   */
  accelerators?: Accelerators | undefined;

  /**
   * <p>The default storage type for runs using this workflow.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The universally unique identifier (UUID) value for this workflow.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>The registry map that this workflow is using.</p>
   * @public
   */
  containerRegistryMap?: ContainerRegistryMap | undefined;

  /**
   * <p>The README content for the workflow, providing documentation and usage information.</p>
   * @public
   */
  readme?: string | undefined;

  /**
   * <p>Details about the source code repository that hosts the workflow definition files.</p>
   * @public
   */
  definitionRepositoryDetails?: DefinitionRepositoryDetails | undefined;

  /**
   * <p>The path to the workflow README markdown file within the repository. This file provides documentation and usage information for the workflow. If not specified, the <code>README.md</code> file from the root directory of the repository will be used.</p>
   * @public
   */
  readmePath?: string | undefined;

  /**
   * <p>The list of Nextflow profiles that are available for this workflow. Profiles allow you to select predefined configuration settings at runtime.</p>
   * @public
   */
  profiles?: string[] | undefined;

  /**
   * <p>A mapping of profile names to their parameter templates. Each profile defines its own set of parameters that you can use when starting a run with that profile.</p>
   * @public
   */
  profileParameterTemplates?: Record<string, Record<string, WorkflowParameter>> | undefined;
}

/**
 * @public
 */
export interface GetWorkflowVersionRequest {
  /**
   * <p>The workflow's ID. The <code>workflowId</code> is not the UUID.</p>
   * @public
   */
  workflowId: string | undefined;

  /**
   * <p>The workflow version name.</p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p>The workflow's type. </p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>The export format for the workflow.</p>
   * @public
   */
  export?: WorkflowExport[] | undefined;

  /**
   * <p>The 12-digit account ID of the workflow owner. The workflow owner ID can be retrieved using the <code>GetShare</code> API operation. If you are the workflow owner, you do not need to include this ID.</p>
   * @public
   */
  workflowOwnerId?: string | undefined;
}

/**
 * @public
 */
export interface GetWorkflowVersionResponse {
  /**
   * <p>ARN of the workflow version.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  workflowId?: string | undefined;

  /**
   * <p>The workflow version name.</p>
   * @public
   */
  versionName?: string | undefined;

  /**
   * <p>The accelerator for this workflow version.</p>
   * @public
   */
  accelerators?: Accelerators | undefined;

  /**
   * <p>When the workflow version was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>Description of the workflow version.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Definition of the workflow version.</p>
   * @public
   */
  definition?: string | undefined;

  /**
   * <p>The workflow version's digest.</p>
   * @public
   */
  digest?: string | undefined;

  /**
   * <p>The workflow engine for this workflow version.</p>
   * @public
   */
  engine?: WorkflowEngine | undefined;

  /**
   * <p>The path of the main definition file for the workflow.</p>
   * @public
   */
  main?: string | undefined;

  /**
   * <p>The metadata for the workflow version.</p>
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * <p>The parameter template for the workflow version.</p>
   * @public
   */
  parameterTemplate?: Record<string, WorkflowParameter> | undefined;

  /**
   * <p>The workflow version status</p>
   * @public
   */
  status?: WorkflowStatus | undefined;

  /**
   * <p>The workflow version status message</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The default storage type for the run.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The default run storage capacity for static storage.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>The workflow version type</p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>The workflow version tags</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The universally unique identifier (UUID) value for this workflow version</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>Amazon Web Services Id of the owner of the bucket.</p>
   * @public
   */
  workflowBucketOwnerId?: string | undefined;

  /**
   * <p>The registry map that this workflow version uses.</p>
   * @public
   */
  containerRegistryMap?: ContainerRegistryMap | undefined;

  /**
   * <p>The README content for the workflow version, providing documentation and usage information specific to this version.</p>
   * @public
   */
  readme?: string | undefined;

  /**
   * <p>Details about the source code repository that hosts the workflow version definition files.</p>
   * @public
   */
  definitionRepositoryDetails?: DefinitionRepositoryDetails | undefined;

  /**
   * <p>The path to the workflow version README markdown file within the repository. This file provides documentation and usage information for the workflow. If not specified, the <code>README.md</code> file from the root directory of the repository will be used.</p>
   * @public
   */
  readmePath?: string | undefined;

  /**
   * <p>The list of Nextflow profiles that are available for this workflow version. Profiles allow you to select predefined configuration settings at runtime.</p>
   * @public
   */
  profiles?: string[] | undefined;

  /**
   * <p>A mapping of profile names to their parameter templates. Each profile defines its own set of parameters that you can use when starting a run with that profile.</p>
   * @public
   */
  profileParameterTemplates?: Record<string, Record<string, WorkflowParameter>> | undefined;
}

/**
 * <p>A filter for import read set jobs.</p>
 * @public
 */
export interface ImportReadSetFilter {
  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: ReadSetImportJobStatus | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * <p>An import read set job.</p>
 * @public
 */
export interface ImportReadSetJobItem {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetImportJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;
}

/**
 * <p>A filter for import references.</p>
 * @public
 */
export interface ImportReferenceFilter {
  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: ReferenceImportJobStatus | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * <p>An import reference job.</p>
 * @public
 */
export interface ImportReferenceJobItem {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReferenceImportJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListBatchRequest {
  /**
   * <p>The maximum number of batches to return. If not specified, defaults to 100.</p>
   * @public
   */
  maxItems?: number | undefined;

  /**
   * <p>A pagination token returned from a prior <code>ListBatch</code> call.</p>
   * @public
   */
  startingToken?: string | undefined;

  /**
   * <p>Filter batches by status.</p>
   * @public
   */
  status?: BatchStatus | undefined;

  /**
   * <p>Filter batches by name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Filter batches by run group ID.</p>
   * @public
   */
  runGroupId?: string | undefined;
}

/**
 * @public
 */
export interface ListBatchResponse {
  /**
   * <p>A list of batch summary objects. See <code>BatchListItem</code>.</p>
   * @public
   */
  items?: BatchListItem[] | undefined;

  /**
   * <p>A pagination token to retrieve the next page of results. Absent when no further results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListMultipartReadSetUploadsRequest {
  /**
   * <p>The Sequence Store ID used for the multipart uploads.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The maximum number of multipart uploads returned in a page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Next token returned in the response of a previous ListMultipartReadSetUploads call. Used to get the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p> Part of the response to ListMultipartReadSetUploads, excluding completed and aborted multipart uploads. </p>
 * @public
 */
export interface MultipartReadSetUploadListItem {
  /**
   * <p> The sequence store ID used for the multipart upload. </p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p> The ID for the initiated multipart upload. </p>
   * @public
   */
  uploadId: string | undefined;

  /**
   * <p> The type of file the read set originated from. </p>
   * @public
   */
  sourceFileType: FileType | undefined;

  /**
   * <p> The read set source's subject ID. </p>
   * @public
   */
  subjectId: string | undefined;

  /**
   * <p> The read set source's sample ID. </p>
   * @public
   */
  sampleId: string | undefined;

  /**
   * <p> The source of an uploaded part. </p>
   * @public
   */
  generatedFrom: string | undefined;

  /**
   * <p> The source's reference ARN. </p>
   * @public
   */
  referenceArn: string | undefined;

  /**
   * <p> The name of a read set. </p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p> The description of a read set. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p> Any tags you wish to add to a read set. </p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p> The time stamp for when a direct upload was created. </p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface ListMultipartReadSetUploadsResponse {
  /**
   * <p>Next token returned in the response of a previous ListMultipartReadSetUploads call. Used to get the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of multipart uploads.</p>
   * @public
   */
  uploads?: MultipartReadSetUploadListItem[] | undefined;
}

/**
 * @public
 */
export interface ListReadSetActivationJobsRequest {
  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The maximum number of read set activation jobs to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ActivateReadSetFilter | undefined;
}

/**
 * @public
 */
export interface ListReadSetActivationJobsResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of jobs.</p>
   * @public
   */
  activationJobs?: ActivateReadSetJobItem[] | undefined;
}

/**
 * @public
 */
export interface ListReadSetExportJobsRequest {
  /**
   * <p>The jobs' sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The maximum number of jobs to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ExportReadSetFilter | undefined;
}

/**
 * @public
 */
export interface ListReadSetExportJobsResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of jobs.</p>
   * @public
   */
  exportJobs?: ExportReadSetJobDetail[] | undefined;
}

/**
 * @public
 */
export interface ListReadSetImportJobsRequest {
  /**
   * <p>The maximum number of jobs to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The jobs' sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ImportReadSetFilter | undefined;
}

/**
 * @public
 */
export interface ListReadSetImportJobsResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of jobs.</p>
   * @public
   */
  importJobs?: ImportReadSetJobItem[] | undefined;
}

/**
 * <p>A filter for read sets.</p>
 * @public
 */
export interface ReadSetFilter {
  /**
   * <p>A name to filter on.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: ReadSetStatus | undefined;

  /**
   * <p>A genome reference ARN to filter on.</p>
   * @public
   */
  referenceArn?: string | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;

  /**
   * <p> The read set source's sample ID. </p>
   * @public
   */
  sampleId?: string | undefined;

  /**
   * <p> The read set source's subject ID. </p>
   * @public
   */
  subjectId?: string | undefined;

  /**
   * <p> Where the source originated. </p>
   * @public
   */
  generatedFrom?: string | undefined;

  /**
   * <p> The creation type of the read set. </p>
   * @public
   */
  creationType?: CreationType | undefined;
}

/**
 * @public
 */
export interface ListReadSetsRequest {
  /**
   * <p>The jobs' sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The maximum number of read sets to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ReadSetFilter | undefined;
}

/**
 * <p>A read set.</p>
 * @public
 */
export interface ReadSetListItem {
  /**
   * <p>The read set's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The read set's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The read set's subject ID.</p>
   * @public
   */
  subjectId?: string | undefined;

  /**
   * <p>The read set's sample ID.</p>
   * @public
   */
  sampleId?: string | undefined;

  /**
   * <p>The read set's status.</p>
   * @public
   */
  status: ReadSetStatus | undefined;

  /**
   * <p>The read set's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The read set's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The read set's genome reference ARN.</p>
   * @public
   */
  referenceArn?: string | undefined;

  /**
   * <p>The read set's file type.</p>
   * @public
   */
  fileType: FileType | undefined;

  /**
   * <p>Details about a sequence.</p>
   * @public
   */
  sequenceInformation?: SequenceInformation | undefined;

  /**
   * <p>When the read set was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p> The status for a read set. It provides more detail as to why the read set has a status. </p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p> The creation type of the read set. </p>
   * @public
   */
  creationType?: CreationType | undefined;

  /**
   * <p>The entity tag (ETag) is a hash of the object representing its semantic content.</p>
   * @public
   */
  etag?: ETag | undefined;
}

/**
 * @public
 */
export interface ListReadSetsResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of read sets.</p>
   * @public
   */
  readSets: ReadSetListItem[] | undefined;
}

/**
 * <p> Filter settings that select for read set upload parts of interest. </p>
 * @public
 */
export interface ReadSetUploadPartListFilter {
  /**
   * <p> Filters for read set uploads after a specified time. </p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p> Filters for read set part uploads before a specified time. </p>
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * @public
 */
export interface ListReadSetUploadPartsRequest {
  /**
   * <p>The Sequence Store ID used for the multipart uploads.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The ID for the initiated multipart upload.</p>
   * @public
   */
  uploadId: string | undefined;

  /**
   * <p>The source file for the upload part.</p>
   * @public
   */
  partSource: ReadSetPartSource | undefined;

  /**
   * <p>The maximum number of read set upload parts returned in a page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Next token returned in the response of a previous ListReadSetUploadPartsRequest call. Used to get the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Attributes used to filter for a specific subset of read set part uploads.</p>
   * @public
   */
  filter?: ReadSetUploadPartListFilter | undefined;
}

/**
 * <p> The metadata of a single part of a file that was added to a multipart upload. A list of these parts is returned in the response to the ListReadSetUploadParts API. </p>
 * @public
 */
export interface ReadSetUploadPartListItem {
  /**
   * <p> The number identifying the part in an upload. </p>
   * @public
   */
  partNumber: number | undefined;

  /**
   * <p> The size of the the part in an upload. </p>
   * @public
   */
  partSize: number | undefined;

  /**
   * <p> The origin of the part being direct uploaded. </p>
   * @public
   */
  partSource: ReadSetPartSource | undefined;

  /**
   * <p> A unique identifier used to confirm that parts are being added to the correct upload. </p>
   * @public
   */
  checksum: string | undefined;

  /**
   * <p> The time stamp for when a direct upload was created. </p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p> The time stamp for the most recent update to an uploaded part. </p>
   * @public
   */
  lastUpdatedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListReadSetUploadPartsResponse {
  /**
   * <p>Next token returned in the response of a previous ListReadSetUploadParts call. Used to get the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of upload parts.</p>
   * @public
   */
  parts?: ReadSetUploadPartListItem[] | undefined;
}

/**
 * @public
 */
export interface ListReferenceImportJobsRequest {
  /**
   * <p>The maximum number of jobs to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The job's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ImportReferenceFilter | undefined;
}

/**
 * @public
 */
export interface ListReferenceImportJobsResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A lis of jobs.</p>
   * @public
   */
  importJobs?: ImportReferenceJobItem[] | undefined;
}

/**
 * <p>A filter for references.</p>
 * @public
 */
export interface ReferenceFilter {
  /**
   * <p>A name to filter on.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>An MD5 checksum to filter on.</p>
   * @public
   */
  md5?: string | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * @public
 */
export interface ListReferencesRequest {
  /**
   * <p>The references' reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>The maximum number of references to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ReferenceFilter | undefined;
}

/**
 * <p>A genome reference.</p>
 * @public
 */
export interface ReferenceListItem {
  /**
   * <p>The reference's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The reference's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The reference's store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>The reference's MD5 checksum.</p>
   * @public
   */
  md5: string | undefined;

  /**
   * <p>The reference's status.</p>
   * @public
   */
  status?: ReferenceStatus | undefined;

  /**
   * <p>The reference's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The reference's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>When the reference was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the reference was updated.</p>
   * @public
   */
  updateTime: Date | undefined;
}

/**
 * @public
 */
export interface ListReferencesResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of references.</p>
   * @public
   */
  references: ReferenceListItem[] | undefined;
}

/**
 * <p>A filter for reference stores.</p>
 * @public
 */
export interface ReferenceStoreFilter {
  /**
   * <p>The name to filter on.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * @public
 */
export interface ListReferenceStoresRequest {
  /**
   * <p>The maximum number of stores to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ReferenceStoreFilter | undefined;
}

/**
 * <p>Details about a reference store.</p>
 * @public
 */
export interface ReferenceStoreDetail {
  /**
   * <p>The store's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface ListReferenceStoresResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of reference stores.</p>
   * @public
   */
  referenceStores: ReferenceStoreDetail[] | undefined;
}

/**
 * @public
 */
export interface ListRunCachesRequest {
  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Optional pagination token returned from a prior call to the <code>ListRunCaches</code> API operation.</p>
   * @public
   */
  startingToken?: string | undefined;
}

/**
 * <p>List entry for one run cache.</p>
 * @public
 */
export interface RunCacheListItem {
  /**
   * <p>Unique resource identifier for the run cache.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>Default cache behavior for the run cache.</p>
   * @public
   */
  cacheBehavior?: CacheBehavior | undefined;

  /**
   * <p>The S3 uri for the run cache data.</p>
   * @public
   */
  cacheS3Uri?: string | undefined;

  /**
   * <p>The time that this run cache was created (an ISO 8601 formatted string).</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>The identifier for this run cache.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The name of the run cache.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The run cache status.</p>
   * @public
   */
  status?: RunCacheStatus | undefined;
}

/**
 * @public
 */
export interface ListRunCachesResponse {
  /**
   * <p>Details about each run cache in the response.</p>
   * @public
   */
  items?: RunCacheListItem[] | undefined;

  /**
   * <p>Pagination token to retrieve additional run caches. If the response does not have a <code>nextToken</code>value, you have reached to the end of the list.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRunGroupsRequest {
  /**
   * <p>The run groups' name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  startingToken?: string | undefined;

  /**
   * <p>The maximum number of run groups to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>A run group.</p>
 * @public
 */
export interface RunGroupListItem {
  /**
   * <p>The group's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The group's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The group's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The group's maximum CPU count setting.</p>
   * @public
   */
  maxCpus?: number | undefined;

  /**
   * <p>The group's maximum concurrent run setting.</p>
   * @public
   */
  maxRuns?: number | undefined;

  /**
   * <p>The group's maximum duration setting in minutes.</p>
   * @public
   */
  maxDuration?: number | undefined;

  /**
   * <p>When the group was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p> The maximum GPUs that can be used by a run group. </p>
   * @public
   */
  maxGpus?: number | undefined;
}

/**
 * @public
 */
export interface ListRunGroupsResponse {
  /**
   * <p>A list of groups.</p>
   * @public
   */
  items?: RunGroupListItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRunsRequest {
  /**
   * <p>Filter the list by run name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Filter the list by run group ID.</p>
   * @public
   */
  runGroupId?: string | undefined;

  /**
   * <p>Filter by batch ID.</p>
   * @public
   */
  batchId?: string | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  startingToken?: string | undefined;

  /**
   * <p>The maximum number of runs to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The status of a run.</p>
   * @public
   */
  status?: RunStatus | undefined;
}

/**
 * <p>A workflow run.</p>
 * @public
 */
export interface RunListItem {
  /**
   * <p>The run's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The run's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The run's status.</p>
   * @public
   */
  status?: RunStatus | undefined;

  /**
   * <p>The run's workflow ID.</p>
   * @public
   */
  workflowId?: string | undefined;

  /**
   * <p>The run's batch ID.</p>
   * @public
   */
  batchId?: string | undefined;

  /**
   * <p>The run's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The run's priority.</p>
   * @public
   */
  priority?: number | undefined;

  /**
   * <p>The run's storage capacity in gibibytes. For dynamic storage, after the run has completed, this value is the maximum amount of storage used during the run.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>When the run was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>When the run started.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>When the run stopped.</p>
   * @public
   */
  stopTime?: Date | undefined;

  /**
   * <p>The run's storage type.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The name of the workflow version.</p>
   * @public
   */
  workflowVersionName?: string | undefined;

  /**
   * <p>The name of the workflow.</p>
   * @public
   */
  workflowName?: string | undefined;
}

/**
 * @public
 */
export interface ListRunsResponse {
  /**
   * <p>A list of runs.</p>
   * @public
   */
  items?: RunListItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRunsInBatchRequest {
  /**
   * <p>The identifier portion of the run batch ARN.</p>
   * @public
   */
  batchId: string | undefined;

  /**
   * <p>The maximum number of runs to return.</p>
   * @public
   */
  maxItems?: number | undefined;

  /**
   * <p>A pagination token returned from a prior <code>ListRunsInBatch</code> call.</p>
   * @public
   */
  startingToken?: string | undefined;

  /**
   * <p>Filter runs by submission status.</p>
   * @public
   */
  submissionStatus?: SubmissionStatus | undefined;

  /**
   * <p>Filter runs by the customer-provided run setting ID.</p>
   * @public
   */
  runSettingId?: string | undefined;

  /**
   * <p>Filter runs by the HealthOmics-generated run ID.</p>
   * @public
   */
  runId?: string | undefined;
}

/**
 * <p>A single run entry returned by <code>ListRunsInBatch</code>.</p>
 * @public
 */
export interface RunBatchListItem {
  /**
   * <p>The customer-provided identifier for the run configuration. Use this to correlate results back to the input configuration provided in <code>inlineSettings</code> or <code>s3UriSettings</code>.</p>
   * @public
   */
  runSettingId?: string | undefined;

  /**
   * <p>The HealthOmics-generated identifier for the workflow run. Empty if submission failed.</p>
   * @public
   */
  runId?: string | undefined;

  /**
   * <p>The universally unique identifier (UUID) for the run.</p>
   * @public
   */
  runInternalUuid?: string | undefined;

  /**
   * <p>The unique ARN of the workflow run.</p>
   * @public
   */
  runArn?: string | undefined;

  /**
   * <p>The submission outcome for this run.</p>
   * @public
   */
  submissionStatus?: SubmissionStatus | undefined;

  /**
   * <p>The error category for a failed submission. See the run-level failure table in the HealthOmics User Guide for details on each value.</p>
   * @public
   */
  submissionFailureReason?: string | undefined;

  /**
   * <p>A detailed message describing the submission failure.</p>
   * @public
   */
  submissionFailureMessage?: string | undefined;
}

/**
 * @public
 */
export interface ListRunsInBatchResponse {
  /**
   * <p>A list of run entries in the batch. See <code>RunBatchListItem</code>.</p>
   * @public
   */
  runs?: RunBatchListItem[] | undefined;

  /**
   * <p>A pagination token to retrieve the next page of results. Absent when the last run has been returned.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRunTasksRequest {
  /**
   * <p>The run's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Filter the list by status.</p>
   * @public
   */
  status?: TaskStatus | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  startingToken?: string | undefined;

  /**
   * <p>The maximum number of run tasks to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>A workflow run task.</p>
 * @public
 */
export interface TaskListItem {
  /**
   * <p>The task's ID.</p>
   * @public
   */
  taskId?: string | undefined;

  /**
   * <p>The task's status.</p>
   * @public
   */
  status?: TaskStatus | undefined;

  /**
   * <p>The task's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The task's CPU count.</p>
   * @public
   */
  cpus?: number | undefined;

  /**
   * <p>Set to true if Amazon Web Services HealthOmics found a matching entry in the run cache for this task.</p>
   * @public
   */
  cacheHit?: boolean | undefined;

  /**
   * <p>The S3 URI of the cache location.</p>
   * @public
   */
  cacheS3Uri?: string | undefined;

  /**
   * <p>The task's memory use in gigabyes.</p>
   * @public
   */
  memory?: number | undefined;

  /**
   * <p>When the task was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>When the task started.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>When the task stopped.</p>
   * @public
   */
  stopTime?: Date | undefined;

  /**
   * <p> The number of Graphics Processing Units (GPU) specified for the task. </p>
   * @public
   */
  gpus?: number | undefined;

  /**
   * <p> The instance type for a task.</p>
   * @public
   */
  instanceType?: string | undefined;

  /**
   * <p>The universally unique identifier (UUID) for the workflow task.</p>
   * @public
   */
  uuid?: string | undefined;
}

/**
 * @public
 */
export interface ListRunTasksResponse {
  /**
   * <p>A list of tasks.</p>
   * @public
   */
  items?: TaskListItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A filter for a sequence store.</p>
 * @public
 */
export interface SequenceStoreFilter {
  /**
   * <p>A name to filter on.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The filter's start date.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The filter's end date.</p>
   * @public
   */
  createdBefore?: Date | undefined;

  /**
   * <p>Filter results based on status.</p>
   * @public
   */
  status?: SequenceStoreStatus | undefined;

  /**
   * <p>Filter results based on stores updated after the specified time.</p>
   * @public
   */
  updatedAfter?: Date | undefined;

  /**
   * <p>Filter results based on stores updated before the specified time.</p>
   * @public
   */
  updatedBefore?: Date | undefined;
}

/**
 * @public
 */
export interface ListSequenceStoresRequest {
  /**
   * <p>The maximum number of stores to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: SequenceStoreFilter | undefined;
}

/**
 * <p>Details about a sequence store.</p>
 * @public
 */
export interface SequenceStoreDetail {
  /**
   * <p>The store's ARN.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p> An S3 location that is used to store files that have failed a direct upload. </p>
   * @public
   */
  fallbackLocation?: string | undefined;

  /**
   * <p>The algorithm family of the ETag.</p>
   * @public
   */
  eTagAlgorithmFamily?: ETagAlgorithmFamily | undefined;

  /**
   * <p>Status of the sequence store.</p>
   * @public
   */
  status?: SequenceStoreStatus | undefined;

  /**
   * <p>The status message of the sequence store.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The last-updated time of the Sequence Store.</p>
   * @public
   */
  updateTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListSequenceStoresResponse {
  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of sequence stores.</p>
   * @public
   */
  sequenceStores: SequenceStoreDetail[] | undefined;
}

/**
 * @public
 */
export interface ListSharesRequest {
  /**
   * <p>The account that owns the resource shares.</p>
   * @public
   */
  resourceOwner: ResourceOwner | undefined;

  /**
   * <p>Attributes that you use to filter for a specific subset of resource shares.</p>
   * @public
   */
  filter?: Filter | undefined;

  /**
   * <p>Next token returned in the response of a previous ListReadSetUploadPartsRequest call. Used to get the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of shares to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListSharesResponse {
  /**
   * <p>The shares available and their metadata details.</p>
   * @public
   */
  shares: ShareDetails[] | undefined;

  /**
   * <p> Next token returned in the response of a previous ListSharesResponse call. Used to get the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The resource's ARN.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>A list of tags.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * <p>A filter for variant import jobs.</p>
 * @public
 */
export interface ListVariantImportJobsFilter {
  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: JobStatus | undefined;

  /**
   * <p>A store name to filter on.</p>
   * @public
   */
  storeName?: string | undefined;
}

/**
 * @public
 */
export interface ListVariantImportJobsRequest {
  /**
   * <p>The maximum number of import jobs to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A list of job IDs.</p>
   * @public
   */
  ids?: string[] | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ListVariantImportJobsFilter | undefined;
}

/**
 * <p>A variant import job.</p>
 * @public
 */
export interface VariantImportJobItem {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's destination variant store.</p>
   * @public
   */
  destinationName: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: JobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the job was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>When the job completed.</p>
   * @public
   */
  completionTime?: Date | undefined;

  /**
   * <p>The job's left normalization setting.</p>
   * @public
   */
  runLeftNormalization?: boolean | undefined;

  /**
   * <p> The annotation schema generated by the parsed annotation data. </p>
   * @public
   */
  annotationFields?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListVariantImportJobsResponse {
  /**
   * <p>A list of jobs.</p>
   * @public
   */
  variantImportJobs?: VariantImportJobItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A filter for variant stores.</p>
 * @public
 */
export interface ListVariantStoresFilter {
  /**
   * <p>A status to filter on.</p>
   * @public
   */
  status?: StoreStatus | undefined;
}

/**
 * @public
 */
export interface ListVariantStoresRequest {
  /**
   * <p>The maximum number of stores to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A list of store IDs.</p>
   * @public
   */
  ids?: string[] | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A filter to apply to the list.</p>
   * @public
   */
  filter?: ListVariantStoresFilter | undefined;
}

/**
 * <p>A variant store.</p>
 * @public
 */
export interface VariantStoreItem {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference.</p>
   * @public
   */
  reference: ReferenceItem | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's ARN.</p>
   * @public
   */
  storeArn: string | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>The store's server-side encryption (SSE) settings.</p>
   * @public
   */
  sseConfig: SseConfig | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the store was updated.</p>
   * @public
   */
  updateTime: Date | undefined;

  /**
   * <p>The store's status message.</p>
   * @public
   */
  statusMessage: string | undefined;

  /**
   * <p>The store's size in bytes.</p>
   * @public
   */
  storeSizeBytes: number | undefined;
}

/**
 * @public
 */
export interface ListVariantStoresResponse {
  /**
   * <p>A list of variant stores.</p>
   * @public
   */
  variantStores?: VariantStoreItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkflowsRequest {
  /**
   * <p>Filter the list by workflow type.</p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>Filter the list by workflow name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  startingToken?: string | undefined;

  /**
   * <p>The maximum number of workflows to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>A workflow.</p>
 * @public
 */
export interface WorkflowListItem {
  /**
   * <p>The workflow's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The workflow's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The workflow's status.</p>
   * @public
   */
  status?: WorkflowStatus | undefined;

  /**
   * <p>The workflow's type.</p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>The workflow's digest.</p>
   * @public
   */
  digest?: string | undefined;

  /**
   * <p>When the workflow was created.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p> Any metadata available for workflow. The information listed may vary depending on the workflow, and there may also be no metadata to return. </p>
   * @public
   */
  metadata?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListWorkflowsResponse {
  /**
   * <p>A list of workflow items.</p>
   * @public
   */
  items?: WorkflowListItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkflowVersionsRequest {
  /**
   * <p>The workflow's ID. The <code>workflowId</code> is not the UUID.</p>
   * @public
   */
  workflowId: string | undefined;

  /**
   * <p>The workflow type.</p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>The 12-digit account ID of the workflow owner. The workflow owner ID can be retrieved using the <code>GetShare</code> API operation. If you are the workflow owner, you do not need to include this ID.</p>
   * @public
   */
  workflowOwnerId?: string | undefined;

  /**
   * <p>Specify the pagination token from a previous request to retrieve the next page of results.</p>
   * @public
   */
  startingToken?: string | undefined;

  /**
   * <p>The maximum number of workflows to return in one page of results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>A list of workflow version items.</p>
 * @public
 */
export interface WorkflowVersionListItem {
  /**
   * <p>ARN of the workflow version.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  workflowId?: string | undefined;

  /**
   * <p>The name of the workflow version.</p>
   * @public
   */
  versionName?: string | undefined;

  /**
   * <p>The description of the workflow version.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The status of the workflow version.</p>
   * @public
   */
  status?: WorkflowStatus | undefined;

  /**
   * <p>The type of the workflow version.</p>
   * @public
   */
  type?: WorkflowType | undefined;

  /**
   * <p>The digist of the workflow version.</p>
   * @public
   */
  digest?: string | undefined;

  /**
   * <p>The creation time of the workflow version.</p>
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * <p>Metadata for the workflow version.</p>
   * @public
   */
  metadata?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListWorkflowVersionsResponse {
  /**
   * <p>A list of workflow version items.</p>
   * @public
   */
  items?: WorkflowVersionListItem[] | undefined;

  /**
   * <p>A pagination token that's included if more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface PutS3AccessPolicyRequest {
  /**
   * <p>The S3 access point ARN where you want to put the access policy.</p>
   * @public
   */
  s3AccessPointArn: string | undefined;

  /**
   * <p>The resource policy that controls S3 access to the store.</p>
   * @public
   */
  s3AccessPolicy: __AutomaticJsonStringConversion | string | undefined;
}

/**
 * @public
 */
export interface PutS3AccessPolicyResponse {
  /**
   * <p>The S3 access point ARN that now has the access policy.</p>
   * @public
   */
  s3AccessPointArn?: string | undefined;

  /**
   * <p>The Amazon Web Services-generated Sequence Store or Reference Store ID.</p>
   * @public
   */
  storeId?: string | undefined;

  /**
   * <p>The type of store associated with the access point.</p>
   * @public
   */
  storeType?: StoreType | undefined;
}

/**
 * <p>A source for a reference import job.</p>
 * @public
 */
export interface StartReferenceImportJobSourceItem {
  /**
   * <p>The source file's location in Amazon S3.</p>
   * @public
   */
  sourceFile: string | undefined;

  /**
   * <p>The source's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The source's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The source's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartReferenceImportJobRequest {
  /**
   * <p>The job's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>A service role for the job.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>To ensure that jobs don't run multiple times, specify a unique token for each job.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The job's source files.</p>
   * @public
   */
  sources: StartReferenceImportJobSourceItem[] | undefined;
}

/**
 * @public
 */
export interface StartReferenceImportJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The job's reference store ID.</p>
   * @public
   */
  referenceStoreId: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReferenceImportJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface StartRunBatchRequest {
  /**
   * <p>An optional user-friendly name for the run batch.</p>
   * @public
   */
  batchName?: string | undefined;

  /**
   * <p>A client token used to deduplicate retry requests and prevent duplicate batches from being created.</p>
   * @public
   */
  requestId?: string | undefined;

  /**
   * <p>Amazon Web Services tags to associate with the batch resource. These tags are not inherited by individual runs. To tag individual runs, use <code>defaultRunSetting.runTags</code>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Shared configuration applied to all runs in the batch. See <code>DefaultRunSetting</code>.</p>
   * @public
   */
  defaultRunSetting: DefaultRunSetting | undefined;

  /**
   * <p>The individual run configurations. Specify exactly one of <code>inlineSettings</code> or <code>s3UriSettings</code>. See <code>BatchRunSettings</code>.</p>
   * @public
   */
  batchRunSettings: BatchRunSettings | undefined;
}

/**
 * @public
 */
export interface StartRunBatchResponse {
  /**
   * <p>The identifier portion of the run batch ARN.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The unique ARN of the run batch.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The initial status of the run batch. Returns <code>CREATING</code> while the batch is being initialized.</p>
   * @public
   */
  status?: BatchStatus | undefined;

  /**
   * <p>The universally unique identifier (UUID) for the run batch.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>Amazon Web Services tags associated with the run batch.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateRunCacheRequest {
  /**
   * <p>Update the default run cache behavior.</p>
   * @public
   */
  cacheBehavior?: CacheBehavior | undefined;

  /**
   * <p>Update the run cache description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The identifier of the run cache you want to update.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Update the name of the run cache.</p>
   * @public
   */
  name?: string | undefined;
}

/**
 * @public
 */
export interface UpdateRunGroupRequest {
  /**
   * <p>The group's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A name for the group.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The maximum number of CPUs to use.</p>
   * @public
   */
  maxCpus?: number | undefined;

  /**
   * <p>The maximum number of concurrent runs for the group.</p>
   * @public
   */
  maxRuns?: number | undefined;

  /**
   * <p>A maximum run time for the group in minutes.</p>
   * @public
   */
  maxDuration?: number | undefined;

  /**
   * <p>The maximum GPUs that can be used by a run group.</p>
   * @public
   */
  maxGpus?: number | undefined;
}

/**
 * @public
 */
export interface StartRunRequest {
  /**
   * <p>The run's workflow ID. The <code>workflowId</code> is not the UUID.</p>
   * @public
   */
  workflowId?: string | undefined;

  /**
   * <p>The run's workflow type. The <code>workflowType</code> must be specified if you are running a <code>READY2RUN</code> workflow. If you are running a <code>PRIVATE</code> workflow (default), you do not need to include the workflow type. </p>
   * @public
   */
  workflowType?: WorkflowType | undefined;

  /**
   * <p>The ID of a run to duplicate.</p>
   * @public
   */
  runId?: string | undefined;

  /**
   * <p>A service role for the run. The <code>roleArn</code> requires access to Amazon Web Services HealthOmics, S3, Cloudwatch logs, and EC2. An example <code>roleArn</code> is <code>arn:aws:iam::123456789012:role/omics-service-role-serviceRole-W8O1XMPL7QZ</code>. In this example, the Amazon Web Services account ID is <code>123456789012</code> and the role name is <code>omics-service-role-serviceRole-W8O1XMPL7QZ</code>.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>A name for the run. This is recommended to view and organize runs in the Amazon Web Services HealthOmics console and CloudWatch logs.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Identifier of the cache associated with this run. If you don't specify a cache ID, no task outputs are cached for this run.</p>
   * @public
   */
  cacheId?: string | undefined;

  /**
   * <p>The cache behavior for the run. You specify this value if you want to override the default behavior for the cache. You had set the default value when you created the cache. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/how-run-cache.html#run-cache-behavior">Run cache behavior</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  cacheBehavior?: CacheBehavior | undefined;

  /**
   * <p>The run's group ID. Use a run group to cap the compute resources (and number of concurrent runs) for the runs that you add to the run group.</p>
   * @public
   */
  runGroupId?: string | undefined;

  /**
   * <p>Use the run priority (highest: 1) to establish the order of runs in a run group when you start a run. If multiple runs share the same priority, the run that was initiated first will have the higher priority. Runs that do not belong to a run group can be assigned a priority. The priorities of these runs are ranked among other runs that are not in a run group. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/creating-run-groups.html#run-priority">Run priority</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  priority?: number | undefined;

  /**
   * <p>Parameters for the run. The run needs all required parameters and can include optional parameters. The run cannot include any parameters that are not defined in the parameter template. To retrieve parameters from the run, use the GetRun API operation. To supply the parameters in a file in S3 instead, use <code>parametersUri</code>. Specify either <code>parameters</code> or <code>parametersUri</code>, not both.</p>
   * @public
   */
  parameters?: __DocumentType | undefined;

  /**
   * <p>The <code>STATIC</code> storage capacity (in gibibytes, GiB) for this run. The default run storage capacity is 1200 GiB. If your requested storage capacity is unavailable, the system rounds up the value to the nearest 1200 GiB multiple. If the requested storage capacity is still unavailable, the system rounds up the value to the nearest 2400 GiB multiple. This field is not required if the storage type is <code>DYNAMIC</code> (the system ignores any value that you enter).</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>An output S3 URI for the run. The S3 bucket must be in the same region as the workflow. The role ARN must have permission to write to this S3 bucket.</p>
   * @public
   */
  outputUri: string | undefined;

  /**
   * <p>A log level for the run.</p>
   * @public
   */
  logLevel?: RunLogLevel | undefined;

  /**
   * <p>Tags for the run. You can add up to 50 tags per run. For more information, see <a href="https://docs.aws.amazon.com/omics/latest/dev/add-a-tag.html">Adding a tag</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>An idempotency token used to dedupe retry requests so that duplicate runs are not created.</p>
   * @public
   */
  requestId?: string | undefined;

  /**
   * <p>The retention mode for the run. The default value is <code>RETAIN</code>. </p> <p>Amazon Web Services HealthOmics stores a fixed number of runs that are available to the console and API. In the default mode (<code>RETAIN</code>), you need to remove runs manually when the number of run exceeds the maximum. If you set the retention mode to <code>REMOVE</code>, Amazon Web Services HealthOmics automatically removes runs (that have mode set to <code>REMOVE</code>) when the number of run exceeds the maximum. All run logs are available in CloudWatch logs, if you need information about a run that is no longer available to the API.</p> <p>For more information about retention mode, see <a href="https://docs.aws.amazon.com/omics/latest/dev/starting-a-run.html">Specifying run retention mode</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  retentionMode?: RunRetentionMode | undefined;

  /**
   * <p>The storage type for the run. If you set the storage type to <code>DYNAMIC</code>, Amazon Web Services HealthOmics dynamically scales the storage up or down, based on file system utilization. By default, the run uses <code>STATIC</code> storage type, which allocates a fixed amount of storage. For more information about <code>DYNAMIC</code> and <code>STATIC</code> storage, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-run-types.html">Run storage types</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The 12-digit account ID of the workflow owner that is used for running a shared workflow. The workflow owner ID can be retrieved using the <code>GetShare</code> API operation. If you are the workflow owner, you do not need to include this ID.</p>
   * @public
   */
  workflowOwnerId?: string | undefined;

  /**
   * <p>The name of the workflow version. Use workflow versions to track and organize changes to the workflow. If your workflow has multiple versions, the run uses the default version unless you specify a version name. To learn more, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflow-versions.html">Workflow versioning</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  workflowVersionName?: string | undefined;

  /**
   * <p>Optional configuration for run networking behavior. If not specified, this will default to RESTRICTED.</p>
   * @public
   */
  networkingMode?: NetworkingMode | undefined;

  /**
   * <p>Optional configuration for enabling scratch ephemeral storage mounted at /tmp. If not specified, this will default to SHARED. This configuration is applicable only for CPU tasks. For tasks using GPUs, scratch storage is always LOCAL.</p>
   * @public
   */
  scratchStorageMode?: ScratchStorageMode | undefined;

  /**
   * <p>Optional configuration name to use for the workflow run.</p>
   * @public
   */
  configurationName?: string | undefined;

  /**
   * <p>Optional inline policy json for scoping down permissions via a session policy on the IAM role provided in the roleArn parameter.</p>
   * @public
   */
  sessionPolicy?: string | undefined;

  /**
   * <p>Engine-specific settings for the workflow run. Use this field to specify configuration options that are specific to the workflow engine (for example, Nextflow profiles, Nextflow runtime configuration).</p>
   * @public
   */
  engineSettings?: __DocumentType | undefined;

  /**
   * <p>You can control the path prefixes that the service adds beneath <code>outputUri</code>. If you don't specify a value, the service uses <code>SERVICE_DEFINED</code>, which adds a run-specific prefix.</p>
   * @public
   */
  outputUriPrefixMode?: RunOutputUriPrefixMode | undefined;

  /**
   * <p>Specifies whether the workflow run that this request starts can read inputs from Amazon S3 buckets that use Requester Pays. Your account pays the request and data transfer charges for those reads. The default is <code>false</code>.</p>
   * @public
   */
  requesterPaysEnabled?: boolean | undefined;

  /**
   * <p>The S3 URI of a JSON file that contains the run parameters. Use this field instead of <code>parameters</code> when your parameters are too large for the request. Specify either <code>parameters</code> or <code>parametersUri</code>, not both.</p> <p>Amazon Web Services HealthOmics validates the file after <code>StartRun</code> returns. If the file isn't valid, Amazon Web Services HealthOmics fails the run with the failure reason <code>INVALID_RUN_PARAMETERS</code>. For more information about permissions, limits, and other requirements, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-run-inputs.html">Amazon Web Services HealthOmics run inputs</a> and <a href="https://docs.aws.amazon.com/omics/latest/dev/fixed-quotas.html">Amazon Web Services HealthOmics service quotas</a> in the <i>Amazon Web Services HealthOmics User Guide</i>.</p>
   * @public
   */
  parametersUri?: string | undefined;
}

/**
 * @public
 */
export interface StartRunResponse {
  /**
   * <p>Unique resource identifier for the run.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The run's ID.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The run's status.</p>
   * @public
   */
  status?: RunStatus | undefined;

  /**
   * <p>The run's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The universally unique identifier for a run.</p>
   * @public
   */
  uuid?: string | undefined;

  /**
   * <p>The destination for workflow outputs.</p>
   * @public
   */
  runOutputUri?: string | undefined;

  /**
   * <p>Configuration details for the workflow run.</p>
   * @public
   */
  configuration?: ConfigurationDetails | undefined;

  /**
   * <p>Networking mode for the workflow run.</p>
   * @public
   */
  networkingMode?: string | undefined;
}

/**
 * <p>A source for a read set activation job.</p>
 * @public
 */
export interface StartReadSetActivationJobSourceItem {
  /**
   * <p>The source's read set ID.</p>
   * @public
   */
  readSetId: string | undefined;
}

/**
 * @public
 */
export interface StartReadSetActivationJobRequest {
  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>To ensure that jobs don't run multiple times, specify a unique token for each job.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The job's source files.</p>
   * @public
   */
  sources: StartReadSetActivationJobSourceItem[] | undefined;
}

/**
 * @public
 */
export interface StartReadSetActivationJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetActivationJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface StartReadSetExportJobRequest {
  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>A location for exported files in Amazon S3.</p>
   * @public
   */
  destination: string | undefined;

  /**
   * <p>A service role for the job.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>To ensure that jobs don't run multiple times, specify a unique token for each job.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The job's source files.</p>
   * @public
   */
  sources: ExportReadSet[] | undefined;
}

/**
 * @public
 */
export interface StartReadSetExportJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's output location.</p>
   * @public
   */
  destination: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetExportJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * <p>A source for a read set import job.</p>
 * @public
 */
export interface StartReadSetImportJobSourceItem {
  /**
   * <p>The source files' location in Amazon S3.</p>
   * @public
   */
  sourceFiles: SourceFiles | undefined;

  /**
   * <p>The source's file type.</p>
   * @public
   */
  sourceFileType: FileType | undefined;

  /**
   * <p>The source's subject ID.</p>
   * @public
   */
  subjectId: string | undefined;

  /**
   * <p>The source's sample ID.</p>
   * @public
   */
  sampleId: string | undefined;

  /**
   * <p>Where the source originated.</p>
   * @public
   */
  generatedFrom?: string | undefined;

  /**
   * <p>The source's reference ARN.</p>
   * @public
   */
  referenceArn?: string | undefined;

  /**
   * <p>The source's name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The source's description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The source's tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartReadSetImportJobRequest {
  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>A service role for the job.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>To ensure that jobs don't run multiple times, specify a unique token for each job.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The job's source files.</p>
   * @public
   */
  sources: StartReadSetImportJobSourceItem[] | undefined;
}

/**
 * @public
 */
export interface StartReadSetImportJobResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The read set's sequence store ID.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The job's service role ARN.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The job's status.</p>
   * @public
   */
  status: ReadSetImportJobStatus | undefined;

  /**
   * <p>When the job was created.</p>
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * @public
 */
export interface UpdateSequenceStoreRequest {
  /**
   * <p>The ID of the sequence store.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A name for the sequence store.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A description for the sequence store.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>To ensure that requests don't run multiple times, specify a unique token for each request.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The S3 URI of a bucket and folder to store Read Sets that fail to upload.</p>
   * @public
   */
  fallbackLocation?: string | undefined;

  /**
   * <p>The tags keys to propagate to the S3 objects associated with read sets in the sequence store.</p>
   * @public
   */
  propagatedSetLevelTags?: string[] | undefined;

  /**
   * <p>S3 access configuration parameters.</p>
   * @public
   */
  s3AccessConfig?: S3AccessConfig | undefined;
}

/**
 * @public
 */
export interface UpdateSequenceStoreResponse {
  /**
   * <p>The ID of the sequence store.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the sequence store.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the sequence store.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Description of the sequence store.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Server-side encryption (SSE) settings for a store.</p>
   * @public
   */
  sseConfig?: SseConfig | undefined;

  /**
   * <p>The time when the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>The last-updated time of the Sequence Store.</p>
   * @public
   */
  updateTime?: Date | undefined;

  /**
   * <p>The tags keys to propagate to the S3 objects associated with read sets in the sequence store.</p>
   * @public
   */
  propagatedSetLevelTags?: string[] | undefined;

  /**
   * <p>The status of the sequence store.</p>
   * @public
   */
  status?: SequenceStoreStatus | undefined;

  /**
   * <p>The status message of the sequence store.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The S3 URI of a bucket and folder to store Read Sets that fail to upload.</p>
   * @public
   */
  fallbackLocation?: string | undefined;

  /**
   * <p>The S3 access metadata of the sequence store.</p>
   * @public
   */
  s3Access?: SequenceStoreS3Access | undefined;

  /**
   * <p>The ETag algorithm family to use on ingested read sets.</p>
   * @public
   */
  eTagAlgorithmFamily?: ETagAlgorithmFamily | undefined;
}

/**
 * @public
 */
export interface UploadReadSetPartRequest {
  /**
   * <p>The Sequence Store ID used for the multipart upload.</p>
   * @public
   */
  sequenceStoreId: string | undefined;

  /**
   * <p>The ID for the initiated multipart upload.</p>
   * @public
   */
  uploadId: string | undefined;

  /**
   * <p>The source file for an upload part.</p>
   * @public
   */
  partSource: ReadSetPartSource | undefined;

  /**
   * <p>The number of the part being uploaded.</p>
   * @public
   */
  partNumber: number | undefined;

  /**
   * <p>The read set data to upload for a part.</p>
   * @public
   */
  payload: StreamingBlobTypes | undefined;
}

/**
 * @public
 */
export interface UploadReadSetPartResponse {
  /**
   * <p>An identifier used to confirm that parts are being added to the intended upload.</p>
   * @public
   */
  checksum: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The resource's ARN.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Tags for the resource.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The resource's ARN.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Keys of tags to remove.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * <p>A imported variant item's source.</p>
 * @public
 */
export interface VariantImportItemSource {
  /**
   * <p>The source file's location in Amazon S3.</p>
   * @public
   */
  source: string | undefined;
}

/**
 * @public
 */
export interface StartVariantImportRequest {
  /**
   * <p>The destination variant store for the job.</p>
   * @public
   */
  destinationName: string | undefined;

  /**
   * <p>A service role for the job.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>Items to import.</p>
   * @public
   */
  items: VariantImportItemSource[] | undefined;

  /**
   * <p>The job's left normalization setting.</p>
   * @public
   */
  runLeftNormalization?: boolean | undefined;

  /**
   * <p>The annotation schema generated by the parsed annotation data.</p>
   * @public
   */
  annotationFields?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartVariantImportResponse {
  /**
   * <p>The job's ID.</p>
   * @public
   */
  jobId: string | undefined;
}

/**
 * @public
 */
export interface UpdateVariantStoreRequest {
  /**
   * <p>A name for the store.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the store.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateVariantStoreResponse {
  /**
   * <p>The store's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The store's genome reference.</p>
   * @public
   */
  reference: ReferenceItem | undefined;

  /**
   * <p>The store's status.</p>
   * @public
   */
  status: StoreStatus | undefined;

  /**
   * <p>The store's name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The store's description.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>When the store was created.</p>
   * @public
   */
  creationTime: Date | undefined;

  /**
   * <p>When the store was updated.</p>
   * @public
   */
  updateTime: Date | undefined;
}

/**
 * @public
 */
export interface UpdateWorkflowRequest {
  /**
   * <p>The workflow's ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A name for the workflow.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A description for the workflow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The default storage type for runs that use this workflow. STATIC storage allocates a fixed amount of storage. DYNAMIC storage dynamically scales the storage up or down, based on file system utilization. For more information about static and dynamic storage, see <a href="https://docs.aws.amazon.com/omics/latest/dev/Using-workflows.html">Running workflows</a> in the <i>Amazon Web Services HealthOmics User Guide</i>. </p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The default static storage capacity (in gibibytes) for runs that use this workflow or workflow version. </p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>The markdown content for the workflow's README file. This provides documentation and usage information for users of the workflow.</p>
   * @public
   */
  readmeMarkdown?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWorkflowVersionRequest {
  /**
   * <p>The workflow's ID. The <code>workflowId</code> is not the UUID.</p>
   * @public
   */
  workflowId: string | undefined;

  /**
   * <p>The name of the workflow version.</p>
   * @public
   */
  versionName: string | undefined;

  /**
   * <p>Description of the workflow version.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The default storage type for runs that use this workflow version. The <code>storageType</code> can be overridden at run time. <code>DYNAMIC</code> storage dynamically scales the storage up or down, based on file system utilization. STATIC storage allocates a fixed amount of storage. For more information about dynamic and static storage types, see <a href="https://docs.aws.amazon.com/omics/latest/dev/workflows-run-types.html">Run storage types</a> in the <i>in the <i>Amazon Web Services HealthOmics User Guide</i> </i>.</p>
   * @public
   */
  storageType?: StorageType | undefined;

  /**
   * <p>The default static storage capacity (in gibibytes) for runs that use this workflow version. The <code>storageCapacity</code> can be overwritten at run time. The storage capacity is not required for runs with a <code>DYNAMIC</code> storage type.</p>
   * @public
   */
  storageCapacity?: number | undefined;

  /**
   * <p>The markdown content for the workflow version's README file. This provides documentation and usage information for users of this specific workflow version.</p>
   * @public
   */
  readmeMarkdown?: string | undefined;
}
