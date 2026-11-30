// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetWorkspaceEnforcedPolicyRequest, BatchGetWorkspaceEnforcedPolicyResult } from "../models/models_0";
import { BatchGetWorkspaceEnforcedPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetWorkspaceEnforcedPolicyCommand}.
 */
export interface BatchGetWorkspaceEnforcedPolicyCommandInput extends BatchGetWorkspaceEnforcedPolicyRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetWorkspaceEnforcedPolicyCommand}.
 */
export interface BatchGetWorkspaceEnforcedPolicyCommandOutput extends BatchGetWorkspaceEnforcedPolicyResult, __MetadataBearer {}

/**
 * <p>Describes the specified WorkSpace-enforced policies.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, BatchGetWorkspaceEnforcedPolicyCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, BatchGetWorkspaceEnforcedPolicyCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // BatchGetWorkspaceEnforcedPolicyRequest
 *   PolicyIds: [ // WorkspaceEnforcedPolicyLookupIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetWorkspaceEnforcedPolicyResult
 * //   Policies: [ // WorkspaceEnforcedPolicyList // required
 * //     { // WorkspaceEnforcedPolicy
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       PolicyBody: "STRING_VALUE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       Owner: "SELF" || "AMAZON", // required
 * //     },
 * //   ],
 * //   Errors: [ // WorkspaceEnforcedPolicyErrorList // required
 * //     { // WorkspaceEnforcedPolicyError
 * //       PolicyId: "STRING_VALUE", // required
 * //       ErrorCode: "NOT_FOUND", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetWorkspaceEnforcedPolicyCommandInput - {@link BatchGetWorkspaceEnforcedPolicyCommandInput}
 * @returns {@link BatchGetWorkspaceEnforcedPolicyCommandOutput}
 * @see {@link BatchGetWorkspaceEnforcedPolicyCommandInput} for command's `input` shape.
 * @see {@link BatchGetWorkspaceEnforcedPolicyCommandOutput} for command's `response` shape.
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
 * @example Example – Getting a WorkSpace-enforced policy
 * ```javascript
 * // The following example gets a WorkSpace-enforced policy, including its policy document.
 * const input = {
 *   PolicyIds: [
 *     "wsep-a1b2c3d4"
 *   ]
 * };
 * const command = new BatchGetWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Errors:   [],
 *   Policies: [
 *     {
 *       CreatedAt: "2026-11-01T17:00:00Z",
 *       Id: "wsep-a1b2c3d4",
 *       Name: "default-network",
 *       Owner: "SELF",
 *       PolicyBody: `{"disableInternetAccess":false,"deniedPaths":[]}`
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetWorkspaceEnforcedPolicyCommand extends command<BatchGetWorkspaceEnforcedPolicyCommandInput, BatchGetWorkspaceEnforcedPolicyCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetWorkspaceEnforcedPolicy",
  BatchGetWorkspaceEnforcedPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetWorkspaceEnforcedPolicyRequest;
      output: BatchGetWorkspaceEnforcedPolicyResult;
    };
    sdk: {
      input: BatchGetWorkspaceEnforcedPolicyCommandInput;
      output: BatchGetWorkspaceEnforcedPolicyCommandOutput;
    };
  };
}
