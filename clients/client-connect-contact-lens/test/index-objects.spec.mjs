import {
  AccessDeniedException,
  AccessDeniedException$,
  AutomatedInteractionSummary$,
  AutomatedInteractionSummaryFailureCode,
  AutomatedInteractionSummaryStatus,
  Categories$,
  CategoriesAttributeAndCondition$,
  CategoriesAttributeFilter$,
  CategoryDetails$,
  CharacterOffsets$,
  ConnectContactLens,
  ConnectContactLensClient,
  ConnectContactLensServiceException,
  ExtractedInformation$,
  ExtractedInformationFailureCode,
  ExtractedInformationValue$,
  InputType,
  InteractionStage,
  InternalServiceException,
  InternalServiceException$,
  InvalidRequestException,
  InvalidRequestException$,
  IssueDetected$,
  ListRealtimeContactAnalysisSegments$,
  ListRealtimeContactAnalysisSegmentsCommand,
  ListRealtimeContactAnalysisSegmentsRequest$,
  ListRealtimeContactAnalysisSegmentsResponse$,
  paginateListRealtimeContactAnalysisSegments,
  PointOfInterest$,
  PostContactSummary$,
  PostContactSummaryFailureCode,
  PostContactSummaryStatus,
  RealtimeContactAnalysisSegment$,
  RealTimeContactAnalysisSegmentsFilter$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  SentimentValue,
  TagComparisonType,
  TagCondition$,
  ThrottlingException,
  ThrottlingException$,
  Transcript$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof ConnectContactLensClient === "function");
assert(typeof ConnectContactLens === "function");
// commands
assert(typeof ListRealtimeContactAnalysisSegmentsCommand === "function");
assert(typeof ListRealtimeContactAnalysisSegments$ === "object");
// structural schemas
assert(typeof AutomatedInteractionSummary$ === "object");
assert(typeof Categories$ === "object");
assert(typeof CategoriesAttributeAndCondition$ === "object");
assert(typeof CategoriesAttributeFilter$ === "object");
assert(typeof CategoryDetails$ === "object");
assert(typeof CharacterOffsets$ === "object");
assert(typeof ExtractedInformation$ === "object");
assert(typeof ExtractedInformationValue$ === "object");
assert(typeof IssueDetected$ === "object");
assert(typeof ListRealtimeContactAnalysisSegmentsRequest$ === "object");
assert(typeof ListRealtimeContactAnalysisSegmentsResponse$ === "object");
assert(typeof PointOfInterest$ === "object");
assert(typeof PostContactSummary$ === "object");
assert(typeof RealtimeContactAnalysisSegment$ === "object");
assert(typeof RealTimeContactAnalysisSegmentsFilter$ === "object");
assert(typeof TagCondition$ === "object");
assert(typeof Transcript$ === "object");
// enums
assert(typeof AutomatedInteractionSummaryFailureCode === "object");
assert(typeof AutomatedInteractionSummaryStatus === "object");
assert(typeof ExtractedInformationFailureCode === "object");
assert(typeof InputType === "object");
assert(typeof InteractionStage === "object");
assert(typeof PostContactSummaryFailureCode === "object");
assert(typeof PostContactSummaryStatus === "object");
assert(typeof SentimentValue === "object");
assert(typeof TagComparisonType === "object");
// errors
assert(AccessDeniedException.prototype instanceof ConnectContactLensServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(InternalServiceException.prototype instanceof ConnectContactLensServiceException);
assert(typeof InternalServiceException$ === "object");
assert(InvalidRequestException.prototype instanceof ConnectContactLensServiceException);
assert(typeof InvalidRequestException$ === "object");
assert(ResourceNotFoundException.prototype instanceof ConnectContactLensServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ThrottlingException.prototype instanceof ConnectContactLensServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ConnectContactLensServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListRealtimeContactAnalysisSegments === "function");
console.log(`ConnectContactLens index test passed.`);
