// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetIntentForProfileRequest, BatchGetIntentForProfileResponse } from "../models/models_0";
import { BatchGetIntentForProfile$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetIntentForProfileCommand}.
 */
export interface BatchGetIntentForProfileCommandInput extends BatchGetIntentForProfileRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetIntentForProfileCommand}.
 */
export interface BatchGetIntentForProfileCommandOutput extends BatchGetIntentForProfileResponse, __MetadataBearer {}

/**
 * <p>Returns intents for a profile. Predictive Intent analyzes the recent web clickstream activity of the profile to generate the requested intents. The profile is identified using a search key, which consists of a <code>KeyName</code> and a <code>KeyValues</code> list.</p>
 *          <p>The search key must match exactly one profile. If no profile matches the search key, the operation returns a <code>ResourceNotFoundException</code>. If more than one profile matches the search key, the operation returns a <code>BadRequestException</code>.</p>
 *          <p>The operation supports partial success. Intents that can't be generated, for example because the intent type isn't enabled in the intent definition or the profile doesn't have enough recent activity, are returned in <code>Errors</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, BatchGetIntentForProfileCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, BatchGetIntentForProfileCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // BatchGetIntentForProfileRequest
 *   DomainName: "STRING_VALUE", // required
 *   IntentDomain: "DEFAULT", // required
 *   Intents: [ // IntentTypeList // required
 *     "PRICE_SENSITIVITY" || "WEB_SESSION_SUMMARY" || "UPGRADE_UPSELL_PROPENSITY" || "LAST_SEARCH_INTENT",
 *   ],
 *   KeyName: "STRING_VALUE", // required
 *   KeyValues: [ // KeyValues // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetIntentForProfileCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetIntentForProfileResponse
 * //   Intents: [ // IntentResultList // required
 * //     { // IntentResult
 * //       IntentType: "PRICE_SENSITIVITY" || "WEB_SESSION_SUMMARY" || "UPGRADE_UPSELL_PROPENSITY" || "LAST_SEARCH_INTENT", // required
 * //       Summary: "STRING_VALUE",
 * //       Value: "STRING_VALUE",
 * //     },
 * //   ],
 * //   Errors: [ // IntentErrorList // required
 * //     { // IntentError
 * //       IntentType: "PRICE_SENSITIVITY" || "WEB_SESSION_SUMMARY" || "UPGRADE_UPSELL_PROPENSITY" || "LAST_SEARCH_INTENT", // required
 * //       Code: "INSUFFICIENT_DATA" || "INTENT_NOT_ENABLED" || "INTERNAL_SERVER_ERROR", // required
 * //       Message: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetIntentForProfileCommandInput - {@link BatchGetIntentForProfileCommandInput}
 * @returns {@link BatchGetIntentForProfileCommandOutput}
 * @see {@link BatchGetIntentForProfileCommandInput} for command's `input` shape.
 * @see {@link BatchGetIntentForProfileCommandOutput} for command's `response` shape.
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
export class BatchGetIntentForProfileCommand extends command<BatchGetIntentForProfileCommandInput, BatchGetIntentForProfileCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetIntentForProfile",
  BatchGetIntentForProfile$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetIntentForProfileRequest;
      output: BatchGetIntentForProfileResponse;
    };
    sdk: {
      input: BatchGetIntentForProfileCommandInput;
      output: BatchGetIntentForProfileCommandOutput;
    };
  };
}
