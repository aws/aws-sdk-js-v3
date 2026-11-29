// smithy-typescript generated code
import {
  type FlexibleChecksumsInputConfig,
  type FlexibleChecksumsResolvedConfig,
  resolveFlexibleChecksumsConfig,
} from "@aws-sdk/checksums/flexible-checksums";
import {
  type HostHeaderInputConfig,
  type HostHeaderResolvedConfig,
  type UserAgentInputConfig,
  type UserAgentResolvedConfig,
  getHostHeaderPlugin,
  getLoggerPlugin,
  getRecursionDetectionPlugin,
  getUserAgentPlugin,
  resolveHostHeaderConfig,
  resolveUserAgentConfig,
} from "@aws-sdk/core/client";
import type { GetAwsChunkedEncodingStream } from "@aws-sdk/types";
import {
  DefaultIdentityProviderConfig,
  getHttpAuthSchemeEndpointRuleSetPlugin,
  getHttpSigningPlugin,
} from "@smithy/core";
import {
  type DefaultsMode as __DefaultsMode,
  type SmithyConfiguration as __SmithyConfiguration,
  type SmithyResolvedConfiguration as __SmithyResolvedConfiguration,
  Client as __Client,
} from "@smithy/core/client";
import { type RegionInputConfig, type RegionResolvedConfig, resolveRegionConfig } from "@smithy/core/config";
import { type EndpointInputConfig, type EndpointResolvedConfig, resolveEndpointConfig } from "@smithy/core/endpoints";
import { type HttpHandlerUserInput as __HttpHandlerUserInput, getContentLengthPlugin } from "@smithy/core/protocols";
import {
  type RetryInputConfig,
  type RetryResolvedConfig,
  getRetryPlugin,
  resolveRetryConfig,
} from "@smithy/core/retry";
import { getSchemaSerdePlugin } from "@smithy/core/schema";
import type {
  AwsCredentialIdentityProvider,
  BodyLengthCalculator as __BodyLengthCalculator,
  CheckOptionalClientConfig as __CheckOptionalClientConfig,
  Checksum as __Checksum,
  ChecksumConstructor as __ChecksumConstructor,
  Decoder as __Decoder,
  Encoder as __Encoder,
  HashConstructor as __HashConstructor,
  HttpHandlerOptions as __HttpHandlerOptions,
  Logger as __Logger,
  Provider as __Provider,
  StreamCollector as __StreamCollector,
  StreamHasher as __StreamHasher,
  UrlParser as __UrlParser,
  UserAgent as __UserAgent,
} from "@smithy/types";
import type { Readable } from "node:stream";

import {
  type HttpAuthSchemeInputConfig,
  type HttpAuthSchemeResolvedConfig,
  defaultS3TablesHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  CompleteTableMigrationCommandInput,
  CompleteTableMigrationCommandOutput,
} from "./commands/CompleteTableMigrationCommand";
import type { CreateNamespaceCommandInput, CreateNamespaceCommandOutput } from "./commands/CreateNamespaceCommand";
import type {
  CreateTableBucketCommandInput,
  CreateTableBucketCommandOutput,
} from "./commands/CreateTableBucketCommand";
import type { CreateTableCommandInput, CreateTableCommandOutput } from "./commands/CreateTableCommand";
import type { DeleteNamespaceCommandInput, DeleteNamespaceCommandOutput } from "./commands/DeleteNamespaceCommand";
import type {
  DeleteStorageLensConfigurationCommandInput,
  DeleteStorageLensConfigurationCommandOutput,
} from "./commands/DeleteStorageLensConfigurationCommand";
import type {
  DeleteTableBucketCommandInput,
  DeleteTableBucketCommandOutput,
} from "./commands/DeleteTableBucketCommand";
import type {
  DeleteTableBucketEncryptionCommandInput,
  DeleteTableBucketEncryptionCommandOutput,
} from "./commands/DeleteTableBucketEncryptionCommand";
import type {
  DeleteTableBucketMetricsConfigurationCommandInput,
  DeleteTableBucketMetricsConfigurationCommandOutput,
} from "./commands/DeleteTableBucketMetricsConfigurationCommand";
import type {
  DeleteTableBucketPolicyCommandInput,
  DeleteTableBucketPolicyCommandOutput,
} from "./commands/DeleteTableBucketPolicyCommand";
import type {
  DeleteTableBucketReplicationCommandInput,
  DeleteTableBucketReplicationCommandOutput,
} from "./commands/DeleteTableBucketReplicationCommand";
import type { DeleteTableCommandInput, DeleteTableCommandOutput } from "./commands/DeleteTableCommand";
import type {
  DeleteTablePolicyCommandInput,
  DeleteTablePolicyCommandOutput,
} from "./commands/DeleteTablePolicyCommand";
import type {
  DeleteTableReplicationCommandInput,
  DeleteTableReplicationCommandOutput,
} from "./commands/DeleteTableReplicationCommand";
import type {
  DisassociateTableReplicationCommandInput,
  DisassociateTableReplicationCommandOutput,
} from "./commands/DisassociateTableReplicationCommand";
import type { GetChannelCommandInput, GetChannelCommandOutput } from "./commands/GetChannelCommand";
import type { GetNamespaceCommandInput, GetNamespaceCommandOutput } from "./commands/GetNamespaceCommand";
import type {
  GetStorageLensConfigurationCommandInput,
  GetStorageLensConfigurationCommandOutput,
} from "./commands/GetStorageLensConfigurationCommand";
import type { GetTableBucketCommandInput, GetTableBucketCommandOutput } from "./commands/GetTableBucketCommand";
import type {
  GetTableBucketEncryptionCommandInput,
  GetTableBucketEncryptionCommandOutput,
} from "./commands/GetTableBucketEncryptionCommand";
import type {
  GetTableBucketLoggingCommandInput,
  GetTableBucketLoggingCommandOutput,
} from "./commands/GetTableBucketLoggingCommand";
import type {
  GetTableBucketMaintenanceConfigurationCommandInput,
  GetTableBucketMaintenanceConfigurationCommandOutput,
} from "./commands/GetTableBucketMaintenanceConfigurationCommand";
import type {
  GetTableBucketMetricsConfigurationCommandInput,
  GetTableBucketMetricsConfigurationCommandOutput,
} from "./commands/GetTableBucketMetricsConfigurationCommand";
import type {
  GetTableBucketPolicyCommandInput,
  GetTableBucketPolicyCommandOutput,
} from "./commands/GetTableBucketPolicyCommand";
import type {
  GetTableBucketReplicationCommandInput,
  GetTableBucketReplicationCommandOutput,
} from "./commands/GetTableBucketReplicationCommand";
import type {
  GetTableBucketStorageClassCommandInput,
  GetTableBucketStorageClassCommandOutput,
} from "./commands/GetTableBucketStorageClassCommand";
import type { GetTableCommandInput, GetTableCommandOutput } from "./commands/GetTableCommand";
import type {
  GetTableEncryptionCommandInput,
  GetTableEncryptionCommandOutput,
} from "./commands/GetTableEncryptionCommand";
import type {
  GetTableMaintenanceConfigurationCommandInput,
  GetTableMaintenanceConfigurationCommandOutput,
} from "./commands/GetTableMaintenanceConfigurationCommand";
import type {
  GetTableMaintenanceJobStatusCommandInput,
  GetTableMaintenanceJobStatusCommandOutput,
} from "./commands/GetTableMaintenanceJobStatusCommand";
import type {
  GetTableMetadataLocationCommandInput,
  GetTableMetadataLocationCommandOutput,
} from "./commands/GetTableMetadataLocationCommand";
import type {
  GetTableMigrationCommandInput,
  GetTableMigrationCommandOutput,
} from "./commands/GetTableMigrationCommand";
import type { GetTablePolicyCommandInput, GetTablePolicyCommandOutput } from "./commands/GetTablePolicyCommand";
import type {
  GetTableRecordExpirationConfigurationCommandInput,
  GetTableRecordExpirationConfigurationCommandOutput,
} from "./commands/GetTableRecordExpirationConfigurationCommand";
import type {
  GetTableRecordExpirationJobStatusCommandInput,
  GetTableRecordExpirationJobStatusCommandOutput,
} from "./commands/GetTableRecordExpirationJobStatusCommand";
import type {
  GetTableReplicationCommandInput,
  GetTableReplicationCommandOutput,
} from "./commands/GetTableReplicationCommand";
import type {
  GetTableReplicationStatusCommandInput,
  GetTableReplicationStatusCommandOutput,
} from "./commands/GetTableReplicationStatusCommand";
import type {
  GetTableStorageClassCommandInput,
  GetTableStorageClassCommandOutput,
} from "./commands/GetTableStorageClassCommand";
import type { ListNamespacesCommandInput, ListNamespacesCommandOutput } from "./commands/ListNamespacesCommand";
import type {
  ListStorageLensConfigurationsCommandInput,
  ListStorageLensConfigurationsCommandOutput,
} from "./commands/ListStorageLensConfigurationsCommand";
import type { ListTableBucketsCommandInput, ListTableBucketsCommandOutput } from "./commands/ListTableBucketsCommand";
import type {
  ListTableMigrationsCommandInput,
  ListTableMigrationsCommandOutput,
} from "./commands/ListTableMigrationsCommand";
import type { ListTablesCommandInput, ListTablesCommandOutput } from "./commands/ListTablesCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type { PutRowsCommandInput, PutRowsCommandOutput } from "./commands/PutRowsCommand";
import type {
  PutStorageLensConfigurationCommandInput,
  PutStorageLensConfigurationCommandOutput,
} from "./commands/PutStorageLensConfigurationCommand";
import type {
  PutTableBucketEncryptionCommandInput,
  PutTableBucketEncryptionCommandOutput,
} from "./commands/PutTableBucketEncryptionCommand";
import type {
  PutTableBucketLoggingCommandInput,
  PutTableBucketLoggingCommandOutput,
} from "./commands/PutTableBucketLoggingCommand";
import type {
  PutTableBucketMaintenanceConfigurationCommandInput,
  PutTableBucketMaintenanceConfigurationCommandOutput,
} from "./commands/PutTableBucketMaintenanceConfigurationCommand";
import type {
  PutTableBucketMetricsConfigurationCommandInput,
  PutTableBucketMetricsConfigurationCommandOutput,
} from "./commands/PutTableBucketMetricsConfigurationCommand";
import type {
  PutTableBucketPolicyCommandInput,
  PutTableBucketPolicyCommandOutput,
} from "./commands/PutTableBucketPolicyCommand";
import type {
  PutTableBucketReplicationCommandInput,
  PutTableBucketReplicationCommandOutput,
} from "./commands/PutTableBucketReplicationCommand";
import type {
  PutTableBucketStorageClassCommandInput,
  PutTableBucketStorageClassCommandOutput,
} from "./commands/PutTableBucketStorageClassCommand";
import type {
  PutTableMaintenanceConfigurationCommandInput,
  PutTableMaintenanceConfigurationCommandOutput,
} from "./commands/PutTableMaintenanceConfigurationCommand";
import type { PutTablePolicyCommandInput, PutTablePolicyCommandOutput } from "./commands/PutTablePolicyCommand";
import type {
  PutTableRecordExpirationConfigurationCommandInput,
  PutTableRecordExpirationConfigurationCommandOutput,
} from "./commands/PutTableRecordExpirationConfigurationCommand";
import type {
  PutTableReplicationCommandInput,
  PutTableReplicationCommandOutput,
} from "./commands/PutTableReplicationCommand";
import type { RenameTableCommandInput, RenameTableCommandOutput } from "./commands/RenameTableCommand";
import type {
  StartTableMigrationCommandInput,
  StartTableMigrationCommandOutput,
} from "./commands/StartTableMigrationCommand";
import type {
  SyncTableMigrationCommandInput,
  SyncTableMigrationCommandOutput,
} from "./commands/SyncTableMigrationCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateTableMetadataLocationCommandInput,
  UpdateTableMetadataLocationCommandOutput,
} from "./commands/UpdateTableMetadataLocationCommand";
import type {
  UpdateTableMigrationCommandInput,
  UpdateTableMigrationCommandOutput,
} from "./commands/UpdateTableMigrationCommand";
import {
  type ClientInputEndpointParameters,
  type ClientResolvedEndpointParameters,
  type EndpointParameters,
  resolveClientEndpointParameters,
} from "./endpoint/EndpointParameters";
import { getRuntimeConfig as __getRuntimeConfig } from "./runtimeConfig";
import { type RuntimeExtension, type RuntimeExtensionsConfig, resolveRuntimeExtensions } from "./runtimeExtensions";

export { __Client };

/**
 * @public
 */
export type ServiceInputTypes =
  | CompleteTableMigrationCommandInput
  | CreateNamespaceCommandInput
  | CreateTableBucketCommandInput
  | CreateTableCommandInput
  | DeleteNamespaceCommandInput
  | DeleteStorageLensConfigurationCommandInput
  | DeleteTableBucketCommandInput
  | DeleteTableBucketEncryptionCommandInput
  | DeleteTableBucketMetricsConfigurationCommandInput
  | DeleteTableBucketPolicyCommandInput
  | DeleteTableBucketReplicationCommandInput
  | DeleteTableCommandInput
  | DeleteTablePolicyCommandInput
  | DeleteTableReplicationCommandInput
  | DisassociateTableReplicationCommandInput
  | GetChannelCommandInput
  | GetNamespaceCommandInput
  | GetStorageLensConfigurationCommandInput
  | GetTableBucketCommandInput
  | GetTableBucketEncryptionCommandInput
  | GetTableBucketLoggingCommandInput
  | GetTableBucketMaintenanceConfigurationCommandInput
  | GetTableBucketMetricsConfigurationCommandInput
  | GetTableBucketPolicyCommandInput
  | GetTableBucketReplicationCommandInput
  | GetTableBucketStorageClassCommandInput
  | GetTableCommandInput
  | GetTableEncryptionCommandInput
  | GetTableMaintenanceConfigurationCommandInput
  | GetTableMaintenanceJobStatusCommandInput
  | GetTableMetadataLocationCommandInput
  | GetTableMigrationCommandInput
  | GetTablePolicyCommandInput
  | GetTableRecordExpirationConfigurationCommandInput
  | GetTableRecordExpirationJobStatusCommandInput
  | GetTableReplicationCommandInput
  | GetTableReplicationStatusCommandInput
  | GetTableStorageClassCommandInput
  | ListNamespacesCommandInput
  | ListStorageLensConfigurationsCommandInput
  | ListTableBucketsCommandInput
  | ListTableMigrationsCommandInput
  | ListTablesCommandInput
  | ListTagsForResourceCommandInput
  | PutRowsCommandInput
  | PutStorageLensConfigurationCommandInput
  | PutTableBucketEncryptionCommandInput
  | PutTableBucketLoggingCommandInput
  | PutTableBucketMaintenanceConfigurationCommandInput
  | PutTableBucketMetricsConfigurationCommandInput
  | PutTableBucketPolicyCommandInput
  | PutTableBucketReplicationCommandInput
  | PutTableBucketStorageClassCommandInput
  | PutTableMaintenanceConfigurationCommandInput
  | PutTablePolicyCommandInput
  | PutTableRecordExpirationConfigurationCommandInput
  | PutTableReplicationCommandInput
  | RenameTableCommandInput
  | StartTableMigrationCommandInput
  | SyncTableMigrationCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateTableMetadataLocationCommandInput
  | UpdateTableMigrationCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | CompleteTableMigrationCommandOutput
  | CreateNamespaceCommandOutput
  | CreateTableBucketCommandOutput
  | CreateTableCommandOutput
  | DeleteNamespaceCommandOutput
  | DeleteStorageLensConfigurationCommandOutput
  | DeleteTableBucketCommandOutput
  | DeleteTableBucketEncryptionCommandOutput
  | DeleteTableBucketMetricsConfigurationCommandOutput
  | DeleteTableBucketPolicyCommandOutput
  | DeleteTableBucketReplicationCommandOutput
  | DeleteTableCommandOutput
  | DeleteTablePolicyCommandOutput
  | DeleteTableReplicationCommandOutput
  | DisassociateTableReplicationCommandOutput
  | GetChannelCommandOutput
  | GetNamespaceCommandOutput
  | GetStorageLensConfigurationCommandOutput
  | GetTableBucketCommandOutput
  | GetTableBucketEncryptionCommandOutput
  | GetTableBucketLoggingCommandOutput
  | GetTableBucketMaintenanceConfigurationCommandOutput
  | GetTableBucketMetricsConfigurationCommandOutput
  | GetTableBucketPolicyCommandOutput
  | GetTableBucketReplicationCommandOutput
  | GetTableBucketStorageClassCommandOutput
  | GetTableCommandOutput
  | GetTableEncryptionCommandOutput
  | GetTableMaintenanceConfigurationCommandOutput
  | GetTableMaintenanceJobStatusCommandOutput
  | GetTableMetadataLocationCommandOutput
  | GetTableMigrationCommandOutput
  | GetTablePolicyCommandOutput
  | GetTableRecordExpirationConfigurationCommandOutput
  | GetTableRecordExpirationJobStatusCommandOutput
  | GetTableReplicationCommandOutput
  | GetTableReplicationStatusCommandOutput
  | GetTableStorageClassCommandOutput
  | ListNamespacesCommandOutput
  | ListStorageLensConfigurationsCommandOutput
  | ListTableBucketsCommandOutput
  | ListTableMigrationsCommandOutput
  | ListTablesCommandOutput
  | ListTagsForResourceCommandOutput
  | PutRowsCommandOutput
  | PutStorageLensConfigurationCommandOutput
  | PutTableBucketEncryptionCommandOutput
  | PutTableBucketLoggingCommandOutput
  | PutTableBucketMaintenanceConfigurationCommandOutput
  | PutTableBucketMetricsConfigurationCommandOutput
  | PutTableBucketPolicyCommandOutput
  | PutTableBucketReplicationCommandOutput
  | PutTableBucketStorageClassCommandOutput
  | PutTableMaintenanceConfigurationCommandOutput
  | PutTablePolicyCommandOutput
  | PutTableRecordExpirationConfigurationCommandOutput
  | PutTableReplicationCommandOutput
  | RenameTableCommandOutput
  | StartTableMigrationCommandOutput
  | SyncTableMigrationCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateTableMetadataLocationCommandOutput
  | UpdateTableMigrationCommandOutput;

/**
 * @public
 */
export interface ClientDefaults extends Partial<__SmithyConfiguration<__HttpHandlerOptions>> {
  /**
   * The HTTP handler to use or its constructor options. Fetch in browser and Https in Nodejs.
   */
  requestHandler?: __HttpHandlerUserInput;

  /**
   * A constructor for a class implementing the {@link @smithy/types#ChecksumConstructor} interface
   * that computes the SHA-256 HMAC or checksum of a string or binary buffer.
   * @internal
   */
  sha256?: __ChecksumConstructor | __HashConstructor;

  /**
   * The function that will be used to convert strings into HTTP endpoints.
   * @internal
   */
  urlParser?: __UrlParser;

  /**
   * A function that can calculate the length of a request body.
   * @internal
   */
  bodyLengthChecker?: __BodyLengthCalculator;

  /**
   * A function that converts a stream into an array of bytes.
   * @internal
   */
  streamCollector?: __StreamCollector;

  /**
   * The function that will be used to convert a base64-encoded string to a byte array.
   * @internal
   */
  base64Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a base64-encoded string.
   * @internal
   */
  base64Encoder?: __Encoder;

  /**
   * The function that will be used to convert a UTF8-encoded string to a byte array.
   * @internal
   */
  utf8Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a UTF-8 encoded string.
   * @internal
   */
  utf8Encoder?: __Encoder;

  /**
   * The runtime environment.
   * @internal
   */
  runtime?: string;

  /**
   * Disable dynamically changing the endpoint of the client based on the hostPrefix
   * trait of an operation.
   */
  disableHostPrefix?: boolean;

  /**
   * Unique service identifier.
   * @internal
   */
  serviceId?: string;

  /**
   * Enables IPv6/IPv4 dualstack endpoint.
   */
  useDualstackEndpoint?: boolean | __Provider<boolean>;

  /**
   * Enables FIPS compatible endpoints.
   */
  useFipsEndpoint?: boolean | __Provider<boolean>;

  /**
   * The AWS region to which this client will send requests
   */
  region?: string | __Provider<string>;

  /**
   * Setting a client profile is similar to setting a value for the
   * AWS_PROFILE environment variable. Setting a profile on a client
   * in code only affects the single client instance, unlike AWS_PROFILE.
   *
   * When set, and only for environments where an AWS configuration
   * file exists, fields configurable by this file will be retrieved
   * from the specified profile within that file.
   * Conflicting code configuration and environment variables will
   * still have higher priority.
   *
   * For client credential resolution that involves checking the AWS
   * configuration file, the client's profile (this value) will be
   * used unless a different profile is set in the credential
   * provider options.
   *
   */
  profile?: string;

  /**
   * The provider populating default tracking information to be sent with `user-agent`, `x-amz-user-agent` header
   * @internal
   */
  defaultUserAgentProvider?: __Provider<__UserAgent>;

  /**
   * A function that, given a hash constructor and a stream, calculates the
   * hash of the streamed value.
   * @internal
   */
  streamHasher?: __StreamHasher<Readable> | __StreamHasher<Blob>;

  /**
   * A constructor for a class implementing the {@link __Checksum} interface
   * that computes MD5 hashes.
   * @internal
   */
  md5?: __ChecksumConstructor | __HashConstructor;

  /**
   * A constructor for a class implementing the {@link __Checksum} interface
   * that computes SHA1 hashes.
   * @internal
   */
  sha1?: __ChecksumConstructor | __HashConstructor;

  /**
   * A function that returns Readable Stream which follows aws-chunked encoding stream.
   * @internal
   */
  getAwsChunkedEncodingStream?: GetAwsChunkedEncodingStream;

  /**
   * Default credentials provider; Not available in browser runtime.
   * @deprecated
   * @internal
   */
  credentialDefaultProvider?: (input: any) => AwsCredentialIdentityProvider;

  /**
   * Value for how many times a request will be made at most in case of retry.
   */
  maxAttempts?: number | __Provider<number>;

  /**
   * Specifies which retry algorithm to use.
   * Accepted values are "standard" and "adaptive".
   * @see https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
   *
   */
  retryMode?: string | __Provider<string>;

  /**
   * Optional logger for logging debug/info/warn/error.
   */
  logger?: __Logger;

  /**
   * Optional extensions
   */
  extensions?: RuntimeExtension[];

  /**
   * The {@link @smithy/smithy-client#DefaultsMode} that will be used to determine how certain default configuration options are resolved in the SDK.
   */
  defaultsMode?: __DefaultsMode | __Provider<__DefaultsMode>;
}

/**
 * @public
 */
export type S3TablesClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
  ClientDefaults &
  UserAgentInputConfig &
  FlexibleChecksumsInputConfig &
  RetryInputConfig &
  RegionInputConfig &
  HostHeaderInputConfig &
  EndpointInputConfig<EndpointParameters> &
  HttpAuthSchemeInputConfig &
  ClientInputEndpointParameters;
/**
 * @public
 *
 *  The configuration interface of S3TablesClient class constructor that set the region, credentials and other options.
 */
export interface S3TablesClientConfig extends S3TablesClientConfigType {}

/**
 * @public
 */
export type S3TablesClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
  Required<ClientDefaults> &
  RuntimeExtensionsConfig &
  UserAgentResolvedConfig &
  FlexibleChecksumsResolvedConfig &
  RetryResolvedConfig &
  RegionResolvedConfig &
  HostHeaderResolvedConfig &
  EndpointResolvedConfig<EndpointParameters> &
  HttpAuthSchemeResolvedConfig &
  ClientResolvedEndpointParameters;
/**
 * @public
 *
 *  The resolved configuration interface of S3TablesClient class. This is resolved and normalized from the {@link S3TablesClientConfig | constructor configuration interface}.
 */
export interface S3TablesClientResolvedConfig extends S3TablesClientResolvedConfigType {}

/**
 * <p>An Amazon S3 table represents a structured dataset consisting of tabular data in <a href="https://parquet.apache.org/docs/">Apache Parquet</a> format and related metadata. This data is stored inside an S3 table as a subresource. All tables in a table bucket are stored in the <a href="https://iceberg.apache.org/docs/latest/">Apache Iceberg</a> table format. Through integration with the <a href="https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html">Amazon Web Services Glue Data Catalog</a> you can interact with your tables using Amazon Web Services analytics services, such as <a href="https://docs.aws.amazon.com/athena/">Amazon Athena</a> and <a href="https://docs.aws.amazon.com/redshift/">Amazon Redshift</a>. Amazon S3 manages maintenance of your tables through automatic file compaction and snapshot management. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-buckets.html">Amazon S3 table buckets</a>.</p>
 * @public
 */
export class S3TablesClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  S3TablesClientResolvedConfig
> {
  /**
   * The resolved configuration of S3TablesClient class. This is resolved and normalized from the {@link S3TablesClientConfig | constructor configuration interface}.
   */
  readonly config: S3TablesClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<S3TablesClientConfig>) {
    const _config_0 = __getRuntimeConfig(configuration || {});
    super(_config_0 as any);
    this.initConfig = _config_0;
    const _config_1 = resolveClientEndpointParameters(_config_0);
    const _config_2 = resolveUserAgentConfig(_config_1);
    const _config_3 = resolveFlexibleChecksumsConfig(_config_2);
    const _config_4 = resolveRetryConfig(_config_3);
    const _config_5 = resolveRegionConfig(_config_4);
    const _config_6 = resolveHostHeaderConfig(_config_5);
    const _config_7 = resolveEndpointConfig(_config_6);
    const _config_8 = resolveHttpAuthSchemeConfig(_config_7);
    const _config_9 = resolveRuntimeExtensions(_config_8, configuration?.extensions || []);
    this.config = _config_9;
    this.middlewareStack.use(getSchemaSerdePlugin(this.config));
    this.middlewareStack.use(getUserAgentPlugin(this.config));
    this.middlewareStack.use(getRetryPlugin(this.config));
    this.middlewareStack.use(getContentLengthPlugin(this.config));
    this.middlewareStack.use(getHostHeaderPlugin(this.config));
    this.middlewareStack.use(getLoggerPlugin(this.config));
    this.middlewareStack.use(getRecursionDetectionPlugin(this.config));
    this.middlewareStack.use(
      getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: defaultS3TablesHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: S3TablesClientResolvedConfig) =>
          new DefaultIdentityProviderConfig({
            "aws.auth#sigv4": config.credentials,
          }),
      })
    );
    this.middlewareStack.use(getHttpSigningPlugin(this.config));
  }

  /**
   * Destroy underlying resources, like sockets. It's usually not necessary to do this.
   * However in Node.js, it's best to explicitly shut down the client's agent when it is no longer needed.
   * Otherwise, sockets might stay open for quite a long time before the server terminates them.
   */
  destroy(): void {
    super.destroy();
  }
}
