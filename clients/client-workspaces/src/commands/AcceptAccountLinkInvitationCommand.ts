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
 * <p>Accepts the account link invitation.</p>
 *          <important>
 *             <p>There's currently no unlinking capability after you accept the account linking invitation.</p>
 *          </important>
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
