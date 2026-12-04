// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteDataSubscriptionInput, DeleteDataSubscriptionOutput } from "../models/models_0";
import { DeleteDataSubscription$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteDataSubscriptionCommand}.
 */
export interface DeleteDataSubscriptionCommandInput extends DeleteDataSubscriptionInput {}
/**
 * @public
 *
 * The output of {@link DeleteDataSubscriptionCommand}.
 */
export interface DeleteDataSubscriptionCommandOutput extends DeleteDataSubscriptionOutput, __MetadataBearer {}

/**
 * Deletes a data subscription owned by the calling account. Delivery stops immediately; data already delivered stays in the caller's bucket. Deleting an already-deleted subscription succeeds.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceReportingClient, DeleteDataSubscriptionCommand } from "@aws-sdk/client-marketplace-reporting"; // ES Modules import
 * // const { MarketplaceReportingClient, DeleteDataSubscriptionCommand } = require("@aws-sdk/client-marketplace-reporting"); // CommonJS import
 * // import type { MarketplaceReportingClientConfig } from "@aws-sdk/client-marketplace-reporting";
 * const config = {}; // type is MarketplaceReportingClientConfig
 * const client = new MarketplaceReportingClient(config);
 * const input = { // DeleteDataSubscriptionInput
 *   dataSubscriptionIdentifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteDataSubscriptionCommandInput - {@link DeleteDataSubscriptionCommandInput}
 * @returns {@link DeleteDataSubscriptionCommandOutput}
 * @see {@link DeleteDataSubscriptionCommandInput} for command's `input` shape.
 * @see {@link DeleteDataSubscriptionCommandOutput} for command's `response` shape.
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
 * @example Deleting a data subscription
 * ```javascript
 * // The following example deletes a data subscription. Delivery stops immediately; objects already delivered remain in the bucket.
 * const input = {
 *   dataSubscriptionIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-0123456789abcde"
 * };
 * const command = new DeleteDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteDataSubscriptionCommand extends command<DeleteDataSubscriptionCommandInput, DeleteDataSubscriptionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteDataSubscription",
  DeleteDataSubscription$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteDataSubscriptionInput;
      output: {};
    };
    sdk: {
      input: DeleteDataSubscriptionCommandInput;
      output: DeleteDataSubscriptionCommandOutput;
    };
  };
}
