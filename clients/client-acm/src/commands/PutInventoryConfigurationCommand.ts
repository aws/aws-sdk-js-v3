// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { PutInventoryConfigurationInput, PutInventoryConfigurationOutput } from "../models/models_0";
import { PutInventoryConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutInventoryConfigurationCommand}.
 */
export interface PutInventoryConfigurationCommandInput extends PutInventoryConfigurationInput {}
/**
 * @public
 *
 * The output of {@link PutInventoryConfigurationCommand}.
 */
export interface PutInventoryConfigurationCommandOutput extends PutInventoryConfigurationOutput, __MetadataBearer {}

/**
 * Sets the organization's configuration for Certificate inventory for organizations, and returns it. The certificate
 * inventory is the set of certificates observed in the organization's accounts.
 *
 * The first call with Status ENABLED creates the configuration. The Region of that call becomes the home Region, and
 * later calls must be made there. Setup in the organization's accounts continues after the call returns. To follow it,
 * read ProvisioningStatus with GetInventoryConfiguration.
 *
 * The caller must be the organization's management account or its delegated administrator in AWS Organizations.
 * Otherwise, the operation returns AccessDeniedException. The first call starts the organization's AWS Certificate
 * Manager (ACM) plan (Essentials or Pro), so only the management account can make it. A delegated administrator can
 * make later calls as soon as it is registered.
 *
 * The call does not require that AWS Organizations trusted access is on, that all features are enabled in the
 * organization, or that a delegated administrator is registered. Setup requires them. If a requirement is not met,
 * GetInventoryConfiguration shows ProvisioningStatus FAILED, with a reason code and a message.
 *
 * The operation returns ConflictException for these calls:
 * - A first call with Status DISABLED.
 * - A call from a Region other than the home Region.
 * - A call while a previous change is still being set up, unless it repeats the stored configuration.
 *
 * DataRetentionDays is not kept when you omit it. A call without it sets retention to 90 days, even if a different
 * value is stored.
 *
 * LifecycleManagement turns Certificate actions for organizations on or off. Certificate actions are the operations
 * that act on certificates and certificate authorities in the organization's member accounts. Omit LifecycleManagement
 * to keep the stored value. The first call can turn certificate actions on, and no registered delegated administrator
 * is needed. Status DISABLED also turns certificate actions off. Turning them on while Status is DISABLED returns
 * ValidationException. To follow setup in the member accounts, read LifecycleManagement.ProvisioningStatus with
 * GetInventoryConfiguration.
 *
 * ExpiryNotification sets certificate expiry notifications. Omit it to keep the stored setting, or set Enabled to
 * false to turn notifications off. With Enabled true, Channel and TopicArn are required. The topic must be a standard
 * (non-FIFO) Amazon SNS topic in the management account and the home Region. It must also be in the partition of the
 * endpoint you call. Otherwise, the operation returns ValidationException. Each save with Enabled true verifies the
 * topic again after the call returns. To follow it, read LastDeliveryStatus with GetInventoryConfiguration.
 *
 * A call that repeats the stored configuration returns it, even while a previous change is still being set up. To
 * retry a failed setup, repeat the call with Status ENABLED after ProvisioningStatus is FAILED. With
 * ExpiryNotification Enabled true, a repeated call also verifies the topic again.
 *
 * InventoryTier names the organization's ACM plan: Essentials or Pro. It is optional. Omit it to keep the current
 * plan. While the organization has no plan, such as on the first call, a call with Status ENABLED must name one.
 * Otherwise, it returns ValidationException. With Status ENABLED, the named plan is the plan to subscribe to. The
 * first plan and a higher plan take effect immediately. A lower plan takes effect at the end of the billing period.
 *
 * With Status DISABLED, InventoryTier is ignored. Certificate actions turn off immediately. The plan ends at the end
 * of the billing period, and collection stays on until then. Repeating the DISABLED call before then does not change
 * the plan again. If the organization has no plan, a DISABLED call turns collection off immediately.
 *
 * Until the plan ends, a Status ENABLED call that omits InventoryTier leaves the end in place. To read the scheduled
 * end, use InventoryTierConfiguration.ScheduledChange in GetInventoryConfiguration. A call that names the ending plan
 * returns ConflictException. A call that names the other plan replaces the scheduled end with that plan. A scheduled
 * downgrade cannot be taken back either. While one is scheduled, a call that names the plan in effect returns
 * ConflictException.
 *
 * Only the management account can start, change, or end the plan. A delegated administrator call that would do so
 * returns AccessDeniedException. A delegated administrator call succeeds when it omits InventoryTier or names the plan
 * last requested. While the plan is scheduled to end, there is no requested plan, so a delegated administrator call
 * that names any plan returns AccessDeniedException. The response does not include the plan. Read
 * InventoryTierConfiguration with GetInventoryConfiguration, which can take a few seconds to show a change.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, PutInventoryConfigurationCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, PutInventoryConfigurationCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // PutInventoryConfigurationInput
 *   RegionalScope: { // RegionalScope
 *     Mode: "ALL_REGIONS" || "INCLUDE" || "EXCLUDE", // required
 *     Regions: [ // RegionList
 *       "STRING_VALUE",
 *     ],
 *   },
 *   AccountScope: { // AccountScope
 *     Mode: "ALL_ACCOUNTS" || "INCLUDE" || "EXCLUDE", // required
 *     OrganizationalUnitIds: [ // OrganizationalUnitIdList
 *       "STRING_VALUE",
 *     ],
 *     AccountIds: [ // AccountIdList
 *       "STRING_VALUE",
 *     ],
 *   },
 *   DataRetentionDays: Number("int"),
 *   Status: "ENABLED" || "DISABLED", // required
 *   LifecycleManagement: { // LifecycleManagement
 *     Status: "ENABLED" || "DISABLED", // required
 *   },
 *   ExpiryNotification: { // InventoryExpiryNotification
 *     Enabled: true || false,
 *     Channel: "SNS",
 *     TopicArn: "STRING_VALUE",
 *     LeadTimeDays: Number("int"),
 *     Frequency: "ONCE" || "DAILY" || "WEEKLY",
 *   },
 *   InventoryTier: "ESSENTIALS" || "PRO",
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // PutInventoryConfigurationOutput
 * //   Configuration: { // InventoryConfiguration
 * //     RegionalScope: { // RegionalScope
 * //       Mode: "ALL_REGIONS" || "INCLUDE" || "EXCLUDE", // required
 * //       Regions: [ // RegionList
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     AccountScope: { // AccountScope
 * //       Mode: "ALL_ACCOUNTS" || "INCLUDE" || "EXCLUDE", // required
 * //       OrganizationalUnitIds: [ // OrganizationalUnitIdList
 * //         "STRING_VALUE",
 * //       ],
 * //       AccountIds: [ // AccountIdList
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     DataRetentionDays: Number("int"), // required
 * //     Status: "ENABLED" || "DISABLED", // required
 * //     ProvisioningStatus: "ENABLING" || "ENABLED" || "DISABLING" || "DISABLED" || "FAILED", // required
 * //     ProvisioningStatusReason: { // ProvisioningStatusReason
 * //       Code: "TRUSTED_ACCESS_DISABLED" || "INTERNAL_FAILURE", // required
 * //       Message: "STRING_VALUE",
 * //     },
 * //     HomeRegion: "STRING_VALUE", // required
 * //     LifecycleManagement: { // LifecycleManagementConfiguration
 * //       Status: "ENABLED" || "DISABLED", // required
 * //       ProvisioningStatus: "ENABLING" || "ENABLED" || "DISABLING" || "DISABLED" || "FAILED", // required
 * //       ProvisioningStatusReason: {
 * //         Code: "TRUSTED_ACCESS_DISABLED" || "INTERNAL_FAILURE", // required
 * //         Message: "STRING_VALUE",
 * //       },
 * //     },
 * //     ExpiryNotification: { // InventoryExpiryNotification
 * //       Enabled: true || false,
 * //       Channel: "SNS",
 * //       TopicArn: "STRING_VALUE",
 * //       LeadTimeDays: Number("int"),
 * //       Frequency: "ONCE" || "DAILY" || "WEEKLY",
 * //     },
 * //     LastDeliveryStatus: { // InventoryNotificationDeliveryStatus
 * //       Status: "PENDING_VERIFICATION" || "VERIFIED" || "VERIFICATION_FAILED" || "DELIVERED" || "DELIVERY_FAILED", // required
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //       Message: "STRING_VALUE",
 * //     },
 * //     InventoryTierConfiguration: { // InventoryTierConfiguration
 * //       Tier: "ESSENTIALS" || "PRO", // required
 * //       Status: "PENDING" || "ACTIVE", // required
 * //       ScheduledChange: { // InventoryTierScheduledChange
 * //         Tier: "ESSENTIALS" || "PRO",
 * //         EffectiveAt: new Date("TIMESTAMP"), // required
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param PutInventoryConfigurationCommandInput - {@link PutInventoryConfigurationCommandInput}
 * @returns {@link PutInventoryConfigurationCommandOutput}
 * @see {@link PutInventoryConfigurationCommandInput} for command's `input` shape.
 * @see {@link PutInventoryConfigurationCommandOutput} for command's `response` shape.
 * @see {@link ACMClientResolvedConfig | config} for ACMClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have access required to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>You are trying to update a resource or configuration that is already being created or updated. Wait for the previous operation to finish and try again.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception, or failure.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a quota.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The supplied input failed to satisfy constraints of an Amazon Web Services service.</p>
 *
 * @throws {@link ACMServiceException}
 * <p>Base exception class for all service exceptions from ACM service.</p>
 *
 *
 * @example Collect from two Regions and every account
 * ```javascript
 * // DataRetentionDays is omitted, so data is kept for 90 days. Setup is still running when the call returns.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   InventoryTier: "ESSENTIALS",
 *   RegionalScope: {
 *     Mode: "INCLUDE",
 *     Regions: [
 *       "us-east-1",
 *       "eu-west-1"
 *     ]
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Configuration: {
 *     AccountScope: {
 *       Mode: "ALL_ACCOUNTS"
 *     },
 *     DataRetentionDays: 90,
 *     ExpiryNotification: {
 *       Enabled: false,
 *       Frequency: "ONCE",
 *       LeadTimeDays: 7
 *     },
 *     HomeRegion: "us-east-1",
 *     LifecycleManagement: {
 *       ProvisioningStatus: "DISABLED",
 *       Status: "DISABLED"
 *     },
 *     ProvisioningStatus: "ENABLING",
 *     RegionalScope: {
 *       Mode: "INCLUDE",
 *       Regions: [
 *         "us-east-1",
 *         "eu-west-1"
 *       ]
 *     },
 *     Status: "ENABLED"
 *   }
 * }
 * *\/
 * ```
 *
 * @example Turn on collection and certificate actions
 * ```javascript
 * // The organization's first call. Setup in the member accounts is still running when the call returns.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   InventoryTier: "PRO",
 *   LifecycleManagement: {
 *     Status: "ENABLED"
 *   },
 *   RegionalScope: {
 *     Mode: "ALL_REGIONS"
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Configuration: {
 *     AccountScope: {
 *       Mode: "ALL_ACCOUNTS"
 *     },
 *     DataRetentionDays: 90,
 *     ExpiryNotification: {
 *       Enabled: false,
 *       Frequency: "ONCE",
 *       LeadTimeDays: 7
 *     },
 *     HomeRegion: "us-east-1",
 *     LifecycleManagement: {
 *       ProvisioningStatus: "ENABLING",
 *       Status: "ENABLED"
 *     },
 *     ProvisioningStatus: "ENABLING",
 *     RegionalScope: {
 *       Mode: "ALL_REGIONS"
 *     },
 *     Status: "ENABLED"
 *   }
 * }
 * *\/
 * ```
 *
 * @example Turn on expiry notifications
 * ```javascript
 * // Notifications go daily to an Amazon SNS topic in the management account and home Region. They start 30 days before a certificate expires. The topic is verified after the call returns.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   ExpiryNotification: {
 *     Channel: "SNS",
 *     Enabled: true,
 *     Frequency: "DAILY",
 *     LeadTimeDays: 30,
 *     TopicArn: "arn:aws:sns:us-east-1:111122223333:cert-expiry"
 *   },
 *   InventoryTier: "ESSENTIALS",
 *   RegionalScope: {
 *     Mode: "ALL_REGIONS"
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Configuration: {
 *     AccountScope: {
 *       Mode: "ALL_ACCOUNTS"
 *     },
 *     DataRetentionDays: 90,
 *     ExpiryNotification: {
 *       Channel: "SNS",
 *       Enabled: true,
 *       Frequency: "DAILY",
 *       LeadTimeDays: 30,
 *       TopicArn: "arn:aws:sns:us-east-1:111122223333:cert-expiry"
 *     },
 *     HomeRegion: "us-east-1",
 *     LastDeliveryStatus: {
 *       Status: "PENDING_VERIFICATION"
 *     },
 *     LifecycleManagement: {
 *       ProvisioningStatus: "DISABLED",
 *       Status: "DISABLED"
 *     },
 *     ProvisioningStatus: "ENABLING",
 *     RegionalScope: {
 *       Mode: "ALL_REGIONS"
 *     },
 *     Status: "ENABLED"
 *   }
 * }
 * *\/
 * ```
 *
 * @example Put the configuration from another Region
 * ```javascript
 * // The configuration's home Region is us-east-1, and this call was made in eu-west-1.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   RegionalScope: {
 *     Mode: "ALL_REGIONS"
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @example Turn off collection and end the ACM plan
 * ```javascript
 * // The organization is on the Pro plan. The plan ends at the end of the billing period, and collection stays on until then. GetInventoryConfiguration reports the scheduled end.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   RegionalScope: {
 *     Mode: "ALL_REGIONS"
 *   },
 *   Status: "DISABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Configuration: {
 *     AccountScope: {
 *       Mode: "ALL_ACCOUNTS"
 *     },
 *     DataRetentionDays: 90,
 *     ExpiryNotification: {
 *       Enabled: false,
 *       Frequency: "ONCE",
 *       LeadTimeDays: 7
 *     },
 *     HomeRegion: "us-east-1",
 *     LifecycleManagement: {
 *       ProvisioningStatus: "DISABLED",
 *       Status: "DISABLED"
 *     },
 *     ProvisioningStatus: "ENABLED",
 *     RegionalScope: {
 *       Mode: "ALL_REGIONS"
 *     },
 *     Status: "ENABLED"
 *   }
 * }
 * *\/
 * ```
 *
 * @example Change the Regions from the delegated administrator
 * ```javascript
 * // The delegated administrator narrows collection to two Regions. InventoryTier is omitted, so the organization's ACM plan is unchanged.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   RegionalScope: {
 *     Mode: "INCLUDE",
 *     Regions: [
 *       "us-east-1",
 *       "eu-west-1"
 *     ]
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Configuration: {
 *     AccountScope: {
 *       Mode: "ALL_ACCOUNTS"
 *     },
 *     DataRetentionDays: 90,
 *     ExpiryNotification: {
 *       Enabled: false,
 *       Frequency: "ONCE",
 *       LeadTimeDays: 7
 *     },
 *     HomeRegion: "us-east-1",
 *     LifecycleManagement: {
 *       ProvisioningStatus: "DISABLED",
 *       Status: "DISABLED"
 *     },
 *     ProvisioningStatus: "ENABLING",
 *     RegionalScope: {
 *       Mode: "INCLUDE",
 *       Regions: [
 *         "us-east-1",
 *         "eu-west-1"
 *       ]
 *     },
 *     Status: "ENABLED"
 *   }
 * }
 * *\/
 * ```
 *
 * @example Turn on collection without an ACM plan
 * ```javascript
 * // The organization's first call omits InventoryTier. The message calls the ACM plan a tier.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   RegionalScope: {
 *     Mode: "ALL_REGIONS"
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @example Change the ACM plan from the delegated administrator
 * ```javascript
 * // The organization is on the Essentials plan, and the delegated administrator asks for Pro. Only the management account can change the plan. The message calls the ACM plan a tier.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   InventoryTier: "PRO",
 *   RegionalScope: {
 *     Mode: "ALL_REGIONS"
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @example Turn collection back on before the ACM plan ends
 * ```javascript
 * // The Pro plan is scheduled to end on December 1, 2026, and the call asks for Pro again before then. The message calls the ACM plan a tier.
 * const input = {
 *   AccountScope: {
 *     Mode: "ALL_ACCOUNTS"
 *   },
 *   InventoryTier: "PRO",
 *   RegionalScope: {
 *     Mode: "ALL_REGIONS"
 *   },
 *   Status: "ENABLED"
 * };
 * const command = new PutInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class PutInventoryConfigurationCommand extends command<PutInventoryConfigurationCommandInput, PutInventoryConfigurationCommandOutput>(
  _ep2,
  _mw0,
  "PutInventoryConfiguration",
  PutInventoryConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutInventoryConfigurationInput;
      output: PutInventoryConfigurationOutput;
    };
    sdk: {
      input: PutInventoryConfigurationCommandInput;
      output: PutInventoryConfigurationCommandOutput;
    };
  };
}
