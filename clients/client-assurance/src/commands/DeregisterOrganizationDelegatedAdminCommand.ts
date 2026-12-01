// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeregisterOrganizationDelegatedAdminInput,
  DeregisterOrganizationDelegatedAdminOutput,
} from "../models/models_0";
import { DeregisterOrganizationDelegatedAdmin$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeregisterOrganizationDelegatedAdminCommand}.
 */
export interface DeregisterOrganizationDelegatedAdminCommandInput extends DeregisterOrganizationDelegatedAdminInput {}
/**
 * @public
 *
 * The output of {@link DeregisterOrganizationDelegatedAdminCommand}.
 */
export interface DeregisterOrganizationDelegatedAdminCommandOutput extends DeregisterOrganizationDelegatedAdminOutput, __MetadataBearer {}

/**
 * <p>Removes the delegated administrator for AWS Assurance from your organization. The account that was the delegated administrator can no longer manage organization-scoped environments. The management account keeps ownership of any resources that the delegated administrator created.</p> <p>Only the management account of the organization can call this operation.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeregisterOrganizationDelegatedAdminCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeregisterOrganizationDelegatedAdminCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeregisterOrganizationDelegatedAdminInput
 *   accountId: "STRING_VALUE", // required
 * };
 * const command = new DeregisterOrganizationDelegatedAdminCommand(input);
 * const response = await client.send(command);
 * // { // DeregisterOrganizationDelegatedAdminOutput
 * //   accountId: "STRING_VALUE", // required
 * //   organizationId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param DeregisterOrganizationDelegatedAdminCommandInput - {@link DeregisterOrganizationDelegatedAdminCommandInput}
 * @returns {@link DeregisterOrganizationDelegatedAdminCommandOutput}
 * @see {@link DeregisterOrganizationDelegatedAdminCommandInput} for command's `input` shape.
 * @see {@link DeregisterOrganizationDelegatedAdminCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Deregister the delegated administrator
 * ```javascript
 * // Removes the delegated administrator for AWS Assurance after the payments team's PCI-DSS assessment is complete, returning administration to the management account.
 * const input = {
 *   accountId: "444455556666"
 * };
 * const command = new DeregisterOrganizationDelegatedAdminCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accountId: "444455556666",
 *   organizationId: "o-example12345"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeregisterOrganizationDelegatedAdminCommand extends command<DeregisterOrganizationDelegatedAdminCommandInput, DeregisterOrganizationDelegatedAdminCommandOutput>(
  _ep0,
  _mw0,
  "DeregisterOrganizationDelegatedAdmin",
  DeregisterOrganizationDelegatedAdmin$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeregisterOrganizationDelegatedAdminInput;
      output: DeregisterOrganizationDelegatedAdminOutput;
    };
    sdk: {
      input: DeregisterOrganizationDelegatedAdminCommandInput;
      output: DeregisterOrganizationDelegatedAdminCommandOutput;
    };
  };
}
