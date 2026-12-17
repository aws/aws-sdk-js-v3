// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetRequestAuthorizationPolicyInput, GetRequestAuthorizationPolicyOutput } from "../models/models_0";
import { GetRequestAuthorizationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetRequestAuthorizationPolicyCommand}.
 */
export interface GetRequestAuthorizationPolicyCommandInput extends GetRequestAuthorizationPolicyInput {}
/**
 * @public
 *
 * The output of {@link GetRequestAuthorizationPolicyCommand}.
 */
export interface GetRequestAuthorizationPolicyCommandOutput extends GetRequestAuthorizationPolicyOutput, __MetadataBearer {}

/**
 * Retrieves a policy that was evaluated for a specific access denied request. The operation returns the structured JSON document of the
 * policy that was captured with the original authorization request. It doesn't retrieve the current version of the policy.
 *
 * For some AWS services and policy types, IAM might internally use an optimized version of the policy. The optimized policy contains only
 * the parts of the policy that are necessary to evaluate the request. The optimization doesn't change the result of the evaluation. The
 * returned policy document can differ from the original policy in the following ways:
 *
 * - Statements that apply to services that aren't involved in the authorization might be missing.
 * - In the statements that remain, the `Action` element might list         only the actions required by the service to authorize your
 *   request.
 * - If no statement is necessary to evaluate the request, IAM might replace the entire content of the policy with a single statement that
 *   has the `Sid` value `DummyImplicitDeny`. This statement uses `"Effect": "Allow"` with `"NotAction": "*"`, so it allows nothing.
 *
 * A `DummyImplicitDeny` statement doesn't mean that your policy is empty. Don't conclude from an optimized policy that a statement is
 * missing from your policy, and don't use the returned document as a new version of the policy. To see the complete policy, use its
 * source or its current version.
 *
 * Specify the authorization ID from the access denied error message and the policy URI returned by `GetRequestAuthorizationDetails` for
 * the same authorization ID.
 *
 * To call `GetRequestAuthorizationPolicy`, the calling principal must belong to the organization recorded for the principal that made the
 * denied request. If no organization was recorded, the calling principal must belong to the recorded account.
 *
 * To use this operation, you must have the `iam:GetRequestAuthorizationPolicy` permission.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMToolboxClient, GetRequestAuthorizationPolicyCommand } from "@aws-sdk/client-iam-toolbox"; // ES Modules import
 * // const { IAMToolboxClient, GetRequestAuthorizationPolicyCommand } = require("@aws-sdk/client-iam-toolbox"); // CommonJS import
 * // import type { IAMToolboxClientConfig } from "@aws-sdk/client-iam-toolbox";
 * const config = {}; // type is IAMToolboxClientConfig
 * const client = new IAMToolboxClient(config);
 * const input = { // GetRequestAuthorizationPolicyInput
 *   authorizationId: "STRING_VALUE", // required
 *   policyUri: "STRING_VALUE", // required
 * };
 * const command = new GetRequestAuthorizationPolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetRequestAuthorizationPolicyOutput
 * //   policyDocument: "DOCUMENT_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetRequestAuthorizationPolicyCommandInput - {@link GetRequestAuthorizationPolicyCommandInput}
 * @returns {@link GetRequestAuthorizationPolicyCommandOutput}
 * @see {@link GetRequestAuthorizationPolicyCommandInput} for command's `input` shape.
 * @see {@link GetRequestAuthorizationPolicyCommandOutput} for command's `response` shape.
 * @see {@link IAMToolboxClientResolvedConfig | config} for IAMToolboxClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The caller does not have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An unexpected error occurred while processing the request. Try again.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested policy or authorization details do not exist in this region or have expired. Verify that the authorization ID from the
 * access denied error message is correct and the call is made in the region where the denial occurred. Ensure that the calling principal
 * belongs to the same account or organization as the original denied request. If you specified a policy URI, verify that it is from the
 * `policies` list that `GetRequestAuthorizationDetails` returns for the same authorization ID.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request is malformed or is missing one or more required parameters. Check the request parameters and try again.
 *
 * @throws {@link IAMToolboxServiceException}
 *
 * Base exception class for all service exceptions from IAMToolbox service.
 *
 * @example Retrieve the policy for an explicitly denied request
 * ```javascript
 * //
 * const input = {
 *   authorizationId: "1a2b3c4d5e6f7g8h9i0j1k2l3",
 *   policyUri: "arn:aws:iam::aws:policy/AWSDenyAll"
 * };
 * const command = new GetRequestAuthorizationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   policyDocument: {
 *     Statement: [
 *       {
 *         Action: "*",
 *         Effect: "Deny",
 *         Resource: "*",
 *         Sid: "DenyAll"
 *       }
 *     ],
 *     Version: "2012-10-17"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetRequestAuthorizationPolicyCommand extends command<GetRequestAuthorizationPolicyCommandInput, GetRequestAuthorizationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetRequestAuthorizationPolicy",
  GetRequestAuthorizationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetRequestAuthorizationPolicyInput;
      output: GetRequestAuthorizationPolicyOutput;
    };
    sdk: {
      input: GetRequestAuthorizationPolicyCommandInput;
      output: GetRequestAuthorizationPolicyCommandOutput;
    };
  };
}
