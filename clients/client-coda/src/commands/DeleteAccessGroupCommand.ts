// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAccessGroupInput, DeleteAccessGroupOutput } from "../models/models_0";
import { DeleteAccessGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAccessGroupCommand}.
 */
export interface DeleteAccessGroupCommandInput extends DeleteAccessGroupInput {}
/**
 * @public
 *
 * The output of {@link DeleteAccessGroupCommand}.
 */
export interface DeleteAccessGroupCommandOutput extends DeleteAccessGroupOutput, __MetadataBearer {}

/**
 * Deletes the specified access group. If capability grants are associated with the access group, or a delegation in `REQUESTED`,
 * `ACCEPTED`, or `SUSPENDED` status references it, the operation fails with `ConflictException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, DeleteAccessGroupCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, DeleteAccessGroupCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // DeleteAccessGroupInput
 *   ClientToken: "STRING_VALUE",
 *   AccessGroupArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteAccessGroupCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAccessGroupCommandInput - {@link DeleteAccessGroupCommandInput}
 * @returns {@link DeleteAccessGroupCommandOutput}
 * @see {@link DeleteAccessGroupCommandInput} for command's `input` shape.
 * @see {@link DeleteAccessGroupCommandOutput} for command's `response` shape.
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
export class DeleteAccessGroupCommand extends command<DeleteAccessGroupCommandInput, DeleteAccessGroupCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAccessGroup",
  DeleteAccessGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAccessGroupInput;
      output: {};
    };
    sdk: {
      input: DeleteAccessGroupCommandInput;
      output: DeleteAccessGroupCommandOutput;
    };
  };
}
