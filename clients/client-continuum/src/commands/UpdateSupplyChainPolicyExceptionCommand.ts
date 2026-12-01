// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  UpdateSupplyChainPolicyExceptionRequest,
  UpdateSupplyChainPolicyExceptionResponse,
} from "../models/models_0";
import { UpdateSupplyChainPolicyException$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSupplyChainPolicyExceptionCommand}.
 */
export interface UpdateSupplyChainPolicyExceptionCommandInput extends UpdateSupplyChainPolicyExceptionRequest {}
/**
 * @public
 *
 * The output of {@link UpdateSupplyChainPolicyExceptionCommand}.
 */
export interface UpdateSupplyChainPolicyExceptionCommandOutput extends UpdateSupplyChainPolicyExceptionResponse, __MetadataBearer {}

/**
 * <p>Replaces the mutable fields of an active policy exception: the rules it suppresses, the package it applies to, the justification, and the expiry time. The name and the referenced policy can't be changed, and an expired exception can't be updated. The exception's ID, ARN, and tags don't change.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, UpdateSupplyChainPolicyExceptionCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, UpdateSupplyChainPolicyExceptionCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // UpdateSupplyChainPolicyExceptionRequest
 *   id: "STRING_VALUE", // required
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
 * };
 * const command = new UpdateSupplyChainPolicyExceptionCommand(input);
 * const response = await client.send(command);
 * // { // UpdateSupplyChainPolicyExceptionResponse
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
 * // };
 *
 * ```
 *
 * @param UpdateSupplyChainPolicyExceptionCommandInput - {@link UpdateSupplyChainPolicyExceptionCommandInput}
 * @returns {@link UpdateSupplyChainPolicyExceptionCommandOutput}
 * @see {@link UpdateSupplyChainPolicyExceptionCommandInput} for command's `input` shape.
 * @see {@link UpdateSupplyChainPolicyExceptionCommandOutput} for command's `response` shape.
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
export class UpdateSupplyChainPolicyExceptionCommand extends command<UpdateSupplyChainPolicyExceptionCommandInput, UpdateSupplyChainPolicyExceptionCommandOutput>(
  _ep0,
  _mw0,
  "UpdateSupplyChainPolicyException",
  UpdateSupplyChainPolicyException$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSupplyChainPolicyExceptionRequest;
      output: UpdateSupplyChainPolicyExceptionResponse;
    };
    sdk: {
      input: UpdateSupplyChainPolicyExceptionCommandInput;
      output: UpdateSupplyChainPolicyExceptionCommandOutput;
    };
  };
}
