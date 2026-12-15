// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCurationPoliciesRequest, ListCurationPoliciesResponse } from "../models/models_0";
import { ListCurationPolicies$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCurationPoliciesCommand}.
 */
export interface ListCurationPoliciesCommandInput extends ListCurationPoliciesRequest {}
/**
 * @public
 *
 * The output of {@link ListCurationPoliciesCommand}.
 */
export interface ListCurationPoliciesCommandOutput extends ListCurationPoliciesResponse, __MetadataBearer {}

/**
 * <p>Lists the curation policies in your account, or the ones associated with an agent context. Each item is a summary without the policy document. GetCurationPolicy returns the document. If <code>agentContextId</code> doesn't name an agent context in your account, the operation returns an empty page instead of an error.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListCurationPoliciesCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListCurationPoliciesCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListCurationPoliciesRequest
 *   agentContextId: "STRING_VALUE",
 *   status: "DRAFT" || "ACTIVE",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListCurationPoliciesCommand(input);
 * const response = await client.send(command);
 * // { // ListCurationPoliciesResponse
 * //   items: [ // CurationPolicySummaryList // required
 * //     { // CurationPolicySummary
 * //       id: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       lastPublishedVersion: "STRING_VALUE",
 * //       revisionId: "STRING_VALUE", // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       autoRejectAfterSeconds: Number("long"),
 * //       status: "DRAFT" || "ACTIVE" || "DELETED", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCurationPoliciesCommandInput - {@link ListCurationPoliciesCommandInput}
 * @returns {@link ListCurationPoliciesCommandOutput}
 * @see {@link ListCurationPoliciesCommandInput} for command's `input` shape.
 * @see {@link ListCurationPoliciesCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an internal error. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 *
 * @throws {@link ContextServiceException}
 * <p>Base exception class for all service exceptions from Context service.</p>
 *
 *
 * @example List the curation policies in your account
 * ```javascript
 * // The following example lists the curation policies in the account, one published and one still a draft.
 * const input = {
 *   maxResults: 10
 * };
 * const command = new ListCurationPoliciesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:curation-policy/pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *       autoRejectAfterSeconds: 604800,
 *       createdAt: "2026-03-10T16:20:00Z",
 *       id: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *       lastPublishedVersion: "1",
 *       name: "hold-trace-analysis-changes",
 *       revisionId: "e3a5c7b9-1d4f-4b6a-8c2e-9f0b1d3a5c7e",
 *       status: "ACTIVE",
 *       updatedAt: "2026-03-10T16:45:00Z"
 *     },
 *     {
 *       arn: "arn:aws:context:us-east-1:111122223333:curation-policy/pol-9b2d4f6a8c0e4b1d3f5a7c9e1b3d5f7a",
 *       createdAt: "2026-02-02T11:05:00Z",
 *       id: "pol-9b2d4f6a8c0e4b1d3f5a7c9e1b3d5f7a",
 *       name: "hold-ontology-changes",
 *       revisionId: "2c9b7e1a-4d3f-4a8b-b6c5-1e0f9d8c7b6a",
 *       status: "DRAFT",
 *       updatedAt: "2026-02-02T11:05:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListCurationPoliciesCommand extends command<ListCurationPoliciesCommandInput, ListCurationPoliciesCommandOutput>(
  _ep0,
  _mw0,
  "ListCurationPolicies",
  ListCurationPolicies$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCurationPoliciesRequest;
      output: ListCurationPoliciesResponse;
    };
    sdk: {
      input: ListCurationPoliciesCommandInput;
      output: ListCurationPoliciesCommandOutput;
    };
  };
}
