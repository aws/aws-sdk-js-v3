// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { TagResourceInput, TagResourceOutput } from "../models/models_0";
import { TagResource$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link TagResourceCommand}.
 */
export interface TagResourceCommandInput extends TagResourceInput {}
/**
 * @public
 *
 * The output of {@link TagResourceCommand}.
 */
export interface TagResourceCommandOutput extends TagResourceOutput, __MetadataBearer {}

/**
 * Adds or overwrites tags on a data subscription owned by the calling account.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceReportingClient, TagResourceCommand } from "@aws-sdk/client-marketplace-reporting"; // ES Modules import
 * // const { MarketplaceReportingClient, TagResourceCommand } = require("@aws-sdk/client-marketplace-reporting"); // CommonJS import
 * // import type { MarketplaceReportingClientConfig } from "@aws-sdk/client-marketplace-reporting";
 * const config = {}; // type is MarketplaceReportingClientConfig
 * const client = new MarketplaceReportingClient(config);
 * const input = { // TagResourceInput
 *   resourceArn: "STRING_VALUE", // required
 *   tags: { // TagMap // required
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new TagResourceCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param TagResourceCommandInput - {@link TagResourceCommandInput}
 * @returns {@link TagResourceCommandOutput}
 * @see {@link TagResourceCommandInput} for command's `input` shape.
 * @see {@link TagResourceCommandOutput} for command's `response` shape.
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
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The requested data subscription does not exist or is not owned by the calling account.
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
 * @example Adding tags to a data subscription
 * ```javascript
 * // The following example adds two tags to a data subscription.
 * const input = {
 *   resourceArn: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-0123456789abcde",
 *   tags: {
 *     environment: "production",
 *     team: "finance"
 *   }
 * };
 * const command = new TagResourceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class TagResourceCommand extends command<TagResourceCommandInput, TagResourceCommandOutput>(
  _ep0,
  _mw0,
  "TagResource",
  TagResource$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: TagResourceInput;
      output: {};
    };
    sdk: {
      input: TagResourceCommandInput;
      output: TagResourceCommandOutput;
    };
  };
}
