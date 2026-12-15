// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateMemoryInput, UpdateMemoryOutput } from "../models/models_0";
import { UpdateMemory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateMemoryCommand}.
 */
export interface UpdateMemoryCommandInput extends UpdateMemoryInput {}
/**
 * @public
 *
 * The output of {@link UpdateMemoryCommand}.
 */
export interface UpdateMemoryCommandOutput extends UpdateMemoryOutput, __MetadataBearer {}

/**
 * Updates a memory in place. Supply only the fields to change. Omitted fields keep their stored values. A request must supply `content`
 * or `metadata`, or it fails with `ValidationException`. Supplying `content` re-embeds the memory. A change to metadata alone doesn't.
 *
 * The memory keeps its `memoryId` across updates. Shortly after an update, searches stop returning the previous content.
 *
 * `memoryType` can't be changed. To change it, delete the memory and create a new one.
 *
 * A memory past its expiry (set from the space's `memoryExpiryDays` when the memory is written) reads as not found: the operation fails
 * with `ResourceNotFoundException` and changes nothing. An update does not move the expiry.
 *
 * Concurrent updates to one memory are last-writer-wins. There is no version check. To avoid lost updates, serialize your updates to a
 * memory.
 *
 * If you supply `content` and the request would exceed the service's rate for embedding requests, it fails with `ThrottlingException`.
 * Retry with exponential backoff.
 *
 * If the space uses a customer managed AWS KMS key, the call can also fail because of the key. It fails with `AccessDeniedException` if
 * you aren't allowed to use the key, and with `ThrottlingException` if AWS KMS throttles the request. It fails with `ValidationException`
 * if the key is disabled, pending deletion, or deleted.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchMemoryClient, UpdateMemoryCommand } from "@aws-sdk/client-opensearchmemory"; // ES Modules import
 * // const { OpenSearchMemoryClient, UpdateMemoryCommand } = require("@aws-sdk/client-opensearchmemory"); // CommonJS import
 * // import type { OpenSearchMemoryClientConfig } from "@aws-sdk/client-opensearchmemory";
 * const config = {}; // type is OpenSearchMemoryClientConfig
 * const client = new OpenSearchMemoryClient(config);
 * const input = { // UpdateMemoryInput
 *   spaceId: "STRING_VALUE", // required
 *   memoryId: "STRING_VALUE", // required
 *   content: "STRING_VALUE",
 *   metadata: { // MetadataMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   metadataMode: "REPLACE" || "MERGE",
 *   actorId: "STRING_VALUE",
 *   strategyName: "STRING_VALUE",
 * };
 * const command = new UpdateMemoryCommand(input);
 * const response = await client.send(command);
 * // { // UpdateMemoryOutput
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
 * @param UpdateMemoryCommandInput - {@link UpdateMemoryCommandInput}
 * @returns {@link UpdateMemoryCommandOutput}
 * @see {@link UpdateMemoryCommandInput} for command's `input` shape.
 * @see {@link UpdateMemoryCommandOutput} for command's `response` shape.
 * @see {@link OpenSearchMemoryClientResolvedConfig | config} for OpenSearchMemoryClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient access to perform this operation. To use this operation, you must have AWS Identity and Access Management
 * (IAM) permissions for the operation, and on the resource it acts on. If the space uses a customer managed AWS Key Management Service
 * (AWS KMS) key, you must also have permission to use the key.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. For example, the space is being created, updated, or deleted, a space
 * with the same name already exists, or you reused a client token with different parameters. Wait for the space to finish being created,
 * updated, or deleted, or use a different name or client token, and then retry.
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
export class UpdateMemoryCommand extends command<UpdateMemoryCommandInput, UpdateMemoryCommandOutput>(
  _ep0,
  _mw0,
  "UpdateMemory",
  UpdateMemory$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateMemoryInput;
      output: UpdateMemoryOutput;
    };
    sdk: {
      input: UpdateMemoryCommandInput;
      output: UpdateMemoryCommandOutput;
    };
  };
}
