// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateSupplyChainPolicyExceptionRequest,
  CreateSupplyChainPolicyExceptionResponse,
} from "../models/models_0";
import { CreateSupplyChainPolicyException$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSupplyChainPolicyExceptionCommand}.
 */
export interface CreateSupplyChainPolicyExceptionCommandInput extends CreateSupplyChainPolicyExceptionRequest {}
/**
 * @public
 *
 * The output of {@link CreateSupplyChainPolicyExceptionCommand}.
 */
export interface CreateSupplyChainPolicyExceptionCommandOutput extends CreateSupplyChainPolicyExceptionResponse, __MetadataBearer {}

/**
 * <p>Creates a policy exception that suppresses specific rules of one policy, customer-managed or service-managed, for packages that match a package identity, until the exception expires. An exception never produces an allow decision on its own.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, CreateSupplyChainPolicyExceptionCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, CreateSupplyChainPolicyExceptionCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // CreateSupplyChainPolicyExceptionRequest
 *   exception: { // SupplyChainPolicyException
 *     name: "STRING_VALUE", // required
 *     policyArn: "STRING_VALUE", // required
 *     ruleIds: [ // RuleIdList // required
 *       "STRING_VALUE",
 *     ],
 *     package: { // PackageIdentity
 *       ecosystem: "STRING_VALUE", // required
 *       name: "STRING_VALUE", // required
 *       version: "STRING_VALUE",
 *       versionRange: "STRING_VALUE",
 *     },
 *     justification: "STRING_VALUE", // required
 *     expiresAt: new Date("TIMESTAMP"), // required
 *   },
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateSupplyChainPolicyExceptionCommand(input);
 * const response = await client.send(command);
 * // { // CreateSupplyChainPolicyExceptionResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   exception: { // SupplyChainPolicyException
 * //     name: "STRING_VALUE", // required
 * //     policyArn: "STRING_VALUE", // required
 * //     ruleIds: [ // RuleIdList // required
 * //       "STRING_VALUE",
 * //     ],
 * //     package: { // PackageIdentity
 * //       ecosystem: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       version: "STRING_VALUE",
 * //       versionRange: "STRING_VALUE",
 * //     },
 * //     justification: "STRING_VALUE", // required
 * //     expiresAt: new Date("TIMESTAMP"), // required
 * //   },
 * //   status: "ACTIVE" || "EXPIRED", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   tags: { // TagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateSupplyChainPolicyExceptionCommandInput - {@link CreateSupplyChainPolicyExceptionCommandInput}
 * @returns {@link CreateSupplyChainPolicyExceptionCommandOutput}
 * @see {@link CreateSupplyChainPolicyExceptionCommandInput} for command's `input` shape.
 * @see {@link CreateSupplyChainPolicyExceptionCommandOutput} for command's `response` shape.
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
export class CreateSupplyChainPolicyExceptionCommand extends command<CreateSupplyChainPolicyExceptionCommandInput, CreateSupplyChainPolicyExceptionCommandOutput>(
  _ep0,
  _mw0,
  "CreateSupplyChainPolicyException",
  CreateSupplyChainPolicyException$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSupplyChainPolicyExceptionRequest;
      output: CreateSupplyChainPolicyExceptionResponse;
    };
    sdk: {
      input: CreateSupplyChainPolicyExceptionCommandInput;
      output: CreateSupplyChainPolicyExceptionCommandOutput;
    };
  };
}
