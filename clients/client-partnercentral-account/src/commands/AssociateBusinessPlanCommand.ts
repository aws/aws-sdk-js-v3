// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateBusinessPlanRequest, AssociateBusinessPlanResponse } from "../models/models_0";
import { AssociateBusinessPlan$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateBusinessPlanCommand}.
 */
export interface AssociateBusinessPlanCommandInput extends AssociateBusinessPlanRequest {}
/**
 * @public
 *
 * The output of {@link AssociateBusinessPlanCommand}.
 */
export interface AssociateBusinessPlanCommandOutput extends AssociateBusinessPlanResponse, __MetadataBearer {}

/**
 * <p>Links an item in a business plan to an opportunity or a campaign in AWS Partner Central. If the link already exists, the request succeeds without changing anything. You can link items in a plan of any status, and each item can have up to 20 associations.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, AssociateBusinessPlanCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, AssociateBusinessPlanCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // AssociateBusinessPlanRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   PlanItemId: "STRING_VALUE", // required
 *   AssociationResourceIdentifier: "STRING_VALUE", // required
 * };
 * const command = new AssociateBusinessPlanCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateBusinessPlanCommandInput - {@link AssociateBusinessPlanCommandInput}
 * @returns {@link AssociateBusinessPlanCommandOutput}
 * @see {@link AssociateBusinessPlanCommandInput} for command's `input` shape.
 * @see {@link AssociateBusinessPlanCommandOutput} for command's `response` shape.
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
 * @example Associate an opportunity with a business plan item
 * ```javascript
 * //
 * const input = {
 *   AssociationResourceIdentifier: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/opportunity/O1234567890",
 *   Catalog: "AWS",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna",
 *   PlanItemId: "bpitem-5abcd3ef6gh7k"
 * };
 * const command = new AssociateBusinessPlanCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateBusinessPlanCommand extends command<AssociateBusinessPlanCommandInput, AssociateBusinessPlanCommandOutput>(
  _ep0,
  _mw0,
  "AssociateBusinessPlan",
  AssociateBusinessPlan$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateBusinessPlanRequest;
      output: {};
    };
    sdk: {
      input: AssociateBusinessPlanCommandInput;
      output: AssociateBusinessPlanCommandOutput;
    };
  };
}
