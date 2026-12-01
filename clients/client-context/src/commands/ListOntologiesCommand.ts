// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListOntologiesRequest, ListOntologiesResponse } from "../models/models_0";
import { ListOntologies$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOntologiesCommand}.
 */
export interface ListOntologiesCommandInput extends ListOntologiesRequest {}
/**
 * @public
 *
 * The output of {@link ListOntologiesCommand}.
 */
export interface ListOntologiesCommandOutput extends ListOntologiesResponse, __MetadataBearer {}

/**
 * <p>Lists the ontologies in your account, with the status of each.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListOntologiesCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListOntologiesCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListOntologiesRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListOntologiesCommand(input);
 * const response = await client.send(command);
 * // { // ListOntologiesResponse
 * //   items: [ // OntologySummaries // required
 * //     { // OntologySummary
 * //       id: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       name: "STRING_VALUE",
 * //       description: "STRING_VALUE",
 * //       status: "DRAFT" || "PUBLISHED", // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       ontologyInductionId: "STRING_VALUE",
 * //       defaultVersion: "STRING_VALUE",
 * //       publishedAt: new Date("TIMESTAMP"),
 * //       nodeTypeCount: Number("long"),
 * //       edgeTypeCount: Number("long"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOntologiesCommandInput - {@link ListOntologiesCommandInput}
 * @returns {@link ListOntologiesCommandOutput}
 * @see {@link ListOntologiesCommandInput} for command's `input` shape.
 * @see {@link ListOntologiesCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an internal error. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 *
 * @throws {@link ContextServiceException}
 * <p>Base exception class for all service exceptions from Context service.</p>
 *
 *
 * @example List ontologies
 * ```javascript
 * // The following example lists the ontologies in the account: one created with CreateOntology and one created by an ontology induction and then published.
 * const input = {
 *   maxResults: 50
 * };
 * const command = new ListOntologiesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:ontology/ont-2c4e6a8b0d1f4a3c5e7a9b1d3f5a7c9e",
 *       defaultVersion: "1.0.0",
 *       edgeTypeCount: 3,
 *       id: "ont-2c4e6a8b0d1f4a3c5e7a9b1d3f5a7c9e",
 *       name: "product-catalog",
 *       nodeTypeCount: 4,
 *       ontologyInductionId: "oi-2c4e6a8b0d1f4a3c5e7a9b1d3f5a7c9e",
 *       publishedAt: "2026-11-01T08:30:00Z",
 *       status: "PUBLISHED",
 *       updatedAt: "2026-11-01T08:30:00Z"
 *     },
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:ontology/ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d",
 *       defaultVersion: "1.0.0",
 *       description: "Customers and the orders they place.",
 *       edgeTypeCount: 1,
 *       id: "ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d",
 *       name: "sales-analytics",
 *       nodeTypeCount: 2,
 *       publishedAt: "2026-11-02T17:45:10Z",
 *       status: "PUBLISHED",
 *       updatedAt: "2026-11-02T17:45:10Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListOntologiesCommand extends command<ListOntologiesCommandInput, ListOntologiesCommandOutput>(
  _ep0,
  _mw0,
  "ListOntologies",
  ListOntologies$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOntologiesRequest;
      output: ListOntologiesResponse;
    };
    sdk: {
      input: ListOntologiesCommandInput;
      output: ListOntologiesCommandOutput;
    };
  };
}
