// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteMemoryInput, DeleteMemoryOutput } from "../models/models_0";
import { DeleteMemory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteMemoryCommand}.
 */
export interface DeleteMemoryCommandInput extends DeleteMemoryInput {}
/**
 * @public
 *
 * The output of {@link DeleteMemoryCommand}.
 */
export interface DeleteMemoryCommandOutput extends DeleteMemoryOutput, __MetadataBearer {}

/**
 * Deletes a memory, including its content and embedding. Deletion can't be undone. Searches stop returning the memory shortly after you
 * delete it.
 *
 * Deleting a memory that no longer exists returns `ResourceNotFoundException`, so the operation is not idempotent. If you retry deletes,
 * treat that error as success.
 *
 * A memory past its expiry (set from the space's `memoryExpiryDays` when the memory is written) reads as not found: the operation returns
 * `ResourceNotFoundException`, as for a memory that was already deleted.
 *
 * If the space uses a customer managed AWS KMS key, the call can also fail because of the key. It fails with `AccessDeniedException` if
 * you aren't allowed to use the key, and with `ThrottlingException` if AWS KMS throttles the request. It fails with `ValidationException`
 * if the key is disabled, pending deletion, or deleted.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchMemoryClient, DeleteMemoryCommand } from "@aws-sdk/client-opensearchmemory"; // ES Modules import
 * // const { OpenSearchMemoryClient, DeleteMemoryCommand } = require("@aws-sdk/client-opensearchmemory"); // CommonJS import
 * // import type { OpenSearchMemoryClientConfig } from "@aws-sdk/client-opensearchmemory";
 * const config = {}; // type is OpenSearchMemoryClientConfig
 * const client = new OpenSearchMemoryClient(config);
 * const input = { // DeleteMemoryInput
 *   spaceId: "STRING_VALUE", // required
 *   memoryId: "STRING_VALUE", // required
 *   actorId: "STRING_VALUE",
 *   strategyName: "STRING_VALUE",
 * };
 * const command = new DeleteMemoryCommand(input);
 * const response = await client.send(command);
 * // { // DeleteMemoryOutput
 * //   memoryId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param DeleteMemoryCommandInput - {@link DeleteMemoryCommandInput}
 * @returns {@link DeleteMemoryCommandOutput}
 * @see {@link DeleteMemoryCommandInput} for command's `input` shape.
 * @see {@link DeleteMemoryCommandOutput} for command's `response` shape.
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
export class DeleteMemoryCommand extends command<DeleteMemoryCommandInput, DeleteMemoryCommandOutput>(
  _ep0,
  _mw0,
  "DeleteMemory",
  DeleteMemory$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteMemoryInput;
      output: DeleteMemoryOutput;
    };
    sdk: {
      input: DeleteMemoryCommandInput;
      output: DeleteMemoryCommandOutput;
    };
  };
}
