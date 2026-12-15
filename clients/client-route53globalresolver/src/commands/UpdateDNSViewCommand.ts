// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateDNSViewInput, UpdateDNSViewOutput } from "../models/models_0";
import { UpdateDNSView$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateDNSViewCommand}.
 */
export interface UpdateDNSViewCommandInput extends UpdateDNSViewInput {}
/**
 * @public
 *
 * The output of {@link UpdateDNSViewCommand}.
 */
export interface UpdateDNSViewCommandOutput extends UpdateDNSViewOutput, __MetadataBearer {}

/**
 * Updates the configuration of a DNS view.
 *
 * > **Important:** Route 53 Global Resolver is a global service that supports resolvers in multiple Amazon Web Services Regions but you
 * > must specify the US East (Ohio) Region to create, update, or otherwise work with Route 53 Global Resolver resources. That is, for
 * > example, specify `--region us-east-2` on Amazon Web Services CLI commands.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Route53GlobalResolverClient, UpdateDNSViewCommand } from "@aws-sdk/client-route53globalresolver"; // ES Modules import
 * // const { Route53GlobalResolverClient, UpdateDNSViewCommand } = require("@aws-sdk/client-route53globalresolver"); // CommonJS import
 * // import type { Route53GlobalResolverClientConfig } from "@aws-sdk/client-route53globalresolver";
 * const config = {}; // type is Route53GlobalResolverClientConfig
 * const client = new Route53GlobalResolverClient(config);
 * const input = { // UpdateDNSViewInput
 *   dnsViewId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   dnssecValidation: "ENABLED" || "DISABLED",
 *   ednsClientSubnet: "ENABLED" || "DISABLED",
 *   firewallRulesFailOpen: "ENABLED" || "DISABLED",
 * };
 * const command = new UpdateDNSViewCommand(input);
 * const response = await client.send(command);
 * // { // UpdateDNSViewOutput
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   clientToken: "STRING_VALUE",
 * //   dnssecValidation: "ENABLED" || "DISABLED", // required
 * //   ednsClientSubnet: "ENABLED" || "DISABLED", // required
 * //   firewallRulesFailOpen: "ENABLED" || "DISABLED", // required
 * //   name: "STRING_VALUE", // required
 * //   description: "STRING_VALUE",
 * //   globalResolverId: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   status: "CREATING" || "OPERATIONAL" || "UPDATING" || "ENABLING" || "DISABLING" || "DISABLED" || "DELETING", // required
 * // };
 *
 * ```
 *
 * @param UpdateDNSViewCommandInput - {@link UpdateDNSViewCommandInput}
 * @returns {@link UpdateDNSViewCommandOutput}
 * @see {@link UpdateDNSViewCommandInput} for command's `input` shape.
 * @see {@link UpdateDNSViewCommandOutput} for command's `response` shape.
 * @see {@link Route53GlobalResolverClientResolvedConfig | config} for Route53GlobalResolverClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform this operation. Check your IAM permissions and try again.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. This can occur when trying to modify a resource that is not in a valid
 * state for the requested operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred. Try again later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found. Verify the resource ID and try again.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed one or more service quotas. Check your current usage and quotas, then try again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled due to too many requests. Wait a moment and try again.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input parameters are invalid. Check the parameter values and try again.
 *
 * @throws {@link Route53GlobalResolverServiceException}
 *
 * Base exception class for all service exceptions from Route53GlobalResolver service.
 *
 * @public
 */
export class UpdateDNSViewCommand extends command<UpdateDNSViewCommandInput, UpdateDNSViewCommandOutput>(
  _ep0,
  _mw0,
  "UpdateDNSView",
  UpdateDNSView$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateDNSViewInput;
      output: UpdateDNSViewOutput;
    };
    sdk: {
      input: UpdateDNSViewCommandInput;
      output: UpdateDNSViewCommandOutput;
    };
  };
}
