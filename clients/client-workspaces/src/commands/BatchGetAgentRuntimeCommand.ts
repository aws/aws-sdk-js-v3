// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetAgentRuntimeRequest, BatchGetAgentRuntimeResult } from "../models/models_0";
import { BatchGetAgentRuntime$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetAgentRuntimeCommand}.
 */
export interface BatchGetAgentRuntimeCommandInput extends BatchGetAgentRuntimeRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetAgentRuntimeCommand}.
 */
export interface BatchGetAgentRuntimeCommandOutput extends BatchGetAgentRuntimeResult, __MetadataBearer {}

/**
 * <p>Describes the specified agent runtimes.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, BatchGetAgentRuntimeCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, BatchGetAgentRuntimeCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // BatchGetAgentRuntimeRequest
 *   AgentRuntimeIds: [ // AgentRuntimeLookupIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetAgentRuntimeCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetAgentRuntimeResult
 * //   AgentRuntimes: [ // AgentRuntimeList // required
 * //     { // AgentRuntime
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   Errors: [ // AgentRuntimeErrorList // required
 * //     { // AgentRuntimeError
 * //       AgentRuntimeId: "STRING_VALUE", // required
 * //       ErrorCode: "NOT_FOUND", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetAgentRuntimeCommandInput - {@link BatchGetAgentRuntimeCommandInput}
 * @returns {@link BatchGetAgentRuntimeCommandOutput}
 * @see {@link BatchGetAgentRuntimeCommandInput} for command's `input` shape.
 * @see {@link BatchGetAgentRuntimeCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Getting details for an agent runtime
 * ```javascript
 * // The following example gets the name of an agent runtime.
 * const input = {
 *   AgentRuntimeIds: [
 *     "wsart-claudecode"
 *   ]
 * };
 * const command = new BatchGetAgentRuntimeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgentRuntimes: [
 *     {
 *       Id: "wsart-claudecode",
 *       Name: "Claude Code"
 *     }
 *   ],
 *   Errors:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetAgentRuntimeCommand extends command<BatchGetAgentRuntimeCommandInput, BatchGetAgentRuntimeCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetAgentRuntime",
  BatchGetAgentRuntime$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetAgentRuntimeRequest;
      output: BatchGetAgentRuntimeResult;
    };
    sdk: {
      input: BatchGetAgentRuntimeCommandInput;
      output: BatchGetAgentRuntimeCommandOutput;
    };
  };
}
