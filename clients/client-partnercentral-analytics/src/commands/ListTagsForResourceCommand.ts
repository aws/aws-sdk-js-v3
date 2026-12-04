// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTagsForResourceInput, ListTagsForResourceOutput } from "../models/models_0";
import { ListTagsForResource$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTagsForResourceCommand}.
 */
export interface ListTagsForResourceCommandInput extends ListTagsForResourceInput {}
/**
 * @public
 *
 * The output of {@link ListTagsForResourceCommand}.
 */
export interface ListTagsForResourceCommandOutput extends ListTagsForResourceOutput, __MetadataBearer {}

/**
 * Lists the tags on a data subscription owned by the calling account.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAnalyticsClient, ListTagsForResourceCommand } from "@aws-sdk/client-partnercentral-analytics"; // ES Modules import
 * // const { PartnerCentralAnalyticsClient, ListTagsForResourceCommand } = require("@aws-sdk/client-partnercentral-analytics"); // CommonJS import
 * // import type { PartnerCentralAnalyticsClientConfig } from "@aws-sdk/client-partnercentral-analytics";
 * const config = {}; // type is PartnerCentralAnalyticsClientConfig
 * const client = new PartnerCentralAnalyticsClient(config);
 * const input = { // ListTagsForResourceInput
 *   resourceArn: "STRING_VALUE", // required
 *   catalog: "STRING_VALUE", // required
 * };
 * const command = new ListTagsForResourceCommand(input);
 * const response = await client.send(command);
 * // { // ListTagsForResourceOutput
 * //   tags: { // TagMap // required
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param ListTagsForResourceCommandInput - {@link ListTagsForResourceCommandInput}
 * @returns {@link ListTagsForResourceCommandOutput}
 * @see {@link ListTagsForResourceCommandInput} for command's `input` shape.
 * @see {@link ListTagsForResourceCommandOutput} for command's `response` shape.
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
 * @throws {@link ResourceNotFoundException} (client fault)
 *  Thrown when the requested resource does not exist
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  The request was denied due to request throttling. Reduce your request rate and retry with exponential backoff.
 *
 * @throws {@link PartnerCentralAnalyticsServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAnalytics service.</p>
 *
 *
 * @example Listing the tags on a data subscription
 * ```javascript
 * // The following example lists the tags on a data subscription.
 * const input = {
 *   catalog: "AWS",
 *   resourceArn: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Opportunity_V1/DataSubscription/ds-0123456789abcde"
 * };
 * const command = new ListTagsForResourceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   tags: {
 *     environment: "production",
 *     team: "analytics"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListTagsForResourceCommand extends command<ListTagsForResourceCommandInput, ListTagsForResourceCommandOutput>(
  _ep0,
  _mw0,
  "ListTagsForResource",
  ListTagsForResource$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTagsForResourceInput;
      output: ListTagsForResourceOutput;
    };
    sdk: {
      input: ListTagsForResourceCommandInput;
      output: ListTagsForResourceCommandOutput;
    };
  };
}
