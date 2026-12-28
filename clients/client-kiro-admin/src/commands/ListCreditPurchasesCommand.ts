// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCreditPurchasesRequest, ListCreditPurchasesResponse } from "../models/models_0";
import { ListCreditPurchases$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCreditPurchasesCommand}.
 */
export interface ListCreditPurchasesCommandInput extends ListCreditPurchasesRequest {}
/**
 * @public
 *
 * The output of {@link ListCreditPurchasesCommand}.
 */
export interface ListCreditPurchasesCommandOutput extends ListCreditPurchasesResponse, __MetadataBearer {}

/**
 * Lists the credit purchases for the credit pool.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, ListCreditPurchasesCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, ListCreditPurchasesCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // ListCreditPurchasesRequest
 *   status: "ACTIVE" || "CANCELLED",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListCreditPurchasesCommand(input);
 * const response = await client.send(command);
 * // { // ListCreditPurchasesResponse
 * //   creditPurchases: [ // CreditPurchaseList // required
 * //     { // CreditPurchase
 * //       entitlementId: "STRING_VALUE", // required
 * //       quantity: Number("long"), // required
 * //       status: "ACTIVE" || "CANCELLED", // required
 * //       source: "MANUAL",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       expiresAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCreditPurchasesCommandInput - {@link ListCreditPurchasesCommandInput}
 * @returns {@link ListCreditPurchasesCommandOutput}
 * @see {@link ListCreditPurchasesCommandInput} for command's `input` shape.
 * @see {@link ListCreditPurchasesCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource doesn't exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because of request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link KiroAdminServiceException}
 *
 * Base exception class for all service exceptions from KiroAdmin service.
 *
 * @example List active credit purchases
 * ```javascript
 * // Lists the credit purchases that are still active.
 * const input = {
 *   maxResults: 10,
 *   status: "ACTIVE"
 * };
 * const command = new ListCreditPurchasesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   creditPurchases: [
 *     {
 *       createdAt: 1767225600,
 *       entitlementId: "0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
 *       expiresAt: 1798761600,
 *       quantity: 1000,
 *       source: "MANUAL",
 *       status: "ACTIVE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListCreditPurchasesCommand extends command<ListCreditPurchasesCommandInput, ListCreditPurchasesCommandOutput>(
  _ep0,
  _mw0,
  "ListCreditPurchases",
  ListCreditPurchases$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCreditPurchasesRequest;
      output: ListCreditPurchasesResponse;
    };
    sdk: {
      input: ListCreditPurchasesCommandInput;
      output: ListCreditPurchasesCommandOutput;
    };
  };
}
