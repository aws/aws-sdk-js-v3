// smithy-typescript generated code
import type {
  AgentAvailabilityTimer,
  AttachmentScope,
  AutoEvaluationStatus,
  AvailableFilterType,
  Channel,
  ContactField,
  ContactFlowModuleState,
  ContactFlowModuleStatus,
  ContactFlowState,
  ContactFlowStatus,
  ContactFlowType,
  ContactParticipantRole,
  DataTableAttributeValueType,
  DataTableLockLevel,
  DataTableStatus,
  DirectoryType,
  EndpointType,
  EvaluationEnablementStatus,
  EvaluationItemResolutionStatus,
  EvaluationQuestionAnswerAnalysisType,
  EvaluationStatus,
  EvaluationSuggestedAnswerStatus,
  EvaluationTranscriptType,
  EvaluationType,
  FlowAssociationResourceType,
  InstanceAttributeType,
  InstanceReplicationStatus,
  InstanceStatus,
  InstanceStorageResourceType,
  LocaleCode,
  MediaStreamType,
  MediaType,
  MetricCreationMethod,
  MetricStatus,
  MetricType,
  MetricUnit,
  NextContactType,
  NotificationPriority,
  OverrideType,
  ParticipantType,
  PerformanceCategoryName,
  PersonaCommunicationStyle,
  PersonaCooperativeness,
  PersonaEmotionalState,
  PersonaVoiceEngine,
  PhoneNumberCountryCode,
  PhoneNumberType,
  PhoneNumberWorkflowStatus,
  PhoneType,
  PropertyValidationExceptionReason,
  QuestionRuleCategoryAutomationCondition,
  QueueStatus,
  QuickConnectType,
  RecordingStatus,
  RuleCapabilityTier,
  RulePublishStatus,
  SecurityProfileType,
  SessionEntityType,
  Status,
  StorageType,
  TaskTemplateFieldType,
  TaskTemplateStatus,
  TestCaseEntryPointType,
  TestCaseStatus,
  TrafficDistributionGroupStatus,
  TrendIndicator,
  UseCaseType,
  ViewStatus,
  ViewType,
  Visibility,
  VocabularyLanguageCode,
  VocabularyState,
  VoiceEnhancementMode,
  WorkspaceFontFamily,
} from "./enums";
import type {
  AfterContactWorkConfigPerChannel,
  AgentQualityMetrics,
  AgentsCriteria,
  AgentStatus,
  AiAgentInfo,
  AliasConfiguration,
  AllowedExtension,
  AudioQualityMetricsInfo,
  CreatedByInfo,
  DataTableLockVersion,
  DeviceInfo,
  EvaluationFormItemEnablementSource,
  EvaluationFormItemEnablementSourceValue,
  ExternalInvocationConfiguration,
  ExtractionConfiguration,
  ExtractionDefinitionDisplay,
  GranularAccessControlConfiguration,
  HoursOfOperationConfig,
  HoursOfOperationOverrideConfig,
  InstanceStorageConfig,
  LexBot,
  LexV2Bot,
  MediaConcurrency,
  MetricCalculation,
  OutboundCallerConfig,
  OutboundEmailConfig,
  ParticipantCapabilities,
  PredefinedAttributeValues,
  PreEvaluationFilters,
  QuickConnectConfig,
  RecurrenceConfig,
  RuleAction,
  RuleTriggerEventSource,
  TaskTemplateConstraints,
  TaskTemplateContactHooks,
  TaskTemplateFieldIdentifier,
  Validation,
} from "./models_0";

/**
 * <p>Describes a default field and its corresponding value.</p>
 * @public
 */
export interface TaskTemplateDefaultFieldValue {
  /**
   * <p>Identifier of a field. </p>
   * @public
   */
  Id?: TaskTemplateFieldIdentifier | undefined;

  /**
   * <p>Default value for the field.</p>
   * @public
   */
  DefaultValue?: string | undefined;
}

/**
 * <p>Describes default values for fields on a template.</p>
 * @public
 */
export interface TaskTemplateDefaults {
  /**
   * <p>Default value for the field.</p>
   * @public
   */
  DefaultFieldValues?: TaskTemplateDefaultFieldValue[] | undefined;
}

/**
 * <p>Describes a single task template field.</p>
 * @public
 */
export interface TaskTemplateField {
  /**
   * <p>The unique identifier for the field.</p>
   * @public
   */
  Id: TaskTemplateFieldIdentifier | undefined;

  /**
   * <p>The description of the field.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Indicates the type of field.</p>
   * @public
   */
  Type?: TaskTemplateFieldType | undefined;

  /**
   * <p>A list of options for a single select field.</p>
   * @public
   */
  SingleSelectOptions?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateTaskTemplateRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The name of the task template.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the task template.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The identifier of the flow that runs by default when a task is created by referencing this template.</p>
   *          <p>Although this parameter is marked as optional, the request must contain either a <code>ContactFlowId</code> or a field of type <code>QUICK_CONNECT</code>.</p>
   * @public
   */
  ContactFlowId?: string | undefined;

  /**
   * <p>The ContactFlowId for the flow that will be run if this template is used to create a self-assigned task.</p>
   * @public
   */
  SelfAssignFlowId?: string | undefined;

  /**
   * <p>The event hooks that are set on tasks created by using this template.</p>
   * @public
   */
  ContactHooks?: TaskTemplateContactHooks | undefined;

  /**
   * <p>Constraints that are applicable to the fields listed.
   * Although this parameter is marked as optional in the API model, the service requires it when calling <code>CreateTaskTemplate</code> or <code>UpdateTaskTemplate</code>.
   * The <code>RequiredFields</code> array must contain at least one element, and the field of type <code>NAME</code> must be included in <code>RequiredFields</code>.</p>
   * @public
   */
  Constraints?: TaskTemplateConstraints | undefined;

  /**
   * <p>The default values for fields when a task is created by referencing this template.</p>
   * @public
   */
  Defaults?: TaskTemplateDefaults | undefined;

  /**
   * <p>Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it.
   * Tasks can only be created from <code>ACTIVE</code> templates.
   * If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. </p>
   * @public
   */
  Status?: TaskTemplateStatus | undefined;

  /**
   * <p>Fields that are part of the template.</p>
   *          <p>The request must contain exactly one field of type <code>NAME</code>. This field must also be listed in the <code>RequiredFields</code> array within the <code>Constraints</code> parameter.</p>
   * @public
   */
  Fields: TaskTemplateField[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateTaskTemplateResponse {
  /**
   * <p>The identifier of the task template resource.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the task template resource.</p>
   * @public
   */
  Arn: string | undefined;
}

/**
 * <p>Contains information about why a property is not valid.</p>
 * @public
 */
export interface PropertyValidationExceptionProperty {
  /**
   * <p>The full property path.</p>
   * @public
   */
  PropertyPath: string | undefined;

  /**
   * <p>Why the property is not valid.</p>
   * @public
   */
  Reason: PropertyValidationExceptionReason | undefined;

  /**
   * <p>A message describing why the property is not valid.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Parameters for initiating a chat test.</p>
 * @public
 */
export interface ChatEntryPointParameters {
  /**
   * <p>The flow identifier for the test.</p>
   * @public
   */
  FlowId?: string | undefined;
}

/**
 * <p>Parameters for initiating a voice call test.</p>
 * @public
 */
export interface VoiceCallEntryPointParameters {
  /**
   * <p>The source phone number for the test.</p>
   * @public
   */
  SourcePhoneNumber?: string | undefined;

  /**
   * <p>The destination phone number for the test.</p>
   * @public
   */
  DestinationPhoneNumber?: string | undefined;

  /**
   * <p>The flow identifier for the test.</p>
   * @public
   */
  FlowId?: string | undefined;

  /**
   * <p>The language codes that Amazon Connect uses to transcribe the voice call during the test, for example
   *   <code>en-US</code>. You can specify up to 5 unique codes. If you specify more than one code, Amazon Connect
   *   identifies the language automatically from those codes.</p>
   * @public
   */
  TranscriptionLanguageCodes?: string[] | undefined;
}

/**
 * <p>Defines the starting point for a test case.</p>
 * @public
 */
export interface TestCaseEntryPoint {
  /**
   * <p>The type of entry point.</p>
   * @public
   */
  Type?: TestCaseEntryPointType | undefined;

  /**
   * <p>Parameters for voice call entry point.</p>
   * @public
   */
  VoiceCallEntryPointParameters?: VoiceCallEntryPointParameters | undefined;

  /**
   * <p>Parameters for chat entry point.</p>
   * @public
   */
  ChatEntryPointParameters?: ChatEntryPointParameters | undefined;
}

/**
 * <p>Defines who the synthetic customer is, including how they communicate, what they know, and how they
 *   behave.</p>
 * @public
 */
export interface SyntheticCustomerPersona {
  /**
   * <p>The name of the persona.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>How the synthetic customer communicates.</p>
   * @public
   */
  CommunicationStyle?: PersonaCommunicationStyle | undefined;

  /**
   * <p>The language that the synthetic customer uses, for example <code>en-US</code>.</p>
   * @public
   */
  Language?: string | undefined;

  /**
   * <p>The Amazon Polly voice for the synthetic customer, for example <code>Joanna</code>.</p>
   * @public
   */
  Voice?: string | undefined;

  /**
   * <p>The Amazon Polly engine that synthesizes the speech of the synthetic customer. Choose an engine that the
   *   selected <code>Voice</code> supports. If you don't specify an engine, Amazon Polly uses the standard
   *   engine.</p>
   * @public
   */
  VoiceEngine?: PersonaVoiceEngine | undefined;

  /**
   * <p>The background knowledge that the synthetic customer brings to the conversation.</p>
   * @public
   */
  DomainKnowledge?: string | undefined;

  /**
   * <p>How the synthetic customer feels during the conversation.</p>
   * @public
   */
  EmotionalState?: PersonaEmotionalState | undefined;

  /**
   * <p>How cooperative the synthetic customer is.</p>
   * @public
   */
  Cooperativeness?: PersonaCooperativeness | undefined;
}

/**
 * <p>Contains a named value that the synthetic customer provides when asked.</p>
 * @public
 */
export interface ScenarioKnownInput {
  /**
   * <p>The name of the input, for example <code>ReservationId</code>.</p>
   * @public
   */
  InputName: string | undefined;

  /**
   * <p>The value of the input.</p>
   * @public
   */
  InputValue: string | undefined;
}

/**
 * <p>Contains the limits that end a synthetic customer simulation.</p>
 * @public
 */
export interface ScenarioStopConditions {
  /**
   * <p>The maximum number of exchanges between the synthetic customer and your flow. If you don't specify a
   *   value, the default is 50.</p>
   * @public
   */
  MaxTurns?: number | undefined;
}

/**
 * <p>Defines the situation of the synthetic customer, what they're trying to accomplish, and the result that
 *   counts as success.</p>
 * @public
 */
export interface SyntheticCustomerScenario {
  /**
   * <p>The name of the scenario.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>What the synthetic customer is trying to accomplish.</p>
   * @public
   */
  Goal?: string | undefined;

  /**
   * <p>The result that counts as a successful test.</p>
   * @public
   */
  ExpectedOutcome?: string | undefined;

  /**
   * <p>The opening message of the synthetic customer.</p>
   * @public
   */
  InitialQuery?: string | undefined;

  /**
   * <p>The limits that end the simulation if the expected outcome isn't reached.</p>
   * @public
   */
  StopConditions?: ScenarioStopConditions | undefined;

  /**
   * <p>The information that the synthetic customer knows and provides when asked, such as a reservation
   *   number. You can specify up to 20 inputs.</p>
   * @public
   */
  KnownInputs?: ScenarioKnownInput[] | undefined;
}

/**
 * <p>Contains the configuration of an AI-driven synthetic customer that you use to simulate the customer side
 *   of a test case.</p>
 * @public
 */
export interface SyntheticCustomerConfiguration {
  /**
   * <p>Specifies whether the test case runs with the AI-driven synthetic customer. If you set this to
   *   <code>true</code>, the synthetic customer interacts with your flow, and you must include a <code>Persona</code>
   *   with a <code>Name</code>, and a <code>Scenario</code> with a <code>Name</code>, <code>Goal</code>, and
   *   <code>ExpectedOutcome</code>, before you publish the test case. If you set this to <code>false</code>, the test
   *   case runs from its observations. Your <code>Persona</code> and <code>Scenario</code> remain part of the test
   *   case, so you can turn the synthetic customer back on later, but they aren't used in the test.</p>
   * @public
   */
  Enabled: boolean | undefined;

  /**
   * <p>Who the synthetic customer is.</p>
   * @public
   */
  Persona?: SyntheticCustomerPersona | undefined;

  /**
   * <p>The situation and goal of the synthetic customer.</p>
   * @public
   */
  Scenario?: SyntheticCustomerScenario | undefined;
}

/**
 * @public
 */
export interface CreateTestCaseRequest {
  /**
   * <p>The identifier of the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The name of the test.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the test.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The JSON string that represents the content of the test.</p>
   * @public
   */
  Content: string | undefined;

  /**
   * <p>Defines the starting point for your test.</p>
   * @public
   */
  EntryPoint?: TestCaseEntryPoint | undefined;

  /**
   * <p>Defines the initial custom attributes for your test.</p>
   * @public
   */
  InitializationData?: string | undefined;

  /**
   * <p>The configuration of an AI-driven synthetic customer that you use to simulate the customer side of the
   *   test. If you set <code>Enabled</code> to <code>true</code> and the test case status to <code>PUBLISHED</code>,
   *   you must provide a <code>Persona</code> with a <code>Name</code>, and a <code>Scenario</code> with a
   *   <code>Name</code>, <code>Goal</code>, and <code>ExpectedOutcome</code>. If the test case status is
   *   <code>SAVED</code>, you can provide a partial configuration.</p>
   * @public
   */
  SyntheticCustomerConfiguration?: SyntheticCustomerConfiguration | undefined;

  /**
   * <p>Indicates the test status as either SAVED or PUBLISHED. The PUBLISHED status will initiate validation on the content. The SAVED status does not initiate validation of the content.</p>
   * @public
   */
  Status?: TestCaseStatus | undefined;

  /**
   * <p>Id of the test case if you want to create it in a replica region using Amazon Connect Global Resiliency</p>
   * @public
   */
  TestCaseId?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The time at which the resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The region in which the resource was last modified</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface CreateTestCaseResponse {
  /**
   * <p>The identifier of the test.</p>
   * @public
   */
  TestCaseId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the test.</p>
   * @public
   */
  TestCaseArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateTrafficDistributionGroupRequest {
  /**
   * <p>The name for the traffic distribution group. </p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description for the traffic distribution group.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance that has been replicated. You can find the
   *     <code>instanceId</code> in the ARN of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateTrafficDistributionGroupResponse {
  /**
   * <p>The identifier of the traffic distribution group.
   * This can be the ID or the ARN of the traffic distribution group.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the traffic distribution group.</p>
   * @public
   */
  Arn?: string | undefined;
}

/**
 * @public
 */
export interface CreateUseCaseRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the integration association.</p>
   * @public
   */
  IntegrationAssociationId: string | undefined;

  /**
   * <p>The type of use case to associate to the integration association. Each integration association can have only one
   *    of each use case type.</p>
   * @public
   */
  UseCaseType: UseCaseType | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateUseCaseResponse {
  /**
   * <p>The identifier of the use case.</p>
   * @public
   */
  UseCaseId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the use case.</p>
   * @public
   */
  UseCaseArn?: string | undefined;
}

/**
 * <p>Configuration settings for auto-accept for a specific channel.</p>
 * @public
 */
export interface AutoAcceptConfig {
  /**
   * <p>The channel for this auto-accept configuration. Valid values: VOICE, CHAT, TASK, EMAIL.</p>
   * @public
   */
  Channel: Channel | undefined;

  /**
   * <p>Indicates whether auto-accept is enabled for this channel. When enabled, available agents are automatically connected to contacts from this channel.</p>
   * @public
   */
  AutoAccept: boolean | undefined;

  /**
   * <p>Indicates whether auto-accept is enabled for agent-first callbacks. This setting only applies to the VOICE channel.</p>
   * @public
   */
  AgentFirstCallbackAutoAccept?: boolean | undefined;
}

/**
 * <p>Contains information about the identity of a user.</p>
 *          <note>
 *             <p>For Connect Customer instances that are created with the <code>EXISTING_DIRECTORY</code> identity management
 *     type, <code>FirstName</code>, <code>LastName</code>, and <code>Email</code> cannot be updated from within Connect Customer because they are managed by the directory.</p>
 *          </note>
 *          <important>
 *             <p>The <code>FirstName</code> and <code>LastName</code> length constraints below apply only to instances using
 *     SAML for identity management. If you are using Connect Customer for identity management, the length constraints
 *     are 1-255 for <code>FirstName</code>, and 1-256 for <code>LastName</code>. </p>
 *          </important>
 * @public
 */
export interface UserIdentityInfo {
  /**
   * <p>The first name. This is required if you are using Connect Customer or SAML for identity management. Inputs
   *    must be in Unicode Normalization Form C (NFC). Text containing characters in a non-NFC form (for example, decomposed
   *    characters or combining marks) are not accepted.</p>
   * @public
   */
  FirstName?: string | undefined;

  /**
   * <p>The last name. This is required if you are using Connect Customer or SAML for identity management. Inputs must
   *    be in Unicode Normalization Form C (NFC). Text containing characters in a non-NFC form (for example, decomposed
   *    characters or combining marks) are not accepted.</p>
   * @public
   */
  LastName?: string | undefined;

  /**
   * <p>The email address. If you are using SAML for identity management and include this parameter, an error is
   *    returned.</p>
   * @public
   */
  Email?: string | undefined;

  /**
   * <p>The user's secondary email address. If you provide a secondary email, the user receives email notifications -
   *    other than password reset notifications - to this email address instead of to their primary email address.</p>
   *          <p>Pattern: <code>(?=^.\{0,265\}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]\{2,63\}</code>
   *          </p>
   * @public
   */
  SecondaryEmail?: string | undefined;

  /**
   * <p>The user's mobile number.</p>
   * @public
   */
  Mobile?: string | undefined;
}

/**
 * <p>Configuration settings for persistent connection for a specific channel.</p>
 * @public
 */
export interface PersistentConnectionConfig {
  /**
   * <p>Configuration settings for persistent connection. <b>Only <code>VOICE</code> is supported for this data type.</b>
   *          </p>
   * @public
   */
  Channel: Channel | undefined;

  /**
   * <p>Indicates whether persistent connection is enabled. When enabled, the agent's connection is maintained after a call ends, enabling subsequent calls to connect faster.</p>
   * @public
   */
  PersistentConnection: boolean | undefined;
}

/**
 * <p>Contains information about the phone configuration settings for a user.</p>
 * @public
 */
export interface UserPhoneConfig {
  /**
   * <p>The phone type.</p>
   * @public
   */
  PhoneType?: PhoneType | undefined;

  /**
   * <p>The Auto accept setting.</p>
   * @public
   */
  AutoAccept?: boolean | undefined;

  /**
   * <p>The After Call Work (ACW) timeout setting, in seconds. This parameter has a minimum value of 0 and a maximum
   *    value of 2,000,000 seconds (24 days). For the CHAT channel, the maximum for a specific duration is 5,400 seconds (90 minutes); higher values end ACW after 90 minutes.
   *    For all channels, including chat, you can enter 0 if you don't want to allocate a specific amount of ACW time. It
   *    essentially means an indefinite amount of time. When the conversation ends, ACW starts; the agent must choose Close
   *    contact to end ACW. </p>
   *          <note>
   *             <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in
   *     milliseconds. </p>
   *          </note>
   * @public
   */
  AfterContactWorkTimeLimit?: number | undefined;

  /**
   * <p>The phone number for the user's desk phone.</p>
   * @public
   */
  DeskPhoneNumber?: string | undefined;

  /**
   * <p>The persistent connection setting for the user.</p>
   * @public
   */
  PersistentConnection?: boolean | undefined;
}

/**
 * <p>Configuration settings for phone type and phone number.</p>
 * @public
 */
export interface PhoneNumberConfig {
  /**
   * <p>The channel for this phone number configuration. <b>Only <code>VOICE</code> is supported for this data type.</b>
   *          </p>
   * @public
   */
  Channel: Channel | undefined;

  /**
   * <p>The phone type. Valid values: SOFT_PHONE, DESK_PHONE.</p>
   * @public
   */
  PhoneType: PhoneType | undefined;

  /**
   * <p>The phone number for the user's desk phone.</p>
   * @public
   */
  PhoneNumber?: string | undefined;
}

/**
 * <p>Configuration settings for voice enhancement.</p>
 * @public
 */
export interface VoiceEnhancementConfig {
  /**
   * <p>The channel for this voice enhancement configuration. <b>Only <code>VOICE</code> is supported for this data type.</b>
   *          </p>
   * @public
   */
  Channel: Channel | undefined;

  /**
   * <p>The voice enhancement mode.</p>
   * @public
   */
  VoiceEnhancementMode: VoiceEnhancementMode | undefined;
}

/**
 * @public
 */
export interface CreateUserRequest {
  /**
   * <p>The user name for the account. For instances not using SAML for identity management, the user name can include
   *    up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters
   *    from [a-zA-Z0-9_-.\@]+.</p>
   *          <p>Username can include @ only if used in an email format. For example:</p>
   *          <ul>
   *             <li>
   *                <p>Correct: testuser</p>
   *             </li>
   *             <li>
   *                <p>Correct: testuser@example.com</p>
   *             </li>
   *             <li>
   *                <p>Incorrect: testuser@example</p>
   *             </li>
   *          </ul>
   * @public
   */
  Username: string | undefined;

  /**
   * <p>The password for the user account. A password is required if you are using Connect Customer for identity
   *    management. Otherwise, it is an error to include a password.</p>
   * @public
   */
  Password?: string | undefined;

  /**
   * <p>The information about the identity of the user.</p>
   * @public
   */
  IdentityInfo?: UserIdentityInfo | undefined;

  /**
   * <p>The phone settings for the user. This parameter is optional. If not provided, the user can be configured using channel-specific parameters such as <code>AutoAcceptConfigs</code>, <code>AfterContactWorkConfigs</code>, <code>PhoneNumberConfigs</code>, <code>PersistentConnectionConfigs</code>, and <code>VoiceEnhancementConfigs</code>.</p>
   * @public
   */
  PhoneConfig?: UserPhoneConfig | undefined;

  /**
   * <p>The identifier of the user account in the directory used for identity management. If Connect Customer cannot
   *    access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume
   *    that Connect Customer cannot access the directory. Otherwise, the identity information is used to authenticate
   *    users from your directory.</p>
   *          <p>This parameter is required if you are using an existing directory for identity management in Connect Customer
   *    when Connect Customer cannot access your directory to authenticate users. If you are using SAML for identity
   *    management and include this parameter, an error is returned.</p>
   * @public
   */
  DirectoryUserId?: string | undefined;

  /**
   * <p>The identifier of the security profile for the user.</p>
   * @public
   */
  SecurityProfileIds: string[] | undefined;

  /**
   * <p>The identifier of the routing profile for the user.</p>
   * @public
   */
  RoutingProfileId: string | undefined;

  /**
   * <p>The identifier of the hierarchy group for the user.</p>
   * @public
   */
  HierarchyGroupId?: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The list of auto-accept configuration settings for each channel.</p>
   * @public
   */
  AutoAcceptConfigs?: AutoAcceptConfig[] | undefined;

  /**
   * <p>The list of after contact work (ACW) timeout configuration settings for each channel.</p>
   * @public
   */
  AfterContactWorkConfigs?: AfterContactWorkConfigPerChannel[] | undefined;

  /**
   * <p>The list of phone number configuration settings for each channel.</p>
   * @public
   */
  PhoneNumberConfigs?: PhoneNumberConfig[] | undefined;

  /**
   * <p>The list of persistent connection configuration settings for each channel.</p>
   * @public
   */
  PersistentConnectionConfigs?: PersistentConnectionConfig[] | undefined;

  /**
   * <p>The list of voice enhancement configuration settings for each channel.</p>
   * @public
   */
  VoiceEnhancementConfigs?: VoiceEnhancementConfig[] | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateUserResponse {
  /**
   * <p>The identifier of the user account.</p>
   * @public
   */
  UserId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the user account.</p>
   * @public
   */
  UserArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateUserHierarchyGroupRequest {
  /**
   * <p>The name of the user hierarchy group. Must not be more than 100 characters.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID
   *    is null.</p>
   * @public
   */
  ParentGroupId?: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateUserHierarchyGroupResponse {
  /**
   * <p>The identifier of the hierarchy group.</p>
   * @public
   */
  HierarchyGroupId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the hierarchy group. </p>
   * @public
   */
  HierarchyGroupArn?: string | undefined;
}

/**
 * <p>View content containing all content necessary to render a view except for runtime input data and the runtime
 *    input schema, which is auto-generated by this operation.</p>
 * @public
 */
export interface ViewInputContent {
  /**
   * <p>The view template representing the structure of the view.</p>
   * @public
   */
  Template?: string | undefined;

  /**
   * <p>A list of possible actions from the view.</p>
   * @public
   */
  Actions?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateViewRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   *    instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique Id for each create view request to avoid duplicate view creation. For example, the view is idempotent
   *    ClientToken is provided.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>Indicates the view status as either <code>SAVED</code> or <code>PUBLISHED</code>. The <code>PUBLISHED</code>
   *    status will initiate validation on the content.</p>
   * @public
   */
  Status: ViewStatus | undefined;

  /**
   * <p>View content containing all content necessary to render a view except for runtime input data.</p>
   *          <p>The total uncompressed content has a maximum file size of 400kB.</p>
   * @public
   */
  Content: ViewInputContent | undefined;

  /**
   * <p>The description of the view.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The name of the view.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The tags associated with the view resource (not specific to view version).These tags can be used to organize,
   *    track, or control access for this resource. For example, \{ "tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>View content containing all content necessary to render a view except for runtime input data.</p>
 * @public
 */
export interface ViewContent {
  /**
   * <p>The data schema matching data that the view template must be provided to render.</p>
   * @public
   */
  InputSchema?: string | undefined;

  /**
   * <p>The view template representing the structure of the view.</p>
   * @public
   */
  Template?: string | undefined;

  /**
   * <p>A list of possible actions from the view.</p>
   * @public
   */
  Actions?: string[] | undefined;
}

/**
 * <p>A view resource object. Contains metadata and content necessary to render the view.</p>
 * @public
 */
export interface View {
  /**
   * <p>The identifier of the view.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the view.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the view.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>Indicates the view status as either <code>SAVED</code> or <code>PUBLISHED</code>. The <code>PUBLISHED</code>
   *    status will initiate validation on the content.</p>
   * @public
   */
  Status?: ViewStatus | undefined;

  /**
   * <p>The type of the view - <code>CUSTOMER_MANAGED</code>.</p>
   * @public
   */
  Type?: ViewType | undefined;

  /**
   * <p>The description of the view.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Current version of the view.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>The description of the version.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>View content containing all content necessary to render a view except for runtime input data.</p>
   * @public
   */
  Content?: ViewContent | undefined;

  /**
   * <p>The tags associated with the view resource (not specific to view version).</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The timestamp of when the view was created.</p>
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * <p>Latest timestamp of the <code>UpdateViewContent</code> or <code>CreateViewVersion</code> operations.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>Indicates the checksum value of the latest published view content.</p>
   * @public
   */
  ViewContentSha256?: string | undefined;
}

/**
 * @public
 */
export interface CreateViewResponse {
  /**
   * <p>A view resource object. Contains metadata and content necessary to render the view.</p>
   * @public
   */
  View?: View | undefined;
}

/**
 * @public
 */
export interface CreateViewVersionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   *    instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the view. Both <code>ViewArn</code> and <code>ViewId</code> can be used.</p>
   * @public
   */
  ViewId: string | undefined;

  /**
   * <p>The description for the version being published.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>Indicates the checksum value of the latest published view content.</p>
   * @public
   */
  ViewContentSha256?: string | undefined;
}

/**
 * @public
 */
export interface CreateViewVersionResponse {
  /**
   * <p>All view data is contained within the View object.</p>
   * @public
   */
  View?: View | undefined;
}

/**
 * @public
 */
export interface CreateVocabularyRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return
   *    the previous response without creating a vocabulary again.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique name of the custom vocabulary.</p>
   * @public
   */
  VocabularyName: string | undefined;

  /**
   * <p>The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see
   * <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a>
   *          </p>
   * @public
   */
  LanguageCode: VocabularyLanguageCode | undefined;

  /**
   * <p>The content of the custom vocabulary in plain-text format with a table of values. Each row in the table
   *    represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and
   *     <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more
   *    information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a
   *     table</a>.</p>
   * @public
   */
  Content: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateVocabularyResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the custom vocabulary.</p>
   * @public
   */
  VocabularyArn: string | undefined;

  /**
   * <p>The identifier of the custom vocabulary.</p>
   * @public
   */
  VocabularyId: string | undefined;

  /**
   * <p>The current state of the custom vocabulary.</p>
   * @public
   */
  State: VocabularyState | undefined;
}

/**
 * <p>Contains logo image configuration for workspace themes.</p>
 * @public
 */
export interface ImagesLogo {
  /**
   * <p>The default logo image displayed in the workspace.</p>
   * @public
   */
  Default?: string | undefined;

  /**
   * <p>The favicon image displayed in the browser tab.</p>
   * @public
   */
  Favicon?: string | undefined;
}

/**
 * <p>Contains image configuration for a workspace theme.</p>
 * @public
 */
export interface WorkspaceThemeImages {
  /**
   * <p>The logo images used in the workspace.</p>
   * @public
   */
  Logo?: ImagesLogo | undefined;
}

/**
 * <p>Contains color configuration for canvas elements in a workspace theme.</p>
 * @public
 */
export interface PaletteCanvas {
  /**
   * <p>The background color for container elements.</p>
   * @public
   */
  ContainerBackground?: string | undefined;

  /**
   * <p>The background color for page elements.</p>
   * @public
   */
  PageBackground?: string | undefined;

  /**
   * <p>The background color for active elements.</p>
   * @public
   */
  ActiveBackground?: string | undefined;
}

/**
 * <p>Contains color configuration for header elements in a workspace theme.</p>
 * @public
 */
export interface PaletteHeader {
  /**
   * <p>The background color of the header.</p>
   * @public
   */
  Background?: string | undefined;

  /**
   * <p>The text color in the header.</p>
   * @public
   */
  Text?: string | undefined;

  /**
   * <p>The text color when hovering over header elements.</p>
   * @public
   */
  TextHover?: string | undefined;

  /**
   * <p>Whether to invert the colors of action buttons in the header.</p>
   * @public
   */
  InvertActionsColors?: boolean | undefined;
}

/**
 * <p>Contains color configuration for navigation elements in a workspace theme.</p>
 * @public
 */
export interface PaletteNavigation {
  /**
   * <p>The background color of the navigation area.</p>
   * @public
   */
  Background?: string | undefined;

  /**
   * <p>The background color when hovering over navigation text.</p>
   * @public
   */
  TextBackgroundHover?: string | undefined;

  /**
   * <p>The background color for active navigation items.</p>
   * @public
   */
  TextBackgroundActive?: string | undefined;

  /**
   * <p>The text color in the navigation area.</p>
   * @public
   */
  Text?: string | undefined;

  /**
   * <p>The text color when hovering over navigation items.</p>
   * @public
   */
  TextHover?: string | undefined;

  /**
   * <p>The text color for active navigation items.</p>
   * @public
   */
  TextActive?: string | undefined;

  /**
   * <p>Whether to invert the colors of action buttons in the navigation area.</p>
   * @public
   */
  InvertActionsColors?: boolean | undefined;
}

/**
 * <p>Contains primary color configuration for a workspace theme.</p>
 * @public
 */
export interface PalettePrimary {
  /**
   * <p>The default primary color used throughout the workspace.</p>
   * @public
   */
  Default?: string | undefined;

  /**
   * <p>The primary color used for active states.</p>
   * @public
   */
  Active?: string | undefined;

  /**
   * <p>The text color that contrasts with the primary color for readability.</p>
   * @public
   */
  ContrastText?: string | undefined;
}

/**
 * <p>Contains color palette configuration for different areas of a workspace.</p>
 * @public
 */
export interface WorkspaceThemePalette {
  /**
   * <p>The color configuration for the header area.</p>
   * @public
   */
  Header?: PaletteHeader | undefined;

  /**
   * <p>The color configuration for the navigation area.</p>
   * @public
   */
  Navigation?: PaletteNavigation | undefined;

  /**
   * <p>The color configuration for the canvas area.</p>
   * @public
   */
  Canvas?: PaletteCanvas | undefined;

  /**
   * <p>The primary color configuration used throughout the workspace.</p>
   * @public
   */
  Primary?: PalettePrimary | undefined;
}

/**
 * <p>Contains font family configuration for workspace themes.</p>
 * @public
 */
export interface FontFamily {
  /**
   * <p>The default font family to use in the workspace theme.</p>
   * @public
   */
  Default?: WorkspaceFontFamily | undefined;
}

/**
 * <p>Contains typography configuration for a workspace theme.</p>
 * @public
 */
export interface WorkspaceThemeTypography {
  /**
   * <p>The font family configuration for text in the workspace.</p>
   * @public
   */
  FontFamily?: FontFamily | undefined;
}

/**
 * <p>Contains detailed theme configuration for a workspace, including colors, images, and typography.</p>
 * @public
 */
export interface WorkspaceThemeConfig {
  /**
   * <p>The color palette configuration for the workspace theme.</p>
   * @public
   */
  Palette?: WorkspaceThemePalette | undefined;

  /**
   * <p>The image assets used in the workspace theme.</p>
   * @public
   */
  Images?: WorkspaceThemeImages | undefined;

  /**
   * <p>The typography configuration for the workspace theme.</p>
   * @public
   */
  Typography?: WorkspaceThemeTypography | undefined;
}

/**
 * <p>Contains theme configuration for a workspace, supporting both light and dark modes.</p>
 * @public
 */
export interface WorkspaceTheme {
  /**
   * <p>The theme configuration for light mode.</p>
   * @public
   */
  Light?: WorkspaceThemeConfig | undefined;

  /**
   * <p>The theme configuration for dark mode.</p>
   * @public
   */
  Dark?: WorkspaceThemeConfig | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in
   *    the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The name of the workspace. Must be unique within the instance and can contain 1-127 characters.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the workspace. Maximum length is 250 characters.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The theme configuration for the workspace, including colors and styling.</p>
   * @public
   */
  Theme?: WorkspaceTheme | undefined;

  /**
   * <p>The title displayed for the workspace.</p>
   * @public
   */
  Title?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, <code>\{ "Tags":
   *     \{"key1":"value1", "key2":"value2"\} \}</code>.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceResponse {
  /**
   * <p>The identifier of the workspace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the workspace.</p>
   * @public
   */
  WorkspaceArn: string | undefined;
}

/**
 * @public
 */
export interface CreateWorkspacePageRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in
   *    the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the workspace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the view to associate with the page.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The page identifier. Valid system pages include <code>HOME</code> and <code>AGENT_EXPERIENCE</code>. Custom
   *    pages cannot use the <code>aws:</code> or <code>connect:</code> prefixes.</p>
   * @public
   */
  Page: string | undefined;

  /**
   * <p>The URL-friendly identifier for the page.</p>
   * @public
   */
  Slug?: string | undefined;

  /**
   * <p>A JSON string containing input parameters for the view, validated against the view's input schema.</p>
   * @public
   */
  InputData?: string | undefined;
}

/**
 * @public
 */
export interface CreateWorkspacePageResponse {}

/**
 * @public
 */
export interface DeactivateEvaluationFormRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the evaluation form.</p>
   * @public
   */
  EvaluationFormId: string | undefined;

  /**
   * <p>A version of the evaluation form. If the version property is not provided, the latest version of the evaluation form is
   *    deactivated.</p>
   * @public
   */
  EvaluationFormVersion: number | undefined;
}

/**
 * @public
 */
export interface DeactivateEvaluationFormResponse {
  /**
   * <p>The unique identifier for the evaluation form.</p>
   * @public
   */
  EvaluationFormId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the evaluation form resource.</p>
   * @public
   */
  EvaluationFormArn: string | undefined;

  /**
   * <p>The version of the deactivated evaluation form resource.</p>
   * @public
   */
  EvaluationFormVersion: number | undefined;
}

/**
 * @public
 */
export interface DeleteAllEntitySessionsRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the entity whose sessions you want to delete. For <code>USER</code>, use the user ID or
   *    the user ARN.</p>
   * @public
   */
  EntityId: string | undefined;

  /**
   * <p>The type of entity whose sessions you want to delete.</p>
   *          <note>
   *             <p>The only valid value is <code>USER</code>, which signs out a user in your Connect Customer
   *     instance.</p>
   *          </note>
   * @public
   */
  EntityType: SessionEntityType | undefined;
}

/**
 * @public
 */
export interface DeleteAllEntitySessionsResponse {}

/**
 * Request to DeleteAttachedFile API
 * @public
 */
export interface DeleteAttachedFileRequest {
  /**
   * <p>The unique identifier of the Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier of the attached file resource.</p>
   * @public
   */
  FileId: string | undefined;

  /**
   * <p>The resource to which the attached file is (being) uploaded to. The supported resources are <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cases.html">Cases</a>, <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-email-channel.html">Email</a>, and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-getting-started-tasks.html">Task</a>.</p>
   *          <note>
   *             <p>This value must be a valid ARN.</p>
   *          </note>
   * @public
   */
  AssociatedResourceArn: string | undefined;
}

/**
 * Response from DeleteAttachedFile API
 * @public
 */
export interface DeleteAttachedFileResponse {}

/**
 * @public
 */
export interface DeleteContactDataRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the contact. You can delete PII only from a contact that has been
   *    disconnected (is in a terminated state).</p>
   * @public
   */
  ContactId: string | undefined;

  /**
   * <p>The categories of PII to redact from the contact. Specify one or more of the following values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>CUSTOMER_ENDPOINT</code> – The customer's contact endpoint.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ADDITIONAL_EMAIL_RECIPIENTS</code> – Additional recipients on an email contact (email channel only).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>EMAIL_SUBJECT</code> – The subject line of an email contact (email channel only).</p>
   *             </li>
   *          </ul>
   * @public
   */
  ContactFields: ContactField[] | undefined;
}

/**
 * @public
 */
export interface DeleteContactDataResponse {}

/**
 * @public
 */
export interface DeleteContactEvaluationRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the contact evaluation.</p>
   * @public
   */
  EvaluationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteContactFlowRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  ContactFlowId: string | undefined;
}

/**
 * @public
 */
export interface DeleteContactFlowResponse {}

/**
 * @public
 */
export interface DeleteContactFlowAliasRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  ContactFlowId: string | undefined;

  /**
   * <p>The identifier of the alias.</p>
   * @public
   */
  AliasId: string | undefined;
}

/**
 * @public
 */
export interface DeleteContactFlowAliasResponse {}

/**
 * @public
 */
export interface DeleteContactFlowModuleRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow module.</p>
   * @public
   */
  ContactFlowModuleId: string | undefined;
}

/**
 * @public
 */
export interface DeleteContactFlowModuleResponse {}

/**
 * @public
 */
export interface DeleteContactFlowModuleAliasRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow module.</p>
   * @public
   */
  ContactFlowModuleId: string | undefined;

  /**
   * <p>The identifier of the alias.</p>
   * @public
   */
  AliasId: string | undefined;
}

/**
 * @public
 */
export interface DeleteContactFlowModuleAliasResponse {}

/**
 * @public
 */
export interface DeleteContactFlowModuleVersionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow module.</p>
   * @public
   */
  ContactFlowModuleId: string | undefined;

  /**
   * <p>The version of the flow module to delete.</p>
   * @public
   */
  ContactFlowModuleVersion: number | undefined;
}

/**
 * @public
 */
export interface DeleteContactFlowModuleVersionResponse {}

/**
 * @public
 */
export interface DeleteContactFlowVersionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  ContactFlowId: string | undefined;

  /**
   * <p>The identifier of the flow version.</p>
   * @public
   */
  ContactFlowVersion: number | undefined;
}

/**
 * @public
 */
export interface DeleteContactFlowVersionResponse {}

/**
 * @public
 */
export interface DeleteDataTableRequest {
  /**
   * <p>The unique identifier for the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the data table to delete. Must also accept the table ARN. Fails with an error if the
   *    version is provided and is not $LATEST.</p>
   * @public
   */
  DataTableId: string | undefined;
}

/**
 * @public
 */
export interface DeleteDataTableResponse {}

/**
 * @public
 */
export interface DeleteDataTableAttributeRequest {
  /**
   * <p>The unique identifier for the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the data table.</p>
   * @public
   */
  DataTableId: string | undefined;

  /**
   * <p>The name of the attribute to delete.</p>
   * @public
   */
  AttributeName: string | undefined;
}

/**
 * @public
 */
export interface DeleteDataTableAttributeResponse {
  /**
   * <p>The updated lock version of the data table.</p>
   * @public
   */
  LockVersion: DataTableLockVersion | undefined;
}

/**
 * @public
 */
export interface DeleteEmailAddressRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the email address.</p>
   * @public
   */
  EmailAddressId: string | undefined;
}

/**
 * @public
 */
export interface DeleteEmailAddressResponse {}

/**
 * @public
 */
export interface DeleteEvaluationFormRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the evaluation form.</p>
   * @public
   */
  EvaluationFormId: string | undefined;

  /**
   * <p>The unique identifier for the evaluation form.</p>
   * @public
   */
  EvaluationFormVersion?: number | undefined;
}

/**
 * @public
 */
export interface DeleteExtractionDefinitionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the extraction definition to delete.</p>
   * @public
   */
  ExtractionDefinitionId: string | undefined;
}

/**
 * @public
 */
export interface DeleteExtractionDefinitionResponse {}

/**
 * @public
 */
export interface DeleteHoursOfOperationRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the hours of operation.</p>
   * @public
   */
  HoursOfOperationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteHoursOfOperationOverrideRequest {
  /**
   * <p>The identifier of the Connect Customer instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the hours of operation.</p>
   * @public
   */
  HoursOfOperationId: string | undefined;

  /**
   * <p>The identifier for the hours of operation override.</p>
   * @public
   */
  HoursOfOperationOverrideId: string | undefined;
}

/**
 * @public
 */
export interface DeleteInstanceRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteIntegrationAssociationRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the integration association.</p>
   * @public
   */
  IntegrationAssociationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteMetricRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the metric to delete.</p>
   * @public
   */
  MetricId: string | undefined;
}

/**
 * @public
 */
export interface DeleteMetricResponse {}

/**
 * @public
 */
export interface DeleteNotificationRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the notification to delete.</p>
   * @public
   */
  NotificationId: string | undefined;
}

/**
 * <p>The response from deleting a notification.</p>
 * @public
 */
export interface DeleteNotificationResponse {}

/**
 * @public
 */
export interface DeletePredefinedAttributeRequest {
  /**
   * <p> The identifier of the Connect Customer instance. You can find the instance ID in the Amazon Resource Name (ARN) of the
   *    instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p> The name of the predefined attribute.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface DeletePromptRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the prompt.</p>
   * @public
   */
  PromptId: string | undefined;
}

/**
 * @public
 */
export interface DeletePushNotificationRegistrationRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name
   *    (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the registration.</p>
   * @public
   */
  RegistrationId: string | undefined;

  /**
   * <p>The identifier of the contact within the Connect Customer instance.</p>
   * @public
   */
  ContactId: string | undefined;
}

/**
 * @public
 */
export interface DeletePushNotificationRegistrationResponse {}

/**
 * @public
 */
export interface DeleteQueueRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the queue.</p>
   * @public
   */
  QueueId: string | undefined;
}

/**
 * @public
 */
export interface DeleteQuickConnectRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the quick connect.</p>
   * @public
   */
  QuickConnectId: string | undefined;
}

/**
 * @public
 */
export interface DeleteRoutingProfileRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the routing profile.</p>
   * @public
   */
  RoutingProfileId: string | undefined;
}

/**
 * @public
 */
export interface DeleteRuleRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the rule.</p>
   * @public
   */
  RuleId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSecurityProfileRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the security profle.</p>
   * @public
   */
  SecurityProfileId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSessionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the session to delete.</p>
   * @public
   */
  SessionId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSessionResponse {}

/**
 * @public
 */
export interface DeleteTaskTemplateRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the task template.</p>
   * @public
   */
  TaskTemplateId: string | undefined;
}

/**
 * @public
 */
export interface DeleteTaskTemplateResponse {}

/**
 * @public
 */
export interface DeleteTestCaseRequest {
  /**
   * <p>The identifier of the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the test case to delete.</p>
   * @public
   */
  TestCaseId: string | undefined;
}

/**
 * @public
 */
export interface DeleteTestCaseResponse {}

/**
 * @public
 */
export interface DeleteTrafficDistributionGroupRequest {
  /**
   * <p>The identifier of the traffic distribution group.
   * This can be the ID or the ARN of the traffic distribution group.</p>
   * @public
   */
  TrafficDistributionGroupId: string | undefined;
}

/**
 * @public
 */
export interface DeleteTrafficDistributionGroupResponse {}

/**
 * @public
 */
export interface DeleteUseCaseRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the integration association.</p>
   * @public
   */
  IntegrationAssociationId: string | undefined;

  /**
   * <p>The identifier for the use case.</p>
   * @public
   */
  UseCaseId: string | undefined;
}

/**
 * @public
 */
export interface DeleteUserRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the user.</p>
   * @public
   */
  UserId: string | undefined;
}

/**
 * @public
 */
export interface DeleteUserHierarchyGroupRequest {
  /**
   * <p>The identifier of the hierarchy group.</p>
   * @public
   */
  HierarchyGroupId: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;
}

/**
 * @public
 */
export interface DeleteViewRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   *    instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the view. Both <code>ViewArn</code> and <code>ViewId</code> can be used.</p>
   * @public
   */
  ViewId: string | undefined;
}

/**
 * @public
 */
export interface DeleteViewResponse {}

/**
 * @public
 */
export interface DeleteViewVersionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   *    instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the view. Both <code>ViewArn</code> and <code>ViewId</code> can be used.</p>
   * @public
   */
  ViewId: string | undefined;

  /**
   * <p>The version number of the view.</p>
   * @public
   */
  ViewVersion: number | undefined;
}

/**
 * @public
 */
export interface DeleteViewVersionResponse {}

/**
 * @public
 */
export interface DeleteVocabularyRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the custom vocabulary.</p>
   * @public
   */
  VocabularyId: string | undefined;
}

/**
 * @public
 */
export interface DeleteVocabularyResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the custom vocabulary.</p>
   * @public
   */
  VocabularyArn: string | undefined;

  /**
   * <p>The identifier of the custom vocabulary.</p>
   * @public
   */
  VocabularyId: string | undefined;

  /**
   * <p>The current state of the custom vocabulary.</p>
   * @public
   */
  State: VocabularyState | undefined;
}

/**
 * @public
 */
export interface DeleteWorkspaceRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in
   *    the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the workspace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkspaceResponse {}

/**
 * @public
 */
export interface DeleteWorkspaceMediaRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in
   *    the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the workspace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The type of media to delete. Valid values are: <code>IMAGE_LOGO_FAVICON</code> and
   *     <code>IMAGE_LOGO_HORIZONTAL</code>.</p>
   * @public
   */
  MediaType: MediaType | undefined;
}

/**
 * @public
 */
export interface DeleteWorkspaceMediaResponse {}

/**
 * @public
 */
export interface DeleteWorkspacePageRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in
   *    the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the workspace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The page identifier.</p>
   * @public
   */
  Page: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkspacePageResponse {}

/**
 * @public
 */
export interface DescribeAgentStatusRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the agent status.</p>
   * @public
   */
  AgentStatusId: string | undefined;
}

/**
 * @public
 */
export interface DescribeAgentStatusResponse {
  /**
   * <p>The agent status.</p>
   * @public
   */
  AgentStatus?: AgentStatus | undefined;
}

/**
 * @public
 */
export interface DescribeAttachedFilesConfigurationRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The scope of the attachment. Valid values are <code>EMAIL</code>, <code>CHAT</code>, <code>CASE</code>, and <code>TASK</code>.</p>
   * @public
   */
  AttachmentScope: AttachmentScope | undefined;
}

/**
 * <p>The configuration for allowed file extensions.</p>
 * @public
 */
export interface ExtensionConfiguration {
  /**
   * <p>The list of allowed file extensions.</p>
   * @public
   */
  AllowedExtensions: AllowedExtension[] | undefined;
}

/**
 * <p>The configuration for attached files for a specific attachment scope.</p>
 * @public
 */
export interface AttachedFilesConfiguration {
  /**
   * <p>The identifier of the Connect Customer instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The scope of the attachment. Valid values are <code>EMAIL</code>, <code>CHAT</code>, <code>CASE</code>, and <code>TASK</code>.</p>
   * @public
   */
  AttachmentScope: AttachmentScope | undefined;

  /**
   * <p>The maximum size limit for attached files in bytes.</p>
   * @public
   */
  MaximumSizeLimitInBytes?: number | undefined;

  /**
   * <p>The configuration for allowed file extensions.</p>
   * @public
   */
  ExtensionConfiguration?: ExtensionConfiguration | undefined;

  /**
   * <p>The timestamp when the configuration was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeAttachedFilesConfigurationResponse {
  /**
   * <p>Information about the attached files configuration.</p>
   * @public
   */
  AttachedFilesConfiguration: AttachedFilesConfiguration | undefined;
}

/**
 * @public
 */
export interface DescribeAuthenticationProfileRequest {
  /**
   * <p>A unique identifier for the authentication profile. </p>
   * @public
   */
  AuthenticationProfileId: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;
}

/**
 * <p>This API is in preview release for Connect Customer and is subject to change. To
 * request access to this API, contact Amazon Web Services Support.</p>
 *          <p>Information about an authentication profile. An authentication profile is a resource that stores the
 *    authentication settings for users in your contact center. You use authentication profiles to set up IP address range
 *    restrictions and session timeouts. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/authentication-profiles.html">Set IP address restrictions or session
 *    timeouts</a>. </p>
 * @public
 */
export interface AuthenticationProfile {
  /**
   * <p>A unique identifier for the authentication profile. </p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the authentication profile.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name for the authentication profile.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description for the authentication profile.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>A list of IP address range strings that are allowed to access the Connect Customer instance. For more
   *    information about how to configure IP addresses, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/authentication-profiles.html#configure-ip-based-ac">Configure IP address based access
   *     control</a> in the <i>Connect Customer Administrator Guide</i>.</p>
   * @public
   */
  AllowedIps?: string[] | undefined;

  /**
   * <p>A list of IP address range strings that are blocked from accessing the Connect Customer instance. For more
   *    information about how to configure IP addresses, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/authentication-profiles.html#configure-ip-based-ac">Configure IP address based access
   *     control</a> in the <i>Connect Customer Administrator Guide</i>.</p>
   * @public
   */
  BlockedIps?: string[] | undefined;

  /**
   * <p>Shows whether the authentication profile is the default authentication profile for the Connect Customer
   *    instance. The default authentication profile applies to all agents in an Connect Customer instance, unless
   *    overridden by another authentication profile.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>The timestamp when the authentication profile was created.</p>
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * <p>The timestamp when the authentication profile was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where the authentication profile was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The short lived session duration configuration for users logged in to Connect Customer, in minutes. This value
   *    determines the maximum possible time before an agent is authenticated. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/authentication-profiles.html#configure-session-timeouts">Configure the session duration</a> in the <i>Connect Customer Administrator Guide</i>.</p>
   *
   * @deprecated (since 10/31/2025) PeriodicSessionDuration is deprecated. Use SessionInactivityDuration instead.
   * @public
   */
  PeriodicSessionDuration?: number | undefined;

  /**
   * <p>The long lived session duration for users logged in to Connect Customer, in minutes. After this time period,
   *    users must log in again. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/authentication-profiles.html#configure-session-timeouts">Configure the session
   *     duration</a> in the <i>Connect Customer Administrator Guide</i>.</p>
   * @public
   */
  MaxSessionDuration?: number | undefined;

  /**
   * <p>The period, in minutes, before an agent is automatically signed out of the contact center when they go
   *    inactive.</p>
   * @public
   */
  SessionInactivityDuration?: number | undefined;

  /**
   * <p>Determines if automatic logout on user inactivity is enabled.</p>
   * @public
   */
  SessionInactivityHandlingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeAuthenticationProfileResponse {
  /**
   * <p>The authentication profile object being described.</p>
   * @public
   */
  AuthenticationProfile?: AuthenticationProfile | undefined;
}

/**
 * @public
 */
export interface DescribeContactRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the contact.</p>
   * @public
   */
  ContactId: string | undefined;
}

/**
 * <p>Information about a case associated with a contact.</p>
 * @public
 */
export interface CaseEntry {
  /**
   * <p>Unique identifier of the case in UUID format.</p>
   * @public
   */
  CaseId?: string | undefined;

  /**
   * <p>A friendly number for the case. Reference numbers are not guaranteed to be unique.</p>
   * @public
   */
  CaseReferenceNumber?: string | undefined;

  /**
   * <p>The unique identifier of the case. Use this field to reference the case; it is stable and unique.</p>
   * @public
   */
  CaseReferenceId?: string | undefined;
}

/**
 * <p>Information about a participant's interactions in a contact.</p>
 * @public
 */
export interface ParticipantMetrics {
  /**
   * <p>The Participant's ID.</p>
   * @public
   */
  ParticipantId?: string | undefined;

  /**
   * <p>Information about the conversation participant. Following are the participant types: [Agent, Customer,
   *    Supervisor].</p>
   * @public
   */
  ParticipantType?: ParticipantType | undefined;

  /**
   * <p>A boolean flag indicating whether the chat conversation was abandoned by a Participant.</p>
   * @public
   */
  ConversationAbandon?: boolean | undefined;

  /**
   * <p>Number of chat messages sent by Participant.</p>
   * @public
   */
  MessagesSent?: number | undefined;

  /**
   * <p>Number of chat messages sent by Participant.</p>
   * @public
   */
  NumResponses?: number | undefined;

  /**
   * <p>Number of chat characters sent by Participant.</p>
   * @public
   */
  MessageLengthInChars?: number | undefined;

  /**
   * <p>Total chat response time by Participant.</p>
   * @public
   */
  TotalResponseTimeInMillis?: number | undefined;

  /**
   * <p>Maximum chat response time by Participant.</p>
   * @public
   */
  MaxResponseTimeInMillis?: number | undefined;

  /**
   * <p>Timestamp of last chat message by Participant.</p>
   * @public
   */
  LastMessageTimestamp?: Date | undefined;
}

/**
 * <p>Information about the overall participant interactions at the contact level.</p>
 * @public
 */
export interface ChatContactMetrics {
  /**
   * <p>A boolean flag indicating whether multiparty chat or supervisor barge were enabled on this contact.</p>
   * @public
   */
  MultiParty?: boolean | undefined;

  /**
   * <p>The number of chat messages on the contact.</p>
   * @public
   */
  TotalMessages?: number | undefined;

  /**
   * <p>The total number of bot and automated messages on a chat contact.</p>
   * @public
   */
  TotalBotMessages?: number | undefined;

  /**
   * <p>The total number of characters from bot and automated messages on a chat contact.</p>
   * @public
   */
  TotalBotMessageLengthInChars?: number | undefined;

  /**
   * <p>The time it took for a contact to end after the last customer message.</p>
   * @public
   */
  ConversationCloseTimeInMillis?: number | undefined;

  /**
   * <p>The number of conversation turns in a chat contact, which represents the back-and-forth exchanges between
   *    customer and other participants.</p>
   * @public
   */
  ConversationTurnCount?: number | undefined;

  /**
   * <p>The agent first response timestamp for a chat contact.</p>
   * @public
   */
  AgentFirstResponseTimestamp?: Date | undefined;

  /**
   * <p>The time for an agent to respond after obtaining a chat contact.</p>
   * @public
   */
  AgentFirstResponseTimeInMillis?: number | undefined;
}

/**
 * <p>Information about how agent, bot, and customer interact in a chat contact.</p>
 * @public
 */
export interface ChatMetrics {
  /**
   * <p>Information about the overall participant interactions at the contact level.</p>
   * @public
   */
  ChatContactMetrics?: ChatContactMetrics | undefined;

  /**
   * <p>Information about agent interactions in a contact.</p>
   * @public
   */
  AgentMetrics?: ParticipantMetrics | undefined;

  /**
   * <p>Information about customer interactions in a contact.</p>
   * @public
   */
  CustomerMetrics?: ParticipantMetrics | undefined;
}

/**
 * <p>A map of string key/value pairs that contain user-defined attributes which are lightly typed within the contact.
 *    This object is used only for task contacts. </p>
 * @public
 */
export interface ContactDetails {
  /**
   * <p>The name of the contact details.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>Teh description of the contact details.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * <p>Information about the contact evaluations where the key is the FormId, which is a unique identifier for the
 *    form.</p>
 * @public
 */
export interface ContactEvaluation {
  /**
   * <p>The <code>FormId</code> of the contact evaluation.</p>
   * @public
   */
  FormId?: string | undefined;

  /**
   * <p>The Amazon Resource Name for the evaluation form. It is always present.</p>
   * @public
   */
  EvaluationArn?: string | undefined;

  /**
   * <p>The status of the evaluation.</p>
   * @public
   */
  Status?: Status | undefined;

  /**
   * <p>The date and time when the evaluation was started, in UTC time.</p>
   * @public
   */
  StartTimestamp?: Date | undefined;

  /**
   * <p>The date and time when the evaluation was submitted, in UTC time.</p>
   * @public
   */
  EndTimestamp?: Date | undefined;

  /**
   * <p>The date and time when the evaluation was deleted, in UTC time.</p>
   * @public
   */
  DeleteTimestamp?: Date | undefined;

  /**
   * <p>The path where evaluation was exported.</p>
   * @public
   */
  ExportLocation?: string | undefined;
}

/**
 * <p>The per-channel conversational analytics configuration for a contact.</p>
 * @public
 */
export interface ContactLensChannelConfiguration {
  /**
   * <p>The conversational analytics modes enabled for the channel. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>RealTime</code> – Real-time analysis is enabled during the contact. Voice channel only.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PostContact</code> – Post-contact analysis is enabled after the contact ends. Voice channel only.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ContactLens</code> – Conversational analytics is enabled for the contact. Chat channel only.</p>
   *             </li>
   *          </ul>
   * @public
   */
  AnalyticsModes?: string[] | undefined;
}

/**
 * <p>The redaction configuration for conversational analytics transcripts.</p>
 * @public
 */
export interface ContactLensRedactionConfiguration {
  /**
   * <p>Specifies whether redaction is enabled for sensitive data, such as personal information, in the conversational analytics
   *    output. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Enable</code> – Redaction is applied according to the other values in this object.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Disable</code> – Redaction is not applied, and all other values in this object are ignored.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Behavior?: string | undefined;

  /**
   * <p>The redaction policy that determines which versions of the transcript are stored. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>None</code> – No redaction is applied.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>RedactedOnly</code> – Only the redacted transcript is stored.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>RedactedAndOriginal</code> – Both the redacted and the original transcript are stored.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Policy?: string | undefined;

  /**
   * <p>The entity types to redact from the transcript (for example, <code>NAME</code>, <code>EMAIL</code>,
   *    <code>ADDRESS</code>).</p>
   * @public
   */
  Entities?: string[] | undefined;

  /**
   * <p>How sensitive information is masked in the transcript. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PII</code> – All redacted entities are replaced with the <code>[PII]</code> string.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>EntityType</code> – All redacted entities are replaced with the label of the entity. For example, when
   *      the <code>EMAIL</code> entity is configured for redaction, emails in the transcript are replaced with the
   *      <code>[EMAIL]</code> string.</p>
   *             </li>
   *          </ul>
   * @public
   */
  MaskMode?: string | undefined;
}

/**
 * <p>The conversational analytics sentiment analysis configuration for a contact.</p>
 * @public
 */
export interface ContactLensSentimentConfiguration {
  /**
   * <p>Specifies whether sentiment analysis is enabled for the contact. The default value is <code>Disable</code>. Valid
   *    values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Enable</code> – Sentiment analysis is performed on the contact.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Disable</code> – Sentiment analysis is not performed on the contact.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Behavior?: string | undefined;
}

/**
 * <p>The conversational analytics summary configuration for a contact.</p>
 * @public
 */
export interface ContactLensSummaryConfiguration {
  /**
   * <p>The conversational analytics summary modes enabled for the contact. Valid values: <code>PostContact</code> |
   *    <code>AutomatedInteraction</code> | <code>ContactChain</code>.</p>
   * @public
   */
  SummaryModes?: string[] | undefined;
}

/**
 * <p>The conversational analytics configuration settings for a contact.</p>
 * @public
 */
export interface ConversationalAnalyticsConfiguration {
  /**
   * <p>Specifies whether conversational analytics is enabled for the contact.</p>
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * <p>The language locale that conversational analytics uses to analyze the contact (for example, <code>en-US</code>).</p>
   * @public
   */
  LanguageLocale?: string | undefined;

  /**
   * <p>The language locales that conversational analytics uses to analyze the contact (for example, <code>en-US</code> and <code>es-ES</code>).</p>
   * @public
   */
  LanguageLocales?: string[] | undefined;

  /**
   * <p>The per-channel conversational analytics settings for the contact.</p>
   * @public
   */
  ChannelConfiguration?: ContactLensChannelConfiguration | undefined;

  /**
   * <p>The redaction configuration for the contact transcript.</p>
   * @public
   */
  RedactionConfiguration?: ContactLensRedactionConfiguration | undefined;

  /**
   * <p>The summary configuration for the contact.</p>
   * @public
   */
  SummaryConfiguration?: ContactLensSummaryConfiguration | undefined;

  /**
   * <p>The sentiment analysis configuration for the contact.</p>
   * @public
   */
  SentimentConfiguration?: ContactLensSentimentConfiguration | undefined;
}

/**
 * <p>The current processing state of conversational analytics for a contact, including the analysis status and, when
 *    applicable, the reason for that status.</p>
 * @public
 */
export interface ContactAnalysisReferenceState {
  /**
   * <p>The status of conversational analytics processing for the contact. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>REQUESTED</code> – Analysis has been requested for the contact and has not finished.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>COMPLETED</code> – Analysis finished successfully.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code> – Analysis did not finish successfully. See <code>StatusReason</code> for the cause.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status?: string | undefined;

  /**
   * <p>The reason for the current analysis status. This value is populated only when the status is
   *    <code>FAILED</code>.</p>
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * <p>Contains the conversational analytics configuration and state for a contact.</p>
 * @public
 */
export interface ConversationalAnalytics {
  /**
   * <p>The conversational analytics settings that apply to the contact.</p>
   * @public
   */
  Configuration?: ConversationalAnalyticsConfiguration | undefined;

  /**
   * <p>The current state of conversational analytics processing for the contact.</p>
   * @public
   */
  ContactAnalysisReferenceState?: ContactAnalysisReferenceState | undefined;
}

/**
 * <p>Information about the conversational analytics configuration applied to the contact. This field is present only for contacts
 *    where conversational analytics is enabled in the contact flow.</p>
 * @public
 */
export interface ContactLens {
  /**
   * <p>The conversational analytics configuration applied to the contact.</p>
   * @public
   */
  ConversationalAnalytics?: ConversationalAnalytics | undefined;
}

/**
 * <p>Information about the Customer on the contact.</p>
 * @public
 */
export interface Customer {
  /**
   * <p>Information regarding Customer’s device.</p>
   * @public
   */
  DeviceInfo?: DeviceInfo | undefined;

  /**
   * <p>The configuration for the allowed video and screen sharing capabilities for participants present over the call.
   *    For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/inapp-calling.html">Set up
   *     in-app, web, video calling, and screen sharing capabilities</a> in the <i>Connect Customer Administrator
   *     Guide</i>.</p>
   * @public
   */
  Capabilities?: ParticipantCapabilities | undefined;
}

/**
 * <p>Information about the endpoint.</p>
 * @public
 */
export interface EndpointInfo {
  /**
   * <p>Type of endpoint.</p>
   * @public
   */
  Type?: EndpointType | undefined;

  /**
   * <p>Address of the endpoint.</p>
   * @public
   */
  Address?: string | undefined;

  /**
   * <p>Display name of the endpoint.</p>
   * @public
   */
  DisplayName?: string | undefined;
}

/**
 * <p>Information about customer’s voice activity.</p>
 * @public
 */
export interface CustomerVoiceActivity {
  /**
   * <p>Timestamp that measures the beginning of the customer greeting from an outbound voice call.</p>
   * @public
   */
  GreetingStartTimestamp?: Date | undefined;

  /**
   * <p>Timestamp that measures the end of the customer greeting from an outbound voice call.</p>
   * @public
   */
  GreetingEndTimestamp?: Date | undefined;
}

/**
 * <p>Information about the call disconnect experience.</p>
 * @public
 */
export interface DisconnectDetails {
  /**
   * <p>Indicates the potential disconnection issues for a call. This field is not populated if the service does not
   *    detect potential issues.</p>
   * @public
   */
  PotentialDisconnectIssue?: string | undefined;
}

/**
 * <p>Information about the global resiliency configuration for the contact, including traffic distribution details.</p>
 * @public
 */
export interface GlobalResiliencyMetadata {
  /**
   * <p>The current AWS region in which the contact is active. This indicates where the contact is being processed in real-time.</p>
   * @public
   */
  ActiveRegion?: string | undefined;

  /**
   * <p>The AWS region where the contact was originally created and initiated. This may differ from the ActiveRegion if the contact has been transferred across regions.</p>
   * @public
   */
  OriginRegion?: string | undefined;

  /**
   * <p>The identifier of the traffic distribution group.</p>
   * @public
   */
  TrafficDistributionGroupId?: string | undefined;
}

/**
 * <p> Contact data associated with quick connect operations. </p>
 * @public
 */
export interface QuickConnectContactData {
  /**
   * <p> The contact ID for quick connect contact data. </p>
   * @public
   */
  ContactId?: string | undefined;

  /**
   * <p> Timestamp when the quick connect contact was initiated. </p>
   * @public
   */
  InitiationTimestamp?: Date | undefined;

  /**
   * <p> The quick connect ID. </p>
   * @public
   */
  QuickConnectId?: string | undefined;

  /**
   * <p> The name of the quick connect. </p>
   * @public
   */
  QuickConnectName?: string | undefined;

  /**
   * <p> The type of the quick connect. </p>
   * @public
   */
  QuickConnectType?: QuickConnectType | undefined;
}

/**
 * <p> Metadata information for next contact. </p>
 * @public
 */
export type NextContactMetadata =
  | NextContactMetadata.QuickConnectContactDataMember
  | NextContactMetadata.$UnknownMember;

/**
 * @public
 */
export namespace NextContactMetadata {
  /**
   * <p> Quick connect contact data for the next contact metadata. </p>
   * @public
   */
  export interface QuickConnectContactDataMember {
    QuickConnectContactData: QuickConnectContactData;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    QuickConnectContactData?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    QuickConnectContactData: (value: QuickConnectContactData) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p> Entry representing the next contact in a sequence. </p>
 * @public
 */
export interface NextContactEntry {
  /**
   * <p> The type of the next contact entry. </p>
   * @public
   */
  Type?: NextContactType | undefined;

  /**
   * <p> Metadata for the next contact entry. </p>
   * @public
   */
  NextContactMetadata?: NextContactMetadata | undefined;
}

/**
 * <p>Information about the quality of the Customer's media connection</p>
 * @public
 */
export interface CustomerQualityMetrics {
  /**
   * <p>Information about the audio quality of the Customer</p>
   * @public
   */
  Audio?: AudioQualityMetricsInfo | undefined;
}

/**
 * <p>Information about the quality of the participant's media connection.</p>
 * @public
 */
export interface QualityMetrics {
  /**
   * <p>Information about the quality of Agent media connection.</p>
   * @public
   */
  Agent?: AgentQualityMetrics | undefined;

  /**
   * <p>Information about the quality of Customer media connection.</p>
   * @public
   */
  Customer?: CustomerQualityMetrics | undefined;
}

/**
 * <p>If this contact was queued, this contains information about the queue. </p>
 * @public
 */
export interface QueueInfo {
  /**
   * <p>The unique identifier for the queue.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The timestamp when the contact was added to the queue.</p>
   * @public
   */
  EnqueueTimestamp?: Date | undefined;
}

/**
 * <p>Information about a voice recording, chat transcript, or screen recording.</p>
 * @public
 */
export interface RecordingInfo {
  /**
   * <p>Where the recording/transcript is stored.</p>
   * @public
   */
  StorageType?: StorageType | undefined;

  /**
   * <p>The location, in Amazon S3, for the recording/transcript.</p>
   * @public
   */
  Location?: string | undefined;

  /**
   * <p>Information about the media stream used during the conversation.</p>
   * @public
   */
  MediaStreamType?: MediaStreamType | undefined;

  /**
   * <p>Information about the conversation participant, whether they are an agent or contact. The participant types are
   *    as follows:</p>
   *          <ul>
   *             <li>
   *                <p>All</p>
   *             </li>
   *             <li>
   *                <p>Manager</p>
   *             </li>
   *             <li>
   *                <p>Agent</p>
   *             </li>
   *             <li>
   *                <p>Customer</p>
   *             </li>
   *             <li>
   *                <p>Thirdparty</p>
   *             </li>
   *             <li>
   *                <p>Supervisor</p>
   *             </li>
   *          </ul>
   * @public
   */
  ParticipantType?: ParticipantType | undefined;

  /**
   * <p>The number that identifies the Kinesis Video Streams fragment where the customer audio stream started.</p>
   * @public
   */
  FragmentStartNumber?: string | undefined;

  /**
   * <p>The number that identifies the Kinesis Video Streams fragment where the customer audio stream stopped.</p>
   * @public
   */
  FragmentStopNumber?: string | undefined;

  /**
   * <p>When the conversation of the last leg of the recording started in UTC time.</p>
   * @public
   */
  StartTimestamp?: Date | undefined;

  /**
   * <p>When the conversation of the last leg of recording stopped in UTC time.</p>
   * @public
   */
  StopTimestamp?: Date | undefined;

  /**
   * <p>The status of the recording/transcript.</p>
   * @public
   */
  Status?: RecordingStatus | undefined;

  /**
   * <p>If the recording/transcript was deleted, this is the reason entered for the deletion.</p>
   * @public
   */
  DeletionReason?: string | undefined;

  /**
   * <p> The location, in Amazon S3, for the unprocessed transcript if any media processing was performed. </p>
   * @public
   */
  UnprocessedTranscriptLocation?: string | undefined;
}

/**
 * <p>An object to specify the expiration of a routing step.</p>
 * @public
 */
export interface Expiry {
  /**
   * <p>The number of seconds to wait before expiring the routing step.</p>
   * @public
   */
  DurationInSeconds?: number | undefined;

  /**
   * <p>The timestamp indicating when the routing step expires.</p>
   * @public
   */
  ExpiryTimestamp?: Date | undefined;
}

/**
 * <p>An object to define AgentsCriteria.</p>
 * @public
 */
export interface MatchCriteria {
  /**
   * <p>An object to define agentIds.</p>
   * @public
   */
  AgentsCriteria?: AgentsCriteria | undefined;
}

/**
 * <p>An Object to define the minimum and maximum proficiency levels.</p>
 * @public
 */
export interface Range {
  /**
   * <p>The minimum proficiency level of the range.</p>
   * @public
   */
  MinProficiencyLevel?: number | undefined;

  /**
   * <p>The maximum proficiency level of the range.</p>
   * @public
   */
  MaxProficiencyLevel?: number | undefined;
}

/**
 * <p>An object to specify the predefined attribute condition.</p>
 * @public
 */
export interface AttributeCondition {
  /**
   * <p>The name of predefined attribute.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The value of predefined attribute.</p>
   * @public
   */
  Value?: string | undefined;

  /**
   * <p>The proficiency level of the condition.</p>
   * @public
   */
  ProficiencyLevel?: number | undefined;

  /**
   * <p>An Object to define the minimum and maximum proficiency levels.</p>
   * @public
   */
  Range?: Range | undefined;

  /**
   * <p>An object to define <code>AgentsCriteria</code>.</p>
   * @public
   */
  MatchCriteria?: MatchCriteria | undefined;

  /**
   * <p>The operator of the condition.</p>
   * @public
   */
  ComparisonOperator?: string | undefined;
}

/**
 * <p>Information about the task template used to create this contact.</p>
 * @public
 */
export interface TaskTemplateInfoV2 {
  /**
   * <p>The Amazon Resource Name (ARN) of the task template used to create this contact.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the task template used to create this contact.</p>
   * @public
   */
  Name?: string | undefined;
}

/**
 * <p>Information about the voicemails recorded for a voice contact.</p>
 * @public
 */
export interface VoicemailInfo {
  /**
   * <p>The number of voicemails recorded for the contact. Valid range is 1-3.</p>
   * @public
   */
  NumberOfVoicemails?: number | undefined;
}

/**
 * <p>Information about Connect Customer Wisdom.</p>
 * @public
 */
export interface WisdomInfo {
  /**
   * <p>The Amazon Resource Name (ARN) of the Wisdom session.</p>
   * @public
   */
  SessionArn?: string | undefined;

  /**
   * <p>The array of AI agents involved in the contact.</p>
   * @public
   */
  AiAgents?: AiAgentInfo[] | undefined;
}

/**
 * @public
 */
export interface DescribeContactEvaluationRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the contact evaluation.</p>
   * @public
   */
  EvaluationId: string | undefined;
}

/**
 * <p>The milliseconds offset for transcript reference in suggested answer.</p>
 * @public
 */
export interface EvaluationSuggestedAnswerTranscriptMillisecondOffsets {
  /**
   * <p>Offset in milliseconds from the beginning of the transcript.</p>
   * @public
   */
  BeginOffsetMillis: number | undefined;
}

/**
 * <p>Information about the point of interest in transcript provided to evaluation.</p>
 * @public
 */
export interface EvaluationTranscriptPointOfInterest {
  /**
   * <p>Offset in milliseconds from the beginning of transcript.</p>
   * @public
   */
  MillisecondOffsets?: EvaluationSuggestedAnswerTranscriptMillisecondOffsets | undefined;

  /**
   * <p>Segment of transcript.</p>
   * @public
   */
  TranscriptSegment?: string | undefined;
}

/**
 * <p>The Contact Lens category used by evaluation automation.</p>
 * @public
 */
export interface EvaluationAutomationRuleCategory {
  /**
   * <p>A category label.</p>
   * @public
   */
  Category: string | undefined;

  /**
   * <p>An automation condition for a Contact Lens category.</p>
   * @public
   */
  Condition: QuestionRuleCategoryAutomationCondition | undefined;

  /**
   * <p>A point of interest in a contact transcript that indicates match of condition.</p>
   * @public
   */
  PointsOfInterest?: EvaluationTranscriptPointOfInterest[] | undefined;
}

/**
 * <p>Analysis details providing explanation for Contact Lens automation decision.</p>
 * @public
 */
export interface EvaluationContactLensAnswerAnalysisDetails {
  /**
   * <p>A list of match rule categories.</p>
   * @public
   */
  MatchedRuleCategories?: EvaluationAutomationRuleCategory[] | undefined;
}

/**
 * <p>An analysis for a generative AI answer to the question.</p>
 * @public
 */
export interface EvaluationGenAIAnswerAnalysisDetails {
  /**
   * <p>Generative AI automation answer justification.</p>
   * @public
   */
  Justification?: string | undefined;

  /**
   * <p>Generative AI automation answer analysis points of interest.</p>
   * @public
   */
  PointsOfInterest?: EvaluationTranscriptPointOfInterest[] | undefined;
}

/**
 * <p>Detailed analysis results of the automated answer to the evaluation question.</p>
 * @public
 */
export type EvaluationQuestionAnswerAnalysisDetails =
  | EvaluationQuestionAnswerAnalysisDetails.ContactLensMember
  | EvaluationQuestionAnswerAnalysisDetails.GenAIMember
  | EvaluationQuestionAnswerAnalysisDetails.$UnknownMember;

/**
 * @public
 */
export namespace EvaluationQuestionAnswerAnalysisDetails {
  /**
   * <p>Analysis results from the generative AI automation for the question.</p>
   * @public
   */
  export interface GenAIMember {
    GenAI: EvaluationGenAIAnswerAnalysisDetails;
    ContactLens?: never;
    $unknown?: never;
  }

  /**
   * <p>Analysis results from the Contact Lens automation for the question.</p>
   * @public
   */
  export interface ContactLensMember {
    GenAI?: never;
    ContactLens: EvaluationContactLensAnswerAnalysisDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GenAI?: never;
    ContactLens?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GenAI: (value: EvaluationGenAIAnswerAnalysisDetails) => T;
    ContactLens: (value: EvaluationContactLensAnswerAnalysisDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Details of the input data used for automated question processing.</p>
 * @public
 */
export interface EvaluationQuestionInputDetails {
  /**
   * <p>Transcript type.</p>
   * @public
   */
  TranscriptType?: EvaluationTranscriptType | undefined;
}

/**
 * <p>Information about answer data for a contact evaluation. Answer data must be either string, numeric, or not
 *    applicable.</p>
 * @public
 */
export type EvaluationAnswerData =
  | EvaluationAnswerData.DateTimeValueMember
  | EvaluationAnswerData.NotApplicableMember
  | EvaluationAnswerData.NumericValueMember
  | EvaluationAnswerData.StringValueMember
  | EvaluationAnswerData.StringValuesMember
  | EvaluationAnswerData.$UnknownMember;

/**
 * @public
 */
export namespace EvaluationAnswerData {
  /**
   * <p>The string value for an answer in a contact evaluation.</p>
   * @public
   */
  export interface StringValueMember {
    StringValue: string;
    NumericValue?: never;
    StringValues?: never;
    DateTimeValue?: never;
    NotApplicable?: never;
    $unknown?: never;
  }

  /**
   * <p>The numeric value for an answer in a contact evaluation.</p>
   * @public
   */
  export interface NumericValueMember {
    StringValue?: never;
    NumericValue: number;
    StringValues?: never;
    DateTimeValue?: never;
    NotApplicable?: never;
    $unknown?: never;
  }

  /**
   * <p>String values provided as answers to evaluation questions.</p>
   * @public
   */
  export interface StringValuesMember {
    StringValue?: never;
    NumericValue?: never;
    StringValues: string[];
    DateTimeValue?: never;
    NotApplicable?: never;
    $unknown?: never;
  }

  /**
   * <p>Date and time value provided as an answer to an evaluation question.</p>
   * @public
   */
  export interface DateTimeValueMember {
    StringValue?: never;
    NumericValue?: never;
    StringValues?: never;
    DateTimeValue: string;
    NotApplicable?: never;
    $unknown?: never;
  }

  /**
   * <p>The flag to mark the question as not applicable.</p>
   * @public
   */
  export interface NotApplicableMember {
    StringValue?: never;
    NumericValue?: never;
    StringValues?: never;
    DateTimeValue?: never;
    NotApplicable: boolean;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    StringValue?: never;
    NumericValue?: never;
    StringValues?: never;
    DateTimeValue?: never;
    NotApplicable?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    StringValue: (value: string) => T;
    NumericValue: (value: number) => T;
    StringValues: (value: string[]) => T;
    DateTimeValue: (value: string) => T;
    NotApplicable: (value: boolean) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The information about the suggested answer for the question.</p>
 * @public
 */
export interface EvaluationSuggestedAnswer {
  /**
   * <p>Information about answer data for a contact evaluation. Answer data must be either string, numeric, or not
   *    applicable.</p>
   * @public
   */
  Value?: EvaluationAnswerData | undefined;

  /**
   * <p>The status of the suggested answer. D</p>
   * @public
   */
  Status: EvaluationSuggestedAnswerStatus | undefined;

  /**
   * <p>Details about the input used to question automation.</p>
   * @public
   */
  Input?: EvaluationQuestionInputDetails | undefined;

  /**
   * <p>Type of analysis used to provide suggested answer. Valid values: <code>CONTACT_LENS_DATA</code> |
   *    <code>GEN_AI</code> | <code>CONDITION</code>.</p>
   * @public
   */
  AnalysisType: EvaluationQuestionAnswerAnalysisType | undefined;

  /**
   * <p>Detailed analysis results.</p>
   * @public
   */
  AnalysisDetails?: EvaluationQuestionAnswerAnalysisDetails | undefined;
}

/**
 * <p>Information about output answers for a contact evaluation.</p>
 * @public
 */
export interface EvaluationAnswerOutput {
  /**
   * <p>The value for an answer in a contact evaluation.</p>
   * @public
   */
  Value?: EvaluationAnswerData | undefined;

  /**
   * <p>The system suggested value for an answer in a contact evaluation.</p>
   * @public
   */
  SystemSuggestedValue?: EvaluationAnswerData | undefined;

  /**
   * <p>Automation suggested answers for the questions.</p>
   * @public
   */
  SuggestedAnswers?: EvaluationSuggestedAnswer[] | undefined;
}

/**
 * <p>Information about the evaluation acknowledgement.</p>
 * @public
 */
export interface EvaluationAcknowledgement {
  /**
   * <p>When the agent acknowledged the evaluation.</p>
   * @public
   */
  AcknowledgedTime: Date | undefined;

  /**
   * <p>The agent who acknowledged the evaluation.</p>
   * @public
   */
  AcknowledgedBy: string | undefined;

  /**
   * <p>A comment from the agent when they confirmed they acknowledged the evaluation.</p>
   * @public
   */
  AcknowledgerComment?: string | undefined;
}

/**
 * <p>Details about automated evaluations.</p>
 * @public
 */
export interface AutoEvaluationDetails {
  /**
   * <p>Whether automated evaluation is enabled.</p>
   * @public
   */
  AutoEvaluationEnabled: boolean | undefined;

  /**
   * <p>The status of the contact auto-evaluation. </p>
   * @public
   */
  AutoEvaluationStatus?: AutoEvaluationStatus | undefined;
}

/**
 * <p>Information about a contact participant in the evaluation.</p>
 * @public
 */
export interface EvaluationContactParticipant {
  /**
   * <p>The role of the contact participant.</p>
   * @public
   */
  ContactParticipantRole?: ContactParticipantRole | undefined;

  /**
   * <p>The identifier for the contact participant.</p>
   * @public
   */
  ContactParticipantId?: string | undefined;
}

/**
 * <p>A comment provided when requesting an evaluation review.</p>
 * @public
 */
export interface EvaluationReviewRequestComment {
  /**
   * <p>The text content of the review request comment.</p>
   * @public
   */
  Comment?: string | undefined;

  /**
   * <p>The timestamp when the evaluation review request comment was created.</p>
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * <p>The user who created the evaluation review request comment.</p>
   * @public
   */
  CreatedBy?: string | undefined;
}

/**
 * <p>Metadata information about an evaluation review.</p>
 * @public
 */
export interface EvaluationReviewMetadata {
  /**
   * <p>The unique identifier for the evaluation review.</p>
   * @public
   */
  ReviewId?: string | undefined;

  /**
   * <p>The timestamp when the evaluation review was requested.</p>
   * @public
   */
  RequestedTime?: Date | undefined;

  /**
   * <p>The user who requested the evaluation review.</p>
   * @public
   */
  RequestedBy?: string | undefined;

  /**
   * <p>The timestamp when the evaluation review was created.</p>
   *
   * @deprecated (since 02/17/2026) CreatedTime is deprecated.
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * <p>The user who created the evaluation review.</p>
   *
   * @deprecated (since 02/17/2026) CreatedBy is deprecated.
   * @public
   */
  CreatedBy?: string | undefined;

  /**
   * <p>Comments provided when requesting the evaluation review.</p>
   * @public
   */
  ReviewRequestComments: EvaluationReviewRequestComment[] | undefined;
}

/**
 * <p>Information about scores of a contact evaluation item (section or question).</p>
 * @public
 */
export interface EvaluationScore {
  /**
   * <p>The score percentage for an item in a contact evaluation.</p>
   * @public
   */
  Percentage?: number | undefined;

  /**
   * <p>The flag to mark the item as not applicable for scoring.</p>
   * @public
   */
  NotApplicable?: boolean | undefined;

  /**
   * <p>The flag that marks the item as automatic fail. If the item or a child item gets an automatic fail answer, this
   *    flag will be true.</p>
   * @public
   */
  AutomaticFail?: boolean | undefined;

  /**
   * <p>Weight applied to this evaluation score.</p>
   * @public
   */
  AppliedWeight?: number | undefined;

  /**
   * <p>The points earned for the item.</p>
   * @public
   */
  EarnedPoints?: number | undefined;

  /**
   * <p>The maximum base points possible for the item.</p>
   * @public
   */
  MaxBasePoint?: number | undefined;

  /**
   * <p>The performance category for the score.</p>
   * @public
   */
  PerformanceCategory?: PerformanceCategoryName | undefined;
}

/**
 * <p>Metadata information about a contact evaluation.</p>
 * @public
 */
export interface EvaluationMetadata {
  /**
   * <p>The identifier of the contact in this instance of Connect Customer. </p>
   * @public
   */
  ContactId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the user who last updated the evaluation.</p>
   * @public
   */
  EvaluatorArn: string | undefined;

  /**
   * <p>The identifier of the agent who performed the contact.</p>
   * @public
   */
  ContactAgentId?: string | undefined;

  /**
   * <p>The calibration session ID that this evaluation belongs to.</p>
   * @public
   */
  CalibrationSessionId?: string | undefined;

  /**
   * <p>The overall score of the contact evaluation.</p>
   * @public
   */
  Score?: EvaluationScore | undefined;

  /**
   * <p>Information related to automated evaluation.</p>
   * @public
   */
  AutoEvaluation?: AutoEvaluationDetails | undefined;

  /**
   * <p>Information related to evaluation acknowledgement.</p>
   * @public
   */
  Acknowledgement?: EvaluationAcknowledgement | undefined;

  /**
   * <p>Information about reviews of this evaluation.</p>
   * @public
   */
  Review?: EvaluationReviewMetadata | undefined;

  /**
   * <p>Information about a contact participant in this evaluation.</p>
   * @public
   */
  ContactParticipant?: EvaluationContactParticipant | undefined;

  /**
   * <p>Identifier of the sampling job.</p>
   * @public
   */
  SamplingJobId?: string | undefined;
}

/**
 * <p>Information about notes for a contact evaluation.</p>
 * @public
 */
export interface EvaluationNote {
  /**
   * <p>The note for an item (section or question) in a contact evaluation.</p>
   *          <note>
   *             <p>Even though a note in an evaluation can have up to 3072 chars, there is also a limit on the total number of
   *     chars for all the notes in the evaluation combined. Assuming there are N questions in the evaluation being
   *     submitted, then the max char limit for all notes combined is N x 1024.</p>
   *          </note>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>The resolved value of an external source that is used by the conditions in an evaluation form.</p>
 * @public
 */
export interface EvaluationResolvedSource {
  /**
   * <p>The external source, such as contact data, evaluation metadata, form metadata, or AI metrics.</p>
   * @public
   */
  Source: EvaluationFormItemEnablementSource | undefined;

  /**
   * <p>The status of resolving the source. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PENDING</code> - The source has not been resolved yet.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>RESOLVED</code> - The source has been resolved.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code> - The source could not be resolved.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status: EvaluationItemResolutionStatus | undefined;

  /**
   * <p>The resolved values of the source. Present when <code>Status</code> is <code>RESOLVED</code>. Contains one value
   *    for a single-valued source, any number of values for a multi-valued source, and no values when the source is not
   *    present on the contact.</p>
   * @public
   */
  Values?: EvaluationFormItemEnablementSourceValue[] | undefined;
}

/**
 * <p>Information about a contact evaluation.</p>
 * @public
 */
export interface Evaluation {
  /**
   * <p>A unique identifier for the contact evaluation.</p>
   * @public
   */
  EvaluationId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the contact evaluation resource.</p>
   * @public
   */
  EvaluationArn: string | undefined;

  /**
   * <p>Metadata about the contact evaluation.</p>
   * @public
   */
  Metadata: EvaluationMetadata | undefined;

  /**
   * <p>A map of question identifiers to answer value.</p>
   * @public
   */
  Answers: Record<string, EvaluationAnswerOutput> | undefined;

  /**
   * <p>A map of question identifiers to note value.</p>
   * @public
   */
  Notes: Record<string, EvaluationNote> | undefined;

  /**
   * <p>The status of the contact evaluation.</p>
   * @public
   */
  Status: EvaluationStatus | undefined;

  /**
   * <p>A map of item (section or question) identifiers to score value.</p>
   * @public
   */
  Scores?: Record<string, EvaluationScore> | undefined;

  /**
   * <p>The timestamp for when the evaluation was created.</p>
   * @public
   */
  CreatedTime: Date | undefined;

  /**
   * <p>The timestamp for when the evaluation was last updated.</p>
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * <p>Type of the evaluation. </p>
   * @public
   */
  EvaluationType?: EvaluationType | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>A map of item (section or question) identifiers to their enablement status, computed by the service from each
   *    item's conditional enablement configuration. Disabled items are excluded from scoring. Valid values:
   *    <code>ENABLED</code> | <code>DISABLED</code>.</p>
   * @public
   */
  ItemEnablementStatus?: Record<string, EvaluationEnablementStatus> | undefined;

  /**
   * <p>The aggregate status of resolving the external source data (such as Contact Lens analysis and AI metrics) that is used by
   *    conditional enablement in the evaluation. Source data is resolved asynchronously after the evaluation is started.
   *    While a source is pending or after it fails to resolve, conditions that depend on it evaluate to the item's
   *    <code>DefaultAction</code>. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PENDING</code> - One or more sources have not been resolved yet. Call
   *      <code>DescribeContactEvaluation</code> again to get updated <code>ItemEnablementStatus</code> values.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>RESOLVED</code> - All sources have been resolved.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code> - One or more sources could not be resolved. Dependent conditions use the item's
   *      <code>DefaultAction</code>.</p>
   *             </li>
   *          </ul>
   * @public
   */
  SourceResolutionStatus?: EvaluationItemResolutionStatus | undefined;

  /**
   * <p>The resolved values of the external sources (such as contact data, evaluation metadata, form metadata, and AI
   *    metrics) that are used by the conditions in the evaluation form. You can use these values to evaluate the conditions
   *    against the current answers without calling <code>DescribeContactEvaluation</code> again.</p>
   * @public
   */
  SourceValues?: EvaluationResolvedSource[] | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowRequest {
  /**
   * <p>The identifier of the Connect Customer instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  ContactFlowId: string | undefined;
}

/**
 * <p>Contains information about a flow.</p>
 * @public
 */
export interface ContactFlow {
  /**
   * <p>The Amazon Resource Name (ARN) of the flow.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The name of the flow.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the
   *      <i>Connect Customer Administrator Guide</i>.</p>
   * @public
   */
  Type?: ContactFlowType | undefined;

  /**
   * <p>The type of flow.</p>
   * @public
   */
  State?: ContactFlowState | undefined;

  /**
   * <p>The status of the flow.</p>
   * @public
   */
  Status?: ContactFlowStatus | undefined;

  /**
   * <p>The description of the flow.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The JSON string that represents the content of the flow. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example
   *     flow in Connect Customer Flow language</a>. </p>
   *          <p>Length Constraints: Minimum length of 1. Maximum length of 256000.</p>
   * @public
   */
  Content?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>Indicates the checksum value of the flow content.</p>
   * @public
   */
  FlowContentSha256?: string | undefined;

  /**
   * <p>The identifier of the flow version.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>The description of the flow version.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>The time at which the flow was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The region in which the flow was last modified</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowResponse {
  /**
   * <p>Information about the flow.</p>
   * @public
   */
  ContactFlow?: ContactFlow | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowAliasRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  ContactFlowId: string | undefined;

  /**
   * <p>The identifier of the alias.</p>
   * @public
   */
  AliasId: string | undefined;
}

/**
 * <p>Contains information about a flow alias.</p>
 * @public
 */
export interface ContactFlowAliasInfo {
  /**
   * <p>The identifier of the flow.</p>
   * @public
   */
  ContactFlowId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flow.</p>
   * @public
   */
  ContactFlowArn?: string | undefined;

  /**
   * <p>The identifier of the alias.</p>
   * @public
   */
  AliasId?: string | undefined;

  /**
   * <p>The version of the flow.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description of the alias.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowAliasResponse {
  /**
   * <p>Information about the flow alias.</p>
   * @public
   */
  ContactFlowAlias?: ContactFlowAliasInfo | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowModuleRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow module.</p>
   * @public
   */
  ContactFlowModuleId: string | undefined;
}

/**
 * <p>Contains information about a flow module.</p>
 * @public
 */
export interface ContactFlowModule {
  /**
   * <p>The Amazon Resource Name (ARN).</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The identifier of the flow module.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The name of the flow module.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The JSON string that represents the content of the flow. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example
   *     flow in Connect Customer Flow language</a>. </p>
   * @public
   */
  Content?: string | undefined;

  /**
   * <p>The description of the flow module.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of flow module.</p>
   * @public
   */
  State?: ContactFlowModuleState | undefined;

  /**
   * <p>The status of the flow module.</p>
   * @public
   */
  Status?: ContactFlowModuleStatus | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>Hash of the module content for integrity verification.</p>
   * @public
   */
  FlowModuleContentSha256?: string | undefined;

  /**
   * <p>The version of the flow module.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>Description of the version.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>The configuration settings for the flow module.</p>
   * @public
   */
  Settings?: string | undefined;

  /**
   * <p>The external invocation configuration for the flow module</p>
   * @public
   */
  ExternalInvocationConfiguration?: ExternalInvocationConfiguration | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowModuleResponse {
  /**
   * <p>Information about the flow module.</p>
   * @public
   */
  ContactFlowModule?: ContactFlowModule | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowModuleAliasRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the flow module.</p>
   * @public
   */
  ContactFlowModuleId: string | undefined;

  /**
   * <p>The identifier of the alias.</p>
   * @public
   */
  AliasId: string | undefined;
}

/**
 * <p>Contains information about an alias.</p>
 * @public
 */
export interface ContactFlowModuleAliasInfo {
  /**
   * <p>The identifier of the flow module.</p>
   * @public
   */
  ContactFlowModuleId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the flow module.</p>
   * @public
   */
  ContactFlowModuleArn?: string | undefined;

  /**
   * <p>The identifier of the alias.</p>
   * @public
   */
  AliasId?: string | undefined;

  /**
   * <p>The version of the flow module.</p>
   * @public
   */
  Version?: number | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description of the alias.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeContactFlowModuleAliasResponse {
  /**
   * <p>Information about the flow module alias.</p>
   * @public
   */
  ContactFlowModuleAlias?: ContactFlowModuleAliasInfo | undefined;
}

/**
 * @public
 */
export interface DescribeDataTableRequest {
  /**
   * <p>The unique identifier for the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the data table. Must also accept the table ARN with or without a version alias. If no
   *    alias is provided, the default behavior is identical to providing the $LATEST alias.</p>
   * @public
   */
  DataTableId: string | undefined;
}

/**
 * <p>Represents a data table in Amazon Connect. A data table is a JSON-like data structure where attributes and
 *    values are dynamically set by customers. Customers can reference table values within call flows, applications, views,
 *    and workspaces to pinpoint dynamic configuration that changes their contact center's behavior in a predetermined and
 *    safe way.</p>
 * @public
 */
export interface DataTable {
  /**
   * <p>The human-readable name of the data table. Must be unique within the instance and conform to Connect naming
   *    standards.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The unique identifier for the data table. Does not include version aliases.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the data table. Does not include version aliases.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The IANA timezone identifier used when resolving time based dynamic values. Required even if no time slices are
   *    specified.</p>
   * @public
   */
  TimeZone: string | undefined;

  /**
   * <p>An optional description of the data table's purpose and contents.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The data level that concurrent value edits are locked on. One of DATA_TABLE, PRIMARY_VALUE, ATTRIBUTE, VALUE,
   *    and NONE. Determines how concurrent edits are handled when multiple users attempt to modify values
   *    simultaneously.</p>
   * @public
   */
  ValueLockLevel?: DataTableLockLevel | undefined;

  /**
   * <p>The lock version information used for optimistic locking and table versioning. Changes with each update to
   *    prevent concurrent modification conflicts.</p>
   * @public
   */
  LockVersion?: DataTableLockVersion | undefined;

  /**
   * <p>A unique identifier and alias for customer managed versions (not $LATEST or $SAVED).</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>A description of the customer managed version.</p>
   * @public
   */
  VersionDescription?: string | undefined;

  /**
   * <p>The current status of the data table. One of PUBLISHED or SAVED.</p>
   * @public
   */
  Status?: DataTableStatus | undefined;

  /**
   * <p>The timestamp when the data table was created.</p>
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * <p>The timestamp when the data table or any of its properties were last modified.</p>
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where the data table was last modified, used for region replication.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>Key-value pairs for attribute based access control (TBAC or ABAC) and organization.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeDataTableResponse {
  /**
   * <p>The complete data table information including metadata, configuration, and versioning details.</p>
   * @public
   */
  DataTable: DataTable | undefined;
}

/**
 * @public
 */
export interface DescribeDataTableAttributeRequest {
  /**
   * <p>The unique identifier for the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the data table. Must also accept the table ARN with or without a version alias.</p>
   * @public
   */
  DataTableId: string | undefined;

  /**
   * <p>The name of the attribute to retrieve detailed information for.</p>
   * @public
   */
  AttributeName: string | undefined;
}

/**
 * <p>Represents an attribute (column) in a data table. Attributes define the schema and validation rules for values
 *    that can be stored in the table. They specify the data type, constraints, and whether the attribute is used as a
 *    primary key for record identification.</p>
 * @public
 */
export interface DataTableAttribute {
  /**
   * <p>The unique identifier for the attribute within the data table.</p>
   * @public
   */
  AttributeId?: string | undefined;

  /**
   * <p>The human-readable name of the attribute. Must be unique within the data table and conform to Connect naming
   *    standards.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The type of value allowed for this attribute. Must be one of TEXT, TEXT_LIST, NUMBER, NUMBER_LIST, or BOOLEAN.
   *    Determines how values are validated and processed.</p>
   * @public
   */
  ValueType: DataTableAttributeValueType | undefined;

  /**
   * <p>An optional description explaining the purpose and usage of this attribute.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The unique identifier of the data table that contains this attribute.</p>
   * @public
   */
  DataTableId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the data table that contains this attribute.</p>
   * @public
   */
  DataTableArn?: string | undefined;

  /**
   * <p>Boolean indicating whether this attribute is used as a primary key for record identification. Primary attributes
   *    must have unique value combinations and cannot contain expressions.</p>
   * @public
   */
  Primary?: boolean | undefined;

  /**
   * <p>The version identifier for this attribute, used for versioning and change tracking.</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>The lock version for this attribute, used for optimistic locking to prevent concurrent modification
   *    conflicts.</p>
   * @public
   */
  LockVersion?: DataTableLockVersion | undefined;

  /**
   * <p>The timestamp when this attribute was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this attribute was last modified, used for region replication.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The validation rules applied to values of this attribute. Based on JSON Schema Draft 2020-12 with additional
   *    Connect-specific validations for data integrity.</p>
   * @public
   */
  Validation?: Validation | undefined;
}

/**
 * @public
 */
export interface DescribeDataTableAttributeResponse {
  /**
   * <p>The complete attribute information including configuration, validation rules, lock version, and metadata.</p>
   * @public
   */
  Attribute: DataTableAttribute | undefined;
}

/**
 * @public
 */
export interface DescribeEmailAddressRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the email address.</p>
   * @public
   */
  EmailAddressId: string | undefined;
}

/**
 * @public
 */
export interface DescribeEmailAddressResponse {
  /**
   * <p>The identifier of the email address.</p>
   * @public
   */
  EmailAddressId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the email address.</p>
   * @public
   */
  EmailAddressArn?: string | undefined;

  /**
   * <p>The email address, including the domain.</p>
   * @public
   */
  EmailAddress?: string | undefined;

  /**
   * <p>The display name of email address</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The description of the email address.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The email address creation timestamp in ISO 8601 Datetime.</p>
   * @public
   */
  CreateTimestamp?: string | undefined;

  /**
   * <p>The email address last modification timestamp in ISO 8601 Datetime.</p>
   * @public
   */
  ModifiedTimestamp?: string | undefined;

  /**
   * <p>A list of alias configurations associated with this email address. Contains details about email addresses that
   *    forward to this primary email address. The list can contain at most one alias configuration per email address.</p>
   * @public
   */
  AliasConfigurations?: AliasConfiguration[] | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeEvaluationFormRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the contact evaluation.</p>
   * @public
   */
  EvaluationFormId: string | undefined;

  /**
   * <p>A version of the evaluation form.</p>
   * @public
   */
  EvaluationFormVersion?: number | undefined;
}

/**
 * @public
 */
export interface DescribeExtractionDefinitionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the extraction definition to describe.</p>
   * @public
   */
  ExtractionDefinitionId: string | undefined;
}

/**
 * <p>Information about an extraction definition.</p>
 * @public
 */
export interface ExtractionDefinition {
  /**
   * <p>The name of the extraction definition.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The identifier of the extraction definition.</p>
   * @public
   */
  ExtractionDefinitionId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the extraction definition.</p>
   * @public
   */
  ExtractionDefinitionArn: string | undefined;

  /**
   * <p>The configuration that defines how data is extracted.</p>
   * @public
   */
  ExtractionConfiguration: ExtractionConfiguration | undefined;

  /**
   * <p>The display settings for the extraction definition.</p>
   * @public
   */
  Display?: ExtractionDefinitionDisplay | undefined;

  /**
   * <p>The timestamp when the extraction definition was created.</p>
   * @public
   */
  CreatedTime: Date | undefined;

  /**
   * <p>The timestamp when the extraction definition was last updated.</p>
   * @public
   */
  LastUpdatedTime: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the user who last updated the extraction definition.</p>
   * @public
   */
  LastUpdatedBy: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeExtractionDefinitionResponse {
  /**
   * <p>The extraction definition.</p>
   * @public
   */
  ExtractionDefinition: ExtractionDefinition | undefined;
}

/**
 * @public
 */
export interface DescribeHoursOfOperationRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the hours of operation.</p>
   * @public
   */
  HoursOfOperationId: string | undefined;
}

/**
 * <p>Identifier for a hours of operations resource: ARN, ID, Name</p>
 * @public
 */
export interface HoursOfOperationsIdentifier {
  /**
   * <p>Name of the hours of operation</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Unique identifier of the hours of operation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the hours of operations.</p>
   * @public
   */
  Arn?: string | undefined;
}

/**
 * <p>Information about of the hours of operation.</p>
 * @public
 */
export interface HoursOfOperation {
  /**
   * <p>The identifier for the hours of operation.</p>
   * @public
   */
  HoursOfOperationId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the hours of operation.</p>
   * @public
   */
  HoursOfOperationArn?: string | undefined;

  /**
   * <p>The name for the hours of operation.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description for the hours of operation.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The time zone for the hours of operation.</p>
   * @public
   */
  TimeZone?: string | undefined;

  /**
   * <p>Configuration information for the hours of operation.</p>
   * @public
   */
  Config?: HoursOfOperationConfig[] | undefined;

  /**
   * <p>Information about parent hours of operations.</p>
   * @public
   */
  ParentHoursOfOperations?: HoursOfOperationsIdentifier[] | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribeHoursOfOperationResponse {
  /**
   * <p>The hours of operation.</p>
   * @public
   */
  HoursOfOperation?: HoursOfOperation | undefined;
}

/**
 * @public
 */
export interface DescribeHoursOfOperationOverrideRequest {
  /**
   * <p>The identifier of the Connect Customer instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the hours of operation.</p>
   * @public
   */
  HoursOfOperationId: string | undefined;

  /**
   * <p>The identifier for the hours of operation override.</p>
   * @public
   */
  HoursOfOperationOverrideId: string | undefined;
}

/**
 * <p>Information about the hours of operations override.</p>
 * @public
 */
export interface HoursOfOperationOverride {
  /**
   * <p>The identifier for the hours of operation override.</p>
   * @public
   */
  HoursOfOperationOverrideId?: string | undefined;

  /**
   * <p>The identifier for the hours of operation.</p>
   * @public
   */
  HoursOfOperationId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the hours of operation.</p>
   * @public
   */
  HoursOfOperationArn?: string | undefined;

  /**
   * <p>The name of the hours of operation override.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description of the hours of operation override.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Configuration information for the hours of operation override: day, start time, and end time.</p>
   * @public
   */
  Config?: HoursOfOperationOverrideConfig[] | undefined;

  /**
   * <p>The date from which the hours of operation override would be effective.</p>
   * @public
   */
  EffectiveFrom?: string | undefined;

  /**
   * <p>The date until the hours of operation override is effective.</p>
   * @public
   */
  EffectiveTill?: string | undefined;

  /**
   * <p>Configuration for a recurring event.</p>
   * @public
   */
  RecurrenceConfig?: RecurrenceConfig | undefined;

  /**
   * <p>Whether the override will be defined as a <i>standard</i> or as a <i>recurring event</i>.</p>
   * @public
   */
  OverrideType?: OverrideType | undefined;
}

/**
 * @public
 */
export interface DescribeHoursOfOperationOverrideResponse {
  /**
   * <p>Information about the hours of operations override. </p>
   * @public
   */
  HoursOfOperationOverride?: HoursOfOperationOverride | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;
}

/**
 * <p>Relevant
 *    details why the instance was not successfully created.</p>
 * @public
 */
export interface InstanceStatusReason {
  /**
   * <p>The message.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>The Connect Customer instance.</p>
 * @public
 */
export interface Instance {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The identity management type.</p>
   * @public
   */
  IdentityManagementType?: DirectoryType | undefined;

  /**
   * <p>The alias of instance.</p>
   * @public
   */
  InstanceAlias?: string | undefined;

  /**
   * <p>When the instance was created.</p>
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * <p>The service role of the instance.</p>
   * @public
   */
  ServiceRole?: string | undefined;

  /**
   * <p>The state of the instance.</p>
   * @public
   */
  InstanceStatus?: InstanceStatus | undefined;

  /**
   * <p>Relevant
   *    details why the instance was not successfully created. </p>
   * @public
   */
  StatusReason?: InstanceStatusReason | undefined;

  /**
   * <p>Whether inbound calls are enabled.</p>
   * @public
   */
  InboundCallsEnabled?: boolean | undefined;

  /**
   * <p>Whether outbound calls are enabled.</p>
   * @public
   */
  OutboundCallsEnabled?: boolean | undefined;

  /**
   * <p>This URL allows contact center users to access the Connect Customer admin website.</p>
   * @public
   */
  InstanceAccessUrl?: string | undefined;

  /**
   * <p>The tags of an instance.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>Status information about the replication process, where you use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ReplicateInstance.html">ReplicateInstance</a> API to create a replica of
 *    your Connect Customer instance in another Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-connect-global-resiliency.html">Set up Connect Customer
 *     Global Resiliency</a> in the <i>Connect Customer Administrator Guide</i>. </p>
 * @public
 */
export interface ReplicationStatusSummary {
  /**
   * <p>The Amazon Web Services Region. This can be either the source or the replica Region, depending where it appears
   *    in the summary list.</p>
   * @public
   */
  Region?: string | undefined;

  /**
   * <p>The state of the replication.</p>
   * @public
   */
  ReplicationStatus?: InstanceReplicationStatus | undefined;

  /**
   * <p>A description of the replication status. Use this information to resolve any issues that are preventing the
   *    successful replication of your Connect Customer instance to another Region.</p>
   * @public
   */
  ReplicationStatusReason?: string | undefined;

  /**
   * <p>The URL that you use to access your Connect Customer instance in this Region. This value is returned only
   *    when <code>ReplicationStatus</code> is <code>INSTANCE_REPLICATION_COMPLETE</code>.</p>
   * @public
   */
  RegionalAccessUrl?: string | undefined;
}

/**
 * <p>Details about the status of the replication of a source Connect Customer instance across Amazon Web Services
 *    Regions. Use these details to understand the general status of a given replication. For information about why a
 *    replication process may fail, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-replica-connect-instance.html#why-replicateinstance-fails">Why a
 *     ReplicateInstance call fails</a> in the <i>Create a replica of your existing Connect Customer
 *     instance</i> topic in the <i>Connect Customer Administrator Guide</i>. </p>
 * @public
 */
export interface ReplicationConfiguration {
  /**
   * <p>A list of replication status summaries. The summaries contain details about the replication of configuration
   *    information for Connect Customer resources, for each Amazon Web Services Region.</p>
   * @public
   */
  ReplicationStatusSummaryList?: ReplicationStatusSummary[] | undefined;

  /**
   * <p>The Amazon Web Services Region where the source Connect Customer instance was created. This is the Region where
   *    the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ReplicateInstance.html">ReplicateInstance</a> API was called to start the replication process.</p>
   * @public
   */
  SourceRegion?: string | undefined;

  /**
   * <p>The URL that is used to sign-in to your Connect Customer instance according to your traffic distribution group
   *    configuration. For more information about sign-in and traffic distribution groups, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-traffic-distribution-groups.html">Important things to know</a> in the
   *     <i>Create traffic distribution groups</i> topic in the <i>Connect Customer Administrator
   *     Guide</i>. </p>
   * @public
   */
  GlobalSignInEndpoint?: string | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceResponse {
  /**
   * <p>The name of the instance.</p>
   * @public
   */
  Instance?: Instance | undefined;

  /**
   * <p>Status information about the replication process. This field is included only when you are using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ReplicateInstance.html">ReplicateInstance</a> API to
   *    replicate an Connect Customer instance across Amazon Web Services Regions. For information about replicating Connect Customer instances, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-replica-connect-instance.html">Create a replica of your existing Connect Customer instance</a> in the <i>Connect Customer Administrator Guide</i>.</p>
   * @public
   */
  ReplicationConfiguration?: ReplicationConfiguration | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceAttributeRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The type of attribute.</p>
   * @public
   */
  AttributeType: InstanceAttributeType | undefined;
}

/**
 * <p>A toggle for an individual feature at the instance level.</p>
 * @public
 */
export interface Attribute {
  /**
   * <p>The type of attribute.</p>
   * @public
   */
  AttributeType?: InstanceAttributeType | undefined;

  /**
   * <p>The value of the attribute.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceAttributeResponse {
  /**
   * <p>The
   *    type
   *    of attribute.</p>
   * @public
   */
  Attribute?: Attribute | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceStorageConfigRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.</p>
   * @public
   */
  AssociationId: string | undefined;

  /**
   * <p>A valid resource type.</p>
   * @public
   */
  ResourceType: InstanceStorageResourceType | undefined;
}

/**
 * @public
 */
export interface DescribeInstanceStorageConfigResponse {
  /**
   * <p>A valid storage type.</p>
   * @public
   */
  StorageConfig?: InstanceStorageConfig | undefined;
}

/**
 * @public
 */
export interface DescribeMetricRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the metric to describe. Adding the <code>$SAVED</code> qualifier will describe the saved version of the metric. Adding <code>$LATEST</code> or omitting a qualifier will describe the published version.</p>
   * @public
   */
  MetricId: string | undefined;
}

/**
 * <p>A filter that is available for use with the metric. Part of an AvailableFilterList that describes the filters that are available for use with the metric.</p>
 * @public
 */
export interface AvailableFilter {
  /**
   * <p>The identifier of the filter.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The type of the filter. Valid values: <code>METRIC_LEVEL</code> | <code>RESOURCE_LEVEL</code>.</p>
   * @public
   */
  Type?: AvailableFilterType | undefined;
}

/**
 * <p>Contains the full definition of a metric, including its calculation, unit, status, and trend indicator.</p>
 * @public
 */
export interface MetricDefinition {
  /**
   * <p>The Amazon Resource Name (ARN) of the metric. May be qualified with <code>$SAVED</code> or <code>$LATEST</code>.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The identifier of the metric.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the metric.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the metric.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The calculation definition for the metric.</p>
   * @public
   */
  MetricCalculation?: MetricCalculation | undefined;

  /**
   * <p>The method used to create the metric. Valid values: <code>SERVICE_LEVEL_BUILDER</code> (created with the guided service-level experience) | <code>METRIC_BUILDER</code> (created with the free-form metric builder).</p>
   * @public
   */
  CreationMethod?: MetricCreationMethod | undefined;

  /**
   * <p>The publish status of the metric. Valid values: <code>PUBLISHED</code> | <code>SAVED</code>.</p>
   * @public
   */
  Status?: MetricStatus | undefined;

  /**
   * <p>The type of the metric. Valid values: <code>AWS_MANAGED</code> | <code>CUSTOMER_MANAGED</code>.</p>
   * @public
   */
  Type: MetricType | undefined;

  /**
   * <p>The display unit for the metric's data.</p>
   * @public
   */
  Unit: MetricUnit | undefined;

  /**
   * <p>How an increase in the metric value should be interpreted. Valid values: <code>POSITIVE</code>, <code>NEUTRAL</code>, <code>NEGATIVE</code>.</p>
   * @public
   */
  PositiveTrendIndicator?: TrendIndicator | undefined;

  /**
   * <p>The groupings available for this metric.</p>
   * @public
   */
  Groupings: string[] | undefined;

  /**
   * <p>The filters applied to the metric.</p>
   * @public
   */
  Filters: AvailableFilter[] | undefined;

  /**
   * <p>The earliest time that can be queried for this metric.</p>
   * @public
   */
  EffectiveTime?: Date | undefined;

  /**
   * <p>The minimum interval, in seconds, between data refreshes for this metric.</p>
   * @public
   */
  RefreshRate?: number | undefined;

  /**
   * <p>The category of the metric.</p>
   * @public
   */
  Category: string | undefined;

  /**
   * <p>The stat aggregations available for this metric.</p>
   * @public
   */
  SupportedStats?: string[] | undefined;

  /**
   * <p>The default stat aggregation for the metric.</p>
   * @public
   */
  DefaultStat?: string | undefined;

  /**
   * <p>Specifies whether the metric can be used inside aggregating statistical functions (SUM, AVG, etc.) in custom metric calculations.</p>
   * @public
   */
  SupportsPreaggregateCalculation: boolean | undefined;

  /**
   * <p>Specifies whether the metric can be used as a component of custom metrics.</p>
   * @public
   */
  SupportsCustomCalculation: boolean | undefined;

  /**
   * <p>The primary event source for the metric data.</p>
   * @public
   */
  PrimaryEventSource?: string | undefined;

  /**
   * <p>The timestamp type that determines where the metric appears on a time series.</p>
   * @public
   */
  PrimaryEventSourceEffectiveTimestampType?: string | undefined;

  /**
   * <p>The timestamp of when the metric was created.</p>
   * @public
   */
  CreatedTime?: Date | undefined;

  /**
   * <p>The user that created the metric. The creator for metrics created through the CreateMetric API will be <code>Amazon Connect API</code>.</p>
   * @public
   */
  CreatedUser?: CreatedByInfo | undefined;

  /**
   * <p>The region where the metric was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The timestamp of when the metric was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The user that last modified the metric. For modifications made through the API, this will be <code>Amazon Connect API</code>.</p>
   * @public
   */
  LastModifiedUser?: CreatedByInfo | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeMetricResponse {
  /**
   * <p>The metric definition.</p>
   * @public
   */
  Metric: MetricDefinition | undefined;
}

/**
 * @public
 */
export interface DescribeNotificationRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The unique identifier for the notification.</p>
   * @public
   */
  NotificationId: string | undefined;
}

/**
 * <p>Contains information about a notification, including its content, priority, recipients, and metadata.</p>
 * @public
 */
export interface Notification {
  /**
   * <p>The localized content of the notification. A map where keys are locale codes and values are the notification text in that locale.</p>
   * @public
   */
  Content?: Partial<Record<LocaleCode, string>> | undefined;

  /**
   * <p>The unique identifier for the notification.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the notification.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The priority level of the notification. Valid values are URGENT, HIGH, and LOW.</p>
   * @public
   */
  Priority?: NotificationPriority | undefined;

  /**
   * <p>A list of Amazon Resource Names (ARNs) identifying the recipients of the notification. Maximum of 200 recipients.</p>
   * @public
   */
  Recipients?: string[] | undefined;

  /**
   * <p>The timestamp when the notification was last modified.</p>
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * <p>The timestamp when the notification was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The timestamp when the notification expires and is no longer displayed to users.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The AWS Region where the notification was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, <code>\{ "Tags": \{"key1":"value1", "key2":"value2"\} \}</code>.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeNotificationResponse {
  /**
   * <p>The complete notification information including content, priority, recipients, and metadata.</p>
   * @public
   */
  Notification: Notification | undefined;
}

/**
 * @public
 */
export interface DescribePhoneNumberRequest {
  /**
   * <p>A unique identifier for the phone number.</p>
   * @public
   */
  PhoneNumberId: string | undefined;
}

/**
 * <p>The status of the phone number.</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a>
 *      operation succeeded.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a>, <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a>, or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumberMetadata.html">UpdatePhoneNumberMetadata</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at
 *      a later time to verify if the previous operation has completed.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a>
 *      operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be
 *      that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total
 *      claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you
 *      have one day to retry claiming the phone number before the number is released back to the inventory for other
 *      customers to claim.</p>
 *             </li>
 *          </ul>
 * @public
 */
export interface PhoneNumberStatus {
  /**
   * <p>The status.</p>
   * @public
   */
  Status?: PhoneNumberWorkflowStatus | undefined;

  /**
   * <p>The status message.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>Information about a phone number that has been claimed to your Connect Customer instance or traffic distribution group.</p>
 * @public
 */
export interface ClaimedPhoneNumberSummary {
  /**
   * <p>A unique identifier for the phone number.</p>
   * @public
   */
  PhoneNumberId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the phone number.</p>
   * @public
   */
  PhoneNumberArn?: string | undefined;

  /**
   * <p>The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.</p>
   * @public
   */
  PhoneNumber?: string | undefined;

  /**
   * <p>The ISO country code.</p>
   * @public
   */
  PhoneNumberCountryCode?: PhoneNumberCountryCode | undefined;

  /**
   * <p>The type of phone number.</p>
   * @public
   */
  PhoneNumberType?: PhoneNumberType | undefined;

  /**
   * <p>The description of the phone number.</p>
   * @public
   */
  PhoneNumberDescription?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for Connect Customer instances or traffic distribution groups that phone number inbound traffic is routed through.</p>
   * @public
   */
  TargetArn?: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance that phone numbers are claimed to. You
   *    can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the
   *     instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The status of the phone number.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a>
   *      operation succeeded.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a>, <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a>, or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumberMetadata.html">UpdatePhoneNumberMetadata</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at
   *      a later time to verify if the previous operation has completed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a>
   *      operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be
   *      that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total
   *      claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you
   *      have one day to retry claiming the phone number before the number is released back to the inventory for other
   *      customers to claim.</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>You will not be billed for the phone number during the 1-day period if number claiming fails. </p>
   *          </note>
   * @public
   */
  PhoneNumberStatus?: PhoneNumberStatus | undefined;

  /**
   * <p>The claimed phone number ARN that was previously imported from the external service, such as Amazon Web Services
   *    End User Messaging. If it is from Amazon Web Services End User Messaging, it looks like the ARN of the phone number
   *    that was imported from Amazon Web Services End User Messaging.</p>
   * @public
   */
  SourcePhoneNumberArn?: string | undefined;
}

/**
 * @public
 */
export interface DescribePhoneNumberResponse {
  /**
   * <p>Information about a phone number that's been claimed to your Connect Customer instance or traffic distribution group.</p>
   * @public
   */
  ClaimedPhoneNumberSummary?: ClaimedPhoneNumberSummary | undefined;
}

/**
 * @public
 */
export interface DescribePredefinedAttributeRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can find the instance ID in the Amazon Resource Name (ARN) of the
   *    instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The name of the predefined attribute.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>Custom metadata that is associated to predefined attributes to control behavior in upstream services, such as
 *    controlling how a predefined attribute should be displayed in the Connect Customer admin website.</p>
 * @public
 */
export interface PredefinedAttributeConfiguration {
  /**
   * <p>When this parameter is set to true, Connect Customer enforces strict validation on the specific values, if the
   *    values are predefined in attributes. The contact will store only valid and predefined values for teh predefined
   *    attribute key.</p>
   * @public
   */
  EnableValueValidationOnAssociation?: boolean | undefined;

  /**
   * <p>A boolean flag used to indicate whether a predefined attribute should be displayed in the Connect Customer admin website.</p>
   * @public
   */
  IsReadOnly?: boolean | undefined;
}

/**
 * <p>Information about a predefined attribute.</p>
 * @public
 */
export interface PredefinedAttribute {
  /**
   * <p>The name of the predefined attribute.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The values of the predefined attribute.</p>
   * @public
   */
  Values?: PredefinedAttributeValues | undefined;

  /**
   * <p>Values that enable you to categorize your predefined attributes. You can use them in custom UI elements across the Connect Customer admin website.</p>
   * @public
   */
  Purposes?: string[] | undefined;

  /**
   * <p>Custom metadata that is associated to predefined attributes to control behavior
   * in upstream services, such as controlling
   * how a predefined attribute should be displayed in the Connect Customer admin website.</p>
   * @public
   */
  AttributeConfiguration?: PredefinedAttributeConfiguration | undefined;

  /**
   * <p>Last modified time.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>Last modified region.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribePredefinedAttributeResponse {
  /**
   * <p>Information about the predefined attribute.</p>
   * @public
   */
  PredefinedAttribute?: PredefinedAttribute | undefined;
}

/**
 * @public
 */
export interface DescribePromptRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the prompt.</p>
   * @public
   */
  PromptId: string | undefined;
}

/**
 * <p>Information about a prompt.</p>
 * @public
 */
export interface Prompt {
  /**
   * <p>The Amazon Resource Name (ARN) of the prompt.</p>
   * @public
   */
  PromptARN?: string | undefined;

  /**
   * <p>A unique identifier for the prompt.</p>
   * @public
   */
  PromptId?: string | undefined;

  /**
   * <p>The name of the prompt.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description of the prompt.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribePromptResponse {
  /**
   * <p>Information about the prompt.</p>
   * @public
   */
  Prompt?: Prompt | undefined;
}

/**
 * @public
 */
export interface DescribeQueueRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the queue.</p>
   * @public
   */
  QueueId: string | undefined;
}

/**
 * <p>Contains information about a queue.</p>
 * @public
 */
export interface Queue {
  /**
   * <p>The name of the queue.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the queue.</p>
   * @public
   */
  QueueArn?: string | undefined;

  /**
   * <p>The identifier for the queue.</p>
   * @public
   */
  QueueId?: string | undefined;

  /**
   * <p>The description of the queue.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The outbound caller ID name, number, and outbound whisper flow.</p>
   * @public
   */
  OutboundCallerConfig?: OutboundCallerConfig | undefined;

  /**
   * <p>The outbound email address ID for a specified queue.</p>
   * @public
   */
  OutboundEmailConfig?: OutboundEmailConfig | undefined;

  /**
   * <p>The identifier for the hours of operation.</p>
   * @public
   */
  HoursOfOperationId?: string | undefined;

  /**
   * <p>The maximum number of contacts that can be in the queue before it is considered full.</p>
   * @public
   */
  MaxContacts?: number | undefined;

  /**
   * <p>The status of the queue.</p>
   * @public
   */
  Status?: QueueStatus | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribeQueueResponse {
  /**
   * <p>The name of the queue.</p>
   * @public
   */
  Queue?: Queue | undefined;
}

/**
 * @public
 */
export interface DescribeQuickConnectRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier for the quick connect.</p>
   * @public
   */
  QuickConnectId: string | undefined;
}

/**
 * <p>Contains information about a quick connect.</p>
 * @public
 */
export interface QuickConnect {
  /**
   * <p>The Amazon Resource Name (ARN) of the quick connect.</p>
   * @public
   */
  QuickConnectARN?: string | undefined;

  /**
   * <p>The identifier for the quick connect.</p>
   * @public
   */
  QuickConnectId?: string | undefined;

  /**
   * <p>The name of the quick connect.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Contains information about the quick connect.</p>
   * @public
   */
  QuickConnectConfig?: QuickConnectConfig | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribeQuickConnectResponse {
  /**
   * <p>Information about the quick connect.</p>
   * @public
   */
  QuickConnect?: QuickConnect | undefined;
}

/**
 * @public
 */
export interface DescribeRoutingProfileRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the routing profile.</p>
   * @public
   */
  RoutingProfileId: string | undefined;
}

/**
 * <p>Contains information about a routing profile.</p>
 * @public
 */
export interface RoutingProfile {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The name of the routing profile.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the routing profile.</p>
   * @public
   */
  RoutingProfileArn?: string | undefined;

  /**
   * <p>The identifier of the routing profile.</p>
   * @public
   */
  RoutingProfileId?: string | undefined;

  /**
   * <p>The description of the routing profile.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.</p>
   * @public
   */
  MediaConcurrencies?: MediaConcurrency[] | undefined;

  /**
   * <p>The identifier of the default outbound queue for this routing profile.</p>
   * @public
   */
  DefaultOutboundQueueId?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The number of associated queues in routing profile.</p>
   * @public
   */
  NumberOfAssociatedQueues?: number | undefined;

  /**
   * <p>The number of associated manual assignment queues in routing profile.</p>
   * @public
   */
  NumberOfAssociatedManualAssignmentQueues?: number | undefined;

  /**
   * <p>The number of associated users in routing profile.</p>
   * @public
   */
  NumberOfAssociatedUsers?: number | undefined;

  /**
   * <p>Whether agents with this routing profile will have their routing order calculated based on <i>time since
   *     their last inbound contact</i> or <i>longest idle time</i>. </p>
   * @public
   */
  AgentAvailabilityTimer?: AgentAvailabilityTimer | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>Whether this a default routing profile.</p>
   * @public
   */
  IsDefault?: boolean | undefined;

  /**
   * <p>The IDs of the associated queue.</p>
   * @public
   */
  AssociatedQueueIds?: string[] | undefined;

  /**
   * <p>The IDs of the associated manual assignment queues.</p>
   * @public
   */
  AssociatedManualAssignmentQueueIds?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeRoutingProfileResponse {
  /**
   * <p>The routing profile.</p>
   * @public
   */
  RoutingProfile?: RoutingProfile | undefined;
}

/**
 * @public
 */
export interface DescribeRuleRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>A unique identifier for the rule.</p>
   * @public
   */
  RuleId: string | undefined;
}

/**
 * <p>Information about a rule.</p>
 * @public
 */
export interface Rule {
  /**
   * <p>The name of the rule.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A unique identifier for the rule.</p>
   * @public
   */
  RuleId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the rule.</p>
   * @public
   */
  RuleArn: string | undefined;

  /**
   * <p>The event source to trigger the rule.</p>
   * @public
   */
  TriggerEventSource: RuleTriggerEventSource | undefined;

  /**
   * <p>The list of capability tiers associated with the rule. Used for categorizing rules by capability (for example,
   *     <code>GenerativeAI</code>).</p>
   * @public
   */
  RuleCapabilityTiers?: RuleCapabilityTier[] | undefined;

  /**
   * <p>The conditions of the rule.</p>
   * @public
   */
  Function: string | undefined;

  /**
   * <p>A list of actions to be run when the rule is triggered.</p>
   * @public
   */
  Actions: RuleAction[] | undefined;

  /**
   * <p>The publish status of the rule.</p>
   * @public
   */
  PublishStatus: RulePublishStatus | undefined;

  /**
   * <p>The pre-evaluation filters for the rule, that restrict the rule to be applied to only certain resources based
   *    on the resource's attributes, such as tags assigned to a contact. The pre-evaluation filters are applied even before
   *    rule conditions are evaluated and are used to enforce tag-based-access-control while applying rules.</p>
   * @public
   */
  PreEvaluationFilters?: PreEvaluationFilters | undefined;

  /**
   * <p>The timestamp for when the rule was created.</p>
   * @public
   */
  CreatedTime: Date | undefined;

  /**
   * <p>The timestamp for the when the rule was last updated.</p>
   * @public
   */
  LastUpdatedTime: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the user who last updated the rule.</p>
   * @public
   */
  LastUpdatedBy: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeRuleResponse {
  /**
   * <p>Information about the rule.</p>
   * @public
   */
  Rule: Rule | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityProfileRequest {
  /**
   * <p>The identifier for the security profle.</p>
   * @public
   */
  SecurityProfileId: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;
}

/**
 * <p>Contains information about a security profile.</p>
 * @public
 */
export interface SecurityProfile {
  /**
   * <p>The identifier for the security profile.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The organization resource identifier for the security profile.</p>
   * @public
   */
  OrganizationResourceId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the security profile.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name for the security profile.</p>
   * @public
   */
  SecurityProfileName?: string | undefined;

  /**
   * <p>The description of the security profile.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The list of tags that a security profile uses to restrict access to resources in Connect Customer.</p>
   * @public
   */
  AllowedAccessControlTags?: Record<string, string> | undefined;

  /**
   * <p>The list of resources that a security profile applies tag restrictions to in Connect Customer.</p>
   * @public
   */
  TagRestrictedResources?: string[] | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The list of resources that a security profile applies hierarchy restrictions to in Connect Customer. Following
   *    are acceptable ResourceNames: <code>User</code>.</p>
   * @public
   */
  HierarchyRestrictedResources?: string[] | undefined;

  /**
   * <p>The identifier of the hierarchy group that a security profile uses to restrict access to resources in Connect Customer.</p>
   * @public
   */
  AllowedAccessControlHierarchyGroupId?: string | undefined;

  /**
   * <p>The granular access control configuration for the security profile, including data table permissions.</p>
   * @public
   */
  GranularAccessControlConfiguration?: GranularAccessControlConfiguration | undefined;

  /**
   * <p>The type of the security profile: <code>AWS_MANAGED</code> or <code>CUSTOMER_MANAGED</code>.</p>
   * @public
   */
  Type?: SecurityProfileType | undefined;
}

/**
 * @public
 */
export interface DescribeSecurityProfileResponse {
  /**
   * <p>The security profile.</p>
   * @public
   */
  SecurityProfile?: SecurityProfile | undefined;
}

/**
 * @public
 */
export interface DescribeTestCaseRequest {
  /**
   * <p>The identifier of the Amazon Connect instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the test case.</p>
   * @public
   */
  TestCaseId: string | undefined;

  /**
   * <p>The status of the test case version to retrieve. If not specified, returns the published version if available, otherwise returns the saved version.</p>
   * @public
   */
  Status?: TestCaseStatus | undefined;
}

/**
 * <p>Contains information about a test case.</p>
 * @public
 */
export interface TestCase {
  /**
   * <p>The Amazon Resource Name (ARN) of the test case.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The identifier of the test case.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The name of the test case.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The JSON string that represents the content of the test.</p>
   * @public
   */
  Content?: string | undefined;

  /**
   * <p>Defines the starting point for the test, including channel type and parameters.</p>
   * @public
   */
  EntryPoint?: TestCaseEntryPoint | undefined;

  /**
   * <p>Defines the test attributes for precise data representation. The value must be a valid JSON string.</p>
   * @public
   */
  InitializationData?: string | undefined;

  /**
   * <p>The configuration of the AI-driven synthetic customer that you use to simulate the customer side of the
   *   test.</p>
   * @public
   */
  SyntheticCustomerConfiguration?: SyntheticCustomerConfiguration | undefined;

  /**
   * <p>The description of the test case.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Indicates the test status as either SAVED or PUBLISHED.</p>
   * @public
   */
  Status?: TestCaseStatus | undefined;

  /**
   * <p>The time at which the test case was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The region in which the test case was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The SHA256 hash of the test case content.</p>
   * @public
   */
  TestCaseSha256?: string | undefined;
}

/**
 * @public
 */
export interface DescribeTestCaseResponse {
  /**
   * <p>The test case object containing all test case information.</p>
   * @public
   */
  TestCase?: TestCase | undefined;
}

/**
 * @public
 */
export interface DescribeTrafficDistributionGroupRequest {
  /**
   * <p>The identifier of the traffic distribution group.
   * This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created.
   * The ARN must be provided if the call is from the replicated Region.</p>
   * @public
   */
  TrafficDistributionGroupId: string | undefined;
}

/**
 * <p>Information about a traffic distribution group.</p>
 * @public
 */
export interface TrafficDistributionGroup {
  /**
   * <p>The identifier of the traffic distribution group.
   * This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created.
   * The ARN must be provided if the call is from the replicated Region.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the traffic distribution group.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the traffic distribution group.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description of the traffic distribution group.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN).</p>
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * <p>The status of the traffic distribution group.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a>
   *      operation is still in progress and has not yet completed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a>
   *      operation has succeeded.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a>
   *      operation has failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a>
   *      operation is still in progress and has not yet completed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a>
   *      operation has failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistribution.html">UpdateTrafficDistribution</a> operation
   *      is still in progress and has not yet completed.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status?: TrafficDistributionGroupStatus | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>Whether this is the default traffic distribution group created during instance
   *    replication. The default traffic distribution group cannot be deleted by the
   *    <code>DeleteTrafficDistributionGroup</code> API. The default traffic distribution group is deleted as
   *    part of the process for deleting a replica.</p>
   *          <note>
   *             <p>The <code>SignInConfig</code> distribution is available only on a
   * default <code>TrafficDistributionGroup</code> (see the <code>IsDefault</code> parameter in the
   * <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_TrafficDistributionGroup.html">TrafficDistributionGroup</a>
   *  data type). If you call
   *     <code>UpdateTrafficDistribution</code> with a modified <code>SignInConfig</code> and a non-default <code>TrafficDistributionGroup</code>,
   *     an <code>InvalidRequestException</code> is returned.</p>
   *          </note>
   * @public
   */
  IsDefault?: boolean | undefined;
}

/**
 * @public
 */
export interface DescribeTrafficDistributionGroupResponse {
  /**
   * <p>Information about the traffic distribution group.</p>
   * @public
   */
  TrafficDistributionGroup?: TrafficDistributionGroup | undefined;
}

/**
 * @public
 */
export interface DescribeUserRequest {
  /**
   * <p>The identifier of the user account.</p>
   * @public
   */
  UserId: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;
}

/**
 * <p>Contains information about a user account for an Connect Customer instance.</p>
 * @public
 */
export interface User {
  /**
   * <p>The identifier of the user account.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the user account.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The user name assigned to the user account.</p>
   * @public
   */
  Username?: string | undefined;

  /**
   * <p>Information about the user identity.</p>
   * @public
   */
  IdentityInfo?: UserIdentityInfo | undefined;

  /**
   * <p>Information about the phone configuration for the user.</p>
   * @public
   */
  PhoneConfig?: UserPhoneConfig | undefined;

  /**
   * <p>The identifier of the user account in the directory used for identity management.</p>
   * @public
   */
  DirectoryUserId?: string | undefined;

  /**
   * <p>The identifiers of the security profiles for the user.</p>
   * @public
   */
  SecurityProfileIds?: string[] | undefined;

  /**
   * <p>The identifier of the routing profile for the user.</p>
   * @public
   */
  RoutingProfileId?: string | undefined;

  /**
   * <p>The identifier of the hierarchy group for the user.</p>
   * @public
   */
  HierarchyGroupId?: string | undefined;

  /**
   * <p>The
   *    tags.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The list of auto-accept configuration settings for each channel.</p>
   * @public
   */
  AutoAcceptConfigs?: AutoAcceptConfig[] | undefined;

  /**
   * <p>The list of after contact work (ACW) timeout configuration settings for each channel.</p>
   * @public
   */
  AfterContactWorkConfigs?: AfterContactWorkConfigPerChannel[] | undefined;

  /**
   * <p>The list of phone number configuration settings for each channel.</p>
   * @public
   */
  PhoneNumberConfigs?: PhoneNumberConfig[] | undefined;

  /**
   * <p>The list of persistent connection configuration settings for each channel.</p>
   * @public
   */
  PersistentConnectionConfigs?: PersistentConnectionConfig[] | undefined;

  /**
   * <p>The list of voice enhancement configuration settings for each channel.</p>
   * @public
   */
  VoiceEnhancementConfigs?: VoiceEnhancementConfig[] | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribeUserResponse {
  /**
   * <p>Information about the user account and configuration settings.</p>
   * @public
   */
  User?: User | undefined;
}

/**
 * @public
 */
export interface DescribeUserHierarchyGroupRequest {
  /**
   * <p>The identifier of the hierarchy group.</p>
   * @public
   */
  HierarchyGroupId: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;
}

/**
 * <p>Contains summary information about a hierarchy group.</p>
 * @public
 */
export interface HierarchyGroupSummary {
  /**
   * <p>The identifier of the hierarchy group.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the hierarchy group.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the hierarchy group.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * <p>Contains information about the levels of a hierarchy group.</p>
 * @public
 */
export interface HierarchyPath {
  /**
   * <p>Information about level one.</p>
   * @public
   */
  LevelOne?: HierarchyGroupSummary | undefined;

  /**
   * <p>Information about level two.</p>
   * @public
   */
  LevelTwo?: HierarchyGroupSummary | undefined;

  /**
   * <p>Information about level three.</p>
   * @public
   */
  LevelThree?: HierarchyGroupSummary | undefined;

  /**
   * <p>Information about level four.</p>
   * @public
   */
  LevelFour?: HierarchyGroupSummary | undefined;

  /**
   * <p>Information about level five.</p>
   * @public
   */
  LevelFive?: HierarchyGroupSummary | undefined;
}

/**
 * <p>Contains information about a hierarchy group.</p>
 * @public
 */
export interface HierarchyGroup {
  /**
   * <p>The identifier of the hierarchy group.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the hierarchy group.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the hierarchy group.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The identifier of the level in the hierarchy group.</p>
   * @public
   */
  LevelId?: string | undefined;

  /**
   * <p>Information about the levels in the hierarchy group.</p>
   * @public
   */
  HierarchyPath?: HierarchyPath | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * @public
 */
export interface DescribeUserHierarchyGroupResponse {
  /**
   * <p>Information about the hierarchy group.</p>
   * @public
   */
  HierarchyGroup?: HierarchyGroup | undefined;
}

/**
 * @public
 */
export interface DescribeUserHierarchyStructureRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;
}

/**
 * <p>Contains information about a hierarchy level.</p>
 * @public
 */
export interface HierarchyLevel {
  /**
   * <p>The identifier of the hierarchy level.</p>
   * @public
   */
  Id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the hierarchy level.</p>
   * @public
   */
  Arn?: string | undefined;

  /**
   * <p>The name of the hierarchy level.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The timestamp when this resource was last modified.</p>
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where this resource was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;
}

/**
 * <p>Contains information about a hierarchy structure.</p>
 * @public
 */
export interface HierarchyStructure {
  /**
   * <p>Information about level one.</p>
   * @public
   */
  LevelOne?: HierarchyLevel | undefined;

  /**
   * <p>Information about level two.</p>
   * @public
   */
  LevelTwo?: HierarchyLevel | undefined;

  /**
   * <p>Information about level three.</p>
   * @public
   */
  LevelThree?: HierarchyLevel | undefined;

  /**
   * <p>Information about level four.</p>
   * @public
   */
  LevelFour?: HierarchyLevel | undefined;

  /**
   * <p>Information about level five.</p>
   * @public
   */
  LevelFive?: HierarchyLevel | undefined;
}

/**
 * @public
 */
export interface DescribeUserHierarchyStructureResponse {
  /**
   * <p>Information about the hierarchy structure.</p>
   * @public
   */
  HierarchyStructure?: HierarchyStructure | undefined;
}

/**
 * @public
 */
export interface DescribeViewRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   *    instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The ViewId of the view. This must be an ARN for Amazon Web Services managed views.</p>
   * @public
   */
  ViewId: string | undefined;
}

/**
 * @public
 */
export interface DescribeViewResponse {
  /**
   * <p>All view data is contained within the View object.</p>
   * @public
   */
  View?: View | undefined;
}

/**
 * @public
 */
export interface DescribeVocabularyRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the custom vocabulary.</p>
   * @public
   */
  VocabularyId: string | undefined;
}

/**
 * <p>Contains information about a custom vocabulary.</p>
 * @public
 */
export interface Vocabulary {
  /**
   * <p>A unique name of the custom vocabulary.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The identifier of the custom vocabulary.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the custom vocabulary.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see
   * <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a>
   *          </p>
   * @public
   */
  LanguageCode: VocabularyLanguageCode | undefined;

  /**
   * <p>The current state of the custom vocabulary.</p>
   * @public
   */
  State: VocabularyState | undefined;

  /**
   * <p>The timestamp when the custom vocabulary was last modified.</p>
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * <p>The reason why the custom vocabulary was not created.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>The content of the custom vocabulary in plain-text format with a table of values. Each row
   *    in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>,
   *     <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB
   *    characters. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom
   *     vocabulary using a table</a>.</p>
   * @public
   */
  Content?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for this resource. For example, \{ "Tags": \{"key1":"value1", "key2":"value2"\} \}.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeVocabularyResponse {
  /**
   * <p>A list of specific words that you want Contact Lens for Connect Customer to recognize in your audio input. They are generally
   *    domain-specific words and phrases, words that Contact Lens is not recognizing, or proper nouns.</p>
   * @public
   */
  Vocabulary: Vocabulary | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in
   *    the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the workspace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * <p>Contains information about a workspace, which defines the user experience by mapping views to pages.</p>
 * @public
 */
export interface Workspace {
  /**
   * <p>Controls who can access the workspace. Valid values are: <code>ALL</code> (all users), <code>ASSIGNED</code>
   *    (only assigned users and routing profiles), <code>PUBLIC</code> (end customers who sign in with a customer
   *    profile), and <code>NONE</code> (not visible).</p>
   * @public
   */
  Visibility?: Visibility | undefined;

  /**
   * <p>The unique identifier of the workspace.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the workspace.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the workspace.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The description of the workspace.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The theme configuration for the workspace, including colors and styling.</p>
   * @public
   */
  Theme?: WorkspaceTheme | undefined;

  /**
   * <p>The title displayed for the workspace.</p>
   * @public
   */
  Title?: string | undefined;

  /**
   * <p>The timestamp when the workspace was last modified.</p>
   * @public
   */
  LastModifiedTime: Date | undefined;

  /**
   * <p>The Amazon Web Services Region where the workspace was last modified.</p>
   * @public
   */
  LastModifiedRegion?: string | undefined;

  /**
   * <p>The tags used to organize, track, or control access for the workspace.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceResponse {
  /**
   * <p>Information about the workspace.</p>
   * @public
   */
  Workspace: Workspace | undefined;
}

/**
 * @public
 */
export interface DisassociateAnalyticsDataSetRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the dataset to remove.</p>
   * @public
   */
  DataSetId: string | undefined;

  /**
   * <p>The identifier of the target account.  Use to associate a dataset to a different account than the one containing
   *    the Connect Customer instance. If not specified, by default this value is the Amazon Web Services account that has the Connect Customer instance.</p>
   * @public
   */
  TargetAccountId?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateApprovedOriginRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The domain URL of the integrated application.</p>
   * @public
   */
  Origin: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateBotRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>Configuration information of an Amazon Lex bot.</p>
   * @public
   */
  LexBot?: LexBot | undefined;

  /**
   * <p>The Amazon Lex V2 bot to disassociate from the instance.</p>
   * @public
   */
  LexV2Bot?: LexV2Bot | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateEmailAddressAliasRequest {
  /**
   * <p>The identifier of the email address.</p>
   * @public
   */
  EmailAddressId: string | undefined;

  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>Configuration object that specifies which alias relationship to remove. The alias association must currently
   *    exist between the primary email address and the specified alias email address.</p>
   * @public
   */
  AliasConfiguration: AliasConfiguration | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateEmailAddressAliasResponse {}

/**
 * @public
 */
export interface DisassociateFlowRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the resource.</p>
   *          <ul>
   *             <li>
   *                <p>Amazon Web Services End User Messaging SMS phone number ARN when using <code>SMS_PHONE_NUMBER</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Amazon Web Services End User Messaging Social phone number ARN when using
   *       <code>WHATSAPP_MESSAGING_PHONE_NUMBER</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>A valid resource type.</p>
   * @public
   */
  ResourceType: FlowAssociationResourceType | undefined;
}

/**
 * @public
 */
export interface DisassociateFlowResponse {}

/**
 * @public
 */
export interface DisassociateHoursOfOperationsRequest {
  /**
   * <p>The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in
   *    the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The identifier of the child hours of operation.</p>
   * @public
   */
  HoursOfOperationId: string | undefined;

  /**
   * <p>The Amazon Resource Names (ARNs) of the parent hours of operation resources to disassociate with the child hours of operation resource.</p>
   * @public
   */
  ParentHoursOfOperationIds: string[] | undefined;
}

/**
 * @public
 */
export interface DisassociateInstanceStorageConfigRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.</p>
   * @public
   */
  AssociationId: string | undefined;

  /**
   * <p>A valid resource type.</p>
   * @public
   */
  ResourceType: InstanceStorageResourceType | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateLambdaFunctionRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance..</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Lambda function being disassociated.</p>
   * @public
   */
  FunctionArn: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateLexBotRequest {
  /**
   * <p>The identifier of the Connect Customer instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.</p>
   * @public
   */
  InstanceId: string | undefined;

  /**
   * <p>The name of the Amazon Lex bot. Maximum character limit of 50.</p>
   * @public
   */
  BotName: string | undefined;

  /**
   * <p>The Amazon Web Services Region in which the Amazon Lex bot has been created.</p>
   * @public
   */
  LexRegion: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the
   *             request. If not provided, the Amazon Web Services
   *             SDK populates this field. For more information about idempotency, see
   *             <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p>
   * @public
   */
  ClientToken?: string | undefined;
}
