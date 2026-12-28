// smithy-typescript generated code
import type { StreamingBlobTypes } from "@smithy/types";

import type {
  AcceptHeader,
  AfdSignaling,
  Algorithm,
  AvailBlankingState,
  BandwidthReductionFilterStrength,
  BandwidthReductionPostFilterSharpening,
  BlackoutSlateNetworkEndBlackout,
  BlackoutSlateState,
  ChannelClass,
  ChannelPipelineIdToRestart,
  ChannelPlacementGroupState,
  ChannelState,
  CloudWatchAlarmTemplateComparisonOperator,
  CloudWatchAlarmTemplateStatistic,
  CloudWatchAlarmTemplateTargetResourceType,
  CloudWatchAlarmTemplateTreatMissingData,
  ClusterState,
  ClusterType,
  ContentType,
  DeviceSettingsSyncState,
  DeviceUpdateStatus,
  EnrichmentMethod,
  EventBridgeRuleTemplateEventType,
  FeatureActivationsInputPrepareScheduleActions,
  FeatureActivationsOutputStaticImageOverlayScheduleActions,
  FixedAfd,
  GlobalConfigurationInputEndAction,
  GlobalConfigurationLowFramerateInputs,
  GlobalConfigurationOutputLockingMode,
  GlobalConfigurationOutputTimingSource,
  H264AdaptiveQuantization,
  H264AllowExplicitWeightedPrediction,
  H264ColorMetadata,
  H264EntropyEncoding,
  H264FlickerAq,
  H264ForceFieldPictures,
  H264FramerateControl,
  H264GopBReference,
  H264GopSizeUnits,
  H264Level,
  H264LookAheadRateControl,
  H264ParControl,
  H264Profile,
  H264QualityLevel,
  H264RateControlMode,
  H264ScanType,
  H264SceneChangeDetect,
  H264SpatialAq,
  H264SubGopLength,
  H264Syntax,
  H264TemporalAq,
  H264TimecodeInsertionBehavior,
  H265AdaptiveQuantization,
  H265AlternativeTransferFunction,
  H265ColorMetadata,
  H265Deblocking,
  H265FlickerAq,
  H265GopBReference,
  H265GopSizeUnits,
  H265Level,
  H265LookAheadRateControl,
  H265MvOverPictureBoundaries,
  H265MvTemporalPredictor,
  H265Profile,
  H265RateControlMode,
  H265ScanType,
  H265SceneChangeDetect,
  H265SubGopLength,
  H265Tier,
  H265TilePadding,
  H265TimecodeInsertionBehavior,
  H265TreeblockSize,
  InputClass,
  InputDeviceCodec,
  InputDeviceConfiguredInput,
  InputDeviceConnectionState,
  InputDeviceOutputType,
  InputDeviceType,
  InputLossImageType,
  InputNetworkLocation,
  InputSecurityGroupState,
  InputSourceType,
  InputState,
  InputType,
  LinkedChannelType,
  LogLevel,
  MaintenanceDay,
  MotionGraphicsInsertion,
  Mpeg2AdaptiveQuantization,
  Mpeg2ColorMetadata,
  Mpeg2ColorSpace,
  Mpeg2DisplayRatio,
  Mpeg2GopSizeUnits,
  Mpeg2ScanType,
  Mpeg2SubGopLength,
  Mpeg2TimecodeInsertionBehavior,
  MultiplexState,
  NetworkState,
  NielsenPcmToId3TaggingState,
  NodeConnectionState,
  NodeRole,
  NodeState,
  OfferingDurationUnits,
  OfferingType,
  PipelineLockingMethod,
  PreferredChannelPipeline,
  RebootInputDeviceForce,
  ReservationState,
  RouterEncryptionType,
  Scte35AposNoRegionalBlackoutBehavior,
  Scte35AposWebDeliveryAllowedBehavior,
  Scte35SegmentationScope,
  Scte35SpliceInsertNoRegionalBlackoutBehavior,
  Scte35SpliceInsertWebDeliveryAllowedBehavior,
  SdiSourceMode,
  SdiSourceState,
  SdiSourceType,
  SignalMapMonitorDeploymentStatus,
  SignalMapStatus,
  TemporalFilterPostFilterSharpening,
  TemporalFilterStrength,
  ThumbnailState,
  TimecodeConfigSource,
  VideoDescriptionRespondToAfd,
  VideoDescriptionScalingBehavior,
} from "./enums";
import type {
  AudioDescription,
  AudioFeedInput,
  AutoFilterSettings,
  Av1Settings,
  BatchFailedResultModel,
  BatchSuccessfulResultModel,
  CaptionDescription,
  CdiInputSpecification,
  ChannelAlert,
  ChannelEgressEndpoint,
  ChannelEngineVersionResponse,
  ChannelSummary,
  CloudWatchAlarmTemplateGroupSummary,
  CloudWatchAlarmTemplateSummary,
  ClusterAlert,
  ClusterNetworkSettings,
  ColorCorrection,
  ColorSpacePassthroughSettings,
  DescribeAnywhereSettings,
  DescribeChannelPlacementGroupSummary,
  DescribeClusterSummary,
  DescribeInferenceSettings,
  DescribeLinkedChannelSettings,
  DescribeNetworkSummary,
  DescribeNodeSummary,
  EventBridgeRuleTemplateGroupSummary,
  EventBridgeRuleTemplateSummary,
  EventBridgeRuleTemplateTarget,
  FrameCaptureSettings,
  H264ColorSpaceSettings,
  Hdr10Settings,
  Hlg2020Settings,
  Input,
  InputAttachment,
  InputDestination,
  InputDestinationRequest,
  InputDeviceConfigurableAudioChannelPairConfig,
  InputDeviceHdSettings,
  InputDeviceNetworkSettings,
  InputDeviceRequest,
  InputDeviceSettings,
  InputDeviceSummary,
  InputDeviceUhdSettings,
  InputLocation,
  InputSecurityGroup,
  InputSource,
  InputSourceRequest,
  InputSpecification,
  InputWhitelistRule,
  InputWhitelistRuleCidr,
  InterfaceMappingCreateRequest,
  InterfaceMappingUpdateRequest,
  IpPool,
  IpPoolCreateRequest,
  JpegXsInputSpecification,
  MaintenanceStatus,
  MediaConnectFlow,
  MediaConnectFlowRequest,
  MediaResourceNeighbor,
  MotionGraphicsOverlay,
  MulticastSettings,
  MulticastSourceCreateRequest,
  MulticastSourceUpdateRequest,
  MultiplexAlert,
  MultiplexOutputDestination,
  MultiplexProgramPipelineDetail,
  MultiplexProgramSummary,
  MultiplexSummary,
  NodeInterfaceMapping,
  NodeInterfaceMappingCreateRequest,
  NoneFilterSettings,
  Offering,
  OutputDestination,
  OutputGroup,
  PerceptualFilterSettings,
  PipelineDetail,
  Rec601Settings,
  Rec709Settings,
  RenewalSettings,
  Reservation,
  ReservationResourceSpecification,
  Route,
  RouteCreateRequest,
  RouterDestinationSettings,
  RouterInputSettings,
  ScheduleAction,
  SdiSourceMapping,
  SdiSourceSummary,
  SignalMapSummary,
  Smpte2110ReceiverGroupSettings,
  SrtCallerSourceRequest,
  SrtSettings,
  ThumbnailDetail,
  TimecodeBurninSettings,
  TransferringInputDeviceSummary,
  VpcOutputSettingsDescription,
} from "./models_0";

/**
 * Bandwidth Reduction Filter Settings
 * @public
 */
export interface BandwidthReductionFilterSettings {
  /**
   * Configures the sharpening control, which is available when the bandwidth reduction filter is enabled. This
   * control sharpens edges and contours, which produces a specific artistic effect that you might want.
   *
   * We recommend that you test each of the values (including DISABLED) to observe the sharpening effect on the
   * content.
   * @public
   */
  PostFilterSharpening?: BandwidthReductionPostFilterSharpening | undefined;

  /**
   * Enables the bandwidth reduction filter. The filter strengths range from 1 to 4. We recommend that you always
   * enable this filter and use AUTO, to let MediaLive apply the optimum filtering for the context.
   * @public
   */
  Strength?: BandwidthReductionFilterStrength | undefined;
}

/**
 * Temporal Filter Settings
 * @public
 */
export interface TemporalFilterSettings {
  /**
   * If you enable this filter, the results are the following:
   * - If the source content is noisy (it contains excessive digital artifacts), the filter cleans up the source.
   * - If the source content is already clean, the filter tends to decrease the bitrate, especially when the rate control mode is QVBR.
   * @public
   */
  PostFilterSharpening?: TemporalFilterPostFilterSharpening | undefined;

  /**
   * Choose a filter strength. We recommend a strength of 1 or 2. A higher strength might take out good information, resulting in an image
   * that is overly soft.
   * @public
   */
  Strength?: TemporalFilterStrength | undefined;
}

/**
 * H264 Filter Settings
 * @public
 */
export interface H264FilterSettings {
  /**
   * Temporal Filter Settings
   * @public
   */
  TemporalFilterSettings?: TemporalFilterSettings | undefined;

  /**
   * Bandwidth Reduction Filter Settings
   * @public
   */
  BandwidthReductionFilterSettings?: BandwidthReductionFilterSettings | undefined;

  /**
   * System-managed filter selection. Resolves to the perceptual filter at strength 1 where the codec
   * is eligible (AV1 and H.265 unconditionally; H.264 only at enhanced_quality), and to no filter
   * otherwise. An empty / undefined filter_settings_choice is treated as "auto".
   *
   * Carries no body (extends EmptySettings, which sets additionalProperties: false), mirroring the
   * ColorSpacePassthroughSettings empty-settings pattern.
   * @public
   */
  AutoFilterSettings?: AutoFilterSettings | undefined;

  /**
   * Explicitly disables the video filter. This is the customer opt-out: a video description set to
   * "none" never has a filter applied and is never overridden by the system-managed "auto" default.
   *
   * Carries no body (extends EmptySettings, which sets additionalProperties: false), mirroring the
   * ColorSpacePassthroughSettings empty-settings pattern.
   * @public
   */
  NoneFilterSettings?: NoneFilterSettings | undefined;

  /**
   * Perceptual Filter Settings
   * @public
   */
  PerceptualFilterSettings?: PerceptualFilterSettings | undefined;
}

/**
 * H264 Settings
 * @public
 */
export interface H264Settings {
  /**
   * Enables or disables adaptive quantization (AQ), which is a technique MediaLive can apply to video on a frame-by-frame basis to produce
   * more compression without losing quality. There are three types of adaptive quantization: spatial, temporal, and flicker. We recommend
   * that you set the field to Auto. For more information about all the options, see the topic about video adaptive quantization in the
   * MediaLive user guide.
   * @public
   */
  AdaptiveQuantization?: H264AdaptiveQuantization | undefined;

  /**
   * Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input
   * AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd
   * parameter.
   * @public
   */
  AfdSignaling?: AfdSignaling | undefined;

  /**
   * Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group,
   * each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.
   * @public
   */
  Bitrate?: number | undefined;

  /**
   * Percentage of the buffer that should initially be filled (HRD buffer model).
   * @public
   */
  BufFillPct?: number | undefined;

  /**
   * Size of buffer (HRD buffer model) in bits.
   * @public
   */
  BufSize?: number | undefined;

  /**
   * Includes colorspace metadata in the output.
   * @public
   */
  ColorMetadata?: H264ColorMetadata | undefined;

  /**
   * Specify the type of color space to apply or choose to pass through. The default is to pass through the color space that is in the
   * source.
   * @public
   */
  ColorSpaceSettings?: H264ColorSpaceSettings | undefined;

  /**
   * Entropy encoding mode.  Use cabac (must be in Main or High profile) or cavlc.
   * @public
   */
  EntropyEncoding?: H264EntropyEncoding | undefined;

  /**
   * Optional. Both filters reduce bandwidth by removing imperceptible details. You can enable one of the filters. We
   * recommend that you try both filters and observe the results to decide which one to use.
   *
   * The Temporal Filter reduces bandwidth by removing imperceptible details in the content. It combines perceptual
   * filtering and motion compensated temporal filtering (MCTF). It operates independently of the compression level.
   *
   * The Bandwidth Reduction filter is a perceptual filter located within the encoding loop. It adapts to the current
   * compression level to filter imperceptible signals. This filter works only when the resolution is 1080p or lower.
   * @public
   */
  FilterSettings?: H264FilterSettings | undefined;

  /**
   * Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.
   * @public
   */
  FixedAfd?: FixedAfd | undefined;

  /**
   * Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The value to enter in this field depends on the
   * value in the Adaptive quantization field. For more information, see the topic about video adaptive quantization in the MediaLive user
   * guide.
   * @public
   */
  FlickerAq?: H264FlickerAq | undefined;

  /**
   * This setting applies only when scan type is "interlaced." It controls whether coding is performed on a field basis or on a frame basis.
   * (When the video is progressive, the coding is always performed on a frame basis.)
   * enabled: Force MediaLive to code on a field basis, so that odd and even sets of fields are coded separately.
   * disabled: Code the two sets of fields separately (on a field basis) or together (on a frame basis using PAFF), depending on what is
   * most appropriate for the content.
   * @public
   */
  ForceFieldPictures?: H264ForceFieldPictures | undefined;

  /**
   * This field indicates how the output video frame rate is specified.  If "specified" is selected then the output video frame rate is
   * determined by framerateNumerator and framerateDenominator, else if "initializeFromSource" is selected then the output video frame rate
   * will be set equal to the input video frame rate of the first input.
   * @public
   */
  FramerateControl?: H264FramerateControl | undefined;

  /**
   * Framerate denominator.
   * @public
   */
  FramerateDenominator?: number | undefined;

  /**
   * Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.
   * @public
   */
  FramerateNumerator?: number | undefined;

  /**
   * Documentation update needed
   * @public
   */
  GopBReference?: H264GopBReference | undefined;

  /**
   * Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will
   * receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.
   * @public
   */
  GopClosedCadence?: number | undefined;

  /**
   * Number of B-frames between reference frames.
   * @public
   */
  GopNumBFrames?: number | undefined;

  /**
   * GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.
   * If gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.
   * If gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.
   * @public
   */
  GopSize?: number | undefined;

  /**
   * Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run
   * time.
   * @public
   */
  GopSizeUnits?: H264GopSizeUnits | undefined;

  /**
   * H.264 Level.
   * @public
   */
  Level?: H264Level | undefined;

  /**
   * Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.
   * @public
   */
  LookAheadRateControl?: H264LookAheadRateControl | undefined;

  /**
   * For QVBR: See the tooltip for Quality level
   *
   * For VBR: Set the maximum bitrate in order to accommodate expected spikes in the complexity of the video.
   * @public
   */
  MaxBitrate?: number | undefined;

  /**
   * Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between
   * repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a
   * cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as
   * setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1
   * @public
   */
  MinIInterval?: number | undefined;

  /**
   * Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.
   * @public
   */
  NumRefFrames?: number | undefined;

  /**
   * This field indicates how the output pixel aspect ratio is specified.  If "specified" is selected then the output video pixel aspect
   * ratio is determined by parNumerator and parDenominator, else if "initializeFromSource" is selected then the output pixsel aspect ratio
   * will be set equal to the input video pixel aspect ratio of the first input.
   * @public
   */
  ParControl?: H264ParControl | undefined;

  /**
   * Pixel Aspect Ratio denominator.
   * @public
   */
  ParDenominator?: number | undefined;

  /**
   * Pixel Aspect Ratio numerator.
   * @public
   */
  ParNumerator?: number | undefined;

  /**
   * H.264 Profile.
   * @public
   */
  Profile?: H264Profile | undefined;

  /**
   * Leave as STANDARD_QUALITY or choose a different value (which might result in additional costs to run the channel).
   * - ENHANCED_QUALITY: Produces a slightly better video quality without an increase in the bitrate. Has an effect only when the Rate
   *   control mode is QVBR or CBR. If this channel is in a MediaLive multiplex, the value must be ENHANCED_QUALITY.
   * - STANDARD_QUALITY: Valid for any Rate control mode.
   * @public
   */
  QualityLevel?: H264QualityLevel | undefined;

  /**
   * Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. You can set a target quality or you
   * can let MediaLive determine the best quality. To set a target quality, enter values in the QVBR quality level field and the Max bitrate
   * field. Enter values that suit your most important viewing devices. Recommended values are:
   * - Primary screen: Quality level: 8 to 10. Max bitrate: 4M
   * - PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M
   * - Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M
   * To let MediaLive decide, leave the QVBR quality level field empty, and in Max bitrate enter the maximum rate you want in the video. For
   * more information, see the section called "Video - rate control mode" in the MediaLive user guide
   * @public
   */
  QvbrQualityLevel?: number | undefined;

  /**
   * Rate control mode.
   *
   * QVBR: Quality will match the specified quality level except when it is constrained by the
   * maximum bitrate.  Recommended if you or your viewers pay for bandwidth.
   *
   * VBR: Quality and bitrate vary, depending on the video complexity. Recommended instead of QVBR
   * if you want to maintain a specific average bitrate over the duration of the channel.
   *
   * CBR: Quality varies, depending on the video complexity. Recommended only if you distribute
   * your assets to devices that cannot handle variable bitrates.
   *
   * Multiplex: This rate control mode is only supported (and is required) when the video is being
   * delivered to a MediaLive Multiplex in which case the rate control configuration is controlled
   * by the properties within the Multiplex Program.
   * @public
   */
  RateControlMode?: H264RateControlMode | undefined;

  /**
   * Sets the scan type of the output to progressive or top-field-first interlaced.
   * @public
   */
  ScanType?: H264ScanType | undefined;

  /**
   * Scene change detection.
   *
   * - On: inserts I-frames when scene change is detected.
   * - Off: does not force an I-frame when scene change is detected.
   * @public
   */
  SceneChangeDetect?: H264SceneChangeDetect | undefined;

  /**
   * Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or
   * equal to half the number of macroblock rows for interlaced pictures.
   * This field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.
   * @public
   */
  Slices?: number | undefined;

  /**
   * Softness. Selects quantizer matrix, larger values reduce high-frequency content in the encoded image.  If not set to zero, must be
   * greater than 15.
   * @public
   */
  Softness?: number | undefined;

  /**
   * Spatial AQ makes adjustments within each frame based on spatial variation of content complexity. The value to enter in this field
   * depends on the value in the Adaptive quantization field. For more information, see the topic about video adaptive quantization in the
   * MediaLive user guide.
   * @public
   */
  SpatialAq?: H264SpatialAq | undefined;

  /**
   * If set to fixed, use gopNumBFrames B-frames per sub-GOP. If set to dynamic, optimize the number of B-frames used for each sub-GOP to
   * improve visual quality.
   * @public
   */
  SubgopLength?: H264SubGopLength | undefined;

  /**
   * Produces a bitstream compliant with SMPTE RP-2027.
   * @public
   */
  Syntax?: H264Syntax | undefined;

  /**
   * Temporal makes adjustments within each frame based on variations in content complexity over time. The value to enter in this field
   * depends on the value in the Adaptive quantization field. For more information, see the topic about video adaptive quantization in the
   * MediaLive user guide.
   * @public
   */
  TemporalAq?: H264TemporalAq | undefined;

  /**
   * Determines how timecodes should be inserted into the video elementary stream.
   * - 'disabled': Do not include timecodes
   * - 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config
   * @public
   */
  TimecodeInsertion?: H264TimecodeInsertionBehavior | undefined;

  /**
   * Timecode burn-in settings
   * @public
   */
  TimecodeBurninSettings?: TimecodeBurninSettings | undefined;

  /**
   * Sets the minimum QP. If you aren't familiar with quantization adjustment, leave the field empty. MediaLive will
   * apply an appropriate value.
   * @public
   */
  MinQp?: number | undefined;

  /**
   * Used for QVBR rate control mode only.
   * Optional.
   * Enter a minimum bitrate if you want to keep the output bitrate about a threshold, in order to prevent the downstream system from
   * de-allocating network bandwidth for this output.
   * @public
   */
  MinBitrate?: number | undefined;

  /**
   * Specifies whether the encoder may apply explicit weighted prediction (EWP), an H.264 coding tool that can improve compression. EWP
   * applies a scaling factor and offset to reference frames, which helps when brightness changes between frames, such as during a fade.
   * When this setting is enabled, the encoder decides whether to apply EWP based on the output's other codec settings, such as profile and
   * quality level. We recommend that you keep the default, enabled. When disabled, the encoder never applies EWP.
   * @public
   */
  AllowExplicitWeightedPrediction?: H264AllowExplicitWeightedPrediction | undefined;
}

/**
 * Dolby Vision81 Settings
 * @public
 */
export interface DolbyVision81Settings {}

/**
 * Dolby Vision Profile 8.4 is the HLG-based variant of Dolby Vision Profile 8.
 * Two signaling forms exist, depending on whether or not to support SDR backward compatibility, selected by the
 * `alternative_transfer_function` field in H265Settings.
 * @public
 */
export interface DolbyVision84Settings {}

/**
 * H265 Color Space Settings
 * @public
 */
export interface H265ColorSpaceSettings {
  /**
   * Passthrough applies no color space conversion to the output
   * @public
   */
  ColorSpacePassthroughSettings?: ColorSpacePassthroughSettings | undefined;

  /**
   * Dolby Vision81 Settings
   * @public
   */
  DolbyVision81Settings?: DolbyVision81Settings | undefined;

  /**
   * Hdr10 Settings
   * @public
   */
  Hdr10Settings?: Hdr10Settings | undefined;

  /**
   * Rec601 Settings
   * @public
   */
  Rec601Settings?: Rec601Settings | undefined;

  /**
   * Rec709 Settings
   * @public
   */
  Rec709Settings?: Rec709Settings | undefined;

  /**
   * Hlg2020 Settings
   * @public
   */
  Hlg2020Settings?: Hlg2020Settings | undefined;

  /**
   * Dolby Vision Profile 8.4 is the HLG-based variant of Dolby Vision Profile 8.
   * Two signaling forms exist, depending on whether or not to support SDR backward compatibility, selected by the
   * `alternative_transfer_function` field in H265Settings.
   * @public
   */
  DolbyVision84Settings?: DolbyVision84Settings | undefined;
}

/**
 * H265 Filter Settings
 * @public
 */
export interface H265FilterSettings {
  /**
   * Temporal Filter Settings
   * @public
   */
  TemporalFilterSettings?: TemporalFilterSettings | undefined;

  /**
   * Bandwidth Reduction Filter Settings
   * @public
   */
  BandwidthReductionFilterSettings?: BandwidthReductionFilterSettings | undefined;

  /**
   * System-managed filter selection. Resolves to the perceptual filter at strength 1 where the codec
   * is eligible (AV1 and H.265 unconditionally; H.264 only at enhanced_quality), and to no filter
   * otherwise. An empty / undefined filter_settings_choice is treated as "auto".
   *
   * Carries no body (extends EmptySettings, which sets additionalProperties: false), mirroring the
   * ColorSpacePassthroughSettings empty-settings pattern.
   * @public
   */
  AutoFilterSettings?: AutoFilterSettings | undefined;

  /**
   * Explicitly disables the video filter. This is the customer opt-out: a video description set to
   * "none" never has a filter applied and is never overridden by the system-managed "auto" default.
   *
   * Carries no body (extends EmptySettings, which sets additionalProperties: false), mirroring the
   * ColorSpacePassthroughSettings empty-settings pattern.
   * @public
   */
  NoneFilterSettings?: NoneFilterSettings | undefined;

  /**
   * Perceptual Filter Settings
   * @public
   */
  PerceptualFilterSettings?: PerceptualFilterSettings | undefined;
}

/**
 * H265 Settings
 * @public
 */
export interface H265Settings {
  /**
   * Enables or disables adaptive quantization (AQ), which is a technique MediaLive can apply to video on a frame-by-frame basis to produce
   * more compression without losing quality. There are three types of adaptive quantization: spatial, temporal, and flicker. Flicker is the
   * only type that you can customize. We recommend that you set the field to Auto. For more information about all the options, see the
   * topic about video adaptive quantization in the MediaLive user guide.
   * @public
   */
  AdaptiveQuantization?: H265AdaptiveQuantization | undefined;

  /**
   * Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input
   * AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd
   * parameter.
   * @public
   */
  AfdSignaling?: AfdSignaling | undefined;

  /**
   * When video uses HLG color space, whether to support backward compatibility with SDR decoders and displays.
   * - 'insert': support SDR backward compatibility. Writes the VUI transferCharacteristics to 14 (BT.2020 10-bit) and emits an Alternative
   *   Transfer Characteristics SEI carrying preferredTransferCharacteristics=18.
   * - 'omit' (the default): do not support SDR backward compatibility. Write the VUI transferCharacteristics to 18 (HLG) and do not insert
   *   such SEI.
   * For Dolby Vision 8.4 this field also sets Chroma Location following H.265 (2018-02)
   * @public
   */
  AlternativeTransferFunction?: H265AlternativeTransferFunction | undefined;

  /**
   * Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group,
   * each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.
   * @public
   */
  Bitrate?: number | undefined;

  /**
   * Size of buffer (HRD buffer model) in bits.
   * @public
   */
  BufSize?: number | undefined;

  /**
   * Includes colorspace metadata in the output.
   * @public
   */
  ColorMetadata?: H265ColorMetadata | undefined;

  /**
   * Specify the type of color space to apply or choose to pass through. The default is to pass through the color space that is in the
   * source.
   * @public
   */
  ColorSpaceSettings?: H265ColorSpaceSettings | undefined;

  /**
   * Optional. Both filters reduce bandwidth by removing imperceptible details. You can enable one of the filters. We
   * recommend that you try both filters and observe the results to decide which one to use.
   *
   * The Temporal Filter reduces bandwidth by removing imperceptible details in the content. It combines perceptual
   * filtering and motion compensated temporal filtering (MCTF). It operates independently of the compression level.
   *
   * The Bandwidth Reduction filter is a perceptual filter located within the encoding loop. It adapts to the current
   * compression level to filter imperceptible signals. This filter works only when the resolution is 1080p or lower.
   * @public
   */
  FilterSettings?: H265FilterSettings | undefined;

  /**
   * Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.
   * @public
   */
  FixedAfd?: FixedAfd | undefined;

  /**
   * Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The value to enter in this field depends on the
   * value in the Adaptive quantization field. For more information, see the topic about video adaptive quantization in the MediaLive user
   * guide.
   * @public
   */
  FlickerAq?: H265FlickerAq | undefined;

  /**
   * Framerate denominator.
   * @public
   */
  FramerateDenominator: number | undefined;

  /**
   * Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.
   * @public
   */
  FramerateNumerator: number | undefined;

  /**
   * Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will
   * receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.
   * @public
   */
  GopClosedCadence?: number | undefined;

  /**
   * GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.
   * If gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.
   * If gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.
   * @public
   */
  GopSize?: number | undefined;

  /**
   * Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run
   * time.
   * @public
   */
  GopSizeUnits?: H265GopSizeUnits | undefined;

  /**
   * H.265 Level.
   * @public
   */
  Level?: H265Level | undefined;

  /**
   * Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.
   * @public
   */
  LookAheadRateControl?: H265LookAheadRateControl | undefined;

  /**
   * For QVBR: See the tooltip for Quality level
   * @public
   */
  MaxBitrate?: number | undefined;

  /**
   * Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between
   * repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a
   * cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as
   * setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1
   * @public
   */
  MinIInterval?: number | undefined;

  /**
   * Pixel Aspect Ratio denominator.
   * @public
   */
  ParDenominator?: number | undefined;

  /**
   * Pixel Aspect Ratio numerator.
   * @public
   */
  ParNumerator?: number | undefined;

  /**
   * H.265 Profile.
   * @public
   */
  Profile?: H265Profile | undefined;

  /**
   * Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. Set values for the QVBR quality
   * level field and Max bitrate field that suit your most important viewing devices. Recommended values are:
   * - Primary screen: Quality level: 8 to 10. Max bitrate: 4M
   * - PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M
   * - Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M
   * @public
   */
  QvbrQualityLevel?: number | undefined;

  /**
   * Rate control mode.
   *
   * QVBR: Quality will match the specified quality level except when it is constrained by the
   * maximum bitrate.  Recommended if you or your viewers pay for bandwidth.
   *
   * CBR: Quality varies, depending on the video complexity. Recommended only if you distribute
   * your assets to devices that cannot handle variable bitrates.
   *
   * Multiplex: This rate control mode is only supported (and is required) when the video is being
   * delivered to a MediaLive Multiplex in which case the rate control configuration is controlled
   * by the properties within the Multiplex Program.
   * @public
   */
  RateControlMode?: H265RateControlMode | undefined;

  /**
   * Sets the scan type of the output to progressive or top-field-first interlaced.
   * @public
   */
  ScanType?: H265ScanType | undefined;

  /**
   * Scene change detection.
   * @public
   */
  SceneChangeDetect?: H265SceneChangeDetect | undefined;

  /**
   * Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or
   * equal to half the number of macroblock rows for interlaced pictures.
   * This field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.
   * @public
   */
  Slices?: number | undefined;

  /**
   * H.265 Tier.
   * @public
   */
  Tier?: H265Tier | undefined;

  /**
   * Determines how timecodes should be inserted into the video elementary stream.
   * - 'disabled': Do not include timecodes
   * - 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config
   * @public
   */
  TimecodeInsertion?: H265TimecodeInsertionBehavior | undefined;

  /**
   * Timecode burn-in settings
   * @public
   */
  TimecodeBurninSettings?: TimecodeBurninSettings | undefined;

  /**
   * If you are setting up the picture as a tile, you must set this to "disabled". In all other configurations, you typically enter
   * "enabled".
   * @public
   */
  MvOverPictureBoundaries?: H265MvOverPictureBoundaries | undefined;

  /**
   * If you are setting up the picture as a tile, you must set this to "disabled". In other configurations, you typically enter "enabled".
   * @public
   */
  MvTemporalPredictor?: H265MvTemporalPredictor | undefined;

  /**
   * Set this field to set up the picture as a tile. You must also set tileWidth.
   * The tile height must result in 22 or fewer rows in the frame. The tile width
   * must result in 20 or fewer columns in the frame. And finally, the product of the
   * column count and row count must be 64 of less.
   * If the tile width and height are specified, MediaLive will override the video
   * codec slices field with a value that MediaLive calculates
   * @public
   */
  TileHeight?: number | undefined;

  /**
   * Set to "padded" to force MediaLive to add padding to the frame, to obtain a frame that is a whole multiple of the tile size.
   * If you are setting up the picture as a tile, you must enter "padded".
   * In all other configurations, you typically enter "none".
   * @public
   */
  TilePadding?: H265TilePadding | undefined;

  /**
   * Set this field to set up the picture as a tile. See tileHeight for more information.
   * @public
   */
  TileWidth?: number | undefined;

  /**
   * Select the tree block size used for encoding. If you enter "auto", the encoder will pick the best size. If you are setting up the
   * picture as a tile, you must set this to 32x32. In all other configurations, you typically enter "auto".
   * @public
   */
  TreeblockSize?: H265TreeblockSize | undefined;

  /**
   * Sets the minimum QP. If you aren't familiar with quantization adjustment, leave the field empty. MediaLive will
   * apply an appropriate value.
   * @public
   */
  MinQp?: number | undefined;

  /**
   * Enable or disable the deblocking filter for this codec. The filter reduces blocking artifacts at block boundaries,
   * which improves overall video quality. If the filter is disabled, visible block edges might appear in the output,
   * especially at lower bitrates.
   * @public
   */
  Deblocking?: H265Deblocking | undefined;

  /**
   * Allows the encoder to use a B-Frame as a reference frame as well.
   * ENABLED: B-frames will also serve as reference frames.
   * DISABLED: B-frames won't be reference frames.
   * Must be DISABLED if resolution is greater than 1080p or when using tiled hevc encoding.
   * @public
   */
  GopBReference?: H265GopBReference | undefined;

  /**
   * Sets the number of B-frames between reference frames.
   * Set to 2 if resolution is greater than 1080p or when using tiled hevc encoding.
   * @public
   */
  GopNumBFrames?: number | undefined;

  /**
   * Used for QVBR rate control mode only.
   * Optional.
   * Enter a minimum bitrate if you want to keep the output bitrate about a threshold, in order to prevent the downstream system from
   * de-allocating network bandwidth for this output.
   * @public
   */
  MinBitrate?: number | undefined;

  /**
   * Sets the number of B-frames in each sub-GOP.
   * FIXED: Use the value in Num B-frames.
   * DYNAMIC: Optimizes the number of B-frames in each sub-GOP to improve visual quality.
   * Must be FIXED if resolution is greater than 1080p or when using tiled hevc encoding.
   * @public
   */
  SubgopLength?: H265SubGopLength | undefined;
}

/**
 * Mpeg2 Filter Settings
 * @public
 */
export interface Mpeg2FilterSettings {
  /**
   * Temporal Filter Settings
   * @public
   */
  TemporalFilterSettings?: TemporalFilterSettings | undefined;
}

/**
 * Mpeg2 Settings
 * @public
 */
export interface Mpeg2Settings {
  /**
   * Choose Off to disable adaptive quantization. Or choose another value to enable the quantizer and set its strength. The strengths are:
   * Auto, Off, Low, Medium, High. When you enable this field, MediaLive allows intra-frame quantizers to vary, which might improve visual
   * quality.
   * @public
   */
  AdaptiveQuantization?: Mpeg2AdaptiveQuantization | undefined;

  /**
   * Indicates the AFD values that MediaLive will write into the video encode. If you do not know what AFD signaling is, or if your
   * downstream system has not given you guidance, choose AUTO.
   * AUTO: MediaLive will try to preserve the input AFD value (in cases where multiple AFD values are valid).
   * FIXED: MediaLive will use the value you specify in fixedAFD.
   * @public
   */
  AfdSignaling?: AfdSignaling | undefined;

  /**
   * Specifies whether to include the color space metadata. The metadata describes the color space that applies to the video (the colorSpace
   * field). We recommend that you insert the metadata.
   * @public
   */
  ColorMetadata?: Mpeg2ColorMetadata | undefined;

  /**
   * Choose the type of color space conversion to apply to the output. For detailed information on setting up both the input and the output
   * to obtain the desired color space in the output, see the section on \"MediaLive Features - Video - color space\" in the MediaLive User
   * Guide.
   * PASSTHROUGH: Keep the color space of the input content - do not convert it.
   * AUTO:Convert all content that is SD to rec 601, and convert all content that is HD to rec 709.
   * @public
   */
  ColorSpace?: Mpeg2ColorSpace | undefined;

  /**
   * Sets the pixel aspect ratio for the encode.
   * @public
   */
  DisplayAspectRatio?: Mpeg2DisplayRatio | undefined;

  /**
   * Optionally specify a noise reduction filter, which can improve quality of compressed content. If you do not choose a filter, no filter
   * will be applied.
   * TEMPORAL: This filter is useful for both source content that is noisy (when it has excessive digital artifacts) and source content that
   * is clean.
   * When the content is noisy, the filter cleans up the source content before the encoding phase, with these two effects: First, it
   * improves the output video quality because the content has been cleaned up. Secondly, it decreases the bandwidth because MediaLive does
   * not waste bits on encoding noise.
   * When the content is reasonably clean, the filter tends to decrease the bitrate.
   * @public
   */
  FilterSettings?: Mpeg2FilterSettings | undefined;

  /**
   * Complete this field only when afdSignaling is set to FIXED. Enter the AFD value (4 bits) to write on all frames of the video encode.
   * @public
   */
  FixedAfd?: FixedAfd | undefined;

  /**
   * description": "The framerate denominator. For example, 1001. The framerate is the numerator divided by the denominator. For example,
   * 24000 / 1001 = 23.976 FPS.
   * @public
   */
  FramerateDenominator: number | undefined;

  /**
   * The framerate numerator. For example, 24000. The framerate is the numerator divided by the denominator. For example, 24000 / 1001
   * = 23.976 FPS.
   * @public
   */
  FramerateNumerator: number | undefined;

  /**
   * MPEG2: default is open GOP.
   * @public
   */
  GopClosedCadence?: number | undefined;

  /**
   * Relates to the GOP structure. The number of B-frames between reference frames. If you do not know what a B-frame is, use the default.
   * @public
   */
  GopNumBFrames?: number | undefined;

  /**
   * Relates to the GOP structure. The GOP size (keyframe interval) in the units specified in gopSizeUnits. If you do not know what GOP is,
   * use the default.
   * If gopSizeUnits is frames, then the gopSize must be an integer and must be greater than or equal to 1.
   * If gopSizeUnits is seconds, the gopSize must be greater than 0, but does not need to be an integer.
   * @public
   */
  GopSize?: number | undefined;

  /**
   * Relates to the GOP structure. Specifies whether the gopSize is specified in frames or seconds. If you do not plan to change the default
   * gopSize, leave the default. If you specify SECONDS, MediaLive will internally convert the gop size to a frame count.
   * @public
   */
  GopSizeUnits?: Mpeg2GopSizeUnits | undefined;

  /**
   * Set the scan type of the output to PROGRESSIVE or INTERLACED (top field first).
   * @public
   */
  ScanType?: Mpeg2ScanType | undefined;

  /**
   * Relates to the GOP structure. If you do not know what GOP is, use the default.
   * FIXED: Set the number of B-frames in each sub-GOP to the value in gopNumBFrames.
   * DYNAMIC: Let MediaLive optimize the number of B-frames in each sub-GOP, to improve visual quality.
   * @public
   */
  SubgopLength?: Mpeg2SubGopLength | undefined;

  /**
   * Determines how MediaLive inserts timecodes in the output video. For detailed information about setting up the input and the output for
   * a timecode, see the section on \"MediaLive Features - Timecode configuration\" in the MediaLive User Guide.
   * DISABLED: do not include timecodes.
   * GOP_TIMECODE: Include timecode metadata in the GOP header.
   * @public
   */
  TimecodeInsertion?: Mpeg2TimecodeInsertionBehavior | undefined;

  /**
   * Timecode burn-in settings
   * @public
   */
  TimecodeBurninSettings?: TimecodeBurninSettings | undefined;
}

/**
 * Video Codec Settings
 * @public
 */
export interface VideoCodecSettings {
  /**
   * Frame Capture Settings
   * @public
   */
  FrameCaptureSettings?: FrameCaptureSettings | undefined;

  /**
   * H264 Settings
   * @public
   */
  H264Settings?: H264Settings | undefined;

  /**
   * H265 Settings
   * @public
   */
  H265Settings?: H265Settings | undefined;

  /**
   * Mpeg2 Settings
   * @public
   */
  Mpeg2Settings?: Mpeg2Settings | undefined;

  /**
   * Av1 Settings
   * @public
   */
  Av1Settings?: Av1Settings | undefined;
}

/**
 * A rectangle defined by position (x, y) and dimensions (width, height) in pixels.
 * Used for output positioning and input cropping.
 * @public
 */
export interface VideoPositionRectangle {
  /**
   * Height in pixels. Must be an even number.
   * @public
   */
  Height: number | undefined;

  /**
   * Width in pixels. Must be an even number.
   * @public
   */
  Width: number | undefined;

  /**
   * Left offset in pixels. Must be an even number.
   * @public
   */
  X: number | undefined;

  /**
   * Top offset in pixels. Must be an even number.
   * @public
   */
  Y: number | undefined;
}

/**
 * Video settings for this stream.
 * @public
 */
export interface VideoDescription {
  /**
   * Video codec settings.
   * @public
   */
  CodecSettings?: VideoCodecSettings | undefined;

  /**
   * Output video height, in pixels. Must be an even number. For most codecs, you can leave this field and width blank in order to use the
   * height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec,
   * height and width are required.
   * @public
   */
  Height?: number | undefined;

  /**
   * The name of this VideoDescription. Outputs will use this name to uniquely identify this Description.  Description names should be
   * unique within this Live Event.
   * @public
   */
  Name: string | undefined;

  /**
   * Indicates how MediaLive will respond to the AFD values that might be in the input video. If you do not know what AFD signaling is, or
   * if your downstream system has not given you guidance, choose PASSTHROUGH.
   * RESPOND: MediaLive clips the input video using a formula that uses the AFD values (configured in afdSignaling ), the input display
   * aspect ratio, and the output display aspect ratio. MediaLive also includes the AFD values in the output, unless the codec for this
   * encode is FRAME_CAPTURE.
   * PASSTHROUGH: MediaLive ignores the AFD values and does not clip the video. But MediaLive does include the values in the output.
   * NONE: MediaLive does not clip the input video and does not include the AFD values in the output
   * @public
   */
  RespondToAfd?: VideoDescriptionRespondToAfd | undefined;

  /**
   * Configures how MediaLive transforms the video picture to match the output frame.
   * Use STRETCH_TO_OUTPUT to stretch the video to fill the output frame. The video might get distorted.
   * Use DEFAULT to insert pillar boxes or letter boxes around the video to fill the output frame. The video won't get distorted.
   * Use SMART_CROP to enable the smart crop feature that uses the Elemental Inference service to crop the frame using AI - see the
   * MediaLive User Guide for more information.
   * @public
   */
  ScalingBehavior?: VideoDescriptionScalingBehavior | undefined;

  /**
   * Changes the strength of the anti-alias filter used for scaling. 0 is the softest setting, 100 is the sharpest. A setting of 50 is
   * recommended for most content.
   * @public
   */
  Sharpness?: number | undefined;

  /**
   * Output video width, in pixels. Must be an even number. For most codecs, you can leave this field and height blank in order to use the
   * height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec,
   * height and width are required.
   * @public
   */
  Width?: number | undefined;

  /**
   * Region of the input video to crop before scaling. If not specified, the entire input
   * frame is used.
   *
   * Note: Unlike \{@link outputPositionRectangle\}, the bounds of cropRectangle are validated
   * at ingest time by the encoder/scaler rather than at the API level, because the input
   * resolution is not known until the source is probed. Field-level constraints on (x, y,
   * width, height) defined on \{@link VideoPositionRectangle\} still apply.
   * @public
   */
  CropRectangle?: VideoPositionRectangle | undefined;

  /**
   * Position of the encoded video within the output frame. The area outside the rectangle
   * is filled with black. If not specified, the video fills the entire output frame.
   * When used, both \{@link width\} and \{@link height\} of the VideoDescription must be
   * explicitly specified so that the rectangle can be validated against the output frame.
   * @public
   */
  OutputPositionRectangle?: VideoPositionRectangle | undefined;

  /**
   * Specifies the number of pixels of black border that will be inserted around the edge
   * of the encoded picture. Must be an even integer from 0 (no border, the default) up
   * to 100. The width and height of the VideoDescription must each be greater than twice
   * this value. Cannot be used together with \{@link outputPositionRectangle\} -- both
   * govern the position of the encoded content within the output frame.
   * @public
   */
  Border?: number | undefined;
}

/**
 * Placeholder documentation for AcceptInputDeviceTransferRequest
 * @public
 */
export interface AcceptInputDeviceTransferRequest {
  /**
   * The unique ID of the input device to accept. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for AcceptInputDeviceTransferResponse
 * @public
 */
export interface AcceptInputDeviceTransferResponse {}

/**
 * Placeholder documentation for AccountConfiguration
 * @public
 */
export interface AccountConfiguration {
  /**
   * Specifies the KMS key to use for all features that use key encryption. Specify the ARN of a KMS key that you have created. Or leave
   * blank to use the key that MediaLive creates and manages for you.
   * @public
   */
  KmsKeyId?: string | undefined;
}

/**
 * Elemental anywhere settings
 * @public
 */
export interface AnywhereSettings {
  /**
   * The ID of the channel placement group for the channel.
   * @public
   */
  ChannelPlacementGroupId?: string | undefined;

  /**
   * The ID of the cluster for the channel.
   * @public
   */
  ClusterId?: string | undefined;
}

/**
 * Avail Blanking
 * @public
 */
export interface AvailBlanking {
  /**
   * Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.
   * @public
   */
  AvailBlankingImage?: InputLocation | undefined;

  /**
   * When set to enabled, causes video, audio and captions to be blanked when insertion metadata is added.
   * @public
   */
  State?: AvailBlankingState | undefined;
}

/**
 * Esam
 * @public
 */
export interface Esam {
  /**
   * Sent as acquisitionPointIdentity to identify the MediaLive channel to the POIS.
   * @public
   */
  AcquisitionPointId: string | undefined;

  /**
   * When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35
   * messages and does not apply to OOB messages.
   * @public
   */
  AdAvailOffset?: number | undefined;

  /**
   * Documentation update needed
   * @public
   */
  PasswordParam?: string | undefined;

  /**
   * The URL of the signal conditioner endpoint on the Placement Opportunity Information System (POIS). MediaLive sends
   * SignalProcessingEvents here when SCTE-35 messages are read.
   * @public
   */
  PoisEndpoint: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  Username?: string | undefined;

  /**
   * Optional data sent as zoneIdentity to identify the MediaLive channel to the POIS.
   * @public
   */
  ZoneIdentity?: string | undefined;
}

/**
 * Typical configuration that applies breaks on splice inserts in addition to time signal placement opportunities, breaks, and
 * advertisements.
 * @public
 */
export interface Scte35SpliceInsert {
  /**
   * When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35
   * messages and does not apply to OOB messages.
   * @public
   */
  AdAvailOffset?: number | undefined;

  /**
   * When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates
   * @public
   */
  NoRegionalBlackoutFlag?: Scte35SpliceInsertNoRegionalBlackoutBehavior | undefined;

  /**
   * When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates
   * @public
   */
  WebDeliveryAllowedFlag?: Scte35SpliceInsertWebDeliveryAllowedBehavior | undefined;
}

/**
 * Atypical configuration that applies segment breaks only on SCTE-35 time signal placement opportunities and breaks.
 * @public
 */
export interface Scte35TimeSignalApos {
  /**
   * When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35
   * messages and does not apply to OOB messages.
   * @public
   */
  AdAvailOffset?: number | undefined;

  /**
   * When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates
   * @public
   */
  NoRegionalBlackoutFlag?: Scte35AposNoRegionalBlackoutBehavior | undefined;

  /**
   * When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates
   * @public
   */
  WebDeliveryAllowedFlag?: Scte35AposWebDeliveryAllowedBehavior | undefined;
}

/**
 * Avail Settings
 * @public
 */
export interface AvailSettings {
  /**
   * Esam
   * @public
   */
  Esam?: Esam | undefined;

  /**
   * Typical configuration that applies breaks on splice inserts in addition to time signal placement opportunities, breaks, and
   * advertisements.
   * @public
   */
  Scte35SpliceInsert?: Scte35SpliceInsert | undefined;

  /**
   * Atypical configuration that applies segment breaks only on SCTE-35 time signal placement opportunities and breaks.
   * @public
   */
  Scte35TimeSignalApos?: Scte35TimeSignalApos | undefined;
}

/**
 * Avail Configuration
 * @public
 */
export interface AvailConfiguration {
  /**
   * Controls how SCTE-35 messages create cues. Splice Insert mode treats all segmentation signals traditionally. With Time Signal APOS mode
   * only Time Signal Placement Opportunity and Break messages create segment breaks. With ESAM mode, signals are forwarded to an ESAM
   * server for possible update.
   * @public
   */
  AvailSettings?: AvailSettings | undefined;

  /**
   * Configures whether SCTE 35 passthrough triggers segment breaks in all output groups that use segmented outputs. Insertion of a SCTE 35
   * message typically results in a segment break, in addition to the regular cadence of breaks. The segment breaks appear in video outputs,
   * audio outputs, and captions outputs (if any).
   *
   * ALL_OUTPUT_GROUPS: Default. Insert the segment break in in all output groups that have segmented outputs. This is the legacy behavior.
   * SCTE35_ENABLED_OUTPUT_GROUPS: Insert the segment break only in output groups that have SCTE 35 passthrough enabled. This is the
   * recommended value, because it reduces unnecessary segment breaks.
   * @public
   */
  Scte35SegmentationScope?: Scte35SegmentationScope | undefined;
}

/**
 * A request to delete resources
 * @public
 */
export interface BatchDeleteRequest {
  /**
   * List of channel IDs
   * @public
   */
  ChannelIds?: string[] | undefined;

  /**
   * List of input IDs
   * @public
   */
  InputIds?: string[] | undefined;

  /**
   * List of input security group IDs
   * @public
   */
  InputSecurityGroupIds?: string[] | undefined;

  /**
   * List of multiplex IDs
   * @public
   */
  MultiplexIds?: string[] | undefined;
}

/**
 * Placeholder documentation for BatchDeleteResponse
 * @public
 */
export interface BatchDeleteResponse {
  /**
   * List of failed operations
   * @public
   */
  Failed?: BatchFailedResultModel[] | undefined;

  /**
   * List of successful operations
   * @public
   */
  Successful?: BatchSuccessfulResultModel[] | undefined;
}

/**
 * A list of schedule actions to create (in a request) or that have been created (in a response).
 * @public
 */
export interface BatchScheduleActionCreateRequest {
  /**
   * A list of schedule actions to create.
   * @public
   */
  ScheduleActions: ScheduleAction[] | undefined;
}

/**
 * List of actions that have been created in the schedule.
 * @public
 */
export interface BatchScheduleActionCreateResult {
  /**
   * List of actions that have been created in the schedule.
   * @public
   */
  ScheduleActions: ScheduleAction[] | undefined;
}

/**
 * A list of schedule actions to delete.
 * @public
 */
export interface BatchScheduleActionDeleteRequest {
  /**
   * A list of schedule actions to delete.
   * @public
   */
  ActionNames: string[] | undefined;
}

/**
 * List of actions that have been deleted from the schedule.
 * @public
 */
export interface BatchScheduleActionDeleteResult {
  /**
   * List of actions that have been deleted from the schedule.
   * @public
   */
  ScheduleActions: ScheduleAction[] | undefined;
}

/**
 * A request to start resources
 * @public
 */
export interface BatchStartRequest {
  /**
   * List of channel IDs
   * @public
   */
  ChannelIds?: string[] | undefined;

  /**
   * List of multiplex IDs
   * @public
   */
  MultiplexIds?: string[] | undefined;
}

/**
 * Placeholder documentation for BatchStartResponse
 * @public
 */
export interface BatchStartResponse {
  /**
   * List of failed operations
   * @public
   */
  Failed?: BatchFailedResultModel[] | undefined;

  /**
   * List of successful operations
   * @public
   */
  Successful?: BatchSuccessfulResultModel[] | undefined;
}

/**
 * A request to stop resources
 * @public
 */
export interface BatchStopRequest {
  /**
   * List of channel IDs
   * @public
   */
  ChannelIds?: string[] | undefined;

  /**
   * List of multiplex IDs
   * @public
   */
  MultiplexIds?: string[] | undefined;
}

/**
 * Placeholder documentation for BatchStopResponse
 * @public
 */
export interface BatchStopResponse {
  /**
   * List of failed operations
   * @public
   */
  Failed?: BatchFailedResultModel[] | undefined;

  /**
   * List of successful operations
   * @public
   */
  Successful?: BatchSuccessfulResultModel[] | undefined;
}

/**
 * List of actions to create and list of actions to delete.
 * @public
 */
export interface BatchUpdateScheduleRequest {
  /**
   * Id of the channel whose schedule is being updated.
   * @public
   */
  ChannelId: string | undefined;

  /**
   * Schedule actions to create in the schedule.
   * @public
   */
  Creates?: BatchScheduleActionCreateRequest | undefined;

  /**
   * Schedule actions to delete from the schedule.
   * @public
   */
  Deletes?: BatchScheduleActionDeleteRequest | undefined;
}

/**
 * Placeholder documentation for BatchUpdateScheduleResponse
 * @public
 */
export interface BatchUpdateScheduleResponse {
  /**
   * Schedule actions created in the schedule.
   * @public
   */
  Creates?: BatchScheduleActionCreateResult | undefined;

  /**
   * Schedule actions deleted from the schedule.
   * @public
   */
  Deletes?: BatchScheduleActionDeleteResult | undefined;
}

/**
 * Blackout Slate
 * @public
 */
export interface BlackoutSlate {
  /**
   * Blackout slate image to be used. Leave empty for solid black. Only bmp and png images are supported.
   * @public
   */
  BlackoutSlateImage?: InputLocation | undefined;

  /**
   * Setting to enabled causes the encoder to blackout the video, audio, and captions, and raise the "Network Blackout Image" slate when an
   * SCTE104/35 Network End Segmentation Descriptor is encountered. The blackout will be lifted when the Network Start Segmentation
   * Descriptor is encountered. The Network End and Network Start descriptors must contain a network ID that matches the value entered in
   * "Network ID".
   * @public
   */
  NetworkEndBlackout?: BlackoutSlateNetworkEndBlackout | undefined;

  /**
   * Path to local file to use as Network End Blackout image. Image will be scaled to fill the entire output raster.
   * @public
   */
  NetworkEndBlackoutImage?: InputLocation | undefined;

  /**
   * Provides Network ID that matches EIDR ID format (e.g., "10.XXXX/XXXX-XXXX-XXXX-XXXX-XXXX-C").
   * @public
   */
  NetworkId?: string | undefined;

  /**
   * When set to enabled, causes video, audio and captions to be blanked when indicated by program metadata.
   * @public
   */
  State?: BlackoutSlateState | undefined;
}

/**
 * Placeholder documentation for CancelInputDeviceTransferRequest
 * @public
 */
export interface CancelInputDeviceTransferRequest {
  /**
   * The unique ID of the input device to cancel. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for CancelInputDeviceTransferResponse
 * @public
 */
export interface CancelInputDeviceTransferResponse {}

/**
 * Property of encoderSettings. Controls color conversion when you are using 3D LUT files to perform color conversion on video.
 * @public
 */
export interface ColorCorrectionSettings {
  /**
   * An array of colorCorrections that applies when you are using 3D LUT files to perform color conversion on video. Each colorCorrection
   * contains one 3D LUT file (that defines the color mapping for converting an input color space to an output color space), and the
   * input/output combination that this 3D LUT file applies to. MediaLive reads the color space in the input metadata, determines the color
   * space that you have specified for the output, and finds and uses the LUT file that applies to this combination.
   * @public
   */
  GlobalColorCorrections: ColorCorrection[] | undefined;
}

/**
 * Feature Activations
 * @public
 */
export interface FeatureActivations {
  /**
   * Enables the Input Prepare feature. You can create Input Prepare actions in the schedule only if this feature is enabled.
   * If you disable the feature on an existing schedule, make sure that you first delete all input prepare actions from the schedule.
   * @public
   */
  InputPrepareScheduleActions?: FeatureActivationsInputPrepareScheduleActions | undefined;

  /**
   * Enables the output static image overlay feature. Enabling this feature allows you to send channel schedule updates
   * to display/clear/modify image overlays on an output-by-output bases.
   * @public
   */
  OutputStaticImageOverlayScheduleActions?: FeatureActivationsOutputStaticImageOverlayScheduleActions | undefined;
}

/**
 * Input Loss Behavior
 * @public
 */
export interface InputLossBehavior {
  /**
   * Documentation update needed
   * @public
   */
  BlackFrameMsec?: number | undefined;

  /**
   * When input loss image type is "color" this field specifies the color to use. Value: 6 hex characters representing the values of RGB.
   * @public
   */
  InputLossImageColor?: string | undefined;

  /**
   * When input loss image type is "slate" these fields specify the parameters for accessing the slate.
   * @public
   */
  InputLossImageSlate?: InputLocation | undefined;

  /**
   * Indicates whether to substitute a solid color or a slate into the output after input loss exceeds blackFrameMsec.
   * @public
   */
  InputLossImageType?: InputLossImageType | undefined;

  /**
   * Documentation update needed
   * @public
   */
  RepeatFrameMsec?: number | undefined;
}

/**
 * Disabled Locking Settings
 * @public
 */
export interface DisabledLockingSettings {
  /**
   * Optional. Only applies to CMAF Ingest Output Group and MediaPackage V2 Output Group. Enter a value here to use a custom epoch, instead
   * of the standard epoch (which started at 1970-01-01T00:00:00 UTC). Specify the start time of the custom epoch, in YYYY-MM-DDTHH:MM:SS in
   * UTC. The time must be 2000-01-01T00:00:00 or later. Always set the MM:SS portion to 00:00.
   * @public
   */
  CustomEpoch?: string | undefined;
}

/**
 * Epoch Locking Settings
 * @public
 */
export interface EpochLockingSettings {
  /**
   * Optional. Enter a value here to use a custom epoch, instead of the standard epoch (which started at 1970-01-01T00:00:00 UTC). Specify
   * the start time of the custom epoch, in YYYY-MM-DDTHH:MM:SS in UTC. The time must be 2000-01-01T00:00:00 or later. Always set the MM:SS
   * portion to 00:00.
   * @public
   */
  CustomEpoch?: string | undefined;

  /**
   * Optional. Enter a time for the jam sync. The default is midnight UTC. When epoch locking is enabled, MediaLive performs a daily jam
   * sync on every output encode to ensure timecodes don’t diverge from the wall clock. The jam sync applies only to encodes with frame rate
   * of 29.97 or 59.94 FPS. To override, enter a time in HH:MM:SS in UTC. Always set the MM:SS portion to 00:00.
   * @public
   */
  JamSyncTime?: string | undefined;
}

/**
 * Pipeline Locking Settings
 * @public
 */
export interface PipelineLockingSettings {
  /**
   * The method to use to lock the video frames in the pipelines. sourceTimecode (default): Use the timecode in the source. videoAlignment:
   * Lock frames that the encoder identifies as having matching content. If videoAlignment is selected, existing timecodes will not be used
   * for any locking decisions.
   * @public
   */
  PipelineLockingMethod?: PipelineLockingMethod | undefined;

  /**
   * Optional. Only applies to CMAF Ingest Output Group and MediaPackage V2 Output Group Only. Enter a value here to use a custom epoch,
   * instead of the standard epoch (which started at 1970-01-01T00:00:00 UTC). Specify the start time of the custom epoch, in
   * YYYY-MM-DDTHH:MM:SS in UTC. The time must be 2000-01-01T00:00:00 or later. Always set the MM:SS portion to 00:00.
   * @public
   */
  CustomEpoch?: string | undefined;
}

/**
 * Output Locking Settings
 * @public
 */
export interface OutputLockingSettings {
  /**
   * Epoch Locking Settings
   * @public
   */
  EpochLockingSettings?: EpochLockingSettings | undefined;

  /**
   * Pipeline Locking Settings
   * @public
   */
  PipelineLockingSettings?: PipelineLockingSettings | undefined;

  /**
   * Disabled Locking Settings
   * @public
   */
  DisabledLockingSettings?: DisabledLockingSettings | undefined;
}

/**
 * Global Configuration
 * @public
 */
export interface GlobalConfiguration {
  /**
   * Value to set the initial audio gain for the Live Event.
   * @public
   */
  InitialAudioGain?: number | undefined;

  /**
   * Indicates the action to take when the current input completes (e.g. end-of-file). When switchAndLoopInputs is configured the encoder
   * will restart at the beginning of the first input.  When "none" is configured the encoder will transcode either black, a solid color, or
   * a user specified slate images per the "Input Loss Behavior" configuration until the next input switch occurs (which is controlled
   * through the Channel Schedule API).
   * @public
   */
  InputEndAction?: GlobalConfigurationInputEndAction | undefined;

  /**
   * Settings for system actions when input is lost.
   * @public
   */
  InputLossBehavior?: InputLossBehavior | undefined;

  /**
   * Indicates how MediaLive pipelines are synchronized.
   *
   * PIPELINE_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the other.
   * EPOCH_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the Unix epoch.
   * DISABLED - MediaLive will not attempt to synchronize the output of pipelines. We advise against disabling output locking because it has
   * negative side effects in most workflows. For more information, see the section about output locking (pipeline locking) in the Medialive
   * user guide.
   * @public
   */
  OutputLockingMode?: GlobalConfigurationOutputLockingMode | undefined;

  /**
   * Indicates whether the rate of frames emitted by the Live encoder should be paced by its system clock (which optionally may be locked to
   * another source via NTP) or should be locked to the clock of the source that is providing the input stream.
   * @public
   */
  OutputTimingSource?: GlobalConfigurationOutputTimingSource | undefined;

  /**
   * Adjusts video input buffer for streams with very low video framerates. This is commonly set to enabled for music channels with less
   * than one video frame per second.
   * @public
   */
  SupportLowFramerateInputs?: GlobalConfigurationLowFramerateInputs | undefined;

  /**
   * Advanced output locking settings
   * @public
   */
  OutputLockingSettings?: OutputLockingSettings | undefined;
}

/**
 * Html Motion Graphics Settings
 * @public
 */
export interface HtmlMotionGraphicsSettings {}

/**
 * Motion Graphics Settings
 * @public
 */
export interface MotionGraphicsSettings {
  /**
   * Html Motion Graphics Settings
   * @public
   */
  HtmlMotionGraphicsSettings?: HtmlMotionGraphicsSettings | undefined;
}

/**
 * Motion Graphics Configuration
 * @public
 */
export interface MotionGraphicsConfiguration {
  /**
   * Motion Graphics Insertion
   * @public
   */
  MotionGraphicsInsertion?: MotionGraphicsInsertion | undefined;

  /**
   * Motion Graphics Settings
   * @public
   */
  MotionGraphicsSettings: MotionGraphicsSettings | undefined;

  /**
   * Named overlays composited onto specific video descriptions (for example Starfish smart-crop renditions). Each
   * overlay is driven independently by schedule actions that reference it by name, alongside the regular full-frame
   * overlay.
   * @public
   */
  MotionGraphicsOverlays?: MotionGraphicsOverlay[] | undefined;
}

/**
 * Nielsen Configuration
 * @public
 */
export interface NielsenConfiguration {
  /**
   * Enter the Distributor ID assigned to your organization by Nielsen.
   * @public
   */
  DistributorId?: string | undefined;

  /**
   * Enables Nielsen PCM to ID3 tagging
   * @public
   */
  NielsenPcmToId3Tagging?: NielsenPcmToId3TaggingState | undefined;
}

/**
 * Thumbnail Configuration
 * @public
 */
export interface ThumbnailConfiguration {
  /**
   * Enables the thumbnail feature. The feature generates thumbnails of the incoming video in each pipeline in the channel. AUTO turns the
   * feature on, DISABLE turns the feature off.
   * @public
   */
  State: ThumbnailState | undefined;
}

/**
 * Timecode Config
 * @public
 */
export interface TimecodeConfig {
  /**
   * Identifies the source for the timecode that will be associated with the events outputs.
   * -Embedded (embedded): Initialize the output timecode with timecode from the the source.  If no embedded timecode is detected in the
   * source, the system falls back to using "Start at 0" (zerobased).
   * -System Clock (systemclock): Use the UTC time.
   * -Start at 0 (zerobased): The time of the first frame of the event will be 00:00:00:00.
   * @public
   */
  Source: TimecodeConfigSource | undefined;

  /**
   * Threshold in frames beyond which output timecode is resynchronized to the input timecode. Discrepancies below this threshold are
   * permitted to avoid unnecessary discontinuities in the output timecode. No timecode sync when this is not specified.
   * @public
   */
  SyncThreshold?: number | undefined;
}

/**
 * Encoder Settings
 * @public
 */
export interface EncoderSettings {
  /**
   * Placeholder documentation for __listOfAudioDescription
   * @public
   */
  AudioDescriptions: AudioDescription[] | undefined;

  /**
   * Settings for ad avail blanking.
   * @public
   */
  AvailBlanking?: AvailBlanking | undefined;

  /**
   * Event-wide configuration settings for ad avail insertion.
   * @public
   */
  AvailConfiguration?: AvailConfiguration | undefined;

  /**
   * Settings for blackout slate.
   * @public
   */
  BlackoutSlate?: BlackoutSlate | undefined;

  /**
   * Settings for caption decriptions
   * @public
   */
  CaptionDescriptions?: CaptionDescription[] | undefined;

  /**
   * Feature Activations
   * @public
   */
  FeatureActivations?: FeatureActivations | undefined;

  /**
   * Configuration settings that apply to the event as a whole.
   * @public
   */
  GlobalConfiguration?: GlobalConfiguration | undefined;

  /**
   * Settings for motion graphics.
   * @public
   */
  MotionGraphicsConfiguration?: MotionGraphicsConfiguration | undefined;

  /**
   * Nielsen configuration settings.
   * @public
   */
  NielsenConfiguration?: NielsenConfiguration | undefined;

  /**
   * Placeholder documentation for __listOfOutputGroup
   * @public
   */
  OutputGroups: OutputGroup[] | undefined;

  /**
   * Contains settings used to acquire and adjust timecode information from inputs.
   * @public
   */
  TimecodeConfig: TimecodeConfig | undefined;

  /**
   * Placeholder documentation for __listOfVideoDescription
   * @public
   */
  VideoDescriptions: VideoDescription[] | undefined;

  /**
   * Thumbnail configuration settings.
   * @public
   */
  ThumbnailConfiguration?: ThumbnailConfiguration | undefined;

  /**
   * Color Correction Settings
   * @public
   */
  ColorCorrectionSettings?: ColorCorrectionSettings | undefined;
}

/**
 * Placeholder documentation for Channel
 * @public
 */
export interface Channel {
  /**
   * The unique arn of the channel.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.
   * @public
   */
  ChannelClass?: ChannelClass | undefined;

  /**
   * A list of destinations of the channel. For UDP outputs, there is one
   * destination per output. For other types (HLS, for example), there is
   * one destination per packager.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * The endpoints where outgoing connections initiate from
   * @public
   */
  EgressEndpoints?: ChannelEgressEndpoint[] | undefined;

  /**
   * Encoder Settings
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * The unique id of the channel.
   * @public
   */
  Id?: string | undefined;

  /**
   * List of input attachments for channel.
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level being written to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceStatus | undefined;

  /**
   * The name of the channel. (user-mutable)
   * @public
   */
  Name?: string | undefined;

  /**
   * Runtime details for the pipelines of a running channel.
   * @public
   */
  PipelineDetails?: PipelineDetail[] | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role assumed when running the Channel.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Placeholder documentation for ChannelState
   * @public
   */
  State?: ChannelState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Settings for VPC output
   * @public
   */
  Vpc?: VpcOutputSettingsDescription | undefined;

  /**
   * Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: DescribeAnywhereSettings | undefined;

  /**
   * Requested engine version for this channel.
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionResponse | undefined;

  /**
   * Linked Channel Settings for this channel.
   * @public
   */
  LinkedChannelSettings?: DescribeLinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: DescribeInferenceSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. This field is present only on a channel that ingests JPEG XS video in an
   * MPEG-2 transport stream. Such a channel uses this specification instead of inputSpecification, and every input attached to it is a
   * MEDIACONNECT or MEDIACONNECT_ROUTER input.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for ChannelEngineVersionRequest
 * @public
 */
export interface ChannelEngineVersionRequest {
  /**
   * The build identifier of the engine version to use for this channel. Specify 'DEFAULT' to reset to the default version.
   * @public
   */
  Version?: string | undefined;
}

/**
 * A request to claim an AWS Elemental device that you have purchased from a third-party vendor.
 * @public
 */
export interface ClaimDeviceRequest {
  /**
   * The id of the device you want to claim.
   * @public
   */
  Id?: string | undefined;
}

/**
 * Placeholder documentation for ClaimDeviceResponse
 * @public
 */
export interface ClaimDeviceResponse {}

/**
 * Used in a CreateClusterRequest.
 * @public
 */
export interface ClusterNetworkSettingsCreateRequest {
  /**
   * Specify one network interface as the default route for traffic to and from the Node. MediaLive Anywhere uses this default when the
   * destination for the traffic isn't covered by the route table for any of the networks. Specify the value of the appropriate
   * logicalInterfaceName parameter that you create in the interfaceMappings.
   * @public
   */
  DefaultRoute?: string | undefined;

  /**
   * An array of interfaceMapping objects for this Cluster. You must create a mapping for node interfaces that you plan to use for encoding
   * traffic. You typically don't create a mapping for the management interface. You define this mapping in the Cluster so that the mapping
   * can be used by all the Nodes. Each mapping logically connects one interface on the nodes with one Network. Each mapping consists of a
   * pair of parameters. The logicalInterfaceName parameter creates a logical name for the Node interface that handles a specific type of
   * traffic. For example, my-Inputs-Interface. The networkID parameter refers to the ID of the network. When you create the Nodes in this
   * Cluster, you will associate the logicalInterfaceName with the appropriate physical interface.
   * @public
   */
  InterfaceMappings?: InterfaceMappingCreateRequest[] | undefined;
}

/**
 * Placeholder documentation for ClusterNetworkSettingsUpdateRequest
 * @public
 */
export interface ClusterNetworkSettingsUpdateRequest {
  /**
   * Include this parameter only if you want to change the default route for the Cluster. Specify one network interface as the default route
   * for traffic to and from the node. MediaLive Anywhere uses this default when the destination for the traffic isn't covered by the route
   * table for any of the networks. Specify the value of the appropriate logicalInterfaceName parameter that you create in the
   * interfaceMappings.
   * @public
   */
  DefaultRoute?: string | undefined;

  /**
   * An array of interfaceMapping objects for this Cluster. Include this parameter only if you want to change the interface mappings for the
   * Cluster. Typically, you change the interface mappings only to fix an error you made when creating the mapping. In an update request,
   * make sure that you enter the entire set of mappings again, not just the mappings that you want to add or change. You define this
   * mapping so that the mapping can be used by all the Nodes. Each mapping logically connects one interface on the nodes with one Network.
   * Each mapping consists of a pair of parameters. The logicalInterfaceName parameter creates a logical name for the Node interface that
   * handles a specific type of traffic. For example, my-Inputs-Interface. The networkID parameter refers to the ID of the network. When you
   * create the Nodes in this Cluster, you will associate the logicalInterfaceName with the appropriate physical interface.
   * @public
   */
  InterfaceMappings?: InterfaceMappingUpdateRequest[] | undefined;
}

/**
 * Configures Elemental Inference features in a channel.
 * @public
 */
export interface InferenceSettings {
  /**
   * The ARN of the feed resource that is associated with this channel. The feed is a resource in the Elemental Inference service.
   * @public
   */
  FeedArn?: string | undefined;

  /**
   * A list of audio feed inputs that map audio selectors in the channel to feed inputs on the associated Elemental Inference feed.
   * @public
   */
  AudioFeedInputs?: AudioFeedInput[] | undefined;

  /**
   * The set of Contextual Metadata Enrichment methods enabled for this channel. Each method represents a specific way the channel will use
   * the inference feed to augment its output with contextual metadata. An empty array (or omitting the field) disables enrichment. Order is
   * not significant; duplicate values are not permitted.
   * @public
   */
  EnrichmentMethods?: EnrichmentMethod[] | undefined;
}

/**
 * Settings for a follower channel in a linked pair
 * @public
 */
export interface FollowerChannelSettings {
  /**
   * Specifies this as a follower channel
   * @public
   */
  LinkedChannelType?: LinkedChannelType | undefined;

  /**
   * The ARN of the primary channel to follow
   * @public
   */
  PrimaryChannelArn?: string | undefined;
}

/**
 * Settings for a primary (leader) channel in a linked pair
 * @public
 */
export interface PrimaryChannelSettings {
  /**
   * Specifies this as a primary channel
   * @public
   */
  LinkedChannelType?: LinkedChannelType | undefined;
}

/**
 * Configuration for linked channel relationships
 * @public
 */
export interface LinkedChannelSettings {
  /**
   * Settings for a follower channel in a linked pair
   * @public
   */
  FollowerChannelSettings?: FollowerChannelSettings | undefined;

  /**
   * Settings for a primary (leader) channel in a linked pair
   * @public
   */
  PrimaryChannelSettings?: PrimaryChannelSettings | undefined;
}

/**
 * Placeholder documentation for MaintenanceCreateSettings
 * @public
 */
export interface MaintenanceCreateSettings {
  /**
   * Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.
   * @public
   */
  MaintenanceDay?: MaintenanceDay | undefined;

  /**
   * Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.
   * @public
   */
  MaintenanceStartTime?: string | undefined;
}

/**
 * The properties for a private VPC Output
 * When this property is specified, the output egress addresses will be created in a user specified VPC
 * @public
 */
export interface VpcOutputSettings {
  /**
   * List of public address allocation ids to associate with ENIs that will be created in Output VPC.
   * Must specify one for SINGLE_PIPELINE, two for STANDARD channels
   * @public
   */
  PublicAddressAllocationIds?: string[] | undefined;

  /**
   * A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.
   * If none are specified then the VPC default security group will be used
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * A list of VPC subnet IDs from the same VPC.
   * If STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).
   * @public
   */
  SubnetIds: string[] | undefined;
}

/**
 * A request to create a channel
 * @public
 */
export interface CreateChannelRequest {
  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.
   * @public
   */
  ChannelClass?: ChannelClass | undefined;

  /**
   * Placeholder documentation for __listOfOutputDestination
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * Encoder Settings
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * List of input attachments for channel.
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level to write to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceCreateSettings | undefined;

  /**
   * Name of channel.
   * @public
   */
  Name?: string | undefined;

  /**
   * Unique request ID to be specified. This is needed to prevent retries from
   * creating multiple resources.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * Deprecated field that's only usable by whitelisted customers.
   *
   * @deprecated deprecated.
   * @public
   */
  Reserved?: string | undefined;

  /**
   * An optional Amazon Resource Name (ARN) of the role to assume when running the Channel.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Settings for the VPC outputs
   * @public
   */
  Vpc?: VpcOutputSettings | undefined;

  /**
   * The Elemental Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: AnywhereSettings | undefined;

  /**
   * The desired engine version for this channel.
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionRequest | undefined;

  /**
   * Placeholder documentation for __boolean
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The linked channel settings for the channel.
   * @public
   */
  LinkedChannelSettings?: LinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: InferenceSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. Set this field instead of inputSpecification when the channel ingests JPEG
   * XS video in an MPEG-2 transport stream. Every input attached to the channel must be a MEDIACONNECT or MEDIACONNECT_ROUTER input. You
   * can't set this field together with inputSpecification or cdiInputSpecification, on a MediaLive Anywhere channel, or on a channel that
   * has a multiplex output destination.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for CreateChannelResponse
 * @public
 */
export interface CreateChannelResponse {
  /**
   * Placeholder documentation for Channel
   * @public
   */
  Channel?: Channel | undefined;
}

/**
 * A request to create a channel placement group.
 * @public
 */
export interface CreateChannelPlacementGroupRequest {
  /**
   * The ID of the cluster.
   * @public
   */
  ClusterId: string | undefined;

  /**
   * Specify a name that is unique in the Cluster. You can't change the name. Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array of one ID for the Node that you want to associate with the ChannelPlacementGroup. (You can't associate more than one Node with
   * the ChannelPlacementGroup.) The Node and the ChannelPlacementGroup must be in the same Cluster.
   * @public
   */
  Nodes?: string[] | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources. the request.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreateChannelPlacementGroupResponse
 * @public
 */
export interface CreateChannelPlacementGroupResponse {
  /**
   * The ARN of this ChannelPlacementGroup. It is automatically assigned when the ChannelPlacementGroup is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Used in ListChannelPlacementGroupsResult
   * @public
   */
  Channels?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The ID of the ChannelPlacementGroup. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The name that you specified for the ChannelPlacementGroup.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array with one item, which is the single Node that is associated with the ChannelPlacementGroup.
   * @public
   */
  Nodes?: string[] | undefined;

  /**
   * The current state of the ChannelPlacementGroup.
   * @public
   */
  State?: ChannelPlacementGroupState | undefined;
}

/**
 * Placeholder documentation for CreateCloudWatchAlarmTemplateRequest
 * @public
 */
export interface CreateCloudWatchAlarmTemplateRequest {
  /**
   * The comparison operator used to compare the specified statistic and the threshold.
   * @public
   */
  ComparisonOperator: CloudWatchAlarmTemplateComparisonOperator | undefined;

  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the alarm.
   * @public
   */
  DatapointsToAlarm?: number | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * The number of periods over which data is compared to the specified threshold.
   * @public
   */
  EvaluationPeriods: number | undefined;

  /**
   * A cloudwatch alarm template group's identifier. Can be either be its id or current name.
   * @public
   */
  GroupIdentifier: string | undefined;

  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   * @public
   */
  MetricName: string | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name: string | undefined;

  /**
   * The period, in seconds, over which the specified statistic is applied.
   * @public
   */
  Period: number | undefined;

  /**
   * The statistic to apply to the alarm's metric data.
   * @public
   */
  Statistic: CloudWatchAlarmTemplateStatistic | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The resource type this template should dynamically generate cloudwatch metric alarms for.
   * @public
   */
  TargetResourceType: CloudWatchAlarmTemplateTargetResourceType | undefined;

  /**
   * The threshold value to compare with the specified statistic.
   * @public
   */
  Threshold: number | undefined;

  /**
   * Specifies how missing data points are treated when evaluating the alarm's condition.
   * @public
   */
  TreatMissingData: CloudWatchAlarmTemplateTreatMissingData | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * Placeholder documentation for CreateCloudWatchAlarmTemplateResponse
 * @public
 */
export interface CreateCloudWatchAlarmTemplateResponse {
  /**
   * A cloudwatch alarm template's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * The comparison operator used to compare the specified statistic and the threshold.
   * @public
   */
  ComparisonOperator?: CloudWatchAlarmTemplateComparisonOperator | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the alarm.
   * @public
   */
  DatapointsToAlarm?: number | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * The number of periods over which data is compared to the specified threshold.
   * @public
   */
  EvaluationPeriods?: number | undefined;

  /**
   * A cloudwatch alarm template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  GroupId?: string | undefined;

  /**
   * A cloudwatch alarm template's id. AWS provided templates have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   * @public
   */
  MetricName?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * The period, in seconds, over which the specified statistic is applied.
   * @public
   */
  Period?: number | undefined;

  /**
   * The statistic to apply to the alarm's metric data.
   * @public
   */
  Statistic?: CloudWatchAlarmTemplateStatistic | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The resource type this template should dynamically generate cloudwatch metric alarms for.
   * @public
   */
  TargetResourceType?: CloudWatchAlarmTemplateTargetResourceType | undefined;

  /**
   * The threshold value to compare with the specified statistic.
   * @public
   */
  Threshold?: number | undefined;

  /**
   * Specifies how missing data points are treated when evaluating the alarm's condition.
   * @public
   */
  TreatMissingData?: CloudWatchAlarmTemplateTreatMissingData | undefined;
}

/**
 * Placeholder documentation for CreateCloudWatchAlarmTemplateGroupRequest
 * @public
 */
export interface CreateCloudWatchAlarmTemplateGroupRequest {
  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * Placeholder documentation for CreateCloudWatchAlarmTemplateGroupResponse
 * @public
 */
export interface CreateCloudWatchAlarmTemplateGroupResponse {
  /**
   * A cloudwatch alarm template group's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A cloudwatch alarm template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Create as many Clusters as you want, but create at least one. Each Cluster groups together Nodes that you want to treat as a
 * collection. Within the Cluster, you will set up some Nodes as active Nodes, and some as backup Nodes, for Node failover purposes. Each
 * Node can belong to only one Cluster.
 * @public
 */
export interface CreateClusterRequest {
  /**
   * Specify a type. All the Nodes that you later add to this Cluster must be this type of hardware. One Cluster instance can't contain
   * different hardware types. You won't be able to change this parameter after you create the Cluster.
   * @public
   */
  ClusterType?: ClusterType | undefined;

  /**
   * The ARN of the IAM role for the Node in this Cluster. The role must include all the operations that you expect these Node to perform.
   * If necessary, create a role in IAM, then attach it here.
   * @public
   */
  InstanceRoleArn?: string | undefined;

  /**
   * Specify a name that is unique in the AWS account. We recommend that you assign a name that hints at the types of Nodes in the Cluster.
   * Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * Network settings that connect the Nodes in the Cluster to one or more of the Networks that the Cluster is associated with.
   * @public
   */
  NetworkSettings?: ClusterNetworkSettingsCreateRequest | undefined;

  /**
   * The unique ID of the request.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreateClusterResponse
 * @public
 */
export interface CreateClusterResponse {
  /**
   * The ARN of this Cluster. It is automatically assigned when the Cluster is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__string
   * @public
   */
  ChannelIds?: string[] | undefined;

  /**
   * The hardware type for the Cluster
   * @public
   */
  ClusterType?: ClusterType | undefined;

  /**
   * The ID of the  Cluster. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the IAM role for the Node in this Cluster. Any Nodes that are associated with this Cluster assume this role. The role gives
   * permissions to the operations that you expect these Node to perform.
   * @public
   */
  InstanceRoleArn?: string | undefined;

  /**
   * The name that you specified for the Cluster.
   * @public
   */
  Name?: string | undefined;

  /**
   * Network settings that connect the Nodes in the Cluster to one or more of the Networks that the Cluster is associated with.
   * @public
   */
  NetworkSettings?: ClusterNetworkSettings | undefined;

  /**
   * The current state of the Cluster.
   * @public
   */
  State?: ClusterState | undefined;
}

/**
 * Placeholder documentation for CreateEventBridgeRuleTemplateRequest
 * @public
 */
export interface CreateEventBridgeRuleTemplateRequest {
  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * Placeholder documentation for __listOfEventBridgeRuleTemplateTarget
   * @public
   */
  EventTargets?: EventBridgeRuleTemplateTarget[] | undefined;

  /**
   * The type of event to match with the rule.
   * @public
   */
  EventType: EventBridgeRuleTemplateEventType | undefined;

  /**
   * An eventbridge rule template group's identifier. Can be either be its id or current name.
   * @public
   */
  GroupIdentifier: string | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * Placeholder documentation for CreateEventBridgeRuleTemplateResponse
 * @public
 */
export interface CreateEventBridgeRuleTemplateResponse {
  /**
   * An eventbridge rule template's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * Placeholder documentation for __listOfEventBridgeRuleTemplateTarget
   * @public
   */
  EventTargets?: EventBridgeRuleTemplateTarget[] | undefined;

  /**
   * The type of event to match with the rule.
   * @public
   */
  EventType?: EventBridgeRuleTemplateEventType | undefined;

  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  GroupId?: string | undefined;

  /**
   * An eventbridge rule template's id. AWS provided templates have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreateEventBridgeRuleTemplateGroupRequest
 * @public
 */
export interface CreateEventBridgeRuleTemplateGroupRequest {
  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * Placeholder documentation for CreateEventBridgeRuleTemplateGroupResponse
 * @public
 */
export interface CreateEventBridgeRuleTemplateGroupResponse {
  /**
   * An eventbridge rule template group's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Settings for a Multicast input. Contains a list of multicast Urls and optional source ip addresses.
 * @public
 */
export interface MulticastSettingsCreateRequest {
  /**
   * Placeholder documentation for __listOfMulticastSourceCreateRequest
   * @public
   */
  Sources?: MulticastSourceCreateRequest[] | undefined;
}

/**
 * This is the collection of settings that are used during the creation of a MediaConnect router input.
 * @public
 */
export interface RouterSettings {
  /**
   * Destinations for the input from MediaConnect Router. Provide one for a single-pipeline input and two for a standard input.
   * @public
   */
  Destinations?: RouterDestinationSettings[] | undefined;

  /**
   * Encryption configuration for MediaConnect router. When using SECRETS_MANAGER encryption, you must provide the ARN of the secret used to
   * encrypt data in transit. When using AUTOMATIC encryption, a service-managed secret will be used instead.
   * @public
   */
  EncryptionType?: RouterEncryptionType | undefined;

  /**
   * ARN of the secret used to encrypt this input.
   * @public
   */
  SecretArn?: string | undefined;
}

/**
 * Decryption settings. If specified, both algorithm and passphraseSecretArn are required.
 * @public
 */
export interface SrtListenerDecryptionRequest {
  /**
   * Required. The decryption algorithm.
   * @public
   */
  Algorithm: Algorithm | undefined;

  /**
   * Required. The ARN for the secret in Secrets Manager that holds the passphrase.
   * @public
   */
  PassphraseSecretArn: string | undefined;
}

/**
 * Configuration for SRT Listener input. Encryption is REQUIRED for all SRT Listener inputs for security reasons. You must provide
 * decryption settings including algorithm and passphrase secret ARN.
 * @public
 */
export interface SrtListenerSettingsRequest {
  /**
   * Decryption settings. If specified, both algorithm and passphraseSecretArn are required.
   * @public
   */
  Decryption: SrtListenerDecryptionRequest | undefined;

  /**
   * Required. The preferred latency in milliseconds for packet loss and recovery. Range 120-15000.
   * @public
   */
  MinimumLatency: number | undefined;

  /**
   * Optional. The stream ID if the upstream system uses this identifier.
   * @public
   */
  StreamId?: string | undefined;
}

/**
 * Configures the settings for SRT inputs. Provide either srtCallerSources (for SRT_CALLER type) OR srtListenerSettings (for SRT_LISTENER
 * type), not both.
 * @public
 */
export interface SrtSettingsRequest {
  /**
   * Placeholder documentation for __listOfSrtCallerSourceRequest
   * @public
   */
  SrtCallerSources?: SrtCallerSourceRequest[] | undefined;

  /**
   * Configuration for SRT Listener input. Encryption is REQUIRED for all SRT Listener inputs for security reasons. You must provide
   * decryption settings including algorithm and passphrase secret ARN.
   * @public
   */
  SrtListenerSettings?: SrtListenerSettingsRequest | undefined;
}

/**
 * Settings for a private VPC Input.
 * When this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.
 * This property requires setting the roleArn property on Input creation.
 * Not compatible with the inputSecurityGroups property.
 * @public
 */
export interface InputVpcRequest {
  /**
   * A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.
   * Requires subnetIds. If none are specified then the VPC default security group will be used.
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * A list of 2 VPC subnet IDs from the same VPC.
   * Subnet IDs must be mapped to two unique availability zones (AZ).
   * @public
   */
  SubnetIds: string[] | undefined;
}

/**
 * The name of the input
 * @public
 */
export interface CreateInputRequest {
  /**
   * Destination settings for PUSH type inputs.
   * @public
   */
  Destinations?: InputDestinationRequest[] | undefined;

  /**
   * Settings for the devices.
   * @public
   */
  InputDevices?: InputDeviceSettings[] | undefined;

  /**
   * A list of security groups referenced by IDs to attach to the input.
   * @public
   */
  InputSecurityGroups?: string[] | undefined;

  /**
   * A list of the MediaConnect Flows that you want to use in this input. You can specify as few as one
   * Flow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a
   * separate Availability Zone as this ensures your EML input is redundant to AZ issues.
   * @public
   */
  MediaConnectFlows?: MediaConnectFlowRequest[] | undefined;

  /**
   * Name of the input.
   * @public
   */
  Name?: string | undefined;

  /**
   * Unique identifier of the request to ensure the request is handled
   * exactly once in case of retries.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role this input assumes during and after creation.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The source URLs for a PULL-type input. Every PULL type input needs
   * exactly two source URLs for redundancy.
   * Only specify sources for PULL type Inputs. Leave Destinations empty.
   * @public
   */
  Sources?: InputSourceRequest[] | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The different types of inputs that AWS Elemental MediaLive supports.
   * @public
   */
  Type?: InputType | undefined;

  /**
   * Settings for a private VPC Input.
   * When this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.
   * This property requires setting the roleArn property on Input creation.
   * Not compatible with the inputSecurityGroups property.
   * @public
   */
  Vpc?: InputVpcRequest | undefined;

  /**
   * The settings associated with an SRT input.
   * @public
   */
  SrtSettings?: SrtSettingsRequest | undefined;

  /**
   * The location of this input. AWS, for an input existing in the AWS Cloud, On-Prem for
   * an input in a customer network.
   * @public
   */
  InputNetworkLocation?: InputNetworkLocation | undefined;

  /**
   * Multicast Input settings.
   * @public
   */
  MulticastSettings?: MulticastSettingsCreateRequest | undefined;

  /**
   * Include this parameter if the input is a SMPTE 2110 input, to identify the stream sources for this input.
   * @public
   */
  Smpte2110ReceiverGroupSettings?: Smpte2110ReceiverGroupSettings | undefined;

  /**
   * SDI Sources for this Input.
   * @public
   */
  SdiSources?: string[] | undefined;

  /**
   * This is the collection of settings that are used during the creation of a MediaConnect router input.
   * @public
   */
  RouterSettings?: RouterSettings | undefined;
}

/**
 * Placeholder documentation for CreateInputResponse
 * @public
 */
export interface CreateInputResponse {
  /**
   * Placeholder documentation for Input
   * @public
   */
  Input?: Input | undefined;
}

/**
 * The IPv4 CIDRs to whitelist for this Input Security Group
 * @public
 */
export interface CreateInputSecurityGroupRequest {
  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * List of IPv4 CIDR addresses to whitelist
   * @public
   */
  WhitelistRules?: InputWhitelistRuleCidr[] | undefined;
}

/**
 * Placeholder documentation for CreateInputSecurityGroupResponse
 * @public
 */
export interface CreateInputSecurityGroupResponse {
  /**
   * An Input Security Group
   * @public
   */
  SecurityGroup?: InputSecurityGroup | undefined;
}

/**
 * Contains configuration for a Multiplex event
 * @public
 */
export interface MultiplexSettings {
  /**
   * Maximum video buffer delay in milliseconds.
   * @public
   */
  MaximumVideoBufferDelayMilliseconds?: number | undefined;

  /**
   * Transport stream bit rate.
   * @public
   */
  TransportStreamBitrate: number | undefined;

  /**
   * Transport stream ID.
   * @public
   */
  TransportStreamId: number | undefined;

  /**
   * Transport stream reserved bit rate.
   * @public
   */
  TransportStreamReservedBitrate?: number | undefined;
}

/**
 * A request to create a multiplex.
 * @public
 */
export interface CreateMultiplexRequest {
  /**
   * A list of availability zones for the multiplex. You must specify exactly two.
   * @public
   */
  AvailabilityZones: string[] | undefined;

  /**
   * Configuration for a multiplex event.
   * @public
   */
  MultiplexSettings: MultiplexSettings | undefined;

  /**
   * Name of multiplex.
   * @public
   */
  Name: string | undefined;

  /**
   * Unique request ID. This prevents retries from creating multiple
   * resources.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * The multiplex object.
 * @public
 */
export interface Multiplex {
  /**
   * The unique arn of the multiplex.
   * @public
   */
  Arn?: string | undefined;

  /**
   * A list of availability zones for the multiplex.
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * A list of the multiplex output destinations.
   * @public
   */
  Destinations?: MultiplexOutputDestination[] | undefined;

  /**
   * The unique id of the multiplex.
   * @public
   */
  Id?: string | undefined;

  /**
   * Configuration for a multiplex event.
   * @public
   */
  MultiplexSettings?: MultiplexSettings | undefined;

  /**
   * The name of the multiplex.
   * @public
   */
  Name?: string | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The number of programs in the multiplex.
   * @public
   */
  ProgramCount?: number | undefined;

  /**
   * The current state of the multiplex.
   * @public
   */
  State?: MultiplexState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreateMultiplexResponse
 * @public
 */
export interface CreateMultiplexResponse {
  /**
   * The newly created multiplex.
   * @public
   */
  Multiplex?: Multiplex | undefined;
}

/**
 * Transport stream service descriptor configuration for the Multiplex program.
 * @public
 */
export interface MultiplexProgramServiceDescriptor {
  /**
   * Name of the provider.
   * @public
   */
  ProviderName: string | undefined;

  /**
   * Name of the service.
   * @public
   */
  ServiceName: string | undefined;
}

/**
 * Statmux rate control settings
 * @public
 */
export interface MultiplexStatmuxVideoSettings {
  /**
   * Maximum statmux bitrate.
   * @public
   */
  MaximumBitrate?: number | undefined;

  /**
   * Minimum statmux bitrate.
   * @public
   */
  MinimumBitrate?: number | undefined;

  /**
   * The purpose of the priority is to use a combination of the\nmultiplex rate control algorithm and the QVBR capability of the\nencoder to
   * prioritize the video quality of some channels in a\nmultiplex over others. Channels that have a higher priority will\nget higher video
   * quality at the expense of the video quality of\nother channels in the multiplex with lower priority.
   * @public
   */
  Priority?: number | undefined;
}

/**
 * The video configuration for each program in a multiplex.
 * @public
 */
export interface MultiplexVideoSettings {
  /**
   * The constant bitrate configuration for the video encode.
   * When this field is defined, StatmuxSettings must be undefined.
   * @public
   */
  ConstantBitrate?: number | undefined;

  /**
   * Statmux rate control settings.
   * When this field is defined, ConstantBitrate must be undefined.
   * @public
   */
  StatmuxSettings?: MultiplexStatmuxVideoSettings | undefined;
}

/**
 * Multiplex Program settings configuration.
 * @public
 */
export interface MultiplexProgramSettings {
  /**
   * Indicates which pipeline is preferred by the multiplex for program ingest.
   * @public
   */
  PreferredChannelPipeline?: PreferredChannelPipeline | undefined;

  /**
   * Unique program number.
   * @public
   */
  ProgramNumber: number | undefined;

  /**
   * Transport stream service descriptor configuration for the Multiplex program.
   * @public
   */
  ServiceDescriptor?: MultiplexProgramServiceDescriptor | undefined;

  /**
   * Program video settings configuration.
   * @public
   */
  VideoSettings?: MultiplexVideoSettings | undefined;
}

/**
 * A request to create a program in a multiplex.
 * @public
 */
export interface CreateMultiplexProgramRequest {
  /**
   * ID of the multiplex where the program is to be created.
   * @public
   */
  MultiplexId: string | undefined;

  /**
   * The settings for this multiplex program.
   * @public
   */
  MultiplexProgramSettings: MultiplexProgramSettings | undefined;

  /**
   * Name of multiplex program.
   * @public
   */
  ProgramName: string | undefined;

  /**
   * Unique request ID. This prevents retries from creating multiple
   * resources.
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * Packet identifiers map for a given Multiplex program.
 * @public
 */
export interface MultiplexProgramPacketIdentifiersMap {
  /**
   * Placeholder documentation for __listOf__integer
   * @public
   */
  AudioPids?: number[] | undefined;

  /**
   * Placeholder documentation for __listOf__integer
   * @public
   */
  DvbSubPids?: number[] | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  DvbTeletextPid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  EtvPlatformPid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  EtvSignalPid?: number | undefined;

  /**
   * Placeholder documentation for __listOf__integer
   * @public
   */
  KlvDataPids?: number[] | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  PcrPid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  PmtPid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  PrivateMetadataPid?: number | undefined;

  /**
   * Placeholder documentation for __listOf__integer
   * @public
   */
  Scte27Pids?: number[] | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  Scte35Pid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  TimedMetadataPid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  VideoPid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  AribCaptionsPid?: number | undefined;

  /**
   * Placeholder documentation for __listOf__integer
   * @public
   */
  DvbTeletextPids?: number[] | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  EcmPid?: number | undefined;

  /**
   * Placeholder documentation for __integer
   * @public
   */
  Smpte2038Pid?: number | undefined;
}

/**
 * The multiplex program object.
 * @public
 */
export interface MultiplexProgram {
  /**
   * The MediaLive channel associated with the program.
   * @public
   */
  ChannelId?: string | undefined;

  /**
   * The settings for this multiplex program.
   * @public
   */
  MultiplexProgramSettings?: MultiplexProgramSettings | undefined;

  /**
   * The packet identifier map for this multiplex program.
   * @public
   */
  PacketIdentifiersMap?: MultiplexProgramPacketIdentifiersMap | undefined;

  /**
   * Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex
   * pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel
   * pipelines is ever active at one time.
   * @public
   */
  PipelineDetails?: MultiplexProgramPipelineDetail[] | undefined;

  /**
   * The name of the multiplex program.
   * @public
   */
  ProgramName?: string | undefined;
}

/**
 * Placeholder documentation for CreateMultiplexProgramResponse
 * @public
 */
export interface CreateMultiplexProgramResponse {
  /**
   * The newly created multiplex program.
   * @public
   */
  MultiplexProgram?: MultiplexProgram | undefined;
}

/**
 * A request to create a Network.
 * @public
 */
export interface CreateNetworkRequest {
  /**
   * An array of IpPoolCreateRequests that identify a collection of IP addresses in your network that you want to reserve for use in
   * MediaLive Anywhere. MediaLiveAnywhere uses these IP addresses for Push inputs (in both Bridge and NATnetworks) and for output
   * destinations (only in Bridge networks). EachIpPoolUpdateRequest specifies one CIDR block.
   * @public
   */
  IpPools?: IpPoolCreateRequest[] | undefined;

  /**
   * Specify a name that is unique in the AWS account. We recommend that you assign a name that hints at the type of traffic on the network.
   * Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * An array of routes that MediaLive Anywhere needs to know about in order to route encoding traffic.
   * @public
   */
  Routes?: RouteCreateRequest[] | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreateNetworkResponse
 * @public
 */
export interface CreateNetworkResponse {
  /**
   * The ARN of this Network. It is automatically assigned when the Network is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__string
   * @public
   */
  AssociatedClusterIds?: string[] | undefined;

  /**
   * The ID of the Network. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * An array of IpPools in your organization's network that identify a collection of IP addresses in this network that are reserved for use
   * in MediaLive Anywhere. MediaLive Anywhere uses these IP addresses for Push inputs (in both Bridge and NAT networks) and for output
   * destinations (only in Bridge networks). Each IpPool specifies one CIDR block.
   * @public
   */
  IpPools?: IpPool[] | undefined;

  /**
   * The name that you specified for the Network.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array of routes that MediaLive Anywhere needs to know about in order to route encoding traffic.
   * @public
   */
  Routes?: Route[] | undefined;

  /**
   * The current state of the Network. Only MediaLive Anywhere can change the state.
   * @public
   */
  State?: NetworkState | undefined;
}

/**
 * A request to create a node
 * @public
 */
export interface CreateNodeRequest {
  /**
   * The ID of the cluster.
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The user-specified name of the Node to be created.
   * @public
   */
  Name?: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  NodeInterfaceMappings?: NodeInterfaceMappingCreateRequest[] | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The initial role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a redundant Node
   * and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreateNodeResponse
 * @public
 */
export interface CreateNodeResponse {
  /**
   * The ARN of the Node. It is automatically assigned when the Node is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * An array of IDs. Each ID is one ChannelPlacementGroup that is associated with this Node. Empty if the Node is not yet associated with
   * any groups.
   * @public
   */
  ChannelPlacementGroups?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The current connection state of the Node.
   * @public
   */
  ConnectionState?: NodeConnectionState | undefined;

  /**
   * The unique ID of the Node. Unique in the Cluster. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the EC2 instance hosting the Node.
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * The name that you specified for the Node.
   * @public
   */
  Name?: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  NodeInterfaceMappings?: NodeInterfaceMapping[] | undefined;

  /**
   * The initial role current role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a
   * redundant Node and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;

  /**
   * The current state of the Node.
   * @public
   */
  State?: NodeState | undefined;

  /**
   * An array of SDI source mappings. Each mapping connects one logical SdiSource to the physical SDI card and port that the physical SDI
   * source uses.
   * @public
   */
  SdiSourceMappings?: SdiSourceMapping[] | undefined;
}

/**
 * A request to create a new node registration script.
 * @public
 */
export interface CreateNodeRegistrationScriptRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * If you're generating a re-registration script for an already existing node, this is where you provide the id.
   * @public
   */
  Id?: string | undefined;

  /**
   * Specify a pattern for MediaLive Anywhere to use to assign a name to each Node in the Cluster. The pattern can include the variables $hn
   * (hostname of the node hardware) and $ts for the date and time that the Node is created, in UTC (for example, 2024-08-20T23:35:12Z).
   * @public
   */
  Name?: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  NodeInterfaceMappings?: NodeInterfaceMapping[] | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * The initial role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a redundant Node
   * and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;
}

/**
 * Placeholder documentation for CreateNodeRegistrationScriptResponse
 * @public
 */
export interface CreateNodeRegistrationScriptResponse {
  /**
   * A script that can be run on a Bring Your Own Device Elemental Anywhere system to create a node in a cluster.
   * @public
   */
  NodeRegistrationScript?: string | undefined;
}

/**
 * A request to create a partner input
 * @public
 */
export interface CreatePartnerInputRequest {
  /**
   * Unique ID of the input.
   * @public
   */
  InputId: string | undefined;

  /**
   * Unique identifier of the request to ensure the request is handled
   * exactly once in case of retries.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreatePartnerInputResponse
 * @public
 */
export interface CreatePartnerInputResponse {
  /**
   * Placeholder documentation for Input
   * @public
   */
  Input?: Input | undefined;
}

/**
 * A request to create a SdiSource.
 * @public
 */
export interface CreateSdiSourceRequest {
  /**
   * Applies only if the type is QUAD. Specify the mode for handling the quad-link signal: QUADRANT or INTERLEAVE.
   * @public
   */
  Mode?: SdiSourceMode | undefined;

  /**
   * Specify a name that is unique in the AWS account. We recommend you assign a name that describes the source, for example
   * curling-cameraA. Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Specify the  type of the SDI source: SINGLE: The source  is a single-link source. QUAD: The source  is one part of a quad-link source.
   * @public
   */
  Type?: SdiSourceType | undefined;
}

/**
 * Used in CreateSdiSourceResponse, DeleteSdiSourceResponse, DescribeSdiSourceResponse, ListSdiSourcesResponse, UpdateSdiSourceResponse
 * @public
 */
export interface SdiSource {
  /**
   * The ARN of this SdiSource. It is automatically assigned when the SdiSource is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * The ID of the SdiSource. Unique in the AWS account.The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The list of inputs that are currently using this SDI source. This list will be empty if the SdiSource has just been deleted.
   * @public
   */
  Inputs?: string[] | undefined;

  /**
   * Applies only if the type is QUAD. The mode for handling the quad-link signal QUADRANT or INTERLEAVE.
   * @public
   */
  Mode?: SdiSourceMode | undefined;

  /**
   * The name of the SdiSource.
   * @public
   */
  Name?: string | undefined;

  /**
   * Specifies whether the SDI source is attached to an SDI input (IN_USE) or not (IDLE).
   * @public
   */
  State?: SdiSourceState | undefined;

  /**
   * Used in SdiSource, CreateSdiSourceRequest, UpdateSdiSourceRequest.
   * @public
   */
  Type?: SdiSourceType | undefined;
}

/**
 * Placeholder documentation for CreateSdiSourceResponse
 * @public
 */
export interface CreateSdiSourceResponse {
  /**
   * Settings for the SDI source.
   * @public
   */
  SdiSource?: SdiSource | undefined;
}

/**
 * Placeholder documentation for CreateSignalMapRequest
 * @public
 */
export interface CreateSignalMapRequest {
  /**
   * Placeholder documentation for __listOf__stringPatternS
   * @public
   */
  CloudWatchAlarmTemplateGroupIdentifiers?: string[] | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A top-level supported AWS resource ARN to discovery a signal map from.
   * @public
   */
  DiscoveryEntryPointArn: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringPatternS
   * @public
   */
  EventBridgeRuleTemplateGroupIdentifiers?: string[] | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   * @public
   */
  RequestId?: string | undefined;
}

/**
 * An AWS resource used in media workflows.
 * @public
 */
export interface MediaResource {
  /**
   * Placeholder documentation for __listOfMediaResourceNeighbor
   * @public
   */
  Destinations?: MediaResourceNeighbor[] | undefined;

  /**
   * The logical name of an AWS media resource.
   * @public
   */
  Name?: string | undefined;

  /**
   * Placeholder documentation for __listOfMediaResourceNeighbor
   * @public
   */
  Sources?: MediaResourceNeighbor[] | undefined;
}

/**
 * Represents the latest successful monitor deployment of a signal map.
 * @public
 */
export interface SuccessfulMonitorDeployment {
  /**
   * URI associated with a signal map's monitor deployment.
   * @public
   */
  DetailsUri: string | undefined;

  /**
   * A signal map's monitor deployment status.
   * @public
   */
  Status: SignalMapMonitorDeploymentStatus | undefined;
}

/**
 * Represents the latest monitor deployment of a signal map.
 * @public
 */
export interface MonitorDeployment {
  /**
   * URI associated with a signal map's monitor deployment.
   * @public
   */
  DetailsUri?: string | undefined;

  /**
   * Error message associated with a failed monitor deployment of a signal map.
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * A signal map's monitor deployment status.
   * @public
   */
  Status: SignalMapMonitorDeploymentStatus | undefined;
}

/**
 * Placeholder documentation for CreateSignalMapResponse
 * @public
 */
export interface CreateSignalMapResponse {
  /**
   * A signal map's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  CloudWatchAlarmTemplateGroupIds?: string[] | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A top-level supported AWS resource ARN to discovery a signal map from.
   * @public
   */
  DiscoveryEntryPointArn?: string | undefined;

  /**
   * Error message associated with a failed creation or failed update attempt of a signal map.
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  EventBridgeRuleTemplateGroupIds?: string[] | undefined;

  /**
   * A map representing an incomplete AWS media workflow as a graph.
   * @public
   */
  FailedMediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * A signal map's id.
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  LastDiscoveredAt?: Date | undefined;

  /**
   * Represents the latest successful monitor deployment of a signal map.
   * @public
   */
  LastSuccessfulMonitorDeployment?: SuccessfulMonitorDeployment | undefined;

  /**
   * A map representing an AWS media workflow as a graph.
   * @public
   */
  MediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * If true, there are pending monitor changes for this signal map that can be deployed.
   * @public
   */
  MonitorChangesPendingDeployment?: boolean | undefined;

  /**
   * Represents the latest monitor deployment of a signal map.
   * @public
   */
  MonitorDeployment?: MonitorDeployment | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * A signal map's current status which is dependent on its lifecycle actions or associated jobs.
   * @public
   */
  Status?: SignalMapStatus | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for CreateTagsRequest
 * @public
 */
export interface CreateTagsRequest {
  /**
   * Placeholder documentation for __string
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * Placeholder documentation for Tags
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for DeleteChannelRequest
 * @public
 */
export interface DeleteChannelRequest {
  /**
   * Unique ID of the channel.
   * @public
   */
  ChannelId: string | undefined;
}

/**
 * Placeholder documentation for DeleteChannelResponse
 * @public
 */
export interface DeleteChannelResponse {
  /**
   * The unique arn of the channel.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.
   * @public
   */
  ChannelClass?: ChannelClass | undefined;

  /**
   * A list of destinations of the channel. For UDP outputs, there is one
   * destination per output. For other types (HLS, for example), there is
   * one destination per packager.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * The endpoints where outgoing connections initiate from
   * @public
   */
  EgressEndpoints?: ChannelEgressEndpoint[] | undefined;

  /**
   * Encoder Settings
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * The unique id of the channel.
   * @public
   */
  Id?: string | undefined;

  /**
   * List of input attachments for channel.
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level being written to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceStatus | undefined;

  /**
   * The name of the channel. (user-mutable)
   * @public
   */
  Name?: string | undefined;

  /**
   * Runtime details for the pipelines of a running channel.
   * @public
   */
  PipelineDetails?: PipelineDetail[] | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role assumed when running the Channel.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Placeholder documentation for ChannelState
   * @public
   */
  State?: ChannelState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Settings for VPC output
   * @public
   */
  Vpc?: VpcOutputSettingsDescription | undefined;

  /**
   * Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: DescribeAnywhereSettings | undefined;

  /**
   * Requested engine version for this channel.
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionResponse | undefined;

  /**
   * Linked Channel Settings for this channel.
   * @public
   */
  LinkedChannelSettings?: DescribeLinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: DescribeInferenceSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. This field is present only on a channel that ingests JPEG XS video in an
   * MPEG-2 transport stream. Such a channel uses this specification instead of inputSpecification, and every input attached to it is a
   * MEDIACONNECT or MEDIACONNECT_ROUTER input.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for DeleteChannelPlacementGroupRequest
 * @public
 */
export interface DeleteChannelPlacementGroupRequest {
  /**
   * The ID of the channel placement group.
   * @public
   */
  ChannelPlacementGroupId: string | undefined;

  /**
   * The ID of the cluster.
   * @public
   */
  ClusterId: string | undefined;
}

/**
 * Placeholder documentation for DeleteChannelPlacementGroupResponse
 * @public
 */
export interface DeleteChannelPlacementGroupResponse {
  /**
   * The ARN of this ChannelPlacementGroup. It is automatically assigned when the ChannelPlacementGroup is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Used in ListChannelPlacementGroupsResult
   * @public
   */
  Channels?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The ID of the ChannelPlacementGroup. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The name that you specified for the ChannelPlacementGroup.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array with one item, which is the single Node that is associated with the ChannelPlacementGroup.
   * @public
   */
  Nodes?: string[] | undefined;

  /**
   * The current state of the ChannelPlacementGroup.
   * @public
   */
  State?: ChannelPlacementGroupState | undefined;
}

/**
 * Placeholder documentation for DeleteCloudWatchAlarmTemplateRequest
 * @public
 */
export interface DeleteCloudWatchAlarmTemplateRequest {
  /**
   * A cloudwatch alarm template's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for DeleteCloudWatchAlarmTemplateGroupRequest
 * @public
 */
export interface DeleteCloudWatchAlarmTemplateGroupRequest {
  /**
   * A cloudwatch alarm template group's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for DeleteClusterRequest
 * @public
 */
export interface DeleteClusterRequest {
  /**
   * The ID of the cluster.
   * @public
   */
  ClusterId: string | undefined;
}

/**
 * Placeholder documentation for DeleteClusterResponse
 * @public
 */
export interface DeleteClusterResponse {
  /**
   * The ARN of this Cluster. It is automatically assigned when the Cluster is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__string
   * @public
   */
  ChannelIds?: string[] | undefined;

  /**
   * The hardware type for the Cluster
   * @public
   */
  ClusterType?: ClusterType | undefined;

  /**
   * The ID of the  Cluster. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the IAM role for the Node in this Cluster. Any Nodes that are associated with this Cluster assume this role. The role gives
   * permissions to the operations that you expect these Node to perform.
   * @public
   */
  InstanceRoleArn?: string | undefined;

  /**
   * The name that you specified for the Cluster.
   * @public
   */
  Name?: string | undefined;

  /**
   * Network settings that connect the Nodes in the Cluster to one or more of the Networks that the Cluster is associated with.
   * @public
   */
  NetworkSettings?: ClusterNetworkSettings | undefined;

  /**
   * The current state of the Cluster.
   * @public
   */
  State?: ClusterState | undefined;
}

/**
 * Placeholder documentation for DeleteEventBridgeRuleTemplateRequest
 * @public
 */
export interface DeleteEventBridgeRuleTemplateRequest {
  /**
   * An eventbridge rule template's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for DeleteEventBridgeRuleTemplateGroupRequest
 * @public
 */
export interface DeleteEventBridgeRuleTemplateGroupRequest {
  /**
   * An eventbridge rule template group's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for DeleteInputRequest
 * @public
 */
export interface DeleteInputRequest {
  /**
   * Unique ID of the input
   * @public
   */
  InputId: string | undefined;
}

/**
 * Placeholder documentation for DeleteInputResponse
 * @public
 */
export interface DeleteInputResponse {}

/**
 * Placeholder documentation for DeleteInputSecurityGroupRequest
 * @public
 */
export interface DeleteInputSecurityGroupRequest {
  /**
   * The Input Security Group to delete
   * @public
   */
  InputSecurityGroupId: string | undefined;
}

/**
 * Placeholder documentation for DeleteInputSecurityGroupResponse
 * @public
 */
export interface DeleteInputSecurityGroupResponse {}

/**
 * Placeholder documentation for DeleteMultiplexRequest
 * @public
 */
export interface DeleteMultiplexRequest {
  /**
   * The ID of the multiplex.
   * @public
   */
  MultiplexId: string | undefined;
}

/**
 * Placeholder documentation for DeleteMultiplexResponse
 * @public
 */
export interface DeleteMultiplexResponse {
  /**
   * The unique arn of the multiplex.
   * @public
   */
  Arn?: string | undefined;

  /**
   * A list of availability zones for the multiplex.
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * A list of the multiplex output destinations.
   * @public
   */
  Destinations?: MultiplexOutputDestination[] | undefined;

  /**
   * The unique id of the multiplex.
   * @public
   */
  Id?: string | undefined;

  /**
   * Configuration for a multiplex event.
   * @public
   */
  MultiplexSettings?: MultiplexSettings | undefined;

  /**
   * The name of the multiplex.
   * @public
   */
  Name?: string | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The number of programs in the multiplex.
   * @public
   */
  ProgramCount?: number | undefined;

  /**
   * The current state of the multiplex.
   * @public
   */
  State?: MultiplexState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for DeleteMultiplexProgramRequest
 * @public
 */
export interface DeleteMultiplexProgramRequest {
  /**
   * The ID of the multiplex that the program belongs to.
   * @public
   */
  MultiplexId: string | undefined;

  /**
   * The multiplex program name.
   * @public
   */
  ProgramName: string | undefined;
}

/**
 * Placeholder documentation for DeleteMultiplexProgramResponse
 * @public
 */
export interface DeleteMultiplexProgramResponse {
  /**
   * The MediaLive channel associated with the program.
   * @public
   */
  ChannelId?: string | undefined;

  /**
   * The settings for this multiplex program.
   * @public
   */
  MultiplexProgramSettings?: MultiplexProgramSettings | undefined;

  /**
   * The packet identifier map for this multiplex program.
   * @public
   */
  PacketIdentifiersMap?: MultiplexProgramPacketIdentifiersMap | undefined;

  /**
   * Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex
   * pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel
   * pipelines is ever active at one time.
   * @public
   */
  PipelineDetails?: MultiplexProgramPipelineDetail[] | undefined;

  /**
   * The name of the multiplex program.
   * @public
   */
  ProgramName?: string | undefined;
}

/**
 * Placeholder documentation for DeleteNetworkRequest
 * @public
 */
export interface DeleteNetworkRequest {
  /**
   * The ID of the network.
   * @public
   */
  NetworkId: string | undefined;
}

/**
 * Placeholder documentation for DeleteNetworkResponse
 * @public
 */
export interface DeleteNetworkResponse {
  /**
   * The ARN of this Network. It is automatically assigned when the Network is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__string
   * @public
   */
  AssociatedClusterIds?: string[] | undefined;

  /**
   * The ID of the Network. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * An array of IpPools in your organization's network that identify a collection of IP addresses in this network that are reserved for use
   * in MediaLive Anywhere. MediaLive Anywhere uses these IP addresses for Push inputs (in both Bridge and NAT networks) and for output
   * destinations (only in Bridge networks). Each IpPool specifies one CIDR block.
   * @public
   */
  IpPools?: IpPool[] | undefined;

  /**
   * The name that you specified for the Network.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array of routes that MediaLive Anywhere needs to know about in order to route encoding traffic.
   * @public
   */
  Routes?: Route[] | undefined;

  /**
   * The current state of the Network. Only MediaLive Anywhere can change the state.
   * @public
   */
  State?: NetworkState | undefined;
}

/**
 * Placeholder documentation for DeleteNodeRequest
 * @public
 */
export interface DeleteNodeRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The ID of the node.
   * @public
   */
  NodeId: string | undefined;
}

/**
 * Placeholder documentation for DeleteNodeResponse
 * @public
 */
export interface DeleteNodeResponse {
  /**
   * The ARN of the Node. It is automatically assigned when the Node is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * An array of IDs. Each ID is one ChannelPlacementGroup that is associated with this Node. Empty if the Node is not yet associated with
   * any groups.
   * @public
   */
  ChannelPlacementGroups?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The current connection state of the Node.
   * @public
   */
  ConnectionState?: NodeConnectionState | undefined;

  /**
   * The unique ID of the Node. Unique in the Cluster. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the EC2 instance hosting the Node.
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * The name that you specified for the Node.
   * @public
   */
  Name?: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  NodeInterfaceMappings?: NodeInterfaceMapping[] | undefined;

  /**
   * The initial role current role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a
   * redundant Node and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;

  /**
   * The current state of the Node.
   * @public
   */
  State?: NodeState | undefined;

  /**
   * An array of SDI source mappings. Each mapping connects one logical SdiSource to the physical SDI card and port that the physical SDI
   * source uses.
   * @public
   */
  SdiSourceMappings?: SdiSourceMapping[] | undefined;
}

/**
 * Placeholder documentation for DeleteReservationRequest
 * @public
 */
export interface DeleteReservationRequest {
  /**
   * Unique reservation ID, e.g. '1234567'
   * @public
   */
  ReservationId: string | undefined;
}

/**
 * Placeholder documentation for DeleteReservationResponse
 * @public
 */
export interface DeleteReservationResponse {
  /**
   * Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'
   * @public
   */
  Arn?: string | undefined;

  /**
   * Number of reserved resources
   * @public
   */
  Count?: number | undefined;

  /**
   * Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * Lease duration, e.g. '12'
   * @public
   */
  Duration?: number | undefined;

  /**
   * Units for duration, e.g. 'MONTHS'
   * @public
   */
  DurationUnits?: OfferingDurationUnits | undefined;

  /**
   * Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'
   * @public
   */
  End?: string | undefined;

  /**
   * One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering
   * @public
   */
  FixedPrice?: number | undefined;

  /**
   * User specified reservation name
   * @public
   */
  Name?: string | undefined;

  /**
   * Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'
   * @public
   */
  OfferingDescription?: string | undefined;

  /**
   * Unique offering ID, e.g. '87654321'
   * @public
   */
  OfferingId?: string | undefined;

  /**
   * Offering type, e.g. 'NO_UPFRONT'
   * @public
   */
  OfferingType?: OfferingType | undefined;

  /**
   * AWS region, e.g. 'us-west-2'
   * @public
   */
  Region?: string | undefined;

  /**
   * Renewal settings for the reservation
   * @public
   */
  RenewalSettings?: RenewalSettings | undefined;

  /**
   * Unique reservation ID, e.g. '1234567'
   * @public
   */
  ReservationId?: string | undefined;

  /**
   * Resource configuration details
   * @public
   */
  ResourceSpecification?: ReservationResourceSpecification | undefined;

  /**
   * Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'
   * @public
   */
  Start?: string | undefined;

  /**
   * Current state of reservation, e.g. 'ACTIVE'
   * @public
   */
  State?: ReservationState | undefined;

  /**
   * A collection of key-value pairs
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Recurring usage charge for each reserved resource, e.g. '157.0'
   * @public
   */
  UsagePrice?: number | undefined;
}

/**
 * Placeholder documentation for DeleteScheduleRequest
 * @public
 */
export interface DeleteScheduleRequest {
  /**
   * Id of the channel whose schedule is being deleted.
   * @public
   */
  ChannelId: string | undefined;
}

/**
 * Placeholder documentation for DeleteScheduleResponse
 * @public
 */
export interface DeleteScheduleResponse {}

/**
 * Placeholder documentation for DeleteSdiSourceRequest
 * @public
 */
export interface DeleteSdiSourceRequest {
  /**
   * The ID of the SdiSource.
   * @public
   */
  SdiSourceId: string | undefined;
}

/**
 * Placeholder documentation for DeleteSdiSourceResponse
 * @public
 */
export interface DeleteSdiSourceResponse {
  /**
   * Settings for the SDI source.
   * @public
   */
  SdiSource?: SdiSource | undefined;
}

/**
 * Placeholder documentation for DeleteSignalMapRequest
 * @public
 */
export interface DeleteSignalMapRequest {
  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for DeleteTagsRequest
 * @public
 */
export interface DeleteTagsRequest {
  /**
   * Placeholder documentation for __string
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * An array of tag keys to delete
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * Placeholder documentation for DescribeAccountConfigurationRequest
 * @public
 */
export interface DescribeAccountConfigurationRequest {}

/**
 * Placeholder documentation for DescribeAccountConfigurationResponse
 * @public
 */
export interface DescribeAccountConfigurationResponse {
  /**
   * Placeholder documentation for AccountConfiguration
   * @public
   */
  AccountConfiguration?: AccountConfiguration | undefined;
}

/**
 * Placeholder documentation for DescribeChannelRequest
 * @public
 */
export interface DescribeChannelRequest {
  /**
   * channel ID
   * @public
   */
  ChannelId: string | undefined;
}

/**
 * Placeholder documentation for DescribeChannelResponse
 * @public
 */
export interface DescribeChannelResponse {
  /**
   * The unique arn of the channel.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.
   * @public
   */
  ChannelClass?: ChannelClass | undefined;

  /**
   * A list of destinations of the channel. For UDP outputs, there is one
   * destination per output. For other types (HLS, for example), there is
   * one destination per packager.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * The endpoints where outgoing connections initiate from
   * @public
   */
  EgressEndpoints?: ChannelEgressEndpoint[] | undefined;

  /**
   * Encoder Settings
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * The unique id of the channel.
   * @public
   */
  Id?: string | undefined;

  /**
   * List of input attachments for channel.
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level being written to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceStatus | undefined;

  /**
   * The name of the channel. (user-mutable)
   * @public
   */
  Name?: string | undefined;

  /**
   * Runtime details for the pipelines of a running channel.
   * @public
   */
  PipelineDetails?: PipelineDetail[] | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role assumed when running the Channel.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Placeholder documentation for ChannelState
   * @public
   */
  State?: ChannelState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Settings for VPC output
   * @public
   */
  Vpc?: VpcOutputSettingsDescription | undefined;

  /**
   * Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: DescribeAnywhereSettings | undefined;

  /**
   * Requested engine version for this channel.
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionResponse | undefined;

  /**
   * Linked Channel Settings for this channel.
   * @public
   */
  LinkedChannelSettings?: DescribeLinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: DescribeInferenceSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. This field is present only on a channel that ingests JPEG XS video in an
   * MPEG-2 transport stream. Such a channel uses this specification instead of inputSpecification, and every input attached to it is a
   * MEDIACONNECT or MEDIACONNECT_ROUTER input.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for DescribeChannelPlacementGroupRequest
 * @public
 */
export interface DescribeChannelPlacementGroupRequest {
  /**
   * The ID of the channel placement group.
   * @public
   */
  ChannelPlacementGroupId: string | undefined;

  /**
   * The ID of the cluster.
   * @public
   */
  ClusterId: string | undefined;
}

/**
 * Placeholder documentation for DescribeChannelPlacementGroupResponse
 * @public
 */
export interface DescribeChannelPlacementGroupResponse {
  /**
   * The ARN of this ChannelPlacementGroup. It is automatically assigned when the ChannelPlacementGroup is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Used in ListChannelPlacementGroupsResult
   * @public
   */
  Channels?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The ID of the ChannelPlacementGroup. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The name that you specified for the ChannelPlacementGroup.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array with one item, which is the single Node that is associated with the ChannelPlacementGroup.
   * @public
   */
  Nodes?: string[] | undefined;

  /**
   * The current state of the ChannelPlacementGroup.
   * @public
   */
  State?: ChannelPlacementGroupState | undefined;
}

/**
 * Placeholder documentation for DescribeClusterRequest
 * @public
 */
export interface DescribeClusterRequest {
  /**
   * The ID of the cluster.
   * @public
   */
  ClusterId: string | undefined;
}

/**
 * Placeholder documentation for DescribeClusterResponse
 * @public
 */
export interface DescribeClusterResponse {
  /**
   * The ARN of this Cluster. It is automatically assigned when the Cluster is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__string
   * @public
   */
  ChannelIds?: string[] | undefined;

  /**
   * The hardware type for the Cluster
   * @public
   */
  ClusterType?: ClusterType | undefined;

  /**
   * The ID of the  Cluster. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the IAM role for the Node in this Cluster. Any Nodes that are associated with this Cluster assume this role. The role gives
   * permissions to the operations that you expect these Node to perform.
   * @public
   */
  InstanceRoleArn?: string | undefined;

  /**
   * The name that you specified for the Cluster.
   * @public
   */
  Name?: string | undefined;

  /**
   * Network settings that connect the Nodes in the Cluster to one or more of the Networks that the Cluster is associated with.
   * @public
   */
  NetworkSettings?: ClusterNetworkSettings | undefined;

  /**
   * The current state of the Cluster.
   * @public
   */
  State?: ClusterState | undefined;
}

/**
 * Placeholder documentation for DescribeInputRequest
 * @public
 */
export interface DescribeInputRequest {
  /**
   * Unique ID of the input
   * @public
   */
  InputId: string | undefined;
}

/**
 * Placeholder documentation for DescribeInputResponse
 * @public
 */
export interface DescribeInputResponse {
  /**
   * The Unique ARN of the input (generated, immutable).
   * @public
   */
  Arn?: string | undefined;

  /**
   * A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).
   * @public
   */
  AttachedChannels?: string[] | undefined;

  /**
   * A list of the destinations of the input (PUSH-type).
   * @public
   */
  Destinations?: InputDestination[] | undefined;

  /**
   * The generated ID of the input (unique for user account, immutable).
   * @public
   */
  Id?: string | undefined;

  /**
   * STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested.
   * If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first
   * source fails.
   * SINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also SINGLE_PIPELINE, this value is valid. If
   * the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.
   * @public
   */
  InputClass?: InputClass | undefined;

  /**
   * Settings for the input devices.
   * @public
   */
  InputDevices?: InputDeviceSettings[] | undefined;

  /**
   * A list of IDs for all Inputs which are partners of this one.
   * @public
   */
  InputPartnerIds?: string[] | undefined;

  /**
   * Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes
   * during input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.
   * @public
   */
  InputSourceType?: InputSourceType | undefined;

  /**
   * A list of MediaConnect Flows for this input.
   * @public
   */
  MediaConnectFlows?: MediaConnectFlow[] | undefined;

  /**
   * The user-assigned name (This is a mutable value).
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role this input assumes during and after creation.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the input.
   * @public
   */
  SecurityGroups?: string[] | undefined;

  /**
   * A list of the sources of the input (PULL-type).
   * @public
   */
  Sources?: InputSource[] | undefined;

  /**
   * Placeholder documentation for InputState
   * @public
   */
  State?: InputState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The different types of inputs that AWS Elemental MediaLive supports.
   * @public
   */
  Type?: InputType | undefined;

  /**
   * The settings associated with an SRT input.
   * @public
   */
  SrtSettings?: SrtSettings | undefined;

  /**
   * The location of this input. AWS, for an input existing in the AWS Cloud, On-Prem for
   * an input in a customer network.
   * @public
   */
  InputNetworkLocation?: InputNetworkLocation | undefined;

  /**
   * Multicast Input settings.
   * @public
   */
  MulticastSettings?: MulticastSettings | undefined;

  /**
   * Include this parameter if the input is a SMPTE 2110 input, to identify the stream sources for this input.
   * @public
   */
  Smpte2110ReceiverGroupSettings?: Smpte2110ReceiverGroupSettings | undefined;

  /**
   * SDI Sources for this Input.
   * @public
   */
  SdiSources?: string[] | undefined;

  /**
   * Information about any MediaConnect router association with this input.
   * @public
   */
  RouterSettings?: RouterInputSettings | undefined;
}

/**
 * Placeholder documentation for DescribeInputDeviceRequest
 * @public
 */
export interface DescribeInputDeviceRequest {
  /**
   * The unique ID of this input device. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for DescribeInputDeviceResponse
 * @public
 */
export interface DescribeInputDeviceResponse {
  /**
   * The unique ARN of the input device.
   * @public
   */
  Arn?: string | undefined;

  /**
   * The state of the connection between the input device and AWS.
   * @public
   */
  ConnectionState?: InputDeviceConnectionState | undefined;

  /**
   * The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the
   * maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device
   * has updated its configuration. SYNCING means that it has not updated its configuration.
   * @public
   */
  DeviceSettingsSyncState?: DeviceSettingsSyncState | undefined;

  /**
   * The status of software on the input device.
   * @public
   */
  DeviceUpdateStatus?: DeviceUpdateStatus | undefined;

  /**
   * Settings that describe an input device that is type HD.
   * @public
   */
  HdDeviceSettings?: InputDeviceHdSettings | undefined;

  /**
   * The unique ID of the input device.
   * @public
   */
  Id?: string | undefined;

  /**
   * The network MAC address of the input device.
   * @public
   */
  MacAddress?: string | undefined;

  /**
   * A name that you specify for the input device.
   * @public
   */
  Name?: string | undefined;

  /**
   * The network settings for the input device.
   * @public
   */
  NetworkSettings?: InputDeviceNetworkSettings | undefined;

  /**
   * The unique serial number of the input device.
   * @public
   */
  SerialNumber?: string | undefined;

  /**
   * The type of the input device.
   * @public
   */
  Type?: InputDeviceType | undefined;

  /**
   * Settings that describe an input device that is type UHD.
   * @public
   */
  UhdDeviceSettings?: InputDeviceUhdSettings | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The Availability Zone associated with this input device.
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * An array of the ARNs for the MediaLive inputs attached to the device. Returned only if the outputType is MEDIALIVE_INPUT.
   * @public
   */
  MedialiveInputArns?: string[] | undefined;

  /**
   * The output attachment type of the input device. Specifies MEDIACONNECT_FLOW if this device is the source for a MediaConnect flow.
   * Specifies MEDIALIVE_INPUT if this device is the source for a MediaLive input.
   * @public
   */
  OutputType?: InputDeviceOutputType | undefined;
}

/**
 * Placeholder documentation for DescribeInputDeviceThumbnailRequest
 * @public
 */
export interface DescribeInputDeviceThumbnailRequest {
  /**
   * The unique ID of this input device. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;

  /**
   * The HTTP Accept header. Indicates the requested type for the thumbnail.
   * @public
   */
  Accept: AcceptHeader | undefined;
}

/**
 * Placeholder documentation for DescribeInputDeviceThumbnailResponse
 * @public
 */
export interface DescribeInputDeviceThumbnailResponse {
  /**
   * The binary data for the thumbnail that the Link device has most recently sent to MediaLive.
   * @public
   */
  Body?: StreamingBlobTypes | undefined;

  /**
   * Specifies the media type of the thumbnail.
   * @public
   */
  ContentType?: ContentType | undefined;

  /**
   * The length of the content.
   * @public
   */
  ContentLength?: number | undefined;

  /**
   * The unique, cacheable version of this thumbnail.
   * @public
   */
  ETag?: string | undefined;

  /**
   * The date and time the thumbnail was last updated at the device.
   * @public
   */
  LastModified?: Date | undefined;
}

/**
 * Placeholder documentation for DescribeInputSecurityGroupRequest
 * @public
 */
export interface DescribeInputSecurityGroupRequest {
  /**
   * The id of the Input Security Group to describe
   * @public
   */
  InputSecurityGroupId: string | undefined;
}

/**
 * Placeholder documentation for DescribeInputSecurityGroupResponse
 * @public
 */
export interface DescribeInputSecurityGroupResponse {
  /**
   * Unique ARN of Input Security Group
   * @public
   */
  Arn?: string | undefined;

  /**
   * The Id of the Input Security Group
   * @public
   */
  Id?: string | undefined;

  /**
   * The list of inputs currently using this Input Security Group.
   * @public
   */
  Inputs?: string[] | undefined;

  /**
   * The current state of the Input Security Group.
   * @public
   */
  State?: InputSecurityGroupState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Whitelist rules and their sync status
   * @public
   */
  WhitelistRules?: InputWhitelistRule[] | undefined;

  /**
   * The list of channels currently using this Input Security Group as their channel security group.
   * @public
   */
  Channels?: string[] | undefined;
}

/**
 * Placeholder documentation for DescribeMultiplexRequest
 * @public
 */
export interface DescribeMultiplexRequest {
  /**
   * The ID of the multiplex.
   * @public
   */
  MultiplexId: string | undefined;
}

/**
 * Placeholder documentation for DescribeMultiplexResponse
 * @public
 */
export interface DescribeMultiplexResponse {
  /**
   * The unique arn of the multiplex.
   * @public
   */
  Arn?: string | undefined;

  /**
   * A list of availability zones for the multiplex.
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * A list of the multiplex output destinations.
   * @public
   */
  Destinations?: MultiplexOutputDestination[] | undefined;

  /**
   * The unique id of the multiplex.
   * @public
   */
  Id?: string | undefined;

  /**
   * Configuration for a multiplex event.
   * @public
   */
  MultiplexSettings?: MultiplexSettings | undefined;

  /**
   * The name of the multiplex.
   * @public
   */
  Name?: string | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The number of programs in the multiplex.
   * @public
   */
  ProgramCount?: number | undefined;

  /**
   * The current state of the multiplex.
   * @public
   */
  State?: MultiplexState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for DescribeMultiplexProgramRequest
 * @public
 */
export interface DescribeMultiplexProgramRequest {
  /**
   * The ID of the multiplex that the program belongs to.
   * @public
   */
  MultiplexId: string | undefined;

  /**
   * The name of the program.
   * @public
   */
  ProgramName: string | undefined;
}

/**
 * Placeholder documentation for DescribeMultiplexProgramResponse
 * @public
 */
export interface DescribeMultiplexProgramResponse {
  /**
   * The MediaLive channel associated with the program.
   * @public
   */
  ChannelId?: string | undefined;

  /**
   * The settings for this multiplex program.
   * @public
   */
  MultiplexProgramSettings?: MultiplexProgramSettings | undefined;

  /**
   * The packet identifier map for this multiplex program.
   * @public
   */
  PacketIdentifiersMap?: MultiplexProgramPacketIdentifiersMap | undefined;

  /**
   * Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex
   * pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel
   * pipelines is ever active at one time.
   * @public
   */
  PipelineDetails?: MultiplexProgramPipelineDetail[] | undefined;

  /**
   * The name of the multiplex program.
   * @public
   */
  ProgramName?: string | undefined;
}

/**
 * Placeholder documentation for DescribeNetworkRequest
 * @public
 */
export interface DescribeNetworkRequest {
  /**
   * The ID of the network.
   * @public
   */
  NetworkId: string | undefined;
}

/**
 * Placeholder documentation for DescribeNetworkResponse
 * @public
 */
export interface DescribeNetworkResponse {
  /**
   * The ARN of this Network. It is automatically assigned when the Network is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__string
   * @public
   */
  AssociatedClusterIds?: string[] | undefined;

  /**
   * The ID of the Network. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * An array of IpPools in your organization's network that identify a collection of IP addresses in this network that are reserved for use
   * in MediaLive Anywhere. MediaLive Anywhere uses these IP addresses for Push inputs (in both Bridge and NAT networks) and for output
   * destinations (only in Bridge networks). Each IpPool specifies one CIDR block.
   * @public
   */
  IpPools?: IpPool[] | undefined;

  /**
   * The name that you specified for the Network.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array of routes that MediaLive Anywhere needs to know about in order to route encoding traffic.
   * @public
   */
  Routes?: Route[] | undefined;

  /**
   * The current state of the Network. Only MediaLive Anywhere can change the state.
   * @public
   */
  State?: NetworkState | undefined;
}

/**
 * Placeholder documentation for DescribeNodeRequest
 * @public
 */
export interface DescribeNodeRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The ID of the node.
   * @public
   */
  NodeId: string | undefined;
}

/**
 * Placeholder documentation for DescribeNodeResponse
 * @public
 */
export interface DescribeNodeResponse {
  /**
   * The ARN of the Node. It is automatically assigned when the Node is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * An array of IDs. Each ID is one ChannelPlacementGroup that is associated with this Node. Empty if the Node is not yet associated with
   * any groups.
   * @public
   */
  ChannelPlacementGroups?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The current connection state of the Node.
   * @public
   */
  ConnectionState?: NodeConnectionState | undefined;

  /**
   * The unique ID of the Node. Unique in the Cluster. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The ARN of the EC2 instance hosting the Node.
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * The name that you specified for the Node.
   * @public
   */
  Name?: string | undefined;

  /**
   * Documentation update needed
   * @public
   */
  NodeInterfaceMappings?: NodeInterfaceMapping[] | undefined;

  /**
   * The initial role current role of the Node in the Cluster. ACTIVE means the Node is available for encoding. BACKUP means the Node is a
   * redundant Node and might get used if an ACTIVE Node fails.
   * @public
   */
  Role?: NodeRole | undefined;

  /**
   * The current state of the Node.
   * @public
   */
  State?: NodeState | undefined;

  /**
   * An array of SDI source mappings. Each mapping connects one logical SdiSource to the physical SDI card and port that the physical SDI
   * source uses.
   * @public
   */
  SdiSourceMappings?: SdiSourceMapping[] | undefined;
}

/**
 * Placeholder documentation for DescribeOfferingRequest
 * @public
 */
export interface DescribeOfferingRequest {
  /**
   * Unique offering ID, e.g. '87654321'
   * @public
   */
  OfferingId: string | undefined;
}

/**
 * Placeholder documentation for DescribeOfferingResponse
 * @public
 */
export interface DescribeOfferingResponse {
  /**
   * Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'
   * @public
   */
  Arn?: string | undefined;

  /**
   * Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * Lease duration, e.g. '12'
   * @public
   */
  Duration?: number | undefined;

  /**
   * Units for duration, e.g. 'MONTHS'
   * @public
   */
  DurationUnits?: OfferingDurationUnits | undefined;

  /**
   * One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering
   * @public
   */
  FixedPrice?: number | undefined;

  /**
   * Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'
   * @public
   */
  OfferingDescription?: string | undefined;

  /**
   * Unique offering ID, e.g. '87654321'
   * @public
   */
  OfferingId?: string | undefined;

  /**
   * Offering type, e.g. 'NO_UPFRONT'
   * @public
   */
  OfferingType?: OfferingType | undefined;

  /**
   * AWS region, e.g. 'us-west-2'
   * @public
   */
  Region?: string | undefined;

  /**
   * Resource configuration details
   * @public
   */
  ResourceSpecification?: ReservationResourceSpecification | undefined;

  /**
   * Recurring usage charge for each reserved resource, e.g. '157.0'
   * @public
   */
  UsagePrice?: number | undefined;
}

/**
 * Placeholder documentation for DescribeReservationRequest
 * @public
 */
export interface DescribeReservationRequest {
  /**
   * Unique reservation ID, e.g. '1234567'
   * @public
   */
  ReservationId: string | undefined;
}

/**
 * Placeholder documentation for DescribeReservationResponse
 * @public
 */
export interface DescribeReservationResponse {
  /**
   * Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'
   * @public
   */
  Arn?: string | undefined;

  /**
   * Number of reserved resources
   * @public
   */
  Count?: number | undefined;

  /**
   * Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'
   * @public
   */
  CurrencyCode?: string | undefined;

  /**
   * Lease duration, e.g. '12'
   * @public
   */
  Duration?: number | undefined;

  /**
   * Units for duration, e.g. 'MONTHS'
   * @public
   */
  DurationUnits?: OfferingDurationUnits | undefined;

  /**
   * Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'
   * @public
   */
  End?: string | undefined;

  /**
   * One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering
   * @public
   */
  FixedPrice?: number | undefined;

  /**
   * User specified reservation name
   * @public
   */
  Name?: string | undefined;

  /**
   * Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'
   * @public
   */
  OfferingDescription?: string | undefined;

  /**
   * Unique offering ID, e.g. '87654321'
   * @public
   */
  OfferingId?: string | undefined;

  /**
   * Offering type, e.g. 'NO_UPFRONT'
   * @public
   */
  OfferingType?: OfferingType | undefined;

  /**
   * AWS region, e.g. 'us-west-2'
   * @public
   */
  Region?: string | undefined;

  /**
   * Renewal settings for the reservation
   * @public
   */
  RenewalSettings?: RenewalSettings | undefined;

  /**
   * Unique reservation ID, e.g. '1234567'
   * @public
   */
  ReservationId?: string | undefined;

  /**
   * Resource configuration details
   * @public
   */
  ResourceSpecification?: ReservationResourceSpecification | undefined;

  /**
   * Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'
   * @public
   */
  Start?: string | undefined;

  /**
   * Current state of reservation, e.g. 'ACTIVE'
   * @public
   */
  State?: ReservationState | undefined;

  /**
   * A collection of key-value pairs
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Recurring usage charge for each reserved resource, e.g. '157.0'
   * @public
   */
  UsagePrice?: number | undefined;
}

/**
 * Placeholder documentation for DescribeScheduleRequest
 * @public
 */
export interface DescribeScheduleRequest {
  /**
   * Id of the channel whose schedule is being updated.
   * @public
   */
  ChannelId: string | undefined;

  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for DescribeScheduleResponse
 * @public
 */
export interface DescribeScheduleResponse {
  /**
   * The next token; for use in pagination.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The list of actions in the schedule.
   * @public
   */
  ScheduleActions?: ScheduleAction[] | undefined;
}

/**
 * Placeholder documentation for DescribeSdiSourceRequest
 * @public
 */
export interface DescribeSdiSourceRequest {
  /**
   * Get details about an SdiSource.
   * @public
   */
  SdiSourceId: string | undefined;
}

/**
 * Placeholder documentation for DescribeSdiSourceResponse
 * @public
 */
export interface DescribeSdiSourceResponse {
  /**
   * Settings for the SDI source.
   * @public
   */
  SdiSource?: SdiSource | undefined;
}

/**
 * Placeholder documentation for DescribeThumbnailsRequest
 * @public
 */
export interface DescribeThumbnailsRequest {
  /**
   * Unique ID of the channel
   * @public
   */
  ChannelId: string | undefined;

  /**
   * Pipeline ID ("0" or "1")
   * @public
   */
  PipelineId: string | undefined;

  /**
   * thumbnail type
   * @public
   */
  ThumbnailType: string | undefined;
}

/**
 * Placeholder documentation for DescribeThumbnailsResponse
 * @public
 */
export interface DescribeThumbnailsResponse {
  /**
   * Placeholder documentation for __listOfThumbnailDetail
   * @public
   */
  ThumbnailDetails?: ThumbnailDetail[] | undefined;
}

/**
 * Placeholder documentation for GetCloudWatchAlarmTemplateRequest
 * @public
 */
export interface GetCloudWatchAlarmTemplateRequest {
  /**
   * A cloudwatch alarm template's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for GetCloudWatchAlarmTemplateResponse
 * @public
 */
export interface GetCloudWatchAlarmTemplateResponse {
  /**
   * A cloudwatch alarm template's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * The comparison operator used to compare the specified statistic and the threshold.
   * @public
   */
  ComparisonOperator?: CloudWatchAlarmTemplateComparisonOperator | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the alarm.
   * @public
   */
  DatapointsToAlarm?: number | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * The number of periods over which data is compared to the specified threshold.
   * @public
   */
  EvaluationPeriods?: number | undefined;

  /**
   * A cloudwatch alarm template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  GroupId?: string | undefined;

  /**
   * A cloudwatch alarm template's id. AWS provided templates have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   * @public
   */
  MetricName?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * The period, in seconds, over which the specified statistic is applied.
   * @public
   */
  Period?: number | undefined;

  /**
   * The statistic to apply to the alarm's metric data.
   * @public
   */
  Statistic?: CloudWatchAlarmTemplateStatistic | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The resource type this template should dynamically generate cloudwatch metric alarms for.
   * @public
   */
  TargetResourceType?: CloudWatchAlarmTemplateTargetResourceType | undefined;

  /**
   * The threshold value to compare with the specified statistic.
   * @public
   */
  Threshold?: number | undefined;

  /**
   * Specifies how missing data points are treated when evaluating the alarm's condition.
   * @public
   */
  TreatMissingData?: CloudWatchAlarmTemplateTreatMissingData | undefined;
}

/**
 * Placeholder documentation for GetCloudWatchAlarmTemplateGroupRequest
 * @public
 */
export interface GetCloudWatchAlarmTemplateGroupRequest {
  /**
   * A cloudwatch alarm template group's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for GetCloudWatchAlarmTemplateGroupResponse
 * @public
 */
export interface GetCloudWatchAlarmTemplateGroupResponse {
  /**
   * A cloudwatch alarm template group's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A cloudwatch alarm template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for GetEventBridgeRuleTemplateRequest
 * @public
 */
export interface GetEventBridgeRuleTemplateRequest {
  /**
   * An eventbridge rule template's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for GetEventBridgeRuleTemplateResponse
 * @public
 */
export interface GetEventBridgeRuleTemplateResponse {
  /**
   * An eventbridge rule template's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * Placeholder documentation for __listOfEventBridgeRuleTemplateTarget
   * @public
   */
  EventTargets?: EventBridgeRuleTemplateTarget[] | undefined;

  /**
   * The type of event to match with the rule.
   * @public
   */
  EventType?: EventBridgeRuleTemplateEventType | undefined;

  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  GroupId?: string | undefined;

  /**
   * An eventbridge rule template's id. AWS provided templates have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for GetEventBridgeRuleTemplateGroupRequest
 * @public
 */
export interface GetEventBridgeRuleTemplateGroupRequest {
  /**
   * An eventbridge rule template group's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for GetEventBridgeRuleTemplateGroupResponse
 * @public
 */
export interface GetEventBridgeRuleTemplateGroupResponse {
  /**
   * An eventbridge rule template group's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for GetSignalMapRequest
 * @public
 */
export interface GetSignalMapRequest {
  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for GetSignalMapResponse
 * @public
 */
export interface GetSignalMapResponse {
  /**
   * A signal map's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  CloudWatchAlarmTemplateGroupIds?: string[] | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A top-level supported AWS resource ARN to discovery a signal map from.
   * @public
   */
  DiscoveryEntryPointArn?: string | undefined;

  /**
   * Error message associated with a failed creation or failed update attempt of a signal map.
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  EventBridgeRuleTemplateGroupIds?: string[] | undefined;

  /**
   * A map representing an incomplete AWS media workflow as a graph.
   * @public
   */
  FailedMediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * A signal map's id.
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  LastDiscoveredAt?: Date | undefined;

  /**
   * Represents the latest successful monitor deployment of a signal map.
   * @public
   */
  LastSuccessfulMonitorDeployment?: SuccessfulMonitorDeployment | undefined;

  /**
   * A map representing an AWS media workflow as a graph.
   * @public
   */
  MediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * If true, there are pending monitor changes for this signal map that can be deployed.
   * @public
   */
  MonitorChangesPendingDeployment?: boolean | undefined;

  /**
   * Represents the latest monitor deployment of a signal map.
   * @public
   */
  MonitorDeployment?: MonitorDeployment | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * A signal map's current status which is dependent on its lifecycle actions or associated jobs.
   * @public
   */
  Status?: SignalMapStatus | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Parameters required to attach a MediaConnect flow to the device.
 * @public
 */
export interface InputDeviceMediaConnectConfigurableSettings {
  /**
   * The ARN of the MediaConnect flow to attach this device to.
   * @public
   */
  FlowArn?: string | undefined;

  /**
   * The ARN for the role that MediaLive assumes to access the attached flow and secret. For more information about how to create this role,
   * see the MediaLive user guide.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The ARN for the secret that holds the encryption key to encrypt the content output by the device.
   * @public
   */
  SecretArn?: string | undefined;

  /**
   * The name of the MediaConnect Flow source to stream to.
   * @public
   */
  SourceName?: string | undefined;
}

/**
 * Configurable settings for the input device.
 * @public
 */
export interface InputDeviceConfigurableSettings {
  /**
   * The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which
   * source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific
   * source, specify the source.
   * @public
   */
  ConfiguredInput?: InputDeviceConfiguredInput | undefined;

  /**
   * The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.
   * @public
   */
  MaxBitrate?: number | undefined;

  /**
   * The Link device's buffer size (latency) in milliseconds (ms).
   * @public
   */
  LatencyMs?: number | undefined;

  /**
   * Choose the codec for the video that the device produces. Only UHD devices can specify this parameter.
   * @public
   */
  Codec?: InputDeviceCodec | undefined;

  /**
   * To attach this device to a MediaConnect flow, specify these parameters. To detach an existing flow, enter \{\} for the value of
   * mediaconnectSettings. Only UHD devices can specify this parameter.
   * @public
   */
  MediaconnectSettings?: InputDeviceMediaConnectConfigurableSettings | undefined;

  /**
   * An array of eight audio configurations, one for each audio pair in the source. Set up each audio configuration either to exclude the
   * pair, or to format it and include it in the output from the device. This parameter applies only to UHD devices, and only when the
   * device is configured as the source for a MediaConnect flow. For an HD device, you configure the audio by setting up audio selectors in
   * the channel configuration.
   * @public
   */
  AudioChannelPairs?: InputDeviceConfigurableAudioChannelPairConfig[] | undefined;

  /**
   * Choose the resolution of the Link device's source (HD or UHD). Make sure the resolution matches the current source from the device.
   * This value determines MediaLive resource allocation and billing for this input. Only UHD devices can specify this parameter.
   * @public
   */
  InputResolution?: string | undefined;
}

/**
 * Placeholder documentation for ListAlertsRequest
 * @public
 */
export interface ListAlertsRequest {
  /**
   * The unique ID of the channel
   * @public
   */
  ChannelId: string | undefined;

  /**
   * The maximum number of items to return
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The next pagination token
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Specifies the set of alerts to return based on their state. SET - Return only alerts with SET state. CLEARED - Return only alerts with
   * CLEARED state. ALL - Return all alerts.
   * @public
   */
  StateFilter?: string | undefined;
}

/**
 * Placeholder documentation for ListAlertsResponse
 * @public
 */
export interface ListAlertsResponse {
  /**
   * The alerts found for this channel
   * @public
   */
  Alerts?: ChannelAlert[] | undefined;

  /**
   * The token to use to retrieve the next page of results
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListChannelPlacementGroupsRequest
 * @public
 */
export interface ListChannelPlacementGroupsRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The maximum number of items to return.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListChannelPlacementGroupsResponse
 * @public
 */
export interface ListChannelPlacementGroupsResponse {
  /**
   * An array of ChannelPlacementGroups that exist in the Cluster.
   * @public
   */
  ChannelPlacementGroups?: DescribeChannelPlacementGroupSummary[] | undefined;

  /**
   * Token for the next result.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListChannelsRequest
 * @public
 */
export interface ListChannelsRequest {
  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListChannelsResponse
 * @public
 */
export interface ListChannelsResponse {
  /**
   * Placeholder documentation for __listOfChannelSummary
   * @public
   */
  Channels?: ChannelSummary[] | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListCloudWatchAlarmTemplateGroupsRequest
 * @public
 */
export interface ListCloudWatchAlarmTemplateGroupsRequest {
  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Represents the scope of a resource, with options for all scopes, AWS provided resources, or local resources.
   * @public
   */
  Scope?: string | undefined;

  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  SignalMapIdentifier?: string | undefined;
}

/**
 * Placeholder documentation for ListCloudWatchAlarmTemplateGroupsResponse
 * @public
 */
export interface ListCloudWatchAlarmTemplateGroupsResponse {
  /**
   * Placeholder documentation for __listOfCloudWatchAlarmTemplateGroupSummary
   * @public
   */
  CloudWatchAlarmTemplateGroups?: CloudWatchAlarmTemplateGroupSummary[] | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListCloudWatchAlarmTemplatesRequest
 * @public
 */
export interface ListCloudWatchAlarmTemplatesRequest {
  /**
   * A cloudwatch alarm template group's identifier. Can be either be its id or current name.
   * @public
   */
  GroupIdentifier?: string | undefined;

  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Represents the scope of a resource, with options for all scopes, AWS provided resources, or local resources.
   * @public
   */
  Scope?: string | undefined;

  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  SignalMapIdentifier?: string | undefined;
}

/**
 * Placeholder documentation for ListCloudWatchAlarmTemplatesResponse
 * @public
 */
export interface ListCloudWatchAlarmTemplatesResponse {
  /**
   * Placeholder documentation for __listOfCloudWatchAlarmTemplateSummary
   * @public
   */
  CloudWatchAlarmTemplates?: CloudWatchAlarmTemplateSummary[] | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListClusterAlertsRequest
 * @public
 */
export interface ListClusterAlertsRequest {
  /**
   * The unique ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The maximum number of items to return
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The next pagination token
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Specifies the set of alerts to return based on their state. SET - Return only alerts with SET state. CLEARED - Return only alerts with
   * CLEARED state. ALL - Return all alerts.
   * @public
   */
  StateFilter?: string | undefined;
}

/**
 * Placeholder documentation for ListClusterAlertsResponse
 * @public
 */
export interface ListClusterAlertsResponse {
  /**
   * The alerts found for this cluster
   * @public
   */
  Alerts?: ClusterAlert[] | undefined;

  /**
   * The token to use to retrieve the next page of results
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListClustersRequest
 * @public
 */
export interface ListClustersRequest {
  /**
   * The maximum number of items to return.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListClustersResponse
 * @public
 */
export interface ListClustersResponse {
  /**
   * A list of the Clusters that exist in your AWS account.
   * @public
   */
  Clusters?: DescribeClusterSummary[] | undefined;

  /**
   * Token for the next result.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListEventBridgeRuleTemplateGroupsRequest
 * @public
 */
export interface ListEventBridgeRuleTemplateGroupsRequest {
  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  SignalMapIdentifier?: string | undefined;
}

/**
 * Placeholder documentation for ListEventBridgeRuleTemplateGroupsResponse
 * @public
 */
export interface ListEventBridgeRuleTemplateGroupsResponse {
  /**
   * Placeholder documentation for __listOfEventBridgeRuleTemplateGroupSummary
   * @public
   */
  EventBridgeRuleTemplateGroups?: EventBridgeRuleTemplateGroupSummary[] | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListEventBridgeRuleTemplatesRequest
 * @public
 */
export interface ListEventBridgeRuleTemplatesRequest {
  /**
   * An eventbridge rule template group's identifier. Can be either be its id or current name.
   * @public
   */
  GroupIdentifier?: string | undefined;

  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  SignalMapIdentifier?: string | undefined;
}

/**
 * Placeholder documentation for ListEventBridgeRuleTemplatesResponse
 * @public
 */
export interface ListEventBridgeRuleTemplatesResponse {
  /**
   * Placeholder documentation for __listOfEventBridgeRuleTemplateSummary
   * @public
   */
  EventBridgeRuleTemplates?: EventBridgeRuleTemplateSummary[] | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListInputDevicesRequest
 * @public
 */
export interface ListInputDevicesRequest {
  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListInputDevicesResponse
 * @public
 */
export interface ListInputDevicesResponse {
  /**
   * The list of input devices.
   * @public
   */
  InputDevices?: InputDeviceSummary[] | undefined;

  /**
   * A token to get additional list results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListInputDeviceTransfersRequest
 * @public
 */
export interface ListInputDeviceTransfersRequest {
  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  TransferType: string | undefined;
}

/**
 * Placeholder documentation for ListInputDeviceTransfersResponse
 * @public
 */
export interface ListInputDeviceTransfersResponse {
  /**
   * The list of devices that you are transferring or are being transferred to you.
   * @public
   */
  InputDeviceTransfers?: TransferringInputDeviceSummary[] | undefined;

  /**
   * A token to get additional list results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListInputsRequest
 * @public
 */
export interface ListInputsRequest {
  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListInputsResponse
 * @public
 */
export interface ListInputsResponse {
  /**
   * Placeholder documentation for __listOfInput
   * @public
   */
  Inputs?: Input[] | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListInputSecurityGroupsRequest
 * @public
 */
export interface ListInputSecurityGroupsRequest {
  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListInputSecurityGroupsResponse
 * @public
 */
export interface ListInputSecurityGroupsResponse {
  /**
   * List of input security groups
   * @public
   */
  InputSecurityGroups?: InputSecurityGroup[] | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListMultiplexAlertsRequest
 * @public
 */
export interface ListMultiplexAlertsRequest {
  /**
   * The maximum number of items to return
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The unique ID of the multiplex
   * @public
   */
  MultiplexId: string | undefined;

  /**
   * The next pagination token
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Specifies the set of alerts to return based on their state. SET - Return only alerts with SET state. CLEARED - Return only alerts with
   * CLEARED state. ALL - Return all alerts.
   * @public
   */
  StateFilter?: string | undefined;
}

/**
 * Placeholder documentation for ListMultiplexAlertsResponse
 * @public
 */
export interface ListMultiplexAlertsResponse {
  /**
   * The alerts found for this multiplex
   * @public
   */
  Alerts?: MultiplexAlert[] | undefined;

  /**
   * The token to use to retrieve the next page of results
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListMultiplexesRequest
 * @public
 */
export interface ListMultiplexesRequest {
  /**
   * The maximum number of items to return.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListMultiplexesResponse
 * @public
 */
export interface ListMultiplexesResponse {
  /**
   * List of multiplexes.
   * @public
   */
  Multiplexes?: MultiplexSummary[] | undefined;

  /**
   * Token for the next ListMultiplexes request.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListMultiplexProgramsRequest
 * @public
 */
export interface ListMultiplexProgramsRequest {
  /**
   * The maximum number of items to return.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The ID of the multiplex that the programs belong to.
   * @public
   */
  MultiplexId: string | undefined;

  /**
   * The token to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListMultiplexProgramsResponse
 * @public
 */
export interface ListMultiplexProgramsResponse {
  /**
   * List of multiplex programs.
   * @public
   */
  MultiplexPrograms?: MultiplexProgramSummary[] | undefined;

  /**
   * Token for the next ListMultiplexProgram request.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListNetworksRequest
 * @public
 */
export interface ListNetworksRequest {
  /**
   * The maximum number of items to return.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListNetworksResponse
 * @public
 */
export interface ListNetworksResponse {
  /**
   * An array of networks that you have created.
   * @public
   */
  Networks?: DescribeNetworkSummary[] | undefined;

  /**
   * Token for the next ListNetworks request.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListNodesRequest
 * @public
 */
export interface ListNodesRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * The maximum number of items to return.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListNodesResponse
 * @public
 */
export interface ListNodesResponse {
  /**
   * Token for the next result.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * An array of Nodes that exist in the Cluster.
   * @public
   */
  Nodes?: DescribeNodeSummary[] | undefined;
}

/**
 * Placeholder documentation for ListOfferingsRequest
 * @public
 */
export interface ListOfferingsRequest {
  /**
   * Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE'
   * @public
   */
  ChannelClass?: string | undefined;

  /**
   * Filter to offerings that match the configuration of an existing channel, e.g. '2345678' (a channel ID)
   * @public
   */
  ChannelConfiguration?: string | undefined;

  /**
   * Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', 'LINK', or 'AV1'
   * @public
   */
  Codec?: string | undefined;

  /**
   * Filter by offering duration, e.g. '12'
   * @public
   */
  Duration?: string | undefined;

  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS'
   * @public
   */
  MaximumBitrate?: string | undefined;

  /**
   * Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS'
   * @public
   */
  MaximumFramerate?: string | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD'
   * @public
   */
  Resolution?: string | undefined;

  /**
   * Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION'
   * @public
   */
  SpecialFeature?: string | undefined;

  /**
   * Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM'
   * @public
   */
  VideoQuality?: string | undefined;
}

/**
 * Placeholder documentation for ListOfferingsResponse
 * @public
 */
export interface ListOfferingsResponse {
  /**
   * Token to retrieve the next page of results
   * @public
   */
  NextToken?: string | undefined;

  /**
   * List of offerings
   * @public
   */
  Offerings?: Offering[] | undefined;
}

/**
 * Placeholder documentation for ListReservationsRequest
 * @public
 */
export interface ListReservationsRequest {
  /**
   * Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE'
   * @public
   */
  ChannelClass?: string | undefined;

  /**
   * Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', 'LINK', or 'AV1'
   * @public
   */
  Codec?: string | undefined;

  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS'
   * @public
   */
  MaximumBitrate?: string | undefined;

  /**
   * Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS'
   * @public
   */
  MaximumFramerate?: string | undefined;

  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD'
   * @public
   */
  Resolution?: string | undefined;

  /**
   * Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION'
   * @public
   */
  SpecialFeature?: string | undefined;

  /**
   * Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM'
   * @public
   */
  VideoQuality?: string | undefined;
}

/**
 * Placeholder documentation for ListReservationsResponse
 * @public
 */
export interface ListReservationsResponse {
  /**
   * Token to retrieve the next page of results
   * @public
   */
  NextToken?: string | undefined;

  /**
   * List of reservations
   * @public
   */
  Reservations?: Reservation[] | undefined;
}

/**
 * Placeholder documentation for ListSdiSourcesRequest
 * @public
 */
export interface ListSdiSourcesRequest {
  /**
   * The maximum number of items to return.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token to retrieve the next page of results.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListSdiSourcesResponse
 * @public
 */
export interface ListSdiSourcesResponse {
  /**
   * Placeholder documentation for __string
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Placeholder documentation for __listOfSdiSourceSummary
   * @public
   */
  SdiSources?: SdiSourceSummary[] | undefined;
}

/**
 * Placeholder documentation for ListSignalMapsRequest
 * @public
 */
export interface ListSignalMapsRequest {
  /**
   * A cloudwatch alarm template group's identifier. Can be either be its id or current name.
   * @public
   */
  CloudWatchAlarmTemplateGroupIdentifier?: string | undefined;

  /**
   * An eventbridge rule template group's identifier. Can be either be its id or current name.
   * @public
   */
  EventBridgeRuleTemplateGroupIdentifier?: string | undefined;

  /**
   * Placeholder documentation for MaxResults
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Placeholder documentation for ListSignalMapsResponse
 * @public
 */
export interface ListSignalMapsResponse {
  /**
   * A token used to retrieve the next set of results in paginated list responses.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Placeholder documentation for __listOfSignalMapSummary
   * @public
   */
  SignalMaps?: SignalMapSummary[] | undefined;
}

/**
 * Placeholder documentation for ListTagsForResourceRequest
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * Placeholder documentation for __string
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * Placeholder documentation for ListTagsForResourceResponse
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * Placeholder documentation for Tags
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for ListVersionsRequest
 * @public
 */
export interface ListVersionsRequest {}

/**
 * Placeholder documentation for ListVersionsResponse
 * @public
 */
export interface ListVersionsResponse {
  /**
   * List of engine versions that are available for this AWS account.
   * @public
   */
  Versions?: ChannelEngineVersionResponse[] | undefined;
}

/**
 * Placeholder documentation for MaintenanceUpdateSettings
 * @public
 */
export interface MaintenanceUpdateSettings {
  /**
   * Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.
   * @public
   */
  MaintenanceDay?: MaintenanceDay | undefined;

  /**
   * Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.
   * @public
   */
  MaintenanceScheduledDate?: string | undefined;

  /**
   * Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.
   * @public
   */
  MaintenanceStartTime?: string | undefined;
}

/**
 * Placeholder documentation for PurchaseOfferingRequest
 * @public
 */
export interface PurchaseOfferingRequest {
  /**
   * Number of resources
   * @public
   */
  Count: number | undefined;

  /**
   * Name for the new reservation
   * @public
   */
  Name?: string | undefined;

  /**
   * Offering to purchase, e.g. '87654321'
   * @public
   */
  OfferingId: string | undefined;

  /**
   * Renewal settings for the reservation
   * @public
   */
  RenewalSettings?: RenewalSettings | undefined;

  /**
   * Unique request ID to be specified. This is needed to prevent retries from creating multiple resources.
   * @public
   */
  RequestId?: string | undefined;

  /**
   * Requested reservation start time (UTC) in ISO-8601 format. The specified time must be between the first day of the current month and
   * one year from now. If no value is given, the default is now.
   * @public
   */
  Start?: string | undefined;

  /**
   * A collection of key-value pairs
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for PurchaseOfferingResponse
 * @public
 */
export interface PurchaseOfferingResponse {
  /**
   * Reserved resources available to use
   * @public
   */
  Reservation?: Reservation | undefined;
}

/**
 * A request to reboot an AWS Elemental device.
 * @public
 */
export interface RebootInputDeviceRequest {
  /**
   * Force a reboot of an input device. If the device is streaming, it will stop streaming and begin rebooting within a few seconds of
   * sending the command. If the device was streaming prior to the reboot, the device will resume streaming when the reboot completes.
   * @public
   */
  Force?: RebootInputDeviceForce | undefined;

  /**
   * The unique ID of the input device to reboot. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for RebootInputDeviceResponse
 * @public
 */
export interface RebootInputDeviceResponse {}

/**
 * Placeholder documentation for RejectInputDeviceTransferRequest
 * @public
 */
export interface RejectInputDeviceTransferRequest {
  /**
   * The unique ID of the input device to reject. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for RejectInputDeviceTransferResponse
 * @public
 */
export interface RejectInputDeviceTransferResponse {}

/**
 * Pipelines to restart.
 * @public
 */
export interface RestartChannelPipelinesRequest {
  /**
   * ID of channel
   * @public
   */
  ChannelId: string | undefined;

  /**
   * An array of pipelines to restart in this channel. Format PIPELINE_0 or PIPELINE_1.
   * @public
   */
  PipelineIds?: ChannelPipelineIdToRestart[] | undefined;
}

/**
 * Placeholder documentation for RestartChannelPipelinesResponse
 * @public
 */
export interface RestartChannelPipelinesResponse {
  /**
   * The unique arn of the channel.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.
   * @public
   */
  ChannelClass?: ChannelClass | undefined;

  /**
   * A list of destinations of the channel. For UDP outputs, there is one
   * destination per output. For other types (HLS, for example), there is
   * one destination per packager.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * The endpoints where outgoing connections initiate from
   * @public
   */
  EgressEndpoints?: ChannelEgressEndpoint[] | undefined;

  /**
   * Encoder Settings
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * The unique id of the channel.
   * @public
   */
  Id?: string | undefined;

  /**
   * List of input attachments for channel.
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level being written to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceStatus | undefined;

  /**
   * The time in milliseconds by when the PVRE restart must occur.
   * @public
   */
  MaintenanceStatus?: string | undefined;

  /**
   * The name of the channel. (user-mutable)
   * @public
   */
  Name?: string | undefined;

  /**
   * Runtime details for the pipelines of a running channel.
   * @public
   */
  PipelineDetails?: PipelineDetail[] | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role assumed when running the Channel.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Placeholder documentation for ChannelState
   * @public
   */
  State?: ChannelState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Settings for VPC output
   * @public
   */
  Vpc?: VpcOutputSettingsDescription | undefined;

  /**
   * Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: DescribeAnywhereSettings | undefined;

  /**
   * Requested engine version for this channel.
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionResponse | undefined;

  /**
   * Linked Channel Settings for this channel.
   * @public
   */
  LinkedChannelSettings?: DescribeLinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: DescribeInferenceSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. This field is present only on a channel that ingests JPEG XS video in an
   * MPEG-2 transport stream. Such a channel uses this specification instead of inputSpecification, and every input attached to it is a
   * MEDIACONNECT or MEDIACONNECT_ROUTER input.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for StartChannelRequest
 * @public
 */
export interface StartChannelRequest {
  /**
   * A request to start a channel
   * @public
   */
  ChannelId: string | undefined;
}

/**
 * Placeholder documentation for StartChannelResponse
 * @public
 */
export interface StartChannelResponse {
  /**
   * The unique arn of the channel.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.
   * @public
   */
  ChannelClass?: ChannelClass | undefined;

  /**
   * A list of destinations of the channel. For UDP outputs, there is one
   * destination per output. For other types (HLS, for example), there is
   * one destination per packager.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * The endpoints where outgoing connections initiate from
   * @public
   */
  EgressEndpoints?: ChannelEgressEndpoint[] | undefined;

  /**
   * Encoder Settings
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * The unique id of the channel.
   * @public
   */
  Id?: string | undefined;

  /**
   * List of input attachments for channel.
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level being written to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceStatus | undefined;

  /**
   * The name of the channel. (user-mutable)
   * @public
   */
  Name?: string | undefined;

  /**
   * Runtime details for the pipelines of a running channel.
   * @public
   */
  PipelineDetails?: PipelineDetail[] | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role assumed when running the Channel.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Placeholder documentation for ChannelState
   * @public
   */
  State?: ChannelState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Settings for VPC output
   * @public
   */
  Vpc?: VpcOutputSettingsDescription | undefined;

  /**
   * Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: DescribeAnywhereSettings | undefined;

  /**
   * Requested engine version for this channel.
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionResponse | undefined;

  /**
   * Linked Channel Settings for this channel.
   * @public
   */
  LinkedChannelSettings?: DescribeLinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: DescribeInferenceSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. This field is present only on a channel that ingests JPEG XS video in an
   * MPEG-2 transport stream. Such a channel uses this specification instead of inputSpecification, and every input attached to it is a
   * MEDIACONNECT or MEDIACONNECT_ROUTER input.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for StartDeleteMonitorDeploymentRequest
 * @public
 */
export interface StartDeleteMonitorDeploymentRequest {
  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for StartDeleteMonitorDeploymentResponse
 * @public
 */
export interface StartDeleteMonitorDeploymentResponse {
  /**
   * A signal map's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  CloudWatchAlarmTemplateGroupIds?: string[] | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A top-level supported AWS resource ARN to discovery a signal map from.
   * @public
   */
  DiscoveryEntryPointArn?: string | undefined;

  /**
   * Error message associated with a failed creation or failed update attempt of a signal map.
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  EventBridgeRuleTemplateGroupIds?: string[] | undefined;

  /**
   * A map representing an incomplete AWS media workflow as a graph.
   * @public
   */
  FailedMediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * A signal map's id.
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  LastDiscoveredAt?: Date | undefined;

  /**
   * Represents the latest successful monitor deployment of a signal map.
   * @public
   */
  LastSuccessfulMonitorDeployment?: SuccessfulMonitorDeployment | undefined;

  /**
   * A map representing an AWS media workflow as a graph.
   * @public
   */
  MediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * If true, there are pending monitor changes for this signal map that can be deployed.
   * @public
   */
  MonitorChangesPendingDeployment?: boolean | undefined;

  /**
   * Represents the latest monitor deployment of a signal map.
   * @public
   */
  MonitorDeployment?: MonitorDeployment | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * A signal map's current status which is dependent on its lifecycle actions or associated jobs.
   * @public
   */
  Status?: SignalMapStatus | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for StartInputDeviceRequest
 * @public
 */
export interface StartInputDeviceRequest {
  /**
   * The unique ID of the input device to start. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for StartInputDeviceResponse
 * @public
 */
export interface StartInputDeviceResponse {}

/**
 * Placeholder documentation for StartInputDeviceMaintenanceWindowRequest
 * @public
 */
export interface StartInputDeviceMaintenanceWindowRequest {
  /**
   * The unique ID of the input device to start a maintenance window for. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for StartInputDeviceMaintenanceWindowResponse
 * @public
 */
export interface StartInputDeviceMaintenanceWindowResponse {}

/**
 * Placeholder documentation for StartMonitorDeploymentRequest
 * @public
 */
export interface StartMonitorDeploymentRequest {
  /**
   * Placeholder documentation for __boolean
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for StartMonitorDeploymentResponse
 * @public
 */
export interface StartMonitorDeploymentResponse {
  /**
   * A signal map's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  CloudWatchAlarmTemplateGroupIds?: string[] | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A top-level supported AWS resource ARN to discovery a signal map from.
   * @public
   */
  DiscoveryEntryPointArn?: string | undefined;

  /**
   * Error message associated with a failed creation or failed update attempt of a signal map.
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  EventBridgeRuleTemplateGroupIds?: string[] | undefined;

  /**
   * A map representing an incomplete AWS media workflow as a graph.
   * @public
   */
  FailedMediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * A signal map's id.
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  LastDiscoveredAt?: Date | undefined;

  /**
   * Represents the latest successful monitor deployment of a signal map.
   * @public
   */
  LastSuccessfulMonitorDeployment?: SuccessfulMonitorDeployment | undefined;

  /**
   * A map representing an AWS media workflow as a graph.
   * @public
   */
  MediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * If true, there are pending monitor changes for this signal map that can be deployed.
   * @public
   */
  MonitorChangesPendingDeployment?: boolean | undefined;

  /**
   * Represents the latest monitor deployment of a signal map.
   * @public
   */
  MonitorDeployment?: MonitorDeployment | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * A signal map's current status which is dependent on its lifecycle actions or associated jobs.
   * @public
   */
  Status?: SignalMapStatus | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for StartMultiplexRequest
 * @public
 */
export interface StartMultiplexRequest {
  /**
   * The ID of the multiplex.
   * @public
   */
  MultiplexId: string | undefined;
}

/**
 * Placeholder documentation for StartMultiplexResponse
 * @public
 */
export interface StartMultiplexResponse {
  /**
   * The unique arn of the multiplex.
   * @public
   */
  Arn?: string | undefined;

  /**
   * A list of availability zones for the multiplex.
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * A list of the multiplex output destinations.
   * @public
   */
  Destinations?: MultiplexOutputDestination[] | undefined;

  /**
   * The unique id of the multiplex.
   * @public
   */
  Id?: string | undefined;

  /**
   * Configuration for a multiplex event.
   * @public
   */
  MultiplexSettings?: MultiplexSettings | undefined;

  /**
   * The name of the multiplex.
   * @public
   */
  Name?: string | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The number of programs in the multiplex.
   * @public
   */
  ProgramCount?: number | undefined;

  /**
   * The current state of the multiplex.
   * @public
   */
  State?: MultiplexState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for StartUpdateSignalMapRequest
 * @public
 */
export interface StartUpdateSignalMapRequest {
  /**
   * Placeholder documentation for __listOf__stringPatternS
   * @public
   */
  CloudWatchAlarmTemplateGroupIdentifiers?: string[] | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A top-level supported AWS resource ARN to discovery a signal map from.
   * @public
   */
  DiscoveryEntryPointArn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringPatternS
   * @public
   */
  EventBridgeRuleTemplateGroupIdentifiers?: string[] | undefined;

  /**
   * If true, will force a rediscovery of a signal map if an unchanged discoveryEntryPointArn is provided.
   * @public
   */
  ForceRediscovery?: boolean | undefined;

  /**
   * A signal map's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;
}

/**
 * Placeholder documentation for StartUpdateSignalMapResponse
 * @public
 */
export interface StartUpdateSignalMapResponse {
  /**
   * A signal map's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  CloudWatchAlarmTemplateGroupIds?: string[] | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A top-level supported AWS resource ARN to discovery a signal map from.
   * @public
   */
  DiscoveryEntryPointArn?: string | undefined;

  /**
   * Error message associated with a failed creation or failed update attempt of a signal map.
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * Placeholder documentation for __listOf__stringMin7Max11PatternAws097
   * @public
   */
  EventBridgeRuleTemplateGroupIds?: string[] | undefined;

  /**
   * A map representing an incomplete AWS media workflow as a graph.
   * @public
   */
  FailedMediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * A signal map's id.
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  LastDiscoveredAt?: Date | undefined;

  /**
   * Represents the latest successful monitor deployment of a signal map.
   * @public
   */
  LastSuccessfulMonitorDeployment?: SuccessfulMonitorDeployment | undefined;

  /**
   * A map representing an AWS media workflow as a graph.
   * @public
   */
  MediaResourceMap?: Record<string, MediaResource> | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * If true, there are pending monitor changes for this signal map that can be deployed.
   * @public
   */
  MonitorChangesPendingDeployment?: boolean | undefined;

  /**
   * Represents the latest monitor deployment of a signal map.
   * @public
   */
  MonitorDeployment?: MonitorDeployment | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * A signal map's current status which is dependent on its lifecycle actions or associated jobs.
   * @public
   */
  Status?: SignalMapStatus | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for StopChannelRequest
 * @public
 */
export interface StopChannelRequest {
  /**
   * A request to stop a running channel
   * @public
   */
  ChannelId: string | undefined;
}

/**
 * Placeholder documentation for StopChannelResponse
 * @public
 */
export interface StopChannelResponse {
  /**
   * The unique arn of the channel.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.
   * @public
   */
  ChannelClass?: ChannelClass | undefined;

  /**
   * A list of destinations of the channel. For UDP outputs, there is one
   * destination per output. For other types (HLS, for example), there is
   * one destination per packager.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * The endpoints where outgoing connections initiate from
   * @public
   */
  EgressEndpoints?: ChannelEgressEndpoint[] | undefined;

  /**
   * Encoder Settings
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * The unique id of the channel.
   * @public
   */
  Id?: string | undefined;

  /**
   * List of input attachments for channel.
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level being written to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceStatus | undefined;

  /**
   * The name of the channel. (user-mutable)
   * @public
   */
  Name?: string | undefined;

  /**
   * Runtime details for the pipelines of a running channel.
   * @public
   */
  PipelineDetails?: PipelineDetail[] | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role assumed when running the Channel.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Placeholder documentation for ChannelState
   * @public
   */
  State?: ChannelState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Settings for VPC output
   * @public
   */
  Vpc?: VpcOutputSettingsDescription | undefined;

  /**
   * Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: DescribeAnywhereSettings | undefined;

  /**
   * Requested engine version for this channel.
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionResponse | undefined;

  /**
   * Linked Channel Settings for this channel.
   * @public
   */
  LinkedChannelSettings?: DescribeLinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: DescribeInferenceSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. This field is present only on a channel that ingests JPEG XS video in an
   * MPEG-2 transport stream. Such a channel uses this specification instead of inputSpecification, and every input attached to it is a
   * MEDIACONNECT or MEDIACONNECT_ROUTER input.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for StopInputDeviceRequest
 * @public
 */
export interface StopInputDeviceRequest {
  /**
   * The unique ID of the input device to stop. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;
}

/**
 * Placeholder documentation for StopInputDeviceResponse
 * @public
 */
export interface StopInputDeviceResponse {}

/**
 * Placeholder documentation for StopMultiplexRequest
 * @public
 */
export interface StopMultiplexRequest {
  /**
   * The ID of the multiplex.
   * @public
   */
  MultiplexId: string | undefined;
}

/**
 * Placeholder documentation for StopMultiplexResponse
 * @public
 */
export interface StopMultiplexResponse {
  /**
   * The unique arn of the multiplex.
   * @public
   */
  Arn?: string | undefined;

  /**
   * A list of availability zones for the multiplex.
   * @public
   */
  AvailabilityZones?: string[] | undefined;

  /**
   * A list of the multiplex output destinations.
   * @public
   */
  Destinations?: MultiplexOutputDestination[] | undefined;

  /**
   * The unique id of the multiplex.
   * @public
   */
  Id?: string | undefined;

  /**
   * Configuration for a multiplex event.
   * @public
   */
  MultiplexSettings?: MultiplexSettings | undefined;

  /**
   * The name of the multiplex.
   * @public
   */
  Name?: string | undefined;

  /**
   * The number of currently healthy pipelines.
   * @public
   */
  PipelinesRunningCount?: number | undefined;

  /**
   * The number of programs in the multiplex.
   * @public
   */
  ProgramCount?: number | undefined;

  /**
   * The current state of the multiplex.
   * @public
   */
  State?: MultiplexState | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * A request to transfer an input device.
 * @public
 */
export interface TransferInputDeviceRequest {
  /**
   * The unique ID of this input device. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;

  /**
   * The AWS account ID (12 digits) for the recipient of the device transfer.
   * @public
   */
  TargetCustomerId?: string | undefined;

  /**
   * The target AWS region to transfer the device.
   * @public
   */
  TargetRegion?: string | undefined;

  /**
   * An optional message for the recipient. Maximum 280 characters.
   * @public
   */
  TransferMessage?: string | undefined;
}

/**
 * Placeholder documentation for TransferInputDeviceResponse
 * @public
 */
export interface TransferInputDeviceResponse {}

/**
 * List of account configuration parameters to update.
 * @public
 */
export interface UpdateAccountConfigurationRequest {
  /**
   * Placeholder documentation for AccountConfiguration
   * @public
   */
  AccountConfiguration?: AccountConfiguration | undefined;
}

/**
 * Placeholder documentation for UpdateAccountConfigurationResponse
 * @public
 */
export interface UpdateAccountConfigurationResponse {
  /**
   * Placeholder documentation for AccountConfiguration
   * @public
   */
  AccountConfiguration?: AccountConfiguration | undefined;
}

/**
 * When using MediaConnect Router as the source of a MediaLive input there's a special handoff that occurs when a router output
 * is created. This group of settings is set on your behalf by the MediaConnect Router service using this set of settings. This
 * setting object can only by used by that service.
 * @public
 */
export interface SpecialRouterSettings {
  /**
   * This is the arn of the MediaConnect Router resource being associated with the MediaLive Input.
   * @public
   */
  RouterArn?: string | undefined;
}

/**
 * A request to update a channel.
 * @public
 */
export interface UpdateChannelRequest {
  /**
   * Specification of CDI inputs for this channel
   * @public
   */
  CdiInputSpecification?: CdiInputSpecification | undefined;

  /**
   * channel ID
   * @public
   */
  ChannelId: string | undefined;

  /**
   * A list of output destinations for this channel.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;

  /**
   * The encoder settings for this channel.
   * @public
   */
  EncoderSettings?: EncoderSettings | undefined;

  /**
   * Placeholder documentation for __listOfInputAttachment
   * @public
   */
  InputAttachments?: InputAttachment[] | undefined;

  /**
   * Specification of network and file inputs for this channel
   * @public
   */
  InputSpecification?: InputSpecification | undefined;

  /**
   * The log level to write to CloudWatch Logs.
   * @public
   */
  LogLevel?: LogLevel | undefined;

  /**
   * Maintenance settings for this channel.
   * @public
   */
  Maintenance?: MaintenanceUpdateSettings | undefined;

  /**
   * The name of the channel.
   * @public
   */
  Name?: string | undefined;

  /**
   * An optional Amazon Resource Name (ARN) of the role to assume when running the Channel. If you do not specify this on an update call but
   * the role was previously set that role will be removed.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * Channel engine version for this channel
   * @public
   */
  ChannelEngineVersion?: ChannelEngineVersionRequest | undefined;

  /**
   * Placeholder documentation for __boolean
   * @public
   */
  DryRun?: boolean | undefined;

  /**
   * The Elemental Anywhere settings for this channel.
   * @public
   */
  AnywhereSettings?: AnywhereSettings | undefined;

  /**
   * The linked channel settings for the channel.
   * @public
   */
  LinkedChannelSettings?: LinkedChannelSettings | undefined;

  /**
   * A list of IDs for all the Input Security Groups attached to the channel.
   * @public
   */
  ChannelSecurityGroups?: string[] | undefined;

  /**
   * Include this setting to include Elemental Inference features in this channel.
   * @public
   */
  InferenceSettings?: InferenceSettings | undefined;

  /**
   * When using MediaConnect Router as the source of a MediaLive input there's a special handoff that occurs when a router output
   * is created. This group of settings is set on your behalf by the MediaConnect Router service using this set of settings. This
   * setting object can only by used by that service.
   * @public
   */
  SpecialRouterSettings?: SpecialRouterSettings | undefined;

  /**
   * Specification of the JPEG XS (TR-07) input for this channel. Set this field instead of inputSpecification when the channel ingests JPEG
   * XS video in an MPEG-2 transport stream. Every input attached to the channel must be a MEDIACONNECT or MEDIACONNECT_ROUTER input. You
   * can't set this field together with inputSpecification or cdiInputSpecification, on a MediaLive Anywhere channel, or on a channel that
   * has a multiplex output destination. To switch an existing channel between inputSpecification and jpegXsInputSpecification, stop the
   * channel first.
   * @public
   */
  JpegXsInputSpecification?: JpegXsInputSpecification | undefined;
}

/**
 * Placeholder documentation for UpdateChannelResponse
 * @public
 */
export interface UpdateChannelResponse {
  /**
   * Placeholder documentation for Channel
   * @public
   */
  Channel?: Channel | undefined;
}

/**
 * Channel class that the channel should be updated to.
 * @public
 */
export interface UpdateChannelClassRequest {
  /**
   * The channel class that you wish to update this channel to use.
   * @public
   */
  ChannelClass: ChannelClass | undefined;

  /**
   * Channel Id of the channel whose class should be updated.
   * @public
   */
  ChannelId: string | undefined;

  /**
   * A list of output destinations for this channel.
   * @public
   */
  Destinations?: OutputDestination[] | undefined;
}

/**
 * Placeholder documentation for UpdateChannelClassResponse
 * @public
 */
export interface UpdateChannelClassResponse {
  /**
   * Placeholder documentation for Channel
   * @public
   */
  Channel?: Channel | undefined;
}

/**
 * A request to update the channel placement group
 * @public
 */
export interface UpdateChannelPlacementGroupRequest {
  /**
   * The ID of the channel placement group.
   * @public
   */
  ChannelPlacementGroupId: string | undefined;

  /**
   * The ID of the cluster.
   * @public
   */
  ClusterId: string | undefined;

  /**
   * Include this parameter only if you want to change the current name of the ChannelPlacementGroup. Specify a name that is unique in the
   * Cluster. You can't change the name. Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * Include this parameter only if you want to change the list of Nodes that are associated with the ChannelPlacementGroup.
   * @public
   */
  Nodes?: string[] | undefined;
}

/**
 * Placeholder documentation for UpdateChannelPlacementGroupResponse
 * @public
 */
export interface UpdateChannelPlacementGroupResponse {
  /**
   * The ARN of this ChannelPlacementGroup. It is automatically assigned when the ChannelPlacementGroup is created.
   * @public
   */
  Arn?: string | undefined;

  /**
   * Used in ListChannelPlacementGroupsResult
   * @public
   */
  Channels?: string[] | undefined;

  /**
   * The ID of the Cluster that the Node belongs to.
   * @public
   */
  ClusterId?: string | undefined;

  /**
   * The ID of the ChannelPlacementGroup. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   * @public
   */
  Id?: string | undefined;

  /**
   * The name that you specified for the ChannelPlacementGroup.
   * @public
   */
  Name?: string | undefined;

  /**
   * An array with one item, which is the single Node that is associated with the ChannelPlacementGroup.
   * @public
   */
  Nodes?: string[] | undefined;

  /**
   * The current state of the ChannelPlacementGroup.
   * @public
   */
  State?: ChannelPlacementGroupState | undefined;
}

/**
 * Placeholder documentation for UpdateCloudWatchAlarmTemplateRequest
 * @public
 */
export interface UpdateCloudWatchAlarmTemplateRequest {
  /**
   * The comparison operator used to compare the specified statistic and the threshold.
   * @public
   */
  ComparisonOperator?: CloudWatchAlarmTemplateComparisonOperator | undefined;

  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the alarm.
   * @public
   */
  DatapointsToAlarm?: number | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * The number of periods over which data is compared to the specified threshold.
   * @public
   */
  EvaluationPeriods?: number | undefined;

  /**
   * A cloudwatch alarm template group's identifier. Can be either be its id or current name.
   * @public
   */
  GroupIdentifier?: string | undefined;

  /**
   * A cloudwatch alarm template's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;

  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   * @public
   */
  MetricName?: string | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * The period, in seconds, over which the specified statistic is applied.
   * @public
   */
  Period?: number | undefined;

  /**
   * The statistic to apply to the alarm's metric data.
   * @public
   */
  Statistic?: CloudWatchAlarmTemplateStatistic | undefined;

  /**
   * The resource type this template should dynamically generate cloudwatch metric alarms for.
   * @public
   */
  TargetResourceType?: CloudWatchAlarmTemplateTargetResourceType | undefined;

  /**
   * The threshold value to compare with the specified statistic.
   * @public
   */
  Threshold?: number | undefined;

  /**
   * Specifies how missing data points are treated when evaluating the alarm's condition.
   * @public
   */
  TreatMissingData?: CloudWatchAlarmTemplateTreatMissingData | undefined;
}

/**
 * Placeholder documentation for UpdateCloudWatchAlarmTemplateResponse
 * @public
 */
export interface UpdateCloudWatchAlarmTemplateResponse {
  /**
   * A cloudwatch alarm template's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * The comparison operator used to compare the specified statistic and the threshold.
   * @public
   */
  ComparisonOperator?: CloudWatchAlarmTemplateComparisonOperator | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the alarm.
   * @public
   */
  DatapointsToAlarm?: number | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * The number of periods over which data is compared to the specified threshold.
   * @public
   */
  EvaluationPeriods?: number | undefined;

  /**
   * A cloudwatch alarm template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  GroupId?: string | undefined;

  /**
   * A cloudwatch alarm template's id. AWS provided templates have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   * @public
   */
  MetricName?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * The period, in seconds, over which the specified statistic is applied.
   * @public
   */
  Period?: number | undefined;

  /**
   * The statistic to apply to the alarm's metric data.
   * @public
   */
  Statistic?: CloudWatchAlarmTemplateStatistic | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The resource type this template should dynamically generate cloudwatch metric alarms for.
   * @public
   */
  TargetResourceType?: CloudWatchAlarmTemplateTargetResourceType | undefined;

  /**
   * The threshold value to compare with the specified statistic.
   * @public
   */
  Threshold?: number | undefined;

  /**
   * Specifies how missing data points are treated when evaluating the alarm's condition.
   * @public
   */
  TreatMissingData?: CloudWatchAlarmTemplateTreatMissingData | undefined;
}

/**
 * Placeholder documentation for UpdateCloudWatchAlarmTemplateGroupRequest
 * @public
 */
export interface UpdateCloudWatchAlarmTemplateGroupRequest {
  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A cloudwatch alarm template group's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for UpdateCloudWatchAlarmTemplateGroupResponse
 * @public
 */
export interface UpdateCloudWatchAlarmTemplateGroupResponse {
  /**
   * A cloudwatch alarm template group's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * A cloudwatch alarm template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * A request to update the cluster.
 * @public
 */
export interface UpdateClusterRequest {
  /**
   * The ID of the cluster
   * @public
   */
  ClusterId: string | undefined;

  /**
   * Include this parameter only if you want to change the current name of the Cluster. Specify a name that is unique in the AWS account.
   * You can't change the name. Names are case-sensitive.
   * @public
   */
  Name?: string | undefined;

  /**
   * Include this property only if you want to change the current connections between the Nodes in the Cluster and the Networks the Cluster
   * is associated with.
   * @public
   */
  NetworkSettings?: ClusterNetworkSettingsUpdateRequest | undefined;
}

/**
 * Placeholder documentation for UpdateClusterResponse
 * @public
 */
export interface UpdateClusterResponse {
  /**
   * The ARN of the Cluster.
   * @public
   */
  Arn?: string | undefined;

  /**
   * An array of the IDs of the Channels that are associated with this Cluster. One Channel is associated with the Cluster as follows: A
   * Channel belongs to a ChannelPlacementGroup. A ChannelPlacementGroup is attached to a Node. A Node belongs to a Cluster.
   * @public
   */
  ChannelIds?: string[] | undefined;

  /**
   * The hardware type for the Cluster
   * @public
   */
  ClusterType?: ClusterType | undefined;

  /**
   * The unique ID of the Cluster.
   * @public
   */
  Id?: string | undefined;

  /**
   * The user-specified name of the Cluster.
   * @public
   */
  Name?: string | undefined;

  /**
   * Network settings that connect the Nodes in the Cluster to one or more of the Networks that the Cluster is associated with.
   * @public
   */
  NetworkSettings?: ClusterNetworkSettings | undefined;

  /**
   * The current state of the Cluster.
   * @public
   */
  State?: ClusterState | undefined;
}

/**
 * Placeholder documentation for UpdateEventBridgeRuleTemplateRequest
 * @public
 */
export interface UpdateEventBridgeRuleTemplateRequest {
  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * Placeholder documentation for __listOfEventBridgeRuleTemplateTarget
   * @public
   */
  EventTargets?: EventBridgeRuleTemplateTarget[] | undefined;

  /**
   * The type of event to match with the rule.
   * @public
   */
  EventType?: EventBridgeRuleTemplateEventType | undefined;

  /**
   * An eventbridge rule template group's identifier. Can be either be its id or current name.
   * @public
   */
  GroupIdentifier?: string | undefined;

  /**
   * An eventbridge rule template's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;
}

/**
 * Placeholder documentation for UpdateEventBridgeRuleTemplateResponse
 * @public
 */
export interface UpdateEventBridgeRuleTemplateResponse {
  /**
   * An eventbridge rule template's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * Placeholder documentation for __listOfEventBridgeRuleTemplateTarget
   * @public
   */
  EventTargets?: EventBridgeRuleTemplateTarget[] | undefined;

  /**
   * The type of event to match with the rule.
   * @public
   */
  EventType?: EventBridgeRuleTemplateEventType | undefined;

  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  GroupId?: string | undefined;

  /**
   * An eventbridge rule template's id. AWS provided templates have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Placeholder documentation for UpdateEventBridgeRuleTemplateGroupRequest
 * @public
 */
export interface UpdateEventBridgeRuleTemplateGroupRequest {
  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * An eventbridge rule template group's identifier. Can be either be its id or current name.
   * @public
   */
  Identifier: string | undefined;
}

/**
 * Placeholder documentation for UpdateEventBridgeRuleTemplateGroupResponse
 * @public
 */
export interface UpdateEventBridgeRuleTemplateGroupResponse {
  /**
   * An eventbridge rule template group's ARN (Amazon Resource Name)
   * @public
   */
  Arn?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * A resource's optional description.
   * @public
   */
  Description?: string | undefined;

  /**
   * An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`
   * @public
   */
  Id?: string | undefined;

  /**
   * Placeholder documentation for __timestampIso8601
   * @public
   */
  ModifiedAt?: Date | undefined;

  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific region.
   * @public
   */
  Name?: string | undefined;

  /**
   * Represents the tags associated with a resource.
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * Settings for a Multicast input. Contains a list of multicast Urls and optional source ip addresses.
 * @public
 */
export interface MulticastSettingsUpdateRequest {
  /**
   * Placeholder documentation for __listOfMulticastSourceUpdateRequest
   * @public
   */
  Sources?: MulticastSourceUpdateRequest[] | undefined;
}

/**
 * A request to update an input.
 * @public
 */
export interface UpdateInputRequest {
  /**
   * Destination settings for PUSH type inputs.
   * @public
   */
  Destinations?: InputDestinationRequest[] | undefined;

  /**
   * Settings for the devices.
   * @public
   */
  InputDevices?: InputDeviceRequest[] | undefined;

  /**
   * Unique ID of the input.
   * @public
   */
  InputId: string | undefined;

  /**
   * A list of security groups referenced by IDs to attach to the input.
   * @public
   */
  InputSecurityGroups?: string[] | undefined;

  /**
   * A list of the MediaConnect Flow ARNs that you want to use as the source of the input. You can specify as few as one
   * Flow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a
   * separate Availability Zone as this ensures your EML input is redundant to AZ issues.
   * @public
   */
  MediaConnectFlows?: MediaConnectFlowRequest[] | undefined;

  /**
   * Name of the input.
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the role this input assumes during and after creation.
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The source URLs for a PULL-type input. Every PULL type input needs
   * exactly two source URLs for redundancy.
   * Only specify sources for PULL type Inputs. Leave Destinations empty.
   * @public
   */
  Sources?: InputSourceRequest[] | undefined;

  /**
   * The settings associated with an SRT input.
   * @public
   */
  SrtSettings?: SrtSettingsRequest | undefined;

  /**
   * Multicast Input settings.
   * @public
   */
  MulticastSettings?: MulticastSettingsUpdateRequest | undefined;

  /**
   * Include this parameter if the input is a SMPTE 2110 input, to identify the stream sources for this input.
   * @public
   */
  Smpte2110ReceiverGroupSettings?: Smpte2110ReceiverGroupSettings | undefined;

  /**
   * SDI Sources for this Input.
   * @public
   */
  SdiSources?: string[] | undefined;

  /**
   * When using MediaConnect Router as the source of a MediaLive input there's a special handoff that occurs when a router output
   * is created. This group of settings is set on your behalf by the MediaConnect Router service using this set of settings. This
   * setting object can only by used by that service.
   * @public
   */
  SpecialRouterSettings?: SpecialRouterSettings | undefined;
}

/**
 * Placeholder documentation for UpdateInputResponse
 * @public
 */
export interface UpdateInputResponse {
  /**
   * Placeholder documentation for Input
   * @public
   */
  Input?: Input | undefined;
}

/**
 * A request to update an input device.
 * @public
 */
export interface UpdateInputDeviceRequest {
  /**
   * The settings that you want to apply to the HD input device.
   * @public
   */
  HdDeviceSettings?: InputDeviceConfigurableSettings | undefined;

  /**
   * The unique ID of the input device. For example, hd-123456789abcdef.
   * @public
   */
  InputDeviceId: string | undefined;

  /**
   * The name that you assigned to this input device (not the unique ID).
   * @public
   */
  Name?: string | undefined;

  /**
   * The settings that you want to apply to the UHD input device.
   * @public
   */
  UhdDeviceSettings?: InputDeviceConfigurableSettings | undefined;

  /**
   * The Availability Zone you want associated with this input device.
   * @public
   */
  AvailabilityZone?: string | undefined;
}

/**
 * Placeholder documentation for UpdateInputDeviceResponse
 * @public
 */
export interface UpdateInputDeviceResponse {
  /**
   * The unique ARN of the input device.
   * @public
   */
  Arn?: string | undefined;

  /**
   * The state of the connection between the input device and AWS.
   * @public
   */
  ConnectionState?: InputDeviceConnectionState | undefined;

  /**
   * The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the
   * maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device
   * has updated its configuration. SYNCING means that it has not updated its configuration.
   * @public
   */
  DeviceSettingsSyncState?: DeviceSettingsSyncState | undefined;

  /**
   * The status of software on the input device.
   * @public
   */
  DeviceUpdateStatus?: DeviceUpdateStatus | undefined;

  /**
   * Settings that describe an input device that is type HD.
   * @public
   */
  HdDeviceSettings?: InputDeviceHdSettings | undefined;

  /**
   * The unique ID of the input device.
   * @public
   */
  Id?: string | undefined;

  /**
   * The network MAC address of the input device.
   * @public
   */
  MacAddress?: string | undefined;

  /**
   * A name that you specify for the input device.
   * @public
   */
  Name?: string | undefined;

  /**
   * The network settings for the input device.
   * @public
   */
  NetworkSettings?: InputDeviceNetworkSettings | undefined;

  /**
   * The unique serial number of the input device.
   * @public
   */
  SerialNumber?: string | undefined;

  /**
   * The type of the input device.
   * @public
   */
  Type?: InputDeviceType | undefined;

  /**
   * Settings that describe an input device that is type UHD.
   * @public
   */
  UhdDeviceSettings?: InputDeviceUhdSettings | undefined;

  /**
   * A collection of key-value pairs.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The Availability Zone associated with this input device.
   * @public
   */
  AvailabilityZone?: string | undefined;

  /**
   * An array of the ARNs for the MediaLive inputs attached to the device. Returned only if the outputType is MEDIALIVE_INPUT.
   * @public
   */
  MedialiveInputArns?: string[] | undefined;

  /**
   * The output attachment type of the input device. Specifies MEDIACONNECT_FLOW if this device is the source for a MediaConnect flow.
   * Specifies MEDIALIVE_INPUT if this device is the source for a MediaLive input.
   * @public
   */
  OutputType?: InputDeviceOutputType | undefined;
}

/**
 * The request to update some combination of the Input Security Group name and the IPv4 CIDRs the Input Security Group should allow.
 * @public
 */
export interface UpdateInputSecurityGroupRequest {
  /**
   * The id of the Input Security Group to update.
   * @public
   */
  InputSecurityGroupId: string | undefined;

  /**
   * A collection of key-value pairs.
   *
   * @deprecated (since 2024-11-20) This API is deprecated. You must use UpdateTagsForResource instead.
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * List of IPv4 CIDR addresses to whitelist
   * @public
   */
  WhitelistRules?: InputWhitelistRuleCidr[] | undefined;
}

/**
 * Placeholder documentation for UpdateInputSecurityGroupResponse
 * @public
 */
export interface UpdateInputSecurityGroupResponse {
  /**
   * An Input Security Group
   * @public
   */
  SecurityGroup?: InputSecurityGroup | undefined;
}
