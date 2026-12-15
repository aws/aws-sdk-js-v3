// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListBusinessPlanHistoryRequest, ListBusinessPlanHistoryResponse } from "../models/models_0";
import { ListBusinessPlanHistory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListBusinessPlanHistoryCommand}.
 */
export interface ListBusinessPlanHistoryCommandInput extends ListBusinessPlanHistoryRequest {}
/**
 * @public
 *
 * The output of {@link ListBusinessPlanHistoryCommand}.
 */
export interface ListBusinessPlanHistoryCommandOutput extends ListBusinessPlanHistoryResponse, __MetadataBearer {}

/**
 * <p>Lists the change history of a business plan and its items, newest first. Each entry lists the attributes that one change modified, and whether you or AWS made the change. If the response includes <code>NextToken</code>, call the operation again with that token to get the next page.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, ListBusinessPlanHistoryCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, ListBusinessPlanHistoryCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // ListBusinessPlanHistoryRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   Scope: "PLAN" || "ITEM",
 *   PlanItemId: "STRING_VALUE",
 *   Type: "GOAL" || "KPI" || "INITIATIVE" || "ACTIVITY" || "PARTNERSHIP_GOAL" || "STRATEGIC_GOAL",
 * };
 * const command = new ListBusinessPlanHistoryCommand(input);
 * const response = await client.send(command);
 * // { // ListBusinessPlanHistoryResponse
 * //   Entries: [ // BusinessPlanHistoryEntryList // required
 * //     { // BusinessPlanHistoryEntry
 * //       Id: "STRING_VALUE", // required
 * //       Scope: "PLAN" || "ITEM", // required
 * //       Action: "CREATE" || "UPDATE" || "DELETE", // required
 * //       PlanId: "STRING_VALUE", // required
 * //       PlanArn: "STRING_VALUE", // required
 * //       PlanItemId: "STRING_VALUE",
 * //       Catalog: "STRING_VALUE", // required
 * //       Type: "GOAL" || "KPI" || "INITIATIVE" || "ACTIVITY" || "PARTNERSHIP_GOAL" || "STRATEGIC_GOAL",
 * //       ChangedBy: "PARTNER" || "AWS", // required
 * //       ChangedAt: new Date("TIMESTAMP"), // required
 * //       Changes: [ // BusinessPlanHistoryAttributeChangeList // required
 * //         { // BusinessPlanHistoryAttributeChange
 * //           AttributeName: "STRING_VALUE", // required
 * //           OldValue: "DOCUMENT_VALUE",
 * //           NewValue: "DOCUMENT_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListBusinessPlanHistoryCommandInput - {@link ListBusinessPlanHistoryCommandInput}
 * @returns {@link ListBusinessPlanHistoryCommandOutput}
 * @see {@link ListBusinessPlanHistoryCommandInput} for command's `input` shape.
 * @see {@link ListBusinessPlanHistoryCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found. This may occur when referencing a resource that does not exist or has been deleted.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled due to too many requests being sent in a short period of time. The client should implement exponential backoff and retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation. One or more input parameters are invalid, missing, or do not meet the required format or constraints.</p>
 *
 * @throws {@link PartnerCentralAccountServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAccount service.</p>
 *
 *
 * @example List the plan-level change history of a business plan
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   MaxResults: 10,
 *   PlanIdentifier: "bp-7fkq2mxd4hzna",
 *   Scope: "PLAN"
 * };
 * const command = new ListBusinessPlanHistoryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Entries: [
 *     {
 *       Action: "UPDATE",
 *       Catalog: "AWS",
 *       ChangedAt: "2026-08-25T18:40:12.418Z",
 *       ChangedBy: "PARTNER",
 *       Changes: [
 *         {
 *           AttributeName: "Name",
 *           NewValue: "AnyCompany FY2026 Growth Plan (Revised)",
 *           OldValue: "AnyCompany FY2026 Growth Plan"
 *         },
 *         {
 *           AttributeName: "Location",
 *           NewValue: "NORTH_AMERICA",
 *           OldValue: "US"
 *         }
 *       ],
 *       Id: "bphistory-a6d3f6h2j5n2p",
 *       PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       Scope: "PLAN"
 *     },
 *     {
 *       Action: "CREATE",
 *       Catalog: "AWS",
 *       ChangedAt: "2026-08-19T16:30:00.000Z",
 *       ChangedBy: "PARTNER",
 *       Changes: [
 *         {
 *           AttributeName: "Name",
 *           NewValue: "AnyCompany FY2026 Growth Plan"
 *         },
 *         {
 *           AttributeName: "EndedAt",
 *           NewValue: "2026-12-31T00:00:00.000Z"
 *         },
 *         {
 *           AttributeName: "Location",
 *           NewValue: "US"
 *         },
 *         {
 *           AttributeName: "Status",
 *           NewValue: "DRAFT"
 *         }
 *       ],
 *       Id: "bphistory-k2m7q4xaz5b3c",
 *       PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       Scope: "PLAN"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListBusinessPlanHistoryCommand extends command<ListBusinessPlanHistoryCommandInput, ListBusinessPlanHistoryCommandOutput>(
  _ep0,
  _mw0,
  "ListBusinessPlanHistory",
  ListBusinessPlanHistory$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListBusinessPlanHistoryRequest;
      output: ListBusinessPlanHistoryResponse;
    };
    sdk: {
      input: ListBusinessPlanHistoryCommandInput;
      output: ListBusinessPlanHistoryCommandOutput;
    };
  };
}
