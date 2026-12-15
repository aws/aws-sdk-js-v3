// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutIntelligenceConfigurationInput, PutIntelligenceConfigurationOutput } from "../models/models_1";
import { PutIntelligenceConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutIntelligenceConfigurationCommand}.
 */
export interface PutIntelligenceConfigurationCommandInput extends PutIntelligenceConfigurationInput {}
/**
 * @public
 *
 * The output of {@link PutIntelligenceConfigurationCommand}.
 */
export interface PutIntelligenceConfigurationCommandOutput extends PutIntelligenceConfigurationOutput, __MetadataBearer {}

/**
 * Creates or updates the intelligence configuration for the calling account in the current
 * Region. The account is the account of the caller's credentials; the request does not name it.
 * Set intelligenceEnabled to true to enable Observations, or to false to disable
 * it. A request that sets no setting fails with ValidationException. Each setting that the
 * request sends replaces the stored value, and each setting that it omits stays unchanged.
 * An automatic-investigation entry for the stored integration sent without minimumSeverity
 * keeps the stored minimumSeverity.
 *
 * The service does not check whether the configuration changed after the caller last read it.
 * The request carries no version, so a request based on an earlier
 * GetIntelligenceConfiguration response replaces any change saved after that read, and no
 * error is returned. One exception is a notification target sent with a targetId that is
 * no longer stored, for example because another save removed it, which fails with
 * ValidationException. ConflictException means only that another update was saved while this
 * request was being processed, after the service read the configuration for this request and
 * before it saved the result. The service checks for such a change to the notification targets
 * when the request carries notificationTargets, to the automatic-investigation entries when it
 * carries autoInvestigations, and to the KMS key when it sets a new key or removes the key. A
 * request that adds a notification target or changes its filter also fails with
 * ConflictException if Observations is turned off while the request is being processed. Other
 * updates saved while the request is being processed can also cause ConflictException. When
 * the request fails with ConflictException, nothing is saved. To lower the chance of
 * replacing another caller's change, call GetIntelligenceConfiguration right before saving,
 * and omit each setting that you do not mean to change.
 *
 * The service does not use clientToken to recognize a retry, so a retried request is processed
 * again like a new one (see clientToken).
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, PutIntelligenceConfigurationCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, PutIntelligenceConfigurationCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // PutIntelligenceConfigurationInput
 *   intelligenceEnabled: true || false,
 *   kmsKeyArn: "STRING_VALUE",
 *   removeKmsKey: true || false,
 *   clientToken: "STRING_VALUE",
 *   notificationTargets: [ // IntelligenceNotificationTargetList
 *     { // IntelligenceNotificationTargetEntry
 *       targetId: "STRING_VALUE",
 *       target: { // IntelligenceNotificationTarget
 *         type: "sns" || "slack" || "pagerduty", // required
 *         arn: "STRING_VALUE", // required
 *         metadata: { // IntelligenceNotificationTargetMetadata
 *           "<keys>": "STRING_VALUE",
 *         },
 *       },
 *       filter: { // IntelligenceNotificationFilter
 *         services: [ // IntelligenceNotificationServiceNameList
 *           "STRING_VALUE",
 *         ],
 *         minimumSeverity: "LOW" || "MEDIUM" || "HIGH",
 *       },
 *     },
 *   ],
 *   autoInvestigations: [ // AutoInvestigationEntryList
 *     { // AutoInvestigationEntry
 *       integrationArn: "STRING_VALUE", // required
 *       minimumSeverity: "LOW" || "MEDIUM" || "HIGH",
 *     },
 *   ],
 * };
 * const command = new PutIntelligenceConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // PutIntelligenceConfigurationOutput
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
 * @param PutIntelligenceConfigurationCommandInput - {@link PutIntelligenceConfigurationCommandInput}
 * @returns {@link PutIntelligenceConfigurationCommandOutput}
 * @see {@link PutIntelligenceConfigurationCommandInput} for command's `input` shape.
 * @see {@link PutIntelligenceConfigurationCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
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
 * @example Configure a customer-managed KMS key
 * ```javascript
 * // The following example sets the customer-managed KMS key used to encrypt the account's intelligence data. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   clientToken: "b3f8c7d6-5b4a-4c3d-9e2f-1a0b2c3d4e5f",
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1a2b3c4d-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new PutIntelligenceConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accountId: "123456789012",
 *   createdAt: "2026-01-15T08:30:00Z",
 *   intelligenceEnabled: true,
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1a2b3c4d-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *   updatedAt: "2026-09-16T12:00:00Z"
 * }
 * *\/
 * ```
 *
 * @example Add notification targets and turn on automatic investigations
 * ```javascript
 * // The following example, for an account that already has Observations enabled, adds a Slack target for HIGH observations of one service and an Amazon SNS target for every observation, and starts automatic investigations for HIGH observations. The service assigns each new target its targetId. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   autoInvestigations: [
 *     {
 *       integrationArn: "arn:aws:cloudwatch:us-east-1:123456789012:integration/f0e1d2c3-b4a5-4968-8776-655443322110",
 *       minimumSeverity: "HIGH"
 *     }
 *   ],
 *   clientToken: "c4a9d8e7-6c5b-4d4e-8f3a-2b1c0d9e8f7a",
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
 *           channel: "checkout-oncall"
 *         },
 *         type: "slack"
 *       }
 *     },
 *     {
 *       target: {
 *         arn: "arn:aws:sns:us-east-1:123456789012:checkout-oncall",
 *         type: "sns"
 *       }
 *     }
 *   ]
 * };
 * const command = new PutIntelligenceConfigurationCommand(input);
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
export class PutIntelligenceConfigurationCommand extends command<PutIntelligenceConfigurationCommandInput, PutIntelligenceConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "PutIntelligenceConfiguration",
  PutIntelligenceConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutIntelligenceConfigurationInput;
      output: PutIntelligenceConfigurationOutput;
    };
    sdk: {
      input: PutIntelligenceConfigurationCommandInput;
      output: PutIntelligenceConfigurationCommandOutput;
    };
  };
}
