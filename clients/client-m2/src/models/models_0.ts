// smithy-typescript generated code
import type {
  ApplicationDeploymentLifecycle,
  ApplicationLifecycle,
  ApplicationVersionLifecycle,
  BatchJobExecutionStatus,
  BatchJobType,
  DataSetTaskLifecycle,
  DeploymentLifecycle,
  EngineType,
  EnvironmentLifecycle,
  NetworkType,
} from "./enums";

/**
 * Defines an alternate key. This value is optional. A legacy data set might not have any alternate key defined but if those alternate
 * keys definitions exist, provide them, as some applications will make use of them.
 *
 * @public
 */
export interface AlternateKey {
  /**
   * The name of the alternate key.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * A positive integer value representing the offset to mark the start of the alternate key part in the record byte array.
   *
   * @public
   */
  offset: number | undefined;

  /**
   * A strictly positive integer value representing the length of the alternate key.
   *
   * @public
   */
  length: number | undefined;

  /**
   * Indicates whether the alternate key values are supposed to be unique for the given data set.
   *
   * @public
   */
  allowDuplicates?: boolean | undefined;
}

/**
 * @public
 */
export interface CancelBatchJobExecutionRequest {
  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of the batch job execution.
   *
   * @public
   */
  executionId: string | undefined;

  /**
   * The Amazon Web Services Secrets Manager containing user's credentials for authentication and authorization for Cancel Batch Job
   * Execution operation.
   *
   * @public
   */
  authSecretsManagerArn?: string | undefined;
}

/**
 * @public
 */
export interface CancelBatchJobExecutionResponse {}

/**
 * Contains information about a validation exception field.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the exception field.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The message of the exception field.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * The application definition for a particular application.
 *
 * @public
 */
export type Definition =
  | Definition.ContentMember
  | Definition.S3LocationMember
  | Definition.$UnknownMember;

/**
 * @public
 */
export namespace Definition {
  /**
   * The S3 bucket that contains the application definition.
   *
   * @public
   */
  export interface S3LocationMember {
    s3Location: string;
    content?: never;
    $unknown?: never;
  }

  /**
   * The content of the application definition. This is a JSON object that contains the resource configuration/definitions that identify an
   * application.
   *
   * @public
   */
  export interface ContentMember {
    s3Location?: never;
    content: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3Location?: never;
    content?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3Location: (value: string) => T;
    content: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateApplicationRequest {
  /**
   * The unique identifier of the application.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The description of the application.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The type of the target platform for this application.
   *
   * @public
   */
  engineType: EngineType | undefined;

  /**
   * The application definition for this application. You can specify either inline JSON or an S3 bucket location.
   *
   * @public
   */
  definition: Definition | undefined;

  /**
   * A list of tags to apply to the application.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * A client token is a unique, case-sensitive string of up to 128 ASCII characters with ASCII values of 33-126 inclusive. It's generated
   * by the client to ensure idempotent operations, allowing for safe retries without unintended side effects.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The identifier of a customer managed key.
   *
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that identifies a role that the application uses to access Amazon Web Services resources that are not
   * part of the application or are in a different Amazon Web Services account.
   *
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateApplicationResponse {
  /**
   * The Amazon Resource Name (ARN) of the application.
   *
   * @public
   */
  applicationArn: string | undefined;

  /**
   * The unique application identifier.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The version number of the application.
   *
   * @public
   */
  applicationVersion: number | undefined;
}

/**
 * Defines an external storage location.
 *
 * @public
 */
export type ExternalLocation =
  | ExternalLocation.S3LocationMember
  | ExternalLocation.$UnknownMember;

/**
 * @public
 */
export namespace ExternalLocation {
  /**
   * The URI of the Amazon S3 bucket.
   *
   * @public
   */
  export interface S3LocationMember {
    s3Location: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3Location?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3Location: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Identifies a specific data set to export from an external location.
 *
 * @public
 */
export interface DataSetExportItem {
  /**
   * The data set.
   *
   * @public
   */
  datasetName: string | undefined;

  /**
   * The location of the data set.
   *
   * @public
   */
  externalLocation: ExternalLocation | undefined;
}

/**
 * Identifies one or more data sets you want to import with the CreateDataSetExportTask operation.
 *
 * @public
 */
export type DataSetExportConfig =
  | DataSetExportConfig.DataSetsMember
  | DataSetExportConfig.S3LocationMember
  | DataSetExportConfig.$UnknownMember;

/**
 * @public
 */
export namespace DataSetExportConfig {
  /**
   * The Amazon S3 location of the data sets.
   *
   * @public
   */
  export interface S3LocationMember {
    s3Location: string;
    dataSets?: never;
    $unknown?: never;
  }

  /**
   * The data sets.
   *
   * @public
   */
  export interface DataSetsMember {
    s3Location?: never;
    dataSets: DataSetExportItem[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3Location?: never;
    dataSets?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3Location: (value: string) => T;
    dataSets: (value: DataSetExportItem[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateDataSetExportTaskRequest {
  /**
   * The unique identifier of the application for which you want to export data sets.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The data set export task configuration.
   *
   * @public
   */
  exportConfig: DataSetExportConfig | undefined;

  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to create a data set export. The service
   * generates the clientToken when the API call is triggered. The token expires after one hour, so if you retry the API within this
   * timeframe with the same clientToken, you will get the same response. The service also handles deleting the clientToken after it
   * expires.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The identifier of a customer managed key.
   *
   * @public
   */
  kmsKeyId?: string | undefined;
}

/**
 * @public
 */
export interface CreateDataSetExportTaskResponse {
  /**
   * The task identifier. This operation is asynchronous. Use this identifier with the GetDataSetExportTask operation to obtain the status
   * of this task.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * The required attributes for a generation data group data set. A generation data set is one of a collection of successive, historically
 * related, catalogued data sets that together are known as a generation data group (GDG). Use this structure when you want to import a
 * GDG. For more information on GDG, see [Generation data sets](https://www.ibm.com/docs/en/zos/2.3.0?topic=guide-generation-data-sets).
 *
 * @public
 */
export interface GdgAttributes {
  /**
   * The maximum number of generation data sets, up to 255, in a GDG.
   *
   * @public
   */
  limit?: number | undefined;

  /**
   * The disposition of the data set in the catalog.
   *
   * @public
   */
  rollDisposition?: string | undefined;
}

/**
 * The supported properties for a PO type data set.
 *
 * @public
 */
export interface PoAttributes {
  /**
   * The format of the data set records.
   *
   * @public
   */
  format: string | undefined;

  /**
   * The character set encoding of the data set.
   *
   * @public
   */
  encoding?: string | undefined;

  /**
   * An array containing one or more filename extensions, allowing you to specify which files to be included as PDS member.
   *
   * @public
   */
  memberFileExtensions: string[] | undefined;
}

/**
 * The supported properties for a PS type data set.
 *
 * @public
 */
export interface PsAttributes {
  /**
   * The format of the data set records.
   *
   * @public
   */
  format: string | undefined;

  /**
   * The character set encoding of the data set.
   *
   * @public
   */
  encoding?: string | undefined;
}

/**
 * The primary key for a KSDS data set.
 *
 * @public
 */
export interface PrimaryKey {
  /**
   * A name for the Primary Key.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * A positive integer value representing the offset to mark the start of the primary key in the record byte array.
   *
   * @public
   */
  offset: number | undefined;

  /**
   * A strictly positive integer value representing the length of the primary key.
   *
   * @public
   */
  length: number | undefined;
}

/**
 * The attributes of a VSAM type data set.
 *
 * @public
 */
export interface VsamAttributes {
  /**
   * The record format of the data set.
   *
   * @public
   */
  format: string | undefined;

  /**
   * The character set used by the data set. Can be ASCII, EBCDIC, or unknown.
   *
   * @public
   */
  encoding?: string | undefined;

  /**
   * Indicates whether indexes for this dataset are stored as compressed values. If you have a large data set (typically &gt; 100 Mb),
   * consider setting this flag to True.
   *
   * @public
   */
  compressed?: boolean | undefined;

  /**
   * The primary key of the data set.
   *
   * @public
   */
  primaryKey?: PrimaryKey | undefined;

  /**
   * The alternate key definitions, if any. A legacy dataset might not have any alternate key defined, but if those alternate keys
   * definitions exist, provide them as some applications will make use of them.
   *
   * @public
   */
  alternateKeys?: AlternateKey[] | undefined;
}

/**
 * Additional details about the data set. Different attributes correspond to different data set organizations. The values are populated
 * based on datasetOrg, storageType and backend (Blu Age or Micro Focus).
 *
 * @public
 */
export type DatasetOrgAttributes =
  | DatasetOrgAttributes.GdgMember
  | DatasetOrgAttributes.PoMember
  | DatasetOrgAttributes.PsMember
  | DatasetOrgAttributes.VsamMember
  | DatasetOrgAttributes.$UnknownMember;

/**
 * @public
 */
export namespace DatasetOrgAttributes {
  /**
   * The details of a VSAM data set.
   *
   * @public
   */
  export interface VsamMember {
    vsam: VsamAttributes;
    gdg?: never;
    po?: never;
    ps?: never;
    $unknown?: never;
  }

  /**
   * The generation data group of the data set.
   *
   * @public
   */
  export interface GdgMember {
    vsam?: never;
    gdg: GdgAttributes;
    po?: never;
    ps?: never;
    $unknown?: never;
  }

  /**
   * The details of a PO type data set.
   *
   * @public
   */
  export interface PoMember {
    vsam?: never;
    gdg?: never;
    po: PoAttributes;
    ps?: never;
    $unknown?: never;
  }

  /**
   * The details of a PS type data set.
   *
   * @public
   */
  export interface PsMember {
    vsam?: never;
    gdg?: never;
    po?: never;
    ps: PsAttributes;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    vsam?: never;
    gdg?: never;
    po?: never;
    ps?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    vsam: (value: VsamAttributes) => T;
    gdg: (value: GdgAttributes) => T;
    po: (value: PoAttributes) => T;
    ps: (value: PsAttributes) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The length of the records in the data set.
 *
 * @public
 */
export interface RecordLength {
  /**
   * The minimum record length of a record.
   *
   * @public
   */
  min: number | undefined;

  /**
   * The maximum record length. In case of fixed, both minimum and maximum are the same.
   *
   * @public
   */
  max: number | undefined;
}

/**
 * Defines a data set.
 *
 * @public
 */
export interface DataSet {
  /**
   * The storage type of the data set: database or file system. For Micro Focus, database corresponds to datastore and file system
   * corresponds to EFS/FSX. For Blu Age, there is no support of file system and database corresponds to Blusam.
   *
   * @public
   */
  storageType?: string | undefined;

  /**
   * The logical identifier for a specific data set (in mainframe format).
   *
   * @public
   */
  datasetName: string | undefined;

  /**
   * The type of dataset. The only supported value is VSAM.
   *
   * @public
   */
  datasetOrg: DatasetOrgAttributes | undefined;

  /**
   * The relative location of the data set in the database or file system.
   *
   * @public
   */
  relativePath?: string | undefined;

  /**
   * The length of a record.
   *
   * @public
   */
  recordLength: RecordLength | undefined;
}

/**
 * Identifies a specific data set to import from an external location.
 *
 * @public
 */
export interface DataSetImportItem {
  /**
   * The data set.
   *
   * @public
   */
  dataSet: DataSet | undefined;

  /**
   * The location of the data set.
   *
   * @public
   */
  externalLocation: ExternalLocation | undefined;
}

/**
 * Identifies one or more data sets you want to import with the CreateDataSetImportTask operation.
 *
 * @public
 */
export type DataSetImportConfig =
  | DataSetImportConfig.DataSetsMember
  | DataSetImportConfig.S3LocationMember
  | DataSetImportConfig.$UnknownMember;

/**
 * @public
 */
export namespace DataSetImportConfig {
  /**
   * The Amazon S3 location of the data sets.
   *
   * @public
   */
  export interface S3LocationMember {
    s3Location: string;
    dataSets?: never;
    $unknown?: never;
  }

  /**
   * The data sets.
   *
   * @public
   */
  export interface DataSetsMember {
    s3Location?: never;
    dataSets: DataSetImportItem[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3Location?: never;
    dataSets?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3Location: (value: string) => T;
    dataSets: (value: DataSetImportItem[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateDataSetImportTaskRequest {
  /**
   * The unique identifier of the application for which you want to import data sets.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The data set import task configuration.
   *
   * @public
   */
  importConfig: DataSetImportConfig | undefined;

  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to create a data set import. The service
   * generates the clientToken when the API call is triggered. The token expires after one hour, so if you retry the API within this
   * timeframe with the same clientToken, you will get the same response. The service also handles deleting the clientToken after it
   * expires.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateDataSetImportTaskResponse {
  /**
   * The task identifier. This operation is asynchronous. Use this identifier with the GetDataSetImportTask operation to obtain the status
   * of this task.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * @public
 */
export interface CreateDeploymentRequest {
  /**
   * The identifier of the runtime environment where you want to deploy this application.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The application identifier.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The version of the application to deploy.
   *
   * @public
   */
  applicationVersion: number | undefined;

  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to create a deployment. The service generates
   * the clientToken when the API call is triggered. The token expires after one hour, so if you retry the API within this timeframe with
   * the same clientToken, you will get the same response. The service also handles deleting the clientToken after it expires.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateDeploymentResponse {
  /**
   * The unique identifier of the deployment.
   *
   * @public
   */
  deploymentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteApplicationRequest {
  /**
   * The unique identifier of the application you want to delete.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteApplicationResponse {}

/**
 * @public
 */
export interface DeleteApplicationFromEnvironmentRequest {
  /**
   * The unique identifier of the application you want to delete.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of the runtime environment where the application was previously deployed.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteApplicationFromEnvironmentResponse {}

/**
 * @public
 */
export interface GetApplicationRequest {
  /**
   * The identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * Contains a summary of a deployed application.
 *
 * @public
 */
export interface DeployedVersionSummary {
  /**
   * The version of the deployed application.
   *
   * @public
   */
  applicationVersion: number | undefined;

  /**
   * The status of the deployment.
   *
   * @public
   */
  status: DeploymentLifecycle | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * Defines an application version summary.
 *
 * @public
 */
export interface ApplicationVersionSummary {
  /**
   * The application version.
   *
   * @public
   */
  applicationVersion: number | undefined;

  /**
   * The status of the application.
   *
   * @public
   */
  status: ApplicationVersionLifecycle | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The timestamp when the application version was created.
   *
   * @public
   */
  creationTime: Date | undefined;
}

/**
 * A subset of the attributes that describe a log group. In CloudWatch a log group is a group of log streams that share the same
 * retention, monitoring, and access control settings.
 *
 * @public
 */
export interface LogGroupSummary {
  /**
   * The type of log.
   *
   * @public
   */
  logType: string | undefined;

  /**
   * The name of the log group.
   *
   * @public
   */
  logGroupName: string | undefined;
}

/**
 * @public
 */
export interface GetApplicationResponse {
  /**
   * The unique identifier of the application.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The description of the application.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the application.
   *
   * @public
   */
  applicationArn: string | undefined;

  /**
   * The status of the application.
   *
   * @public
   */
  status: ApplicationLifecycle | undefined;

  /**
   * The latest version of the application.
   *
   * @public
   */
  latestVersion: ApplicationVersionSummary | undefined;

  /**
   * The version of the application that is deployed.
   *
   * @public
   */
  deployedVersion?: DeployedVersionSummary | undefined;

  /**
   * The type of the target platform for the application.
   *
   * @public
   */
  engineType: EngineType | undefined;

  /**
   * The list of log summaries. Each log summary includes the log type as well as the log group identifier. These are CloudWatch logs.
   * Amazon Web Services Mainframe Modernization pushes the application log to CloudWatch under the customer's account.
   *
   * @public
   */
  logGroups?: LogGroupSummary[] | undefined;

  /**
   * The timestamp when this application was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The timestamp when you last started the application. Null until the application runs for the first time.
   *
   * @public
   */
  lastStartTime?: Date | undefined;

  /**
   * A list of tags associated with the application.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The identifier of the runtime environment where you want to deploy the application.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * Returns the Amazon Resource Names (ARNs) of the target groups that are attached to the network load balancer.
   *
   * @public
   */
  targetGroupArns?: string[] | undefined;

  /**
   * The Amazon Resource Name (ARN) for the network load balancer listener created in your Amazon Web Services account. Amazon Web Services
   * Mainframe Modernization creates this listener for you the first time you deploy an application.
   *
   * @public
   */
  listenerArns?: string[] | undefined;

  /**
   * The port associated with the network load balancer listener created in your Amazon Web Services account.
   *
   * @public
   */
  listenerPorts?: number[] | undefined;

  /**
   * The public DNS name of the load balancer created in your Amazon Web Services account.
   *
   * @public
   */
  loadBalancerDnsName?: string | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The identifier of a customer managed key.
   *
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role associated with the application.
   *
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * @public
 */
export interface GetApplicationVersionRequest {
  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The specific version of the application.
   *
   * @public
   */
  applicationVersion: number | undefined;
}

/**
 * @public
 */
export interface GetApplicationVersionResponse {
  /**
   * The name of the application version.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The specific version of the application.
   *
   * @public
   */
  applicationVersion: number | undefined;

  /**
   * The application description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The content of the application definition. This is a JSON object that contains the resource configuration and definitions that identify
   * an application.
   *
   * @public
   */
  definitionContent: string | undefined;

  /**
   * The status of the application version.
   *
   * @public
   */
  status: ApplicationVersionLifecycle | undefined;

  /**
   * The timestamp when the application version was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * @public
 */
export interface GetBatchJobExecutionRequest {
  /**
   * The identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of the batch job execution.
   *
   * @public
   */
  executionId: string | undefined;
}

/**
 * A batch job identifier in which the batch job to run is identified by the file name and the relative path to the file name.
 *
 * @public
 */
export interface FileBatchJobIdentifier {
  /**
   * The file name for the batch job identifier.
   *
   * @public
   */
  fileName: string | undefined;

  /**
   * The relative path to the file name for the batch job identifier.
   *
   * @public
   */
  folderPath?: string | undefined;
}

/**
 * Provides step/procedure step information for a restart batch job operation.
 *
 * @public
 */
export interface JobStepRestartMarker {
  /**
   * The step name that a batch job was restarted from.
   *
   * @public
   */
  fromStep: string | undefined;

  /**
   * The procedure step name that a batch job was restarted from.
   *
   * @public
   */
  fromProcStep?: string | undefined;

  /**
   * The step name that a batch job was restarted to.
   *
   * @public
   */
  toStep?: string | undefined;

  /**
   * The procedure step name that a batch job was restarted to.
   *
   * @public
   */
  toProcStep?: string | undefined;

  /**
   * Skip selected step and issue a restart from immediate successor step for an Amazon Web Services Blu Age application batch job.
   *
   * @public
   */
  stepCheckpoint?: number | undefined;

  /**
   * The step-level checkpoint timestamp (creation or last modification) for an Amazon Web Services Blu Age application batch job.
   *
   * @public
   */
  skip?: boolean | undefined;
}

/**
 * An identifier for the `StartBatchJob` API to show that it is a restart operation.
 *
 * @public
 */
export interface RestartBatchJobIdentifier {
  /**
   * The `executionId` from the `StartBatchJob` response when the job ran for the first time.
   *
   * @public
   */
  executionId: string | undefined;

  /**
   * The step/procedure step information for a restart batch job operation.
   *
   * @public
   */
  jobStepRestartMarker: JobStepRestartMarker | undefined;
}

/**
 * Identifies a specific batch job.
 *
 * @public
 */
export type JobIdentifier =
  | JobIdentifier.FileNameMember
  | JobIdentifier.ScriptNameMember
  | JobIdentifier.$UnknownMember;

/**
 * @public
 */
export namespace JobIdentifier {
  /**
   * The name of the file that contains the batch job definition.
   *
   * @public
   */
  export interface FileNameMember {
    fileName: string;
    scriptName?: never;
    $unknown?: never;
  }

  /**
   * The name of the script that contains the batch job definition.
   *
   * @public
   */
  export interface ScriptNameMember {
    fileName?: never;
    scriptName: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fileName?: never;
    scriptName?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fileName: (value: string) => T;
    scriptName: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A batch job identifier in which the batch jobs to run are identified by an Amazon S3 location.
 *
 * @public
 */
export interface S3BatchJobIdentifier {
  /**
   * The Amazon S3 bucket that contains the batch job definitions.
   *
   * @public
   */
  bucket: string | undefined;

  /**
   * The key prefix that specifies the path to the folder in the S3 bucket that has the batch job definitions.
   *
   * @public
   */
  keyPrefix?: string | undefined;

  /**
   * Identifies the batch job definition. This identifier can also point to any batch job definition that already exists in the application
   * or to one of the batch job definitions within the directory that is specified in `keyPrefix`.
   *
   * @public
   */
  identifier: JobIdentifier | undefined;
}

/**
 * A batch job identifier in which the batch job to run is identified by the script name.
 *
 * @public
 */
export interface ScriptBatchJobIdentifier {
  /**
   * The name of the script containing the batch job definition.
   *
   * @public
   */
  scriptName: string | undefined;
}

/**
 * Identifies a specific batch job.
 *
 * @public
 */
export type BatchJobIdentifier =
  | BatchJobIdentifier.FileBatchJobIdentifierMember
  | BatchJobIdentifier.RestartBatchJobIdentifierMember
  | BatchJobIdentifier.S3BatchJobIdentifierMember
  | BatchJobIdentifier.ScriptBatchJobIdentifierMember
  | BatchJobIdentifier.$UnknownMember;

/**
 * @public
 */
export namespace BatchJobIdentifier {
  /**
   * Specifies a file associated with a specific batch job.
   *
   * @public
   */
  export interface FileBatchJobIdentifierMember {
    fileBatchJobIdentifier: FileBatchJobIdentifier;
    scriptBatchJobIdentifier?: never;
    s3BatchJobIdentifier?: never;
    restartBatchJobIdentifier?: never;
    $unknown?: never;
  }

  /**
   * A batch job identifier in which the batch job to run is identified by the script name.
   *
   * @public
   */
  export interface ScriptBatchJobIdentifierMember {
    fileBatchJobIdentifier?: never;
    scriptBatchJobIdentifier: ScriptBatchJobIdentifier;
    s3BatchJobIdentifier?: never;
    restartBatchJobIdentifier?: never;
    $unknown?: never;
  }

  /**
   * Specifies an Amazon S3 location that identifies the batch jobs that you want to run. Use this identifier to run ad hoc batch jobs.
   *
   * @public
   */
  export interface S3BatchJobIdentifierMember {
    fileBatchJobIdentifier?: never;
    scriptBatchJobIdentifier?: never;
    s3BatchJobIdentifier: S3BatchJobIdentifier;
    restartBatchJobIdentifier?: never;
    $unknown?: never;
  }

  /**
   * Specifies the required information for restart, including `executionId` and `JobStepRestartMarker`.
   *
   * @public
   */
  export interface RestartBatchJobIdentifierMember {
    fileBatchJobIdentifier?: never;
    scriptBatchJobIdentifier?: never;
    s3BatchJobIdentifier?: never;
    restartBatchJobIdentifier: RestartBatchJobIdentifier;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fileBatchJobIdentifier?: never;
    scriptBatchJobIdentifier?: never;
    s3BatchJobIdentifier?: never;
    restartBatchJobIdentifier?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fileBatchJobIdentifier: (value: FileBatchJobIdentifier) => T;
    scriptBatchJobIdentifier: (value: ScriptBatchJobIdentifier) => T;
    s3BatchJobIdentifier: (value: S3BatchJobIdentifier) => T;
    restartBatchJobIdentifier: (value: RestartBatchJobIdentifier) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetBatchJobExecutionResponse {
  /**
   * The unique identifier for this batch job execution.
   *
   * @public
   */
  executionId: string | undefined;

  /**
   * The identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier for this batch job.
   *
   * @public
   */
  jobId?: string | undefined;

  /**
   * The name of this batch job.
   *
   * @public
   */
  jobName?: string | undefined;

  /**
   * The user for the job.
   *
   * @public
   */
  jobUser?: string | undefined;

  /**
   * The type of job.
   *
   * @public
   */
  jobType?: BatchJobType | undefined;

  /**
   * The status of the batch job execution.
   *
   * @public
   */
  status: BatchJobExecutionStatus | undefined;

  /**
   * The timestamp when the batch job execution started.
   *
   * @public
   */
  startTime: Date | undefined;

  /**
   * The timestamp when the batch job execution ended.
   *
   * @public
   */
  endTime?: Date | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The batch job return code from either the Blu Age or Micro Focus runtime engines. For more information, see [Batch return
   * codes](https://www.ibm.com/docs/en/was/8.5.5?topic=model-batch-return-codes) in the *IBM WebSphere Application Server* documentation.
   *
   * @public
   */
  returnCode?: string | undefined;

  /**
   * The unique identifier of this batch job.
   *
   * @public
   */
  batchJobIdentifier?: BatchJobIdentifier | undefined;

  /**
   * The step/procedure step information for the restart batch job operation.
   *
   * @public
   */
  jobStepRestartMarker?: JobStepRestartMarker | undefined;
}

/**
 * @public
 */
export interface GetDataSetDetailsRequest {
  /**
   * The unique identifier of the application that this data set is associated with.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The name of the data set.
   *
   * @public
   */
  dataSetName: string | undefined;
}

/**
 * The required attributes for a generation data group data set. A generation data set is one of a collection of successive, historically
 * related, catalogued data sets that together are known as a generation data group (GDG). Use this structure when you want to import a
 * GDG. For more information on GDG, see [Generation data sets](https://www.ibm.com/docs/en/zos/2.3.0?topic=guide-generation-data-sets).
 *
 * @public
 */
export interface GdgDetailAttributes {
  /**
   * The maximum number of generation data sets, up to 255, in a GDG.
   *
   * @public
   */
  limit?: number | undefined;

  /**
   * The disposition of the data set in the catalog.
   *
   * @public
   */
  rollDisposition?: string | undefined;
}

/**
 * The supported properties for a PO type data set.
 *
 * @public
 */
export interface PoDetailAttributes {
  /**
   * The format of the data set records.
   *
   * @public
   */
  format: string | undefined;

  /**
   * The character set encoding of the data set.
   *
   * @public
   */
  encoding: string | undefined;
}

/**
 * The supported properties for a PS type data set.
 *
 * @public
 */
export interface PsDetailAttributes {
  /**
   * The format of the data set records.
   *
   * @public
   */
  format: string | undefined;

  /**
   * The character set encoding of the data set.
   *
   * @public
   */
  encoding: string | undefined;
}

/**
 * The attributes of a VSAM type data set.
 *
 * @public
 */
export interface VsamDetailAttributes {
  /**
   * The character set used by the data set. Can be ASCII, EBCDIC, or unknown.
   *
   * @public
   */
  encoding?: string | undefined;

  /**
   * The record format of the data set.
   *
   * @public
   */
  recordFormat?: string | undefined;

  /**
   * Indicates whether indexes for this dataset are stored as compressed values. If you have a large data set (typically &gt; 100 Mb),
   * consider setting this flag to True.
   *
   * @public
   */
  compressed?: boolean | undefined;

  /**
   * If set to True, enforces loading the data set into cache before it’s used by the application.
   *
   * @public
   */
  cacheAtStartup?: boolean | undefined;

  /**
   * The primary key of the data set.
   *
   * @public
   */
  primaryKey?: PrimaryKey | undefined;

  /**
   * The alternate key definitions, if any. A legacy dataset might not have any alternate key defined, but if those alternate keys
   * definitions exist, provide them as some applications will make use of them.
   *
   * @public
   */
  alternateKeys?: AlternateKey[] | undefined;
}

/**
 * Additional details about the data set. Different attributes correspond to different data set organizations. The values are populated
 * based on datasetOrg, storageType and backend (Blu Age or Micro Focus).
 *
 * @public
 */
export type DatasetDetailOrgAttributes =
  | DatasetDetailOrgAttributes.GdgMember
  | DatasetDetailOrgAttributes.PoMember
  | DatasetDetailOrgAttributes.PsMember
  | DatasetDetailOrgAttributes.VsamMember
  | DatasetDetailOrgAttributes.$UnknownMember;

/**
 * @public
 */
export namespace DatasetDetailOrgAttributes {
  /**
   * The details of a VSAM data set.
   *
   * @public
   */
  export interface VsamMember {
    vsam: VsamDetailAttributes;
    gdg?: never;
    po?: never;
    ps?: never;
    $unknown?: never;
  }

  /**
   * The generation data group of the data set.
   *
   * @public
   */
  export interface GdgMember {
    vsam?: never;
    gdg: GdgDetailAttributes;
    po?: never;
    ps?: never;
    $unknown?: never;
  }

  /**
   * The details of a PO type data set.
   *
   * @public
   */
  export interface PoMember {
    vsam?: never;
    gdg?: never;
    po: PoDetailAttributes;
    ps?: never;
    $unknown?: never;
  }

  /**
   * The details of a PS type data set.
   *
   * @public
   */
  export interface PsMember {
    vsam?: never;
    gdg?: never;
    po?: never;
    ps: PsDetailAttributes;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    vsam?: never;
    gdg?: never;
    po?: never;
    ps?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    vsam: (value: VsamDetailAttributes) => T;
    gdg: (value: GdgDetailAttributes) => T;
    po: (value: PoDetailAttributes) => T;
    ps: (value: PsDetailAttributes) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetDataSetDetailsResponse {
  /**
   * The name of the data set.
   *
   * @public
   */
  dataSetName: string | undefined;

  /**
   * The type of data set. The only supported value is VSAM.
   *
   * @public
   */
  dataSetOrg?: DatasetDetailOrgAttributes | undefined;

  /**
   * The length of records in the data set.
   *
   * @public
   */
  recordLength?: number | undefined;

  /**
   * The location where the data set is stored.
   *
   * @public
   */
  location?: string | undefined;

  /**
   * The size of the block on disk.
   *
   * @public
   */
  blocksize?: number | undefined;

  /**
   * The timestamp when the data set was created.
   *
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * The last time the data set was updated.
   *
   * @public
   */
  lastUpdatedTime?: Date | undefined;

  /**
   * The last time the data set was referenced.
   *
   * @public
   */
  lastReferencedTime?: Date | undefined;

  /**
   * File size of the dataset.
   *
   * @public
   */
  fileSize?: number | undefined;
}

/**
 * @public
 */
export interface GetDataSetExportTaskRequest {
  /**
   * The application identifier.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The task identifier returned by the CreateDataSetExportTask operation.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * Represents a summary of data set exports.
 *
 * @public
 */
export interface DataSetExportSummary {
  /**
   * The total number of data set exports.
   *
   * @public
   */
  total: number | undefined;

  /**
   * The number of data set exports that have succeeded.
   *
   * @public
   */
  succeeded: number | undefined;

  /**
   * The number of data set exports that have failed.
   *
   * @public
   */
  failed: number | undefined;

  /**
   * The number of data set exports that are pending.
   *
   * @public
   */
  pending: number | undefined;

  /**
   * The number of data set exports that are in progress.
   *
   * @public
   */
  inProgress: number | undefined;
}

/**
 * @public
 */
export interface GetDataSetExportTaskResponse {
  /**
   * The task identifier.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The status of the task.
   *
   * @public
   */
  status: DataSetTaskLifecycle | undefined;

  /**
   * A summary of the status of the task.
   *
   * @public
   */
  summary?: DataSetExportSummary | undefined;

  /**
   * If dataset export failed, the failure reason will show here.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The identifier of a customer managed key used for exported data set encryption.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface GetDataSetImportTaskRequest {
  /**
   * The application identifier.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The task identifier returned by the CreateDataSetImportTask operation.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * Represents a summary of data set imports.
 *
 * @public
 */
export interface DataSetImportSummary {
  /**
   * The total number of data set imports.
   *
   * @public
   */
  total: number | undefined;

  /**
   * The number of data set imports that have succeeded.
   *
   * @public
   */
  succeeded: number | undefined;

  /**
   * The number of data set imports that have failed.
   *
   * @public
   */
  failed: number | undefined;

  /**
   * The number of data set imports that are pending.
   *
   * @public
   */
  pending: number | undefined;

  /**
   * The number of data set imports that are in progress.
   *
   * @public
   */
  inProgress: number | undefined;
}

/**
 * @public
 */
export interface GetDataSetImportTaskResponse {
  /**
   * The task identifier.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The status of the task.
   *
   * @public
   */
  status: DataSetTaskLifecycle | undefined;

  /**
   * A summary of the status of the task.
   *
   * @public
   */
  summary?: DataSetImportSummary | undefined;
}

/**
 * @public
 */
export interface GetDeploymentRequest {
  /**
   * The unique identifier for the deployment.
   *
   * @public
   */
  deploymentId: string | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * @public
 */
export interface GetDeploymentResponse {
  /**
   * The unique identifier of the deployment.
   *
   * @public
   */
  deploymentId: string | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of the runtime environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The application version.
   *
   * @public
   */
  applicationVersion: number | undefined;

  /**
   * The status of the deployment.
   *
   * @public
   */
  status: DeploymentLifecycle | undefined;

  /**
   * The timestamp when the deployment was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListApplicationsRequest {
  /**
   * A pagination token to control the number of applications displayed in the list.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of applications to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The names of the applications.
   *
   * @public
   */
  names?: string[] | undefined;

  /**
   * The unique identifier of the runtime environment where the applications are deployed.
   *
   * @public
   */
  environmentId?: string | undefined;
}

/**
 * A subset of the possible application attributes. Used in the application list.
 *
 * @public
 */
export interface ApplicationSummary {
  /**
   * The name of the application.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The description of the application.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the application.
   *
   * @public
   */
  applicationArn: string | undefined;

  /**
   * The version of the application.
   *
   * @public
   */
  applicationVersion: number | undefined;

  /**
   * The status of the application.
   *
   * @public
   */
  status: ApplicationLifecycle | undefined;

  /**
   * The type of the target platform for this application.
   *
   * @public
   */
  engineType: EngineType | undefined;

  /**
   * The timestamp when the application was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The unique identifier of the runtime environment that hosts this application.
   *
   * @public
   */
  environmentId?: string | undefined;

  /**
   * The timestamp when you last started the application. Null until the application runs for the first time.
   *
   * @public
   */
  lastStartTime?: Date | undefined;

  /**
   * Indicates the status of the latest version of the application.
   *
   * @public
   */
  versionStatus?: ApplicationVersionLifecycle | undefined;

  /**
   * Indicates either an ongoing deployment or if the application has ever deployed successfully.
   *
   * @public
   */
  deploymentStatus?: ApplicationDeploymentLifecycle | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role associated with the application.
   *
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * @public
 */
export interface ListApplicationsResponse {
  /**
   * Returns a list of summary details for all the applications in a runtime environment.
   *
   * @public
   */
  applications: ApplicationSummary[] | undefined;

  /**
   * A pagination token that's returned when the response doesn't contain all applications.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListApplicationVersionsRequest {
  /**
   * A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning
   * of the list, exclude this parameter.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of application versions to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * @public
 */
export interface ListApplicationVersionsResponse {
  /**
   * The list of application versions.
   *
   * @public
   */
  applicationVersions: ApplicationVersionSummary[] | undefined;

  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to this operation to retrieve the next set
   * of items.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBatchJobDefinitionsRequest {
  /**
   * A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning
   * of the list, exclude this parameter.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of batch job definitions to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * If the batch job definition is a FileBatchJobDefinition, the prefix allows you to search on the file names of FileBatchJobDefinitions.
   *
   * @public
   */
  prefix?: string | undefined;
}

/**
 * A file containing a batch job definition.
 *
 * @public
 */
export interface FileBatchJobDefinition {
  /**
   * The name of the file containing the batch job definition.
   *
   * @public
   */
  fileName: string | undefined;

  /**
   * The path to the file containing the batch job definition.
   *
   * @public
   */
  folderPath?: string | undefined;
}

/**
 * A batch job definition contained in a script.
 *
 * @public
 */
export interface ScriptBatchJobDefinition {
  /**
   * The name of the script containing the batch job definition.
   *
   * @public
   */
  scriptName: string | undefined;
}

/**
 * Defines the details of a batch job.
 *
 * @public
 */
export type BatchJobDefinition =
  | BatchJobDefinition.FileBatchJobDefinitionMember
  | BatchJobDefinition.ScriptBatchJobDefinitionMember
  | BatchJobDefinition.$UnknownMember;

/**
 * @public
 */
export namespace BatchJobDefinition {
  /**
   * Specifies a file containing a batch job definition.
   *
   * @public
   */
  export interface FileBatchJobDefinitionMember {
    fileBatchJobDefinition: FileBatchJobDefinition;
    scriptBatchJobDefinition?: never;
    $unknown?: never;
  }

  /**
   * A script containing a batch job definition.
   *
   * @public
   */
  export interface ScriptBatchJobDefinitionMember {
    fileBatchJobDefinition?: never;
    scriptBatchJobDefinition: ScriptBatchJobDefinition;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fileBatchJobDefinition?: never;
    scriptBatchJobDefinition?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fileBatchJobDefinition: (value: FileBatchJobDefinition) => T;
    scriptBatchJobDefinition: (value: ScriptBatchJobDefinition) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ListBatchJobDefinitionsResponse {
  /**
   * The list of batch job definitions.
   *
   * @public
   */
  batchJobDefinitions: BatchJobDefinition[] | undefined;

  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to this operation to retrieve the next set
   * of items.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBatchJobExecutionsRequest {
  /**
   * A pagination token to control the number of batch job executions displayed in the list.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of batch job executions to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of each batch job execution.
   *
   * @public
   */
  executionIds?: string[] | undefined;

  /**
   * The name of each batch job execution.
   *
   * @public
   */
  jobName?: string | undefined;

  /**
   * The status of the batch job executions.
   *
   * @public
   */
  status?: BatchJobExecutionStatus | undefined;

  /**
   * The time after which the batch job executions started.
   *
   * @public
   */
  startedAfter?: Date | undefined;

  /**
   * The time before the batch job executions started.
   *
   * @public
   */
  startedBefore?: Date | undefined;
}

/**
 * A subset of the possible batch job attributes. Used in the batch job list.
 *
 * @public
 */
export interface BatchJobExecutionSummary {
  /**
   * The unique identifier of this execution of the batch job.
   *
   * @public
   */
  executionId: string | undefined;

  /**
   * The unique identifier of the application that hosts this batch job.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of a particular batch job.
   *
   * @public
   */
  jobId?: string | undefined;

  /**
   * The name of a particular batch job.
   *
   * @public
   */
  jobName?: string | undefined;

  /**
   * The type of a particular batch job execution.
   *
   * @public
   */
  jobType?: BatchJobType | undefined;

  /**
   * The status of a particular batch job execution.
   *
   * @public
   */
  status: BatchJobExecutionStatus | undefined;

  /**
   * The timestamp when a particular batch job execution started.
   *
   * @public
   */
  startTime: Date | undefined;

  /**
   * The timestamp when this batch job execution ended.
   *
   * @public
   */
  endTime?: Date | undefined;

  /**
   * The batch job return code from either the Blu Age or Micro Focus runtime engines. For more information, see [Batch return
   * codes](https://www.ibm.com/docs/en/was/8.5.5?topic=model-batch-return-codes) in the *IBM WebSphere Application Server* documentation.
   *
   * @public
   */
  returnCode?: string | undefined;

  /**
   * The unique identifier of this batch job.
   *
   * @public
   */
  batchJobIdentifier?: BatchJobIdentifier | undefined;
}

/**
 * @public
 */
export interface ListBatchJobExecutionsResponse {
  /**
   * Returns a list of batch job executions for an application.
   *
   * @public
   */
  batchJobExecutions: BatchJobExecutionSummary[] | undefined;

  /**
   * A pagination token that's returned when the response doesn't contain all batch job executions.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBatchJobRestartPointsRequest {
  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of the batch job execution.
   *
   * @public
   */
  executionId: string | undefined;

  /**
   * The Amazon Web Services Secrets Manager containing user's credentials for authentication and authorization for List Batch Job Restart
   * Points operation.
   *
   * @public
   */
  authSecretsManagerArn?: string | undefined;
}

/**
 * Provides information related to a job step.
 *
 * @public
 */
export interface JobStep {
  /**
   * The number of a step.
   *
   * @public
   */
  stepNumber?: number | undefined;

  /**
   * The name of a step.
   *
   * @public
   */
  stepName?: string | undefined;

  /**
   * The number of a procedure step.
   *
   * @public
   */
  procStepNumber?: number | undefined;

  /**
   * The name of a procedure step.
   *
   * @public
   */
  procStepName?: string | undefined;

  /**
   * The condition code of a step.
   *
   * @public
   */
  stepCondCode?: string | undefined;

  /**
   * Specifies if a step can be restarted or not.
   *
   * @public
   */
  stepRestartable?: boolean | undefined;

  /**
   * A registered step-level checkpoint identifier that can be used for restarting an Amazon Web Services Blu Age application batch job.
   *
   * @public
   */
  stepCheckpoint?: number | undefined;

  /**
   * The step-level checkpoint status for an Amazon Web Services Blu Age application batch job.
   *
   * @public
   */
  stepCheckpointStatus?: string | undefined;

  /**
   * The step-level checkpoint status for an Amazon Web Services Blu Age application batch job.
   *
   * @public
   */
  stepCheckpointTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListBatchJobRestartPointsResponse {
  /**
   * Returns all the batch job steps and related information for a batch job that previously ran.
   *
   * @public
   */
  batchJobSteps?: JobStep[] | undefined;
}

/**
 * @public
 */
export interface ListDataSetExportHistoryRequest {
  /**
   * A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning
   * of the list, exclude this parameter.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of objects to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * Contains information about a data set export task.
 *
 * @public
 */
export interface DataSetExportTask {
  /**
   * The identifier of the data set export task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The status of the data set export task.
   *
   * @public
   */
  status: DataSetTaskLifecycle | undefined;

  /**
   * A summary of the data set export task.
   *
   * @public
   */
  summary: DataSetExportSummary | undefined;

  /**
   * If dataset exports failed, the failure reason will show here.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListDataSetExportHistoryResponse {
  /**
   * The data set export tasks.
   *
   * @public
   */
  dataSetExportTasks: DataSetExportTask[] | undefined;

  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to this operation to retrieve the next set
   * of items.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDataSetImportHistoryRequest {
  /**
   * A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning
   * of the list, exclude this parameter.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of objects to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * Contains information about a data set import task.
 *
 * @public
 */
export interface DataSetImportTask {
  /**
   * The identifier of the data set import task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The status of the data set import task.
   *
   * @public
   */
  status: DataSetTaskLifecycle | undefined;

  /**
   * A summary of the data set import task.
   *
   * @public
   */
  summary: DataSetImportSummary | undefined;

  /**
   * If dataset import failed, the failure reason will show here.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListDataSetImportHistoryResponse {
  /**
   * The data set import tasks.
   *
   * @public
   */
  dataSetImportTasks: DataSetImportTask[] | undefined;

  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to this operation to retrieve the next set
   * of items.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDataSetsRequest {
  /**
   * The unique identifier of the application for which you want to list the associated data sets.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning
   * of the list, exclude this parameter.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of objects to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The prefix of the data set name, which you can use to filter the list of data sets.
   *
   * @public
   */
  prefix?: string | undefined;

  /**
   * Filter dataset name matching the specified pattern. Can use * and % as wild cards.
   *
   * @public
   */
  nameFilter?: string | undefined;
}

/**
 * A subset of the possible data set attributes.
 *
 * @public
 */
export interface DataSetSummary {
  /**
   * The name of the data set.
   *
   * @public
   */
  dataSetName: string | undefined;

  /**
   * The type of data set. The only supported value is VSAM.
   *
   * @public
   */
  dataSetOrg?: string | undefined;

  /**
   * The format of the data set.
   *
   * @public
   */
  format?: string | undefined;

  /**
   * The timestamp when the data set was created.
   *
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * The last time the data set was updated.
   *
   * @public
   */
  lastUpdatedTime?: Date | undefined;

  /**
   * The last time the data set was referenced.
   *
   * @public
   */
  lastReferencedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListDataSetsResponse {
  /**
   * The list of data sets, containing information including the creation time, the data set name, the data set organization, the data set
   * format, and the last time the data set was referenced or updated.
   *
   * @public
   */
  dataSets: DataSetSummary[] | undefined;

  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to this operation to retrieve the next set
   * of items.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsRequest {
  /**
   * A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning
   * of the list, exclude this parameter.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of objects to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The application identifier.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * A subset of information about a specific deployment.
 *
 * @public
 */
export interface DeploymentSummary {
  /**
   * The unique identifier of the deployment.
   *
   * @public
   */
  deploymentId: string | undefined;

  /**
   * The unique identifier of the application.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of the runtime environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The version of the application.
   *
   * @public
   */
  applicationVersion: number | undefined;

  /**
   * The current status of the deployment.
   *
   * @public
   */
  status: DeploymentLifecycle | undefined;

  /**
   * The timestamp when the deployment was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsResponse {
  /**
   * The list of deployments that is returned.
   *
   * @public
   */
  deployments: DeploymentSummary[] | undefined;

  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to this operation to retrieve the next set
   * of items.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface StartApplicationRequest {
  /**
   * The unique identifier of the application you want to start.
   *
   * @public
   */
  applicationId: string | undefined;
}

/**
 * @public
 */
export interface StartApplicationResponse {}

/**
 * @public
 */
export interface StartBatchJobRequest {
  /**
   * The unique identifier of the application associated with this batch job.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The unique identifier of the batch job.
   *
   * @public
   */
  batchJobIdentifier: BatchJobIdentifier | undefined;

  /**
   * The collection of batch job parameters. For details about limits for keys and values, see [Coding variables in
   * JCL](https://www.ibm.com/docs/en/workload-automation/9.3.0?topic=zos-coding-variables-in-jcl).
   *
   * @public
   */
  jobParams?: Record<string, string> | undefined;

  /**
   * The Amazon Web Services Secrets Manager containing user's credentials for authentication and authorization for Start Batch Job
   * execution operation.
   *
   * @public
   */
  authSecretsManagerArn?: string | undefined;
}

/**
 * @public
 */
export interface StartBatchJobResponse {
  /**
   * The unique identifier of this execution of the batch job.
   *
   * @public
   */
  executionId: string | undefined;
}

/**
 * @public
 */
export interface StopApplicationRequest {
  /**
   * The unique identifier of the application you want to stop.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * Stopping an application process can take a long time. Setting this parameter to true lets you force stop the application so you don't
   * need to wait until the process finishes to apply another action on the application. The default value is false.
   *
   * @public
   */
  forceStop?: boolean | undefined;
}

/**
 * @public
 */
export interface StopApplicationResponse {}

/**
 * @public
 */
export interface UpdateApplicationRequest {
  /**
   * The unique identifier of the application you want to update.
   *
   * @public
   */
  applicationId: string | undefined;

  /**
   * The description of the application to update.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The current version of the application to update.
   *
   * @public
   */
  currentApplicationVersion: number | undefined;

  /**
   * The application definition for this application. You can specify either inline JSON or an S3 bucket location.
   *
   * @public
   */
  definition?: Definition | undefined;
}

/**
 * @public
 */
export interface UpdateApplicationResponse {
  /**
   * The new version of the application.
   *
   * @public
   */
  applicationVersion: number | undefined;
}

/**
 * Defines the details of a high availability configuration.
 *
 * @public
 */
export interface HighAvailabilityConfig {
  /**
   * The number of instances in a high availability configuration. The minimum possible value is 1 and the maximum is 100.
   *
   * @public
   */
  desiredCapacity: number | undefined;
}

/**
 * Defines the storage configuration for an Amazon EFS file system.
 *
 * @public
 */
export interface EfsStorageConfiguration {
  /**
   * The file system identifier.
   *
   * @public
   */
  fileSystemId: string | undefined;

  /**
   * The mount point for the file system.
   *
   * @public
   */
  mountPoint: string | undefined;
}

/**
 * Defines the storage configuration for an Amazon FSx file system.
 *
 * @public
 */
export interface FsxStorageConfiguration {
  /**
   * The file system identifier.
   *
   * @public
   */
  fileSystemId: string | undefined;

  /**
   * The mount point for the file system.
   *
   * @public
   */
  mountPoint: string | undefined;
}

/**
 * Defines the storage configuration for a runtime environment.
 *
 * @public
 */
export type StorageConfiguration =
  | StorageConfiguration.EfsMember
  | StorageConfiguration.FsxMember
  | StorageConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace StorageConfiguration {
  /**
   * Defines the storage configuration for an Amazon EFS file system.
   *
   * @public
   */
  export interface EfsMember {
    efs: EfsStorageConfiguration;
    fsx?: never;
    $unknown?: never;
  }

  /**
   * Defines the storage configuration for an Amazon FSx file system.
   *
   * @public
   */
  export interface FsxMember {
    efs?: never;
    fsx: FsxStorageConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    efs?: never;
    fsx?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    efs: (value: EfsStorageConfiguration) => T;
    fsx: (value: FsxStorageConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateEnvironmentRequest {
  /**
   * The name of the runtime environment. Must be unique within the account.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of instance for the runtime environment.
   *
   * @public
   */
  instanceType: string | undefined;

  /**
   * The description of the runtime environment.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The engine type for the runtime environment.
   *
   * @public
   */
  engineType: EngineType | undefined;

  /**
   * The version of the engine type for the runtime environment.
   *
   * @public
   */
  engineVersion?: string | undefined;

  /**
   * The list of subnets associated with the VPC for this runtime environment.
   *
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * The list of security groups for the VPC associated with this runtime environment.
   *
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * Optional. The storage configurations for this runtime environment.
   *
   * @public
   */
  storageConfigurations?: StorageConfiguration[] | undefined;

  /**
   * Specifies whether the runtime environment is publicly accessible.
   *
   * @public
   */
  publiclyAccessible?: boolean | undefined;

  /**
   * The details of a high availability configuration for this runtime environment.
   *
   * @public
   */
  highAvailabilityConfig?: HighAvailabilityConfig | undefined;

  /**
   * The tags for the runtime environment.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Configures the maintenance window that you want for the runtime environment. The maintenance window must have the format
   * `ddd:hh24:mi-ddd:hh24:mi` and must be less than 24 hours. The following two examples are valid maintenance windows:
   * `sun:23:45-mon:00:15` or `sat:01:00-sat:03:00`.
   *
   * If you do not provide a value, a random system-generated value will be assigned.
   *
   * @public
   */
  preferredMaintenanceWindow?: string | undefined;

  /**
   * The network type required for the runtime environment.
   *
   * @public
   */
  networkType?: NetworkType | undefined;

  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to create an environment. The service generates
   * the clientToken when the API call is triggered. The token expires after one hour, so if you retry the API within this timeframe with
   * the same clientToken, you will get the same response. The service also handles deleting the clientToken after it expires.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The identifier of a customer managed key.
   *
   * @public
   */
  kmsKeyId?: string | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentResponse {
  /**
   * The unique identifier of the runtime environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentRequest {
  /**
   * The unique identifier of the runtime environment you want to delete.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentResponse {}

/**
 * @public
 */
export interface GetEnvironmentRequest {
  /**
   * The unique identifier of the runtime environment.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * The information about the maintenance schedule.
 *
 * @public
 */
export interface MaintenanceSchedule {
  /**
   * The time the scheduled maintenance is to start.
   *
   * @public
   */
  startTime?: Date | undefined;

  /**
   * The time the scheduled maintenance is to end.
   *
   * @public
   */
  endTime?: Date | undefined;
}

/**
 * The scheduled maintenance for a runtime engine.
 *
 * @public
 */
export interface PendingMaintenance {
  /**
   * The maintenance schedule for the runtime engine version.
   *
   * @public
   */
  schedule?: MaintenanceSchedule | undefined;

  /**
   * The specific runtime engine that the maintenance schedule applies to.
   *
   * @public
   */
  engineVersion?: string | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentResponse {
  /**
   * The name of the runtime environment. Must be unique within the account.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The description of the runtime environment.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the runtime environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The unique identifier of the runtime environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The type of instance underlying the runtime environment.
   *
   * @public
   */
  instanceType: string | undefined;

  /**
   * The status of the runtime environment. If the Amazon Web Services Mainframe Modernization environment is missing a connection to the
   * customer owned dependent resource, the status will be `Unhealthy`.
   *
   * @public
   */
  status: EnvironmentLifecycle | undefined;

  /**
   * The target platform for the runtime environment.
   *
   * @public
   */
  engineType: EngineType | undefined;

  /**
   * The version of the runtime engine.
   *
   * @public
   */
  engineVersion: string | undefined;

  /**
   * The unique identifier for the VPC used with this runtime environment.
   *
   * @public
   */
  vpcId: string | undefined;

  /**
   * The unique identifiers of the subnets assigned to this runtime environment.
   *
   * @public
   */
  subnetIds: string[] | undefined;

  /**
   * The unique identifiers of the security groups assigned to this runtime environment.
   *
   * @public
   */
  securityGroupIds: string[] | undefined;

  /**
   * The timestamp when the runtime environment was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The storage configurations defined for the runtime environment.
   *
   * @public
   */
  storageConfigurations?: StorageConfiguration[] | undefined;

  /**
   * The tags defined for this runtime environment.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The desired capacity of the high availability configuration for the runtime environment.
   *
   * @public
   */
  highAvailabilityConfig?: HighAvailabilityConfig | undefined;

  /**
   * Whether applications running in this runtime environment are publicly accessible.
   *
   * @public
   */
  publiclyAccessible?: boolean | undefined;

  /**
   * The number of instances included in the runtime environment. A standalone runtime environment has a maximum of one instance. Currently,
   * a high availability runtime environment has a maximum of two instances.
   *
   * @public
   */
  actualCapacity?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) for the load balancer used with the runtime environment.
   *
   * @public
   */
  loadBalancerArn?: string | undefined;

  /**
   * The reason for the reported status.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The maintenance window for the runtime environment. If you don't provide a value for the maintenance window, the service assigns a
   * random value.
   *
   * @public
   */
  preferredMaintenanceWindow?: string | undefined;

  /**
   * Indicates the pending maintenance scheduled on this environment.
   *
   * @public
   */
  pendingMaintenance?: PendingMaintenance | undefined;

  /**
   * The identifier of a customer managed key.
   *
   * @public
   */
  kmsKeyId?: string | undefined;

  /**
   * The network type supported by the runtime environment.
   *
   * @public
   */
  networkType?: NetworkType | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsRequest {
  /**
   * A pagination token to control the number of runtime environments displayed in the list.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of runtime environments to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The names of the runtime environments. Must be unique within the account.
   *
   * @public
   */
  names?: string[] | undefined;

  /**
   * The engine type for the runtime environment.
   *
   * @public
   */
  engineType?: EngineType | undefined;
}

/**
 * Contains a subset of the possible runtime environment attributes. Used in the environment list.
 *
 * @public
 */
export interface EnvironmentSummary {
  /**
   * The name of the runtime environment.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a particular runtime environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The unique identifier of a particular runtime environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The instance type of the runtime environment.
   *
   * @public
   */
  instanceType: string | undefined;

  /**
   * The status of the runtime environment
   *
   * @public
   */
  status: EnvironmentLifecycle | undefined;

  /**
   * The target platform for the runtime environment.
   *
   * @public
   */
  engineType: EngineType | undefined;

  /**
   * The version of the runtime engine.
   *
   * @public
   */
  engineVersion: string | undefined;

  /**
   * The timestamp when the runtime environment was created.
   *
   * @public
   */
  creationTime: Date | undefined;

  /**
   * The network type supported by the runtime environment.
   *
   * @public
   */
  networkType?: NetworkType | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsResponse {
  /**
   * Returns a list of summary details for all the runtime environments in your account.
   *
   * @public
   */
  environments: EnvironmentSummary[] | undefined;

  /**
   * A pagination token that's returned when the response doesn't contain all the runtime environments.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateEnvironmentRequest {
  /**
   * The unique identifier of the runtime environment that you want to update.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The desired capacity for the runtime environment to update. The minimum possible value is 0 and the maximum is 100.
   *
   * @public
   */
  desiredCapacity?: number | undefined;

  /**
   * The instance type for the runtime environment to update.
   *
   * @public
   */
  instanceType?: string | undefined;

  /**
   * The version of the runtime engine for the runtime environment.
   *
   * @public
   */
  engineVersion?: string | undefined;

  /**
   * Configures the maintenance window that you want for the runtime environment. The maintenance window must have the format
   * `ddd:hh24:mi-ddd:hh24:mi` and must be less than 24 hours. The following two examples are valid maintenance windows:
   * `sun:23:45-mon:00:15` or `sat:01:00-sat:03:00`.
   *
   * If you do not provide a value, a random system-generated value will be assigned.
   *
   * @public
   */
  preferredMaintenanceWindow?: string | undefined;

  /**
   * Indicates whether to update the runtime environment during the maintenance window. The default is false. Currently, Amazon Web Services
   * Mainframe Modernization accepts the `engineVersion` parameter only if `applyDuringMaintenanceWindow` is true. If any parameter other
   * than `engineVersion` is provided in `UpdateEnvironmentRequest`, it will fail if `applyDuringMaintenanceWindow` is set to true.
   *
   * @public
   */
  applyDuringMaintenanceWindow?: boolean | undefined;

  /**
   * Forces the updates on the environment. This option is needed if the applications in the environment are not stopped or if there are
   * ongoing application-related activities in the environment.
   *
   * If you use this option, be aware that it could lead to data corruption in the applications, and that you might need to perform repair
   * and recovery procedures for the applications.
   *
   * This option is not needed if the attribute being updated is `preferredMaintenanceWindow`.
   *
   * @public
   */
  forceUpdate?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateEnvironmentResponse {
  /**
   * The unique identifier of the runtime environment that was updated.
   *
   * @public
   */
  environmentId: string | undefined;
}

/**
 * @public
 */
export interface GetSignedBluinsightsUrlResponse {
  /**
   * Single sign-on AWS Blu Insights URL.
   *
   * @public
   */
  signedBiUrl: string | undefined;
}

/**
 * @public
 */
export interface ListEngineVersionsRequest {
  /**
   * The type of target platform.
   *
   * @public
   */
  engineType?: EngineType | undefined;

  /**
   * A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning
   * of the list, exclude this parameter.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of objects to return.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A subset of information about the engine version for a specific application.
 *
 * @public
 */
export interface EngineVersionsSummary {
  /**
   * The type of target platform for the application.
   *
   * @public
   */
  engineType: string | undefined;

  /**
   * The version of the engine type used by the application.
   *
   * @public
   */
  engineVersion: string | undefined;
}

/**
 * @public
 */
export interface ListEngineVersionsResponse {
  /**
   * Returns the engine versions.
   *
   * @public
   */
  engineVersions: EngineVersionsSummary[] | undefined;

  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to this operation to retrieve the next set
   * of items.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource.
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
   * The tags for the resource.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add to the resource.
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
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
