// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateConfigurationSetRequest, CreateConfigurationSetResponse } from "../models/models_0";
import { CreateConfigurationSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateConfigurationSetCommand}.
 */
export interface CreateConfigurationSetCommandInput extends CreateConfigurationSetRequest {}
/**
 * @public
 *
 * The output of {@link CreateConfigurationSetCommand}.
 */
export interface CreateConfigurationSetCommandOutput extends CreateConfigurationSetResponse, __MetadataBearer {}

/**
 * Create a configuration set. *Configuration sets* are groups of rules that you can apply to the emails that you send. You apply a
 * configuration set to an email by specifying the name of the configuration set when you call the Amazon SES API v2. When you apply a
 * configuration set to an email, all of the rules in that configuration set are applied to the email.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, CreateConfigurationSetCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, CreateConfigurationSetCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // CreateConfigurationSetRequest
 *   ConfigurationSetName: "STRING_VALUE", // required
 *   TrackingOptions: { // TrackingOptions
 *     CustomRedirectDomain: "STRING_VALUE",
 *     HttpsPolicy: "REQUIRE" || "REQUIRE_OPEN_ONLY" || "OPTIONAL",
 *     MessageThreading: { // MessageThreading
 *       Status: "ENABLED" || "DISABLED",
 *       ReplyToLocalPartPrefix: "STRING_VALUE",
 *       ReplyToDisplayName: "STRING_VALUE",
 *       ReplyRuleSetArn: "STRING_VALUE",
 *     },
 *   },
 *   DeliveryOptions: { // DeliveryOptions
 *     TlsPolicy: "REQUIRE" || "OPTIONAL",
 *     SendingPoolName: "STRING_VALUE",
 *     MaxDeliverySeconds: Number("long"),
 *     SharedPoolDeliveryMode: "GLOBAL" || "REGIONAL" || "ACCOUNT",
 *   },
 *   ReputationOptions: { // ReputationOptions
 *     ReputationMetricsEnabled: true || false,
 *     LastFreshStart: new Date("TIMESTAMP"),
 *   },
 *   SendingOptions: { // SendingOptions
 *     SendingEnabled: true || false,
 *   },
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   SuppressionOptions: { // SuppressionOptions
 *     SuppressedReasons: [ // SuppressionListReasons
 *       "BOUNCE" || "COMPLAINT",
 *     ],
 *     SuppressionScope: "ACCOUNT" || "TENANT",
 *     ValidationOptions: { // SuppressionValidationOptions
 *       ConditionThreshold: { // SuppressionConditionThreshold
 *         ConditionThresholdEnabled: "ENABLED" || "DISABLED", // required
 *         OverallConfidenceThreshold: { // SuppressionConfidenceThreshold
 *           ConfidenceVerdictThreshold: "MEDIUM" || "HIGH" || "MANAGED", // required
 *         },
 *       },
 *     },
 *   },
 *   VdmOptions: { // VdmOptions
 *     DashboardOptions: { // DashboardOptions
 *       EngagementMetrics: "ENABLED" || "DISABLED",
 *     },
 *     GuardianOptions: { // GuardianOptions
 *       OptimizedSharedDelivery: "ENABLED" || "DISABLED",
 *     },
 *   },
 *   ArchivingOptions: { // ArchivingOptions
 *     ArchiveArn: "STRING_VALUE",
 *   },
 *   MessageSecurityOptions: { // MessageSecurityOptions
 *     SigningScheme: { // SigningScheme Union: only one key present
 *       DefaultScheme: {},
 *       SmimeScheme: { // SmimeSigningScheme
 *         SignatureFormat: "DETACHED",
 *       },
 *     },
 *   },
 *   ContactListOptions: { // ContactListOptions Union: only one key present
 *     NoContactListOptions: {},
 *     ListManagementOptions: { // ConfigurationSetListManagementOptions
 *       ContactListName: "STRING_VALUE", // required
 *       TopicName: "STRING_VALUE",
 *     },
 *   },
 * };
 * const command = new CreateConfigurationSetCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CreateConfigurationSetCommandInput - {@link CreateConfigurationSetCommandInput}
 * @returns {@link CreateConfigurationSetCommandOutput}
 * @see {@link CreateConfigurationSetCommandInput} for command's `input` shape.
 * @see {@link CreateConfigurationSetCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link AlreadyExistsException} (client fault)
 *
 * The resource specified in your request already exists.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link ConcurrentModificationException} (server fault)
 *
 * The resource is being modified by another operation or thread.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * There are too many instances of the specified resource type.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The resource you attempted to access doesn't exist.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * Too many requests have been made to the operation.
 *
 * @throws {@link SESv2ServiceException}
 *
 * Base exception class for all service exceptions from SESv2 service.
 *
 * @public
 */
export class CreateConfigurationSetCommand extends command<CreateConfigurationSetCommandInput, CreateConfigurationSetCommandOutput>(
  _ep0,
  _mw0,
  "CreateConfigurationSet",
  CreateConfigurationSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateConfigurationSetRequest;
      output: {};
    };
    sdk: {
      input: CreateConfigurationSetCommandInput;
      output: CreateConfigurationSetCommandOutput;
    };
  };
}
