import {
  AccessDeniedException,
  AccessDeniedException$,
  ActionType,
  AdditionalSearchKey$,
  AddProfileKey$,
  AddProfileKeyCommand,
  AddProfileKeyRequest$,
  AddProfileKeyResponse$,
  Address$,
  AddressDimension$,
  AppflowIntegration$,
  AppflowIntegrationWorkflowAttributes$,
  AppflowIntegrationWorkflowMetrics$,
  AppflowIntegrationWorkflowStep$,
  AssociatedSegment$,
  AssociateStreamForSegments$,
  AssociateStreamForSegmentsCommand,
  AssociateStreamForSegmentsRequest$,
  AssociateStreamForSegmentsResponse$,
  AttributeDetails$,
  AttributeDimension$,
  AttributeDimensionType,
  AttributeItem$,
  AttributeMatchingModel,
  AttributeTypesSelector$,
  AttributeValueItem$,
  AutoMerging$,
  BadRequestException,
  BadRequestException$,
  Batch$,
  BatchGetCalculatedAttributeForProfile$,
  BatchGetCalculatedAttributeForProfileCommand,
  BatchGetCalculatedAttributeForProfileError$,
  BatchGetCalculatedAttributeForProfileRequest$,
  BatchGetCalculatedAttributeForProfileResponse$,
  BatchGetIntentForProfile$,
  BatchGetIntentForProfileCommand,
  BatchGetIntentForProfileRequest$,
  BatchGetIntentForProfileResponse$,
  BatchGetProfile$,
  BatchGetProfileCommand,
  BatchGetProfileError$,
  BatchGetProfileRequest$,
  BatchGetProfileResponse$,
  BatchPutProfileObject$,
  BatchPutProfileObjectCommand,
  BatchPutProfileObjectErrorItem$,
  BatchPutProfileObjectRequest$,
  BatchPutProfileObjectRequestItem$,
  BatchPutProfileObjectResponse$,
  BatchPutProfileObjectResponseItem$,
  CalculatedAttributeDimension$,
  CalculatedAttributeValue$,
  CatalogItem$,
  ComparisonOperator,
  ConditionOverrides$,
  Conditions$,
  ConflictException,
  ConflictException$,
  ConflictResolution$,
  ConflictResolvingModel,
  ConnectorOperator$,
  Consolidation$,
  ContactPreference$,
  ContactType,
  ContentType,
  CreateCalculatedAttributeDefinition$,
  CreateCalculatedAttributeDefinitionCommand,
  CreateCalculatedAttributeDefinitionRequest$,
  CreateCalculatedAttributeDefinitionResponse$,
  CreateDomain$,
  CreateDomainCommand,
  CreateDomainLayout$,
  CreateDomainLayoutCommand,
  CreateDomainLayoutRequest$,
  CreateDomainLayoutResponse$,
  CreateDomainReplicaDefinition$,
  CreateDomainReplicaDefinitionCommand,
  CreateDomainReplicaDefinitionRequest$,
  CreateDomainReplicaDefinitionResponse$,
  CreateDomainRequest$,
  CreateDomainResponse$,
  CreateEventStream$,
  CreateEventStreamCommand,
  CreateEventStreamRequest$,
  CreateEventStreamResponse$,
  CreateEventTrigger$,
  CreateEventTriggerCommand,
  CreateEventTriggerRequest$,
  CreateEventTriggerResponse$,
  CreateIntegrationWorkflow$,
  CreateIntegrationWorkflowCommand,
  CreateIntegrationWorkflowRequest$,
  CreateIntegrationWorkflowResponse$,
  CreateProfile$,
  CreateProfileCommand,
  CreateProfileRequest$,
  CreateProfileResponse$,
  CreateRecommender$,
  CreateRecommenderCommand,
  CreateRecommenderFilter$,
  CreateRecommenderFilterCommand,
  CreateRecommenderFilterRequest$,
  CreateRecommenderFilterResponse$,
  CreateRecommenderRequest$,
  CreateRecommenderResponse$,
  CreateRecommenderSchema$,
  CreateRecommenderSchemaCommand,
  CreateRecommenderSchemaRequest$,
  CreateRecommenderSchemaResponse$,
  CreateSegmentDefinition$,
  CreateSegmentDefinitionCommand,
  CreateSegmentDefinitionRequest$,
  CreateSegmentDefinitionResponse$,
  CreateSegmentEstimate$,
  CreateSegmentEstimateCommand,
  CreateSegmentEstimateRequest$,
  CreateSegmentEstimateResponse$,
  CreateSegmentSnapshot$,
  CreateSegmentSnapshotCommand,
  CreateSegmentSnapshotRequest$,
  CreateSegmentSnapshotResponse$,
  CreateUploadJob$,
  CreateUploadJobCommand,
  CreateUploadJobRequest$,
  CreateUploadJobResponse$,
  CustomerProfiles,
  CustomerProfilesClient,
  CustomerProfilesServiceException,
  DataFormat,
  DataPullMode,
  DataStoreRequest$,
  DataStoreResponse$,
  DateDimension$,
  DateDimensionType,
  DeleteCalculatedAttributeDefinition$,
  DeleteCalculatedAttributeDefinitionCommand,
  DeleteCalculatedAttributeDefinitionRequest$,
  DeleteCalculatedAttributeDefinitionResponse$,
  DeleteDomain$,
  DeleteDomainCommand,
  DeleteDomainLayout$,
  DeleteDomainLayoutCommand,
  DeleteDomainLayoutRequest$,
  DeleteDomainLayoutResponse$,
  DeleteDomainObjectType$,
  DeleteDomainObjectTypeCommand,
  DeleteDomainObjectTypeRequest$,
  DeleteDomainObjectTypeResponse$,
  DeleteDomainRequest$,
  DeleteDomainResponse$,
  DeleteEventStream$,
  DeleteEventStreamCommand,
  DeleteEventStreamRequest$,
  DeleteEventStreamResponse$,
  DeleteEventTrigger$,
  DeleteEventTriggerCommand,
  DeleteEventTriggerRequest$,
  DeleteEventTriggerResponse$,
  DeleteIntegration$,
  DeleteIntegrationCommand,
  DeleteIntegrationRequest$,
  DeleteIntegrationResponse$,
  DeleteIntentDefinition$,
  DeleteIntentDefinitionCommand,
  DeleteIntentDefinitionRequest$,
  DeleteIntentDefinitionResponse$,
  DeleteProfile$,
  DeleteProfileCommand,
  DeleteProfileKey$,
  DeleteProfileKeyCommand,
  DeleteProfileKeyRequest$,
  DeleteProfileKeyResponse$,
  DeleteProfileObject$,
  DeleteProfileObjectCommand,
  DeleteProfileObjectRequest$,
  DeleteProfileObjectResponse$,
  DeleteProfileObjectType$,
  DeleteProfileObjectTypeCommand,
  DeleteProfileObjectTypeRequest$,
  DeleteProfileObjectTypeResponse$,
  DeleteProfileRequest$,
  DeleteProfileResponse$,
  DeleteRecommender$,
  DeleteRecommenderCommand,
  DeleteRecommenderFilter$,
  DeleteRecommenderFilterCommand,
  DeleteRecommenderFilterRequest$,
  DeleteRecommenderFilterResponse$,
  DeleteRecommenderRequest$,
  DeleteRecommenderResponse$,
  DeleteRecommenderSchema$,
  DeleteRecommenderSchemaCommand,
  DeleteRecommenderSchemaRequest$,
  DeleteRecommenderSchemaResponse$,
  DeleteSegmentDefinition$,
  DeleteSegmentDefinitionCommand,
  DeleteSegmentDefinitionRequest$,
  DeleteSegmentDefinitionResponse$,
  DeleteSegmentSubscription$,
  DeleteSegmentSubscriptionCommand,
  DeleteSegmentSubscriptionRequest$,
  DeleteSegmentSubscriptionResponse$,
  DeleteWorkflow$,
  DeleteWorkflowCommand,
  DeleteWorkflowRequest$,
  DeleteWorkflowResponse$,
  DestinationSummary$,
  DetectedProfileObjectType$,
  DetectProfileObjectType$,
  DetectProfileObjectTypeCommand,
  DetectProfileObjectTypeRequest$,
  DetectProfileObjectTypeResponse$,
  Dimension$,
  DisassociateStreamForSegments$,
  DisassociateStreamForSegmentsCommand,
  DisassociateStreamForSegmentsRequest$,
  DisassociateStreamForSegmentsResponse$,
  DiversityCapType,
  DiversityColumn$,
  DiversityConfig$,
  DomainObjectTypeField$,
  DomainObjectTypesListItem$,
  DomainReplicaDefinition$,
  DomainStats$,
  EngagementPreferences$,
  EstimateStatus,
  EventParameters$,
  EventsConfig$,
  EventStreamDestinationDetails$,
  EventStreamDestinationStatus,
  EventStreamState,
  EventStreamSummary$,
  EventSubscriptionSegmentStatus,
  EventSubscriptionState,
  EventTriggerCondition$,
  EventTriggerDimension$,
  EventTriggerLimits$,
  EventTriggerLogicalOperator,
  EventTriggerSummaryItem$,
  ExportingConfig$,
  ExportingLocation$,
  ExtraLengthValueProfileDimension$,
  FeatureType,
  FieldContentType,
  FieldSourceProfileIds$,
  Filter$,
  FilterAttributeDimension$,
  FilterDimension$,
  FilterDimensionType,
  FilterGroup$,
  FlowDefinition$,
  FoundByKeyValue$,
  Gender,
  GetAutoMergingPreview$,
  GetAutoMergingPreviewCommand,
  GetAutoMergingPreviewRequest$,
  GetAutoMergingPreviewResponse$,
  GetCalculatedAttributeDefinition$,
  GetCalculatedAttributeDefinitionCommand,
  GetCalculatedAttributeDefinitionRequest$,
  GetCalculatedAttributeDefinitionResponse$,
  GetCalculatedAttributeForProfile$,
  GetCalculatedAttributeForProfileCommand,
  GetCalculatedAttributeForProfileRequest$,
  GetCalculatedAttributeForProfileResponse$,
  GetDomain$,
  GetDomainCommand,
  GetDomainLayout$,
  GetDomainLayoutCommand,
  GetDomainLayoutRequest$,
  GetDomainLayoutResponse$,
  GetDomainObjectType$,
  GetDomainObjectTypeCommand,
  GetDomainObjectTypeRequest$,
  GetDomainObjectTypeResponse$,
  GetDomainReplicaDefinition$,
  GetDomainReplicaDefinitionCommand,
  GetDomainReplicaDefinitionRequest$,
  GetDomainReplicaDefinitionResponse$,
  GetDomainRequest$,
  GetDomainResponse$,
  GetEventStream$,
  GetEventStreamCommand,
  GetEventStreamRequest$,
  GetEventStreamResponse$,
  GetEventTrigger$,
  GetEventTriggerCommand,
  GetEventTriggerRequest$,
  GetEventTriggerResponse$,
  GetIdentityResolutionJob$,
  GetIdentityResolutionJobCommand,
  GetIdentityResolutionJobRequest$,
  GetIdentityResolutionJobResponse$,
  GetIntegration$,
  GetIntegrationCommand,
  GetIntegrationRequest$,
  GetIntegrationResponse$,
  GetIntentDefinition$,
  GetIntentDefinitionCommand,
  GetIntentDefinitionRequest$,
  GetIntentDefinitionResponse$,
  GetMatches$,
  GetMatchesCommand,
  GetMatchesRequest$,
  GetMatchesResponse$,
  GetObjectTypeAttributeStatistics$,
  GetObjectTypeAttributeStatisticsCommand,
  GetObjectTypeAttributeStatisticsPercentiles$,
  GetObjectTypeAttributeStatisticsRequest$,
  GetObjectTypeAttributeStatisticsResponse$,
  GetObjectTypeAttributeStatisticsStats$,
  GetProfileHistoryRecord$,
  GetProfileHistoryRecordCommand,
  GetProfileHistoryRecordRequest$,
  GetProfileHistoryRecordResponse$,
  GetProfileObjectType$,
  GetProfileObjectTypeCommand,
  GetProfileObjectTypeRequest$,
  GetProfileObjectTypeResponse$,
  GetProfileObjectTypeTemplate$,
  GetProfileObjectTypeTemplateCommand,
  GetProfileObjectTypeTemplateRequest$,
  GetProfileObjectTypeTemplateResponse$,
  GetProfileRecommendations$,
  GetProfileRecommendationsCommand,
  GetProfileRecommendationsRequest$,
  GetProfileRecommendationsResponse$,
  GetRecommender$,
  GetRecommenderCommand,
  GetRecommenderFilter$,
  GetRecommenderFilterCommand,
  GetRecommenderFilterRequest$,
  GetRecommenderFilterResponse$,
  GetRecommenderRequest$,
  GetRecommenderResponse$,
  GetRecommenderSchema$,
  GetRecommenderSchemaCommand,
  GetRecommenderSchemaRequest$,
  GetRecommenderSchemaResponse$,
  GetSegmentDefinition$,
  GetSegmentDefinitionCommand,
  GetSegmentDefinitionRequest$,
  GetSegmentDefinitionResponse$,
  GetSegmentEstimate$,
  GetSegmentEstimateCommand,
  GetSegmentEstimateRequest$,
  GetSegmentEstimateResponse$,
  GetSegmentMembership$,
  GetSegmentMembershipCommand,
  GetSegmentMembershipRequest$,
  GetSegmentMembershipResponse$,
  GetSegmentSnapshot$,
  GetSegmentSnapshotCommand,
  GetSegmentSnapshotRequest$,
  GetSegmentSnapshotResponse$,
  GetSegmentSubscription$,
  GetSegmentSubscriptionCommand,
  GetSegmentSubscriptionRequest$,
  GetSegmentSubscriptionResponse$,
  GetSimilarProfiles$,
  GetSimilarProfilesCommand,
  GetSimilarProfilesRequest$,
  GetSimilarProfilesResponse$,
  GetStreamForSegments$,
  GetStreamForSegmentsCommand,
  GetStreamForSegmentsRequest$,
  GetStreamForSegmentsResponse$,
  GetUploadJob$,
  GetUploadJobCommand,
  GetUploadJobPath$,
  GetUploadJobPathCommand,
  GetUploadJobPathRequest$,
  GetUploadJobPathResponse$,
  GetUploadJobRequest$,
  GetUploadJobResponse$,
  GetWorkflow$,
  GetWorkflowCommand,
  GetWorkflowRequest$,
  GetWorkflowResponse$,
  GetWorkflowSteps$,
  GetWorkflowStepsCommand,
  GetWorkflowStepsRequest$,
  GetWorkflowStepsResponse$,
  Group$,
  IdentityResolutionJob$,
  IdentityResolutionJobStatus,
  Include,
  IncludeOptions,
  IncrementalPullConfig$,
  InferenceConfig$,
  IntegrationConfig$,
  Intent$,
  IntentConfig$,
  IntentDomain,
  IntentError$,
  IntentErrorCode,
  IntentFilterComparisonOperator,
  IntentFilterCondition$,
  IntentFilterDefinition$,
  IntentFilterGroup$,
  IntentResult$,
  IntentType,
  IntentTypeGroup$,
  IntentTypeInfo$,
  InternalServerException,
  InternalServerException$,
  JobSchedule$,
  JobScheduleDayOfTheWeek,
  JobStats$,
  LastSearchIntentConfig$,
  LayoutItem$,
  LayoutType,
  ListAccountIntegrations$,
  ListAccountIntegrationsCommand,
  ListAccountIntegrationsRequest$,
  ListAccountIntegrationsResponse$,
  ListCalculatedAttributeDefinitionItem$,
  ListCalculatedAttributeDefinitions$,
  ListCalculatedAttributeDefinitionsCommand,
  ListCalculatedAttributeDefinitionsRequest$,
  ListCalculatedAttributeDefinitionsResponse$,
  ListCalculatedAttributeForProfileItem$,
  ListCalculatedAttributesForProfile$,
  ListCalculatedAttributesForProfileCommand,
  ListCalculatedAttributesForProfileRequest$,
  ListCalculatedAttributesForProfileResponse$,
  ListDomainItem$,
  ListDomainLayouts$,
  ListDomainLayoutsCommand,
  ListDomainLayoutsRequest$,
  ListDomainLayoutsResponse$,
  ListDomainObjectTypes$,
  ListDomainObjectTypesCommand,
  ListDomainObjectTypesRequest$,
  ListDomainObjectTypesResponse$,
  ListDomainReplicaDefinitions$,
  ListDomainReplicaDefinitionsCommand,
  ListDomainReplicaDefinitionsRequest$,
  ListDomainReplicaDefinitionsResponse$,
  ListDomains$,
  ListDomainsCommand,
  ListDomainsRequest$,
  ListDomainsResponse$,
  ListEventStreams$,
  ListEventStreamsCommand,
  ListEventStreamsRequest$,
  ListEventStreamsResponse$,
  ListEventTriggers$,
  ListEventTriggersCommand,
  ListEventTriggersRequest$,
  ListEventTriggersResponse$,
  ListIdentityResolutionJobs$,
  ListIdentityResolutionJobsCommand,
  ListIdentityResolutionJobsRequest$,
  ListIdentityResolutionJobsResponse$,
  ListIntegrationItem$,
  ListIntegrations$,
  ListIntegrationsCommand,
  ListIntegrationsRequest$,
  ListIntegrationsResponse$,
  ListIntentTypes$,
  ListIntentTypesCommand,
  ListIntentTypesRequest$,
  ListIntentTypesResponse$,
  ListObjectTypeAttributeItem$,
  ListObjectTypeAttributes$,
  ListObjectTypeAttributesCommand,
  ListObjectTypeAttributesRequest$,
  ListObjectTypeAttributesResponse$,
  ListObjectTypeAttributeValues$,
  ListObjectTypeAttributeValuesCommand,
  ListObjectTypeAttributeValuesItem$,
  ListObjectTypeAttributeValuesRequest$,
  ListObjectTypeAttributeValuesResponse$,
  ListProfileAttributeValues$,
  ListProfileAttributeValuesCommand,
  ListProfileHistoryRecords$,
  ListProfileHistoryRecordsCommand,
  ListProfileHistoryRecordsRequest$,
  ListProfileHistoryRecordsResponse$,
  ListProfileObjects$,
  ListProfileObjectsCommand,
  ListProfileObjectsItem$,
  ListProfileObjectsRequest$,
  ListProfileObjectsResponse$,
  ListProfileObjectTypeItem$,
  ListProfileObjectTypes$,
  ListProfileObjectTypesCommand,
  ListProfileObjectTypesRequest$,
  ListProfileObjectTypesResponse$,
  ListProfileObjectTypeTemplateItem$,
  ListProfileObjectTypeTemplates$,
  ListProfileObjectTypeTemplatesCommand,
  ListProfileObjectTypeTemplatesRequest$,
  ListProfileObjectTypeTemplatesResponse$,
  ListRecommenderFilters$,
  ListRecommenderFiltersCommand,
  ListRecommenderFiltersRequest$,
  ListRecommenderFiltersResponse$,
  ListRecommenderRecipes$,
  ListRecommenderRecipesCommand,
  ListRecommenderRecipesRequest$,
  ListRecommenderRecipesResponse$,
  ListRecommenders$,
  ListRecommenderSchemas$,
  ListRecommenderSchemasCommand,
  ListRecommenderSchemasRequest$,
  ListRecommenderSchemasResponse$,
  ListRecommendersCommand,
  ListRecommendersRequest$,
  ListRecommendersResponse$,
  ListRuleBasedMatches$,
  ListRuleBasedMatchesCommand,
  ListRuleBasedMatchesRequest$,
  ListRuleBasedMatchesResponse$,
  ListSegmentDefinitions$,
  ListSegmentDefinitionsCommand,
  ListSegmentDefinitionsRequest$,
  ListSegmentDefinitionsResponse$,
  ListSegmentSubscriptionEvents$,
  ListSegmentSubscriptionEventsCommand,
  ListSegmentSubscriptionEventsRequest$,
  ListSegmentSubscriptionEventsResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  ListUploadJobs$,
  ListUploadJobsCommand,
  ListUploadJobsRequest$,
  ListUploadJobsResponse$,
  ListWorkflows$,
  ListWorkflowsCommand,
  ListWorkflowsItem$,
  ListWorkflowsRequest$,
  ListWorkflowsResponse$,
  LogicalOperator,
  MarketoConnectorOperator,
  MarketoSourceProperties$,
  MatchingRequest$,
  MatchingResponse$,
  MatchingRule$,
  MatchItem$,
  MatchType,
  MergeProfiles$,
  MergeProfilesCommand,
  MergeProfilesRequest$,
  MergeProfilesResponse$,
  MetadataConfig$,
  ObjectAttribute$,
  ObjectFilter$,
  ObjectTypeField$,
  ObjectTypeKey$,
  Operator,
  OperatorPropertiesKeys,
  paginateGetSimilarProfiles,
  paginateListDomainLayouts,
  paginateListDomainObjectTypes,
  paginateListDomainReplicaDefinitions,
  paginateListEventStreams,
  paginateListEventTriggers,
  paginateListIntentTypes,
  paginateListObjectTypeAttributes,
  paginateListRecommenderFilters,
  paginateListRecommenderRecipes,
  paginateListRecommenders,
  paginateListRecommenderSchemas,
  paginateListRuleBasedMatches,
  paginateListSegmentDefinitions,
  paginateListSegmentSubscriptionEvents,
  paginateListUploadJobs,
  PartyType,
  Period$,
  PeriodUnit,
  PriceSensitivityConfig$,
  Profile$,
  ProfileAttributes$,
  ProfileAttributeValuesRequest$,
  ProfileAttributeValuesResponse$,
  ProfileDimension$,
  ProfileHistoryRecord$,
  ProfileQueryFailures$,
  ProfileQueryResult$,
  ProfileType,
  ProfileTypeDimension$,
  ProfileTypeDimensionType,
  PutDomainObjectType$,
  PutDomainObjectTypeCommand,
  PutDomainObjectTypeRequest$,
  PutDomainObjectTypeResponse$,
  PutIntegration$,
  PutIntegrationCommand,
  PutIntegrationRequest$,
  PutIntegrationResponse$,
  PutIntentDefinition$,
  PutIntentDefinitionCommand,
  PutIntentDefinitionRequest$,
  PutIntentDefinitionResponse$,
  PutProfileObject$,
  PutProfileObjectCommand,
  PutProfileObjectRequest$,
  PutProfileObjectResponse$,
  PutProfileObjectType$,
  PutProfileObjectTypeCommand,
  PutProfileObjectTypeRequest$,
  PutProfileObjectTypeResponse$,
  PutSegmentSubscription$,
  PutSegmentSubscriptionCommand,
  PutSegmentSubscriptionRequest$,
  PutSegmentSubscriptionResponse$,
  QueryResult,
  Range$,
  RangeOverride$,
  RangeUnit,
  Readiness$,
  ReadinessStatus,
  Recommendation$,
  RecommendationDiversityConfig$,
  RecommendationMetadata$,
  Recommender$,
  RecommenderConfig$,
  RecommenderFilter$,
  RecommenderFilterStatus,
  RecommenderFilterSummary$,
  RecommenderPromotionalFilter$,
  RecommenderRecipe$,
  RecommenderRecipeName,
  RecommenderSchemaField$,
  RecommenderSchemaStatus,
  RecommenderSchemaSummary$,
  RecommenderStatus,
  RecommenderSummary$,
  RecommenderUpdate$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResultsSummary$,
  RuleBasedMatchingRequest$,
  RuleBasedMatchingResponse$,
  RuleBasedMatchingStatus,
  S3ConnectorOperator,
  S3ExportingConfig$,
  S3ExportingLocation$,
  S3SourceProperties$,
  SalesforceConnectorOperator,
  SalesforceSourceProperties$,
  ScheduleConfiguration$,
  ScheduleConfigurationUnit,
  ScheduledExecutions$,
  ScheduledTriggerProperties$,
  Scope,
  SearchProfiles$,
  SearchProfilesCommand,
  SearchProfilesRequest$,
  SearchProfilesResponse$,
  SearchRecommendations$,
  SearchRecommendationsCommand,
  SearchRecommendationsRequest$,
  SearchRecommendationsResponse$,
  SegmentDefinitionItem$,
  SegmentGroup$,
  SegmentGroupStructure$,
  SegmentSnapshotStatus,
  SegmentSort$,
  SegmentSortDataType,
  SegmentSortOrder,
  SegmentSubscriptionStatus,
  SegmentType,
  ServiceNowConnectorOperator,
  ServiceNowSourceProperties$,
  SortAttribute$,
  SortAttributeType,
  SourceConnectorProperties$,
  SourceConnectorType,
  SourceFlowConfig$,
  SourceSegment$,
  StandardIdentifier,
  StartRecommender$,
  StartRecommenderCommand,
  StartRecommenderRequest$,
  StartRecommenderResponse$,
  StartUploadJob$,
  StartUploadJobCommand,
  StartUploadJobRequest$,
  StartUploadJobResponse$,
  Statistic,
  Status,
  StatusReason,
  StopRecommender$,
  StopRecommenderCommand,
  StopRecommenderRequest$,
  StopRecommenderResponse$,
  StopUploadJob$,
  StopUploadJobCommand,
  StopUploadJobRequest$,
  StopUploadJobResponse$,
  StringDimensionType,
  SubscriptionEvent,
  SubscriptionEventItem$,
  SubscriptionEventType,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  Task$,
  TaskType,
  Threshold$,
  ThrottlingException,
  ThrottlingException$,
  TrainingMetricName,
  TrainingMetrics$,
  TriggerConfig$,
  TriggerProperties$,
  TriggerType,
  Type,
  Unit,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UpdateAddress$,
  UpdateCalculatedAttributeDefinition$,
  UpdateCalculatedAttributeDefinitionCommand,
  UpdateCalculatedAttributeDefinitionRequest$,
  UpdateCalculatedAttributeDefinitionResponse$,
  UpdateDomain$,
  UpdateDomainCommand,
  UpdateDomainLayout$,
  UpdateDomainLayoutCommand,
  UpdateDomainLayoutRequest$,
  UpdateDomainLayoutResponse$,
  UpdateDomainReplicaDefinition$,
  UpdateDomainReplicaDefinitionCommand,
  UpdateDomainReplicaDefinitionRequest$,
  UpdateDomainReplicaDefinitionResponse$,
  UpdateDomainRequest$,
  UpdateDomainResponse$,
  UpdateEventTrigger$,
  UpdateEventTriggerCommand,
  UpdateEventTriggerRequest$,
  UpdateEventTriggerResponse$,
  UpdateProfile$,
  UpdateProfileCommand,
  UpdateProfileRequest$,
  UpdateProfileResponse$,
  UpdateRecommender$,
  UpdateRecommenderCommand,
  UpdateRecommenderRequest$,
  UpdateRecommenderResponse$,
  UpgradeUpsellPropensityConfig$,
  UploadJobItem$,
  UploadJobStatus,
  ValueRange$,
  WebSessionSummaryConfig$,
  WorkflowAttributes$,
  WorkflowMetrics$,
  WorkflowStepItem$,
  WorkflowType,
  ZendeskConnectorOperator,
  ZendeskSourceProperties$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof CustomerProfilesClient === "function");
assert(typeof CustomerProfiles === "function");
// commands
assert(typeof AddProfileKeyCommand === "function");
assert(typeof AddProfileKey$ === "object");
assert(typeof AssociateStreamForSegmentsCommand === "function");
assert(typeof AssociateStreamForSegments$ === "object");
assert(typeof BatchGetCalculatedAttributeForProfileCommand === "function");
assert(typeof BatchGetCalculatedAttributeForProfile$ === "object");
assert(typeof BatchGetIntentForProfileCommand === "function");
assert(typeof BatchGetIntentForProfile$ === "object");
assert(typeof BatchGetProfileCommand === "function");
assert(typeof BatchGetProfile$ === "object");
assert(typeof BatchPutProfileObjectCommand === "function");
assert(typeof BatchPutProfileObject$ === "object");
assert(typeof CreateCalculatedAttributeDefinitionCommand === "function");
assert(typeof CreateCalculatedAttributeDefinition$ === "object");
assert(typeof CreateDomainCommand === "function");
assert(typeof CreateDomain$ === "object");
assert(typeof CreateDomainLayoutCommand === "function");
assert(typeof CreateDomainLayout$ === "object");
assert(typeof CreateDomainReplicaDefinitionCommand === "function");
assert(typeof CreateDomainReplicaDefinition$ === "object");
assert(typeof CreateEventStreamCommand === "function");
assert(typeof CreateEventStream$ === "object");
assert(typeof CreateEventTriggerCommand === "function");
assert(typeof CreateEventTrigger$ === "object");
assert(typeof CreateIntegrationWorkflowCommand === "function");
assert(typeof CreateIntegrationWorkflow$ === "object");
assert(typeof CreateProfileCommand === "function");
assert(typeof CreateProfile$ === "object");
assert(typeof CreateRecommenderCommand === "function");
assert(typeof CreateRecommender$ === "object");
assert(typeof CreateRecommenderFilterCommand === "function");
assert(typeof CreateRecommenderFilter$ === "object");
assert(typeof CreateRecommenderSchemaCommand === "function");
assert(typeof CreateRecommenderSchema$ === "object");
assert(typeof CreateSegmentDefinitionCommand === "function");
assert(typeof CreateSegmentDefinition$ === "object");
assert(typeof CreateSegmentEstimateCommand === "function");
assert(typeof CreateSegmentEstimate$ === "object");
assert(typeof CreateSegmentSnapshotCommand === "function");
assert(typeof CreateSegmentSnapshot$ === "object");
assert(typeof CreateUploadJobCommand === "function");
assert(typeof CreateUploadJob$ === "object");
assert(typeof DeleteCalculatedAttributeDefinitionCommand === "function");
assert(typeof DeleteCalculatedAttributeDefinition$ === "object");
assert(typeof DeleteDomainCommand === "function");
assert(typeof DeleteDomain$ === "object");
assert(typeof DeleteDomainLayoutCommand === "function");
assert(typeof DeleteDomainLayout$ === "object");
assert(typeof DeleteDomainObjectTypeCommand === "function");
assert(typeof DeleteDomainObjectType$ === "object");
assert(typeof DeleteEventStreamCommand === "function");
assert(typeof DeleteEventStream$ === "object");
assert(typeof DeleteEventTriggerCommand === "function");
assert(typeof DeleteEventTrigger$ === "object");
assert(typeof DeleteIntegrationCommand === "function");
assert(typeof DeleteIntegration$ === "object");
assert(typeof DeleteIntentDefinitionCommand === "function");
assert(typeof DeleteIntentDefinition$ === "object");
assert(typeof DeleteProfileCommand === "function");
assert(typeof DeleteProfile$ === "object");
assert(typeof DeleteProfileKeyCommand === "function");
assert(typeof DeleteProfileKey$ === "object");
assert(typeof DeleteProfileObjectCommand === "function");
assert(typeof DeleteProfileObject$ === "object");
assert(typeof DeleteProfileObjectTypeCommand === "function");
assert(typeof DeleteProfileObjectType$ === "object");
assert(typeof DeleteRecommenderCommand === "function");
assert(typeof DeleteRecommender$ === "object");
assert(typeof DeleteRecommenderFilterCommand === "function");
assert(typeof DeleteRecommenderFilter$ === "object");
assert(typeof DeleteRecommenderSchemaCommand === "function");
assert(typeof DeleteRecommenderSchema$ === "object");
assert(typeof DeleteSegmentDefinitionCommand === "function");
assert(typeof DeleteSegmentDefinition$ === "object");
assert(typeof DeleteSegmentSubscriptionCommand === "function");
assert(typeof DeleteSegmentSubscription$ === "object");
assert(typeof DeleteWorkflowCommand === "function");
assert(typeof DeleteWorkflow$ === "object");
assert(typeof DetectProfileObjectTypeCommand === "function");
assert(typeof DetectProfileObjectType$ === "object");
assert(typeof DisassociateStreamForSegmentsCommand === "function");
assert(typeof DisassociateStreamForSegments$ === "object");
assert(typeof GetAutoMergingPreviewCommand === "function");
assert(typeof GetAutoMergingPreview$ === "object");
assert(typeof GetCalculatedAttributeDefinitionCommand === "function");
assert(typeof GetCalculatedAttributeDefinition$ === "object");
assert(typeof GetCalculatedAttributeForProfileCommand === "function");
assert(typeof GetCalculatedAttributeForProfile$ === "object");
assert(typeof GetDomainCommand === "function");
assert(typeof GetDomain$ === "object");
assert(typeof GetDomainLayoutCommand === "function");
assert(typeof GetDomainLayout$ === "object");
assert(typeof GetDomainObjectTypeCommand === "function");
assert(typeof GetDomainObjectType$ === "object");
assert(typeof GetDomainReplicaDefinitionCommand === "function");
assert(typeof GetDomainReplicaDefinition$ === "object");
assert(typeof GetEventStreamCommand === "function");
assert(typeof GetEventStream$ === "object");
assert(typeof GetEventTriggerCommand === "function");
assert(typeof GetEventTrigger$ === "object");
assert(typeof GetIdentityResolutionJobCommand === "function");
assert(typeof GetIdentityResolutionJob$ === "object");
assert(typeof GetIntegrationCommand === "function");
assert(typeof GetIntegration$ === "object");
assert(typeof GetIntentDefinitionCommand === "function");
assert(typeof GetIntentDefinition$ === "object");
assert(typeof GetMatchesCommand === "function");
assert(typeof GetMatches$ === "object");
assert(typeof GetObjectTypeAttributeStatisticsCommand === "function");
assert(typeof GetObjectTypeAttributeStatistics$ === "object");
assert(typeof GetProfileHistoryRecordCommand === "function");
assert(typeof GetProfileHistoryRecord$ === "object");
assert(typeof GetProfileObjectTypeCommand === "function");
assert(typeof GetProfileObjectType$ === "object");
assert(typeof GetProfileObjectTypeTemplateCommand === "function");
assert(typeof GetProfileObjectTypeTemplate$ === "object");
assert(typeof GetProfileRecommendationsCommand === "function");
assert(typeof GetProfileRecommendations$ === "object");
assert(typeof GetRecommenderCommand === "function");
assert(typeof GetRecommender$ === "object");
assert(typeof GetRecommenderFilterCommand === "function");
assert(typeof GetRecommenderFilter$ === "object");
assert(typeof GetRecommenderSchemaCommand === "function");
assert(typeof GetRecommenderSchema$ === "object");
assert(typeof GetSegmentDefinitionCommand === "function");
assert(typeof GetSegmentDefinition$ === "object");
assert(typeof GetSegmentEstimateCommand === "function");
assert(typeof GetSegmentEstimate$ === "object");
assert(typeof GetSegmentMembershipCommand === "function");
assert(typeof GetSegmentMembership$ === "object");
assert(typeof GetSegmentSnapshotCommand === "function");
assert(typeof GetSegmentSnapshot$ === "object");
assert(typeof GetSegmentSubscriptionCommand === "function");
assert(typeof GetSegmentSubscription$ === "object");
assert(typeof GetSimilarProfilesCommand === "function");
assert(typeof GetSimilarProfiles$ === "object");
assert(typeof GetStreamForSegmentsCommand === "function");
assert(typeof GetStreamForSegments$ === "object");
assert(typeof GetUploadJobCommand === "function");
assert(typeof GetUploadJob$ === "object");
assert(typeof GetUploadJobPathCommand === "function");
assert(typeof GetUploadJobPath$ === "object");
assert(typeof GetWorkflowCommand === "function");
assert(typeof GetWorkflow$ === "object");
assert(typeof GetWorkflowStepsCommand === "function");
assert(typeof GetWorkflowSteps$ === "object");
assert(typeof ListAccountIntegrationsCommand === "function");
assert(typeof ListAccountIntegrations$ === "object");
assert(typeof ListCalculatedAttributeDefinitionsCommand === "function");
assert(typeof ListCalculatedAttributeDefinitions$ === "object");
assert(typeof ListCalculatedAttributesForProfileCommand === "function");
assert(typeof ListCalculatedAttributesForProfile$ === "object");
assert(typeof ListDomainLayoutsCommand === "function");
assert(typeof ListDomainLayouts$ === "object");
assert(typeof ListDomainObjectTypesCommand === "function");
assert(typeof ListDomainObjectTypes$ === "object");
assert(typeof ListDomainReplicaDefinitionsCommand === "function");
assert(typeof ListDomainReplicaDefinitions$ === "object");
assert(typeof ListDomainsCommand === "function");
assert(typeof ListDomains$ === "object");
assert(typeof ListEventStreamsCommand === "function");
assert(typeof ListEventStreams$ === "object");
assert(typeof ListEventTriggersCommand === "function");
assert(typeof ListEventTriggers$ === "object");
assert(typeof ListIdentityResolutionJobsCommand === "function");
assert(typeof ListIdentityResolutionJobs$ === "object");
assert(typeof ListIntegrationsCommand === "function");
assert(typeof ListIntegrations$ === "object");
assert(typeof ListIntentTypesCommand === "function");
assert(typeof ListIntentTypes$ === "object");
assert(typeof ListObjectTypeAttributesCommand === "function");
assert(typeof ListObjectTypeAttributes$ === "object");
assert(typeof ListObjectTypeAttributeValuesCommand === "function");
assert(typeof ListObjectTypeAttributeValues$ === "object");
assert(typeof ListProfileAttributeValuesCommand === "function");
assert(typeof ListProfileAttributeValues$ === "object");
assert(typeof ListProfileHistoryRecordsCommand === "function");
assert(typeof ListProfileHistoryRecords$ === "object");
assert(typeof ListProfileObjectsCommand === "function");
assert(typeof ListProfileObjects$ === "object");
assert(typeof ListProfileObjectTypesCommand === "function");
assert(typeof ListProfileObjectTypes$ === "object");
assert(typeof ListProfileObjectTypeTemplatesCommand === "function");
assert(typeof ListProfileObjectTypeTemplates$ === "object");
assert(typeof ListRecommenderFiltersCommand === "function");
assert(typeof ListRecommenderFilters$ === "object");
assert(typeof ListRecommenderRecipesCommand === "function");
assert(typeof ListRecommenderRecipes$ === "object");
assert(typeof ListRecommendersCommand === "function");
assert(typeof ListRecommenders$ === "object");
assert(typeof ListRecommenderSchemasCommand === "function");
assert(typeof ListRecommenderSchemas$ === "object");
assert(typeof ListRuleBasedMatchesCommand === "function");
assert(typeof ListRuleBasedMatches$ === "object");
assert(typeof ListSegmentDefinitionsCommand === "function");
assert(typeof ListSegmentDefinitions$ === "object");
assert(typeof ListSegmentSubscriptionEventsCommand === "function");
assert(typeof ListSegmentSubscriptionEvents$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof ListUploadJobsCommand === "function");
assert(typeof ListUploadJobs$ === "object");
assert(typeof ListWorkflowsCommand === "function");
assert(typeof ListWorkflows$ === "object");
assert(typeof MergeProfilesCommand === "function");
assert(typeof MergeProfiles$ === "object");
assert(typeof PutDomainObjectTypeCommand === "function");
assert(typeof PutDomainObjectType$ === "object");
assert(typeof PutIntegrationCommand === "function");
assert(typeof PutIntegration$ === "object");
assert(typeof PutIntentDefinitionCommand === "function");
assert(typeof PutIntentDefinition$ === "object");
assert(typeof PutProfileObjectCommand === "function");
assert(typeof PutProfileObject$ === "object");
assert(typeof PutProfileObjectTypeCommand === "function");
assert(typeof PutProfileObjectType$ === "object");
assert(typeof PutSegmentSubscriptionCommand === "function");
assert(typeof PutSegmentSubscription$ === "object");
assert(typeof SearchProfilesCommand === "function");
assert(typeof SearchProfiles$ === "object");
assert(typeof SearchRecommendationsCommand === "function");
assert(typeof SearchRecommendations$ === "object");
assert(typeof StartRecommenderCommand === "function");
assert(typeof StartRecommender$ === "object");
assert(typeof StartUploadJobCommand === "function");
assert(typeof StartUploadJob$ === "object");
assert(typeof StopRecommenderCommand === "function");
assert(typeof StopRecommender$ === "object");
assert(typeof StopUploadJobCommand === "function");
assert(typeof StopUploadJob$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateCalculatedAttributeDefinitionCommand === "function");
assert(typeof UpdateCalculatedAttributeDefinition$ === "object");
assert(typeof UpdateDomainCommand === "function");
assert(typeof UpdateDomain$ === "object");
assert(typeof UpdateDomainLayoutCommand === "function");
assert(typeof UpdateDomainLayout$ === "object");
assert(typeof UpdateDomainReplicaDefinitionCommand === "function");
assert(typeof UpdateDomainReplicaDefinition$ === "object");
assert(typeof UpdateEventTriggerCommand === "function");
assert(typeof UpdateEventTrigger$ === "object");
assert(typeof UpdateProfileCommand === "function");
assert(typeof UpdateProfile$ === "object");
assert(typeof UpdateRecommenderCommand === "function");
assert(typeof UpdateRecommender$ === "object");
// structural schemas
assert(typeof AdditionalSearchKey$ === "object");
assert(typeof AddProfileKeyRequest$ === "object");
assert(typeof AddProfileKeyResponse$ === "object");
assert(typeof Address$ === "object");
assert(typeof AddressDimension$ === "object");
assert(typeof AppflowIntegration$ === "object");
assert(typeof AppflowIntegrationWorkflowAttributes$ === "object");
assert(typeof AppflowIntegrationWorkflowMetrics$ === "object");
assert(typeof AppflowIntegrationWorkflowStep$ === "object");
assert(typeof AssociatedSegment$ === "object");
assert(typeof AssociateStreamForSegmentsRequest$ === "object");
assert(typeof AssociateStreamForSegmentsResponse$ === "object");
assert(typeof AttributeDetails$ === "object");
assert(typeof AttributeDimension$ === "object");
assert(typeof AttributeItem$ === "object");
assert(typeof AttributeTypesSelector$ === "object");
assert(typeof AttributeValueItem$ === "object");
assert(typeof AutoMerging$ === "object");
assert(typeof Batch$ === "object");
assert(typeof BatchGetCalculatedAttributeForProfileError$ === "object");
assert(typeof BatchGetCalculatedAttributeForProfileRequest$ === "object");
assert(typeof BatchGetCalculatedAttributeForProfileResponse$ === "object");
assert(typeof BatchGetIntentForProfileRequest$ === "object");
assert(typeof BatchGetIntentForProfileResponse$ === "object");
assert(typeof BatchGetProfileError$ === "object");
assert(typeof BatchGetProfileRequest$ === "object");
assert(typeof BatchGetProfileResponse$ === "object");
assert(typeof BatchPutProfileObjectErrorItem$ === "object");
assert(typeof BatchPutProfileObjectRequest$ === "object");
assert(typeof BatchPutProfileObjectRequestItem$ === "object");
assert(typeof BatchPutProfileObjectResponse$ === "object");
assert(typeof BatchPutProfileObjectResponseItem$ === "object");
assert(typeof CalculatedAttributeDimension$ === "object");
assert(typeof CalculatedAttributeValue$ === "object");
assert(typeof CatalogItem$ === "object");
assert(typeof ConditionOverrides$ === "object");
assert(typeof Conditions$ === "object");
assert(typeof ConflictResolution$ === "object");
assert(typeof ConnectorOperator$ === "object");
assert(typeof Consolidation$ === "object");
assert(typeof ContactPreference$ === "object");
assert(typeof CreateCalculatedAttributeDefinitionRequest$ === "object");
assert(typeof CreateCalculatedAttributeDefinitionResponse$ === "object");
assert(typeof CreateDomainLayoutRequest$ === "object");
assert(typeof CreateDomainLayoutResponse$ === "object");
assert(typeof CreateDomainReplicaDefinitionRequest$ === "object");
assert(typeof CreateDomainReplicaDefinitionResponse$ === "object");
assert(typeof CreateDomainRequest$ === "object");
assert(typeof CreateDomainResponse$ === "object");
assert(typeof CreateEventStreamRequest$ === "object");
assert(typeof CreateEventStreamResponse$ === "object");
assert(typeof CreateEventTriggerRequest$ === "object");
assert(typeof CreateEventTriggerResponse$ === "object");
assert(typeof CreateIntegrationWorkflowRequest$ === "object");
assert(typeof CreateIntegrationWorkflowResponse$ === "object");
assert(typeof CreateProfileRequest$ === "object");
assert(typeof CreateProfileResponse$ === "object");
assert(typeof CreateRecommenderFilterRequest$ === "object");
assert(typeof CreateRecommenderFilterResponse$ === "object");
assert(typeof CreateRecommenderRequest$ === "object");
assert(typeof CreateRecommenderResponse$ === "object");
assert(typeof CreateRecommenderSchemaRequest$ === "object");
assert(typeof CreateRecommenderSchemaResponse$ === "object");
assert(typeof CreateSegmentDefinitionRequest$ === "object");
assert(typeof CreateSegmentDefinitionResponse$ === "object");
assert(typeof CreateSegmentEstimateRequest$ === "object");
assert(typeof CreateSegmentEstimateResponse$ === "object");
assert(typeof CreateSegmentSnapshotRequest$ === "object");
assert(typeof CreateSegmentSnapshotResponse$ === "object");
assert(typeof CreateUploadJobRequest$ === "object");
assert(typeof CreateUploadJobResponse$ === "object");
assert(typeof DataStoreRequest$ === "object");
assert(typeof DataStoreResponse$ === "object");
assert(typeof DateDimension$ === "object");
assert(typeof DeleteCalculatedAttributeDefinitionRequest$ === "object");
assert(typeof DeleteCalculatedAttributeDefinitionResponse$ === "object");
assert(typeof DeleteDomainLayoutRequest$ === "object");
assert(typeof DeleteDomainLayoutResponse$ === "object");
assert(typeof DeleteDomainObjectTypeRequest$ === "object");
assert(typeof DeleteDomainObjectTypeResponse$ === "object");
assert(typeof DeleteDomainRequest$ === "object");
assert(typeof DeleteDomainResponse$ === "object");
assert(typeof DeleteEventStreamRequest$ === "object");
assert(typeof DeleteEventStreamResponse$ === "object");
assert(typeof DeleteEventTriggerRequest$ === "object");
assert(typeof DeleteEventTriggerResponse$ === "object");
assert(typeof DeleteIntegrationRequest$ === "object");
assert(typeof DeleteIntegrationResponse$ === "object");
assert(typeof DeleteIntentDefinitionRequest$ === "object");
assert(typeof DeleteIntentDefinitionResponse$ === "object");
assert(typeof DeleteProfileKeyRequest$ === "object");
assert(typeof DeleteProfileKeyResponse$ === "object");
assert(typeof DeleteProfileObjectRequest$ === "object");
assert(typeof DeleteProfileObjectResponse$ === "object");
assert(typeof DeleteProfileObjectTypeRequest$ === "object");
assert(typeof DeleteProfileObjectTypeResponse$ === "object");
assert(typeof DeleteProfileRequest$ === "object");
assert(typeof DeleteProfileResponse$ === "object");
assert(typeof DeleteRecommenderFilterRequest$ === "object");
assert(typeof DeleteRecommenderFilterResponse$ === "object");
assert(typeof DeleteRecommenderRequest$ === "object");
assert(typeof DeleteRecommenderResponse$ === "object");
assert(typeof DeleteRecommenderSchemaRequest$ === "object");
assert(typeof DeleteRecommenderSchemaResponse$ === "object");
assert(typeof DeleteSegmentDefinitionRequest$ === "object");
assert(typeof DeleteSegmentDefinitionResponse$ === "object");
assert(typeof DeleteSegmentSubscriptionRequest$ === "object");
assert(typeof DeleteSegmentSubscriptionResponse$ === "object");
assert(typeof DeleteWorkflowRequest$ === "object");
assert(typeof DeleteWorkflowResponse$ === "object");
assert(typeof DestinationSummary$ === "object");
assert(typeof DetectedProfileObjectType$ === "object");
assert(typeof DetectProfileObjectTypeRequest$ === "object");
assert(typeof DetectProfileObjectTypeResponse$ === "object");
assert(typeof Dimension$ === "object");
assert(typeof DisassociateStreamForSegmentsRequest$ === "object");
assert(typeof DisassociateStreamForSegmentsResponse$ === "object");
assert(typeof DiversityColumn$ === "object");
assert(typeof DiversityConfig$ === "object");
assert(typeof DomainObjectTypeField$ === "object");
assert(typeof DomainObjectTypesListItem$ === "object");
assert(typeof DomainReplicaDefinition$ === "object");
assert(typeof DomainStats$ === "object");
assert(typeof EngagementPreferences$ === "object");
assert(typeof EventParameters$ === "object");
assert(typeof EventsConfig$ === "object");
assert(typeof EventStreamDestinationDetails$ === "object");
assert(typeof EventStreamSummary$ === "object");
assert(typeof EventTriggerCondition$ === "object");
assert(typeof EventTriggerDimension$ === "object");
assert(typeof EventTriggerLimits$ === "object");
assert(typeof EventTriggerSummaryItem$ === "object");
assert(typeof ExportingConfig$ === "object");
assert(typeof ExportingLocation$ === "object");
assert(typeof ExtraLengthValueProfileDimension$ === "object");
assert(typeof FieldSourceProfileIds$ === "object");
assert(typeof Filter$ === "object");
assert(typeof FilterAttributeDimension$ === "object");
assert(typeof FilterDimension$ === "object");
assert(typeof FilterGroup$ === "object");
assert(typeof FlowDefinition$ === "object");
assert(typeof FoundByKeyValue$ === "object");
assert(typeof GetAutoMergingPreviewRequest$ === "object");
assert(typeof GetAutoMergingPreviewResponse$ === "object");
assert(typeof GetCalculatedAttributeDefinitionRequest$ === "object");
assert(typeof GetCalculatedAttributeDefinitionResponse$ === "object");
assert(typeof GetCalculatedAttributeForProfileRequest$ === "object");
assert(typeof GetCalculatedAttributeForProfileResponse$ === "object");
assert(typeof GetDomainLayoutRequest$ === "object");
assert(typeof GetDomainLayoutResponse$ === "object");
assert(typeof GetDomainObjectTypeRequest$ === "object");
assert(typeof GetDomainObjectTypeResponse$ === "object");
assert(typeof GetDomainReplicaDefinitionRequest$ === "object");
assert(typeof GetDomainReplicaDefinitionResponse$ === "object");
assert(typeof GetDomainRequest$ === "object");
assert(typeof GetDomainResponse$ === "object");
assert(typeof GetEventStreamRequest$ === "object");
assert(typeof GetEventStreamResponse$ === "object");
assert(typeof GetEventTriggerRequest$ === "object");
assert(typeof GetEventTriggerResponse$ === "object");
assert(typeof GetIdentityResolutionJobRequest$ === "object");
assert(typeof GetIdentityResolutionJobResponse$ === "object");
assert(typeof GetIntegrationRequest$ === "object");
assert(typeof GetIntegrationResponse$ === "object");
assert(typeof GetIntentDefinitionRequest$ === "object");
assert(typeof GetIntentDefinitionResponse$ === "object");
assert(typeof GetMatchesRequest$ === "object");
assert(typeof GetMatchesResponse$ === "object");
assert(typeof GetObjectTypeAttributeStatisticsPercentiles$ === "object");
assert(typeof GetObjectTypeAttributeStatisticsRequest$ === "object");
assert(typeof GetObjectTypeAttributeStatisticsResponse$ === "object");
assert(typeof GetObjectTypeAttributeStatisticsStats$ === "object");
assert(typeof GetProfileHistoryRecordRequest$ === "object");
assert(typeof GetProfileHistoryRecordResponse$ === "object");
assert(typeof GetProfileObjectTypeRequest$ === "object");
assert(typeof GetProfileObjectTypeResponse$ === "object");
assert(typeof GetProfileObjectTypeTemplateRequest$ === "object");
assert(typeof GetProfileObjectTypeTemplateResponse$ === "object");
assert(typeof GetProfileRecommendationsRequest$ === "object");
assert(typeof GetProfileRecommendationsResponse$ === "object");
assert(typeof GetRecommenderFilterRequest$ === "object");
assert(typeof GetRecommenderFilterResponse$ === "object");
assert(typeof GetRecommenderRequest$ === "object");
assert(typeof GetRecommenderResponse$ === "object");
assert(typeof GetRecommenderSchemaRequest$ === "object");
assert(typeof GetRecommenderSchemaResponse$ === "object");
assert(typeof GetSegmentDefinitionRequest$ === "object");
assert(typeof GetSegmentDefinitionResponse$ === "object");
assert(typeof GetSegmentEstimateRequest$ === "object");
assert(typeof GetSegmentEstimateResponse$ === "object");
assert(typeof GetSegmentMembershipRequest$ === "object");
assert(typeof GetSegmentMembershipResponse$ === "object");
assert(typeof GetSegmentSnapshotRequest$ === "object");
assert(typeof GetSegmentSnapshotResponse$ === "object");
assert(typeof GetSegmentSubscriptionRequest$ === "object");
assert(typeof GetSegmentSubscriptionResponse$ === "object");
assert(typeof GetSimilarProfilesRequest$ === "object");
assert(typeof GetSimilarProfilesResponse$ === "object");
assert(typeof GetStreamForSegmentsRequest$ === "object");
assert(typeof GetStreamForSegmentsResponse$ === "object");
assert(typeof GetUploadJobPathRequest$ === "object");
assert(typeof GetUploadJobPathResponse$ === "object");
assert(typeof GetUploadJobRequest$ === "object");
assert(typeof GetUploadJobResponse$ === "object");
assert(typeof GetWorkflowRequest$ === "object");
assert(typeof GetWorkflowResponse$ === "object");
assert(typeof GetWorkflowStepsRequest$ === "object");
assert(typeof GetWorkflowStepsResponse$ === "object");
assert(typeof Group$ === "object");
assert(typeof IdentityResolutionJob$ === "object");
assert(typeof IncrementalPullConfig$ === "object");
assert(typeof InferenceConfig$ === "object");
assert(typeof IntegrationConfig$ === "object");
assert(typeof Intent$ === "object");
assert(typeof IntentConfig$ === "object");
assert(typeof IntentError$ === "object");
assert(typeof IntentFilterCondition$ === "object");
assert(typeof IntentFilterDefinition$ === "object");
assert(typeof IntentFilterGroup$ === "object");
assert(typeof IntentResult$ === "object");
assert(typeof IntentTypeGroup$ === "object");
assert(typeof IntentTypeInfo$ === "object");
assert(typeof JobSchedule$ === "object");
assert(typeof JobStats$ === "object");
assert(typeof LastSearchIntentConfig$ === "object");
assert(typeof LayoutItem$ === "object");
assert(typeof ListAccountIntegrationsRequest$ === "object");
assert(typeof ListAccountIntegrationsResponse$ === "object");
assert(typeof ListCalculatedAttributeDefinitionItem$ === "object");
assert(typeof ListCalculatedAttributeDefinitionsRequest$ === "object");
assert(typeof ListCalculatedAttributeDefinitionsResponse$ === "object");
assert(typeof ListCalculatedAttributeForProfileItem$ === "object");
assert(typeof ListCalculatedAttributesForProfileRequest$ === "object");
assert(typeof ListCalculatedAttributesForProfileResponse$ === "object");
assert(typeof ListDomainItem$ === "object");
assert(typeof ListDomainLayoutsRequest$ === "object");
assert(typeof ListDomainLayoutsResponse$ === "object");
assert(typeof ListDomainObjectTypesRequest$ === "object");
assert(typeof ListDomainObjectTypesResponse$ === "object");
assert(typeof ListDomainReplicaDefinitionsRequest$ === "object");
assert(typeof ListDomainReplicaDefinitionsResponse$ === "object");
assert(typeof ListDomainsRequest$ === "object");
assert(typeof ListDomainsResponse$ === "object");
assert(typeof ListEventStreamsRequest$ === "object");
assert(typeof ListEventStreamsResponse$ === "object");
assert(typeof ListEventTriggersRequest$ === "object");
assert(typeof ListEventTriggersResponse$ === "object");
assert(typeof ListIdentityResolutionJobsRequest$ === "object");
assert(typeof ListIdentityResolutionJobsResponse$ === "object");
assert(typeof ListIntegrationItem$ === "object");
assert(typeof ListIntegrationsRequest$ === "object");
assert(typeof ListIntegrationsResponse$ === "object");
assert(typeof ListIntentTypesRequest$ === "object");
assert(typeof ListIntentTypesResponse$ === "object");
assert(typeof ListObjectTypeAttributeItem$ === "object");
assert(typeof ListObjectTypeAttributesRequest$ === "object");
assert(typeof ListObjectTypeAttributesResponse$ === "object");
assert(typeof ListObjectTypeAttributeValuesItem$ === "object");
assert(typeof ListObjectTypeAttributeValuesRequest$ === "object");
assert(typeof ListObjectTypeAttributeValuesResponse$ === "object");
assert(typeof ListProfileHistoryRecordsRequest$ === "object");
assert(typeof ListProfileHistoryRecordsResponse$ === "object");
assert(typeof ListProfileObjectsItem$ === "object");
assert(typeof ListProfileObjectsRequest$ === "object");
assert(typeof ListProfileObjectsResponse$ === "object");
assert(typeof ListProfileObjectTypeItem$ === "object");
assert(typeof ListProfileObjectTypesRequest$ === "object");
assert(typeof ListProfileObjectTypesResponse$ === "object");
assert(typeof ListProfileObjectTypeTemplateItem$ === "object");
assert(typeof ListProfileObjectTypeTemplatesRequest$ === "object");
assert(typeof ListProfileObjectTypeTemplatesResponse$ === "object");
assert(typeof ListRecommenderFiltersRequest$ === "object");
assert(typeof ListRecommenderFiltersResponse$ === "object");
assert(typeof ListRecommenderRecipesRequest$ === "object");
assert(typeof ListRecommenderRecipesResponse$ === "object");
assert(typeof ListRecommenderSchemasRequest$ === "object");
assert(typeof ListRecommenderSchemasResponse$ === "object");
assert(typeof ListRecommendersRequest$ === "object");
assert(typeof ListRecommendersResponse$ === "object");
assert(typeof ListRuleBasedMatchesRequest$ === "object");
assert(typeof ListRuleBasedMatchesResponse$ === "object");
assert(typeof ListSegmentDefinitionsRequest$ === "object");
assert(typeof ListSegmentDefinitionsResponse$ === "object");
assert(typeof ListSegmentSubscriptionEventsRequest$ === "object");
assert(typeof ListSegmentSubscriptionEventsResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof ListUploadJobsRequest$ === "object");
assert(typeof ListUploadJobsResponse$ === "object");
assert(typeof ListWorkflowsItem$ === "object");
assert(typeof ListWorkflowsRequest$ === "object");
assert(typeof ListWorkflowsResponse$ === "object");
assert(typeof MarketoSourceProperties$ === "object");
assert(typeof MatchingRequest$ === "object");
assert(typeof MatchingResponse$ === "object");
assert(typeof MatchingRule$ === "object");
assert(typeof MatchItem$ === "object");
assert(typeof MergeProfilesRequest$ === "object");
assert(typeof MergeProfilesResponse$ === "object");
assert(typeof MetadataConfig$ === "object");
assert(typeof ObjectAttribute$ === "object");
assert(typeof ObjectFilter$ === "object");
assert(typeof ObjectTypeField$ === "object");
assert(typeof ObjectTypeKey$ === "object");
assert(typeof Period$ === "object");
assert(typeof PriceSensitivityConfig$ === "object");
assert(typeof Profile$ === "object");
assert(typeof ProfileAttributes$ === "object");
assert(typeof ProfileAttributeValuesRequest$ === "object");
assert(typeof ProfileAttributeValuesResponse$ === "object");
assert(typeof ProfileDimension$ === "object");
assert(typeof ProfileHistoryRecord$ === "object");
assert(typeof ProfileQueryFailures$ === "object");
assert(typeof ProfileQueryResult$ === "object");
assert(typeof ProfileTypeDimension$ === "object");
assert(typeof PutDomainObjectTypeRequest$ === "object");
assert(typeof PutDomainObjectTypeResponse$ === "object");
assert(typeof PutIntegrationRequest$ === "object");
assert(typeof PutIntegrationResponse$ === "object");
assert(typeof PutIntentDefinitionRequest$ === "object");
assert(typeof PutIntentDefinitionResponse$ === "object");
assert(typeof PutProfileObjectRequest$ === "object");
assert(typeof PutProfileObjectResponse$ === "object");
assert(typeof PutProfileObjectTypeRequest$ === "object");
assert(typeof PutProfileObjectTypeResponse$ === "object");
assert(typeof PutSegmentSubscriptionRequest$ === "object");
assert(typeof PutSegmentSubscriptionResponse$ === "object");
assert(typeof Range$ === "object");
assert(typeof RangeOverride$ === "object");
assert(typeof Readiness$ === "object");
assert(typeof Recommendation$ === "object");
assert(typeof RecommendationDiversityConfig$ === "object");
assert(typeof RecommendationMetadata$ === "object");
assert(typeof Recommender$ === "object");
assert(typeof RecommenderConfig$ === "object");
assert(typeof RecommenderFilter$ === "object");
assert(typeof RecommenderFilterSummary$ === "object");
assert(typeof RecommenderPromotionalFilter$ === "object");
assert(typeof RecommenderRecipe$ === "object");
assert(typeof RecommenderSchemaField$ === "object");
assert(typeof RecommenderSchemaSummary$ === "object");
assert(typeof RecommenderSummary$ === "object");
assert(typeof RecommenderUpdate$ === "object");
assert(typeof ResultsSummary$ === "object");
assert(typeof RuleBasedMatchingRequest$ === "object");
assert(typeof RuleBasedMatchingResponse$ === "object");
assert(typeof S3ExportingConfig$ === "object");
assert(typeof S3ExportingLocation$ === "object");
assert(typeof S3SourceProperties$ === "object");
assert(typeof SalesforceSourceProperties$ === "object");
assert(typeof ScheduleConfiguration$ === "object");
assert(typeof ScheduledExecutions$ === "object");
assert(typeof ScheduledTriggerProperties$ === "object");
assert(typeof SearchProfilesRequest$ === "object");
assert(typeof SearchProfilesResponse$ === "object");
assert(typeof SearchRecommendationsRequest$ === "object");
assert(typeof SearchRecommendationsResponse$ === "object");
assert(typeof SegmentDefinitionItem$ === "object");
assert(typeof SegmentGroup$ === "object");
assert(typeof SegmentGroupStructure$ === "object");
assert(typeof SegmentSort$ === "object");
assert(typeof ServiceNowSourceProperties$ === "object");
assert(typeof SortAttribute$ === "object");
assert(typeof SourceConnectorProperties$ === "object");
assert(typeof SourceFlowConfig$ === "object");
assert(typeof SourceSegment$ === "object");
assert(typeof StartRecommenderRequest$ === "object");
assert(typeof StartRecommenderResponse$ === "object");
assert(typeof StartUploadJobRequest$ === "object");
assert(typeof StartUploadJobResponse$ === "object");
assert(typeof StopRecommenderRequest$ === "object");
assert(typeof StopRecommenderResponse$ === "object");
assert(typeof StopUploadJobRequest$ === "object");
assert(typeof StopUploadJobResponse$ === "object");
assert(typeof SubscriptionEventItem$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof Task$ === "object");
assert(typeof Threshold$ === "object");
assert(typeof TrainingMetrics$ === "object");
assert(typeof TriggerConfig$ === "object");
assert(typeof TriggerProperties$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UpdateAddress$ === "object");
assert(typeof UpdateCalculatedAttributeDefinitionRequest$ === "object");
assert(typeof UpdateCalculatedAttributeDefinitionResponse$ === "object");
assert(typeof UpdateDomainLayoutRequest$ === "object");
assert(typeof UpdateDomainLayoutResponse$ === "object");
assert(typeof UpdateDomainReplicaDefinitionRequest$ === "object");
assert(typeof UpdateDomainReplicaDefinitionResponse$ === "object");
assert(typeof UpdateDomainRequest$ === "object");
assert(typeof UpdateDomainResponse$ === "object");
assert(typeof UpdateEventTriggerRequest$ === "object");
assert(typeof UpdateEventTriggerResponse$ === "object");
assert(typeof UpdateProfileRequest$ === "object");
assert(typeof UpdateProfileResponse$ === "object");
assert(typeof UpdateRecommenderRequest$ === "object");
assert(typeof UpdateRecommenderResponse$ === "object");
assert(typeof UpgradeUpsellPropensityConfig$ === "object");
assert(typeof UploadJobItem$ === "object");
assert(typeof ValueRange$ === "object");
assert(typeof WebSessionSummaryConfig$ === "object");
assert(typeof WorkflowAttributes$ === "object");
assert(typeof WorkflowMetrics$ === "object");
assert(typeof WorkflowStepItem$ === "object");
assert(typeof ZendeskSourceProperties$ === "object");
// enums
assert(typeof ActionType === "object");
assert(typeof AttributeDimensionType === "object");
assert(typeof AttributeMatchingModel === "object");
assert(typeof ComparisonOperator === "object");
assert(typeof ConflictResolvingModel === "object");
assert(typeof ContactType === "object");
assert(typeof ContentType === "object");
assert(typeof DataFormat === "object");
assert(typeof DataPullMode === "object");
assert(typeof DateDimensionType === "object");
assert(typeof DiversityCapType === "object");
assert(typeof EstimateStatus === "object");
assert(typeof EventStreamDestinationStatus === "object");
assert(typeof EventStreamState === "object");
assert(typeof EventSubscriptionSegmentStatus === "object");
assert(typeof EventSubscriptionState === "object");
assert(typeof EventTriggerLogicalOperator === "object");
assert(typeof FeatureType === "object");
assert(typeof FieldContentType === "object");
assert(typeof FilterDimensionType === "object");
assert(typeof Gender === "object");
assert(typeof IdentityResolutionJobStatus === "object");
assert(typeof Include === "object");
assert(typeof IncludeOptions === "object");
assert(typeof IntentDomain === "object");
assert(typeof IntentErrorCode === "object");
assert(typeof IntentFilterComparisonOperator === "object");
assert(typeof IntentType === "object");
assert(typeof JobScheduleDayOfTheWeek === "object");
assert(typeof LayoutType === "object");
assert(typeof LogicalOperator === "object");
assert(typeof MarketoConnectorOperator === "object");
assert(typeof MatchType === "object");
assert(typeof Operator === "object");
assert(typeof OperatorPropertiesKeys === "object");
assert(typeof PartyType === "object");
assert(typeof PeriodUnit === "object");
assert(typeof ProfileType === "object");
assert(typeof ProfileTypeDimensionType === "object");
assert(typeof QueryResult === "object");
assert(typeof RangeUnit === "object");
assert(typeof ReadinessStatus === "object");
assert(typeof RecommenderFilterStatus === "object");
assert(typeof RecommenderRecipeName === "object");
assert(typeof RecommenderSchemaStatus === "object");
assert(typeof RecommenderStatus === "object");
assert(typeof RuleBasedMatchingStatus === "object");
assert(typeof S3ConnectorOperator === "object");
assert(typeof SalesforceConnectorOperator === "object");
assert(typeof ScheduleConfigurationUnit === "object");
assert(typeof Scope === "object");
assert(typeof SegmentSnapshotStatus === "object");
assert(typeof SegmentSortDataType === "object");
assert(typeof SegmentSortOrder === "object");
assert(typeof SegmentSubscriptionStatus === "object");
assert(typeof SegmentType === "object");
assert(typeof ServiceNowConnectorOperator === "object");
assert(typeof SortAttributeType === "object");
assert(typeof SourceConnectorType === "object");
assert(typeof StandardIdentifier === "object");
assert(typeof Statistic === "object");
assert(typeof Status === "object");
assert(typeof StatusReason === "object");
assert(typeof StringDimensionType === "object");
assert(typeof SubscriptionEvent === "object");
assert(typeof SubscriptionEventType === "object");
assert(typeof TaskType === "object");
assert(typeof TrainingMetricName === "object");
assert(typeof TriggerType === "object");
assert(typeof Type === "object");
assert(typeof Unit === "object");
assert(typeof UploadJobStatus === "object");
assert(typeof WorkflowType === "object");
assert(typeof ZendeskConnectorOperator === "object");
// errors
assert(AccessDeniedException.prototype instanceof CustomerProfilesServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(BadRequestException.prototype instanceof CustomerProfilesServiceException);
assert(typeof BadRequestException$ === "object");
assert(ConflictException.prototype instanceof CustomerProfilesServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof CustomerProfilesServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof CustomerProfilesServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ThrottlingException.prototype instanceof CustomerProfilesServiceException);
assert(typeof ThrottlingException$ === "object");
assert(CustomerProfilesServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateGetSimilarProfiles === "function");
assert(typeof paginateListDomainLayouts === "function");
assert(typeof paginateListDomainObjectTypes === "function");
assert(typeof paginateListDomainReplicaDefinitions === "function");
assert(typeof paginateListEventStreams === "function");
assert(typeof paginateListEventTriggers === "function");
assert(typeof paginateListIntentTypes === "function");
assert(typeof paginateListObjectTypeAttributes === "function");
assert(typeof paginateListRecommenderFilters === "function");
assert(typeof paginateListRecommenderRecipes === "function");
assert(typeof paginateListRecommenderSchemas === "function");
assert(typeof paginateListRecommenders === "function");
assert(typeof paginateListRuleBasedMatches === "function");
assert(typeof paginateListSegmentDefinitions === "function");
assert(typeof paginateListSegmentSubscriptionEvents === "function");
assert(typeof paginateListUploadJobs === "function");
console.log(`CustomerProfiles index test passed.`);
