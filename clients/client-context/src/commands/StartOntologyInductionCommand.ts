// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartOntologyInductionRequest, StartOntologyInductionResponse } from "../models/models_0";
import { StartOntologyInduction$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartOntologyInductionCommand}.
 */
export interface StartOntologyInductionCommandInput extends StartOntologyInductionRequest {}
/**
 * @public
 *
 * The output of {@link StartOntologyInductionCommand}.
 */
export interface StartOntologyInductionCommandOutput extends StartOntologyInductionResponse, __MetadataBearer {}

/**
 * <p>Starts an ontology induction, which induces a draft ontology from the documents that you provide. The induction runs asynchronously. To get its status, call GetOntologyInduction. When the induction's status is <code>DRAFT</code>, AWS Context has created the ontology as a <code>DRAFT</code>: GetOntologyInduction returns the ontology's ID, and GetOntology returns the draft. To publish the draft, use the AWS Context console. Because AWS Context creates the ontology on your behalf, you need <code>context:CreateOntology</code> permission in addition to <code>context:StartOntologyInduction</code>. If you specify tags, you also need <code>context:TagResource</code> permission.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, StartOntologyInductionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, StartOntologyInductionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // StartOntologyInductionRequest
 *   clientToken: "STRING_VALUE",
 *   ontologyName: "STRING_VALUE", // required
 *   ontologyDescription: "STRING_VALUE",
 *   inputConfig: { // OntologyInductionInputConfig Union: only one key present
 *     documents: [ // OntologyInductionDocuments
 *       { // OntologyInductionDocument
 *         name: "STRING_VALUE", // required
 *         contentType: "PDF" || "TXT" || "MARKDOWN" || "CSV" || "JSON" || "YAML" || "DOC" || "DOCX" || "HTML", // required
 *         content: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")         // required
 *       },
 *     ],
 *   },
 *   seedOntologyId: "STRING_VALUE",
 *   prompt: "STRING_VALUE",
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   ontologyTags: {
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new StartOntologyInductionCommand(input);
 * const response = await client.send(command);
 * // { // StartOntologyInductionResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   status: "INDUCING" || "DRAFT" || "FAILED" || "CANCELLED", // required
 * // };
 *
 * ```
 *
 * @param StartOntologyInductionCommandInput - {@link StartOntologyInductionCommandInput}
 * @returns {@link StartOntologyInductionCommandOutput}
 * @see {@link StartOntologyInductionCommandInput} for command's `input` shape.
 * @see {@link StartOntologyInductionCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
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
 * @example Start an ontology induction
 * ```javascript
 * // The following example starts an ontology induction from one Markdown document; the induction runs asynchronously and creates a DRAFT ontology when it finishes.
 * const input = {
 *   clientToken: "8b0e6d4c-2a1f-4c3e-9d7b-5a6f7e8d9c0b",
 *   inputConfig: {
 *     documents: [
 *       {
 *         content: "IyBMaWJyYXJ5IGNhdGFsb2cKCkVhY2ggYm9vayBoYXMgYW4gSVNCTiwgYSB0aXRsZSwgYW5kIG9uZSBvciBtb3JlIGF1dGhvcnMuIE1lbWJlcnMgYm9ycm93IGNvcGllcyBvZiBib29rcyB0aHJvdWdoIGxvYW5zIHRoYXQgaGF2ZSBhIGR1ZSBkYXRlLgo=",
 *         contentType: "MARKDOWN",
 *         name: "catalog-overview.md"
 *       }
 *     ]
 *   },
 *   ontologyDescription: "Books, authors, members, and loans for a lending library.",
 *   ontologyName: "library-catalog",
 *   prompt: "Model books, authors, library members, and loans. Give every type a stable identifier."
 * };
 * const command = new StartOntologyInductionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:ontology-induction/oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *   id: "oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b",
 *   status: "INDUCING"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartOntologyInductionCommand extends command<StartOntologyInductionCommandInput, StartOntologyInductionCommandOutput>(
  _ep0,
  _mw0,
  "StartOntologyInduction",
  StartOntologyInduction$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartOntologyInductionRequest;
      output: StartOntologyInductionResponse;
    };
    sdk: {
      input: StartOntologyInductionCommandInput;
      output: StartOntologyInductionCommandOutput;
    };
  };
}
