// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AccessControlApplicationStatus,
  AgentStatus,
  AppVisibility,
  AssetBundleExportFormat,
  AssetBundleImportFailureAction,
  AssetType,
  AssignmentStatus,
  DashboardsQAStatus,
  DataSetImportMode,
  DataSetStatus,
  DataSourceType,
  DlpAction,
  DlpProviderType,
  FieldName,
  FilterOperator,
  GovernedAction,
  IdentityType,
  InboundConnectorStatus,
  InboundConnectorType,
  IncludeFolderMembers,
  IncludeGeneratedAnswer,
  IncludeQuickSightQIndex,
  KnowledgeBaseSearchFilterName,
  KnowledgeBaseSearchOperator,
  KnowledgeBaseSortByField,
  OAuthClientAuthenticationType,
  PersonalizationMode,
  PrincipalType,
  PurchaseMode,
  QAResultType,
  QSearchStatus,
  ResourceStatus,
  ResourceType,
  Role,
  ScheduleState,
  SearchAppsFilterName,
  SearchFilterOperator,
  SelfUpgradeAdminAction,
  SelfUpgradeRequestStatus,
  SelfUpgradeStatus,
  ServiceRoleType,
  ServiceType,
  SortOrder,
  SpaceQuickSightResourceType,
  SpaceQuickSightSearchFilterName,
  SpaceSearchOperator,
  ThemeType,
  TopicFilterAttribute,
  TopicFilterOperator,
  TopicUserExperienceVersion,
  UserIndexCapacitySortBy,
  UserIndexCapacitySortOrder,
  UserRole,
  VPCConnectionAvailabilityStatus,
  VPCConnectionResourceStatus,
} from "./enums";
import type {
  AccessControlApplicationSummary,
  AccessControlConfiguration,
  AccountCustomization,
  ActionConnectorSearchFilter,
  ActionConnectorSummary,
  ActiveIAMPolicyAssignment,
  AgentSearchFilter,
  AgentSummary,
} from "./models_0";
import type {
  AnalysisSearchFilter,
  AnalysisSummary,
  ApplicableTo,
  ApprovalPolicy,
  AppSummary,
  AssetBundleCloudFormationOverridePropertyConfiguration,
  AssetBundleExportJobSummary,
  AssetBundleExportJobValidationStrategy,
  AssetBundleImportJobOverrideParameters,
  AssetBundleImportJobOverridePermissions,
  AssetBundleImportJobOverrideTags,
  AssetBundleImportJobOverrideValidationStrategy,
  AssetBundleImportJobSummary,
  AssetBundleImportSource,
  AuthConfig,
  AuthorizedTargetsByService,
  BrandDefinition,
  BrandDetail,
  BrandSummary,
  Capabilities,
  CapacityBytesRangeFilter,
  ColumnGroup,
  ColumnLevelPermissionRule,
  DataSetRefreshProperties,
  DataSourceParameters,
  QuickAuthenticationConfigInput,
  ResourcePermission,
  SslProperties,
  Tag,
  VpcConnectionProperties,
} from "./models_2";
import type {
  CustomPermissions,
  CustomPromptInput,
  DashboardSearchFilter,
  DashboardSummary,
  DashboardVersionSummary,
  DashboardVisualResult,
  DataPrepConfiguration,
  DatasetParameter,
  DataSetSearchFilter,
  DataSetSummary,
  DataSetUsageConfiguration,
  DataSource,
  DataSourceCredentials,
  DataSourceSearchFilter,
  DataSourceSummary,
  FieldFolder,
  Governance,
  Group,
  GroupMember,
  InboundConnectorConfig,
  KnowledgeBaseConfiguration,
  KnowledgeBaseRefreshFrequency,
  LinkSharingConfiguration,
  LogicalTable,
  MediaExtractionConfiguration,
  PerformanceConfiguration,
  Permission,
  PhysicalTable,
  ProfileLimitValue,
  ProviderConfig,
  RefreshSchedule,
  RowLevelPermissionDataSet,
  RowLevelPermissionTagConfiguration,
  SemanticModelConfiguration,
  TemplateAlias,
  ThemeAlias,
  TopicRefreshSchedule,
  UnmaterializedCalculatedColumn,
} from "./models_3";
import type {
  DlpSettingSummary,
  FailedKeyRegistrationEntry,
  FailedSpaceResourceOperation,
  FailedToUpdateAssociation,
  FlowSummary,
  FolderSearchFilter,
  FolderSummary,
  GeneratedAnswerResult,
  GroupSearchFilter,
  IAMPolicyAssignmentSummary,
  IdpAuthorizingConfigUpdateInput,
  InboundConnectorApplicationAssociationSummary,
  Ingestion,
  KnowledgeBaseRefreshScheduleSummary,
  LimitsProfile,
  MemberIdArnPair,
  NamespaceInfoV2,
  NetworkInterface,
  RegisteredCustomerManagedKey,
  SessionTag,
  SnapshotConfiguration,
  SpaceQuickSightResourceDetails,
  User,
} from "./models_4";

/**
 * A summary of an inbound connector, including its ID, ARN, name, status, tenant URL, configuration, and timestamps.
 *
 * @public
 */
export interface InboundConnectorSummary {
  /**
   * The ID of the inbound connector.
   *
   * @public
   */
  InboundConnectorId: string | undefined;

  /**
   * The ARN of the inbound connector.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The name of the inbound connector.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The status of the inbound connector.
   *
   * @public
   */
  Status: InboundConnectorStatus | undefined;

  /**
   * The time when the inbound connector was created.
   *
   * @public
   */
  CreatedTime: Date | undefined;

  /**
   * The time when the inbound connector was last updated.
   *
   * @public
   */
  LastUpdatedTime: Date | undefined;

  /**
   * The endpoint URL that clients use to reach Quick Sight through the inbound connector.
   *
   * @public
   */
  TenantUrl: string | undefined;

  /**
   * The configuration of the inbound connector.
   *
   * @public
   */
  InboundConnectorConfiguration: InboundConnectorConfig | undefined;

  /**
   * The description of the inbound connector.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * A filter to apply when searching knowledge bases.
 *
 * @public
 */
export interface KnowledgeBaseSearchFilter {
  /**
   * The name of the field to filter on.
   *
   * @public
   */
  name: KnowledgeBaseSearchFilterName | undefined;

  /**
   * The comparison operator to use for the filter.
   *
   * @public
   */
  operator: KnowledgeBaseSearchOperator | undefined;

  /**
   * The value to filter on.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * The sort configuration for searching knowledge bases.
 *
 * @public
 */
export interface KnowledgeBaseSortBy {
  /**
   * The field to sort by.
   *
   * @public
   */
  sortByField: KnowledgeBaseSortByField | undefined;

  /**
   * The sort order (ascending or descending).
   *
   * @public
   */
  sortOrder: SortOrder | undefined;
}

/**
 * A summary of a knowledge base, including its identifier, name, status, and metadata.
 *
 * @public
 */
export interface KnowledgeBaseSummary {
  /**
   * The Amazon Resource Name (ARN) of the knowledge base.
   *
   * @public
   */
  KnowledgeBaseArn: string | undefined;

  /**
   * The unique identifier for the knowledge base.
   *
   * @public
   */
  KnowledgeBaseId: string | undefined;

  /**
   * The name of the knowledge base.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The status of the knowledge base.
   *
   * @public
   */
  Status: DataSetStatus | undefined;

  /**
   * The ARN of the data source associated with the knowledge base.
   *
   * @public
   */
  DataSourceArn: string | undefined;

  /**
   * The type of the knowledge base.
   *
   * @public
   */
  Type?: string | undefined;

  /**
   * The date and time that the knowledge base was created.
   *
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The date and time that the knowledge base was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The size of the knowledge base in bytes.
   *
   * @public
   */
  KnowledgeBaseSizeBytes?: number | undefined;

  /**
   * The number of documents in the knowledge base.
   *
   * @public
   */
  DocumentCount?: number | undefined;

  /**
   * The ARN of the primary owner of the knowledge base.
   *
   * @public
   */
  PrimaryOwnerArn?: string | undefined;

  /**
   * The username of the primary owner of the knowledge base.
   *
   * @public
   */
  PrimaryOwnerUsername?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessControlApplicationsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace to filter by. If you don't specify a namespace, access control applications in all namespaces are returned.
   *
   * @public
   */
  Namespace?: string | undefined;

  /**
   * The maximum number of results to return. The default is 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessControlApplicationsResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;

  /**
   * A list of access control application summaries.
   *
   * @public
   */
  AccessControlApplications: AccessControlApplicationSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListActionConnectorsRequest {
  /**
   * The Amazon Web Services account ID for which to list action connectors.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of action connectors to return in a single response. Valid range is 1 to 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A pagination token to retrieve the next set of results. Use the token returned from a previous call to continue listing action
   * connectors.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListActionConnectorsResponse {
  /**
   * A list of action connector summaries containing basic information about each connector.
   *
   * @public
   */
  ActionConnectorSummaries: ActionConnectorSummary[] | undefined;

  /**
   * A pagination token to retrieve the next set of results. If null, there are no more results to retrieve.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status code of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListAgentsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the agents.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgentsResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * A list of agent summaries.
   *
   * @public
   */
  AgentSummaries: AgentSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAnalysesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the analyses.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAnalysesResponse {
  /**
   * Metadata describing each of the analyses that are listed.
   *
   * @public
   */
  AnalysisSummaryList?: AnalysisSummary[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListApprovalPoliciesRequest {
  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single call. If you don't specify a value, the service returns a default number of
   * results. Use the `NextToken` value in the response to retrieve additional results.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListApprovalPoliciesResponse {
  /**
   * The list of approval policies.
   *
   * @public
   */
  Policies: ApprovalPolicy[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAppsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the apps.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to return in a single request. Valid range is 1 to 100. If you don't specify a value, the default is 20.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAppsResponse {
  /**
   * A list of app summaries.
   *
   * @public
   */
  AppSummaryList: AppSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListAssetBundleExportJobsRequest {
  /**
   * The ID of the Amazon Web Services account that the export jobs were executed in.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAssetBundleExportJobsResponse {
  /**
   * A list of export job summaries.
   *
   * @public
   */
  AssetBundleExportJobSummaryList?: AssetBundleExportJobSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListAssetBundleImportJobsRequest {
  /**
   * The ID of the Amazon Web Services account that the import jobs were executed in.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAssetBundleImportJobsResponse {
  /**
   * A list of import job summaries.
   *
   * @public
   */
  AssetBundleImportJobSummaryList?: AssetBundleImportJobSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the response.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListBrandsRequest {
  /**
   * The ID of the Amazon Web Services account that owns the brands that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to be returned in a single request.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBrandsResponse {
  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of all brands in your Amazon Web Services account. This structure provides basic information about each brand.
   *
   * @public
   */
  Brands?: BrandSummary[] | undefined;
}

/**
 * @public
 */
export interface ListCustomPermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the custom permissions profiles that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCustomPermissionsResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * A list of custom permissions profiles.
   *
   * @public
   */
  CustomPermissionsList?: CustomPermissions[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListDashboardsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the dashboards that you're listing.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListDashboardsResponse {
  /**
   * A structure that contains all of the dashboards in your Amazon Web Services account. This structure provides basic information about
   * the dashboards.
   *
   * @public
   */
  DashboardSummaryList?: DashboardSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListDashboardVersionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the dashboard that you're listing versions for.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListDashboardVersionsResponse {
  /**
   * A structure that contains information about each version of the dashboard.
   *
   * @public
   */
  DashboardVersionSummaryList?: DashboardVersionSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListDataSetsRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListDataSetsResponse {
  /**
   * The list of dataset summaries.
   *
   * @public
   */
  DataSetSummaries?: DataSetSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListDataSourcesRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListDataSourcesResponse {
  /**
   * A list of data sources.
   *
   * @public
   */
  DataSources?: DataSource[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListDlpSettingsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the DLP settings that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListDlpSettingsResponse {
  /**
   * A list of `DlpSettingSummary` objects for the DLP settings in the account. The list is empty if no DLP settings have been configured.
   *
   * @public
   */
  DlpSettingSummaries: DlpSettingSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListFlowsInput {
  /**
   * The ID of the Amazon Web Services account that contains the flow list that you are getting.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token to request the next set of results, or null if you want to retrieve the first set.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListFlowsOutput {
  /**
   * A structure that contains all of the flows in your Amazon Web Services account. This structure provides basic information about the
   * flows.
   *
   * @public
   */
  FlowSummaryList?: FlowSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListFolderMembersRequest {
  /**
   * The ID for the Amazon Web Services account that contains the folder.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the folder.
   *
   * @public
   */
  FolderId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListFolderMembersResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * A structure that contains all of the folder members (dashboards, analyses, and datasets) in the folder.
   *
   * @public
   */
  FolderMemberList?: MemberIdArnPair[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListFoldersRequest {
  /**
   * The ID for the Amazon Web Services account that contains the folder.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListFoldersResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the
   * folders.
   *
   * @public
   */
  FolderSummaryList?: FolderSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListFoldersForResourceRequest {
  /**
   * The ID for the Amazon Web Services account that contains the resource.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) the resource whose folders you need to list.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListFoldersForResourceResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * A list that contains the Amazon Resource Names (ARNs) of all folders that the resource is a member of.
   *
   * @public
   */
  Folders?: string[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListGroupMembershipsRequest {
  /**
   * The name of the group that you want to see a membership list of.
   *
   * @public
   */
  GroupName: string | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return from this request.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The ID for the Amazon Web Services account that the group is in. Currently, you use the ID for the Amazon Web Services account that
   * contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace of the group that you want a list of users from.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface ListGroupMembershipsResponse {
  /**
   * The list of the members of the group.
   *
   * @public
   */
  GroupMemberList?: GroupMember[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListGroupsRequest {
  /**
   * The ID for the Amazon Web Services account that the group is in. Currently, you use the ID for the Amazon Web Services account that
   * contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The namespace that you want a list of groups from.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface ListGroupsResponse {
  /**
   * The list of the groups.
   *
   * @public
   */
  GroupList?: Group[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListIAMPolicyAssignmentsRequest {
  /**
   * The ID of the Amazon Web Services account that contains these IAM policy assignments.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The status of the assignments.
   *
   * @public
   */
  AssignmentStatus?: AssignmentStatus | undefined;

  /**
   * The namespace for the assignments.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListIAMPolicyAssignmentsResponse {
  /**
   * Information describing the IAM policy assignments.
   *
   * @public
   */
  IAMPolicyAssignments?: IAMPolicyAssignmentSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListIAMPolicyAssignmentsForUserRequest {
  /**
   * The ID of the Amazon Web Services account that contains the assignments.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The name of the user.
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The namespace of the assignment.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface ListIAMPolicyAssignmentsForUserResponse {
  /**
   * The active assignments for this user.
   *
   * @public
   */
  ActiveAssignments?: ActiveIAMPolicyAssignment[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListIdentityPropagationConfigsRequest {
  /**
   * The ID of the Amazon Web Services account that contain the identity propagation configurations of.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to be returned.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIdentityPropagationConfigsResponse {
  /**
   * A list of services and their authorized targets that the Quick Sight IAM Identity Center application can access.
   *
   * @public
   */
  Services?: AuthorizedTargetsByService[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListInboundConnectorApplicationAssociationsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the inbound connector.
   *
   * @public
   */
  InboundConnectorId: string | undefined;

  /**
   * The maximum number of results to return. The default is 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInboundConnectorApplicationAssociationsResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;

  /**
   * A list of the access control applications that are associated with the inbound connector.
   *
   * @public
   */
  ApplicationAssociations: InboundConnectorApplicationAssociationSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInboundConnectorsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to return. The default is 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The inbound connector type to filter by.
   *
   * @public
   */
  Type?: InboundConnectorType[] | undefined;
}

/**
 * @public
 */
export interface ListInboundConnectorsResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;

  /**
   * A list of inbound connector summaries.
   *
   * @public
   */
  InboundConnectorSummaries: InboundConnectorSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIngestionsRequest {
  /**
   * The ID of the dataset used in the ingestion.
   *
   * @public
   */
  DataSetId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListIngestionsResponse {
  /**
   * A list of the ingestions.
   *
   * @public
   */
  Ingestions?: Ingestion[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListKnowledgeBaseRefreshSchedulesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the knowledge base.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier for the knowledge base.
   *
   * @public
   */
  KnowledgeBaseId: string | undefined;

  /**
   * The token for the next set of results. If you don't specify a value, the request returns the first page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single page. Valid values are 1 through 100. If you don't specify a value, the default
   * is 25.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListKnowledgeBaseRefreshSchedulesResponse {
  /**
   * A list of refresh schedules for the knowledge base.
   *
   * @public
   */
  ScheduleSummaries: KnowledgeBaseRefreshScheduleSummary[] | undefined;

  /**
   * The Amazon Resource Name (ARN) of the knowledge base that the schedules apply to.
   *
   * @public
   */
  KnowledgeBaseArn: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListKnowledgeBasesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the knowledge base.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListKnowledgeBasesResponse {
  /**
   * A list of knowledge base summaries.
   *
   * @public
   */
  KnowledgeBaseSummaries: KnowledgeBaseSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListLimitsProfilesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the limits profiles.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * An optional filter that limits the results to profiles that contain the specified resource type. If you don't specify a value, the
   * operation returns all profiles.
   *
   * @public
   */
  resourceType?: ResourceType | undefined;

  /**
   * The maximum number of results to return in a single call. If you don't specify a value, the service uses the default maximum.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLimitsProfilesResponse {
  /**
   * A list of limits profiles.
   *
   * @public
   */
  profiles: LimitsProfile[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNamespacesRequest {
  /**
   * The ID for the Amazon Web Services account that contains the Quick Sight namespaces that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A unique pagination token that can be used in a subsequent request. You will receive a pagination token in the response body of a
   * previous `ListNameSpaces` API call if there is more data that can be returned. To receive the data, make another `ListNamespaces` API
   * call with the returned token to retrieve the next page of data. Each token is valid for 24 hours. If you try to make a `ListNamespaces`
   * API call with an expired token, you will receive a `HTTP 400 InvalidNextTokenException` error.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListNamespacesResponse {
  /**
   * The information about the namespaces in this Amazon Web Services account. The response includes the namespace ARN, name, Amazon Web
   * Services Region, notification email address, creation status, and identity store.
   *
   * @public
   */
  Namespaces?: NamespaceInfoV2[] | undefined;

  /**
   * A unique pagination token that can be used in a subsequent request. Receiving `NextToken` in your response inticates that there is more
   * data that can be returned. To receive the data, make another `ListNamespaces` API call with the returned token to retrieve the next
   * page of data. Each token is valid for 24 hours. If you try to make a `ListNamespaces` API call with an expired token, you will receive
   * a `HTTP 400 InvalidNextTokenException` error.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListOAuthClientApplicationsRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * A summary of an OAuthClientApplication.
 *
 * @public
 */
export interface OAuthClientApplicationSummary {
  /**
   * The ID of the OAuthClientApplication. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  OAuthClientApplicationId?: string | undefined;

  /**
   * The display name of the OAuthClientApplication.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The OAuth client authentication type used by the OAuthClientApplication. Valid values are `TOKEN`.
   *
   * @public
   */
  OAuthClientAuthenticationType?: OAuthClientAuthenticationType | undefined;

  /**
   * The type of data source that the OAuthClientApplication is used with. Valid values are `SNOWFLAKE`.
   *
   * @public
   */
  DataSourceType?: DataSourceType | undefined;

  /**
   * VPC connection properties.
   *
   * @public
   */
  IdentityProviderVpcConnectionProperties?: VpcConnectionProperties | undefined;

  /**
   * The time that the OAuthClientApplication was created.
   *
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * The time that the OAuthClientApplication was last updated.
   *
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the OAuthClientApplication.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface ListOAuthClientApplicationsResponse {
  /**
   * A list of OAuthClientApplication summaries.
   *
   * @public
   */
  OAuthClientApplications?: OAuthClientApplicationSummary[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListPrincipalsForPolicyRequest {
  /**
   * The ID of the Amazon Web Services account that contains the policy.
   *
   * @public
   */
  AccountId: string | undefined;

  /**
   * The ARN of the policy.
   *
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * An optional filter that limits the results to principals of the specified type. If you don't specify a value, the operation returns
   * principals of all types. You can specify one of the following values:
   *
   * - `USER` – An Amazon Quick Sight user.
   * - `GROUP` – An Amazon Quick Sight group.
   * - `ACCOUNT` – The Amazon Quick Sight account.
   *
   * @public
   */
  PrincipalType?: PrincipalType | undefined;

  /**
   * The maximum number of results to return in a single call. Valid range is 1–100. If you don't specify a value, the operation returns up
   * to 100 results.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token returned by a previous call. Use it to get the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A principal that a governance policy is assigned to.
 *
 * @public
 */
export interface PolicyPrincipal {
  /**
   * The ARN of the user, group, or account.
   *
   * @public
   */
  PrincipalArn: string | undefined;

  /**
   * The type of the principal.
   *
   * @public
   */
  PrincipalType?: PrincipalType | undefined;

  /**
   * The date and time that the assignment was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The current revision of the assignment.
   *
   * @public
   */
  Revision?: number | undefined;
}

/**
 * @public
 */
export interface ListPrincipalsForPolicyResponse {
  /**
   * A list of principals that the policy is assigned to.
   *
   * @public
   */
  Principals: PolicyPrincipal[] | undefined;

  /**
   * The token for the next page of results. This value is absent if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRefreshSchedulesRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the dataset.
   *
   * @public
   */
  DataSetId: string | undefined;
}

/**
 * @public
 */
export interface ListRefreshSchedulesResponse {
  /**
   * The list of refresh schedules for the dataset.
   *
   * @public
   */
  RefreshSchedules?: RefreshSchedule[] | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListRoleMembershipsRequest {
  /**
   * The name of the role.
   *
   * @public
   */
  Role: Role | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The ID for the Amazon Web Services account that you want to create a group in. The Amazon Web Services account ID that you provide must
   * be the same Amazon Web Services account that contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace that includes the role.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface ListRoleMembershipsResponse {
  /**
   * The list of groups associated with a role
   *
   * @public
   */
  MembersList?: string[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListSelfUpgradesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the self-upgrade requests.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The Quick namespace for the self-upgrade requests.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Details of a self-upgrade request.
 *
 * @public
 */
export interface SelfUpgradeRequestDetail {
  /**
   * The ID of the self-upgrade request.
   *
   * @public
   */
  UpgradeRequestId?: string | undefined;

  /**
   * The username of the user who initiated the self-upgrade request.
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * The original role of the user before the upgrade.
   *
   * @public
   */
  OriginalRole?: UserRole | undefined;

  /**
   * The role that the user is requesting to upgrade to.
   *
   * @public
   */
  RequestedRole?: UserRole | undefined;

  /**
   * An optional note explaining the reason for the self-upgrade request.
   *
   * @public
   */
  RequestNote?: string | undefined;

  /**
   * The time when the self-upgrade request was created.
   *
   * @public
   */
  CreationTime?: number | undefined;

  /**
   * The status of the self-upgrade request.
   *
   * @public
   */
  RequestStatus?: SelfUpgradeRequestStatus | undefined;

  /**
   * The time of the last update attempt for the self-upgrade request.
   *
   * @public
   */
  lastUpdateAttemptTime?: number | undefined;

  /**
   * The reason for the last update failure, if applicable.
   *
   * @public
   */
  lastUpdateFailureReason?: string | undefined;
}

/**
 * @public
 */
export interface ListSelfUpgradesResponse {
  /**
   * A list of self-upgrade request details.
   *
   * @public
   */
  SelfUpgradeRequestDetails?: SelfUpgradeRequestDetail[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListSpaceResourcesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the space.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the space that you want to list resources for.
   *
   * @public
   */
  SpaceId: string | undefined;
}

/**
 * A summary of a resource in a space.
 *
 * @public
 */
export interface SpaceResourceSummary {
  /**
   * The type of the resource.
   *
   * @public
   */
  ResourceType: SpaceQuickSightResourceType | undefined;

  /**
   * The details of the resource.
   *
   * @public
   */
  ResourceDetails: SpaceQuickSightResourceDetails | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  ResourceName?: string | undefined;

  /**
   * The date and time that the resource was last updated.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListSpaceResourcesResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of the space.
   *
   * @public
   */
  spaceArn?: string | undefined;

  /**
   * A list of resource summaries in the space.
   *
   * @public
   */
  SpaceResources: SpaceResourceSummary[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListSpacesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the spaces.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * A summary of an Amazon QuickSight space.
 *
 * @public
 */
export interface SpaceSummary {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of the space.
   *
   * @public
   */
  spaceArn?: string | undefined;

  /**
   * The display name of the space.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The description of the space.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The date and time that the space was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The total consumed source size in bytes.
   *
   * @public
   */
  consumedSourceSize?: number | undefined;

  /**
   * The number of consumed source documents.
   *
   * @public
   */
  consumedSourceDocCount?: number | undefined;

  /**
   * The date and time that the space was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The user who created the space.
   *
   * @public
   */
  createdBy?: string | undefined;

  /**
   * The ARN of the user who created the space.
   *
   * @public
   */
  createdByArn?: string | undefined;

  /**
   * The number of resources in the space.
   *
   * @public
   */
  resourcesCount?: number | undefined;
}

/**
 * @public
 */
export interface ListSpacesResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of the space.
   *
   * @public
   */
  spaceArn?: string | undefined;

  /**
   * A list of space summaries.
   *
   * @public
   */
  SpaceSummaries: SpaceSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource that you want a list of tags for.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListTemplateAliasesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the template aliases that you're listing.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the template.
   *
   * @public
   */
  TemplateId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListTemplateAliasesResponse {
  /**
   * A structure containing the list of the template's aliases.
   *
   * @public
   */
  TemplateAliasList?: TemplateAlias[] | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTemplatesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the templates that you're listing.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The template summary.
 *
 * @public
 */
export interface TemplateSummary {
  /**
   * A summary of a template.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the template. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TemplateId?: string | undefined;

  /**
   * A display name for the template.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * A structure containing a list of version numbers for the template summary.
   *
   * @public
   */
  LatestVersionNumber?: number | undefined;

  /**
   * The last time that this template was created.
   *
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * The last time that this template was updated.
   *
   * @public
   */
  LastUpdatedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListTemplatesResponse {
  /**
   * A structure containing information about the templates in the list.
   *
   * @public
   */
  TemplateSummaryList?: TemplateSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListTemplateVersionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the templates that you're listing.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the template.
   *
   * @public
   */
  TemplateId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The template version.
 *
 * @public
 */
export interface TemplateVersionSummary {
  /**
   * The Amazon Resource Name (ARN) of the template version.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The version number of the template version.
   *
   * @public
   */
  VersionNumber?: number | undefined;

  /**
   * The time that this template version was created.
   *
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * The status of the template version.
   *
   * @public
   */
  Status?: ResourceStatus | undefined;

  /**
   * The description of the template version.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface ListTemplateVersionsResponse {
  /**
   * A structure containing a list of all the versions of the specified template.
   *
   * @public
   */
  TemplateVersionSummaryList?: TemplateVersionSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListThemeAliasesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the theme aliases that you're listing.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the theme.
   *
   * @public
   */
  ThemeId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListThemeAliasesResponse {
  /**
   * A structure containing the list of the theme's aliases.
   *
   * @public
   */
  ThemeAliasList?: ThemeAlias[] | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListThemesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the themes that you're listing.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The type of themes that you want to list. Valid options include the following:
   *
   * - `ALL (default)`- Display all existing themes.
   * - `CUSTOM` - Display only the themes created by people using Amazon Quick Sight.
   * - `QUICKSIGHT` - Display only the starting themes defined by Quick Sight.
   *
   * @public
   */
  Type?: ThemeType | undefined;
}

/**
 * The theme summary.
 *
 * @public
 */
export interface ThemeSummary {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * the display name for the theme.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The ID of the theme. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  ThemeId?: string | undefined;

  /**
   * The latest version number for the theme.
   *
   * @public
   */
  LatestVersionNumber?: number | undefined;

  /**
   * The date and time that this theme was created.
   *
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * The last date and time that this theme was updated.
   *
   * @public
   */
  LastUpdatedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListThemesResponse {
  /**
   * Information about the themes in the list.
   *
   * @public
   */
  ThemeSummaryList?: ThemeSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListThemeVersionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the themes that you're listing.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the theme.
   *
   * @public
   */
  ThemeId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The theme version.
 *
 * @public
 */
export interface ThemeVersionSummary {
  /**
   * The version number of the theme version.
   *
   * @public
   */
  VersionNumber?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the theme version.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The description of the theme version.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The date and time that this theme version was created.
   *
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * The status of the theme version.
   *
   * @public
   */
  Status?: ResourceStatus | undefined;
}

/**
 * @public
 */
export interface ListThemeVersionsResponse {
  /**
   * A structure containing a list of all the versions of the specified theme.
   *
   * @public
   */
  ThemeVersionSummaryList?: ThemeVersionSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListTopicRefreshSchedulesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the topic whose refresh schedule you want described.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the topic that you want to describe. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId: string | undefined;
}

/**
 * A summary of the refresh schedule details for a dataset.
 *
 * @public
 */
export interface TopicRefreshScheduleSummary {
  /**
   * The ID of the dataset.
   *
   * @public
   */
  DatasetId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  DatasetArn?: string | undefined;

  /**
   * The name of the dataset.
   *
   * @public
   */
  DatasetName?: string | undefined;

  /**
   * The definition of a refresh schedule.
   *
   * @public
   */
  RefreshSchedule?: TopicRefreshSchedule | undefined;
}

/**
 * @public
 */
export interface ListTopicRefreshSchedulesResponse {
  /**
   * The ID for the topic that you want to describe. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  TopicArn?: string | undefined;

  /**
   * The list of topic refresh schedules.
   *
   * @public
   */
  RefreshSchedules?: TopicRefreshScheduleSummary[] | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface ListTopicReviewedAnswersRequest {
  /**
   * The ID of the Amazon Web Services account that containd the reviewed answers that you want listed.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the topic that contains the reviewed answer that you want to list. This ID is unique per Amazon Web Services Region for each
   * Amazon Web Services account.
   *
   * @public
   */
  TopicId: string | undefined;
}

/**
 * @public
 */
export interface ListTopicsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the topics that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * A topic summary.
 *
 * @public
 */
export interface TopicSummary {
  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID for the topic. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The name of the topic.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The user experience version of the topic.
   *
   * @public
   */
  UserExperienceVersion?: TopicUserExperienceVersion | undefined;
}

/**
 * @public
 */
export interface ListTopicsResponse {
  /**
   * A list of topic summaries.
   *
   * @public
   */
  TopicsSummaries?: TopicSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListTopicsV2Request {
  /**
   * The ID of the Amazon Web Services account that contains the topics that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * A summary of the topic.
 *
 * @public
 */
export interface TopicV2Summary {
  /**
   * The Amazon Resource Name (ARN) of the topic.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the topic. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  TopicId?: string | undefined;

  /**
   * The name of the topic.
   *
   * @public
   */
  Name?: string | undefined;
}

/**
 * @public
 */
export interface ListTopicsV2Response {
  /**
   * A list of topic summaries.
   *
   * @public
   */
  TopicSummaryList?: TopicV2Summary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListUserGroupsRequest {
  /**
   * The Amazon Quick Sight user name that you want to list group memberships for.
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The Amazon Web Services account ID that the user is in. Currently, you use the ID for the Amazon Web Services account that contains
   * your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace. Currently, you should set this to `default`.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return from this request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListUserGroupsResponse {
  /**
   * The list of groups the user is a member of.
   *
   * @public
   */
  GroupList?: Group[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface ListUsersRequest {
  /**
   * The ID for the Amazon Web Services account that the user is in. Currently, you use the ID for the Amazon Web Services account that
   * contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return from this request.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The namespace. Currently, you should set this to `default`.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface ListUsersResponse {
  /**
   * The list of users.
   *
   * @public
   */
  UserList?: User[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * A filter that matches users by username or email prefix.
 *
 * @public
 */
export interface UserNameOrEmailFilter {
  /**
   * The prefix to match against username or email (starts-with match).
   *
   * @public
   */
  prefix: string | undefined;
}

/**
 * A filter for user index capacity queries. Only one filter type can be specified per request.
 *
 * @public
 */
export type UserIndexCapacityFilter =
  | UserIndexCapacityFilter.TotalCapacityBytesMember
  | UserIndexCapacityFilter.UserNameOrEmailMember
  | UserIndexCapacityFilter.$UnknownMember;

/**
 * @public
 */
export namespace UserIndexCapacityFilter {
  /**
   * Filter users by username or email prefix.
   *
   * @public
   */
  export interface UserNameOrEmailMember {
    userNameOrEmail: UserNameOrEmailFilter;
    totalCapacityBytes?: never;
    $unknown?: never;
  }

  /**
   * Filter users by total capacity range in bytes.
   *
   * @public
   */
  export interface TotalCapacityBytesMember {
    userNameOrEmail?: never;
    totalCapacityBytes: CapacityBytesRangeFilter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    userNameOrEmail?: never;
    totalCapacityBytes?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    userNameOrEmail: (value: UserNameOrEmailFilter) => T;
    totalCapacityBytes: (value: CapacityBytesRangeFilter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ListUsersIndexCapacityRequest {
  /**
   * The ID of the Amazon Web Services account that contains the index capacity data.
   *
   * @public
   */
  awsAccountId: string | undefined;

  /**
   * The namespace to scope the user search to. Required when the userNameOrEmail filter is present.
   *
   * @public
   */
  namespace?: string | undefined;

  /**
   * Filters to apply. Only one filter is supported per request. The userNameOrEmail and totalCapacityBytes filters are mutually exclusive.
   *
   * @public
   */
  filters?: UserIndexCapacityFilter[] | undefined;

  /**
   * The field to sort results by.
   *
   * @public
   */
  sortBy?: UserIndexCapacitySortBy | undefined;

  /**
   * The sort order for results. Defaults to DESC if not specified.
   *
   * @public
   */
  sortOrder?: UserIndexCapacitySortOrder | undefined;

  /**
   * The maximum number of results to return per page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results, received from a previous call.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a user's index capacity consumption.
 *
 * @public
 */
export interface UserIndexCapacity {
  /**
   * The ARN of the user.
   *
   * @public
   */
  userArn?: string | undefined;

  /**
   * The username of the user.
   *
   * @public
   */
  userName?: string | undefined;

  /**
   * The email address of the user.
   *
   * @public
   */
  email?: string | undefined;

  /**
   * The role of the user.
   *
   * @public
   */
  role?: string | undefined;

  /**
   * The total index capacity consumed by the user in bytes.
   *
   * @public
   */
  totalCapacityBytes?: number | undefined;

  /**
   * The total index capacity consumed by the user's knowledge bases in bytes.
   *
   * @public
   */
  totalKBCapacityBytes?: number | undefined;

  /**
   * The total index capacity consumed by the user's spaces in bytes.
   *
   * @public
   */
  totalSpaceCapacityBytes?: number | undefined;

  /**
   * The number of knowledge bases owned by the user.
   *
   * @public
   */
  kbCount?: number | undefined;

  /**
   * The number of spaces owned by the user.
   *
   * @public
   */
  spaceCount?: number | undefined;
}

/**
 * @public
 */
export interface ListUsersIndexCapacityResponse {
  /**
   * The list of users with their index capacity metrics.
   *
   * @public
   */
  users?: UserIndexCapacity[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  requestId?: string | undefined;
}

/**
 * @public
 */
export interface ListVPCConnectionsRequest {
  /**
   * The Amazon Web Services account ID of the account that contains the VPC connections that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * The summary metadata that describes a VPC connection.
 *
 * @public
 */
export interface VPCConnectionSummary {
  /**
   * The ID of the VPC connection that you're creating. This ID is a unique identifier for each Amazon Web Services Region in an Amazon Web
   * Services account.
   *
   * @public
   */
  VPCConnectionId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the VPC connection.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The display name for the VPC connection.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon EC2 VPC ID associated with the VPC connection.
   *
   * @public
   */
  VPCId?: string | undefined;

  /**
   * The Amazon EC2 security group IDs associated with the VPC connection.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * A list of IP addresses of DNS resolver endpoints for the VPC connection.
   *
   * @public
   */
  DnsResolvers?: string[] | undefined;

  /**
   * The status of the VPC connection.
   *
   * @public
   */
  Status?: VPCConnectionResourceStatus | undefined;

  /**
   * The availability status of the VPC connection.
   *
   * @public
   */
  AvailabilityStatus?: VPCConnectionAvailabilityStatus | undefined;

  /**
   * A list of network interfaces.
   *
   * @public
   */
  NetworkInterfaces?: NetworkInterface[] | undefined;

  /**
   * The ARN of the IAM role associated with the VPC connection.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The time that the VPC connection was created.
   *
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * The time that the VPC connection was last updated.
   *
   * @public
   */
  LastUpdatedTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListVPCConnectionsResponse {
  /**
   * A `VPCConnectionSummaries` object that returns a summary of VPC connection objects.
   *
   * @public
   */
  VPCConnectionSummaries?: VPCConnectionSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface PredictQAResultsRequest {
  /**
   * The ID of the Amazon Web Services account that the user wants to execute Predict QA results in.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The query text to be used to predict QA results.
   *
   * @public
   */
  QueryText: string | undefined;

  /**
   * Indicates whether Q indicies are included or excluded.
   *
   * @public
   */
  IncludeQuickSightQIndex?: IncludeQuickSightQIndex | undefined;

  /**
   * Indicates whether generated answers are included or excluded.
   *
   * @public
   */
  IncludeGeneratedAnswer?: IncludeGeneratedAnswer | undefined;

  /**
   * The number of maximum topics to be considered to predict QA results.
   *
   * @public
   */
  MaxTopicsToConsider?: number | undefined;
}

/**
 * The QA result that is made from the `DashboardVisual` or `GeneratedAnswer`.
 *
 * @public
 */
export interface QAResult {
  /**
   * The type of QA result.
   *
   * @public
   */
  ResultType?: QAResultType | undefined;

  /**
   * The representation of a dashboard visual result.
   *
   * @public
   */
  DashboardVisual?: DashboardVisualResult | undefined;

  /**
   * The representation of a generated answer result.
   *
   * @public
   */
  GeneratedAnswer?: GeneratedAnswerResult | undefined;
}

/**
 * @public
 */
export interface PredictQAResultsResponse {
  /**
   * The primary visual response.
   *
   * @public
   */
  PrimaryResult?: QAResult | undefined;

  /**
   * Additional visual responses.
   *
   * @public
   */
  AdditionalResults?: QAResult[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface PutDataSetRefreshPropertiesRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the dataset.
   *
   * @public
   */
  DataSetId: string | undefined;

  /**
   * The dataset refresh properties.
   *
   * @public
   */
  DataSetRefreshProperties: DataSetRefreshProperties | undefined;
}

/**
 * @public
 */
export interface PutDataSetRefreshPropertiesResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface PutPolicyAssignmentRequest {
  /**
   * The ID of the Amazon Web Services account that contains the policy and the principal.
   *
   * @public
   */
  AccountId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the policy to assign.
   *
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * The ARN of the user, group, or account to assign the policy to.
   *
   * @public
   */
  PrincipalArn: string | undefined;

  /**
   * The ARN of the policy that you expect the principal to have before this request. If the principal has a different policy of the same
   * type, or no policy of that type, the request fails with a `ConflictException` and makes no change. If you don't specify a value, the
   * operation doesn't check the existing assignment.
   *
   * @public
   */
  ExistingPolicyArn?: string | undefined;

  /**
   * The revision of the assignment from your most recent read. If the assignment has changed since that revision, the request fails with a
   * `ConflictException`. If you don't specify a value, the operation doesn't check the revision.
   *
   * @public
   */
  Revision?: number | undefined;
}

/**
 * @public
 */
export interface PutPolicyAssignmentResponse {
  /**
   * The ARN of the policy that is now assigned to the principal.
   *
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * The ARN of the policy that this request replaced. This value is absent if the principal had no policy of this type before the request.
   *
   * @public
   */
  ReplacedPolicyArn?: string | undefined;

  /**
   * The revision of the assignment after this request. Use this value in later requests to detect concurrent changes.
   *
   * @public
   */
  Revision: number | undefined;
}

/**
 * @public
 */
export interface RegisterUserRequest {
  /**
   * The identity type that your Quick Sight account uses to manage the identity of users.
   *
   * @public
   */
  IdentityType: IdentityType | undefined;

  /**
   * The email address of the user that you want to register.
   *
   * @public
   */
  Email: string | undefined;

  /**
   * The Amazon Quick Sight role for the user. The user role can be one of the following:
   *
   * - `READER`: A user who has read-only access to dashboards.
   * - `AUTHOR`: A user who can create data sources, datasets, analyses, and dashboards.
   * - `ADMIN`: A user who is an author, who can also manage Amazon Quick Sight settings.
   * - `READER_PRO`: Reader Pro adds Generative BI capabilities to the Reader role. Reader Pros have access to Amazon Q in Quick Sight, can
   *   build stories with Amazon Q, and can generate executive summaries from dashboards.
   * - `AUTHOR_PRO`: Author Pro adds Generative BI capabilities to the Author role. Author Pros can author dashboards with natural language
   *   with Amazon Q, build stories with Amazon Q, create Topics for Q&A, and generate executive summaries from dashboards.
   * - `ADMIN_PRO`: Admin Pros are Author Pros who can also manage Amazon Quick Sight administrative settings. Admin Pro users are billed at
   *   Author Pro pricing.
   * - `RESTRICTED_READER`: This role isn't currently available for use.
   * - `RESTRICTED_AUTHOR`: This role isn't currently available for use.
   *
   * @public
   */
  UserRole: UserRole | undefined;

  /**
   * The ARN of the IAM user or role that you are registering with Amazon Quick Sight.
   *
   * @public
   */
  IamArn?: string | undefined;

  /**
   * You need to use this parameter only when you register one or more users using an assumed IAM role. You don't need to provide the
   * session name for other scenarios, for example when you are registering an IAM user or an Amazon Quick Sight user. You can register
   * multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see
   * [`assume-role`](https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html) in the *CLI Reference.*
   *
   * @public
   */
  SessionName?: string | undefined;

  /**
   * The ID for the Amazon Web Services account that the user is in. Currently, you use the ID for the Amazon Web Services account that
   * contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace. Currently, you should set this to `default`.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The Amazon Quick Sight user name that you want to create for the user you are registering.
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * (Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions
   * allows you to control a user's access by restricting access the following operations:
   *
   * - Create and update data sources
   * - Create and update datasets
   * - Create and update email reports
   * - Subscribe to email reports
   *
   * To add custom permissions to an existing user, use `UpdateUser` instead.
   *
   * A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom
   * permission sets by using the Quick Sight console. Then, you use the `RegisterUser` API operation to assign the named set of permissions
   * to a Quick Sight user.
   *
   * Quick Sight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by
   * assigning Quick Sight users to one of the default security cohorts in Quick Sight (admin, author, reader, admin pro, author pro, reader
   * pro).
   *
   * This feature is available only to Quick Sight Enterprise edition subscriptions.
   *
   * @public
   */
  CustomPermissionsName?: string | undefined;

  /**
   * The type of supported external login provider that provides identity to let a user federate into Amazon Quick Sight with an associated
   * Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.
   *
   * - `COGNITO`: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the `COGNITO` provider type, don’t use
   *   the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.
   * - `CUSTOM_OIDC`: Custom OpenID Connect (OIDC) provider. When choosing `CUSTOM_OIDC` type, use the `CustomFederationProviderUrl`
   *   parameter to provide the custom OIDC provider URL.
   *
   * @public
   */
  ExternalLoginFederationProviderType?: string | undefined;

  /**
   * The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Quick Sight with an associated
   * Identity and Access Management(IAM) role. This parameter should only be used when `ExternalLoginFederationProviderType` parameter is
   * set to `CUSTOM_OIDC`.
   *
   * @public
   */
  CustomFederationProviderUrl?: string | undefined;

  /**
   * The identity ID for a user in the external login provider.
   *
   * @public
   */
  ExternalLoginId?: string | undefined;

  /**
   * The tags to associate with the user.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface RegisterUserResponse {
  /**
   * The user's user name.
   *
   * @public
   */
  User?: User | undefined;

  /**
   * The URL the user visits to complete registration and provide a password. This is returned only for users with an identity type of
   * `QUICKSIGHT`.
   *
   * @public
   */
  UserInvitationUrl?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface RestoreAnalysisRequest {
  /**
   * The ID of the Amazon Web Services account that contains the analysis.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the analysis that you're restoring.
   *
   * @public
   */
  AnalysisId: string | undefined;

  /**
   * A boolean value that determines if the analysis will be restored to folders that it previously resided in. A `True` value restores
   * analysis back to all folders that it previously resided in. A `False` value restores the analysis but does not restore the analysis
   * back to all previously resided folders. Restoring a restricted analysis requires this parameter to be set to `True`.
   *
   * @public
   */
  RestoreToFolders?: boolean | undefined;
}

/**
 * @public
 */
export interface RestoreAnalysisResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the analysis that you're restoring.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the analysis that you're restoring.
   *
   * @public
   */
  AnalysisId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * A list of folder arns thatthe analysis failed to be restored to.
   *
   * @public
   */
  RestorationFailedFolderArns?: string[] | undefined;
}

/**
 * @public
 */
export interface SearchActionConnectorsRequest {
  /**
   * The Amazon Web Services account ID in which to search for action connectors.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The maximum number of action connectors to return in a single response. Valid range is 1 to 100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A pagination token to retrieve the next set of results. Use the token returned from a previous call to continue searching.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The search filters to apply. You can filter by connector name, type, or user permissions. Maximum of one filter is supported.
   *
   * @public
   */
  Filters: ActionConnectorSearchFilter[] | undefined;
}

/**
 * @public
 */
export interface SearchActionConnectorsResponse {
  /**
   * A pagination token to retrieve the next set of results. If null, there are no more results to retrieve.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status code of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * A list of action connector summaries that match the search criteria.
   *
   * @public
   */
  ActionConnectorSummaries?: ActionConnectorSummary[] | undefined;
}

/**
 * @public
 */
export interface SearchAgentsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the agents.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters to apply when searching agents.
   *
   * @public
   */
  Filters: AgentSearchFilter[] | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchAgentsResponse {
  /**
   * A list of agent summaries.
   *
   * @public
   */
  AgentSummaries?: AgentSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface SearchAnalysesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the analyses that you're searching for.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The structure for the search filters that you want to apply to your search.
   *
   * @public
   */
  Filters: AnalysisSearchFilter[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchAnalysesResponse {
  /**
   * Metadata describing the analyses that you searched for.
   *
   * @public
   */
  AnalysisSummaryList?: AnalysisSummary[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * A filter to apply when searching for apps.
 *
 * @public
 */
export interface SearchAppsFilter {
  /**
   * The name of the filter attribute.
   *
   * @public
   */
  Name: SearchAppsFilterName | undefined;

  /**
   * The comparison operator for the filter.
   *
   * @public
   */
  Operator: FilterOperator | undefined;

  /**
   * The value to filter on.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface SearchAppsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the apps to search.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters to apply to the search.
   *
   * @public
   */
  Filters: SearchAppsFilter[] | undefined;

  /**
   * The maximum number of results to return in a single request. Valid range is 1 to 100. If you don't specify a value, the default is 20.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchAppsResponse {
  /**
   * A list of app summaries that match the search criteria.
   *
   * @public
   */
  AppSummaryList: AppSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface SearchDashboardsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the user whose dashboards you're searching for.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters to apply to the search. Currently, you can search only by user name, for example,
   * `"Filters": [ \{ "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" \} ]`
   *
   * @public
   */
  Filters: DashboardSearchFilter[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchDashboardsResponse {
  /**
   * The list of dashboards owned by the user specified in `Filters` in your request.
   *
   * @public
   */
  DashboardSummaryList?: DashboardSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface SearchDataSetsRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters to apply to the search.
   *
   * @public
   */
  Filters: DataSetSearchFilter[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchDataSetsResponse {
  /**
   * A `DataSetSummaries` object that returns a summary of a dataset.
   *
   * @public
   */
  DataSetSummaries?: DataSetSummary[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface SearchDataSourcesRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters to apply to the search.
   *
   * @public
   */
  Filters: DataSourceSearchFilter[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchDataSourcesResponse {
  /**
   * A `DataSourceSummaries` object that returns a summary of a data source.
   *
   * @public
   */
  DataSourceSummaries?: DataSourceSummary[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * A structure that contains the filter information when searching flows.
 *
 * @public
 */
export interface SearchFlowsFilter {
  /**
   * The name of the value that you want to use as a filter, for example `"Name": "DIRECT_QUICKSIGHT_SOLE_OWNER"`.
   *
   * Valid values are defined as follows:
   *
   * - `assetName`: Any flows whose names have a substring match to this value will be returned.
   * - `assetDescription`: Any flows whose descriptions have a substring match to this value will be returned.
   * - `DIRECT_QUICKSIGHT_SOLE_OWNER`: Provide an ARN of a user or group, and any analyses with that ARN listed as the only owner of the
   *   analysis are returned. Implicit permissions from folders or groups are not considered.
   * - `DIRECT_QUICKSIGHT_OWNER`: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the
   *   analyses are returned. Implicit permissions from folders or groups are not considered.
   * - `DIRECT_QUICKSIGHT_VIEWER_OR_OWNER`: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners or
   *   viewers of the analyses are returned. Implicit permissions from folders or groups are not considered.
   *
   * @public
   */
  Name: FieldName | undefined;

  /**
   * The comparison operator that you want to use as a filter, for example `"Operator": "StringEquals"`. Valid values are `"StringEquals"`
   * and `"StringLike"`.
   *
   * @public
   */
  Operator: SearchFilterOperator | undefined;

  /**
   * The value of the named item, in this case `DIRECT_QUICKSIGHT_SOLE_OWNER`, that you want to use as a filter, for example `"Value"`. An
   * example is `"arn:aws:quicksight:us-east-1:1:user/default/UserName1"`.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface SearchFlowsInput {
  /**
   * The ID of the Amazon Web Services account where you are searching for flows from.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters applied to the search when searching for flows in the Amazon Web Services account.
   *
   * @public
   */
  Filters: SearchFlowsFilter[] | undefined;

  /**
   * The token to request the next set of results, or null if you want to retrieve the first set.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchFlowsOutput {
  /**
   * The list of flows found against the search.
   *
   * @public
   */
  FlowSummaryList: FlowSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface SearchFoldersRequest {
  /**
   * The ID for the Amazon Web Services account that contains the folder.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example,
   * `"Filters": [ \{ "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" \} ]`.
   *
   * @public
   */
  Filters: FolderSearchFilter[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchFoldersResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the
   * folders.
   *
   * @public
   */
  FolderSummaryList?: FolderSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface SearchGroupsRequest {
  /**
   * The ID for the Amazon Web Services account that the group is in. Currently, you use the ID for the Amazon Web Services account that
   * contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return from this request.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The namespace that you want to search.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The structure for the search filters that you want to apply to your search.
   *
   * @public
   */
  Filters: GroupSearchFilter[] | undefined;
}

/**
 * @public
 */
export interface SearchGroupsResponse {
  /**
   * A list of groups in a specified namespace that match the filters you set in your `SearchGroups` request.
   *
   * @public
   */
  GroupList?: Group[] | undefined;

  /**
   * A pagination token that can be used in a subsequent request.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface SearchKnowledgeBasesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the knowledge base.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The filters to apply when searching knowledge bases.
   *
   * @public
   */
  Filters?: KnowledgeBaseSearchFilter[] | undefined;

  /**
   * The sort configuration for the search results.
   *
   * @public
   */
  SortBy?: KnowledgeBaseSortBy | undefined;
}

/**
 * @public
 */
export interface SearchKnowledgeBasesResponse {
  /**
   * A list of knowledge base summaries.
   *
   * @public
   */
  KnowledgeBaseSummaries: KnowledgeBaseSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * A filter to use when searching for spaces.
 *
 * @public
 */
export interface SpaceQuicksightSearchFilter {
  /**
   * The name of the filter field to use.
   *
   * @public
   */
  name: SpaceQuickSightSearchFilterName | undefined;

  /**
   * The comparison operator to use for the filter.
   *
   * @public
   */
  operator: SpaceSearchOperator | undefined;

  /**
   * The value to use for the filter.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * @public
 */
export interface SearchSpacesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the spaces.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The filters to apply to the search.
   *
   * @public
   */
  Filters: SpaceQuicksightSearchFilter[] | undefined;
}

/**
 * @public
 */
export interface SearchSpacesResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of the space.
   *
   * @public
   */
  spaceArn?: string | undefined;

  /**
   * A list of space summaries that match the search criteria.
   *
   * @public
   */
  SpaceSummaries: SpaceSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * The filter that is used to search for a topic.
 *
 * @public
 */
export interface TopicSearchFilter {
  /**
   * The operator like equals or like.
   *
   * @public
   */
  Operator: TopicFilterOperator | undefined;

  /**
   * The name of the topic search filter.
   *
   * @public
   */
  Name: TopicFilterAttribute | undefined;

  /**
   * The value of the topic search filter.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface SearchTopicsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the topic that you want to find.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters that you want to use to search for the topic.
   *
   * @public
   */
  Filters: TopicSearchFilter[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchTopicsResponse {
  /**
   * A list of topic summaries that is returned by the search topic request.
   *
   * @public
   */
  TopicSummaryList?: TopicSummary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface SearchTopicsV2Request {
  /**
   * The ID of the Amazon Web Services account that contains the topic that you want to search.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The filters that you want to use to search for the topic.
   *
   * @public
   */
  Filters: TopicSearchFilter[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to be returned per request.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface SearchTopicsV2Response {
  /**
   * A list of topic summaries that is returned by the search topic request.
   *
   * @public
   */
  TopicSummaryList?: TopicV2Summary[] | undefined;

  /**
   * The token for the next set of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface StartAssetBundleExportJobRequest {
  /**
   * The ID of the Amazon Web Services account to export assets from.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the job. This ID is unique while the job is running. After the job is completed, you can reuse this ID for another job.
   *
   * @public
   */
  AssetBundleExportJobId: string | undefined;

  /**
   * An array of resource ARNs to export. The following resources are supported.
   *
   * - `Analysis`
   * - `Dashboard`
   * - `DataSet`
   * - `DataSource`
   * - `RefreshSchedule`
   * - `Theme`
   * - `VPCConnection`
   *
   * The API caller must have the necessary permissions in their IAM role to access each resource before the resources can be exported.
   *
   * @public
   */
  ResourceArns: string[] | undefined;

  /**
   * A Boolean that determines whether all dependencies of each resource ARN are recursively exported with the job. For example, say you
   * provided a Dashboard ARN to the `ResourceArns` parameter. If you set `IncludeAllDependencies` to `TRUE`, any theme, dataset, and data
   * source resource that is a dependency of the dashboard is also exported.
   *
   * @public
   */
  IncludeAllDependencies?: boolean | undefined;

  /**
   * The export data format.
   *
   * @public
   */
  ExportFormat: AssetBundleExportFormat | undefined;

  /**
   * An optional collection of structures that generate CloudFormation parameters to override the existing resource property values when the
   * resource is exported to a new CloudFormation template.
   *
   * Use this field if the `ExportFormat` field of a `StartAssetBundleExportJobRequest` API call is set to `CLOUDFORMATION_JSON`.
   *
   * @public
   */
  CloudFormationOverridePropertyConfiguration?: AssetBundleCloudFormationOverridePropertyConfiguration | undefined;

  /**
   * A Boolean that determines whether all permissions for each resource ARN are exported with the job. If you set `IncludePermissions` to
   * `TRUE`, any permissions associated with each resource are exported.
   *
   * @public
   */
  IncludePermissions?: boolean | undefined;

  /**
   * A Boolean that determines whether all tags for each resource ARN are exported with the job. If you set `IncludeTags` to `TRUE`, any
   * tags associated with each resource are exported.
   *
   * @public
   */
  IncludeTags?: boolean | undefined;

  /**
   * An optional parameter that determines which validation strategy to use for the export job. If `StrictModeForAllResources` is set to
   * `TRUE`, strict validation for every error is enforced. If it is set to `FALSE`, validation is skipped for specific UI errors that are
   * shown as warnings. The default value for `StrictModeForAllResources` is `FALSE`.
   *
   * @public
   */
  ValidationStrategy?: AssetBundleExportJobValidationStrategy | undefined;

  /**
   * A Boolean that determines if the exported asset carries over information about the folders that the asset is a member of.
   *
   * @public
   */
  IncludeFolderMemberships?: boolean | undefined;

  /**
   * A setting that indicates whether you want to include folder assets. You can also use this setting to recusrsively include all
   * subfolders of an exported folder.
   *
   * @public
   */
  IncludeFolderMembers?: IncludeFolderMembers | undefined;
}

/**
 * @public
 */
export interface StartAssetBundleExportJobResponse {
  /**
   * The Amazon Resource Name (ARN) for the export job.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the job. This ID is unique while the job is running. After the job is completed, you can reuse this ID for another job.
   *
   * @public
   */
  AssetBundleExportJobId?: string | undefined;

  /**
   * The Amazon Web Services response ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the response.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface StartAssetBundleImportJobRequest {
  /**
   * The ID of the Amazon Web Services account to import assets into.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the job. This ID is unique while the job is running. After the job is completed, you can reuse this ID for another job.
   *
   * @public
   */
  AssetBundleImportJobId: string | undefined;

  /**
   * The source of the asset bundle zip file that contains the data that you want to import. The file must be in `QUICKSIGHT_JSON` format.
   *
   * @public
   */
  AssetBundleImportSource: AssetBundleImportSource | undefined;

  /**
   * Optional overrides that are applied to the resource configuration before import.
   *
   * @public
   */
  OverrideParameters?: AssetBundleImportJobOverrideParameters | undefined;

  /**
   * The failure action for the import job.
   *
   * If you choose `ROLLBACK`, failed import jobs will attempt to undo any asset changes caused by the failed job.
   *
   * If you choose `DO_NOTHING`, failed import jobs will not attempt to roll back any asset changes caused by the failed job, possibly
   * keeping the Amazon Quick Sight account in an inconsistent state.
   *
   * @public
   */
  FailureAction?: AssetBundleImportFailureAction | undefined;

  /**
   * Optional permission overrides that are applied to the resource configuration before import.
   *
   * @public
   */
  OverridePermissions?: AssetBundleImportJobOverridePermissions | undefined;

  /**
   * Optional tag overrides that are applied to the resource configuration before import.
   *
   * @public
   */
  OverrideTags?: AssetBundleImportJobOverrideTags | undefined;

  /**
   * An optional validation strategy override for all analyses and dashboards that is applied to the resource configuration before import.
   *
   * @public
   */
  OverrideValidationStrategy?: AssetBundleImportJobOverrideValidationStrategy | undefined;
}

/**
 * @public
 */
export interface StartAssetBundleImportJobResponse {
  /**
   * The Amazon Resource Name (ARN) for the import job.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the job. This ID is unique while the job is running. After the job is completed, you can reuse this ID for another job.
   *
   * @public
   */
  AssetBundleImportJobId?: string | undefined;

  /**
   * The Amazon Web Services response ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the response.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface StartAutomationJobRequest {
  /**
   * The ID of the Amazon Web Services account that contains the automation.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the automation group that contains the automation to run.
   *
   * @public
   */
  AutomationGroupId: string | undefined;

  /**
   * The ID of the automation to run.
   *
   * @public
   */
  AutomationId: string | undefined;

  /**
   * The input payload for the automation job, provided as a JSON string.
   *
   * @public
   */
  InputPayload?: string | undefined;
}

/**
 * @public
 */
export interface StartAutomationJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the automation job.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The ID of the automation job that was started.
   *
   * @public
   */
  JobId: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * A structure that contains information on the anonymous user configuration.
 *
 * @public
 */
export interface SnapshotAnonymousUser {
  /**
   * The tags to be used for row-level security (RLS). Make sure that the relevant datasets have RLS tags configured before you start a
   * snapshot export job. You can configure the RLS tags of a dataset with a `DataSet$RowLevelPermissionTagConfiguration` API call.
   *
   * These are not the tags that are used for Amazon Web Services resource tagging. For more information on row level security in Amazon
   * Quick Sight, see [Using Row-Level Security (RLS) with
   * Tags](https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html)in the *Quick User Guide*.
   *
   * @public
   */
  RowLevelPermissionTags?: SessionTag[] | undefined;
}

/**
 * A structure that contains information about the users that the dashboard snapshot is generated for.
 *
 * > **Important:** When using identity-enhanced session credentials, set the UserConfiguration request attribute to null. Otherwise, the
 * > request will be invalid.
 *
 * @public
 */
export interface SnapshotUserConfiguration {
  /**
   * An array of records that describe the anonymous users that the dashboard snapshot is generated for.
   *
   * @public
   */
  AnonymousUsers?: SnapshotAnonymousUser[] | undefined;
}

/**
 * @public
 */
export interface StartDashboardSnapshotJobRequest {
  /**
   * The ID of the Amazon Web Services account that the dashboard snapshot job is executed in.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the dashboard that you want to start a snapshot job for.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * An ID for the dashboard snapshot job. This ID is unique to the dashboard while the job is running. This ID can be used to poll the
   * status of a job with a `DescribeDashboardSnapshotJob` while the job runs. You can reuse this ID for another job 24 hours after the
   * current job is completed.
   *
   * @public
   */
  SnapshotJobId: string | undefined;

  /**
   * A structure that contains information about the users that the dashboard snapshot is generated for. The users can be either anonymous
   * users or registered users. Anonymous users cannot be used together with registered users.
   *
   * > **Important:** When using identity-enhanced session credentials, set the UserConfiguration request attribute to null. Otherwise, the
   * > request will be invalid.
   *
   * @public
   */
  UserConfiguration?: SnapshotUserConfiguration | undefined;

  /**
   * A structure that describes the configuration of the dashboard snapshot.
   *
   * @public
   */
  SnapshotConfiguration: SnapshotConfiguration | undefined;
}

/**
 * @public
 */
export interface StartDashboardSnapshotJobResponse {
  /**
   * The Amazon Resource Name (ARN) for the dashboard snapshot job.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the job. The job ID is set when you start a new job with a `StartDashboardSnapshotJob` API call.
   *
   * @public
   */
  SnapshotJobId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface StartDashboardSnapshotJobScheduleRequest {
  /**
   * The ID of the Amazon Web Services account that the dashboard snapshot job is executed in.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the dashboard that you want to start a snapshot job schedule for.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * The ID of the schedule that you want to start a snapshot job schedule for. The schedule ID can be found in the Amazon Quick Sight
   * console in the **Schedules** pane of the dashboard that the schedule is configured for.
   *
   * @public
   */
  ScheduleId: string | undefined;
}

/**
 * @public
 */
export interface StartDashboardSnapshotJobScheduleResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource that you want to tag.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource that you want to untag.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The keys of the key-value pairs for the resource tag or tags assigned to the resource.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateAccessControlApplicationRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the access control application.
   *
   * @public
   */
  ApplicationId: string | undefined;

  /**
   * The new name of the access control application.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The new description of the access control application.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The identity provider settings to update, such as the client ID and issuer URL. You can't change the `IdpAuthorizingType` or the
   * trusted token issuer. To manage client secrets, use the client secret operations.
   *
   * @public
   */
  IdpAuthorizingConfiguration?: IdpAuthorizingConfigUpdateInput | undefined;

  /**
   * The Quick Sight authentication settings to update, such as redirect URIs. You can't change the `QuickAuthenticationType`.
   *
   * @public
   */
  QuickAuthenticationConfiguration?: QuickAuthenticationConfigInput | undefined;

  /**
   * The new status of the access control application.
   *
   * @public
   */
  Status?: AccessControlApplicationStatus | undefined;
}

/**
 * @public
 */
export interface UpdateAccessControlApplicationResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;

  /**
   * The ID of the access control application.
   *
   * @public
   */
  ApplicationId: string | undefined;

  /**
   * The ARN of the access control application.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The status of the access control application.
   *
   * @public
   */
  AccessControlApplicationStatus: AccessControlApplicationStatus | undefined;

  /**
   * The time when the access control application was last updated.
   *
   * @public
   */
  LastUpdatedTime: Date | undefined;
}

/**
 * @public
 */
export interface UpdateAccessControlApplicationSecretRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the access control application.
   *
   * @public
   */
  ApplicationId: string | undefined;

  /**
   * The ID of the client secret.
   *
   * @public
   */
  ClientSecretId: string | undefined;

  /**
   * The Region ARNs to add or replace. The Region in each ARN must match its key.
   *
   * @public
   */
  UpdateRegionalSecretManagerArns?: Record<string, string> | undefined;

  /**
   * The Regions whose ARNs to remove. You can't remove the last remaining Region. To remove it, delete the client secret instead.
   *
   * @public
   */
  RemoveRegionalSecretManagerArns?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateAccessControlApplicationSecretResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;

  /**
   * The ID of the client secret.
   *
   * @public
   */
  ClientSecretId: string | undefined;

  /**
   * The time when the client secret was updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The Region ARNs of the client secret after the update.
   *
   * @public
   */
  RegionalSecretManagerArns: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateAccountCustomizationRequest {
  /**
   * The ID for the Amazon Web Services account that you want to update Quick Sight customizations for.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace that you want to update Quick Sight customizations for.
   *
   * @public
   */
  Namespace?: string | undefined;

  /**
   * The Quick Sight customizations you're updating.
   *
   * @public
   */
  AccountCustomization: AccountCustomization | undefined;
}

/**
 * @public
 */
export interface UpdateAccountCustomizationResponse {
  /**
   * The Amazon Resource Name (ARN) for the updated customization for this Amazon Web Services account.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID for the Amazon Web Services account that you want to update Quick Sight customizations for.
   *
   * @public
   */
  AwsAccountId?: string | undefined;

  /**
   * The namespace associated with the customization that you're updating.
   *
   * @public
   */
  Namespace?: string | undefined;

  /**
   * The Quick Sight customizations you're updating.
   *
   * @public
   */
  AccountCustomization?: AccountCustomization | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateAccountCustomPermissionRequest {
  /**
   * The name of the custom permissions profile that you want to apply to an account.
   *
   * @public
   */
  CustomPermissionsName: string | undefined;

  /**
   * The ID of the Amazon Web Services account for which you want to apply a custom permissions profile.
   *
   * @public
   */
  AwsAccountId: string | undefined;
}

/**
 * @public
 */
export interface UpdateAccountCustomPermissionResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateAccountSettingsRequest {
  /**
   * The ID for the Amazon Web Services account that contains the Quick Sight settings that you want to list.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The default namespace for this Amazon Web Services account. Currently, the default is `default`. IAM users that register for the first
   * time with Amazon Quick Sight provide an email address that becomes associated with the default namespace.
   *
   * @public
   */
  DefaultNamespace: string | undefined;

  /**
   * The email address that you want Quick Sight to send notifications to regarding your Amazon Web Services account or Quick Sight
   * subscription.
   *
   * @public
   */
  NotificationEmail?: string | undefined;

  /**
   * A boolean value that determines whether or not an Quick Sight account can be deleted. A `True` value doesn't allow the account to be
   * deleted and results in an error message if a user tries to make a `DeleteAccountSubscription` request. A `False` value will allow the
   * account to be deleted.
   *
   * @public
   */
  TerminationProtectionEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateAccountSettingsResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateActionConnectorRequest {
  /**
   * The Amazon Web Services account ID that contains the action connector to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier of the action connector to update.
   *
   * @public
   */
  ActionConnectorId: string | undefined;

  /**
   * The new name for the action connector.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The updated authentication configuration for connecting to the external service.
   *
   * @public
   */
  AuthenticationConfig: AuthConfig | undefined;

  /**
   * The updated description of the action connector.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The updated ARN of the VPC connection to use for secure connectivity.
   *
   * @public
   */
  VpcConnectionArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateActionConnectorResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated action connector.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The unique identifier of the updated action connector.
   *
   * @public
   */
  ActionConnectorId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The status of the update operation.
   *
   * @public
   */
  UpdateStatus?: ResourceStatus | undefined;

  /**
   * The HTTP status code of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateActionConnectorPermissionsRequest {
  /**
   * The Amazon Web Services account ID that contains the action connector.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier of the action connector whose permissions you want to update.
   *
   * @public
   */
  ActionConnectorId: string | undefined;

  /**
   * The permissions to grant to users and groups for this action connector.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The permissions to revoke from users and groups for this action connector.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateActionConnectorPermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the action connector.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The unique identifier of the action connector.
   *
   * @public
   */
  ActionConnectorId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status code of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The updated permissions configuration for the action connector.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateAgentRequest {
  /**
   * The unique identifier for the agent to update.
   *
   * @public
   */
  AgentId: string | undefined;

  /**
   * The ID of the Amazon Web Services account that contains the agent.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The name of the agent.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of the agent.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The icon identifier for the agent.
   *
   * @public
   */
  IconId?: string | undefined;

  /**
   * A list of starter prompts that are displayed to users when they begin interacting with the agent.
   *
   * @public
   */
  StarterPrompts?: string[] | undefined;

  /**
   * The welcome message that is displayed when a user starts a conversation with the agent.
   *
   * @public
   */
  WelcomeMessage?: string | undefined;

  /**
   * The custom prompt configuration for the agent.
   *
   * @public
   */
  CustomPromptInput?: CustomPromptInput | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the spaces to attach to the agent.
   *
   * @public
   */
  SpacesToAdd?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the spaces to detach from the agent.
   *
   * @public
   */
  SpacesToRemove?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the action connectors to attach to the agent.
   *
   * @public
   */
  ActionConnectorsToAdd?: string[] | undefined;

  /**
   * The Amazon Resource Names (ARNs) of the action connectors to detach from the agent.
   *
   * @public
   */
  ActionConnectorsToRemove?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateAgentResponse {
  /**
   * The Amazon Resource Name (ARN) of the agent.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier for the agent.
   *
   * @public
   */
  AgentId: string | undefined;

  /**
   * The status of the agent.
   *
   * @public
   */
  AgentStatus: AgentStatus | undefined;

  /**
   * A list of per-ARN failures from the spaces that were requested to be added.
   *
   * @public
   */
  FailedToAddSpaces?: FailedToUpdateAssociation[] | undefined;

  /**
   * A list of per-ARN failures from the spaces that were requested to be removed.
   *
   * @public
   */
  FailedToRemoveSpaces?: FailedToUpdateAssociation[] | undefined;

  /**
   * A list of per-ARN failures from the action connectors that were requested to be added.
   *
   * @public
   */
  FailedToAddActionConnectors?: FailedToUpdateAssociation[] | undefined;

  /**
   * A list of per-ARN failures from the action connectors that were requested to be removed.
   *
   * @public
   */
  FailedToRemoveActionConnectors?: FailedToUpdateAssociation[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAgentPermissionsRequest {
  /**
   * The unique identifier for the agent.
   *
   * @public
   */
  AgentId: string | undefined;

  /**
   * The ID of the Amazon Web Services account that contains the agent.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The resource permissions that you want to grant on the agent.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The resource permissions that you want to revoke from the agent.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateAgentPermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the agent.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier for the agent.
   *
   * @public
   */
  AgentId: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The resource permissions for the agent.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateAnalysisResponse {
  /**
   * The ARN of the analysis that you're updating.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the analysis.
   *
   * @public
   */
  AnalysisId?: string | undefined;

  /**
   * The update status of the last update that was made to the analysis.
   *
   * @public
   */
  UpdateStatus?: ResourceStatus | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAnalysisPermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the analysis whose permissions you're updating. You must be using the Amazon
   * Web Services account that the analysis is in.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the analysis whose permissions you're updating. The ID is part of the analysis URL.
   *
   * @public
   */
  AnalysisId: string | undefined;

  /**
   * A structure that describes the permissions to add and the principal to add them to.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * A structure that describes the permissions to remove and the principal to remove them from.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateAnalysisPermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the analysis that you updated.
   *
   * @public
   */
  AnalysisArn?: string | undefined;

  /**
   * The ID of the analysis that you updated permissions for.
   *
   * @public
   */
  AnalysisId?: string | undefined;

  /**
   * A structure that describes the principals and the resource-level permissions on an analysis.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateApplicationWithTokenExchangeGrantRequest {
  /**
   * The ID of the Amazon Web Services account to be updated with a token exchange grant.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace of the Quick application.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface UpdateApplicationWithTokenExchangeGrantResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAppPermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the app.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the app.
   *
   * @public
   */
  AppId: string | undefined;

  /**
   * The permissions that you want to grant on the app.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The permissions that you want to revoke from the app.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;

  /**
   * The visibility to set for the app. Currently, only `PRIVATE` is accepted, which removes public (anonymous) access from the app. If you
   * don't specify a value, the app's visibility is unchanged. Setting an app to `PUBLIC` through this operation is not supported.
   *
   * @public
   */
  Visibility?: AppVisibility | undefined;
}

/**
 * @public
 */
export interface UpdateAppPermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the app.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the app.
   *
   * @public
   */
  AppId?: string | undefined;

  /**
   * The updated resource permissions for the app.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The visibility of the app after the update (`PRIVATE` or `PUBLIC`).
   *
   * @public
   */
  Visibility?: AppVisibility | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateApprovalPolicyRequest {
  /**
   * The unique identifier of the approval policy to update.
   *
   * @public
   */
  PolicyId: string | undefined;

  /**
   * The name of the approval policy.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * A description of the approval policy.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The list of governed actions that trigger the approval workflow.
   *
   * @public
   */
  Actions?: GovernedAction[] | undefined;

  /**
   * The list of asset types that the approval policy applies to.
   *
   * @public
   */
  AssetTypes?: AssetType[] | undefined;

  /**
   * The scoping configuration that determines who the approval policy applies to.
   *
   * @public
   */
  ApplicableTo?: ApplicableTo | undefined;

  /**
   * The list of group ARNs whose members can approve requests.
   *
   * @public
   */
  ApprovalGroups?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateApprovalPolicyResponse {
  /**
   * The updated approval policy.
   *
   * @public
   */
  Policy: ApprovalPolicy | undefined;
}

/**
 * @public
 */
export interface UpdateBrandRequest {
  /**
   * The ID of the Amazon Web Services account that owns the brand.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the Quick brand.
   *
   * @public
   */
  BrandId: string | undefined;

  /**
   * The definition of the brand.
   *
   * @public
   */
  BrandDefinition?: BrandDefinition | undefined;
}

/**
 * @public
 */
export interface UpdateBrandResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The details of the brand.
   *
   * @public
   */
  BrandDetail?: BrandDetail | undefined;

  /**
   * The definition of the brand.
   *
   * @public
   */
  BrandDefinition?: BrandDefinition | undefined;
}

/**
 * @public
 */
export interface UpdateBrandAssignmentRequest {
  /**
   * The ID of the Amazon Web Services account that owns the brand assignment.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the brand.
   *
   * @public
   */
  BrandArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateBrandAssignmentResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the brand.
   *
   * @public
   */
  BrandArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateBrandPublishedVersionRequest {
  /**
   * The ID of the Amazon Web Services account that owns the brand.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the Quick brand.
   *
   * @public
   */
  BrandId: string | undefined;

  /**
   * The ID of the published version.
   *
   * @public
   */
  VersionId: string | undefined;
}

/**
 * @public
 */
export interface UpdateBrandPublishedVersionResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The ID of the published version.
   *
   * @public
   */
  VersionId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCustomPermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the custom permissions profile that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The name of the custom permissions profile that you want to update.
   *
   * @public
   */
  CustomPermissionsName: string | undefined;

  /**
   * A set of actions to include in the custom permissions profile.
   *
   * @public
   */
  Capabilities?: Capabilities | undefined;

  /**
   * The governance configuration for the custom permissions profile. The `UpdateCustomPermissions` operation replaces all existing
   * `Capabilities` and `Governance` values. If you omit this parameter, Amazon Quick removes governance from the profile and the existing
   * custom permission behavior applies.
   *
   * @public
   */
  Governance?: Governance | undefined;
}

/**
 * @public
 */
export interface UpdateCustomPermissionsResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the custom permissions profile.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardResponse {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ARN of the dashboard, including the version number.
   *
   * @public
   */
  VersionArn?: string | undefined;

  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId?: string | undefined;

  /**
   * The creation status of the request.
   *
   * @public
   */
  CreationStatus?: ResourceStatus | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardLinksRequest {
  /**
   * The ID of the Amazon Web Services account that contains the dashboard whose links you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * list of analysis Amazon Resource Names (ARNs) to be linked to the dashboard.
   *
   * @public
   */
  LinkEntities: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardLinksResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the dashboard.
   *
   * @public
   */
  DashboardArn?: string | undefined;

  /**
   * A list of analysis Amazon Resource Names (ARNs) to be linked to the dashboard.
   *
   * @public
   */
  LinkEntities?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardPermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the dashboard whose permissions you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * The permissions that you want to grant on this resource.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The permissions that you want to revoke from this resource.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;

  /**
   * Grants link permissions to all users in a defined namespace.
   *
   * @public
   */
  GrantLinkPermissions?: ResourcePermission[] | undefined;

  /**
   * Revokes link permissions from all users in a defined namespace.
   *
   * @public
   */
  RevokeLinkPermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardPermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the dashboard.
   *
   * @public
   */
  DashboardArn?: string | undefined;

  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId?: string | undefined;

  /**
   * Information about the permissions on the dashboard.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * Updates the permissions of a shared link to an Quick Sight dashboard.
   *
   * @public
   */
  LinkSharingConfiguration?: LinkSharingConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardPublishedVersionRequest {
  /**
   * The ID of the Amazon Web Services account that contains the dashboard that you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId: string | undefined;

  /**
   * The version number of the dashboard.
   *
   * @public
   */
  VersionNumber: number | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardPublishedVersionResponse {
  /**
   * The ID for the dashboard.
   *
   * @public
   */
  DashboardId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the dashboard.
   *
   * @public
   */
  DashboardArn?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardsQAConfigurationRequest {
  /**
   * The ID of the Amazon Web Services account that contains the dashboard QA configuration that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The status of dashboards QA configuration that you want to update.
   *
   * @public
   */
  DashboardsQAStatus: DashboardsQAStatus | undefined;
}

/**
 * @public
 */
export interface UpdateDashboardsQAConfigurationResponse {
  /**
   * A value that indicates whether the dashboard QA configuration is enabled or not.
   *
   * @public
   */
  DashboardsQAStatus?: DashboardsQAStatus | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateDataSetRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dataset that you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  DataSetId: string | undefined;

  /**
   * The display name for the dataset.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * Declares the physical tables that are available in the underlying data sources.
   *
   * @public
   */
  PhysicalTableMap: Record<string, PhysicalTable> | undefined;

  /**
   * Configures the combination and transformation of the data from the physical tables. This parameter is used with the legacy data
   * preparation experience.
   *
   * @deprecated (since 2025-10-23) Only used in the legacy data preparation experience.
   * @public
   */
  LogicalTableMap?: Record<string, LogicalTable> | undefined;

  /**
   * Indicates whether you want to import the data into SPICE.
   *
   * @public
   */
  ImportMode: DataSetImportMode | undefined;

  /**
   * Groupings of columns that work together in certain Amazon Quick Sight features. Currently, only geospatial hierarchy is supported.
   *
   * @public
   */
  ColumnGroups?: ColumnGroup[] | undefined;

  /**
   * The folder that contains fields and nested subfolders for your dataset.
   *
   * @public
   */
  FieldFolders?: Record<string, FieldFolder> | undefined;

  /**
   * The row-level security configuration for the data you want to create. This parameter is used with the legacy data preparation
   * experience.
   *
   * @deprecated (since 2025-10-23) Only used in the legacy data preparation experience.
   * @public
   */
  RowLevelPermissionDataSet?: RowLevelPermissionDataSet | undefined;

  /**
   * The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous
   * embedding only. This parameter is used with the legacy data preparation experience.
   *
   * @deprecated (since 2025-10-23) Only used in the legacy data preparation experience.
   * @public
   */
  RowLevelPermissionTagConfiguration?: RowLevelPermissionTagConfiguration | undefined;

  /**
   * A set of one or more definitions of a `ColumnLevelPermissionRule`.
   *
   * @public
   */
  ColumnLevelPermissionRules?: ColumnLevelPermissionRule[] | undefined;

  /**
   * The usage configuration to apply to child datasets that reference this dataset as a source.
   *
   * @public
   */
  DataSetUsageConfiguration?: DataSetUsageConfiguration | undefined;

  /**
   * The parameter declarations of the dataset.
   *
   * @public
   */
  DatasetParameters?: DatasetParameter[] | undefined;

  /**
   * The configuration for the performance optimization of the dataset that contains a `UniqueKey` configuration.
   *
   * @public
   */
  PerformanceConfiguration?: PerformanceConfiguration | undefined;

  /**
   * The data preparation configuration for the dataset. This configuration defines the source tables, transformation steps, and destination
   * tables used to prepare the data. Required when using the new data preparation experience.
   *
   * @public
   */
  DataPrepConfiguration?: DataPrepConfiguration | undefined;

  /**
   * The semantic model configuration for the dataset. This configuration defines how the prepared data is structured for an analysis,
   * including table mappings and row-level security configurations. Required when using the new data preparation experience.
   *
   * @public
   */
  SemanticModelConfiguration?: SemanticModelConfiguration | undefined;

  /**
   * A list of unmaterialized calculated columns for the dataset. These columns are computed at analysis time and are not stored in the
   * prepared data. You can only use this with the new data preparation experience.
   *
   * @public
   */
  UnmaterializedCalculatedColumns?: UnmaterializedCalculatedColumn[] | undefined;
}

/**
 * @public
 */
export interface UpdateDataSetResponse {
  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID for the dataset that you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  DataSetId?: string | undefined;

  /**
   * The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.
   *
   * @public
   */
  IngestionArn?: string | undefined;

  /**
   * The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.
   *
   * @public
   */
  IngestionId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateDataSetPermissionsRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the dataset whose permissions you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web
   * Services account.
   *
   * @public
   */
  DataSetId: string | undefined;

  /**
   * The resource permissions that you want to grant to the dataset.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The resource permissions that you want to revoke from the dataset.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateDataSetPermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  DataSetArn?: string | undefined;

  /**
   * The ID for the dataset whose permissions you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web
   * Services account.
   *
   * @public
   */
  DataSetId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateDataSourceRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  DataSourceId: string | undefined;

  /**
   * A display name for the data source.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The parameters that Amazon Quick Sight uses to connect to your underlying source.
   *
   * @public
   */
  DataSourceParameters?: DataSourceParameters | undefined;

  /**
   * The credentials that Amazon Quick Sight that uses to connect to your underlying source. Currently, only credentials based on user name
   * and password are supported.
   *
   * @public
   */
  Credentials?: DataSourceCredentials | undefined;

  /**
   * Use this parameter only when you want Amazon Quick Sight to use a VPC connection when connecting to your underlying source.
   *
   * @public
   */
  VpcConnectionProperties?: VpcConnectionProperties | undefined;

  /**
   * Secure Socket Layer (SSL) properties that apply when Amazon Quick Sight connects to your underlying source.
   *
   * @public
   */
  SslProperties?: SslProperties | undefined;
}

/**
 * @public
 */
export interface UpdateDataSourceResponse {
  /**
   * The Amazon Resource Name (ARN) of the data source.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  DataSourceId?: string | undefined;

  /**
   * The update status of the data source's last update.
   *
   * @public
   */
  UpdateStatus?: ResourceStatus | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateDataSourcePermissionsRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  DataSourceId: string | undefined;

  /**
   * A list of resource permissions that you want to grant on the data source.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * A list of resource permissions that you want to revoke on the data source.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateDataSourcePermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the data source.
   *
   * @public
   */
  DataSourceArn?: string | undefined;

  /**
   * The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  DataSourceId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateDefaultQBusinessApplicationRequest {
  /**
   * The ID of the Quick Sight account that is connected to the Amazon Q Business application that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The Quick Sight namespace that contains the linked Amazon Q Business application. If this field is left blank, the default namespace is
   * used. Currently, the default namespace is the only valid value for this parameter.
   *
   * @public
   */
  Namespace?: string | undefined;

  /**
   * The ID of the Amazon Q Business application that you want to update.
   *
   * @public
   */
  ApplicationId: string | undefined;
}

/**
 * @public
 */
export interface UpdateDefaultQBusinessApplicationResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateDlpSettingRequest {
  /**
   * The ID of the Amazon Web Services account that contains the DLP setting that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the DLP setting that you want to update.
   *
   * @public
   */
  DlpSettingId: string | undefined;

  /**
   * An updated display name for the DLP setting.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * An updated DLP provider type. Currently, the only supported value is `MICROSOFT_PURVIEW`.
   *
   * @public
   */
  ProviderType?: DlpProviderType | undefined;

  /**
   * An updated provider-specific configuration for the DLP integration. This is a union type structure. For this structure to be valid,
   * only one of the attributes can be defined.
   *
   * @public
   */
  ProviderConfig?: ProviderConfig | undefined;

  /**
   * An updated behavior to apply when the DLP provider is unreachable. Valid values are `ALLOW`, `WARN`, and `BLOCK`.
   *
   * @public
   */
  ProviderOutageAction?: DlpAction | undefined;

  /**
   * Specifies whether DLP enforcement is active for this setting. Set to `true` to enable enforcement, or `false` to disable it.
   *
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateDlpSettingResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated DLP setting.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The ID of the updated DLP setting.
   *
   * @public
   */
  DlpSettingId: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFlowRequest {
  /**
   * The ID of the Amazon Web Services account that contains the flow that you are updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier of the flow to update.
   *
   * @public
   */
  FlowId: string | undefined;

  /**
   * Updated display name for the flow. Omit to preserve the existing name.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Updated description for the flow. Omit to preserve the existing description.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The definition of the flow, specifying the steps and configurations. This is the flow definition in Quick Flow's internal format. The
   * format is subject to change. When provided, all existing steps are replaced. Omit to preserve the existing definition.
   *
   * > **Note:** Always derive or depend on the flow definition from the `DescribeFlow` operation to ensure you are working with the latest
   * > format.
   *
   * @public
   */
  FlowDefinition?: __DocumentType | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFlowResponse {
  /**
   * The Amazon Resource Name (ARN) of the flow.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the flow.
   *
   * @public
   */
  FlowId: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateFlowPermissionsInput {
  /**
   * The ID of the Amazon Web Services account that contains the flow you are updating permissions against.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier of the flow to update permissions for.
   *
   * @public
   */
  FlowId: string | undefined;

  /**
   * The permissions that you want to grant on this flow.
   *
   * @public
   */
  GrantPermissions?: Permission[] | undefined;

  /**
   * The permissions that you want to revoke from this flow.
   *
   * @public
   */
  RevokePermissions?: Permission[] | undefined;
}

/**
 * @public
 */
export interface UpdateFlowPermissionsOutput {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the flow you are updating permissions against.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The permissions on the flow after they are updated.
   *
   * @public
   */
  Permissions: Permission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;

  /**
   * The unique identifier of the flow with updated permissions.
   *
   * @public
   */
  FlowId: string | undefined;
}

/**
 * @public
 */
export interface UpdateFolderRequest {
  /**
   * The ID for the Amazon Web Services account that contains the folder to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the folder.
   *
   * @public
   */
  FolderId: string | undefined;

  /**
   * The name of the folder.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface UpdateFolderResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the folder.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the folder.
   *
   * @public
   */
  FolderId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFolderPermissionsRequest {
  /**
   * The ID for the Amazon Web Services account that contains the folder to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the folder.
   *
   * @public
   */
  FolderId: string | undefined;

  /**
   * The permissions that you want to grant on a resource. Namespace ARNs are not supported `Principal` values for folder permissions.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The permissions that you want to revoke from a resource. Namespace ARNs are not supported `Principal` values for folder permissions.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateFolderPermissionsResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the folder.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the folder.
   *
   * @public
   */
  FolderId?: string | undefined;

  /**
   * Information about the permissions for the folder.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateGroupRequest {
  /**
   * The name of the group that you want to update.
   *
   * @public
   */
  GroupName: string | undefined;

  /**
   * The description for the group that you want to update.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ID for the Amazon Web Services account that the group is in. Currently, you use the ID for the Amazon Web Services account that
   * contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace of the group that you want to update.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface UpdateGroupResponse {
  /**
   * The name of the group.
   *
   * @public
   */
  Group?: Group | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateIAMPolicyAssignmentRequest {
  /**
   * The ID of the Amazon Web Services account that contains the IAM policy assignment.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The name of the assignment, also called a rule. The name must be unique within the Amazon Web Services account.
   *
   * @public
   */
  AssignmentName: string | undefined;

  /**
   * The namespace of the assignment.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The status of the assignment. Possible values are as follows:
   *
   * - `ENABLED` - Anything specified in this assignment is used when creating the data source.
   * - `DISABLED` - This assignment isn't used when creating the data source.
   * - `DRAFT` - This assignment is an unfinished draft and isn't used when creating the data source.
   *
   * @public
   */
  AssignmentStatus?: AssignmentStatus | undefined;

  /**
   * The ARN for the IAM policy to apply to the Amazon Quick Sight users and groups specified in this assignment.
   *
   * @public
   */
  PolicyArn?: string | undefined;

  /**
   * The Amazon Quick Sight users, groups, or both that you want to assign the policy to.
   *
   * @public
   */
  Identities?: Record<string, string[]> | undefined;
}

/**
 * @public
 */
export interface UpdateIAMPolicyAssignmentResponse {
  /**
   * The name of the assignment or rule.
   *
   * @public
   */
  AssignmentName?: string | undefined;

  /**
   * The ID of the assignment.
   *
   * @public
   */
  AssignmentId?: string | undefined;

  /**
   * The ARN for the IAM policy applied to the Amazon Quick Sight users and groups specified in this assignment.
   *
   * @public
   */
  PolicyArn?: string | undefined;

  /**
   * The Amazon Quick Sight users, groups, or both that the IAM policy is assigned to.
   *
   * @public
   */
  Identities?: Record<string, string[]> | undefined;

  /**
   * The status of the assignment. Possible values are as follows:
   *
   * - `ENABLED` - Anything specified in this assignment is used when creating the data source.
   * - `DISABLED` - This assignment isn't used when creating the data source.
   * - `DRAFT` - This assignment is an unfinished draft and isn't used when creating the data source.
   *
   * @public
   */
  AssignmentStatus?: AssignmentStatus | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateIdentityPropagationConfigRequest {
  /**
   * The ID of the Amazon Web Services account that contains the identity propagation configuration that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The name of the Amazon Web Services service that contains the authorized targets that you want to add or update.
   *
   * @public
   */
  Service: ServiceType | undefined;

  /**
   * Specifies a list of application ARNs that represent the authorized targets for a service.
   *
   * @public
   */
  AuthorizedTargets?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateIdentityPropagationConfigResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateInboundConnectorRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the inbound connector.
   *
   * @public
   */
  InboundConnectorId: string | undefined;

  /**
   * The new name of the inbound connector.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The new description of the inbound connector.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The new configuration of the inbound connector. You can't change the `InboundConnectorType`.
   *
   * @public
   */
  InboundConnectorConfiguration?: InboundConnectorConfig | undefined;

  /**
   * The new status of the inbound connector.
   *
   * @public
   */
  InboundConnectorStatus?: InboundConnectorStatus | undefined;
}

/**
 * @public
 */
export interface UpdateInboundConnectorResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;

  /**
   * The ID of the inbound connector.
   *
   * @public
   */
  InboundConnectorId: string | undefined;

  /**
   * The ARN of the inbound connector.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The status of the inbound connector.
   *
   * @public
   */
  InboundConnectorStatus: InboundConnectorStatus | undefined;

  /**
   * The time when the inbound connector was last updated.
   *
   * @public
   */
  LastUpdatedTime: Date | undefined;
}

/**
 * @public
 */
export interface UpdateInboundConnectorApplicationAssociationsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the inbound connector.
   *
   * @public
   */
  InboundConnectorId: string | undefined;

  /**
   * The ARNs of up to 20 access control applications to associate with the inbound connector. ARNs that are already associated are ignored.
   *
   * @public
   */
  AssociateAccessControlApplications?: string[] | undefined;

  /**
   * The ARNs of up to 20 access control applications to disassociate from the inbound connector. ARNs that aren't associated are ignored.
   *
   * @public
   */
  DisassociateAccessControlApplications?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateInboundConnectorApplicationAssociationsResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId: string | undefined;
}

/**
 * @public
 */
export interface UpdateIpRestrictionRequest {
  /**
   * The ID of the Amazon Web Services account that contains the IP rules.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A map that describes the updated IP rules with CIDR ranges and descriptions.
   *
   * @public
   */
  IpRestrictionRuleMap?: Record<string, string> | undefined;

  /**
   * A map of VPC IDs and their corresponding rules. When you configure this parameter, traffic from all VPC endpoints that are present in
   * the specified VPC is allowed.
   *
   * @public
   */
  VpcIdRestrictionRuleMap?: Record<string, string> | undefined;

  /**
   * A map of allowed VPC endpoint IDs and their corresponding rule descriptions.
   *
   * @public
   */
  VpcEndpointIdRestrictionRuleMap?: Record<string, string> | undefined;

  /**
   * A value that specifies whether IP rules are turned on.
   *
   * @public
   */
  Enabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateIpRestrictionResponse {
  /**
   * The ID of the Amazon Web Services account that contains the IP rules.
   *
   * @public
   */
  AwsAccountId?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateKeyRegistrationRequest {
  /**
   * The ID of the Amazon Web Services account that contains the customer managed key registration that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A list of `RegisteredCustomerManagedKey` objects to be updated to the Quick Sight account.
   *
   * @public
   */
  KeyRegistration: RegisteredCustomerManagedKey[] | undefined;
}

/**
 * A success entry that occurs when a `KeyRegistration` job is successfully applied to the Quick Sight account.
 *
 * @public
 */
export interface SuccessfulKeyRegistrationEntry {
  /**
   * The ARN of the KMS key that is associated with the `SuccessfulKeyRegistrationEntry` entry.
   *
   * @public
   */
  KeyArn: string | undefined;

  /**
   * The HTTP status of a `SuccessfulKeyRegistrationEntry` entry.
   *
   * @public
   */
  StatusCode: number | undefined;
}

/**
 * @public
 */
export interface UpdateKeyRegistrationResponse {
  /**
   * A list of all customer managed key registrations that failed to update.
   *
   * @public
   */
  FailedKeyRegistration?: FailedKeyRegistrationEntry[] | undefined;

  /**
   * A list of all customer managed key registrations that were successfully updated.
   *
   * @public
   */
  SuccessfulKeyRegistration?: SuccessfulKeyRegistrationEntry[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBaseRequest {
  /**
   * The ID of the Amazon Web Services account that contains the knowledge base.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier for the knowledge base.
   *
   * @public
   */
  KnowledgeBaseId: string | undefined;

  /**
   * The name of the knowledge base. If you don't specify a name, the existing name is retained.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * A description for the knowledge base. If you don't specify a description, the existing description is retained.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The configuration settings for a knowledge base.
   *
   * @public
   */
  KnowledgeBaseConfiguration?: KnowledgeBaseConfiguration | undefined;

  /**
   * The configuration for media extraction from knowledge base documents.
   *
   * @public
   */
  MediaExtractionConfiguration?: MediaExtractionConfiguration | undefined;

  /**
   * Specifies whether email notifications are enabled for ingestion failures.
   *
   * @public
   */
  IsEmailNotificationOptedForIngestionFailures?: boolean | undefined;

  /**
   * The access control configuration for the knowledge base. If you don't specify this parameter, the existing setting is retained.
   *
   * @public
   */
  AccessControlConfiguration?: AccessControlConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBaseResponse {
  /**
   * The Amazon Resource Name (ARN) of the knowledge base.
   *
   * @public
   */
  KnowledgeBaseArn: string | undefined;

  /**
   * The unique identifier for the knowledge base.
   *
   * @public
   */
  KnowledgeBaseId: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBasePermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the knowledge base.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier for the knowledge base.
   *
   * @public
   */
  KnowledgeBaseId: string | undefined;

  /**
   * The resource permissions that you want to grant on the knowledge base.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The resource permissions that you want to revoke from the knowledge base.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBasePermissionsResponse {
  /**
   * The Amazon Resource Name (ARN) of the knowledge base.
   *
   * @public
   */
  KnowledgeBaseArn: string | undefined;

  /**
   * The unique identifier for the knowledge base.
   *
   * @public
   */
  KnowledgeBaseId: string | undefined;

  /**
   * The resource permissions for the knowledge base.
   *
   * @public
   */
  Permissions?: ResourcePermission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBaseRefreshScheduleRequest {
  /**
   * The ID of the Amazon Web Services account that contains the knowledge base.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The unique identifier for the knowledge base.
   *
   * @public
   */
  KnowledgeBaseId: string | undefined;

  /**
   * The unique identifier for the refresh schedule to update.
   *
   * @public
   */
  ScheduleId: string | undefined;

  /**
   * The frequency configuration for the refresh schedule. The frequency configuration specifies how often the schedule runs and, for weekly
   * or monthly schedules, the day on which it runs. If you don't specify this parameter, the schedule keeps its existing frequency.
   *
   * @public
   */
  ScheduleFrequency?: KnowledgeBaseRefreshFrequency | undefined;

  /**
   * The date and time, in ISO 8601 format, after which the schedule can start refreshing the knowledge base. The first refresh runs at the
   * next scheduled time after this date and time. If you don't specify this parameter, the schedule keeps its existing start time.
   *
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * The state of the refresh schedule. A schedule that isn't `ENABLED` doesn't run refreshes. If you don't specify this parameter, the
   * schedule keeps its existing state.
   *
   * @public
   */
  State?: ScheduleState | undefined;
}

/**
 * @public
 */
export interface UpdateKnowledgeBaseRefreshScheduleResponse {
  /**
   * The unique identifier for the refresh schedule.
   *
   * @public
   */
  ScheduleId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the knowledge base that the schedule applies to.
   *
   * @public
   */
  KnowledgeBaseArn: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateLimitsProfileRequest {
  /**
   * The unique identifier for the limits profile to update.
   *
   * @public
   */
  profileId: string | undefined;

  /**
   * The ID of the Amazon Web Services account that contains the limits profile.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * A new display name for the limits profile.
   *
   * @public
   */
  profileName?: string | undefined;

  /**
   * A new description for the limits profile.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * A map of resource types to their updated limit values.
   *
   * @public
   */
  resourceLimits?: Partial<Record<ResourceType, ProfileLimitValue>> | undefined;
}

/**
 * @public
 */
export interface UpdateLimitsProfileResponse {
  /**
   * The Amazon Resource Name (ARN) of the updated limits profile.
   *
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface UpdateOAuthClientApplicationRequest {
  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the OAuthClientApplication that you want to update.
   *
   * @public
   */
  OAuthClientApplicationId: string | undefined;

  /**
   * The display name for the OAuthClientApplication.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The client ID of the OAuth application that is registered with the identity provider.
   *
   * @public
   */
  ClientId?: string | undefined;

  /**
   * The client secret of the OAuth application that is registered with the identity provider.
   *
   * @public
   */
  ClientSecret?: string | undefined;

  /**
   * The token endpoint URL of the identity provider that is used to obtain access tokens.
   *
   * @public
   */
  OAuthTokenEndpointUrl?: string | undefined;

  /**
   * The authorization endpoint URL of the identity provider that is used to obtain authorization codes.
   *
   * @public
   */
  OAuthAuthorizationEndpointUrl?: string | undefined;

  /**
   * The OAuth scopes that are requested when the OAuthClientApplication obtains an access token from the identity provider.
   *
   * @public
   */
  OAuthScopes?: string | undefined;

  /**
   * The type of data source that the OAuthClientApplication is used with. Valid values are `SNOWFLAKE`.
   *
   * @public
   */
  DataSourceType?: DataSourceType | undefined;

  /**
   * VPC connection properties.
   *
   * @public
   */
  IdentityProviderVpcConnectionProperties?: VpcConnectionProperties | undefined;
}

/**
 * @public
 */
export interface UpdateOAuthClientApplicationResponse {
  /**
   * The Amazon Resource Name (ARN) of the OAuthClientApplication.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the OAuthClientApplication. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.
   *
   * @public
   */
  OAuthClientApplicationId?: string | undefined;

  /**
   * The status of updating the OAuthClientApplication.
   *
   * @public
   */
  UpdateStatus?: ResourceStatus | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdatePublicSharingSettingsRequest {
  /**
   * The Amazon Web Services account ID associated with your Amazon Quick Sight subscription.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * A Boolean value that indicates whether public sharing is turned on for an Quick account.
   *
   * @public
   */
  PublicSharingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdatePublicSharingSettingsResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateQPersonalizationConfigurationRequest {
  /**
   * The ID of the Amazon Web Services account account that contains the personalization configuration that the user wants to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * An option to allow Amazon Quick Sight to customize data stories with user specific metadata, specifically location and job information,
   * in your IAM Identity Center instance.
   *
   * @public
   */
  PersonalizationMode: PersonalizationMode | undefined;
}

/**
 * @public
 */
export interface UpdateQPersonalizationConfigurationResponse {
  /**
   * The personalization mode that is used for the personalization configuration.
   *
   * @public
   */
  PersonalizationMode?: PersonalizationMode | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateQuickSightQSearchConfigurationRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick Sight Q Search configuration that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The status of the Quick Sight Q Search configuration that the user wants to update.
   *
   * @public
   */
  QSearchStatus: QSearchStatus | undefined;
}

/**
 * @public
 */
export interface UpdateQuickSightQSearchConfigurationResponse {
  /**
   * The status of the Quick Sight Q Search configuration.
   *
   * @public
   */
  QSearchStatus?: QSearchStatus | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateRefreshScheduleRequest {
  /**
   * The ID of the dataset.
   *
   * @public
   */
  DataSetId: string | undefined;

  /**
   * The Amazon Web Services account ID.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The refresh schedule.
   *
   * @public
   */
  Schedule: RefreshSchedule | undefined;
}

/**
 * @public
 */
export interface UpdateRefreshScheduleResponse {
  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The ID of the refresh schedule.
   *
   * @public
   */
  ScheduleId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) for the refresh schedule.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateResourcePermissionsRequest {
  /**
   * The ID of the Amazon Web Services account whose service role configuration you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The type of service role that you want Amazon Quick Sight to use. The only supported value for this operation is `CUSTOMER_MANAGED`.
   * Requests that specify `QUICKSIGHT_MANAGED` are rejected.
   *
   * @public
   */
  RoleType: ServiceRoleType | undefined;

  /**
   * The ARN of the customer-managed role that you want Amazon Quick Sight to use. To use this operation, you must have the `iam:PassRole`
   * permission for the role.
   *
   * Configure the role as follows:
   *
   * - The role must belong to the Amazon Web Services account specified by `AwsAccountId`.
   * - Configure the role trust policy to allow the Amazon Quick Sight service principal to call `sts:AssumeRole`.
   * - Attach a permissions policy that allows access to the resources that you want Amazon Quick Sight to use.
   * - To use features that rely on session tags, configure the role trust policy to allow the Amazon Quick Sight service principal to call
   *   `sts:TagSession`.
   *
   * If the role doesn't exist or its trust policy doesn't allow `sts:AssumeRole`, the request returns an `AccessDeniedException`.
   *
   * When you call this operation, Amazon Quick Sight attempts to assume the role with session tags and records whether the attempt
   * succeeds. If you later add or remove `sts:TagSession` from the trust policy, call this operation again with the same role ARN to
   * refresh the stored capability.
   *
   * @public
   */
  CustomerManagedRoleArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateResourcePermissionsResponse {
  /**
   * The type of service role that Amazon Quick Sight uses for your account after the update. This value is `CUSTOMER_MANAGED`.
   *
   * @public
   */
  RoleType?: ServiceRoleType | undefined;

  /**
   * The ARN of the customer-managed role that Amazon Quick Sight uses for your account after the update.
   *
   * @public
   */
  CustomerManagedRoleArn?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateRoleCustomPermissionRequest {
  /**
   * The name of the custom permission that you want to update the role with.
   *
   * @public
   */
  CustomPermissionsName: string | undefined;

  /**
   * The name of role tht you want to update.
   *
   * @public
   */
  Role: Role | undefined;

  /**
   * The ID for the Amazon Web Services account that you want to create a group in. The Amazon Web Services account ID that you provide must
   * be the same Amazon Web Services account that contains your Amazon Quick Sight account.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The namespace that contains the role that you want to update.
   *
   * @public
   */
  Namespace: string | undefined;
}

/**
 * @public
 */
export interface UpdateRoleCustomPermissionResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateSelfUpgradeRequest {
  /**
   * The ID of the Amazon Web Services account that contains the self-upgrade request.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The Quick namespace for the self-upgrade request.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The ID of the self-upgrade request to update.
   *
   * @public
   */
  UpgradeRequestId: string | undefined;

  /**
   * The action to perform on the self-upgrade request. Valid values are `APPROVE`, `DENY`, or `VERIFY`.
   *
   * @public
   */
  Action: SelfUpgradeAdminAction | undefined;
}

/**
 * @public
 */
export interface UpdateSelfUpgradeResponse {
  /**
   * Details of the updated self-upgrade request.
   *
   * @public
   */
  SelfUpgradeRequestDetail?: SelfUpgradeRequestDetail | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateSelfUpgradeConfigurationRequest {
  /**
   * The ID of the Amazon Web Services account that contains the Quick self-upgrade configuration that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The Quick namespace that you want to update the Quick self-upgrade configuration for.
   *
   * @public
   */
  Namespace: string | undefined;

  /**
   * The self-upgrade status that you want to set for the Quick account.
   *
   * @public
   */
  SelfUpgradeStatus: SelfUpgradeStatus | undefined;
}

/**
 * @public
 */
export interface UpdateSelfUpgradeConfigurationResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceRequest {
  /**
   * The ID of the Amazon Web Services account that contains the space.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the space that you want to update.
   *
   * @public
   */
  SpaceId: string | undefined;

  /**
   * A new display name for the space.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * A new description for the space.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of the space.
   *
   * @public
   */
  spaceArn?: string | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateSpacePermissionsRequest {
  /**
   * The ID of the Amazon Web Services account that contains the space.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the space that you want to update permissions for.
   *
   * @public
   */
  SpaceId: string | undefined;

  /**
   * The permissions that you want to grant on the space.
   *
   * @public
   */
  GrantPermissions?: ResourcePermission[] | undefined;

  /**
   * The permissions that you want to revoke from the space.
   *
   * @public
   */
  RevokePermissions?: ResourcePermission[] | undefined;
}

/**
 * @public
 */
export interface UpdateSpacePermissionsResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of the space.
   *
   * @public
   */
  spaceArn?: string | undefined;

  /**
   * The updated permissions for the space.
   *
   * @public
   */
  permissions?: ResourcePermission[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  requestId?: string | undefined;
}

/**
 * An operation to perform on a resource in a space.
 *
 * @public
 */
export interface SpaceResourceOperation {
  /**
   * The type of the resource.
   *
   * @public
   */
  ResourceType: SpaceQuickSightResourceType | undefined;

  /**
   * The details of the resource.
   *
   * @public
   */
  ResourceDetails: SpaceQuickSightResourceDetails | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceResourcesRequest {
  /**
   * The ID of the Amazon Web Services account that contains the space.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID of the space that you want to update resources for.
   *
   * @public
   */
  SpaceId: string | undefined;

  /**
   * A list of resources to add to the space.
   *
   * @public
   */
  AddResources?: SpaceResourceOperation[] | undefined;

  /**
   * A list of resources to remove from the space.
   *
   * @public
   */
  RemoveResources?: SpaceResourceOperation[] | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceResourcesResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of the space.
   *
   * @public
   */
  spaceArn?: string | undefined;

  /**
   * A list of resource operations that failed.
   *
   * @public
   */
  FailedResourceOperations?: FailedSpaceResourceOperation[] | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateSPICECapacityConfigurationRequest {
  /**
   * The ID of the Amazon Web Services account that contains the SPICE configuration that you want to update.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * Determines how SPICE capacity can be purchased. The following options are available.
   *
   * - `MANUAL`: SPICE capacity can only be purchased manually.
   * - `AUTO_PURCHASE`: Extra SPICE capacity is automatically purchased on your behalf as needed. SPICE capacity can also be purchased
   *   manually with this option.
   *
   * @public
   */
  PurchaseMode: PurchaseMode | undefined;
}

/**
 * @public
 */
export interface UpdateSPICECapacityConfigurationResponse {
  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;
}

/**
 * @public
 */
export interface UpdateTemplateResponse {
  /**
   * The ID for the template.
   *
   * @public
   */
  TemplateId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) for the template.
   *
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ARN for the template, including the version information of the first version.
   *
   * @public
   */
  VersionArn?: string | undefined;

  /**
   * The creation status of the template.
   *
   * @public
   */
  CreationStatus?: ResourceStatus | undefined;

  /**
   * The HTTP status of the request.
   *
   * @public
   */
  Status?: number | undefined;

  /**
   * The Amazon Web Services request ID for this operation.
   *
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTemplateAliasRequest {
  /**
   * The ID of the Amazon Web Services account that contains the template alias that you're updating.
   *
   * @public
   */
  AwsAccountId: string | undefined;

  /**
   * The ID for the template.
   *
   * @public
   */
  TemplateId: string | undefined;

  /**
   * The alias of the template that you want to update. If you name a specific alias, you update the version that the alias points to. You
   * can specify the latest version of the template by providing the keyword `$LATEST` in the `AliasName` parameter. The keyword
   * `$PUBLISHED` doesn't apply to templates.
   *
   * @public
   */
  AliasName: string | undefined;

  /**
   * The version number of the template.
   *
   * @public
   */
  TemplateVersionNumber: number | undefined;
}
