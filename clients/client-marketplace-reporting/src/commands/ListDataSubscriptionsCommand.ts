// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDataSubscriptionsInput, ListDataSubscriptionsOutput } from "../models/models_0";
import { ListDataSubscriptions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDataSubscriptionsCommand}.
 */
export interface ListDataSubscriptionsCommandInput extends ListDataSubscriptionsInput {}
/**
 * @public
 *
 * The output of {@link ListDataSubscriptionsCommand}.
 */
export interface ListDataSubscriptionsCommandOutput extends ListDataSubscriptionsOutput, __MetadataBearer {}

/**
 * Lists the data subscriptions owned by the calling account. Deleted subscriptions are not listed; use GetDataSubscription to retrieve a deleted subscription by its ARN.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceReportingClient, ListDataSubscriptionsCommand } from "@aws-sdk/client-marketplace-reporting"; // ES Modules import
 * // const { MarketplaceReportingClient, ListDataSubscriptionsCommand } = require("@aws-sdk/client-marketplace-reporting"); // CommonJS import
 * // import type { MarketplaceReportingClientConfig } from "@aws-sdk/client-marketplace-reporting";
 * const config = {}; // type is MarketplaceReportingClientConfig
 * const client = new MarketplaceReportingClient(config);
 * const input = { // ListDataSubscriptionsInput
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListDataSubscriptionsCommand(input);
 * const response = await client.send(command);
 * // { // ListDataSubscriptionsOutput
 * //   dataSubscriptions: [ // DataSubscriptionSummaryList // required
 * //     { // DataSubscriptionSummary
 * //       dataSubscriptionIdentifier: "STRING_VALUE", // required
 * //       datasetIdentifier: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDataSubscriptionsCommandInput - {@link ListDataSubscriptionsCommandInput}
 * @returns {@link ListDataSubscriptionsCommandOutput}
 * @see {@link ListDataSubscriptionsCommandInput} for command's `input` shape.
 * @see {@link ListDataSubscriptionsCommandOutput} for command's `response` shape.
 * @see {@link MarketplaceReportingClientResolvedConfig | config} for MarketplaceReportingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link BadRequestException} (client fault)
 *  <p>The request is malformed, or it contains an error such as an invalid parameter. Ensure the request has all required parameters.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The operation failed due to a server error.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled. Retry with exponential backoff.
 *
 * @throws {@link UnauthorizedException} (client fault)
 *  <p>You do not have permission to perform this action.</p>
 *
 * @throws {@link MarketplaceReportingServiceException}
 * <p>Base exception class for all service exceptions from MarketplaceReporting service.</p>
 *
 *
 * @example Listing data subscriptions
 * ```javascript
 * // The following example lists the active data subscriptions owned by the calling account, up to ten per page. The response carries no nextToken, so there are no further pages.
 * const input = {
 *   maxResults: 10
 * };
 * const command = new ListDataSubscriptionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   dataSubscriptions: [
 *     {
 *       dataSubscriptionIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-0123456789abcde",
 *       datasetIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/Dataset/BilledRevenue_V1"
 *     },
 *     {
 *       dataSubscriptionIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-1a2b3c4d5e6f7g8",
 *       datasetIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/Dataset/CollectionsAndDisbursements_V1"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListDataSubscriptionsCommand extends command<ListDataSubscriptionsCommandInput, ListDataSubscriptionsCommandOutput>(
  _ep0,
  _mw0,
  "ListDataSubscriptions",
  ListDataSubscriptions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDataSubscriptionsInput;
      output: ListDataSubscriptionsOutput;
    };
    sdk: {
      input: ListDataSubscriptionsCommandInput;
      output: ListDataSubscriptionsCommandOutput;
    };
  };
}
