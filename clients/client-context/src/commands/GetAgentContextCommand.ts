// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAgentContextRequest, GetAgentContextResponse } from "../models/models_0";
import { GetAgentContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgentContextCommand}.
 */
export interface GetAgentContextCommandInput extends GetAgentContextRequest {}
/**
 * @public
 *
 * The output of {@link GetAgentContextCommand}.
 */
export interface GetAgentContextCommandOutput extends GetAgentContextResponse, __MetadataBearer {}

/**
 * <p>Returns an agent context's configuration and status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetAgentContextCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetAgentContextCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetAgentContextRequest
 *   agentContextId: "STRING_VALUE", // required
 * };
 * const command = new GetAgentContextCommand(input);
 * const response = await client.send(command);
 * // { // GetAgentContextResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   description: "STRING_VALUE",
 * //   status: "CREATING" || "ACTIVE" || "UPDATING" || "DELETING" || "FAILED", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   connectionMappings: [ // ConnectionMappingList
 * //     { // ConnectionMapping
 * //       connectionId: "STRING_VALUE", // required
 * //       ontologyMappings: [ // OntologyMappingList // required
 * //         { // OntologyMapping
 * //           ontologyId: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       dataFilter: { // DataFilter
 * //         filters: [ // FilterList
 * //           { // Filter
 * //             fileType: "STRING_VALUE",
 * //             excludeTags: [ // TagSet
 * //               "STRING_VALUE",
 * //             ],
 * //             includeTags: [
 * //               "STRING_VALUE",
 * //             ],
 * //             updatedAfter: new Date("TIMESTAMP"),
 * //             createdAfter: new Date("TIMESTAMP"),
 * //             maxDocumentSizeBytes: Number("long"),
 * //           },
 * //         ],
 * //       },
 * //       extractionDepth: "STRING_VALUE",
 * //       pathSegments: [ // PathSegmentList
 * //         { // PathSegment
 * //           level: "STRING_VALUE", // required
 * //           id: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       type: "GLUE_DATA_CATALOG" || "BEDROCK_KNOWLEDGE_BASE" || "DATABRICKS" || "SNOWFLAKE",
 * //     },
 * //   ],
 * //   encryptionConfig: { // EncryptionConfig
 * //     encryptionMode: "AWS_OWNED" || "CUSTOMER_MANAGED", // required
 * //     keyArn: "STRING_VALUE",
 * //   },
 * //   traceAnalysisConfig: { // TraceAnalysisConfig
 * //     status: "ENABLED" || "DISABLED",
 * //     traceAnalysisRole: "STRING_VALUE",
 * //     includeContextAgentTraces: "ENABLED" || "DISABLED",
 * //   },
 * //   workforceSignInConfig: { // WorkforceSignInConfig
 * //     status: "ENABLED" || "DISABLED",
 * //     signInUrl: "STRING_VALUE",
 * //   },
 * //   entityResolutionConfig: { // EntityResolutionConfig
 * //     status: "ENABLED" || "DISABLED",
 * //   },
 * //   mcpServerUrl: "STRING_VALUE",
 * //   trustedIdentitySources: [ // TrustedIdentitySourceList
 * //     { // TrustedIdentitySource Union: only one key present
 * //       identityStoreArn: "STRING_VALUE",
 * //       identityProviderArn: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetAgentContextCommandInput - {@link GetAgentContextCommandInput}
 * @returns {@link GetAgentContextCommandOutput}
 * @see {@link GetAgentContextCommandInput} for command's `input` shape.
 * @see {@link GetAgentContextCommandOutput} for command's `response` shape.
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
 * @example Get an agent context
 * ```javascript
 * // The following example returns the configuration and status of the agent context ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53.
 * const input = {
 *   agentContextId: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53"
 * };
 * const command = new GetAgentContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   connectionMappings: [
 *     {
 *       connectionId: "arn:aws:context:us-east-1:111122223333:connection/conn-7b1e4d9a2c6f4b08a3e5d1c9f2a6b4e7",
 *       ontologyMappings: [
 *         {
 *           ontologyId: "arn:aws:context:us-east-1::ontology/data"
 *         }
 *       ],
 *       pathSegments: [
 *         {
 *           id: "sales",
 *           level: "glueDatabase"
 *         }
 *       ],
 *       type: "GLUE_DATA_CATALOG"
 *     }
 *   ],
 *   createdAt: "2026-11-02T17:30:00Z",
 *   description: "Sales pipeline and revenue tables for the analytics agents.",
 *   encryptionConfig: {
 *     encryptionMode: "AWS_OWNED"
 *   },
 *   entityResolutionConfig: {
 *     status: "ENABLED"
 *   },
 *   id: "ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53",
 *   name: "sales-analytics",
 *   status: "ACTIVE",
 *   traceAnalysisConfig: {
 *     includeContextAgentTraces: "ENABLED",
 *     status: "DISABLED"
 *   },
 *   updatedAt: "2026-11-02T17:42:15Z",
 *   workforceSignInConfig: {
 *     status: "DISABLED"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAgentContextCommand extends command<GetAgentContextCommandInput, GetAgentContextCommandOutput>(
  _ep0,
  _mw0,
  "GetAgentContext",
  GetAgentContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAgentContextRequest;
      output: GetAgentContextResponse;
    };
    sdk: {
      input: GetAgentContextCommandInput;
      output: GetAgentContextCommandOutput;
    };
  };
}
