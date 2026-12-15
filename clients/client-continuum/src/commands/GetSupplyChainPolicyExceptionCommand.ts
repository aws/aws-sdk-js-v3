// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSupplyChainPolicyExceptionRequest, GetSupplyChainPolicyExceptionResponse } from "../models/models_0";
import { GetSupplyChainPolicyException$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSupplyChainPolicyExceptionCommand}.
 */
export interface GetSupplyChainPolicyExceptionCommandInput extends GetSupplyChainPolicyExceptionRequest {}
/**
 * @public
 *
 * The output of {@link GetSupplyChainPolicyExceptionCommand}.
 */
export interface GetSupplyChainPolicyExceptionCommandOutput extends GetSupplyChainPolicyExceptionResponse, __MetadataBearer {}

/**
 * <p>Returns one policy exception owned by the calling account, with its status computed from expiresAt. The path identifier is the opaque ID returned by CreateSupplyChainPolicyException.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, GetSupplyChainPolicyExceptionCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, GetSupplyChainPolicyExceptionCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // GetSupplyChainPolicyExceptionRequest
 *   id: "STRING_VALUE", // required
 * };
 * const command = new GetSupplyChainPolicyExceptionCommand(input);
 * const response = await client.send(command);
 * // { // GetSupplyChainPolicyExceptionResponse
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
 * @param GetSupplyChainPolicyExceptionCommandInput - {@link GetSupplyChainPolicyExceptionCommandInput}
 * @returns {@link GetSupplyChainPolicyExceptionCommandOutput}
 * @see {@link GetSupplyChainPolicyExceptionCommandInput} for command's `input` shape.
 * @see {@link GetSupplyChainPolicyExceptionCommandOutput} for command's `response` shape.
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
export class GetSupplyChainPolicyExceptionCommand extends command<GetSupplyChainPolicyExceptionCommandInput, GetSupplyChainPolicyExceptionCommandOutput>(
  _ep0,
  _mw0,
  "GetSupplyChainPolicyException",
  GetSupplyChainPolicyException$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSupplyChainPolicyExceptionRequest;
      output: GetSupplyChainPolicyExceptionResponse;
    };
    sdk: {
      input: GetSupplyChainPolicyExceptionCommandInput;
      output: GetSupplyChainPolicyExceptionCommandOutput;
    };
  };
}
