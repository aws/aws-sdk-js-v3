// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetBusinessPlanSettingsRequest, GetBusinessPlanSettingsResponse } from "../models/models_0";
import { GetBusinessPlanSettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBusinessPlanSettingsCommand}.
 */
export interface GetBusinessPlanSettingsCommandInput extends GetBusinessPlanSettingsRequest {}
/**
 * @public
 *
 * The output of {@link GetBusinessPlanSettingsCommand}.
 */
export interface GetBusinessPlanSettingsCommandOutput extends GetBusinessPlanSettingsResponse, __MetadataBearer {}

/**
 * <p>Returns your business plan settings for a catalog, including whether you allow AWS to make changes to your business plans. If you have never turned on AWS engagement in the catalog, <code>AllowAwsEngagement</code> is <code>DISABLED</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, GetBusinessPlanSettingsCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, GetBusinessPlanSettingsCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // GetBusinessPlanSettingsRequest
 *   Catalog: "STRING_VALUE", // required
 * };
 * const command = new GetBusinessPlanSettingsCommand(input);
 * const response = await client.send(command);
 * // { // GetBusinessPlanSettingsResponse
 * //   AllowAwsEngagement: "ENABLED" || "DISABLED", // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetBusinessPlanSettingsCommandInput - {@link GetBusinessPlanSettingsCommandInput}
 * @returns {@link GetBusinessPlanSettingsCommandOutput}
 * @see {@link GetBusinessPlanSettingsCommandInput} for command's `input` shape.
 * @see {@link GetBusinessPlanSettingsCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled due to too many requests being sent in a short period of time. The client should implement exponential backoff and retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation. One or more input parameters are invalid, missing, or do not meet the required format or constraints.</p>
 *
 * @throws {@link PartnerCentralAccountServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAccount service.</p>
 *
 *
 * @example Get the business plan settings of a catalog
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS"
 * };
 * const command = new GetBusinessPlanSettingsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AllowAwsEngagement: "ENABLED",
 *   UpdatedAt: "2026-10-15T01:00:00.000Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetBusinessPlanSettingsCommand extends command<GetBusinessPlanSettingsCommandInput, GetBusinessPlanSettingsCommandOutput>(
  _ep0,
  _mw0,
  "GetBusinessPlanSettings",
  GetBusinessPlanSettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetBusinessPlanSettingsRequest;
      output: GetBusinessPlanSettingsResponse;
    };
    sdk: {
      input: GetBusinessPlanSettingsCommandInput;
      output: GetBusinessPlanSettingsCommandOutput;
    };
  };
}
