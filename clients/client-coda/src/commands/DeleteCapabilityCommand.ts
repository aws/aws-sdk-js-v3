// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCapabilityInput, DeleteCapabilityOutput } from "../models/models_0";
import { DeleteCapability$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCapabilityCommand}.
 */
export interface DeleteCapabilityCommandInput extends DeleteCapabilityInput {}
/**
 * @public
 *
 * The output of {@link DeleteCapabilityCommand}.
 */
export interface DeleteCapabilityCommandOutput extends DeleteCapabilityOutput, __MetadataBearer {}

/**
 * Deletes the specified capability. If a package includes the capability, or a delegation in `REQUESTED`, `ACCEPTED`, or `SUSPENDED`
 * status references it, the operation fails with `ConflictException`. You cannot delete an Amazon Web Services managed capability.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, DeleteCapabilityCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, DeleteCapabilityCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // DeleteCapabilityInput
 *   ClientToken: "STRING_VALUE",
 *   CapabilityArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteCapabilityCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteCapabilityCommandInput - {@link DeleteCapabilityCommandInput}
 * @returns {@link DeleteCapabilityCommandOutput}
 * @see {@link DeleteCapabilityCommandInput} for command's `input` shape.
 * @see {@link DeleteCapabilityCommandOutput} for command's `response` shape.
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
export class DeleteCapabilityCommand extends command<DeleteCapabilityCommandInput, DeleteCapabilityCommandOutput>(
  _ep0,
  _mw0,
  "DeleteCapability",
  DeleteCapability$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCapabilityInput;
      output: {};
    };
    sdk: {
      input: DeleteCapabilityCommandInput;
      output: DeleteCapabilityCommandOutput;
    };
  };
}
