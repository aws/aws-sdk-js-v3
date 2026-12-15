// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateCapabilityGrantInput, AssociateCapabilityGrantOutput } from "../models/models_0";
import { AssociateCapabilityGrant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateCapabilityGrantCommand}.
 */
export interface AssociateCapabilityGrantCommandInput extends AssociateCapabilityGrantInput {}
/**
 * @public
 *
 * The output of {@link AssociateCapabilityGrantCommand}.
 */
export interface AssociateCapabilityGrantCommandOutput extends AssociateCapabilityGrantOutput, __MetadataBearer {}

/**
 * <p>Associates a capability grant with an access group. The capability grant must be <code>ACTIVE</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, AssociateCapabilityGrantCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, AssociateCapabilityGrantCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // AssociateCapabilityGrantInput
 *   ClientToken: "STRING_VALUE",
 *   AccessGroupArn: "STRING_VALUE", // required
 *   CapabilityGrantArn: "STRING_VALUE", // required
 * };
 * const command = new AssociateCapabilityGrantCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateCapabilityGrantCommandInput - {@link AssociateCapabilityGrantCommandInput}
 * @returns {@link AssociateCapabilityGrantCommandOutput}
 * @see {@link AssociateCapabilityGrantCommandInput} for command's `input` shape.
 * @see {@link AssociateCapabilityGrantCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was rejected because it conflicts with the current state of the resource.</p>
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
export class AssociateCapabilityGrantCommand extends command<AssociateCapabilityGrantCommandInput, AssociateCapabilityGrantCommandOutput>(
  _ep0,
  _mw0,
  "AssociateCapabilityGrant",
  AssociateCapabilityGrant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateCapabilityGrantInput;
      output: {};
    };
    sdk: {
      input: AssociateCapabilityGrantCommandInput;
      output: AssociateCapabilityGrantCommandOutput;
    };
  };
}
