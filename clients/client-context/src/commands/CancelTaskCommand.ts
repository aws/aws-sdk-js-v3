// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CancelTaskRequest, CancelTaskResponse } from "../models/models_0";
import { CancelTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CancelTaskCommand}.
 */
export interface CancelTaskCommandInput extends CancelTaskRequest {}
/**
 * @public
 *
 * The output of {@link CancelTaskCommand}.
 */
export interface CancelTaskCommandOutput extends CancelTaskResponse, __MetadataBearer {}

/**
 * Cancels a task that is `PENDING` or `IN_PROGRESS`. The task moves to `CANCELLING`, and then to `CANCELLED` when it stops. AWS Context
 * keeps the change sets that the task already created. Canceling a `CANCELLED` task returns it unchanged. Canceling a `CANCELLING` task
 * returns it unchanged, unless the task's work has already stopped, in which case the cancel completes and the task is returned as
 * `CANCELLED`. Canceling a `COMPLETED` or `FAILED` task fails with `ConflictException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, CancelTaskCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, CancelTaskCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // CancelTaskRequest
 *   agentContextId: "STRING_VALUE", // required
 *   taskId: "STRING_VALUE", // required
 * };
 * const command = new CancelTaskCommand(input);
 * const response = await client.send(command);
 * // { // CancelTaskResponse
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
 * @param CancelTaskCommandInput - {@link CancelTaskCommandInput}
 * @returns {@link CancelTaskCommandOutput}
 * @see {@link CancelTaskCommandInput} for command's `input` shape.
 * @see {@link CancelTaskCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed because of an internal error. Retry the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because it exceeded a request rate quota. Wait, then retry the request.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.
 *
 * @throws {@link ContextServiceException}
 *
 * Base exception class for all service exceptions from Context service.
 *
 * @example Cancel a running task
 * ```javascript
 * // The following example cancels a verified queries import task that is in progress, which moves it to CANCELLING.
 * const input = {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   taskId: "task-2c7f5e9a1d3b4a68b4e2f0c9d8a7e153"
 * };
 * const command = new CancelTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53/task/task-2c7f5e9a1d3b4a68b4e2f0c9d8a7e153",
 *   createdAt: "2026-11-22T14:03:11Z",
 *   description: "Import verified sales queries",
 *   id: "task-2c7f5e9a1d3b4a68b4e2f0c9d8a7e153",
 *   inputConfiguration: {
 *     importVerifiedQueries: {
 *       documents: [
 *         {
 *           contentType: "SQL",
 *           name: "verified-sales-queries.sql",
 *           sizeBytes: 18432
 *         }
 *       ]
 *     }
 *   },
 *   statistics: {
 *     numberOfChangeSetsAutoApproved: 0,
 *     numberOfChangeSetsCreated: 1
 *   },
 *   status: "CANCELLING",
 *   type: "IMPORT_VERIFIED_QUERIES",
 *   updatedAt: "2026-11-22T14:05:47Z"
 * }
 * *\/
 * ```
 *
 * @example Cancel a task that has already completed, which fails with ConflictException
 * ```javascript
 * // The following example tries to cancel a task that is COMPLETED, which fails with ConflictException.
 * const input = {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   taskId: "task-6e2b9f1c4a7d4e38b5c0a9f2d7e1b364"
 * };
 * const command = new CancelTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class CancelTaskCommand extends command<CancelTaskCommandInput, CancelTaskCommandOutput>(
  _ep0,
  _mw0,
  "CancelTask",
  CancelTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CancelTaskRequest;
      output: CancelTaskResponse;
    };
    sdk: {
      input: CancelTaskCommandInput;
      output: CancelTaskCommandOutput;
    };
  };
}
