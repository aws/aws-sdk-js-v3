// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetIntelligenceConfigurationInput, GetIntelligenceConfigurationOutput } from "../models/models_0";
import { GetIntelligenceConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetIntelligenceConfigurationCommand}.
 */
export interface GetIntelligenceConfigurationCommandInput extends GetIntelligenceConfigurationInput {}
/**
 * @public
 *
 * The output of {@link GetIntelligenceConfigurationCommand}.
 */
export interface GetIntelligenceConfigurationCommandOutput extends GetIntelligenceConfigurationOutput, __MetadataBearer {}

/**
 * Retrieves the intelligence configuration for the calling account in the current Region. The
 * account is the account of the caller's credentials; the request does not name it. If the
 * account has no configuration yet, the response is the default configuration, with
 * intelligenceEnabled set to false.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, GetIntelligenceConfigurationCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, GetIntelligenceConfigurationCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = {};
 * const command = new GetIntelligenceConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetIntelligenceConfigurationOutput
 * //   accountId: "STRING_VALUE", // required
 * //   intelligenceEnabled: true || false,
 * //   kmsKeyArn: "STRING_VALUE",
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   notificationTargets: [ // IntelligenceNotificationTargetList
 * //     { // IntelligenceNotificationTargetEntry
 * //       targetId: "STRING_VALUE",
 * //       target: { // IntelligenceNotificationTarget
 * //         type: "sns" || "slack" || "pagerduty", // required
 * //         arn: "STRING_VALUE", // required
 * //         metadata: { // IntelligenceNotificationTargetMetadata
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //       filter: { // IntelligenceNotificationFilter
 * //         services: [ // IntelligenceNotificationServiceNameList
 * //           "STRING_VALUE",
 * //         ],
 * //         minimumSeverity: "LOW" || "MEDIUM" || "HIGH",
 * //       },
 * //     },
 * //   ],
 * //   autoInvestigations: [ // AutoInvestigationEntryList
 * //     { // AutoInvestigationEntry
 * //       integrationArn: "STRING_VALUE", // required
 * //       minimumSeverity: "LOW" || "MEDIUM" || "HIGH",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetIntelligenceConfigurationCommandInput - {@link GetIntelligenceConfigurationCommandInput}
 * @returns {@link GetIntelligenceConfigurationCommandOutput}
 * @see {@link GetIntelligenceConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetIntelligenceConfigurationCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example Retrieve the intelligence configuration
 * ```javascript
 * // The following example retrieves the intelligence configuration for the calling account. The request carries no parameters; the account is taken from the caller identity. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = { /* empty *\/ };
 * const command = new GetIntelligenceConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accountId: "123456789012",
 *   autoInvestigations: [
 *     {
 *       integrationArn: "arn:aws:cloudwatch:us-east-1:123456789012:integration/f0e1d2c3-b4a5-4968-8776-655443322110",
 *       minimumSeverity: "HIGH"
 *     }
 *   ],
 *   createdAt: "2026-01-15T08:30:00Z",
 *   intelligenceEnabled: true,
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1a2b3c4d-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *   notificationTargets: [
 *     {
 *       filter: {
 *         minimumSeverity: "HIGH",
 *         services: [
 *           "checkout-service"
 *         ]
 *       },
 *       target: {
 *         arn: "arn:aws:cloudwatch:us-east-1:123456789012:integration/a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *         metadata: {
 *           channel: "checkout-oncall",
 *           channelId: "C0123456789"
 *         },
 *         type: "slack"
 *       },
 *       targetId: "k3m9q2x7v1"
 *     },
 *     {
 *       target: {
 *         arn: "arn:aws:sns:us-east-1:123456789012:checkout-oncall",
 *         type: "sns"
 *       },
 *       targetId: "p8w4t6z0n5"
 *     }
 *   ],
 *   updatedAt: "2026-09-16T12:05:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetIntelligenceConfigurationCommand extends command<GetIntelligenceConfigurationCommandInput, GetIntelligenceConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetIntelligenceConfiguration",
  GetIntelligenceConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetIntelligenceConfigurationOutput;
    };
    sdk: {
      input: GetIntelligenceConfigurationCommandInput;
      output: GetIntelligenceConfigurationCommandOutput;
    };
  };
}
