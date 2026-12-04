// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDataSubscriptionInput, GetDataSubscriptionOutput } from "../models/models_0";
import { GetDataSubscription$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDataSubscriptionCommand}.
 */
export interface GetDataSubscriptionCommandInput extends GetDataSubscriptionInput {}
/**
 * @public
 *
 * The output of {@link GetDataSubscriptionCommand}.
 */
export interface GetDataSubscriptionCommandOutput extends GetDataSubscriptionOutput, __MetadataBearer {}

/**
 * Returns the full details of a data subscription owned by the calling account, including its delivery status and how far delivery has progressed.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceReportingClient, GetDataSubscriptionCommand } from "@aws-sdk/client-marketplace-reporting"; // ES Modules import
 * // const { MarketplaceReportingClient, GetDataSubscriptionCommand } = require("@aws-sdk/client-marketplace-reporting"); // CommonJS import
 * // import type { MarketplaceReportingClientConfig } from "@aws-sdk/client-marketplace-reporting";
 * const config = {}; // type is MarketplaceReportingClientConfig
 * const client = new MarketplaceReportingClient(config);
 * const input = { // GetDataSubscriptionInput
 *   dataSubscriptionIdentifier: "STRING_VALUE", // required
 * };
 * const command = new GetDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * // { // GetDataSubscriptionOutput
 * //   dataSubscriptionIdentifier: "STRING_VALUE", // required
 * //   datasetIdentifier: "STRING_VALUE", // required
 * //   deliveryMethod: "S3", // required
 * //   s3Arn: "STRING_VALUE", // required
 * //   kmsKeyArn: "STRING_VALUE", // required
 * //   createTimestamp: new Date("TIMESTAMP"), // required
 * //   deliveryCompleteness: new Date("TIMESTAMP"),
 * //   deliveryStatus: "Initiated" || "Pending" || "Created" || "Create_Failed" || "Deleted" || "Delete_Failed", // required
 * //   deliveryStatusMessage: "STRING_VALUE",
 * //   deleteTimestamp: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetDataSubscriptionCommandInput - {@link GetDataSubscriptionCommandInput}
 * @returns {@link GetDataSubscriptionCommandOutput}
 * @see {@link GetDataSubscriptionCommandInput} for command's `input` shape.
 * @see {@link GetDataSubscriptionCommandOutput} for command's `response` shape.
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
 * @example Getting a data subscription
 * ```javascript
 * // The following example returns a data subscription, including its delivery status and the extract date through which data has been delivered.
 * const input = {
 *   dataSubscriptionIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-0123456789abcde"
 * };
 * const command = new GetDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   createTimestamp: "2026-01-15T17:30:00Z",
 *   dataSubscriptionIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-0123456789abcde",
 *   datasetIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/Dataset/BilledRevenue_V1",
 *   deliveryCompleteness: "2026-02-01T00:00:00Z",
 *   deliveryMethod: "S3",
 *   deliveryStatus: "Created",
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   s3Arn: "arn:aws:s3:::example-seller-reporting-bucket"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetDataSubscriptionCommand extends command<GetDataSubscriptionCommandInput, GetDataSubscriptionCommandOutput>(
  _ep0,
  _mw0,
  "GetDataSubscription",
  GetDataSubscription$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDataSubscriptionInput;
      output: GetDataSubscriptionOutput;
    };
    sdk: {
      input: GetDataSubscriptionCommandInput;
      output: GetDataSubscriptionCommandOutput;
    };
  };
}
