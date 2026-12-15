// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutBusinessPlanSettingsRequest, PutBusinessPlanSettingsResponse } from "../models/models_0";
import { PutBusinessPlanSettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutBusinessPlanSettingsCommand}.
 */
export interface PutBusinessPlanSettingsCommandInput extends PutBusinessPlanSettingsRequest {}
/**
 * @public
 *
 * The output of {@link PutBusinessPlanSettingsCommand}.
 */
export interface PutBusinessPlanSettingsCommandOutput extends PutBusinessPlanSettingsResponse, __MetadataBearer {}

/**
 * Updates your business plan settings for a catalog. To allow AWS to make changes to your business plans in the catalog, set
 * `AllowAwsEngagement` to `ENABLED`. To stop allowing changes, set it to `DISABLED`. The setting doesn't affect AWS access to view your
 * plans.
 *
 * AWS can make changes only when your account also has the `AWSServiceRoleForPartnerCentralAccount` service-linked role. This operation
 * doesn't create the role. For more information, see [Managing service-linked roles for business
 * plans](https://docs.aws.amazon.com/partner-central/latest/getting-started/using-roles-for-partner-central-account.html) in the *AWS
 * Partner Central Getting Started Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, PutBusinessPlanSettingsCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, PutBusinessPlanSettingsCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // PutBusinessPlanSettingsRequest
 *   Catalog: "STRING_VALUE", // required
 *   AllowAwsEngagement: "ENABLED" || "DISABLED",
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new PutBusinessPlanSettingsCommand(input);
 * const response = await client.send(command);
 * // { // PutBusinessPlanSettingsResponse
 * //   AllowAwsEngagement: "ENABLED" || "DISABLED", // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param PutBusinessPlanSettingsCommandInput - {@link PutBusinessPlanSettingsCommandInput}
 * @returns {@link PutBusinessPlanSettingsCommandOutput}
 * @see {@link PutBusinessPlanSettingsCommandInput} for command's `input` shape.
 * @see {@link PutBusinessPlanSettingsCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be completed due to a conflict with the current state of the resource. This typically occurs when trying to
 * create a resource that already exists or modify a resource that has been changed by another process.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled due to too many requests being sent in a short period of time. The client should implement exponential
 * backoff and retry the request.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation. One or more input parameters are invalid, missing, or do not meet the required format or constraints.
 *
 * @throws {@link PartnerCentralAccountServiceException}
 *
 * Base exception class for all service exceptions from PartnerCentralAccount service.
 *
 * @example Allow AWS to engage on business plans in a catalog
 * ```javascript
 * //
 * const input = {
 *   AllowAwsEngagement: "ENABLED",
 *   Catalog: "AWS",
 *   ClientToken: "enable-aws-engagement-v1"
 * };
 * const command = new PutBusinessPlanSettingsCommand(input);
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
export class PutBusinessPlanSettingsCommand extends command<PutBusinessPlanSettingsCommandInput, PutBusinessPlanSettingsCommandOutput>(
  _ep0,
  _mw0,
  "PutBusinessPlanSettings",
  PutBusinessPlanSettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutBusinessPlanSettingsRequest;
      output: PutBusinessPlanSettingsResponse;
    };
    sdk: {
      input: PutBusinessPlanSettingsCommandInput;
      output: PutBusinessPlanSettingsCommandOutput;
    };
  };
}
