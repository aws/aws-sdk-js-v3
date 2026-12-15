// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetAgentEnforcedPolicyRequest, BatchGetAgentEnforcedPolicyResult } from "../models/models_0";
import { BatchGetAgentEnforcedPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetAgentEnforcedPolicyCommand}.
 */
export interface BatchGetAgentEnforcedPolicyCommandInput extends BatchGetAgentEnforcedPolicyRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetAgentEnforcedPolicyCommand}.
 */
export interface BatchGetAgentEnforcedPolicyCommandOutput extends BatchGetAgentEnforcedPolicyResult, __MetadataBearer {}

/**
 * <p>Describes the specified agent-enforced policies.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, BatchGetAgentEnforcedPolicyCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, BatchGetAgentEnforcedPolicyCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // BatchGetAgentEnforcedPolicyRequest
 *   PolicyIds: [ // AgentEnforcedPolicyLookupIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetAgentEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetAgentEnforcedPolicyResult
 * //   Policies: [ // AgentEnforcedPolicyList // required
 * //     { // AgentEnforcedPolicy
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       PolicyBody: "STRING_VALUE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       Owner: "SELF" || "AMAZON", // required
 * //     },
 * //   ],
 * //   Errors: [ // AgentEnforcedPolicyErrorList // required
 * //     { // AgentEnforcedPolicyError
 * //       PolicyId: "STRING_VALUE", // required
 * //       ErrorCode: "NOT_FOUND", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetAgentEnforcedPolicyCommandInput - {@link BatchGetAgentEnforcedPolicyCommandInput}
 * @returns {@link BatchGetAgentEnforcedPolicyCommandOutput}
 * @see {@link BatchGetAgentEnforcedPolicyCommandInput} for command's `input` shape.
 * @see {@link BatchGetAgentEnforcedPolicyCommandOutput} for command's `response` shape.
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
 * @example Example – Getting an agent-enforced policy
 * ```javascript
 * // The following example gets an agent-enforced policy, including its policy document.
 * const input = {
 *   PolicyIds: [
 *     "wsae-a1b2c3d4"
 *   ]
 * };
 * const command = new BatchGetAgentEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Errors:   [],
 *   Policies: [
 *     {
 *       CreatedAt: "2026-11-01T17:00:00Z",
 *       Id: "wsae-a1b2c3d4",
 *       Name: "no-user-extensions",
 *       Owner: "SELF",
 *       PolicyBody: `{"allowUserExtensions":false}`
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetAgentEnforcedPolicyCommand extends command<BatchGetAgentEnforcedPolicyCommandInput, BatchGetAgentEnforcedPolicyCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetAgentEnforcedPolicy",
  BatchGetAgentEnforcedPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetAgentEnforcedPolicyRequest;
      output: BatchGetAgentEnforcedPolicyResult;
    };
    sdk: {
      input: BatchGetAgentEnforcedPolicyCommandInput;
      output: BatchGetAgentEnforcedPolicyCommandOutput;
    };
  };
}
