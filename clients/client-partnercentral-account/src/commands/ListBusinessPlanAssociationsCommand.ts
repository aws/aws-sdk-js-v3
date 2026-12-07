// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListBusinessPlanAssociationsRequest, ListBusinessPlanAssociationsResponse } from "../models/models_0";
import { ListBusinessPlanAssociations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListBusinessPlanAssociationsCommand}.
 */
export interface ListBusinessPlanAssociationsCommandInput extends ListBusinessPlanAssociationsRequest {}
/**
 * @public
 *
 * The output of {@link ListBusinessPlanAssociationsCommand}.
 */
export interface ListBusinessPlanAssociationsCommandOutput extends ListBusinessPlanAssociationsResponse, __MetadataBearer {}

/**
 * <p>Lists the associations between your business plan items and opportunities or campaigns, newest first. To narrow the results, filter by plan, by associated resource, or by both. Without filters, the operation lists the associations of all your plans in the catalog. If the response includes <code>NextToken</code>, call the operation again with that token to get the next page.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, ListBusinessPlanAssociationsCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, ListBusinessPlanAssociationsCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // ListBusinessPlanAssociationsRequest
 *   Catalog: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   PlanIdentifier: "STRING_VALUE",
 *   AssociationResourceIdentifier: "STRING_VALUE",
 * };
 * const command = new ListBusinessPlanAssociationsCommand(input);
 * const response = await client.send(command);
 * // { // ListBusinessPlanAssociationsResponse
 * //   Associations: [ // AssociationSummaryList // required
 * //     { // AssociationSummary
 * //       Catalog: "STRING_VALUE", // required
 * //       PlanId: "STRING_VALUE", // required
 * //       PlanItemId: "STRING_VALUE", // required
 * //       AssociationResourceArn: "STRING_VALUE", // required
 * //       AssociatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListBusinessPlanAssociationsCommandInput - {@link ListBusinessPlanAssociationsCommandInput}
 * @returns {@link ListBusinessPlanAssociationsCommandOutput}
 * @see {@link ListBusinessPlanAssociationsCommandInput} for command's `input` shape.
 * @see {@link ListBusinessPlanAssociationsCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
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
 * @example List the associations of a business plan
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   MaxResults: 10,
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new ListBusinessPlanAssociationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Associations: [
 *     {
 *       AssociatedAt: "2026-08-22T09:00:00.000Z",
 *       AssociationResourceArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/campaign/3f9a1c2b7d4e",
 *       Catalog: "AWS",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       PlanItemId: "bpitem-5abcd3ef6gh7k"
 *     },
 *     {
 *       AssociatedAt: "2026-08-21T14:30:00.000Z",
 *       AssociationResourceArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/opportunity/O1234567890",
 *       Catalog: "AWS",
 *       PlanId: "bp-7fkq2mxd4hzna",
 *       PlanItemId: "bpitem-3fgk7mn2pq4rs"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListBusinessPlanAssociationsCommand extends command<ListBusinessPlanAssociationsCommandInput, ListBusinessPlanAssociationsCommandOutput>(
  _ep0,
  _mw0,
  "ListBusinessPlanAssociations",
  ListBusinessPlanAssociations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListBusinessPlanAssociationsRequest;
      output: ListBusinessPlanAssociationsResponse;
    };
    sdk: {
      input: ListBusinessPlanAssociationsCommandInput;
      output: ListBusinessPlanAssociationsCommandOutput;
    };
  };
}
