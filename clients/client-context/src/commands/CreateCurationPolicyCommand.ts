// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCurationPolicyRequest, CreateCurationPolicyResponse } from "../models/models_0";
import { CreateCurationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCurationPolicyCommand}.
 */
export interface CreateCurationPolicyCommandInput extends CreateCurationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link CreateCurationPolicyCommand}.
 */
export interface CreateCurationPolicyCommandOutput extends CreateCurationPolicyResponse, __MetadataBearer {}

/**
 * <p>Creates a curation policy, which decides which changes to an agent context are held for review as curation proposals instead of applied automatically. The policy starts as an unpublished draft. The agent contexts associated with it enforce it once CreateCurationPolicyVersion publishes it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, CreateCurationPolicyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, CreateCurationPolicyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // CreateCurationPolicyRequest
 *   clientToken: "STRING_VALUE",
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   policyDocument: "STRING_VALUE", // required
 *   autoRejectAfterSeconds: Number("long"),
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * // { // CreateCurationPolicyResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   lastPublishedVersion: "STRING_VALUE",
 * //   revisionId: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   autoRejectAfterSeconds: Number("long"),
 * //   description: "STRING_VALUE",
 * //   policyDocument: "STRING_VALUE", // required
 * //   status: "DRAFT" || "ACTIVE" || "DELETED", // required
 * // };
 *
 * ```
 *
 * @param CreateCurationPolicyCommandInput - {@link CreateCurationPolicyCommandInput}
 * @returns {@link CreateCurationPolicyCommandOutput}
 * @see {@link CreateCurationPolicyCommandInput} for command's `input` shape.
 * @see {@link CreateCurationPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Check the quota that <code>quotaCode</code> names, reduce your usage, and then retry the request.</p>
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
 * @example Create a curation policy
 * ```javascript
 * // The following example creates a curation policy that holds change sets that trace analysis generates for review, and rejects a held proposal after 7 days without a decision.
 * const input = {
 *   autoRejectAfterSeconds: 604800,
 *   description: "Holds changes that trace analysis generates for review before they are applied.",
 *   name: "hold-trace-analysis-changes",
 *   policyDocument: `forbid (
 *     principal,
 *     action == AWS::Context::Action::"PublishChangeSet",
 *     resource is AWS::Context::ChangeSet
 * )
 * when { resource has generatedBy && resource.generatedBy == AWS::Context::Activity::"TRACE_ANALYSIS" };`,
 *   tags: {
 *     team: "sales-analytics"
 *   }
 * };
 * const command = new CreateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:curation-policy/pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   autoRejectAfterSeconds: 604800,
 *   createdAt: "2026-03-10T16:20:00Z",
 *   description: "Holds changes that trace analysis generates for review before they are applied.",
 *   id: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   name: "hold-trace-analysis-changes",
 *   policyDocument: `forbid (
 *     principal,
 *     action == AWS::Context::Action::"PublishChangeSet",
 *     resource is AWS::Context::ChangeSet
 * )
 * when { resource has generatedBy && resource.generatedBy == AWS::Context::Activity::"TRACE_ANALYSIS" };`,
 *   revisionId: "8f14e45f-ceea-4e7a-9b1d-2c3a4b5c6d7e",
 *   status: "DRAFT",
 *   updatedAt: "2026-03-10T16:20:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateCurationPolicyCommand extends command<CreateCurationPolicyCommandInput, CreateCurationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "CreateCurationPolicy",
  CreateCurationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCurationPolicyRequest;
      output: CreateCurationPolicyResponse;
    };
    sdk: {
      input: CreateCurationPolicyCommandInput;
      output: CreateCurationPolicyCommandOutput;
    };
  };
}
