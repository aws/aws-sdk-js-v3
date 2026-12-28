// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListUsageLimitsRequest, ListUsageLimitsResponse } from "../models/models_0";
import { ListUsageLimits$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListUsageLimitsCommand}.
 */
export interface ListUsageLimitsCommandInput extends ListUsageLimitsRequest {}
/**
 * @public
 *
 * The output of {@link ListUsageLimitsCommand}.
 */
export interface ListUsageLimitsCommandOutput extends ListUsageLimitsResponse, __MetadataBearer {}

/**
 * Lists the credit usage limits set for the credit pool, its groups, and its users. Each limit is the
 * one currently in effect for its scope.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, ListUsageLimitsCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, ListUsageLimitsCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // ListUsageLimitsRequest
 *   scope: "POOL" || "GROUP" || "USER",
 *   scopeId: "STRING_VALUE",
 *   resourceType: "CREDIT",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListUsageLimitsCommand(input);
 * const response = await client.send(command);
 * // { // ListUsageLimitsResponse
 * //   usageLimits: [ // UsageLimitList // required
 * //     { // UsageLimitSummary
 * //       scope: "POOL" || "GROUP" || "USER", // required
 * //       scopeId: "STRING_VALUE", // required
 * //       resourceType: "CREDIT", // required
 * //       usageLimit: Number("double"),
 * //       effectiveFrom: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListUsageLimitsCommandInput - {@link ListUsageLimitsCommandInput}
 * @returns {@link ListUsageLimitsCommandOutput}
 * @see {@link ListUsageLimitsCommandInput} for command's `input` shape.
 * @see {@link ListUsageLimitsCommandOutput} for command's `response` shape.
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
 * @example List the usage limits of the credit pool
 * ```javascript
 * // Lists the credit usage limits that apply to the credit pool.
 * const input = {
 *   maxResults: 10,
 *   scope: "POOL"
 * };
 * const command = new ListUsageLimitsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   usageLimits: [
 *     {
 *       effectiveFrom: 1767225600,
 *       resourceType: "CREDIT",
 *       scope: "POOL",
 *       scopeId: "111122223333",
 *       usageLimit: 10000.0
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListUsageLimitsCommand extends command<ListUsageLimitsCommandInput, ListUsageLimitsCommandOutput>(
  _ep0,
  _mw0,
  "ListUsageLimits",
  ListUsageLimits$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListUsageLimitsRequest;
      output: ListUsageLimitsResponse;
    };
    sdk: {
      input: ListUsageLimitsCommandInput;
      output: ListUsageLimitsCommandOutput;
    };
  };
}
