// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetMemoryInput, GetMemoryOutput } from "../models/models_0";
import { GetMemory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetMemoryCommand}.
 */
export interface GetMemoryCommandInput extends GetMemoryInput {}
/**
 * @public
 *
 * The output of {@link GetMemoryCommand}.
 */
export interface GetMemoryCommandOutput extends GetMemoryOutput, __MetadataBearer {}

/**
 * Gets a memory by ID, as returned by `SearchMemories` or `ListMemories`. A memory that doesn't exist returns
 * `ResourceNotFoundException`. Unlike `SearchMemories`, this operation also returns memories that consolidation has superseded.
 *
 * A memory past its expiry (set from the space's `memoryExpiryDays` when the memory is written) reads as not found:
 * `ResourceNotFoundException`, the same answer as for an ID that does not exist.
 *
 * If the space uses a customer managed AWS KMS key, the call can also fail because of the key. It fails with `AccessDeniedException` if
 * you aren't allowed to use the key, and with `ThrottlingException` if AWS KMS throttles the request. It fails with `ValidationException`
 * if the key is disabled, pending deletion, or deleted.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchMemoryClient, GetMemoryCommand } from "@aws-sdk/client-opensearchmemory"; // ES Modules import
 * // const { OpenSearchMemoryClient, GetMemoryCommand } = require("@aws-sdk/client-opensearchmemory"); // CommonJS import
 * // import type { OpenSearchMemoryClientConfig } from "@aws-sdk/client-opensearchmemory";
 * const config = {}; // type is OpenSearchMemoryClientConfig
 * const client = new OpenSearchMemoryClient(config);
 * const input = { // GetMemoryInput
 *   spaceId: "STRING_VALUE", // required
 *   memoryId: "STRING_VALUE", // required
 *   actorId: "STRING_VALUE",
 *   strategyName: "STRING_VALUE",
 * };
 * const command = new GetMemoryCommand(input);
 * const response = await client.send(command);
 * // { // GetMemoryOutput
 * //   memory: { // Memory
 * //     memoryId: "STRING_VALUE", // required
 * //     memoryType: "SEMANTIC" || "SUMMARY" || "CUSTOM", // required
 * //     strategyName: "STRING_VALUE",
 * //     content: "STRING_VALUE", // required
 * //     systemMetadata: { // SystemMetadata
 * //       actorId: "STRING_VALUE",
 * //       sessionId: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //     },
 * //     metadata: { // MetadataMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetMemoryCommandInput - {@link GetMemoryCommandInput}
 * @returns {@link GetMemoryCommandOutput}
 * @see {@link GetMemoryCommandInput} for command's `input` shape.
 * @see {@link GetMemoryCommandOutput} for command's `response` shape.
 * @see {@link OpenSearchMemoryClientResolvedConfig | config} for OpenSearchMemoryClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient access to perform this operation. To use this operation, you must have AWS Identity and Access Management
 * (IAM) permissions for the operation, and on the resource it acts on. If the space uses a customer managed AWS Key Management Service
 * (AWS KMS) key, you must also have permission to use the key.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The service couldn't process the request because of an internal error. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource doesn't exist. Check the IDs in the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The service throttled the request. Retry the request with exponential backoff.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. The `reason`, `message`, and `fieldList` members describe the problem. Fix the request, and then try again.
 *
 * @throws {@link OpenSearchMemoryServiceException}
 *
 * Base exception class for all service exceptions from OpenSearchMemory service.
 *
 * @public
 */
export class GetMemoryCommand extends command<GetMemoryCommandInput, GetMemoryCommandOutput>(
  _ep0,
  _mw0,
  "GetMemory",
  GetMemory$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetMemoryInput;
      output: GetMemoryOutput;
    };
    sdk: {
      input: GetMemoryCommandInput;
      output: GetMemoryCommandOutput;
    };
  };
}
