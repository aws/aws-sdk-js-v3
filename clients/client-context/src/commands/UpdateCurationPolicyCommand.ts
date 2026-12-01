// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateCurationPolicyRequest, UpdateCurationPolicyResponse } from "../models/models_0";
import { UpdateCurationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateCurationPolicyCommand}.
 */
export interface UpdateCurationPolicyCommandInput extends UpdateCurationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link UpdateCurationPolicyCommand}.
 */
export interface UpdateCurationPolicyCommandOutput extends UpdateCurationPolicyResponse, __MetadataBearer {}

/**
 * <p>Updates a curation policy's working copy.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, UpdateCurationPolicyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, UpdateCurationPolicyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // UpdateCurationPolicyRequest
 *   clientToken: "STRING_VALUE",
 *   curationPolicyId: "STRING_VALUE", // required
 *   revisionId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   policyDocument: "STRING_VALUE",
 *   autoRejectAfterSeconds: Number("long"),
 * };
 * const command = new UpdateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * // { // UpdateCurationPolicyResponse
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
 * @param UpdateCurationPolicyCommandInput - {@link UpdateCurationPolicyCommandInput}
 * @returns {@link UpdateCurationPolicyCommandOutput}
 * @see {@link UpdateCurationPolicyCommandInput} for command's `input` shape.
 * @see {@link UpdateCurationPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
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
 * @example Update a curation policy
 * ```javascript
 * // The following example changes the working copy of a curation policy to also hold change sets that ontology grounding generates, and extends the auto-reject window to 14 days.
 * const input = {
 *   autoRejectAfterSeconds: 1209600,
 *   curationPolicyId: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   policyDocument: `forbid (
 *     principal,
 *     action == AWS::Context::Action::"PublishChangeSet",
 *     resource is AWS::Context::ChangeSet
 * )
 * when { resource has generatedBy && (resource.generatedBy == AWS::Context::Activity::"TRACE_ANALYSIS" || resource.generatedBy == AWS::Context::Activity::"ONTOLOGY_GROUNDING") };`,
 *   revisionId: "e3a5c7b9-1d4f-4b6a-8c2e-9f0b1d3a5c7e"
 * };
 * const command = new UpdateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:curation-policy/pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   autoRejectAfterSeconds: 1209600,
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
 * when { resource has generatedBy && (resource.generatedBy == AWS::Context::Activity::"TRACE_ANALYSIS" || resource.generatedBy == AWS::Context::Activity::"ONTOLOGY_GROUNDING") };`,
 *   revisionId: "d41d8cd9-8f00-4b20-9e98-0998ecf8427e",
 *   status: "ACTIVE",
 *   updatedAt: "2026-03-24T09:15:00Z"
 * }
 * *\/
 * ```
 *
 * @example Update a curation policy with a stale revision ID, which fails with ConflictException
 * ```javascript
 * // The following example fails because another edit changed the policy's working copy after the caller last read it, so the revision ID no longer matches.
 * const input = {
 *   curationPolicyId: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e",
 *   description: "Holds trace analysis and ontology grounding changes for review.",
 *   revisionId: "8f14e45f-ceea-4e7a-9b1d-2c3a4b5c6d7e"
 * };
 * const command = new UpdateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateCurationPolicyCommand extends command<UpdateCurationPolicyCommandInput, UpdateCurationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "UpdateCurationPolicy",
  UpdateCurationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateCurationPolicyRequest;
      output: UpdateCurationPolicyResponse;
    };
    sdk: {
      input: UpdateCurationPolicyCommandInput;
      output: UpdateCurationPolicyCommandOutput;
    };
  };
}
