// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateSupplyChainPolicyRequest, UpdateSupplyChainPolicyResponse } from "../models/models_0";
import { UpdateSupplyChainPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSupplyChainPolicyCommand}.
 */
export interface UpdateSupplyChainPolicyCommandInput extends UpdateSupplyChainPolicyRequest {}
/**
 * @public
 *
 * The output of {@link UpdateSupplyChainPolicyCommand}.
 */
export interface UpdateSupplyChainPolicyCommandOutput extends UpdateSupplyChainPolicyResponse, __MetadataBearer {}

/**
 * <p>Updates an existing policy. You can change the description, add rules, and change rules that have no active policy exception. The name can't be changed, existing rules can't be removed, and rules with an active policy exception can't be changed until the exception expires or is deleted. The policy's ID, ARN, and tags don't change.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, UpdateSupplyChainPolicyCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, UpdateSupplyChainPolicyCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // UpdateSupplyChainPolicyRequest
 *   id: "STRING_VALUE", // required
 *   policy: { // SupplyChainPolicy
 *     name: "STRING_VALUE", // required
 *     description: "STRING_VALUE",
 *     rules: [ // RuleList // required
 *       { // Rule
 *         ruleId: "STRING_VALUE", // required
 *         enforcementMode: "AUDIT" || "ENFORCE", // required
 *         denyWhen: { // DenyWhen
 *           allOf: [ // ConditionList // required
 *             { // Condition
 *               signal: "PACKAGE_IDENTITY" || "INSPECTOR_SEVERITY" || "KEV" || "MALICIOUS", // required
 *               operator: "MATCHES" || "AT_LEAST" || "EQUALS" || "NOT_EQUALS" || "IN" || "PRESENT", // required
 *               value: { // ConditionValue Union: only one key present
 *                 packageIdentity: { // PackageIdentity
 *                   ecosystem: "STRING_VALUE", // required
 *                   name: "STRING_VALUE", // required
 *                   version: "STRING_VALUE",
 *                   versionRange: "STRING_VALUE",
 *                 },
 *                 severity: "LOW" || "MEDIUM" || "HIGH" || "CRITICAL" || "UNTRIAGED",
 *                 stringValue: "STRING_VALUE",
 *                 stringSet: [ // ConditionStringSet
 *                   "STRING_VALUE",
 *                 ],
 *               },
 *             },
 *           ],
 *         },
 *       },
 *     ],
 *   },
 * };
 * const command = new UpdateSupplyChainPolicyCommand(input);
 * const response = await client.send(command);
 * // { // UpdateSupplyChainPolicyResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   policy: { // SupplyChainPolicy
 * //     name: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     rules: [ // RuleList // required
 * //       { // Rule
 * //         ruleId: "STRING_VALUE", // required
 * //         enforcementMode: "AUDIT" || "ENFORCE", // required
 * //         denyWhen: { // DenyWhen
 * //           allOf: [ // ConditionList // required
 * //             { // Condition
 * //               signal: "PACKAGE_IDENTITY" || "INSPECTOR_SEVERITY" || "KEV" || "MALICIOUS", // required
 * //               operator: "MATCHES" || "AT_LEAST" || "EQUALS" || "NOT_EQUALS" || "IN" || "PRESENT", // required
 * //               value: { // ConditionValue Union: only one key present
 * //                 packageIdentity: { // PackageIdentity
 * //                   ecosystem: "STRING_VALUE", // required
 * //                   name: "STRING_VALUE", // required
 * //                   version: "STRING_VALUE",
 * //                   versionRange: "STRING_VALUE",
 * //                 },
 * //                 severity: "LOW" || "MEDIUM" || "HIGH" || "CRITICAL" || "UNTRIAGED",
 * //                 stringValue: "STRING_VALUE",
 * //                 stringSet: [ // ConditionStringSet
 * //                   "STRING_VALUE",
 * //                 ],
 * //               },
 * //             },
 * //           ],
 * //         },
 * //       },
 * //     ],
 * //   },
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param UpdateSupplyChainPolicyCommandInput - {@link UpdateSupplyChainPolicyCommandInput}
 * @returns {@link UpdateSupplyChainPolicyCommandOutput}
 * @see {@link UpdateSupplyChainPolicyCommandInput} for command's `input` shape.
 * @see {@link UpdateSupplyChainPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the state of the resource and try again.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource you requested doesn't exist. Check the identifier and try again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class UpdateSupplyChainPolicyCommand extends command<UpdateSupplyChainPolicyCommandInput, UpdateSupplyChainPolicyCommandOutput>(
  _ep0,
  _mw0,
  "UpdateSupplyChainPolicy",
  UpdateSupplyChainPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSupplyChainPolicyRequest;
      output: UpdateSupplyChainPolicyResponse;
    };
    sdk: {
      input: UpdateSupplyChainPolicyCommandInput;
      output: UpdateSupplyChainPolicyCommandOutput;
    };
  };
}
