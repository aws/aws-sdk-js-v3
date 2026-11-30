// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutIntentDefinitionRequest, PutIntentDefinitionResponse } from "../models/models_1";
import { PutIntentDefinition$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutIntentDefinitionCommand}.
 */
export interface PutIntentDefinitionCommandInput extends PutIntentDefinitionRequest {}
/**
 * @public
 *
 * The output of {@link PutIntentDefinitionCommand}.
 */
export interface PutIntentDefinitionCommandOutput extends PutIntentDefinitionResponse, __MetadataBearer {}

/**
 * <p>Creates or updates the intent definition for an intent domain in a domain. The intent definition specifies which Predictive Intent types are enabled. Each request replaces the full set of intent configurations, so include every intent type that you want to keep.</p>
 *          <p>To add or remove tags on an existing intent definition, see <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_TagResource.html">TagResource</a>/<a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, PutIntentDefinitionCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, PutIntentDefinitionCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // PutIntentDefinitionRequest
 *   DomainName: "STRING_VALUE", // required
 *   IntentDomain: "DEFAULT", // required
 *   Intents: [ // IntentConfigList // required
 *     { // IntentConfig Union: only one key present
 *       PriceSensitivityConfig: { // PriceSensitivityConfig
 *         Enabled: true || false, // required
 *       },
 *       WebSessionSummaryConfig: { // WebSessionSummaryConfig
 *         Enabled: true || false, // required
 *       },
 *       UpgradeUpsellPropensityConfig: { // UpgradeUpsellPropensityConfig
 *         Enabled: true || false, // required
 *       },
 *       LastSearchIntentConfig: { // LastSearchIntentConfig
 *         Enabled: true || false, // required
 *       },
 *     },
 *   ],
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new PutIntentDefinitionCommand(input);
 * const response = await client.send(command);
 * // { // PutIntentDefinitionResponse
 * //   DomainName: "STRING_VALUE", // required
 * //   IntentDomain: "DEFAULT", // required
 * //   IntentDefinitionArn: "STRING_VALUE", // required
 * //   Intents: [ // IntentConfigList // required
 * //     { // IntentConfig Union: only one key present
 * //       PriceSensitivityConfig: { // PriceSensitivityConfig
 * //         Enabled: true || false, // required
 * //       },
 * //       WebSessionSummaryConfig: { // WebSessionSummaryConfig
 * //         Enabled: true || false, // required
 * //       },
 * //       UpgradeUpsellPropensityConfig: { // UpgradeUpsellPropensityConfig
 * //         Enabled: true || false, // required
 * //       },
 * //       LastSearchIntentConfig: { // LastSearchIntentConfig
 * //         Enabled: true || false, // required
 * //       },
 * //     },
 * //   ],
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   LastUpdatedAt: new Date("TIMESTAMP"), // required
 * //   Tags: { // TagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param PutIntentDefinitionCommandInput - {@link PutIntentDefinitionCommandInput}
 * @returns {@link PutIntentDefinitionCommandOutput}
 * @see {@link PutIntentDefinitionCommandInput} for command's `input` shape.
 * @see {@link PutIntentDefinitionCommandOutput} for command's `response` shape.
 * @see {@link CustomerProfilesClientResolvedConfig | config} for CustomerProfilesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link BadRequestException} (client fault)
 *  <p>The input you provided is invalid.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal service error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource does not exist, or access was denied.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>You exceeded the maximum number of requests.</p>
 *
 * @throws {@link CustomerProfilesServiceException}
 * <p>Base exception class for all service exceptions from CustomerProfiles service.</p>
 *
 *
 * @public
 */
export class PutIntentDefinitionCommand extends command<PutIntentDefinitionCommandInput, PutIntentDefinitionCommandOutput>(
  _ep0,
  _mw0,
  "PutIntentDefinition",
  PutIntentDefinition$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutIntentDefinitionRequest;
      output: PutIntentDefinitionResponse;
    };
    sdk: {
      input: PutIntentDefinitionCommandInput;
      output: PutIntentDefinitionCommandOutput;
    };
  };
}
