// smithy-typescript generated code
import type {
  ActionType,
  AwsRegion,
  CaseAttachmentStatus,
  CaseStatus,
  ClosureCode,
  CommunicationType,
  CustomerType,
  EngagementType,
  ExecutionStatus,
  MembershipAccountRelationshipStatus,
  MembershipAccountRelationshipType,
  MembershipStatus,
  OptInFeatureName,
  PendingAction,
  ResolverType,
  SelfManagedCaseStatus,
  UsefulnessRating,
} from "./enums";

/**
 * @public
 */
export interface BatchGetMemberAccountDetailsRequest {
  /**
   * <p>Required element used in combination with BatchGetMemberAccountDetails to identify the membership ID to query. </p>
   * @public
   */
  membershipId: string | undefined;

  /**
   * <p>Optional element to query the membership relationship status to a provided list of account IDs.</p> <note> <p> AWS account ID's may appear less than 12 characters and need to be zero-prepended. An example would be <code>123123123</code> which is nine digits, and with zero-prepend would be <code>000123123123</code>. Not zero-prepending to 12 digits could result in errors. </p> </note>
   * @public
   */
  accountIds: string[] | undefined;
}

/**
 * <p/>
 * @public
 */
export interface GetMembershipAccountDetailError {
  /**
   * <p/>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p/>
   * @public
   */
  error: string | undefined;

  /**
   * <p/>
   * @public
   */
  message: string | undefined;
}

/**
 * <p/>
 * @public
 */
export interface GetMembershipAccountDetailItem {
  /**
   * <p/>
   * @public
   */
  accountId?: string | undefined;

  /**
   * <p/>
   * @public
   */
  relationshipStatus?: MembershipAccountRelationshipStatus | undefined;

  /**
   * <p/>
   * @public
   */
  relationshipType?: MembershipAccountRelationshipType | undefined;
}

/**
 * @public
 */
export interface BatchGetMemberAccountDetailsResponse {
  /**
   * <p>The response element providing responses for requests to GetMembershipAccountDetails.</p>
   * @public
   */
  items?: GetMembershipAccountDetailItem[] | undefined;

  /**
   * <p>The response element providing error messages for requests to GetMembershipAccountDetails.</p>
   * @public
   */
  errors?: GetMembershipAccountDetailError[] | undefined;
}

/**
 * <p/>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p/>
   * @public
   */
  name: string | undefined;

  /**
   * <p/>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface CancelMembershipRequest {
  /**
   * <p>The unique identifier of the membership to cancel.</p>
   * @public
   */
  membershipId: string | undefined;
}

/**
 * @public
 */
export interface CancelMembershipResponse {
  /**
   * <p>The unique identifier of the membership that was canceled.</p>
   * @public
   */
  membershipId: string | undefined;
}

/**
 * @public
 */
export interface CloseCaseRequest {
  /**
   * <p>Required element used in combination with CloseCase to identify the case ID to close.</p>
   * @public
   */
  caseId: string | undefined;
}

/**
 * @public
 */
export interface CloseCaseResponse {
  /**
   * <p>A response element providing responses for requests to CloseCase. This element responds <code>Closed </code> if successful. </p>
   * @public
   */
  caseStatus?: CaseStatus | undefined;

  /**
   * <p>A response element providing responses for requests to CloseCase. This element responds with the ISO-8601 formatted timestamp of the moment when the case was closed. </p>
   * @public
   */
  closedDate?: Date | undefined;
}

/**
 * <p/>
 * @public
 */
export interface ImpactedAwsRegion {
  /**
   * <p/>
   * @public
   */
  region: AwsRegion | undefined;
}

/**
 * <p/>
 * @public
 */
export interface ThreatActorIp {
  /**
   * <p/>
   * @public
   */
  ipAddress: string | undefined;

  /**
   * <p/>
   * @public
   */
  userAgent?: string | undefined;
}

/**
 * <p/>
 * @public
 */
export interface Watcher {
  /**
   * <p/>
   * @public
   */
  email: string | undefined;

  /**
   * <p/>
   * @public
   */
  name?: string | undefined;

  /**
   * <p/>
   * @public
   */
  jobTitle?: string | undefined;
}

/**
 * @public
 */
export interface CreateCaseRequest {
  /**
   * <note> <p>The <code>clientToken</code> field is an idempotency key used to ensure that repeated attempts for a single action will be ignored by the server during retries. A caller supplied unique ID (typically a UUID) should be provided. </p> </note>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Required element used in combination with CreateCase to identify the resolver type.</p>
   * @public
   */
  resolverType: ResolverType | undefined;

  /**
   * <p>Required element used in combination with CreateCase to provide a title for the new case.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>Required element used in combination with CreateCase</p> <p>to provide a description for the new case.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>Required element used in combination with CreateCase to provide an engagement type for the new cases. Available engagement types include Security Incident | Investigation </p>
   * @public
   */
  engagementType: EngagementType | undefined;

  /**
   * <p>Required element used in combination with CreateCase to provide an initial start date for the unauthorized activity. </p>
   * @public
   */
  reportedIncidentStartDate: Date | undefined;

  /**
   * <p>Required element used in combination with CreateCase to provide a list of impacted accounts.</p> <note> <p> AWS account ID's may appear less than 12 characters and need to be zero-prepended. An example would be <code>123123123</code> which is nine digits, and with zero-prepend would be <code>000123123123</code>. Not zero-prepending to 12 digits could result in errors. </p> </note>
   * @public
   */
  impactedAccounts: string[] | undefined;

  /**
   * <p>Required element used in combination with CreateCase to provide a list of entities to receive notifications for case updates. </p>
   * @public
   */
  watchers: Watcher[] | undefined;

  /**
   * <p>An optional element used in combination with CreateCase to provide a list of suspicious internet protocol addresses associated with unauthorized activity. </p>
   * @public
   */
  threatActorIpAddresses?: ThreatActorIp[] | undefined;

  /**
   * <p>An optional element used in combination with CreateCase to provide a list of services impacted.</p>
   * @public
   */
  impactedServices?: string[] | undefined;

  /**
   * <p>An optional element used in combination with CreateCase to provide a list of impacted regions.</p>
   * @public
   */
  impactedAwsRegions?: ImpactedAwsRegion[] | undefined;

  /**
   * <p>An optional element used in combination with CreateCase to add customer specified tags to a case.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCaseResponse {
  /**
   * <p>A response element providing responses for requests to CreateCase. This element responds with the case ID. </p>
   * @public
   */
  caseId: string | undefined;
}

/**
 * @public
 */
export interface CreateCaseCommentRequest {
  /**
   * <p>Required element used in combination with CreateCaseComment to specify a case ID.</p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <note> <p>The <code>clientToken</code> field is an idempotency key used to ensure that repeated attempts for a single action will be ignored by the server during retries. A caller supplied unique ID (typically a UUID) should be provided. </p> </note>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Required element used in combination with CreateCaseComment to add content for the new comment.</p>
   * @public
   */
  body: string | undefined;
}

/**
 * @public
 */
export interface CreateCaseCommentResponse {
  /**
   * <p>Response element indicating the new comment ID.</p>
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface GetCaseRequest {
  /**
   * <p>Required element for GetCase to identify the requested case ID.</p>
   * @public
   */
  caseId: string | undefined;
}

/**
 * <p/>
 * @public
 */
export interface CaseAttachmentAttributes {
  /**
   * <p/>
   * @public
   */
  attachmentId: string | undefined;

  /**
   * <p/>
   * @public
   */
  fileName: string | undefined;

  /**
   * <p/>
   * @public
   */
  attachmentStatus: CaseAttachmentStatus | undefined;

  /**
   * <p/>
   * @public
   */
  creator: string | undefined;

  /**
   * <p/>
   * @public
   */
  createdDate: Date | undefined;
}

/**
 * <p>Represents a single metadata entry associated with a case. Each entry consists of a key-value pair that provides additional contextual information about the case, such as classification tags, custom attributes, or system-generated properties. </p>
 * @public
 */
export interface CaseMetadataEntry {
  /**
   * <p>The identifier for the metadata field. This key uniquely identifies the type of metadata being stored, such as "severity", "category", or "assignee".</p>
   * @public
   */
  key: string | undefined;

  /**
   * <p>The value associated with the metadata key. This contains the actual data for the metadata field identified by the key.</p>
   * @public
   */
  value: string | undefined;
}

/**
 * @public
 */
export interface GetCaseResponse {
  /**
   * <p>Response element for GetCase that provides the case title.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Response element for GetCase that provides the case ARN</p>
   * @public
   */
  caseArn?: string | undefined;

  /**
   * <p>Response element for GetCase that provides contents of the case description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Response element for GetCase that provides the case status. Options for statuses include <code>Submitted | Detection and Analysis | Eradication, Containment and Recovery | Post-Incident Activities | Closed </code> </p>
   * @public
   */
  caseStatus?: CaseStatus | undefined;

  /**
   * <p>Response element for GetCase that provides the engagement type. Options for engagement type include <code>Active Security Event | Investigations</code> </p>
   * @public
   */
  engagementType?: EngagementType | undefined;

  /**
   * <p>Response element for GetCase that provides the customer provided incident start date.</p>
   * @public
   */
  reportedIncidentStartDate?: Date | undefined;

  /**
   * <p>Response element for GetCase that provides the actual incident start date as identified by data analysis during the investigation. </p>
   * @public
   */
  actualIncidentStartDate?: Date | undefined;

  /**
   * <p>Response element for GetCase that provides the impacted regions.</p>
   * @public
   */
  impactedAwsRegions?: ImpactedAwsRegion[] | undefined;

  /**
   * <p>Response element for GetCase that provides a list of suspicious IP addresses associated with unauthorized activity. </p>
   * @public
   */
  threatActorIpAddresses?: ThreatActorIp[] | undefined;

  /**
   * <p>Response element for GetCase that identifies the case is waiting on customer input.</p>
   * @public
   */
  pendingAction?: PendingAction | undefined;

  /**
   * <p>Response element for GetCase that provides a list of impacted accounts.</p>
   * @public
   */
  impactedAccounts?: string[] | undefined;

  /**
   * <p>Response element for GetCase that provides a list of Watchers added to the case.</p>
   * @public
   */
  watchers?: Watcher[] | undefined;

  /**
   * <p>Response element for GetCase that provides the date the case was created.</p>
   * @public
   */
  createdDate?: Date | undefined;

  /**
   * <p>Response element for GetCase that provides the date a case was last modified.</p>
   * @public
   */
  lastUpdatedDate?: Date | undefined;

  /**
   * <p>Response element for GetCase that provides the summary code for why a case was closed.</p>
   * @public
   */
  closureCode?: ClosureCode | undefined;

  /**
   * <p>Response element for GetCase that provides the current resolver types.</p>
   * @public
   */
  resolverType?: ResolverType | undefined;

  /**
   * <p>Response element for GetCase that provides a list of impacted services.</p>
   * @public
   */
  impactedServices?: string[] | undefined;

  /**
   * <p>Response element for GetCase that provides a list of current case attachments.</p>
   * @public
   */
  caseAttachments?: CaseAttachmentAttributes[] | undefined;

  /**
   * <p>Response element for GetCase that provides the date a specified case was closed.</p>
   * @public
   */
  closedDate?: Date | undefined;

  /**
   * <p>Case response metadata</p>
   * @public
   */
  caseMetadata?: CaseMetadataEntry[] | undefined;
}

/**
 * @public
 */
export interface GetCaseAttachmentDownloadUrlRequest {
  /**
   * <p>Required element for GetCaseAttachmentDownloadUrl to identify the case ID for downloading an attachment from. </p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>Required element for GetCaseAttachmentDownloadUrl to identify the attachment ID for downloading an attachment. </p>
   * @public
   */
  attachmentId: string | undefined;
}

/**
 * @public
 */
export interface GetCaseAttachmentDownloadUrlResponse {
  /**
   * <p>Response element providing the Amazon S3 presigned URL to download an attachment.</p>
   * @public
   */
  attachmentPresignedUrl: string | undefined;
}

/**
 * @public
 */
export interface GetCaseAttachmentUploadUrlRequest {
  /**
   * <p>Required element for GetCaseAttachmentUploadUrl to identify the case ID for uploading an attachment. </p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>Required element for GetCaseAttachmentUploadUrl to identify the file name of the attachment to upload. </p>
   * @public
   */
  fileName: string | undefined;

  /**
   * <p>Required element for GetCaseAttachmentUploadUrl to identify the size of the file attachment.</p>
   * @public
   */
  contentLength: number | undefined;

  /**
   * <note> <p>The <code>clientToken</code> field is an idempotency key used to ensure that repeated attempts for a single action will be ignored by the server during retries. A caller supplied unique ID (typically a UUID) should be provided. </p> </note>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface GetCaseAttachmentUploadUrlResponse {
  /**
   * <p>Response element providing the Amazon S3 presigned URL to upload the attachment.</p>
   * @public
   */
  attachmentPresignedUrl: string | undefined;
}

/**
 * @public
 */
export interface ListCaseEditsRequest {
  /**
   * <p>An optional string that, if supplied, must be copied from the output of a previous call to ListCaseEdits. When provided in this manner, the API fetches the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Optional element to identify how many results to obtain. There is a maximum value of 25.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Required element used with ListCaseEdits to identify the case to query.</p>
   * @public
   */
  caseId: string | undefined;
}

/**
 * <p/>
 * @public
 */
export interface CaseEditItem {
  /**
   * <p/>
   * @public
   */
  eventTimestamp?: Date | undefined;

  /**
   * <p/>
   * @public
   */
  principal?: string | undefined;

  /**
   * <p/>
   * @public
   */
  action?: string | undefined;

  /**
   * <p/>
   * @public
   */
  message?: string | undefined;
}

/**
 * @public
 */
export interface ListCaseEditsResponse {
  /**
   * <p>An optional string that, if supplied on subsequent calls to ListCaseEdits, allows the API to fetch the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Response element for ListCaseEdits that includes the action, event timestamp, message, and principal for the response. </p>
   * @public
   */
  items?: CaseEditItem[] | undefined;

  /**
   * <p>Response element for ListCaseEdits that identifies the total number of edits.</p>
   * @public
   */
  total?: number | undefined;
}

/**
 * @public
 */
export interface ListCasesRequest {
  /**
   * <p>An optional string that, if supplied, must be copied from the output of a previous call to ListCases. When provided in this manner, the API fetches the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Optional element for ListCases to limit the number of responses.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p/>
 * @public
 */
export interface ListCasesItem {
  /**
   * <p/>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p/>
   * @public
   */
  lastUpdatedDate?: Date | undefined;

  /**
   * <p/>
   * @public
   */
  title?: string | undefined;

  /**
   * <p/>
   * @public
   */
  caseArn?: string | undefined;

  /**
   * <p/>
   * @public
   */
  engagementType?: EngagementType | undefined;

  /**
   * <p/>
   * @public
   */
  caseStatus?: CaseStatus | undefined;

  /**
   * <p/>
   * @public
   */
  createdDate?: Date | undefined;

  /**
   * <p/>
   * @public
   */
  closedDate?: Date | undefined;

  /**
   * <p/>
   * @public
   */
  resolverType?: ResolverType | undefined;

  /**
   * <p/>
   * @public
   */
  pendingAction?: PendingAction | undefined;
}

/**
 * @public
 */
export interface ListCasesResponse {
  /**
   * <p>An optional string that, if supplied on subsequent calls to ListCases, allows the API to fetch the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Response element for ListCases that includes caseARN, caseID, caseStatus, closedDate, createdDate, engagementType, lastUpdatedDate, pendingAction, resolverType, and title for each response. </p>
   * @public
   */
  items?: ListCasesItem[] | undefined;

  /**
   * <p>Response element for ListCases providing the total number of responses.</p>
   * @public
   */
  total?: number | undefined;
}

/**
 * @public
 */
export interface ListCommentsRequest {
  /**
   * <p>An optional string that, if supplied, must be copied from the output of a previous call to ListComments. When provided in this manner, the API fetches the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Optional element for ListComments to limit the number of responses.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Required element for ListComments to designate the case to query.</p>
   * @public
   */
  caseId: string | undefined;
}

/**
 * <p/>
 * @public
 */
export interface ListCommentsItem {
  /**
   * <p/>
   * @public
   */
  commentId: string | undefined;

  /**
   * <p/>
   * @public
   */
  createdDate?: Date | undefined;

  /**
   * <p/>
   * @public
   */
  lastUpdatedDate?: Date | undefined;

  /**
   * <p/>
   * @public
   */
  creator?: string | undefined;

  /**
   * <p/>
   * @public
   */
  lastUpdatedBy?: string | undefined;

  /**
   * <p/>
   * @public
   */
  body?: string | undefined;
}

/**
 * @public
 */
export interface ListCommentsResponse {
  /**
   * <p>An optional string that, if supplied on subsequent calls to ListComments, allows the API to fetch the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Response element for ListComments providing the body, commentID, createDate, creator, lastUpdatedBy and lastUpdatedDate for each response. </p>
   * @public
   */
  items?: ListCommentsItem[] | undefined;

  /**
   * <p>Response element for ListComments identifying the number of responses.</p>
   * @public
   */
  total?: number | undefined;
}

/**
 * @public
 */
export interface ListInvestigationsRequest {
  /**
   * <p>An optional string that, if supplied, must be copied from the output of a previous call to ListInvestigations. When provided in this manner, the API fetches the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Optional element for ListInvestigations to limit the number of responses.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Required element that specifies the unique identifier of the case for which to list investigations.</p>
   * @public
   */
  caseId: string | undefined;
}

/**
 * <p>Contains user feedback about an investigation action, including ratings and comments to help improve investigation quality.</p>
 * @public
 */
export interface InvestigationFeedback {
  /**
   * <p>A rating indicating how useful the investigation action was to the user.</p>
   * @public
   */
  usefulness?: UsefulnessRating | undefined;

  /**
   * <p>Optional text feedback providing additional details about the usefulness rating or suggestions for improvement.</p>
   * @public
   */
  comment?: string | undefined;

  /**
   * <p>The timestamp when the feedback was submitted.</p>
   * @public
   */
  submittedAt?: Date | undefined;
}

/**
 * <p>Represents a specific action or recommendation generated during a security investigation. Investigation actions provide guidance on steps to take in response to security incidents.</p>
 * @public
 */
export interface InvestigationAction {
  /**
   * <p>The unique identifier of the investigation to which this action belongs.</p>
   * @public
   */
  investigationId: string | undefined;

  /**
   * <p>The type or category of the investigation action, indicating the nature of the recommended step (e.g., containment, remediation, analysis).</p>
   * @public
   */
  actionType: ActionType | undefined;

  /**
   * <p>A brief, descriptive title summarizing the investigation action.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>Detailed information about the investigation action, including specific steps, context, and guidance for implementation.</p>
   * @public
   */
  content: string | undefined;

  /**
   * <p>The current status of the investigation action (e.g., pending, in progress, completed, dismissed).</p>
   * @public
   */
  status: ExecutionStatus | undefined;

  /**
   * <p>The timestamp when the investigation action was last modified or updated.</p>
   * @public
   */
  lastUpdated: Date | undefined;

  /**
   * <p>User feedback associated with this investigation action, including usefulness ratings and comments.</p>
   * @public
   */
  feedback?: InvestigationFeedback | undefined;
}

/**
 * @public
 */
export interface ListInvestigationsResponse {
  /**
   * <p>An optional string that, if supplied on subsequent calls to ListInvestigations, allows the API to fetch the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A list of investigation actions associated with the returned investigations. Each action represents a specific step or activity performed during the investigation process.</p>
   * @public
   */
  investigationActions: InvestigationAction[] | undefined;
}

/**
 * @public
 */
export interface SendFeedbackRequest {
  /**
   * <p>Required element that specifies the unique identifier of the case for which to submit feedback.</p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>The unique identifier of the investigation result or action for which feedback is being provided.</p>
   * @public
   */
  resultId: string | undefined;

  /**
   * <p>A rating indicating how useful the investigation result or action was. This helps improve future recommendations and investigation quality.</p>
   * @public
   */
  usefulness: UsefulnessRating | undefined;

  /**
   * <p>Optional text feedback providing additional context or details about the usefulness rating. This can include specific suggestions for improvement or explanations of the rating.</p>
   * @public
   */
  comment?: string | undefined;
}

/**
 * <p>The response from the SendFeedback operation.</p>
 * @public
 */
export interface SendFeedbackResponse {}

/**
 * @public
 */
export interface UpdateCaseRequest {
  /**
   * <p>Required element for UpdateCase to identify the case ID for updates.</p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content for the title field.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content for the description field.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content for the customer reported incident start date field. </p>
   * @public
   */
  reportedIncidentStartDate?: Date | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content for the incident start date field.</p>
   * @public
   */
  actualIncidentStartDate?: Date | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content for the engagement type field. <code>Available engagement types include Security Incident | Investigation</code>. </p>
   * @public
   */
  engagementType?: EngagementType | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to add additional watchers to a case.</p>
   * @public
   */
  watchersToAdd?: Watcher[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to remove existing watchers from a case.</p>
   * @public
   */
  watchersToDelete?: Watcher[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to add additional suspicious IP addresses related to a case. </p>
   * @public
   */
  threatActorIpAddressesToAdd?: ThreatActorIp[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to remove suspicious IP addresses from a case.</p>
   * @public
   */
  threatActorIpAddressesToDelete?: ThreatActorIp[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to add services impacted.</p>
   * @public
   */
  impactedServicesToAdd?: string[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to remove services impacted.</p>
   * @public
   */
  impactedServicesToDelete?: string[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to add regions impacted.</p>
   * @public
   */
  impactedAwsRegionsToAdd?: ImpactedAwsRegion[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to remove regions impacted.</p>
   * @public
   */
  impactedAwsRegionsToDelete?: ImpactedAwsRegion[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to add accounts impacted.</p> <note> <p> AWS account ID's may appear less than 12 characters and need to be zero-prepended. An example would be <code>123123123</code> which is nine digits, and with zero-prepend would be <code>000123123123</code>. Not zero-prepending to 12 digits could result in errors. </p> </note>
   * @public
   */
  impactedAccountsToAdd?: string[] | undefined;

  /**
   * <p>Optional element for UpdateCase to provide content to add accounts impacted.</p> <note> <p> AWS account ID's may appear less than 12 characters and need to be zero-prepended. An example would be <code>123123123</code> which is nine digits, and with zero-prepend would be <code>000123123123</code>. Not zero-prepending to 12 digits could result in errors. </p> </note>
   * @public
   */
  impactedAccountsToDelete?: string[] | undefined;

  /**
   * <p>Metadata entries to update for the case. This allows you to modify custom key-value pairs associated with the case for organizational and tracking purposes.</p>
   * @public
   */
  caseMetadata?: CaseMetadataEntry[] | undefined;
}

/**
 * @public
 */
export interface UpdateCaseResponse {}

/**
 * @public
 */
export interface UpdateCaseCommentRequest {
  /**
   * <p>Required element for UpdateCaseComment to identify the case ID containing the comment to be updated. </p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>Required element for UpdateCaseComment to identify the case ID to be updated.</p>
   * @public
   */
  commentId: string | undefined;

  /**
   * <p>Required element for UpdateCaseComment to identify the content for the comment to be updated.</p>
   * @public
   */
  body: string | undefined;
}

/**
 * @public
 */
export interface UpdateCaseCommentResponse {
  /**
   * <p>Response element for UpdateCaseComment providing the updated comment ID.</p>
   * @public
   */
  commentId: string | undefined;

  /**
   * <p>Response element for UpdateCaseComment providing the updated comment content.</p>
   * @public
   */
  body?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCaseStatusRequest {
  /**
   * <p>Required element for UpdateCaseStatus to identify the case to update.</p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>Required element for UpdateCaseStatus to identify the status for a case. Options include <code>Submitted | Detection and Analysis | Containment, Eradication and Recovery | Post-incident Activities</code>. </p>
   * @public
   */
  caseStatus: SelfManagedCaseStatus | undefined;
}

/**
 * @public
 */
export interface UpdateCaseStatusResponse {
  /**
   * <p>Response element for UpdateCaseStatus showing the newly configured status.</p>
   * @public
   */
  caseStatus?: SelfManagedCaseStatus | undefined;
}

/**
 * @public
 */
export interface UpdateResolverTypeRequest {
  /**
   * <p>Required element for UpdateResolverType to identify the case to update.</p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>Required element for UpdateResolverType to identify the new resolver.</p> <p>Valid values are <code>AWS</code> (for AWS-supported) or <code>Self</code> (for Self-managed). Note that you can only transition from Self-managed to AWS-supported. Attempting to change an AWS-supported case to Self-managed will result in an error.</p>
   * @public
   */
  resolverType: ResolverType | undefined;
}

/**
 * @public
 */
export interface UpdateResolverTypeResponse {
  /**
   * <p>Response element for UpdateResolver identifying the case ID being updated.</p>
   * @public
   */
  caseId: string | undefined;

  /**
   * <p>Response element for UpdateResolver identifying the current status of the case.</p>
   * @public
   */
  caseStatus?: CaseStatus | undefined;

  /**
   * <p>Response element for UpdateResolver identifying the current resolver of the case.</p> <p>This value will be <code>AWS</code> after a successful transition from Self-managed to AWS-supported.</p>
   * @public
   */
  resolverType?: ResolverType | undefined;
}

/**
 * <p/>
 * @public
 */
export interface IncidentResponder {
  /**
   * <p/>
   * @public
   */
  name: string | undefined;

  /**
   * <p/>
   * @public
   */
  jobTitle: string | undefined;

  /**
   * <p/>
   * @public
   */
  email: string | undefined;

  /**
   * <p/>
   * @public
   */
  communicationPreferences?: CommunicationType[] | undefined;
}

/**
 * <p/>
 * @public
 */
export interface OptInFeature {
  /**
   * <p/>
   * @public
   */
  featureName: OptInFeatureName | undefined;

  /**
   * <p/>
   * @public
   */
  isEnabled: boolean | undefined;
}

/**
 * @public
 */
export interface CreateMembershipRequest {
  /**
   * <note> <p>The <code>clientToken</code> field is an idempotency key used to ensure that repeated attempts for a single action will be ignored by the server during retries. A caller supplied unique ID (typically a UUID) should be provided. </p> </note>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Required element used in combination with CreateMembership to create a name for the membership.</p>
   * @public
   */
  membershipName: string | undefined;

  /**
   * <p>Required element used in combination with CreateMembership to add customer incident response team members and trusted partners to the membership. </p>
   * @public
   */
  incidentResponseTeam: IncidentResponder[] | undefined;

  /**
   * <p>A list of optional features to enable for the membership. These features provide additional capabilities beyond the standard membership functionality.</p>
   * @public
   */
  optInFeatures?: OptInFeature[] | undefined;

  /**
   * <p>Optional element for customer configured tags.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The <code>coverEntireOrganization</code> parameter is a boolean flag that determines whether the membership should be applied to the entire Amazon Web Services Organization. When set to true, the membership will be created for all accounts within the organization. When set to false, the membership will only be created for specified accounts. </p> <p>This parameter is optional. If not specified, the default value is false.</p> <ul> <li> <p>If set to <i>true</i>: The membership will automatically include all existing and future accounts in the Amazon Web Services Organization. </p> </li> <li> <p>If set to <i>false</i>: The membership will only apply to explicitly specified accounts. </p> </li> </ul>
   * @public
   */
  coverEntireOrganization?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateMembershipResponse {
  /**
   * <p>Response element for CreateMembership providing the newly created membership ID.</p>
   * @public
   */
  membershipId: string | undefined;
}

/**
 * @public
 */
export interface GetFindingMetricsRequest {
  /**
   * <p>The unique identifier of the membership to retrieve finding-lifecycle metrics for.</p>
   * @public
   */
  membershipId: string | undefined;

  /**
   * <p>The start of the date range to retrieve metrics for. This value is the beginning of a day-aligned UTC window and is inclusive.</p>
   * @public
   */
  startDate: Date | undefined;

  /**
   * <p>The end of the date range to retrieve metrics for. This value is the end of a day-aligned UTC window and is inclusive.</p>
   * @public
   */
  endDate: Date | undefined;
}

/**
 * Finding-lifecycle metrics for a membership over the requested date range.
 * @public
 */
export interface GetFindingMetricsResponse {
  /**
   * <p>The number of findings ingested from AWS Security Hub during the requested date range.</p>
   * @public
   */
  findingsIngestedSecurityHub: number | undefined;

  /**
   * <p>The number of findings ingested from Amazon GuardDuty during the requested date range.</p>
   * @public
   */
  findingsIngestedGuardDuty: number | undefined;

  /**
   * <p>The number of findings triaged during the requested date range.</p>
   * @public
   */
  findingsTriaged: number | undefined;

  /**
   * <p>The number of triaged findings that were closed as false positives during the requested date range.</p>
   * @public
   */
  findingsTriagedFalsePositive: number | undefined;

  /**
   * The total number of findings attached to an investigation during the requested date range,
   * before deduplicating to origin findings. This is the wide end of the investigation flow;
   * `findingsInvestigated` is the deduplicated (origin-finding) subset.
   * Optional (additive): older producers deployed before the Clio service change will omit it.
   * @public
   */
  totalFindingsInvestigated?: number | undefined;

  /**
   * <p>The number of findings investigated during the requested date range.</p>
   * @public
   */
  findingsInvestigated: number | undefined;

  /**
   * <p>The number of investigated findings that were closed as false positives during the requested date range.</p>
   * @public
   */
  findingsInvestigatedFalsePositive: number | undefined;

  /**
   * <p>The number of findings escalated during the requested date range.</p>
   * @public
   */
  findingsEscalated: number | undefined;

  /**
   * <p>The number of escalated findings that were closed as false positives during the requested date range.</p>
   * @public
   */
  findingsEscalatedFalsePositive: number | undefined;

  /**
   * <p>The number of findings confirmed as true positives during the requested date range.</p>
   * @public
   */
  findingsTruePositive: number | undefined;

  /**
   * The number of findings whose triage was in progress during the requested date range.
   * These are findings that have been triaged but do not yet have a triage outcome: they have
   * not been sent to investigation, classified as posture, or closed as a triage false positive.
   * Optional (additive): older producers deployed before the Clio service change will omit it.
   * @public
   */
  findingsTriagedInProgress?: number | undefined;

  /**
   * <p>The number of findings whose investigation was in progress during the requested date range.</p>
   * @public
   */
  findingsInvestigatedInProgress: number | undefined;

  /**
   * <p>The number of findings whose escalation was in progress during the requested date range.</p>
   * @public
   */
  findingsEscalatedInProgress: number | undefined;

  /**
   * The number of findings triaged as posture or low-fidelity during the requested date range.
   * These are findings that were triaged out as posture/low-fidelity (triage result "Other")
   * rather than progressing to an investigation.
   * Optional (additive): older producers deployed before the Clio service change will omit it.
   * @public
   */
  postureFindings?: number | undefined;
}

/**
 * @public
 */
export interface GetMembershipRequest {
  /**
   * <p>Required element for GetMembership to identify the membership ID to query.</p>
   * @public
   */
  membershipId: string | undefined;
}

/**
 * <p>The <code>MembershipAccountsConfigurations</code> structure defines the configuration settings for managing membership accounts withinAmazon Web Services. </p> <p>This structure contains settings that determine how member accounts are configured and managed within your organization, including: </p> <ul> <li> <p>Account configuration preferences</p> </li> <li> <p>Membership validation rules</p> </li> <li> <p>Account access settings</p> </li> </ul> <p>You can use this structure to define and maintain standardized configurations across multiple member accounts in your organization. </p>
 * @public
 */
export interface MembershipAccountsConfigurations {
  /**
   * <p>The <code>coverEntireOrganization</code> field is a boolean value that determines whether the membership configuration applies to all accounts within an Amazon Web Services Organization. </p> <p>When set to <code>true</code>, the configuration will be applied across all accounts in the organization. When set to <code>false</code>, the configuration will only apply to specifically designated accounts under the AWS Organizational Units specificied. </p>
   * @public
   */
  coverEntireOrganization?: boolean | undefined;

  /**
   * <p>A list of organizational unit IDs that follow the pattern <code>ou-[0-9a-z]\{4,32\}-[a-z0-9]\{8,32\}</code>. These IDs represent the organizational units within an Amazon Web Services Organizations structure that are covered by the membership. </p> <p>Each organizational unit ID in the list must:</p> <ul> <li> <p>Begin with the prefix 'ou-'</p> </li> <li> <p>Contain between 4 and 32 alphanumeric characters in the first segment</p> </li> <li> <p>Contain between 8 and 32 alphanumeric characters in the second segment</p> </li> </ul>
   * @public
   */
  organizationalUnits?: string[] | undefined;
}

/**
 * @public
 */
export interface GetMembershipResponse {
  /**
   * <p>Response element for GetMembership that provides the queried membership ID.</p>
   * @public
   */
  membershipId: string | undefined;

  /**
   * <p>Response element for GetMembership that provides the account configured to manage the membership.</p>
   * @public
   */
  accountId?: string | undefined;

  /**
   * <p>Response element for GetMembership that provides the region configured to manage the membership.</p>
   * @public
   */
  region?: AwsRegion | undefined;

  /**
   * <p>Response element for GetMembership that provides the configured membership name.</p>
   * @public
   */
  membershipName?: string | undefined;

  /**
   * <p>Response element for GetMembership that provides the membership ARN.</p>
   * @public
   */
  membershipArn?: string | undefined;

  /**
   * <p>Response element for GetMembership that provides the current membership status.</p>
   * @public
   */
  membershipStatus?: MembershipStatus | undefined;

  /**
   * <p>Response element for GetMembership that provides the configured membership activation timestamp.</p>
   * @public
   */
  membershipActivationTimestamp?: Date | undefined;

  /**
   * <p>Response element for GetMembership that provides the configured membership name deactivation timestamp. </p>
   * @public
   */
  membershipDeactivationTimestamp?: Date | undefined;

  /**
   * <p>Response element for GetMembership that provides the configured membership type. Options include <code> Standalone | Organizations</code>. </p>
   * @public
   */
  customerType?: CustomerType | undefined;

  /**
   * <p>Response element for GetMembership that provides the number of accounts in the membership.</p>
   * @public
   */
  numberOfAccountsCovered?: number | undefined;

  /**
   * <p>Response element for GetMembership that provides the configured membership incident response team members. </p>
   * @public
   */
  incidentResponseTeam?: IncidentResponder[] | undefined;

  /**
   * <p>Response element for GetMembership that provides the if opt-in features have been enabled.</p>
   * @public
   */
  optInFeatures?: OptInFeature[] | undefined;

  /**
   * <p>The <code>membershipAccountsConfigurations</code> field contains the configuration details for member accounts within the Amazon Web Services Organizations membership structure. </p> <p>This field returns a structure containing information about:</p> <ul> <li> <p>Account configurations for member accounts</p> </li> <li> <p>Membership settings and preferences</p> </li> <li> <p>Account-level permissions and roles</p> </li> </ul>
   * @public
   */
  membershipAccountsConfigurations?: MembershipAccountsConfigurations | undefined;
}

/**
 * <p/>
 * @public
 */
export interface ListMembershipItem {
  /**
   * <p/>
   * @public
   */
  membershipId: string | undefined;

  /**
   * <p/>
   * @public
   */
  accountId?: string | undefined;

  /**
   * <p/>
   * @public
   */
  region?: AwsRegion | undefined;

  /**
   * <p/>
   * @public
   */
  membershipArn?: string | undefined;

  /**
   * <p/>
   * @public
   */
  membershipStatus?: MembershipStatus | undefined;
}

/**
 * @public
 */
export interface ListMembershipsRequest {
  /**
   * <p>An optional string that, if supplied, must be copied from the output of a previous call to ListMemberships. When provided in this manner, the API fetches the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Request element for ListMemberships to limit the number of responses.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListMembershipsResponse {
  /**
   * <p>An optional string that, if supplied on subsequent calls to ListMemberships, allows the API to fetch the next page of results. </p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Request element for ListMemberships including the accountID, membershipARN, membershipID, membershipStatus, and region for each response. </p>
   * @public
   */
  items?: ListMembershipItem[] | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * <p>Required element for ListTagsForResource to provide the ARN to identify a specific resource.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * <p>Response element for ListTagsForResource providing content for each configured tag.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * <p>The <code>MembershipAccountsConfigurationsUpdate</code>structure represents the configuration updates for member accounts within an Amazon Web Services organization. </p> <p>This structure is used to modify existing account configurations and settings for members in the organization. When applying updates, ensure all required fields are properly specified to maintain account consistency. </p> <p>Key considerations when using this structure:</p> <ul> <li> <p>All configuration changes are validated before being applied</p> </li> <li> <p>Updates are processed asynchronously in the background</p> </li> <li> <p>Configuration changes may take several minutes to propagate across all affected accounts</p> </li> </ul>
 * @public
 */
export interface MembershipAccountsConfigurationsUpdate {
  /**
   * <p>The <code>coverEntireOrganization</code> field is a boolean value that determines whether the membership configuration should be applied across the entire Amazon Web Services Organization. </p> <p>When set to <code>true</code>, the configuration will be applied to all accounts within the organization. When set to <code>false</code>, the configuration will only apply to specifically designated accounts. </p>
   * @public
   */
  coverEntireOrganization?: boolean | undefined;

  /**
   * <p>A list of organizational unit IDs to add to the membership configuration. Each organizational unit ID must match the pattern <code>ou-[0-9a-z]\{4,32\}-[a-z0-9]\{8,32\}</code>. </p> <p>The list must contain between 1 and 5 organizational unit IDs.</p>
   * @public
   */
  organizationalUnitsToAdd?: string[] | undefined;

  /**
   * <p>A list of organizational unit IDs to remove from the membership configuration. Each organizational unit ID must match the pattern <code>ou-[0-9a-z]\{4,32\}-[a-z0-9]\{8,32\}</code>. </p> <p>The list must contain between 1 and 5 organizational unit IDs per invocation of the API request.</p>
   * @public
   */
  organizationalUnitsToRemove?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateMembershipRequest {
  /**
   * <p>Required element for UpdateMembership to identify the membership to update.</p>
   * @public
   */
  membershipId: string | undefined;

  /**
   * <p>Optional element for UpdateMembership to update the membership name.</p>
   * @public
   */
  membershipName?: string | undefined;

  /**
   * <p>Optional element for UpdateMembership to update the membership name.</p>
   * @public
   */
  incidentResponseTeam?: IncidentResponder[] | undefined;

  /**
   * <p>Optional element for UpdateMembership to enable or disable opt-in features for the service.</p>
   * @public
   */
  optInFeatures?: OptInFeature[] | undefined;

  /**
   * <p>The <code>membershipAccountsConfigurationsUpdate</code> field in the <code>UpdateMembershipRequest</code> structure allows you to update the configuration settings for accounts within a membership. </p> <p>This field is optional and contains a structure of type <code>MembershipAccountsConfigurationsUpdate </code> that specifies the updated account configurations for the membership. </p>
   * @public
   */
  membershipAccountsConfigurationsUpdate?: MembershipAccountsConfigurationsUpdate | undefined;

  /**
   * <p>When set to true, reverses a previous membership cancellation and restores the membership to active status.</p>
   * @public
   */
  undoMembershipCancellation?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateMembershipResponse {}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * <p>Required element for TagResource to identify the ARN for the resource to add a tag to.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Required element for ListTagsForResource to provide the content for a tag.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * <p>Required element for UnTagResource to identify the ARN for the resource to remove a tag from.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Required element for UnTagResource to identify tag to remove.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}
