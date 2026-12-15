// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateWorkspaceEnforcedPolicyRequest, CreateWorkspaceEnforcedPolicyResult } from "../models/models_0";
import { CreateWorkspaceEnforcedPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateWorkspaceEnforcedPolicyCommand}.
 */
export interface CreateWorkspaceEnforcedPolicyCommandInput extends CreateWorkspaceEnforcedPolicyRequest {}
/**
 * @public
 *
 * The output of {@link CreateWorkspaceEnforcedPolicyCommand}.
 */
export interface CreateWorkspaceEnforcedPolicyCommandOutput extends CreateWorkspaceEnforcedPolicyResult, __MetadataBearer {}

/**
 * <p>Creates a WorkSpace-enforced policy, which the WorkSpace applies. The name must be unique among the WorkSpace-enforced policies in your account. If it isn't, the operation returns <code>ConflictException</code>, and its <code>ResourceId</code> identifies the existing policy. If your account would exceed its maximum number of WorkSpace-enforced policies, the operation returns <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, CreateWorkspaceEnforcedPolicyCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, CreateWorkspaceEnforcedPolicyCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // CreateWorkspaceEnforcedPolicyRequest
 *   ClientToken: "STRING_VALUE",
 *   Name: "STRING_VALUE", // required
 *   PolicyBody: "STRING_VALUE", // required
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new CreateWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * // { // CreateWorkspaceEnforcedPolicyResult
 * //   PolicySummary: { // WorkspaceEnforcedPolicySummary
 * //     Id: "STRING_VALUE", // required
 * //     Name: "STRING_VALUE", // required
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     Owner: "SELF" || "AMAZON", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateWorkspaceEnforcedPolicyCommandInput - {@link CreateWorkspaceEnforcedPolicyCommandInput}
 * @returns {@link CreateWorkspaceEnforcedPolicyCommandOutput}
 * @see {@link CreateWorkspaceEnforcedPolicyCommandInput} for command's `input` shape.
 * @see {@link CreateWorkspaceEnforcedPolicyCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Request a quota increase or reduce the number of resources in your request.</p>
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
 * @example Example – Creating a WorkSpace-enforced policy
 * ```javascript
 * // The following example creates a WorkSpace-enforced policy that keeps internet access on.
 * const input = {
 *   ClientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   Name: "default-network",
 *   PolicyBody: `{"disableInternetAccess":false,"deniedPaths":[]}`
 * };
 * const command = new CreateWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   PolicySummary: {
 *     CreatedAt: "2026-11-01T17:00:00Z",
 *     Id: "wsep-a1b2c3d4",
 *     Name: "default-network",
 *     Owner: "SELF"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateWorkspaceEnforcedPolicyCommand extends command<CreateWorkspaceEnforcedPolicyCommandInput, CreateWorkspaceEnforcedPolicyCommandOutput>(
  _ep0,
  _mw0,
  "CreateWorkspaceEnforcedPolicy",
  CreateWorkspaceEnforcedPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateWorkspaceEnforcedPolicyRequest;
      output: CreateWorkspaceEnforcedPolicyResult;
    };
    sdk: {
      input: CreateWorkspaceEnforcedPolicyCommandInput;
      output: CreateWorkspaceEnforcedPolicyCommandOutput;
    };
  };
}
