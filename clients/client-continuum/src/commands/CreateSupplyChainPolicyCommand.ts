// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateSupplyChainPolicyRequest, CreateSupplyChainPolicyResponse } from "../models/models_0";
import { CreateSupplyChainPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSupplyChainPolicyCommand}.
 */
export interface CreateSupplyChainPolicyCommandInput extends CreateSupplyChainPolicyRequest {}
/**
 * @public
 *
 * The output of {@link CreateSupplyChainPolicyCommand}.
 */
export interface CreateSupplyChainPolicyCommandOutput extends CreateSupplyChainPolicyResponse, __MetadataBearer {}

/**
 * Creates a Supply Chain policy in the calling account and Region. A policy holds up to five deny rules, which CreatePackageDecision
 * evaluates for every package.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, CreateSupplyChainPolicyCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, CreateSupplyChainPolicyCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // CreateSupplyChainPolicyRequest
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
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateSupplyChainPolicyCommand(input);
 * const response = await client.send(command);
 * // { // CreateSupplyChainPolicyResponse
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
 * //   tags: { // TagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateSupplyChainPolicyCommandInput - {@link CreateSupplyChainPolicyCommandInput}
 * @returns {@link CreateSupplyChainPolicyCommandOutput}
 * @see {@link CreateSupplyChainPolicyCommandInput} for command's `input` shape.
 * @see {@link CreateSupplyChainPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Check the state of the resource and try again.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An unexpected error occurred on the server. Try the request again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. Check the request parameters and try again.
 *
 * @throws {@link ContinuumServiceException}
 *
 * Base exception class for all service exceptions from Continuum service.
 *
 * @public
 */
export class CreateSupplyChainPolicyCommand extends command<CreateSupplyChainPolicyCommandInput, CreateSupplyChainPolicyCommandOutput>(
  _ep0,
  _mw0,
  "CreateSupplyChainPolicy",
  CreateSupplyChainPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSupplyChainPolicyRequest;
      output: CreateSupplyChainPolicyResponse;
    };
    sdk: {
      input: CreateSupplyChainPolicyCommandInput;
      output: CreateSupplyChainPolicyCommandOutput;
    };
  };
}
