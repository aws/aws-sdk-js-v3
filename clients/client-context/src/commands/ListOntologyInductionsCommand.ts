// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListOntologyInductionsRequest, ListOntologyInductionsResponse } from "../models/models_0";
import { ListOntologyInductions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOntologyInductionsCommand}.
 */
export interface ListOntologyInductionsCommandInput extends ListOntologyInductionsRequest {}
/**
 * @public
 *
 * The output of {@link ListOntologyInductionsCommand}.
 */
export interface ListOntologyInductionsCommandOutput extends ListOntologyInductionsResponse, __MetadataBearer {}

/**
 * <p>Lists the ontology inductions in your account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListOntologyInductionsCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListOntologyInductionsCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListOntologyInductionsRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListOntologyInductionsCommand(input);
 * const response = await client.send(command);
 * // { // ListOntologyInductionsResponse
 * //   items: [ // OntologyInductionSummaries // required
 * //     { // OntologyInductionSummary
 * //       id: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       ontologyName: "STRING_VALUE",
 * //       ontologyDescription: "STRING_VALUE",
 * //       ontologyId: "STRING_VALUE",
 * //       ontologyArn: "STRING_VALUE",
 * //       status: "INDUCING" || "DRAFT" || "FAILED" || "CANCELLED", // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOntologyInductionsCommandInput - {@link ListOntologyInductionsCommandInput}
 * @returns {@link ListOntologyInductionsCommandOutput}
 * @see {@link ListOntologyInductionsCommandInput} for command's `input` shape.
 * @see {@link ListOntologyInductionsCommandOutput} for command's `response` shape.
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
 * @example List ontology inductions
 * ```javascript
 * // The following example lists the ontology inductions in the account: one that created a DRAFT ontology and one that was cancelled.
 * const input = {
 *   maxResults: 50
 * };
 * const command = new ListOntologyInductionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:ontology-induction/oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *       createdAt: "2026-11-04T16:20:05Z",
 *       id: "oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *       ontologyArn: "arn:aws:context:us-east-1:111122223333:ontology/ont-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *       ontologyDescription: "Books, authors, members, and loans for a lending library.",
 *       ontologyId: "ont-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *       ontologyName: "library-catalog",
 *       status: "DRAFT",
 *       updatedAt: "2026-11-04T16:23:41Z"
 *     },
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:ontology-induction/oi-9e8d7c6b5a4f4e3d8c2b1a0f9e8d7c6b",
 *       createdAt: "2026-11-03T09:12:44Z",
 *       id: "oi-9e8d7c6b5a4f4e3d8c2b1a0f9e8d7c6b",
 *       ontologyName: "support-tickets",
 *       status: "CANCELLED",
 *       updatedAt: "2026-11-03T09:13:44Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListOntologyInductionsCommand extends command<ListOntologyInductionsCommandInput, ListOntologyInductionsCommandOutput>(
  _ep0,
  _mw0,
  "ListOntologyInductions",
  ListOntologyInductions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOntologyInductionsRequest;
      output: ListOntologyInductionsResponse;
    };
    sdk: {
      input: ListOntologyInductionsCommandInput;
      output: ListOntologyInductionsCommandOutput;
    };
  };
}
