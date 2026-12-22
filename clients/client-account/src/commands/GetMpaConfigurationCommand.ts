// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetMpaConfigurationRequest, GetMpaConfigurationResponse } from "../models/models_0";
import { GetMpaConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetMpaConfigurationCommand}.
 */
export interface GetMpaConfigurationCommandInput extends GetMpaConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link GetMpaConfigurationCommand}.
 */
export interface GetMpaConfigurationCommandOutput extends GetMpaConfigurationResponse, __MetadataBearer {}

/**
 * Returns the multi-party approval configuration of the calling account, which must be the management account of an organization. A call
 * from any other account returns an `AccessDeniedException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AccountClient, GetMpaConfigurationCommand } from "@aws-sdk/client-account"; // ES Modules import
 * // const { AccountClient, GetMpaConfigurationCommand } = require("@aws-sdk/client-account"); // CommonJS import
 * // import type { AccountClientConfig } from "@aws-sdk/client-account";
 * const config = {}; // type is AccountClientConfig
 * const client = new AccountClient(config);
 * const input = {};
 * const command = new GetMpaConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetMpaConfigurationResponse
 * //   MpaApprovalTeamArn: "STRING_VALUE",
 * //   ProtectedActionsVersion: "STRING_VALUE",
 * //   ConfigurationRequest: { // ConfigurationRequestDetails
 * //     CurrentTeamSessionArn: "STRING_VALUE",
 * //     NewTeamSessionArn: "STRING_VALUE",
 * //     Operation: "STRING_VALUE",
 * //     Status: "STRING_VALUE",
 * //     RequestedTeamArn: "STRING_VALUE",
 * //     RequestedProtectedActionsVersion: "STRING_VALUE",
 * //     StartedAt: new Date("TIMESTAMP"),
 * //     CompletedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetMpaConfigurationCommandInput - {@link GetMpaConfigurationCommandInput}
 * @returns {@link GetMpaConfigurationCommandOutput}
 * @see {@link GetMpaConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetMpaConfigurationCommandOutput} for command's `response` shape.
 * @see {@link AccountClientResolvedConfig | config} for AccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The operation failed because the calling identity doesn't have the minimum required permissions.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The operation failed because of an error internal to Amazon Web Services. Try your operation again later.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The operation failed because it was called too frequently and exceeded a throttle limit.
 *
 * @throws {@link AccountServiceException}
 *
 * Base exception class for all service exceptions from Account service.
 *
 * @public
 */
export class GetMpaConfigurationCommand extends command<GetMpaConfigurationCommandInput, GetMpaConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetMpaConfiguration",
  GetMpaConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetMpaConfigurationResponse;
    };
    sdk: {
      input: GetMpaConfigurationCommandInput;
      output: GetMpaConfigurationCommandOutput;
    };
  };
}
