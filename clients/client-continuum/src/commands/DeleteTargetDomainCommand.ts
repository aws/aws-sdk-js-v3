// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteTargetDomainInput, DeleteTargetDomainOutput } from "../models/models_0";
import { DeleteTargetDomain$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteTargetDomainCommand}.
 */
export interface DeleteTargetDomainCommandInput extends DeleteTargetDomainInput {}
/**
 * @public
 *
 * The output of {@link DeleteTargetDomainCommand}.
 */
export interface DeleteTargetDomainCommandOutput extends DeleteTargetDomainOutput, __MetadataBearer {}

/**
 * Deletes a target domain record.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, DeleteTargetDomainCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, DeleteTargetDomainCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // DeleteTargetDomainInput
 *   targetDomainId: "STRING_VALUE", // required
 * };
 * const command = new DeleteTargetDomainCommand(input);
 * const response = await client.send(command);
 * // { // DeleteTargetDomainOutput
 * //   targetDomainId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteTargetDomainCommandInput - {@link DeleteTargetDomainCommandInput}
 * @returns {@link DeleteTargetDomainCommandOutput}
 * @see {@link DeleteTargetDomainCommandInput} for command's `input` shape.
 * @see {@link DeleteTargetDomainCommandOutput} for command's `response` shape.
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
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource you requested doesn't exist. Check the identifier and try again.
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
export class DeleteTargetDomainCommand extends command<DeleteTargetDomainCommandInput, DeleteTargetDomainCommandOutput>(
  _ep0,
  _mw0,
  "DeleteTargetDomain",
  DeleteTargetDomain$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteTargetDomainInput;
      output: DeleteTargetDomainOutput;
    };
    sdk: {
      input: DeleteTargetDomainCommandInput;
      output: DeleteTargetDomainCommandOutput;
    };
  };
}
