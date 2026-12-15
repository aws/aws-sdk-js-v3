// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteBusinessPlanItemRequest, DeleteBusinessPlanItemResponse } from "../models/models_0";
import { DeleteBusinessPlanItem$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteBusinessPlanItemCommand}.
 */
export interface DeleteBusinessPlanItemCommandInput extends DeleteBusinessPlanItemRequest {}
/**
 * @public
 *
 * The output of {@link DeleteBusinessPlanItemCommand}.
 */
export interface DeleteBusinessPlanItemCommandOutput extends DeleteBusinessPlanItemResponse, __MetadataBearer {}

/**
 * Permanently deletes an item from a business plan. The plan must be in `DRAFT` status.
 *
 * Before you delete an item, remove its child activities, contribution links, and associations.
 *
 * To stop working on an item without deleting it, call `UpdateBusinessPlanItem` and set its `Status` to `DROPPED`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, DeleteBusinessPlanItemCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, DeleteBusinessPlanItemCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // DeleteBusinessPlanItemRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 *   PlanItemId: "STRING_VALUE", // required
 * };
 * const command = new DeleteBusinessPlanItemCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteBusinessPlanItemCommandInput - {@link DeleteBusinessPlanItemCommandInput}
 * @returns {@link DeleteBusinessPlanItemCommandOutput}
 * @see {@link DeleteBusinessPlanItemCommandInput} for command's `input` shape.
 * @see {@link DeleteBusinessPlanItemCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be completed due to a conflict with the current state of the resource. This typically occurs when trying to
 * create a resource that already exists or modify a resource that has been changed by another process.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource could not be found. This may occur when referencing a resource that does not exist or has been deleted.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled due to too many requests being sent in a short period of time. The client should implement exponential
 * backoff and retry the request.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation. One or more input parameters are invalid, missing, or do not meet the required format or constraints.
 *
 * @throws {@link PartnerCentralAccountServiceException}
 *
 * Base exception class for all service exceptions from PartnerCentralAccount service.
 *
 * @example Delete an item that has no links
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna",
 *   PlanItemId: "bpitem-2wnhs5ktvy3ma"
 * };
 * const command = new DeleteBusinessPlanItemCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteBusinessPlanItemCommand extends command<DeleteBusinessPlanItemCommandInput, DeleteBusinessPlanItemCommandOutput>(
  _ep0,
  _mw0,
  "DeleteBusinessPlanItem",
  DeleteBusinessPlanItem$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteBusinessPlanItemRequest;
      output: {};
    };
    sdk: {
      input: DeleteBusinessPlanItemCommandInput;
      output: DeleteBusinessPlanItemCommandOutput;
    };
  };
}
