// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisassociateCapabilityGrantInput, DisassociateCapabilityGrantOutput } from "../models/models_0";
import { DisassociateCapabilityGrant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateCapabilityGrantCommand}.
 */
export interface DisassociateCapabilityGrantCommandInput extends DisassociateCapabilityGrantInput {}
/**
 * @public
 *
 * The output of {@link DisassociateCapabilityGrantCommand}.
 */
export interface DisassociateCapabilityGrantCommandOutput extends DisassociateCapabilityGrantOutput, __MetadataBearer {}

/**
 * Disassociates a capability grant from an access group. If the capability grant is not associated with the access group, the operation
 * fails with `ResourceNotFoundException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, DisassociateCapabilityGrantCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, DisassociateCapabilityGrantCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // DisassociateCapabilityGrantInput
 *   ClientToken: "STRING_VALUE",
 *   AccessGroupArn: "STRING_VALUE", // required
 *   CapabilityGrantArn: "STRING_VALUE", // required
 * };
 * const command = new DisassociateCapabilityGrantCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateCapabilityGrantCommandInput - {@link DisassociateCapabilityGrantCommandInput}
 * @returns {@link DisassociateCapabilityGrantCommandOutput}
 * @see {@link DisassociateCapabilityGrantCommandInput} for command's `input` shape.
 * @see {@link DisassociateCapabilityGrantCommandOutput} for command's `response` shape.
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
export class DisassociateCapabilityGrantCommand extends command<DisassociateCapabilityGrantCommandInput, DisassociateCapabilityGrantCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateCapabilityGrant",
  DisassociateCapabilityGrant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateCapabilityGrantInput;
      output: {};
    };
    sdk: {
      input: DisassociateCapabilityGrantCommandInput;
      output: DisassociateCapabilityGrantCommandOutput;
    };
  };
}
