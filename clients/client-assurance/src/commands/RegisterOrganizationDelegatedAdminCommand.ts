// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  RegisterOrganizationDelegatedAdminInput,
  RegisterOrganizationDelegatedAdminOutput,
} from "../models/models_0";
import { RegisterOrganizationDelegatedAdmin$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RegisterOrganizationDelegatedAdminCommand}.
 */
export interface RegisterOrganizationDelegatedAdminCommandInput extends RegisterOrganizationDelegatedAdminInput {}
/**
 * @public
 *
 * The output of {@link RegisterOrganizationDelegatedAdminCommand}.
 */
export interface RegisterOrganizationDelegatedAdminCommandOutput extends RegisterOrganizationDelegatedAdminOutput, __MetadataBearer {}

/**
 * Registers a member account of your organization as the delegated administrator for AWS Assurance. The delegated administrator can then
 * manage organization-scoped environments together with the management account.
 *
 * Only the management account of the organization can call this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, RegisterOrganizationDelegatedAdminCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, RegisterOrganizationDelegatedAdminCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // RegisterOrganizationDelegatedAdminInput
 *   accountId: "STRING_VALUE", // required
 * };
 * const command = new RegisterOrganizationDelegatedAdminCommand(input);
 * const response = await client.send(command);
 * // { // RegisterOrganizationDelegatedAdminOutput
 * //   accountId: "STRING_VALUE", // required
 * //   organizationId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param RegisterOrganizationDelegatedAdminCommandInput - {@link RegisterOrganizationDelegatedAdminCommandInput}
 * @returns {@link RegisterOrganizationDelegatedAdminCommandOutput}
 * @see {@link RegisterOrganizationDelegatedAdminCommandInput} for command's `input` shape.
 * @see {@link RegisterOrganizationDelegatedAdminCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * A conflict occurred (for example, resource already exists).
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @example Register a delegated administrator
 * ```javascript
 * // Registers a member account as the AWS Assurance delegated administrator so it can help run the payments team's PCI-DSS assessment across the organization.
 * const input = {
 *   accountId: "444455556666"
 * };
 * const command = new RegisterOrganizationDelegatedAdminCommand(input);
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
export class RegisterOrganizationDelegatedAdminCommand extends command<RegisterOrganizationDelegatedAdminCommandInput, RegisterOrganizationDelegatedAdminCommandOutput>(
  _ep0,
  _mw0,
  "RegisterOrganizationDelegatedAdmin",
  RegisterOrganizationDelegatedAdmin$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RegisterOrganizationDelegatedAdminInput;
      output: RegisterOrganizationDelegatedAdminOutput;
    };
    sdk: {
      input: RegisterOrganizationDelegatedAdminCommandInput;
      output: RegisterOrganizationDelegatedAdminCommandOutput;
    };
  };
}
