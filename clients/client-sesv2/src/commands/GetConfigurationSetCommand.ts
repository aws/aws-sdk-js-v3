// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetConfigurationSetRequest, GetConfigurationSetResponse } from "../models/models_0";
import { GetConfigurationSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetConfigurationSetCommand}.
 */
export interface GetConfigurationSetCommandInput extends GetConfigurationSetRequest {}
/**
 * @public
 *
 * The output of {@link GetConfigurationSetCommand}.
 */
export interface GetConfigurationSetCommandOutput extends GetConfigurationSetResponse, __MetadataBearer {}

/**
 * Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's
 * enabled for sending email, and more.
 *
 * *Configuration sets* are groups of rules that you can apply to the emails you send. You apply a configuration set to an email by
 * including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the
 * rules in that configuration set are applied to the email.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, GetConfigurationSetCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, GetConfigurationSetCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // GetConfigurationSetRequest
 *   ConfigurationSetName: "STRING_VALUE", // required
 * };
 * const command = new GetConfigurationSetCommand(input);
 * const response = await client.send(command);
 * // { // GetConfigurationSetResponse
 * //   ConfigurationSetName: "STRING_VALUE",
 * //   TrackingOptions: { // TrackingOptions
 * //     CustomRedirectDomain: "STRING_VALUE",
 * //     HttpsPolicy: "REQUIRE" || "REQUIRE_OPEN_ONLY" || "OPTIONAL",
 * //     MessageThreading: { // MessageThreading
 * //       Status: "ENABLED" || "DISABLED",
 * //       ReplyToLocalPartPrefix: "STRING_VALUE",
 * //       ReplyToDisplayName: "STRING_VALUE",
 * //       ReplyRuleSetArn: "STRING_VALUE",
 * //     },
 * //   },
 * //   DeliveryOptions: { // DeliveryOptions
 * //     TlsPolicy: "REQUIRE" || "OPTIONAL",
 * //     SendingPoolName: "STRING_VALUE",
 * //     MaxDeliverySeconds: Number("long"),
 * //     SharedPoolDeliveryMode: "GLOBAL" || "REGIONAL" || "ACCOUNT",
 * //   },
 * //   ReputationOptions: { // ReputationOptions
 * //     ReputationMetricsEnabled: true || false,
 * //     LastFreshStart: new Date("TIMESTAMP"),
 * //   },
 * //   SendingOptions: { // SendingOptions
 * //     SendingEnabled: true || false,
 * //   },
 * //   Tags: [ // TagList
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   SuppressionOptions: { // SuppressionOptions
 * //     SuppressedReasons: [ // SuppressionListReasons
 * //       "BOUNCE" || "COMPLAINT",
 * //     ],
 * //     SuppressionScope: "ACCOUNT" || "TENANT",
 * //     ValidationOptions: { // SuppressionValidationOptions
 * //       ConditionThreshold: { // SuppressionConditionThreshold
 * //         ConditionThresholdEnabled: "ENABLED" || "DISABLED", // required
 * //         OverallConfidenceThreshold: { // SuppressionConfidenceThreshold
 * //           ConfidenceVerdictThreshold: "MEDIUM" || "HIGH" || "MANAGED", // required
 * //         },
 * //       },
 * //     },
 * //   },
 * //   VdmOptions: { // VdmOptions
 * //     DashboardOptions: { // DashboardOptions
 * //       EngagementMetrics: "ENABLED" || "DISABLED",
 * //     },
 * //     GuardianOptions: { // GuardianOptions
 * //       OptimizedSharedDelivery: "ENABLED" || "DISABLED",
 * //     },
 * //   },
 * //   ArchivingOptions: { // ArchivingOptions
 * //     ArchiveArn: "STRING_VALUE",
 * //   },
 * //   MessageSecurityOptions: { // MessageSecurityOptions
 * //     SigningScheme: { // SigningScheme Union: only one key present
 * //       DefaultScheme: {},
 * //       SmimeScheme: { // SmimeSigningScheme
 * //         SignatureFormat: "DETACHED",
 * //       },
 * //     },
 * //   },
 * //   ContactListOptions: { // ContactListOptions Union: only one key present
 * //     NoContactListOptions: {},
 * //     ListManagementOptions: { // ConfigurationSetListManagementOptions
 * //       ContactListName: "STRING_VALUE", // required
 * //       TopicName: "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetConfigurationSetCommandInput - {@link GetConfigurationSetCommandInput}
 * @returns {@link GetConfigurationSetCommandOutput}
 * @see {@link GetConfigurationSetCommandInput} for command's `input` shape.
 * @see {@link GetConfigurationSetCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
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
export class GetConfigurationSetCommand extends command<GetConfigurationSetCommandInput, GetConfigurationSetCommandOutput>(
  _ep0,
  _mw0,
  "GetConfigurationSet",
  GetConfigurationSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetConfigurationSetRequest;
      output: GetConfigurationSetResponse;
    };
    sdk: {
      input: GetConfigurationSetCommandInput;
      output: GetConfigurationSetCommandOutput;
    };
  };
}
