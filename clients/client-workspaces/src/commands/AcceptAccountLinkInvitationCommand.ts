// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AcceptAccountLinkInvitationRequest, AcceptAccountLinkInvitationResult } from "../models/models_0";
import { AcceptAccountLinkInvitation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AcceptAccountLinkInvitationCommand}.
 */
export interface AcceptAccountLinkInvitationCommandInput extends AcceptAccountLinkInvitationRequest {}
/**
 * @public
 *
 * The output of {@link AcceptAccountLinkInvitationCommand}.
 */
export interface AcceptAccountLinkInvitationCommandOutput extends AcceptAccountLinkInvitationResult, __MetadataBearer {}

/**
 * Accepts the account link invitation.
 *
 * > **Important:** There's currently no unlinking capability after you accept the account linking invitation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, AcceptAccountLinkInvitationCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, AcceptAccountLinkInvitationCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // AcceptAccountLinkInvitationRequest
 *   LinkId: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new AcceptAccountLinkInvitationCommand(input);
 * const response = await client.send(command);
 * // { // AcceptAccountLinkInvitationResult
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
 * @param AcceptAccountLinkInvitationCommandInput - {@link AcceptAccountLinkInvitationCommandInput}
 * @returns {@link AcceptAccountLinkInvitationCommandOutput}
 * @see {@link AcceptAccountLinkInvitationCommandInput} for command's `input` shape.
 * @see {@link AcceptAccountLinkInvitationCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The user is not authorized to access a resource.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in
 * use. Resolve the conflict, and then retry your request.
 *
 * @throws {@link InternalServerException} (client fault)
 *
 * An unexpected server error occurred. Retry your request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource could not be found.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Your request failed validation. Check the error message for the parameter that isn't valid.
 *
 * @throws {@link WorkSpacesServiceException}
 *
 * Base exception class for all service exceptions from WorkSpaces service.
 *
 * @public
 */
export class AcceptAccountLinkInvitationCommand extends command<AcceptAccountLinkInvitationCommandInput, AcceptAccountLinkInvitationCommandOutput>(
  _ep0,
  _mw0,
  "AcceptAccountLinkInvitation",
  AcceptAccountLinkInvitation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AcceptAccountLinkInvitationRequest;
      output: AcceptAccountLinkInvitationResult;
    };
    sdk: {
      input: AcceptAccountLinkInvitationCommandInput;
      output: AcceptAccountLinkInvitationCommandOutput;
    };
  };
}
