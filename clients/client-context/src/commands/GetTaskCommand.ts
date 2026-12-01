// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetTaskRequest, GetTaskResponse } from "../models/models_0";
import { GetTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetTaskCommand}.
 */
export interface GetTaskCommandInput extends GetTaskRequest {}
/**
 * @public
 *
 * The output of {@link GetTaskCommand}.
 */
export interface GetTaskCommandOutput extends GetTaskResponse, __MetadataBearer {}

/**
 * <p>Returns a task's configuration, status, and results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetTaskCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetTaskCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetTaskRequest
 *   agentContextId: "STRING_VALUE", // required
 *   taskId: "STRING_VALUE", // required
 * };
 * const command = new GetTaskCommand(input);
 * const response = await client.send(command);
 * // { // GetTaskResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   agentContextId: "STRING_VALUE", // required
 * //   type: "IMPORT_DATA_DICTIONARY" || "IMPORT_VERIFIED_QUERIES" || "IMPORT_ONTOLOGY", // required
 * //   status: "PENDING" || "IN_PROGRESS" || "COMPLETED" || "FAILED" || "CANCELLING" || "CANCELLED", // required
 * //   description: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   statusReasonCode: "GRAPH_NOT_ACTIVE" || "ONTOLOGY_INVALID" || "ONTOLOGY_IMPORT_UNAVAILABLE" || "ONTOLOGY_ALREADY_IMPORTED",
 * //   statusMessage: "STRING_VALUE",
 * //   statistics: { // TaskStatistics
 * //     numberOfDocumentsAnalyzed: Number("long"),
 * //     numberOfChangeSetsCreated: Number("long"),
 * //     numberOfChangeSetsAutoApproved: Number("long"),
 * //   },
 * //   inputConfiguration: { // TaskInputConfigurationSummary Union: only one key present
 * //     importDataDictionary: { // ImportDataDictionaryTaskSummary
 * //       documents: [ // TaskDocumentList // required
 * //         { // TaskDocument
 * //           name: "STRING_VALUE", // required
 * //           sizeBytes: Number("long"), // required
 * //           contentType: "CSV" || "JSON" || "YAML" || "MARKDOWN" || "SQL" || "TXT", // required
 * //         },
 * //       ],
 * //     },
 * //     importVerifiedQueries: { // ImportVerifiedQueriesTaskSummary
 * //       documents: [ // required
 * //         {
 * //           name: "STRING_VALUE", // required
 * //           sizeBytes: Number("long"), // required
 * //           contentType: "CSV" || "JSON" || "YAML" || "MARKDOWN" || "SQL" || "TXT", // required
 * //         },
 * //       ],
 * //     },
 * //     importOntology: { // ImportOntologyTaskSummary
 * //       ontologies: [ // OntologyReferenceSummaryList // required
 * //         { // OntologyReferenceSummary
 * //           ontologyArn: "STRING_VALUE", // required
 * //           ontologyVersion: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   },
 * //   outputs: [ // TaskOutputList
 * //     { // TaskOutput Union: only one key present
 * //       changeSet: { // ChangeSetReference
 * //         changeSetId: "STRING_VALUE", // required
 * //       },
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetTaskCommandInput - {@link GetTaskCommandInput}
 * @returns {@link GetTaskCommandOutput}
 * @see {@link GetTaskCommandInput} for command's `input` shape.
 * @see {@link GetTaskCommandOutput} for command's `response` shape.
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
 * @example Get a completed task
 * ```javascript
 * // The following example gets a data dictionary import task that has completed and lists the change sets that it created.
 * const input = {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   taskId: "task-6e2b9f1c4a7d4e38b5c0a9f2d7e1b364"
 * };
 * const command = new GetTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53/task/task-6e2b9f1c4a7d4e38b5c0a9f2d7e1b364",
 *   createdAt: "2026-11-20T17:42:05Z",
 *   description: "Import the sales data dictionary",
 *   id: "task-6e2b9f1c4a7d4e38b5c0a9f2d7e1b364",
 *   inputConfiguration: {
 *     importDataDictionary: {
 *       documents: [
 *         {
 *           contentType: "CSV",
 *           name: "sales-columns.csv",
 *           sizeBytes: 140
 *         }
 *       ]
 *     }
 *   },
 *   outputs: [
 *     {
 *       changeSet: {
 *         changeSetId: "cs-8a1f3d5c7e9b4f2a6c0d8e4b1a9f7c35"
 *       }
 *     },
 *     {
 *       changeSet: {
 *         changeSetId: "cs-4d9e2b7a5c1f4e83a7b6d0c3f9e2a518"
 *       }
 *     }
 *   ],
 *   statistics: {
 *     numberOfChangeSetsAutoApproved: 0,
 *     numberOfChangeSetsCreated: 2
 *   },
 *   status: "COMPLETED",
 *   type: "IMPORT_DATA_DICTIONARY",
 *   updatedAt: "2026-11-20T17:48:51Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetTaskCommand extends command<GetTaskCommandInput, GetTaskCommandOutput>(
  _ep0,
  _mw0,
  "GetTask",
  GetTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetTaskRequest;
      output: GetTaskResponse;
    };
    sdk: {
      input: GetTaskCommandInput;
      output: GetTaskCommandOutput;
    };
  };
}
