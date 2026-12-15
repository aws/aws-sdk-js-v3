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
 * import { PartnerCentralAnalyticsClient, DeleteDataSubscriptionCommand } from "@aws-sdk/client-partnercentral-analytics"; // ES Modules import
 * // const { PartnerCentralAnalyticsClient, DeleteDataSubscriptionCommand } = require("@aws-sdk/client-partnercentral-analytics"); // CommonJS import
 * // import type { PartnerCentralAnalyticsClientConfig } from "@aws-sdk/client-partnercentral-analytics";
 * const config = {}; // type is PartnerCentralAnalyticsClientConfig
 * const client = new PartnerCentralAnalyticsClient(config);
 * const input = { // DeleteDataSubscriptionInput
 *   catalog: "STRING_VALUE", // required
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
 * @example Deleting a data subscription
 * ```javascript
 * // The following example deletes a data subscription. Delivery stops immediately; objects already delivered remain in the bucket.
 * const input = {
 *   catalog: "AWS",
 *   dataSubscriptionIdentifier: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Opportunity_V1/DataSubscription/ds-0123456789abcde"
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
