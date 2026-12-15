// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartOpportunityBulkJobRequest, StartOpportunityBulkJobResponse } from "../models/models_0";
import { StartOpportunityBulkJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartOpportunityBulkJobCommand}.
 */
export interface StartOpportunityBulkJobCommandInput extends StartOpportunityBulkJobRequest {}
/**
 * @public
 *
 * The output of {@link StartOpportunityBulkJobCommand}.
 */
export interface StartOpportunityBulkJobCommandOutput extends StartOpportunityBulkJobResponse, __MetadataBearer {}

/**
 * The `StartOpportunityBulkJob` operation creates or updates many opportunities in AWS Partner Central (Partner Central) from a single
 * CSV file. The column headers in the file determine whether the job creates or updates opportunities.
 *
 * Returns a `JobId` for the job. Use `ListOpportunityBulkJobs` to track the job, `ListOpportunityBulkJobResults` to review each record,
 * and `GetOpportunityBulkJobReportUrl` to download a report of the failed records.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralSellingClient, StartOpportunityBulkJobCommand } from "@aws-sdk/client-partnercentral-selling"; // ES Modules import
 * // const { PartnerCentralSellingClient, StartOpportunityBulkJobCommand } = require("@aws-sdk/client-partnercentral-selling"); // CommonJS import
 * // import type { PartnerCentralSellingClientConfig } from "@aws-sdk/client-partnercentral-selling";
 * const config = {}; // type is PartnerCentralSellingClientConfig
 * const client = new PartnerCentralSellingClient(config);
 * const input = { // StartOpportunityBulkJobRequest
 *   Catalog: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE", // required
 *   FileURI: "STRING_VALUE", // required
 *   FileFormat: "CSV", // required
 * };
 * const command = new StartOpportunityBulkJobCommand(input);
 * const response = await client.send(command);
 * // { // StartOpportunityBulkJobResponse
 * //   JobId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param StartOpportunityBulkJobCommandInput - {@link StartOpportunityBulkJobCommandInput}
 * @returns {@link StartOpportunityBulkJobCommandOutput}
 * @see {@link StartOpportunityBulkJobCommandInput} for command's `input` shape.
 * @see {@link StartOpportunityBulkJobCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * This error occurs when the request would cause a service quota to be exceeded. Service quotas represent the maximum allowed use of a
 * specific resource, and this error indicates that the request would surpass that limit.
 *
 * Suggested action: Review the [Quotas](https://docs.aws.amazon.com/partner-central/latest/selling-api/quotas.html) for the resource, and
 * either reduce usage or request a quota increase.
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
export class StartOpportunityBulkJobCommand extends command<StartOpportunityBulkJobCommandInput, StartOpportunityBulkJobCommandOutput>(
  _ep0,
  _mw0,
  "StartOpportunityBulkJob",
  StartOpportunityBulkJob$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartOpportunityBulkJobRequest;
      output: StartOpportunityBulkJobResponse;
    };
    sdk: {
      input: StartOpportunityBulkJobCommandInput;
      output: StartOpportunityBulkJobCommandOutput;
    };
  };
}
