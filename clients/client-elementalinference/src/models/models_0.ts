// smithy-typescript generated code
import type {
  BedrockApi,
  ContextType,
  DataSourceSport,
  DictionaryLanguage,
  DictionaryStatus,
  EventBridgeDeliveryMode,
  ExtendedAnalysisMode,
  FeedStatus,
  FilterName,
  FrameSamplingMode,
  FunctionStatus,
  OutputStatus,
  ProfanityFilterMode,
  ScheduleActionErrorCode,
  ScheduleActionStatus,
  SummaryGenerationMode,
  TranscriptionLanguage,
} from "./enums";

/**
 * <p>The width and height of the output video. Used in SubtitlingConfig to determine subtitle layout. </p>
 * @public
 */
export interface AspectRatio {
  /**
   * <p>The width component of the aspect ratio (for example, 16 in a 16:9 ratio).</p>
   * @public
   */
  width: number | undefined;

  /**
   * <p>The height component of the aspect ratio (for example, 9 in a 16:9 ratio).</p>
   * @public
   */
  height: number | undefined;
}

/**
 * <p>Contains the data source configuration for a clipping output. It identifies the fixture whose event data Elemental Inference maps onto the clipping metadata. It is used in the dataSourceConfiguration property of a ClippingConfig. </p>
 * @public
 */
export interface DataSourceConfiguration {
  /**
   * <p>The ID of the fixture whose event data you want Elemental Inference to map onto this clipping output. The fixture should be the sports event in the source media that the feed is processing. </p> <p>To obtain this ID, use the SearchFixtures operation to find the fixture, then use the fixtureId from the matching FixtureSummary. </p>
   * @public
   */
  fixtureId: string | undefined;
}

/**
 * <p>A type of OutputConfig, used when the output in a feed is for the clip feature.</p>
 * @public
 */
export interface ClippingConfig {
  /**
   * <p>A string that you want Elemental Inference to always include in the event clipping metadata for this output. The string might identify the sports event in the source media, for example. </p>
   * @public
   */
  callbackMetadata?: string | undefined;

  /**
   * <p>The data source to map onto this clipping output. This parameter is optional. When you include this parameter, Elemental Inference reads the event data for the fixture that you specify, and includes that data in the event clipping metadata for this output. </p> <p>If you omit this parameter, Elemental Inference doesn't map a data source onto this output. </p>
   * @public
   */
  dataSourceConfiguration?: DataSourceConfiguration | undefined;
}

/**
 * <p>Identifies one version of a question set. You specify it in CustomQuestionsConfig.</p>
 * @public
 */
export interface QuestionSetReference {
  /**
   * <p>The ID of the question set. The question set must be in your account.</p>
   * @public
   */
  questionSetId: string | undefined;

  /**
   * <p>The version of the question set: DRAFT or the number of a published version. The version must exist. </p> <p>If you specify DRAFT, the output uses the current DRAFT questions and picks up changes that you make later by using UpdateQuestionSet. To keep the questions for the output fixed, specify a published version. </p>
   * @public
   */
  version: string | undefined;
}

/**
 * <p>The question sets that you ask Elemental Inference about the media in a contextual metadata output. You must specify at least one of shot or scene. They can reference the same version of the same question set. </p>
 * @public
 */
export interface CustomQuestionsConfig {
  /**
   * <p>The version of a question set to ask Elemental Inference about each shot.</p>
   * @public
   */
  shot?: QuestionSetReference | undefined;

  /**
   * <p>The version of a question set to ask Elemental Inference about each scene.</p>
   * @public
   */
  scene?: QuestionSetReference | undefined;
}

/**
 * <p>The output configuration settings for the contextual metadata feature. Use this structure when the feed output generates metadata that describes the media content. </p>
 * @public
 */
export interface ContextualMetadataConfig {
  /**
   * <p>Specifies whether Elemental Inference generates a descriptive summary of the media content for this output, along with the objects and actions that it detects. This setting is independent of <code>extendedAnalysis</code>. </p> <p>Valid values:</p> <ul> <li> <p>ENABLED (default) – Elemental Inference populates the summary, objects, and actions fields, along with the IAB taxonomy and GARM suitability classifications. </p> </li> <li> <p>DISABLED – Elemental Inference doesn't populate the summary, objects, and actions fields. </p> </li> </ul>
   * @public
   */
  summaryGeneration?: SummaryGenerationMode | undefined;

  /**
   * <p>Specifies whether Elemental Inference generates extended analysis of the media content for this output. Extended analysis identifies the people, environments, brands, and on-screen text in the media content. This setting is independent of <code>summaryGeneration</code>. </p> <p>Valid values:</p> <ul> <li> <p>ENABLED (default) – Elemental Inference populates the people, environments, brands, and on-screen text fields. </p> </li> <li> <p>DISABLED – Elemental Inference doesn't populate the people, environments, brands, and on-screen text fields. </p> </li> </ul> <p>If you specify <code>customQuestions</code>, you must set this property to DISABLED. </p>
   * @public
   */
  extendedAnalysis?: ExtendedAnalysisMode | undefined;

  /**
   * <p>The question sets that you ask Elemental Inference about each shot, each scene, or both, in this output. </p> <p>If you specify customQuestions, you must also set extendedAnalysis to DISABLED. If you omit extendedAnalysis, it defaults to ENABLED, and the request fails. </p> <p>While a feed references a version of a question set, you can't delete that version or the question set. </p>
   * @public
   */
  customQuestions?: CustomQuestionsConfig | undefined;
}

/**
 * <p>A named set of graphics-compositing templates used by the crop feature, specified in the templateGroups array of a CroppingConfig. </p>
 * @public
 */
export interface TemplateGroup {
  /**
   * <p>A name for the template group.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>An array of Amazon S3 URIs that point to the graphics-compositing templates for this group. You can specify 1 or 2 URIs. Each URI must be in the form <code>s3://bucket-name/key</code>. Elemental Inference reads these templates using the IAM role that you specify in accessRoleArn. </p>
   * @public
   */
  templateUris: string[] | undefined;
}

/**
 * <p>A type of OutputConfig, used when the output in a feed is for the crop feature.</p>
 * @public
 */
export interface CroppingConfig {
  /**
   * <p>An array of template groups for the crop output. Each template group provides the graphics-compositing templates that Elemental Inference applies to the cropped video. You can specify from 1 to 4 template groups. </p>
   * @public
   */
  templateGroups?: TemplateGroup[] | undefined;
}

/**
 * <p>The event clipping output on this feed that provides events for a perClip trigger and media.clip for a function. Specify this structure for a perClip trigger, and for a function that references media.clip on a fixedInterval trigger. </p> <p>If the function output is ENABLED, the output that you name must also be ENABLED.</p>
 * @public
 */
export interface ClippingSettings {
  /**
   * <p>The name of an ENABLED event clipping output on this feed.</p>
   * @public
   */
  outputName: string | undefined;
}

/**
 * <p>The contextual metadata output on this feed that provides scenes for a perScene trigger and media.contextual for a function. Specify this structure for a perScene trigger, and for a function that references media.contextual on a perShot trigger. </p> <p>If the function output is ENABLED, the output that you name must also be ENABLED.</p>
 * @public
 */
export interface ContextualMetadataSettings {
  /**
   * <p>The name of an ENABLED contextual metadata output on this feed.</p>
   * @public
   */
  outputName: string | undefined;
}

/**
 * <p>Specifies how Elemental Inference chooses frames from the media of each run, and how many frames it chooses. The media of a run is the interval, shot, scene, or clips that the run covers. </p>
 * @public
 */
export interface FrameSamplingStrategy {
  /**
   * <p>Which frames of the window to send: FIRST (the first frames), UNIFORM (frames spread evenly across the window), or LAST (the last frames). </p>
   * @public
   */
  mode: FrameSamplingMode | undefined;

  /**
   * <p>The number of frames to send on each run. Valid range: 1 to 64. The default is 1. Each frame adds to the size of the model request and to what the model charges for it. </p>
   * @public
   */
  count?: number | undefined;
}

/**
 * <p>The dimensions, in pixels, of each frame that a function sends. Elemental Inference resizes each frame to exactly this width and height. </p>
 * @public
 */
export interface FrameSize {
  /**
   * <p>The width of each frame, in pixels. Valid range: 1 to 1280.</p>
   * @public
   */
  widthPixels: number | undefined;

  /**
   * <p>The height of each frame, in pixels. Valid range: 1 to 720.</p>
   * @public
   */
  heightPixels: number | undefined;
}

/**
 * <p>The frames that a function receives in media.frames on each run: which frames, how many, and at what size. Elemental Inference applies these settings only to a function that references media.frames. </p> <p>When you add or change the function output, Elemental Inference estimates the size of the frames and rejects settings whose frames won't fit in one model request. To send more frames in each request, specify a smaller frameSize. </p>
 * @public
 */
export interface FrameSettings {
  /**
   * <p>The method for choosing which frames to send.</p>
   * @public
   */
  frameSampling: FrameSamplingStrategy | undefined;

  /**
   * <p>The size to resize each frame to. If you omit this structure, frames keep their source size. Smaller frames reduce the size of the model request. </p>
   * @public
   */
  frameSize?: FrameSize | undefined;
}

/**
 * <p>The smart subtitles output on this feed that a function reads media.transcript from. Specify this structure for a function that references media.transcript. That function must use a fixedInterval trigger. </p> <p>If the function output is ENABLED, the output that you name must also be ENABLED.</p>
 * @public
 */
export interface SubtitlingSettings {
  /**
   * <p>The name of an ENABLED smart subtitles output on this feed.</p>
   * @public
   */
  outputName: string | undefined;
}

/**
 * <p>The settings of the fixedInterval trigger, which runs the function once for every intervalSeconds of content. A function that references media.transcript must use this trigger. You can't use this trigger with a function that references media.contextual. </p> <p>If the function references media.transcript, specify subtitlingSettings. If the function references media.clip, specify clippingSettings. Each run then receives the events that the event clipping output reported during the interval, in media.clip.events. </p>
 * @public
 */
export interface FixedIntervalTrigger {
  /**
   * <p>The amount of content, in seconds, between runs of the function. Valid range: 1 to 60. For a function with eventBridgeDelivery set to ENABLED, the minimum is 4. </p>
   * @public
   */
  intervalSeconds: number | undefined;
}

/**
 * <p>The perClip trigger, which runs the function each time an event clipping output reports events. Events that the output reports together share one run, and media.clip.events contains all of them. To choose this trigger, set perClip to an empty object. </p> <p>Specify clippingSettings to name the event clipping output that reports the events. You can't use this trigger with a function that references media.transcript or media.contextual. </p>
 * @public
 */
export interface ClipTrigger {}

/**
 * <p>The perScene trigger, which runs the function once for each scene that a contextual metadata output reports. The function runs after the scene ends, with the media of that scene. To choose this trigger, set perScene to an empty object. </p> <p>Specify contextualMetadataSettings to name the contextual metadata output that reports the scenes. You can't use this trigger with a function that references media.transcript or media.clip. </p>
 * @public
 */
export interface SceneTrigger {}

/**
 * <p>The perShot trigger, which runs the function once for each shot that Elemental Inference detects in the video. The function runs after the shot ends, with the media of that shot. To choose this trigger, set perShot to an empty object. The feed must have a video input. </p> <p>You can't use this trigger with a function that references media.transcript or media.clip. If the function references media.contextual, specify contextualMetadataSettings. </p>
 * @public
 */
export interface ShotTrigger {}

/**
 * <p>Determines when a function runs. Specify exactly one member.</p>
 * @public
 */
export type Trigger =
  | Trigger.FixedIntervalMember
  | Trigger.PerClipMember
  | Trigger.PerSceneMember
  | Trigger.PerShotMember
  | Trigger.$UnknownMember;

/**
 * @public
 */
export namespace Trigger {
  /**
   * <p>Run the function at a fixed interval of content. This is the only trigger for a function that references media.transcript. Can't be used with a function that references media.contextual. </p>
   * @public
   */
  export interface FixedIntervalMember {
    fixedInterval: FixedIntervalTrigger;
    perShot?: never;
    perScene?: never;
    perClip?: never;
    $unknown?: never;
  }

  /**
   * <p>Run the function once for each shot that Elemental Inference detects. Can't be used with a function that references media.transcript or media.clip. </p>
   * @public
   */
  export interface PerShotMember {
    fixedInterval?: never;
    perShot: ShotTrigger;
    perScene?: never;
    perClip?: never;
    $unknown?: never;
  }

  /**
   * <p>Run the function once for each scene boundary that a contextual metadata output reports. Requires contextualMetadataSettings. Can't be used with a function that references media.transcript or media.clip. </p>
   * @public
   */
  export interface PerSceneMember {
    fixedInterval?: never;
    perShot?: never;
    perScene: SceneTrigger;
    perClip?: never;
    $unknown?: never;
  }

  /**
   * <p>Run the function once for each clip that an event clipping output detects. Requires clippingSettings. Can't be used with a function that references media.transcript or media.contextual. </p>
   * @public
   */
  export interface PerClipMember {
    fixedInterval?: never;
    perShot?: never;
    perScene?: never;
    perClip: ClipTrigger;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fixedInterval?: never;
    perShot?: never;
    perScene?: never;
    perClip?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fixedInterval: (value: FixedIntervalTrigger) => T;
    perShot: (value: ShotTrigger) => T;
    perScene: (value: SceneTrigger) => T;
    perClip: (value: ClipTrigger) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The output configuration settings for a function. Use this structure to run a function on this feed. The name of the output is the name that you pass to GetMetadata to read the results. </p> <p>Include the settings that the function's media context and trigger require. Elemental Inference ignores settings that neither uses. It also rejects settings whose frames are estimated to exceed the size of a single model request. </p> <p>A feed that has an enabled function output must also have an enabled cropping, clipping, subtitling, or contextual metadata output. A feed that runs a function with a Bedrock target must specify an accessRoleArn. </p>
 * @public
 */
export interface FunctionConfig {
  /**
   * <p>The ARN of the function to run. The function must exist in the same account and the same Region as the feed. </p>
   * @public
   */
  functionArn: string | undefined;

  /**
   * <p>Determines when the function runs.</p>
   * @public
   */
  trigger: Trigger | undefined;

  /**
   * <p>The frames to send on each run: how many, which ones, and at what size. Applies to a function that references media.frames. If you omit this structure, Elemental Inference sends the first frame of the window, at its source size. </p>
   * @public
   */
  frameSettings?: FrameSettings | undefined;

  /**
   * <p>The smart subtitles output on this feed to read the transcript from. Required for a function that references media.transcript. </p>
   * @public
   */
  subtitlingSettings?: SubtitlingSettings | undefined;

  /**
   * <p>The contextual metadata output on this feed to read scenes and classifications from. Required for a perScene trigger, and for a function that references media.contextual on a perShot trigger. </p>
   * @public
   */
  contextualMetadataSettings?: ContextualMetadataSettings | undefined;

  /**
   * <p>The event clipping output on this feed to read clips from. Required for a perClip trigger, and for a function that references media.clip. </p>
   * @public
   */
  clippingSettings?: ClippingSettings | undefined;
}

/**
 * <p>A type of OutputConfig, used when the output in a feed is for the smart subtitling feature. Smart subtitling uses automatic speech recognition (ASR) to generate live TTML subtitles from the audio in your source media. </p>
 * @public
 */
export interface SubtitlingConfig {
  /**
   * <p>The language of the audio in the source media. Elemental Inference uses this setting to optimize transcription accuracy. Specify the language using an ISO 639-2/T three-letter code, optionally with a region subtag. Supported values: </p> <ul> <li> <p>eng – English</p> </li> <li> <p>eng-au – English (Australia)</p> </li> <li> <p>eng-gb – English (United Kingdom)</p> </li> <li> <p>eng-us – English (United States)</p> </li> <li> <p>fra – French</p> </li> <li> <p>ita – Italian</p> </li> <li> <p>deu – German</p> </li> <li> <p>spa – Spanish</p> </li> <li> <p>por – Portuguese</p> </li> <li> <p>ara – Arabic</p> </li> </ul>
   * @public
   */
  language: TranscriptionLanguage | undefined;

  /**
   * <p>The aspect ratio of the output video, specified as width and height integer values. Elemental Inference uses the aspect ratio to determine subtitle layout and line lengths. </p>
   * @public
   */
  aspectRatio?: AspectRatio | undefined;

  /**
   * <p>The ID of a custom dictionary to improve transcription accuracy for domain-specific terminology. Use the CreateDictionary operation to create a dictionary. </p>
   * @public
   */
  dictionary?: string | undefined;

  /**
   * <p>Controls how profanity is handled in the generated subtitles. Valid values: DISABLED (no filtering, default), CENSOR (replace profanity with asterisks), DROP (remove profanity from the transcript). </p>
   * @public
   */
  profanityFilter?: ProfanityFilterMode | undefined;
}

/**
 * <p>Contains one typed output. It is used in the CreateOutput, GetOutput, and Update Output structures.</p>
 * @public
 */
export type OutputConfig =
  | OutputConfig.ClippingMember
  | OutputConfig.ContextualMetadataMember
  | OutputConfig.CroppingMember
  | OutputConfig.FunctionMember
  | OutputConfig.SubtitlingMember
  | OutputConfig.$UnknownMember;

/**
 * @public
 */
export namespace OutputConfig {
  /**
   * <p>The output config type that applies to the cropping feature.</p>
   * @public
   */
  export interface CroppingMember {
    cropping: CroppingConfig;
    clipping?: never;
    subtitling?: never;
    contextualMetadata?: never;
    function?: never;
    $unknown?: never;
  }

  /**
   * <p>The output config type that applies to the clipping feature.</p>
   * @public
   */
  export interface ClippingMember {
    cropping?: never;
    clipping: ClippingConfig;
    subtitling?: never;
    contextualMetadata?: never;
    function?: never;
    $unknown?: never;
  }

  /**
   * <p>The output config type that applies to the smart subtitling feature.</p>
   * @public
   */
  export interface SubtitlingMember {
    cropping?: never;
    clipping?: never;
    subtitling: SubtitlingConfig;
    contextualMetadata?: never;
    function?: never;
    $unknown?: never;
  }

  /**
   * <p>The output config type that applies to the contextual metadata feature.</p>
   * @public
   */
  export interface ContextualMetadataMember {
    cropping?: never;
    clipping?: never;
    subtitling?: never;
    contextualMetadata: ContextualMetadataConfig;
    function?: never;
    $unknown?: never;
  }

  /**
   * <p>The output config type that applies to a function.</p>
   * @public
   */
  export interface FunctionMember {
    cropping?: never;
    clipping?: never;
    subtitling?: never;
    contextualMetadata?: never;
    function: FunctionConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    cropping?: never;
    clipping?: never;
    subtitling?: never;
    contextualMetadata?: never;
    function?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    cropping: (value: CroppingConfig) => T;
    clipping: (value: ClippingConfig) => T;
    subtitling: (value: SubtitlingConfig) => T;
    contextualMetadata: (value: ContextualMetadataConfig) => T;
    function: (value: FunctionConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains configuration information about one output in a feed. It is used in the AssociateFeed and the CreateFeed actions. </p>
 * @public
 */
export interface CreateOutput {
  /**
   * <p>A name for the output.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A typed property for an output in a feed. It identifies the action for Elemental Inference to perform. It also provides a repository for the results of that action. For example, CroppingConfig output will contain the metadata for the crop feature. </p>
   * @public
   */
  outputConfig: OutputConfig | undefined;

  /**
   * <p>The status to assign to the output.</p>
   * @public
   */
  status: OutputStatus | undefined;

  /**
   * <p>A description for the output.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface AssociateFeedRequest {
  /**
   * <p>The ID of the feed.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>An identifier for the resource. This name must not resemble an ARN.</p> <p>The resource is the source media that the feed will process. The name you assign should help you to later identify the source media that belongs to the feed. In this way, you will know which source media to push to the feed (using PutMedia). </p>
   * @public
   */
  associatedResourceName?: string | undefined;

  /**
   * <p>An array of one or more outputs that you want to add to this feed now, to supplement any outputs that you specified when you created or updated the feed. </p>
   * @public
   */
  outputs: CreateOutput[] | undefined;

  /**
   * <p>Set to true if you want to do a dry run of the associate action.</p> <p>Elemental Inference will validate that the real request would succeed without actually making any changes. A dry run catches errors such as missing IAM permissions, quota limits exceeded, conflicting outputs, and so on. If the dry run fails, the action returns a 4xx error code. After you've fixed the errors, resubmit the request. </p>
   * @public
   */
  dryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface AssociateFeedResponse {
  /**
   * <p>The ARN of the feed.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the feed.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>An Amazon Bedrock model to invoke. Elemental Inference invokes the model in your account by assuming the feed's access role, so a feed that runs this function must specify an accessRoleArn. The invocation is subject to your Amazon Bedrock quotas and appears on your bill. </p>
 * @public
 */
export interface BedrockFunctionTarget {
  /**
   * <p>The Amazon Bedrock API to call. The only valid value is INVOKE_MODEL.</p>
   * @public
   */
  api: BedrockApi | undefined;

  /**
   * <p>The model to invoke. Specify one of the following:</p> <ul> <li> <p>A model ID.</p> </li> <li> <p>An inference profile ID.</p> </li> <li> <p>The ARN of a custom model.</p> </li> <li> <p>The ARN of a provisioned model.</p> </li> </ul> <p>Elemental Inference invokes the model in the Region of the feed. To use a model in other Regions, specify a cross-Region inference profile ID. A custom or provisioned model must be in the Region of the feed. </p> <p>The request expression must produce a request body that this model accepts, and the model must accept the kind of media that the request expression references. For example, a text-only model can't accept a request that references media.frames. </p>
   * @public
   */
  model: string | undefined;
}

/**
 * <p>An option in a yesNoPerOption question or a chooseOne question.</p>
 * @public
 */
export interface QuestionOption {
  /**
   * <p>A name for the option. The name must be unique among the options of the question. The name can be up to 64 characters. It must start with a letter or an underscore, and can contain only the letters A-Z and a-z, the digits 0-9, and underscores. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The text of the option. The text must be unique among the options of the question, ignoring case. The text can be up to 16 bytes, encoded in UTF-8. It can contain the same characters as the text of a question. </p>
   * @public
   */
  text: string | undefined;
}

/**
 * <p>A question that you ask Elemental Inference, which answers by choosing one of its options. You specify it in the chooseOne array of a question set. </p>
 * @public
 */
export interface ChooseOneQuestion {
  /**
   * <p>A name for the question. The name must be unique among all the questions in the version, across all question types. The name can be up to 64 characters. It must start with a letter or an underscore, and can contain only the letters A-Z and a-z, the digits 0-9, and underscores. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The text of the question. The text can be up to 256 bytes, encoded in UTF-8. It can contain letters in any language, combining marks, digits, spaces, and the following characters: <code>. , ? ! ' " ( ) - : ; / &amp; %</code>, plus the curly apostrophe and quotation marks (U+2019, U+201C, and U+201D). </p>
   * @public
   */
  question: string | undefined;

  /**
   * <p>The options that Elemental Inference chooses from. You can specify from 2 to 26 options. The question counts as one item toward the limit of 100 scored items in a version, regardless of how many options it has. </p>
   * @public
   */
  options: QuestionOption[] | undefined;
}

/**
 * <p>Contains information about one competitor in a fixture. It is used in the FixtureSummary that is in the SearchFixtures response. </p>
 * @public
 */
export interface Competitor {
  /**
   * <p>The name of the competitor, as provided by the data source.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Specifies whether this competitor is the home side in the fixture. If true, this competitor is the home side. If false, this competitor is the away side. </p>
   * @public
   */
  isHome?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateDictionaryRequest {
  /**
   * <p>A user-friendly name for this dictionary.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The language of the dictionary entries. Specify the language using an ISO 639-2/T three-letter code. Supported values: </p> <ul> <li> <p>eng – English</p> </li> <li> <p>fra – French</p> </li> <li> <p>ita – Italian</p> </li> <li> <p>deu – German</p> </li> <li> <p>spa – Spanish</p> </li> <li> <p>por – Portuguese</p> </li> <li> <p>ara – Arabic</p> </li> </ul>
   * @public
   */
  language: DictionaryLanguage | undefined;

  /**
   * <p>The dictionary entries payload. Contains the custom words and phrases for the dictionary. Maximum size is 40,960 characters. </p>
   * @public
   */
  entries?: string | undefined;

  /**
   * <p>Optional tags to associate with the dictionary.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateDictionaryResponse {
  /**
   * <p>The name that you specified in the request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of the dictionary.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>A unique ID that Elemental Inference assigns to the dictionary.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The language of the dictionary.</p>
   * @public
   */
  language: DictionaryLanguage | undefined;

  /**
   * <p>The current status of the dictionary. After creation succeeds, the status will be AVAILABLE. </p>
   * @public
   */
  status: DictionaryStatus | undefined;

  /**
   * <p>A list of feed IDs that reference this dictionary.</p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>Any tags that you included when you created the dictionary.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateFeedRequest {
  /**
   * <p>A user-friendly name for this feed.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of an IAM role that Elemental Inference assumes to access resources in your account on your behalf. For example, the smart crop feature uses this role to read graphics-compositing templates from your Amazon S3 bucket. You specify one access role for each feed. </p>
   * @public
   */
  accessRoleArn?: string | undefined;

  /**
   * <p>An array of outputs for this feed. Each output represents a specific Elemental Inference feature. For example, there is one output type for the smart crop feature. You must specify at least one output, but you can later add outputs using AssociateFeed, or add, modify, and delete outputs using UpdateFeed. </p>
   * @public
   */
  outputs: CreateOutput[] | undefined;

  /**
   * <p>Optional tags. You can also add tags later, using TagResource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Contains information about the resource that is associated with a feed. It is used in the FeedSummary that is used in the response of a ListFeeds action. </p>
 * @public
 */
export interface FeedAssociation {
  /**
   * <p>The name of the associated resource.</p>
   * @public
   */
  associatedResourceName: string | undefined;
}

/**
 * <p>Contains configuration information about one output in a feed. It is used in the GetFeed response. </p>
 * @public
 */
export interface GetOutput {
  /**
   * <p>The name of the output.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A typed property for an output in a feed. It identifies the action for Elemental Inference to perform. It also provides a repository for the results of that action. For example, CroppingConfig output will contain the metadata for the crop feature. </p>
   * @public
   */
  outputConfig: OutputConfig | undefined;

  /**
   * <p>The status of the output.</p>
   * @public
   */
  status: OutputStatus | undefined;

  /**
   * <p>The description of the output.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>True means that the output was originally created in the feed using AssociateFeed. False means it was created using CreateFeed or UpdateFeed. </p> <p>You will need this value if you use UpdateFeed to modify the list of outputs in the feed.</p>
   * @public
   */
  fromAssociation?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateFeedResponse {
  /**
   * <p>A unique ARN that Elemental Inference assigns to the feed.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name that you specified in the request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A unique ID that Elemental Inference assigns to the feed.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>An array of endpoints for the feed. Typically, there is only one endpoint. The feed receives source media at this endpoint (when the calling application calls PutMedia) and returns the resulting metadata to this endpoint (when the calling application calls GetMetadata). </p>
   * @public
   */
  dataEndpoints: string[] | undefined;

  /**
   * <p>Repeats the outputs that you specified in the request.</p>
   * @public
   */
  outputs: GetOutput[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that you specified in the request. This property is absent if you didn't specify an IAM role. </p>
   * @public
   */
  accessRoleArn?: string | undefined;

  /**
   * <p>The current status of the feed. After creation of the feed has succeeded, the status will be AVAILABLE. </p>
   * @public
   */
  status: FeedStatus | undefined;

  /**
   * <p>The association for this feed. When you create the feed, this property is empty. You must associate a resource with the feed using AssociateFeed or UpdateFeed. </p>
   * @public
   */
  association?: FeedAssociation | undefined;

  /**
   * <p>Any tags that you included when you created the feed.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>A target that invokes nothing. Elemental Inference evaluates your request expression, then evaluates your response expression against that result. If the function has no response expression, Elemental Inference stores the result of the request expression. </p> <p>A passthrough function can't reference media.frames. It also needs no access role on the feed. </p>
 * @public
 */
export interface PassthroughFunctionTarget {}

/**
 * <p>The destination for the request that a function builds. Specify exactly one member.</p>
 * @public
 */
export type FunctionTarget =
  | FunctionTarget.BedrockMember
  | FunctionTarget.PassthroughMember
  | FunctionTarget.$UnknownMember;

/**
 * @public
 */
export namespace FunctionTarget {
  /**
   * <p>Send the request to an Amazon Bedrock model.</p>
   * @public
   */
  export interface BedrockMember {
    bedrock: BedrockFunctionTarget;
    passthrough?: never;
    $unknown?: never;
  }

  /**
   * <p>Send the request nowhere. Use this target to reshape the metadata that Elemental Inference already produces, with no model invocation and no model charges. </p>
   * @public
   */
  export interface PassthroughMember {
    bedrock?: never;
    passthrough: PassthroughFunctionTarget;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    bedrock?: never;
    passthrough?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    bedrock: (value: BedrockFunctionTarget) => T;
    passthrough: (value: PassthroughFunctionTarget) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateFunctionRequest {
  /**
   * <p>A name for this function.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The destination for the request that the function builds.</p>
   * @public
   */
  target: FunctionTarget | undefined;

  /**
   * <p>The JSONata expression that builds the request. Elemental Inference evaluates it against the media object of the feed, which holds the media and metadata that the function asked for. Maximum length: 5,120 characters. </p> <p>When you save the function, Elemental Inference evaluates the expression against sample media and rejects it if the evaluation fails. For a Bedrock target, the result must be a JSON object; Elemental Inference doesn't check that the object is a valid request body for the model. The expression can reference at most one of media.transcript, media.contextual, and media.clip. For a passthrough target, it can't reference media.frames. </p>
   * @public
   */
  requestExpression: string | undefined;

  /**
   * <p>The JSONata expression that selects what to store. Elemental Inference evaluates it against the result as its root: the model response for a Bedrock target, or the output of the request expression for a passthrough target. If a function has no response expression, Elemental Inference stores the entire result. Maximum length: 5,120 characters. </p> <p>When you save the function, Elemental Inference checks that the expression is valid JSONata. For a passthrough target, it also evaluates the request and response expressions together against sample media, and rejects them if they produce no value. </p>
   * @public
   */
  responseExpression?: string | undefined;

  /**
   * <p>The description of the function. Maximum length: 1,024 characters.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Specifies whether Elemental Inference also sends this function's results to Amazon EventBridge. Elemental Inference sends a result only when the result is a JSON object with a top-level <code>eventBridge</code> field set to <code>true</code>. It sends the result, unchanged, as a Function Metadata Generated event to the default event bus in your account, after the result is available from GetMetadata. If the result is larger than 64 KB, the event has <code>resultOmitted</code> set to <code>true</code> in place of the result. </p> <p>Valid values:</p> <ul> <li> <p>ENABLED – Elemental Inference sends each marked result as an event.</p> </li> <li> <p>DISABLED (default) – Elemental Inference doesn't send events.</p> </li> </ul> <p>For a Bedrock target, ENABLED requires a response expression, because the model response itself never has a top-level <code>eventBridge</code> field. A feed output that runs a function with ENABLED can't use a fixedInterval trigger shorter than 4 seconds. </p>
   * @public
   */
  eventBridgeDelivery?: EventBridgeDeliveryMode | undefined;

  /**
   * <p>The tags to associate with this function.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateFunctionResponse {
  /**
   * <p>The name of the function.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The destination for the request that the function builds.</p>
   * @public
   */
  target: FunctionTarget | undefined;

  /**
   * <p>The JSONata expression that builds the request. Elemental Inference evaluates it against the media object of the feed, which holds the media and metadata that the function asked for. </p>
   * @public
   */
  requestExpression: string | undefined;

  /**
   * <p>The JSONata expression that selects what to store. Elemental Inference evaluates it against the result as its root: the model response for a Bedrock target, or the output of the request expression for a passthrough target. If a function has no response expression, Elemental Inference stores the entire result. </p>
   * @public
   */
  responseExpression?: string | undefined;

  /**
   * <p>The description of the function.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Indicates whether Elemental Inference also sends this function's results to Amazon EventBridge. With ENABLED, each result that is a JSON object with a top-level <code>eventBridge</code> field set to <code>true</code> is also sent as a Function Metadata Generated event to the default event bus in your account. </p>
   * @public
   */
  eventBridgeDelivery?: EventBridgeDeliveryMode | undefined;

  /**
   * <p>The ARN of the function.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The status of the function. A successful request returns CREATING. The function is ready to use as soon as the request succeeds. </p>
   * @public
   */
  status: FunctionStatus | undefined;

  /**
   * <p>The IDs of the feeds that have a function output, enabled or disabled, that references this function. While this list isn't empty, the function can't be deleted, and its name and target can't be changed. </p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>The kinds of media context that this function uses. Elemental Inference derives this field from the media paths that the request expression references; you can't set it. An empty list means that the expression references no media, so Elemental Inference supplies none at run time. </p>
   * @public
   */
  contextTypes?: ContextType[] | undefined;

  /**
   * <p>The tags associated with the function.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>A question that you ask Elemental Inference, which answers with yes or no. You specify it in the yesNo array of a question set. </p>
 * @public
 */
export interface YesNoQuestion {
  /**
   * <p>A name for the question. The name must be unique among all the questions in the version, across all question types. The name can be up to 64 characters. It must start with a letter or an underscore, and can contain only the letters A-Z and a-z, the digits 0-9, and underscores. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The text of the question. The text can be up to 256 bytes, encoded in UTF-8. It can contain letters in any language, combining marks, digits, spaces, and the following characters: <code>. , ? ! ' " ( ) - : ; / &amp; %</code>, plus the curly apostrophe and quotation marks (U+2019, U+201C, and U+201D). </p>
   * @public
   */
  question: string | undefined;
}

/**
 * <p>A question that you ask Elemental Inference separately about each of its options. Elemental Inference answers yes or no for each option. Word the question so that it fits any of the options. For example, ask Is this overlay visible? with one option for each overlay. You specify it in the yesNoPerOption array of a question set. </p>
 * @public
 */
export interface YesNoPerOptionQuestion {
  /**
   * <p>A name for the question. The name must be unique among all the questions in the version, across all question types. The name can be up to 64 characters. It must start with a letter or an underscore, and can contain only the letters A-Z and a-z, the digits 0-9, and underscores. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The text of the question. The text can be up to 256 bytes, encoded in UTF-8. It can contain letters in any language, combining marks, digits, spaces, and the following characters: <code>. , ? ! ' " ( ) - : ; / &amp; %</code>, plus the curly apostrophe and quotation marks (U+2019, U+201C, and U+201D). </p>
   * @public
   */
  question: string | undefined;

  /**
   * <p>The options that you ask the question about. You can specify from 1 to 50 options. Each option counts as one item toward the limit of 100 scored items in a version. </p>
   * @public
   */
  options: QuestionOption[] | undefined;
}

/**
 * @public
 */
export interface CreateQuestionSetRequest {
  /**
   * <p>An array of questions that Elemental Inference answers with yes or no. You can specify up to 50 yesNo questions. An empty array is the same as omitting this property. </p>
   * @public
   */
  yesNo?: YesNoQuestion[] | undefined;

  /**
   * <p>An array of questions that you ask about each of their options. Elemental Inference answers yes or no for each option. You can specify up to 10 yesNoPerOption questions. An empty array is the same as omitting this property. </p>
   * @public
   */
  yesNoPerOption?: YesNoPerOptionQuestion[] | undefined;

  /**
   * <p>An array of questions that Elemental Inference answers by choosing one of their options. You can specify up to 10 chooseOne questions. An empty array is the same as omitting this property. </p>
   * @public
   */
  chooseOne?: ChooseOneQuestion[] | undefined;

  /**
   * <p>A user-friendly name for this question set.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Optional tags to associate with the question set. You can also add tags later, using TagResource. </p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateQuestionSetResponse {
  /**
   * <p>The yesNo questions that you specified in the request, in the order that you specified them. Elemental Inference doesn't return this property if the request didn't include any yesNo questions. </p>
   * @public
   */
  yesNo?: YesNoQuestion[] | undefined;

  /**
   * <p>The yesNoPerOption questions that you specified in the request, in the order that you specified them. Elemental Inference doesn't return this property if the request didn't include any yesNoPerOption questions. </p>
   * @public
   */
  yesNoPerOption?: YesNoPerOptionQuestion[] | undefined;

  /**
   * <p>The chooseOne questions that you specified in the request, in the order that you specified them. Elemental Inference doesn't return this property if the request didn't include any chooseOne questions. </p>
   * @public
   */
  chooseOne?: ChooseOneQuestion[] | undefined;

  /**
   * <p>The ARN of the question set.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>A unique ID that Elemental Inference assigns to the question set.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name that you specified in the request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The version that this response describes. For CreateQuestionSet, the version is always DRAFT. </p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The description of the version. Elemental Inference doesn't return this property for CreateQuestionSet, because the DRAFT version has no description. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The number of the highest version that you have published for this question set. Elemental Inference doesn't return this property for CreateQuestionSet, because a new question set has no published versions. </p>
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * <p>The SHA-256 hash of the DRAFT version, as 64 lowercase hexadecimal characters. The hash covers the name of the question set and its questions. You can specify this value in a CreateQuestionSetVersion request, so that Elemental Inference publishes DRAFT only if it hasn't changed. </p>
   * @public
   */
  sha256: string | undefined;

  /**
   * <p>A list of feed IDs that reference this version of the question set. For a new question set, the list is empty. </p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>Any tags that you included when you created the question set.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateQuestionSetVersionRequest {
  /**
   * <p>The ID of the question set whose DRAFT version you want to publish.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The SHA-256 hash of the DRAFT version that you want to publish, as returned by GetQuestionSet or UpdateQuestionSet. If you specify this value, Elemental Inference publishes DRAFT only if its current hash matches. If it doesn't match, because DRAFT changed after you retrieved it, the request fails with ConflictException. </p> <p>If you don't specify this value, Elemental Inference publishes DRAFT as it is when it receives the request. </p>
   * @public
   */
  sha256?: string | undefined;

  /**
   * <p>A description of the new version. You can't change the description after Elemental Inference publishes the version. If DRAFT hasn't changed since the latest version, Elemental Inference ignores this value and returns the latest version with its existing description. </p> <p>The description can be up to 256 characters. It can contain the letters A-Z and a-z, the digits 0-9, underscores, spaces, and the following characters: <code>- . ' , @ : ;</code>. </p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface CreateQuestionSetVersionResponse {
  /**
   * <p>The yesNo questions in this version. Elemental Inference doesn't return this property if the version has no yesNo questions. </p>
   * @public
   */
  yesNo?: YesNoQuestion[] | undefined;

  /**
   * <p>The yesNoPerOption questions in this version. Elemental Inference doesn't return this property if the version has no yesNoPerOption questions. </p>
   * @public
   */
  yesNoPerOption?: YesNoPerOptionQuestion[] | undefined;

  /**
   * <p>The chooseOne questions in this version. Elemental Inference doesn't return this property if the version has no chooseOne questions. </p>
   * @public
   */
  chooseOne?: ChooseOneQuestion[] | undefined;

  /**
   * <p>The ARN of the question set.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the question set.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the question set at this version.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The number of the version that Elemental Inference published. If DRAFT hadn't changed since the latest version, this is the number of that existing version. </p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The description of the version. For a new version, this is the description that you specified in the request. If DRAFT hadn't changed since the latest version, this is the description of that existing version. Elemental Inference doesn't return this property if the version has no description. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The number of the highest version that you have published for this question set. It's the same as version. </p>
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * <p>The SHA-256 hash of the version, as 64 lowercase hexadecimal characters. It's the same as the hash of the DRAFT version that Elemental Inference published. </p>
   * @public
   */
  sha256: string | undefined;

  /**
   * <p>A list of feed IDs that reference this version of the question set. For a new version, the list is empty. </p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>Any tags associated with the question set.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Removes the game from an event clipping output at the action's scheduled time. This is a type of ScheduleActionOperation, and the output must be an event clipping output. </p>
 * @public
 */
export interface RemoveClippingDataSourceConfiguration {
  /**
   * <p>The name of the output that you want to remove the game from.</p>
   * @public
   */
  outputName: string | undefined;
}

/**
 * <p>Attaches a game to an event clipping output at the action's scheduled time. This is a type of ScheduleActionOperation, and the output must be an event clipping output. </p>
 * @public
 */
export interface UpdateClippingDataSourceConfiguration {
  /**
   * <p>The name of the output that you want to attach the game to.</p>
   * @public
   */
  outputName: string | undefined;

  /**
   * <p>The game that you want to attach to the output.</p>
   * @public
   */
  dataSourceConfiguration: DataSourceConfiguration | undefined;
}

/**
 * <p>Enables or disables an output at the action's scheduled time. This is a type of ScheduleActionOperation. </p>
 * @public
 */
export interface UpdateOutputStatus {
  /**
   * <p>The name of the output that you want to enable or disable. The output must exist in the feed when you create the action. </p>
   * @public
   */
  outputName: string | undefined;

  /**
   * <p>Specifies whether the output is enabled or disabled after the action runs.</p>
   * @public
   */
  status: OutputStatus | undefined;
}

/**
 * <p>Holds one typed configuration change that a schedule action makes to a feed. Each operation must contain exactly one property. </p>
 * @public
 */
export type ScheduleActionOperation =
  | ScheduleActionOperation.RemoveClippingDataSourceConfigurationMember
  | ScheduleActionOperation.UpdateClippingDataSourceConfigurationMember
  | ScheduleActionOperation.UpdateOutputStatusMember
  | ScheduleActionOperation.$UnknownMember;

/**
 * @public
 */
export namespace ScheduleActionOperation {
  /**
   * <p>The operation type that enables or disables an output.</p>
   * @public
   */
  export interface UpdateOutputStatusMember {
    updateOutputStatus: UpdateOutputStatus;
    updateClippingDataSourceConfiguration?: never;
    removeClippingDataSourceConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The operation type that attaches a game to an event clipping output.</p>
   * @public
   */
  export interface UpdateClippingDataSourceConfigurationMember {
    updateOutputStatus?: never;
    updateClippingDataSourceConfiguration: UpdateClippingDataSourceConfiguration;
    removeClippingDataSourceConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>The operation type that removes the game from an event clipping output.</p>
   * @public
   */
  export interface RemoveClippingDataSourceConfigurationMember {
    updateOutputStatus?: never;
    updateClippingDataSourceConfiguration?: never;
    removeClippingDataSourceConfiguration: RemoveClippingDataSourceConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    updateOutputStatus?: never;
    updateClippingDataSourceConfiguration?: never;
    removeClippingDataSourceConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    updateOutputStatus: (value: UpdateOutputStatus) => T;
    updateClippingDataSourceConfiguration: (value: UpdateClippingDataSourceConfiguration) => T;
    removeClippingDataSourceConfiguration: (value: RemoveClippingDataSourceConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Sets the time at which a schedule action runs once. This is a type of ScheduleActionStartConfiguration. </p>
 * @public
 */
export interface FixedModeScheduleActionStartSettings {
  /**
   * <p>The UTC time at which the action runs. Specify the time in whole seconds. For the range of times that you can specify, see the AWS Elemental Inference User Guide. </p> <p>This time is approximate. The change can take a few minutes to take effect on the media that the feed is processing. </p>
   * @public
   */
  scheduledAt: Date | undefined;
}

/**
 * <p>Holds the typed start settings that determine when a schedule action runs. Currently, only fixed mode is supported. </p>
 * @public
 */
export type ScheduleActionStartConfiguration =
  | ScheduleActionStartConfiguration.FixedModeScheduleActionStartSettingsMember
  | ScheduleActionStartConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ScheduleActionStartConfiguration {
  /**
   * <p>The start settings type for an action that runs once, at a fixed time.</p>
   * @public
   */
  export interface FixedModeScheduleActionStartSettingsMember {
    fixedModeScheduleActionStartSettings: FixedModeScheduleActionStartSettings;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fixedModeScheduleActionStartSettings?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fixedModeScheduleActionStartSettings: (value: FixedModeScheduleActionStartSettings) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateScheduleActionRequest {
  /**
   * <p>Specifies the ID of the feed that you want to add the schedule action to.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A name for the schedule action. The name must be unique within the feed. You can reuse the name of an action that you deleted. </p>
   * @public
   */
  actionName: string | undefined;

  /**
   * <p>Specifies when the action runs.</p>
   * @public
   */
  startConfiguration: ScheduleActionStartConfiguration | undefined;

  /**
   * <p>Specifies the list of configuration changes that you want to make to the feed. Elemental Inference applies all the operations in an action together, in the order that you specify them. If any operation fails, Elemental Inference doesn't apply any of them. </p>
   * @public
   */
  operations: ScheduleActionOperation[] | undefined;
}

/**
 * <p>Describes the cause of a schedule action failure, including the failure type and a description of what went wrong. </p>
 * @public
 */
export interface ScheduleActionError {
  /**
   * <p>The type of failure. Valid values are the following:</p> <dl> <dt>INVALID_ACTION_TARGET</dt> <dd> <p>The action referred to something that didn't exist or wasn't valid at the scheduled time, for example an output that you deleted. </p> </dd> <dt>INTERNAL_ERROR</dt> <dd> <p>An unexpected error prevented the action from completing.</p> </dd> </dl>
   * @public
   */
  errorCode: ScheduleActionErrorCode | undefined;

  /**
   * <p>A description of the failure.</p>
   * @public
   */
  errorMessage: string | undefined;
}

/**
 * @public
 */
export interface CreateScheduleActionResponse {
  /**
   * <p>The name that you specified.</p>
   * @public
   */
  actionName: string | undefined;

  /**
   * <p>Specifies when the action runs.</p>
   * @public
   */
  startConfiguration: ScheduleActionStartConfiguration | undefined;

  /**
   * <p>The configuration changes that the action makes to the feed.</p>
   * @public
   */
  operations: ScheduleActionOperation[] | undefined;

  /**
   * <p>The status of the action. After you create the action successfully, Elemental Inference sets the status to PENDING. </p>
   * @public
   */
  status: ScheduleActionStatus | undefined;

  /**
   * <p>A description of why the action failed. Elemental Inference returns this property only when the status is FAILED. </p>
   * @public
   */
  error?: ScheduleActionError | undefined;
}

/**
 * @public
 */
export interface DeleteDictionaryRequest {
  /**
   * <p>The ID of the dictionary to delete.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteDictionaryResponse {
  /**
   * <p>The ARN of the deleted dictionary.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the deleted dictionary.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The status of the dictionary after deletion.</p>
   * @public
   */
  status: DictionaryStatus | undefined;
}

/**
 * @public
 */
export interface DeleteFeedRequest {
  /**
   * <p>The ID of the feed.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteFeedResponse {
  /**
   * <p>The ARN of the deleted feed.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the deleted feed.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The current status of the feed. When deletion of the feed has succeeded, the status will be DELETED. </p>
   * @public
   */
  status: FeedStatus | undefined;
}

/**
 * @public
 */
export interface DeleteFeedPolicyRequest {
  /**
   * <p>The ID of the feed whose policy you want to delete.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionRequest {
  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteFunctionResponse {
  /**
   * <p>The ARN of the function.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The status of the function. A successful request returns DELETING. Elemental Inference removes the function before it returns the response. </p>
   * @public
   */
  status: FunctionStatus | undefined;
}

/**
 * @public
 */
export interface DeleteQuestionSetRequest {
  /**
   * <p>The ID of the question set to delete.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteQuestionSetResponse {
  /**
   * <p>The ARN of the deleted question set.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the deleted question set.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteQuestionSetVersionRequest {
  /**
   * <p>The ID of the question set that contains the version.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The number of the published version to delete. You can't specify DRAFT.</p>
   * @public
   */
  questionSetVersion: string | undefined;
}

/**
 * @public
 */
export interface DeleteQuestionSetVersionResponse {}

/**
 * @public
 */
export interface DeleteScheduleActionRequest {
  /**
   * <p>The ID of the feed that holds the schedule action.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the schedule action that you want to delete.</p>
   * @public
   */
  actionName: string | undefined;
}

/**
 * @public
 */
export interface DeleteScheduleActionResponse {
  /**
   * <p>The name of the schedule action that Elemental Inference deleted.</p>
   * @public
   */
  actionName: string | undefined;
}

/**
 * @public
 */
export interface ExportDictionaryEntriesRequest {
  /**
   * <p>The ID of the dictionary whose entries you want to export.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface ExportDictionaryEntriesResponse {
  /**
   * <p>The dictionary entries payload.</p>
   * @public
   */
  entries?: string | undefined;
}

/**
 * @public
 */
export interface GetDictionaryRequest {
  /**
   * <p>The ID of the dictionary to retrieve.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetDictionaryResponse {
  /**
   * <p>The name of the dictionary.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of the dictionary.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the dictionary.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The language of the dictionary.</p>
   * @public
   */
  language: DictionaryLanguage | undefined;

  /**
   * <p>The current status of the dictionary.</p>
   * @public
   */
  status: DictionaryStatus | undefined;

  /**
   * <p>A list of feed IDs that reference this dictionary.</p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>The tags associated with the dictionary.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListDictionariesRequest {
  /**
   * <p>The maximum number of results to return per API request. Valid range: 1 to 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token that identifies the next batch of results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains summary information about a dictionary. Used in the ListDictionaries response. </p>
 * @public
 */
export interface DictionarySummary {
  /**
   * <p>The ARN of the dictionary.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the dictionary.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the dictionary.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The language of the dictionary.</p>
   * @public
   */
  language: DictionaryLanguage | undefined;

  /**
   * <p>The status of the dictionary.</p>
   * @public
   */
  status: DictionaryStatus | undefined;
}

/**
 * @public
 */
export interface ListDictionariesResponse {
  /**
   * <p>A list of DictionarySummary objects.</p>
   * @public
   */
  dictionaries: DictionarySummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDictionaryRequest {
  /**
   * <p>The ID of the dictionary to update.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A new name for the dictionary. If not specified, the name is not changed.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A new language for the dictionary. If not specified, the language is not changed.</p>
   * @public
   */
  language?: DictionaryLanguage | undefined;

  /**
   * <p>New dictionary entries. If not specified, the entries are not changed.</p>
   * @public
   */
  entries?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDictionaryResponse {
  /**
   * <p>The updated or original name of the dictionary.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of the dictionary.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the dictionary.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The updated or original language of the dictionary.</p>
   * @public
   */
  language: DictionaryLanguage | undefined;

  /**
   * <p>The current status of the dictionary.</p>
   * @public
   */
  status: DictionaryStatus | undefined;

  /**
   * <p>A list of feed IDs that reference this dictionary.</p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>Any tags associated with the dictionary.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DisassociateFeedRequest {
  /**
   * <p>The ID of the feed where you want to release the resource.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the resource currently associated with the feed.</p>
   * @public
   */
  associatedResourceName?: string | undefined;

  /**
   * <p>Set to true if you want to do a dry run of the disassociate action.</p> <p>Elemental Inference will validate that the real request would succeed without actually making any changes. A dry run catches errors such as missing IAM permissions. If the dry run fails, the action returns a 4xx error code. </p>
   * @public
   */
  dryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface DisassociateFeedResponse {
  /**
   * <p>The ARN of the feed.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the feed.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetFeedRequest {
  /**
   * <p>The ID of the feed to query.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetFeedResponse {
  /**
   * <p>The ARN of the feed.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the feed.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ID of the feed.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The dataEndpoints of the feed.</p>
   * @public
   */
  dataEndpoints: string[] | undefined;

  /**
   * <p>An array of the outputs in the feed.</p>
   * @public
   */
  outputs: GetOutput[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of an AWS Identity and Access Management (IAM) role that Elemental Inference assumes. Elemental Inference uses this role to access resources in your account on your behalf. This property is absent if the feed doesn't have an IAM role. </p>
   * @public
   */
  accessRoleArn?: string | undefined;

  /**
   * <p>The status of the feed.</p>
   * @public
   */
  status: FeedStatus | undefined;

  /**
   * <p>Information about the resource that is associated with the feed. It's possible that there is no associated resource. This is not an error. </p>
   * @public
   */
  association?: FeedAssociation | undefined;

  /**
   * <p>A list of the tags, if any, for the feed.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetFeedPolicyRequest {
  /**
   * <p>The ID of the feed whose policy you want to retrieve.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetFeedPolicyResponse {
  /**
   * <p>The resource-based policy document attached to the feed.</p>
   * @public
   */
  policy: string | undefined;
}

/**
 * @public
 */
export interface ListFeedsRequest {
  /**
   * <p>The maximum number of results to return per API request.</p> <p>For example, you submit a list request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) </p> <p>The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page. </p> <p>Valid Range: Minimum value of 1. Maximum value of 1000.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token that identifies the batch of results that you want to see.</p> <p>For example, you submit a ListFeeds request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListFeeds request a second time and specify the NextToken value. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains configuration information about a feed. It is used in the ListFeeds response. </p>
 * @public
 */
export interface FeedSummary {
  /**
   * <p>The ARN of the feed.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the feed.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the feed</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The resource, if any, associated with the feed.</p>
   * @public
   */
  association?: FeedAssociation | undefined;

  /**
   * <p>The status of the feed.</p>
   * @public
   */
  status: FeedStatus | undefined;
}

/**
 * @public
 */
export interface ListFeedsResponse {
  /**
   * <p>A list of FeedSummary objects.</p>
   * @public
   */
  feeds: FeedSummary[] | undefined;

  /**
   * <p>The token that identifies the batch of results that you want to see. For example, you submit a list request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the list request a second time and specify the NextToken value. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListScheduleActionsRequest {
  /**
   * <p>The ID of the feed that you want to query.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The maximum number of results to return for each API request. If you don't specify MaxResults, Elemental Inference returns a maximum of 10 results for each page. </p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token that identifies the batch of results that you want to see. To see the next batch, submit the request a second time and specify the NextToken value that Elemental Inference returned. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Describes one schedule action on a feed, including the changes it makes and whether it has run yet. Elemental Inference returns this structure in the ListScheduleActions operation. </p>
 * @public
 */
export interface ScheduleAction {
  /**
   * <p>The name of the schedule action. The name is unique within the feed.</p>
   * @public
   */
  actionName: string | undefined;

  /**
   * <p>Specifies when the action runs.</p>
   * @public
   */
  startConfiguration: ScheduleActionStartConfiguration | undefined;

  /**
   * <p>The configuration changes that the action makes to the feed.</p>
   * @public
   */
  operations: ScheduleActionOperation[] | undefined;

  /**
   * <p>The status of the action. Valid values are the following:</p> <dl> <dt>PENDING</dt> <dd> <p>The action is waiting for its scheduled time.</p> </dd> <dt>COMPLETED</dt> <dd> <p>Elemental Inference applied all the action's operations to the feed.</p> </dd> <dt>FAILED</dt> <dd> <p>Elemental Inference couldn't apply the action.</p> </dd> </dl>
   * @public
   */
  status: ScheduleActionStatus | undefined;

  /**
   * <p>A description of why the action failed. Elemental Inference returns this property only when the status is FAILED. </p>
   * @public
   */
  error?: ScheduleActionError | undefined;
}

/**
 * @public
 */
export interface ListScheduleActionsResponse {
  /**
   * <p>A list of the schedule actions on the feed.</p>
   * @public
   */
  scheduleActions: ScheduleAction[] | undefined;

  /**
   * <p>The token that identifies the next batch of results. Elemental Inference returns it only when more results are available. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface PutFeedPolicyRequest {
  /**
   * <p>The ID of the feed to attach the policy to.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The resource-based policy document to attach to the feed.</p>
   * @public
   */
  policy: string | undefined;
}

/**
 * @public
 */
export interface PutFeedPolicyResponse {}

/**
 * <p>Contains configuration information about one output in a feed. It is used in the UpdateFeed action. </p>
 * @public
 */
export interface UpdateOutput {
  /**
   * <p>The name of the output.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A typed property for an output in a feed. It identifies the action for Elemental Inference to perform. It also provides a repository for the results of that action. For example, CroppingConfig output will contain the metadata for the crop feature. </p>
   * @public
   */
  outputConfig: OutputConfig | undefined;

  /**
   * <p>The status of the output.</p>
   * @public
   */
  status: OutputStatus | undefined;

  /**
   * <p>A description of the output.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Elemental Inference originally sets this parameter to True if this output was created by AssociateFeed or to False if this output was created by CreateFeed or UpdateFeed. </p> <p>You must not change this value. Therefore, use GetFeed to determine the current value. Then in the UpdateFeed request, if the current value is True, include this parameter with a value of True. If it's False, omit the parameter. </p>
   * @public
   */
  fromAssociation?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateFeedRequest {
  /**
   * <p>Required. You can specify the existing name (to leave it unchanged) or a new name. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ARN of an IAM role that Elemental Inference assumes to access resources in your account on your behalf. You can specify the existing role (to leave it unchanged) or a new role. You specify one access role for each feed. </p>
   * @public
   */
  accessRoleArn?: string | undefined;

  /**
   * <p>The ID of the feed to update.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Required. You can specify the existing array of outputs (to leave outputs unchanged) or you can specify a new array. </p>
   * @public
   */
  outputs: UpdateOutput[] | undefined;
}

/**
 * @public
 */
export interface UpdateFeedResponse {
  /**
   * <p>The ARN of the feed.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The updated or original name of the feed.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ID of the feed.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The data endpoints of the feed.</p>
   * @public
   */
  dataEndpoints: string[] | undefined;

  /**
   * <p>The array of outputs in the feed. You might have left this array unchanged, or you might have changed it. </p>
   * @public
   */
  outputs: GetOutput[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role for the feed, after the update. This property is absent if the feed doesn't have an IAM role. </p>
   * @public
   */
  accessRoleArn?: string | undefined;

  /**
   * <p>The status of the feed.</p>
   * @public
   */
  status: FeedStatus | undefined;

  /**
   * <p>Information about the resource that is associated with the feed, if any.</p>
   * @public
   */
  association?: FeedAssociation | undefined;

  /**
   * <p>The tags associated with the feed.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetFunctionRequest {
  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface GetFunctionResponse {
  /**
   * <p>The name of the function.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The destination for the request that the function builds.</p>
   * @public
   */
  target: FunctionTarget | undefined;

  /**
   * <p>The JSONata expression that builds the request. Elemental Inference evaluates it against the media object of the feed, which holds the media and metadata that the function asked for. </p>
   * @public
   */
  requestExpression: string | undefined;

  /**
   * <p>The JSONata expression that selects what to store. Elemental Inference evaluates it against the result as its root: the model response for a Bedrock target, or the output of the request expression for a passthrough target. If a function has no response expression, Elemental Inference stores the entire result. </p>
   * @public
   */
  responseExpression?: string | undefined;

  /**
   * <p>The description of the function.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Indicates whether Elemental Inference also sends this function's results to Amazon EventBridge. With ENABLED, each result that is a JSON object with a top-level <code>eventBridge</code> field set to <code>true</code> is also sent as a Function Metadata Generated event to the default event bus in your account. </p>
   * @public
   */
  eventBridgeDelivery?: EventBridgeDeliveryMode | undefined;

  /**
   * <p>The ARN of the function.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The status of the function.</p>
   * @public
   */
  status: FunctionStatus | undefined;

  /**
   * <p>The IDs of the feeds that have a function output, enabled or disabled, that references this function. While this list isn't empty, the function can't be deleted, and its name and target can't be changed. </p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>The kinds of media context that this function uses. Elemental Inference derives this field from the media paths that the request expression references; you can't set it. An empty list means that the expression references no media, so Elemental Inference supplies none at run time. </p>
   * @public
   */
  contextTypes?: ContextType[] | undefined;

  /**
   * <p>The tags associated with the function.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListFunctionsRequest {
  /**
   * <p>The maximum number of functions to return in one response. Valid range: 1 to 100. The default is 100. </p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token that identifies the page of results to return. Use the nextToken value from a previous response. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains identifying and configuration details for a function, including its name, target, status, and derived media context.</p>
 * @public
 */
export interface FunctionSummary {
  /**
   * <p>The ARN of the function.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the function.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the function.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The status of the function.</p>
   * @public
   */
  status: FunctionStatus | undefined;

  /**
   * <p>The destination for the request that the function builds.</p>
   * @public
   */
  target?: FunctionTarget | undefined;

  /**
   * <p>The kinds of media context that this function uses. Elemental Inference derives this field from the media paths that the request expression references; you can't set it. An empty list means that the expression references no media, so Elemental Inference supplies none at run time. </p>
   * @public
   */
  contextTypes?: ContextType[] | undefined;
}

/**
 * @public
 */
export interface ListFunctionsResponse {
  /**
   * <p>An array of function summaries.</p>
   * @public
   */
  functions: FunctionSummary[] | undefined;

  /**
   * <p>The token to use in a subsequent request to get the next page of results. This field is absent when there are no more results. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionRequest {
  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A new name for the function. You can't change the name while the function is referenced by a feed. </p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A new target for the function. You can't change the target while the function is referenced by a feed. </p>
   * @public
   */
  target?: FunctionTarget | undefined;

  /**
   * <p>A new request expression for the function. Elemental Inference derives contextTypes again from the new expression. While a feed references the function, the new expression must reference the same media context as the current one. </p>
   * @public
   */
  requestExpression?: string | undefined;

  /**
   * <p>A new response expression for the function. To remove the response expression, specify an empty string. A function with a Bedrock target and eventBridgeDelivery set to ENABLED must keep a response expression. </p>
   * @public
   */
  responseExpression?: string | undefined;

  /**
   * <p>A new description for the function.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Specifies whether Elemental Inference also sends this function's marked results to Amazon EventBridge, as described for CreateFunction. If you omit this parameter, the current value is kept. While a feed references the function, you can change this value to DISABLED, but not to ENABLED. </p>
   * @public
   */
  eventBridgeDelivery?: EventBridgeDeliveryMode | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionResponse {
  /**
   * <p>The name of the function.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The destination for the request that the function builds.</p>
   * @public
   */
  target: FunctionTarget | undefined;

  /**
   * <p>The JSONata expression that builds the request. Elemental Inference evaluates it against the media object of the feed, which holds the media and metadata that the function asked for. </p>
   * @public
   */
  requestExpression: string | undefined;

  /**
   * <p>The JSONata expression that selects what to store. Elemental Inference evaluates it against the result as its root: the model response for a Bedrock target, or the output of the request expression for a passthrough target. If a function has no response expression, Elemental Inference stores the entire result. </p>
   * @public
   */
  responseExpression?: string | undefined;

  /**
   * <p>The description of the function.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Indicates whether Elemental Inference also sends this function's results to Amazon EventBridge. With ENABLED, each result that is a JSON object with a top-level <code>eventBridge</code> field set to <code>true</code> is also sent as a Function Metadata Generated event to the default event bus in your account. </p>
   * @public
   */
  eventBridgeDelivery?: EventBridgeDeliveryMode | undefined;

  /**
   * <p>The ARN of the function.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the function.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The status of the function.</p>
   * @public
   */
  status: FunctionStatus | undefined;

  /**
   * <p>The IDs of the feeds that have a function output, enabled or disabled, that references this function. While this list isn't empty, the function can't be deleted, and its name and target can't be changed. </p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>The kinds of media context that this function uses. Elemental Inference derives this field from the media paths that the request expression references; you can't set it. An empty list means that the expression references no media, so Elemental Inference supplies none at run time. </p>
   * @public
   */
  contextTypes?: ContextType[] | undefined;

  /**
   * <p>The tags associated with the function.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetFixtureRequest {
  /**
   * <p>The ID of the fixture to retrieve, as returned by SearchFixtures.</p>
   * @public
   */
  fixtureId: string | undefined;
}

/**
 * @public
 */
export interface GetFixtureResponse {
  /**
   * <p>The ID that you specified in the request.</p>
   * @public
   */
  fixtureId: string | undefined;

  /**
   * <p>The name of the fixture, as provided by the data source. For example, the names of the two competing teams. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The group that the fixture belongs to, such as the competition, league, or tournament. The data source doesn't provide this information for every fixture. </p>
   * @public
   */
  fixtureGroup?: string | undefined;

  /**
   * <p>The scheduled start time of the fixture, as provided by the data source. The actual start time might differ. </p>
   * @public
   */
  scheduledStart?: Date | undefined;

  /**
   * <p>The status of the fixture in its lifecycle, as provided by the data source. For example, Scheduled or Completed. </p>
   * @public
   */
  status: string | undefined;

  /**
   * <p>An array of the competitors (the teams or individuals) in the fixture.</p>
   * @public
   */
  competitors: Competitor[] | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The ARN of the resource whose tags you want to query.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>A list of the tags that belong to this resource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetQuestionSetRequest {
  /**
   * <p>The ID of the question set to retrieve.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The version of the question set to retrieve: DRAFT or the number of a published version. If you don't specify a version, Elemental Inference returns DRAFT. </p>
   * @public
   */
  questionSetVersion?: string | undefined;
}

/**
 * @public
 */
export interface GetQuestionSetResponse {
  /**
   * <p>The yesNo questions in this version. Elemental Inference doesn't return this property if the version has no yesNo questions. </p>
   * @public
   */
  yesNo?: YesNoQuestion[] | undefined;

  /**
   * <p>The yesNoPerOption questions in this version. Elemental Inference doesn't return this property if the version has no yesNoPerOption questions. </p>
   * @public
   */
  yesNoPerOption?: YesNoPerOptionQuestion[] | undefined;

  /**
   * <p>The chooseOne questions in this version. Elemental Inference doesn't return this property if the version has no chooseOne questions. </p>
   * @public
   */
  chooseOne?: ChooseOneQuestion[] | undefined;

  /**
   * <p>The ARN of the question set.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the question set.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the question set at this version. For a published version, this is the name that the question set had when the version was published. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The version that this response describes: DRAFT or the number of a published version. </p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The description that you specified when you published this version. Elemental Inference doesn't return this property for DRAFT, or for a version that you published without a description. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The number of the highest version that you have published for this question set, even if you have since deleted that version. Elemental Inference doesn't return this property if you haven't published a version. </p>
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * <p>The SHA-256 hash of this version, as 64 lowercase hexadecimal characters. The hash covers the name of the question set and its questions at this version. For DRAFT, you can specify this value in a CreateQuestionSetVersion request, so that Elemental Inference publishes DRAFT only if it hasn't changed. </p>
   * @public
   */
  sha256: string | undefined;

  /**
   * <p>A list of feed IDs that reference this version of the question set. The list doesn't include feeds that reference other versions. </p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>The tags associated with the question set.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListQuestionSetsRequest {
  /**
   * <p>The maximum number of results to return per API request. Valid range: 1 to 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token that identifies the next batch of results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains summary information about a question set. Used in the ListQuestionSets response. </p>
 * @public
 */
export interface QuestionSetSummary {
  /**
   * <p>The ARN of the question set.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the question set.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the question set.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The number of the highest version that you have published for this question set, even if you have since deleted that version. Elemental Inference doesn't return this property if you haven't published a version. </p>
   * @public
   */
  latestVersion?: string | undefined;
}

/**
 * @public
 */
export interface ListQuestionSetsResponse {
  /**
   * <p>A list of QuestionSetSummary objects.</p>
   * @public
   */
  questionSets: QuestionSetSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListQuestionSetVersionsRequest {
  /**
   * <p>The ID of the question set whose versions you want to list.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The maximum number of results to return per API request. Valid range: 1 to 100.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token that identifies the next batch of results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains summary information about one version of a question set. Used in the ListQuestionSetVersions response. </p>
 * @public
 */
export interface QuestionSetVersionSummary {
  /**
   * <p>The version: DRAFT or the number of a published version.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The description that you specified when you published this version. Elemental Inference doesn't return this property for DRAFT, or for a version that you published without a description. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The SHA-256 hash of this version, as 64 lowercase hexadecimal characters. The hash covers the name of the question set and its questions at this version. </p>
   * @public
   */
  sha256: string | undefined;

  /**
   * <p>For DRAFT, the time when you created the question set or last updated DRAFT. For a published version, the time when you published it. </p>
   * @public
   */
  lastModifiedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListQuestionSetVersionsResponse {
  /**
   * <p>A list of QuestionSetVersionSummary objects.</p>
   * @public
   */
  versions: QuestionSetVersionSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next batch of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateQuestionSetRequest {
  /**
   * <p>The ID of the question set to update.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>An array of questions that Elemental Inference answers with yes or no, to replace all the yesNo questions in DRAFT. You can specify up to 50 yesNo questions. If not specified, the yesNo questions are not changed. To remove all the yesNo questions, specify an empty array. </p>
   * @public
   */
  yesNo?: YesNoQuestion[] | undefined;

  /**
   * <p>An array of questions that you ask about each of their options, to replace all the yesNoPerOption questions in DRAFT. You can specify up to 10 yesNoPerOption questions. If not specified, the yesNoPerOption questions are not changed. To remove all the yesNoPerOption questions, specify an empty array. </p>
   * @public
   */
  yesNoPerOption?: YesNoPerOptionQuestion[] | undefined;

  /**
   * <p>An array of questions that Elemental Inference answers by choosing one of their options, to replace all the chooseOne questions in DRAFT. You can specify up to 10 chooseOne questions. If not specified, the chooseOne questions are not changed. To remove all the chooseOne questions, specify an empty array. </p>
   * @public
   */
  chooseOne?: ChooseOneQuestion[] | undefined;

  /**
   * <p>A new name for the question set. If not specified, the name is not changed.</p>
   * @public
   */
  name?: string | undefined;
}

/**
 * @public
 */
export interface UpdateQuestionSetResponse {
  /**
   * <p>The yesNo questions in this version. Elemental Inference doesn't return this property if the version has no yesNo questions. </p>
   * @public
   */
  yesNo?: YesNoQuestion[] | undefined;

  /**
   * <p>The yesNoPerOption questions in this version. Elemental Inference doesn't return this property if the version has no yesNoPerOption questions. </p>
   * @public
   */
  yesNoPerOption?: YesNoPerOptionQuestion[] | undefined;

  /**
   * <p>The chooseOne questions in this version. Elemental Inference doesn't return this property if the version has no chooseOne questions. </p>
   * @public
   */
  chooseOne?: ChooseOneQuestion[] | undefined;

  /**
   * <p>The ARN of the question set.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the question set.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The updated or original name of the question set.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The version that this response describes. For UpdateQuestionSet, the version is always DRAFT. </p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The description of the version. Elemental Inference doesn't return this property for UpdateQuestionSet, because the DRAFT version has no description. </p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The number of the highest version that you have published for this question set, even if you have since deleted that version. Elemental Inference doesn't return this property if you haven't published a version. </p>
   * @public
   */
  latestVersion?: string | undefined;

  /**
   * <p>The SHA-256 hash of the DRAFT version after the update, as 64 lowercase hexadecimal characters. The hash covers the name of the question set and its questions, so it changes when you rename the question set. You can specify this value in a CreateQuestionSetVersion request, so that Elemental Inference publishes DRAFT only if it hasn't changed since this update. </p>
   * @public
   */
  sha256: string | undefined;

  /**
   * <p>A list of feed IDs that reference the DRAFT version of the question set.</p>
   * @public
   */
  references?: string[] | undefined;

  /**
   * <p>Any tags associated with the question set.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>A filter for a fixture search. It is used in the filters array of a SearchFixtures request. </p>
 * @public
 */
export interface SearchFilter {
  /**
   * <p>The dimension of the fixture to filter on. Valid values: COMPETITOR.</p>
   * @public
   */
  name: FilterName | undefined;

  /**
   * <p>An array of values to match in the dimension that you specified in name. You can specify up to 10 values. A fixture appears in the results if it matches at least one of these values. </p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface SearchFixturesRequest {
  /**
   * <p>The sport to search for fixtures. Valid values: </p> <ul> <li> <p>basketball</p> </li> <li> <p>american-football</p> </li> <li> <p>ice-hockey</p> </li> <li> <p>soccer</p> </li> </ul>
   * @public
   */
  sport: DataSourceSport | undefined;

  /**
   * <p>The first day of the search window, in UTC. The search includes fixtures that are scheduled on this day. </p> <p>Specify the date in ISO 8601 format, as <code>YYYY-MM-DD</code>. For example, 2026-03-14. </p>
   * @public
   */
  startDate: string | undefined;

  /**
   * <p>The last day of the search window, in UTC. The search includes fixtures that are scheduled on this day. Specify the date in ISO 8601 format, as <code>YYYY-MM-DD</code>. </p> <p>If you omit this parameter, Elemental Inference searches only the day that you specified in startDate. The window from startDate through endDate must not exceed seven days. </p>
   * @public
   */
  endDate?: string | undefined;

  /**
   * <p>An array of filters that narrow the results. Each filter applies to one dimension of a fixture, such as the competitor. You can specify up to 10 filters. </p> <p>A fixture must satisfy every filter in the array in order to appear in the results. Within one filter, a fixture must match at least one of the values. </p>
   * @public
   */
  filters?: SearchFilter[] | undefined;

  /**
   * <p>The maximum number of fixtures to return for each API request.</p> <p>The service might return fewer fixtures than the maxResults value. When more fixtures match the search, the response also includes a nextToken value that you can use to fetch the next batch of results. </p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token that identifies the batch of results that you want to see.</p> <p>For example, you submit a SearchFixtures request with maxResults set at 5. The service returns the first batch of results (up to 5) and a nextToken value. To see the next batch of results, you submit the SearchFixtures request a second time, with the same search criteria, and specify the nextToken value. </p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains information about one fixture. It is used in the SearchFixtures response.</p> <p>Elemental Inference relays the information in this structure from the data source, so that you can identify the fixture that matches your source media. </p>
 * @public
 */
export interface FixtureSummary {
  /**
   * <p>The ID of the fixture. Specify this ID in the clipping output of a feed, to identify the fixture whose event data you want Elemental Inference to map onto the clipping metadata. </p>
   * @public
   */
  fixtureId: string | undefined;

  /**
   * <p>The name of the fixture, as provided by the data source. For example, the names of the two competing teams. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The group that the fixture belongs to, such as the competition, league, or tournament. The data source doesn't provide this information for every fixture. </p>
   * @public
   */
  fixtureGroup?: string | undefined;

  /**
   * <p>The scheduled start time of the fixture, as provided by the data source. The actual start time might differ. </p>
   * @public
   */
  scheduledStart?: Date | undefined;

  /**
   * <p>The status of the fixture in its lifecycle, as provided by the data source. For example, Scheduled or Completed. </p>
   * @public
   */
  status: string | undefined;

  /**
   * <p>An array of the competitors (the teams or individuals) in the fixture.</p>
   * @public
   */
  competitors: Competitor[] | undefined;
}

/**
 * @public
 */
export interface SearchFixturesResponse {
  /**
   * <p>An array of FixtureSummary objects, one for each fixture that matches the search. The array is empty if no fixtures match. </p>
   * @public
   */
  fixtures: FixtureSummary[] | undefined;

  /**
   * <p>The token that identifies the next batch of results. To see the next batch, submit the SearchFixtures request again, with the same search criteria, and specify this value in nextToken. </p> <p>This parameter is absent when there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The ARN of the resource where you want to add tags.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>A list of tags to add to the resource.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The ARN of the resource where you want to delete one or more tags.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to delete.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}
