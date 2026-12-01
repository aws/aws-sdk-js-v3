// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCurationPolicyRequest, GetCurationPolicyResponse } from "../models/models_0";
import { GetCurationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCurationPolicyCommand}.
 */
export interface GetCurationPolicyCommandInput extends GetCurationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link GetCurationPolicyCommand}.
 */
export interface GetCurationPolicyCommandOutput extends GetCurationPolicyResponse, __MetadataBearer {}

/**
 * <p>Returns a curation policy's configuration, status, and policy document.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetCurationPolicyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetCurationPolicyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetCurationPolicyRequest
 *   curationPolicyId: "STRING_VALUE", // required
 *   version: "STRING_VALUE",
 * };
 * const command = new GetCurationPolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetCurationPolicyResponse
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
 * @param GetCurationPolicyCommandInput - {@link GetCurationPolicyCommandInput}
 * @returns {@link GetCurationPolicyCommandOutput}
 * @see {@link GetCurationPolicyCommandInput} for command's `input` shape.
 * @see {@link GetCurationPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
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
 * @example Get a published version of a curation policy
 * ```javascript
 * // The following example returns version 1 of a curation policy, including the Cedar policy document that the associated agent contexts enforce.
 * const input = {
 *   curationPolicyId: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   version: "1"
 * };
 * const command = new GetCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:curation-policy/pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   autoRejectAfterSeconds: 604800,
 *   createdAt: "2026-03-10T16:20:00Z",
 *   description: "Holds changes that trace analysis generates for review before they are applied.",
 *   id: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   lastPublishedVersion: "1",
 *   name: "hold-trace-analysis-changes",
 *   policyDocument: `forbid (
 *     principal,
 *     action == AWS::Context::Action::"PublishChangeSet",
 *     resource is AWS::Context::ChangeSet
 * )
 * when { resource has generatedBy && resource.generatedBy == AWS::Context::Activity::"TRACE_ANALYSIS" };`,
 *   revisionId: "e3a5c7b9-1d4f-4b6a-8c2e-9f0b1d3a5c7e",
 *   status: "ACTIVE",
 *   updatedAt: "2026-03-10T16:45:00Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetCurationPolicyCommand extends command<GetCurationPolicyCommandInput, GetCurationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetCurationPolicy",
  GetCurationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCurationPolicyRequest;
      output: GetCurationPolicyResponse;
    };
    sdk: {
      input: GetCurationPolicyCommandInput;
      output: GetCurationPolicyCommandOutput;
    };
  };
}
