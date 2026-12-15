// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateExportJobRequest, CreateExportJobResponse } from "../models/models_0";
import { CreateExportJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateExportJobCommand}.
 */
export interface CreateExportJobCommandInput extends CreateExportJobRequest {}
/**
 * @public
 *
 * The output of {@link CreateExportJobCommand}.
 */
export interface CreateExportJobCommandOutput extends CreateExportJobResponse, __MetadataBearer {}

/**
 * Creates an export job for a data source and destination.
 *
 * Export jobs run asynchronously. This operation returns a `JobId`. Call `GetExportJob` with that ID until `JobStatus` is `COMPLETED`,
 * `FAILED`, or `CANCELLED`. When the status is `COMPLETED`, download the export file from the pre-signed URL in
 * `ExportDestination.S3Url`. When the status is `FAILED`, see `FailureInfo`. To store a copy in your own bucket, upload the downloaded
 * file to your bucket. Do not include `S3Url` in the request.
 *
 * You can execute this operation no more than once per second.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, CreateExportJobCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, CreateExportJobCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // CreateExportJobRequest
 *   ExportDataSource: { // ExportDataSource
 *     MetricsDataSource: { // MetricsDataSource
 *       Dimensions: { // ExportDimensions // required
 *         "<keys>": [ // ExportDimensionValue
 *           "STRING_VALUE",
 *         ],
 *       },
 *       Namespace: "VDM", // required
 *       Metrics: [ // ExportMetrics // required
 *         { // ExportMetric
 *           Name: "SEND" || "COMPLAINT" || "PERMANENT_BOUNCE" || "TRANSIENT_BOUNCE" || "OPEN" || "CLICK" || "DELIVERY" || "DELIVERY_OPEN" || "DELIVERY_CLICK" || "DELIVERY_COMPLAINT",
 *           Aggregation: "RATE" || "VOLUME",
 *         },
 *       ],
 *       StartDate: new Date("TIMESTAMP"), // required
 *       EndDate: new Date("TIMESTAMP"), // required
 *     },
 *     MessageInsightsDataSource: { // MessageInsightsDataSource
 *       StartDate: new Date("TIMESTAMP"), // required
 *       EndDate: new Date("TIMESTAMP"), // required
 *       Include: { // MessageInsightsFilters
 *         FromEmailAddress: [ // EmailAddressFilterList
 *           "STRING_VALUE",
 *         ],
 *         Destination: [
 *           "STRING_VALUE",
 *         ],
 *         Subject: [ // EmailSubjectFilterList
 *           "STRING_VALUE",
 *         ],
 *         Isp: [ // IspFilterList
 *           "STRING_VALUE",
 *         ],
 *         TenantName: [ // TenantNameFilterList
 *           "STRING_VALUE",
 *         ],
 *         LastDeliveryEvent: [ // LastDeliveryEventList
 *           "SEND" || "DELIVERY" || "TRANSIENT_BOUNCE" || "PERMANENT_BOUNCE" || "UNDETERMINED_BOUNCE" || "COMPLAINT",
 *         ],
 *         LastEngagementEvent: [ // LastEngagementEventList
 *           "OPEN" || "CLICK",
 *         ],
 *       },
 *       Exclude: {
 *         FromEmailAddress: [
 *           "STRING_VALUE",
 *         ],
 *         Destination: [
 *           "STRING_VALUE",
 *         ],
 *         Subject: [
 *           "STRING_VALUE",
 *         ],
 *         Isp: [
 *           "STRING_VALUE",
 *         ],
 *         TenantName: [
 *           "STRING_VALUE",
 *         ],
 *         LastDeliveryEvent: [
 *           "SEND" || "DELIVERY" || "TRANSIENT_BOUNCE" || "PERMANENT_BOUNCE" || "UNDETERMINED_BOUNCE" || "COMPLAINT",
 *         ],
 *         LastEngagementEvent: [
 *           "OPEN" || "CLICK",
 *         ],
 *       },
 *       MaxResults: Number("int"),
 *     },
 *   },
 *   ExportDestination: { // ExportDestination
 *     DataFormat: "CSV" || "JSON", // required
 *     S3Url: "STRING_VALUE",
 *   },
 * };
 * const command = new CreateExportJobCommand(input);
 * const response = await client.send(command);
 * // { // CreateExportJobResponse
 * //   JobId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateExportJobCommandInput - {@link CreateExportJobCommandInput}
 * @returns {@link CreateExportJobCommandOutput}
 * @see {@link CreateExportJobCommandInput} for command's `input` shape.
 * @see {@link CreateExportJobCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * There are too many instances of the specified resource type.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The resource you attempted to access doesn't exist.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * Too many requests have been made to the operation.
 *
 * @throws {@link SESv2ServiceException}
 *
 * Base exception class for all service exceptions from SESv2 service.
 *
 * @example Create Metrics export job
 * ```javascript
 * // Creates a new export job for Metrics data
 * const input = {
 *   ExportDataSource: {
 *     MetricsDataSource: {
 *       Dimensions: {
 *         ISP: [
 *           "*"
 *         ]
 *       },
 *       EndDate: "2023-07-02T00:00:00Z",
 *       Metrics: [
 *         {
 *           Aggregation: "VOLUME",
 *           Name: "SEND"
 *         },
 *         {
 *           Aggregation: "VOLUME",
 *           Name: "COMPLAINT"
 *         },
 *         {
 *           Aggregation: "RATE",
 *           Name: "COMPLAINT"
 *         }
 *       ],
 *       Namespace: "VDM",
 *       StartDate: "2023-07-01T00:00:00Z"
 *     }
 *   },
 *   ExportDestination: {
 *     DataFormat: "CSV"
 *   }
 * };
 * const command = new CreateExportJobCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   JobId: "ef28cf62-9d8e-4b60-9283-b09816c99a99"
 * }
 * *\/
 * ```
 *
 * @example Create Message Insights export job
 * ```javascript
 * // Creates a new export job for Message Insights data
 * const input = {
 *   ExportDataSource: {
 *     MessageInsightsDataSource: {
 *       EndDate: "2023-07-02T00:00:00Z",
 *       Exclude: {
 *         FromEmailAddress: [
 *           "hello@example.com"
 *         ]
 *       },
 *       Include: {
 *         Subject: [
 *           "Hello"
 *         ]
 *       },
 *       StartDate: "2023-07-01T00:00:00Z"
 *     }
 *   },
 *   ExportDestination: {
 *     DataFormat: "CSV"
 *   }
 * };
 * const command = new CreateExportJobCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   JobId: "ef28cf62-9d8e-4b60-9283-b09816c99a99"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateExportJobCommand extends command<CreateExportJobCommandInput, CreateExportJobCommandOutput>(
  _ep0,
  _mw0,
  "CreateExportJob",
  CreateExportJob$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateExportJobRequest;
      output: CreateExportJobResponse;
    };
    sdk: {
      input: CreateExportJobCommandInput;
      output: CreateExportJobCommandOutput;
    };
  };
}
