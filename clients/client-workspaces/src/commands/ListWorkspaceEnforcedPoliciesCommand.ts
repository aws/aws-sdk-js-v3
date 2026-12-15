// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListWorkspaceEnforcedPoliciesRequest, ListWorkspaceEnforcedPoliciesResult } from "../models/models_0";
import { ListWorkspaceEnforcedPolicies$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListWorkspaceEnforcedPoliciesCommand}.
 */
export interface ListWorkspaceEnforcedPoliciesCommandInput extends ListWorkspaceEnforcedPoliciesRequest {}
/**
 * @public
 *
 * The output of {@link ListWorkspaceEnforcedPoliciesCommand}.
 */
export interface ListWorkspaceEnforcedPoliciesCommandOutput extends ListWorkspaceEnforcedPoliciesResult, __MetadataBearer {}

/**
 * <p>Lists the WorkSpace-enforced policies that you can use, including policies that Amazon owns. This operation is paginated. To get the next page, pass the <code>NextToken</code> from the previous response.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ListWorkspaceEnforcedPoliciesCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ListWorkspaceEnforcedPoliciesCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ListWorkspaceEnforcedPoliciesRequest
 *   Owner: "SELF" || "AMAZON",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListWorkspaceEnforcedPoliciesCommand(input);
 * const response = await client.send(command);
 * // { // ListWorkspaceEnforcedPoliciesResult
 * //   PolicySummaries: [ // WorkspaceEnforcedPolicyListSummaryPage // required
 * //     { // WorkspaceEnforcedPolicyListSummary
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Owner: "SELF" || "AMAZON", // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListWorkspaceEnforcedPoliciesCommandInput - {@link ListWorkspaceEnforcedPoliciesCommandInput}
 * @returns {@link ListWorkspaceEnforcedPoliciesCommandOutput}
 * @see {@link ListWorkspaceEnforcedPoliciesCommandInput} for command's `input` shape.
 * @see {@link ListWorkspaceEnforcedPoliciesCommandOutput} for command's `response` shape.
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
 * @example Example – Listing your WorkSpace-enforced policies
 * ```javascript
 * // The following example lists the WorkSpace-enforced policies that you created.
 * const input = {
 *   MaxResults: 10,
 *   Owner: "SELF"
 * };
 * const command = new ListWorkspaceEnforcedPoliciesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   PolicySummaries: [
 *     {
 *       Id: "wsep-a1b2c3d4",
 *       Name: "default-network",
 *       Owner: "SELF"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListWorkspaceEnforcedPoliciesCommand extends command<ListWorkspaceEnforcedPoliciesCommandInput, ListWorkspaceEnforcedPoliciesCommandOutput>(
  _ep0,
  _mw0,
  "ListWorkspaceEnforcedPolicies",
  ListWorkspaceEnforcedPolicies$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListWorkspaceEnforcedPoliciesRequest;
      output: ListWorkspaceEnforcedPoliciesResult;
    };
    sdk: {
      input: ListWorkspaceEnforcedPoliciesCommandInput;
      output: ListWorkspaceEnforcedPoliciesCommandOutput;
    };
  };
}
