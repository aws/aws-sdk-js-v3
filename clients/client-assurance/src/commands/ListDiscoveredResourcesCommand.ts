// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDiscoveredResourcesInput, ListDiscoveredResourcesOutput } from "../models/models_0";
import { ListDiscoveredResources$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDiscoveredResourcesCommand}.
 */
export interface ListDiscoveredResourcesCommandInput extends ListDiscoveredResourcesInput {}
/**
 * @public
 *
 * The output of {@link ListDiscoveredResourcesCommand}.
 */
export interface ListDiscoveredResourcesCommandOutput extends ListDiscoveredResourcesOutput, __MetadataBearer {}

/**
 * <p>Lists the resources that are in scope for an environment or project. Results are paginated. If more results are available, use the <code>nextToken</code> value returned in the response to retrieve the next page.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListDiscoveredResourcesCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListDiscoveredResourcesCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListDiscoveredResourcesInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE",
 *   accountId: "STRING_VALUE",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListDiscoveredResourcesCommand(input);
 * const response = await client.send(command);
 * // { // ListDiscoveredResourcesOutput
 * //   resourceIdentifiers: [ // DiscoveredResourceList // required
 * //     { // DiscoveredResource
 * //       resourceIdentifier: "STRING_VALUE", // required
 * //       resourceType: "STRING_VALUE", // required
 * //       accountId: "STRING_VALUE",
 * //       region: "STRING_VALUE",
 * //     },
 * //   ],
 * //   coverage: "COMPLETE" || "PARTIAL",
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDiscoveredResourcesCommandInput - {@link ListDiscoveredResourcesCommandInput}
 * @returns {@link ListDiscoveredResourcesCommandOutput}
 * @see {@link ListDiscoveredResourcesCommandInput} for command's `input` shape.
 * @see {@link ListDiscoveredResourcesCommandOutput} for command's `response` shape.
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
 * @example List discovered resources
 * ```javascript
 * // Lists the resources found in the payments-prod project so the team can confirm PCI-DSS assessment scope.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   project: "payments-prod"
 * };
 * const command = new ListDiscoveredResourcesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   resourceIdentifiers: [
 *     {
 *       accountId: "111122223333",
 *       region: "us-east-1",
 *       resourceIdentifier: "arn:aws:s3:::payments-prod-transaction-logs",
 *       resourceType: "s3:bucket"
 *     },
 *     {
 *       accountId: "111122223333",
 *       region: "us-east-1",
 *       resourceIdentifier: "arn:aws:dynamodb:us-east-1:111122223333:table/payments-prod-ledger",
 *       resourceType: "dynamodb:table"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListDiscoveredResourcesCommand extends command<ListDiscoveredResourcesCommandInput, ListDiscoveredResourcesCommandOutput>(
  _ep0,
  _mw0,
  "ListDiscoveredResources",
  ListDiscoveredResources$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDiscoveredResourcesInput;
      output: ListDiscoveredResourcesOutput;
    };
    sdk: {
      input: ListDiscoveredResourcesCommandInput;
      output: ListDiscoveredResourcesCommandOutput;
    };
  };
}
