// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { GetInventoryConfigurationInput, GetInventoryConfigurationOutput } from "../models/models_0";
import { GetInventoryConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetInventoryConfigurationCommand}.
 */
export interface GetInventoryConfigurationCommandInput extends GetInventoryConfigurationInput {}
/**
 * @public
 *
 * The output of {@link GetInventoryConfigurationCommand}.
 */
export interface GetInventoryConfigurationCommandOutput extends GetInventoryConfigurationOutput, __MetadataBearer {}

/**
 * Returns the organization's configuration for Certificate inventory for organizations. The certificate inventory is
 * the set of certificates observed in the organization's accounts. The configuration says which Regions and accounts
 * are collected, how long data is kept, and whether collection is on. It also shows how far setup has progressed, the
 * organization's AWS Certificate Manager (ACM) plan (Essentials or Pro), and whether Certificate actions for
 * organizations are on. Certificate actions are the operations that act on certificates and certificate
 * authorities in the organization's member accounts.
 *
 * The caller must be the organization's management account or its delegated administrator. If the caller's account is
 * not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The
 * message names the unmet condition. Before the first PutInventoryConfiguration call, the operation returns
 * ResourceNotFoundException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, GetInventoryConfigurationCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, GetInventoryConfigurationCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = {};
 * const command = new GetInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetInventoryConfigurationOutput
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
 * @param GetInventoryConfigurationCommandInput - {@link GetInventoryConfigurationCommandInput}
 * @returns {@link GetInventoryConfigurationCommandOutput}
 * @see {@link GetInventoryConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetInventoryConfigurationCommandOutput} for command's `response` shape.
 * @see {@link ACMClientResolvedConfig | config} for ACMClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have access required to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception, or failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified certificate cannot be found in the caller's account or the caller's account cannot be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a quota.</p>
 *
 * @throws {@link ACMServiceException}
 * <p>Base exception class for all service exceptions from ACM service.</p>
 *
 *
 * @example Get the inventory configuration
 * ```javascript
 * // Collection is on for every Region and for every account except one. Data is kept for 180 days. Expiry notifications go weekly to an Amazon SNS topic, starting 30 days before a certificate expires. The latest notification was delivered.
 * const input = { /* empty *\/ };
 * const command = new GetInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Configuration: {
 *     AccountScope: {
 *       AccountIds: [
 *         "444455556666"
 *       ],
 *       Mode: "EXCLUDE"
 *     },
 *     DataRetentionDays: 180,
 *     ExpiryNotification: {
 *       Channel: "SNS",
 *       Enabled: true,
 *       Frequency: "WEEKLY",
 *       LeadTimeDays: 30,
 *       TopicArn: "arn:aws:sns:us-east-1:111122223333:cert-expiry"
 *     },
 *     HomeRegion: "us-east-1",
 *     InventoryTierConfiguration: {
 *       Status: "ACTIVE",
 *       Tier: "PRO"
 *     },
 *     LastDeliveryStatus: {
 *       Status: "DELIVERED",
 *       UpdatedAt: 1794819600
 *     },
 *     LifecycleManagement: {
 *       ProvisioningStatus: "ENABLED",
 *       Status: "ENABLED"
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
 * @example Get the configuration while the ACM plan is scheduled to end
 * ```javascript
 * // The organization is on the Pro plan, and the plan is scheduled to end on December 1, 2026. The plan stays in effect until then. After that, the configuration has no InventoryTierConfiguration.
 * const input = { /* empty *\/ };
 * const command = new GetInventoryConfigurationCommand(input);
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
 *     InventoryTierConfiguration: {
 *       ScheduledChange: {
 *         EffectiveAt: 1796083200
 *       },
 *       Status: "ACTIVE",
 *       Tier: "PRO"
 *     },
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
 * @example Get the configuration while a new ACM plan is being applied
 * ```javascript
 * // PutInventoryConfiguration requested the Pro plan a few seconds ago. The plan is PENDING until it takes effect, usually within seconds.
 * const input = { /* empty *\/ };
 * const command = new GetInventoryConfigurationCommand(input);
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
 *     InventoryTierConfiguration: {
 *       Status: "PENDING",
 *       Tier: "PRO"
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
 * @example Get the configuration before inventory is set up
 * ```javascript
 * // The organization has never called PutInventoryConfiguration.
 * const input = { /* empty *\/ };
 * const command = new GetInventoryConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class GetInventoryConfigurationCommand extends command<GetInventoryConfigurationCommandInput, GetInventoryConfigurationCommandOutput>(
  _ep2,
  _mw0,
  "GetInventoryConfiguration",
  GetInventoryConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetInventoryConfigurationOutput;
    };
    sdk: {
      input: GetInventoryConfigurationCommandInput;
      output: GetInventoryConfigurationCommandOutput;
    };
  };
}
