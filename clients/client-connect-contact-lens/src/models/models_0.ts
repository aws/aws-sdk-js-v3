// smithy-typescript generated code
import type {
  AutomatedInteractionSummaryFailureCode,
  AutomatedInteractionSummaryStatus,
  ExtractedInformationFailureCode,
  InputType,
  InteractionStage,
  PostContactSummaryFailureCode,
  PostContactSummaryStatus,
  SentimentValue,
  TagComparisonType,
} from "./enums";

/**
 * <p>A tag condition that consists of a tag key, a tag value, and a comparison
 *             operator.</p>
 * @public
 */
export interface TagCondition {
  /**
   * <p>The tag key in the tag condition.</p>
   * @public
   */
  TagKey?: string | undefined;

  /**
   * <p>The tag value in the tag condition.</p>
   * @public
   */
  TagValue?: string | undefined;

  /**
   * <p>The comparison operator for the tag condition. Valid values: <code>EQUALS</code> |
   *             <code>NOT_EQUALS</code>.</p>
   * @public
   */
  ComparisonType?: TagComparisonType | undefined;
}

/**
 * <p>A list of tag conditions that the filter evaluates together using AND logic. A
 *             category segment matches only when the tags on its rule satisfy every tag condition in
 *             the list.</p>
 * @public
 */
export interface CategoriesAttributeAndCondition {
  /**
   * <p>A list of tag conditions. All of the tag conditions must be met for the condition to
   *             match.</p>
   * @public
   */
  TagConditions?: TagCondition[] | undefined;
}

/**
 * <p>A filter that matches category segments based on the tags assigned to the rules that
 *             create the categories. Provide exactly one of <code>OrConditions</code>,
 *             <code>AndCondition</code>, or <code>TagCondition</code>.</p>
 * @public
 */
export interface CategoriesAttributeFilter {
  /**
   * <p>A list of conditions that the filter evaluates using OR logic. A category segment
   *             matches when at least one of the conditions in the list is met.</p>
   * @public
   */
  OrConditions?: CategoriesAttributeAndCondition[] | undefined;

  /**
   * <p>A condition that the filter evaluates using AND logic. A category segment matches only
   *             when all of the tag conditions in the condition are met.</p>
   * @public
   */
  AndCondition?: CategoriesAttributeAndCondition | undefined;

  /**
   * <p>A single tag condition that a category segment must match. The category's rule must
   *             have the specified tag.</p>
   * @public
   */
  TagCondition?: TagCondition | undefined;
}

/**
 * <p>A filter that restricts the segments returned by
 *             <code>ListRealtimeContactAnalysisSegments</code>. It supports filtering category
 *             segments by the tags on the rules that create them, which enforces tag-based access
 *             control on the categories a caller can view.</p>
 * @public
 */
export interface RealTimeContactAnalysisSegmentsFilter {
  /**
   * <p>A filter applied to category segments based on the tags of the rules that create the
   *             matched categories.</p>
   * @public
   */
  CategoriesAttributeFilter?: CategoriesAttributeFilter | undefined;
}

/**
 * @public
 */
export interface ListRealtimeContactAnalysisSegmentsRequest {
  /**
   * <p>The identifier of the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the contact.</p>
   * @public
   */
  ContactId: string | undefined;

  /**
   * <p>The maximum number of results to return per page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next set of results. Use the value returned in the previous
   * response in the next request to retrieve the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A filter that limits the category segments returned by the operation. When provided,
   *             use <code>CategoriesAttributeFilter</code> to return only the category segments whose
   *             rules have tags that match the filter. This enforces tag-based access control on the
   *             categories that the caller can view.</p>
   * @public
   */
  ListFilter?: RealTimeContactAnalysisSegmentsFilter | undefined;
}

/**
 * <p>Information about the automated interaction summary. This summary describes the
 *             self-service part of the contact, such as the customer's interaction with an
 *             interactive voice response (IVR) system, before the contact reaches an agent.</p>
 * @public
 */
export interface AutomatedInteractionSummary {
  /**
   * <p>The content of the summary.</p>
   * @public
   */
  Content?: string | undefined;

  /**
   * <p>Whether the summary was successfully COMPLETED or FAILED to be generated.</p>
   * @public
   */
  Status: AutomatedInteractionSummaryStatus | undefined;

  /**
   * <p>If the summary failed to be generated, one of the following failure codes
   *             occurs:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>QUOTA_EXCEEDED</code>: The number of concurrent analytics jobs reached
   *                     your service quota.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INSUFFICIENT_CONVERSATION_CONTENT</code>: The automated interaction did
   *                     not have enough content to generate a summary.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED_SAFETY_GUIDELINES</code>: The generated summary cannot be
   *                     provided because it failed to meet system safety guidelines.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INVALID_ANALYSIS_CONFIGURATION</code>: This code occurs when, for
   *                     example, you're using a <a href="https://docs.aws.amazon.com/connect/latest/adminguide/supported-languages.html#supported-languages-contact-lens">language</a> that isn't supported by generative AI-powered
   *                     summaries. </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INTERNAL_ERROR</code>: Internal system error.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>CRIS_ONLY_FEATURE</code>: The summary requires cross-Region
   *                     inference, which is not enabled for your instance.</p>
   *             </li>
   *          </ul>
   * @public
   */
  FailureCode?: AutomatedInteractionSummaryFailureCode | undefined;
}

/**
 * <p>The section of the contact audio where a match was detected.</p>
 * @public
 */
export interface PointOfInterest {
  /**
   * <p>The beginning offset (in milliseconds) where the match was detected.</p>
   * @public
   */
  BeginOffsetMillis: number | undefined;

  /**
   * <p>The ending offset (in milliseconds) where the match was detected.</p>
   * @public
   */
  EndOffsetMillis: number | undefined;
}

/**
 * <p>Provides information about the category rule that was matched.</p>
 * @public
 */
export interface CategoryDetails {
  /**
   * <p>The section of audio where the category rule was detected.</p>
   * @public
   */
  PointsOfInterest: PointOfInterest[] | undefined;

  /**
   * <p>The unique identifier of the rule that created the matched category.</p>
   * @public
   */
  RuleId?: string | undefined;
}

/**
 * <p>Provides the category rules that are used to automatically categorize contacts based
 *             on uttered keywords and phrases.</p>
 * @public
 */
export interface Categories {
  /**
   * <p>The category rules that have been matched in the analyzed segment.</p>
   * @public
   */
  MatchedCategories: string[] | undefined;

  /**
   * <p>The category rule that was matched and when it occurred in the transcript.</p>
   * @public
   */
  MatchedDetails: Record<string, CategoryDetails> | undefined;

  /**
   * <p>The stage of the contact in which the categories matched. The value is one of
   *             the following:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AGENT_INTERACTION</code>: The part of the contact after an agent
   *                     joins and before the contact disconnects or the agent starts after
   *                     contact work (ACW).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AFTER_CONTACT_WORK</code>: After contact work (ACW), after the
   *                     conversation with the agent ends.</p>
   *             </li>
   *          </ul>
   * @public
   */
  InteractionStage?: InteractionStage | undefined;
}

/**
 * <p>An individual value extracted from the conversation, including its content and the
 *             locations where it was found.</p>
 * @public
 */
export interface ExtractedInformationValue {
  /**
   * <p>The text content of the extracted value.</p>
   * @public
   */
  Content: string | undefined;

  /**
   * <p>The sections in the conversation that indicate where the extracted value was
   *             found.</p>
   * @public
   */
  PointsOfInterest: PointOfInterest[] | undefined;
}

/**
 * <p>Segment containing information extracted from the conversation. Each segment
 *             represents the results for a single extraction definition.</p>
 * @public
 */
export interface ExtractedInformation {
  /**
   * <p>The identifier of the extraction definition that produced this result.</p>
   * @public
   */
  ExtractionDefinitionId: string | undefined;

  /**
   * <p>The name of the extraction definition that produced this result.</p>
   * @public
   */
  ExtractionDefinitionName: string | undefined;

  /**
   * <p>The display label of the extraction definition that produced this result.</p>
   * @public
   */
  ExtractionDefinitionDisplayLabel?: string | undefined;

  /**
   * <p>The list of values extracted from the conversation for this extraction definition.
   *             This field is empty when a <code>FailureCode</code> is present.</p>
   * @public
   */
  ExtractedValues?: ExtractedInformationValue[] | undefined;

  /**
   * <p>If the information failed to be extracted, one of the following failure codes
   *             occurs:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>QUOTA_EXCEEDED</code>: The number of concurrent analytics jobs reached
   *                     your service quota.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INSUFFICIENT_CONVERSATION_CONTENT</code>: Information extraction requires a
   *                     conversation with at least one turn from each participant.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED_SAFETY_GUIDELINES</code>: The extracted information cannot be
   *                     provided because it failed to meet system safety guidelines.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INTERNAL_ERROR</code>: Internal system error.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>MAX_PACKAGE_FEATURE_ONLY</code>: Information extraction is only available
   *                     in Amazon Connect Customer instances.</p>
   *             </li>
   *          </ul>
   * @public
   */
  FailureCode?: ExtractedInformationFailureCode | undefined;

  /**
   * <p>The stage of the contact from which the information was extracted. For
   *             extracted information, the value is <code>AGENT_INTERACTION</code>: the part of
   *             the contact after an agent joins and before the contact disconnects or the agent
   *             starts after contact work (ACW).</p>
   * @public
   */
  InteractionStage?: InteractionStage | undefined;
}

/**
 * <p>Information about the post-contact summary.</p>
 * @public
 */
export interface PostContactSummary {
  /**
   * <p>The content of the summary.</p>
   * @public
   */
  Content?: string | undefined;

  /**
   * <p>Whether the summary was successfully COMPLETED or FAILED to be generated.</p>
   * @public
   */
  Status: PostContactSummaryStatus | undefined;

  /**
   * <p>If the summary failed to be generated, one of the following failure codes
   *             occurs:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>QUOTA_EXCEEDED</code>: The number of concurrent analytics jobs reached
   *                     your service quota.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INSUFFICIENT_CONVERSATION_CONTENT</code>: The conversation needs to have
   *                     at least one turn from both the participants in order to generate the
   *                     summary.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED_SAFETY_GUIDELINES</code>: The generated summary cannot be
   *                     provided because it failed to meet system safety guidelines.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INVALID_ANALYSIS_CONFIGURATION</code>: This code occurs when, for
   *                     example, you're using a <a href="https://docs.aws.amazon.com/connect/latest/adminguide/supported-languages.html#supported-languages-contact-lens">language</a> that isn't supported by generative AI-powered post-contact
   *                     summaries. </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INTERNAL_ERROR</code>: Internal system error.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>CRIS_ONLY_FEATURE</code>: The summary requires cross-Region
   *                     inference, which is not enabled for your instance.</p>
   *             </li>
   *          </ul>
   * @public
   */
  FailureCode?: PostContactSummaryFailureCode | undefined;
}

/**
 * <p>For characters that were detected as issues, where they occur in the
 *             transcript.</p>
 * @public
 */
export interface CharacterOffsets {
  /**
   * <p>The beginning of the issue.</p>
   * @public
   */
  BeginOffsetChar: number | undefined;

  /**
   * <p>The end of the issue.</p>
   * @public
   */
  EndOffsetChar: number | undefined;
}

/**
 * <p>Potential issues that are detected based on an artificial intelligence analysis of
 *             each turn in the conversation.</p>
 * @public
 */
export interface IssueDetected {
  /**
   * <p>The offset for when the issue was detected in the segment.</p>
   * @public
   */
  CharacterOffsets: CharacterOffsets | undefined;
}

/**
 * <p>A list of messages in the session.</p>
 * @public
 */
export interface Transcript {
  /**
   * <p>The identifier of the transcript.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The identifier of the participant. Valid values are CUSTOMER or AGENT.</p>
   * @public
   */
  ParticipantId: string | undefined;

  /**
   * <p>The role of participant. For example, is it a customer, agent, or system.</p>
   * @public
   */
  ParticipantRole: string | undefined;

  /**
   * <p>The content of the transcript.</p>
   * @public
   */
  Content: string | undefined;

  /**
   * <p>The beginning offset in the contact for this transcript.</p>
   * @public
   */
  BeginOffsetMillis: number | undefined;

  /**
   * <p>The end offset in the contact for this transcript.</p>
   * @public
   */
  EndOffsetMillis: number | undefined;

  /**
   * <p>The sentiment detected for this piece of transcript.</p>
   * @public
   */
  Sentiment?: SentimentValue | undefined;

  /**
   * <p>List of positions where issues were detected on the transcript.</p>
   * @public
   */
  IssuesDetected?: IssueDetected[] | undefined;

  /**
   * <p>The language code detected for this piece of transcript, for example, <code>en-US</code>.</p>
   * @public
   */
  LanguageCode?: string | undefined;

  /**
   * <p>The stage of the contact in which this piece of transcript occurred. For
   *             transcripts, the value is one of the following:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AUTOMATED_INTERACTION</code>: The self-service part of the contact,
   *                     such as an interactive voice response (IVR) system, before an agent
   *                     joins.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AGENT_INTERACTION</code>: The part of the contact after an agent
   *                     joins and before the contact disconnects or the agent starts after
   *                     contact work (ACW).</p>
   *             </li>
   *          </ul>
   * @public
   */
  InteractionStage?: InteractionStage | undefined;

  /**
   * <p>How the customer provided this input. Valid values are <code>VOICE</code> and
   *             <code>DTMF</code> (keypad entry).</p>
   * @public
   */
  InputType?: InputType | undefined;
}

/**
 * <p>An analyzed segment for a real-time analysis session.</p>
 * @public
 */
export interface RealtimeContactAnalysisSegment {
  /**
   * <p>The analyzed transcript.</p>
   * @public
   */
  Transcript?: Transcript | undefined;

  /**
   * <p>The matched category rules.</p>
   * @public
   */
  Categories?: Categories | undefined;

  /**
   * <p>Information about the post-contact summary.</p>
   * @public
   */
  PostContactSummary?: PostContactSummary | undefined;

  /**
   * <p>The extracted information from the conversation.</p>
   * @public
   */
  ExtractedInformation?: ExtractedInformation | undefined;

  /**
   * <p>Information about the automated interaction summary. This summary describes the
   *             self-service part of the contact, before the contact reaches an agent.</p>
   * @public
   */
  AutomatedInteractionSummary?: AutomatedInteractionSummary | undefined;
}

/**
 * @public
 */
export interface ListRealtimeContactAnalysisSegmentsResponse {
  /**
   * <p>An analyzed transcript or category.</p>
   * @public
   */
  Segments: RealtimeContactAnalysisSegment[] | undefined;

  /**
   * <p>If there are additional results, this is the token for the next set of results. If response includes <code>nextToken</code> there are two possible
   *             scenarios:</p>
   *          <ul>
   *             <li>
   *                <p>There are more segments so another call is required to get them.</p>
   *             </li>
   *             <li>
   *                <p>There are no more segments at this time, but more may be available later
   *                     (real-time analysis is in progress) so the client should call the operation
   *                     again to get new segments.</p>
   *             </li>
   *          </ul>
   *          <p>If response does not include <code>nextToken</code>, the analysis is completed
   *             (successfully or failed) and there are no more segments to retrieve.</p>
   * @public
   */
  NextToken?: string | undefined;
}
