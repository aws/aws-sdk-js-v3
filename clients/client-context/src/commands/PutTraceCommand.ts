// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutTraceRequest, PutTraceResponse } from "../models/models_0";
import { PutTrace$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutTraceCommand}.
 */
export interface PutTraceCommandInput extends PutTraceRequest {}
/**
 * @public
 *
 * The output of {@link PutTraceCommand}.
 */
export interface PutTraceCommandOutput extends PutTraceResponse, __MetadataBearer {}

/**
 * Submits an agent's execution traces so that AWS Context can extract reusable knowledge and skills from them. Call it when an agent
 * finishes a task or session that is worth learning from. In `agentContextArns`, name the agent contexts that the traces are about. AWS
 * Context analyzes the traces for each of them.
 *
 * Each `traceDocuments` entry is one raw trace document in the trace schema that `format` selects. You can send 1–100 documents per call.
 * Each document can be up to 5 MiB before encoding. If you use an AWS SDK, pass each document's raw bytes. If you call PutTrace through
 * the agent context's MCP server or another JSON client, send each document as a base64-encoded string. To send a larger trace, split it
 * across calls that share a `sessionId`.
 *
 * `sessionId` groups related calls into one session. If you omit it, AWS Context generates one and returns it in the response so that you
 * can reuse it.
 *
 * Each agent context can hold up to 100,000 trace documents. If a request would exceed this quota, it fails with
 * `ServiceQuotaExceededException`, and AWS Context stores no documents. If a request fails for any other reason, AWS Context might have
 * stored some of its documents. To store the rest without duplicates, retry with the same `clientToken`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, PutTraceCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, PutTraceCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // PutTraceRequest
 *   sessionId: "STRING_VALUE",
 *   clientToken: "STRING_VALUE",
 *   format: "OTEL" || "ANTHROPIC" || "BEDROCK_CONVERSE" || "KIRO", // required
 *   traceDocuments: [ // TraceDocumentList // required
 *     new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")
 *   ],
 *   agentContextArns: [ // AgentContextOnlyArnList // required
 *     "STRING_VALUE",
 *   ],
 *   traceMetadata: { // TraceMetadata
 *     "<keys>": "STRING_VALUE",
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
 * const command = new PutTraceCommand(input);
 * const response = await client.send(command);
 * // { // PutTraceResponse
 * //   sessionId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param PutTraceCommandInput - {@link PutTraceCommandInput}
 * @returns {@link PutTraceCommandOutput}
 * @see {@link PutTraceCommandInput} for command's `input` shape.
 * @see {@link PutTraceCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota. Check the quota that `quotaCode` names, reduce your usage, and then retry the request.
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
 * @example Submit agent traces for analysis
 * ```javascript
 * // The following example submits two Amazon Bedrock Converse messages from one agent session so that AWS Context can learn from them.
 * const input = {
 *   accessControlConfig: {
 *     accessControlList: [
 *       {
 *         access: "ALLOW",
 *         principalId: "*"
 *       }
 *     ]
 *   },
 *   agentContextArns: [
 *     "arn:aws:context:us-east-1:111122223333:agent-context/ac-3f9c2e7a1b8d4c56a0e4f7b29d1c8e53"
 *   ],
 *   clientToken: "9e4b2d7c-1a5f-4c38-b6e0-2f8d3a7c1b95",
 *   format: "BEDROCK_CONVERSE",
 *   sessionId: "sales-analytics-session-0142",
 *   traceDocuments: [
 *     "eyJyb2xlIjoidXNlciIsImNvbnRlbnQiOlt7InRleHQiOiJXaGF0IHdlcmUgdG90YWwgc2FsZXMgaW4gdGhlIFdlc3QgcmVnaW9uIGxhc3QgcXVhcnRlcj8ifV19",
 *     "eyJyb2xlIjoiYXNzaXN0YW50IiwiY29udGVudCI6W3sidGV4dCI6IlRvdGFsIHNhbGVzIGluIHRoZSBXZXN0IHJlZ2lvbiBmb3IgUTMgMjAyNiB3ZXJlIDQuMiBtaWxsaW9uIFVTRCwgZnJvbSBzYWxlcy5vcmRlcnMgZmlsdGVyZWQgb24gcmVnaW9uX2NvZGUgV0UuIn1dfQ=="
 *   ],
 *   traceMetadata: {
 *     agentName: "sales-analytics-agent",
 *     agentVersion: "1.4.0"
 *   }
 * };
 * const command = new PutTraceCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   sessionId: "sales-analytics-session-0142"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PutTraceCommand extends command<PutTraceCommandInput, PutTraceCommandOutput>(
  _ep0,
  _mw0,
  "PutTrace",
  PutTrace$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutTraceRequest;
      output: PutTraceResponse;
    };
    sdk: {
      input: PutTraceCommandInput;
      output: PutTraceCommandOutput;
    };
  };
}
