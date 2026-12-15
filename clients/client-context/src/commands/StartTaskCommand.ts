// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartTaskRequest, StartTaskResponse } from "../models/models_0";
import { StartTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartTaskCommand}.
 */
export interface StartTaskCommandInput extends StartTaskRequest {}
/**
 * @public
 *
 * The output of {@link StartTaskCommand}.
 */
export interface StartTaskCommandOutput extends StartTaskResponse, __MetadataBearer {}

/**
 * <p>Starts a task that imports a data dictionary, verified queries, or ontologies into an agent context. The task runs asynchronously and records the changes it makes as change sets. GetTask returns its status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, StartTaskCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, StartTaskCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // StartTaskRequest
 *   agentContextId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   inputConfiguration: { // TaskInputConfiguration Union: only one key present
 *     importDataDictionary: { // ImportDataDictionaryTaskConfiguration
 *       documents: [ // InputDocumentList // required
 *         { // InputDocument
 *           name: "STRING_VALUE", // required
 *           contentType: "CSV" || "JSON" || "YAML" || "MARKDOWN" || "SQL" || "TXT", // required
 *           content: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")           // required
 *         },
 *       ],
 *     },
 *     importVerifiedQueries: { // ImportVerifiedQueriesTaskConfiguration
 *       documents: [ // required
 *         {
 *           name: "STRING_VALUE", // required
 *           contentType: "CSV" || "JSON" || "YAML" || "MARKDOWN" || "SQL" || "TXT", // required
 *           content: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")           // required
 *         },
 *       ],
 *     },
 *     importOntology: { // ImportOntologyTaskConfiguration
 *       ontologies: [ // OntologyReferenceList // required
 *         { // OntologyReference
 *           ontologyId: "STRING_VALUE", // required
 *           ontologyVersion: "STRING_VALUE",
 *         },
 *       ],
 *     },
 *   },
 *   accessControlConfig: { // AccessControlConfig
 *     accessControlList: [ // AccessControlList
 *       { // AccessControlEntry
 *         access: "ALLOW" || "DENY", // required
 *         principalId: "STRING_VALUE", // required
 *         principalType: "USER" || "GROUP",
 *       },
 *     ],
 *   },
 * };
 * const command = new StartTaskCommand(input);
 * const response = await client.send(command);
 * // { // StartTaskResponse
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
 * @param StartTaskCommandInput - {@link StartTaskCommandInput}
 * @returns {@link StartTaskCommandOutput}
 * @see {@link StartTaskCommandInput} for command's `input` shape.
 * @see {@link StartTaskCommandOutput} for command's `response` shape.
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
 * @example Import a data dictionary into an agent context
 * ```javascript
 * // The following example starts a task that imports a CSV data dictionary that describes the columns of a sales table.
 * const input = {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   clientToken: "3c8f1a2e-6b4d-4f9a-8e2c-1d7b5a9f0e64",
 *   description: "Import the sales data dictionary",
 *   inputConfiguration: {
 *     importDataDictionary: {
 *       documents: [
 *         {
 *           content: "Y29sdW1uLHRhYmxlLGRlc2NyaXB0aW9uCm9yZGVyX3RvdGFsLHNhbGVzLm9yZGVycyxPcmRlciBhbW91bnQgaW4gVVNEIGFmdGVyIGRpc2NvdW50cwpyZWdpb25fY29kZSxzYWxlcy5vcmRlcnMsVHdvLWxldHRlciBzYWxlcyByZWdpb24gY29kZQo=",
 *           contentType: "CSV",
 *           name: "sales-columns.csv"
 *         }
 *       ]
 *     }
 *   }
 * };
 * const command = new StartTaskCommand(input);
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
 *   status: "PENDING",
 *   type: "IMPORT_DATA_DICTIONARY",
 *   updatedAt: "2026-11-20T17:42:05Z"
 * }
 * *\/
 * ```
 *
 * @example Import an ontology into an agent context
 * ```javascript
 * // The following example starts a task that imports version 1.2.0 of an ontology into an agent context.
 * const input = {
 *   accessControlConfig: {
 *     accessControlList: [
 *       {
 *         access: "ALLOW",
 *         principalId: "*"
 *       }
 *     ]
 *   },
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   inputConfiguration: {
 *     importOntology: {
 *       ontologies: [
 *         {
 *           ontologyId: "ont-5b8e1f4a9c2d4e7fb3a6c0d9e8f1a274",
 *           ontologyVersion: "1.2.0"
 *         }
 *       ]
 *     }
 *   }
 * };
 * const command = new StartTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53/task/task-91d4a7e2c3b84f6a9e1d5c7b2a8f0e46",
 *   createdAt: "2026-11-21T09:15:30Z",
 *   id: "task-91d4a7e2c3b84f6a9e1d5c7b2a8f0e46",
 *   inputConfiguration: {
 *     importOntology: {
 *       ontologies: [
 *         {
 *           ontologyArn: "arn:aws:context:us-east-1:111122223333:ontology/ont-5b8e1f4a9c2d4e7fb3a6c0d9e8f1a274",
 *           ontologyVersion: "1.2.0"
 *         }
 *       ]
 *     }
 *   },
 *   status: "PENDING",
 *   type: "IMPORT_ONTOLOGY",
 *   updatedAt: "2026-11-21T09:15:30Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartTaskCommand extends command<StartTaskCommandInput, StartTaskCommandOutput>(
  _ep0,
  _mw0,
  "StartTask",
  StartTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartTaskRequest;
      output: StartTaskResponse;
    };
    sdk: {
      input: StartTaskCommandInput;
      output: StartTaskCommandOutput;
    };
  };
}
