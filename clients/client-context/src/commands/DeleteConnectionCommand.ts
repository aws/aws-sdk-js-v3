// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteConnectionRequest, DeleteConnectionResponse } from "../models/models_0";
import { DeleteConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteConnectionCommand}.
 */
export interface DeleteConnectionCommandInput extends DeleteConnectionRequest {}
/**
 * @public
 *
 * The output of {@link DeleteConnectionCommand}.
 */
export interface DeleteConnectionCommandOutput extends DeleteConnectionResponse, __MetadataBearer {}

/**
 * Deletes a connection. While any agent context still uses the connection, the request fails with `ConflictException`. Remove the
 * connection from each agent context with UpdateAgentContext, and wait until AWS Context has removed the connection's data from the agent
 * context, before you retry. For a `DATABRICKS` or `SNOWFLAKE` connection, `deletionMode` specifies whether AWS Context also deletes the
 * AWS Glue connection. If the connection stays `DELETING`, call DeleteConnection again to finish the cleanup. Deleting a connection that
 * doesn't exist or is already being deleted succeeds, so you can safely retry.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, DeleteConnectionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, DeleteConnectionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // DeleteConnectionRequest
 *   connectionId: "STRING_VALUE", // required
 *   deletionMode: "RETAIN" || "DELETE",
 * };
 * const command = new DeleteConnectionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteConnectionCommandInput - {@link DeleteConnectionCommandInput}
 * @returns {@link DeleteConnectionCommandOutput}
 * @see {@link DeleteConnectionCommandInput} for command's `input` shape.
 * @see {@link DeleteConnectionCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.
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
 * @example Delete a connection
 * ```javascript
 * // The following example deletes the connection conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b, which no agent context uses.
 * const input = {
 *   connectionId: "conn-e5f6a7b8c9d04e1f8a2b3c4d5e6f7a8b"
 * };
 * const command = new DeleteConnectionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteConnectionCommand extends command<DeleteConnectionCommandInput, DeleteConnectionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteConnection",
  DeleteConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteConnectionRequest;
      output: {};
    };
    sdk: {
      input: DeleteConnectionCommandInput;
      output: DeleteConnectionCommandOutput;
    };
  };
}
