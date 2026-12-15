// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAccessGroupPolicyInput, GetAccessGroupPolicyOutput } from "../models/models_0";
import { GetAccessGroupPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAccessGroupPolicyCommand}.
 */
export interface GetAccessGroupPolicyCommandInput extends GetAccessGroupPolicyInput {}
/**
 * @public
 *
 * The output of {@link GetAccessGroupPolicyCommand}.
 */
export interface GetAccessGroupPolicyCommandOutput extends GetAccessGroupPolicyOutput, __MetadataBearer {}

/**
 * <p>Returns the resource policy of the specified access group.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, GetAccessGroupPolicyCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, GetAccessGroupPolicyCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // GetAccessGroupPolicyInput
 *   AccessGroupArn: "STRING_VALUE", // required
 * };
 * const command = new GetAccessGroupPolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetAccessGroupPolicyOutput
 * //   PolicyDocument: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetAccessGroupPolicyCommandInput - {@link GetAccessGroupPolicyCommandInput}
 * @returns {@link GetAccessGroupPolicyCommandOutput}
 * @see {@link GetAccessGroupPolicyCommandInput} for command's `input` shape.
 * @see {@link GetAccessGroupPolicyCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was rejected because it referenced a resource that does not exist.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAServiceException}
 * <p>Base exception class for all service exceptions from CODA service.</p>
 *
 *
 * @public
 */
export class GetAccessGroupPolicyCommand extends command<GetAccessGroupPolicyCommandInput, GetAccessGroupPolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetAccessGroupPolicy",
  GetAccessGroupPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAccessGroupPolicyInput;
      output: GetAccessGroupPolicyOutput;
    };
    sdk: {
      input: GetAccessGroupPolicyCommandInput;
      output: GetAccessGroupPolicyCommandOutput;
    };
  };
}
