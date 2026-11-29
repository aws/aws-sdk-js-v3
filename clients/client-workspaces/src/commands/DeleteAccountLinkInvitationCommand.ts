// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAccountLinkInvitationRequest, DeleteAccountLinkInvitationResult } from "../models/models_0";
import { DeleteAccountLinkInvitation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAccountLinkInvitationCommand}.
 */
export interface DeleteAccountLinkInvitationCommandInput extends DeleteAccountLinkInvitationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteAccountLinkInvitationCommand}.
 */
export interface DeleteAccountLinkInvitationCommandOutput extends DeleteAccountLinkInvitationResult, __MetadataBearer {}

/**
 * <p>Deletes the account link invitation.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DeleteAccountLinkInvitationCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DeleteAccountLinkInvitationCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DeleteAccountLinkInvitationRequest
 *   LinkId: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new DeleteAccountLinkInvitationCommand(input);
 * const response = await client.send(command);
 * // { // DeleteAccountLinkInvitationResult
 * //   AccountLink: { // AccountLink
 * //     AccountLinkId: "STRING_VALUE",
 * //     AccountLinkStatus: "LINKED" || "LINKING_FAILED" || "LINK_NOT_FOUND" || "PENDING_ACCEPTANCE_BY_TARGET_ACCOUNT" || "REJECTED",
 * //     SourceAccountId: "STRING_VALUE",
 * //     TargetAccountId: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteAccountLinkInvitationCommandInput - {@link DeleteAccountLinkInvitationCommandInput}
 * @returns {@link DeleteAccountLinkInvitationCommandOutput}
 * @see {@link DeleteAccountLinkInvitationCommandInput} for command's `input` shape.
 * @see {@link DeleteAccountLinkInvitationCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
 *
 * @throws {@link InternalServerException} (client fault)
 *  <p>An unexpected server error occurred. Retry your request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @public
 */
export class DeleteAccountLinkInvitationCommand extends command<DeleteAccountLinkInvitationCommandInput, DeleteAccountLinkInvitationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAccountLinkInvitation",
  DeleteAccountLinkInvitation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAccountLinkInvitationRequest;
      output: DeleteAccountLinkInvitationResult;
    };
    sdk: {
      input: DeleteAccountLinkInvitationCommandInput;
      output: DeleteAccountLinkInvitationCommandOutput;
    };
  };
}
