// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateVoiceInput, CreateVoiceOutput } from "../models/models_0";
import { CreateVoice$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateVoiceCommand}.
 */
export interface CreateVoiceCommandInput extends CreateVoiceInput {}
/**
 * @public
 *
 * The output of {@link CreateVoiceCommand}.
 */
export interface CreateVoiceCommandOutput extends CreateVoiceOutput, __MetadataBearer {}

/**
 * Creates a custom voice from recordings of a speaker and returns it in `pending` status. Use `GetVoice` to check the status. When the
 * status is `active`, you can use the voice ID in `SynthesizeSpeech`, `StartSpeechSynthesisTask`, and `StartSpeechSynthesisStream`.
 *
 * The `custom-voice-max-count` service quota limits the number of custom voices in your account in each Region. If you reach the quota,
 * the request fails with `ServiceQuotaExceededException`.
 *
 * This operation requires permissions to perform the `polly:CreateVoice` action. You also need `s3:GetObject` permission on each
 * recording that you specify by `S3Url`. If you specify a customer managed key, you also need `kms:DescribeKey`, `kms:GenerateDataKey`,
 * and `kms:Decrypt` permissions on the key. If you specify `Tags`, you also need the `polly:TagResource` permission.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PollyClient, CreateVoiceCommand } from "@aws-sdk/client-polly"; // ES Modules import
 * // const { PollyClient, CreateVoiceCommand } = require("@aws-sdk/client-polly"); // CommonJS import
 * // import type { PollyClientConfig } from "@aws-sdk/client-polly";
 * const config = {}; // type is PollyClientConfig
 * const client = new PollyClient(config);
 * const input = { // CreateVoiceInput
 *   Name: "STRING_VALUE", // required
 *   LanguageCode: "de-DE" || "en-US" || "es-US" || "fr-FR" || "hi-IN" || "it-IT" || "pt-BR", // required
 *   TermsAccepted: true || false, // required
 *   VoiceCreationData: { // VoiceCreationData
 *     Recordings: [ // RecordingList // required
 *       { // Recording
 *         Format: "wav" || "flac" || "ogg_vorbis" || "mp3", // required
 *         Data: { // RecordingData
 *           S3Url: "STRING_VALUE",
 *           Bytes: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")
 *         },
 *       },
 *     ],
 *   },
 *   CustomerManagedEncryption: { // CustomerManagedEncryption
 *     KmsKeyArn: "STRING_VALUE", // required
 *     EncryptionContext: { // EncryptionContext
 *       "<keys>": "STRING_VALUE",
 *     },
 *   },
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateVoiceCommand(input);
 * const response = await client.send(command);
 * // { // CreateVoiceOutput
 * //   Voice: { // Voice
 * //     Arn: "STRING_VALUE",
 * //     Gender: "Female" || "Male",
 * //     Id: "Aditi" || "Amy" || "Astrid" || "Bianca" || "Brian" || "Camila" || "Carla" || "Carmen" || "Celine" || "Chantal" || "Conchita" || "Cristiano" || "Dora" || "Emma" || "Enrique" || "Ewa" || "Filiz" || "Gabrielle" || "Geraint" || "Giorgio" || "Gwyneth" || "Hans" || "Ines" || "Ivy" || "Jacek" || "Jan" || "Joanna" || "Joey" || "Justin" || "Karl" || "Kendra" || "Kevin" || "Kimberly" || "Lea" || "Liv" || "Lotte" || "Lucia" || "Lupe" || "Mads" || "Maja" || "Marlene" || "Mathieu" || "Matthew" || "Maxim" || "Mia" || "Miguel" || "Mizuki" || "Naja" || "Nicole" || "Olivia" || "Penelope" || "Raveena" || "Ricardo" || "Ruben" || "Russell" || "Salli" || "Seoyeon" || "Takumi" || "Tatyana" || "Vicki" || "Vitoria" || "Zeina" || "Zhiyu" || "Aria" || "Ayanda" || "Arlet" || "Hannah" || "Arthur" || "Daniel" || "Liam" || "Pedro" || "Kajal" || "Hiujin" || "Laura" || "Elin" || "Ida" || "Suvi" || "Ola" || "Hala" || "Andres" || "Sergio" || "Remi" || "Adriano" || "Thiago" || "Ruth" || "Stephen" || "Kazuha" || "Tomoko" || "Niamh" || "Sofie" || "Lisa" || "Isabelle" || "Zayd" || "Danielle" || "Gregory" || "Burcu" || "Jitka" || "Sabrina" || "Jasmine" || "Jihye" || "Ambre" || "Beatrice" || "Florian" || "Lennart" || "Lorenzo" || "Tiffany" || "Arjun" || "Carlos" || "Carolina" || "Curtis" || "Hyunduk" || "Kenneth" || "Kiara" || "Leo" || "Nate" || "Tina" || "Gergely" || "Kieran" || "Lubomir" || "Maitane" || "Nick" || "Sadie" || "Spencer" || "Tereixa",
 * //     LanguageCode: "arb" || "cmn-CN" || "cy-GB" || "da-DK" || "de-DE" || "en-AU" || "en-GB" || "en-GB-WLS" || "en-IN" || "en-US" || "es-ES" || "es-MX" || "es-US" || "fr-CA" || "fr-FR" || "is-IS" || "it-IT" || "ja-JP" || "hi-IN" || "ko-KR" || "nb-NO" || "nl-NL" || "pl-PL" || "pt-BR" || "pt-PT" || "ro-RO" || "ru-RU" || "sv-SE" || "tr-TR" || "en-NZ" || "en-ZA" || "ca-ES" || "de-AT" || "yue-CN" || "ar-AE" || "fi-FI" || "en-IE" || "nl-BE" || "fr-BE" || "cs-CZ" || "de-CH" || "en-SG",
 * //     LanguageName: "STRING_VALUE",
 * //     Name: "STRING_VALUE",
 * //     Origin: "aws" || "customer",
 * //     Status: "pending" || "active" || "failed",
 * //     StatusReason: "STRING_VALUE",
 * //     AdditionalLanguageCodes: [ // LanguageCodeList
 * //       "arb" || "cmn-CN" || "cy-GB" || "da-DK" || "de-DE" || "en-AU" || "en-GB" || "en-GB-WLS" || "en-IN" || "en-US" || "es-ES" || "es-MX" || "es-US" || "fr-CA" || "fr-FR" || "is-IS" || "it-IT" || "ja-JP" || "hi-IN" || "ko-KR" || "nb-NO" || "nl-NL" || "pl-PL" || "pt-BR" || "pt-PT" || "ro-RO" || "ru-RU" || "sv-SE" || "tr-TR" || "en-NZ" || "en-ZA" || "ca-ES" || "de-AT" || "yue-CN" || "ar-AE" || "fi-FI" || "en-IE" || "nl-BE" || "fr-BE" || "cs-CZ" || "de-CH" || "en-SG",
 * //     ],
 * //     SupportedEngines: [ // EngineList
 * //       "standard" || "neural" || "long-form" || "generative",
 * //     ],
 * //     VoiceCreationData: { // VoiceCreationData
 * //       Recordings: [ // RecordingList // required
 * //         { // Recording
 * //           Format: "wav" || "flac" || "ogg_vorbis" || "mp3", // required
 * //           Data: { // RecordingData
 * //             S3Url: "STRING_VALUE",
 * //             Bytes: new Uint8Array(),
 * //           },
 * //         },
 * //       ],
 * //     },
 * //     CustomerManagedEncryption: { // CustomerManagedEncryption
 * //       KmsKeyArn: "STRING_VALUE", // required
 * //       EncryptionContext: { // EncryptionContext
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //     CreationTime: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateVoiceCommandInput - {@link CreateVoiceCommandInput}
 * @returns {@link CreateVoiceCommandOutput}
 * @see {@link CreateVoiceCommandInput} for command's `input` shape.
 * @see {@link CreateVoiceCommandOutput} for command's `response` shape.
 * @see {@link PollyClientResolvedConfig | config} for PollyClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient permissions to perform this action. For a custom voice that uses a customer managed key, Amazon Polly also
 * returns this exception if you don't have the required Amazon Web Services KMS permissions on the key.
 *
 * @throws {@link InvalidTagParameterException} (client fault)
 *
 * The resource ARN or a tag in the request isn't valid. Specify the ARN of a supported resource in the Amazon Web Services account and
 * Region of the request. Tag keys can have a maximum length of 128 characters, and tag values can have a maximum length of 256
 * characters. Correct the ARN or the tags, and then try again.
 *
 * @throws {@link ServiceFailureException} (server fault)
 *
 * An unknown condition has caused a service failure.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would cause a service quota to be exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because of request throttling.
 *
 * @throws {@link TooManyTagsException} (client fault)
 *
 * The list of tags on the resource is over the limit. The maximum number of tags that can be applied to a resource is 50. Remove unused
 * tags or reduce the number of tags in the request, and then try again.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link PollyServiceException}
 *
 * Base exception class for all service exceptions from Polly service.
 *
 * @public
 */
export class CreateVoiceCommand extends command<CreateVoiceCommandInput, CreateVoiceCommandOutput>(
  _ep0,
  _mw0,
  "CreateVoice",
  CreateVoice$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateVoiceInput;
      output: CreateVoiceOutput;
    };
    sdk: {
      input: CreateVoiceCommandInput;
      output: CreateVoiceCommandOutput;
    };
  };
}
