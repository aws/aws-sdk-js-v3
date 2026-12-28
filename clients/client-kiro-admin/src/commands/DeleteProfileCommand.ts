// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteProfileRequest, DeleteProfileResponse } from "../models/models_0";
import { DeleteProfile$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteProfileCommand}.
 */
export interface DeleteProfileCommandInput extends DeleteProfileRequest {}
/**
 * @public
 *
 * The output of {@link DeleteProfileCommand}.
 */
export interface DeleteProfileCommandOutput extends DeleteProfileResponse, __MetadataBearer {}

/**
 * Deletes a Kiro profile, its subscriptions and credit pool, and, for a profile that uses IAM Identity Center, the application that Kiro
 * created for it. Deletion is asynchronous: the profile status is `DELETING` until the profile is removed or `DELETE_FAILED`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, DeleteProfileCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, DeleteProfileCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // DeleteProfileRequest
 *   profileArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteProfileCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteProfileCommandInput - {@link DeleteProfileCommandInput}
 * @returns {@link DeleteProfileCommandOutput}
 * @see {@link DeleteProfileCommandInput} for command's `input` shape.
 * @see {@link DeleteProfileCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource doesn't exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because of request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link KiroAdminServiceException}
 *
 * Base exception class for all service exceptions from KiroAdmin service.
 *
 * @example Delete a profile
 * ```javascript
 * // Deletes a Kiro profile.
 * const input = {
 *   profileArn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345"
 * };
 * const command = new DeleteProfileCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteProfileCommand extends command<DeleteProfileCommandInput, DeleteProfileCommandOutput>(
  _ep0,
  _mw0,
  "DeleteProfile",
  DeleteProfile$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteProfileRequest;
      output: {};
    };
    sdk: {
      input: DeleteProfileCommandInput;
      output: DeleteProfileCommandOutput;
    };
  };
}
