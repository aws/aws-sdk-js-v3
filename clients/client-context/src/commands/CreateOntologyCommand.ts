// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateOntologyRequest, CreateOntologyResponse } from "../models/models_0";
import { CreateOntology$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateOntologyCommand}.
 */
export interface CreateOntologyCommandInput extends CreateOntologyRequest {}
/**
 * @public
 *
 * The output of {@link CreateOntologyCommand}.
 */
export interface CreateOntologyCommandOutput extends CreateOntologyResponse, __MetadataBearer {}

/**
 * <p>Creates an ontology from an OWL ontology document. An ontology defines the types of nodes and edges in an agent context. Returns the new ontology's ID and ARN.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, CreateOntologyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, CreateOntologyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // CreateOntologyRequest
 *   clientToken: "STRING_VALUE",
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   sourceFormat: "TURTLE", // required
 *   source: "STRING_VALUE", // required
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateOntologyCommand(input);
 * const response = await client.send(command);
 * // { // CreateOntologyResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   name: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   version: "STRING_VALUE",
 * //   validationIssues: [ // OntologyValidationIssues
 * //     { // OntologyValidationIssue
 * //       code: "STRING_VALUE", // required
 * //       message: "STRING_VALUE", // required
 * //       line: Number("int"),
 * //       subject: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param CreateOntologyCommandInput - {@link CreateOntologyCommandInput}
 * @returns {@link CreateOntologyCommandOutput}
 * @see {@link CreateOntologyCommandInput} for command's `input` shape.
 * @see {@link CreateOntologyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Check the quota that <code>quotaCode</code> names, reduce your usage, and then retry the request.</p>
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
 * @example Create an ontology
 * ```javascript
 * // The following example creates an ontology from a Turtle (OWL) document that defines customers, orders, and the relationship between them.
 * const input = {
 *   clientToken: "3f1c9a2e-5b7d-4e8f-9a0b-1c2d3e4f5a6b",
 *   description: "Customers and the orders they place.",
 *   name: "sales-analytics",
 *   source: `@prefix ex: <http://example.com/sales#> .
 * @prefix owl: <http://www.w3.org/2002/07/owl#> .
 * @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
 * @prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
 *
 * <http://example.com/sales> a owl:Ontology .
 *
 * ex:Customer a owl:Class ;
 *   rdfs:label "Customer" ;
 *   rdfs:comment "A person or company that places orders." .
 *
 * ex:Order a owl:Class ;
 *   rdfs:label "Order" ;
 *   rdfs:comment "A purchase that a customer places." .
 *
 * ex:customerId a owl:DatatypeProperty ;
 *   rdfs:domain ex:Customer ;
 *   rdfs:range xsd:string .
 *
 * ex:orderId a owl:DatatypeProperty ;
 *   rdfs:domain ex:Order ;
 *   rdfs:range xsd:string .
 *
 * ex:placedOrder a owl:ObjectProperty ;
 *   rdfs:label "placed order" ;
 *   rdfs:domain ex:Customer ;
 *   rdfs:range ex:Order .
 * `,
 *   sourceFormat: "TURTLE",
 *   tags: {
 *     team: "analytics"
 *   }
 * };
 * const command = new CreateOntologyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:ontology/ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d",
 *   description: "Customers and the orders they place.",
 *   id: "ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d",
 *   name: "sales-analytics",
 *   updatedAt: "2026-11-02T17:45:10Z",
 *   version: "1.0.0"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateOntologyCommand extends command<CreateOntologyCommandInput, CreateOntologyCommandOutput>(
  _ep0,
  _mw0,
  "CreateOntology",
  CreateOntology$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateOntologyRequest;
      output: CreateOntologyResponse;
    };
    sdk: {
      input: CreateOntologyCommandInput;
      output: CreateOntologyCommandOutput;
    };
  };
}
