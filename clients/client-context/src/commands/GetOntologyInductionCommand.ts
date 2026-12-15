// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetOntologyInductionRequest, GetOntologyInductionResponse } from "../models/models_0";
import { GetOntologyInduction$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetOntologyInductionCommand}.
 */
export interface GetOntologyInductionCommandInput extends GetOntologyInductionRequest {}
/**
 * @public
 *
 * The output of {@link GetOntologyInductionCommand}.
 */
export interface GetOntologyInductionCommandOutput extends GetOntologyInductionResponse, __MetadataBearer {}

/**
 * <p>Returns an ontology induction's status, and, once it is a draft, the ontology it created.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetOntologyInductionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetOntologyInductionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetOntologyInductionRequest
 *   ontologyInductionId: "STRING_VALUE", // required
 * };
 * const command = new GetOntologyInductionCommand(input);
 * const response = await client.send(command);
 * // { // GetOntologyInductionResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   status: "INDUCING" || "DRAFT" || "FAILED" || "CANCELLED", // required
 * //   failure: { // OntologyInductionFailure
 * //     code: "STRING_VALUE", // required
 * //     message: "STRING_VALUE", // required
 * //   },
 * //   ontologyName: "STRING_VALUE",
 * //   ontologyDescription: "STRING_VALUE",
 * //   ontologyId: "STRING_VALUE",
 * //   ontologyArn: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   seedOntologyId: "STRING_VALUE",
 * //   prompt: "STRING_VALUE",
 * //   inputConfig: { // OntologyInductionInputConfigSummary Union: only one key present
 * //     documents: [ // OntologyInductionDocumentSummaries
 * //       { // OntologyInductionDocumentSummary
 * //         name: "STRING_VALUE", // required
 * //         sizeBytes: Number("long"),
 * //         contentType: "PDF" || "TXT" || "MARKDOWN" || "CSV" || "JSON" || "YAML" || "DOC" || "DOCX" || "HTML",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param GetOntologyInductionCommandInput - {@link GetOntologyInductionCommandInput}
 * @returns {@link GetOntologyInductionCommandOutput}
 * @see {@link GetOntologyInductionCommandInput} for command's `input` shape.
 * @see {@link GetOntologyInductionCommandOutput} for command's `response` shape.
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
 * @example Get an ontology induction
 * ```javascript
 * // The following example returns an ontology induction that has finished and created a DRAFT ontology.
 * const input = {
 *   ontologyInductionId: "oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b"
 * };
 * const command = new GetOntologyInductionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:ontology-induction/oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *   createdAt: "2026-11-04T16:20:05Z",
 *   id: "oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *   inputConfig: {
 *     documents: [
 *       {
 *         contentType: "MARKDOWN",
 *         name: "catalog-overview.md",
 *         sizeBytes: 143
 *       }
 *     ]
 *   },
 *   ontologyArn: "arn:aws:context:us-east-1:111122223333:ontology/ont-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *   ontologyDescription: "Books, authors, members, and loans for a lending library.",
 *   ontologyId: "ont-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *   ontologyName: "library-catalog",
 *   prompt: "Model books, authors, library members, and loans. Give every type a stable identifier.",
 *   status: "DRAFT",
 *   updatedAt: "2026-11-04T16:23:41Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetOntologyInductionCommand extends command<GetOntologyInductionCommandInput, GetOntologyInductionCommandOutput>(
  _ep0,
  _mw0,
  "GetOntologyInduction",
  GetOntologyInduction$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOntologyInductionRequest;
      output: GetOntologyInductionResponse;
    };
    sdk: {
      input: GetOntologyInductionCommandInput;
      output: GetOntologyInductionCommandOutput;
    };
  };
}
