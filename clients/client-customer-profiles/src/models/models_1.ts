// smithy-typescript generated code
import type {
  ActionType,
  Gender,
  IdentityResolutionJobStatus,
  IntentDomain,
  IntentType,
  LayoutType,
  LogicalOperator,
  PartyType,
  ProfileType,
  ReadinessStatus,
  RecommenderFilterStatus,
  RecommenderRecipeName,
  RecommenderSchemaStatus,
  RecommenderStatus,
  Scope,
  SegmentSubscriptionStatus,
  SegmentType,
  Statistic,
  Status,
  StatusReason,
  SubscriptionEvent,
  SubscriptionEventType,
  UploadJobStatus,
  WorkflowType,
} from "./enums";
import type {
  AdditionalSearchKey,
  AttributeDetails,
  AttributeValueItem,
  Conditions,
  DataStoreRequest,
  DataStoreResponse,
  DomainObjectTypeField,
  DomainReplicaDefinition,
  EngagementPreferences,
  EventTriggerCondition,
  EventTriggerLimits,
  EventTriggerSummaryItem,
  ExportingLocation,
  FlowDefinition,
  IntentConfig,
  IntentFilterDefinition,
  JobStats,
  ListIntegrationItem,
  MatchingRequest,
  MatchingResponse,
  ObjectTypeField,
  ObjectTypeKey,
  Profile,
  Readiness,
  Recommendation,
  RecommendationDiversityConfig,
  RecommenderConfig,
  RecommenderFilter,
  RecommenderPromotionalFilter,
  RecommenderSchemaField,
  RecommenderUpdate,
  RuleBasedMatchingRequest,
  RuleBasedMatchingResponse,
  ScheduleConfiguration,
} from "./models_0";

/**
 * @public
 */
export interface ListEventTriggersResponse {
  /**
   * <p>The list of Event Triggers.</p>
   * @public
   */
  Items?: EventTriggerSummaryItem[] | undefined;

  /**
   * <p>The pagination token from the previous call to ListEventTriggers.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIdentityResolutionJobsRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The token for the next set of results. Use the value returned in the previous
   * response in the next request to retrieve the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return per page.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Information about the Identity Resolution Job.</p>
 * @public
 */
export interface IdentityResolutionJob {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>The unique identifier of the Identity Resolution Job.</p>
   * @public
   */
  JobId?: string | undefined;

  /**
   * <p>The status of the Identity Resolution Job.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn
   *                off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are
   *                deleted.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to
   *                identify profiles that belong to the same matching group.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is
   *                merged. The Identity Resolution Job writes a message indicating the source of the problem.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message
   *                indicating the source of the problem.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status?: IdentityResolutionJobStatus | undefined;

  /**
   * <p>The timestamp of when the job was started or will be started.</p>
   * @public
   */
  JobStartTime?: Date | undefined;

  /**
   * <p>The timestamp of when the job was completed.</p>
   * @public
   */
  JobEndTime?: Date | undefined;

  /**
   * <p>Statistics about an Identity Resolution Job.</p>
   * @public
   */
  JobStats?: JobStats | undefined;

  /**
   * <p>The S3 location where the Identity Resolution Job writes result files.</p>
   * @public
   */
  ExportingLocation?: ExportingLocation | undefined;

  /**
   * <p>The error messages that are generated when the Identity Resolution Job runs.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface ListIdentityResolutionJobsResponse {
  /**
   * <p>A list of Identity Resolution Jobs.</p>
   * @public
   */
  IdentityResolutionJobsList?: IdentityResolutionJob[] | undefined;

  /**
   * <p>If there are additional results, this is the token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIntegrationsRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The pagination token from the previous ListIntegrations API call.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of objects returned per page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Boolean to indicate if hidden integration should be returned. Defaults to <code>False</code>.</p>
   * @public
   */
  IncludeHidden?: boolean | undefined;
}

/**
 * @public
 */
export interface ListIntegrationsResponse {
  /**
   * <p>The list of ListIntegrations instances.</p>
   * @public
   */
  Items?: ListIntegrationItem[] | undefined;

  /**
   * <p>The pagination token from the previous ListIntegrations API call.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIntentTypesRequest {
  /**
   * <p>The intent domain to return intent types for. If you don't specify a value, intent types for all intent domains are returned.</p>
   * @public
   */
  IntentDomain?: IntentDomain | undefined;

  /**
   * <p>The maximum number of results to return per page. The value must be between 10 and 100. The default value is 10.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next set of results. Use the value returned in the previous
   * response in the next request to retrieve the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Information about an intent type.</p>
 * @public
 */
export interface IntentTypeInfo {
  /**
   * <p>The intent type.</p>
   * @public
   */
  IntentType: IntentType | undefined;

  /**
   * <p>A description of the intent type.</p>
   * @public
   */
  Description: string | undefined;
}

/**
 * <p>The intent types that are available for an intent domain.</p>
 * @public
 */
export interface IntentTypeGroup {
  /**
   * <p>The intent domain.</p>
   * @public
   */
  IntentDomain: IntentDomain | undefined;

  /**
   * <p>The intent types that are available for the intent domain.</p>
   * @public
   */
  Types: IntentTypeInfo[] | undefined;
}

/**
 * @public
 */
export interface ListIntentTypesResponse {
  /**
   * <p>A list of intent types, grouped by intent domain.</p>
   * @public
   */
  Items: IntentTypeGroup[] | undefined;

  /**
   * <p>If there are additional results, this is the token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListObjectTypeAttributesRequest {
  /**
   * <p>The pagination token from the previous call. </p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of objects returned per page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The unique identifier of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;
}

/**
 * <p>Item that contains the attribute and when it was last updated.</p>
 * @public
 */
export interface ListObjectTypeAttributeItem {
  /**
   * <p>Name of the attribute.</p>
   * @public
   */
  AttributeName: string | undefined;

  /**
   * <p>When the attribute was last updated.</p>
   * @public
   */
  LastUpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListObjectTypeAttributesResponse {
  /**
   * <p>The items returned as part of the response.</p>
   * @public
   */
  Items?: ListObjectTypeAttributeItem[] | undefined;

  /**
   * <p>The pagination token from the previous call.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListObjectTypeAttributeValuesRequest {
  /**
   * <p>The pagination token from the previous call.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of objects returned per page. Valid Range: Minimum value of 1. Maximum value of 100. If not provided default as 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique name of the domain object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>The attribute name.</p>
   * @public
   */
  AttributeName: string | undefined;
}

/**
 * <p>Represents an item in the list of object type attribute values with its associated metadata.</p>
 * @public
 */
export interface ListObjectTypeAttributeValuesItem {
  /**
   * <p>The actual value of the object type attribute.</p>
   * @public
   */
  Value: string | undefined;

  /**
   * <p>The timestamp of when the object type attribute value was most recently updated.</p>
   * @public
   */
  LastUpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListObjectTypeAttributeValuesResponse {
  /**
   * <p>A list of unique attribute values sorted on the basis of LastUpdatedAt. </p>
   * @public
   */
  Items?: ListObjectTypeAttributeValuesItem[] | undefined;

  /**
   * <p>The pagination token from the previous call to call ListObjectTypeAttributeValues. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ProfileAttributeValuesRequest {
  /**
   * <p>The unique identifier of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The attribute name.</p>
   * @public
   */
  AttributeName: string | undefined;
}

/**
 * @public
 */
export interface ProfileAttributeValuesResponse {
  /**
   * <p>The name of the domain.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>The attribute name.</p>
   * @public
   */
  AttributeName?: string | undefined;

  /**
   * <p>The items returned as part of the response.</p>
   * @public
   */
  Items?: AttributeValueItem[] | undefined;

  /**
   * <p>The status code for the response.</p>
   * @public
   */
  StatusCode?: number | undefined;
}

/**
 * @public
 */
export interface ListProfileHistoryRecordsRequest {
  /**
   * <p>The unique name of the domain for which to return profile history records.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The identifier of the profile to be taken.</p>
   * @public
   */
  ProfileId: string | undefined;

  /**
   * <p>Applies a filter to include profile history records only with the specified <code>ObjectTypeName</code> value in the response.</p>
   * @public
   */
  ObjectTypeName?: string | undefined;

  /**
   * <p>The token for the next set of results. Use the value returned in the previous
   * response in the next request to retrieve the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return per page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Applies a filter to include profile history records only with the specified <code>ActionType</code> value in the response.</p>
   * @public
   */
  ActionType?: ActionType | undefined;

  /**
   * <p>Applies a filter to include profile history records only with the specified <code>PerformedBy</code> value in the response. The <code>PerformedBy</code> value can be the Amazon Resource Name (ARN) of the person or service principal who performed the action.</p>
   * @public
   */
  PerformedBy?: string | undefined;
}

/**
 * <p>Contains profile history record metadata.</p>
 * @public
 */
export interface ProfileHistoryRecord {
  /**
   * <p>The unique identifier of the profile history record.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>The timestamp of when the profile history record was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp of when the profile history record was last updated.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>The action type of the profile history record.</p>
   * @public
   */
  ActionType: ActionType | undefined;

  /**
   * <p>The unique identifier of the profile object generated by the service.</p>
   * @public
   */
  ProfileObjectUniqueKey?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the person or service principal who performed the action.</p>
   * @public
   */
  PerformedBy?: string | undefined;
}

/**
 * @public
 */
export interface ListProfileHistoryRecordsResponse {
  /**
   * <p>The list of profile history records.</p>
   * @public
   */
  ProfileHistoryRecords?: ProfileHistoryRecord[] | undefined;

  /**
   * <p>If there are additional results, this is the token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>The filter applied to <code>ListProfileObjects</code> response to include profile
 *          objects with the specified index values.</p>
 * @public
 */
export interface ObjectFilter {
  /**
   * <p>A searchable identifier of a profile object. The predefined keys you can use to search
   *          for <code>_asset</code> include: <code>_assetId</code>, <code>_assetName</code>, and
   *             <code>_serialNumber</code>. The predefined keys you can use to search for
   *             <code>_case</code> include: <code>_caseId</code>. The predefined keys you can use to
   *          search for <code>_order</code> include: <code>_orderId</code>.</p>
   * @public
   */
  KeyName: string | undefined;

  /**
   * <p>A list of key values.</p>
   * @public
   */
  Values: string[] | undefined;
}

/**
 * @public
 */
export interface ListProfileObjectsRequest {
  /**
   * <p>The pagination token from the previous call to ListProfileObjects.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of objects returned per page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>The unique identifier of a customer profile.</p>
   * @public
   */
  ProfileId: string | undefined;

  /**
   * <p>Applies a filter to the response to include profile objects with the specified index
   *          values.</p>
   * @public
   */
  ObjectFilter?: ObjectFilter | undefined;
}

/**
 * <p>A ProfileObject in a list of ProfileObjects.</p>
 * @public
 */
export interface ListProfileObjectsItem {
  /**
   * <p>Specifies the kind of object being added to a profile, such as
   *          "Salesforce-Account."</p>
   * @public
   */
  ObjectTypeName?: string | undefined;

  /**
   * <p>The unique identifier of the ProfileObject generated by the service.</p>
   * @public
   */
  ProfileObjectUniqueKey?: string | undefined;

  /**
   * <p>A JSON representation of a ProfileObject that belongs to a profile.</p>
   * @public
   */
  Object?: string | undefined;
}

/**
 * @public
 */
export interface ListProfileObjectsResponse {
  /**
   * <p>The list of ListProfileObject instances.</p>
   * @public
   */
  Items?: ListProfileObjectsItem[] | undefined;

  /**
   * <p>The pagination token from the previous call to ListProfileObjects.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListProfileObjectTypesRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>Identifies the next page of results to return.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of objects returned per page.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>A ProfileObjectType instance.</p>
 * @public
 */
export interface ListProfileObjectTypeItem {
  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>Description of the profile object type.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The timestamp of when the domain was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp of when the profile object type was most recently edited.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>The amount of profile object max count assigned to the object type.</p>
   * @public
   */
  MaxProfileObjectCount?: number | undefined;

  /**
   * <p>The amount of provisioned profile object max count available.</p>
   * @public
   */
  MaxAvailableProfileObjectCount?: number | undefined;

  /**
   * <p>An integer that determines the priority of this object type when data from multiple sources is ingested. Lower values take priority. Object types without a specified source priority default to the lowest priority.</p>
   * @public
   */
  SourcePriority?: number | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListProfileObjectTypesResponse {
  /**
   * <p>The list of ListProfileObjectTypes instances.</p>
   * @public
   */
  Items?: ListProfileObjectTypeItem[] | undefined;

  /**
   * <p>Identifies the next page of results to return.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListProfileObjectTypeTemplatesRequest {
  /**
   * <p>The pagination token from the previous ListObjectTypeTemplates API call.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of objects returned per page.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>A ProfileObjectTypeTemplate in a list of ProfileObjectTypeTemplates.</p>
 * @public
 */
export interface ListProfileObjectTypeTemplateItem {
  /**
   * <p>A unique identifier for the object template.</p>
   * @public
   */
  TemplateId?: string | undefined;

  /**
   * <p>The name of the source of the object template.</p>
   * @public
   */
  SourceName?: string | undefined;

  /**
   * <p>The source of the object template.</p>
   * @public
   */
  SourceObject?: string | undefined;
}

/**
 * @public
 */
export interface ListProfileObjectTypeTemplatesResponse {
  /**
   * <p>The list of ListProfileObjectType template instances.</p>
   * @public
   */
  Items?: ListProfileObjectTypeTemplateItem[] | undefined;

  /**
   * <p>The pagination token from the previous ListObjectTypeTemplates API call. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRecommenderFiltersRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The maximum number of recommender filters to return in the response. The default value is 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>A token received from a previous ListRecommenderFilters call to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Provides a summary of a recommender filter's configuration and current state.</p>
 * @public
 */
export interface RecommenderFilterSummary {
  /**
   * <p>The name of the recommender filter.</p>
   * @public
   */
  RecommenderFilterName?: string | undefined;

  /**
   * <p>The name of the recommender schema associated with this recommender filter.</p>
   * @public
   */
  RecommenderSchemaName?: string | undefined;

  /**
   * <p>The filter expression that defines which items to include or exclude from recommendations.</p>
   * @public
   */
  RecommenderFilterExpression?: string | undefined;

  /**
   * <p>The timestamp when the recommender filter was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>A description of the recommender filter's purpose and characteristics.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current operational status of the recommender filter.</p>
   * @public
   */
  Status?: RecommenderFilterStatus | undefined;

  /**
   * <p>If the recommender filter is in a failed state, provides the reason for the failure.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListRecommenderFiltersResponse {
  /**
   * <p>A token to retrieve the next page of results. Null if there are no more results to retrieve.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of recommender filters and their properties in the specified domain.</p>
   * @public
   */
  RecommenderFilters?: RecommenderFilterSummary[] | undefined;
}

/**
 * @public
 */
export interface ListRecommenderRecipesRequest {
  /**
   * <p>The maximum number of recommender recipes to return in the response. The default value is 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>A token received from a previous ListRecommenderRecipes call to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Defines the algorithm and approach used to generate recommendations.</p>
 * @public
 */
export interface RecommenderRecipe {
  /**
   * <p>The name of the recommender recipe.</p>
   * @public
   */
  name?: RecommenderRecipeName | undefined;

  /**
   * <p>A description of the recommender recipe's purpose and functionality.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface ListRecommenderRecipesResponse {
  /**
   * <p>A token to retrieve the next page of results. Null if there are no more results to retrieve.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of available recommender recipes and their properties.</p>
   * @public
   */
  RecommenderRecipes?: RecommenderRecipe[] | undefined;
}

/**
 * @public
 */
export interface ListRecommendersRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The maximum number of recommenders to return in the response. The default value is 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>A token received from a previous ListRecommenders call to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Provides a summary of a recommender's configuration and current state.</p>
 * @public
 */
export interface RecommenderSummary {
  /**
   * <p>The name of the recommender.</p>
   * @public
   */
  RecommenderName?: string | undefined;

  /**
   * <p>The name of the recipe used by this recommender.</p>
   * @public
   */
  RecipeName?: RecommenderRecipeName | undefined;

  /**
   * <p>The name of the recommender schema associated with this recommender.</p>
   * @public
   */
  RecommenderSchemaName?: string | undefined;

  /**
   * <p>The configuration settings applied to this recommender.</p>
   * @public
   */
  RecommenderConfig?: RecommenderConfig | undefined;

  /**
   * <p>The timestamp when the recommender was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>A description of the recommender's purpose and characteristics.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current operational status of the recommender.</p>
   * @public
   */
  Status?: RecommenderStatus | undefined;

  /**
   * <p>The timestamp of when the recommender was edited.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>If the recommender is in a failed state, provides the reason for the failure.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>Information about the most recent update performed on the recommender, including its status and timing.</p>
   * @public
   */
  LatestRecommenderUpdate?: RecommenderUpdate | undefined;
}

/**
 * @public
 */
export interface ListRecommendersResponse {
  /**
   * <p>A token to retrieve the next page of results. Null if there are no more results to retrieve.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of recommenders and their properties in the specified domain.</p>
   * @public
   */
  Recommenders?: RecommenderSummary[] | undefined;
}

/**
 * @public
 */
export interface ListRecommenderSchemasRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The maximum number of recommender schemas to return in the response. The default value is 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>A token received from a previous ListRecommenderSchemas call to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Provides a summary of a recommender schema's configuration and current state.</p>
 * @public
 */
export interface RecommenderSchemaSummary {
  /**
   * <p>The name of the recommender schema.</p>
   * @public
   */
  RecommenderSchemaName: string | undefined;

  /**
   * <p>A map of dataset type to column definitions included in the schema.</p>
   * @public
   */
  Fields: Record<string, RecommenderSchemaField[]> | undefined;

  /**
   * <p>The timestamp when the recommender schema was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The current operational status of the recommender schema.</p>
   * @public
   */
  Status: RecommenderSchemaStatus | undefined;
}

/**
 * @public
 */
export interface ListRecommenderSchemasResponse {
  /**
   * <p>A token to retrieve the next page of results. Null if there are no more results to retrieve.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of recommender schemas and their properties in the specified domain.</p>
   * @public
   */
  RecommenderSchemas?: RecommenderSchemaSummary[] | undefined;
}

/**
 * @public
 */
export interface ListRuleBasedMatchesRequest {
  /**
   * <p>The pagination token from the previous <code>ListRuleBasedMatches</code> API
   *          call.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of <code>MatchIds</code> returned per page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;
}

/**
 * @public
 */
export interface ListRuleBasedMatchesResponse {
  /**
   * <p>The list of <code>MatchIds</code> for the given domain.</p>
   * @public
   */
  MatchIds?: string[] | undefined;

  /**
   * <p>The pagination token from the previous <code>ListRuleBasedMatches</code> API
   *          call.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSegmentDefinitionsRequest {
  /**
   * <p>The unique identifier of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The maximum number of objects returned per page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token from the previous call. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Object holding the segment definition fields.</p>
 * @public
 */
export interface SegmentDefinitionItem {
  /**
   * <p>Name of the segment definition.</p>
   * @public
   */
  SegmentDefinitionName?: string | undefined;

  /**
   * <p>Display name of the segment definition.</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The description of the segment definition.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The arn of the segment definition.</p>
   * @public
   */
  SegmentDefinitionArn?: string | undefined;

  /**
   * <p>When the segment definition was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The tags belonging to the segment definition.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The segment type.</p>
   *          <p> Classic : Segments created using traditional SegmentGroup structure</p>
   *          <p> Enhanced : Segments created using SQL queries
   *       </p>
   * @public
   */
  SegmentType?: SegmentType | undefined;
}

/**
 * @public
 */
export interface ListSegmentDefinitionsResponse {
  /**
   * <p>The pagination token from the previous call.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>List of segment definitions.</p>
   * @public
   */
  Items?: SegmentDefinitionItem[] | undefined;
}

/**
 * @public
 */
export interface ListSegmentSubscriptionEventsRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique name of the segment definition. </p>
   * @public
   */
  SegmentDefinitionName: string | undefined;

  /**
   * <p>The maximum number of events to return per page. </p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token from the previous call to retrieve the next page of results. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Represents a single segment membership event. </p>
 * @public
 */
export interface SubscriptionEventItem {
  /**
   * <p>The unique identifier of a customer profile.</p>
   * @public
   */
  ProfileId?: string | undefined;

  /**
   * <p>The timestamp of when the membership change was detected. </p>
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * <p>The type of event that triggered the membership change. The following are valid values:
   *       </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>LIVE</b>: Real-time event triggered by a profile or
   *                calculated attribute change (Classic segments only). </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>SCHEDULE</b>: Event generated during a scheduled
   *                execution. </p>
   *             </li>
   *          </ul>
   * @public
   */
  EventType?: SubscriptionEventType | undefined;

  /**
   * <p>Whether the profile joined or left the segment. The following are valid values: </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>JOINED</b>: The profile joined the segment. </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>LEFT</b>: The profile left the segment. </p>
   *             </li>
   *          </ul>
   * @public
   */
  Event?: SubscriptionEvent | undefined;
}

/**
 * @public
 */
export interface ListSegmentSubscriptionEventsResponse {
  /**
   * <p>A list of segment membership events. </p>
   * @public
   */
  Events?: SubscriptionEventItem[] | undefined;

  /**
   * <p>The pagination token to use to retrieve the next page of results. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The ARN of the resource for which you want to view tags.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListUploadJobsRequest {
  /**
   * <p>The unique name of the domain to list upload jobs for. </p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The maximum number of upload jobs to return per page. </p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token from the previous call to retrieve the next page of results.
   *       </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>The summary information for an individual upload job. </p>
 * @public
 */
export interface UploadJobItem {
  /**
   * <p>The unique identifier of the upload job. </p>
   * @public
   */
  JobId?: string | undefined;

  /**
   * <p>The name of the upload job. </p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The current status of the upload job. </p>
   * @public
   */
  Status?: UploadJobStatus | undefined;

  /**
   * <p>The reason for the current status of the upload job. </p>
   * @public
   */
  StatusReason?: StatusReason | undefined;

  /**
   * <p>The timestamp when the upload job was created. </p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp when the upload job was completed. </p>
   * @public
   */
  CompletedAt?: Date | undefined;

  /**
   * <p>The expiry duration for the profiles ingested with the upload job. </p>
   * @public
   */
  DataExpiry?: number | undefined;
}

/**
 * @public
 */
export interface ListUploadJobsResponse {
  /**
   * <p>The pagination token to use to retrieve the next page of results. </p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The list of upload jobs for the specified domain. </p>
   * @public
   */
  Items?: UploadJobItem[] | undefined;
}

/**
 * @public
 */
export interface ListWorkflowsRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The type of workflow. The only supported value is APPFLOW_INTEGRATION.</p>
   * @public
   */
  WorkflowType?: WorkflowType | undefined;

  /**
   * <p>Status of workflow execution.</p>
   * @public
   */
  Status?: Status | undefined;

  /**
   * <p>Retrieve workflows started after timestamp.</p>
   * @public
   */
  QueryStartDate?: Date | undefined;

  /**
   * <p>Retrieve workflows ended after timestamp.</p>
   * @public
   */
  QueryEndDate?: Date | undefined;

  /**
   * <p>The token for the next set of results. Use the value returned in the previous
   * response in the next request to retrieve the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return per page.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>A workflow in list of workflows.</p>
 * @public
 */
export interface ListWorkflowsItem {
  /**
   * <p>The type of workflow. The only supported value is APPFLOW_INTEGRATION.</p>
   * @public
   */
  WorkflowType: WorkflowType | undefined;

  /**
   * <p>Unique identifier for the workflow.</p>
   * @public
   */
  WorkflowId: string | undefined;

  /**
   * <p>Status of workflow execution.</p>
   * @public
   */
  Status: Status | undefined;

  /**
   * <p>Description for workflow execution status.</p>
   * @public
   */
  StatusDescription: string | undefined;

  /**
   * <p>Creation timestamp for workflow.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>Last updated timestamp for workflow.</p>
   * @public
   */
  LastUpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListWorkflowsResponse {
  /**
   * <p>List containing workflow details.</p>
   * @public
   */
  Items?: ListWorkflowsItem[] | undefined;

  /**
   * <p>If there are additional results, this is the token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A duplicate customer profile that is to be merged into a main profile. </p>
 * @public
 */
export interface FieldSourceProfileIds {
  /**
   * <p>A unique identifier for the account number field to be merged. </p>
   * @public
   */
  AccountNumber?: string | undefined;

  /**
   * <p>A unique identifier for the additional information field to be merged.</p>
   * @public
   */
  AdditionalInformation?: string | undefined;

  /**
   * <p>A unique identifier for the party type field to be merged.</p>
   * @public
   */
  PartyType?: string | undefined;

  /**
   * <p>A unique identifier for the business name field to be merged.</p>
   * @public
   */
  BusinessName?: string | undefined;

  /**
   * <p>A unique identifier for the first name field to be merged.</p>
   * @public
   */
  FirstName?: string | undefined;

  /**
   * <p>A unique identifier for the middle name field to be merged.</p>
   * @public
   */
  MiddleName?: string | undefined;

  /**
   * <p>A unique identifier for the last name field to be merged.</p>
   * @public
   */
  LastName?: string | undefined;

  /**
   * <p>A unique identifier for the birthdate field to be merged.</p>
   * @public
   */
  BirthDate?: string | undefined;

  /**
   * <p>A unique identifier for the gender field to be merged.</p>
   * @public
   */
  Gender?: string | undefined;

  /**
   * <p>A unique identifier for the phone number field to be merged.</p>
   * @public
   */
  PhoneNumber?: string | undefined;

  /**
   * <p>A unique identifier for the mobile phone number field to be merged.</p>
   * @public
   */
  MobilePhoneNumber?: string | undefined;

  /**
   * <p>A unique identifier for the home phone number field to be merged.</p>
   * @public
   */
  HomePhoneNumber?: string | undefined;

  /**
   * <p>A unique identifier for the business phone number field to be merged.</p>
   * @public
   */
  BusinessPhoneNumber?: string | undefined;

  /**
   * <p>A unique identifier for the email address field to be merged.</p>
   * @public
   */
  EmailAddress?: string | undefined;

  /**
   * <p>A unique identifier for the personal email address field to be merged.</p>
   * @public
   */
  PersonalEmailAddress?: string | undefined;

  /**
   * <p>A unique identifier for the party type field to be merged.</p>
   * @public
   */
  BusinessEmailAddress?: string | undefined;

  /**
   * <p>A unique identifier for the party type field to be merged.</p>
   * @public
   */
  Address?: string | undefined;

  /**
   * <p>A unique identifier for the shipping address field to be merged.</p>
   * @public
   */
  ShippingAddress?: string | undefined;

  /**
   * <p>A unique identifier for the mailing address field to be merged.</p>
   * @public
   */
  MailingAddress?: string | undefined;

  /**
   * <p>A unique identifier for the billing type field to be merged.</p>
   * @public
   */
  BillingAddress?: string | undefined;

  /**
   * <p>A unique identifier for the attributes field to be merged.</p>
   * @public
   */
  Attributes?: Record<string, string> | undefined;

  /**
   * <p>A unique identifier for the profile type field to be merged.</p>
   * @public
   */
  ProfileType?: string | undefined;

  /**
   * <p>A unique identifier for the engagement preferences field to be merged.</p>
   * @public
   */
  EngagementPreferences?: string | undefined;
}

/**
 * @public
 */
export interface MergeProfilesRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The identifier of the profile to be taken.</p>
   * @public
   */
  MainProfileId: string | undefined;

  /**
   * <p>The identifier of the profile to be merged into MainProfileId.</p>
   * @public
   */
  ProfileIdsToBeMerged: string[] | undefined;

  /**
   * <p>The identifiers of the fields in the profile that has the information you want to apply
   *          to the merge. For example, say you want to merge EmailAddress from Profile1 into
   *          MainProfile. This would be the identifier of the EmailAddress field in Profile1. </p>
   * @public
   */
  FieldSourceProfileIds?: FieldSourceProfileIds | undefined;
}

/**
 * @public
 */
export interface MergeProfilesResponse {
  /**
   * <p>A message that indicates the merge request is complete.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface PutDomainObjectTypeRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique name of the domain object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>The description of the domain object type.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The customer provided KMS key used to encrypt this type of domain object.</p>
   * @public
   */
  EncryptionKey?: string | undefined;

  /**
   * <p>A map of field names to their corresponding domain object type field definitions.</p>
   * @public
   */
  Fields: Record<string, DomainObjectTypeField> | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutDomainObjectTypeResponse {
  /**
   * <p>The unique name of the domain object type.</p>
   * @public
   */
  ObjectTypeName?: string | undefined;

  /**
   * <p>The description of the domain object type.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The customer provided KMS key used to encrypt this type of domain object.</p>
   * @public
   */
  EncryptionKey?: string | undefined;

  /**
   * <p>A map of field names to their corresponding domain object type field definitions.</p>
   * @public
   */
  Fields?: Record<string, DomainObjectTypeField> | undefined;

  /**
   * <p>The timestamp of when the domain object type was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp of when the domain object type was most recently edited.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutIntegrationRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The URI of the S3 bucket or any other type of data source.</p>
   * @public
   */
  Uri?: string | undefined;

  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName?: string | undefined;

  /**
   * <p>A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event.
   * It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>,
   * <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.</p>
   * @public
   */
  ObjectTypeNames?: Record<string, string> | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The configuration that controls how Customer Profiles retrieves data from the
   *          source.</p>
   * @public
   */
  FlowDefinition?: FlowDefinition | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role. The Integration uses this role to make
   *          Customer Profiles requests on your behalf.</p>
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * <p>A list of unique names for active event triggers associated with the integration.</p>
   * @public
   */
  EventTriggerNames?: string[] | undefined;

  /**
   * <p>Specifies whether the integration applies to profile level data (associated with profiles) or domain level data (not associated with any specific profile). The default value is PROFILE.</p>
   * @public
   */
  Scope?: Scope | undefined;
}

/**
 * @public
 */
export interface PutIntegrationResponse {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The URI of the S3 bucket or any other type of data source.</p>
   * @public
   */
  Uri: string | undefined;

  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName?: string | undefined;

  /**
   * <p>The timestamp of when the domain was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp of when the domain was most recently edited.</p>
   * @public
   */
  LastUpdatedAt: Date | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event.
   * It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>,
   * <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.</p>
   * @public
   */
  ObjectTypeNames?: Record<string, string> | undefined;

  /**
   * <p>Unique identifier for the workflow.</p>
   * @public
   */
  WorkflowId?: string | undefined;

  /**
   * <p>Boolean that shows if the Flow that's associated with the Integration is created in
   *          Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in
   *          flowDefinition.</p>
   * @public
   */
  IsUnstructured?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role. The Integration uses this role to make
   *          Customer Profiles requests on your behalf.</p>
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * <p>A list of unique names for active event triggers associated with the integration. This
   *          list would be empty if no Event Trigger is associated with the integration.</p>
   * @public
   */
  EventTriggerNames?: string[] | undefined;

  /**
   * <p>Specifies whether the integration applies to profile level data (associated with profiles) or domain level data (not associated with any specific profile). The default value is PROFILE.</p>
   * @public
   */
  Scope?: Scope | undefined;
}

/**
 * @public
 */
export interface PutIntentDefinitionRequest {
  /**
   * <p>The unique name of the Customer Profiles domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The intent domain of the intent definition. The only supported value is <code>DEFAULT</code>.</p>
   * @public
   */
  IntentDomain: IntentDomain | undefined;

  /**
   * <p>A list of intent configurations. Each entry configures one intent type, and each intent type can appear at most once. At least one intent type must be enabled.</p>
   * @public
   */
  Intents: IntentConfig[] | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. You can specify tags only when you create the intent definition. If you specify tags when you update an existing intent definition, the operation returns a <code>BadRequestException</code>.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutIntentDefinitionResponse {
  /**
   * <p>The unique name of the Customer Profiles domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The intent domain of the intent definition.</p>
   * @public
   */
  IntentDomain: IntentDomain | undefined;

  /**
   * <p>The Amazon Resource Name of the intent definition.</p>
   * @public
   */
  IntentDefinitionArn: string | undefined;

  /**
   * <p>The intent configurations of the intent definition.</p>
   * @public
   */
  Intents: IntentConfig[] | undefined;

  /**
   * <p>The timestamp of when the intent definition was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp of when the intent definition was most recently updated.</p>
   * @public
   */
  LastUpdatedAt: Date | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutProfileObjectRequest {
  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>A string that is serialized from a JSON object.</p>
   * @public
   */
  Object: string | undefined;

  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;
}

/**
 * @public
 */
export interface PutProfileObjectResponse {
  /**
   * <p>The unique identifier of the profile object generated by the service.</p>
   * @public
   */
  ProfileObjectUniqueKey?: string | undefined;
}

/**
 * @public
 */
export interface PutProfileObjectTypeRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>Description of the profile object type.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>A unique identifier for the object template. For some attributes in the request, the
   *          service will use the default value from the object template when TemplateId is present. If
   *          these attributes are present in the request, the service may return a
   *             <code>BadRequestException</code>. These attributes include: AllowProfileCreation,
   *          SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is
   *          set to true when TemplateId is set, the service may return a
   *             <code>BadRequestException</code>.</p>
   * @public
   */
  TemplateId?: string | undefined;

  /**
   * <p>The number of days until the data in the object expires.</p>
   * @public
   */
  ExpirationDays?: number | undefined;

  /**
   * <p>The customer-provided key to encrypt the profile object that will be created in this
   *          profile object type.</p>
   * @public
   */
  EncryptionKey?: string | undefined;

  /**
   * <p>Indicates whether a profile should be created when data is received if one doesn’t exist
   *          for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation
   *          flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and
   *          associate this object with the profile. If it is set to <code>TRUE</code>, and if no match
   *          is found, then the service creates a new standard profile.</p>
   * @public
   */
  AllowProfileCreation?: boolean | undefined;

  /**
   * <p>The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.
   *       </p>
   * @public
   */
  SourceLastUpdatedTimestampFormat?: string | undefined;

  /**
   * <p>The amount of profile object max count assigned to the object type</p>
   * @public
   */
  MaxProfileObjectCount?: number | undefined;

  /**
   * <p>An integer that determines the priority of this object type when data from multiple sources is ingested. Lower values take priority. Object types without a specified source priority default to the lowest priority.</p>
   * @public
   */
  SourcePriority?: number | undefined;

  /**
   * <p>A map of the name and ObjectType field.</p>
   * @public
   */
  Fields?: Record<string, ObjectTypeField> | undefined;

  /**
   * <p>A list of unique keys that can be used to map data to the profile.</p>
   * @public
   */
  Keys?: Record<string, ObjectTypeKey[]> | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutProfileObjectTypeResponse {
  /**
   * <p>The name of the profile object type.</p>
   * @public
   */
  ObjectTypeName: string | undefined;

  /**
   * <p>Description of the profile object type.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>A unique identifier for the object template.</p>
   * @public
   */
  TemplateId?: string | undefined;

  /**
   * <p>The number of days until the data in the object expires.</p>
   * @public
   */
  ExpirationDays?: number | undefined;

  /**
   * <p>The customer-provided key to encrypt the profile object that will be created in this
   *          profile object type.</p>
   * @public
   */
  EncryptionKey?: string | undefined;

  /**
   * <p>Indicates whether a profile should be created when data is received if one doesn’t exist
   *          for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation
   *          flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and
   *          associate this object with the profile. If it is set to <code>TRUE</code>, and if no match
   *          is found, then the service creates a new standard profile.</p>
   * @public
   */
  AllowProfileCreation?: boolean | undefined;

  /**
   * <p>The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up in
   *          fields that were parsed using <a href="https://docs.oracle.com/javase/10/docs/api/java/text/SimpleDateFormat.html">SimpleDateFormat</a>. If you have <code>sourceLastUpdatedTimestamp</code> in your
   *          field, you must set up <code>sourceLastUpdatedTimestampFormat</code>.</p>
   * @public
   */
  SourceLastUpdatedTimestampFormat?: string | undefined;

  /**
   * <p>The amount of profile object max count assigned to the object type.</p>
   * @public
   */
  MaxProfileObjectCount?: number | undefined;

  /**
   * <p>The amount of provisioned profile object max count available.</p>
   * @public
   */
  MaxAvailableProfileObjectCount?: number | undefined;

  /**
   * <p>An integer that determines the priority of this object type when data from multiple sources is ingested. Lower values take priority. Object types without a specified source priority default to the lowest priority.</p>
   * @public
   */
  SourcePriority?: number | undefined;

  /**
   * <p>A map of the name and ObjectType field.</p>
   * @public
   */
  Fields?: Record<string, ObjectTypeField> | undefined;

  /**
   * <p>A list of unique keys that can be used to map data to the profile.</p>
   * @public
   */
  Keys?: Record<string, ObjectTypeKey[]> | undefined;

  /**
   * <p>The timestamp of when the domain was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp of when the domain was most recently edited.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutSegmentSubscriptionRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique name of the segment definition. </p>
   * @public
   */
  SegmentDefinitionName: string | undefined;

  /**
   * <p>The optional schedule configuration that controls how often membership snapshots are run.
   *          If not provided, the subscription defaults to a 24-hour interval. </p>
   * @public
   */
  ScheduleConfiguration?: ScheduleConfiguration | undefined;
}

/**
 * @public
 */
export interface PutSegmentSubscriptionResponse {
  /**
   * <p>The current lifecycle status of the subscription. The following are valid values: </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>STARTING</b>: Initial snapshot is in progress. </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>RUNNING</b>: Notifications are active and running.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>STOPPED</b>: Notifications have been stopped. </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>FAILED</b>: Notifications failed (for example, the
   *                Amazon Kinesis data stream became inaccessible). </p>
   *             </li>
   *          </ul>
   * @public
   */
  Status?: SegmentSubscriptionStatus | undefined;

  /**
   * <p>The schedule configuration for the subscription, if configured. </p>
   * @public
   */
  ScheduleConfiguration?: ScheduleConfiguration | undefined;

  /**
   * <p>The timestamp of when the subscription was started. </p>
   * @public
   */
  StartedAt?: Date | undefined;
}

/**
 * @public
 */
export interface SearchProfilesRequest {
  /**
   * <p>The pagination token from the previous SearchProfiles API call.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of objects returned per page.</p>
   *          <p>The default is 20 if this parameter is not included in the request.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId,
   *          _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId,
   *          _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId,
   *          _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId,
   *          _segmentUserId, _shopifyCustomerId, _shopifyOrderId.</p>
   * @public
   */
  KeyName: string | undefined;

  /**
   * <p>A list of key values.</p>
   * @public
   */
  Values: string[] | undefined;

  /**
   * <p>A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers
   *          of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code>
   *          and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s)
   *          pair). These additional search keys will be used in conjunction with the
   *             <code>LogicalOperator</code> and the required <code>KeyName</code> and
   *             <code>Values</code> parameters to search for profiles that satisfy the search criteria.
   *       </p>
   * @public
   */
  AdditionalSearchKeys?: AdditionalSearchKey[] | undefined;

  /**
   * <p>Relationship between all specified search keys that will be used to search for profiles.
   *          This includes the required <code>KeyName</code> and <code>Values</code> parameters as well
   *          as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p>
   *          <p>This parameter influences which profiles will be returned in the response in the
   *          following manner:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AND</code> - The response only includes profiles that match all of the
   *                search keys.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>OR</code> - The response includes profiles that match at least one of the
   *                search keys.</p>
   *             </li>
   *          </ul>
   *          <p>The <code>OR</code> relationship is the default behavior if this parameter is not
   *          included in the request.</p>
   * @public
   */
  LogicalOperator?: LogicalOperator | undefined;
}

/**
 * @public
 */
export interface SearchProfilesResponse {
  /**
   * <p>The list of Profiles matching the search criteria.</p>
   * @public
   */
  Items?: Profile[] | undefined;

  /**
   * <p>The pagination token from the previous SearchProfiles API call.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Configuration for metadata to include in recommendation responses.</p>
 * @public
 */
export interface RecommendationMetadata {
  /**
   * <p>A list of metadata column names from your Items dataset to include in the recommendation response.</p>
   * @public
   */
  Columns?: string[] | undefined;
}

/**
 * <p>The recommender used to generate the recommendations.</p>
 * @public
 */
export interface Recommender {
  /**
   * <p>The unique name of the recommender.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A list of filters to apply to the returned recommendations. Filters define criteria for including or excluding items from the recommendation results.</p>
   * @public
   */
  Filters?: RecommenderFilter[] | undefined;

  /**
   * <p>A list of promotional filters to apply to the recommendations. Promotional filters allow you to promote specific items within a configurable subset of recommendation results.</p>
   * @public
   */
  PromotionalFilters?: RecommenderPromotionalFilter[] | undefined;
}

/**
 * @public
 */
export interface SearchRecommendationsRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>A searchable identifier of a customer profile. You can use a predefined key, such as
   *          <code>_profileId</code>, <code>_phone</code>, or <code>_email</code>, or a custom-defined key.</p>
   * @public
   */
  KeyName: string | undefined;

  /**
   * <p>A list of key values. Provide one value for each field of the search key.</p>
   * @public
   */
  KeyValues: string[] | undefined;

  /**
   * <p>The recommender used to generate the recommendations.</p>
   * @public
   */
  Recommender: Recommender | undefined;

  /**
   * <p>A list of item IDs to rank for the user. Use this when you want to re-rank a specific set of items rather than getting recommendations from the full item catalog. Required for personalized-ranking use cases.</p>
   * @public
   */
  CandidateIds?: string[] | undefined;

  /**
   * <p>The contextual metadata used to provide dynamic runtime information to tailor recommendations.</p>
   * @public
   */
  Context?: Record<string, string> | undefined;

  /**
   * <p>Runtime diversity configuration for this request. Enables diversity-aware recommendations and optionally supplies values for placeholder-based diversity caps configured on the recommender.</p>
   * @public
   */
  Diversity?: RecommendationDiversityConfig | undefined;

  /**
   * <p>Configuration for metadata to include in recommendation responses.</p>
   * @public
   */
  Metadata?: RecommendationMetadata | undefined;

  /**
   * <p>The maximum number of recommendations to return. The default value is 5.</p>
   * @public
   */
  MaxRecommendations?: number | undefined;
}

/**
 * @public
 */
export interface SearchRecommendationsResponse {
  /**
   * <p>The unique identifier of the profile for which to retrieve recommendations.</p>
   * @public
   */
  ProfileId?: string | undefined;

  /**
   * <p>List of recommendations generated by the recommender.</p>
   * @public
   */
  Recommendations?: Recommendation[] | undefined;
}

/**
 * @public
 */
export interface StartRecommenderRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the recommender to start.</p>
   * @public
   */
  RecommenderName: string | undefined;
}

/**
 * @public
 */
export interface StartRecommenderResponse {}

/**
 * @public
 */
export interface StartUploadJobRequest {
  /**
   * <p>The unique name of the domain containing the upload job to start. </p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique identifier of the upload job to start. </p>
   * @public
   */
  JobId: string | undefined;
}

/**
 * @public
 */
export interface StartUploadJobResponse {}

/**
 * @public
 */
export interface StopRecommenderRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the recommender to stop.</p>
   * @public
   */
  RecommenderName: string | undefined;
}

/**
 * @public
 */
export interface StopRecommenderResponse {}

/**
 * @public
 */
export interface StopUploadJobRequest {
  /**
   * <p>The unique name of the domain containing the upload job to stop. </p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique identifier of the upload job to stop. </p>
   * @public
   */
  JobId: string | undefined;
}

/**
 * @public
 */
export interface StopUploadJobResponse {}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The ARN of the resource that you're adding tags to.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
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
   * <p>The ARN of the resource from which you are removing tags.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The list of tag keys to remove from the resource.</p>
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
export interface UpdateCalculatedAttributeDefinitionRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique name of the calculated attribute.</p>
   * @public
   */
  CalculatedAttributeName: string | undefined;

  /**
   * <p>The display name of the calculated attribute.</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The description of the calculated attribute.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The conditions including range, object count, and threshold for the calculated
   *          attribute.</p>
   * @public
   */
  Conditions?: Conditions | undefined;
}

/**
 * @public
 */
export interface UpdateCalculatedAttributeDefinitionResponse {
  /**
   * <p>The unique name of the calculated attribute.</p>
   * @public
   */
  CalculatedAttributeName?: string | undefined;

  /**
   * <p>The display name of the calculated attribute.</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The description of the calculated attribute.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The timestamp of when the calculated attribute definition was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp of when the calculated attribute definition was most recently
   *          edited.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>The aggregation operation to perform for the calculated attribute.</p>
   * @public
   */
  Statistic?: Statistic | undefined;

  /**
   * <p>The conditions including range, object count, and threshold for the calculated
   *          attribute.</p>
   * @public
   */
  Conditions?: Conditions | undefined;

  /**
   * <p>The mathematical expression and a list of attribute items specified in that
   *          expression.</p>
   * @public
   */
  AttributeDetails?: AttributeDetails | undefined;

  /**
   * <p>Whether historical data ingested before the Calculated Attribute was created should be
   *          included in calculations.</p>
   * @public
   */
  UseHistoricalData?: boolean | undefined;

  /**
   * <p>Status of the Calculated Attribute creation (whether all historical data has been
   *          indexed.)</p>
   * @public
   */
  Status?: ReadinessStatus | undefined;

  /**
   * <p>Information indicating if the Calculated Attribute is ready for use by confirming all
   *          historical data has been processed and reflected.</p>
   * @public
   */
  Readiness?: Readiness | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateDomainRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The default number of days until the data within the domain expires.</p>
   * @public
   */
  DefaultExpirationDays?: number | undefined;

  /**
   * <p>The default encryption key, which is an AWS managed key, is used when no specific type
   *          of encryption key is specified. It is used to encrypt all data before it is placed in
   *          permanent or semi-permanent storage. If specified as an empty string, it will clear any
   *          existing value.</p>
   * @public
   */
  DefaultEncryptionKey?: string | undefined;

  /**
   * <p>The URL of the SQS dead letter queue, which is used for reporting errors associated with
   *          ingesting data from third party applications. If specified as an empty string, it will
   *          clear any existing value. You must set up a policy on the DeadLetterQueue for the
   *          SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the
   *          DeadLetterQueue.</p>
   * @public
   */
  DeadLetterQueueUrl?: string | undefined;

  /**
   * <p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly
   * batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every
   * Saturday at 12AM UTC to detect duplicate profiles in your domains. </p>
   *          <p>After the Identity Resolution Job completes, use the
   * <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a>
   * API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from
   * S3.</p>
   * @public
   */
  Matching?: MatchingRequest | undefined;

  /**
   * <p>The process of matching duplicate profiles using the rule-Based matching. If
   *             <code>RuleBasedMatching</code> = true, Connect Customer Customer Profiles will start
   *          to match and merge your profiles according to your configuration in the
   *             <code>RuleBasedMatchingRequest</code>. You can use the <code>ListRuleBasedMatches</code>
   *          and <code>GetSimilarProfiles</code> API to return and review the results. Also, if you have
   *          configured <code>ExportingConfig</code> in the <code>RuleBasedMatchingRequest</code>, you
   *          can download the results from S3.</p>
   * @public
   */
  RuleBasedMatching?: RuleBasedMatchingRequest | undefined;

  /**
   * <p>Set to true to enabled data store for this domain.</p>
   * @public
   */
  DataStore?: DataStoreRequest | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateDomainResponse {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The default number of days until the data within the domain expires.</p>
   * @public
   */
  DefaultExpirationDays?: number | undefined;

  /**
   * <p>The default encryption key, which is an AWS managed key, is used when no specific type
   *          of encryption key is specified. It is used to encrypt all data before it is placed in
   *          permanent or semi-permanent storage.</p>
   * @public
   */
  DefaultEncryptionKey?: string | undefined;

  /**
   * <p>The URL of the SQS dead letter queue, which is used for reporting errors associated with
   *          ingesting data from third party applications.</p>
   * @public
   */
  DeadLetterQueueUrl?: string | undefined;

  /**
   * <p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly
   * batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every
   * Saturday at 12AM UTC to detect duplicate profiles in your domains. </p>
   *          <p>After the Identity Resolution Job completes, use the
   * <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a>
   * API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from
   * S3.</p>
   * @public
   */
  Matching?: MatchingResponse | undefined;

  /**
   * <p>The process of matching duplicate profiles using the rule-Based matching. If
   *             <code>RuleBasedMatching</code> = true, Connect Customer Customer Profiles will start
   *          to match and merge your profiles according to your configuration in the
   *             <code>RuleBasedMatchingRequest</code>. You can use the <code>ListRuleBasedMatches</code>
   *          and <code>GetSimilarProfiles</code> API to return and review the results. Also, if you have
   *          configured <code>ExportingConfig</code> in the <code>RuleBasedMatchingRequest</code>, you
   *          can download the results from S3.</p>
   * @public
   */
  RuleBasedMatching?: RuleBasedMatchingResponse | undefined;

  /**
   * <p>The data store.</p>
   * @public
   */
  DataStore?: DataStoreResponse | undefined;

  /**
   * <p>The timestamp of when the domain was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp of when the domain was most recently edited.</p>
   * @public
   */
  LastUpdatedAt: Date | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateDomainLayoutRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique name of the layout.</p>
   * @public
   */
  LayoutDefinitionName: string | undefined;

  /**
   * <p>The description of the layout</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The display name of the layout</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>If set to true for a layout, this layout will be used by default to view data. If set to
   *          false, then the layout will not be used by default, but it can be used to view data by
   *          explicitly selecting it in the console.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>The type of layout that can be used to view data under a Customer Profiles domain.</p>
   * @public
   */
  LayoutType?: LayoutType | undefined;

  /**
   * <p>A customizable layout that can be used to view data under a Customer Profiles domain.</p>
   * @public
   */
  Layout?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDomainLayoutResponse {
  /**
   * <p>The unique name of the layout.</p>
   * @public
   */
  LayoutDefinitionName?: string | undefined;

  /**
   * <p>The description of the layout</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The display name of the layout</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>If set to true for a layout, this layout will be used by default to view data. If set to
   *          false, then the layout will not be used by default, but it can be used to view data by
   *          explicitly selecting it in the console.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>The type of layout that can be used to view data under a Customer Profiles domain.</p>
   * @public
   */
  LayoutType?: LayoutType | undefined;

  /**
   * <p>A customizable layout that can be used to view data under a Customer Profiles domain.</p>
   * @public
   */
  Layout?: string | undefined;

  /**
   * <p>The version used to create layout.</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>The timestamp of when the layout was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp of when the layout was most recently updated.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateDomainReplicaDefinitionRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The replica Region of the definition to update.</p>
   * @public
   */
  Region: string | undefined;

  /**
   * <p>The URL of the SQS dead letter queue in the replica Region, which is used for reporting
   *          errors associated with ingesting data from third party applications. To remove the dead
   *          letter queue, specify an empty string.</p>
   * @public
   */
  DeadLetterQueueUrl: string | undefined;
}

/**
 * @public
 */
export interface UpdateDomainReplicaDefinitionResponse {
  /**
   * <p>The updated replica definition.</p>
   * @public
   */
  DomainReplicaDefinition: DomainReplicaDefinition | undefined;
}

/**
 * @public
 */
export interface UpdateEventTriggerRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique name of the event trigger.</p>
   * @public
   */
  EventTriggerName: string | undefined;

  /**
   * <p>The unique name of the object type.</p>
   * @public
   */
  ObjectTypeName?: string | undefined;

  /**
   * <p>The description of the event trigger.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>A list of conditions that determine when an event should trigger the destination.</p>
   * @public
   */
  EventTriggerConditions?: EventTriggerCondition[] | undefined;

  /**
   * <p>The destination is triggered only for profiles that meet the criteria of a segment
   *          definition.</p>
   * @public
   */
  SegmentFilter?: string | undefined;

  /**
   * <p>Defines a filter on the intents of a profile. When set, the destination is triggered only if the event trigger conditions are met and the profile's intents also meet this filter. The intent types used in the filter must be enabled in the intent definition of the domain.</p>
   * @public
   */
  IntentFilterDefinition?: IntentFilterDefinition | undefined;

  /**
   * <p>Defines limits controlling whether an event triggers the destination, based on ingestion
   *          latency and the number of invocations per profile over specific time periods.</p>
   * @public
   */
  EventTriggerLimits?: EventTriggerLimits | undefined;
}

/**
 * @public
 */
export interface UpdateEventTriggerResponse {
  /**
   * <p>The unique name of the event trigger.</p>
   * @public
   */
  EventTriggerName?: string | undefined;

  /**
   * <p>The unique name of the object type.</p>
   * @public
   */
  ObjectTypeName?: string | undefined;

  /**
   * <p>The description of the event trigger.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>A list of conditions that determine when an event should trigger the destination.</p>
   * @public
   */
  EventTriggerConditions?: EventTriggerCondition[] | undefined;

  /**
   * <p>The destination is triggered only for profiles that meet the criteria of a segment
   *          definition.</p>
   * @public
   */
  SegmentFilter?: string | undefined;

  /**
   * <p>The filter on the intents of a profile. The destination is triggered only for profiles whose intents meet this filter.</p>
   * @public
   */
  IntentFilterDefinition?: IntentFilterDefinition | undefined;

  /**
   * <p>Defines limits controlling whether an event triggers the destination, based on ingestion
   *          latency and the number of invocations per profile over specific time periods.</p>
   * @public
   */
  EventTriggerLimits?: EventTriggerLimits | undefined;

  /**
   * <p>The timestamp of when the event trigger was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp of when the event trigger was most recently updated.</p>
   * @public
   */
  LastUpdatedAt?: Date | undefined;

  /**
   * <p>An array of key-value pairs to apply to this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>Updates associated with the address properties of a customer profile.</p>
 * @public
 */
export interface UpdateAddress {
  /**
   * <p>The first line of a customer address.</p>
   * @public
   */
  Address1?: string | undefined;

  /**
   * <p>The second line of a customer address.</p>
   * @public
   */
  Address2?: string | undefined;

  /**
   * <p>The third line of a customer address.</p>
   * @public
   */
  Address3?: string | undefined;

  /**
   * <p>The fourth line of a customer address.</p>
   * @public
   */
  Address4?: string | undefined;

  /**
   * <p>The city in which a customer lives.</p>
   * @public
   */
  City?: string | undefined;

  /**
   * <p>The county in which a customer lives.</p>
   * @public
   */
  County?: string | undefined;

  /**
   * <p>The state in which a customer lives.</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>The province in which a customer lives.</p>
   * @public
   */
  Province?: string | undefined;

  /**
   * <p>The country in which a customer lives.</p>
   * @public
   */
  Country?: string | undefined;

  /**
   * <p>The postal code of a customer address.</p>
   * @public
   */
  PostalCode?: string | undefined;
}

/**
 * @public
 */
export interface UpdateProfileRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The unique identifier of a customer profile.</p>
   * @public
   */
  ProfileId: string | undefined;

  /**
   * <p>Any additional information relevant to the customer’s profile.</p>
   * @public
   */
  AdditionalInformation?: string | undefined;

  /**
   * <p>An account number that you have assigned to the customer.</p>
   * @public
   */
  AccountNumber?: string | undefined;

  /**
   * <p>The type of profile used to describe the customer.</p>
   *
   * @deprecated deprecated.
   * @public
   */
  PartyType?: PartyType | undefined;

  /**
   * <p>The name of the customer’s business.</p>
   * @public
   */
  BusinessName?: string | undefined;

  /**
   * <p>The customer’s first name.</p>
   * @public
   */
  FirstName?: string | undefined;

  /**
   * <p>The customer’s middle name.</p>
   * @public
   */
  MiddleName?: string | undefined;

  /**
   * <p>The customer’s last name.</p>
   * @public
   */
  LastName?: string | undefined;

  /**
   * <p>The customer’s birth date. </p>
   * @public
   */
  BirthDate?: string | undefined;

  /**
   * <p>The gender with which the customer identifies. </p>
   *
   * @deprecated deprecated.
   * @public
   */
  Gender?: Gender | undefined;

  /**
   * <p>The customer’s phone number, which has not been specified as a mobile, home, or business
   *          number. </p>
   * @public
   */
  PhoneNumber?: string | undefined;

  /**
   * <p>The customer’s mobile phone number.</p>
   * @public
   */
  MobilePhoneNumber?: string | undefined;

  /**
   * <p>The customer’s home phone number.</p>
   * @public
   */
  HomePhoneNumber?: string | undefined;

  /**
   * <p>The customer’s business phone number.</p>
   * @public
   */
  BusinessPhoneNumber?: string | undefined;

  /**
   * <p>The customer’s email address, which has not been specified as a personal or business
   *          address. </p>
   * @public
   */
  EmailAddress?: string | undefined;

  /**
   * <p>The customer’s personal email address.</p>
   * @public
   */
  PersonalEmailAddress?: string | undefined;

  /**
   * <p>The customer’s business email address.</p>
   * @public
   */
  BusinessEmailAddress?: string | undefined;

  /**
   * <p>A generic address associated with the customer that is not mailing, shipping, or
   *          billing.</p>
   * @public
   */
  Address?: UpdateAddress | undefined;

  /**
   * <p>The customer’s shipping address.</p>
   * @public
   */
  ShippingAddress?: UpdateAddress | undefined;

  /**
   * <p>The customer’s mailing address.</p>
   * @public
   */
  MailingAddress?: UpdateAddress | undefined;

  /**
   * <p>The customer’s billing address.</p>
   * @public
   */
  BillingAddress?: UpdateAddress | undefined;

  /**
   * <p>A key value pair of attributes of a customer profile.</p>
   * @public
   */
  Attributes?: Record<string, string> | undefined;

  /**
   * <p>An alternative to <code>PartyType</code> which accepts any string as input.</p>
   * @public
   */
  PartyTypeString?: string | undefined;

  /**
   * <p>An alternative to <code>Gender</code> which accepts any string as input.</p>
   * @public
   */
  GenderString?: string | undefined;

  /**
   * <p>Determines the type of the profile.</p>
   * @public
   */
  ProfileType?: ProfileType | undefined;

  /**
   * <p>Object that defines users preferred methods of engagement.</p>
   * @public
   */
  EngagementPreferences?: EngagementPreferences | undefined;
}

/**
 * @public
 */
export interface UpdateProfileResponse {
  /**
   * <p>The unique identifier of a customer profile.</p>
   * @public
   */
  ProfileId: string | undefined;
}

/**
 * @public
 */
export interface UpdateRecommenderRequest {
  /**
   * <p>The unique name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the recommender to update.</p>
   * @public
   */
  RecommenderName: string | undefined;

  /**
   * <p>The new description to assign to the recommender.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The new configuration settings to apply to the recommender, including updated parameters and settings that define its behavior.</p>
   * @public
   */
  RecommenderConfig?: RecommenderConfig | undefined;

  /**
   * <p>The name of a specific recommender version to activate as part of this update (for example, to roll back to a previously trained version).</p>
   * @public
   */
  RecommenderVersionName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateRecommenderResponse {
  /**
   * <p>The name of the recommender that was updated.</p>
   * @public
   */
  RecommenderName: string | undefined;
}
