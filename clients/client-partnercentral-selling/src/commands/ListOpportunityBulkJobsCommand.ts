// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListOpportunityBulkJobsRequest, ListOpportunityBulkJobsResponse } from "../models/models_0";
import { ListOpportunityBulkJobs$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOpportunityBulkJobsCommand}.
 */
export interface ListOpportunityBulkJobsCommandInput extends ListOpportunityBulkJobsRequest {}
/**
 * @public
 *
 * The output of {@link ListOpportunityBulkJobsCommand}.
 */
export interface ListOpportunityBulkJobsCommandOutput extends ListOpportunityBulkJobsResponse, __MetadataBearer {}

/**
 * Lists the opportunity bulk jobs in the specified catalog, newest first. You can filter the results by job identifier or status.
 *
 * Results are paginated. Use `NextToken` to retrieve additional results.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralSellingClient, ListOpportunityBulkJobsCommand } from "@aws-sdk/client-partnercentral-selling"; // ES Modules import
 * // const { PartnerCentralSellingClient, ListOpportunityBulkJobsCommand } = require("@aws-sdk/client-partnercentral-selling"); // CommonJS import
 * // import type { PartnerCentralSellingClientConfig } from "@aws-sdk/client-partnercentral-selling";
 * const config = {}; // type is PartnerCentralSellingClientConfig
 * const client = new PartnerCentralSellingClient(config);
 * const input = { // ListOpportunityBulkJobsRequest
 *   Catalog: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   JobId: "STRING_VALUE",
 *   Status: "SUBMITTED" || "IN_PROGRESS" || "COMPLETED" || "FAILED",
 * };
 * const command = new ListOpportunityBulkJobsCommand(input);
 * const response = await client.send(command);
 * // { // ListOpportunityBulkJobsResponse
 * //   OpportunityBulkJobSummaries: [ // OpportunityBulkJobSummaryList // required
 * //     { // OpportunityBulkJobSummary
 * //       JobId: "STRING_VALUE", // required
 * //       Status: "SUBMITTED" || "IN_PROGRESS" || "COMPLETED" || "FAILED", // required
 * //       TotalRecords: Number("int"), // required
 * //       ProcessedRecords: Number("int"), // required
 * //       SuccessCount: Number("int"), // required
 * //       FailureCount: Number("int"), // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       StartedAt: new Date("TIMESTAMP"),
 * //       CompletedAt: new Date("TIMESTAMP"),
 * //       FailureReason: "STRING_VALUE",
 * //       FileName: "STRING_VALUE",
 * //       OperationType: "BULK_CREATE" || "BULK_UPDATE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOpportunityBulkJobsCommandInput - {@link ListOpportunityBulkJobsCommandInput}
 * @returns {@link ListOpportunityBulkJobsCommandOutput}
 * @see {@link ListOpportunityBulkJobsCommandInput} for command's `input` shape.
 * @see {@link ListOpportunityBulkJobsCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralSellingClientResolvedConfig | config} for PartnerCentralSellingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * This error occurs when you don't have permission to perform the requested action.
 *
 * You don’t have access to this action or resource. Review IAM policies or contact your AWS administrator for assistance.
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
export class ListOpportunityBulkJobsCommand extends command<ListOpportunityBulkJobsCommandInput, ListOpportunityBulkJobsCommandOutput>(
  _ep0,
  _mw0,
  "ListOpportunityBulkJobs",
  ListOpportunityBulkJobs$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOpportunityBulkJobsRequest;
      output: ListOpportunityBulkJobsResponse;
    };
    sdk: {
      input: ListOpportunityBulkJobsCommandInput;
      output: ListOpportunityBulkJobsCommandOutput;
    };
  };
}
