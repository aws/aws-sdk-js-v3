// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UntagResourceInput, UntagResourceOutput } from "../models/models_0";
import { UntagResource$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UntagResourceCommand}.
 */
export interface UntagResourceCommandInput extends UntagResourceInput {}
/**
 * @public
 *
 * The output of {@link UntagResourceCommand}.
 */
export interface UntagResourceCommandOutput extends UntagResourceOutput, __MetadataBearer {}

/**
 * Removes the named tag keys from a data subscription owned by the calling account.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceReportingClient, UntagResourceCommand } from "@aws-sdk/client-marketplace-reporting"; // ES Modules import
 * // const { MarketplaceReportingClient, UntagResourceCommand } = require("@aws-sdk/client-marketplace-reporting"); // CommonJS import
 * // import type { MarketplaceReportingClientConfig } from "@aws-sdk/client-marketplace-reporting";
 * const config = {}; // type is MarketplaceReportingClientConfig
 * const client = new MarketplaceReportingClient(config);
 * const input = { // UntagResourceInput
 *   resourceArn: "STRING_VALUE", // required
 *   tagKeys: [ // TagKeyList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new UntagResourceCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UntagResourceCommandInput - {@link UntagResourceCommandInput}
 * @returns {@link UntagResourceCommandOutput}
 * @see {@link UntagResourceCommandInput} for command's `input` shape.
 * @see {@link UntagResourceCommandOutput} for command's `response` shape.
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
 * @example Removing tags from a data subscription
 * ```javascript
 * // The following example removes the environment tag from a data subscription.
 * const input = {
 *   resourceArn: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-0123456789abcde",
 *   tagKeys: [
 *     "environment"
 *   ]
 * };
 * const command = new UntagResourceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UntagResourceCommand extends command<UntagResourceCommandInput, UntagResourceCommandOutput>(
  _ep0,
  _mw0,
  "UntagResource",
  UntagResource$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UntagResourceInput;
      output: {};
    };
    sdk: {
      input: UntagResourceCommandInput;
      output: UntagResourceCommandOutput;
    };
  };
}
