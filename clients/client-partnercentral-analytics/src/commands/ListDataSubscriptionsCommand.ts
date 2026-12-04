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
 * Lists the data subscriptions owned by the calling account in the given catalog. Deleted subscriptions are not listed; use GetDataSubscription to retrieve a deleted subscription by its ARN.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAnalyticsClient, ListDataSubscriptionsCommand } from "@aws-sdk/client-partnercentral-analytics"; // ES Modules import
 * // const { PartnerCentralAnalyticsClient, ListDataSubscriptionsCommand } = require("@aws-sdk/client-partnercentral-analytics"); // CommonJS import
 * // import type { PartnerCentralAnalyticsClientConfig } from "@aws-sdk/client-partnercentral-analytics";
 * const config = {}; // type is PartnerCentralAnalyticsClientConfig
 * const client = new PartnerCentralAnalyticsClient(config);
 * const input = { // ListDataSubscriptionsInput
 *   catalog: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListDataSubscriptionsCommand(input);
 * const response = await client.send(command);
 * // { // ListDataSubscriptionsOutput
 * //   dataSubscriptions: [ // DataSubscriptionSummaryList // required
 * //     { // DataSubscriptionSummary
 * //       dataSubscriptionIdentifier: "STRING_VALUE", // required
 * //       datasetName: "STRING_VALUE", // required
 * //       deliveryState: "ACTIVE" || "INITIAL_DELIVERY" || "DELAYED" || "ACTION_NEEDED" || "CANCELLED",
 * //       deliveredThrough: new Date("TIMESTAMP"),
 * //       lastDeliveryTime: new Date("TIMESTAMP"),
 * //       deliveryStateMessage: "STRING_VALUE",
 * //       initialDeliveryProgress: { // InitialDeliveryProgress
 * //         daysDelivered: Number("int"),
 * //         daysTotal: Number("int"),
 * //       },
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
 * @see {@link PartnerCentralAnalyticsClientResolvedConfig | config} for PartnerCentralAnalyticsClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  This exception is thrown when the client is not authorized to perform an action
 *
 * @throws {@link BadRequestException} (client fault)
 *  This exception is thrown when the request is not formatted correctly.
 *
 * @throws {@link InternalServerException} (server fault)
 *  Thrown when an unexpected error occurs while processing the request
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  The request was denied due to request throttling. Reduce your request rate and retry with exponential backoff.
 *
 * @throws {@link PartnerCentralAnalyticsServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAnalytics service.</p>
 *
 *
 * @example Listing data subscriptions
 * ```javascript
 * // The following example lists the data subscriptions owned by the calling account in the AWS catalog, up to ten per page. One subscription is active and the other is still receiving its initial delivery. The response carries no nextToken, so there are no further pages.
 * const input = {
 *   catalog: "AWS",
 *   maxResults: 10
 * };
 * const command = new ListDataSubscriptionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   dataSubscriptions: [
 *     {
 *       dataSubscriptionIdentifier: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Opportunity_V1/DataSubscription/ds-0123456789abcde",
 *       datasetName: "opportunity_pipeline",
 *       deliveredThrough: "2026-11-19T00:00:00Z",
 *       deliveryState: "ACTIVE",
 *       lastDeliveryTime: "2026-11-20T05:12:00Z"
 *     },
 *     {
 *       dataSubscriptionIdentifier: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Engagement_V1/DataSubscription/ds-1a2b3c4d5e6f7g8",
 *       datasetName: "leads",
 *       deliveryState: "INITIAL_DELIVERY",
 *       initialDeliveryProgress: {
 *         daysDelivered: 1,
 *         daysTotal: 2
 *       }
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
