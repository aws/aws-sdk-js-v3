// smithy-typescript generated code
import { AutomaticJsonStringConversion as __AutomaticJsonStringConversion } from "@smithy/core/serde";
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AgentStatus,
  EmbeddingDataType,
  EmbeddingModelType,
  FieldType,
  FlowNodeType,
  FlowStatus,
  IncludedData,
  IncludeExclude,
  KnowledgeBaseState,
  KnowledgeBaseStatus,
  KnowledgeBaseStorageType,
  KnowledgeBaseType,
  PromptTemplateType,
  QueryEngineType,
  RedshiftProvisionedAuthType,
  RedshiftQueryEngineStorageType,
  RedshiftQueryEngineType,
  RedshiftServerlessAuthType,
  RetrievalInstructionFailureReasonCode,
  RetrievalInstructionFieldName,
  RetrievalInstructionLastTransitionStatus,
  RetrievalInstructionStatus,
  SearchableStatus,
  SupplementalDataStorageLocationType,
  UserContextModeForRetrieval,
  VpcConfigurationStatus,
  VpcProtocol,
  VpcResolutionMode,
} from "./enums";
import type {
  AgentFlowNodeConfiguration,
  AgentKnowledgeBase,
  AgentKnowledgeBaseSummary,
  AgentVersion,
  AgentVersionSummary,
  CollectorFlowNodeConfiguration,
  ConditionFlowNodeConfiguration,
  FlowConnection,
  FlowNodeInput,
  FlowNodeOutput,
  FlowValidation,
  InlineCodeFlowNodeConfiguration,
  InputFlowNodeConfiguration,
  IteratorFlowNodeConfiguration,
  KnowledgeBaseDocumentDetail,
  KnowledgeBaseFlowNodeConfiguration,
  LambdaFunctionFlowNodeConfiguration,
  LexFlowNodeConfiguration,
  LoopControllerFlowNodeConfiguration,
  LoopInputFlowNodeConfiguration,
  OutputFlowNodeConfiguration,
  PromptFlowNodeConfiguration,
  PromptInferenceConfiguration,
  PromptTemplateConfiguration,
  RetrievalFlowNodeConfiguration,
  S3Location,
  ServerSideEncryptionConfiguration,
  StorageFlowNodeConfiguration,
} from "./models_0";

/**
 * @public
 */
export interface ListKnowledgeBaseDocumentsRequest {
  /**
   * <p>The unique identifier of the knowledge base that is connected to the data source.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>The unique identifier of the data source that contains the documents.</p>
   * @public
   */
  dataSourceId: string | undefined;

  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListKnowledgeBaseDocumentsResponse {
  /**
   * <p>A list of objects, each of which contains information about the documents that were retrieved.</p>
   * @public
   */
  documentDetails: KnowledgeBaseDocumentDetail[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface AssociateAgentKnowledgeBaseRequest {
  /**
   * <p>The unique identifier of the agent with which you want to associate the knowledge base.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version of the agent with which you want to associate the knowledge base.</p>
   * @public
   */
  agentVersion: string | undefined;

  /**
   * <p>The unique identifier of the knowledge base to associate with the agent.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>A description of what the agent should use the knowledge base for.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>Specifies whether to use the knowledge base or not when sending an <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_InvokeAgent.html">InvokeAgent</a> request.</p>
   * @public
   */
  knowledgeBaseState?: KnowledgeBaseState | undefined;
}

/**
 * @public
 */
export interface AssociateAgentKnowledgeBaseResponse {
  /**
   * <p>Contains details about the knowledge base that has been associated with the agent.</p>
   * @public
   */
  agentKnowledgeBase: AgentKnowledgeBase | undefined;
}

/**
 * <p>Settings for an Amazon Kendra knowledge base.</p>
 * @public
 */
export interface KendraKnowledgeBaseConfiguration {
  /**
   * <p>The ARN of the Amazon Kendra index.</p>
   * @public
   */
  kendraIndexArn: string | undefined;
}

/**
 * <p>Configuration for segmenting audio content during multimodal knowledge base ingestion. Determines how audio files are divided into chunks for processing.</p>
 * @public
 */
export interface AudioSegmentationConfiguration {
  /**
   * <p>The duration in seconds for each audio segment. Audio files will be divided into chunks of this length for processing.</p>
   * @public
   */
  fixedLengthDuration: number | undefined;
}

/**
 * <p>Configuration settings for processing audio content in multimodal knowledge bases.</p>
 * @public
 */
export interface AudioConfiguration {
  /**
   * <p>Configuration for segmenting audio content during processing.</p>
   * @public
   */
  segmentationConfiguration: AudioSegmentationConfiguration | undefined;
}

/**
 * <p>Configuration for segmenting video content during multimodal knowledge base ingestion. Determines how video files are divided into chunks for processing.</p>
 * @public
 */
export interface VideoSegmentationConfiguration {
  /**
   * <p>The duration in seconds for each video segment. Video files will be divided into chunks of this length for processing.</p>
   * @public
   */
  fixedLengthDuration: number | undefined;
}

/**
 * <p>Configuration settings for processing video content in multimodal knowledge bases.</p>
 * @public
 */
export interface VideoConfiguration {
  /**
   * <p>Configuration for segmenting video content during processing.</p>
   * @public
   */
  segmentationConfiguration: VideoSegmentationConfiguration | undefined;
}

/**
 * <p>The vector configuration details for the Bedrock embeddings model.</p>
 * @public
 */
export interface BedrockEmbeddingModelConfiguration {
  /**
   * <p>The dimensions details for the vector configuration used on the Bedrock embeddings model.</p>
   * @public
   */
  dimensions?: number | undefined;

  /**
   * <p>The data type for the vectors when using a model to convert text into vector embeddings. The model must support the specified data type for vector embeddings. Floating-point (float32) is the default data type, and is supported by most models for vector embeddings. See <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html">Supported embeddings models</a> for information on the available models and their vector data types.</p>
   * @public
   */
  embeddingDataType?: EmbeddingDataType | undefined;

  /**
   * <p>Configuration settings for processing audio content in multimodal knowledge bases.</p> <important> <p>This field is deprecated. Use <code>modelConfiguration</code> instead.</p> </important>
   *
   * @deprecated (since 2026-09-01) Use Managed Knowledge Base's modelConfiguration field. https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html.
   * @public
   */
  audio?: AudioConfiguration[] | undefined;

  /**
   * <p>Configuration settings for processing video content in multimodal knowledge bases.</p> <important> <p>This field is deprecated. Use <code>modelConfiguration</code> instead.</p> </important>
   *
   * @deprecated (since 2026-09-01) Use Managed Knowledge Base's modelConfiguration field. https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html.
   * @public
   */
  video?: VideoConfiguration[] | undefined;

  /**
   * <p>Model-specific configuration for the embedding model, provided as a JSON object. Use this field to specify settings that apply to the embedding model that you selected, such as how audio and video files are divided into segments.</p> <p>The fields that this object accepts depend on the embedding model. For the settings that each model accepts, see the documentation for that model.</p> <p>For an example of a <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_CreateKnowledgeBase.html">CreateKnowledgeBase</a> request that uses this field to configure a multimodal embedding model, see the <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_CreateKnowledgeBase.html#API_agent_CreateKnowledgeBase_Examples">Examples</a> section of <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_CreateKnowledgeBase.html">CreateKnowledgeBase</a>.</p>
   * @public
   */
  modelConfiguration?: __DocumentType | undefined;
}

/**
 * <p>The configuration details for the embeddings model.</p>
 * @public
 */
export interface EmbeddingModelConfiguration {
  /**
   * <p>The vector configuration details on the Bedrock embeddings model.</p>
   * @public
   */
  bedrockEmbeddingModelConfiguration?: BedrockEmbeddingModelConfiguration | undefined;
}

/**
 * <p>Contains information about a storage location for multimedia content (images, audio, and video) extracted from multimodal documents in your data source.</p>
 * @public
 */
export interface SupplementalDataStorageLocation {
  /**
   * <p>Specifies the storage service used for this location.</p>
   * @public
   */
  type: SupplementalDataStorageLocationType | undefined;

  /**
   * <p>Contains information about the Amazon S3 location for the extracted multimedia content.</p>
   * @public
   */
  s3Location?: S3Location | undefined;
}

/**
 * <p>Specifies configurations for the storage location of multimedia content (images, audio, and video) extracted from multimodal documents in your data source. This content can be retrieved and returned to the end user with timestamp references for audio and video segments.</p>
 * @public
 */
export interface SupplementalDataStorageConfiguration {
  /**
   * <p>A list of objects specifying storage locations for multimedia content (images, audio, and video) extracted from multimodal documents in your data source.</p>
   * @public
   */
  storageLocations: SupplementalDataStorageLocation[] | undefined;
}

/**
 * <p>Configurations for a managed knowledge base.</p>
 * @public
 */
export interface ManagedKnowledgeBaseConfiguration {
  /**
   * <p>Choose CUSTOM to provide your own Bedrock embedding model ARN. Choose MANAGED to use a service-managed embedding model.</p>
   * @public
   */
  embeddingModelType?: EmbeddingModelType | undefined;

  /**
   * <p>The ARN for the embeddings model.</p>
   * @public
   */
  embeddingModelArn?: string | undefined;

  /**
   * <p>The configuration details for the embeddings model. Not required when choosing the MANAGED embeddingModelType.</p>
   * @public
   */
  embeddingModelConfiguration?: EmbeddingModelConfiguration | undefined;

  /**
   * <p>Contains the configuration for server-side encryption for your managed knowledge base.</p>
   * @public
   */
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration | undefined;

  /**
   * <p>Use this object to specify the Amazon S3 location that the knowledge base uses to process and ingest multimodal content. This field is required when you use a native multimodal embedding model.</p>
   * @public
   */
  supplementalDataStorageConfiguration?: SupplementalDataStorageConfiguration | undefined;
}

/**
 * <p>Contains configurations for authentication to an Amazon Redshift provisioned data warehouse. Specify the type of authentication to use in the <code>type</code> field and include the corresponding field. If you specify IAM authentication, you don't need to include another field.</p>
 * @public
 */
export interface RedshiftProvisionedAuthConfiguration {
  /**
   * <p>The type of authentication to use.</p>
   * @public
   */
  type: RedshiftProvisionedAuthType | undefined;

  /**
   * <p>The database username for authentication to an Amazon Redshift provisioned data warehouse.</p>
   * @public
   */
  databaseUser?: string | undefined;

  /**
   * <p>The ARN of an Secrets Manager secret for authentication.</p>
   * @public
   */
  usernamePasswordSecretArn?: string | undefined;
}

/**
 * <p>Contains configurations for a provisioned Amazon Redshift query engine.</p>
 * @public
 */
export interface RedshiftProvisionedConfiguration {
  /**
   * <p>The ID of the Amazon Redshift cluster.</p>
   * @public
   */
  clusterIdentifier: string | undefined;

  /**
   * <p>Specifies configurations for authentication to Amazon Redshift.</p>
   * @public
   */
  authConfiguration: RedshiftProvisionedAuthConfiguration | undefined;
}

/**
 * <p>Specifies configurations for authentication to a Redshift Serverless. Specify the type of authentication to use in the <code>type</code> field and include the corresponding field. If you specify IAM authentication, you don't need to include another field.</p>
 * @public
 */
export interface RedshiftServerlessAuthConfiguration {
  /**
   * <p>The type of authentication to use.</p>
   * @public
   */
  type: RedshiftServerlessAuthType | undefined;

  /**
   * <p>The ARN of an Secrets Manager secret for authentication.</p>
   * @public
   */
  usernamePasswordSecretArn?: string | undefined;
}

/**
 * <p>Contains configurations for authentication to Amazon Redshift Serverless.</p>
 * @public
 */
export interface RedshiftServerlessConfiguration {
  /**
   * <p>The ARN of the Amazon Redshift workgroup.</p>
   * @public
   */
  workgroupArn: string | undefined;

  /**
   * <p>Specifies configurations for authentication to an Amazon Redshift provisioned data warehouse.</p>
   * @public
   */
  authConfiguration: RedshiftServerlessAuthConfiguration | undefined;
}

/**
 * <p>Contains configurations for an Amazon Redshift query engine. Specify the type of query engine in <code>type</code> and include the corresponding field. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html">Build a knowledge base by connecting to a structured data source</a> in the Amazon Bedrock User Guide.</p>
 * @public
 */
export interface RedshiftQueryEngineConfiguration {
  /**
   * <p>The type of query engine.</p>
   * @public
   */
  type: RedshiftQueryEngineType | undefined;

  /**
   * <p>Specifies configurations for a serverless Amazon Redshift query engine.</p>
   * @public
   */
  serverlessConfiguration?: RedshiftServerlessConfiguration | undefined;

  /**
   * <p>Specifies configurations for a provisioned Amazon Redshift query engine.</p>
   * @public
   */
  provisionedConfiguration?: RedshiftProvisionedConfiguration | undefined;
}

/**
 * <p>Contains configurations for a query, each of which defines information about example queries to help the query engine generate appropriate SQL queries.</p>
 * @public
 */
export interface CuratedQuery {
  /**
   * <p>An example natural language query.</p>
   * @public
   */
  naturalLanguage: string | undefined;

  /**
   * <p>The SQL equivalent of the natural language query.</p>
   * @public
   */
  sql: string | undefined;
}

/**
 * <p>Contains information about a column in the current table for the query engine to consider.</p>
 * @public
 */
export interface QueryGenerationColumn {
  /**
   * <p>The name of the column for which the other fields in this object apply.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A description of the column that helps the query engine understand the contents of the column.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Specifies whether to include or exclude the column during query generation. If you specify <code>EXCLUDE</code>, the column will be ignored. If you specify <code>INCLUDE</code>, all other columns in the table will be ignored.</p>
   * @public
   */
  inclusion?: IncludeExclude | undefined;
}

/**
 * <p>Contains information about a table for the query engine to consider.</p>
 * @public
 */
export interface QueryGenerationTable {
  /**
   * <p>The name of the table for which the other fields in this object apply.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the table that helps the query engine understand the contents of the table.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Specifies whether to include or exclude the table during query generation. If you specify <code>EXCLUDE</code>, the table will be ignored. If you specify <code>INCLUDE</code>, all other tables will be ignored.</p>
   * @public
   */
  inclusion?: IncludeExclude | undefined;

  /**
   * <p>An array of objects, each of which defines information about a column in the table.</p>
   * @public
   */
  columns?: QueryGenerationColumn[] | undefined;
}

/**
 * <p>&gt;Contains configurations for context to use during query generation.</p>
 * @public
 */
export interface QueryGenerationContext {
  /**
   * <p>An array of objects, each of which defines information about a table in the database.</p>
   * @public
   */
  tables?: QueryGenerationTable[] | undefined;

  /**
   * <p>An array of objects, each of which defines information about example queries to help the query engine generate appropriate SQL queries.</p>
   * @public
   */
  curatedQueries?: CuratedQuery[] | undefined;
}

/**
 * <p>Contains configurations for query generation. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html">Build a knowledge base by connecting to a structured data source</a> in the Amazon Bedrock User Guide..</p>
 * @public
 */
export interface QueryGenerationConfiguration {
  /**
   * <p>The time after which query generation will time out.</p>
   * @public
   */
  executionTimeoutSeconds?: number | undefined;

  /**
   * <p>Specifies configurations for context to use during query generation.</p>
   * @public
   */
  generationContext?: QueryGenerationContext | undefined;
}

/**
 * <p>Contains configurations for storage in Glue Data Catalog.</p>
 * @public
 */
export interface RedshiftQueryEngineAwsDataCatalogStorageConfiguration {
  /**
   * <p>A list of names of the tables to use.</p>
   * @public
   */
  tableNames: string[] | undefined;
}

/**
 * <p>Contains configurations for storage in Amazon Redshift.</p>
 * @public
 */
export interface RedshiftQueryEngineRedshiftStorageConfiguration {
  /**
   * <p>The name of the Amazon Redshift database.</p>
   * @public
   */
  databaseName: string | undefined;
}

/**
 * <p>Contains configurations for Amazon Redshift data storage. Specify the data storage service to use in the <code>type</code> field and include the corresponding field. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html">Build a knowledge base by connecting to a structured data source</a> in the Amazon Bedrock User Guide.</p>
 * @public
 */
export interface RedshiftQueryEngineStorageConfiguration {
  /**
   * <p>The data storage service to use.</p>
   * @public
   */
  type: RedshiftQueryEngineStorageType | undefined;

  /**
   * <p>Specifies configurations for storage in Glue Data Catalog.</p>
   * @public
   */
  awsDataCatalogConfiguration?: RedshiftQueryEngineAwsDataCatalogStorageConfiguration | undefined;

  /**
   * <p>Specifies configurations for storage in Amazon Redshift.</p>
   * @public
   */
  redshiftConfiguration?: RedshiftQueryEngineRedshiftStorageConfiguration | undefined;
}

/**
 * <p>Contains configurations for an Amazon Redshift database. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html">Build a knowledge base by connecting to a structured data source</a> in the Amazon Bedrock User Guide.</p>
 * @public
 */
export interface RedshiftConfiguration {
  /**
   * <p>Specifies configurations for Amazon Redshift database storage.</p>
   * @public
   */
  storageConfigurations: RedshiftQueryEngineStorageConfiguration[] | undefined;

  /**
   * <p>Specifies configurations for an Amazon Redshift query engine.</p>
   * @public
   */
  queryEngineConfiguration: RedshiftQueryEngineConfiguration | undefined;

  /**
   * <p>Specifies configurations for generating queries.</p>
   * @public
   */
  queryGenerationConfiguration?: QueryGenerationConfiguration | undefined;
}

/**
 * <p>Contains configurations for a knowledge base connected to an SQL database. Specify the SQL database type in the <code>type</code> field and include the corresponding field. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html">Build a knowledge base by connecting to a structured data source</a> in the Amazon Bedrock User Guide.</p>
 * @public
 */
export interface SqlKnowledgeBaseConfiguration {
  /**
   * <p>The type of SQL database to connect to the knowledge base.</p>
   * @public
   */
  type: QueryEngineType | undefined;

  /**
   * <p>Specifies configurations for a knowledge base connected to an Amazon Redshift database.</p>
   * @public
   */
  redshiftConfiguration?: RedshiftConfiguration | undefined;
}

/**
 * <p>Contains details about the model used to create vector embeddings for the knowledge base.</p>
 * @public
 */
export interface VectorKnowledgeBaseConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the model used to create vector embeddings for the knowledge base.</p>
   * @public
   */
  embeddingModelArn: string | undefined;

  /**
   * <p>The embeddings model configuration details for the vector model used in Knowledge Base.</p>
   * @public
   */
  embeddingModelConfiguration?: EmbeddingModelConfiguration | undefined;

  /**
   * <p>If you include multimodal data from your data source, use this object to specify configurations for the storage location of the images extracted from your documents. These images can be retrieved and returned to the end user. They can also be used in generation when using <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_RetrieveAndGenerate.html">RetrieveAndGenerate</a>.</p>
   * @public
   */
  supplementalDataStorageConfiguration?: SupplementalDataStorageConfiguration | undefined;
}

/**
 * <p>Contains details about the vector embeddings configuration of the knowledge base.</p>
 * @public
 */
export interface KnowledgeBaseConfiguration {
  /**
   * <p>The type of data that the data source is converted into for the knowledge base. Choose <code>MANAGED</code> to create a managed knowledge base.</p>
   * @public
   */
  type: KnowledgeBaseType | undefined;

  /**
   * <p>Contains details about the model that's used to convert the data source into vector embeddings.</p>
   * @public
   */
  vectorKnowledgeBaseConfiguration?: VectorKnowledgeBaseConfiguration | undefined;

  /**
   * <p>Contains configuration details for a knowledge base that uses a vector store fully managed by Amazon Bedrock. Specify this object when the knowledge base type is MANAGED.</p>
   * @public
   */
  managedKnowledgeBaseConfiguration?: ManagedKnowledgeBaseConfiguration | undefined;

  /**
   * <p>Settings for an Amazon Kendra knowledge base.</p>
   * @public
   */
  kendraKnowledgeBaseConfiguration?: KendraKnowledgeBaseConfiguration | undefined;

  /**
   * <p>Specifies configurations for a knowledge base connected to an SQL database.</p>
   * @public
   */
  sqlKnowledgeBaseConfiguration?: SqlKnowledgeBaseConfiguration | undefined;
}

/**
 * <p>Contains the names of the fields to which to map information about the vector store.</p>
 * @public
 */
export interface MongoDbAtlasFieldMapping {
  /**
   * <p>The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.</p>
   * @public
   */
  vectorField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.</p>
   * @public
   */
  textField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores metadata about the vector store.</p>
   * @public
   */
  metadataField: string | undefined;
}

/**
 * <p>Contains details about the storage configuration of the knowledge base in MongoDB Atlas. </p>
 * @public
 */
export interface MongoDbAtlasConfiguration {
  /**
   * <p>The endpoint URL of your MongoDB Atlas cluster for your knowledge base.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>The database name in your MongoDB Atlas cluster for your knowledge base.</p>
   * @public
   */
  databaseName: string | undefined;

  /**
   * <p>The collection name of the knowledge base in MongoDB Atlas.</p>
   * @public
   */
  collectionName: string | undefined;

  /**
   * <p>The name of the MongoDB Atlas vector search index.</p>
   * @public
   */
  vectorIndexName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that contains user credentials for your MongoDB Atlas cluster.</p>
   * @public
   */
  credentialsSecretArn: string | undefined;

  /**
   * <p>Contains the names of the fields to which to map information about the vector store.</p>
   * @public
   */
  fieldMapping: MongoDbAtlasFieldMapping | undefined;

  /**
   * <p>The name of the VPC endpoint service in your account that is connected to your MongoDB Atlas cluster.</p>
   * @public
   */
  endpointServiceName?: string | undefined;

  /**
   * <p>The name of the text search index in the MongoDB collection. This is required for using the hybrid search feature.</p>
   * @public
   */
  textIndexName?: string | undefined;
}

/**
 * <p>Contains the names of the fields to which to map information about the vector store.</p>
 * @public
 */
export interface NeptuneAnalyticsFieldMapping {
  /**
   * <p>The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.</p>
   * @public
   */
  textField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores metadata about the vector store.</p>
   * @public
   */
  metadataField: string | undefined;
}

/**
 * <p>Contains details about the storage configuration of the knowledge base in Amazon Neptune Analytics. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-neptune.html">Create a vector index in Amazon Neptune Analytics</a>.</p>
 * @public
 */
export interface NeptuneAnalyticsConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the Neptune Analytics vector store.</p>
   * @public
   */
  graphArn: string | undefined;

  /**
   * <p>Contains the names of the fields to which to map information about the vector store.</p>
   * @public
   */
  fieldMapping: NeptuneAnalyticsFieldMapping | undefined;
}

/**
 * <p>Contains the names of the fields to which to map information about the vector store.</p>
 * @public
 */
export interface OpenSearchManagedClusterFieldMapping {
  /**
   * <p>The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.</p>
   * @public
   */
  vectorField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.</p>
   * @public
   */
  textField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores metadata about the vector store.</p>
   * @public
   */
  metadataField: string | undefined;
}

/**
 * <p>Contains details about the Managed Cluster configuration of the knowledge base in Amazon OpenSearch Service. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-osm.html">Create a vector index in OpenSearch Managed Cluster</a>.</p>
 * @public
 */
export interface OpenSearchManagedClusterConfiguration {
  /**
   * <p>The endpoint URL the OpenSearch domain.</p>
   * @public
   */
  domainEndpoint: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the OpenSearch domain.</p>
   * @public
   */
  domainArn: string | undefined;

  /**
   * <p>The name of the vector store.</p>
   * @public
   */
  vectorIndexName: string | undefined;

  /**
   * <p>Contains the names of the fields to which to map information about the vector store.</p>
   * @public
   */
  fieldMapping: OpenSearchManagedClusterFieldMapping | undefined;
}

/**
 * <p>Contains the names of the fields to which to map information about the vector store.</p>
 * @public
 */
export interface OpenSearchServerlessFieldMapping {
  /**
   * <p>The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.</p>
   * @public
   */
  vectorField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.</p>
   * @public
   */
  textField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores metadata about the vector store.</p>
   * @public
   */
  metadataField: string | undefined;
}

/**
 * <p>Contains details about the storage configuration of the knowledge base in Amazon OpenSearch Service. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-oss.html">Create a vector index in Amazon OpenSearch Service</a>.</p>
 * @public
 */
export interface OpenSearchServerlessConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the OpenSearch Service vector store.</p>
   * @public
   */
  collectionArn: string | undefined;

  /**
   * <p>The name of the vector store.</p>
   * @public
   */
  vectorIndexName: string | undefined;

  /**
   * <p>Contains the names of the fields to which to map information about the vector store.</p>
   * @public
   */
  fieldMapping: OpenSearchServerlessFieldMapping | undefined;
}

/**
 * <p>Contains the names of the fields to which to map information about the vector store.</p>
 * @public
 */
export interface PineconeFieldMapping {
  /**
   * <p>The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.</p>
   * @public
   */
  textField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores metadata about the vector store.</p>
   * @public
   */
  metadataField: string | undefined;
}

/**
 * <p>Contains details about the storage configuration of the knowledge base in Pinecone. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-pinecone.html">Create a vector index in Pinecone</a>.</p>
 * @public
 */
export interface PineconeConfiguration {
  /**
   * <p>The endpoint URL for your index management page.</p>
   * @public
   */
  connectionString: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that is linked to your Pinecone API key.</p>
   * @public
   */
  credentialsSecretArn: string | undefined;

  /**
   * <p>The namespace to be used to write new data to your database.</p>
   * @public
   */
  namespace?: string | undefined;

  /**
   * <p>Contains the names of the fields to which to map information about the vector store.</p>
   * @public
   */
  fieldMapping: PineconeFieldMapping | undefined;
}

/**
 * <p>Contains the names of the fields to which to map information about the vector store.</p>
 * @public
 */
export interface RdsFieldMapping {
  /**
   * <p>The name of the field in which Amazon Bedrock stores the ID for each entry.</p>
   * @public
   */
  primaryKeyField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.</p>
   * @public
   */
  vectorField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.</p>
   * @public
   */
  textField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores metadata about the vector store.</p>
   * @public
   */
  metadataField: string | undefined;

  /**
   * <p>Provide a name for the universal metadata field where Amazon Bedrock will store any custom metadata from your data source.</p>
   * @public
   */
  customMetadataField?: string | undefined;
}

/**
 * <p>Contains details about the storage configuration of the knowledge base in Amazon RDS. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-rds.html">Create a vector index in Amazon RDS</a>.</p>
 * @public
 */
export interface RdsConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the vector store.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that is linked to your Amazon RDS database.</p>
   * @public
   */
  credentialsSecretArn: string | undefined;

  /**
   * <p>The name of your Amazon RDS database.</p>
   * @public
   */
  databaseName: string | undefined;

  /**
   * <p>The name of the table in the database.</p>
   * @public
   */
  tableName: string | undefined;

  /**
   * <p>Contains the names of the fields to which to map information about the vector store.</p>
   * @public
   */
  fieldMapping: RdsFieldMapping | undefined;
}

/**
 * <p>Contains the names of the fields to which to map information about the vector store.</p>
 * @public
 */
export interface RedisEnterpriseCloudFieldMapping {
  /**
   * <p>The name of the field in which Amazon Bedrock stores the vector embeddings for your data sources.</p>
   * @public
   */
  vectorField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores the raw text from your data. The text is split according to the chunking strategy you choose.</p>
   * @public
   */
  textField: string | undefined;

  /**
   * <p>The name of the field in which Amazon Bedrock stores metadata about the vector store.</p>
   * @public
   */
  metadataField: string | undefined;
}

/**
 * <p>Contains details about the storage configuration of the knowledge base in Redis Enterprise Cloud. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-oss.html">Create a vector index in Redis Enterprise Cloud</a>.</p>
 * @public
 */
export interface RedisEnterpriseCloudConfiguration {
  /**
   * <p>The endpoint URL of the Redis Enterprise Cloud database.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>The name of the vector index.</p>
   * @public
   */
  vectorIndexName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that is linked to your Redis Enterprise Cloud database.</p>
   * @public
   */
  credentialsSecretArn: string | undefined;

  /**
   * <p>Contains the names of the fields to which to map information about the vector store.</p>
   * @public
   */
  fieldMapping: RedisEnterpriseCloudFieldMapping | undefined;
}

/**
 * <p>Contains the storage configuration of the knowledge base for S3 vectors.</p>
 * @public
 */
export interface S3VectorsConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the S3 bucket where vector embeddings are stored. This bucket contains the vector data used by the knowledge base.</p>
   * @public
   */
  vectorBucketArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the vector index used for the knowledge base. This ARN identifies the specific vector index resource within Amazon Bedrock.</p>
   * @public
   */
  indexArn?: string | undefined;

  /**
   * <p>The name of the vector index used for the knowledge base. This name identifies the vector index within the Amazon Bedrock service.</p>
   * @public
   */
  indexName?: string | undefined;
}

/**
 * <p>Contains the storage configuration of the knowledge base.</p>
 * @public
 */
export interface StorageConfiguration {
  /**
   * <p>The vector store service in which the knowledge base is stored.</p>
   * @public
   */
  type: KnowledgeBaseStorageType | undefined;

  /**
   * <p>Contains the storage configuration of the knowledge base in Amazon OpenSearch Service.</p>
   * @public
   */
  opensearchServerlessConfiguration?: OpenSearchServerlessConfiguration | undefined;

  /**
   * <p>Contains details about the storage configuration of the knowledge base in OpenSearch Managed Cluster. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-osm.html">Create a vector index in Amazon OpenSearch Service</a>.</p>
   * @public
   */
  opensearchManagedClusterConfiguration?: OpenSearchManagedClusterConfiguration | undefined;

  /**
   * <p>Contains the storage configuration of the knowledge base in Pinecone.</p>
   * @public
   */
  pineconeConfiguration?: PineconeConfiguration | undefined;

  /**
   * <p>Contains the storage configuration of the knowledge base in Redis Enterprise Cloud.</p>
   * @public
   */
  redisEnterpriseCloudConfiguration?: RedisEnterpriseCloudConfiguration | undefined;

  /**
   * <p>Contains details about the storage configuration of the knowledge base in Amazon RDS. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-rds.html">Create a vector index in Amazon RDS</a>.</p>
   * @public
   */
  rdsConfiguration?: RdsConfiguration | undefined;

  /**
   * <p>Contains the storage configuration of the knowledge base in MongoDB Atlas.</p>
   * @public
   */
  mongoDbAtlasConfiguration?: MongoDbAtlasConfiguration | undefined;

  /**
   * <p>Contains details about the Neptune Analytics configuration of the knowledge base in Amazon Neptune. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup-neptune.html">Create a vector index in Amazon Neptune Analytics.</a>.</p>
   * @public
   */
  neptuneAnalyticsConfiguration?: NeptuneAnalyticsConfiguration | undefined;

  /**
   * <p>The configuration settings for storing knowledge base data using S3 vectors. This includes vector index information and S3 bucket details for vector storage.</p>
   * @public
   */
  s3VectorsConfiguration?: S3VectorsConfiguration | undefined;
}

/**
 * <p>An identity source that you want a knowledge base to trust for identity-enhanced sessions. Specify exactly one of <code>identityStoreArn</code> or <code>identityProviderArn</code>.</p>
 * @public
 */
export type TrustedIdentitySource =
  | TrustedIdentitySource.IdentityProviderArnMember
  | TrustedIdentitySource.IdentityStoreArnMember
  | TrustedIdentitySource.$UnknownMember;

/**
 * @public
 */
export namespace TrustedIdentitySource {
  /**
   * <p>The Amazon Resource Name (ARN) of an AWS IAM Identity Center identity store. The knowledge base trusts sessions whose user comes from this identity store.</p>
   * @public
   */
  export interface IdentityStoreArnMember {
    identityStoreArn: string;
    identityProviderArn?: never;
    $unknown?: never;
  }

  /**
   * <p>The Amazon Resource Name (ARN) of an AWS Identity and Access Management (IAM) Security Assertion Markup Language (SAML) or OpenID Connect (OIDC) identity provider. The knowledge base trusts sessions that are federated through this identity provider.</p>
   * @public
   */
  export interface IdentityProviderArnMember {
    identityStoreArn?: never;
    identityProviderArn: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    identityStoreArn?: never;
    identityProviderArn?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    identityStoreArn: (value: string) => T;
    identityProviderArn: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateKnowledgeBaseRequest {
  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If this token matches a previous request, Amazon Bedrock ignores the request, but does not return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>A name for the knowledge base.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the knowledge base.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role with permissions to invoke API operations on the knowledge base.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>Contains details about the embeddings model used for the knowledge base.</p>
   * @public
   */
  knowledgeBaseConfiguration: KnowledgeBaseConfiguration | undefined;

  /**
   * <p>Contains details about the configuration of the vector database used for the knowledge base.</p>
   * @public
   */
  storageConfiguration?: StorageConfiguration | undefined;

  /**
   * <p>Specifies the end-user identity that you want the knowledge base to use to filter retrieval results by document access controls. If you don't specify a value, the knowledge base uses <code>API_INPUT_ONLY</code>.</p>
   * @public
   */
  userContextModeForRetrieval?: UserContextModeForRetrieval | undefined;

  /**
   * <p>Specifies up to 5 identity sources that you want the knowledge base to trust for identity-enhanced sessions. An identity source is an AWS IAM Identity Center identity store or an AWS Identity and Access Management (IAM) identity provider.</p> <p>By default, the knowledge base trusts sessions from an identity store or identity provider in your account. Use this list to also trust identity sources in other accounts. The list applies only when <code>userContextModeForRetrieval</code> isn't <code>API_INPUT_ONLY</code>.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;

  /**
   * <p>Specify the key-value pairs for the tags that you want to attach to your knowledge base in this object.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Contains the configuration of a single custom metadata field in a knowledge base, including its name, data type, and whether the field is searchable.</p>
 * @public
 */
export interface MetadataConfiguration {
  /**
   * <p>The name of the custom metadata field.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The data type of the custom metadata field. Valid values are <code>STRING</code> and <code>STRING_LIST</code>.</p>
   * @public
   */
  type: FieldType | undefined;

  /**
   * <p>Specifies whether the custom metadata field is searchable. Valid values:</p> <ul> <li> <p> <code>ENABLED</code> – The field is searchable.</p> </li> <li> <p> <code>DISABLED</code> – The field is not searchable.</p> </li> </ul>
   * @public
   */
  searchability: SearchableStatus | undefined;
}

/**
 * <p>Contains information about a knowledge base.</p>
 * @public
 */
export interface KnowledgeBase {
  /**
   * <p>The unique identifier of the knowledge base.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>The name of the knowledge base.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the knowledge base.</p>
   * @public
   */
  knowledgeBaseArn: string | undefined;

  /**
   * <p>The description of the knowledge base.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role with permissions to invoke API operations on the knowledge base.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>Contains details about the embeddings configuration of the knowledge base.</p>
   * @public
   */
  knowledgeBaseConfiguration: KnowledgeBaseConfiguration | undefined;

  /**
   * <p>Contains details about the storage configuration of the knowledge base.</p>
   * @public
   */
  storageConfiguration?: StorageConfiguration | undefined;

  /**
   * <p>The status of the knowledge base. The following statuses are possible:</p> <ul> <li> <p>CREATING – The knowledge base is being created.</p> </li> <li> <p>ACTIVE – The knowledge base is ready to be queried.</p> </li> <li> <p>DELETING – The knowledge base is being deleted.</p> </li> <li> <p>UPDATING – The knowledge base is being updated.</p> </li> <li> <p>FAILED – The knowledge base API operation failed.</p> </li> </ul>
   * @public
   */
  status: KnowledgeBaseStatus | undefined;

  /**
   * <p>The time the knowledge base was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time the knowledge base was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>A list of reasons that the API operation on the knowledge base failed.</p>
   * @public
   */
  failureReasons?: string[] | undefined;

  /**
   * <p>The custom metadata field configurations of the knowledge base. Each configuration specifies whether its field is searchable (<code>ENABLED</code> or <code>DISABLED</code>).</p> <p>If the update fails, the knowledge base status becomes <code>UPDATE_UNSUCCESSFUL</code>, the field configurations revert to their previous values, and <code>failureReasons</code> describes the cause. You can retry the update from <code>UPDATE_UNSUCCESSFUL</code>.</p>
   * @public
   */
  metadataConfigurations?: MetadataConfiguration[] | undefined;

  /**
   * <p>The end-user identity that your knowledge base uses to filter retrieval results by document access controls.</p>
   * @public
   */
  userContextModeForRetrieval?: UserContextModeForRetrieval | undefined;

  /**
   * <p>The identity sources that your knowledge base trusts for identity-enhanced sessions, in addition to identity sources in your account.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * @public
 */
export interface CreateKnowledgeBaseResponse {
  /**
   * <p>Contains details about the knowledge base.</p>
   * @public
   */
  knowledgeBase: KnowledgeBase | undefined;
}

/**
 * @public
 */
export interface DeleteKnowledgeBaseRequest {
  /**
   * <p>The unique identifier of the knowledge base to delete.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;
}

/**
 * @public
 */
export interface DeleteKnowledgeBaseResponse {
  /**
   * <p>The unique identifier of the knowledge base that was deleted.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>The status of the knowledge base and whether it has been successfully deleted.</p>
   * @public
   */
  status: KnowledgeBaseStatus | undefined;
}

/**
 * @public
 */
export interface DisassociateAgentKnowledgeBaseRequest {
  /**
   * <p>The unique identifier of the agent from which to disassociate the knowledge base.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version of the agent from which to disassociate the knowledge base.</p>
   * @public
   */
  agentVersion: string | undefined;

  /**
   * <p>The unique identifier of the knowledge base to disassociate.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateAgentKnowledgeBaseResponse {}

/**
 * @public
 */
export interface GetAgentKnowledgeBaseRequest {
  /**
   * <p>The unique identifier of the agent with which the knowledge base is associated.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version of the agent with which the knowledge base is associated.</p>
   * @public
   */
  agentVersion: string | undefined;

  /**
   * <p>The unique identifier of the knowledge base associated with the agent.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;
}

/**
 * @public
 */
export interface GetAgentKnowledgeBaseResponse {
  /**
   * <p>Contains details about a knowledge base attached to an agent.</p>
   * @public
   */
  agentKnowledgeBase: AgentKnowledgeBase | undefined;
}

/**
 * @public
 */
export interface GetKnowledgeBaseRequest {
  /**
   * <p>The unique identifier of the knowledge base you want to get information on.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;
}

/**
 * @public
 */
export interface GetKnowledgeBaseResponse {
  /**
   * <p>Contains details about the knowledge base.</p>
   * @public
   */
  knowledgeBase: KnowledgeBase | undefined;
}

/**
 * @public
 */
export interface ListAgentKnowledgeBasesRequest {
  /**
   * <p>The unique identifier of the agent for which to return information about knowledge bases associated with it.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version of the agent for which to return information about knowledge bases associated with it.</p>
   * @public
   */
  agentVersion: string | undefined;

  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgentKnowledgeBasesResponse {
  /**
   * <p>A list of objects, each of which contains information about a knowledge base associated with the agent.</p>
   * @public
   */
  agentKnowledgeBaseSummaries: AgentKnowledgeBaseSummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListKnowledgeBasesRequest {
  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains details about a knowledge base.</p>
 * @public
 */
export interface KnowledgeBaseSummary {
  /**
   * <p>The unique identifier of the knowledge base.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>The name of the knowledge base.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the knowledge base.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The status of the knowledge base.</p>
   * @public
   */
  status: KnowledgeBaseStatus | undefined;

  /**
   * <p>The time the knowledge base was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListKnowledgeBasesResponse {
  /**
   * <p>A list of knowledge bases with information about each knowledge base.</p>
   * @public
   */
  knowledgeBaseSummaries: KnowledgeBaseSummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAgentKnowledgeBaseRequest {
  /**
   * <p>The unique identifier of the agent associated with the knowledge base that you want to update.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version of the agent associated with the knowledge base that you want to update.</p>
   * @public
   */
  agentVersion: string | undefined;

  /**
   * <p>The unique identifier of the knowledge base that has been associated with an agent.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>Specifies a new description for the knowledge base associated with an agent.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Specifies whether the agent uses the knowledge base or not when sending an <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_InvokeAgent.html">InvokeAgent</a> request.</p>
   * @public
   */
  knowledgeBaseState?: KnowledgeBaseState | undefined;
}

/**
 * @public
 */
export interface UpdateAgentKnowledgeBaseResponse {
  /**
   * <p>Contains details about the knowledge base that has been associated with an agent.</p>
   * @public
   */
  agentKnowledgeBase: AgentKnowledgeBase | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBaseRequest {
  /**
   * <p>The unique identifier of the knowledge base to update.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>Specifies a new name for the knowledge base.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Specifies a new description for the knowledge base.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Specifies a different Amazon Resource Name (ARN) of the IAM role with permissions to invoke API operations on the knowledge base.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>Specifies the configuration for the embeddings model used for the knowledge base. You must use the same configuration as when the knowledge base was created.</p>
   * @public
   */
  knowledgeBaseConfiguration: KnowledgeBaseConfiguration | undefined;

  /**
   * <p>Specifies the configuration for the vector store used for the knowledge base. You must use the same configuration as when the knowledge base was created.</p>
   * @public
   */
  storageConfiguration?: StorageConfiguration | undefined;

  /**
   * <p>Specifies up to 30 custom metadata field configurations for a managed knowledge base.</p> <p>The list that you specify replaces the existing configurations. The update removes any configuration that you leave out, and its field is no longer searchable. An empty list removes all configurations. If you don't specify a list, the existing configurations don't change.</p>
   * @public
   */
  metadataConfigurations?: MetadataConfiguration[] | undefined;

  /**
   * <p>Specifies the end-user identity that you want the knowledge base to use to filter retrieval results by document access controls. If you don't specify a value, the knowledge base keeps its current value.</p>
   * @public
   */
  userContextModeForRetrieval?: UserContextModeForRetrieval | undefined;

  /**
   * <p>Specifies up to 5 identity sources that you want the knowledge base to trust for identity-enhanced sessions. An identity source is an AWS IAM Identity Center identity store or an AWS Identity and Access Management (IAM) identity provider.</p> <p>The list that you specify replaces the existing list. To remove all identity sources, specify an empty list. If you don't specify a list, the knowledge base keeps its current identity sources.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBaseResponse {
  /**
   * <p>Contains details about the knowledge base.</p>
   * @public
   */
  knowledgeBase: KnowledgeBase | undefined;
}

/**
 * @public
 */
export interface ListVpcConfigurationsRequest {
  /**
   * <p>The unique identifier of the knowledge base whose VPC configurations you want to list.</p>
   * @public
   */
  knowledgeBaseId: string | undefined;

  /**
   * <p>The status to filter the results by. Only VPC configurations with the specified status are returned.</p>
   * @public
   */
  statusFilter?: VpcConfigurationStatus | undefined;

  /**
   * <p>The maximum number of results to return in the response. If more results are available, the response returns a <code>nextToken</code>.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A pagination token to retrieve the next page of results, returned in a previous response when more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of a VPC configuration returned by <code>ListVpcConfigurations</code>.</p>
 * @public
 */
export interface VpcConfigurationSummary {
  /**
   * <p>The unique identifier of the VPC configuration.</p>
   * @public
   */
  vpcConfigurationId: string | undefined;

  /**
   * <p>The current lifecycle status of the VPC configuration.</p>
   * @public
   */
  status: VpcConfigurationStatus | undefined;

  /**
   * <p>Additional detail about the current status, such as the cause of a failure.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The identifier of the VPC that the knowledge base connects through to reach the resource.</p>
   * @public
   */
  vpcId: string | undefined;

  /**
   * <p>The private IPv4 address or DNS name of the resource.</p>
   * @public
   */
  resourceTarget: string | undefined;

  /**
   * <p>The port on which the resource is reached.</p>
   * @public
   */
  port: number | undefined;

  /**
   * <p>The protocol used to connect to the resource.</p>
   * @public
   */
  protocol: VpcProtocol | undefined;

  /**
   * <p>Specifies how the resource target is resolved.</p>
   * @public
   */
  resolutionMode: VpcResolutionMode | undefined;

  /**
   * <p>The HTTP <code>Host</code> header value sent when invoking the resource, if configured.</p>
   * @public
   */
  hostHeader?: string | undefined;

  /**
   * <p>The expected TLS server name that the service matches against the Subject Alternative Names on the resource's TLS certificate. Present when <code>protocol</code> is <code>HTTPS</code>.</p>
   * @public
   */
  tlsServerName?: string | undefined;

  /**
   * <p>The human-readable name of the VPC configuration, if provided.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The description of the VPC configuration, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The time at which the VPC configuration was created.</p>
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListVpcConfigurationsResponse {
  /**
   * <p>A list of VPC configuration summaries.</p>
   * @public
   */
  items: VpcConfigurationSummary[] | undefined;

  /**
   * <p>A pagination token to retrieve the next page of results, present when the total number of results exceeds the maximum number of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains specifications for an Amazon Bedrock agent with which to use the prompt. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html">Create a prompt using Prompt management</a> and <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html">Automate tasks in your application using conversational agents</a>.</p>
 * @public
 */
export interface PromptAgentResource {
  /**
   * <p>The ARN of the agent with which to use the prompt.</p>
   * @public
   */
  agentIdentifier: string | undefined;
}

/**
 * <p>Contains specifications for a generative AI resource with which to use the prompt. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html">Create a prompt using Prompt management</a>.</p>
 * @public
 */
export type PromptGenAiResource =
  | PromptGenAiResource.AgentMember
  | PromptGenAiResource.$UnknownMember;

/**
 * @public
 */
export namespace PromptGenAiResource {
  /**
   * <p>Specifies an Amazon Bedrock agent with which to use the prompt.</p>
   * @public
   */
  export interface AgentMember {
    agent: PromptAgentResource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    agent?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    agent: (value: PromptAgentResource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains a key-value pair that defines a metadata tag and value to attach to a prompt variant. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-create.html">Create a prompt using Prompt management</a>.</p>
 * @public
 */
export interface PromptMetadataEntry {
  /**
   * <p>The key of a metadata tag for a prompt variant.</p>
   * @public
   */
  key: string | undefined;

  /**
   * <p>The value of a metadata tag for a prompt variant.</p>
   * @public
   */
  value: string | undefined;
}

/**
 * <p>Contains details about a variant of the prompt.</p>
 * @public
 */
export interface PromptVariant {
  /**
   * <p>The name of the prompt variant.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of prompt template to use.</p>
   * @public
   */
  templateType: PromptTemplateType | undefined;

  /**
   * <p>Contains configurations for the prompt template.</p>
   * @public
   */
  templateConfiguration: PromptTemplateConfiguration | undefined;

  /**
   * <p>The unique identifier of the model or <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html">inference profile</a> with which to run inference on the prompt.</p>
   * @public
   */
  modelId?: string | undefined;

  /**
   * <p>Contains inference configurations for the prompt variant.</p>
   * @public
   */
  inferenceConfiguration?: PromptInferenceConfiguration | undefined;

  /**
   * <p>An array of objects, each containing a key-value pair that defines a metadata tag and value to attach to a prompt variant.</p>
   * @public
   */
  metadata?: PromptMetadataEntry[] | undefined;

  /**
   * <p>Contains model-specific inference configurations that aren't in the <code>inferenceConfiguration</code> field. To see model-specific inference parameters, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html">Inference request parameters and response fields for foundation models</a>.</p>
   * @public
   */
  additionalModelRequestFields?: __DocumentType | undefined;

  /**
   * <p>Specifies a generative AI resource with which to use the prompt.</p>
   * @public
   */
  genAiResource?: PromptGenAiResource | undefined;
}

/**
 * @public
 */
export interface CreatePromptRequest {
  /**
   * <p>A name for the prompt.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the prompt.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key to encrypt the prompt.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The name of the default variant for the prompt. This value must match the <code>name</code> field in the relevant <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_PromptVariant.html">PromptVariant</a> object.</p>
   * @public
   */
  defaultVariant?: string | undefined;

  /**
   * <p>A list of objects, each containing details about a variant of the prompt.</p>
   * @public
   */
  variants?: PromptVariant[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If this token matches a previous request, Amazon Bedrock ignores the request, but does not return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Any tags that you want to attach to the prompt. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/tagging.html">Tagging resources in Amazon Bedrock</a>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreatePromptResponse {
  /**
   * <p>The name of the prompt.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the prompt.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key that you encrypted the prompt with.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The name of the default variant for your prompt.</p>
   * @public
   */
  defaultVariant?: string | undefined;

  /**
   * <p>A list of objects, each containing details about a variant of the prompt.</p>
   * @public
   */
  variants?: PromptVariant[] | undefined;

  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the prompt.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The version of the prompt. When you create a prompt, the version created is the <code>DRAFT</code> version.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The time at which the prompt was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the prompt was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreatePromptVersionRequest {
  /**
   * <p>The unique identifier of the prompt that you want to create a version of.</p>
   * @public
   */
  promptIdentifier: string | undefined;

  /**
   * <p>A description for the version of the prompt.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If this token matches a previous request, Amazon Bedrock ignores the request, but does not return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Any tags that you want to attach to the version of the prompt. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/tagging.html">Tagging resources in Amazon Bedrock</a>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreatePromptVersionResponse {
  /**
   * <p>The name of the prompt.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the version.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key to encrypt the version of the prompt.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The name of the default variant for the prompt. This value must match the <code>name</code> field in the relevant <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_PromptVariant.html">PromptVariant</a> object.</p>
   * @public
   */
  defaultVariant?: string | undefined;

  /**
   * <p>A list of objects, each containing details about a variant of the prompt.</p>
   * @public
   */
  variants?: PromptVariant[] | undefined;

  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the version of the prompt.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The version of the prompt that was created. Versions are numbered incrementally, starting from 1.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The time at which the prompt was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the prompt was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface DeletePromptRequest {
  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  promptIdentifier: string | undefined;

  /**
   * <p>The version of the prompt to delete. To delete the prompt, omit this field.</p>
   * @public
   */
  promptVersion?: string | undefined;
}

/**
 * @public
 */
export interface DeletePromptResponse {
  /**
   * <p>The unique identifier of the prompt that was deleted.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The version of the prompt that was deleted.</p>
   * @public
   */
  version?: string | undefined;
}

/**
 * @public
 */
export interface GetPromptRequest {
  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  promptIdentifier: string | undefined;

  /**
   * <p>The version of the prompt about which you want to retrieve information. Omit this field to return information about the working draft of the prompt.</p>
   * @public
   */
  promptVersion?: string | undefined;

  /**
   * <p>Controls the scope of data returned. Set to <code>METADATA_ONLY</code> to return only resource metadata. Set to <code>ALL_DATA</code> or omit this field to return the full response.</p>
   * @public
   */
  includedData?: IncludedData | undefined;
}

/**
 * @public
 */
export interface GetPromptResponse {
  /**
   * <p>The name of the prompt.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The descriptino of the prompt.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key that the prompt is encrypted with.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The name of the default variant for the prompt. This value must match the <code>name</code> field in the relevant <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_PromptVariant.html">PromptVariant</a> object.</p>
   * @public
   */
  defaultVariant?: string | undefined;

  /**
   * <p>A list of objects, each containing details about a variant of the prompt.</p>
   * @public
   */
  variants?: PromptVariant[] | undefined;

  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the prompt or the prompt version (if you specified a version in the request).</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The version of the prompt.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The time at which the prompt was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the prompt was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPromptsRequest {
  /**
   * <p>The unique identifier of the prompt for whose versions you want to return information. Omit this field to list information about all prompts in an account.</p>
   * @public
   */
  promptIdentifier?: string | undefined;

  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains information about a prompt in your Prompt management tool.</p> <p>This data type is used in the following API operations:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_ListPrompts.html#API_agent_ListPrompts_ResponseSyntax">ListPrompts response</a> </p> </li> </ul>
 * @public
 */
export interface PromptSummary {
  /**
   * <p>The name of the prompt.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the prompt.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the prompt or the prompt version (if you specified a version in the request).</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The version of the prompt that this summary applies to.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The time at which the prompt was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the prompt was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPromptsResponse {
  /**
   * <p>A list, each member of which contains information about a prompt using Prompt management.</p>
   * @public
   */
  promptSummaries: PromptSummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdatePromptRequest {
  /**
   * <p>A name for the prompt.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the prompt.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key to encrypt the prompt.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The name of the default variant for the prompt. This value must match the <code>name</code> field in the relevant <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_PromptVariant.html">PromptVariant</a> object.</p>
   * @public
   */
  defaultVariant?: string | undefined;

  /**
   * <p>A list of objects, each containing details about a variant of the prompt.</p>
   * @public
   */
  variants?: PromptVariant[] | undefined;

  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  promptIdentifier: string | undefined;
}

/**
 * @public
 */
export interface UpdatePromptResponse {
  /**
   * <p>The name of the prompt.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the prompt.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key to encrypt the prompt.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The name of the default variant for the prompt. This value must match the <code>name</code> field in the relevant <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_PromptVariant.html">PromptVariant</a> object.</p>
   * @public
   */
  defaultVariant?: string | undefined;

  /**
   * <p>A list of objects, each containing details about a variant of the prompt.</p>
   * @public
   */
  variants?: PromptVariant[] | undefined;

  /**
   * <p>The unique identifier of the prompt.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the prompt.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The version of the prompt. When you update a prompt, the version updated is the <code>DRAFT</code> version.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The time at which the prompt was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the prompt was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the knowledge base to attach the resource policy to.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The JSON-formatted resource policy to associate with the knowledge base.</p>
   * @public
   */
  policy: __AutomaticJsonStringConversion | string | undefined;

  /**
   * <p>The expected revision identifier of the resource policy. Use this to prevent conflicts when multiple users update the same policy concurrently. Specify the <code>revisionId</code> from the most recent <code>GetResourcePolicy</code> or <code>PutResourcePolicy</code> response.</p>
   * @public
   */
  expectedRevisionId?: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {
  /**
   * <p>The ARN of the knowledge base that the resource policy was attached to.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The revision identifier of the resource policy. Use this value in the <code>expectedRevisionId</code> field of a subsequent <code>PutResourcePolicy</code> or <code>DeleteResourcePolicy</code> request.</p>
   * @public
   */
  revisionId: string | undefined;
}

/**
 * <p>The instruction content, as a set of named fields. Every field is optional; at least one must be present. Service-side validation enforces per-field and aggregate size limits.</p>
 * @public
 */
export interface RetrievalInstructionContent {
  /**
   * <p>How to interpret and decompose the question, and what to prioritise when searching.</p>
   * @public
   */
  retrievalGuidance?: string | undefined;

  /**
   * <p>Who the assistant is: identity, tone and language.</p>
   * @public
   */
  persona?: string | undefined;

  /**
   * <p>How the answer is structured, including how sources are cited.</p>
   * @public
   */
  answerFormat?: string | undefined;

  /**
   * <p>Whether and how to answer: how strongly an answer must be supported, and what to do with questions outside scope.</p>
   * @public
   */
  answerPolicy?: string | undefined;
}

/**
 * @public
 */
export interface CreateRetrievalInstructionRequest {
  /**
   * <p>A caller-supplied token that makes a retried create return the existing resource rather than a second one. The window is 8 hours.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Specifies the name of the retrieval instruction.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The instruction content, as a set of named fields. Get does not return this field until the create review passes.</p>
   * @public
   */
  instruction: RetrievalInstructionContent | undefined;

  /**
   * <p>Specifies a description of the retrieval instruction.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of a customer managed AWS Key Management Service (AWS KMS) key used to encrypt the instruction content at rest. If you omit it, the service uses an AWS owned key. You fix the key at create and cannot change it later.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>Tags for the retrieval instruction.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateRetrievalInstructionResponse {
  /**
   * <p>The identifier of the newly created retrieval instruction.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The ARN of the newly created retrieval instruction.</p>
   * @public
   */
  retrievalInstructionArn: string | undefined;

  /**
   * <p>The name of the retrieval instruction.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Always INACTIVE on this response. The content review has not run when this call returns, so the resource is not yet usable.</p>
   * @public
   */
  status: RetrievalInstructionStatus | undefined;

  /**
   * <p>Always CREATING on this response. Poll GetRetrievalInstruction until this member is neither CREATING nor UPDATING, then read the outcome from it.</p>
   * @public
   */
  lastTransitionStatus: RetrievalInstructionLastTransitionStatus | undefined;

  /**
   * <p>When you created the retrieval instruction.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the retrieval instruction was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateRetrievalInstructionVersionRequest {
  /**
   * <p>The identifier of the retrieval instruction to version.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>A description of this version. Independent of the retrieval instruction's own description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>A caller-supplied token that makes a retried call return the version created by the first call rather than a second version. The window is 8 hours.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateRetrievalInstructionVersionResponse {
  /**
   * <p>The identifier of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The ARN of the retrieval instruction. Versions do not have their own ARN.</p>
   * @public
   */
  retrievalInstructionArn: string | undefined;

  /**
   * <p>The number of the version created. Versions are numbered from 1 and allocated monotonically; a number is never reused, even after the version is deleted.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>When this version was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The description of this version, when one was supplied.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface DeleteRetrievalInstructionRequest {
  /**
   * <p>The identifier of the retrieval instruction to delete.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The version to delete. Omit this field to delete the retrieval instruction itself, which you can do only when it has no versions; while any version exists the service rejects the request with ConflictException. You cannot delete DRAFT on its own; deleting the retrieval instruction removes it.</p>
   * @public
   */
  retrievalInstructionVersion?: string | undefined;
}

/**
 * @public
 */
export interface DeleteRetrievalInstructionResponse {
  /**
   * <p>The identifier of the deleted retrieval instruction.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The ARN of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionArn: string | undefined;

  /**
   * <p>The version that you deleted. Absent when you deleted the whole retrieval instruction.</p>
   * @public
   */
  version?: string | undefined;
}

/**
 * @public
 */
export interface GetRetrievalInstructionRequest {
  /**
   * <p>The identifier of the retrieval instruction to get.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The version to return: a version number, or DRAFT for the retrieval instruction's current reviewed content. When omitted, DRAFT is used. This default is permanent: omitting retrievalInstructionVersion will never resolve to a numbered version.</p>
   * @public
   */
  retrievalInstructionVersion?: string | undefined;
}

/**
 * <p>One reason the most recent create or update did not succeed. code drives programmatic branching (fix the text, fix the configuration, or retry); message carries the specific cause.</p>
 * @public
 */
export interface RetrievalInstructionFailureReason {
  /**
   * <p>The instruction field this entry is about. Present on review rejections of a specific field; absent when the failure applies to the whole review, because a client-side execution failure or a service fault has no single field.</p>
   * @public
   */
  fieldName?: RetrievalInstructionFieldName | undefined;

  /**
   * <p>Stable, machine-readable classification by fault attribution. Valid values:</p> <ul> <li> <p>CONTENT_REJECTED – The review rejected the named field's content; revise the text and resubmit.</p> </li> <li> <p>CLIENT_ERROR – The review could not run for a customer-side reason, for example the customer managed AWS KMS key could not be used; fix the configuration and resubmit.</p> </li> <li> <p>INTERNAL_ERROR – The review could not complete due to a service fault; retry the create or update.</p> </li> </ul> <p>New values may be added over time; your client should tolerate values it does not recognize and treat them as a failure.</p>
   * @public
   */
  code: RetrievalInstructionFailureReasonCode | undefined;

  /**
   * <p>Human-readable explanation of the specific cause. Never contains the customer's own text.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface GetRetrievalInstructionResponse {
  /**
   * <p>The identifier of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The ARN of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionArn: string | undefined;

  /**
   * <p>The name of the retrieval instruction.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Specifies whether you can use the instruction. You can resolve only an ACTIVE instruction at retrieval time. Monotone: INACTIVE to ACTIVE once, never back. Numbered versions are always ACTIVE.</p>
   * @public
   */
  status: RetrievalInstructionStatus | undefined;

  /**
   * <p>The outcome or in-progress state of the most recent create or update. CREATING or UPDATING means the operation is still running. Independent of status. Always has a value from the create 202 onward. On a numbered version this is always CREATE_SUCCESSFUL: a version is created once, from reviewed content, and is immutable.</p>
   * @public
   */
  lastTransitionStatus: RetrievalInstructionLastTransitionStatus | undefined;

  /**
   * <p>The reviewed content this instruction serves — what AgenticRetrieveStream resolves while status is ACTIVE. Absent until the first create review passes. Always present on a numbered version.</p>
   * @public
   */
  instruction?: RetrievalInstructionContent | undefined;

  /**
   * <p>When the retrieval instruction was created. On a numbered version, when that version was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the retrieval instruction was last updated. Equal to createdAt on a numbered version, which is immutable.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>A description of the retrieval instruction. On a numbered version, the description of that version.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The ARN of the customer managed KMS key protecting this content, when one was supplied at create.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>Why the most recent create or update was rejected. One entry for each rejected field, or a single entry when the review itself failed. Each entry has a machine-readable code and a message, and names the field when it applies to one. The service includes this field only when lastTransitionStatus is CREATE_FAILED or UPDATE_FAILED. Never present on a numbered version.</p>
   * @public
   */
  lastTransitionStatusReasons?: RetrievalInstructionFailureReason[] | undefined;

  /**
   * <p>The version this response describes: a version number, or DRAFT.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The largest version number that currently exists for this retrieval instruction, that is, the newest version you can retrieve. Present only on a DRAFT read, and only when at least one version exists. Because version numbers are never reused, deleting versions can leave gaps: this is the newest existing version, not a count and not the highest number ever created.</p>
   * @public
   */
  latestVersion?: string | undefined;
}

/**
 * @public
 */
export interface ListRetrievalInstructionsRequest {
  /**
   * <p>Return only instructions with this availability status.</p>
   * @public
   */
  status?: RetrievalInstructionStatus | undefined;

  /**
   * <p>The maximum number of results to return in a single page. The effective upper bound is enforced service-side.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token from a previous ListRetrievalInstructions response.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of a retrieval instruction, without the content.</p>
 * @public
 */
export interface RetrievalInstructionSummary {
  /**
   * <p>The identifier of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The ARN of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionArn: string | undefined;

  /**
   * <p>The name of the retrieval instruction.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Whether the instruction can be used. Only ACTIVE is resolvable at retrieval time.</p>
   * @public
   */
  status: RetrievalInstructionStatus | undefined;

  /**
   * <p>The outcome or in-progress state of the most recent create or update of the retrieval instruction.</p>
   * @public
   */
  lastTransitionStatus: RetrievalInstructionLastTransitionStatus | undefined;

  /**
   * <p>When you created the retrieval instruction.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the retrieval instruction was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>A description of the retrieval instruction.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface ListRetrievalInstructionsResponse {
  /**
   * <p>The retrieval instruction summaries in this page.</p>
   * @public
   */
  retrievalInstructionSummaries: RetrievalInstructionSummary[] | undefined;

  /**
   * <p>The pagination token to pass to the next ListRetrievalInstructions call, absent on the last page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRetrievalInstructionVersionsRequest {
  /**
   * <p>The identifier of the retrieval instruction whose versions to list.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>Specifies the maximum number of versions to return in a single page. The service enforces the effective upper bound.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token from a previous ListRetrievalInstructionVersions response.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of one numbered version of a retrieval instruction, without the content.</p>
 * @public
 */
export interface RetrievalInstructionVersionSummary {
  /**
   * <p>The version number.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>When this version was created.</p>
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListRetrievalInstructionVersionsResponse {
  /**
   * <p>The version summaries in this page, newest first.</p>
   * @public
   */
  retrievalInstructionVersionSummaries: RetrievalInstructionVersionSummary[] | undefined;

  /**
   * <p>The pagination token to pass to the next ListRetrievalInstructionVersions call, absent on the last page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateRetrievalInstructionRequest {
  /**
   * <p>The identifier of the retrieval instruction to update.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The replacement instruction content. This is a full replacement of all four fields, not a patch. During UPDATING, Get continues to return the previously-served content until the update review passes.</p>
   * @public
   */
  instruction: RetrievalInstructionContent | undefined;

  /**
   * <p>A replacement description; applied together with the content when the review passes. Omit to clear.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateRetrievalInstructionResponse {
  /**
   * <p>The identifier of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionId: string | undefined;

  /**
   * <p>The ARN of the retrieval instruction.</p>
   * @public
   */
  retrievalInstructionArn: string | undefined;

  /**
   * <p>The name of the retrieval instruction.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Whether the instruction can be used. An update never lowers status. Unchanged from the previous value on this response.</p>
   * @public
   */
  status: RetrievalInstructionStatus | undefined;

  /**
   * <p>Always UPDATING on this response. Poll GetRetrievalInstruction until this member is neither CREATING nor UPDATING, then read the outcome from it.</p>
   * @public
   */
  lastTransitionStatus: RetrievalInstructionLastTransitionStatus | undefined;

  /**
   * <p>When you created the retrieval instruction.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the retrieval instruction was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource for which to list tags.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The key-value pairs for the tags associated with the resource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>An object containing key-value pairs that define the tags to attach to the resource.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource from which to remove tags.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>A list of keys of the tags to remove from the resource.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface ValidateFlowDefinitionResponse {
  /**
   * <p>Contains an array of objects, each of which contains an error identified by validation.</p>
   * @public
   */
  validations: FlowValidation[] | undefined;
}

/**
 * @public
 */
export interface DeleteAgentVersionRequest {
  /**
   * <p>The unique identifier of the agent that the version belongs to.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version of the agent to delete.</p>
   * @public
   */
  agentVersion: string | undefined;

  /**
   * <p>By default, this value is <code>false</code> and deletion is stopped if the resource is in use. If you set it to <code>true</code>, the resource will be deleted even if the resource is in use.</p>
   * @public
   */
  skipResourceInUseCheck?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteAgentVersionResponse {
  /**
   * <p>The unique identifier of the agent that the version belongs to.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version that was deleted.</p>
   * @public
   */
  agentVersion: string | undefined;

  /**
   * <p>The status of the agent version.</p>
   * @public
   */
  agentStatus: AgentStatus | undefined;
}

/**
 * @public
 */
export interface GetAgentVersionRequest {
  /**
   * <p>The unique identifier of the agent.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The version of the agent.</p>
   * @public
   */
  agentVersion: string | undefined;
}

/**
 * @public
 */
export interface GetAgentVersionResponse {
  /**
   * <p>Contains details about the version of the agent.</p>
   * @public
   */
  agentVersion: AgentVersion | undefined;
}

/**
 * @public
 */
export interface ListAgentVersionsRequest {
  /**
   * <p>The unique identifier of the agent.</p>
   * @public
   */
  agentId: string | undefined;

  /**
   * <p>The maximum number of results to return in the response. If the total number of results is greater than this value, use the token returned in the response in the <code>nextToken</code> field when making another request to return the next batch of results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, enter the token returned in the <code>nextToken</code> field in the response in this field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgentVersionsResponse {
  /**
   * <p>A list of objects, each of which contains information about a version of the agent.</p>
   * @public
   */
  agentVersionSummaries: AgentVersionSummary[] | undefined;

  /**
   * <p>If the total number of results is greater than the <code>maxResults</code> value provided in the request, use this token when making another request in the <code>nextToken</code> field to return the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>The definition of the nodes and connections between nodes in the flow.</p>
 * @public
 */
export interface FlowDefinition {
  /**
   * <p>An array of node definitions in the flow.</p>
   * @public
   */
  nodes?: FlowNode[] | undefined;

  /**
   * <p>An array of connection definitions in the flow.</p>
   * @public
   */
  connections?: FlowConnection[] | undefined;
}

/**
 * <p>Contains configurations about a node in the flow.</p>
 * @public
 */
export interface FlowNode {
  /**
   * <p>A name for the node.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of node. This value must match the name of the key that you provide in the configuration you provide in the <code>FlowNodeConfiguration</code> field.</p>
   * @public
   */
  type: FlowNodeType | undefined;

  /**
   * <p>Contains configurations for the node.</p>
   * @public
   */
  configuration?: FlowNodeConfiguration | undefined;

  /**
   * <p>An array of objects, each of which contains information about an input into the node.</p>
   * @public
   */
  inputs?: FlowNodeInput[] | undefined;

  /**
   * <p>A list of objects, each of which contains information about an output from the node.</p>
   * @public
   */
  outputs?: FlowNodeOutput[] | undefined;
}

/**
 * <p>Contains configurations for a node in your flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html">Node types in a flow</a> in the Amazon Bedrock User Guide.</p>
 * @public
 */
export type FlowNodeConfiguration =
  | FlowNodeConfiguration.AgentMember
  | FlowNodeConfiguration.CollectorMember
  | FlowNodeConfiguration.ConditionMember
  | FlowNodeConfiguration.InlineCodeMember
  | FlowNodeConfiguration.InputMember
  | FlowNodeConfiguration.IteratorMember
  | FlowNodeConfiguration.KnowledgeBaseMember
  | FlowNodeConfiguration.LambdaFunctionMember
  | FlowNodeConfiguration.LexMember
  | FlowNodeConfiguration.LoopMember
  | FlowNodeConfiguration.LoopControllerMember
  | FlowNodeConfiguration.LoopInputMember
  | FlowNodeConfiguration.OutputMember
  | FlowNodeConfiguration.PromptMember
  | FlowNodeConfiguration.RetrievalMember
  | FlowNodeConfiguration.StorageMember
  | FlowNodeConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace FlowNodeConfiguration {
  /**
   * <p>Contains configurations for an input flow node in your flow. The first node in the flow. <code>inputs</code> can't be specified for this node.</p>
   * @public
   */
  export interface InputMember {
    input: InputFlowNodeConfiguration;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for an output flow node in your flow. The last node in the flow. <code>outputs</code> can't be specified for this node.</p>
   * @public
   */
  export interface OutputMember {
    input?: never;
    output: OutputFlowNodeConfiguration;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a knowledge base node in your flow. Queries a knowledge base and returns the retrieved results or generated response.</p>
   * @public
   */
  export interface KnowledgeBaseMember {
    input?: never;
    output?: never;
    knowledgeBase: KnowledgeBaseFlowNodeConfiguration;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a condition node in your flow. Defines conditions that lead to different branches of the flow.</p>
   * @public
   */
  export interface ConditionMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition: ConditionFlowNodeConfiguration;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a Lex node in your flow. Invokes an Amazon Lex bot to identify the intent of the input and return the intent as the output.</p>
   * @public
   */
  export interface LexMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex: LexFlowNodeConfiguration;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a prompt node in your flow. Runs a prompt and generates the model response as the output. You can use a prompt from Prompt management or you can configure one in this node.</p>
   * @public
   */
  export interface PromptMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt: PromptFlowNodeConfiguration;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a Lambda function node in your flow. Invokes an Lambda function.</p>
   * @public
   */
  export interface LambdaFunctionMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction: LambdaFunctionFlowNodeConfiguration;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a storage node in your flow. Stores an input in an Amazon S3 location.</p>
   * @public
   */
  export interface StorageMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage: StorageFlowNodeConfiguration;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for an agent node in your flow. Invokes an alias of an agent and returns the response.</p>
   * @public
   */
  export interface AgentMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent: AgentFlowNodeConfiguration;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a retrieval node in your flow. Retrieves data from an Amazon S3 location and returns it as the output.</p>
   * @public
   */
  export interface RetrievalMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval: RetrievalFlowNodeConfiguration;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for an iterator node in your flow. Takes an input that is an array and iteratively sends each item of the array as an output to the following node. The size of the array is also returned in the output.</p> <p>The output flow node at the end of the flow iteration will return a response for each member of the array. To return only one response, you can include a collector node downstream from the iterator node.</p>
   * @public
   */
  export interface IteratorMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator: IteratorFlowNodeConfiguration;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a collector node in your flow. Collects an iteration of inputs and consolidates them into an array of outputs.</p>
   * @public
   */
  export interface CollectorMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector: CollectorFlowNodeConfiguration;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for an inline code node in your flow. Inline code nodes let you write and execute code directly within your flow, enabling data transformations, custom logic, and integrations without needing an external Lambda function.</p>
   * @public
   */
  export interface InlineCodeMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode: InlineCodeFlowNodeConfiguration;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains configurations for a DoWhile loop in your flow.</p>
   * @public
   */
  export interface LoopMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop: LoopFlowNodeConfiguration;
    loopInput?: never;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains input node configurations for a DoWhile loop in your flow.</p>
   * @public
   */
  export interface LoopInputMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput: LoopInputFlowNodeConfiguration;
    loopController?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains controller node configurations for a DoWhile loop in your flow.</p>
   * @public
   */
  export interface LoopControllerMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController: LoopControllerFlowNodeConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    input?: never;
    output?: never;
    knowledgeBase?: never;
    condition?: never;
    lex?: never;
    prompt?: never;
    lambdaFunction?: never;
    storage?: never;
    agent?: never;
    retrieval?: never;
    iterator?: never;
    collector?: never;
    inlineCode?: never;
    loop?: never;
    loopInput?: never;
    loopController?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    input: (value: InputFlowNodeConfiguration) => T;
    output: (value: OutputFlowNodeConfiguration) => T;
    knowledgeBase: (value: KnowledgeBaseFlowNodeConfiguration) => T;
    condition: (value: ConditionFlowNodeConfiguration) => T;
    lex: (value: LexFlowNodeConfiguration) => T;
    prompt: (value: PromptFlowNodeConfiguration) => T;
    lambdaFunction: (value: LambdaFunctionFlowNodeConfiguration) => T;
    storage: (value: StorageFlowNodeConfiguration) => T;
    agent: (value: AgentFlowNodeConfiguration) => T;
    retrieval: (value: RetrievalFlowNodeConfiguration) => T;
    iterator: (value: IteratorFlowNodeConfiguration) => T;
    collector: (value: CollectorFlowNodeConfiguration) => T;
    inlineCode: (value: InlineCodeFlowNodeConfiguration) => T;
    loop: (value: LoopFlowNodeConfiguration) => T;
    loopInput: (value: LoopInputFlowNodeConfiguration) => T;
    loopController: (value: LoopControllerFlowNodeConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains configurations for the nodes of a DoWhile loop in your flow.</p> <p>A DoWhile loop is made up of the following nodes:</p> <ul> <li> <p> <code>Loop</code> - The container node that holds the loop's flow definition. This node encompasses the entire loop structure.</p> </li> <li> <p> <code>LoopInput</code> - The entry point node for the loop. This node receives inputs from nodes outside the loop and from previous loop iterations.</p> </li> <li> <p>Body nodes - The processing nodes that execute within each loop iteration. These can be nodes for handling data in your flow, such as a prompt or Lambda function nodes. Some node types aren't supported inside a DoWhile loop body. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_LoopIncompatibleNodeTypeFlowValidationDetails.html">LoopIncompatibleNodeTypeFlowValidationDetails</a>.</p> </li> <li> <p> <code>LoopController</code> - The node that evaluates whether the loop should continue or exit based on a condition.</p> </li> </ul> <p>These nodes work together to create a loop that runs at least once and continues until a specified condition is met or a maximum number of iterations is reached.</p>
 * @public
 */
export interface LoopFlowNodeConfiguration {
  /**
   * <p>The definition of the DoWhile loop nodes and connections between nodes in the flow.</p>
   * @public
   */
  definition: FlowDefinition | undefined;
}

/**
 * @public
 */
export interface CreateFlowRequest {
  /**
   * <p>A name for the flow.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the flow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service role with permissions to create and manage a flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-permissions.html">Create a service role for flows in Amazon Bedrock</a> in the Amazon Bedrock User Guide.</p>
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key to encrypt the flow.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>A definition of the nodes and connections between nodes in the flow.</p>
   * @public
   */
  definition?: FlowDefinition | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the API request completes no more than one time. If this token matches a previous request, Amazon Bedrock ignores the request, but does not return an error. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Any tags that you want to attach to the flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/tagging.html">Tagging resources in Amazon Bedrock</a>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateFlowResponse {
  /**
   * <p>The name of the flow.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the flow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-permissions.html">Create a service role for flows in Amazon Bedrock</a> in the Amazon Bedrock User Guide.</p>
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key that you encrypted the flow with.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The unique identifier of the flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flow.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the flow. When you submit this request, the status will be <code>NotPrepared</code>. If creation fails, the status becomes <code>Failed</code>.</p>
   * @public
   */
  status: FlowStatus | undefined;

  /**
   * <p>The time at which the flow was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the flow was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The version of the flow. When you create a flow, the version created is the <code>DRAFT</code> version.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>A definition of the nodes and connections between nodes in the flow.</p>
   * @public
   */
  definition?: FlowDefinition | undefined;
}

/**
 * @public
 */
export interface CreateFlowVersionResponse {
  /**
   * <p>The name of the version.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the version.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-permissions.html">Create a service role for flows in Amazon Bedrock</a> in the Amazon Bedrock User Guide.</p>
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * <p>The KMS key that the flow is encrypted with.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The unique identifier of the flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flow.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the flow.</p>
   * @public
   */
  status: FlowStatus | undefined;

  /**
   * <p>The time at which the flow was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The version of the flow that was created. Versions are numbered incrementally, starting from 1.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>A definition of the nodes and connections in the flow.</p>
   * @public
   */
  definition?: FlowDefinition | undefined;
}

/**
 * @public
 */
export interface GetFlowResponse {
  /**
   * <p>The name of the flow.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the flow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-permissions.html">Create a service row for flows</a> in the Amazon Bedrock User Guide.</p>
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key that the flow is encrypted with.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The unique identifier of the flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flow.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the flow. The following statuses are possible:</p> <ul> <li> <p>NotPrepared – The flow has been created or updated, but hasn't been prepared. If you just created the flow, you can't test it. If you updated the flow, the <code>DRAFT</code> version won't contain the latest changes for testing. Send a <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_PrepareFlow.html">PrepareFlow</a> request to package the latest changes into the <code>DRAFT</code> version.</p> </li> <li> <p>Preparing – The flow is being prepared so that the <code>DRAFT</code> version contains the latest changes for testing.</p> </li> <li> <p>Prepared – The flow is prepared and the <code>DRAFT</code> version contains the latest changes for testing.</p> </li> <li> <p>Failed – The last API operation that you invoked on the flow failed. Send a <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_GetFlow.html">GetFlow</a> request and check the error message in the <code>validations</code> field.</p> </li> </ul>
   * @public
   */
  status: FlowStatus | undefined;

  /**
   * <p>The time at which the flow was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the flow was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The version of the flow for which information was retrieved.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The definition of the nodes and connections between the nodes in the flow.</p>
   * @public
   */
  definition?: FlowDefinition | undefined;

  /**
   * <p>A list of validation error messages related to the last failed operation on the flow.</p>
   * @public
   */
  validations?: FlowValidation[] | undefined;
}

/**
 * @public
 */
export interface GetFlowVersionResponse {
  /**
   * <p>The name of the version.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the flow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-permissions.html">Create a service role for flows in Amazon Bedrock</a> in the Amazon Bedrock User Guide.</p>
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key that the version of the flow is encrypted with.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The unique identifier of the flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flow.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the flow.</p>
   * @public
   */
  status: FlowStatus | undefined;

  /**
   * <p>The time at which the flow was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The version of the flow for which information was retrieved.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The definition of the nodes and connections between nodes in the flow.</p>
   * @public
   */
  definition?: FlowDefinition | undefined;
}

/**
 * @public
 */
export interface UpdateFlowRequest {
  /**
   * <p>A name for the flow.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description for the flow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service role with permissions to create and manage a flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-permissions.html">Create a service role for flows in Amazon Bedrock</a> in the Amazon Bedrock User Guide.</p>
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key to encrypt the flow.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>A definition of the nodes and the connections between the nodes in the flow.</p>
   * @public
   */
  definition?: FlowDefinition | undefined;

  /**
   * <p>The unique identifier of the flow.</p>
   * @public
   */
  flowIdentifier: string | undefined;
}

/**
 * @public
 */
export interface UpdateFlowResponse {
  /**
   * <p>The name of the flow.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the flow.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more information, see <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/flows-permissions.html">Create a service role for flows in Amazon Bedrock</a> in the Amazon Bedrock User Guide.</p>
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the KMS key that the flow was encrypted with.</p>
   * @public
   */
  customerEncryptionKeyArn?: string | undefined;

  /**
   * <p>The unique identifier of the flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flow.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the flow. When you submit this request, the status will be <code>NotPrepared</code>. If updating fails, the status becomes <code>Failed</code>.</p>
   * @public
   */
  status: FlowStatus | undefined;

  /**
   * <p>The time at which the flow was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time at which the flow was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The version of the flow. When you update a flow, the version updated is the <code>DRAFT</code> version.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>A definition of the nodes and the connections between nodes in the flow.</p>
   * @public
   */
  definition?: FlowDefinition | undefined;
}

/**
 * @public
 */
export interface ValidateFlowDefinitionRequest {
  /**
   * <p>The definition of a flow to validate.</p>
   * @public
   */
  definition: FlowDefinition | undefined;
}
