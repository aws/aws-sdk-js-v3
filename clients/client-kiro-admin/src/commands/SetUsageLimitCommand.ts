// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SetUsageLimitRequest, SetUsageLimitResponse } from "../models/models_0";
import { SetUsageLimit$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SetUsageLimitCommand}.
 */
export interface SetUsageLimitCommandInput extends SetUsageLimitRequest {}
/**
 * @public
 *
 * The output of {@link SetUsageLimitCommand}.
 */
export interface SetUsageLimitCommandOutput extends SetUsageLimitResponse, __MetadataBearer {}

/**
 * Sets or removes a credit usage limit for the credit pool, a group, or a user.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, SetUsageLimitCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, SetUsageLimitCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // SetUsageLimitRequest
 *   scope: "POOL" || "GROUP" || "USER", // required
 *   scopeId: "STRING_VALUE", // required
 *   resourceType: "CREDIT", // required
 *   usageLimit: Number("double"),
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new SetUsageLimitCommand(input);
 * const response = await client.send(command);
 * // { // SetUsageLimitResponse
 * //   scope: "POOL" || "GROUP" || "USER", // required
 * //   scopeId: "STRING_VALUE", // required
 * //   resourceType: "CREDIT", // required
 * //   usageLimit: Number("double"),
 * //   effectiveFrom: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param SetUsageLimitCommandInput - {@link SetUsageLimitCommandInput}
 * @returns {@link SetUsageLimitCommandOutput}
 * @see {@link SetUsageLimitCommandInput} for command's `input` shape.
 * @see {@link SetUsageLimitCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource doesn't exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because of request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link KiroAdminServiceException}
 *
 * Base exception class for all service exceptions from KiroAdmin service.
 *
 * @example Limit the credits of a user
 * ```javascript
 * // Sets a limit of 500 credits for a user.
 * const input = {
 *   resourceType: "CREDIT",
 *   scope: "USER",
 *   scopeId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   usageLimit: 500.0
 * };
 * const command = new SetUsageLimitCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   effectiveFrom: 1767225600,
 *   resourceType: "CREDIT",
 *   scope: "USER",
 *   scopeId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   usageLimit: 500.0
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SetUsageLimitCommand extends command<SetUsageLimitCommandInput, SetUsageLimitCommandOutput>(
  _ep0,
  _mw0,
  "SetUsageLimit",
  SetUsageLimit$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SetUsageLimitRequest;
      output: SetUsageLimitResponse;
    };
    sdk: {
      input: SetUsageLimitCommandInput;
      output: SetUsageLimitCommandOutput;
    };
  };
}
