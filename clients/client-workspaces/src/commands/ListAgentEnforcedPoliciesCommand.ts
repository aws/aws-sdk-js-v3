// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAgentEnforcedPoliciesRequest, ListAgentEnforcedPoliciesResult } from "../models/models_0";
import { ListAgentEnforcedPolicies$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAgentEnforcedPoliciesCommand}.
 */
export interface ListAgentEnforcedPoliciesCommandInput extends ListAgentEnforcedPoliciesRequest {}
/**
 * @public
 *
 * The output of {@link ListAgentEnforcedPoliciesCommand}.
 */
export interface ListAgentEnforcedPoliciesCommandOutput extends ListAgentEnforcedPoliciesResult, __MetadataBearer {}

/**
 * Lists the agent-enforced policies that you can use, including policies that Amazon owns. This operation is paginated. To get the next
 * page, pass the `NextToken` from the previous response.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ListAgentEnforcedPoliciesCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ListAgentEnforcedPoliciesCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ListAgentEnforcedPoliciesRequest
 *   Owner: "SELF" || "AMAZON",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAgentEnforcedPoliciesCommand(input);
 * const response = await client.send(command);
 * // { // ListAgentEnforcedPoliciesResult
 * //   PolicySummaries: [ // AgentEnforcedPolicyListSummaryPage // required
 * //     { // AgentEnforcedPolicyListSummary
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
 * @param ListAgentEnforcedPoliciesCommandInput - {@link ListAgentEnforcedPoliciesCommandInput}
 * @returns {@link ListAgentEnforcedPoliciesCommandOutput}
 * @see {@link ListAgentEnforcedPoliciesCommandInput} for command's `input` shape.
 * @see {@link ListAgentEnforcedPoliciesCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The user is not authorized to access a resource.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled. Retry the request with exponential backoff.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Your request failed validation. Check the error message for the parameter that isn't valid.
 *
 * @throws {@link WorkSpacesServiceException}
 *
 * Base exception class for all service exceptions from WorkSpaces service.
 *
 * @example Example – Listing your agent-enforced policies
 * ```javascript
 * // The following example lists the agent-enforced policies that you created.
 * const input = {
 *   MaxResults: 10,
 *   Owner: "SELF"
 * };
 * const command = new ListAgentEnforcedPoliciesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   PolicySummaries: [
 *     {
 *       Id: "wsae-a1b2c3d4",
 *       Name: "no-user-extensions",
 *       Owner: "SELF"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAgentEnforcedPoliciesCommand extends command<ListAgentEnforcedPoliciesCommandInput, ListAgentEnforcedPoliciesCommandOutput>(
  _ep0,
  _mw0,
  "ListAgentEnforcedPolicies",
  ListAgentEnforcedPolicies$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAgentEnforcedPoliciesRequest;
      output: ListAgentEnforcedPoliciesResult;
    };
    sdk: {
      input: ListAgentEnforcedPoliciesCommandInput;
      output: ListAgentEnforcedPoliciesCommandOutput;
    };
  };
}
