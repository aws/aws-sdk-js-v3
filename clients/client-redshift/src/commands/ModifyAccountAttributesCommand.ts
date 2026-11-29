// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ModifyAccountAttributesMessage, ModifyAccountAttributesResult } from "../models/models_0";
import { ModifyAccountAttributes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ModifyAccountAttributesCommand}.
 */
export interface ModifyAccountAttributesCommandInput extends ModifyAccountAttributesMessage {}
/**
 * @public
 *
 * The output of {@link ModifyAccountAttributesCommand}.
 */
export interface ModifyAccountAttributesCommandOutput extends ModifyAccountAttributesResult, __MetadataBearer {}

/**
 * <p>Modifies the account-level settings for Amazon Redshift in the current Amazon Web Services Region. Account-level settings are the default for provisioned clusters and Redshift Serverless namespaces in the Region that don't override them.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftClient, ModifyAccountAttributesCommand } from "@aws-sdk/client-redshift"; // ES Modules import
 * // const { RedshiftClient, ModifyAccountAttributesCommand } = require("@aws-sdk/client-redshift"); // CommonJS import
 * // import type { RedshiftClientConfig } from "@aws-sdk/client-redshift";
 * const config = {}; // type is RedshiftClientConfig
 * const client = new RedshiftClient(config);
 * const input = { // ModifyAccountAttributesMessage
 *   IdentityConfiguration: { // AccountIdentityConfiguration
 *     IdentityFederation: { // AccountIdentityFederation
 *       Mode: "DEFAULT" || "FEDERATED" || "FEDERATED_WITH_GROUPS", // required
 *     },
 *     SystemRolesFederation: { // AccountSystemRolesFederation
 *       Roles: [ // SystemRoleNameList
 *         "STRING_VALUE",
 *       ],
 *     },
 *   },
 * };
 * const command = new ModifyAccountAttributesCommand(input);
 * const response = await client.send(command);
 * // { // ModifyAccountAttributesResult
 * //   IdentityConfiguration: { // AccountIdentityConfiguration
 * //     IdentityFederation: { // AccountIdentityFederation
 * //       Mode: "DEFAULT" || "FEDERATED" || "FEDERATED_WITH_GROUPS", // required
 * //     },
 * //     SystemRolesFederation: { // AccountSystemRolesFederation
 * //       Roles: [ // SystemRoleNameList
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param ModifyAccountAttributesCommandInput - {@link ModifyAccountAttributesCommandInput}
 * @returns {@link ModifyAccountAttributesCommandOutput}
 * @see {@link ModifyAccountAttributesCommandInput} for command's `input` shape.
 * @see {@link ModifyAccountAttributesCommandOutput} for command's `response` shape.
 * @see {@link RedshiftClientResolvedConfig | config} for RedshiftClient's `config` shape.
 *
 * @throws {@link UnauthorizedOperation} (client fault)
 *  <p>Your account is not authorized to perform the requested operation.</p>
 *
 * @throws {@link UnsupportedOperationFault} (client fault)
 *  <p>The requested operation isn't supported.</p>
 *
 * @throws {@link RedshiftServiceException}
 * <p>Base exception class for all service exceptions from Redshift service.</p>
 *
 *
 * @public
 */
export class ModifyAccountAttributesCommand extends command<ModifyAccountAttributesCommandInput, ModifyAccountAttributesCommandOutput>(
  _ep0,
  _mw0,
  "ModifyAccountAttributes",
  ModifyAccountAttributes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ModifyAccountAttributesMessage;
      output: ModifyAccountAttributesResult;
    };
    sdk: {
      input: ModifyAccountAttributesCommandInput;
      output: ModifyAccountAttributesCommandOutput;
    };
  };
}
