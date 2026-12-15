// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetOntologyRequest, GetOntologyResponse } from "../models/models_0";
import { GetOntology$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetOntologyCommand}.
 */
export interface GetOntologyCommandInput extends GetOntologyRequest {}
/**
 * @public
 *
 * The output of {@link GetOntologyCommand}.
 */
export interface GetOntologyCommandOutput extends GetOntologyResponse, __MetadataBearer {}

/**
 * <p>Returns an ontology's status and one of its versions.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetOntologyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetOntologyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetOntologyRequest
 *   ontologyId: "STRING_VALUE", // required
 *   version: "STRING_VALUE",
 *   sourceFormat: "TURTLE",
 * };
 * const command = new GetOntologyCommand(input);
 * const response = await client.send(command);
 * // { // GetOntologyResponse
 * //   arn: "STRING_VALUE", // required
 * //   version: "STRING_VALUE", // required
 * //   template: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"),
 * //   publishedAt: new Date("TIMESTAMP"),
 * //   name: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   derivationVersion: "STRING_VALUE",
 * //   id: "STRING_VALUE", // required
 * //   status: "DRAFT" || "PUBLISHED", // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   ontologyInductionId: "STRING_VALUE",
 * //   source: "STRING_VALUE",
 * //   sourceFormat: "TURTLE",
 * //   revisionId: "STRING_VALUE",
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
 * @param GetOntologyCommandInput - {@link GetOntologyCommandInput}
 * @returns {@link GetOntologyCommandOutput}
 * @see {@link GetOntologyCommandInput} for command's `input` shape.
 * @see {@link GetOntologyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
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
 * @example Get an ontology and its source document
 * ```javascript
 * // The following example returns the current default version of an ontology, with its Turtle source document in place of the template.
 * const input = {
 *   ontologyId: "ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d",
 *   sourceFormat: "TURTLE"
 * };
 * const command = new GetOntologyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:ontology/ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d",
 *   createdAt: "2026-11-02T17:45:10Z",
 *   derivationVersion: "owl-derivation-3",
 *   description: "Customers and the orders they place.",
 *   id: "ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d",
 *   name: "sales-analytics",
 *   publishedAt: "2026-11-02T17:45:10Z",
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
 *   status: "PUBLISHED",
 *   updatedAt: "2026-11-02T17:45:10Z",
 *   version: "1.0.0"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetOntologyCommand extends command<GetOntologyCommandInput, GetOntologyCommandOutput>(
  _ep0,
  _mw0,
  "GetOntology",
  GetOntology$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOntologyRequest;
      output: GetOntologyResponse;
    };
    sdk: {
      input: GetOntologyCommandInput;
      output: GetOntologyCommandOutput;
    };
  };
}
