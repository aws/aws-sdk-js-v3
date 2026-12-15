// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetOpportunityBulkJobReportUrlRequest, GetOpportunityBulkJobReportUrlResponse } from "../models/models_0";
import { GetOpportunityBulkJobReportUrl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetOpportunityBulkJobReportUrlCommand}.
 */
export interface GetOpportunityBulkJobReportUrlCommandInput extends GetOpportunityBulkJobReportUrlRequest {}
/**
 * @public
 *
 * The output of {@link GetOpportunityBulkJobReportUrlCommand}.
 */
export interface GetOpportunityBulkJobReportUrlCommandOutput extends GetOpportunityBulkJobReportUrlResponse, __MetadataBearer {}

/**
 * Gets the status of the failed-records report for a finished opportunity bulk job and, when the report is ready, a temporary URL to
 * download it.
 *
 * A report is available only after the job is `COMPLETED` or `FAILED`. The URL expires after 15 minutes, and the report expires after
 * about 7 days.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralSellingClient, GetOpportunityBulkJobReportUrlCommand } from "@aws-sdk/client-partnercentral-selling"; // ES Modules import
 * // const { PartnerCentralSellingClient, GetOpportunityBulkJobReportUrlCommand } = require("@aws-sdk/client-partnercentral-selling"); // CommonJS import
 * // import type { PartnerCentralSellingClientConfig } from "@aws-sdk/client-partnercentral-selling";
 * const config = {}; // type is PartnerCentralSellingClientConfig
 * const client = new PartnerCentralSellingClient(config);
 * const input = { // GetOpportunityBulkJobReportUrlRequest
 *   Catalog: "STRING_VALUE", // required
 *   JobId: "STRING_VALUE", // required
 *   ReportFormat: "CSV", // required
 *   ReportType: "FAILED_RECORDS" || "ALL_RECORDS",
 * };
 * const command = new GetOpportunityBulkJobReportUrlCommand(input);
 * const response = await client.send(command);
 * // { // GetOpportunityBulkJobReportUrlResponse
 * //   ReportStatus: "NOT_STARTED" || "IN_PROGRESS" || "AVAILABLE" || "FAILED" || "EXPIRED", // required
 * //   ReportType: "FAILED_RECORDS" || "ALL_RECORDS", // required
 * //   ReportFormat: "CSV", // required
 * //   Url: "STRING_VALUE",
 * //   ExpiresAt: new Date("TIMESTAMP"),
 * //   FailureReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetOpportunityBulkJobReportUrlCommandInput - {@link GetOpportunityBulkJobReportUrlCommandInput}
 * @returns {@link GetOpportunityBulkJobReportUrlCommandOutput}
 * @see {@link GetOpportunityBulkJobReportUrlCommandInput} for command's `input` shape.
 * @see {@link GetOpportunityBulkJobReportUrlCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralSellingClientResolvedConfig | config} for PartnerCentralSellingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * This error occurs when you don't have permission to perform the requested action.
 *
 * You don’t have access to this action or resource. Review IAM policies or contact your AWS administrator for assistance.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * This error occurs when the request can’t be processed due to a conflict with the target resource's current state, which could result
 * from updating or deleting the resource.
 *
 * Suggested action: Fetch the latest state of the resource, verify the state, and retry the request.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * This error occurs when the specified resource can’t be found or doesn't exist. Resource ID and type might be incorrect.
 *
 * Suggested action: This is usually a transient error. Retry after the provided retry delay or a short interval. If the problem persists,
 * contact AWS support.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * This error occurs when the specified resource can't be found. The resource might not exist, or isn't visible with the current
 * credentials.
 *
 * Suggested action: Verify that the resource ID is correct and the resource is in the expected AWS region. Check IAM permissions for
 * accessing the resource.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * This error occurs when there are too many requests sent. Review the provided quotas and adapt your usage to avoid throttling.
 *
 * This error occurs when there are too many requests sent. Review the provided
 * [Quotas](https://docs.aws.amazon.com/partner-central/latest/selling-api/quotas.html) and retry after the provided delay.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by the service or business validation rules.
 *
 * Suggested action: Review the error message, including the failed fields and reasons, to correct the request payload.
 *
 * @throws {@link PartnerCentralSellingServiceException}
 *
 * Base exception class for all service exceptions from PartnerCentralSelling service.
 *
 * @public
 */
export class GetOpportunityBulkJobReportUrlCommand extends command<GetOpportunityBulkJobReportUrlCommandInput, GetOpportunityBulkJobReportUrlCommandOutput>(
  _ep0,
  _mw0,
  "GetOpportunityBulkJobReportUrl",
  GetOpportunityBulkJobReportUrl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOpportunityBulkJobReportUrlRequest;
      output: GetOpportunityBulkJobReportUrlResponse;
    };
    sdk: {
      input: GetOpportunityBulkJobReportUrlCommandInput;
      output: GetOpportunityBulkJobReportUrlCommandOutput;
    };
  };
}
