// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListControlResourcesInput, ListControlResourcesOutput } from "../models/models_0";
import { ListControlResources$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListControlResourcesCommand}.
 */
export interface ListControlResourcesCommandInput extends ListControlResourcesInput {}
/**
 * @public
 *
 * The output of {@link ListControlResourcesCommand}.
 */
export interface ListControlResourcesCommandOutput extends ListControlResourcesOutput, __MetadataBearer {}

/**
 * <p>Lists the resources that are in scope for the automated evaluation of a control. If no resource types apply to the control, the list is empty.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListControlResourcesCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListControlResourcesCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListControlResourcesInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   project: "STRING_VALUE",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListControlResourcesCommand(input);
 * const response = await client.send(command);
 * // { // ListControlResourcesOutput
 * //   resources: [ // DiscoveredResourceList // required
 * //     { // DiscoveredResource
 * //       resourceIdentifier: "STRING_VALUE", // required
 * //       resourceType: "STRING_VALUE", // required
 * //       accountId: "STRING_VALUE",
 * //       region: "STRING_VALUE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListControlResourcesCommandInput - {@link ListControlResourcesCommandInput}
 * @returns {@link ListControlResourcesCommandOutput}
 * @see {@link ListControlResourcesCommandInput} for command's `input` shape.
 * @see {@link ListControlResourcesCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example List resources in scope for a control
 * ```javascript
 * // Lists the resources discovered for the payments-prod project that a PCI DSS control is evaluated against during an automated scan.
 * const input = {
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new ListControlResourcesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   resources: [
 *     {
 *       accountId: "111122223333",
 *       region: "global",
 *       resourceIdentifier: "arn:aws:iam::111122223333:user/payments-operator",
 *       resourceType: "iam:user"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListControlResourcesCommand extends command<ListControlResourcesCommandInput, ListControlResourcesCommandOutput>(
  _ep0,
  _mw0,
  "ListControlResources",
  ListControlResources$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListControlResourcesInput;
      output: ListControlResourcesOutput;
    };
    sdk: {
      input: ListControlResourcesCommandInput;
      output: ListControlResourcesCommandOutput;
    };
  };
}
