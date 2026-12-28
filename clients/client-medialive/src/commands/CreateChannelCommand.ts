// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateChannelRequest, CreateChannelResponse } from "../models/models_1";
import { CreateChannel$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateChannelCommand}.
 */
export interface CreateChannelCommandInput extends CreateChannelRequest {}
/**
 * @public
 *
 * The output of {@link CreateChannelCommand}.
 */
export interface CreateChannelCommandOutput extends CreateChannelResponse, __MetadataBearer {}

/**
 * Creates a new channel
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MediaLiveClient, CreateChannelCommand } from "@aws-sdk/client-medialive"; // ES Modules import
 * // const { MediaLiveClient, CreateChannelCommand } = require("@aws-sdk/client-medialive"); // CommonJS import
 * // import type { MediaLiveClientConfig } from "@aws-sdk/client-medialive";
 * const config = {}; // type is MediaLiveClientConfig
 * const client = new MediaLiveClient(config);
 * const input = { // CreateChannelRequest
 *   CdiInputSpecification: { // CdiInputSpecification
 *     Resolution: "SD" || "HD" || "FHD" || "UHD",
 *   },
 *   ChannelClass: "STANDARD" || "SINGLE_PIPELINE",
 *   Destinations: [ // __listOfOutputDestination
 *     { // OutputDestination
 *       Id: "STRING_VALUE",
 *       MediaPackageSettings: [ // __listOfMediaPackageOutputDestinationSettings
 *         { // MediaPackageOutputDestinationSettings
 *           ChannelId: "STRING_VALUE",
 *           ChannelGroup: "STRING_VALUE",
 *           ChannelName: "STRING_VALUE",
 *           ChannelEndpointId: "STRING_VALUE",
 *           MediaPackageRegionName: "STRING_VALUE",
 *         },
 *       ],
 *       MultiplexSettings: { // MultiplexProgramChannelDestinationSettings
 *         MultiplexId: "STRING_VALUE",
 *         ProgramName: "STRING_VALUE",
 *       },
 *       Settings: [ // __listOfOutputDestinationSettings
 *         { // OutputDestinationSettings
 *           PasswordParam: "STRING_VALUE",
 *           StreamName: "STRING_VALUE",
 *           Url: "STRING_VALUE",
 *           Username: "STRING_VALUE",
 *           VirtualSourceAddress: "STRING_VALUE",
 *         },
 *       ],
 *       SrtSettings: [ // __listOfSrtOutputDestinationSettings
 *         { // SrtOutputDestinationSettings
 *           EncryptionPassphraseSecretArn: "STRING_VALUE",
 *           StreamId: "STRING_VALUE",
 *           Url: "STRING_VALUE",
 *           ConnectionMode: "CALLER" || "LISTENER",
 *           ListenerPort: Number("int"),
 *         },
 *       ],
 *       LogicalInterfaceNames: [ // __listOf__string
 *         "STRING_VALUE",
 *       ],
 *       MediaConnectRouterSettings: [ // __listOfMediaConnectRouterOutputDestinationSettings
 *         { // MediaConnectRouterOutputDestinationSettings
 *           EncryptionType: "AUTOMATIC" || "SECRETS_MANAGER",
 *           SecretArn: "STRING_VALUE",
 *         },
 *       ],
 *     },
 *   ],
 *   EncoderSettings: { // EncoderSettings
 *     AudioDescriptions: [ // __listOfAudioDescription // required
 *       { // AudioDescription
 *         AudioNormalizationSettings: { // AudioNormalizationSettings
 *           Algorithm: "ITU_1770_1" || "ITU_1770_2" || "ITU_1770_3" || "ITU_1770_4",
 *           AlgorithmControl: "CORRECT_AUDIO",
 *           TargetLkfs: Number("double"),
 *           PeakCalculation: "NONE" || "TRUE_PEAK",
 *           PeakLimiterThreshold: Number("double"),
 *         },
 *         AudioSelectorName: "STRING_VALUE", // required
 *         AudioType: "CLEAN_EFFECTS" || "HEARING_IMPAIRED" || "UNDEFINED" || "VISUAL_IMPAIRED_COMMENTARY",
 *         AudioTypeControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 *         AudioWatermarkingSettings: { // AudioWatermarkSettings
 *           NielsenWatermarksSettings: { // NielsenWatermarksSettings
 *             NielsenCbetSettings: { // NielsenCBET
 *               CbetCheckDigitString: "STRING_VALUE", // required
 *               CbetStepaside: "DISABLED" || "ENABLED", // required
 *               Csid: "STRING_VALUE", // required
 *             },
 *             NielsenDistributionType: "FINAL_DISTRIBUTOR" || "PROGRAM_CONTENT",
 *             NielsenNaesIiNwSettings: { // NielsenNaesIiNw
 *               CheckDigitString: "STRING_VALUE", // required
 *               Sid: Number("double"), // required
 *               Timezone: "AMERICA_PUERTO_RICO" || "US_ALASKA" || "US_ARIZONA" || "US_CENTRAL" || "US_EASTERN" || "US_HAWAII" || "US_MOUNTAIN" || "US_PACIFIC" || "US_SAMOA" || "UTC",
 *             },
 *             NielsenNwOnlySettings: { // NielsenNwOnly
 *               CheckDigitString: "STRING_VALUE", // required
 *               Sid: Number("double"), // required
 *               Timezone: "AMERICA_PUERTO_RICO" || "US_ALASKA" || "US_ARIZONA" || "US_CENTRAL" || "US_EASTERN" || "US_HAWAII" || "US_MOUNTAIN" || "US_PACIFIC" || "US_SAMOA" || "UTC",
 *             },
 *           },
 *         },
 *         CodecSettings: { // AudioCodecSettings
 *           AacSettings: { // AacSettings
 *             Bitrate: Number("double"),
 *             CodingMode: "AD_RECEIVER_MIX" || "CODING_MODE_1_0" || "CODING_MODE_1_1" || "CODING_MODE_2_0" || "CODING_MODE_5_1",
 *             InputType: "BROADCASTER_MIXED_AD" || "NORMAL",
 *             Profile: "HEV1" || "HEV2" || "LC",
 *             RateControlMode: "CBR" || "VBR",
 *             RawFormat: "LATM_LOAS" || "NONE",
 *             SampleRate: Number("double"),
 *             Spec: "MPEG2" || "MPEG4",
 *             VbrQuality: "HIGH" || "LOW" || "MEDIUM_HIGH" || "MEDIUM_LOW",
 *           },
 *           Ac3Settings: { // Ac3Settings
 *             Bitrate: Number("double"),
 *             BitstreamMode: "COMMENTARY" || "COMPLETE_MAIN" || "DIALOGUE" || "EMERGENCY" || "HEARING_IMPAIRED" || "MUSIC_AND_EFFECTS" || "VISUALLY_IMPAIRED" || "VOICE_OVER",
 *             CodingMode: "CODING_MODE_1_0" || "CODING_MODE_1_1" || "CODING_MODE_2_0" || "CODING_MODE_3_2_LFE",
 *             Dialnorm: Number("int"),
 *             DrcProfile: "FILM_STANDARD" || "NONE",
 *             LfeFilter: "DISABLED" || "ENABLED",
 *             MetadataControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 *             AttenuationControl: "ATTENUATE_3_DB" || "NONE",
 *           },
 *           Eac3AtmosSettings: { // Eac3AtmosSettings
 *             Bitrate: Number("double"),
 *             CodingMode: "CODING_MODE_5_1_4" || "CODING_MODE_7_1_4" || "CODING_MODE_9_1_6",
 *             Dialnorm: Number("int"),
 *             DrcLine: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             DrcRf: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             HeightTrim: Number("double"),
 *             SurroundTrim: Number("double"),
 *           },
 *           Eac3Settings: { // Eac3Settings
 *             AttenuationControl: "ATTENUATE_3_DB" || "NONE",
 *             Bitrate: Number("double"),
 *             BitstreamMode: "COMMENTARY" || "COMPLETE_MAIN" || "EMERGENCY" || "HEARING_IMPAIRED" || "VISUALLY_IMPAIRED",
 *             CodingMode: "CODING_MODE_1_0" || "CODING_MODE_2_0" || "CODING_MODE_3_2",
 *             DcFilter: "DISABLED" || "ENABLED",
 *             Dialnorm: Number("int"),
 *             DrcLine: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             DrcRf: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             LfeControl: "LFE" || "NO_LFE",
 *             LfeFilter: "DISABLED" || "ENABLED",
 *             LoRoCenterMixLevel: Number("double"),
 *             LoRoSurroundMixLevel: Number("double"),
 *             LtRtCenterMixLevel: Number("double"),
 *             LtRtSurroundMixLevel: Number("double"),
 *             MetadataControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 *             PassthroughControl: "NO_PASSTHROUGH" || "WHEN_POSSIBLE",
 *             PhaseControl: "NO_SHIFT" || "SHIFT_90_DEGREES",
 *             StereoDownmix: "DPL2" || "LO_RO" || "LT_RT" || "NOT_INDICATED",
 *             SurroundExMode: "DISABLED" || "ENABLED" || "NOT_INDICATED",
 *             SurroundMode: "DISABLED" || "ENABLED" || "NOT_INDICATED",
 *           },
 *           Mp2Settings: { // Mp2Settings
 *             Bitrate: Number("double"),
 *             CodingMode: "CODING_MODE_1_0" || "CODING_MODE_2_0",
 *             SampleRate: Number("double"),
 *           },
 *           PassThroughSettings: {},
 *           WavSettings: { // WavSettings
 *             BitDepth: Number("double"),
 *             CodingMode: "CODING_MODE_1_0" || "CODING_MODE_2_0" || "CODING_MODE_4_0" || "CODING_MODE_8_0",
 *             SampleRate: Number("double"),
 *           },
 *           Ac4Settings: { // Ac4Settings
 *             Bitrate: Number("double"),
 *             DialogueEnhancementMaxGain: Number("double"),
 *             DynamicRangeCompressionFlatPanelTv: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             DynamicRangeCompressionHomeTheater: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             DynamicRangeCompressionPortableHeadphones: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             DynamicRangeCompressionPortableSpeakers: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 *             HeightDownmixGain: "AUTO" || "GAIN_0_0" || "GAIN_MINUS_12_0" || "GAIN_MINUS_1_5" || "GAIN_MINUS_3_0" || "GAIN_MINUS_4_5" || "GAIN_MINUS_6_0" || "GAIN_MINUS_9_0" || "GAIN_MINUS_INF",
 *             HeightDownmixTarget: "AUTO" || "FRONT" || "FRONT_AND_SURROUND" || "SURROUND",
 *             LoRoCenterMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_PLUS_1_5" || "LEVEL_PLUS_3_0",
 *             LoRoSurroundMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_MINUS_INF",
 *             LtRtCenterMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_PLUS_1_5" || "LEVEL_PLUS_3_0",
 *             LtRtSurroundMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_MINUS_INF",
 *             Presentations: [ // __listOfAc4Presentation
 *               { // Ac4Presentation
 *                 Bed: { // Ac4Bed
 *                   BitstreamMode: "COMPLETE_MAIN" || "EMERGENCY",
 *                   CodingMode: "CODING_MODE_2_0" || "CODING_MODE_5_1" || "CODING_MODE_5_1_4",
 *                 },
 *                 Name: "STRING_VALUE",
 *               },
 *             ],
 *             StereoDownmix: "AUTO" || "LO_RO" || "LT_RT",
 *           },
 *         },
 *         LanguageCode: "STRING_VALUE",
 *         LanguageCodeControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 *         Name: "STRING_VALUE", // required
 *         RemixSettings: { // RemixSettings
 *           ChannelMappings: [ // __listOfAudioChannelMapping // required
 *             { // AudioChannelMapping
 *               InputChannelLevels: [ // __listOfInputChannelLevel // required
 *                 { // InputChannelLevel
 *                   Gain: Number("int"), // required
 *                   InputChannel: Number("int"), // required
 *                 },
 *               ],
 *               OutputChannel: Number("int"), // required
 *             },
 *           ],
 *           ChannelsIn: Number("int"),
 *           ChannelsOut: Number("int"),
 *         },
 *         StreamName: "STRING_VALUE",
 *         AudioDashRoles: [ // __listOfDashRoleAudio
 *           "ALTERNATE" || "COMMENTARY" || "DESCRIPTION" || "DUB" || "EMERGENCY" || "ENHANCED-AUDIO-INTELLIGIBILITY" || "KARAOKE" || "MAIN" || "SUPPLEMENTARY",
 *         ],
 *         DvbDashAccessibility: "DVBDASH_1_VISUALLY_IMPAIRED" || "DVBDASH_2_HARD_OF_HEARING" || "DVBDASH_3_SUPPLEMENTAL_COMMENTARY" || "DVBDASH_4_DIRECTORS_COMMENTARY" || "DVBDASH_5_EDUCATIONAL_NOTES" || "DVBDASH_6_MAIN_PROGRAM" || "DVBDASH_7_CLEAN_FEED",
 *         AribDynamicAudioTrack: Number("int"),
 *       },
 *     ],
 *     AvailBlanking: { // AvailBlanking
 *       AvailBlankingImage: { // InputLocation
 *         PasswordParam: "STRING_VALUE",
 *         Uri: "STRING_VALUE", // required
 *         Username: "STRING_VALUE",
 *       },
 *       State: "DISABLED" || "ENABLED",
 *     },
 *     AvailConfiguration: { // AvailConfiguration
 *       AvailSettings: { // AvailSettings
 *         Esam: { // Esam
 *           AcquisitionPointId: "STRING_VALUE", // required
 *           AdAvailOffset: Number("int"),
 *           PasswordParam: "STRING_VALUE",
 *           PoisEndpoint: "STRING_VALUE", // required
 *           Username: "STRING_VALUE",
 *           ZoneIdentity: "STRING_VALUE",
 *         },
 *         Scte35SpliceInsert: { // Scte35SpliceInsert
 *           AdAvailOffset: Number("int"),
 *           NoRegionalBlackoutFlag: "FOLLOW" || "IGNORE",
 *           WebDeliveryAllowedFlag: "FOLLOW" || "IGNORE",
 *         },
 *         Scte35TimeSignalApos: { // Scte35TimeSignalApos
 *           AdAvailOffset: Number("int"),
 *           NoRegionalBlackoutFlag: "FOLLOW" || "IGNORE",
 *           WebDeliveryAllowedFlag: "FOLLOW" || "IGNORE",
 *         },
 *       },
 *       Scte35SegmentationScope: "ALL_OUTPUT_GROUPS" || "SCTE35_ENABLED_OUTPUT_GROUPS",
 *     },
 *     BlackoutSlate: { // BlackoutSlate
 *       BlackoutSlateImage: {
 *         PasswordParam: "STRING_VALUE",
 *         Uri: "STRING_VALUE", // required
 *         Username: "STRING_VALUE",
 *       },
 *       NetworkEndBlackout: "DISABLED" || "ENABLED",
 *       NetworkEndBlackoutImage: {
 *         PasswordParam: "STRING_VALUE",
 *         Uri: "STRING_VALUE", // required
 *         Username: "STRING_VALUE",
 *       },
 *       NetworkId: "STRING_VALUE",
 *       State: "DISABLED" || "ENABLED",
 *     },
 *     CaptionDescriptions: [ // __listOfCaptionDescription
 *       { // CaptionDescription
 *         Accessibility: "DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES" || "IMPLEMENTS_ACCESSIBILITY_FEATURES",
 *         CaptionSelectorName: "STRING_VALUE", // required
 *         DestinationSettings: { // CaptionDestinationSettings
 *           AribDestinationSettings: {},
 *           BurnInDestinationSettings: { // BurnInDestinationSettings
 *             Alignment: "CENTERED" || "LEFT" || "SMART",
 *             BackgroundColor: "BLACK" || "NONE" || "WHITE",
 *             BackgroundOpacity: Number("int"),
 *             Font: {
 *               PasswordParam: "STRING_VALUE",
 *               Uri: "STRING_VALUE", // required
 *               Username: "STRING_VALUE",
 *             },
 *             FontColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 *             FontOpacity: Number("int"),
 *             FontResolution: Number("int"),
 *             FontSize: "STRING_VALUE",
 *             OutlineColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 *             OutlineSize: Number("int"),
 *             ShadowColor: "BLACK" || "NONE" || "WHITE",
 *             ShadowOpacity: Number("int"),
 *             ShadowXOffset: Number("int"),
 *             ShadowYOffset: Number("int"),
 *             TeletextGridControl: "FIXED" || "SCALED",
 *             XPosition: Number("int"),
 *             YPosition: Number("int"),
 *             SubtitleRows: "ROWS_16" || "ROWS_20" || "ROWS_24",
 *           },
 *           DvbSubDestinationSettings: { // DvbSubDestinationSettings
 *             Alignment: "CENTERED" || "LEFT" || "SMART",
 *             BackgroundColor: "BLACK" || "NONE" || "WHITE",
 *             BackgroundOpacity: Number("int"),
 *             Font: {
 *               PasswordParam: "STRING_VALUE",
 *               Uri: "STRING_VALUE", // required
 *               Username: "STRING_VALUE",
 *             },
 *             FontColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 *             FontOpacity: Number("int"),
 *             FontResolution: Number("int"),
 *             FontSize: "STRING_VALUE",
 *             OutlineColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 *             OutlineSize: Number("int"),
 *             ShadowColor: "BLACK" || "NONE" || "WHITE",
 *             ShadowOpacity: Number("int"),
 *             ShadowXOffset: Number("int"),
 *             ShadowYOffset: Number("int"),
 *             TeletextGridControl: "FIXED" || "SCALED",
 *             XPosition: Number("int"),
 *             YPosition: Number("int"),
 *             SubtitleRows: "ROWS_16" || "ROWS_20" || "ROWS_24",
 *           },
 *           EbuTtDDestinationSettings: { // EbuTtDDestinationSettings
 *             CopyrightHolder: "STRING_VALUE",
 *             FillLineGap: "DISABLED" || "ENABLED",
 *             FontFamily: "STRING_VALUE",
 *             StyleControl: "EXCLUDE" || "INCLUDE",
 *             DefaultFontSize: Number("int"),
 *             DefaultLineHeight: Number("int"),
 *           },
 *           EmbeddedDestinationSettings: { // EmbeddedDestinationSettings
 *             Position: { // EmbeddedCaptionPositionSettings
 *               YPositionLine: Number("int"),
 *             },
 *             StyleControl: "MANUAL" || "PASSTHROUGH",
 *             CaptionServiceChannel: Number("int"),
 *             EmbeddedMode: "EMBEDDED_608_AND_708" || "EMBEDDED_608_ONLY" || "EMBEDDED_708_ONLY",
 *           },
 *           EmbeddedPlusScte20DestinationSettings: {},
 *           RtmpCaptionInfoDestinationSettings: {},
 *           Scte20PlusEmbeddedDestinationSettings: {},
 *           Scte27DestinationSettings: {},
 *           SmpteTtDestinationSettings: {},
 *           TeletextDestinationSettings: {},
 *           TtmlDestinationSettings: { // TtmlDestinationSettings
 *             StyleControl: "PASSTHROUGH" || "USE_CONFIGURED" || "MANUAL",
 *             Position: { // TextCaptionPositionSettings
 *               YPositionPercentage: Number("int"),
 *             },
 *           },
 *           WebvttDestinationSettings: { // WebvttDestinationSettings
 *             StyleControl: "NO_STYLE_DATA" || "PASSTHROUGH" || "MANUAL",
 *             Position: {
 *               YPositionPercentage: Number("int"),
 *             },
 *           },
 *         },
 *         LanguageCode: "STRING_VALUE",
 *         LanguageDescription: "STRING_VALUE",
 *         Name: "STRING_VALUE", // required
 *         CaptionDashRoles: [ // __listOfDashRoleCaption
 *           "ALTERNATE" || "CAPTION" || "COMMENTARY" || "DESCRIPTION" || "DUB" || "EASYREADER" || "EMERGENCY" || "FORCED-SUBTITLE" || "KARAOKE" || "MAIN" || "METADATA" || "SUBTITLE" || "SUPPLEMENTARY",
 *         ],
 *         DvbDashAccessibility: "DVBDASH_1_VISUALLY_IMPAIRED" || "DVBDASH_2_HARD_OF_HEARING" || "DVBDASH_3_SUPPLEMENTAL_COMMENTARY" || "DVBDASH_4_DIRECTORS_COMMENTARY" || "DVBDASH_5_EDUCATIONAL_NOTES" || "DVBDASH_6_MAIN_PROGRAM" || "DVBDASH_7_CLEAN_FEED",
 *       },
 *     ],
 *     FeatureActivations: { // FeatureActivations
 *       InputPrepareScheduleActions: "DISABLED" || "ENABLED",
 *       OutputStaticImageOverlayScheduleActions: "DISABLED" || "ENABLED",
 *     },
 *     GlobalConfiguration: { // GlobalConfiguration
 *       InitialAudioGain: Number("int"),
 *       InputEndAction: "NONE" || "SWITCH_AND_LOOP_INPUTS",
 *       InputLossBehavior: { // InputLossBehavior
 *         BlackFrameMsec: Number("int"),
 *         InputLossImageColor: "STRING_VALUE",
 *         InputLossImageSlate: "<InputLocation>",
 *         InputLossImageType: "COLOR" || "SLATE",
 *         RepeatFrameMsec: Number("int"),
 *       },
 *       OutputLockingMode: "EPOCH_LOCKING" || "PIPELINE_LOCKING" || "DISABLED",
 *       OutputTimingSource: "INPUT_CLOCK" || "SYSTEM_CLOCK",
 *       SupportLowFramerateInputs: "DISABLED" || "ENABLED",
 *       OutputLockingSettings: { // OutputLockingSettings
 *         EpochLockingSettings: { // EpochLockingSettings
 *           CustomEpoch: "STRING_VALUE",
 *           JamSyncTime: "STRING_VALUE",
 *         },
 *         PipelineLockingSettings: { // PipelineLockingSettings
 *           PipelineLockingMethod: "SOURCE_TIMECODE" || "VIDEO_ALIGNMENT",
 *           CustomEpoch: "STRING_VALUE",
 *         },
 *         DisabledLockingSettings: { // DisabledLockingSettings
 *           CustomEpoch: "STRING_VALUE",
 *         },
 *       },
 *     },
 *     MotionGraphicsConfiguration: { // MotionGraphicsConfiguration
 *       MotionGraphicsInsertion: "DISABLED" || "ENABLED",
 *       MotionGraphicsSettings: { // MotionGraphicsSettings
 *         HtmlMotionGraphicsSettings: {},
 *       },
 *       MotionGraphicsOverlays: [ // __listOfMotionGraphicsOverlay
 *         { // MotionGraphicsOverlay
 *           Name: "STRING_VALUE", // required
 *           VideoDescriptionNames: [ // required
 *             "STRING_VALUE",
 *           ],
 *         },
 *       ],
 *     },
 *     NielsenConfiguration: { // NielsenConfiguration
 *       DistributorId: "STRING_VALUE",
 *       NielsenPcmToId3Tagging: "DISABLED" || "ENABLED",
 *     },
 *     OutputGroups: [ // __listOfOutputGroup // required
 *       { // OutputGroup
 *         Name: "STRING_VALUE",
 *         OutputGroupSettings: { // OutputGroupSettings
 *           ArchiveGroupSettings: { // ArchiveGroupSettings
 *             ArchiveCdnSettings: { // ArchiveCdnSettings
 *               ArchiveS3Settings: { // ArchiveS3Settings
 *                 CannedAcl: "AUTHENTICATED_READ" || "BUCKET_OWNER_FULL_CONTROL" || "BUCKET_OWNER_READ" || "PUBLIC_READ",
 *               },
 *             },
 *             Destination: { // OutputLocationRef
 *               DestinationRefId: "STRING_VALUE",
 *             },
 *             RolloverInterval: Number("int"),
 *           },
 *           FrameCaptureGroupSettings: { // FrameCaptureGroupSettings
 *             Destination: {
 *               DestinationRefId: "STRING_VALUE",
 *             },
 *             FrameCaptureCdnSettings: { // FrameCaptureCdnSettings
 *               FrameCaptureS3Settings: { // FrameCaptureS3Settings
 *                 CannedAcl: "AUTHENTICATED_READ" || "BUCKET_OWNER_FULL_CONTROL" || "BUCKET_OWNER_READ" || "PUBLIC_READ",
 *               },
 *             },
 *           },
 *           HlsGroupSettings: { // HlsGroupSettings
 *             AdMarkers: [ // __listOfHlsAdMarkers
 *               "ADOBE" || "ELEMENTAL" || "ELEMENTAL_SCTE35",
 *             ],
 *             BaseUrlContent: "STRING_VALUE",
 *             BaseUrlContent1: "STRING_VALUE",
 *             BaseUrlManifest: "STRING_VALUE",
 *             BaseUrlManifest1: "STRING_VALUE",
 *             CaptionLanguageMappings: [ // __listOfCaptionLanguageMapping
 *               { // CaptionLanguageMapping
 *                 CaptionChannel: Number("int"), // required
 *                 LanguageCode: "STRING_VALUE", // required
 *                 LanguageDescription: "STRING_VALUE", // required
 *               },
 *             ],
 *             CaptionLanguageSetting: "INSERT" || "NONE" || "OMIT",
 *             ClientCache: "DISABLED" || "ENABLED",
 *             CodecSpecification: "RFC_4281" || "RFC_6381",
 *             ConstantIv: "STRING_VALUE",
 *             Destination: {
 *               DestinationRefId: "STRING_VALUE",
 *             },
 *             DirectoryStructure: "SINGLE_DIRECTORY" || "SUBDIRECTORY_PER_STREAM",
 *             DiscontinuityTags: "INSERT" || "NEVER_INSERT",
 *             EncryptionType: "AES128" || "SAMPLE_AES",
 *             HlsCdnSettings: { // HlsCdnSettings
 *               HlsAkamaiSettings: { // HlsAkamaiSettings
 *                 ConnectionRetryInterval: Number("int"),
 *                 FilecacheDuration: Number("int"),
 *                 HttpTransferMode: "CHUNKED" || "NON_CHUNKED",
 *                 NumRetries: Number("int"),
 *                 RestartDelay: Number("int"),
 *                 Salt: "STRING_VALUE",
 *                 Token: "STRING_VALUE",
 *               },
 *               HlsBasicPutSettings: { // HlsBasicPutSettings
 *                 ConnectionRetryInterval: Number("int"),
 *                 FilecacheDuration: Number("int"),
 *                 NumRetries: Number("int"),
 *                 RestartDelay: Number("int"),
 *               },
 *               HlsMediaStoreSettings: { // HlsMediaStoreSettings
 *                 ConnectionRetryInterval: Number("int"),
 *                 FilecacheDuration: Number("int"),
 *                 MediaStoreStorageClass: "TEMPORAL",
 *                 NumRetries: Number("int"),
 *                 RestartDelay: Number("int"),
 *               },
 *               HlsS3Settings: { // HlsS3Settings
 *                 CannedAcl: "AUTHENTICATED_READ" || "BUCKET_OWNER_FULL_CONTROL" || "BUCKET_OWNER_READ" || "PUBLIC_READ",
 *               },
 *               HlsWebdavSettings: { // HlsWebdavSettings
 *                 ConnectionRetryInterval: Number("int"),
 *                 FilecacheDuration: Number("int"),
 *                 HttpTransferMode: "CHUNKED" || "NON_CHUNKED",
 *                 NumRetries: Number("int"),
 *                 RestartDelay: Number("int"),
 *               },
 *             },
 *             HlsId3SegmentTagging: "DISABLED" || "ENABLED",
 *             IFrameOnlyPlaylists: "DISABLED" || "STANDARD",
 *             IncompleteSegmentBehavior: "AUTO" || "SUPPRESS",
 *             IndexNSegments: Number("int"),
 *             InputLossAction: "EMIT_OUTPUT" || "PAUSE_OUTPUT",
 *             IvInManifest: "EXCLUDE" || "INCLUDE",
 *             IvSource: "EXPLICIT" || "FOLLOWS_SEGMENT_NUMBER",
 *             KeepSegments: Number("int"),
 *             KeyFormat: "STRING_VALUE",
 *             KeyFormatVersions: "STRING_VALUE",
 *             KeyProviderSettings: { // KeyProviderSettings
 *               StaticKeySettings: { // StaticKeySettings
 *                 KeyProviderServer: "<InputLocation>",
 *                 StaticKeyValue: "STRING_VALUE", // required
 *               },
 *             },
 *             ManifestCompression: "GZIP" || "NONE",
 *             ManifestDurationFormat: "FLOATING_POINT" || "INTEGER",
 *             MinSegmentLength: Number("int"),
 *             Mode: "LIVE" || "VOD",
 *             OutputSelection: "MANIFESTS_AND_SEGMENTS" || "SEGMENTS_ONLY" || "VARIANT_MANIFESTS_AND_SEGMENTS",
 *             ProgramDateTime: "EXCLUDE" || "INCLUDE",
 *             ProgramDateTimeClock: "INITIALIZE_FROM_OUTPUT_TIMECODE" || "SYSTEM_CLOCK",
 *             ProgramDateTimePeriod: Number("int"),
 *             RedundantManifest: "DISABLED" || "ENABLED",
 *             SegmentLength: Number("int"),
 *             SegmentationMode: "USE_INPUT_SEGMENTATION" || "USE_SEGMENT_DURATION",
 *             SegmentsPerSubdirectory: Number("int"),
 *             StreamInfResolution: "EXCLUDE" || "INCLUDE",
 *             TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 *             TimedMetadataId3Period: Number("int"),
 *             TimestampDeltaMilliseconds: Number("int"),
 *             TsFileMode: "SEGMENTED_FILES" || "SINGLE_FILE",
 *           },
 *           MediaPackageGroupSettings: { // MediaPackageGroupSettings
 *             Destination: {
 *               DestinationRefId: "STRING_VALUE",
 *             },
 *             MediapackageV2GroupSettings: { // MediaPackageV2GroupSettings
 *               CaptionLanguageMappings: [
 *                 {
 *                   CaptionChannel: Number("int"), // required
 *                   LanguageCode: "STRING_VALUE", // required
 *                   LanguageDescription: "STRING_VALUE", // required
 *                 },
 *               ],
 *               Id3Behavior: "DISABLED" || "ENABLED",
 *               KlvBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *               NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *               Scte35Type: "NONE" || "SCTE_35_WITHOUT_SEGMENTATION" || "SCTE_35_WITHOUT_IDR",
 *               SegmentLength: Number("int"),
 *               SegmentLengthUnits: "MILLISECONDS" || "SECONDS",
 *               TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 *               TimedMetadataId3Period: Number("int"),
 *               TimedMetadataPassthrough: "DISABLED" || "ENABLED",
 *               AdditionalDestinations: [ // __listOfMediaPackageAdditionalDestinations
 *                 { // MediaPackageAdditionalDestinations
 *                   Destination: {
 *                     DestinationRefId: "STRING_VALUE",
 *                   },
 *                 },
 *               ],
 *               WatermarkingSettings: { // MediaPackageV2WatermarkingSettings
 *                 MediaPackageV2AbWatermarkerIrdetoSettings: { // MediaPackageV2AbWatermarkerIrdetoSettings
 *                   AdditionalDestinationsAlternateDestinations: [ // __listOfOutputLocationRef
 *                     "<OutputLocationRef>",
 *                   ],
 *                   AlternateDestination: "<OutputLocationRef>", // required
 *                   CustomProfile: { // AbWatermarkingCustomProfile
 *                     EmbeddingFrequency: Number("double"), // required
 *                     SceneCut: Number("double"), // required
 *                     TargetPsnr: Number("double"), // required
 *                     FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 *                     InitialOffset: Number("int"),
 *                   },
 *                   License: "STRING_VALUE",
 *                   OperatorId: Number("int"), // required
 *                   PolyPeriod: Number("int"),
 *                   Profile: "CAMCORDING" || "CUSTOM" || "DEFAULT" || "HQ" || "MEZZANINE" || "ROBUST" || "VMASK", // required
 *                   WatermarkIdLength: "ID_2048" || "ID_512",
 *                   VmaskProfile: { // AbWatermarkingVmaskProfile
 *                     EmbeddingFrequency: Number("double"), // required
 *                     FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 *                     InitialOffset: Number("int"),
 *                     Preset: "CUSTOM" || "LIGHT" || "MEDIUM" || "STRONG", // required
 *                     PsnrHf: Number("double"),
 *                     PsnrLf: Number("double"),
 *                     SceneCut: Number("double"), // required
 *                     Strength: Number("double"),
 *                   },
 *                 },
 *               },
 *               CaptionLanguageSetting: "AUTO" || "NONE",
 *             },
 *           },
 *           MsSmoothGroupSettings: { // MsSmoothGroupSettings
 *             AcquisitionPointId: "STRING_VALUE",
 *             AudioOnlyTimecodeControl: "PASSTHROUGH" || "USE_CONFIGURED_CLOCK",
 *             CertificateMode: "SELF_SIGNED" || "VERIFY_AUTHENTICITY",
 *             ConnectionRetryInterval: Number("int"),
 *             Destination: "<OutputLocationRef>", // required
 *             EventId: "STRING_VALUE",
 *             EventIdMode: "NO_EVENT_ID" || "USE_CONFIGURED" || "USE_TIMESTAMP",
 *             EventStopBehavior: "NONE" || "SEND_EOS",
 *             FilecacheDuration: Number("int"),
 *             FragmentLength: Number("int"),
 *             InputLossAction: "EMIT_OUTPUT" || "PAUSE_OUTPUT",
 *             NumRetries: Number("int"),
 *             RestartDelay: Number("int"),
 *             SegmentationMode: "USE_INPUT_SEGMENTATION" || "USE_SEGMENT_DURATION",
 *             SendDelayMs: Number("int"),
 *             SparseTrackType: "NONE" || "SCTE_35" || "SCTE_35_WITHOUT_SEGMENTATION",
 *             StreamManifestBehavior: "DO_NOT_SEND" || "SEND",
 *             TimestampOffset: "STRING_VALUE",
 *             TimestampOffsetMode: "USE_CONFIGURED_OFFSET" || "USE_EVENT_START_DATE",
 *           },
 *           MultiplexGroupSettings: {},
 *           RtmpGroupSettings: { // RtmpGroupSettings
 *             AdMarkers: [ // __listOfRtmpAdMarkers
 *               "ON_CUE_POINT_SCTE35",
 *             ],
 *             AuthenticationScheme: "AKAMAI" || "COMMON",
 *             CacheFullBehavior: "DISCONNECT_IMMEDIATELY" || "WAIT_FOR_SERVER",
 *             CacheLength: Number("int"),
 *             CaptionData: "ALL" || "FIELD1_608" || "FIELD1_AND_FIELD2_608",
 *             InputLossAction: "EMIT_OUTPUT" || "PAUSE_OUTPUT",
 *             RestartDelay: Number("int"),
 *             IncludeFillerNalUnits: "AUTO" || "DROP" || "INCLUDE",
 *           },
 *           UdpGroupSettings: { // UdpGroupSettings
 *             InputLossAction: "DROP_PROGRAM" || "DROP_TS" || "EMIT_PROGRAM",
 *             TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 *             TimedMetadataId3Period: Number("int"),
 *           },
 *           CmafIngestGroupSettings: { // CmafIngestGroupSettings
 *             Destination: "<OutputLocationRef>", // required
 *             NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *             Scte35Type: "NONE" || "SCTE_35_WITHOUT_SEGMENTATION" || "SCTE_35_WITHOUT_IDR",
 *             SegmentLength: Number("int"),
 *             SegmentLengthUnits: "MILLISECONDS" || "SECONDS",
 *             SendDelayMs: Number("int"),
 *             KlvBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *             KlvNameModifier: "STRING_VALUE",
 *             NielsenId3NameModifier: "STRING_VALUE",
 *             Scte35NameModifier: "STRING_VALUE",
 *             Id3Behavior: "DISABLED" || "ENABLED",
 *             Id3NameModifier: "STRING_VALUE",
 *             CaptionLanguageMappings: [ // __listOfCmafIngestCaptionLanguageMapping
 *               { // CmafIngestCaptionLanguageMapping
 *                 CaptionChannel: Number("int"), // required
 *                 LanguageCode: "STRING_VALUE", // required
 *               },
 *             ],
 *             TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 *             TimedMetadataId3Period: Number("int"),
 *             TimedMetadataPassthrough: "DISABLED" || "ENABLED",
 *             AdditionalDestinations: [ // __listOfAdditionalDestinations
 *               { // AdditionalDestinations
 *                 Destination: "<OutputLocationRef>", // required
 *               },
 *             ],
 *             WatermarkingSettings: { // CmafIngestWatermarkingSettings
 *               CmafIngestAbWatermarkerIrdetoSettings: { // CmafIngestAbWatermarkerIrdetoSettings
 *                 AdditionalDestinationsAlternateDestinations: [
 *                   "<OutputLocationRef>",
 *                 ],
 *                 AlternateDestination: "<OutputLocationRef>", // required
 *                 CustomProfile: {
 *                   EmbeddingFrequency: Number("double"), // required
 *                   SceneCut: Number("double"), // required
 *                   TargetPsnr: Number("double"), // required
 *                   FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 *                   InitialOffset: Number("int"),
 *                 },
 *                 License: "STRING_VALUE",
 *                 OperatorId: Number("int"), // required
 *                 PolyPeriod: Number("int"),
 *                 Profile: "CAMCORDING" || "CUSTOM" || "DEFAULT" || "HQ" || "MEZZANINE" || "ROBUST" || "VMASK", // required
 *                 WatermarkIdLength: "ID_2048" || "ID_512",
 *                 VmaskProfile: {
 *                   EmbeddingFrequency: Number("double"), // required
 *                   FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 *                   InitialOffset: Number("int"),
 *                   Preset: "CUSTOM" || "LIGHT" || "MEDIUM" || "STRONG", // required
 *                   PsnrHf: Number("double"),
 *                   PsnrLf: Number("double"),
 *                   SceneCut: Number("double"), // required
 *                   Strength: Number("double"),
 *                 },
 *               },
 *             },
 *           },
 *           SrtGroupSettings: { // SrtGroupSettings
 *             InputLossAction: "DROP_PROGRAM" || "DROP_TS" || "EMIT_PROGRAM",
 *           },
 *           MediaConnectRouterGroupSettings: { // MediaConnectRouterGroupSettings
 *             AvailabilityZones: "<__listOf__string>",
 *           },
 *         },
 *         Outputs: [ // __listOfOutput // required
 *           { // Output
 *             AudioDescriptionNames: "<__listOf__string>",
 *             CaptionDescriptionNames: "<__listOf__string>",
 *             OutputName: "STRING_VALUE",
 *             OutputSettings: { // OutputSettings
 *               ArchiveOutputSettings: { // ArchiveOutputSettings
 *                 ContainerSettings: { // ArchiveContainerSettings
 *                   M2tsSettings: { // M2tsSettings
 *                     AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 *                     Arib: "DISABLED" || "ENABLED",
 *                     AribCaptionsPid: "STRING_VALUE",
 *                     AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 *                     AudioBufferModel: "ATSC" || "DVB",
 *                     AudioFramesPerPes: Number("int"),
 *                     AudioPids: "STRING_VALUE",
 *                     AudioStreamType: "ATSC" || "DVB",
 *                     Bitrate: Number("int"),
 *                     BufferModel: "MULTIPLEX" || "NONE",
 *                     CcDescriptor: "DISABLED" || "ENABLED",
 *                     DvbNitSettings: { // DvbNitSettings
 *                       NetworkId: Number("int"), // required
 *                       NetworkName: "STRING_VALUE", // required
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbSdtSettings: { // DvbSdtSettings
 *                       OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 *                       RepInterval: Number("int"),
 *                       ServiceName: "STRING_VALUE",
 *                       ServiceProviderName: "STRING_VALUE",
 *                     },
 *                     DvbSubPids: "STRING_VALUE",
 *                     DvbTdtSettings: { // DvbTdtSettings
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbTeletextPid: "STRING_VALUE",
 *                     Ebif: "NONE" || "PASSTHROUGH",
 *                     EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 *                     EbpLookaheadMs: Number("int"),
 *                     EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 *                     EcmPid: "STRING_VALUE",
 *                     EsRateInPes: "EXCLUDE" || "INCLUDE",
 *                     EtvPlatformPid: "STRING_VALUE",
 *                     EtvSignalPid: "STRING_VALUE",
 *                     FragmentTime: Number("double"),
 *                     Klv: "NONE" || "PASSTHROUGH",
 *                     KlvDataPids: "STRING_VALUE",
 *                     NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     NullPacketBitrate: Number("double"),
 *                     PatInterval: Number("int"),
 *                     PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 *                     PcrPeriod: Number("int"),
 *                     PcrPid: "STRING_VALUE",
 *                     PmtInterval: Number("int"),
 *                     PmtPid: "STRING_VALUE",
 *                     ProgramNum: Number("int"),
 *                     RateMode: "CBR" || "VBR",
 *                     Scte27Pids: "STRING_VALUE",
 *                     Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 *                     Scte35Pid: "STRING_VALUE",
 *                     SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 *                     SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 *                     SegmentationTime: Number("double"),
 *                     TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     TimedMetadataPid: "STRING_VALUE",
 *                     TransportStreamId: Number("int"),
 *                     VideoPid: "STRING_VALUE",
 *                     Scte35PrerollPullupMilliseconds: Number("double"),
 *                   },
 *                   RawSettings: {},
 *                 },
 *                 Extension: "STRING_VALUE",
 *                 NameModifier: "STRING_VALUE",
 *               },
 *               FrameCaptureOutputSettings: { // FrameCaptureOutputSettings
 *                 NameModifier: "STRING_VALUE",
 *               },
 *               HlsOutputSettings: { // HlsOutputSettings
 *                 H265PackagingType: "HEV1" || "HVC1",
 *                 HlsSettings: { // HlsSettings
 *                   AudioOnlyHlsSettings: { // AudioOnlyHlsSettings
 *                     AudioGroupId: "STRING_VALUE",
 *                     AudioOnlyImage: "<InputLocation>",
 *                     AudioTrackType: "ALTERNATE_AUDIO_AUTO_SELECT" || "ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT" || "ALTERNATE_AUDIO_NOT_AUTO_SELECT" || "AUDIO_ONLY_VARIANT_STREAM",
 *                     SegmentType: "AAC" || "FMP4",
 *                   },
 *                   Fmp4HlsSettings: { // Fmp4HlsSettings
 *                     AudioRenditionSets: "STRING_VALUE",
 *                     NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                   },
 *                   FrameCaptureHlsSettings: {},
 *                   StandardHlsSettings: { // StandardHlsSettings
 *                     AudioRenditionSets: "STRING_VALUE",
 *                     M3u8Settings: { // M3u8Settings
 *                       AudioFramesPerPes: Number("int"),
 *                       AudioPids: "STRING_VALUE",
 *                       EcmPid: "STRING_VALUE",
 *                       NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                       PatInterval: Number("int"),
 *                       PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 *                       PcrPeriod: Number("int"),
 *                       PcrPid: "STRING_VALUE",
 *                       PmtInterval: Number("int"),
 *                       PmtPid: "STRING_VALUE",
 *                       ProgramNum: Number("int"),
 *                       Scte35Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                       Scte35Pid: "STRING_VALUE",
 *                       TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                       TimedMetadataPid: "STRING_VALUE",
 *                       TransportStreamId: Number("int"),
 *                       VideoPid: "STRING_VALUE",
 *                       KlvBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                       KlvDataPids: "STRING_VALUE",
 *                     },
 *                   },
 *                 },
 *                 NameModifier: "STRING_VALUE",
 *                 SegmentModifier: "STRING_VALUE",
 *               },
 *               MediaPackageOutputSettings: { // MediaPackageOutputSettings
 *                 MediaPackageV2DestinationSettings: { // MediaPackageV2DestinationSettings
 *                   AudioGroupId: "STRING_VALUE",
 *                   AudioRenditionSets: "STRING_VALUE",
 *                   HlsAutoSelect: "NO" || "OMIT" || "YES",
 *                   HlsDefault: "NO" || "OMIT" || "YES",
 *                   OutputUsage: [ // __listOfOutputUsage
 *                     "MULTIVIEW_EQUAL_SIZE_VIEW" || "MULTIVIEW_PRIMARY_VIEW" || "MULTIVIEW_SECONDARY_VIEW",
 *                   ],
 *                 },
 *               },
 *               MsSmoothOutputSettings: { // MsSmoothOutputSettings
 *                 H265PackagingType: "HEV1" || "HVC1",
 *                 NameModifier: "STRING_VALUE",
 *               },
 *               MultiplexOutputSettings: { // MultiplexOutputSettings
 *                 Destination: "<OutputLocationRef>", // required
 *                 ContainerSettings: { // MultiplexContainerSettings
 *                   MultiplexM2tsSettings: { // MultiplexM2tsSettings
 *                     AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 *                     Arib: "DISABLED" || "ENABLED",
 *                     AudioBufferModel: "ATSC" || "DVB",
 *                     AudioFramesPerPes: Number("int"),
 *                     AudioStreamType: "ATSC" || "DVB",
 *                     CcDescriptor: "DISABLED" || "ENABLED",
 *                     Ebif: "NONE" || "PASSTHROUGH",
 *                     EsRateInPes: "EXCLUDE" || "INCLUDE",
 *                     Klv: "NONE" || "PASSTHROUGH",
 *                     NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 *                     PcrPeriod: Number("int"),
 *                     Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 *                     Scte35PrerollPullupMilliseconds: Number("double"),
 *                   },
 *                 },
 *               },
 *               RtmpOutputSettings: { // RtmpOutputSettings
 *                 CertificateMode: "SELF_SIGNED" || "VERIFY_AUTHENTICITY",
 *                 ConnectionRetryInterval: Number("int"),
 *                 Destination: "<OutputLocationRef>", // required
 *                 NumRetries: Number("int"),
 *               },
 *               UdpOutputSettings: { // UdpOutputSettings
 *                 BufferMsec: Number("int"),
 *                 ContainerSettings: { // UdpContainerSettings
 *                   M2tsSettings: {
 *                     AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 *                     Arib: "DISABLED" || "ENABLED",
 *                     AribCaptionsPid: "STRING_VALUE",
 *                     AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 *                     AudioBufferModel: "ATSC" || "DVB",
 *                     AudioFramesPerPes: Number("int"),
 *                     AudioPids: "STRING_VALUE",
 *                     AudioStreamType: "ATSC" || "DVB",
 *                     Bitrate: Number("int"),
 *                     BufferModel: "MULTIPLEX" || "NONE",
 *                     CcDescriptor: "DISABLED" || "ENABLED",
 *                     DvbNitSettings: {
 *                       NetworkId: Number("int"), // required
 *                       NetworkName: "STRING_VALUE", // required
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbSdtSettings: {
 *                       OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 *                       RepInterval: Number("int"),
 *                       ServiceName: "STRING_VALUE",
 *                       ServiceProviderName: "STRING_VALUE",
 *                     },
 *                     DvbSubPids: "STRING_VALUE",
 *                     DvbTdtSettings: {
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbTeletextPid: "STRING_VALUE",
 *                     Ebif: "NONE" || "PASSTHROUGH",
 *                     EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 *                     EbpLookaheadMs: Number("int"),
 *                     EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 *                     EcmPid: "STRING_VALUE",
 *                     EsRateInPes: "EXCLUDE" || "INCLUDE",
 *                     EtvPlatformPid: "STRING_VALUE",
 *                     EtvSignalPid: "STRING_VALUE",
 *                     FragmentTime: Number("double"),
 *                     Klv: "NONE" || "PASSTHROUGH",
 *                     KlvDataPids: "STRING_VALUE",
 *                     NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     NullPacketBitrate: Number("double"),
 *                     PatInterval: Number("int"),
 *                     PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 *                     PcrPeriod: Number("int"),
 *                     PcrPid: "STRING_VALUE",
 *                     PmtInterval: Number("int"),
 *                     PmtPid: "STRING_VALUE",
 *                     ProgramNum: Number("int"),
 *                     RateMode: "CBR" || "VBR",
 *                     Scte27Pids: "STRING_VALUE",
 *                     Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 *                     Scte35Pid: "STRING_VALUE",
 *                     SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 *                     SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 *                     SegmentationTime: Number("double"),
 *                     TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     TimedMetadataPid: "STRING_VALUE",
 *                     TransportStreamId: Number("int"),
 *                     VideoPid: "STRING_VALUE",
 *                     Scte35PrerollPullupMilliseconds: Number("double"),
 *                   },
 *                 },
 *                 Destination: "<OutputLocationRef>", // required
 *                 FecOutputSettings: { // FecOutputSettings
 *                   ColumnDepth: Number("int"),
 *                   IncludeFec: "COLUMN" || "COLUMN_AND_ROW",
 *                   RowLength: Number("int"),
 *                 },
 *               },
 *               CmafIngestOutputSettings: { // CmafIngestOutputSettings
 *                 NameModifier: "STRING_VALUE",
 *                 SwitchingSetId: "STRING_VALUE",
 *               },
 *               SrtOutputSettings: { // SrtOutputSettings
 *                 BufferMsec: Number("int"),
 *                 ContainerSettings: {
 *                   M2tsSettings: {
 *                     AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 *                     Arib: "DISABLED" || "ENABLED",
 *                     AribCaptionsPid: "STRING_VALUE",
 *                     AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 *                     AudioBufferModel: "ATSC" || "DVB",
 *                     AudioFramesPerPes: Number("int"),
 *                     AudioPids: "STRING_VALUE",
 *                     AudioStreamType: "ATSC" || "DVB",
 *                     Bitrate: Number("int"),
 *                     BufferModel: "MULTIPLEX" || "NONE",
 *                     CcDescriptor: "DISABLED" || "ENABLED",
 *                     DvbNitSettings: {
 *                       NetworkId: Number("int"), // required
 *                       NetworkName: "STRING_VALUE", // required
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbSdtSettings: {
 *                       OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 *                       RepInterval: Number("int"),
 *                       ServiceName: "STRING_VALUE",
 *                       ServiceProviderName: "STRING_VALUE",
 *                     },
 *                     DvbSubPids: "STRING_VALUE",
 *                     DvbTdtSettings: {
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbTeletextPid: "STRING_VALUE",
 *                     Ebif: "NONE" || "PASSTHROUGH",
 *                     EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 *                     EbpLookaheadMs: Number("int"),
 *                     EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 *                     EcmPid: "STRING_VALUE",
 *                     EsRateInPes: "EXCLUDE" || "INCLUDE",
 *                     EtvPlatformPid: "STRING_VALUE",
 *                     EtvSignalPid: "STRING_VALUE",
 *                     FragmentTime: Number("double"),
 *                     Klv: "NONE" || "PASSTHROUGH",
 *                     KlvDataPids: "STRING_VALUE",
 *                     NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     NullPacketBitrate: Number("double"),
 *                     PatInterval: Number("int"),
 *                     PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 *                     PcrPeriod: Number("int"),
 *                     PcrPid: "STRING_VALUE",
 *                     PmtInterval: Number("int"),
 *                     PmtPid: "STRING_VALUE",
 *                     ProgramNum: Number("int"),
 *                     RateMode: "CBR" || "VBR",
 *                     Scte27Pids: "STRING_VALUE",
 *                     Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 *                     Scte35Pid: "STRING_VALUE",
 *                     SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 *                     SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 *                     SegmentationTime: Number("double"),
 *                     TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     TimedMetadataPid: "STRING_VALUE",
 *                     TransportStreamId: Number("int"),
 *                     VideoPid: "STRING_VALUE",
 *                     Scte35PrerollPullupMilliseconds: Number("double"),
 *                   },
 *                 },
 *                 Destination: "<OutputLocationRef>", // required
 *                 EncryptionType: "AES128" || "AES192" || "AES256",
 *                 Latency: Number("int"),
 *               },
 *               MediaConnectRouterOutputSettings: { // MediaConnectRouterOutputSettings
 *                 ConnectedRouterInputs: { // MediaConnectRouterOutputConnectionMap
 *                   Pipeline0: "STRING_VALUE",
 *                   Pipeline1: "STRING_VALUE",
 *                 },
 *                 ContainerSettings: { // MediaConnectRouterContainerSettings
 *                   M2tsSettings: {
 *                     AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 *                     Arib: "DISABLED" || "ENABLED",
 *                     AribCaptionsPid: "STRING_VALUE",
 *                     AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 *                     AudioBufferModel: "ATSC" || "DVB",
 *                     AudioFramesPerPes: Number("int"),
 *                     AudioPids: "STRING_VALUE",
 *                     AudioStreamType: "ATSC" || "DVB",
 *                     Bitrate: Number("int"),
 *                     BufferModel: "MULTIPLEX" || "NONE",
 *                     CcDescriptor: "DISABLED" || "ENABLED",
 *                     DvbNitSettings: {
 *                       NetworkId: Number("int"), // required
 *                       NetworkName: "STRING_VALUE", // required
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbSdtSettings: {
 *                       OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 *                       RepInterval: Number("int"),
 *                       ServiceName: "STRING_VALUE",
 *                       ServiceProviderName: "STRING_VALUE",
 *                     },
 *                     DvbSubPids: "STRING_VALUE",
 *                     DvbTdtSettings: {
 *                       RepInterval: Number("int"),
 *                     },
 *                     DvbTeletextPid: "STRING_VALUE",
 *                     Ebif: "NONE" || "PASSTHROUGH",
 *                     EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 *                     EbpLookaheadMs: Number("int"),
 *                     EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 *                     EcmPid: "STRING_VALUE",
 *                     EsRateInPes: "EXCLUDE" || "INCLUDE",
 *                     EtvPlatformPid: "STRING_VALUE",
 *                     EtvSignalPid: "STRING_VALUE",
 *                     FragmentTime: Number("double"),
 *                     Klv: "NONE" || "PASSTHROUGH",
 *                     KlvDataPids: "STRING_VALUE",
 *                     NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     NullPacketBitrate: Number("double"),
 *                     PatInterval: Number("int"),
 *                     PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 *                     PcrPeriod: Number("int"),
 *                     PcrPid: "STRING_VALUE",
 *                     PmtInterval: Number("int"),
 *                     PmtPid: "STRING_VALUE",
 *                     ProgramNum: Number("int"),
 *                     RateMode: "CBR" || "VBR",
 *                     Scte27Pids: "STRING_VALUE",
 *                     Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 *                     Scte35Pid: "STRING_VALUE",
 *                     SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 *                     SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 *                     SegmentationTime: Number("double"),
 *                     TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 *                     TimedMetadataPid: "STRING_VALUE",
 *                     TransportStreamId: Number("int"),
 *                     VideoPid: "STRING_VALUE",
 *                     Scte35PrerollPullupMilliseconds: Number("double"),
 *                   },
 *                 },
 *                 Destination: "<OutputLocationRef>", // required
 *               },
 *             },
 *             VideoDescriptionName: "STRING_VALUE",
 *           },
 *         ],
 *       },
 *     ],
 *     TimecodeConfig: { // TimecodeConfig
 *       Source: "EMBEDDED" || "SYSTEMCLOCK" || "ZEROBASED", // required
 *       SyncThreshold: Number("int"),
 *     },
 *     VideoDescriptions: [ // __listOfVideoDescription // required
 *       { // VideoDescription
 *         CodecSettings: { // VideoCodecSettings
 *           FrameCaptureSettings: { // FrameCaptureSettings
 *             CaptureInterval: Number("int"),
 *             CaptureIntervalUnits: "MILLISECONDS" || "SECONDS",
 *             TimecodeBurninSettings: { // TimecodeBurninSettings
 *               FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 *               Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 *               Prefix: "STRING_VALUE",
 *             },
 *           },
 *           H264Settings: { // H264Settings
 *             AdaptiveQuantization: "AUTO" || "HIGH" || "HIGHER" || "LOW" || "MAX" || "MEDIUM" || "OFF",
 *             AfdSignaling: "AUTO" || "FIXED" || "NONE",
 *             Bitrate: Number("int"),
 *             BufFillPct: Number("int"),
 *             BufSize: Number("int"),
 *             ColorMetadata: "IGNORE" || "INSERT",
 *             ColorSpaceSettings: { // H264ColorSpaceSettings
 *               ColorSpacePassthroughSettings: {},
 *               Rec601Settings: {},
 *               Rec709Settings: {},
 *             },
 *             EntropyEncoding: "CABAC" || "CAVLC",
 *             FilterSettings: { // H264FilterSettings
 *               TemporalFilterSettings: { // TemporalFilterSettings
 *                 PostFilterSharpening: "AUTO" || "DISABLED" || "ENABLED",
 *                 Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4" || "STRENGTH_5" || "STRENGTH_6" || "STRENGTH_7" || "STRENGTH_8" || "STRENGTH_9" || "STRENGTH_10" || "STRENGTH_11" || "STRENGTH_12" || "STRENGTH_13" || "STRENGTH_14" || "STRENGTH_15" || "STRENGTH_16",
 *               },
 *               BandwidthReductionFilterSettings: { // BandwidthReductionFilterSettings
 *                 PostFilterSharpening: "DISABLED" || "SHARPENING_1" || "SHARPENING_2" || "SHARPENING_3",
 *                 Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4",
 *               },
 *               AutoFilterSettings: {},
 *               NoneFilterSettings: {},
 *               PerceptualFilterSettings: { // PerceptualFilterSettings
 *                 Strength: "STRENGTH_1" || "STRENGTH_2", // required
 *               },
 *             },
 *             FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 *             FlickerAq: "DISABLED" || "ENABLED",
 *             ForceFieldPictures: "DISABLED" || "ENABLED",
 *             FramerateControl: "INITIALIZE_FROM_SOURCE" || "SPECIFIED",
 *             FramerateDenominator: Number("int"),
 *             FramerateNumerator: Number("int"),
 *             GopBReference: "DISABLED" || "ENABLED",
 *             GopClosedCadence: Number("int"),
 *             GopNumBFrames: Number("int"),
 *             GopSize: Number("double"),
 *             GopSizeUnits: "FRAMES" || "SECONDS",
 *             Level: "H264_LEVEL_1" || "H264_LEVEL_1_1" || "H264_LEVEL_1_2" || "H264_LEVEL_1_3" || "H264_LEVEL_2" || "H264_LEVEL_2_1" || "H264_LEVEL_2_2" || "H264_LEVEL_3" || "H264_LEVEL_3_1" || "H264_LEVEL_3_2" || "H264_LEVEL_4" || "H264_LEVEL_4_1" || "H264_LEVEL_4_2" || "H264_LEVEL_5" || "H264_LEVEL_5_1" || "H264_LEVEL_5_2" || "H264_LEVEL_AUTO",
 *             LookAheadRateControl: "HIGH" || "LOW" || "MEDIUM",
 *             MaxBitrate: Number("int"),
 *             MinIInterval: Number("int"),
 *             NumRefFrames: Number("int"),
 *             ParControl: "INITIALIZE_FROM_SOURCE" || "SPECIFIED",
 *             ParDenominator: Number("int"),
 *             ParNumerator: Number("int"),
 *             Profile: "BASELINE" || "HIGH" || "HIGH_10BIT" || "HIGH_422" || "HIGH_422_10BIT" || "MAIN",
 *             QualityLevel: "ENHANCED_QUALITY" || "STANDARD_QUALITY",
 *             QvbrQualityLevel: Number("int"),
 *             RateControlMode: "CBR" || "MULTIPLEX" || "QVBR" || "VBR",
 *             ScanType: "INTERLACED" || "PROGRESSIVE",
 *             SceneChangeDetect: "DISABLED" || "ENABLED",
 *             Slices: Number("int"),
 *             Softness: Number("int"),
 *             SpatialAq: "DISABLED" || "ENABLED",
 *             SubgopLength: "DYNAMIC" || "FIXED",
 *             Syntax: "DEFAULT" || "RP2027",
 *             TemporalAq: "DISABLED" || "ENABLED",
 *             TimecodeInsertion: "DISABLED" || "PIC_TIMING_SEI",
 *             TimecodeBurninSettings: {
 *               FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 *               Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 *               Prefix: "STRING_VALUE",
 *             },
 *             MinQp: Number("int"),
 *             MinBitrate: Number("int"),
 *             AllowExplicitWeightedPrediction: "DISABLED" || "ENABLED",
 *           },
 *           H265Settings: { // H265Settings
 *             AdaptiveQuantization: "AUTO" || "HIGH" || "HIGHER" || "LOW" || "MAX" || "MEDIUM" || "OFF",
 *             AfdSignaling: "AUTO" || "FIXED" || "NONE",
 *             AlternativeTransferFunction: "INSERT" || "OMIT",
 *             Bitrate: Number("int"),
 *             BufSize: Number("int"),
 *             ColorMetadata: "IGNORE" || "INSERT",
 *             ColorSpaceSettings: { // H265ColorSpaceSettings
 *               ColorSpacePassthroughSettings: {},
 *               DolbyVision81Settings: {},
 *               Hdr10Settings: { // Hdr10Settings
 *                 MaxCll: Number("int"),
 *                 MaxFall: Number("int"),
 *               },
 *               Rec601Settings: {},
 *               Rec709Settings: {},
 *               Hlg2020Settings: {},
 *               DolbyVision84Settings: {},
 *             },
 *             FilterSettings: { // H265FilterSettings
 *               TemporalFilterSettings: {
 *                 PostFilterSharpening: "AUTO" || "DISABLED" || "ENABLED",
 *                 Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4" || "STRENGTH_5" || "STRENGTH_6" || "STRENGTH_7" || "STRENGTH_8" || "STRENGTH_9" || "STRENGTH_10" || "STRENGTH_11" || "STRENGTH_12" || "STRENGTH_13" || "STRENGTH_14" || "STRENGTH_15" || "STRENGTH_16",
 *               },
 *               BandwidthReductionFilterSettings: {
 *                 PostFilterSharpening: "DISABLED" || "SHARPENING_1" || "SHARPENING_2" || "SHARPENING_3",
 *                 Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4",
 *               },
 *               AutoFilterSettings: {},
 *               NoneFilterSettings: {},
 *               PerceptualFilterSettings: {
 *                 Strength: "STRENGTH_1" || "STRENGTH_2", // required
 *               },
 *             },
 *             FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 *             FlickerAq: "DISABLED" || "ENABLED",
 *             FramerateDenominator: Number("int"), // required
 *             FramerateNumerator: Number("int"), // required
 *             GopClosedCadence: Number("int"),
 *             GopSize: Number("double"),
 *             GopSizeUnits: "FRAMES" || "SECONDS",
 *             Level: "H265_LEVEL_1" || "H265_LEVEL_2" || "H265_LEVEL_2_1" || "H265_LEVEL_3" || "H265_LEVEL_3_1" || "H265_LEVEL_4" || "H265_LEVEL_4_1" || "H265_LEVEL_5" || "H265_LEVEL_5_1" || "H265_LEVEL_5_2" || "H265_LEVEL_6" || "H265_LEVEL_6_1" || "H265_LEVEL_6_2" || "H265_LEVEL_AUTO",
 *             LookAheadRateControl: "HIGH" || "LOW" || "MEDIUM",
 *             MaxBitrate: Number("int"),
 *             MinIInterval: Number("int"),
 *             ParDenominator: Number("int"),
 *             ParNumerator: Number("int"),
 *             Profile: "MAIN" || "MAIN_10BIT",
 *             QvbrQualityLevel: Number("int"),
 *             RateControlMode: "CBR" || "MULTIPLEX" || "QVBR",
 *             ScanType: "INTERLACED" || "PROGRESSIVE",
 *             SceneChangeDetect: "DISABLED" || "ENABLED",
 *             Slices: Number("int"),
 *             Tier: "HIGH" || "MAIN",
 *             TimecodeInsertion: "DISABLED" || "PIC_TIMING_SEI",
 *             TimecodeBurninSettings: {
 *               FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 *               Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 *               Prefix: "STRING_VALUE",
 *             },
 *             MvOverPictureBoundaries: "DISABLED" || "ENABLED",
 *             MvTemporalPredictor: "DISABLED" || "ENABLED",
 *             TileHeight: Number("int"),
 *             TilePadding: "NONE" || "PADDED",
 *             TileWidth: Number("int"),
 *             TreeblockSize: "AUTO" || "TREE_SIZE_32X32",
 *             MinQp: Number("int"),
 *             Deblocking: "DISABLED" || "ENABLED",
 *             GopBReference: "DISABLED" || "ENABLED",
 *             GopNumBFrames: Number("int"),
 *             MinBitrate: Number("int"),
 *             SubgopLength: "DYNAMIC" || "FIXED",
 *           },
 *           Mpeg2Settings: { // Mpeg2Settings
 *             AdaptiveQuantization: "AUTO" || "HIGH" || "LOW" || "MEDIUM" || "OFF",
 *             AfdSignaling: "AUTO" || "FIXED" || "NONE",
 *             ColorMetadata: "IGNORE" || "INSERT",
 *             ColorSpace: "AUTO" || "PASSTHROUGH",
 *             DisplayAspectRatio: "DISPLAYRATIO16X9" || "DISPLAYRATIO4X3",
 *             FilterSettings: { // Mpeg2FilterSettings
 *               TemporalFilterSettings: {
 *                 PostFilterSharpening: "AUTO" || "DISABLED" || "ENABLED",
 *                 Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4" || "STRENGTH_5" || "STRENGTH_6" || "STRENGTH_7" || "STRENGTH_8" || "STRENGTH_9" || "STRENGTH_10" || "STRENGTH_11" || "STRENGTH_12" || "STRENGTH_13" || "STRENGTH_14" || "STRENGTH_15" || "STRENGTH_16",
 *               },
 *             },
 *             FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 *             FramerateDenominator: Number("int"), // required
 *             FramerateNumerator: Number("int"), // required
 *             GopClosedCadence: Number("int"),
 *             GopNumBFrames: Number("int"),
 *             GopSize: Number("double"),
 *             GopSizeUnits: "FRAMES" || "SECONDS",
 *             ScanType: "INTERLACED" || "PROGRESSIVE",
 *             SubgopLength: "DYNAMIC" || "FIXED",
 *             TimecodeInsertion: "DISABLED" || "GOP_TIMECODE",
 *             TimecodeBurninSettings: {
 *               FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 *               Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 *               Prefix: "STRING_VALUE",
 *             },
 *           },
 *           Av1Settings: { // Av1Settings
 *             AfdSignaling: "AUTO" || "FIXED" || "NONE",
 *             BufSize: Number("int"),
 *             ColorSpaceSettings: { // Av1ColorSpaceSettings
 *               ColorSpacePassthroughSettings: {},
 *               Hdr10Settings: {
 *                 MaxCll: Number("int"),
 *                 MaxFall: Number("int"),
 *               },
 *               Rec601Settings: {},
 *               Rec709Settings: {},
 *               Hlg2020Settings: {},
 *             },
 *             FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 *             FramerateDenominator: Number("int"), // required
 *             FramerateNumerator: Number("int"), // required
 *             GopSize: Number("double"),
 *             GopSizeUnits: "FRAMES" || "SECONDS",
 *             Level: "AV1_LEVEL_2" || "AV1_LEVEL_2_1" || "AV1_LEVEL_3" || "AV1_LEVEL_3_1" || "AV1_LEVEL_4" || "AV1_LEVEL_4_1" || "AV1_LEVEL_5" || "AV1_LEVEL_5_1" || "AV1_LEVEL_5_2" || "AV1_LEVEL_5_3" || "AV1_LEVEL_6" || "AV1_LEVEL_6_1" || "AV1_LEVEL_6_2" || "AV1_LEVEL_6_3" || "AV1_LEVEL_AUTO",
 *             LookAheadRateControl: "HIGH" || "LOW" || "MEDIUM",
 *             MaxBitrate: Number("int"),
 *             MinIInterval: Number("int"),
 *             ParDenominator: Number("int"),
 *             ParNumerator: Number("int"),
 *             QvbrQualityLevel: Number("int"),
 *             SceneChangeDetect: "DISABLED" || "ENABLED",
 *             TimecodeBurninSettings: {
 *               FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 *               Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 *               Prefix: "STRING_VALUE",
 *             },
 *             Bitrate: Number("int"),
 *             RateControlMode: "CBR" || "QVBR",
 *             MinBitrate: Number("int"),
 *             SpatialAq: "DISABLED" || "ENABLED",
 *             TemporalAq: "DISABLED" || "ENABLED",
 *             TimecodeInsertion: "DISABLED" || "METADATA_OBU",
 *             BitDepth: "DEPTH_10" || "DEPTH_8",
 *             FilterSettings: { // Av1FilterSettings
 *               AutoFilterSettings: {},
 *               NoneFilterSettings: {},
 *               PerceptualFilterSettings: {
 *                 Strength: "STRENGTH_1" || "STRENGTH_2", // required
 *               },
 *             },
 *           },
 *         },
 *         Height: Number("int"),
 *         Name: "STRING_VALUE", // required
 *         RespondToAfd: "NONE" || "PASSTHROUGH" || "RESPOND",
 *         ScalingBehavior: "DEFAULT" || "STRETCH_TO_OUTPUT" || "SMART_CROP",
 *         Sharpness: Number("int"),
 *         Width: Number("int"),
 *         CropRectangle: { // VideoPositionRectangle
 *           Height: Number("int"), // required
 *           Width: Number("int"), // required
 *           X: Number("int"), // required
 *           Y: Number("int"), // required
 *         },
 *         OutputPositionRectangle: {
 *           Height: Number("int"), // required
 *           Width: Number("int"), // required
 *           X: Number("int"), // required
 *           Y: Number("int"), // required
 *         },
 *         Border: Number("int"),
 *       },
 *     ],
 *     ThumbnailConfiguration: { // ThumbnailConfiguration
 *       State: "AUTO" || "DISABLED", // required
 *     },
 *     ColorCorrectionSettings: { // ColorCorrectionSettings
 *       GlobalColorCorrections: [ // __listOfColorCorrection // required
 *         { // ColorCorrection
 *           InputColorSpace: "HDR10" || "HLG_2020" || "REC_601" || "REC_709", // required
 *           OutputColorSpace: "HDR10" || "HLG_2020" || "REC_601" || "REC_709", // required
 *           Uri: "STRING_VALUE", // required
 *         },
 *       ],
 *     },
 *   },
 *   InputAttachments: [ // __listOfInputAttachment
 *     { // InputAttachment
 *       AutomaticInputFailoverSettings: { // AutomaticInputFailoverSettings
 *         ErrorClearTimeMsec: Number("int"),
 *         FailoverConditions: [ // __listOfFailoverCondition
 *           { // FailoverCondition
 *             FailoverConditionSettings: { // FailoverConditionSettings
 *               AudioSilenceSettings: { // AudioSilenceFailoverSettings
 *                 AudioSelectorName: "STRING_VALUE", // required
 *                 AudioSilenceThresholdMsec: Number("int"),
 *               },
 *               InputLossSettings: { // InputLossFailoverSettings
 *                 InputLossThresholdMsec: Number("int"),
 *               },
 *               VideoBlackSettings: { // VideoBlackFailoverSettings
 *                 BlackDetectThreshold: Number("double"),
 *                 VideoBlackThresholdMsec: Number("int"),
 *               },
 *             },
 *           },
 *         ],
 *         InputPreference: "EQUAL_INPUT_PREFERENCE" || "PRIMARY_INPUT_PREFERRED",
 *         SecondaryInputId: "STRING_VALUE", // required
 *       },
 *       InputAttachmentName: "STRING_VALUE",
 *       InputId: "STRING_VALUE",
 *       InputSettings: { // InputSettings
 *         AudioSelectors: [ // __listOfAudioSelector
 *           { // AudioSelector
 *             Name: "STRING_VALUE", // required
 *             SelectorSettings: { // AudioSelectorSettings
 *               AudioHlsRenditionSelection: { // AudioHlsRenditionSelection
 *                 GroupId: "STRING_VALUE", // required
 *                 Name: "STRING_VALUE", // required
 *               },
 *               AudioLanguageSelection: { // AudioLanguageSelection
 *                 LanguageCode: "STRING_VALUE", // required
 *                 LanguageSelectionPolicy: "LOOSE" || "STRICT",
 *               },
 *               AudioPidSelection: { // AudioPidSelection
 *                 Pid: Number("int"), // required
 *                 Pids: [ // __listOfAudioPid
 *                   { // AudioPid
 *                     DolbyEDecode: { // AudioDolbyEDecode
 *                       ProgramSelection: "ALL_CHANNELS" || "PROGRAM_1" || "PROGRAM_2" || "PROGRAM_3" || "PROGRAM_4" || "PROGRAM_5" || "PROGRAM_6" || "PROGRAM_7" || "PROGRAM_8", // required
 *                     },
 *                     Pid: Number("int"), // required
 *                     PremixSettings: { // AudioPreMixerSettings
 *                       AudioNormalizationSettings: {
 *                         Algorithm: "ITU_1770_1" || "ITU_1770_2" || "ITU_1770_3" || "ITU_1770_4",
 *                         AlgorithmControl: "CORRECT_AUDIO",
 *                         TargetLkfs: Number("double"),
 *                         PeakCalculation: "NONE" || "TRUE_PEAK",
 *                         PeakLimiterThreshold: Number("double"),
 *                       },
 *                       Channels: Number("int"),
 *                       GainDb: Number("double"),
 *                       RemixSettings: {
 *                         ChannelMappings: [ // required
 *                           {
 *                             InputChannelLevels: [ // required
 *                               {
 *                                 Gain: Number("int"), // required
 *                                 InputChannel: Number("int"), // required
 *                               },
 *                             ],
 *                             OutputChannel: Number("int"), // required
 *                           },
 *                         ],
 *                         ChannelsIn: Number("int"),
 *                         ChannelsOut: Number("int"),
 *                       },
 *                     },
 *                   },
 *                 ],
 *               },
 *               AudioTrackSelection: { // AudioTrackSelection
 *                 Tracks: [ // __listOfAudioTrack // required
 *                   { // AudioTrack
 *                     Track: Number("int"), // required
 *                     PremixSettings: {
 *                       AudioNormalizationSettings: {
 *                         Algorithm: "ITU_1770_1" || "ITU_1770_2" || "ITU_1770_3" || "ITU_1770_4",
 *                         AlgorithmControl: "CORRECT_AUDIO",
 *                         TargetLkfs: Number("double"),
 *                         PeakCalculation: "NONE" || "TRUE_PEAK",
 *                         PeakLimiterThreshold: Number("double"),
 *                       },
 *                       Channels: Number("int"),
 *                       GainDb: Number("double"),
 *                       RemixSettings: {
 *                         ChannelMappings: [ // required
 *                           {
 *                             InputChannelLevels: [ // required
 *                               {
 *                                 Gain: Number("int"), // required
 *                                 InputChannel: Number("int"), // required
 *                               },
 *                             ],
 *                             OutputChannel: Number("int"), // required
 *                           },
 *                         ],
 *                         ChannelsIn: Number("int"),
 *                         ChannelsOut: Number("int"),
 *                       },
 *                     },
 *                   },
 *                 ],
 *                 DolbyEDecode: {
 *                   ProgramSelection: "ALL_CHANNELS" || "PROGRAM_1" || "PROGRAM_2" || "PROGRAM_3" || "PROGRAM_4" || "PROGRAM_5" || "PROGRAM_6" || "PROGRAM_7" || "PROGRAM_8", // required
 *                 },
 *               },
 *             },
 *           },
 *         ],
 *         CaptionSelectors: [ // __listOfCaptionSelector
 *           { // CaptionSelector
 *             LanguageCode: "STRING_VALUE",
 *             Name: "STRING_VALUE", // required
 *             SelectorSettings: { // CaptionSelectorSettings
 *               AncillarySourceSettings: { // AncillarySourceSettings
 *                 SourceAncillaryChannelNumber: Number("int"),
 *               },
 *               AribSourceSettings: {},
 *               DvbSubSourceSettings: { // DvbSubSourceSettings
 *                 OcrLanguage: "DEU" || "ENG" || "FRA" || "NLD" || "POR" || "SPA",
 *                 Pid: Number("int"),
 *               },
 *               EmbeddedSourceSettings: { // EmbeddedSourceSettings
 *                 Convert608To708: "DISABLED" || "UPCONVERT",
 *                 Scte20Detection: "AUTO" || "OFF",
 *                 Source608ChannelNumber: Number("int"),
 *                 Source608TrackNumber: Number("int"),
 *               },
 *               Scte20SourceSettings: { // Scte20SourceSettings
 *                 Convert608To708: "DISABLED" || "UPCONVERT",
 *                 Source608ChannelNumber: Number("int"),
 *               },
 *               Scte27SourceSettings: { // Scte27SourceSettings
 *                 OcrLanguage: "DEU" || "ENG" || "FRA" || "NLD" || "POR" || "SPA",
 *                 Pid: Number("int"),
 *               },
 *               TeletextSourceSettings: { // TeletextSourceSettings
 *                 OutputRectangle: { // CaptionRectangle
 *                   Height: Number("double"), // required
 *                   LeftOffset: Number("double"), // required
 *                   TopOffset: Number("double"), // required
 *                   Width: Number("double"), // required
 *                 },
 *                 PageNumber: "STRING_VALUE",
 *               },
 *               SmartSubtitleSourceSettings: { // SmartSubtitleSourceSettings
 *                 CaptionSynchronizationMode: "NO_VIDEO_DELAY" || "VIDEO_ALIGNED_CAPTIONS",
 *                 InferenceFeedOutput: "STRING_VALUE",
 *               },
 *               WebvttSourceSettings: { // WebvttSourceSettings
 *                 GroupId: "STRING_VALUE",
 *                 Name: "STRING_VALUE",
 *               },
 *             },
 *           },
 *         ],
 *         DeblockFilter: "DISABLED" || "ENABLED",
 *         DenoiseFilter: "DISABLED" || "ENABLED",
 *         FilterStrength: Number("int"),
 *         InputFilter: "AUTO" || "DISABLED" || "FORCED",
 *         NetworkInputSettings: { // NetworkInputSettings
 *           HlsInputSettings: { // HlsInputSettings
 *             Bandwidth: Number("int"),
 *             BufferSegments: Number("int"),
 *             Retries: Number("int"),
 *             RetryInterval: Number("int"),
 *             Scte35Source: "MANIFEST" || "SEGMENTS",
 *           },
 *           ServerValidation: "CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME" || "CHECK_CRYPTOGRAPHY_ONLY",
 *           MulticastInputSettings: { // MulticastInputSettings
 *             SourceIpAddress: "STRING_VALUE",
 *           },
 *         },
 *         Scte35Pid: Number("int"),
 *         Smpte2038DataPreference: "IGNORE" || "PREFER",
 *         SourceEndBehavior: "CONTINUE" || "LOOP",
 *         VideoSelector: { // VideoSelector
 *           ColorSpace: "FOLLOW" || "HDR10" || "HLG_2020" || "REC_601" || "REC_709",
 *           ColorSpaceSettings: { // VideoSelectorColorSpaceSettings
 *             Hdr10Settings: {
 *               MaxCll: Number("int"),
 *               MaxFall: Number("int"),
 *             },
 *           },
 *           ColorSpaceUsage: "FALLBACK" || "FORCE",
 *           SelectorSettings: { // VideoSelectorSettings
 *             VideoSelectorPid: { // VideoSelectorPid
 *               Pid: Number("int"),
 *             },
 *             VideoSelectorProgramId: { // VideoSelectorProgramId
 *               ProgramId: Number("int"),
 *             },
 *           },
 *         },
 *       },
 *       LogicalInterfaceNames: "<__listOf__string>",
 *     },
 *   ],
 *   InputSpecification: { // InputSpecification
 *     Codec: "MPEG2" || "AVC" || "HEVC" || "JPEGXS",
 *     MaximumBitrate: "MAX_10_MBPS" || "MAX_20_MBPS" || "MAX_50_MBPS",
 *     Resolution: "SD" || "HD" || "UHD",
 *   },
 *   LogLevel: "ERROR" || "WARNING" || "INFO" || "DEBUG" || "DISABLED",
 *   Maintenance: { // MaintenanceCreateSettings
 *     MaintenanceDay: "MONDAY" || "TUESDAY" || "WEDNESDAY" || "THURSDAY" || "FRIDAY" || "SATURDAY" || "SUNDAY",
 *     MaintenanceStartTime: "STRING_VALUE",
 *   },
 *   Name: "STRING_VALUE",
 *   RequestId: "STRING_VALUE",
 *   Reserved: "STRING_VALUE",
 *   RoleArn: "STRING_VALUE",
 *   Tags: { // Tags
 *     "<keys>": "STRING_VALUE",
 *   },
 *   Vpc: { // VpcOutputSettings
 *     PublicAddressAllocationIds: "<__listOf__string>",
 *     SecurityGroupIds: "<__listOf__string>",
 *     SubnetIds: "<__listOf__string>", // required
 *   },
 *   AnywhereSettings: { // AnywhereSettings
 *     ChannelPlacementGroupId: "STRING_VALUE",
 *     ClusterId: "STRING_VALUE",
 *   },
 *   ChannelEngineVersion: { // ChannelEngineVersionRequest
 *     Version: "STRING_VALUE",
 *   },
 *   DryRun: true || false,
 *   LinkedChannelSettings: { // LinkedChannelSettings
 *     FollowerChannelSettings: { // FollowerChannelSettings
 *       LinkedChannelType: "FOLLOWING_CHANNEL" || "PRIMARY_CHANNEL",
 *       PrimaryChannelArn: "STRING_VALUE",
 *     },
 *     PrimaryChannelSettings: { // PrimaryChannelSettings
 *       LinkedChannelType: "FOLLOWING_CHANNEL" || "PRIMARY_CHANNEL",
 *     },
 *   },
 *   ChannelSecurityGroups: "<__listOf__string>",
 *   InferenceSettings: { // InferenceSettings
 *     FeedArn: "STRING_VALUE",
 *     AudioFeedInputs: [ // __listOfAudioFeedInput
 *       { // AudioFeedInput
 *         AudioSelectorName: "STRING_VALUE",
 *         FeedInput: "STRING_VALUE",
 *       },
 *     ],
 *     EnrichmentMethods: [ // __listOfEnrichmentMethod
 *       "SCTE35_ELEMENTAL_INFERENCE_QUERY_PARAMS",
 *     ],
 *   },
 *   JpegXsInputSpecification: { // JpegXsInputSpecification
 *     Codec: "MPEG2" || "AVC" || "HEVC" || "JPEGXS",
 *     MaximumBitrate: "MAX_500_MBPS",
 *     Resolution: "HD",
 *   },
 * };
 * const command = new CreateChannelCommand(input);
 * const response = await client.send(command);
 * // { // CreateChannelResponse
 * //   Channel: { // Channel
 * //     Arn: "STRING_VALUE",
 * //     CdiInputSpecification: { // CdiInputSpecification
 * //       Resolution: "SD" || "HD" || "FHD" || "UHD",
 * //     },
 * //     ChannelClass: "STANDARD" || "SINGLE_PIPELINE",
 * //     Destinations: [ // __listOfOutputDestination
 * //       { // OutputDestination
 * //         Id: "STRING_VALUE",
 * //         MediaPackageSettings: [ // __listOfMediaPackageOutputDestinationSettings
 * //           { // MediaPackageOutputDestinationSettings
 * //             ChannelId: "STRING_VALUE",
 * //             ChannelGroup: "STRING_VALUE",
 * //             ChannelName: "STRING_VALUE",
 * //             ChannelEndpointId: "STRING_VALUE",
 * //             MediaPackageRegionName: "STRING_VALUE",
 * //           },
 * //         ],
 * //         MultiplexSettings: { // MultiplexProgramChannelDestinationSettings
 * //           MultiplexId: "STRING_VALUE",
 * //           ProgramName: "STRING_VALUE",
 * //         },
 * //         Settings: [ // __listOfOutputDestinationSettings
 * //           { // OutputDestinationSettings
 * //             PasswordParam: "STRING_VALUE",
 * //             StreamName: "STRING_VALUE",
 * //             Url: "STRING_VALUE",
 * //             Username: "STRING_VALUE",
 * //             VirtualSourceAddress: "STRING_VALUE",
 * //           },
 * //         ],
 * //         SrtSettings: [ // __listOfSrtOutputDestinationSettings
 * //           { // SrtOutputDestinationSettings
 * //             EncryptionPassphraseSecretArn: "STRING_VALUE",
 * //             StreamId: "STRING_VALUE",
 * //             Url: "STRING_VALUE",
 * //             ConnectionMode: "CALLER" || "LISTENER",
 * //             ListenerPort: Number("int"),
 * //           },
 * //         ],
 * //         LogicalInterfaceNames: [ // __listOf__string
 * //           "STRING_VALUE",
 * //         ],
 * //         MediaConnectRouterSettings: [ // __listOfMediaConnectRouterOutputDestinationSettings
 * //           { // MediaConnectRouterOutputDestinationSettings
 * //             EncryptionType: "AUTOMATIC" || "SECRETS_MANAGER",
 * //             SecretArn: "STRING_VALUE",
 * //           },
 * //         ],
 * //       },
 * //     ],
 * //     EgressEndpoints: [ // __listOfChannelEgressEndpoint
 * //       { // ChannelEgressEndpoint
 * //         SourceIp: "STRING_VALUE",
 * //       },
 * //     ],
 * //     EncoderSettings: { // EncoderSettings
 * //       AudioDescriptions: [ // __listOfAudioDescription // required
 * //         { // AudioDescription
 * //           AudioNormalizationSettings: { // AudioNormalizationSettings
 * //             Algorithm: "ITU_1770_1" || "ITU_1770_2" || "ITU_1770_3" || "ITU_1770_4",
 * //             AlgorithmControl: "CORRECT_AUDIO",
 * //             TargetLkfs: Number("double"),
 * //             PeakCalculation: "NONE" || "TRUE_PEAK",
 * //             PeakLimiterThreshold: Number("double"),
 * //           },
 * //           AudioSelectorName: "STRING_VALUE", // required
 * //           AudioType: "CLEAN_EFFECTS" || "HEARING_IMPAIRED" || "UNDEFINED" || "VISUAL_IMPAIRED_COMMENTARY",
 * //           AudioTypeControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 * //           AudioWatermarkingSettings: { // AudioWatermarkSettings
 * //             NielsenWatermarksSettings: { // NielsenWatermarksSettings
 * //               NielsenCbetSettings: { // NielsenCBET
 * //                 CbetCheckDigitString: "STRING_VALUE", // required
 * //                 CbetStepaside: "DISABLED" || "ENABLED", // required
 * //                 Csid: "STRING_VALUE", // required
 * //               },
 * //               NielsenDistributionType: "FINAL_DISTRIBUTOR" || "PROGRAM_CONTENT",
 * //               NielsenNaesIiNwSettings: { // NielsenNaesIiNw
 * //                 CheckDigitString: "STRING_VALUE", // required
 * //                 Sid: Number("double"), // required
 * //                 Timezone: "AMERICA_PUERTO_RICO" || "US_ALASKA" || "US_ARIZONA" || "US_CENTRAL" || "US_EASTERN" || "US_HAWAII" || "US_MOUNTAIN" || "US_PACIFIC" || "US_SAMOA" || "UTC",
 * //               },
 * //               NielsenNwOnlySettings: { // NielsenNwOnly
 * //                 CheckDigitString: "STRING_VALUE", // required
 * //                 Sid: Number("double"), // required
 * //                 Timezone: "AMERICA_PUERTO_RICO" || "US_ALASKA" || "US_ARIZONA" || "US_CENTRAL" || "US_EASTERN" || "US_HAWAII" || "US_MOUNTAIN" || "US_PACIFIC" || "US_SAMOA" || "UTC",
 * //               },
 * //             },
 * //           },
 * //           CodecSettings: { // AudioCodecSettings
 * //             AacSettings: { // AacSettings
 * //               Bitrate: Number("double"),
 * //               CodingMode: "AD_RECEIVER_MIX" || "CODING_MODE_1_0" || "CODING_MODE_1_1" || "CODING_MODE_2_0" || "CODING_MODE_5_1",
 * //               InputType: "BROADCASTER_MIXED_AD" || "NORMAL",
 * //               Profile: "HEV1" || "HEV2" || "LC",
 * //               RateControlMode: "CBR" || "VBR",
 * //               RawFormat: "LATM_LOAS" || "NONE",
 * //               SampleRate: Number("double"),
 * //               Spec: "MPEG2" || "MPEG4",
 * //               VbrQuality: "HIGH" || "LOW" || "MEDIUM_HIGH" || "MEDIUM_LOW",
 * //             },
 * //             Ac3Settings: { // Ac3Settings
 * //               Bitrate: Number("double"),
 * //               BitstreamMode: "COMMENTARY" || "COMPLETE_MAIN" || "DIALOGUE" || "EMERGENCY" || "HEARING_IMPAIRED" || "MUSIC_AND_EFFECTS" || "VISUALLY_IMPAIRED" || "VOICE_OVER",
 * //               CodingMode: "CODING_MODE_1_0" || "CODING_MODE_1_1" || "CODING_MODE_2_0" || "CODING_MODE_3_2_LFE",
 * //               Dialnorm: Number("int"),
 * //               DrcProfile: "FILM_STANDARD" || "NONE",
 * //               LfeFilter: "DISABLED" || "ENABLED",
 * //               MetadataControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 * //               AttenuationControl: "ATTENUATE_3_DB" || "NONE",
 * //             },
 * //             Eac3AtmosSettings: { // Eac3AtmosSettings
 * //               Bitrate: Number("double"),
 * //               CodingMode: "CODING_MODE_5_1_4" || "CODING_MODE_7_1_4" || "CODING_MODE_9_1_6",
 * //               Dialnorm: Number("int"),
 * //               DrcLine: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               DrcRf: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               HeightTrim: Number("double"),
 * //               SurroundTrim: Number("double"),
 * //             },
 * //             Eac3Settings: { // Eac3Settings
 * //               AttenuationControl: "ATTENUATE_3_DB" || "NONE",
 * //               Bitrate: Number("double"),
 * //               BitstreamMode: "COMMENTARY" || "COMPLETE_MAIN" || "EMERGENCY" || "HEARING_IMPAIRED" || "VISUALLY_IMPAIRED",
 * //               CodingMode: "CODING_MODE_1_0" || "CODING_MODE_2_0" || "CODING_MODE_3_2",
 * //               DcFilter: "DISABLED" || "ENABLED",
 * //               Dialnorm: Number("int"),
 * //               DrcLine: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               DrcRf: "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               LfeControl: "LFE" || "NO_LFE",
 * //               LfeFilter: "DISABLED" || "ENABLED",
 * //               LoRoCenterMixLevel: Number("double"),
 * //               LoRoSurroundMixLevel: Number("double"),
 * //               LtRtCenterMixLevel: Number("double"),
 * //               LtRtSurroundMixLevel: Number("double"),
 * //               MetadataControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 * //               PassthroughControl: "NO_PASSTHROUGH" || "WHEN_POSSIBLE",
 * //               PhaseControl: "NO_SHIFT" || "SHIFT_90_DEGREES",
 * //               StereoDownmix: "DPL2" || "LO_RO" || "LT_RT" || "NOT_INDICATED",
 * //               SurroundExMode: "DISABLED" || "ENABLED" || "NOT_INDICATED",
 * //               SurroundMode: "DISABLED" || "ENABLED" || "NOT_INDICATED",
 * //             },
 * //             Mp2Settings: { // Mp2Settings
 * //               Bitrate: Number("double"),
 * //               CodingMode: "CODING_MODE_1_0" || "CODING_MODE_2_0",
 * //               SampleRate: Number("double"),
 * //             },
 * //             PassThroughSettings: {},
 * //             WavSettings: { // WavSettings
 * //               BitDepth: Number("double"),
 * //               CodingMode: "CODING_MODE_1_0" || "CODING_MODE_2_0" || "CODING_MODE_4_0" || "CODING_MODE_8_0",
 * //               SampleRate: Number("double"),
 * //             },
 * //             Ac4Settings: { // Ac4Settings
 * //               Bitrate: Number("double"),
 * //               DialogueEnhancementMaxGain: Number("double"),
 * //               DynamicRangeCompressionFlatPanelTv: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               DynamicRangeCompressionHomeTheater: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               DynamicRangeCompressionPortableHeadphones: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               DynamicRangeCompressionPortableSpeakers: "AUTO" || "FILM_LIGHT" || "FILM_STANDARD" || "MUSIC_LIGHT" || "MUSIC_STANDARD" || "NONE" || "SPEECH",
 * //               HeightDownmixGain: "AUTO" || "GAIN_0_0" || "GAIN_MINUS_12_0" || "GAIN_MINUS_1_5" || "GAIN_MINUS_3_0" || "GAIN_MINUS_4_5" || "GAIN_MINUS_6_0" || "GAIN_MINUS_9_0" || "GAIN_MINUS_INF",
 * //               HeightDownmixTarget: "AUTO" || "FRONT" || "FRONT_AND_SURROUND" || "SURROUND",
 * //               LoRoCenterMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_PLUS_1_5" || "LEVEL_PLUS_3_0",
 * //               LoRoSurroundMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_MINUS_INF",
 * //               LtRtCenterMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_PLUS_1_5" || "LEVEL_PLUS_3_0",
 * //               LtRtSurroundMixLevel: "AUTO" || "LEVEL_0_0" || "LEVEL_MINUS_1_5" || "LEVEL_MINUS_3_0" || "LEVEL_MINUS_4_5" || "LEVEL_MINUS_6_0" || "LEVEL_MINUS_INF",
 * //               Presentations: [ // __listOfAc4Presentation
 * //                 { // Ac4Presentation
 * //                   Bed: { // Ac4Bed
 * //                     BitstreamMode: "COMPLETE_MAIN" || "EMERGENCY",
 * //                     CodingMode: "CODING_MODE_2_0" || "CODING_MODE_5_1" || "CODING_MODE_5_1_4",
 * //                   },
 * //                   Name: "STRING_VALUE",
 * //                 },
 * //               ],
 * //               StereoDownmix: "AUTO" || "LO_RO" || "LT_RT",
 * //             },
 * //           },
 * //           LanguageCode: "STRING_VALUE",
 * //           LanguageCodeControl: "FOLLOW_INPUT" || "USE_CONFIGURED",
 * //           Name: "STRING_VALUE", // required
 * //           RemixSettings: { // RemixSettings
 * //             ChannelMappings: [ // __listOfAudioChannelMapping // required
 * //               { // AudioChannelMapping
 * //                 InputChannelLevels: [ // __listOfInputChannelLevel // required
 * //                   { // InputChannelLevel
 * //                     Gain: Number("int"), // required
 * //                     InputChannel: Number("int"), // required
 * //                   },
 * //                 ],
 * //                 OutputChannel: Number("int"), // required
 * //               },
 * //             ],
 * //             ChannelsIn: Number("int"),
 * //             ChannelsOut: Number("int"),
 * //           },
 * //           StreamName: "STRING_VALUE",
 * //           AudioDashRoles: [ // __listOfDashRoleAudio
 * //             "ALTERNATE" || "COMMENTARY" || "DESCRIPTION" || "DUB" || "EMERGENCY" || "ENHANCED-AUDIO-INTELLIGIBILITY" || "KARAOKE" || "MAIN" || "SUPPLEMENTARY",
 * //           ],
 * //           DvbDashAccessibility: "DVBDASH_1_VISUALLY_IMPAIRED" || "DVBDASH_2_HARD_OF_HEARING" || "DVBDASH_3_SUPPLEMENTAL_COMMENTARY" || "DVBDASH_4_DIRECTORS_COMMENTARY" || "DVBDASH_5_EDUCATIONAL_NOTES" || "DVBDASH_6_MAIN_PROGRAM" || "DVBDASH_7_CLEAN_FEED",
 * //           AribDynamicAudioTrack: Number("int"),
 * //         },
 * //       ],
 * //       AvailBlanking: { // AvailBlanking
 * //         AvailBlankingImage: { // InputLocation
 * //           PasswordParam: "STRING_VALUE",
 * //           Uri: "STRING_VALUE", // required
 * //           Username: "STRING_VALUE",
 * //         },
 * //         State: "DISABLED" || "ENABLED",
 * //       },
 * //       AvailConfiguration: { // AvailConfiguration
 * //         AvailSettings: { // AvailSettings
 * //           Esam: { // Esam
 * //             AcquisitionPointId: "STRING_VALUE", // required
 * //             AdAvailOffset: Number("int"),
 * //             PasswordParam: "STRING_VALUE",
 * //             PoisEndpoint: "STRING_VALUE", // required
 * //             Username: "STRING_VALUE",
 * //             ZoneIdentity: "STRING_VALUE",
 * //           },
 * //           Scte35SpliceInsert: { // Scte35SpliceInsert
 * //             AdAvailOffset: Number("int"),
 * //             NoRegionalBlackoutFlag: "FOLLOW" || "IGNORE",
 * //             WebDeliveryAllowedFlag: "FOLLOW" || "IGNORE",
 * //           },
 * //           Scte35TimeSignalApos: { // Scte35TimeSignalApos
 * //             AdAvailOffset: Number("int"),
 * //             NoRegionalBlackoutFlag: "FOLLOW" || "IGNORE",
 * //             WebDeliveryAllowedFlag: "FOLLOW" || "IGNORE",
 * //           },
 * //         },
 * //         Scte35SegmentationScope: "ALL_OUTPUT_GROUPS" || "SCTE35_ENABLED_OUTPUT_GROUPS",
 * //       },
 * //       BlackoutSlate: { // BlackoutSlate
 * //         BlackoutSlateImage: {
 * //           PasswordParam: "STRING_VALUE",
 * //           Uri: "STRING_VALUE", // required
 * //           Username: "STRING_VALUE",
 * //         },
 * //         NetworkEndBlackout: "DISABLED" || "ENABLED",
 * //         NetworkEndBlackoutImage: {
 * //           PasswordParam: "STRING_VALUE",
 * //           Uri: "STRING_VALUE", // required
 * //           Username: "STRING_VALUE",
 * //         },
 * //         NetworkId: "STRING_VALUE",
 * //         State: "DISABLED" || "ENABLED",
 * //       },
 * //       CaptionDescriptions: [ // __listOfCaptionDescription
 * //         { // CaptionDescription
 * //           Accessibility: "DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES" || "IMPLEMENTS_ACCESSIBILITY_FEATURES",
 * //           CaptionSelectorName: "STRING_VALUE", // required
 * //           DestinationSettings: { // CaptionDestinationSettings
 * //             AribDestinationSettings: {},
 * //             BurnInDestinationSettings: { // BurnInDestinationSettings
 * //               Alignment: "CENTERED" || "LEFT" || "SMART",
 * //               BackgroundColor: "BLACK" || "NONE" || "WHITE",
 * //               BackgroundOpacity: Number("int"),
 * //               Font: {
 * //                 PasswordParam: "STRING_VALUE",
 * //                 Uri: "STRING_VALUE", // required
 * //                 Username: "STRING_VALUE",
 * //               },
 * //               FontColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 * //               FontOpacity: Number("int"),
 * //               FontResolution: Number("int"),
 * //               FontSize: "STRING_VALUE",
 * //               OutlineColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 * //               OutlineSize: Number("int"),
 * //               ShadowColor: "BLACK" || "NONE" || "WHITE",
 * //               ShadowOpacity: Number("int"),
 * //               ShadowXOffset: Number("int"),
 * //               ShadowYOffset: Number("int"),
 * //               TeletextGridControl: "FIXED" || "SCALED",
 * //               XPosition: Number("int"),
 * //               YPosition: Number("int"),
 * //               SubtitleRows: "ROWS_16" || "ROWS_20" || "ROWS_24",
 * //             },
 * //             DvbSubDestinationSettings: { // DvbSubDestinationSettings
 * //               Alignment: "CENTERED" || "LEFT" || "SMART",
 * //               BackgroundColor: "BLACK" || "NONE" || "WHITE",
 * //               BackgroundOpacity: Number("int"),
 * //               Font: {
 * //                 PasswordParam: "STRING_VALUE",
 * //                 Uri: "STRING_VALUE", // required
 * //                 Username: "STRING_VALUE",
 * //               },
 * //               FontColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 * //               FontOpacity: Number("int"),
 * //               FontResolution: Number("int"),
 * //               FontSize: "STRING_VALUE",
 * //               OutlineColor: "BLACK" || "BLUE" || "GREEN" || "RED" || "WHITE" || "YELLOW",
 * //               OutlineSize: Number("int"),
 * //               ShadowColor: "BLACK" || "NONE" || "WHITE",
 * //               ShadowOpacity: Number("int"),
 * //               ShadowXOffset: Number("int"),
 * //               ShadowYOffset: Number("int"),
 * //               TeletextGridControl: "FIXED" || "SCALED",
 * //               XPosition: Number("int"),
 * //               YPosition: Number("int"),
 * //               SubtitleRows: "ROWS_16" || "ROWS_20" || "ROWS_24",
 * //             },
 * //             EbuTtDDestinationSettings: { // EbuTtDDestinationSettings
 * //               CopyrightHolder: "STRING_VALUE",
 * //               FillLineGap: "DISABLED" || "ENABLED",
 * //               FontFamily: "STRING_VALUE",
 * //               StyleControl: "EXCLUDE" || "INCLUDE",
 * //               DefaultFontSize: Number("int"),
 * //               DefaultLineHeight: Number("int"),
 * //             },
 * //             EmbeddedDestinationSettings: { // EmbeddedDestinationSettings
 * //               Position: { // EmbeddedCaptionPositionSettings
 * //                 YPositionLine: Number("int"),
 * //               },
 * //               StyleControl: "MANUAL" || "PASSTHROUGH",
 * //               CaptionServiceChannel: Number("int"),
 * //               EmbeddedMode: "EMBEDDED_608_AND_708" || "EMBEDDED_608_ONLY" || "EMBEDDED_708_ONLY",
 * //             },
 * //             EmbeddedPlusScte20DestinationSettings: {},
 * //             RtmpCaptionInfoDestinationSettings: {},
 * //             Scte20PlusEmbeddedDestinationSettings: {},
 * //             Scte27DestinationSettings: {},
 * //             SmpteTtDestinationSettings: {},
 * //             TeletextDestinationSettings: {},
 * //             TtmlDestinationSettings: { // TtmlDestinationSettings
 * //               StyleControl: "PASSTHROUGH" || "USE_CONFIGURED" || "MANUAL",
 * //               Position: { // TextCaptionPositionSettings
 * //                 YPositionPercentage: Number("int"),
 * //               },
 * //             },
 * //             WebvttDestinationSettings: { // WebvttDestinationSettings
 * //               StyleControl: "NO_STYLE_DATA" || "PASSTHROUGH" || "MANUAL",
 * //               Position: {
 * //                 YPositionPercentage: Number("int"),
 * //               },
 * //             },
 * //           },
 * //           LanguageCode: "STRING_VALUE",
 * //           LanguageDescription: "STRING_VALUE",
 * //           Name: "STRING_VALUE", // required
 * //           CaptionDashRoles: [ // __listOfDashRoleCaption
 * //             "ALTERNATE" || "CAPTION" || "COMMENTARY" || "DESCRIPTION" || "DUB" || "EASYREADER" || "EMERGENCY" || "FORCED-SUBTITLE" || "KARAOKE" || "MAIN" || "METADATA" || "SUBTITLE" || "SUPPLEMENTARY",
 * //           ],
 * //           DvbDashAccessibility: "DVBDASH_1_VISUALLY_IMPAIRED" || "DVBDASH_2_HARD_OF_HEARING" || "DVBDASH_3_SUPPLEMENTAL_COMMENTARY" || "DVBDASH_4_DIRECTORS_COMMENTARY" || "DVBDASH_5_EDUCATIONAL_NOTES" || "DVBDASH_6_MAIN_PROGRAM" || "DVBDASH_7_CLEAN_FEED",
 * //         },
 * //       ],
 * //       FeatureActivations: { // FeatureActivations
 * //         InputPrepareScheduleActions: "DISABLED" || "ENABLED",
 * //         OutputStaticImageOverlayScheduleActions: "DISABLED" || "ENABLED",
 * //       },
 * //       GlobalConfiguration: { // GlobalConfiguration
 * //         InitialAudioGain: Number("int"),
 * //         InputEndAction: "NONE" || "SWITCH_AND_LOOP_INPUTS",
 * //         InputLossBehavior: { // InputLossBehavior
 * //           BlackFrameMsec: Number("int"),
 * //           InputLossImageColor: "STRING_VALUE",
 * //           InputLossImageSlate: "<InputLocation>",
 * //           InputLossImageType: "COLOR" || "SLATE",
 * //           RepeatFrameMsec: Number("int"),
 * //         },
 * //         OutputLockingMode: "EPOCH_LOCKING" || "PIPELINE_LOCKING" || "DISABLED",
 * //         OutputTimingSource: "INPUT_CLOCK" || "SYSTEM_CLOCK",
 * //         SupportLowFramerateInputs: "DISABLED" || "ENABLED",
 * //         OutputLockingSettings: { // OutputLockingSettings
 * //           EpochLockingSettings: { // EpochLockingSettings
 * //             CustomEpoch: "STRING_VALUE",
 * //             JamSyncTime: "STRING_VALUE",
 * //           },
 * //           PipelineLockingSettings: { // PipelineLockingSettings
 * //             PipelineLockingMethod: "SOURCE_TIMECODE" || "VIDEO_ALIGNMENT",
 * //             CustomEpoch: "STRING_VALUE",
 * //           },
 * //           DisabledLockingSettings: { // DisabledLockingSettings
 * //             CustomEpoch: "STRING_VALUE",
 * //           },
 * //         },
 * //       },
 * //       MotionGraphicsConfiguration: { // MotionGraphicsConfiguration
 * //         MotionGraphicsInsertion: "DISABLED" || "ENABLED",
 * //         MotionGraphicsSettings: { // MotionGraphicsSettings
 * //           HtmlMotionGraphicsSettings: {},
 * //         },
 * //         MotionGraphicsOverlays: [ // __listOfMotionGraphicsOverlay
 * //           { // MotionGraphicsOverlay
 * //             Name: "STRING_VALUE", // required
 * //             VideoDescriptionNames: [ // required
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //         ],
 * //       },
 * //       NielsenConfiguration: { // NielsenConfiguration
 * //         DistributorId: "STRING_VALUE",
 * //         NielsenPcmToId3Tagging: "DISABLED" || "ENABLED",
 * //       },
 * //       OutputGroups: [ // __listOfOutputGroup // required
 * //         { // OutputGroup
 * //           Name: "STRING_VALUE",
 * //           OutputGroupSettings: { // OutputGroupSettings
 * //             ArchiveGroupSettings: { // ArchiveGroupSettings
 * //               ArchiveCdnSettings: { // ArchiveCdnSettings
 * //                 ArchiveS3Settings: { // ArchiveS3Settings
 * //                   CannedAcl: "AUTHENTICATED_READ" || "BUCKET_OWNER_FULL_CONTROL" || "BUCKET_OWNER_READ" || "PUBLIC_READ",
 * //                 },
 * //               },
 * //               Destination: { // OutputLocationRef
 * //                 DestinationRefId: "STRING_VALUE",
 * //               },
 * //               RolloverInterval: Number("int"),
 * //             },
 * //             FrameCaptureGroupSettings: { // FrameCaptureGroupSettings
 * //               Destination: {
 * //                 DestinationRefId: "STRING_VALUE",
 * //               },
 * //               FrameCaptureCdnSettings: { // FrameCaptureCdnSettings
 * //                 FrameCaptureS3Settings: { // FrameCaptureS3Settings
 * //                   CannedAcl: "AUTHENTICATED_READ" || "BUCKET_OWNER_FULL_CONTROL" || "BUCKET_OWNER_READ" || "PUBLIC_READ",
 * //                 },
 * //               },
 * //             },
 * //             HlsGroupSettings: { // HlsGroupSettings
 * //               AdMarkers: [ // __listOfHlsAdMarkers
 * //                 "ADOBE" || "ELEMENTAL" || "ELEMENTAL_SCTE35",
 * //               ],
 * //               BaseUrlContent: "STRING_VALUE",
 * //               BaseUrlContent1: "STRING_VALUE",
 * //               BaseUrlManifest: "STRING_VALUE",
 * //               BaseUrlManifest1: "STRING_VALUE",
 * //               CaptionLanguageMappings: [ // __listOfCaptionLanguageMapping
 * //                 { // CaptionLanguageMapping
 * //                   CaptionChannel: Number("int"), // required
 * //                   LanguageCode: "STRING_VALUE", // required
 * //                   LanguageDescription: "STRING_VALUE", // required
 * //                 },
 * //               ],
 * //               CaptionLanguageSetting: "INSERT" || "NONE" || "OMIT",
 * //               ClientCache: "DISABLED" || "ENABLED",
 * //               CodecSpecification: "RFC_4281" || "RFC_6381",
 * //               ConstantIv: "STRING_VALUE",
 * //               Destination: {
 * //                 DestinationRefId: "STRING_VALUE",
 * //               },
 * //               DirectoryStructure: "SINGLE_DIRECTORY" || "SUBDIRECTORY_PER_STREAM",
 * //               DiscontinuityTags: "INSERT" || "NEVER_INSERT",
 * //               EncryptionType: "AES128" || "SAMPLE_AES",
 * //               HlsCdnSettings: { // HlsCdnSettings
 * //                 HlsAkamaiSettings: { // HlsAkamaiSettings
 * //                   ConnectionRetryInterval: Number("int"),
 * //                   FilecacheDuration: Number("int"),
 * //                   HttpTransferMode: "CHUNKED" || "NON_CHUNKED",
 * //                   NumRetries: Number("int"),
 * //                   RestartDelay: Number("int"),
 * //                   Salt: "STRING_VALUE",
 * //                   Token: "STRING_VALUE",
 * //                 },
 * //                 HlsBasicPutSettings: { // HlsBasicPutSettings
 * //                   ConnectionRetryInterval: Number("int"),
 * //                   FilecacheDuration: Number("int"),
 * //                   NumRetries: Number("int"),
 * //                   RestartDelay: Number("int"),
 * //                 },
 * //                 HlsMediaStoreSettings: { // HlsMediaStoreSettings
 * //                   ConnectionRetryInterval: Number("int"),
 * //                   FilecacheDuration: Number("int"),
 * //                   MediaStoreStorageClass: "TEMPORAL",
 * //                   NumRetries: Number("int"),
 * //                   RestartDelay: Number("int"),
 * //                 },
 * //                 HlsS3Settings: { // HlsS3Settings
 * //                   CannedAcl: "AUTHENTICATED_READ" || "BUCKET_OWNER_FULL_CONTROL" || "BUCKET_OWNER_READ" || "PUBLIC_READ",
 * //                 },
 * //                 HlsWebdavSettings: { // HlsWebdavSettings
 * //                   ConnectionRetryInterval: Number("int"),
 * //                   FilecacheDuration: Number("int"),
 * //                   HttpTransferMode: "CHUNKED" || "NON_CHUNKED",
 * //                   NumRetries: Number("int"),
 * //                   RestartDelay: Number("int"),
 * //                 },
 * //               },
 * //               HlsId3SegmentTagging: "DISABLED" || "ENABLED",
 * //               IFrameOnlyPlaylists: "DISABLED" || "STANDARD",
 * //               IncompleteSegmentBehavior: "AUTO" || "SUPPRESS",
 * //               IndexNSegments: Number("int"),
 * //               InputLossAction: "EMIT_OUTPUT" || "PAUSE_OUTPUT",
 * //               IvInManifest: "EXCLUDE" || "INCLUDE",
 * //               IvSource: "EXPLICIT" || "FOLLOWS_SEGMENT_NUMBER",
 * //               KeepSegments: Number("int"),
 * //               KeyFormat: "STRING_VALUE",
 * //               KeyFormatVersions: "STRING_VALUE",
 * //               KeyProviderSettings: { // KeyProviderSettings
 * //                 StaticKeySettings: { // StaticKeySettings
 * //                   KeyProviderServer: "<InputLocation>",
 * //                   StaticKeyValue: "STRING_VALUE", // required
 * //                 },
 * //               },
 * //               ManifestCompression: "GZIP" || "NONE",
 * //               ManifestDurationFormat: "FLOATING_POINT" || "INTEGER",
 * //               MinSegmentLength: Number("int"),
 * //               Mode: "LIVE" || "VOD",
 * //               OutputSelection: "MANIFESTS_AND_SEGMENTS" || "SEGMENTS_ONLY" || "VARIANT_MANIFESTS_AND_SEGMENTS",
 * //               ProgramDateTime: "EXCLUDE" || "INCLUDE",
 * //               ProgramDateTimeClock: "INITIALIZE_FROM_OUTPUT_TIMECODE" || "SYSTEM_CLOCK",
 * //               ProgramDateTimePeriod: Number("int"),
 * //               RedundantManifest: "DISABLED" || "ENABLED",
 * //               SegmentLength: Number("int"),
 * //               SegmentationMode: "USE_INPUT_SEGMENTATION" || "USE_SEGMENT_DURATION",
 * //               SegmentsPerSubdirectory: Number("int"),
 * //               StreamInfResolution: "EXCLUDE" || "INCLUDE",
 * //               TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 * //               TimedMetadataId3Period: Number("int"),
 * //               TimestampDeltaMilliseconds: Number("int"),
 * //               TsFileMode: "SEGMENTED_FILES" || "SINGLE_FILE",
 * //             },
 * //             MediaPackageGroupSettings: { // MediaPackageGroupSettings
 * //               Destination: {
 * //                 DestinationRefId: "STRING_VALUE",
 * //               },
 * //               MediapackageV2GroupSettings: { // MediaPackageV2GroupSettings
 * //                 CaptionLanguageMappings: [
 * //                   {
 * //                     CaptionChannel: Number("int"), // required
 * //                     LanguageCode: "STRING_VALUE", // required
 * //                     LanguageDescription: "STRING_VALUE", // required
 * //                   },
 * //                 ],
 * //                 Id3Behavior: "DISABLED" || "ENABLED",
 * //                 KlvBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                 NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                 Scte35Type: "NONE" || "SCTE_35_WITHOUT_SEGMENTATION" || "SCTE_35_WITHOUT_IDR",
 * //                 SegmentLength: Number("int"),
 * //                 SegmentLengthUnits: "MILLISECONDS" || "SECONDS",
 * //                 TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 * //                 TimedMetadataId3Period: Number("int"),
 * //                 TimedMetadataPassthrough: "DISABLED" || "ENABLED",
 * //                 AdditionalDestinations: [ // __listOfMediaPackageAdditionalDestinations
 * //                   { // MediaPackageAdditionalDestinations
 * //                     Destination: {
 * //                       DestinationRefId: "STRING_VALUE",
 * //                     },
 * //                   },
 * //                 ],
 * //                 WatermarkingSettings: { // MediaPackageV2WatermarkingSettings
 * //                   MediaPackageV2AbWatermarkerIrdetoSettings: { // MediaPackageV2AbWatermarkerIrdetoSettings
 * //                     AdditionalDestinationsAlternateDestinations: [ // __listOfOutputLocationRef
 * //                       "<OutputLocationRef>",
 * //                     ],
 * //                     AlternateDestination: "<OutputLocationRef>", // required
 * //                     CustomProfile: { // AbWatermarkingCustomProfile
 * //                       EmbeddingFrequency: Number("double"), // required
 * //                       SceneCut: Number("double"), // required
 * //                       TargetPsnr: Number("double"), // required
 * //                       FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 * //                       InitialOffset: Number("int"),
 * //                     },
 * //                     License: "STRING_VALUE",
 * //                     OperatorId: Number("int"), // required
 * //                     PolyPeriod: Number("int"),
 * //                     Profile: "CAMCORDING" || "CUSTOM" || "DEFAULT" || "HQ" || "MEZZANINE" || "ROBUST" || "VMASK", // required
 * //                     WatermarkIdLength: "ID_2048" || "ID_512",
 * //                     VmaskProfile: { // AbWatermarkingVmaskProfile
 * //                       EmbeddingFrequency: Number("double"), // required
 * //                       FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 * //                       InitialOffset: Number("int"),
 * //                       Preset: "CUSTOM" || "LIGHT" || "MEDIUM" || "STRONG", // required
 * //                       PsnrHf: Number("double"),
 * //                       PsnrLf: Number("double"),
 * //                       SceneCut: Number("double"), // required
 * //                       Strength: Number("double"),
 * //                     },
 * //                   },
 * //                 },
 * //                 CaptionLanguageSetting: "AUTO" || "NONE",
 * //               },
 * //             },
 * //             MsSmoothGroupSettings: { // MsSmoothGroupSettings
 * //               AcquisitionPointId: "STRING_VALUE",
 * //               AudioOnlyTimecodeControl: "PASSTHROUGH" || "USE_CONFIGURED_CLOCK",
 * //               CertificateMode: "SELF_SIGNED" || "VERIFY_AUTHENTICITY",
 * //               ConnectionRetryInterval: Number("int"),
 * //               Destination: "<OutputLocationRef>", // required
 * //               EventId: "STRING_VALUE",
 * //               EventIdMode: "NO_EVENT_ID" || "USE_CONFIGURED" || "USE_TIMESTAMP",
 * //               EventStopBehavior: "NONE" || "SEND_EOS",
 * //               FilecacheDuration: Number("int"),
 * //               FragmentLength: Number("int"),
 * //               InputLossAction: "EMIT_OUTPUT" || "PAUSE_OUTPUT",
 * //               NumRetries: Number("int"),
 * //               RestartDelay: Number("int"),
 * //               SegmentationMode: "USE_INPUT_SEGMENTATION" || "USE_SEGMENT_DURATION",
 * //               SendDelayMs: Number("int"),
 * //               SparseTrackType: "NONE" || "SCTE_35" || "SCTE_35_WITHOUT_SEGMENTATION",
 * //               StreamManifestBehavior: "DO_NOT_SEND" || "SEND",
 * //               TimestampOffset: "STRING_VALUE",
 * //               TimestampOffsetMode: "USE_CONFIGURED_OFFSET" || "USE_EVENT_START_DATE",
 * //             },
 * //             MultiplexGroupSettings: {},
 * //             RtmpGroupSettings: { // RtmpGroupSettings
 * //               AdMarkers: [ // __listOfRtmpAdMarkers
 * //                 "ON_CUE_POINT_SCTE35",
 * //               ],
 * //               AuthenticationScheme: "AKAMAI" || "COMMON",
 * //               CacheFullBehavior: "DISCONNECT_IMMEDIATELY" || "WAIT_FOR_SERVER",
 * //               CacheLength: Number("int"),
 * //               CaptionData: "ALL" || "FIELD1_608" || "FIELD1_AND_FIELD2_608",
 * //               InputLossAction: "EMIT_OUTPUT" || "PAUSE_OUTPUT",
 * //               RestartDelay: Number("int"),
 * //               IncludeFillerNalUnits: "AUTO" || "DROP" || "INCLUDE",
 * //             },
 * //             UdpGroupSettings: { // UdpGroupSettings
 * //               InputLossAction: "DROP_PROGRAM" || "DROP_TS" || "EMIT_PROGRAM",
 * //               TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 * //               TimedMetadataId3Period: Number("int"),
 * //             },
 * //             CmafIngestGroupSettings: { // CmafIngestGroupSettings
 * //               Destination: "<OutputLocationRef>", // required
 * //               NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //               Scte35Type: "NONE" || "SCTE_35_WITHOUT_SEGMENTATION" || "SCTE_35_WITHOUT_IDR",
 * //               SegmentLength: Number("int"),
 * //               SegmentLengthUnits: "MILLISECONDS" || "SECONDS",
 * //               SendDelayMs: Number("int"),
 * //               KlvBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //               KlvNameModifier: "STRING_VALUE",
 * //               NielsenId3NameModifier: "STRING_VALUE",
 * //               Scte35NameModifier: "STRING_VALUE",
 * //               Id3Behavior: "DISABLED" || "ENABLED",
 * //               Id3NameModifier: "STRING_VALUE",
 * //               CaptionLanguageMappings: [ // __listOfCmafIngestCaptionLanguageMapping
 * //                 { // CmafIngestCaptionLanguageMapping
 * //                   CaptionChannel: Number("int"), // required
 * //                   LanguageCode: "STRING_VALUE", // required
 * //                 },
 * //               ],
 * //               TimedMetadataId3Frame: "NONE" || "PRIV" || "TDRL",
 * //               TimedMetadataId3Period: Number("int"),
 * //               TimedMetadataPassthrough: "DISABLED" || "ENABLED",
 * //               AdditionalDestinations: [ // __listOfAdditionalDestinations
 * //                 { // AdditionalDestinations
 * //                   Destination: "<OutputLocationRef>", // required
 * //                 },
 * //               ],
 * //               WatermarkingSettings: { // CmafIngestWatermarkingSettings
 * //                 CmafIngestAbWatermarkerIrdetoSettings: { // CmafIngestAbWatermarkerIrdetoSettings
 * //                   AdditionalDestinationsAlternateDestinations: [
 * //                     "<OutputLocationRef>",
 * //                   ],
 * //                   AlternateDestination: "<OutputLocationRef>", // required
 * //                   CustomProfile: {
 * //                     EmbeddingFrequency: Number("double"), // required
 * //                     SceneCut: Number("double"), // required
 * //                     TargetPsnr: Number("double"), // required
 * //                     FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 * //                     InitialOffset: Number("int"),
 * //                   },
 * //                   License: "STRING_VALUE",
 * //                   OperatorId: Number("int"), // required
 * //                   PolyPeriod: Number("int"),
 * //                   Profile: "CAMCORDING" || "CUSTOM" || "DEFAULT" || "HQ" || "MEZZANINE" || "ROBUST" || "VMASK", // required
 * //                   WatermarkIdLength: "ID_2048" || "ID_512",
 * //                   VmaskProfile: {
 * //                     EmbeddingFrequency: Number("double"), // required
 * //                     FrequencyMode: "FRAMES" || "MILLISECONDS" || "NONE" || "PERIODICAL",
 * //                     InitialOffset: Number("int"),
 * //                     Preset: "CUSTOM" || "LIGHT" || "MEDIUM" || "STRONG", // required
 * //                     PsnrHf: Number("double"),
 * //                     PsnrLf: Number("double"),
 * //                     SceneCut: Number("double"), // required
 * //                     Strength: Number("double"),
 * //                   },
 * //                 },
 * //               },
 * //             },
 * //             SrtGroupSettings: { // SrtGroupSettings
 * //               InputLossAction: "DROP_PROGRAM" || "DROP_TS" || "EMIT_PROGRAM",
 * //             },
 * //             MediaConnectRouterGroupSettings: { // MediaConnectRouterGroupSettings
 * //               AvailabilityZones: "<__listOf__string>",
 * //             },
 * //           },
 * //           Outputs: [ // __listOfOutput // required
 * //             { // Output
 * //               AudioDescriptionNames: "<__listOf__string>",
 * //               CaptionDescriptionNames: "<__listOf__string>",
 * //               OutputName: "STRING_VALUE",
 * //               OutputSettings: { // OutputSettings
 * //                 ArchiveOutputSettings: { // ArchiveOutputSettings
 * //                   ContainerSettings: { // ArchiveContainerSettings
 * //                     M2tsSettings: { // M2tsSettings
 * //                       AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 * //                       Arib: "DISABLED" || "ENABLED",
 * //                       AribCaptionsPid: "STRING_VALUE",
 * //                       AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 * //                       AudioBufferModel: "ATSC" || "DVB",
 * //                       AudioFramesPerPes: Number("int"),
 * //                       AudioPids: "STRING_VALUE",
 * //                       AudioStreamType: "ATSC" || "DVB",
 * //                       Bitrate: Number("int"),
 * //                       BufferModel: "MULTIPLEX" || "NONE",
 * //                       CcDescriptor: "DISABLED" || "ENABLED",
 * //                       DvbNitSettings: { // DvbNitSettings
 * //                         NetworkId: Number("int"), // required
 * //                         NetworkName: "STRING_VALUE", // required
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbSdtSettings: { // DvbSdtSettings
 * //                         OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 * //                         RepInterval: Number("int"),
 * //                         ServiceName: "STRING_VALUE",
 * //                         ServiceProviderName: "STRING_VALUE",
 * //                       },
 * //                       DvbSubPids: "STRING_VALUE",
 * //                       DvbTdtSettings: { // DvbTdtSettings
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbTeletextPid: "STRING_VALUE",
 * //                       Ebif: "NONE" || "PASSTHROUGH",
 * //                       EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 * //                       EbpLookaheadMs: Number("int"),
 * //                       EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 * //                       EcmPid: "STRING_VALUE",
 * //                       EsRateInPes: "EXCLUDE" || "INCLUDE",
 * //                       EtvPlatformPid: "STRING_VALUE",
 * //                       EtvSignalPid: "STRING_VALUE",
 * //                       FragmentTime: Number("double"),
 * //                       Klv: "NONE" || "PASSTHROUGH",
 * //                       KlvDataPids: "STRING_VALUE",
 * //                       NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       NullPacketBitrate: Number("double"),
 * //                       PatInterval: Number("int"),
 * //                       PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 * //                       PcrPeriod: Number("int"),
 * //                       PcrPid: "STRING_VALUE",
 * //                       PmtInterval: Number("int"),
 * //                       PmtPid: "STRING_VALUE",
 * //                       ProgramNum: Number("int"),
 * //                       RateMode: "CBR" || "VBR",
 * //                       Scte27Pids: "STRING_VALUE",
 * //                       Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 * //                       Scte35Pid: "STRING_VALUE",
 * //                       SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 * //                       SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 * //                       SegmentationTime: Number("double"),
 * //                       TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       TimedMetadataPid: "STRING_VALUE",
 * //                       TransportStreamId: Number("int"),
 * //                       VideoPid: "STRING_VALUE",
 * //                       Scte35PrerollPullupMilliseconds: Number("double"),
 * //                     },
 * //                     RawSettings: {},
 * //                   },
 * //                   Extension: "STRING_VALUE",
 * //                   NameModifier: "STRING_VALUE",
 * //                 },
 * //                 FrameCaptureOutputSettings: { // FrameCaptureOutputSettings
 * //                   NameModifier: "STRING_VALUE",
 * //                 },
 * //                 HlsOutputSettings: { // HlsOutputSettings
 * //                   H265PackagingType: "HEV1" || "HVC1",
 * //                   HlsSettings: { // HlsSettings
 * //                     AudioOnlyHlsSettings: { // AudioOnlyHlsSettings
 * //                       AudioGroupId: "STRING_VALUE",
 * //                       AudioOnlyImage: "<InputLocation>",
 * //                       AudioTrackType: "ALTERNATE_AUDIO_AUTO_SELECT" || "ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT" || "ALTERNATE_AUDIO_NOT_AUTO_SELECT" || "AUDIO_ONLY_VARIANT_STREAM",
 * //                       SegmentType: "AAC" || "FMP4",
 * //                     },
 * //                     Fmp4HlsSettings: { // Fmp4HlsSettings
 * //                       AudioRenditionSets: "STRING_VALUE",
 * //                       NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                     },
 * //                     FrameCaptureHlsSettings: {},
 * //                     StandardHlsSettings: { // StandardHlsSettings
 * //                       AudioRenditionSets: "STRING_VALUE",
 * //                       M3u8Settings: { // M3u8Settings
 * //                         AudioFramesPerPes: Number("int"),
 * //                         AudioPids: "STRING_VALUE",
 * //                         EcmPid: "STRING_VALUE",
 * //                         NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                         PatInterval: Number("int"),
 * //                         PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 * //                         PcrPeriod: Number("int"),
 * //                         PcrPid: "STRING_VALUE",
 * //                         PmtInterval: Number("int"),
 * //                         PmtPid: "STRING_VALUE",
 * //                         ProgramNum: Number("int"),
 * //                         Scte35Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                         Scte35Pid: "STRING_VALUE",
 * //                         TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                         TimedMetadataPid: "STRING_VALUE",
 * //                         TransportStreamId: Number("int"),
 * //                         VideoPid: "STRING_VALUE",
 * //                         KlvBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                         KlvDataPids: "STRING_VALUE",
 * //                       },
 * //                     },
 * //                   },
 * //                   NameModifier: "STRING_VALUE",
 * //                   SegmentModifier: "STRING_VALUE",
 * //                 },
 * //                 MediaPackageOutputSettings: { // MediaPackageOutputSettings
 * //                   MediaPackageV2DestinationSettings: { // MediaPackageV2DestinationSettings
 * //                     AudioGroupId: "STRING_VALUE",
 * //                     AudioRenditionSets: "STRING_VALUE",
 * //                     HlsAutoSelect: "NO" || "OMIT" || "YES",
 * //                     HlsDefault: "NO" || "OMIT" || "YES",
 * //                     OutputUsage: [ // __listOfOutputUsage
 * //                       "MULTIVIEW_EQUAL_SIZE_VIEW" || "MULTIVIEW_PRIMARY_VIEW" || "MULTIVIEW_SECONDARY_VIEW",
 * //                     ],
 * //                   },
 * //                 },
 * //                 MsSmoothOutputSettings: { // MsSmoothOutputSettings
 * //                   H265PackagingType: "HEV1" || "HVC1",
 * //                   NameModifier: "STRING_VALUE",
 * //                 },
 * //                 MultiplexOutputSettings: { // MultiplexOutputSettings
 * //                   Destination: "<OutputLocationRef>", // required
 * //                   ContainerSettings: { // MultiplexContainerSettings
 * //                     MultiplexM2tsSettings: { // MultiplexM2tsSettings
 * //                       AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 * //                       Arib: "DISABLED" || "ENABLED",
 * //                       AudioBufferModel: "ATSC" || "DVB",
 * //                       AudioFramesPerPes: Number("int"),
 * //                       AudioStreamType: "ATSC" || "DVB",
 * //                       CcDescriptor: "DISABLED" || "ENABLED",
 * //                       Ebif: "NONE" || "PASSTHROUGH",
 * //                       EsRateInPes: "EXCLUDE" || "INCLUDE",
 * //                       Klv: "NONE" || "PASSTHROUGH",
 * //                       NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 * //                       PcrPeriod: Number("int"),
 * //                       Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 * //                       Scte35PrerollPullupMilliseconds: Number("double"),
 * //                     },
 * //                   },
 * //                 },
 * //                 RtmpOutputSettings: { // RtmpOutputSettings
 * //                   CertificateMode: "SELF_SIGNED" || "VERIFY_AUTHENTICITY",
 * //                   ConnectionRetryInterval: Number("int"),
 * //                   Destination: "<OutputLocationRef>", // required
 * //                   NumRetries: Number("int"),
 * //                 },
 * //                 UdpOutputSettings: { // UdpOutputSettings
 * //                   BufferMsec: Number("int"),
 * //                   ContainerSettings: { // UdpContainerSettings
 * //                     M2tsSettings: {
 * //                       AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 * //                       Arib: "DISABLED" || "ENABLED",
 * //                       AribCaptionsPid: "STRING_VALUE",
 * //                       AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 * //                       AudioBufferModel: "ATSC" || "DVB",
 * //                       AudioFramesPerPes: Number("int"),
 * //                       AudioPids: "STRING_VALUE",
 * //                       AudioStreamType: "ATSC" || "DVB",
 * //                       Bitrate: Number("int"),
 * //                       BufferModel: "MULTIPLEX" || "NONE",
 * //                       CcDescriptor: "DISABLED" || "ENABLED",
 * //                       DvbNitSettings: {
 * //                         NetworkId: Number("int"), // required
 * //                         NetworkName: "STRING_VALUE", // required
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbSdtSettings: {
 * //                         OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 * //                         RepInterval: Number("int"),
 * //                         ServiceName: "STRING_VALUE",
 * //                         ServiceProviderName: "STRING_VALUE",
 * //                       },
 * //                       DvbSubPids: "STRING_VALUE",
 * //                       DvbTdtSettings: {
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbTeletextPid: "STRING_VALUE",
 * //                       Ebif: "NONE" || "PASSTHROUGH",
 * //                       EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 * //                       EbpLookaheadMs: Number("int"),
 * //                       EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 * //                       EcmPid: "STRING_VALUE",
 * //                       EsRateInPes: "EXCLUDE" || "INCLUDE",
 * //                       EtvPlatformPid: "STRING_VALUE",
 * //                       EtvSignalPid: "STRING_VALUE",
 * //                       FragmentTime: Number("double"),
 * //                       Klv: "NONE" || "PASSTHROUGH",
 * //                       KlvDataPids: "STRING_VALUE",
 * //                       NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       NullPacketBitrate: Number("double"),
 * //                       PatInterval: Number("int"),
 * //                       PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 * //                       PcrPeriod: Number("int"),
 * //                       PcrPid: "STRING_VALUE",
 * //                       PmtInterval: Number("int"),
 * //                       PmtPid: "STRING_VALUE",
 * //                       ProgramNum: Number("int"),
 * //                       RateMode: "CBR" || "VBR",
 * //                       Scte27Pids: "STRING_VALUE",
 * //                       Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 * //                       Scte35Pid: "STRING_VALUE",
 * //                       SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 * //                       SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 * //                       SegmentationTime: Number("double"),
 * //                       TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       TimedMetadataPid: "STRING_VALUE",
 * //                       TransportStreamId: Number("int"),
 * //                       VideoPid: "STRING_VALUE",
 * //                       Scte35PrerollPullupMilliseconds: Number("double"),
 * //                     },
 * //                   },
 * //                   Destination: "<OutputLocationRef>", // required
 * //                   FecOutputSettings: { // FecOutputSettings
 * //                     ColumnDepth: Number("int"),
 * //                     IncludeFec: "COLUMN" || "COLUMN_AND_ROW",
 * //                     RowLength: Number("int"),
 * //                   },
 * //                 },
 * //                 CmafIngestOutputSettings: { // CmafIngestOutputSettings
 * //                   NameModifier: "STRING_VALUE",
 * //                   SwitchingSetId: "STRING_VALUE",
 * //                 },
 * //                 SrtOutputSettings: { // SrtOutputSettings
 * //                   BufferMsec: Number("int"),
 * //                   ContainerSettings: {
 * //                     M2tsSettings: {
 * //                       AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 * //                       Arib: "DISABLED" || "ENABLED",
 * //                       AribCaptionsPid: "STRING_VALUE",
 * //                       AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 * //                       AudioBufferModel: "ATSC" || "DVB",
 * //                       AudioFramesPerPes: Number("int"),
 * //                       AudioPids: "STRING_VALUE",
 * //                       AudioStreamType: "ATSC" || "DVB",
 * //                       Bitrate: Number("int"),
 * //                       BufferModel: "MULTIPLEX" || "NONE",
 * //                       CcDescriptor: "DISABLED" || "ENABLED",
 * //                       DvbNitSettings: {
 * //                         NetworkId: Number("int"), // required
 * //                         NetworkName: "STRING_VALUE", // required
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbSdtSettings: {
 * //                         OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 * //                         RepInterval: Number("int"),
 * //                         ServiceName: "STRING_VALUE",
 * //                         ServiceProviderName: "STRING_VALUE",
 * //                       },
 * //                       DvbSubPids: "STRING_VALUE",
 * //                       DvbTdtSettings: {
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbTeletextPid: "STRING_VALUE",
 * //                       Ebif: "NONE" || "PASSTHROUGH",
 * //                       EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 * //                       EbpLookaheadMs: Number("int"),
 * //                       EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 * //                       EcmPid: "STRING_VALUE",
 * //                       EsRateInPes: "EXCLUDE" || "INCLUDE",
 * //                       EtvPlatformPid: "STRING_VALUE",
 * //                       EtvSignalPid: "STRING_VALUE",
 * //                       FragmentTime: Number("double"),
 * //                       Klv: "NONE" || "PASSTHROUGH",
 * //                       KlvDataPids: "STRING_VALUE",
 * //                       NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       NullPacketBitrate: Number("double"),
 * //                       PatInterval: Number("int"),
 * //                       PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 * //                       PcrPeriod: Number("int"),
 * //                       PcrPid: "STRING_VALUE",
 * //                       PmtInterval: Number("int"),
 * //                       PmtPid: "STRING_VALUE",
 * //                       ProgramNum: Number("int"),
 * //                       RateMode: "CBR" || "VBR",
 * //                       Scte27Pids: "STRING_VALUE",
 * //                       Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 * //                       Scte35Pid: "STRING_VALUE",
 * //                       SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 * //                       SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 * //                       SegmentationTime: Number("double"),
 * //                       TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       TimedMetadataPid: "STRING_VALUE",
 * //                       TransportStreamId: Number("int"),
 * //                       VideoPid: "STRING_VALUE",
 * //                       Scte35PrerollPullupMilliseconds: Number("double"),
 * //                     },
 * //                   },
 * //                   Destination: "<OutputLocationRef>", // required
 * //                   EncryptionType: "AES128" || "AES192" || "AES256",
 * //                   Latency: Number("int"),
 * //                 },
 * //                 MediaConnectRouterOutputSettings: { // MediaConnectRouterOutputSettings
 * //                   ConnectedRouterInputs: { // MediaConnectRouterOutputConnectionMap
 * //                     Pipeline0: "STRING_VALUE",
 * //                     Pipeline1: "STRING_VALUE",
 * //                   },
 * //                   ContainerSettings: { // MediaConnectRouterContainerSettings
 * //                     M2tsSettings: {
 * //                       AbsentInputAudioBehavior: "DROP" || "ENCODE_SILENCE",
 * //                       Arib: "DISABLED" || "ENABLED",
 * //                       AribCaptionsPid: "STRING_VALUE",
 * //                       AribCaptionsPidControl: "AUTO" || "USE_CONFIGURED",
 * //                       AudioBufferModel: "ATSC" || "DVB",
 * //                       AudioFramesPerPes: Number("int"),
 * //                       AudioPids: "STRING_VALUE",
 * //                       AudioStreamType: "ATSC" || "DVB",
 * //                       Bitrate: Number("int"),
 * //                       BufferModel: "MULTIPLEX" || "NONE",
 * //                       CcDescriptor: "DISABLED" || "ENABLED",
 * //                       DvbNitSettings: {
 * //                         NetworkId: Number("int"), // required
 * //                         NetworkName: "STRING_VALUE", // required
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbSdtSettings: {
 * //                         OutputSdt: "SDT_FOLLOW" || "SDT_FOLLOW_IF_PRESENT" || "SDT_MANUAL" || "SDT_NONE",
 * //                         RepInterval: Number("int"),
 * //                         ServiceName: "STRING_VALUE",
 * //                         ServiceProviderName: "STRING_VALUE",
 * //                       },
 * //                       DvbSubPids: "STRING_VALUE",
 * //                       DvbTdtSettings: {
 * //                         RepInterval: Number("int"),
 * //                       },
 * //                       DvbTeletextPid: "STRING_VALUE",
 * //                       Ebif: "NONE" || "PASSTHROUGH",
 * //                       EbpAudioInterval: "VIDEO_AND_FIXED_INTERVALS" || "VIDEO_INTERVAL",
 * //                       EbpLookaheadMs: Number("int"),
 * //                       EbpPlacement: "VIDEO_AND_AUDIO_PIDS" || "VIDEO_PID",
 * //                       EcmPid: "STRING_VALUE",
 * //                       EsRateInPes: "EXCLUDE" || "INCLUDE",
 * //                       EtvPlatformPid: "STRING_VALUE",
 * //                       EtvSignalPid: "STRING_VALUE",
 * //                       FragmentTime: Number("double"),
 * //                       Klv: "NONE" || "PASSTHROUGH",
 * //                       KlvDataPids: "STRING_VALUE",
 * //                       NielsenId3Behavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       NullPacketBitrate: Number("double"),
 * //                       PatInterval: Number("int"),
 * //                       PcrControl: "CONFIGURED_PCR_PERIOD" || "PCR_EVERY_PES_PACKET",
 * //                       PcrPeriod: Number("int"),
 * //                       PcrPid: "STRING_VALUE",
 * //                       PmtInterval: Number("int"),
 * //                       PmtPid: "STRING_VALUE",
 * //                       ProgramNum: Number("int"),
 * //                       RateMode: "CBR" || "VBR",
 * //                       Scte27Pids: "STRING_VALUE",
 * //                       Scte35Control: "NONE" || "PASSTHROUGH" || "SCTE_35_WITHOUT_IDR",
 * //                       Scte35Pid: "STRING_VALUE",
 * //                       SegmentationMarkers: "EBP" || "EBP_LEGACY" || "NONE" || "PSI_SEGSTART" || "RAI_ADAPT" || "RAI_SEGSTART",
 * //                       SegmentationStyle: "MAINTAIN_CADENCE" || "RESET_CADENCE",
 * //                       SegmentationTime: Number("double"),
 * //                       TimedMetadataBehavior: "NO_PASSTHROUGH" || "PASSTHROUGH",
 * //                       TimedMetadataPid: "STRING_VALUE",
 * //                       TransportStreamId: Number("int"),
 * //                       VideoPid: "STRING_VALUE",
 * //                       Scte35PrerollPullupMilliseconds: Number("double"),
 * //                     },
 * //                   },
 * //                   Destination: "<OutputLocationRef>", // required
 * //                 },
 * //               },
 * //               VideoDescriptionName: "STRING_VALUE",
 * //             },
 * //           ],
 * //         },
 * //       ],
 * //       TimecodeConfig: { // TimecodeConfig
 * //         Source: "EMBEDDED" || "SYSTEMCLOCK" || "ZEROBASED", // required
 * //         SyncThreshold: Number("int"),
 * //       },
 * //       VideoDescriptions: [ // __listOfVideoDescription // required
 * //         { // VideoDescription
 * //           CodecSettings: { // VideoCodecSettings
 * //             FrameCaptureSettings: { // FrameCaptureSettings
 * //               CaptureInterval: Number("int"),
 * //               CaptureIntervalUnits: "MILLISECONDS" || "SECONDS",
 * //               TimecodeBurninSettings: { // TimecodeBurninSettings
 * //                 FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 * //                 Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 * //                 Prefix: "STRING_VALUE",
 * //               },
 * //             },
 * //             H264Settings: { // H264Settings
 * //               AdaptiveQuantization: "AUTO" || "HIGH" || "HIGHER" || "LOW" || "MAX" || "MEDIUM" || "OFF",
 * //               AfdSignaling: "AUTO" || "FIXED" || "NONE",
 * //               Bitrate: Number("int"),
 * //               BufFillPct: Number("int"),
 * //               BufSize: Number("int"),
 * //               ColorMetadata: "IGNORE" || "INSERT",
 * //               ColorSpaceSettings: { // H264ColorSpaceSettings
 * //                 ColorSpacePassthroughSettings: {},
 * //                 Rec601Settings: {},
 * //                 Rec709Settings: {},
 * //               },
 * //               EntropyEncoding: "CABAC" || "CAVLC",
 * //               FilterSettings: { // H264FilterSettings
 * //                 TemporalFilterSettings: { // TemporalFilterSettings
 * //                   PostFilterSharpening: "AUTO" || "DISABLED" || "ENABLED",
 * //                   Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4" || "STRENGTH_5" || "STRENGTH_6" || "STRENGTH_7" || "STRENGTH_8" || "STRENGTH_9" || "STRENGTH_10" || "STRENGTH_11" || "STRENGTH_12" || "STRENGTH_13" || "STRENGTH_14" || "STRENGTH_15" || "STRENGTH_16",
 * //                 },
 * //                 BandwidthReductionFilterSettings: { // BandwidthReductionFilterSettings
 * //                   PostFilterSharpening: "DISABLED" || "SHARPENING_1" || "SHARPENING_2" || "SHARPENING_3",
 * //                   Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4",
 * //                 },
 * //                 AutoFilterSettings: {},
 * //                 NoneFilterSettings: {},
 * //                 PerceptualFilterSettings: { // PerceptualFilterSettings
 * //                   Strength: "STRENGTH_1" || "STRENGTH_2", // required
 * //                 },
 * //               },
 * //               FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 * //               FlickerAq: "DISABLED" || "ENABLED",
 * //               ForceFieldPictures: "DISABLED" || "ENABLED",
 * //               FramerateControl: "INITIALIZE_FROM_SOURCE" || "SPECIFIED",
 * //               FramerateDenominator: Number("int"),
 * //               FramerateNumerator: Number("int"),
 * //               GopBReference: "DISABLED" || "ENABLED",
 * //               GopClosedCadence: Number("int"),
 * //               GopNumBFrames: Number("int"),
 * //               GopSize: Number("double"),
 * //               GopSizeUnits: "FRAMES" || "SECONDS",
 * //               Level: "H264_LEVEL_1" || "H264_LEVEL_1_1" || "H264_LEVEL_1_2" || "H264_LEVEL_1_3" || "H264_LEVEL_2" || "H264_LEVEL_2_1" || "H264_LEVEL_2_2" || "H264_LEVEL_3" || "H264_LEVEL_3_1" || "H264_LEVEL_3_2" || "H264_LEVEL_4" || "H264_LEVEL_4_1" || "H264_LEVEL_4_2" || "H264_LEVEL_5" || "H264_LEVEL_5_1" || "H264_LEVEL_5_2" || "H264_LEVEL_AUTO",
 * //               LookAheadRateControl: "HIGH" || "LOW" || "MEDIUM",
 * //               MaxBitrate: Number("int"),
 * //               MinIInterval: Number("int"),
 * //               NumRefFrames: Number("int"),
 * //               ParControl: "INITIALIZE_FROM_SOURCE" || "SPECIFIED",
 * //               ParDenominator: Number("int"),
 * //               ParNumerator: Number("int"),
 * //               Profile: "BASELINE" || "HIGH" || "HIGH_10BIT" || "HIGH_422" || "HIGH_422_10BIT" || "MAIN",
 * //               QualityLevel: "ENHANCED_QUALITY" || "STANDARD_QUALITY",
 * //               QvbrQualityLevel: Number("int"),
 * //               RateControlMode: "CBR" || "MULTIPLEX" || "QVBR" || "VBR",
 * //               ScanType: "INTERLACED" || "PROGRESSIVE",
 * //               SceneChangeDetect: "DISABLED" || "ENABLED",
 * //               Slices: Number("int"),
 * //               Softness: Number("int"),
 * //               SpatialAq: "DISABLED" || "ENABLED",
 * //               SubgopLength: "DYNAMIC" || "FIXED",
 * //               Syntax: "DEFAULT" || "RP2027",
 * //               TemporalAq: "DISABLED" || "ENABLED",
 * //               TimecodeInsertion: "DISABLED" || "PIC_TIMING_SEI",
 * //               TimecodeBurninSettings: {
 * //                 FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 * //                 Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 * //                 Prefix: "STRING_VALUE",
 * //               },
 * //               MinQp: Number("int"),
 * //               MinBitrate: Number("int"),
 * //               AllowExplicitWeightedPrediction: "DISABLED" || "ENABLED",
 * //             },
 * //             H265Settings: { // H265Settings
 * //               AdaptiveQuantization: "AUTO" || "HIGH" || "HIGHER" || "LOW" || "MAX" || "MEDIUM" || "OFF",
 * //               AfdSignaling: "AUTO" || "FIXED" || "NONE",
 * //               AlternativeTransferFunction: "INSERT" || "OMIT",
 * //               Bitrate: Number("int"),
 * //               BufSize: Number("int"),
 * //               ColorMetadata: "IGNORE" || "INSERT",
 * //               ColorSpaceSettings: { // H265ColorSpaceSettings
 * //                 ColorSpacePassthroughSettings: {},
 * //                 DolbyVision81Settings: {},
 * //                 Hdr10Settings: { // Hdr10Settings
 * //                   MaxCll: Number("int"),
 * //                   MaxFall: Number("int"),
 * //                 },
 * //                 Rec601Settings: {},
 * //                 Rec709Settings: {},
 * //                 Hlg2020Settings: {},
 * //                 DolbyVision84Settings: {},
 * //               },
 * //               FilterSettings: { // H265FilterSettings
 * //                 TemporalFilterSettings: {
 * //                   PostFilterSharpening: "AUTO" || "DISABLED" || "ENABLED",
 * //                   Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4" || "STRENGTH_5" || "STRENGTH_6" || "STRENGTH_7" || "STRENGTH_8" || "STRENGTH_9" || "STRENGTH_10" || "STRENGTH_11" || "STRENGTH_12" || "STRENGTH_13" || "STRENGTH_14" || "STRENGTH_15" || "STRENGTH_16",
 * //                 },
 * //                 BandwidthReductionFilterSettings: {
 * //                   PostFilterSharpening: "DISABLED" || "SHARPENING_1" || "SHARPENING_2" || "SHARPENING_3",
 * //                   Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4",
 * //                 },
 * //                 AutoFilterSettings: {},
 * //                 NoneFilterSettings: {},
 * //                 PerceptualFilterSettings: {
 * //                   Strength: "STRENGTH_1" || "STRENGTH_2", // required
 * //                 },
 * //               },
 * //               FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 * //               FlickerAq: "DISABLED" || "ENABLED",
 * //               FramerateDenominator: Number("int"), // required
 * //               FramerateNumerator: Number("int"), // required
 * //               GopClosedCadence: Number("int"),
 * //               GopSize: Number("double"),
 * //               GopSizeUnits: "FRAMES" || "SECONDS",
 * //               Level: "H265_LEVEL_1" || "H265_LEVEL_2" || "H265_LEVEL_2_1" || "H265_LEVEL_3" || "H265_LEVEL_3_1" || "H265_LEVEL_4" || "H265_LEVEL_4_1" || "H265_LEVEL_5" || "H265_LEVEL_5_1" || "H265_LEVEL_5_2" || "H265_LEVEL_6" || "H265_LEVEL_6_1" || "H265_LEVEL_6_2" || "H265_LEVEL_AUTO",
 * //               LookAheadRateControl: "HIGH" || "LOW" || "MEDIUM",
 * //               MaxBitrate: Number("int"),
 * //               MinIInterval: Number("int"),
 * //               ParDenominator: Number("int"),
 * //               ParNumerator: Number("int"),
 * //               Profile: "MAIN" || "MAIN_10BIT",
 * //               QvbrQualityLevel: Number("int"),
 * //               RateControlMode: "CBR" || "MULTIPLEX" || "QVBR",
 * //               ScanType: "INTERLACED" || "PROGRESSIVE",
 * //               SceneChangeDetect: "DISABLED" || "ENABLED",
 * //               Slices: Number("int"),
 * //               Tier: "HIGH" || "MAIN",
 * //               TimecodeInsertion: "DISABLED" || "PIC_TIMING_SEI",
 * //               TimecodeBurninSettings: {
 * //                 FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 * //                 Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 * //                 Prefix: "STRING_VALUE",
 * //               },
 * //               MvOverPictureBoundaries: "DISABLED" || "ENABLED",
 * //               MvTemporalPredictor: "DISABLED" || "ENABLED",
 * //               TileHeight: Number("int"),
 * //               TilePadding: "NONE" || "PADDED",
 * //               TileWidth: Number("int"),
 * //               TreeblockSize: "AUTO" || "TREE_SIZE_32X32",
 * //               MinQp: Number("int"),
 * //               Deblocking: "DISABLED" || "ENABLED",
 * //               GopBReference: "DISABLED" || "ENABLED",
 * //               GopNumBFrames: Number("int"),
 * //               MinBitrate: Number("int"),
 * //               SubgopLength: "DYNAMIC" || "FIXED",
 * //             },
 * //             Mpeg2Settings: { // Mpeg2Settings
 * //               AdaptiveQuantization: "AUTO" || "HIGH" || "LOW" || "MEDIUM" || "OFF",
 * //               AfdSignaling: "AUTO" || "FIXED" || "NONE",
 * //               ColorMetadata: "IGNORE" || "INSERT",
 * //               ColorSpace: "AUTO" || "PASSTHROUGH",
 * //               DisplayAspectRatio: "DISPLAYRATIO16X9" || "DISPLAYRATIO4X3",
 * //               FilterSettings: { // Mpeg2FilterSettings
 * //                 TemporalFilterSettings: {
 * //                   PostFilterSharpening: "AUTO" || "DISABLED" || "ENABLED",
 * //                   Strength: "AUTO" || "STRENGTH_1" || "STRENGTH_2" || "STRENGTH_3" || "STRENGTH_4" || "STRENGTH_5" || "STRENGTH_6" || "STRENGTH_7" || "STRENGTH_8" || "STRENGTH_9" || "STRENGTH_10" || "STRENGTH_11" || "STRENGTH_12" || "STRENGTH_13" || "STRENGTH_14" || "STRENGTH_15" || "STRENGTH_16",
 * //                 },
 * //               },
 * //               FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 * //               FramerateDenominator: Number("int"), // required
 * //               FramerateNumerator: Number("int"), // required
 * //               GopClosedCadence: Number("int"),
 * //               GopNumBFrames: Number("int"),
 * //               GopSize: Number("double"),
 * //               GopSizeUnits: "FRAMES" || "SECONDS",
 * //               ScanType: "INTERLACED" || "PROGRESSIVE",
 * //               SubgopLength: "DYNAMIC" || "FIXED",
 * //               TimecodeInsertion: "DISABLED" || "GOP_TIMECODE",
 * //               TimecodeBurninSettings: {
 * //                 FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 * //                 Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 * //                 Prefix: "STRING_VALUE",
 * //               },
 * //             },
 * //             Av1Settings: { // Av1Settings
 * //               AfdSignaling: "AUTO" || "FIXED" || "NONE",
 * //               BufSize: Number("int"),
 * //               ColorSpaceSettings: { // Av1ColorSpaceSettings
 * //                 ColorSpacePassthroughSettings: {},
 * //                 Hdr10Settings: {
 * //                   MaxCll: Number("int"),
 * //                   MaxFall: Number("int"),
 * //                 },
 * //                 Rec601Settings: {},
 * //                 Rec709Settings: {},
 * //                 Hlg2020Settings: {},
 * //               },
 * //               FixedAfd: "AFD_0000" || "AFD_0010" || "AFD_0011" || "AFD_0100" || "AFD_1000" || "AFD_1001" || "AFD_1010" || "AFD_1011" || "AFD_1101" || "AFD_1110" || "AFD_1111",
 * //               FramerateDenominator: Number("int"), // required
 * //               FramerateNumerator: Number("int"), // required
 * //               GopSize: Number("double"),
 * //               GopSizeUnits: "FRAMES" || "SECONDS",
 * //               Level: "AV1_LEVEL_2" || "AV1_LEVEL_2_1" || "AV1_LEVEL_3" || "AV1_LEVEL_3_1" || "AV1_LEVEL_4" || "AV1_LEVEL_4_1" || "AV1_LEVEL_5" || "AV1_LEVEL_5_1" || "AV1_LEVEL_5_2" || "AV1_LEVEL_5_3" || "AV1_LEVEL_6" || "AV1_LEVEL_6_1" || "AV1_LEVEL_6_2" || "AV1_LEVEL_6_3" || "AV1_LEVEL_AUTO",
 * //               LookAheadRateControl: "HIGH" || "LOW" || "MEDIUM",
 * //               MaxBitrate: Number("int"),
 * //               MinIInterval: Number("int"),
 * //               ParDenominator: Number("int"),
 * //               ParNumerator: Number("int"),
 * //               QvbrQualityLevel: Number("int"),
 * //               SceneChangeDetect: "DISABLED" || "ENABLED",
 * //               TimecodeBurninSettings: {
 * //                 FontSize: "EXTRA_SMALL_10" || "LARGE_48" || "MEDIUM_32" || "SMALL_16", // required
 * //                 Position: "BOTTOM_CENTER" || "BOTTOM_LEFT" || "BOTTOM_RIGHT" || "MIDDLE_CENTER" || "MIDDLE_LEFT" || "MIDDLE_RIGHT" || "TOP_CENTER" || "TOP_LEFT" || "TOP_RIGHT", // required
 * //                 Prefix: "STRING_VALUE",
 * //               },
 * //               Bitrate: Number("int"),
 * //               RateControlMode: "CBR" || "QVBR",
 * //               MinBitrate: Number("int"),
 * //               SpatialAq: "DISABLED" || "ENABLED",
 * //               TemporalAq: "DISABLED" || "ENABLED",
 * //               TimecodeInsertion: "DISABLED" || "METADATA_OBU",
 * //               BitDepth: "DEPTH_10" || "DEPTH_8",
 * //               FilterSettings: { // Av1FilterSettings
 * //                 AutoFilterSettings: {},
 * //                 NoneFilterSettings: {},
 * //                 PerceptualFilterSettings: {
 * //                   Strength: "STRENGTH_1" || "STRENGTH_2", // required
 * //                 },
 * //               },
 * //             },
 * //           },
 * //           Height: Number("int"),
 * //           Name: "STRING_VALUE", // required
 * //           RespondToAfd: "NONE" || "PASSTHROUGH" || "RESPOND",
 * //           ScalingBehavior: "DEFAULT" || "STRETCH_TO_OUTPUT" || "SMART_CROP",
 * //           Sharpness: Number("int"),
 * //           Width: Number("int"),
 * //           CropRectangle: { // VideoPositionRectangle
 * //             Height: Number("int"), // required
 * //             Width: Number("int"), // required
 * //             X: Number("int"), // required
 * //             Y: Number("int"), // required
 * //           },
 * //           OutputPositionRectangle: {
 * //             Height: Number("int"), // required
 * //             Width: Number("int"), // required
 * //             X: Number("int"), // required
 * //             Y: Number("int"), // required
 * //           },
 * //           Border: Number("int"),
 * //         },
 * //       ],
 * //       ThumbnailConfiguration: { // ThumbnailConfiguration
 * //         State: "AUTO" || "DISABLED", // required
 * //       },
 * //       ColorCorrectionSettings: { // ColorCorrectionSettings
 * //         GlobalColorCorrections: [ // __listOfColorCorrection // required
 * //           { // ColorCorrection
 * //             InputColorSpace: "HDR10" || "HLG_2020" || "REC_601" || "REC_709", // required
 * //             OutputColorSpace: "HDR10" || "HLG_2020" || "REC_601" || "REC_709", // required
 * //             Uri: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //       },
 * //     },
 * //     Id: "STRING_VALUE",
 * //     InputAttachments: [ // __listOfInputAttachment
 * //       { // InputAttachment
 * //         AutomaticInputFailoverSettings: { // AutomaticInputFailoverSettings
 * //           ErrorClearTimeMsec: Number("int"),
 * //           FailoverConditions: [ // __listOfFailoverCondition
 * //             { // FailoverCondition
 * //               FailoverConditionSettings: { // FailoverConditionSettings
 * //                 AudioSilenceSettings: { // AudioSilenceFailoverSettings
 * //                   AudioSelectorName: "STRING_VALUE", // required
 * //                   AudioSilenceThresholdMsec: Number("int"),
 * //                 },
 * //                 InputLossSettings: { // InputLossFailoverSettings
 * //                   InputLossThresholdMsec: Number("int"),
 * //                 },
 * //                 VideoBlackSettings: { // VideoBlackFailoverSettings
 * //                   BlackDetectThreshold: Number("double"),
 * //                   VideoBlackThresholdMsec: Number("int"),
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //           InputPreference: "EQUAL_INPUT_PREFERENCE" || "PRIMARY_INPUT_PREFERRED",
 * //           SecondaryInputId: "STRING_VALUE", // required
 * //         },
 * //         InputAttachmentName: "STRING_VALUE",
 * //         InputId: "STRING_VALUE",
 * //         InputSettings: { // InputSettings
 * //           AudioSelectors: [ // __listOfAudioSelector
 * //             { // AudioSelector
 * //               Name: "STRING_VALUE", // required
 * //               SelectorSettings: { // AudioSelectorSettings
 * //                 AudioHlsRenditionSelection: { // AudioHlsRenditionSelection
 * //                   GroupId: "STRING_VALUE", // required
 * //                   Name: "STRING_VALUE", // required
 * //                 },
 * //                 AudioLanguageSelection: { // AudioLanguageSelection
 * //                   LanguageCode: "STRING_VALUE", // required
 * //                   LanguageSelectionPolicy: "LOOSE" || "STRICT",
 * //                 },
 * //                 AudioPidSelection: { // AudioPidSelection
 * //                   Pid: Number("int"), // required
 * //                   Pids: [ // __listOfAudioPid
 * //                     { // AudioPid
 * //                       DolbyEDecode: { // AudioDolbyEDecode
 * //                         ProgramSelection: "ALL_CHANNELS" || "PROGRAM_1" || "PROGRAM_2" || "PROGRAM_3" || "PROGRAM_4" || "PROGRAM_5" || "PROGRAM_6" || "PROGRAM_7" || "PROGRAM_8", // required
 * //                       },
 * //                       Pid: Number("int"), // required
 * //                       PremixSettings: { // AudioPreMixerSettings
 * //                         AudioNormalizationSettings: {
 * //                           Algorithm: "ITU_1770_1" || "ITU_1770_2" || "ITU_1770_3" || "ITU_1770_4",
 * //                           AlgorithmControl: "CORRECT_AUDIO",
 * //                           TargetLkfs: Number("double"),
 * //                           PeakCalculation: "NONE" || "TRUE_PEAK",
 * //                           PeakLimiterThreshold: Number("double"),
 * //                         },
 * //                         Channels: Number("int"),
 * //                         GainDb: Number("double"),
 * //                         RemixSettings: {
 * //                           ChannelMappings: [ // required
 * //                             {
 * //                               InputChannelLevels: [ // required
 * //                                 {
 * //                                   Gain: Number("int"), // required
 * //                                   InputChannel: Number("int"), // required
 * //                                 },
 * //                               ],
 * //                               OutputChannel: Number("int"), // required
 * //                             },
 * //                           ],
 * //                           ChannelsIn: Number("int"),
 * //                           ChannelsOut: Number("int"),
 * //                         },
 * //                       },
 * //                     },
 * //                   ],
 * //                 },
 * //                 AudioTrackSelection: { // AudioTrackSelection
 * //                   Tracks: [ // __listOfAudioTrack // required
 * //                     { // AudioTrack
 * //                       Track: Number("int"), // required
 * //                       PremixSettings: {
 * //                         AudioNormalizationSettings: {
 * //                           Algorithm: "ITU_1770_1" || "ITU_1770_2" || "ITU_1770_3" || "ITU_1770_4",
 * //                           AlgorithmControl: "CORRECT_AUDIO",
 * //                           TargetLkfs: Number("double"),
 * //                           PeakCalculation: "NONE" || "TRUE_PEAK",
 * //                           PeakLimiterThreshold: Number("double"),
 * //                         },
 * //                         Channels: Number("int"),
 * //                         GainDb: Number("double"),
 * //                         RemixSettings: {
 * //                           ChannelMappings: [ // required
 * //                             {
 * //                               InputChannelLevels: [ // required
 * //                                 {
 * //                                   Gain: Number("int"), // required
 * //                                   InputChannel: Number("int"), // required
 * //                                 },
 * //                               ],
 * //                               OutputChannel: Number("int"), // required
 * //                             },
 * //                           ],
 * //                           ChannelsIn: Number("int"),
 * //                           ChannelsOut: Number("int"),
 * //                         },
 * //                       },
 * //                     },
 * //                   ],
 * //                   DolbyEDecode: {
 * //                     ProgramSelection: "ALL_CHANNELS" || "PROGRAM_1" || "PROGRAM_2" || "PROGRAM_3" || "PROGRAM_4" || "PROGRAM_5" || "PROGRAM_6" || "PROGRAM_7" || "PROGRAM_8", // required
 * //                   },
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //           CaptionSelectors: [ // __listOfCaptionSelector
 * //             { // CaptionSelector
 * //               LanguageCode: "STRING_VALUE",
 * //               Name: "STRING_VALUE", // required
 * //               SelectorSettings: { // CaptionSelectorSettings
 * //                 AncillarySourceSettings: { // AncillarySourceSettings
 * //                   SourceAncillaryChannelNumber: Number("int"),
 * //                 },
 * //                 AribSourceSettings: {},
 * //                 DvbSubSourceSettings: { // DvbSubSourceSettings
 * //                   OcrLanguage: "DEU" || "ENG" || "FRA" || "NLD" || "POR" || "SPA",
 * //                   Pid: Number("int"),
 * //                 },
 * //                 EmbeddedSourceSettings: { // EmbeddedSourceSettings
 * //                   Convert608To708: "DISABLED" || "UPCONVERT",
 * //                   Scte20Detection: "AUTO" || "OFF",
 * //                   Source608ChannelNumber: Number("int"),
 * //                   Source608TrackNumber: Number("int"),
 * //                 },
 * //                 Scte20SourceSettings: { // Scte20SourceSettings
 * //                   Convert608To708: "DISABLED" || "UPCONVERT",
 * //                   Source608ChannelNumber: Number("int"),
 * //                 },
 * //                 Scte27SourceSettings: { // Scte27SourceSettings
 * //                   OcrLanguage: "DEU" || "ENG" || "FRA" || "NLD" || "POR" || "SPA",
 * //                   Pid: Number("int"),
 * //                 },
 * //                 TeletextSourceSettings: { // TeletextSourceSettings
 * //                   OutputRectangle: { // CaptionRectangle
 * //                     Height: Number("double"), // required
 * //                     LeftOffset: Number("double"), // required
 * //                     TopOffset: Number("double"), // required
 * //                     Width: Number("double"), // required
 * //                   },
 * //                   PageNumber: "STRING_VALUE",
 * //                 },
 * //                 SmartSubtitleSourceSettings: { // SmartSubtitleSourceSettings
 * //                   CaptionSynchronizationMode: "NO_VIDEO_DELAY" || "VIDEO_ALIGNED_CAPTIONS",
 * //                   InferenceFeedOutput: "STRING_VALUE",
 * //                 },
 * //                 WebvttSourceSettings: { // WebvttSourceSettings
 * //                   GroupId: "STRING_VALUE",
 * //                   Name: "STRING_VALUE",
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //           DeblockFilter: "DISABLED" || "ENABLED",
 * //           DenoiseFilter: "DISABLED" || "ENABLED",
 * //           FilterStrength: Number("int"),
 * //           InputFilter: "AUTO" || "DISABLED" || "FORCED",
 * //           NetworkInputSettings: { // NetworkInputSettings
 * //             HlsInputSettings: { // HlsInputSettings
 * //               Bandwidth: Number("int"),
 * //               BufferSegments: Number("int"),
 * //               Retries: Number("int"),
 * //               RetryInterval: Number("int"),
 * //               Scte35Source: "MANIFEST" || "SEGMENTS",
 * //             },
 * //             ServerValidation: "CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME" || "CHECK_CRYPTOGRAPHY_ONLY",
 * //             MulticastInputSettings: { // MulticastInputSettings
 * //               SourceIpAddress: "STRING_VALUE",
 * //             },
 * //           },
 * //           Scte35Pid: Number("int"),
 * //           Smpte2038DataPreference: "IGNORE" || "PREFER",
 * //           SourceEndBehavior: "CONTINUE" || "LOOP",
 * //           VideoSelector: { // VideoSelector
 * //             ColorSpace: "FOLLOW" || "HDR10" || "HLG_2020" || "REC_601" || "REC_709",
 * //             ColorSpaceSettings: { // VideoSelectorColorSpaceSettings
 * //               Hdr10Settings: {
 * //                 MaxCll: Number("int"),
 * //                 MaxFall: Number("int"),
 * //               },
 * //             },
 * //             ColorSpaceUsage: "FALLBACK" || "FORCE",
 * //             SelectorSettings: { // VideoSelectorSettings
 * //               VideoSelectorPid: { // VideoSelectorPid
 * //                 Pid: Number("int"),
 * //               },
 * //               VideoSelectorProgramId: { // VideoSelectorProgramId
 * //                 ProgramId: Number("int"),
 * //               },
 * //             },
 * //           },
 * //         },
 * //         LogicalInterfaceNames: "<__listOf__string>",
 * //       },
 * //     ],
 * //     InputSpecification: { // InputSpecification
 * //       Codec: "MPEG2" || "AVC" || "HEVC" || "JPEGXS",
 * //       MaximumBitrate: "MAX_10_MBPS" || "MAX_20_MBPS" || "MAX_50_MBPS",
 * //       Resolution: "SD" || "HD" || "UHD",
 * //     },
 * //     LogLevel: "ERROR" || "WARNING" || "INFO" || "DEBUG" || "DISABLED",
 * //     Maintenance: { // MaintenanceStatus
 * //       MaintenanceDay: "MONDAY" || "TUESDAY" || "WEDNESDAY" || "THURSDAY" || "FRIDAY" || "SATURDAY" || "SUNDAY",
 * //       MaintenanceDeadline: "STRING_VALUE",
 * //       MaintenanceScheduledDate: "STRING_VALUE",
 * //       MaintenanceStartTime: "STRING_VALUE",
 * //     },
 * //     Name: "STRING_VALUE",
 * //     PipelineDetails: [ // __listOfPipelineDetail
 * //       { // PipelineDetail
 * //         ActiveInputAttachmentName: "STRING_VALUE",
 * //         ActiveInputSwitchActionName: "STRING_VALUE",
 * //         ActiveMotionGraphicsActionName: "STRING_VALUE",
 * //         ActiveMotionGraphicsUri: "STRING_VALUE",
 * //         PipelineId: "STRING_VALUE",
 * //         ChannelEngineVersion: { // ChannelEngineVersionResponse
 * //           ExpirationDate: new Date("TIMESTAMP"),
 * //           Version: "STRING_VALUE",
 * //         },
 * //         MediaConnectRouterOutputConnectionMap: { // MediaConnectRouterOutputConnections
 * //           "<keys>": { // MediaConnectRouterOutputConnection
 * //             RouterInputArn: "STRING_VALUE",
 * //           },
 * //         },
 * //       },
 * //     ],
 * //     PipelinesRunningCount: Number("int"),
 * //     RoleArn: "STRING_VALUE",
 * //     State: "CREATING" || "CREATE_FAILED" || "IDLE" || "STARTING" || "RUNNING" || "RECOVERING" || "STOPPING" || "DELETING" || "DELETED" || "UPDATING" || "UPDATE_FAILED",
 * //     Tags: { // Tags
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     Vpc: { // VpcOutputSettingsDescription
 * //       AvailabilityZones: "<__listOf__string>",
 * //       NetworkInterfaceIds: "<__listOf__string>",
 * //       SecurityGroupIds: "<__listOf__string>",
 * //       SubnetIds: "<__listOf__string>",
 * //     },
 * //     AnywhereSettings: { // DescribeAnywhereSettings
 * //       ChannelPlacementGroupId: "STRING_VALUE",
 * //       ClusterId: "STRING_VALUE",
 * //     },
 * //     ChannelEngineVersion: {
 * //       ExpirationDate: new Date("TIMESTAMP"),
 * //       Version: "STRING_VALUE",
 * //     },
 * //     LinkedChannelSettings: { // DescribeLinkedChannelSettings
 * //       FollowerChannelSettings: { // DescribeFollowerChannelSettings
 * //         LinkedChannelType: "FOLLOWING_CHANNEL" || "PRIMARY_CHANNEL",
 * //         PrimaryChannelArn: "STRING_VALUE",
 * //       },
 * //       PrimaryChannelSettings: { // DescribePrimaryChannelSettings
 * //         FollowingChannelArns: "<__listOf__string>",
 * //         LinkedChannelType: "FOLLOWING_CHANNEL" || "PRIMARY_CHANNEL",
 * //       },
 * //     },
 * //     ChannelSecurityGroups: "<__listOf__string>",
 * //     InferenceSettings: { // DescribeInferenceSettings
 * //       FeedArn: "STRING_VALUE",
 * //       AudioFeedInputs: [ // __listOfAudioFeedInput
 * //         { // AudioFeedInput
 * //           AudioSelectorName: "STRING_VALUE",
 * //           FeedInput: "STRING_VALUE",
 * //         },
 * //       ],
 * //       EnrichmentMethods: [ // __listOfEnrichmentMethod
 * //         "SCTE35_ELEMENTAL_INFERENCE_QUERY_PARAMS",
 * //       ],
 * //     },
 * //     JpegXsInputSpecification: { // JpegXsInputSpecification
 * //       Codec: "MPEG2" || "AVC" || "HEVC" || "JPEGXS",
 * //       MaximumBitrate: "MAX_500_MBPS",
 * //       Resolution: "HD",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateChannelCommandInput - {@link CreateChannelCommandInput}
 * @returns {@link CreateChannelCommandOutput}
 * @see {@link CreateChannelCommandInput} for command's `input` shape.
 * @see {@link CreateChannelCommandOutput} for command's `response` shape.
 * @see {@link MediaLiveClientResolvedConfig | config} for MediaLiveClient's `config` shape.
 *
 * @throws {@link BadGatewayException} (server fault)
 *  Placeholder documentation for BadGatewayException
 *
 * @throws {@link BadRequestException} (client fault)
 *  Placeholder documentation for BadRequestException
 *
 * @throws {@link ConflictException} (client fault)
 *  Placeholder documentation for ConflictException
 *
 * @throws {@link ForbiddenException} (client fault)
 *  Placeholder documentation for ForbiddenException
 *
 * @throws {@link GatewayTimeoutException} (server fault)
 *  Placeholder documentation for GatewayTimeoutException
 *
 * @throws {@link InternalServerErrorException} (server fault)
 *  Placeholder documentation for InternalServerErrorException
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  Placeholder documentation for TooManyRequestsException
 *
 * @throws {@link UnprocessableEntityException} (client fault)
 *  Placeholder documentation for UnprocessableEntityException
 *
 * @throws {@link MediaLiveServiceException}
 *
 * Base exception class for all service exceptions from MediaLive service.
 *
 * @public
 */
export class CreateChannelCommand extends command<CreateChannelCommandInput, CreateChannelCommandOutput>(
  _ep0,
  _mw0,
  "CreateChannel",
  CreateChannel$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateChannelRequest;
      output: CreateChannelResponse;
    };
    sdk: {
      input: CreateChannelCommandInput;
      output: CreateChannelCommandOutput;
    };
  };
}
