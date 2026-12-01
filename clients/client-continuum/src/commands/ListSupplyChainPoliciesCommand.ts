// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListSupplyChainPoliciesRequest, ListSupplyChainPoliciesResponse } from "../models/models_0";
import { ListSupplyChainPolicies$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSupplyChainPoliciesCommand}.
 */
export interface ListSupplyChainPoliciesCommandInput extends ListSupplyChainPoliciesRequest {}
/**
 * @public
 *
 * The output of {@link ListSupplyChainPoliciesCommand}.
 */
export interface ListSupplyChainPoliciesCommandOutput extends ListSupplyChainPoliciesResponse, __MetadataBearer {}

/**
 * <p>Lists customer-managed and service-managed policies visible to the calling account in the current Region.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, ListSupplyChainPoliciesCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, ListSupplyChainPoliciesCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // ListSupplyChainPoliciesRequest
 *   policyType: "CUSTOMER_MANAGED" || "SERVICE_MANAGED",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListSupplyChainPoliciesCommand(input);
 * const response = await client.send(command);
 * // { // ListSupplyChainPoliciesResponse
 * //   policies: [ // PolicyList // required
 * //     { // PolicyListEntry Union: only one key present
 * //       policy: { // PolicySummary
 * //         id: "STRING_VALUE", // required
 * //         policyType: "CUSTOMER_MANAGED" || "SERVICE_MANAGED", // required
 * //         arn: "STRING_VALUE", // required
 * //         name: "STRING_VALUE", // required
 * //         createdAt: new Date("TIMESTAMP"), // required
 * //         updatedAt: new Date("TIMESTAMP"), // required
 * //       },
 * //       managedPolicy: { // ManagedPolicySummary
 * //         id: "STRING_VALUE", // required
 * //         policyType: "CUSTOMER_MANAGED" || "SERVICE_MANAGED", // required
 * //         arn: "STRING_VALUE", // required
 * //         managedBy: "STRING_VALUE", // required
 * //         name: "STRING_VALUE", // required
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListSupplyChainPoliciesCommandInput - {@link ListSupplyChainPoliciesCommandInput}
 * @returns {@link ListSupplyChainPoliciesCommandOutput}
 * @see {@link ListSupplyChainPoliciesCommandInput} for command's `input` shape.
 * @see {@link ListSupplyChainPoliciesCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class ListSupplyChainPoliciesCommand extends command<ListSupplyChainPoliciesCommandInput, ListSupplyChainPoliciesCommandOutput>(
  _ep0,
  _mw0,
  "ListSupplyChainPolicies",
  ListSupplyChainPolicies$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSupplyChainPoliciesRequest;
      output: ListSupplyChainPoliciesResponse;
    };
    sdk: {
      input: ListSupplyChainPoliciesCommandInput;
      output: ListSupplyChainPoliciesCommandOutput;
    };
  };
}
