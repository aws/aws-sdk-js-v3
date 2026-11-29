// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ArchivePlanRequest, ArchivePlanResponse } from "../models/models_0";
import { ArchivePlan$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ArchivePlanCommand}.
 */
export interface ArchivePlanCommandInput extends ArchivePlanRequest {}
/**
 * @public
 *
 * The output of {@link ArchivePlanCommand}.
 */
export interface ArchivePlanCommandOutput extends ArchivePlanResponse, __MetadataBearer {}

/**
 * Archives a plan, removing it from the app's draft configuration so that it can no longer be
 * subscribed to. The removal takes effect on the next call to PublishDraft. Existing subscriptions
 * to the plan are unaffected, and the plan's display name is freed for reuse. The plan's included
 * quotas are removed with it.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, ArchivePlanCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, ArchivePlanCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // ArchivePlanRequest
 *   appId: "STRING_VALUE", // required
 *   planId: "STRING_VALUE", // required
 * };
 * const command = new ArchivePlanCommand(input);
 * const response = await client.send(command);
 * // { // ArchivePlanResponse
 * //   appId: "STRING_VALUE", // required
 * //   planId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param ArchivePlanCommandInput - {@link ArchivePlanCommandInput}
 * @returns {@link ArchivePlanCommandOutput}
 * @see {@link ArchivePlanCommandInput} for command's `input` shape.
 * @see {@link ArchivePlanCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link InvalidConfigurationException} (client fault)
 *  The requested configuration is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link RevisionConflictException} (client fault)
 *  The request's revision does not match the resource's current revision. Retry with the current revision.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class ArchivePlanCommand extends command<ArchivePlanCommandInput, ArchivePlanCommandOutput>(
  _ep0,
  _mw0,
  "ArchivePlan",
  ArchivePlan$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ArchivePlanRequest;
      output: ArchivePlanResponse;
    };
    sdk: {
      input: ArchivePlanCommandInput;
      output: ArchivePlanCommandOutput;
    };
  };
}
