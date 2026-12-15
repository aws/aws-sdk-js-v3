// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { IssueGrantContextInput, IssueGrantContextOutput } from "../models/models_0";
import { IssueGrantContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link IssueGrantContextCommand}.
 */
export interface IssueGrantContextCommandInput extends IssueGrantContextInput {}
/**
 * @public
 *
 * The output of {@link IssueGrantContextCommand}.
 */
export interface IssueGrantContextCommandOutput extends IssueGrantContextOutput, __MetadataBearer {}

/**
 * <p>Returns a grant context for a capability grant. To assume the grant's role, call the STS AssumeRole operation with the grant context's <code>RoleArn</code> as the role to assume and its <code>ProvidedContext</code> as an entry in <code>ProvidedContexts</code>. You must have permission for <code>sts:AssumeRole</code> and <code>sts:SetContext</code> on the role.</p> <p>The access group's resource policy must allow you, and the grant must be associated with the access group. The grant must be <code>ACTIVE</code> and of type <code>DELEGATION_AND_ACCESS</code>, and its delegation must be <code>ACCEPTED</code> and not about to expire. Otherwise, or if the access group or the grant does not exist or is not in your account, the operation fails with <code>AccessDeniedException</code>. The session context mapping of your account must set <code>Operator</code> and <code>OperatorEntity</code>, and both must resolve for the calling principal; otherwise, the operation fails with <code>ValidationException</code>.</p> <p>The grant context is valid only for the calling principal and only for the role in its <code>RoleArn</code>. The session that you obtain lasts up to 1 hour and ends no later than the delegation's <code>ExpiresAt</code>. IAM CODA does not issue credentials, and a grant context does not guarantee that the role's trust policy allows you to assume the role. Each call returns a new grant context, and an unused grant context expires.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAAccessClient, IssueGrantContextCommand } from "@aws-sdk/client-coda-access"; // ES Modules import
 * // const { CODAAccessClient, IssueGrantContextCommand } = require("@aws-sdk/client-coda-access"); // CommonJS import
 * // import type { CODAAccessClientConfig } from "@aws-sdk/client-coda-access";
 * const config = {}; // type is CODAAccessClientConfig
 * const client = new CODAAccessClient(config);
 * const input = { // IssueGrantContextInput
 *   AccessGroupArn: "STRING_VALUE", // required
 *   CapabilityGrantArn: "STRING_VALUE", // required
 * };
 * const command = new IssueGrantContextCommand(input);
 * const response = await client.send(command);
 * // { // IssueGrantContextOutput
 * //   GrantContext: { // GrantContext
 * //     RoleArn: "STRING_VALUE", // required
 * //     ProvidedContext: { // ProvidedContext
 * //       ProviderArn: "STRING_VALUE", // required
 * //       ContextAssertion: "STRING_VALUE", // required
 * //     },
 * //     ExpiresAt: new Date("TIMESTAMP"), // required
 * //     RequestId: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param IssueGrantContextCommandInput - {@link IssueGrantContextCommandInput}
 * @returns {@link IssueGrantContextCommandOutput}
 * @see {@link IssueGrantContextCommandInput} for command's `input` shape.
 * @see {@link IssueGrantContextCommandOutput} for command's `response` shape.
 * @see {@link CODAAccessClientResolvedConfig | config} for CODAAccessClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAAccessServiceException}
 * <p>Base exception class for all service exceptions from CODAAccess service.</p>
 *
 *
 * @public
 */
export class IssueGrantContextCommand extends command<IssueGrantContextCommandInput, IssueGrantContextCommandOutput>(
  _ep0,
  _mw0,
  "IssueGrantContext",
  IssueGrantContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: IssueGrantContextInput;
      output: IssueGrantContextOutput;
    };
    sdk: {
      input: IssueGrantContextCommandInput;
      output: IssueGrantContextCommandOutput;
    };
  };
}
