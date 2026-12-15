// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateInstanceRequest, UpdateInstanceResponse } from "../models/models_0";
import { UpdateInstance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateInstanceCommand}.
 */
export interface UpdateInstanceCommandInput extends UpdateInstanceRequest {}
/**
 * @public
 *
 * The output of {@link UpdateInstanceCommand}.
 */
export interface UpdateInstanceCommandOutput extends UpdateInstanceResponse, __MetadataBearer {}

/**
 * Update the details for the instance of IAM Identity Center that is owned by the Amazon Web Services account.
 *
 * In a single `UpdateInstance` request, you can perform only one of the following operations:
 *
 * - Update the encryption configuration of the instance by specifying `EncryptionConfiguration`.
 * - Enable permission sets for the instance by specifying `PermissionSetsEnabled`.
 * - Update the network configuration of the instance by specifying `NetworkConfiguration`.
 *
 * A request that specifies more than one of `EncryptionConfiguration`, `PermissionSetsEnabled`, and `NetworkConfiguration` returns a
 * `ValidationException`. To perform more than one of these operations, call `UpdateInstance` separately for each. The calls can be made
 * in parallel.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SSOAdminClient, UpdateInstanceCommand } from "@aws-sdk/client-sso-admin"; // ES Modules import
 * // const { SSOAdminClient, UpdateInstanceCommand } = require("@aws-sdk/client-sso-admin"); // CommonJS import
 * // import type { SSOAdminClientConfig } from "@aws-sdk/client-sso-admin";
 * const config = {}; // type is SSOAdminClientConfig
 * const client = new SSOAdminClient(config);
 * const input = { // UpdateInstanceRequest
 *   Name: "STRING_VALUE",
 *   InstanceArn: "STRING_VALUE", // required
 *   EncryptionConfiguration: { // EncryptionConfiguration
 *     KeyType: "AWS_OWNED_KMS_KEY" || "CUSTOMER_MANAGED_KEY", // required
 *     KmsKeyArn: "STRING_VALUE",
 *   },
 *   PermissionSetsEnabled: true || false,
 *   NetworkConfiguration: { // NetworkConfigurationInfo
 *     VpceAccessRequired: true || false, // required
 *     RestrictSourceVpcs: [ // VpcArnList
 *       "STRING_VALUE",
 *     ],
 *     AllowSourceIps: [ // IpCidrList
 *       "STRING_VALUE",
 *     ],
 *     ExcludeApplicationArns: [ // ApplicationArnList
 *       "STRING_VALUE",
 *     ],
 *   },
 * };
 * const command = new UpdateInstanceCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateInstanceCommandInput - {@link UpdateInstanceCommandInput}
 * @returns {@link UpdateInstanceCommandOutput}
 * @see {@link UpdateInstanceCommandInput} for command's `input` shape.
 * @see {@link UpdateInstanceCommandOutput} for command's `response` shape.
 * @see {@link SSOAdminClientResolvedConfig | config} for SSOAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * Occurs when a conflict with a previous successful write is detected. This generally occurs when the previous write did not have time to
 * propagate to the host serving the current request. A retry (with appropriate backoff logic) is the recommended response to this
 * exception.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception, or failure with an internal server.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Indicates that a requested resource is not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Indicates that the principal has crossed the throttling limits of the API operations.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed because it contains a syntax error.
 *
 * @throws {@link SSOAdminServiceException}
 *
 * Base exception class for all service exceptions from SSOAdmin service.
 *
 * @public
 */
export class UpdateInstanceCommand extends command<UpdateInstanceCommandInput, UpdateInstanceCommandOutput>(
  _ep0,
  _mw0,
  "UpdateInstance",
  UpdateInstance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateInstanceRequest;
      output: {};
    };
    sdk: {
      input: UpdateInstanceCommandInput;
      output: UpdateInstanceCommandOutput;
    };
  };
}
