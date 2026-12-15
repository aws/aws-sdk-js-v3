// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSupplyChainManagedPolicyRequest, GetSupplyChainManagedPolicyResponse } from "../models/models_0";
import { GetSupplyChainManagedPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSupplyChainManagedPolicyCommand}.
 */
export interface GetSupplyChainManagedPolicyCommandInput extends GetSupplyChainManagedPolicyRequest {}
/**
 * @public
 *
 * The output of {@link GetSupplyChainManagedPolicyCommand}.
 */
export interface GetSupplyChainManagedPolicyCommandOutput extends GetSupplyChainManagedPolicyResponse, __MetadataBearer {}

/**
 * <p>Returns one read-only policy created and managed by an AWS service, such as the malicious-package baseline. You can read a service-managed policy and create policy exceptions for it, but you can't change or delete it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, GetSupplyChainManagedPolicyCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, GetSupplyChainManagedPolicyCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // GetSupplyChainManagedPolicyRequest
 *   id: "STRING_VALUE", // required
 * };
 * const command = new GetSupplyChainManagedPolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetSupplyChainManagedPolicyResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   managedBy: "STRING_VALUE", // required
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
 * // };
 *
 * ```
 *
 * @param GetSupplyChainManagedPolicyCommandInput - {@link GetSupplyChainManagedPolicyCommandInput}
 * @returns {@link GetSupplyChainManagedPolicyCommandOutput}
 * @see {@link GetSupplyChainManagedPolicyCommandInput} for command's `input` shape.
 * @see {@link GetSupplyChainManagedPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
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
export class GetSupplyChainManagedPolicyCommand extends command<GetSupplyChainManagedPolicyCommandInput, GetSupplyChainManagedPolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetSupplyChainManagedPolicy",
  GetSupplyChainManagedPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSupplyChainManagedPolicyRequest;
      output: GetSupplyChainManagedPolicyResponse;
    };
    sdk: {
      input: GetSupplyChainManagedPolicyCommandInput;
      output: GetSupplyChainManagedPolicyCommandOutput;
    };
  };
}
