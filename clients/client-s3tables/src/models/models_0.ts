// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  ChannelErrorCode,
  ChannelState,
  ChecksumAlgorithm,
  CompressionCodec,
  DataFileFormat,
  FindingCategory,
  IcebergCompactionStrategy,
  IcebergNullOrder,
  IcebergSortDirection,
  IncompatibleValuesPolicy,
  JobStatus,
  MaintenanceStatus,
  MigrationFailureCode,
  MigrationRequestedState,
  MigrationSourceType,
  MigrationState,
  MigrationType,
  OpenTableFormat,
  PartitionDateSource,
  PayloadFormat,
  ReplicationMetricsStatus,
  ReplicationStatus,
  SchemaV2FieldType,
  SSEAlgorithm,
  StorageClass,
  StorageLensMetricsCategoryType,
  StorageLensOutputFormat,
  StorageLensOutputSchemaVersion,
  TableBucketMaintenanceType,
  TableBucketType,
  TableMaintenanceJobType,
  TableMaintenanceType,
  TableRecordExpirationJobStatus,
  TableRecordExpirationStatus,
  TableType,
  UnmatchedSourceFieldsPolicy,
} from "./enums";

/**
 * @public
 */
export interface CompleteTableMigrationRequest {
  /**
   * The Amazon Resource Name (ARN) of the migrated table to complete the migration of.
   *
   * @public
   */
  tableARN: string | undefined;
}

/**
 * @public
 */
export interface CreateNamespaceRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket to create the namespace in.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * A name for the namespace.
   *
   * @public
   */
  namespace: string[] | undefined;
}

/**
 * @public
 */
export interface CreateNamespaceResponse {
  /**
   * The Amazon Resource Name (ARN) of the table bucket the namespace was created in.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The name of the namespace.
   *
   * @public
   */
  namespace: string[] | undefined;
}

/**
 * Configuration specifying how data should be encrypted. This structure defines the encryption algorithm and optional KMS key to be used
 * for server-side encryption.
 *
 * @public
 */
export interface EncryptionConfiguration {
  /**
   * The server-side encryption algorithm to use. Valid values are `AES256` for S3-managed encryption keys, or `aws:kms` for Amazon Web
   * Services KMS-managed encryption keys. If you choose SSE-KMS encryption you must grant the S3 Tables maintenance principal access to
   * your KMS key. For more information, see [Permissions requirements for S3 Tables SSE-KMS
   * encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-kms-permissions.html).
   *
   * @public
   */
  sseAlgorithm: SSEAlgorithm | undefined;

  /**
   * The Amazon Resource Name (ARN) of the KMS key to use for encryption. This field is required only when `sseAlgorithm` is set to
   * `aws:kms`.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * Defines a single partition field in an Iceberg partition specification.
 *
 * @public
 */
export interface IcebergPartitionField {
  /**
   * The ID of the source schema field to partition by. This must reference a valid field ID from the table schema.
   *
   * @public
   */
  sourceId: number | undefined;

  /**
   * The partition transform to apply to the source field. Supported transforms include `identity`, `year`, `month`, `day`, `hour`,
   * `bucket`, and `truncate`. For more information, see the [Apache Iceberg partition transforms
   * documentation](https://iceberg.apache.org/spec/#partition-transforms).
   *
   * @public
   */
  transform: string | undefined;

  /**
   * The name for this partition field. This name is used in the partitioned file paths.
   *
   * @public
   */
  name: string | undefined;

  /**
   * An optional unique identifier for this partition field. If not specified, S3 Tables automatically assigns a field ID.
   *
   * @public
   */
  fieldId?: number | undefined;
}

/**
 * Defines how data in an Iceberg table is partitioned. Partitioning helps optimize query performance by organizing data into separate
 * files based on field values. Each partition field specifies a transform to apply to a source field.
 *
 * @public
 */
export interface IcebergPartitionSpec {
  /**
   * The list of partition fields that define how the table data is partitioned. Each field specifies a source field and a transform to
   * apply. This field is required if `partitionSpec` is provided.
   *
   * @public
   */
  fields: IcebergPartitionField[] | undefined;

  /**
   * The unique identifier for this partition specification. If not specified, defaults to `0`.
   *
   * @public
   */
  specId?: number | undefined;
}

/**
 * Contains details about a schema field.
 *
 * @public
 */
export interface SchemaField {
  /**
   * An optional unique identifier for the schema field. Field IDs are used by Apache Iceberg to track schema evolution and maintain
   * compatibility across schema changes. If not specified, S3 Tables automatically assigns field IDs.
   *
   * @public
   */
  id?: number | undefined;

  /**
   * The name of the field.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The field type. S3 Tables supports all Apache Iceberg primitive types. For more information, see the [Apache Iceberg
   * documentation](https://iceberg.apache.org/spec/#primitive-types).
   *
   * @public
   */
  type: string | undefined;

  /**
   * A Boolean value that specifies whether values are required for each row in this field. By default, this is `false` and null values are
   * allowed in the field. If this is `true` the field does not allow null values.
   *
   * @public
   */
  required?: boolean | undefined;
}

/**
 * Contains details about the schema for an Iceberg table.
 *
 * @public
 */
export interface IcebergSchema {
  /**
   * The schema fields for the table
   *
   * @public
   */
  fields: SchemaField[] | undefined;
}

/**
 * Contains details about a schema field. This field format supports nested and complex data types such as `struct`, `list`, and `map`, in
 * addition to primitive types.
 *
 * @public
 */
export interface SchemaV2Field {
  /**
   * The unique identifier for the schema field. Field IDs are used by Apache Iceberg to track schema evolution and maintain compatibility
   * across schema changes.
   *
   * @public
   */
  id: number | undefined;

  /**
   * The name of the field.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The data type of the field. This can be a primitive type string such as `boolean`, `int`, `long`, `float`, `double`, `string`,
   * `binary`, `date`, `timestamp`, or `timestamptz`, or a complex type represented as a JSON object for nested types such as `struct`,
   * `list`, or `map`. For more information, see the [Apache Iceberg schemas and data types
   * documentation](https://iceberg.apache.org/spec/#schemas-and-data-types).
   *
   * @public
   */
  type: __DocumentType | undefined;

  /**
   * A Boolean value that specifies whether values are required for each row in this field. If this is `true`, the field does not allow null
   * values.
   *
   * @public
   */
  required: boolean | undefined;

  /**
   * An optional description of the field.
   *
   * @public
   */
  doc?: string | undefined;
}

/**
 * Contains details about the schema for an Iceberg table. This schema format supports nested and complex data types such as `struct`,
 * `list`, and `map`, in addition to primitive types.
 *
 * @public
 */
export interface IcebergSchemaV2 {
  /**
   * The type of the top-level schema, which is always a `struct` type as defined in the [Apache Iceberg
   * specification](https://iceberg.apache.org/spec/#schemas-and-data-types). This value must be `struct`.
   *
   * @public
   */
  type: SchemaV2FieldType | undefined;

  /**
   * The schema fields for the table. Each field defines a column in the table, including its name, type, and whether it is required.
   *
   * @public
   */
  fields: SchemaV2Field[] | undefined;

  /**
   * An optional ID for the schema. Apache Iceberg uses schema IDs to track schema evolution.
   *
   * @public
   */
  schemaId?: number | undefined;

  /**
   * The IDs of the fields that uniquely identify each row in the table.
   *
   * @public
   */
  identifierFieldIds?: number[] | undefined;
}

/**
 * Defines a single sort field in an Iceberg sort order specification.
 *
 * @public
 */
export interface IcebergSortField {
  /**
   * The ID of the source schema field to sort by. This must reference a valid field ID from the table schema.
   *
   * @public
   */
  sourceId: number | undefined;

  /**
   * The transform to apply to the source field before sorting. Use `identity` to sort by the field value directly, or specify other
   * transforms as needed.
   *
   * @public
   */
  transform: string | undefined;

  /**
   * The sort direction. Valid values are `asc` for ascending order or `desc` for descending order.
   *
   * @public
   */
  direction: IcebergSortDirection | undefined;

  /**
   * Specifies how null values are ordered. Valid values are `nulls-first` to place nulls before non-null values, or `nulls-last` to place
   * nulls after non-null values.
   *
   * @public
   */
  nullOrder: IcebergNullOrder | undefined;
}

/**
 * Defines the sort order for data within an Iceberg table. Sorting data can improve query performance by enabling more efficient data
 * skipping.
 *
 * @public
 */
export interface IcebergSortOrder {
  /**
   * The ID of the sort order. Use `1` for a new sort order. Apache Iceberg uses the ID to track changes to a table's sort order.
   *
   * @public
   */
  orderId: number | undefined;

  /**
   * The sort fields that define how data is sorted within files. Each field specifies a source field, sort direction, and null ordering. A
   * sort order for a migration can have at most five fields.
   *
   * @public
   */
  fields: IcebergSortField[] | undefined;
}

/**
 * Contains details about the metadata for an Iceberg table.
 *
 * @public
 */
export interface IcebergMetadata {
  /**
   * The schema for an Iceberg table. Use this property to define table schemas with primitive types only. For schemas that include nested
   * or complex types such as `struct`, `list`, or `map`, use `schemaV2` instead.
   *
   * @public
   */
  schema?: IcebergSchema | undefined;

  /**
   * The schema for an Iceberg table. Use this property to define table schemas that include nested or complex data types such as `struct`,
   * `list`, or `map`, in addition to primitive types. For schemas with only primitive types, you can use either `schema` or `schemaV2`.
   *
   * @public
   */
  schemaV2?: IcebergSchemaV2 | undefined;

  /**
   * The partition specification for the Iceberg table. Partitioning organizes data into separate files based on the values of one or more
   * fields, which can improve query performance by reducing the amount of data scanned. Each partition field applies a transform (such as
   * identity, year, month, or bucket) to a single field.
   *
   * @public
   */
  partitionSpec?: IcebergPartitionSpec | undefined;

  /**
   * The sort order for the Iceberg table. Sort order defines how data is sorted within data files, which can improve query performance by
   * enabling more efficient data skipping and filtering.
   *
   * @public
   */
  writeOrder?: IcebergSortOrder | undefined;

  /**
   * A map of custom configuration properties for the Iceberg table.
   *
   * @public
   */
  properties?: Record<string, string> | undefined;
}

/**
 * Contains details about the table metadata.
 *
 * @public
 */
export type TableMetadata =
  | TableMetadata.IcebergMember
  | TableMetadata.$UnknownMember;

/**
 * @public
 */
export namespace TableMetadata {
  /**
   * Contains details about the metadata of an Iceberg table.
   *
   * @public
   */
  export interface IcebergMember {
    iceberg: IcebergMetadata;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    iceberg?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    iceberg: (value: IcebergMetadata) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The configuration details for the storage class of tables or table buckets. This allows you to optimize storage costs by selecting the
 * appropriate storage class based on your access patterns and performance requirements.
 *
 * @public
 */
export interface StorageClassConfiguration {
  /**
   * The storage class for the table or table bucket. Valid values include storage classes optimized for different access patterns and cost
   * profiles.
   *
   * @public
   */
  storageClass: StorageClass | undefined;
}

/**
 * @public
 */
export interface CreateTableRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket to create the table in.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace to associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name for the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The format for the table.
   *
   * @public
   */
  format: OpenTableFormat | undefined;

  /**
   * The metadata for the table.
   *
   * @public
   */
  metadata?: TableMetadata | undefined;

  /**
   * The encryption configuration to use for the table. This configuration specifies the encryption algorithm and, if using SSE-KMS, the KMS
   * key to use for encrypting the table.
   *
   * > **Note:** If you choose SSE-KMS encryption you must grant the S3 Tables maintenance principal access to your KMS key. For more
   * > information, see [Permissions requirements for S3 Tables SSE-KMS
   * > encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-kms-permissions.html).
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * The storage class configuration for the table. If not specified, the table inherits the storage class configuration from its table
   * bucket. Specify this parameter to override the bucket's default storage class for this table.
   *
   * @public
   */
  storageClassConfiguration?: StorageClassConfiguration | undefined;

  /**
   * A map of user-defined tags that you would like to apply to the table that you are creating. A tag is a key-value pair that you apply to
   * your resources. Tags can help you organize, track costs for, and control access to resources. For more information, see [Tagging for
   * cost allocation or attribute-based access control (ABAC)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html).
   *
   * > **Note:** You must have the `s3tables:TagResource` permission in addition to `s3tables:CreateTable` permission to create a table with
   * > tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateTableResponse {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * The version token of the table.
   *
   * @public
   */
  versionToken: string | undefined;
}

/**
 * @public
 */
export interface CreateTableBucketRequest {
  /**
   * The name for the table bucket.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The encryption configuration to use for the table bucket. This configuration specifies the default encryption settings that will be
   * applied to all tables created in this bucket unless overridden at the table level. The configuration includes the encryption algorithm
   * and, if using SSE-KMS, the KMS key to use.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * The default storage class configuration for the table bucket. This configuration will be applied to all new tables created in this
   * bucket unless overridden at the table level. If not specified, the service default storage class will be used.
   *
   * @public
   */
  storageClassConfiguration?: StorageClassConfiguration | undefined;

  /**
   * A map of user-defined tags that you would like to apply to the table bucket that you are creating. A tag is a key-value pair that you
   * apply to your resources. Tags can help you organize and control access to resources. For more information, see [Tagging for cost
   * allocation or attribute-based access control (ABAC)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html).
   *
   * > **Note:** You must have the `s3tables:TagResource` permission in addition to `s3tables:CreateTableBucket` permisson to create a table
   * > bucket with tags.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateTableBucketResponse {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  arn: string | undefined;
}

/**
 * The compaction settings that a migration applies to the destination table.
 *
 * @public
 */
export interface MigrationCompactionSettings {
  /**
   * The target size, from 64 to 512 MB, of the data files that the migration writes, and of the files that compaction writes after you
   * complete the migration. The default is 512.
   *
   * @public
   */
  targetFileSizeMB?: number | undefined;

  /**
   * The compaction strategy. The only valid value is `binpack`, which is the default. The request fails if you specify `auto`, `sort`, or
   * `z-order`.
   *
   * @public
   */
  strategy?: IcebergCompactionStrategy | undefined;
}

/**
 * The snapshot management settings that a migration applies to the destination table.
 *
 * @public
 */
export interface MigrationSnapshotManagementSettings {
  /**
   * The minimum number of snapshots to keep. The value must be 3 or more. The default is 3.
   *
   * @public
   */
  minSnapshotsToKeep?: number | undefined;

  /**
   * The maximum age, in hours, of a snapshot before it can be expired. The default is 120.
   *
   * @public
   */
  maxSnapshotAgeHours?: number | undefined;
}

/**
 * The maintenance settings for the destination table. The migration applies them when it creates the table: snapshot management starts
 * then, and compaction starts after you complete the migration. If you don't specify a setting, the migration uses its default: a target
 * file size of 512 MB, the binpack compaction strategy, at least 3 snapshots, and a maximum snapshot age of 120 hours. Unreferenced file
 * removal follows the table bucket's configuration after you complete the migration.
 *
 * @public
 */
export interface MaintenanceSettings {
  /**
   * The compaction settings.
   *
   * @public
   */
  icebergCompaction?: MigrationCompactionSettings | undefined;

  /**
   * The snapshot management settings.
   *
   * @public
   */
  icebergSnapshotManagement?: MigrationSnapshotManagementSettings | undefined;
}

/**
 * The policies for source data that doesn't fit the destination schema.
 *
 * @public
 */
export interface MigrationPolicies {
  /**
   * The migration policy for a source field that has no matching column in the destination schema. Valid values:
   *
   * - `fail` - Fails the migration. Source objects under the table location that no Amazon Web Services Glue partition references,
   *   including objects in a subdirectory of an unpartitioned table, also fail the migration. This is the default.
   * - `drop` - Leaves source columns that the destination schema doesn't have out of the destination table, and doesn't migrate source
   *   objects outside the Amazon Web Services Glue table's partition locations.
   *
   * A destination schema that leaves out a partition column or a field of a struct column fails the migration under either value.
   *
   * @public
   */
  unmatchedSourceFieldsPolicy?: UnmatchedSourceFieldsPolicy | undefined;

  /**
   * The migration policy for a source value that the destination column's type can't hold. Valid values:
   *
   * - `fail` - Fails the migration. This is the default.
   * - `setNull` - Writes null for a value that the destination column's type can't hold. If a column's or nested field's type in a source
   *   object is incompatible with the destination type, that column or field is null for that whole object.
   *
   * A value that would be written as null in a required column, or a type that migration doesn't support, fails the migration under either
   * value.
   *
   * @public
   */
  incompatibleValuesPolicy?: IncompatibleValuesPolicy | undefined;
}

/**
 * The maintenance settings and migration policies for the destination table.
 *
 * @public
 */
export interface DataMigrationOverview {
  /**
   * The maintenance settings for the destination table. For when these settings take effect and their default values, see
   * `MaintenanceSettings`.
   *
   * @public
   */
  maintenanceSettings: MaintenanceSettings | undefined;

  /**
   * The policies for source data that doesn't fit the destination schema.
   *
   * @public
   */
  migrationPolicies: MigrationPolicies | undefined;
}

/**
 * The maintenance settings and migration policies for the destination table.
 *
 * @public
 */
export interface DataMigrationSettings {
  /**
   * The maintenance settings for the destination table. For when these settings take effect and their default values, see
   * `MaintenanceSettings`.
   *
   * @public
   */
  maintenanceSettings?: MaintenanceSettings | undefined;

  /**
   * The policies for source data that doesn't fit the destination schema.
   *
   * @public
   */
  migrationPolicies?: MigrationPolicies | undefined;
}

/**
 * @public
 */
export interface DeleteNamespaceRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket associated with the namespace.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The name of the namespace.
   *
   * @public
   */
  namespace: string | undefined;
}

/**
 * @public
 */
export interface DeleteStorageLensConfigurationRequest {
  /**
   * The ID of the S3 Storage Lens configuration.
   *
   * @public
   */
  storageLensId: string | undefined;
}

/**
 * @public
 */
export interface DeleteTableRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket that contains the table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The version token of the table.
   *
   * @public
   */
  versionToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteTableBucketRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface DeleteTableBucketEncryptionRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface DeleteTableBucketMetricsConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface DeleteTableBucketPolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface DeleteTableBucketReplicationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * A version token from a previous GetTableBucketReplication call. Use this token to ensure you're deleting the expected version of the
   * configuration.
   *
   * @public
   */
  versionToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteTablePolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket that contains the table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The table name.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DeleteTableReplicationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableArn: string | undefined;

  /**
   * A version token from a previous GetTableReplication call. Use this token to ensure you're deleting the expected version of the
   * configuration.
   *
   * @public
   */
  versionToken: string | undefined;
}

/**
 * The properties of the data files that a migration writes. The migration also sets the compression codec and dictionary encoding as the
 * destination table's write properties, so they remain the table's defaults after you complete the migration.
 *
 * @public
 */
export interface MigrationTableProperties {
  /**
   * The file format of the data files. The only supported format is `parquet`, the default.
   *
   * @public
   */
  writeFormat?: DataFileFormat | undefined;

  /**
   * The Iceberg format version of the destination table. Valid values are `2` and `3`. The default is `2`.
   *
   * @public
   */
  icebergFormatVersion?: number | undefined;

  /**
   * The compression codec of the data files. The default is `zstd`.
   *
   * @public
   */
  compressionCodec?: CompressionCodec | undefined;

  /**
   * Specifies whether the data files use dictionary encoding. The default is `true`.
   *
   * @public
   */
  dictionaryEncoding?: boolean | undefined;
}

/**
 * The table that a migration creates in a table bucket and migrates the source into.
 *
 * @public
 */
export interface DestinationTable {
  /**
   * The Amazon Resource Name (ARN) of the table bucket to create the table in.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace to create the table in.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table to create.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The encryption configuration for the table. If you don't specify one, the table uses the default encryption configuration of its table
   * bucket. If you specify an encryption configuration, the migration role must have the `s3tables:PutTableEncryption` permission. If you
   * choose SSE-KMS, the migration role must have the `kms:DescribeKey`, `kms:GenerateDataKey` and `kms:Decrypt` permissions on the KMS key,
   * and the S3 Tables maintenance principal must have access to it. For more information, see [Permissions requirements for S3 Tables
   * SSE-KMS encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-kms-permissions.html).
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * The storage class configuration for the table. If you don't specify one, the table inherits the storage class configuration of its
   * table bucket. If you specify a storage class configuration, the migration role must have the `s3tables:PutTableStorageClass`
   * permission.
   *
   * @public
   */
  storageClassConfiguration?: StorageClassConfiguration | undefined;

  /**
   * The tags to add to the table. A tag is a key-value pair that you apply to your resources. For more information, see [Tagging for cost
   * allocation or attribute-based access control (ABAC)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html). If you
   * specify tags, the migration role must have the `s3tables:TagResource` permission.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The properties of the destination table, such as its Iceberg format version and the format of its data files.
   *
   * @public
   */
  properties?: MigrationTableProperties | undefined;

  /**
   * The schema of the table to create. If you don't specify a schema, the migration infers it from the source table, with every column
   * optional. A schema that you specify must include every partition column of the source table. It can leave out other columns only if
   * `unmatchedSourceFieldsPolicy` is `drop`. A struct column must have the same fields as the source column. Column default values aren't
   * supported. If you mark a column as required, every source object must have a value for it: an object with a null value in a required
   * column fails to migrate. The destination table is partitioned in the same way as the source table. To specify fields in
   * `icebergSortOrder`, you must specify a schema.
   *
   * @public
   */
  schema?: IcebergSchemaV2 | undefined;

  /**
   * The sort order of the rows within each data file that the migration writes. A sort order can have up to five fields, each naming a
   * column of the schema that you specify by its field ID, so to use a sort order you must specify a schema. `StartTableMigration` rejects
   * a field that names no column of the schema, or whose transform doesn't fit the column's type.
   *
   * @public
   */
  icebergSortOrder?: IcebergSortOrder | undefined;
}

/**
 * @public
 */
export interface DisassociateTableReplicationRequest {
  /**
   * The Amazon Resource Name (ARN) of the replica table to disassociate from replication.
   *
   * @public
   */
  tableArn: string | undefined;
}

/**
 * @public
 */
export interface DisassociateTableReplicationResponse {}

/**
 * @public
 */
export interface GetChannelRequest {
  /**
   * The Amazon Resource Name (ARN) of the table that the channel belongs to.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * The identifier of the channel whose state you want to get. If you don't specify a channel, the operation uses `default`. Only `default`
   * is supported.
   *
   * @public
   */
  channelId?: string | undefined;
}

/**
 * @public
 */
export interface GetChannelResponse {
  /**
   * The current state of the channel. The state is one of the following values:
   *
   * - `active` – The channel is operating normally.
   * - `failing` – The channel can't commit rows to the table because of an error that requires your action. For details, see `errorCode`
   *   and `errorMessage`.
   *
   * @public
   */
  state: ChannelState | undefined;

  /**
   * The approximate number of rows that the channel has buffered and not yet committed to the table.
   *
   * @public
   */
  approximateNumberOfBufferedRows: number | undefined;

  /**
   * The code of the error that's blocking the channel from committing buffered rows to the table. For how to fix each error, see
   * `ChannelErrorCode`. `GetChannel` returns this value only when `state` is `failing`.
   *
   * @public
   */
  errorCode?: ChannelErrorCode | undefined;

  /**
   * A message that describes the error in `errorCode`. `GetChannel` returns this value only together with `errorCode`.
   *
   * @public
   */
  errorMessage?: string | undefined;
}

/**
 * @public
 */
export interface GetNamespaceRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The name of the namespace.
   *
   * @public
   */
  namespace: string | undefined;
}

/**
 * @public
 */
export interface GetNamespaceResponse {
  /**
   * The name of the namespace.
   *
   * @public
   */
  namespace: string[] | undefined;

  /**
   * The date and time the namespace was created at.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The ID of the account that created the namespace.
   *
   * @public
   */
  createdBy: string | undefined;

  /**
   * The ID of the account that owns the namespcace.
   *
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The unique identifier of the namespace.
   *
   * @public
   */
  namespaceId?: string | undefined;

  /**
   * The unique identifier of the table bucket containing this namespace.
   *
   * @public
   */
  tableBucketId?: string | undefined;
}

/**
 * @public
 */
export interface GetStorageLensConfigurationRequest {
  /**
   * The ID of the S3 Storage Lens configuration.
   *
   * @public
   */
  storageLensId: string | undefined;
}

/**
 * The Amazon Web Services organization for an organization-level S3 Storage Lens configuration.
 *
 * @public
 */
export interface StorageLensAwsOrg {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services organization that your account belongs to, such as
   * `arn:aws:organizations::111122223333:organization/o-exampleorgid`.
   *
   * @public
   */
  arn?: string | undefined;
}

/**
 * Specifies whether an S3 Storage Lens feature, such as publishing metrics to Amazon CloudWatch, is enabled.
 *
 * @public
 */
export interface StorageLensConfigurationItem {
  /**
   * Specifies whether the feature is enabled.
   *
   * @public
   */
  isEnabled: boolean | undefined;
}

/**
 * A general purpose bucket that S3 Storage Lens exports daily metrics files to. The bucket policy must allow S3 Storage Lens for Tables
 * to write the export files to the bucket.
 *
 * @public
 */
export interface S3BucketDestination {
  /**
   * The format of the export files.
   *
   * @public
   */
  format: StorageLensOutputFormat | undefined;

  /**
   * The schema version of the export files.
   *
   * @public
   */
  outputSchemaVersion: StorageLensOutputSchemaVersion | undefined;

  /**
   * The ID of the account that owns the bucket.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the bucket, such as `arn:aws:s3:::amzn-s3-demo-bucket`.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The prefix in the bucket where S3 Storage Lens delivers the export files.
   *
   * @public
   */
  prefix?: string | undefined;

  /**
   * The server-side encryption for the export files. To use SSE-KMS, set `sseAlgorithm` to `aws:kms` and specify `kmsKeyArn`. The KMS key
   * must be in the same Region as the configuration.
   *
   * @public
   */
  encryption?: EncryptionConfiguration | undefined;
}

/**
 * Configures S3 Storage Lens to export metrics to read-only Apache Iceberg tables in the Amazon Web Services managed table bucket
 * `aws-s3` in your account. This stores your metrics in a structured, queryable table format.
 *
 * @public
 */
export interface StorageLensTableDestination {
  /**
   * Specifies whether the export to tables is enabled. When set to `true`, S3 Storage Lens exports metrics to tables in addition to any
   * other destinations that you configure.
   *
   * @public
   */
  isEnabled: boolean | undefined;

  /**
   * The server-side encryption for the tables that S3 Storage Lens exports metrics to. To use SSE-KMS, set `sseAlgorithm` to `aws:kms` and
   * specify `kmsKeyArn`. The KMS key must be in the same Region as the configuration. After S3 Storage Lens creates the tables, you can't
   * change their encryption.
   *
   * @public
   */
  encryption?: EncryptionConfiguration | undefined;
}

/**
 * The properties of your S3 Storage Lens metrics export, including the destinations, schema, and format. You must specify at least one
 * destination.
 *
 * @public
 */
export interface StorageLensDataExport {
  /**
   * Specifies whether S3 Storage Lens publishes metrics to Amazon CloudWatch.
   *
   * @public
   */
  cloudWatchMetrics?: StorageLensConfigurationItem | undefined;

  /**
   * The general purpose bucket that S3 Storage Lens exports metrics files to.
   *
   * @public
   */
  s3BucketDestination?: S3BucketDestination | undefined;

  /**
   * Specifies whether S3 Storage Lens exports metrics to read-only tables in the Amazon Web Services managed table bucket `aws-s3`.
   *
   * @public
   */
  storageLensTableDestination?: StorageLensTableDestination | undefined;
}

/**
 * The table buckets and Regions that an S3 Storage Lens configuration includes or excludes.
 *
 * @public
 */
export interface StorageLensScope {
  /**
   * The Amazon Resource Names (ARNs) of the table buckets, up to 50.
   *
   * @public
   */
  tableBuckets?: string[] | undefined;

  /**
   * The Regions, such as `us-east-1`, up to 50. A configuration can report on table buckets in Regions other than its home Region.
   *
   * @public
   */
  regions?: string[] | undefined;
}

/**
 * An Amazon S3 Storage Lens for Tables configuration.
 *
 * @public
 */
export interface StorageLensConfiguration {
  /**
   * The ID of the S3 Storage Lens configuration. In a `PutStorageLensConfiguration` request, it must match `storageLensId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The metrics categories that S3 Storage Lens collects advanced metrics for. Every configuration includes the basic storage metrics.
   * Advanced metrics are optional and incur charges. To collect only the basic storage metrics, specify an empty list. Each category can
   * appear in the list only once. Valid values:
   *
   * - `StorageMetrics` - How much data your tables store, such as meterable bytes and file counts by Apache Iceberg file type (data files,
   *   delete files, metadata files, and manifest files), and each table's maintenance settings. Specify this category to collect the
   *   advanced storage metrics in addition to the basic storage metrics.
   * - `ActivityMetrics` - How your tables are accessed, such as request counts by request type, bytes uploaded and downloaded, error counts
   *   by status code, and request latency.
   * - `MaintenanceMetrics` - What managed table maintenance did, such as the outcomes of compaction, unreferenced file removal, and
   *   snapshot expiration, including the files that each operation removed and any errors that occurred.
   *
   * @public
   */
  advancedMetricsCategories: StorageLensMetricsCategoryType[] | undefined;

  /**
   * The table buckets and Regions to include in the configuration. You can specify `include` or `exclude`, but not both. If you specify
   * `include`, it must contain at least one table bucket or Region.
   *
   * @public
   */
  include?: StorageLensScope | undefined;

  /**
   * The table buckets and Regions to exclude from the configuration. You can specify `include` or `exclude`, but not both. If you specify
   * `exclude`, it must contain at least one table bucket or Region.
   *
   * @public
   */
  exclude?: StorageLensScope | undefined;

  /**
   * The properties of your S3 Storage Lens metrics export, including the destinations, schema, and format. If you specify `dataExport`, you
   * must specify at least one destination.
   *
   * @public
   */
  dataExport?: StorageLensDataExport | undefined;

  /**
   * Specifies whether the S3 Storage Lens configuration is enabled.
   *
   * @public
   */
  isEnabled: boolean | undefined;

  /**
   * The Amazon Web Services organization for an organization-level configuration. To create an organization-level configuration, you must
   * send the request from the organization's management account or from a delegated administrator account for S3 Storage Lens, and trusted
   * access for S3 Storage Lens must be enabled in Amazon Web Services Organizations. An organization-level configuration can't include or
   * exclude specific table buckets.
   *
   * @public
   */
  awsOrg?: StorageLensAwsOrg | undefined;

  /**
   * The Amazon Resource Name (ARN) of the S3 Storage Lens configuration, such as
   * `arn:aws:s3tables:us-east-1:111122223333:storage-lens/example-configuration`. This property is read-only. S3 Storage Lens ignores it in
   * a `PutStorageLensConfiguration` request.
   *
   * @public
   */
  storageLensArn?: string | undefined;
}

/**
 * @public
 */
export interface GetStorageLensConfigurationResponse {
  /**
   * The S3 Storage Lens configuration.
   *
   * @public
   */
  storageLensConfiguration: StorageLensConfiguration | undefined;
}

/**
 * @public
 */
export interface GetTableRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket associated with the table.
   *
   * @public
   */
  tableBucketARN?: string | undefined;

  /**
   * The name of the namespace the table is associated with.
   *
   * @public
   */
  namespace?: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableArn?: string | undefined;
}

/**
 * Contains information about the source of a replicated table.
 *
 * @public
 */
export interface ReplicationInformation {
  /**
   * The Amazon Resource Name (ARN) of the source table from which this table is replicated.
   *
   * @public
   */
  sourceTableARN: string | undefined;
}

/**
 * Contains information about tables that are managed by S3 Tables, including replication information for replica tables.
 *
 * @public
 */
export interface ManagedTableInformation {
  /**
   * If this table is a replica, contains information about the source table from which it is replicated.
   *
   * @public
   */
  replicationInformation?: ReplicationInformation | undefined;
}

/**
 * @public
 */
export interface GetTableResponse {
  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of the table.
   *
   * @public
   */
  type: TableType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string[] | undefined;

  /**
   * The unique identifier of the namespace containing this table.
   *
   * @public
   */
  namespaceId?: string | undefined;

  /**
   * The version token of the table.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The metadata location of the table.
   *
   * @public
   */
  metadataLocation?: string | undefined;

  /**
   * The warehouse location of the table.
   *
   * @public
   */
  warehouseLocation: string | undefined;

  /**
   * The date and time the table bucket was created at.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The ID of the account that created the table.
   *
   * @public
   */
  createdBy: string | undefined;

  /**
   * The service that manages the table.
   *
   * @public
   */
  managedByService?: string | undefined;

  /**
   * The date and time the table was last modified on.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The ID of the account that last modified the table.
   *
   * @public
   */
  modifiedBy: string | undefined;

  /**
   * The ID of the account that owns the table.
   *
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The format of the table.
   *
   * @public
   */
  format: OpenTableFormat | undefined;

  /**
   * The unique identifier of the table bucket containing this table.
   *
   * @public
   */
  tableBucketId?: string | undefined;

  /**
   * If this table is managed by S3 Tables, contains additional information such as replication details.
   *
   * @public
   */
  managedTableInformation?: ManagedTableInformation | undefined;
}

/**
 * @public
 */
export interface GetTableBucketRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface GetTableBucketResponse {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the table bucket
   *
   * @public
   */
  name: string | undefined;

  /**
   * The ID of the account that owns the table bucket.
   *
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The date and time the table bucket was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The unique identifier of the table bucket.
   *
   * @public
   */
  tableBucketId?: string | undefined;

  /**
   * The type of the table bucket.
   *
   * @public
   */
  type?: TableBucketType | undefined;
}

/**
 * @public
 */
export interface GetTableBucketEncryptionRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface GetTableBucketEncryptionResponse {
  /**
   * The encryption configuration for the table bucket.
   *
   * @public
   */
  encryptionConfiguration: EncryptionConfiguration | undefined;
}

/**
 * @public
 */
export interface GetTableBucketLoggingRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * Amazon S3 keys for log objects are partitioned in the following format:
 * `[targetPrefix][SourceAccountId]/[SourceRegion]/[SourceTableBucket]/[YYYY]/[MM]/[DD]/[YYYY]-[MM]-[DD]-[hh]-[mm]-[ss]-[UniqueString]`
 *
 * @public
 */
export interface PartitionedPrefix {
  /**
   * The date to use for the log object key partitions. Valid values are `EventTime`, the time that the requests in the log were made, and
   * `DeliveryTime`, the time that the log was delivered.
   *
   * @public
   */
  partitionDateSource: PartitionDateSource | undefined;
}

/**
 * The key format of the log objects. Only `partitionedPrefix` is supported.
 *
 * @public
 */
export interface TargetObjectKeyFormat {
  /**
   * Partitions log object keys by date.
   *
   * @public
   */
  partitionedPrefix: PartitionedPrefix | undefined;
}

/**
 * Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a table bucket.
 *
 * @public
 */
export interface LoggingEnabled {
  /**
   * The name of the general purpose bucket that logs are delivered to. The bucket must be in the same Amazon Web Services Region and owned
   * by the same Amazon Web Services account as the table bucket. The bucket can't use SSE-KMS or DSSE-KMS default encryption, can't have S3
   * Object Lock enabled, and can't have Requester Pays enabled. You can deliver logs from multiple table buckets to the same target bucket.
   * In this case, choose a different `targetPrefix` for each table bucket so that you can tell their log objects apart.
   *
   * @public
   */
  targetBucket: string | undefined;

  /**
   * The prefix for the keys of the log objects that are delivered to the target bucket.
   *
   * @public
   */
  targetPrefix: string | undefined;

  /**
   * The key format of the log objects. Log object keys are always partitioned by date.
   *
   * @public
   */
  targetObjectKeyFormat: TargetObjectKeyFormat | undefined;
}

/**
 * The server access logging status of a table bucket. To enable logging, specify `loggingEnabled`. To disable logging, specify an empty
 * `TableBucketLoggingStatus`.
 *
 * @public
 */
export interface TableBucketLoggingStatus {
  /**
   * Where logs for the table bucket are delivered and how the log objects are named. Must be populated to enable logging.
   *
   * @public
   */
  loggingEnabled?: LoggingEnabled | undefined;
}

/**
 * @public
 */
export interface GetTableBucketLoggingResponse {
  /**
   * The logging status of the table bucket. If logging is disabled, `loggingEnabled` is absent.
   *
   * @public
   */
  tableBucketLoggingStatus: TableBucketLoggingStatus | undefined;
}

/**
 * @public
 */
export interface GetTableBucketMaintenanceConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket associated with the maintenance configuration.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * Contains details about the unreferenced file removal settings for an Iceberg table bucket.
 *
 * @public
 */
export interface IcebergUnreferencedFileRemovalSettings {
  /**
   * The number of days an object has to be unreferenced before it is marked as non-current.
   *
   * @public
   */
  unreferencedDays?: number | undefined;

  /**
   * The number of days an object has to be non-current before it is deleted.
   *
   * @public
   */
  nonCurrentDays?: number | undefined;
}

/**
 * Contains details about the maintenance settings for the table bucket.
 *
 * @public
 */
export type TableBucketMaintenanceSettings =
  | TableBucketMaintenanceSettings.IcebergUnreferencedFileRemovalMember
  | TableBucketMaintenanceSettings.$UnknownMember;

/**
 * @public
 */
export namespace TableBucketMaintenanceSettings {
  /**
   * The unreferenced file removal settings for the table bucket.
   *
   * @public
   */
  export interface IcebergUnreferencedFileRemovalMember {
    icebergUnreferencedFileRemoval: IcebergUnreferencedFileRemovalSettings;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    icebergUnreferencedFileRemoval?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    icebergUnreferencedFileRemoval: (value: IcebergUnreferencedFileRemovalSettings) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Details about the values that define the maintenance configuration for a table bucket.
 *
 * @public
 */
export interface TableBucketMaintenanceConfigurationValue {
  /**
   * The status of the maintenance configuration.
   *
   * @public
   */
  status?: MaintenanceStatus | undefined;

  /**
   * Contains details about the settings of the maintenance configuration.
   *
   * @public
   */
  settings?: TableBucketMaintenanceSettings | undefined;
}

/**
 * @public
 */
export interface GetTableBucketMaintenanceConfigurationResponse {
  /**
   * The Amazon Resource Name (ARN) of the table bucket associated with the maintenance configuration.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * Details about the maintenance configuration for the table bucket.
   *
   * @public
   */
  configuration: Partial<Record<TableBucketMaintenanceType, TableBucketMaintenanceConfigurationValue>> | undefined;
}

/**
 * @public
 */
export interface GetTableBucketMetricsConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface GetTableBucketMetricsConfigurationResponse {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The unique identifier of the metrics configuration.
   *
   * @public
   */
  id?: string | undefined;
}

/**
 * @public
 */
export interface GetTableBucketPolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface GetTableBucketPolicyResponse {
  /**
   * The `JSON` that defines the policy.
   *
   * @public
   */
  resourcePolicy: string | undefined;
}

/**
 * @public
 */
export interface GetTableBucketReplicationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * Specifies the replication metrics configuration for a destination. For more information, see [Using S3 Tables replication
 * metrics](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-replication-metrics.html) in the *Amazon Simple Storage
 * Service User Guide*.
 *
 * @public
 */
export interface ReplicationMetrics {
  /**
   * The status of the replication metrics configuration. Valid values:
   *
   * - `enabled` – S3 Tables publishes replication metrics for the destination.
   * - `disabled` – S3 Tables doesn't publish replication metrics for the destination.
   *
   * @public
   */
  status: ReplicationMetricsStatus | undefined;
}

/**
 * Specifies a destination table bucket for replication.
 *
 * @public
 */
export interface ReplicationDestination {
  /**
   * The Amazon Resource Name (ARN) of the destination table bucket where tables will be replicated.
   *
   * @public
   */
  destinationTableBucketARN: string | undefined;

  /**
   * The replication metrics configuration for a destination. If you don't specify `metrics`, Amazon S3 Tables doesn't publish replication
   * metrics for the destination.
   *
   * @public
   */
  metrics?: ReplicationMetrics | undefined;
}

/**
 * Defines a rule for replicating tables from a source table bucket to one or more destination table buckets.
 *
 * @public
 */
export interface TableBucketReplicationRule {
  /**
   * An array of destination table buckets where tables should be replicated.
   *
   * @public
   */
  destinations: ReplicationDestination[] | undefined;
}

/**
 * The replication configuration for a table bucket. This configuration defines how tables in the source bucket are replicated to
 * destination table buckets, including the IAM role used for replication.
 *
 * @public
 */
export interface TableBucketReplicationConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the IAM role that S3 Tables assumes to replicate tables on your behalf.
   *
   * @public
   */
  role: string | undefined;

  /**
   * An array of replication rules that define which tables to replicate and where to replicate them.
   *
   * @public
   */
  rules: TableBucketReplicationRule[] | undefined;
}

/**
 * @public
 */
export interface GetTableBucketReplicationResponse {
  /**
   * A version token that represents the current state of the replication configuration. Use this token when updating the configuration to
   * ensure consistency.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The replication configuration for the table bucket, including the IAM role and replication rules.
   *
   * @public
   */
  configuration: TableBucketReplicationConfiguration | undefined;
}

/**
 * @public
 */
export interface GetTableBucketStorageClassRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface GetTableBucketStorageClassResponse {
  /**
   * The storage class configuration for the table bucket.
   *
   * @public
   */
  storageClassConfiguration: StorageClassConfiguration | undefined;
}

/**
 * @public
 */
export interface GetTableEncryptionRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket containing the table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetTableEncryptionResponse {
  /**
   * The encryption configuration for the table.
   *
   * @public
   */
  encryptionConfiguration: EncryptionConfiguration | undefined;
}

/**
 * @public
 */
export interface GetTableMaintenanceConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * Contains details about the compaction settings for an Iceberg table.
 *
 * @public
 */
export interface IcebergCompactionSettings {
  /**
   * The target file size for the table in MB.
   *
   * @public
   */
  targetFileSizeMB?: number | undefined;

  /**
   * The compaction strategy to use for the table. This determines how files are selected and combined during compaction operations.
   *
   * @public
   */
  strategy?: IcebergCompactionStrategy | undefined;
}

/**
 * Contains details about the snapshot management settings for an Iceberg table. The oldest snapshot expires when its age exceeds the
 * `maxSnapshotAgeHours` and the total number of snapshots exceeds the value for the minimum number of snapshots to keep
 * `minSnapshotsToKeep`.
 *
 * @public
 */
export interface IcebergSnapshotManagementSettings {
  /**
   * The minimum number of snapshots to keep.
   *
   * @public
   */
  minSnapshotsToKeep?: number | undefined;

  /**
   * The maximum age of a snapshot before it can be expired.
   *
   * @public
   */
  maxSnapshotAgeHours?: number | undefined;
}

/**
 * Contains details about maintenance settings for the table.
 *
 * @public
 */
export type TableMaintenanceSettings =
  | TableMaintenanceSettings.IcebergCompactionMember
  | TableMaintenanceSettings.IcebergSnapshotManagementMember
  | TableMaintenanceSettings.$UnknownMember;

/**
 * @public
 */
export namespace TableMaintenanceSettings {
  /**
   * Contains details about the Iceberg compaction settings for the table.
   *
   * @public
   */
  export interface IcebergCompactionMember {
    icebergCompaction: IcebergCompactionSettings;
    icebergSnapshotManagement?: never;
    $unknown?: never;
  }

  /**
   * Contains details about the Iceberg snapshot management settings for the table.
   *
   * @public
   */
  export interface IcebergSnapshotManagementMember {
    icebergCompaction?: never;
    icebergSnapshotManagement: IcebergSnapshotManagementSettings;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    icebergCompaction?: never;
    icebergSnapshotManagement?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    icebergCompaction: (value: IcebergCompactionSettings) => T;
    icebergSnapshotManagement: (value: IcebergSnapshotManagementSettings) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The values that define a maintenance configuration for a table.
 *
 * @public
 */
export interface TableMaintenanceConfigurationValue {
  /**
   * The status of the maintenance configuration.
   *
   * @public
   */
  status?: MaintenanceStatus | undefined;

  /**
   * Contains details about the settings for the maintenance configuration.
   *
   * @public
   */
  settings?: TableMaintenanceSettings | undefined;
}

/**
 * @public
 */
export interface GetTableMaintenanceConfigurationResponse {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * Details about the maintenance configuration for the table bucket.
   *
   * @public
   */
  configuration: Partial<Record<TableMaintenanceType, TableMaintenanceConfigurationValue>> | undefined;
}

/**
 * @public
 */
export interface GetTableMaintenanceJobStatusRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The name of the namespace the table is associated with.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table containing the maintenance job status you want to check.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * Details about the status of a maintenance job.
 *
 * @public
 */
export interface TableMaintenanceJobStatusValue {
  /**
   * The status of the job.
   *
   * @public
   */
  status: JobStatus | undefined;

  /**
   * The date and time that the maintenance job was last run.
   *
   * @public
   */
  lastRunTimestamp?: Date | undefined;

  /**
   * The failure message of a failed job.
   *
   * @public
   */
  failureMessage?: string | undefined;
}

/**
 * @public
 */
export interface GetTableMaintenanceJobStatusResponse {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * The status of the maintenance job.
   *
   * @public
   */
  status: Partial<Record<TableMaintenanceJobType, TableMaintenanceJobStatusValue>> | undefined;
}

/**
 * @public
 */
export interface GetTableMetadataLocationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace of the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetTableMetadataLocationResponse {
  /**
   * The version token.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The metadata location.
   *
   * @public
   */
  metadataLocation?: string | undefined;

  /**
   * The warehouse location.
   *
   * @public
   */
  warehouseLocation: string | undefined;
}

/**
 * @public
 */
export interface GetTableMigrationRequest {
  /**
   * The ID of the migration to get. Specify either `migrationId` or `tableARN`, not both.
   *
   * @public
   */
  migrationId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination table. Gets the table's most recent migration. Specify either `tableARN` or
   * `migrationId`, not both.
   *
   * @public
   */
  tableARN?: string | undefined;
}

/**
 * The reason that a migration failed: a code and, when there is one, the resource or reason it applies to. This value is returned only
 * when the migration is in the `failed` state.
 *
 * @public
 */
export interface MigrationFailureReason {
  /**
   * The failure code. It names the cause or the report that lists the findings. Valid values:
   *
   * - `rolePermissions` - S3 Tables couldn't assume the migration role, or the role doesn't have a permission that the migration needs.
   *   `detail` is the role ARN.
   * - `sourcePermissions` - The migration role couldn't read the Amazon Web Services Glue table or the source objects. `detail` names the
   *   table (`database.table`) or the source bucket.
   * - `destinationPermissions` - The migration role couldn't write to the table bucket, the destination table or the report bucket.
   *   `detail` names the destination table or the bucket.
   * - `resourceNotFound` - A resource that you specified doesn't exist, such as the Amazon Web Services Glue table, the source bucket, or
   *   the report bucket. `detail` names it.
   * - `sourceNotSupported` - The source table can't be migrated, for example because it is empty, has too many objects, or has columns or
   *   partitions that can't be migrated. The table compatibility report lists the findings.
   * - `tableCompatibilityReport` - The migration couldn't create the destination table, for example because a table with that name was
   *   created while the migration ran, or the KMS key can't be used. For a sync, the destination table changed after the previous
   *   migration. The table compatibility report lists the finding.
   * - `objectCompatibilityReport` - Some source objects can't be migrated, for example because they are archived, or because they were
   *   overwritten after an earlier migration migrated them. The object compatibility report lists them.
   * - `objectMigrationReport` - Some source objects failed to migrate. The object migration report lists them and the cause for each.
   * - `reportBucketNotSupported` - The report bucket can't receive the migration's reports, for example because it is in a different Region
   *   than the table bucket.
   * - `internalError` - S3 Tables encountered an internal error. Retry the migration, and contact Amazon Web Services Support if the error
   *   persists. A migration that waits in the `pendingReview` state for more than 30 days also fails with this code.
   *
   * @public
   */
  code: MigrationFailureCode | undefined;

  /**
   * The resource that the failure applies to, such as the role ARN, the Amazon Web Services Glue table (`database.table`) or a bucket. For
   * `sourceNotSupported`, the reason that the source isn't supported, such as `EMPTY_TABLE`. This value isn't returned for the report codes
   * or for `internalError`.
   *
   * @public
   */
  detail?: string | undefined;
}

/**
 * A report of a migration: the prefix it is written under and, once it is written, its key, its checksum and, for the compatibility
 * reports, the number of blocking findings in each category.
 *
 * @public
 */
export interface ReportOverview {
  /**
   * The key prefix that the report is written under.
   *
   * @public
   */
  prefix?: string | undefined;

  /**
   * The key of the report object in the bucket. For the object compatibility and object migration reports, this is the report's manifest;
   * for the table compatibility report, it is the report itself. This value is returned after the migration writes the report. A migration
   * doesn't always write every report. For example, a migration that fails during planning doesn't write the object migration report.
   *
   * @public
   */
  key?: string | undefined;

  /**
   * The Base64-encoded CRC64NVME checksum of the object that `key` names. For a report that has a manifest, the manifest lists the checksum
   * of each report file. This value is returned after the migration writes the report.
   *
   * @public
   */
  checksumCRC64NVME?: string | undefined;

  /**
   * For the compatibility reports, the number of blocking findings in each category. The object compatibility report counts each blocked
   * object once, under its most severe finding. Categories with no blocking findings are left out.
   *
   * @public
   */
  invalidFindings?: Partial<Record<FindingCategory, number>> | undefined;
}

/**
 * Where a migration writes its reports, and the location of each report once it is written.
 *
 * @public
 */
export interface MigrationOutputOverview {
  /**
   * The Amazon Resource Name (ARN) of the general purpose bucket that the migration writes every report to.
   *
   * @public
   */
  bucket: string | undefined;

  /**
   * The table compatibility report: the sample object that the schema is inferred from, the table-level findings, and one row for each
   * destination column with its type change and how the migration policies apply to it. The migration writes it when planning finishes,
   * before any data migrates. If planning fails, the report might not be written.
   *
   * @public
   */
  tableCompatibilityReport: ReportOverview | undefined;

  /**
   * The object compatibility report: one row for each source object under the source table's location, with whether the migration includes
   * the object and its most severe finding. The migration writes it when planning finishes. If planning fails, the report might not be
   * written.
   *
   * @public
   */
  objectCompatibilityReport: ReportOverview | undefined;

  /**
   * The object migration report: one row for each source object that the migration tried to migrate, with whether it migrated, how it was
   * transformed, and why it failed. The migration writes it once, when the migration ends. It isn't written if planning fails or if a sync
   * has nothing to migrate.
   *
   * @public
   */
  objectMigrationReport: ReportOverview | undefined;
}

/**
 * The number of source objects that migrated, failed or are pending. For a sync, the counts can include objects that earlier migrations
 * migrated. The counts are set when planning finishes and updated when the migration ends.
 *
 * @public
 */
export interface MigrationStats {
  /**
   * The number of source objects whose data the migration wrote to the destination table. Migrated data can be queried after the migration
   * commits it. If the migration fails or is cancelled, some migrated objects might not be committed.
   *
   * @public
   */
  objectsMigrated?: number | undefined;

  /**
   * The number of source objects that didn't migrate, because they failed or because another object, such as an object in the same
   * partition, failed. The object migration report lists the cause for each object.
   *
   * @public
   */
  objectsFailedMigration?: number | undefined;

  /**
   * The number of source objects that haven't migrated or failed yet. When a migration fails or is cancelled, these are the objects that it
   * didn't migrate.
   *
   * @public
   */
  objectsPendingMigration?: number | undefined;
}

/**
 * Statistics about the source and the partitions in a migration.
 *
 * @public
 */
export interface PlanningStats {
  /**
   * The number of source objects that the migration found under the source table's location, whether or not it migrates them. The object
   * compatibility report has one row for each.
   *
   * @public
   */
  objectsScanned?: number | undefined;

  /**
   * The number of source objects in the migration. For a start, these are the source objects in the Amazon Web Services Glue table's
   * partitions, or under the table's location if the table isn't partitioned. For a sync, these are all the source objects of the table
   * after the sync, including objects that earlier migrations migrated.
   *
   * @public
   */
  objectsPlanned?: number | undefined;

  /**
   * The number of partitions in the destination table after this migration, or 0 if the source table isn't partitioned. This value is
   * returned when planning produces a valid plan.
   *
   * @public
   */
  partitionCount?: number | undefined;
}

/**
 * An Amazon Web Services Glue Data Catalog table to migrate. The table must be an external Apache Hive table whose data is stored as
 * Parquet in a general purpose bucket in the same account and Region as the table bucket. Views, transactional (ACID) tables, tables in
 * an open table format such as Apache Iceberg, and tables registered with Amazon Web Services Lake Formation can't be migrated. If the
 * table can't be migrated, the migration fails, and the table compatibility report lists the reason.
 *
 * @public
 */
export interface GlueTableSource {
  /**
   * The ID of the Data Catalog that contains the table. It must be your account ID.
   *
   * @public
   */
  catalogId: string | undefined;

  /**
   * The name of the database that contains the table.
   *
   * @public
   */
  databaseName: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  tableName: string | undefined;
}

/**
 * The source to migrate from. Set exactly one member, and set `sourceType` to match it.
 *
 * @public
 */
export type SourceConfiguration =
  | SourceConfiguration.GlueTableMember
  | SourceConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace SourceConfiguration {
  /**
   * An Amazon Web Services Glue Data Catalog table to migrate. The table must be an external Apache Hive table whose data is stored as
   * Parquet in a general purpose bucket in the same account and Region as the table bucket. Views, transactional (ACID) tables, tables in
   * an open table format such as Apache Iceberg, and tables registered with Amazon Web Services Lake Formation can't be migrated. If the
   * table can't be migrated, the migration fails, and the table compatibility report lists the reason.
   *
   * @public
   */
  export interface GlueTableMember {
    glueTable: GlueTableSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    glueTable?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    glueTable: (value: GlueTableSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetTableMigrationResponse {
  /**
   * The ID of the migration.
   *
   * @public
   */
  migrationId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the table bucket that contains the destination table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace of the destination table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination table, once the migration creates it.
   *
   * @public
   */
  tableARN?: string | undefined;

  /**
   * The name of the destination table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of the migration. Valid values:
   *
   * - `start` - A migration that `StartTableMigration` started.
   * - `sync` - A migration that `SyncTableMigration` started.
   *
   * @public
   */
  type: MigrationType | undefined;

  /**
   * The state of the migration. Valid values:
   *
   * - `new` - S3 Tables accepted the request.
   * - `planning` - The migration is checking the source table, its objects and the destination for compatibility, and writing the
   *   compatibility reports.
   * - `pendingReview` - Planning finished, and the migration waits for you to continue or cancel it with `UpdateTableMigration`.
   * - `queued` - The migration is waiting to start migrating data.
   * - `migrating` - The migration is running the plan from the `planning` state: it copies data and commits it to the destination table. A
   *   migration reaches this state only if `hasValidPlan` is `true`.
   * - `succeeded` - Every planned object migrated.
   * - `failed` - The migration failed. Check `failureReason` for the cause.
   * - `cancelling` - You cancelled the migration, and it is finishing the work in progress.
   * - `cancelled` - The migration is cancelled.
   *
   * A migration ends in the `succeeded`, `failed` or `cancelled` state. You can cancel it until it ends.
   *
   * @public
   */
  state: MigrationState | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that the migration uses.
   *
   * @public
   */
  roleARN: string | undefined;

  /**
   * A Boolean value that specifies whether the migration waits in the `pendingReview` state, so that you can review the compatibility
   * reports before it migrates any data.
   *
   * @public
   */
  reviewMigrationPlan: boolean | undefined;

  /**
   * A Boolean value that specifies whether planning produced a plan that the migration can run. If planning hasn't finished, this value
   * isn't returned.
   *
   * @public
   */
  hasValidPlan?: boolean | undefined;

  /**
   * The date and time that the migration was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time that the migration's state last changed.
   *
   * @public
   */
  stateUpdatedAt: Date | undefined;

  /**
   * The reason that the migration failed. The code names the cause, such as a migration role that S3 Tables can't assume or an Amazon Web
   * Services Glue table that doesn't exist, or the report that lists the findings. This value is returned only when the migration is in the
   * `failed` state.
   *
   * @public
   */
  failureReason?: MigrationFailureReason | undefined;

  /**
   * Statistics about the source and the partitions in the migration. This value is returned after planning finishes.
   *
   * @public
   */
  planningStats?: PlanningStats | undefined;

  /**
   * The number of objects that migrated, failed or are pending. These counts are set when planning finishes and updated when the migration
   * ends.
   *
   * @public
   */
  migrationStats?: MigrationStats | undefined;

  /**
   * The type of the migration's source.
   *
   * @public
   */
  sourceType: MigrationSourceType | undefined;

  /**
   * The source table of the migration.
   *
   * @public
   */
  source: SourceConfiguration | undefined;

  /**
   * The maintenance settings and migration policies for the destination table.
   *
   * @public
   */
  dataMigration: DataMigrationOverview | undefined;

  /**
   * The bucket and prefixes for the migration's reports, and the location of each report once it is written.
   *
   * @public
   */
  migrationOutput: MigrationOutputOverview | undefined;
}

/**
 * @public
 */
export interface GetTablePolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket that contains the table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetTablePolicyResponse {
  /**
   * The `JSON` that defines the policy.
   *
   * @public
   */
  resourcePolicy: string | undefined;
}

/**
 * @public
 */
export interface GetTableRecordExpirationConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableArn: string | undefined;
}

/**
 * The record expiration setting that specifies when records expire and are automatically removed from a table.
 *
 * @public
 */
export interface TableRecordExpirationSettings {
  /**
   * If you enable record expiration for a table, you can specify the number of days to retain your table records. For example, to retain
   * your table records for one year, set this value to `365`.
   *
   * @public
   */
  days?: number | undefined;
}

/**
 * The expiration configuration settings for records in a table, and the status of the configuration. If the status of the configuration
 * is enabled, records expire and are automatically removed after the number of days specified in the record expiration settings for the
 * table.
 *
 * @public
 */
export interface TableRecordExpirationConfigurationValue {
  /**
   * The status of the expiration settings for records in the table.
   *
   * @public
   */
  status?: TableRecordExpirationStatus | undefined;

  /**
   * The expiration settings for records in the table.
   *
   * @public
   */
  settings?: TableRecordExpirationSettings | undefined;
}

/**
 * @public
 */
export interface GetTableRecordExpirationConfigurationResponse {
  /**
   * The record expiration configuration for the table, including the status and retention settings.
   *
   * @public
   */
  configuration: TableRecordExpirationConfigurationValue | undefined;
}

/**
 * @public
 */
export interface GetTableRecordExpirationJobStatusRequest {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableArn: string | undefined;
}

/**
 * Provides metrics for the record expiration job that most recently ran for a table. The metrics provide insight into the amount of data
 * that was removed when the job ran.
 *
 * @public
 */
export interface TableRecordExpirationJobMetrics {
  /**
   * The total number of data files that were removed when the job ran.
   *
   * @public
   */
  deletedDataFiles?: number | undefined;

  /**
   * The total number of records that were removed when the job ran.
   *
   * @public
   */
  deletedRecords?: number | undefined;

  /**
   * The total size (in bytes) of the data files that were removed when the job ran.
   *
   * @public
   */
  removedFilesSize?: number | undefined;
}

/**
 * @public
 */
export interface GetTableRecordExpirationJobStatusResponse {
  /**
   * The current status of the most recent expiration job.
   *
   * @public
   */
  status: TableRecordExpirationJobStatus | undefined;

  /**
   * The timestamp when the expiration job was last executed.
   *
   * @public
   */
  lastRunTimestamp?: Date | undefined;

  /**
   * If the job failed, this field contains an error message describing the failure reason.
   *
   * @public
   */
  failureMessage?: string | undefined;

  /**
   * Metrics about the most recent expiration job execution, including the number of records and files deleted.
   *
   * @public
   */
  metrics?: TableRecordExpirationJobMetrics | undefined;
}

/**
 * @public
 */
export interface GetTableReplicationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableArn: string | undefined;
}

/**
 * Defines a rule for replicating a table to one or more destination tables.
 *
 * @public
 */
export interface TableReplicationRule {
  /**
   * An array of destination table buckets where this table should be replicated.
   *
   * @public
   */
  destinations: ReplicationDestination[] | undefined;
}

/**
 * The replication configuration for an individual table. This configuration defines how the table is replicated to destination tables.
 *
 * @public
 */
export interface TableReplicationConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the IAM role that S3 Tables assumes to replicate the table on your behalf.
   *
   * @public
   */
  role: string | undefined;

  /**
   * An array of replication rules that define where this table should be replicated.
   *
   * @public
   */
  rules: TableReplicationRule[] | undefined;
}

/**
 * @public
 */
export interface GetTableReplicationResponse {
  /**
   * A version token that represents the current state of the table's replication configuration. Use this token when updating the
   * configuration to ensure consistency.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The replication configuration for the table, including the IAM role and replication rules.
   *
   * @public
   */
  configuration: TableReplicationConfiguration | undefined;
}

/**
 * @public
 */
export interface GetTableReplicationStatusRequest {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableArn: string | undefined;
}

/**
 * Contains information about the most recent successful replication update to a destination.
 *
 * @public
 */
export interface LastSuccessfulReplicatedUpdate {
  /**
   * The S3 location of the metadata that was successfully replicated.
   *
   * @public
   */
  metadataLocation: string | undefined;

  /**
   * The timestamp when the replication update completed successfully.
   *
   * @public
   */
  timestamp: Date | undefined;
}

/**
 * Contains status information for a replication destination, including the current replication state, last successful update, and any
 * error messages.
 *
 * @public
 */
export interface ReplicationDestinationStatusModel {
  /**
   * The current status of replication to this destination.
   *
   * @public
   */
  replicationStatus: ReplicationStatus | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination table bucket.
   *
   * @public
   */
  destinationTableBucketArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination table.
   *
   * @public
   */
  destinationTableArn?: string | undefined;

  /**
   * Information about the most recent successful replication update to this destination.
   *
   * @public
   */
  lastSuccessfulReplicatedUpdate?: LastSuccessfulReplicatedUpdate | undefined;

  /**
   * If replication has failed, this field contains an error message describing the failure reason.
   *
   * @public
   */
  failureMessage?: string | undefined;
}

/**
 * @public
 */
export interface GetTableReplicationStatusResponse {
  /**
   * The Amazon Resource Name (ARN) of the source table being replicated.
   *
   * @public
   */
  sourceTableArn: string | undefined;

  /**
   * An array of status information for each replication destination, including the current state, last successful update, and any error
   * messages.
   *
   * @public
   */
  destinations: ReplicationDestinationStatusModel[] | undefined;
}

/**
 * @public
 */
export interface GetTableStorageClassRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket that contains the table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetTableStorageClassResponse {
  /**
   * The storage class configuration for the table.
   *
   * @public
   */
  storageClassConfiguration: StorageClassConfiguration | undefined;
}

/**
 * @public
 */
export interface ListNamespacesRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The prefix of the namespaces.
   *
   * @public
   */
  prefix?: string | undefined;

  /**
   * `ContinuationToken` indicates to Amazon S3 that the list is being continued on this bucket with a token. `ContinuationToken` is
   * obfuscated and is not a real key. You can use this `ContinuationToken` for pagination of the list results.
   *
   * @public
   */
  continuationToken?: string | undefined;

  /**
   * The maximum number of namespaces to return in the list.
   *
   * @public
   */
  maxNamespaces?: number | undefined;
}

/**
 * Contains details about a namespace.
 *
 * @public
 */
export interface NamespaceSummary {
  /**
   * The name of the namespace.
   *
   * @public
   */
  namespace: string[] | undefined;

  /**
   * The date and time the namespace was created at.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The ID of the account that created the namespace.
   *
   * @public
   */
  createdBy: string | undefined;

  /**
   * The ID of the account that owns the namespace.
   *
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The system-assigned unique identifier for the namespace.
   *
   * @public
   */
  namespaceId?: string | undefined;

  /**
   * The system-assigned unique identifier for the table bucket that contains this namespace.
   *
   * @public
   */
  tableBucketId?: string | undefined;
}

/**
 * @public
 */
export interface ListNamespacesResponse {
  /**
   * A list of namespaces.
   *
   * @public
   */
  namespaces: NamespaceSummary[] | undefined;

  /**
   * The `ContinuationToken` for pagination of the list results.
   *
   * @public
   */
  continuationToken?: string | undefined;
}

/**
 * @public
 */
export interface ListStorageLensConfigurationsRequest {
  /**
   * The `nextToken` from a previous response, to get the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains details about an S3 Storage Lens configuration.
 *
 * @public
 */
export interface StorageLensConfigurationSummary {
  /**
   * The home Region of the S3 Storage Lens configuration. S3 Storage Lens stores the configuration's metrics in this Region.
   *
   * @public
   */
  homeRegion: string | undefined;

  /**
   * The ID of the S3 Storage Lens configuration.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the S3 Storage Lens configuration.
   *
   * @public
   */
  storageLensArn: string | undefined;

  /**
   * Specifies whether the S3 Storage Lens configuration is enabled.
   *
   * @public
   */
  isEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface ListStorageLensConfigurationsResponse {
  /**
   * A token to pass as `nextToken` to get the next page of results. If there are no more results, this value isn't returned.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The S3 Storage Lens configurations.
   *
   * @public
   */
  storageLensConfigurations: StorageLensConfigurationSummary[] | undefined;
}

/**
 * @public
 */
export interface ListTableBucketsRequest {
  /**
   * The prefix of the table buckets.
   *
   * @public
   */
  prefix?: string | undefined;

  /**
   * `ContinuationToken` indicates to Amazon S3 that the list is being continued on this bucket with a token. `ContinuationToken` is
   * obfuscated and is not a real key. You can use this `ContinuationToken` for pagination of the list results.
   *
   * @public
   */
  continuationToken?: string | undefined;

  /**
   * The maximum number of table buckets to return in the list.
   *
   * @public
   */
  maxBuckets?: number | undefined;

  /**
   * The type of table buckets to filter by in the list.
   *
   * @public
   */
  type?: TableBucketType | undefined;
}

/**
 * Contains details about a table bucket.
 *
 * @public
 */
export interface TableBucketSummary {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the table bucket.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The ID of the account that owns the table bucket.
   *
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The date and time the table bucket was created at.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The system-assigned unique identifier for the table bucket.
   *
   * @public
   */
  tableBucketId?: string | undefined;

  /**
   * The type of the table bucket.
   *
   * @public
   */
  type?: TableBucketType | undefined;
}

/**
 * @public
 */
export interface ListTableBucketsResponse {
  /**
   * A list of table buckets.
   *
   * @public
   */
  tableBuckets: TableBucketSummary[] | undefined;

  /**
   * You can use this `ContinuationToken` for pagination of the list results.
   *
   * @public
   */
  continuationToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTableMigrationsRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket to list migrations for.
   *
   * @public
   */
  tableBucketARN?: string | undefined;

  /**
   * The namespace to list migrations for. Requires `tableBucketARN`.
   *
   * @public
   */
  namespace?: string | undefined;

  /**
   * The name of the table to list migrations for. Requires `tableBucketARN` and `namespace`.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the table to list migrations for. The list includes the migrations into this table. To also list
   * migrations into an earlier table of the same name, specify `tableBucketARN`, `namespace` and `name` instead. Specify either `tableARN`
   * or `tableBucketARN`, not both.
   *
   * @public
   */
  tableARN?: string | undefined;

  /**
   * The state to filter the list by. For the valid values, see the `state` member of `GetTableMigration`.
   *
   * @public
   */
  state?: MigrationState | undefined;

  /**
   * The `hasValidPlan` value to filter the list by. Whichever value you specify, `ListTableMigrations` lists a migration only after
   * planning records a result.
   *
   * @public
   */
  hasValidPlan?: boolean | undefined;

  /**
   * The maximum number of migrations to return, from 1 to 1,000. If you don't specify a value, the default is 100.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The `nextToken` from a previous response, to get the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a migration.
 *
 * @public
 */
export interface MigrationSummary {
  /**
   * The ID of the migration.
   *
   * @public
   */
  migrationId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the table bucket that contains the destination table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace of the destination table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination table, once the migration creates it.
   *
   * @public
   */
  tableARN?: string | undefined;

  /**
   * The name of the destination table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of the migration. Valid values:
   *
   * - `start` - A migration that `StartTableMigration` started.
   * - `sync` - A migration that `SyncTableMigration` started.
   *
   * @public
   */
  type: MigrationType | undefined;

  /**
   * The state of the migration. Valid values:
   *
   * - `new` - S3 Tables accepted the request.
   * - `planning` - The migration is checking the source table, its objects and the destination for compatibility, and writing the
   *   compatibility reports.
   * - `pendingReview` - Planning finished, and the migration waits for you to continue or cancel it with `UpdateTableMigration`.
   * - `queued` - The migration is waiting to start migrating data.
   * - `migrating` - The migration is running the plan from the `planning` state: it copies data and commits it to the destination table. A
   *   migration reaches this state only if `hasValidPlan` is `true`.
   * - `succeeded` - Every planned object migrated.
   * - `failed` - The migration failed. Check `failureReason` for the cause.
   * - `cancelling` - You cancelled the migration, and it is finishing the work in progress.
   * - `cancelled` - The migration is cancelled.
   *
   * @public
   */
  state: MigrationState | undefined;

  /**
   * A Boolean value that specifies whether planning produced a plan that the migration can run. If planning hasn't finished, this value
   * isn't returned.
   *
   * @public
   */
  hasValidPlan?: boolean | undefined;

  /**
   * The date and time that the migration was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time that the migration's state last changed.
   *
   * @public
   */
  stateUpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListTableMigrationsResponse {
  /**
   * The migrations, newest first.
   *
   * @public
   */
  migrations: MigrationSummary[] | undefined;

  /**
   * A token to pass as `nextToken` to get the next page of results. If there are no more results, this value isn't returned.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTablesRequest {
  /**
   * The Amazon resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace of the tables.
   *
   * @public
   */
  namespace?: string | undefined;

  /**
   * The prefix of the tables.
   *
   * @public
   */
  prefix?: string | undefined;

  /**
   * `ContinuationToken` indicates to Amazon S3 that the list is being continued on this bucket with a token. `ContinuationToken` is
   * obfuscated and is not a real key. You can use this `ContinuationToken` for pagination of the list results.
   *
   * @public
   */
  continuationToken?: string | undefined;

  /**
   * The maximum number of tables to return.
   *
   * @public
   */
  maxTables?: number | undefined;
}

/**
 * Contains details about a table.
 *
 * @public
 */
export interface TableSummary {
  /**
   * The name of the namespace.
   *
   * @public
   */
  namespace: string[] | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of the table.
   *
   * @public
   */
  type: TableType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * The date and time the table was created at.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time the table was last modified at.
   *
   * @public
   */
  modifiedAt: Date | undefined;

  /**
   * The Amazon Web Services service managing this table, if applicable. For example, a replicated table is managed by the S3 Tables
   * replication service.
   *
   * @public
   */
  managedByService?: string | undefined;

  /**
   * The unique identifier for the namespace that contains this table.
   *
   * @public
   */
  namespaceId?: string | undefined;

  /**
   * The unique identifier for the table bucket that contains this table.
   *
   * @public
   */
  tableBucketId?: string | undefined;
}

/**
 * @public
 */
export interface ListTablesResponse {
  /**
   * A list of tables.
   *
   * @public
   */
  tables: TableSummary[] | undefined;

  /**
   * You can use this `ContinuationToken` for pagination of the list results.
   *
   * @public
   */
  continuationToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 Tables resource that you want to list tags for. The tagged resource can be a table
   * bucket, a table, or an S3 Storage Lens for Tables configuration. For a list of all S3 resources that support tagging, see [Managing
   * tags for Amazon S3 resources](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html#manage-tags).
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The user-defined tags that are applied to the resource. For more information, see [Tagging for cost allocation or attribute-based
   * access control (ABAC)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html).
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * The key prefix for each report. If you don't specify a prefix for a report, its keys start at the root of the bucket.
 *
 * @public
 */
export interface MigrationReportPrefixes {
  /**
   * The key prefix for the table compatibility report, up to 512 bytes. If not specified, the report's keys start at the root of the
   * bucket.
   *
   * @public
   */
  tableCompatibilityReport?: string | undefined;

  /**
   * The key prefix for the object compatibility report, up to 512 bytes. If not specified, the report's keys start at the root of the
   * bucket.
   *
   * @public
   */
  objectCompatibilityReport?: string | undefined;

  /**
   * The key prefix for the object migration report, up to 512 bytes. If not specified, the report's keys start at the root of the bucket.
   *
   * @public
   */
  objectMigrationReport?: string | undefined;
}

/**
 * The bucket and prefixes that a migration writes its reports to. Every report goes to one bucket, each under its own prefix.
 *
 * @public
 */
export interface MigrationOutputConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the general purpose bucket that the migration writes every report to, for example
   * `arn:aws:s3:::amzn-s3-demo-bucket`. Specify the ARN, not the bucket name.
   *
   * @public
   */
  bucket: string | undefined;

  /**
   * The key prefix for each report.
   *
   * @public
   */
  prefixes?: MigrationReportPrefixes | undefined;
}

/**
 * @public
 */
export interface PutRowsRequest {
  /**
   * The Amazon Resource Name (ARN) of the table to write rows to.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * The identifier of the channel to write rows to. If you don't specify a channel, the operation uses `default`. Only `default` is
   * supported.
   *
   * @public
   */
  channelId?: string | undefined;

  /**
   * The rows to write, encoded in the format that you specify in `payloadFormat`. The maximum payload size is 50 MiB (52,428,800 bytes),
   * and the maximum number of rows is 100,000.
   *
   * @public
   */
  payload: Uint8Array | undefined;

  /**
   * Specifies the format of the rows in `payload`. The following values are valid:
   *
   * - `JSON` – Newline-delimited JSON: each row is one JSON object on its own line.
   * - `AVRO` – Apache Avro data in the Object Container File (OCF) format. Other Avro encodings, such as single-object encoding or Avro
   *   data without the container, aren't accepted. Each field of the writer schema must match a column of the table.
   *
   * @public
   */
  payloadFormat: PayloadFormat | undefined;

  /**
   * (Optional) The algorithm to use to calculate the checksum of the payload. Each `PutRows` request must include a payload checksum. If
   * you use an AWS SDK, the SDK calculates the checksum for you. If the checksum doesn't match the payload, the request fails with a
   * `BadRequestException` error.
   *
   * @public
   */
  checksumAlgorithm?: ChecksumAlgorithm | undefined;
}

/**
 * @public
 */
export interface PutRowsResponse {
  /**
   * The number of rows that the channel accepted.
   *
   * @public
   */
  acceptedRows: number | undefined;
}

/**
 * @public
 */
export interface PutStorageLensConfigurationRequest {
  /**
   * The ID of the S3 Storage Lens configuration. It must match the `id` in `storageLensConfiguration`.
   *
   * @public
   */
  storageLensId: string | undefined;

  /**
   * The S3 Storage Lens configuration.
   *
   * @public
   */
  storageLensConfiguration: StorageLensConfiguration | undefined;

  /**
   * A map of user-defined tags that you would like to apply to the S3 Storage Lens configuration. A tag is a key-value pair that you apply
   * to your resources. Tags can help you organize, track costs for, and control access to resources. For more information, see [Tagging for
   * cost allocation or attribute-based access control (ABAC)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html).
   *
   * If you specify `tags` for an existing configuration, they replace all of its tags. To remove all of its tags, specify an empty map. If
   * you don't specify `tags`, the existing tags don't change. A configuration can have up to 50 tags.
   *
   * > **Note:** You must have the `s3tables:TagResource` permission in addition to the `s3tables:PutStorageLensConfiguration` permission to
   * > apply tags. To remove tags from an existing configuration, you must also have the `s3tables:UntagResource` permission.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutStorageLensConfigurationResponse {
  /**
   * The Amazon Resource Name (ARN) of the S3 Storage Lens configuration.
   *
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface PutTableBucketEncryptionRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The encryption configuration to apply to the table bucket.
   *
   * @public
   */
  encryptionConfiguration: EncryptionConfiguration | undefined;
}

/**
 * @public
 */
export interface PutTableBucketLoggingRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The logging status to apply to the table bucket. To disable logging, specify an empty `tableBucketLoggingStatus`.
   *
   * @public
   */
  tableBucketLoggingStatus: TableBucketLoggingStatus | undefined;
}

/**
 * @public
 */
export interface PutTableBucketMaintenanceConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket associated with the maintenance configuration.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The type of the maintenance configuration.
   *
   * @public
   */
  type: TableBucketMaintenanceType | undefined;

  /**
   * Defines the values of the maintenance configuration for the table bucket.
   *
   * @public
   */
  value: TableBucketMaintenanceConfigurationValue | undefined;
}

/**
 * @public
 */
export interface PutTableBucketMetricsConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;
}

/**
 * @public
 */
export interface PutTableBucketPolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The `JSON` that defines the policy.
   *
   * @public
   */
  resourcePolicy: string | undefined;
}

/**
 * @public
 */
export interface PutTableBucketReplicationRequest {
  /**
   * The Amazon Resource Name (ARN) of the source table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * A version token from a previous GetTableBucketReplication call. Use this token to ensure you're updating the expected version of the
   * configuration.
   *
   * @public
   */
  versionToken?: string | undefined;

  /**
   * The replication configuration to apply, including the IAM role and replication rules.
   *
   * @public
   */
  configuration: TableBucketReplicationConfiguration | undefined;
}

/**
 * @public
 */
export interface PutTableBucketReplicationResponse {
  /**
   * A new version token representing the updated replication configuration.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The status of the replication configuration operation.
   *
   * @public
   */
  status: string | undefined;
}

/**
 * @public
 */
export interface PutTableBucketStorageClassRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The storage class configuration to apply to the table bucket. This configuration will serve as the default for new tables created in
   * this bucket.
   *
   * @public
   */
  storageClassConfiguration: StorageClassConfiguration | undefined;
}

/**
 * @public
 */
export interface PutTableMaintenanceConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table associated with the maintenance configuration.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace of the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of the maintenance configuration.
   *
   * @public
   */
  type: TableMaintenanceType | undefined;

  /**
   * Defines the values of the maintenance configuration for the table.
   *
   * @public
   */
  value: TableMaintenanceConfigurationValue | undefined;
}

/**
 * @public
 */
export interface PutTablePolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket that contains the table.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The `JSON` that defines the policy.
   *
   * @public
   */
  resourcePolicy: string | undefined;
}

/**
 * @public
 */
export interface PutTableRecordExpirationConfigurationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableArn: string | undefined;

  /**
   * The record expiration configuration to apply to the table, including the status (`enabled` or `disabled`) and retention period in days.
   *
   * @public
   */
  value: TableRecordExpirationConfigurationValue | undefined;
}

/**
 * @public
 */
export interface PutTableReplicationRequest {
  /**
   * The Amazon Resource Name (ARN) of the source table.
   *
   * @public
   */
  tableArn: string | undefined;

  /**
   * A version token from a previous GetTableReplication call. Use this token to ensure you're updating the expected version of the
   * configuration.
   *
   * @public
   */
  versionToken?: string | undefined;

  /**
   * The replication configuration to apply to the table, including the IAM role and replication rules.
   *
   * @public
   */
  configuration: TableReplicationConfiguration | undefined;
}

/**
 * @public
 */
export interface PutTableReplicationResponse {
  /**
   * A new version token representing the updated replication configuration.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The status of the replication configuration operation.
   *
   * @public
   */
  status: string | undefined;
}

/**
 * @public
 */
export interface RenameTableRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace associated with the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The current name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The new name for the namespace.
   *
   * @public
   */
  newNamespaceName?: string | undefined;

  /**
   * The new name for the table.
   *
   * @public
   */
  newName?: string | undefined;

  /**
   * The version token of the table.
   *
   * @public
   */
  versionToken?: string | undefined;
}

/**
 * @public
 */
export interface StartTableMigrationRequest {
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the migration uses to read the source table and its data and to write the
   * destination table and the reports. The role must be in your account, and its trust policy must allow `migration.s3tables.amazonaws.com`
   * to assume it. You can limit the trust policy to the destination table bucket with the `aws:SourceArn` and `aws:SourceAccount` condition
   * keys.
   *
   * @public
   */
  roleARN: string | undefined;

  /**
   * The table to create and migrate the source into.
   *
   * @public
   */
  destinationTable: DestinationTable | undefined;

  /**
   * The type of the source. It must match the member that you set in `source`.
   *
   * @public
   */
  sourceType: MigrationSourceType | undefined;

  /**
   * The source table to migrate.
   *
   * @public
   */
  source: SourceConfiguration | undefined;

  /**
   * The maintenance settings and migration policies for the destination table.
   *
   * @public
   */
  dataMigration?: DataMigrationSettings | undefined;

  /**
   * Specifies whether the migration waits in the `pendingReview` state, so that you can review the compatibility reports before it migrates
   * any data. Valid values:
   *
   * - `true` - The migration waits in `pendingReview` until you call `UpdateTableMigration` with `requestedState` set to `queued`. If you
   *   don't continue or cancel the migration within 30 days, the migration fails with `internalError`.
   * - `false` - The migration continues without waiting for review. This is the default.
   *
   * @public
   */
  reviewMigrationPlan?: boolean | undefined;

  /**
   * The bucket and prefixes that the migration writes its reports to. The bucket must be a general purpose bucket in your account and in
   * the same Region as the table bucket, and the migration role must be able to write objects to it. Otherwise, the migration fails when it
   * writes its first report.
   *
   * @public
   */
  migrationOutput: MigrationOutputConfiguration | undefined;
}

/**
 * @public
 */
export interface StartTableMigrationResponse {
  /**
   * The ID of the migration.
   *
   * @public
   */
  migrationId: string | undefined;

  /**
   * The state of the migration when the request is accepted, such as `planning`.
   *
   * @public
   */
  state: MigrationState | undefined;
}

/**
 * @public
 */
export interface SyncTableMigrationRequest {
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the sync uses to read the source table and its data and to write the destination
   * table and the reports. The role must be in your account, and its trust policy must allow `migration.s3tables.amazonaws.com` to assume
   * it. You can limit the trust policy to the destination table bucket with the `aws:SourceArn` and `aws:SourceAccount` condition keys.
   *
   * @public
   */
  roleARN: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination table to sync. The table must have a migration, and you must not have called
   * `CompleteTableMigration` for it.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * Specifies whether the sync waits in the `pendingReview` state, so that you can review the compatibility reports before it migrates any
   * data. Valid values:
   *
   * - `true` - The sync waits in `pendingReview` until you call `UpdateTableMigration` with `requestedState` set to `queued`. If you don't
   *   continue or cancel the sync within 30 days, the sync fails with `internalError`.
   * - `false` - The sync continues without waiting for review. This is the default.
   *
   * @public
   */
  reviewMigrationPlan?: boolean | undefined;

  /**
   * The bucket and prefixes that the sync writes its reports to. The bucket must be a general purpose bucket in your account and in the
   * same Region as the table bucket, and the migration role must be able to write objects to it. Otherwise, the migration fails when it
   * writes its first report.
   *
   * @public
   */
  migrationOutput: MigrationOutputConfiguration | undefined;
}

/**
 * @public
 */
export interface SyncTableMigrationResponse {
  /**
   * The migration ID of the sync.
   *
   * @public
   */
  migrationId: string | undefined;

  /**
   * The state of the migration when the request is accepted, such as `planning`.
   *
   * @public
   */
  state: MigrationState | undefined;
}

/**
 * @public
 */
export interface UpdateTableMetadataLocationRequest {
  /**
   * The Amazon Resource Name (ARN) of the table bucket.
   *
   * @public
   */
  tableBucketARN: string | undefined;

  /**
   * The namespace of the table.
   *
   * @public
   */
  namespace: string | undefined;

  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The version token of the table.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The new metadata location for the table.
   *
   * @public
   */
  metadataLocation: string | undefined;
}

/**
 * @public
 */
export interface UpdateTableMetadataLocationResponse {
  /**
   * The name of the table.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the table.
   *
   * @public
   */
  tableARN: string | undefined;

  /**
   * The namespace the table is associated with.
   *
   * @public
   */
  namespace: string[] | undefined;

  /**
   * The version token of the table.
   *
   * @public
   */
  versionToken: string | undefined;

  /**
   * The metadata location of the table.
   *
   * @public
   */
  metadataLocation: string | undefined;
}

/**
 * @public
 */
export interface UpdateTableMigrationRequest {
  /**
   * The Amazon Resource Name (ARN) of the destination table. Updates the table's most recent migration. Until the migration creates the
   * destination table, specify `migrationId`. Specify either `tableARN` or `migrationId`, not both.
   *
   * @public
   */
  tableARN?: string | undefined;

  /**
   * The ID of the migration to update. Specify either `migrationId` or `tableARN`, not both.
   *
   * @public
   */
  migrationId?: string | undefined;

  /**
   * The state to move the migration to: `queued` to continue a migration in the `pendingReview` state, or `cancelled` to cancel a migration
   * in the `new`, `planning`, `pendingReview`, `queued`, or `migrating` state.
   *
   * @public
   */
  requestedState: MigrationRequestedState | undefined;

  /**
   * A description of the update, up to 1,024 characters, with no control characters. `GetTableMigration` doesn't return it.
   *
   * @public
   */
  updateDescription?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTableMigrationResponse {
  /**
   * The ID of the migration.
   *
   * @public
   */
  migrationId: string | undefined;

  /**
   * The state of the migration after the update, such as `queued`, `migrating` or `cancelling`.
   *
   * @public
   */
  state: MigrationState | undefined;

  /**
   * The Amazon Resource Name (ARN) of the destination table.
   *
   * @public
   */
  tableARN?: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 Tables resource that you're applying tags to. The tagged resource can be a table
   * bucket, a table, or an S3 Storage Lens for Tables configuration. For a list of all S3 resources that support tagging, see [Managing
   * tags for Amazon S3 resources](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html#manage-tags).
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The user-defined tag that you want to add to the specified S3 Tables resource. For more information, see [Tagging for cost allocation
   * or attribute-based access control (ABAC)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html).
   *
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
   * The Amazon Resource Name (ARN) of the Amazon S3 Tables resource that you're removing tags from. The tagged resource can be a table
   * bucket, a table, or an S3 Storage Lens for Tables configuration. For a list of all S3 resources that support tagging, see [Managing
   * tags for Amazon S3 resources](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html#manage-tags).
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The array of tag keys that you're removing from the S3 Tables resource. For more information, see [Tagging for cost allocation or
   * attribute-based access control (ABAC)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/tagging.html).
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
