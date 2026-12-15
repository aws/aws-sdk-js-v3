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
 * import { PartnerCentralAnalyticsClient, GetDataSubscriptionCommand } from "@aws-sdk/client-partnercentral-analytics"; // ES Modules import
 * // const { PartnerCentralAnalyticsClient, GetDataSubscriptionCommand } = require("@aws-sdk/client-partnercentral-analytics"); // CommonJS import
 * // import type { PartnerCentralAnalyticsClientConfig } from "@aws-sdk/client-partnercentral-analytics";
 * const config = {}; // type is PartnerCentralAnalyticsClientConfig
 * const client = new PartnerCentralAnalyticsClient(config);
 * const input = { // GetDataSubscriptionInput
 *   catalog: "STRING_VALUE", // required
 *   dataSubscriptionIdentifier: "STRING_VALUE", // required
 * };
 * const command = new GetDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * // { // GetDataSubscriptionOutput
 * //   dataSubscriptionIdentifier: "STRING_VALUE", // required
 * //   catalog: "STRING_VALUE", // required
 * //   datasetName: "STRING_VALUE", // required
 * //   deliveryMethod: "S3", // required
 * //   s3Arn: "STRING_VALUE", // required
 * //   kmsKeyArn: "STRING_VALUE", // required
 * //   createTimestamp: new Date("TIMESTAMP"), // required
 * //   deliveryCompleteness: new Date("TIMESTAMP"),
 * //   deliveryStatus: "Initiated" || "Pending" || "Created" || "Create_Failed" || "Deleted" || "Delete_Failed", // required
 * //   deliveryStatusMessage: "STRING_VALUE",
 * //   deleteTimestamp: new Date("TIMESTAMP"),
 * //   deliveryState: "ACTIVE" || "INITIAL_DELIVERY" || "DELAYED" || "ACTION_NEEDED" || "CANCELLED",
 * //   deliveredThrough: new Date("TIMESTAMP"),
 * //   lastDeliveryTime: new Date("TIMESTAMP"),
 * //   deliveryStateMessage: "STRING_VALUE",
 * //   initialDeliveryProgress: { // InitialDeliveryProgress
 * //     daysDelivered: Number("int"),
 * //     daysTotal: Number("int"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetDataSubscriptionCommandInput - {@link GetDataSubscriptionCommandInput}
 * @returns {@link GetDataSubscriptionCommandOutput}
 * @see {@link GetDataSubscriptionCommandInput} for command's `input` shape.
 * @see {@link GetDataSubscriptionCommandOutput} for command's `response` shape.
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
 * @example Getting a data subscription
 * ```javascript
 * // The following example returns a data subscription whose delivery is active, including the extract date through which data has been delivered and when the most recent delivery cycle finished.
 * const input = {
 *   catalog: "AWS",
 *   dataSubscriptionIdentifier: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Opportunity_V1/DataSubscription/ds-0123456789abcde"
 * };
 * const command = new GetDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   catalog: "AWS",
 *   createTimestamp: "2026-11-18T17:30:00Z",
 *   dataSubscriptionIdentifier: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Opportunity_V1/DataSubscription/ds-0123456789abcde",
 *   datasetName: "opportunity_pipeline",
 *   deliveredThrough: "2026-11-19T00:00:00Z",
 *   deliveryCompleteness: "2026-11-19T00:00:00Z",
 *   deliveryMethod: "S3",
 *   deliveryState: "ACTIVE",
 *   deliveryStatus: "Created",
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   lastDeliveryTime: "2026-11-20T05:12:00Z",
 *   s3Arn: "arn:aws:s3:::example-partner-analytics-bucket"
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
