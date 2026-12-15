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
 * Associates a capability grant with an access group. The capability grant must be `ACTIVE`.
 *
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
 *
 * You don't have permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request was rejected because it conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed because of an unexpected server-side error.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The request was rejected because it referenced a resource that does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was rejected because of throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request was rejected because the input is not valid.
 *
 * @throws {@link CODAServiceException}
 *
 * Base exception class for all service exceptions from CODA service.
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
